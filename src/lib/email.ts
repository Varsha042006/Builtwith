// Server-only module: imported exclusively from route handlers.
import nodemailer from "nodemailer";
import {
  buildEnquiryEmailHtml,
  buildEnquiryEmailText,
  type EnquiryEmailPayload,
} from "@/lib/email-template";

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

  const html = buildEnquiryEmailHtml(payload);
  const text = buildEnquiryEmailText(payload);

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
