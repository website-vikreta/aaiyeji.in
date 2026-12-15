import { randomUUID } from "node:crypto";
import { getStore } from "@netlify/blobs";

/**
 * Resume PDFs from the careers form, kept in Netlify Blobs (store "resumes").
 * The id is a random UUID: the download link in the application email is the only way in.
 *
 * Plain `next dev` has no Netlify context, so in development PDFs fall back to memory
 * and disappear on restart. Production never falls back: a failed save is an error.
 */
type Resume = { data: ArrayBuffer; name: string };

const devFiles = new Map<string, Resume>();
const isDev = process.env.NODE_ENV !== "production";

function store() {
  try {
    return getStore({ name: "resumes", consistency: "strong" });
  } catch (err) {
    if (isDev) return null;
    throw err;
  }
}

export async function saveResume(data: ArrayBuffer, name: string): Promise<string> {
  const id = randomUUID();
  const s = store();
  if (s) await s.set(id, data, { metadata: { name } });
  else devFiles.set(id, { data, name });
  return id;
}

export async function readResume(id: string): Promise<Resume | null> {
  const s = store();
  if (!s) return devFiles.get(id) ?? null;
  const found = await s.getWithMetadata(id, { type: "arrayBuffer" });
  if (!found) return null;
  return { data: found.data, name: String(found.metadata.name ?? "resume.pdf") };
}

export async function deleteResume(id: string): Promise<void> {
  const s = store();
  if (!s) {
    devFiles.delete(id);
    return;
  }
  await s.delete(id);
}
