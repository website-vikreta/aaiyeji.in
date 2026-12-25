/**
 * Aaiyeji RSVP clients: a separate sheet that lists every invite that has an RSVP system.
 * It has NO connection to the RSVP script or the RSVP sheets. Private to aaiyeji.in@gmail.com.
 * Columns: added | slug | invite link | rsvp sheet link
 *
 * SETUP (once, signed in as aaiyeji.in@gmail.com, as its own project)
 * 1. script.google.com > New project "aaiyeji.in registry", paste this file.
 * 2. Project Settings > Script properties: SECRET = a long random string (kept in .env.local as REGISTRY_SCRIPT_SECRET).
 * 3. Run authorize() once and allow. It creates the sheet and logs its link.
 * 4. Deploy > New deployment > Web app: Execute as Me, Who has access: Anyone. Put the /exec URL in .env.local as REGISTRY_SCRIPT_URL.
 * It is only called by scripts/rsvp-sheet.sh on a developer machine, never by the website.
 */

const HEADERS = ["added", "slug", "invite", "rsvp sheet"];

function sheet_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty("SHEET_ID");
  if (id) return SpreadsheetApp.openById(id).getSheets()[0];
  const ss = SpreadsheetApp.create("Aaiyeji RSVP clients");
  const sh = ss.getSheets()[0].setName("Clients");
  sh.appendRow(HEADERS);
  sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  sh.setFrozenRows(1);
  props.setProperty("SHEET_ID", ss.getId());
  return sh;
}

/** Run once by hand: allows permissions, creates the sheet and logs its link. */
function authorize() {
  Logger.log(sheet_().getParent().getUrl());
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
  if (!/^[a-z0-9-]+$/.test(String(b.slug || ""))) return reply_({ ok: false, error: "bad slug" });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = sheet_();
    const exists = sh.getDataRange().getValues().some((r, i) => i > 0 && r[1] === b.slug);
    if (!exists) sh.appendRow([new Date(), b.slug, "https://aaiyeji.in/to-" + b.slug, String(b.sheet || "")]);
    return reply_({ ok: true, added: !exists, url: sh.getParent().getUrl() });
  } finally {
    lock.releaseLock();
  }
}
