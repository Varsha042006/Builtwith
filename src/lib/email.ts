// Server-only module: imported exclusively from route handlers.
import nodemailer from "nodemailer";

type EnquiryEmailPayload = {
  reference: string;
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  service: string;
  budget?: string;
  timeline?: string;
  description: string;
  sourcePage?: string;
};

export type EmailResult =
  | { status: "sent" }
  | { status: "not_configured"; reason: string }
  | { status: "failed"; reason: string };

/**
 * Sends the enquiry notification directly to builtwith2026@gmail.com.
 * Supports:
 *   1. Gmail SMTP via Nodemailer (Set GMAIL_APP_PASSWORD in Vercel)
 *   2. Resend API (Set RESEND_API_KEY and ENQUIRY_FROM_EMAIL in Vercel)
 */
export async function sendEnquiryNotification(
  payload: EnquiryEmailPayload,
): Promise<EmailResult> {
  const gmailPass =
    process.env.GMAIL_APP_PASSWORD?.trim() ||
    process.env.BUILTWITH_EMAIL_PASSWORD?.trim() ||
    process.env.SMTP_PASS?.trim();
  const gmailUser =
    process.env.GMAIL_USER?.trim() ||
    process.env.BUILTWITH_BUSINESS_EMAIL?.trim() ||
    "builtwith2026@gmail.com";
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const resendFrom = process.env.ENQUIRY_FROM_EMAIL?.trim();

  const rows: Array<[string, string]> = [
    ["Reference", payload.reference],
    ["Name", payload.fullName],
    ["Email", payload.email],
    ["Phone / WhatsApp", payload.phone],
    ["Company", payload.company || "—"],
    ["Service", payload.service],
    ["Budget", payload.budget || "—"],
    ["Timeline", payload.timeline || "—"],
    ["Submitted from", payload.sourcePage || "—"],
  ];

  const html = `
    <div style="font-family:Segoe UI,Helvetica,Arial,sans-serif;color:#0b1414;line-height:1.6">
      <h2 style="margin:0 0 4px;color:#0f766e">New project enquiry — BUILTWITH</h2>
      <p style="margin:0 0 18px;color:#4b6360">Reference ${payload.reference}</p>
      <table style="border-collapse:collapse;width:100%;max-width:620px">
        ${rows
          .map(
            ([label, value]) =>
              `<tr><td style="padding:8px 12px;border:1px solid #d7e4e1;background:#f3faf8;font-weight:600;width:38%">${escapeHtml(label)}</td><td style="padding:8px 12px;border:1px solid #d7e4e1">${escapeHtml(value)}</td></tr>`,
          )
          .join("")}
      </table>
      <h3 style="margin:22px 0 6px;color:#0f766e">Project description</h3>
      <p style="white-space:pre-wrap;margin:0">${escapeHtml(payload.description)}</p>
      <p style="margin-top:24px;font-size:12px;color:#6b8280">
        Sent from the BUILTWITH website enquiry form. Reply directly to this email to reach ${escapeHtml(payload.fullName)} (${escapeHtml(payload.email)}).
      </p>
    </div>
  `;

  const text = [
    `New project enquiry — BUILTWITH (${payload.reference})`,
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Project description:",
    payload.description,
  ].join("\n");

  // 1. Direct Gmail SMTP via Nodemailer
  if (gmailPass) {
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: gmailUser,
          pass: gmailPass,
        },
      });

      await transporter.sendMail({
        from: `"BUILTWITH Enquiry" <${gmailUser}>`,
        to: gmailUser,
        replyTo: payload.email,
        subject: `New Enquiry ${payload.reference}: ${payload.fullName} — ${payload.service}`,
        html,
        text,
      });

      return { status: "sent" };
    } catch (error) {
      console.error("[enquiries] Gmail SMTP error:", error);
      return {
        status: "failed",
        reason: error instanceof Error ? error.message : "Gmail SMTP delivery failed",
      };
    }
  }

  // 2. Resend API
  if (apiKey && resendFrom) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: resendFrom,
          to: [gmailUser],
          reply_to: payload.email,
          subject: `New enquiry ${payload.reference} — ${payload.service}`,
          html,
          text,
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      });

      if (!response.ok) {
        const detail = await response.text().catch(() => "");
        return {
          status: "failed",
          reason: `Provider responded ${response.status}${detail ? `: ${detail.slice(0, 300)}` : ""}`,
        };
      }

      return { status: "sent" };
    } catch (error) {
      return {
        status: "failed",
        reason: error instanceof Error ? error.message : "Resend transport error",
      };
    }
  }

  return {
    status: "not_configured",
    reason: "No email sending credentials (GMAIL_APP_PASSWORD or RESEND_API_KEY) found.",
  };
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
