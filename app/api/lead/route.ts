// Save as: app/api/lead/route.ts
// Set LEAD_WEBHOOK_URL in .env.local (and in your hosting dashboard). It is read only on the server.
import { NextResponse } from "next/server";

export const runtime = "nodejs";

// Simple in-memory limiter (per server instance). For production at scale, use Upstash/Redis or your host's rate limiting.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_HITS;
}

const PHONE = /^(09\d{9}|\+639\d{9})$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "Too many requests" }, { status: 429 });

  let form: FormData;
  try { form = await request.formData(); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }

  const firstName = String(form.get("firstName") || "").trim();
  const lastName = String(form.get("lastName") || "").trim();
  const email = String(form.get("email") || "").trim();
  const phone = String(form.get("phone") || "").trim().replace(/[ -]/g, "");
  const consent = String(form.get("consent") || "") === "yes";

  if (firstName.length < 2 || lastName.length < 2 || !EMAIL.test(email) || !PHONE.test(phone) || !consent) {
    return NextResponse.json({ ok: false, error: "Invalid details" }, { status: 400 });
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) {
    if (process.env.NODE_ENV === "production") {
      console.error("LEAD_WEBHOOK_URL is not set; lead was NOT saved.");
      return NextResponse.json({ ok: false, error: "Not configured" }, { status: 503 });
    }
    console.log("[dev] lead (not forwarded, no LEAD_WEBHOOK_URL):", { firstName, lastName, email, phone });
    return NextResponse.json({ ok: true });
  }

  try {
    const body = new URLSearchParams({
      firstName, lastName, email, phone,
      consent: "yes",
      consentAt: new Date().toISOString(),
      source: "free-blueprint-landing",
    });
    const res = await fetch(webhook, { method: "POST", body, redirect: "follow" });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Lead webhook failed:", err);
    return NextResponse.json({ ok: false, error: "Upstream failed" }, { status: 502 });
  }
}