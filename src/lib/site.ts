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

export function gmailHref(email: string, subject?: string, body?: string) {
  const params = [`view=cm`, `fs=1`, `to=${encodeURIComponent(email.trim())}`];
  if (subject?.trim()) params.push(`su=${encodeURIComponent(subject.trim())}`);
  if (body?.trim()) params.push(`body=${encodeURIComponent(body.trim())}`);
  return `https://mail.google.com/mail/?${params.join("&")}`;
}

export function nativeMailtoHref(email: string, subject?: string, body?: string) {
  const query: string[] = [];
  if (subject?.trim()) query.push(`subject=${encodeURIComponent(subject.trim())}`);
  if (body?.trim()) query.push(`body=${encodeURIComponent(body.trim())}`);
  const suffix = query.length > 0 ? `?${query.join("&")}` : "";
  return `mailto:${email.trim()}${suffix}`;
}

export function isMobileUserAgent() {
  if (typeof navigator === "undefined") return false;
  return (
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
    (navigator.maxTouchPoints > 1 && /Macintosh/i.test(navigator.userAgent))
  );
}

export function mailtoHref(email: string, subject?: string, body?: string) {
  return gmailHref(email, subject, body);
}

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}
