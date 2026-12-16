import { promises as fs } from "node:fs";
import path from "node:path";
import type { RsvpInput, RsvpRecord } from "@/lib/rsvp-types";

const DATA_FILE = path.join(process.cwd(), "data", "rsvps.json");

let queue: Promise<unknown> = Promise.resolve();

function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const run = queue.then(task, task);
  queue = run.catch(() => undefined);
  return run;
}

async function readRecords(): Promise<RsvpRecord[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as RsvpRecord[]) : [];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

async function writeRecords(records: RsvpRecord[]): Promise<void> {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  const temp = `${DATA_FILE}.tmp`;
  await fs.writeFile(temp, JSON.stringify(records, null, 2), "utf8");
  await fs.rename(temp, DATA_FILE);
}

export async function listRsvps(): Promise<RsvpRecord[]> {
  return enqueue(async () => {
    const records = await readRecords();
    return [...records].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  });
}

export async function upsertRsvp(input: RsvpInput): Promise<RsvpRecord> {
  return enqueue(async () => {
    const records = await readRecords();
    const now = new Date().toISOString();
    const index = records.findIndex((record) => record.code === input.code);

    if (index >= 0) {
      const updated: RsvpRecord = {
        ...records[index],
        ...input,
        updatedAt: now,
      };
      records[index] = updated;
      await writeRecords(records);
      return updated;
    }

    const created: RsvpRecord = {
      ...input,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };
    records.push(created);
    await writeRecords(records);
    return created;
  });
}

export async function removeRsvp(id: string): Promise<boolean> {
  return enqueue(async () => {
    const records = await readRecords();
    const next = records.filter((record) => record.id !== id);
    if (next.length === records.length) return false;
    await writeRecords(next);
    return true;
  });
}

export function toCsv(records: RsvpRecord[]): string {
  const header = [
    "Family name",
    "Phone",
    "Attending",
    "Guests",
    "Celebrations",
    "Meal",
    "Message",
    "First reply",
    "Last updated",
  ];

  const events = new Map([
    ["haldi", "Haldi"],
    ["sangeet", "Sangeet"],
    ["wedding", "Wedding"],
    ["pritibhoj", "Pritibhoj"],
  ]);

  const escape = (value: string | number): string => {
    const text = String(value).replace(/\r?\n/g, " ").replace(/"/g, '""');
    const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
    return `"${safe}"`;
  };

  const rows = records.map((record) =>
    [
      record.name,
      record.phone,
      record.attending === "yes" ? "Yes" : "No",
      record.guests,
      record.events.map((id) => events.get(id) ?? id).join("; "),
      record.meal,
      record.message,
      new Date(record.createdAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      new Date(record.updatedAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    ]
      .map(escape)
      .join(","),
  );

  return `\uFEFF${header.map(escape).join(",")}\r\n${rows.join("\r\n")}\r\n`;
}
