import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, ShieldQuestion } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { WorkSection } from "@/components/sections/work-empty";
import { CtaBand } from "@/components/sections/cta-band";
import { StartProjectButton } from "@/components/ui/start-project-button";
import { workPrinciples } from "@/data/process";
import { projectCardFields } from "@/data/work";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "BUILTWITH is a new digital solutions agency. This portfolio is reserved for real client projects, published with permission — no fabricated case studies or invented client logos.",
  alternates: { canonical: "/work" },
  openGraph: {
    url: "/work",
    title: "Our Work — Your Project Could Be Here",
    description:
      "An honest portfolio in progress. Real client case studies will be published here with permission.",
  },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title={
          <>
            Real work only. <span className="gradient-text">Nothing borrowed.</span>
          </>
        }
        description="This page is designed and ready for client case studies. It stays deliberately empty until we have delivered projects we can publish with our clients' permission."
      >
        <StartProjectButton>Start the first case study</StartProjectButton>
        <Link href="/services" className="btn btn-ghost">
          What we can build
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>

      <WorkSection />

      <section className="shell pb-12">
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="card p-6 sm:p-8">
            <p className="eyebrow">
              <BadgeCheck className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
              Publishing policy
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold text-white">
              How work will appear here
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-400">
              {workPrinciples.map((principle) => (
                <li key={principle} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-400" aria-hidden="true" />
                  {principle}
                </li>
              ))}
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-400" aria-hidden="true" />
                Academic and personal projects are kept separate from BUILTWITH client work.
              </li>
            </ul>
          </div>

          <div className="card p-6 sm:p-8">
            <p className="eyebrow">
              <ShieldQuestion className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
              Case study structure
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold text-white">What each project will show</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {[...projectCardFields, "Outcome agreed with the client"].map((field) => (
                <li
                  key={field}
                  className="rounded-lg border border-white/8 bg-black/25 px-3 py-2 text-[0.75rem] text-slate-300"
                >
                  {field}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.7rem] leading-relaxed text-slate-500">
              Structure is defined in <code className="rounded bg-white/5 px-1 py-0.5 text-slate-400">src/data/work.ts</code>.
              Adding a real project is a data change, not a redesign.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Would you like your project to be the first?"
        description="We are opening a small number of collaborations with businesses and entrepreneurs. Share your idea and we will be direct about whether we are the right fit."
      />
    </>
  );
}
