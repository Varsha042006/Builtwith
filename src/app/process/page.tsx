import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CalendarCheck, FileText, MessagesSquare, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { ProcessCircle } from "@/components/sections/process-circle";
import { PricingBand } from "@/components/sections/pricing-band";
import { CtaBand } from "@/components/sections/cta-band";
import { StartProjectButton } from "@/components/ui/start-project-button";
import { GlassHoverCard } from "@/components/ui/glass-hover-card";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "BUILTWITH's five-stage circular development process: discovery, planning, design, development, and launch and support — with clear responsibilities at each stage.",
  alternates: { canonical: "/process" },
  openGraph: {
    url: "/process",
    title: "Our Process — a continuous development loop",
    description:
      "Discovery, planning, design, development, launch and support. Clear stages, documented scope and no surprises.",
  },
};

const commitments = [
  {
    icon: FileText,
    title: "Everything scope-related in writing",
    text: "Deliverables, exclusions, assumptions and milestones are documented before development starts. Verbal promises are not a scope.",
  },
  {
    icon: MessagesSquare,
    title: "Review points, not radio silence",
    text: "You see progress builds and staged designs. Feedback is collected at agreed points so changes stay manageable.",
  },
  {
    icon: CalendarCheck,
    title: "Timelines with reasons",
    text: "Estimates are shared with assumptions attached. If something changes the plan, we tell you early and adjust together.",
  },
  {
    icon: ShieldCheck,
    title: "A clean handover",
    text: "Repository access, environment documentation and a walkthrough of content and enquiry handling at completion.",
  },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Process"
        title={
          <>
            A calm, documented path from idea to{" "}
            <span className="gradient-text">launch and beyond.</span>
          </>
        }
        description="Five stages arranged as a loop rather than a straight line, because good products keep evolving after release. Select any stage in the diagram to see exactly what happens and what we need from you."
      >
        <StartProjectButton>Start a Project</StartProjectButton>
        <Link href="/services" className="btn btn-ghost">
          Explore services
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>

      <ProcessCircle />

      <section aria-labelledby="commitments-heading" className="section bg-transparent">
        <div className="shell">
          <p className="eyebrow">Working commitments</p>
          <h2 id="commitments-heading" className="mt-3 max-w-2xl font-display text-3xl font-semibold text-white sm:text-4xl">
            How the process stays predictable.
          </h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {commitments.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <GlassHoverCard className="group h-full p-6">
                  <span className="relative z-10 grid h-11 w-11 place-items-center rounded-xl border border-brand-400/20 bg-brand-500/10 text-brand-200 transition duration-500 ease-out group-hover:-translate-y-0.5 group-hover:scale-110 group-hover:-rotate-3 group-hover:border-brand-300/60 group-hover:bg-brand-400/20 group-hover:text-brand-100 group-hover:shadow-[0_0_24px_rgba(45,212,191,0.35)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="relative z-10 mt-4 font-display text-lg font-semibold text-white transition-colors duration-300 group-hover:text-brand-100">
                    {title}
                  </h3>
                  <p className="relative z-10 mt-2 text-sm leading-relaxed text-slate-400 transition-colors duration-300 group-hover:text-slate-300">
                    {text}
                  </p>
                </GlassHoverCard>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PricingBand />
      <CtaBand
        title="Ready to begin stage one?"
        description="Discovery starts with a conversation, not a contract. Tell us about your project and we will help you work out what it actually needs."
      />
    </>
  );
}
