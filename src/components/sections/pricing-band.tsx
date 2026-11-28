import Link from "next/link";
import { ArrowUpRight, Calculator } from "lucide-react";
import { StartProjectButton } from "@/components/ui/start-project-button";
import { Reveal } from "@/components/ui/reveal";
import { GlassHoverCard } from "@/components/ui/glass-hover-card";

export function PricingBand() {
  return (
    <section aria-labelledby="pricing-heading" className="relative py-10 sm:py-14">
      <div className="shell">
        <Reveal>
          <GlassHoverCard
            tiltStrength={1.6}
            liftY={-4}
            className="group rounded-3xl border-white/18 bg-[linear-gradient(135deg,rgba(255,255,255,0.075)_0%,rgba(20,184,166,0.05)_44%,rgba(7,13,14,0.24)_100%)] p-6 sm:p-9"
          >
            <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-brand-500/15 blur-3xl transition-transform duration-700 group-hover:scale-125" aria-hidden="true" />
            <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="eyebrow">
                  <Calculator className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
                  Pricing
                </p>
                <h2 id="pricing-heading" className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
                  Every project is different.
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  We create custom solutions based on your goals, requirements and budget. No fixed
                  price tables, because a focused landing page and a multi-role platform are not the
                  same job. You receive a written quotation covering exactly what is included.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:flex-col lg:items-stretch">
                <StartProjectButton>Discuss Your Project</StartProjectButton>
                <Link href="/services" className="btn btn-ghost">
                  Compare services
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </GlassHoverCard>
        </Reveal>
      </div>
    </section>
  );
}
