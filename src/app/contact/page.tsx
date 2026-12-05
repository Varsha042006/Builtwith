import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Founders } from "@/components/sections/founders";
import { Faq } from "@/components/sections/faq";
import { CtaBand } from "@/components/sections/cta-band";
import { founders } from "@/config/founders";
import { siteConfig } from "@/config/site";
import { mailtoHref, telHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact BUILTWITH",
  description:
    "Start a project with BUILTWITH or contact the founders directly. Project enquiry form, founder emails and phone numbers, and details of our official business channels.",
  alternates: { canonical: "/contact" },
  openGraph: {
    url: "/contact",
    title: "Contact BUILTWITH",
    description:
      "Tell us about your project. Founder contact details and a detailed project enquiry form.",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Tell us what you want to <span className="gradient-text">build.</span>
          </>
        }
        description="Use the enquiry form below or contact a founder directly. We reply personally — there is no sales team between you and the people doing the work."
      />

      <section aria-labelledby="form-heading" className="shell pb-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
          <div className="card p-6 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="eyebrow">Project enquiry</p>
                <h2 id="form-heading" className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
                  Start a conversation
                </h2>
              </div>
              <p className="text-[0.68rem] text-slate-500">
                Fields marked <span className="text-brand-300">*</span> are required
              </p>
            </div>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-400">
              The more context you share, the more useful our first reply can be. Budget and timeline
              are optional — we can help you work those out.
            </p>
            <EnquiryForm sourcePage="/contact" />
          </div>

          <aside className="space-y-4">
            <div className="card p-5">
              <h2 className="font-display text-base font-semibold text-white">Official business email</h2>
              <p className="mt-1.5 text-[0.72rem] leading-relaxed text-slate-400">
                Primary inbox for client inquiries, scopes, and project agreements.
              </p>
              <div className="mt-3.5">
                <a
                  href={mailtoHref(siteConfig.business.email ?? "builtwith2026@gmail.com", "Project Enquiry — BUILTWITH")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-brand-400/25 bg-brand-500/10 p-3.5 text-slate-200 transition hover:border-brand-300 hover:bg-brand-500/20 hover:text-white"
                >
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-500/20 text-brand-300">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[0.66rem] uppercase tracking-wider text-brand-300">Email us directly</p>
                    <p className="truncate text-xs font-semibold text-white">
                      {siteConfig.business.email ?? "builtwith2026@gmail.com"}
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="card p-5">
              <h2 className="font-display text-base font-semibold text-white">Founder contacts</h2>
              <p className="mt-1.5 text-[0.72rem] leading-relaxed text-slate-500">
                Approved for public display. These are personal founder details, not official
                business channels.
              </p>
              <ul className="mt-4 space-y-4">
                {founders.map((founder) => (
                  <li key={founder.id} className="border-t border-white/8 pt-3 first:border-0 first:pt-0">
                    <p className="text-sm font-semibold text-slate-100">{founder.name}</p>
                    <p className="text-[0.68rem] text-brand-300/90">{founder.role}</p>
                    <div className="mt-2 space-y-1.5 text-[0.75rem]">
                      <a
                        href={telHref(founder.phoneHref)}
                        className="flex items-center gap-2 text-slate-400 transition hover:text-brand-200"
                      >
                        <Phone className="h-3.5 w-3.5 text-brand-400" aria-hidden="true" />
                        {founder.phone}
                      </a>
                      <a
                        href={mailtoHref(founder.email, "Hello BUILTWITH")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 break-all text-slate-400 transition hover:text-brand-200"
                      >
                        <Mail className="h-3.5 w-3.5 shrink-0 text-brand-400" aria-hidden="true" />
                        {founder.email}
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <Founders />
      <Faq />
      <CtaBand />
    </>
  );
}
