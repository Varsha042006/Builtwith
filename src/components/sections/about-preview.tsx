import Link from "next/link";
import { ArrowUpRight, Compass, MessagesSquare, Wrench } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { GlassHoverCard } from "@/components/ui/glass-hover-card";

const principles = [
  {
    icon: Compass,
    title: "Requirements before pixels",
    text: "We agree what the project must achieve, and write down what is in and out of scope, before designing anything.",
  },
  {
    icon: Wrench,
    title: "Modern, maintainable builds",
    text: "Typed code, structured data and documented setup — so the project can be extended without starting over.",
  },
  {
    icon: MessagesSquare,
    title: "Direct, honest communication",
    text: "You talk to the founders. If something is unrealistic, we say so and propose a better route.",
  },
];

export function AboutPreview() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section relative">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-radial-teal opacity-60" aria-hidden="true" />
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              id="about-heading"
              eyebrow="About BUILTWITH"
              title={
                <>
                  A digital solutions agency built around{" "}
                  <span className="gradient-text">your requirements.</span>
                </>
              }
              description="BUILTWITH is an independent agency focused on modern websites, web applications and technology-driven solutions. We are early in our journey and deliberate about it: fewer projects, direct involvement from both founders, and quality we can stand behind."
            />
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/about" className="btn btn-ghost btn-sm">
                More about us
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/process" className="btn btn-ghost btn-sm">
                How we work
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ul className="space-y-4">
              {principles.map(({ icon: Icon, title, text }, index) => (
                <Reveal as="li" key={title} delay={index * 0.08}>
                  <GlassHoverCard className="group flex gap-4 p-5 sm:p-6">
                    <span className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-brand-400/20 bg-brand-500/10 text-brand-200 transition duration-500 ease-out group-hover:-translate-y-0.5 group-hover:scale-110 group-hover:-rotate-3 group-hover:border-brand-300/60 group-hover:bg-brand-400/20 group-hover:text-brand-100 group-hover:shadow-[0_0_24px_rgba(45,212,191,0.35)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="relative z-10">
                      <h3 className="font-display text-base font-semibold text-white transition-colors duration-300 group-hover:text-brand-100">
                        {title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400 transition-colors duration-300 group-hover:text-slate-300">
                        {text}
                      </p>
                    </div>
                  </GlassHoverCard>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
