import { NextResponse, type NextRequest } from "next/server";
import { Resend } from "resend";

import { siteConfig } from "@/config/site";
import { formatTime } from "@/lib/hours";
import { formatDateLabel, isBookable } from "@/lib/reservation";
import { makeReservationSchema, type ReservationData } from "@/lib/schemas";

export const runtime = "nodejs";

/* ---------------------------------------------------------------- */
/* Rate limiting: 5 requests per IP per 10 minutes.                 */
/* In-memory, so it's per server instance: enough to stop casual    */
/* spam on a café site. Use Upstash/Redis if you ever need more.    */
/* ---------------------------------------------------------------- */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((ts) => now - ts < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > MAX_REQUESTS;
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function summary(data: ReservationData): { subject: string; rows: [string, string][] } {
  const dateLabel = formatDateLabel(data.date);
  const time = formatTime(data.time);
  return {
    subject: `Table request: ${data.name}, ${data.partySize} guests, ${dateLabel} ${time}`,
    rows: [
      ["Name", data.name],
      ["Phone", `+91 ${data.phone}`],
      ["Date", dateLabel],
      ["Time", time],
      ["Guests", data.partySize],
      ["Occasion", data.occasion || "-"],
      ["Notes", data.notes || "-"],
    ],
  };
}

async function sendEmail(data: ReservationData): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.RESERVATION_TO_EMAIL;
  const { subject, rows } = summary(data);

  if (!apiKey || !to) {
    // Graceful fallback: log the booking so nothing is lost in development.
    console.log(`[reserve] Email not configured (RESEND_API_KEY / RESERVATION_TO_EMAIL). ${subject}`, Object.fromEntries(rows));
    return;
  }

  const from = process.env.RESERVATION_FROM_EMAIL ?? `${siteConfig.brand.shortName} <onboarding@resend.dev>`;
  const waReply = `https://wa.me/91${data.phone}`;
  const html = `
    <div style="font-family:system-ui,sans-serif;font-size:15px;color:#2B2118">
      <h2 style="margin:0 0 12px">New table request</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        ${rows.map(([k, v]) => `<tr><td style="color:#6E5E50">${k}</td><td><strong>${escapeHtml(v)}</strong></td></tr>`).join("")}
      </table>
      <p style="margin-top:16px"><a href="${waReply}">Reply on WhatsApp</a> · <a href="tel:+91${data.phone}">Call</a></p>
    </div>`;
  const text = `${subject}\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nWhatsApp: ${waReply}`;

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({ from, to, subject, html, text });
  if (error) throw new Error(error.message);
}

export async function POST(request: NextRequest) {
  const { reservations, hours } = siteConfig;
  if (!reservations.enabled) return NextResponse.json({ error: "Reservations are closed." }, { status: 404 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many requests. Please wait a few minutes, or message us on WhatsApp." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled in: pretend it worked, send nothing.
  if (body && typeof body === "object" && "company" in body && (body as { company?: unknown }).company) {
    return NextResponse.json({ ok: true });
  }

  const parsed = makeReservationSchema(reservations.minPartySize, reservations.maxPartySize).safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form and try again.", fields: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  if (!isBookable(reservations, hours, parsed.data.date, parsed.data.time)) {
    return NextResponse.json({ error: "That time is no longer available. Please pick another slot." }, { status: 409 });
  }

  try {
    await sendEmail(parsed.data);
  } catch (error) {
    console.error("[reserve] Email failed:", error);
    return NextResponse.json(
      { error: "We couldn't send your request just now. Please message us on WhatsApp instead." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
