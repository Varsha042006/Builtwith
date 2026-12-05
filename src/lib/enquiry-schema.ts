import { z } from "zod";

/** Shared between the client form and the server route — one source of truth. */
export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "That name is a little too long."),
  email: z
    .string()
    .trim()
    .min(1, "Please add an email address so we can reply.")
    .email("Please enter a valid email address, e.g. name@company.com.")
    .max(254, "That email address is too long."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a phone or WhatsApp number we can reach you on.")
    .max(40, "That number looks too long.")
    .refine(
      (value) => /^[+]?[\d\s().-]{7,}$/.test(value) && (value.match(/\d/g) ?? []).length >= 7,
      "Use digits, spaces and an optional leading + (7–15 digits).",
    ),
  company: z.string().trim().max(160, "That company name is too long.").optional(),
  service: z.string().trim().min(1, "Please choose the service you need.").max(120),
  description: z
    .string()
    .trim()
    .min(20, "Tell us a little more — at least 20 characters about your project.")
    .max(4000, "Please keep the description under 4000 characters."),
  budget: z.string().trim().max(120).optional(),
  timeline: z.string().trim().max(120).optional(),
  consent: z
    .boolean()
    .refine((value) => value, "Please accept the privacy consent to continue."),
  sourcePage: z.string().trim().max(200).optional(),
  /** Spam protection — must stay empty. */
  website: z.string().max(0).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export type EnquiryField = keyof EnquiryInput;

export type EnquiryApiResult = {
  ok: boolean;
  reference?: string;
  emailStatus?: "sent" | "not_configured" | "failed";
  message?: string;
  fieldErrors?: Partial<Record<EnquiryField, string>>;
  fallbackGmailUrl?: string;
  fallbackMailtoUrl?: string;
};
