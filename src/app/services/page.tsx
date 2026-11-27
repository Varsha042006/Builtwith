import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { ServicesGrid } from "@/components/sections/services-grid";
import { PricingBand } from "@/components/sections/pricing-band";
import { ProcessCircle } from "@/components/sections/process-circle";
import { Faq } from "@/components/sections/faq";
import { CtaBand } from "@/components/sections/cta-band";
import { StartProjectButton } from "@/components/ui/start-project-button";

export const metadata: Metadata = {
  title: "Digital Services — Websites, Web Apps, AI & SEO",
  description:
    "Nine BUILTWITH services: business and real estate websites, e-commerce, custom web applications, full-stack development, AI/ML, redesign and maintenance, mobile web apps and technical SEO.",
  alternates: { canonical: "/services" },
  openGraph: {
    url: "/services",
    title: "BUILTWITH Services",
    description:
      "Websites, commerce, custom applications, AI/ML and optimisation — scoped around your requirements.",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Digital work that is <span className="gradient-text">built to be used.</span>
          </>
        }
        description={
          <>
            From a first professional website to a custom application with AI features, each service
            below has its own detailed page covering the problems it solves, capabilities, our
            approach and honest answers to common questions.
          </>
        }
      >
        <StartProjectButton>Start a Project</StartProjectButton>
        <Link href="/process" className="btn btn-ghost">
          How we work
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>

      <ServicesGrid />
      <PricingBand />
      <ProcessCircle />
      <Faq />
      <CtaBand
        title="Not sure which service fits?"
        description="Describe the problem instead of the service. We will tell you what would actually help — including when the answer is not a new website."
      />
    </>
  );
}
