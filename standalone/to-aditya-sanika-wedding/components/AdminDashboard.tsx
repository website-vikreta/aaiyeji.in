"use client";

import {
  Fragment,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import {
  CornerFlourish,
  Icon,
  LotusMark,
  Monogram,
  OrnamentDivider,
  Starfield,
} from "@/components/Ornaments";
import {
  formatDeadline,
  formatEventDateShort,
  wedding,
  weddingDateParts,
} from "@/lib/wedding";
import type { RsvpMeal, RsvpRecord } from "@/lib/rsvp-types";

type Access = "locked" | "checking" | "unlocked";
type AttendanceFilter = "all" | "yes" | "no";
type SortMode = "newest" | "name";

type RsvpListResponse = {
  rsvps?: RsvpRecord[];
  total?: number;
  error?: string;
};

const MAX_LINKS = 300;

const MEAL_LABELS: Record<RsvpMeal, string> = {
  vegetarian: "Vegetarian",
  jain: "Jain",
  "non-vegetarian": "Non-vegetarian",
  vegan: "Vegan",
};

const EVENT_LABELS = new Map(wedding.events.map((event) => [event.id, event.name]));

function formatUpdated(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

function formatSyncTime(date: Date | null): string {
  if (!date) return "Not yet refreshed";
  return `Updated ${new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(date)}`;
}

function parseGuestNames(raw: string) {
  const seen = new Set<string>();
  const names: string[] = [];
  let entries = 0;

  for (const piece of raw.split(/\r?\n|,/)) {
    const name = piece
      .replace(/[\u0000-\u001F\u007F]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 60);
    if (!name) continue;
    entries += 1;
    const key = name.toLocaleLowerCase("en-IN");
    if (seen.has(key)) continue;
    seen.add(key);
    names.push(name);
  }

  return {
    names: names.slice(0, MAX_LINKS),
    unique: names.length,
    entries,
    truncated: names.length > MAX_LINKS,
  };
}

function escapeCsv(value: string | number): string {
  return `"${String(value).replace(/\r?\n/g, " ").replace(/"/g, '""')}"`;
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1200);
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the legacy copy path.
  }

  try {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.left = "-9999px";
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    return copied;
  } catch {
    return false;
  }
}

type LedgerIconName =
  | "search"
  | "refresh"
  | "trash"
  | "copy"
  | "link"
  | "logout"
  | "download";

function LedgerIcon({
  name,
  size = 16,
  className = "",
}: {
  name: LedgerIconName;
  size?: number;
  className?: string;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
    focusable: false,
  };

  switch (name) {
    case "search":
      return (
        <svg {...common}>
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m15.4 15.4 4.1 4.1" />
        </svg>
      );
    case "refresh":
      return (
        <svg {...common}>
          <path d="M20 7v5h-5M4 17v-5h5" />
          <path d="M6.1 8.2A7 7 0 0 1 19.7 12M4.3 12a7 7 0 0 0 13.6 3.8" />
        </svg>
      );
    case "trash":
      return (
        <svg {...common}>
          <path d="M4 7h16M9 3.8h6M6.5 7l.8 12.2h9.4L17.5 7M10 10.5v5.3M14 10.5v5.3" />
        </svg>
      );
    case "copy":
      return (
        <svg {...common}>
          <rect x="8" y="8" width="12" height="12" rx="2" />
          <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
        </svg>
      );
    case "link":
      return (
        <svg {...common}>
          <path d="M9.5 14.5 14.5 9.5" />
          <path d="M7.2 17.8 5.6 19.4a3.8 3.8 0 0 1-5.4-5.4l3.5-3.5a3.8 3.8 0 0 1 5.4 0" transform="translate(4 -1)" />
          <path d="m16.8 6.2 1.6-1.6a3.8 3.8 0 0 1 5.4 5.4l-3.5 3.5a3.8 3.8 0 0 1-5.4 0" transform="translate(-4 1)" />
        </svg>
      );
    case "logout":
      return (
        <svg {...common}>
          <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4" />
          <path d="M10 8l-4 4 4 4M6 12h10" />
        </svg>
      );
    case "download":
      return (
        <svg {...common}>
          <path d="M12 3v12M7.5 10.5 12 15l4.5-4.5M4 19.5h16" />
        </svg>
      );
    default:
      return null;
  }
}

