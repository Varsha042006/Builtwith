import type { Metadata } from "next";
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
import { LandingGlassShader } from "@/components/ui/landing-glass-shader";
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
      <LandingGlassShader />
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
      <CtaBand />
    </>
  );
}
