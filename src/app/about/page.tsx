import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, Lightbulb, ShieldCheck, Target, Wrench } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { AboutPreview } from "@/components/sections/about-preview";
import { Founders } from "@/components/sections/founders";
import { WhyChoose } from "@/components/sections/why-choose";
import { CtaBand } from "@/components/sections/cta-band";
import { StartProjectButton } from "@/components/ui/start-project-button";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About BUILTWITH",
  description:
    "BUILTWITH is an independent digital solutions agency in India building modern websites, web applications and AI/ML solutions for clients in India and internationally. Meet the two founders.",
  alternates: { canonical: "/about" },
  openGraph: {
    url: "/about",
    title: "About BUILTWITH — an independent digital solutions agency",
    description:
      "Founder-led web development, product engineering and AI/ML solutions. Based in India, working worldwide.",
  },
};

const values = [
  {
    icon: Target,
    title: "Outcomes, not decoration",
    text: "A beautiful interface that does not help your business achieve anything is unfinished work. We define the goal first, then design and build toward it.",
  },
  {
    icon: Compass,
    title: "Clarity over jargon",
    text: "You should understand what you are paying for, what is included and what is not. We explain trade-offs in plain language and document the agreement.",
  },
  {
    icon: Wrench,
    title: "Craft in the details",
    text: "Fast pages, accessible markup, resilient error handling and thoughtful empty states. Quality is the accumulation of small, unglamorous decisions.",
  },
  {
    icon: ShieldCheck,
    title: "Honesty about limits",
    text: "We are a new agency. We do not claim experience we do not have, publish invented statistics, or guarantee outcomes outside our control.",
  },
];

const focus = [
  { label: "Websites & corporate sites", detail: "Credible presence, clear structure and enquiries in your inbox." },
  { label: "Web applications", detail: "Internal tools and client portals designed around your real workflow." },
  { label: "AI & ML features", detail: "Document processing, assistants and classification with human oversight." },
  { label: "Performance & SEO foundations", detail: "Technical correctness before speculation about rankings." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            Built by two people who care about{" "}
            <span className="gradient-text">how it is made.</span>
          </>
        }
        description={
          <>
            BUILTWITH is a digital solutions agency focused on modern websites, applications and
            technology-driven solutions. We are based in {siteConfig.location.country} and work with
            clients nationally and internationally — combining full-stack engineering with careful
            creative direction.
          </>
        }
      >
        <StartProjectButton>Start a Project</StartProjectButton>
        <Link href="/process" className="btn btn-ghost">
          See our process
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>

      <section aria-labelledby="story-heading" className="shell pb-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 id="story-heading" className="font-display text-2xl font-semibold text-white sm:text-3xl">
              Why BUILTWITH exists
            </h2>
            <div className="prose-brand mt-5 text-[0.95rem]">
              <p>
                We started BUILTWITH to do the kind of work we felt was missing: thoughtful digital
                products built around a client&rsquo;s actual requirements, by the people who will
                still be around after launch. Two founders — one focused on full-stack engineering,
                one on creative direction — working as a single accountable team.
              </p>
              <p>
                As an early-stage agency we are deliberate about the projects we take on. That means
                a smaller number of engagements, direct communication with the founders, and scope we
                can genuinely deliver. Where something is outside our experience, we say so instead
                of improvising on your budget.
              </p>
              <p>
                Our work is standards-driven: typed codebases, server-side validation, accessible
                interfaces, sensible performance budgets and documented handover. Whether you need a
                first professional website, a custom application to replace manual processes, or an
                AI feature evaluated honestly, the starting point is the same conversation.
              </p>
            </div>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {focus.map((item) => (
                <li key={item.label} className="rounded-xl border border-white/8 bg-white/[0.02] p-4">
                  <p className="text-sm font-semibold text-slate-200">{item.label}</p>
                  <p className="mt-1 text-[0.78rem] leading-relaxed text-slate-500">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-5">
            <div className="card p-6">
              <p className="eyebrow">
                <Lightbulb className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
                At a glance
              </p>
              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start justify-between gap-4 border-b border-white/8 pb-3">
                  <dt className="text-slate-500">Agency type</dt>
                  <dd className="text-right text-slate-200">Independent digital solutions studio</dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-white/8 pb-3">
                  <dt className="text-slate-500">Founding team</dt>
                  <dd className="text-right text-slate-200">Two members</dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-white/8 pb-3">
                  <dt className="text-slate-500">Core capabilities</dt>
                  <dd className="text-right text-slate-200">Full-stack web, AI/ML, design</dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-white/8 pb-3">
                  <dt className="text-slate-500">Clients</dt>
                  <dd className="text-right text-slate-200">India &amp; international</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-slate-500">Commercials</dt>
                  <dd className="text-right text-slate-200">Custom quotation per project</dd>
                </div>
              </dl>
              <p className="mt-5 rounded-lg border border-dashed border-white/12 bg-black/20 p-3 text-[0.68rem] leading-relaxed text-slate-500">
                We do not publish years of experience, project counts, awards or client logos while
                they cannot be verified. Business registration details will be added once finalised.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <AboutPreview />

      <section aria-labelledby="values-heading" className="section">
        <div className="shell">
          <p className="eyebrow">Our values</p>
          <h2 id="values-heading" className="mt-3 max-w-2xl font-display text-3xl font-semibold text-white sm:text-4xl">
            The standards we hold ourselves to.
          </h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {values.map(({ icon: Icon, title, text }, index) => (
              <Reveal as="li" key={title} delay={index * 0.06}>
                <div className="card card-lift h-full p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-brand-400/20 bg-brand-500/10 text-brand-200">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Founders />
      <WhyChoose />
      <CtaBand
        title="Want to work with a team that explains its decisions?"
        description="Send an enquiry with your requirements. We will reply with honest feedback and a suggested route forward."
      />
    </>
  );
}
