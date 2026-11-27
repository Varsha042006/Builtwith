# BUILTWITH — Digital Solutions Agency Website

> **Built With Vision. Driven by Innovation.**

Production-ready marketing site for BUILTWITH: a cinematic dark/teal agency site built with
Next.js (App Router), React, TypeScript, Tailwind CSS v4, Framer Motion and PostgreSQL (Drizzle ORM).
Includes nine detailed service pages, an interactive circular process diagram, a server-validated
project enquiry pipeline, legal pages, SEO metadata, sitemap, robots and a real contact-efficiency
model (no fabricated clients, statistics or testimonials).

---

## 1. Run locally

```bash
npm install
cp .env.example .env.local          # then fill in the values you have
npx drizzle-kit push                # creates the `enquiries` table
npm run dev                         # http://localhost:3000
```

Production check:

```bash
npm run typecheck
npm run build
npm run start
```

Requirements: Node 20+, PostgreSQL 14+ (or any hosted Postgres).

### Routes

| Route | Purpose |
| --- | --- |
| `/` | Cinematic homepage: hero, about, founders, services, work, why us, circular process, pricing note, FAQ, contact |
| `/about` | Agency story, values, founders |
| `/services` | All nine services + quick links + pricing/process/FAQ |
| `/services/[slug]` | Nine generated detail pages (overview, problems, capabilities, approach, benefits, use cases, FAQs, CTA) |
| `/work` | Honest empty-state portfolio ("Your Project Could Be Here.") + reusable card model |
| `/process` | Interactive circular five-stage process |
| `/contact` | Inline enquiry form, founder contacts, official-channel placeholders |
| `/privacy`, `/terms` | Working legal pages (clearly marked for legal review) |
| `/api/enquiries` | POST-only, Zod-validated, rate-limited enquiry endpoint |
| `/api/health` | Database healthcheck |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, `/manifest.webmanifest` | SEO/PWA infrastructure |

---

## 2. Project architecture

```
src/
├── app/                       # Routes, metadata, SEO files, API handlers
│   ├── api/enquiries/route.ts # Server-side enquiry processing (validation, DB, email)
│   ├── services/[slug]/       # Generated detail pages
│   ├── layout.tsx             # Fonts, global chrome, Organization JSON-LD
│   └── opengraph-image.tsx    # Generated 1200×630 social image
├── components/
│   ├── brand/                 # Logo lockup component
│   ├── forms/                 # EnquiryForm (shared client + server validation)
│   ├── intro/                 # Cinematic BrandIntro (session-aware, reduced-motion safe)
│   ├── layout/                # Header, Footer, FloatingWhatsApp, PageHero
│   ├── providers/             # Enquiry modal context/provider
│   ├── sections/              # Homepage + reusable sections
│   ├── services/              # Service icon mapping
│   ├── ui/                    # Reveal, SectionHeading, StartProjectButton, social icons
│   └── work/                  # Reusable ProjectCard
├── config/
│   ├── assets.ts              # ⭐ Logo, hero video, founder photos (single source)
│   ├── founders.ts            # ⭐ Founder names, roles, contacts, socials, bios
│   └── site.ts                # ⭐ Brand, nav, business channels, budgets, timelines
├── data/
│   ├── services.ts            # All nine services (structured, reusable)
│   ├── process.ts             # Process stages, differentiators, FAQs
│   └── work.ts                # Portfolio model + empty state
├── db/                        # Drizzle client + schema (`enquiries`)
└── lib/                       # Shared Zod schema, email transport, link helpers
```

**Every editable business detail lives in `src/config/` or `src/data/`.** No component hardcodes a
phone number, social URL, asset path or service description.

---

## 3. Configure the business email (enquiries)

The form validates twice (client + server), stores every enquiry in PostgreSQL, applies a honeypot +
in-memory rate limit, and only reports success when the server accepted the submission.

