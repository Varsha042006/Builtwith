import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Founders } from "@/components/sections/founders";
import { WhyChoose } from "@/components/sections/why-choose";
import { CtaBand } from "@/components/sections/cta-band";
import { StartProjectButton } from "@/components/ui/start-project-button";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About BUILTWITH",
  description:
    "BUILTWITH is an independent digital solutions agency in India building modern websites, web applications and AI/ML solutions for clients in India and internationally. Meet the founding team.",
  alternates: { canonical: "/about" },
  openGraph: {
    url: "/about",
    title: "About BUILTWITH — an independent digital solutions agency",
    description:
      "Founder-led web development, product engineering and AI/ML solutions. Based in India, working worldwide.",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            Built by team who care about{" "}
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
        <div className="max-w-3xl">
          <h2 id="story-heading" className="font-display text-2xl font-semibold text-white sm:text-3xl">
            Why BUILTWITH exists
          </h2>
          <div className="prose-brand mt-5 text-[0.95rem]">
            <p>
              We started BUILTWITH to do the kind of work we felt was missing: thoughtful digital
              products built around a client&rsquo;s actual requirements, by the people who will
              still be around after launch — working as a single accountable team.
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
