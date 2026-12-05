export type EnquiryEmailPayload = {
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

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "BW";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function buildWhatsAppUrl(phone: string, reference: string, fullName: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 7) return null;
  const text = `Hi ${fullName}, thanks for contacting BUILTWITH regarding your enquiry (${reference}).`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

function formatDateBadge() {
  return new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });
}

/**
 * Builds a vibrant, colorful, email-client-safe HTML notification with
 * color-coded summary cards, rich gradients, and inline CSS for Gmail & Apple Mail.
 */
export function buildEnquiryEmailHtml(payload: EnquiryEmailPayload): string {
  const ref = escapeHtml(payload.reference);
  const name = escapeHtml(payload.fullName);
  const initials = escapeHtml(getInitials(payload.fullName));
  const email = escapeHtml(payload.email);
  const phone = escapeHtml(payload.phone);
  const company = escapeHtml(payload.company?.trim() || "Not specified");
  const service = escapeHtml(payload.service);
  const budget = escapeHtml(payload.budget?.trim() || "Not decided yet");
  const timeline = escapeHtml(payload.timeline?.trim() || "Not specified");
  const sourcePage = escapeHtml(payload.sourcePage?.trim() || "/");
  const description = escapeHtml(payload.description).replace(/\n/g, "<br />");
  const submittedAt = escapeHtml(formatDateBadge());

  const replyHref = `mailto:${encodeURIComponent(payload.email.trim())}?subject=${encodeURIComponent(
    `Re: Your BUILTWITH Project Enquiry (${payload.reference})`,
  )}`;
  const telHref = `tel:${encodeURIComponent(payload.phone.replace(/[^+\d]/g, ""))}`;
  const waHref = buildWhatsAppUrl(payload.phone, payload.reference, payload.fullName);

  const preheader = escapeHtml(
    `New project enquiry (${payload.reference}) from ${payload.fullName} — ${payload.service}.`,
  );

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New Enquiry ${ref} — BUILTWITH</title>
  </head>
  <body style="margin:0;padding:0;background-color:#071316;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;-webkit-font-smoothing:antialiased;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
      ${preheader}
    </div>

    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:linear-gradient(180deg,#051014 0%,#091e24 50%,#071316 100%);background-color:#071316;padding:30px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:640px;background-color:#ffffff;border-radius:20px;overflow:hidden;border:1px solid #1e3a40;box-shadow:0 24px 60px rgba(0,0,0,0.45);">
            <!-- Rainbow / Aurora Top Bar -->
            <tr>
              <td height="6" style="background:linear-gradient(90deg,#14b8a6 0%,#06b6d4 35%,#3b82f6 70%,#8b5cf6 100%);background-color:#14b8a6;font-size:0;line-height:0;">&nbsp;</td>
            </tr>

            <!-- Colorful Gradient Hero Header -->
            <tr>
              <td style="background-color:#0b2429;background:linear-gradient(135deg,#041c1b 0%,#0d6e66 42%,#0284c7 80%,#4f46e5 100%);padding:30px 32px 28px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                  <tr>
                    <td valign="middle" style="font-size:19px;font-weight:800;letter-spacing:0.22em;color:#ffffff;">
                      BUILT<span style="color:#67e8f9;">WITH</span>
                    </td>
                    <td align="right" valign="middle">
                      <span style="display:inline-block;padding:6px 13px;border-radius:999px;background-color:#fef08a;color:#0f172a;font-size:11px;font-weight:800;letter-spacing:0.08em;font-family:Consolas,'Courier New',monospace;">
                        ${ref}
                      </span>
                    </td>
                  </tr>
                </table>

                <div style="margin-top:20px;">
                  <span style="display:inline-block;padding:4px 11px;border-radius:999px;background-color:rgba(255,255,255,0.18);border:1px solid rgba(255,255,255,0.32);color:#ecfeff;font-size:10px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;">
                    New Project Lead
                  </span>
                </div>

                <h1 style="margin:12px 0 6px;font-size:26px;line-height:1.22;font-weight:800;color:#ffffff;letter-spacing:-0.02em;">
                  ${name} sent a project enquiry
                </h1>
                <p style="margin:0;font-size:14px;line-height:1.5;color:#cffafe;">
                  Interested in <strong style="color:#ffffff;background-color:rgba(6,182,212,0.35);padding:2px 8px;border-radius:6px;">${service}</strong>
                </p>
              </td>
            </tr>

            <!-- Client Profile Highlight Strip -->
            <tr>
              <td style="padding:24px 28px 10px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:linear-gradient(135deg,#f0fdfa 0%,#eff6ff 100%);background-color:#f0fdfa;border:1px solid #bae6fd;border-radius:14px;">
                  <tr>
                    <td style="padding:16px 18px;">
                      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                        <tr>
                          <td width="52" valign="middle">
                            <div style="width:44px;height:44px;border-radius:999px;background:linear-gradient(135deg,#14b8a6 0%,#0284c7 100%);background-color:#0d9488;color:#ffffff;font-size:16px;font-weight:800;line-height:44px;text-align:center;">
                              ${initials}
                            </div>
                          </td>
                          <td valign="middle" style="padding-left:12px;">
                            <p style="margin:0;font-size:16px;font-weight:700;color:#0f172a;">
                              ${name}
                            </p>
                            <p style="margin:3px 0 0;font-size:13px;">
                              <a href="${replyHref}" style="color:#0d9488;font-weight:600;text-decoration:none;">${email}</a>
                              <span style="color:#94a3b8;"> &bull; </span>
                              <a href="${telHref}" style="color:#0284c7;font-weight:600;text-decoration:none;">${phone}</a>
                            </p>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Color-coded 2x2 Key Metrics Cards -->
            <tr>
              <td style="padding:10px 28px 6px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                  <tr>
                    <!-- Card 1: Service (Teal) -->
                    <td width="49%" valign="top" style="background-color:#f0fdfa;border:1px solid #99f6e4;border-top:4px solid #14b8a6;border-radius:12px;padding:13px 14px;">
                      <p style="margin:0;font-size:10px;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:#0f766e;">
                        Service Needed
                      </p>
                      <p style="margin:5px 0 0;font-size:14px;font-weight:700;color:#134e4a;line-height:1.35;">
                        ${service}
                      </p>
                    </td>
                    <td width="2%">&nbsp;</td>
                    <!-- Card 2: Budget (Emerald) -->
                    <td width="49%" valign="top" style="background-color:#ecfdf5;border:1px solid #a7f3d0;border-top:4px solid #10b981;border-radius:12px;padding:13px 14px;">
                      <p style="margin:0;font-size:10px;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:#047857;">
                        Estimated Budget
                      </p>
                      <p style="margin:5px 0 0;font-size:14px;font-weight:700;color:#064e3b;line-height:1.35;">
                        ${budget}
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td colspan="3" height="10" style="font-size:0;line-height:0;">&nbsp;</td>
                  </tr>
                  <tr>
                    <!-- Card 3: Timeline (Sky Blue) -->
                    <td width="49%" valign="top" style="background-color:#f0f9ff;border:1px solid #bae6fd;border-top:4px solid #0ea5e9;border-radius:12px;padding:13px 14px;">
                      <p style="margin:0;font-size:10px;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:#0369a1;">
                        Expected Timeline
                      </p>
                      <p style="margin:5px 0 0;font-size:14px;font-weight:700;color:#0c4a6e;line-height:1.35;">
                        ${timeline}
                      </p>
                    </td>
                    <td width="2%">&nbsp;</td>
                    <!-- Card 4: Company (Indigo/Violet) -->
                    <td width="49%" valign="top" style="background-color:#eef2ff;border:1px solid #c7d2fe;border-top:4px solid #6366f1;border-radius:12px;padding:13px 14px;">
                      <p style="margin:0;font-size:10px;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:#4338ca;">
                        Company / Brand
                      </p>
                      <p style="margin:5px 0 0;font-size:14px;font-weight:700;color:#312e81;line-height:1.35;">
                        ${company}
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Project Scope Box -->
            <tr>
              <td style="padding:14px 28px 8px;">
                <p style="margin:0 0 8px;font-size:11px;font-weight:800;letter-spacing:0.16em;text-transform:uppercase;color:#0284c7;">
                  Project Scope &amp; Requirements
                </p>
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#f8fafc;border:1px solid #cbd5e1;border-left:5px solid #06b6d4;border-radius:12px;">
                  <tr>
                    <td style="padding:16px 18px;font-size:14px;line-height:1.7;color:#1e293b;">
                      ${description}
                    </td>
                  </tr>
                </table>
                <p style="margin:10px 0 0;font-size:11px;color:#64748b;">
                  Submitted from <span style="display:inline-block;padding:2px 8px;border-radius:999px;background-color:#f1f5f9;color:#334155;font-family:Consolas,'Courier New',monospace;">${sourcePage}</span>
                </p>
              </td>
            </tr>

            <!-- Colorful CTA Buttons -->
            <tr>
              <td style="padding:18px 28px 26px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="border-radius:999px;background:linear-gradient(90deg,#14b8a6 0%,#0284c7 100%);background-color:#0d9488;">
                      <a href="${replyHref}" style="display:inline-block;padding:12px 22px;font-size:13px;font-weight:700;letter-spacing:0.03em;color:#ffffff;text-decoration:none;border-radius:999px;">
                        Reply to ${name}
                      </a>
                    </td>
                    ${
                      waHref
                        ? `<td width="10">&nbsp;</td>
                    <td style="border-radius:999px;background-color:#16a34a;">
                      <a href="${waHref}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:12px 20px;font-size:13px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:999px;">
                        Chat on WhatsApp
                      </a>
                    </td>`
                        : ""
                    }
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Dark Branded Footer -->
            <tr>
              <td style="background-color:#071316;padding:18px 28px;border-top:1px solid #164e63;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                  <tr>
                    <td style="font-size:11px;line-height:1.6;color:#94a3b8;">
                      <strong style="color:#5eead4;letter-spacing:0.12em;">BUILTWITH</strong> &middot; Built With Vision. Driven by Innovation.<br />
                      Received ${submittedAt} IST &middot; Reply directly to reach <span style="color:#e2e8f0;">${email}</span>.
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildEnquiryEmailText(payload: EnquiryEmailPayload): string {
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

  return [
    `New project enquiry — BUILTWITH (${payload.reference})`,
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Project description:",
    payload.description,
  ].join("\n");
}