Email delivery uses [Resend](https://resend.com) over HTTPS. Nothing is emailed until you configure
three server-side environment variables:

| Variable | Example | Notes |
| --- | --- | --- |
| `RESEND_API_KEY` | `re_xxxxxxxxx` | Secret. **Never** prefix with `NEXT_PUBLIC_`. |
| `BUILTWITH_BUSINESS_EMAIL` | `hello@builtwith.in` | Destination inbox for enquiries. |
| `ENQUIRY_FROM_EMAIL` | `BUILTWITH <website@builtwith.in>` | Domain must be verified in Resend. |

Steps:

1. Create a Resend account → **Domains → Add Domain** → add the DNS records at your registrar.
2. Create an API key → paste into `RESEND_API_KEY` (local `.env.local` **and** Vercel env vars).
3. Add the destination inbox and verified from-address.
4. Redeploy. Submit a test enquiry; the success panel reports **“Sent to the BUILTWITH inbox.”**

If those variables are missing, the API returns `ok: true` with `emailStatus: "not_configured"`, the
lead is stored, and the UI explicitly states that email notification is **not** configured yet with
direct founder fallbacks. It never silently pretends an email was sent.

> To swap Resend for another provider, edit only `src/lib/email.ts` (`sendEnquiryNotification`).

Optional hardening for scale: replace the in-memory limiter in `src/app/api/enquiries/route.ts` with
Upstash Redis / Vercel KV when the site runs on multiple serverless instances.

---

## 4. Configure the official WhatsApp Business number

Set **`NEXT_PUBLIC_BUILTWITH_WHATSAPP_NUMBER`** to digits only, international format
(e.g. `919876543210`).

- Configured → the floating button, header menu, contact section and success panel open WhatsApp with
  the pre-filled greeting from `src/config/site.ts` (`whatsappGreeting`).
- Not configured → the floating button opens a clearly labelled panel explaining that the official
  channel is pending, with **founder** WhatsApp links marked as personal founder contacts.

The same variable file controls `NEXT_PUBLIC_BUILTWITH_BUSINESS_EMAIL` and official social URLs
(Instagram / LinkedIn / GitHub). Until set, the UI shows honest “coming soon” states.

---

## 5. Replace placeholders

### Approved logo (currently provisional)
No approved logo file was supplied. The interface uses a **provisional** emblem + wordmark built in
teal, clearly documented as replaceable. To use the approved artwork:

1. Save the exported file as `public/brand/builtwith-logo.svg` (full lockup) and/or
   `public/brand/builtwith-mark.svg` (emblem only).
2. Update `src/config/assets.ts` → `logo` (`markSrc`/`src`, plus the real width/height).
3. The wordmark in `src/components/brand/logo.tsx` is rendered in the display font for crisp scaling —
   switch to the full lockup image there if the approved typography must be preserved exactly.

### Original reference MP4 (landing background)
No MP4 was present in the workspace, so it could not be inspected or cropped. The hero renders its
fallback atmosphere until footage is registered — no fake substitute is labelled as your video.
Follow **`public/media/README.md`** (crop command → encode → register in `assets.ts` → redeploy).

### Founder photographs
```ts
// src/config/assets.ts
export const founderPhotos = {
  nikhil: { src: "/founders/nikhil-kulkarni.jpg", alt: "Portrait of Nikhil Kulkarni", isPlaceholder: false },
  varsha: { src: "/founders/varsha-a.jpg", alt: "Portrait of Varsha A.", isPlaceholder: false },
};
```
Save the files in `public/founders/`. The cards render a teal monogram placeholder until `src` is set.
Approved portraits only — no stock or invented human photographs.

### Founder documents / bios / socials
Edit `src/config/founders.ts`: `bio`, `skills`, `socials.instagram`, `socials.github`
(Nikhil’s Instagram; Varsha’s GitHub and Instagram). Empty values show “soon” chips — never a fake URL.

### Services and copy
All service content is in `src/data/services.ts`; process, why-us points and global FAQs are in
`src/data/process.ts`. Add real client projects to `src/data/work.ts` once permission is granted —
`ProjectCard` handles title, client/industry, description, technologies, image, live URL and case study.

### Domain / SEO
Set `NEXT_PUBLIC_SITE_URL` to the production origin (Vercel URL or custom domain) so canonicals,
`sitemap.xml` and Open Graph URLs resolve correctly. Update the fallback in `src/config/site.ts` too.

---

## 6. Deploy to Vercel

1. Push the repository to GitHub.
2. **Vercel → Add New → Project → Import** the repo (framework auto-detected: Next.js).
3. Add all environment variables from `.env.example` under **Settings → Environment Variables**
   (Production + Preview). `DATABASE_URL` must point at a hosted Postgres (Neon, Supabase, RDS…).
4. Deploy. `npx drizzle-kit push` against the hosted database once, or run
   `drizzle-kit generate` and apply the SQL migration in your CI pipeline.
5. Verify `/`, `/services/[slug]`, `/sitemap.xml`, `/robots.txt`, `/api/health` and a live test enquiry.

### Connect a custom domain later
Vercel → Project → **Settings → Domains → Add**, enter the domain, then create the DNS records Vercel
shows (A/AAAA at apex, CNAME for `www`). After verification, set `NEXT_PUBLIC_SITE_URL` to
`https://builtwith.in`, redeploy, and update `siteConfig.url` if you changed the fallback.

### WhatsApp, email and social accounts
Add the official business details as environment variables (Section 3–4). No code changes required.

---

## 7. Design and engineering notes

- **Palette:** deep ink (#040707 – #162123) with teal/turquoise accents (`#2dd4bf`, `#14b8a6`).
  Deliberately not neon green.
- **Typography:** Sora (display) + Manrope (body) via `next/font` with `display: swap`.
- **Motion:** Framer Motion for entrance/scroll reveals, modal transitions and the process diagram;
  CSS keyframes for ambient glow. All non-essential motion is disabled under
  `prefers-reduced-motion`.
- **Intro:** plays once per session on the homepage only, always skippable, auto-dismisses, and
  collapses to a near-instant reveal under reduced motion.
- **3D:** no WebGL bundle is shipped at launch. The layered orbital depth is CSS/SVG-based to protect
  mobile performance; R3F can be added later without touching page composition.
- **Accessibility:** semantic landmarks, skip link, focus-visible rings, labelled form fields,
  `aria-expanded` on accordions, `aria-live` messaging, keyboard-dismissible overlays, alt text and
  colour contrast checks.
- **Security:** secrets server-side only, Zod validation on the server, honeypot + rate limiting,
  security headers in `next.config.ts`, safe error messages, no credentials in client bundles.
- **No fake content:** no invented clients, testimonials, statistics, awards, pricing tables or
  guaranteed rankings. Portfolio intentionally empty with a polished empty state.

---

## 8. Manual QA checklist (verified)

- [x] Typegen, TypeScript and production build pass
- [x] All static routes + 9 service pages generate
- [x] Header transparent → solid, mobile menu opens/closes, Escape closes
- [x] Hero CTAs: enquiry dialog + smooth-scroll to services
- [x] Enquiry form: required fields, email/phone validation, consent, loading, success, error states
- [x] Enquiry persisted to PostgreSQL; honest email status surfaced
- [x] Circular process: hover previews, click expands detail, mobile chips fallback
- [x] FAQ accordion keyboard-accessible
- [x] Founder phone/email/LinkedIn/GitHub links resolve; missing socials show placeholders
- [x] Footer, legal pages, sitemap, robots, 404 and WhatsApp fallback
- [x] No horizontal overflow on 320 px+ viewports; reduced-motion respected
