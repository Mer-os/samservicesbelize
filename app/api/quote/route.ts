import { neon } from "@neondatabase/serverless";

// Saves quote requests to Neon Postgres when DATABASE_URL is set.
// Table is created on first use, so no migration step is needed.
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }
  const str = (k: string, max = 2000) => String(body[k] ?? "").trim().slice(0, max);
  const entry = {
    name: str("name", 120),
    phone: str("phone", 40),
    service: str("service", 300),
    location: str("location", 200),
    timing: str("timing", 80),
    details: str("details"),
  };
  if (!entry.name || !entry.phone) {
    return Response.json({ ok: false, error: "Name and phone are required" }, { status: 422 });
  }

  const url = process.env.DATABASE_URL;
  if (!url) {
    console.log("[quote] no DATABASE_URL set, request not stored", entry);
    return Response.json({ ok: true, stored: false });
  }

  const sql = neon(url);
  await sql`CREATE TABLE IF NOT EXISTS quote_requests (
    id bigserial PRIMARY KEY,
    created_at timestamptz NOT NULL DEFAULT now(),
    name text NOT NULL, phone text NOT NULL, service text, location text, timing text, details text
  )`;
  await sql`INSERT INTO quote_requests (name, phone, service, location, timing, details)
    VALUES (${entry.name}, ${entry.phone}, ${entry.service}, ${entry.location}, ${entry.timing}, ${entry.details})`;
  return Response.json({ ok: true, stored: true });
}
