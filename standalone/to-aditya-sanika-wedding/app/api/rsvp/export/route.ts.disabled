import { listRsvps, toCsv } from "@/lib/rsvp-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function adminKey(): string {
  return process.env.RSVP_ADMIN_KEY ?? "royal2026";
}

export async function GET(request: Request) {
  if (request.headers.get("x-admin-key") !== adminKey()) {
    return Response.json({ error: "Unauthorised." }, { status: 401 });
  }

  try {
    const records = await listRsvps();
    const csv = toCsv(records);
    const date = new Date().toISOString().slice(0, 10);
    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="aditya-sanika-rsvp-${date}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return Response.json(
      { error: "The export could not be prepared." },
      { status: 500 },
    );
  }
}
