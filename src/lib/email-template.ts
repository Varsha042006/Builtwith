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
 * Builds a responsive, email-client-safe HTML notification matching
 * BUILTWITH's dark-teal visual identity with inline styles for Gmail and Apple Mail.
 */
export function buildEnquiryEmailHtml(payload: EnquiryEmailPayload): string {
  const ref = escapeHtml(payload.reference);
  const name = escapeHtml(payload.fullName);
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
    `New project enquiry (${payload.reference}) from ${payload.fullName} for ${payload.service}.`,
  );

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New Enquiry ${ref} — BUILTWITH</title>
  </head>
  <body style="margin:0;padding:0;background-color:#eef3f2;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f1d1c;-webkit-font-smoothing:antialiased;">
    <!-- Hidden inbox preview text -->
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
      ${preheader}
    </div>

    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#eef3f2;padding:28px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:640px;background-color:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #d5e3e0;box-shadow:0 18px 45px rgba(6,24,22,0.08);">
            <!-- Top teal accent bar -->
            <tr>
              <td height="5" style="background:linear-gradient(90deg,#0d9488 0%,#2dd4bf 55%,#56f0da 100%);background-color:#14b8a6;font-size:0;line-height:0;">&nbsp;</td>
            </tr>

            <!-- Dark obsidian brand header -->
            <tr>
              <td style="background-color:#061010;background:linear-gradient(145deg,#050b0b 0%,#0b1e1d 65%,#0f2c29 100%);padding:28px 32px 26px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                  <tr>
                    <td valign="middle" style="font-size:18px;font-weight:700;letter-spacing:0.22em;color:#ffffff;">
                      BUILT<span style="color:#56f0da;">WITH</span>
                    </td>
                    <td align="right" valign="middle">
                      <span style="display:inline-block;padding:5px 12px;border-radius:999px;border:1px solid rgba(86,240,218,0.35);background-color:rgba(20,184,166,0.14);color:#92fbe8;font-size:11px;font-weight:600;letter-spacing:0.1em;font-family:Consolas,'Courier New',monospace;">
                        ${ref}
                      </span>
                    </td>
                  </tr>
                </table>

                <p style="margin:20px 0 6px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:#56f0da;">
                  New Project Enquiry
                </p>
                <h1 style="margin:0;font-size:24px;line-height:1.25;font-weight:700;color:#ffffff;letter-spacing:-0.02em;">
                  ${name} wants to work with you
                </h1>
                <p style="margin:8px 0 0;font-size:14px;line-height:1.5;color:#a8c2bf;">
                  Service requested: <strong style="color:#ecfffc;font-weight:600;">${service}</strong>
                </p>
              </td>
            </tr>

            <!-- Quick highlight metrics -->
            <tr>
              <td style="padding:24px 32px 8px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:separate;border-spacing:0;background-color:#f4faf9;border:1px solid #d4eae6;border-radius:12px;">
                  <tr>
                    <td width="50%" valign="top" style="padding:14px 16px;border-right:1px solid #d4eae6;border-bottom:1px solid #d4eae6;">
                      <p style="margin:0;font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#4f736e;">
                        Estimated Budget
                      </p>
                      <p style="margin:4px 0 0;font-size:14px;font-weight:600;color:#0b1f1d;">
                        ${budget}
                      </p>
                    </td>
                    <td width="50%" valign="top" style="padding:14px 16px;border-bottom:1px solid #d4eae6;">
                      <p style="margin:0;font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#4f736e;">
                        Expected Timeline
                      </p>
                      <p style="margin:4px 0 0;font-size:14px;font-weight:600;color:#0b1f1d;">
                        ${timeline}
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td width="50%" valign="top" style="padding:14px 16px;border-right:1px solid #d4eae6;">
                      <p style="margin:0;font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#4f736e;">
                        Company / Brand
                      </p>
                      <p style="margin:4px 0 0;font-size:14px;font-weight:600;color:#0b1f1d;">
                        ${company}
                      </p>
                    </td>
                    <td width="50%" valign="top" style="padding:14px 16px;">
                      <p style="margin:0;font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#4f736e;">
                        Source Page
                      </p>
                      <p style="margin:4px 0 0;font-size:14px;font-weight:600;color:#0b1f1d;">
                        ${sourcePage}
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Client Contact Details -->
            <tr>
              <td style="padding:18px 32px 8px;">
                <p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#0f766e;">
                  Client Contact
                </p>
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border:1px solid #e2ecea;border-radius:12px;border-collapse:separate;border-spacing:0;">
                  <tr>
                    <td width="34%" style="padding:11px 16px;font-size:12px;font-weight:600;color:#526d6a;border-bottom:1px solid #eef4f3;background-color:#fafdfd;">
                      Full Name
                    </td>
                    <td style="padding:11px 16px;font-size:13px;font-weight:600;color:#0d1f1e;border-bottom:1px solid #eef4f3;">
                      ${name}
                    </td>
                  </tr>
                  <tr>
                    <td width="34%" style="padding:11px 16px;font-size:12px;font-weight:600;color:#526d6a;border-bottom:1px solid #eef4f3;background-color:#fafdfd;">
                      Email Address
                    </td>
                    <td style="padding:11px 16px;font-size:13px;border-bottom:1px solid #eef4f3;">
                      <a href="${replyHref}" style="color:#0d9488;font-weight:600;text-decoration:none;">
                        ${email}
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td width="34%" style="padding:11px 16px;font-size:12px;font-weight:600;color:#526d6a;background-color:#fafdfd;">
                      Phone / WhatsApp
                    </td>
                    <td style="padding:11px 16px;font-size:13px;">
                      <a href="${telHref}" style="color:#0d1f1e;font-weight:600;text-decoration:none;">
                        ${phone}
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Project Description -->
            <tr>
              <td style="padding:18px 32px 8px;">
                <p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#0f766e;">
                  Project Scope &amp; Requirements
                </p>
                <div style="padding:16px 18px;border-radius:12px;background-color:#f7fbfa;border:1px solid #dceae7;border-left:4px solid #14b8a6;font-size:14px;line-height:1.68;color:#142826;">
                  ${description}
                </div>
              </td>
            </tr>

            <!-- Primary CTA buttons -->
            <tr>
              <td style="padding:22px 32px 26px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="border-radius:999px;background-color:#14b8a6;">
                      <a href="${replyHref}" style="display:inline-block;padding:12px 22px;font-size:13px;font-weight:700;letter-spacing:0.04em;color:#041c19;text-decoration:none;border-radius:999px;">
                        Reply to ${name}
                      </a>
                    </td>
                    ${
                      waHref
                        ? `<td width="10">&nbsp;</td>
                    <td style="border-radius:999px;border:1px solid #b9dcd6;background-color:#f2faf8;">
                      <a href="${waHref}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:11px 20px;font-size:13px;font-weight:600;color:#0f766e;text-decoration:none;border-radius:999px;">
                        Chat on WhatsApp
                      </a>
                    </td>`
                        : ""
                    }
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:18px 32px;background-color:#f6faf9;border-top:1px solid #e2ecea;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                  <tr>
                    <td style="font-size:11px;line-height:1.5;color:#5d7874;">
                      <strong style="color:#0f766e;letter-spacing:0.08em;">BUILTWITH</strong> &middot; Built With Vision. Driven by Innovation.<br />
                      Received ${submittedAt} IST &middot; Hit Reply to respond directly to ${email}.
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
