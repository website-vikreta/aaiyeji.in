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
 * A registry sheet "Aaiyeji RSVP clients" (private to this account) lists every invite: slug, invite link, sheet link, responses, people coming, last RSVP.
 * A new invite needs nothing here. Its first RSVP, or  scripts/rsvp-sheet.sh <slug>  , creates its sheet.
 * Each sheet: header, one row per response, and a TOTAL COMING row kept at the very end.
 */

const HEADERS = ["time", "name", "phone", "attending", "guests", "message"];
const TOTAL = "TOTAL COMING";

/** Run once by hand: Google asks for the Sheets + Drive permissions, and a "setup-test" sheet is created (delete it later). Its link is logged. */
function authorize() {
  Logger.log(sheetFor_("setup-test").getParent().getUrl());
}

/** The invite's sheet. Created on first use, view-only link sharing, id kept in script property "sheet:<slug>". */
function sheetFor_(slug) {
  const props = PropertiesService.getScriptProperties();
  const key = "sheet:" + slug;
  const id = props.getProperty(key);
  if (id) return SpreadsheetApp.openById(id).getSheetByName("RSVPs");

  const ss = SpreadsheetApp.create("RSVPs: " + slug);
  const sh = ss.getSheets()[0].setName("RSVPs");
  sh.appendRow(HEADERS);
  sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  sh.setFrozenRows(1);
  DriveApp.getFileById(ss.getId()).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  props.setProperty(key, ss.getId());
  return sh;
}

/** Private registry of every invite that has RSVPs. Created on first use, id kept in script property REGISTRY_ID. */
function registry_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty("REGISTRY_ID");
  if (id) return SpreadsheetApp.openById(id).getSheets()[0];
  const ss = SpreadsheetApp.create("Aaiyeji RSVP clients");
  const sh = ss.getSheets()[0].setName("Clients");
  sh.appendRow(["created", "slug", "invite", "rsvp sheet", "responses", "people coming", "last rsvp"]);
  sh.getRange(1, 1, 1, 7).setFontWeight("bold");
  sh.setFrozenRows(1);
  props.setProperty("REGISTRY_ID", ss.getId());
  return sh;
}

/** Row number of this invite in the registry (added if missing). */
function track_(slug, sheetUrl) {
  const reg = registry_();
  const i = reg.getDataRange().getValues().findIndex((r, n) => n > 0 && r[1] === slug);
  if (i > 0) return i + 1;
  reg.appendRow([new Date(), slug, "https://aaiyeji.in/to-" + slug, sheetUrl, 0, 0, ""]);
  return reg.getLastRow();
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
    const sh = sheetFor_(b.slug);
    // the registry is a nice-to-have: if it ever fails, the RSVP is still saved
    let row = 0;
    try {
      row = track_(b.slug, sh.getParent().getUrl());
    } catch (err) {
      console.error("registry: " + err);
    }
    if (b.action === "sheet") return reply_({ ok: true, url: sh.getParent().getUrl(), registry: row ? registry_().getParent().getUrl() : "" });

    // keep the total row last: drop it, add the response, write it again
    const last = sh.getLastRow();
    if (last > 1 && sh.getRange(last, 1).getValue() === TOTAL) sh.deleteRow(last);
    sh.appendRow([new Date(), b.name, "'" + (b.phone || ""), b.attending ? "yes" : "no", b.guests || 0, b.message || ""]);
    const n = sh.getLastRow();
    sh.appendRow([TOTAL, "", "", "", '=SUMIF(D2:D' + n + ',"yes",E2:E' + n + ')', ""]);
    sh.getRange(n + 1, 1, 1, HEADERS.length).setFontWeight("bold").setBackground("#fff2cc");

    if (row) {
      try {
        const rows = sh.getRange(2, 4, n - 1, 2).getValues(); // attending, guests
        const people = rows.reduce((s, r) => s + (r[0] === "yes" ? Number(r[1]) || 0 : 0), 0);
        registry_().getRange(row, 5, 1, 3).setValues([[n - 1, people, new Date()]]);
      } catch (err) {
        console.error("registry: " + err);
      }
    }
  } finally {
    lock.releaseLock();
  }
  return reply_({ ok: true });
}
