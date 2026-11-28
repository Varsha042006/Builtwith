import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { WorkSection } from "@/components/sections/work-empty";
import { CtaBand } from "@/components/sections/cta-band";
import { StartProjectButton } from "@/components/ui/start-project-button";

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

      <CtaBand
        title="Would you like your project to be the first?"
        description="We are opening a small number of collaborations with businesses and entrepreneurs. Share your idea and we will be direct about whether we are the right fit."
      />
    </>
  );
}