function Gate({
  access,
  error,
  passcode,
  setPasscode,
  onSubmit,
}: {
  access: Access;
  error: string;
  passcode: string;
  setPasscode: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  const [reveal, setReveal] = useState(false);

  return (
    <main className="admin admin--gate">
      <div className="admin-gate__sky" aria-hidden="true">
        <Starfield count={66} seed={29} />
        <span className="admin-gate__glow admin-gate__glow--one" />
        <span className="admin-gate__glow admin-gate__glow--two" />
        <span className="admin-gate__mandala" />
      </div>

      <a className="admin-gate__back" href="/">
        <span aria-hidden="true">←</span> Return to the invitation
      </a>

      <div className="admin-gate__frame">
        <section className="admin-gate__brand" aria-labelledby="gate-brand-title">
          <CornerFlourish className="admin-gate__corner admin-gate__corner--tl" />
          <CornerFlourish className="admin-gate__corner admin-gate__corner--br" />
          <span className="admin-gate__mark" aria-hidden="true">
            <LotusMark />
          </span>
          <p className="caps">Aayeji Weddings · Private</p>
          <h1 id="gate-brand-title">
            The Response
            <br />
            <em>Atelier</em>
          </h1>
          <p className="admin-gate__quote">
            “Every reply is a guest arriving early — a little promise kept before the
            celebration begins.”
          </p>
          <div className="admin-gate__couple">
            <span className="caps">Aditya &amp; Sanika</span>
            <span aria-hidden="true" />
            <span className="caps">Udaipur · 2026</span>
          </div>
        </section>

        <section className="admin-gate__panel" aria-labelledby="gate-title">
          <span className="admin-gate__lock" aria-hidden="true">
            <Icon name="lock" size={18} />
          </span>
          <p className="caps">A private ledger</p>
          <h2 id="gate-title">Enter the atelier</h2>
          <p className="admin-gate__intro">
            View every family reply, dietary note and celebration preference in one
            place. Export the guest list whenever you need it.
          </p>

          <form className="admin-gate__form" onSubmit={onSubmit}>
            <label htmlFor="atelier-passcode">Atelier passcode</label>
            <div className="admin-gate__field">
              <input
                id="atelier-passcode"
                name="passcode"
                type={reveal ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your passcode"
                value={passcode}
                onChange={(event) => setPasscode(event.target.value)}
                autoFocus
              />
              <button
                type="button"
                className="admin-gate__reveal"
                onClick={() => setReveal((current) => !current)}
                aria-label={reveal ? "Hide passcode" : "Show passcode"}
              >
                {reveal ? "Hide" : "Show"}
              </button>
            </div>

            {error ? (
              <p className="admin-gate__error" role="alert">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              className="admin-btn admin-btn--gold admin-btn--full"
              disabled={access === "checking"}
            >
              {access === "checking" ? (
                <>
                  <span className="admin-spinner" aria-hidden="true" />
                  Opening the ledger…
                </>
              ) : (
                <>
                  Enter the atelier
                  <Icon name="arrow" size={16} />
                </>
              )}
            </button>
          </form>

          <p className="admin-gate__demo">
            Demo passcode <code>royal2026</code>
          </p>

          <OrnamentDivider />

          <p className="admin-gate__privacy">
            Replies are stored privately for the families and are never shown on the
            invitation itself.
          </p>
        </section>
      </div>

      <p className="admin-gate__footer">
        <LotusMark />
        <span>Handcrafted by Aayeji Weddings</span>
        <span aria-hidden="true">·</span>
        <span>Signature Collection</span>
      </p>
    </main>
  );
}

export default function AdminDashboard() {
  const [access, setAccess] = useState<Access>("locked");
  const [passcode, setPasscode] = useState("");
  const [gateError, setGateError] = useState("");
  const [adminKey, setAdminKey] = useState("");
  const [records, setRecords] = useState<RsvpRecord[]>([]);
  const [loadError, setLoadError] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [lastSync, setLastSync] = useState<Date | null>(null);

  const [query, setQuery] = useState("");
  const [attendance, setAttendance] = useState<AttendanceFilter>("all");
  const [eventFilter, setEventFilter] = useState("all");
  const [mealFilter, setMealFilter] = useState("all");
  const [sortMode, setSortMode] = useState<SortMode>("newest");

  const [generatorNames, setGeneratorNames] = useState("");
  const [siteUrl, setSiteUrl] = useState("");

  const [deleteTarget, setDeleteTarget] = useState<RsvpRecord | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [toast, setToast] = useState("");

  const toastTimer = useRef<number | null>(null);
  const cancelDeleteRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
    setSiteUrl(
      configured && /^https?:\/\//i.test(configured)
        ? configured.replace(/\/+$/, "")
        : window.location.origin,
    );
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!deleteTarget) return;
    cancelDeleteRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !deleteBusy) {
        setDeleteTarget(null);
        setDeleteError("");
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("admin-modal-open");
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("admin-modal-open");
    };
  }, [deleteTarget, deleteBusy]);

  function flash(message: string) {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 3600);
  }

  function lock(message = "") {
    setAccess("locked");
    setAdminKey("");
    setRecords([]);
    setLastSync(null);
    setLoadError("");
    setDeleteTarget(null);
    setDeleteError("");
    setGateError(message);
  }

  async function unlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const candidate = passcode.trim();
    if (!candidate) {
      setGateError("Please enter the atelier passcode.");
      return;
    }

    setAccess("checking");
    setGateError("");

    try {
      const response = await fetch("/api/rsvp", {
        headers: { "x-admin-key": candidate },
        cache: "no-store",
      });
      const data = (await response.json()) as RsvpListResponse;

      if (!response.ok) {
        throw new Error(data.error ?? "That passcode is not recognised.");
      }

      setAdminKey(candidate);
      setRecords(Array.isArray(data.rsvps) ? data.rsvps : []);
      setPasscode("");
      setLastSync(new Date());
      setAccess("unlocked");
      setLoadError("");
      window.scrollTo(0, 0);
    } catch (error) {
      setAccess("locked");
      setGateError(
        error instanceof Error
          ? error.message
          : "We could not open the ledger. Please try again.",
      );
    }
  }

  async function refresh() {
    if (!adminKey || refreshing) return;
    setRefreshing(true);
    setLoadError("");

    try {
      const response = await fetch("/api/rsvp", {
        headers: { "x-admin-key": adminKey },
        cache: "no-store",
      });

      if (response.status === 401) {
        lock("Your session has expired. Please enter the passcode again.");
        return;
      }

      const data = (await response.json()) as RsvpListResponse;
      if (!response.ok) {
        throw new Error(data.error ?? "The ledger could not be refreshed.");
      }

      setRecords(Array.isArray(data.rsvps) ? data.rsvps : []);
      setLastSync(new Date());
      flash("The ledger is up to date.");
    } catch (error) {
      setLoadError(
        error instanceof Error
          ? error.message
          : "The ledger could not be refreshed. Please try again.",
      );
    } finally {
      setRefreshing(false);
    }
  }

  async function downloadCsv() {
    if (!adminKey) return;
    try {
      const response = await fetch("/api/rsvp/export", {
        headers: { "x-admin-key": adminKey },
        cache: "no-store",
      });

      if (response.status === 401) {
        lock("Your session has expired. Please enter the passcode again.");
        return;
      }

      if (!response.ok) {
        throw new Error("The export could not be prepared.");
      }

      const blob = await response.blob();
      const date = new Date().toISOString().slice(0, 10);
      triggerDownload(blob, `aditya-sanika-rsvp-${date}.csv`);
      flash("The RSVP ledger has been exported.");
    } catch (error) {
      setLoadError(
        error instanceof Error ? error.message : "The export could not be prepared.",
      );
    }
  }

  async function confirmDelete() {
    if (!deleteTarget || deleteBusy) return;
    setDeleteBusy(true);
    setDeleteError("");

    try {
      const response = await fetch("/api/rsvp", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": adminKey,
        },
        body: JSON.stringify({ id: deleteTarget.id }),
      });
      const data = (await response.json()) as { error?: string };

      if (response.status === 401) {
        setDeleteTarget(null);
        lock("Your session has expired. Please enter the passcode again.");
        return;
      }

      if (!response.ok) {
        throw new Error(data.error ?? "That response could not be removed.");
      }

      setRecords((current) =>
        current.filter((record) => record.id !== deleteTarget.id),
      );
      flash(`${deleteTarget.name}'s response has been removed.`);
      setDeleteTarget(null);
    } catch (error) {
      setDeleteError(
        error instanceof Error
          ? error.message
          : "That response could not be removed. Please try again.",
      );
    } finally {
      setDeleteBusy(false);
    }
  }

  const summary = useMemo(() => {
    let attendingFamilies = 0;
    let seats = 0;
    let regrets = 0;

    for (const record of records) {
      if (record.attending === "yes") {
        attendingFamilies += 1;
        seats += Math.max(1, record.guests);
      } else {
        regrets += 1;
      }
    }

    return {
      attendingFamilies,
      seats,
      regrets,
      yesShare:
        records.length > 0 ? Math.round((attendingFamilies / records.length) * 100) : 0,
    };
  }, [records]);

  const eventSummary = useMemo(
    () =>
      wedding.events.map((event) => {
        const families = records.filter(
          (record) => record.attending === "yes" && record.events.includes(event.id),
        );
        return {
          id: event.id,
          name: event.name,
          start: event.start,
          families: families.length,
          seats: families.reduce(
            (total, record) => total + Math.max(1, record.guests),
            0,
          ),
        };
      }),
    [records],
  );

  const filteredRecords = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase("en-IN");
    const filtered = records.filter((record) => {
      const haystack = [
        record.name,
        record.phone,
        record.message,
        record.code,
      ]
        .join(" ")
        .toLocaleLowerCase("en-IN");

      if (needle && !haystack.includes(needle)) return false;
      if (attendance !== "all" && record.attending !== attendance) return false;
      if (eventFilter !== "all" && !record.events.includes(eventFilter)) return false;
      if (mealFilter !== "all" && record.meal !== mealFilter) return false;
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortMode === "name") return a.name.localeCompare(b.name, "en-IN");
      return b.updatedAt.localeCompare(a.updatedAt);
    });
  }, [records, query, attendance, eventFilter, mealFilter, sortMode]);

  const parsedNames = useMemo(() => parseGuestNames(generatorNames), [generatorNames]);
  const guestNames = parsedNames.names;
  const activeFilters =
    (attendance !== "all" ? 1 : 0) +
    (eventFilter !== "all" ? 1 : 0) +
    (mealFilter !== "all" ? 1 : 0);

  function guestLink(name: string): string {
    const base =
      siteUrl.trim().replace(/\/+$/, "") ||
      (typeof window !== "undefined" ? window.location.origin : "");
    return `${base}/?guest=${encodeURIComponent(name)}`;
  }

  function resetFilters() {
    setQuery("");
    setAttendance("all");
    setEventFilter("all");
    setMealFilter("all");
    setSortMode("newest");
  }

  function loadRepliedNames() {
    if (records.length === 0) {
      flash("There are no replies in the ledger yet.");
      return;
    }
    setGeneratorNames(records.map((record) => record.name).join("\n"));
    flash("Replied family names added to the link atelier.");
  }

  async function copyAllLinks() {
    if (guestNames.length === 0) return;
    const text = guestNames
      .map((name) => `${name}\t${guestLink(name)}`)
      .join("\n");
    const copied = await copyText(text);
    flash(
      copied
        ? `${guestNames.length} family ${guestNames.length === 1 ? "link" : "links"} copied.`
        : "Your browser blocked copying. Please use the CSV download instead.",
    );
  }

  async function copyOneLink(name: string) {
    const copied = await copyText(guestLink(name));
    flash(
      copied
        ? `Link for ${name} copied.`
        : "Your browser blocked copying. Please select the preview link manually.",
    );
  }

  function downloadGuestLinks() {
    if (guestNames.length === 0) return;
    const rows = guestNames.map(
      (name) => `${escapeCsv(name)},${escapeCsv(guestLink(name))}`,
    );
    const content = `\uFEFFFamily name,Guest link\r\n${rows.join("\r\n")}\r\n`;
    triggerDownload(
      new Blob([content], { type: "text/csv;charset=utf-8" }),
      "aditya-sanika-family-links.csv",
    );
    flash(`${guestNames.length} family links downloaded.`);
  }

  if (access !== "unlocked") {
    return (
      <Gate
        access={access}
        error={gateError}
        passcode={passcode}
        setPasscode={setPasscode}
        onSubmit={unlock}
      />
    );
  }

  return (
    <main className="admin">
      <div className="admin__ambient" aria-hidden="true">
        <span className="admin__ambient-glow admin__ambient-glow--one" />
        <span className="admin__ambient-glow admin__ambient-glow--two" />
      </div>

      <header className="admin-topbar">
        <a className="admin-topbar__brand" href="/">
          <span className="admin-topbar__mark" aria-hidden="true">
            <LotusMark />
          </span>
          <span>
            <strong>Aayeji</strong>
            <small>Response atelier</small>
          </span>
        </a>

        <div className="admin-topbar__actions">
          <span className="admin-topbar__sync">{formatSyncTime(lastSync)}</span>
          <button
            type="button"
            className="admin-icon-btn"
            onClick={refresh}
            disabled={refreshing}
            aria-label="Refresh responses"
            title="Refresh responses"
          >
            <LedgerIcon
              name="refresh"
              className={refreshing ? "admin-icon-spin" : ""}
            />
          </button>
          <a
            className="admin-icon-btn"
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open the invitation in a new tab"
            title="Open invitation"
          >
            <Icon name="share" size={16} />
          </a>
          <button
            type="button"
            className="admin-btn admin-btn--quiet admin-btn--small"
            onClick={() => lock()}
          >
            <LedgerIcon name="logout" />
            <span>Lock</span>
          </button>
        </div>
      </header>

      <div className="admin__container">
        <section className="admin-hero" aria-labelledby="admin-title">
          <div className="admin-hero__copy">
            <p className="caps admin-hero__kicker">Private response ledger</p>
            <h1 id="admin-title">
              The RSVP
              <em> Atelier</em>
            </h1>
            <p className="admin-hero__lede">
              Every reply to Aditya &amp; Sanika&rsquo;s wedding, gathered in one quiet
              place. Track the guest list, celebrate each yes, and keep every dietary
              note close at hand.
            </p>

            <div className="admin-hero__actions">
              <button
                type="button"
                className="admin-btn admin-btn--gold"
                onClick={refresh}
                disabled={refreshing}
              >
                <LedgerIcon
                  name="refresh"
                  className={refreshing ? "admin-icon-spin" : ""}
                />
                <span>{refreshing ? "Refreshing…" : "Refresh ledger"}</span>
              </button>
              <a className="admin-btn" href="#guest-links">
                <LedgerIcon name="link" />
                <span>Create family links</span>
              </a>
              <button type="button" className="admin-btn admin-btn--ghost" onClick={downloadCsv}>
                <LedgerIcon name="download" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>

          <aside className="admin-hero__card" aria-label="Wedding details">
            <div className="admin-hero__card-head">
              <Monogram />
              <div>
                <p className="caps">The celebration</p>
                <p className="admin-hero__couple">
                  {wedding.groom.name} &amp; {wedding.bride.name}
                </p>
              </div>
            </div>
            <div className="admin-hero__card-row">
              <span>Wedding day</span>
              <strong>
                {weddingDateParts.day} {weddingDateParts.month} {weddingDateParts.year}
              </strong>
            </div>
            <div className="admin-hero__card-row">
              <span>Venue</span>
              <strong>{wedding.venue.name}</strong>
            </div>
            <div className="admin-hero__card-row">
              <span>Replies close</span>
              <strong>{formatDeadline(wedding.rsvpDeadline)}</strong>
            </div>
            <p className="admin-hero__card-note">
              <strong>{formatSyncTime(lastSync)}</strong>
            </p>
          </aside>
        </section>

        {loadError ? (
          <div className="admin-alert" role="alert">
            <div>
              <strong>We could not reach the ledger.</strong>
              <span>{loadError}</span>
            </div>
            <button type="button" className="admin-btn admin-btn--small" onClick={refresh}>
              Try again
            </button>
          </div>
        ) : null}

        <section className="admin-stats" aria-label="RSVP summary">
          <article className="admin-stat">
            <span className="admin-stat__index">01</span>
            <p className="caps">Families replied</p>
            <strong>{records.length}</strong>
            <span>
              {records.length === 1 ? "family in the ledger" : "families in the ledger"}
            </span>
          </article>
          <article className="admin-stat admin-stat--gold">
            <span className="admin-stat__index">02</span>
            <p className="caps">Guests attending</p>
            <strong>{summary.seats}</strong>
            <span>
              {summary.seats === 1 ? "seat confirmed" : "seats confirmed"} across the weekend
            </span>
          </article>
          <article className="admin-stat">
            <span className="admin-stat__index">03</span>
            <p className="caps">Joyful yes</p>
            <strong>{summary.attendingFamilies}</strong>
            <span>{summary.yesShare}% of replies received</span>
          </article>
          <article className="admin-stat">
            <span className="admin-stat__index">04</span>
            <p className="caps">Regrets</p>
            <strong>{summary.regrets}</strong>
            <span>with love from afar</span>
          </article>
        </section>

        <section className="admin-events" aria-labelledby="admin-events-title">
          <header className="admin-section-head admin-section-head--compact">
            <div>
              <p className="caps">Celebration by celebration</p>
              <h2 id="admin-events-title">The weekend roster</h2>
            </div>
          </header>

          <div className="admin-events__grid">
            {eventSummary.map((event, index) => (
              <article className="admin-event-card" key={event.id}>
                <span className="admin-event-card__number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="admin-event-card__name">
                  <p className="caps">{formatEventDateShort(event.start)}</p>
                  <h3>{event.name}</h3>
                </div>
                <div className="admin-event-card__figures">
                  <span>
                    <strong>{event.families}</strong>
                    {event.families === 1 ? " family" : " families"}
                  </span>
                  <span>
                    <strong>{event.seats}</strong>
                    {event.seats === 1 ? " seat" : " seats"}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="admin-ledger" id="responses" aria-labelledby="ledger-title">
          <header className="admin-section-head">
            <div>
              <p className="caps">Live RSVP ledger</p>
              <h2 id="ledger-title">Family responses</h2>
            </div>
            <div className="admin-section-head__tools">
              <span className="admin-ledger__count" aria-live="polite">
                {filteredRecords.length} of {records.length} shown
              </span>
              <button
                type="button"
                className="admin-btn admin-btn--small"
                onClick={downloadCsv}
              >
                <LedgerIcon name="download" />
                <span>Export CSV</span>
              </button>
            </div>
          </header>

          <div className="admin-filters">
            <label className="admin-search">
              <span className="sr-only">Search responses</span>
              <LedgerIcon name="search" size={17} />
              <input
                type="search"
                placeholder="Search a family, phone number or note…"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>

            <label className="admin-select">
              <span className="sr-only">Filter by attendance</span>
              <select
                value={attendance}
                onChange={(event) =>
                  setAttendance(event.target.value as AttendanceFilter)
                }
              >
                <option value="all">All replies</option>
                <option value="yes">Joyfully yes</option>
                <option value="no">Regrets</option>
              </select>
              <Icon name="chevron" size={13} />
            </label>

            <label className="admin-select">
              <span className="sr-only">Filter by celebration</span>
              <select
                value={eventFilter}
                onChange={(event) => setEventFilter(event.target.value)}
              >
                <option value="all">Every celebration</option>
                {wedding.events.map((event) => (
                  <option key={event.id} value={event.id}>
                    {event.name}
                  </option>
                ))}
              </select>
              <Icon name="chevron" size={13} />
            </label>

            <label className="admin-select">
              <span className="sr-only">Filter by meal</span>
              <select
                value={mealFilter}
                onChange={(event) => setMealFilter(event.target.value)}
              >
                <option value="all">Every meal</option>
                {Object.entries(MEAL_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <Icon name="chevron" size={13} />
            </label>

            <label className="admin-select">
              <span className="sr-only">Sort responses</span>
              <select
                value={sortMode}
                onChange={(event) => setSortMode(event.target.value as SortMode)}
              >
                <option value="newest">Newest reply</option>
                <option value="name">Family name A–Z</option>
              </select>
              <Icon name="chevron" size={13} />
            </label>

            {activeFilters > 0 || query ? (
              <button
                type="button"
                className="admin-filters__reset"
                onClick={resetFilters}
              >
                Clear{activeFilters > 0 ? ` ${activeFilters}` : ""}
              </button>
            ) : null}
          </div>

          {filteredRecords.length === 0 ? (
            <div className="admin-empty">
              <span className="admin-empty__mark" aria-hidden="true">
                <LotusMark />
              </span>
              <p className="caps">
                {records.length === 0 ? "Awaiting the first reply" : "No matches"}
              </p>
              <h3>
                {records.length === 0
                  ? "The ledger is ready for its first family."
                  : "No replies answer this search."}
              </h3>
              <p>
                {records.length === 0
                  ? "Replies sent through the invitation will appear here, ready to export."
                  : "Try a different name or clear the filters to see every response."}
              </p>
              {records.length > 0 ? (
                <button
                  type="button"
                  className="admin-btn admin-btn--small"
                  onClick={resetFilters}
                >
                  Clear all filters
                </button>
              ) : null}
            </div>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <caption className="sr-only">
                  RSVP responses from invited families
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Family</th>
                    <th scope="col">Reply</th>
                    <th scope="col">Guests</th>
                    <th scope="col">Celebrations</th>
                    <th scope="col">Meal</th>
                    <th scope="col">Received</th>
                    <th scope="col">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.map((record) => (
                    <Fragment key={record.id}>
                      <tr className="admin-table__row">
                        <td data-label="Family" className="admin-table__family">
                          <strong>{record.name}</strong>
                          {record.phone ? (
                            <a
                              href={`https://wa.me/${record.phone.replace(/\D/g, "")}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Message ${record.name} on WhatsApp`}
                            >
                              <Icon name="whatsapp" size={12} />
                              <span>{record.phone}</span>
                            </a>
                          ) : (
                            <span className="admin-table__muted">No phone shared</span>
                          )}
                        </td>
                        <td data-label="Reply">
                          <span
                            className={`admin-chip ${
                              record.attending === "yes"
                                ? "admin-chip--yes"
                                : "admin-chip--no"
                            }`}
                          >
                            {record.attending === "yes" ? "Joyfully yes" : "Regret"}
                          </span>
                        </td>
                        <td data-label="Guests">
                          <span className="admin-table__number">
                            {record.attending === "yes" ? record.guests : "—"}
                          </span>
                        </td>
                        <td data-label="Celebrations" className="admin-table__events">
                          {record.events.length > 0 ? (
                            <span className="admin-chip-list">
                              {record.events.map((eventId) => (
                                <span
                                  className="admin-chip admin-chip--event"
                                  key={eventId}
                                >
                                  {EVENT_LABELS.get(eventId) ?? eventId}
                                </span>
                              ))}
                            </span>
                          ) : (
                            <span className="admin-table__muted">None</span>
                          )}
                        </td>
                        <td data-label="Meal">
                          <span className="admin-table__meal">
                            {record.attending === "yes"
                              ? MEAL_LABELS[record.meal] ?? record.meal
                              : "—"}
                          </span>
                        </td>
                        <td data-label="Received">
                          <time
                            className="admin-table__time"
                            dateTime={record.updatedAt}
                          >
                            {formatUpdated(record.updatedAt)}
                          </time>
                          {record.createdAt !== record.updatedAt ? (
                            <span className="admin-table__edited">edited</span>
                          ) : null}
                        </td>
                        <td className="admin-table__actions">
                          <button
                            type="button"
                            className="admin-remove"
                            onClick={() => {
                              setDeleteError("");
                              setDeleteTarget(record);
                            }}
                            aria-label={`Remove response from ${record.name}`}
                            title="Remove response"
                          >
                            <LedgerIcon name="trash" size={15} />
                          </button>
                        </td>
                      </tr>
                      {record.message ? (
                        <tr className="admin-table__note-row">
                          <td className="admin-table__note-cell" colSpan={7}>
                            <span className="admin-table__note-label">Note</span>
                            <p className="admin-table__note">“{record.message}”</p>
                          </td>
                        </tr>
                      ) : null}
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section
          className="admin-linkstudio"
          id="guest-links"
          aria-labelledby="linkstudio-title"
        >
          <header className="admin-section-head">
            <div>
              <p className="caps">The link atelier</p>
              <h2 id="linkstudio-title">Personal family links</h2>
            </div>
            <p className="admin-linkstudio__limit">
              Up to <strong>300</strong> family links
            </p>
          </header>

          <div className="admin-linkstudio__grid">
            <div className="admin-linkstudio__form">
              <label htmlFor="family-names">Family names</label>
              <p className="admin-field-hint">
                One family per line. Each link opens the invitation with a personal
                greeting for that family.
              </p>
              <textarea
                id="family-names"
                rows={8}
                value={generatorNames}
                onChange={(event) => setGeneratorNames(event.target.value)}
                placeholder={"The Mehta Family\nThe Sharma Family\nMr & Mrs Iyer"}
                maxLength={20000}
              />

              <div className="admin-linkstudio__meta">
                <button
                  type="button"
                  className="admin-text-btn"
                  onClick={loadRepliedNames}
                >
                  Use replied families
                </button>
                <span
                  className={`admin-linkstudio__count ${
                    parsedNames.truncated ? "is-over" : ""
                  }`}
                  aria-live="polite"
                >
                  {guestNames.length} / {MAX_LINKS} links
                </span>
              </div>

              {parsedNames.truncated ? (
                <p className="admin-linkstudio__warning">
                  Only the first {MAX_LINKS} unique family names are included. Remove a
                  few names to create a complete link sheet.
                </p>
              ) : null}
              {parsedNames.unique > 0 &&
              parsedNames.unique < parsedNames.entries ? (
                <p className="admin-linkstudio__hint">
                  {parsedNames.entries - parsedNames.unique} duplicate{" "}
                  {parsedNames.entries - parsedNames.unique === 1 ? "entry" : "entries"}{" "}
                  removed.
                </p>
              ) : null}

              <label htmlFor="link-base" className="admin-linkstudio__base-label">
                Invitation address
              </label>
              <input
                id="link-base"
                type="url"
                value={siteUrl}
                onChange={(event) => setSiteUrl(event.target.value)}
                placeholder="https://aditya-weds-sanika.com"
                spellCheck={false}
              />
              <p className="admin-field-hint">
                Your live domain, without a trailing slash. Change this after connecting
                a custom domain.
              </p>

              <div className="admin-linkstudio__actions">
                <button
                  type="button"
                  className="admin-btn admin-btn--gold"
                  onClick={copyAllLinks}
                  disabled={guestNames.length === 0}
                >
                  <LedgerIcon name="copy" />
                  <span>Copy all links</span>
                </button>
                <button
                  type="button"
                  className="admin-btn"
                  onClick={downloadGuestLinks}
                  disabled={guestNames.length === 0}
                >
                  <LedgerIcon name="download" />
                  <span>Download link sheet</span>
                </button>
              </div>
            </div>

            <aside className="admin-linkstudio__preview" aria-labelledby="preview-title">
              <div className="admin-linkstudio__preview-head">
                <div>
                  <p className="caps">A private welcome</p>
                  <h3 id="preview-title">Link preview</h3>
                </div>
                <span>{guestNames.length > 0 ? `${guestNames.length} ready` : "Waiting"}</span>
              </div>

              {guestNames.length === 0 ? (
                <div className="admin-linkstudio__empty">
                  <span aria-hidden="true">
                    <LedgerIcon name="link" size={22} />
                  </span>
                  <p>Add family names to compose their personal invitation links.</p>
                </div>
              ) : (
                <>
                  <ul className="admin-link-list">
                    {guestNames.slice(0, 6).map((name) => {
                      const link = guestLink(name);
                      return (
                        <li key={name}>
                          <div className="admin-link-list__text">
                            <strong>{name}</strong>
                            <span title={link}>{link}</span>
                          </div>
                          <div className="admin-link-list__actions">
                            <a
                              href={link}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Preview the invitation for ${name}`}
                            >
                              Open
                            </a>
                            <button
                              type="button"
                              onClick={() => copyOneLink(name)}
                              aria-label={`Copy the invitation link for ${name}`}
                            >
                              Copy
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                  {guestNames.length > 6 ? (
                    <p className="admin-linkstudio__more">
                      + {guestNames.length - 6} more included in the copy and download.
                    </p>
                  ) : null}
                  <p className="admin-linkstudio__preview-note">
                    <Icon name="lock" size={13} />
                    Links are unlisted and safe to share privately with each family.
                  </p>
                </>
              )}
            </aside>
          </div>

          <p className="admin-linkstudio__footnote">
            <LotusMark />
            Included in the Signature Collection: up to 300 personalised family links,
            RSVP dashboard and export, and three rounds of refinement.
          </p>
        </section>

        <footer className="admin-footer">
          <span>
            Private atelier for {wedding.groom.name} &amp; {wedding.bride.name} ·{" "}
            {wedding.venue.name}
          </span>
          <div>
            <a href="/studio">The Signature package</a>
            <span aria-hidden="true">·</span>
            <a href="/" target="_blank" rel="noopener noreferrer">
              Open invitation
            </a>
          </div>
        </footer>
      </div>

      {deleteTarget ? (
        <div
          className="admin-modal"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !deleteBusy) {
              setDeleteTarget(null);
              setDeleteError("");
            }
          }}
        >
          <div
            className="admin-modal__card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-title"
          >
            <span className="admin-modal__icon" aria-hidden="true">
              <LedgerIcon name="trash" size={20} />
            </span>
            <p className="caps">Remove response</p>
            <h2 id="delete-title">Let this reply go?</h2>
            <p className="admin-modal__copy">
              This will permanently remove <strong>{deleteTarget.name}</strong>&rsquo;s
              response from the ledger. The family can always reply again through their
              invitation link.
            </p>

            {deleteError ? (
              <p className="admin-modal__error" role="alert">
                {deleteError}
              </p>
            ) : null}

            <div className="admin-modal__actions">
              <button
                ref={cancelDeleteRef}
                type="button"
                className="admin-btn"
                onClick={() => {
                  setDeleteTarget(null);
                  setDeleteError("");
                }}
                disabled={deleteBusy}
              >
                Keep response
              </button>
              <button
                type="button"
                className="admin-btn admin-btn--danger"
                onClick={confirmDelete}
                disabled={deleteBusy}
              >
                {deleteBusy ? (
                  <>
                    <span className="admin-spinner" aria-hidden="true" />
                    Removing…
                  </>
                ) : (
                  <>
                    <LedgerIcon name="trash" />
                    Remove response
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <div
        className={`admin-toast ${toast ? "is-visible" : ""}`}
        role="status"
        aria-live="polite"
      >
        <Icon name="check" size={15} />
        <span>{toast}</span>
      </div>
    </main>
  );
}
