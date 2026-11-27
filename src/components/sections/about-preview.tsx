import Link from "next/link";
import { ArrowUpRight, Compass, MessagesSquare, Wrench } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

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

            <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-white/8 pt-6">
              <div>
                <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Team
                </dt>
                <dd className="mt-1 font-display text-lg text-white">2 founders</dd>
              </div>
              <div>
                <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Working with
                </dt>
                <dd className="mt-1 font-display text-lg text-white">India &amp; worldwide</dd>
              </div>
              <div>
                <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Focus
                </dt>
                <dd className="mt-1 font-display text-lg text-white">Web · AI/ML</dd>
              </div>
              <div>
                <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Pricing
                </dt>
                <dd className="mt-1 font-display text-lg text-white">Custom quotes</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <ul className="space-y-4">
              {principles.map(({ icon: Icon, title, text }, index) => (
                <Reveal as="li" key={title} delay={index * 0.08}>
                  <div className="card card-lift group flex gap-4 p-5 sm:p-6">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-brand-400/20 bg-brand-500/10 text-brand-200 transition group-hover:border-brand-300/50">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">{title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.24}>
              <blockquote className="mt-5 rounded-2xl border border-brand-400/20 bg-brand-500/[0.06] p-5 text-sm leading-relaxed text-slate-300">
                <p className="font-display text-base text-brand-100">
                  “We would rather tell you what we can genuinely deliver than win a project on a
                  promise we cannot keep.”
                </p>
                <footer className="mt-3 text-[0.7rem] uppercase tracking-[0.16em] text-slate-500">
                  The BUILTWITH founding team
                </footer>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
