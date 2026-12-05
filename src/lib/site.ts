import { siteConfig } from "@/config/site";

export function absoluteUrl(path = "/") {
  const base = siteConfig.url.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function whatsappHref(
  number: string | null,
  message = "Hello BUILTWITH! I would like to discuss a project.",
) {
  if (!number) return null;
  const digits = number.replace(/\D/g, "");
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function gmailHref(email: string, subject?: string) {
  const encTo = encodeURIComponent(email.trim());
  if (!subject) {
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encTo}`;
  }
  const encSubject = encodeURIComponent(subject.trim());
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encTo}&su=${encSubject}`;
}

export function mailtoHref(email: string, subject?: string) {
  return gmailHref(email, subject);
}

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}
