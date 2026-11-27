import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/sections/hero";
import { AboutPreview } from "@/components/sections/about-preview";
import { Founders } from "@/components/sections/founders";
import { ServicesGrid } from "@/components/sections/services-grid";
import { WorkSection } from "@/components/sections/work-empty";
import { WhyChoose } from "@/components/sections/why-choose";
import { ProcessCircle } from "@/components/sections/process-circle";
import { PricingBand } from "@/components/sections/pricing-band";
import { Faq } from "@/components/sections/faq";
import { ContactSection } from "@/components/sections/contact-section";
import { CtaBand } from "@/components/sections/cta-band";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "BUILTWITH — Built With Vision. Driven by Innovation.",
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: "BUILTWITH — We Build Websites that grow your Business",
    description: siteConfig.description,
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <Founders />
      <ServicesGrid />
      <WorkSection />
      <WhyChoose />
      <ProcessCircle />
      <PricingBand />
      <Faq />
      <ContactSection />

      <section aria-labelledby="journal-heading" className="shell pb-4">
        <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="eyebrow">Transparency</p>
              <h2 id="journal-heading" className="mt-2.5 font-display text-xl font-semibold text-white sm:text-2xl">
                What we deliberately do not show.
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
                You will not find invented client logos, borrowed testimonials, fabricated project
                counts or guaranteed rankings on this site. BUILTWITH is early-stage: the founders
                are listed with real, approved contact details and the portfolio stays honest until
                real client work can be published with permission.
              </p>
            </div>
            <Link href="/about" className="btn btn-ghost btn-sm shrink-0">
              Our approach
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
