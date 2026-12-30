#!/usr/bin/env python3
"""Export career applicants from EmailJS history JSON into a CSV and a clickable table PDF.

Usage:
  python3 scripts/export-applicants.py emailjs-history*.json [--out ~/Downloads/aaiyeji-applicants] [--exclude a@x.com,b@y.com]

Get the JSON: dashboard.emailjs.com/admin/history -> DevTools -> Network -> Fetch/XHR -> tick "Disable cache",
reload -> the `history/?user_id=...` request -> Response -> copy into a file. One file per history page.
See .ai/standards/careers.md, "Exporting applicants".
"""
import argparse, csv, html, json, os, re, shutil, subprocess, sys
from datetime import datetime, timedelta

CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
TEST_NAME = re.compile(r"\btest\b|claude", re.I)


def applicants(rows, exclude):
    """Real job applications only, newest per email."""
    seen = {}
    for row in rows:
        p = json.loads(row["template_params"])
        # Dedicated careers template uses job_title / resume_url / candidate_*;
        # older rows sent via the shared enquiry template used occasion / resume.
        if "job_title" in p:
            role = str(p["job_title"]).strip()
            resume = p.get("resume_url")
            name = p.get("candidate_name", "")
            email = p.get("candidate_email", "").strip()
            phone = p.get("candidate_phone", "")
            raw_notes = p.get("notes")
        elif str(p.get("occasion", "")).startswith("Job application:"):
            role = p["occasion"].split(":", 1)[1].strip()
            resume = p.get("resume")
            name = p.get("name", "")
            email = p.get("email", "").strip()
            phone = p.get("mobile", "")
            raw_notes = p.get("applicant_notes")
        else:
            continue  # invitation enquiries and the old pre-Blobs careers flow
        if not isinstance(resume, str) or not resume.startswith("https://aaiyeji.in/"):
            continue  # localhost / deploy-preview tests
        if email.lower() in exclude or email.endswith("@example.com") or TEST_NAME.search(name):
            continue
        ist = datetime.strptime(row["created_at"][:19], "%Y-%m-%dT%H:%M:%S") + timedelta(hours=5, minutes=30)
        a = {
            "Applied (IST)": ist.strftime("%Y-%m-%d %H:%M"),
            "Role": role,
            "Name": name.strip(),
            "Email": email,
            "Phone": phone,
            "Notes": "" if raw_notes in (None, "None", "Not provided") else " ".join(str(raw_notes).split()),
            "Resume link": resume,
            "Status": "New",
            "Owner": "",
        }
        key = email.lower()
        if key not in seen or a["Applied (IST)"] > seen[key]["Applied (IST)"]:
            seen[key] = a
    return sorted(seen.values(), key=lambda a: a["Applied (IST)"], reverse=True)


def wa(phone):
    d = re.sub(r"\D", "", phone)
    if not d:
        return ""
    return d if len(d) > 10 else "91" + d


def table_html(rows):
    e = lambda s: html.escape(s)
    phone_cell = lambda p: f'<a href="https://wa.me/{wa(p)}">{e(p)}</a>' if wa(p) else e(p)
    trs = "".join(
        f"<tr><td>{i}</td><td><b>{e(r['Name'])}</b><br><small>{e(r['Role'])}<br>{e(r['Applied (IST)'])}</small></td>"
        f"<td>{phone_cell(r['Phone'])}</td>"
        f"<td><a href=\"mailto:{e(r['Email'])}\">{e(r['Email'])}</a></td><td><small>{e(r['Notes'])}</small></td>"
        f"<td><a class=btn href=\"{e(r['Resume link'])}\">Open resume</a></td><td></td></tr>"
        for i, r in enumerate(rows, 1)
    )
    return f"""<!doctype html><meta charset=utf-8><style>
@page{{size:A4 landscape;margin:12mm}}body{{font:11px -apple-system,Helvetica,sans-serif;color:#222}}
h1{{font-size:18px;margin:0 0 4px}}p{{margin:0 0 10px;color:#666}}table{{width:100%;border-collapse:collapse}}
th,td{{border:1px solid #ddd;padding:6px;text-align:left;vertical-align:top}}th{{background:#f4e4e1}}
tr{{break-inside:avoid}}small{{color:#666}}a{{color:#7a2433}}.btn{{font-weight:600;white-space:nowrap}}td:last-child{{width:90px}}
</style><h1>Aaiyeji: career applicants</h1>
<p>{len(rows)} candidates · tap phone for WhatsApp, email to write, "Open resume" for the PDF · exported {datetime.now():%d %b %Y}</p>
<table><tr><th>#</th><th>Name / role / applied</th><th>Phone (WhatsApp)</th><th>Email</th><th>Notes</th><th>Resume</th><th>Status</th></tr>{trs}</table>"""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("json", nargs="+")
    ap.add_argument("--out", default=os.path.expanduser("~/Downloads/aaiyeji-applicants"))
    ap.add_argument("--exclude", default="", help="comma-separated team emails whose test submissions to drop")
    args = ap.parse_args()

    rows = [r for f in args.json for r in json.load(open(f))["rows"]]
    found = applicants(rows, {x.strip().lower() for x in args.exclude.split(",") if x.strip()})
    os.makedirs(args.out, exist_ok=True)

    csv_path = os.path.join(args.out, "applicants.csv")
    with open(csv_path, "w", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=list(found[0]) if found else ["Name"])
        w.writeheader()
        w.writerows(found)
    print(f"{len(found)} applicants -> {csv_path}")

    html_path = os.path.join(args.out, "applicants-table.html")
    open(html_path, "w").write(table_html(found))
    chrome = CHROME if os.path.exists(CHROME) else shutil.which("google-chrome") or shutil.which("chromium")
    if chrome:
        pdf = os.path.join(args.out, "Aaiyeji-Applicants-Table.pdf")
        subprocess.run([chrome, "--headless", "--disable-gpu", "--no-pdf-header-footer",
                        f"--print-to-pdf={pdf}", "file://" + os.path.abspath(html_path)], capture_output=True)
        os.remove(html_path)
        print(f"table PDF -> {pdf}")
    else:
        print(f"Chrome not found; open {html_path} and print to PDF")


if __name__ == "__main__":
    sys.exit(main())
