/**
 * Aaiyeji RSVPs: Google Sheet as the database + one summary mail per invite at 10pm IST.
 * Paste this file into the Apps Script editor of a Google Sheet (Extensions > Apps Script).
 *
 * SETUP (once)
 * 1. Sheet tab "Config", header row then one row per invite:  slug | couple | to_email
 *      e.g.  chandni-mitesh-wedding | Chandni & Mitesh | couple@example.com
 *    (slug = the part of the invite URL after /to-). A new invite = a new row, no code change.
 * 2. Project Settings > Script properties: (standalone script only: add SHEET_ID = the long id in the sheet's URL between /d/ and /edit). Add SECRET = a long random string (same value as RSVP_SCRIPT_SECRET on the site).
 *    Project Settings > tick "Show appsscript.json" and set "timeZone": "Asia/Kolkata".
 * 3. Run setup() once (grants permissions, creates the "RSVPs" tab, schedules the 10pm mail).
 * 4. Deploy > New deployment > Web app: Execute as Me, Who has access: Anyone. Copy the /exec URL to RSVP_SCRIPT_URL.
 * 5. After editing this code later: Deploy > Manage deployments > edit > New version (the URL stays the same).
 *
 * Mail limit: a free Gmail account can send to 100 recipients a day, Workspace 1500. One mail per invite per day is far below that.
 */

const RSVP_HEADERS = ["time", "slug", "couple", "name", "phone", "attending", "guests", "message", "mailed"];

/** The sheet: opened by SHEET_ID if that script property is set (standalone script), else the sheet this script is bound to. */
function ss_() {
  const id = PropertiesService.getScriptProperties().getProperty("SHEET_ID");
  return id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActive();
}

function setup() {
  const ss = ss_();
  let sh = ss.getSheetByName("RSVPs");
  if (!sh) {
    sh = ss.insertSheet("RSVPs");
    sh.appendRow(RSVP_HEADERS);
    sh.setFrozenRows(1);
  }
  ScriptApp.getProjectTriggers().filter((t) => t.getHandlerFunction() === "sendDigest").forEach((t) => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger("sendDigest").timeBased().everyDays(1).atHour(22).create();
}

function configFor_(slug) {
  const rows = ss_().getSheetByName("Config").getDataRange().getValues().slice(1);
  const row = rows.find((r) => String(r[0]).trim() === slug);
  return row ? { couple: String(row[1]).trim(), email: String(row[2]).trim() } : null;
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  let b;
  try {
    b = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply_({ ok: false, error: "bad json" });
  }
  if (b.secret !== PropertiesService.getScriptProperties().getProperty("SECRET")) return reply_({ ok: false, error: "unauthorized" });
  const cfg = configFor_(String(b.slug || ""));
  if (!cfg) return reply_({ ok: false, error: "unknown invitation" });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    ss_().getSheetByName("RSVPs").appendRow([
      new Date(), b.slug, cfg.couple, b.name, "'" + (b.phone || ""), b.attending ? "yes" : "no", b.guests || 0, b.message || "", "",
    ]);
  } finally {
    lock.releaseLock();
  }
  return reply_({ ok: true });
}

/** Runs daily at 10pm (trigger). Mails every RSVP not yet mailed, one mail per invite, then marks those rows. */
function sendDigest() {
  const sh = ss_().getSheetByName("RSVPs");
  const rows = sh.getDataRange().getValues();
  const pending = {}; // slug -> [{ rowNo, r }]
  for (let i = 1; i < rows.length; i++) {
    if (rows[i][8]) continue;
    (pending[rows[i][1]] = pending[rows[i][1]] || []).push({ rowNo: i + 1, r: rows[i] });
  }
  const tz = Session.getScriptTimeZone();
  const date = Utilities.formatDate(new Date(), tz, "d MMM yyyy");

  Object.keys(pending).forEach((slug) => {
    const cfg = configFor_(slug);
    if (!cfg || !cfg.email) return; // no recipient: leave rows pending, fix Config and they go out next night
    const list = pending[slug];
    const yes = list.filter((x) => x.r[5] === "yes");
    const people = yes.reduce((n, x) => n + Number(x.r[6] || 0), 0);
    const lines = list.map((x, i) => {
      const r = x.r;
      const what = r[5] === "yes" ? "coming, " + r[6] + (Number(r[6]) === 1 ? " person" : " people") : "can't make it";
      return (i + 1) + ". " + r[3] + " | " + what + (r[4] ? " | " + r[4] : "") + " | " + Utilities.formatDate(new Date(r[0]), tz, "h:mm a") + (r[7] ? '\n   "' + r[7] + '"' : "");
    });
    const body =
      cfg.couple + ": RSVPs for " + date + "\n\n" +
      list.length + " new responses: " + yes.length + " coming (" + people + " people), " + (list.length - yes.length) + " can't make it.\n\n" +
      lines.join("\n");
    MailApp.sendEmail({ to: cfg.email, subject: "RSVPs " + date + ": " + cfg.couple + " (" + people + " people coming)", body: body, name: "Aaiyeji" });
    list.forEach((x) => sh.getRange(x.rowNo, 9).setValue(new Date()));
  });
}
