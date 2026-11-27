/**
 * BUILTWITH — central business configuration.
 * Anything marked PLACEHOLDER must be confirmed by the business before launch.
 * Founder contact details below are approved for public display.
 */

export const siteConfig = {
  name: "BUILTWITH",
  legalName: "BUILTWITH",
  tagline: "Built With Vision. Driven by Innovation.",
  headline: ["We Build Websites", "that grow", "your Business"],
  description:
    "BUILTWITH is a digital solutions agency building modern websites, powerful web applications and intelligent AI/ML solutions for businesses in India and worldwide.",
  shortDescription:
    "A digital solutions studio crafting modern websites, web applications and AI-powered products.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://builtwith.vercel.app",
  locale: "en_IN",
  languages: ["en"] as const,
  plannedLanguages: ["en", "kn", "hi"],
  founded: 2025,
  location: {
    country: "India",
    region: "Karnataka",
    /** PLACEHOLDER — publish a street address only once decided. */
    address: null as string | null,
  },
  // PLACEHOLDER — official business channels, to be supplied by the founders.
  business: {
    /** PLACEHOLDER. Display-only fallback when the env var is absent. */
    email: process.env.NEXT_PUBLIC_BUILTWITH_BUSINESS_EMAIL ?? null,
    /** PLACEHOLDER — E.164 digits only, e.g. 919876543210. */
    whatsappNumber: process.env.NEXT_PUBLIC_BUILTWITH_WHATSAPP_NUMBER ?? null,
    instagram: process.env.NEXT_PUBLIC_BUILTWITH_INSTAGRAM_URL ?? null,
    linkedin: process.env.NEXT_PUBLIC_BUILTWITH_LINKEDIN_URL ?? null,
    github: process.env.NEXT_PUBLIC_BUILTWITH_GITHUB_URL ?? null,
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Our Work", href: "/work" },
    { label: "Our Process", href: "/process" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
  budgets: [
    "Not decided yet",
    "Under ₹25,000 / $300",
    "₹25,000 – ₹75,000 / $300 – $900",
    "₹75,000 – ₹2,00,000 / $900 – $2,400",
    "₹2,00,000+ / $2,400+",
    "I would like guidance",
  ],
  timelines: [
    "As soon as possible",
    "Within 1 month",
    "1 – 2 months",
    "2 – 3 months",
    "3+ months",
    "Flexible / still exploring",
  ],
  privacyConsentLabel:
    "I agree to BUILTWITH storing and processing these details to respond to my enquiry.",
} as const;

export const whatsappGreeting =
  "Hello BUILTWITH! I found your website and would like to discuss a project.";

export type SiteConfig = typeof siteConfig;
