import { NextResponse } from "next/server";
import { db } from "@/db";
import { enquiries } from "@/db/schema";
import { enquirySchema } from "@/lib/enquiry-schema";
import { sendEnquiryNotification } from "@/lib/email";
import { gmailHref, nativeMailtoHref } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Lightweight in-memory throttle. Replace with Upstash/KV for multi-region scale. */
const recent = new Map<string, { count: number; first: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 8;

function rateLimited(ip: string) {
  const now = Date.now();
  const entry = recent.get(ip);
  if (!entry || now - entry.first > WINDOW_MS) {
    recent.set(ip, { count: 1, first: now });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

function makeReference() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const random = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `BW-${stamp}${random}`;
}

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for") ?? "";
  const ip = forwarded.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";

  if (rateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "You have sent several enquiries already. Please wait a little while, or email us directly at builtwith2026@gmail.com.",
      },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "We could not read that request. Please try again." },
      { status: 400 },
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 422 },
    );
  }

  const data = parsed.data;
  if (data.website) {
    // Honeypot filled — pretend success without storing anything.
    return NextResponse.json({ ok: true, reference: "BW-RECEIVED" });
  }

  const reference = makeReference();

  let stored = true;
  try {
    await db.insert(enquiries).values({
      reference,
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      company: data.company || null,
      service: data.service,
      budget: data.budget || null,
      timeline: data.timeline || null,
      description: data.description,
      consent: data.consent,
      sourcePage: data.sourcePage || null,
      emailStatus: "pending",
    });
  } catch (error) {
    stored = false;
    console.error("[enquiries] database insert failed (e.g. database not connected):", error);
  }

  const emailResult = await sendEnquiryNotification({
    reference,
    fullName: data.fullName,
    email: data.email,
    phone: data.phone,
    company: data.company,
    service: data.service,
    budget: data.budget,
    timeline: data.timeline,
    description: data.description,
    sourcePage: data.sourcePage,
  });

  try {
    if (stored) {
      const { eq } = await import("drizzle-orm");
      await db
        .update(enquiries)
        .set({
          emailStatus: emailResult.status,
          emailError: emailResult.status === "sent" ? null : emailResult.reason,
        })
        .where(eq(enquiries.reference, reference));
    }
  } catch (error) {
    console.error("[enquiries] could not update email status", error);
  }

  // Pre-formatted direct Gmail compose link so the enquiry can always be delivered to builtwith2026@gmail.com
  const fallbackSubject = `Project Enquiry (${reference}): ${data.fullName} — ${data.service}`;
  const fallbackBody = `Hello BUILTWITH Team,\n\nI would like to discuss a project with BUILTWITH.\n\nProject Reference: ${reference}\nFull Name: ${data.fullName}\nEmail Address: ${data.email}\nPhone / WhatsApp: ${data.phone}\nCompany: ${data.company || "—"}\nService Needed: ${data.service}\nBudget Range: ${data.budget || "—"}\nExpected Timeline: ${data.timeline || "—"}\n\nProject Scope & Requirements:\n${data.description}\n\nBest regards,\n${data.fullName}`;

  const fallbackGmailUrl = gmailHref("builtwith2026@gmail.com", fallbackSubject, fallbackBody);
  const fallbackMailtoUrl = nativeMailtoHref("builtwith2026@gmail.com", fallbackSubject, fallbackBody);

  return NextResponse.json({
    ok: true,
    reference,
    emailStatus: emailResult.status,
    fallbackGmailUrl,
    fallbackMailtoUrl,
    message:
      emailResult.status === "sent"
        ? "Your enquiry has been delivered directly to builtwith2026@gmail.com."
        : "Your enquiry details have been prepared for builtwith2026@gmail.com.",
  });
}
