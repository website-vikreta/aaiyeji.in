/**
 * Aaiyeji RSVPs: one Google Sheet per invitation, created automatically. No mail.
 * Runs as aaiyeji.in@gmail.com, so that account owns every sheet and is the only editor.
 * Everyone else (client, developers) gets "anyone with the link can view".
 *
 * SETUP (once, signed in as aaiyeji.in@gmail.com)
 * 1. script.google.com > New project, paste this file.
 * 2. Project Settings > Script properties: SECRET = a long random string (same value as RSVP_SCRIPT_SECRET on the site).
 * 3. Run authorize() once and allow the permissions (Sheets + Drive).
 * 4. Deploy > New deployment > Web app: Execute as Me, Who has access: Anyone. Copy the /exec URL to RSVP_SCRIPT_URL.
 * 5. After editing this code later: Deploy > Manage deployments > edit > New version (the URL stays the same).
 *
 * A new invite's sheet is created only by  scripts/rsvp-sheet.sh <slug>  (needs the secret).
 * An RSVP for a slug without a sheet is refused, so nobody can fill the Drive with sheets through the public form.
 * Each sheet: header, one row per response, and a TOTAL COMING row kept at the very end.
 */

const HEADERS = ["time", "name", "phone", "attending", "guests", "message"];
const TOTAL = "TOTAL COMING";

/** Run once by hand: Google asks for the Sheets + Drive permissions, and a "setup-test" sheet is created (delete it later). Its link is logged. */
function authorize() {
  Logger.log(sheetFor_("setup-test", true).getParent().getUrl());
}

/** The invite's sheet (null if it does not exist and create is false). Created view-only by link, id kept in script property "sheet:<slug>". */
function sheetFor_(slug, create) {
  const props = PropertiesService.getScriptProperties();
  const key = "sheet:" + slug;
  const id = props.getProperty(key);
  if (id) return SpreadsheetApp.openById(id).getSheetByName("RSVPs");
  if (!create) return null;

  const ss = SpreadsheetApp.create("RSVPs: " + slug);
  const sh = ss.getSheets()[0].setName("RSVPs");
  sh.appendRow(HEADERS);
  sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  sh.setFrozenRows(1);
  DriveApp.getFileById(ss.getId()).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  props.setProperty(key, ss.getId());
  return sh;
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
    if (b.action === "sheet") return reply_({ ok: true, url: sheetFor_(b.slug, true).getParent().getUrl() });
    const sh = sheetFor_(b.slug, false);
    if (!sh) return reply_({ ok: false, error: "unknown invitation" });

    // keep the total row last: drop it, add the response, write it again
    const last = sh.getLastRow();
    if (last > 1 && sh.getRange(last, 1).getValue() === TOTAL) sh.deleteRow(last);
    sh.appendRow([new Date(), b.name, "'" + (b.phone || ""), b.attending ? "yes" : "no", b.guests || 0, b.message || ""]);
    const n = sh.getLastRow();
    sh.appendRow([TOTAL, "", "", "", '=SUMIF(D2:D' + n + ',"yes",E2:E' + n + ')', ""]);
    sh.getRange(n + 1, 1, 1, HEADERS.length).setFontWeight("bold").setBackground("#fff2cc");
  } finally {
    lock.releaseLock();
  }
  return reply_({ ok: true });
}
