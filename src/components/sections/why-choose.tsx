import { Heart, LifeBuoy, MessagesSquare, MonitorSmartphone, Palette, Puzzle } from "lucide-react";
import { whyChoose } from "@/data/process";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { GlassHoverCard } from "@/components/ui/glass-hover-card";

const icons = {
  puzzle: Puzzle,
  palette: Palette,
  devices: MonitorSmartphone,
  messages: MessagesSquare,
  lifebuoy: LifeBuoy,
  heart: Heart,
} as const;

export function WhyChoose() {
  return (
    <section aria-labelledby="why-heading" className="section relative">
      <div className="shell">
        <SectionHeading
          align="center"
          id="why-heading"
          eyebrow="Why BUILTWITH"
          title={
            <>
              A small team with <span className="gradient-text">high standards.</span>
            </>
          }
          description="We will not promise guaranteed rankings or instant results. These are the commitments we can control — and the way we prefer to work."
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <Reveal as="li" key={item.title} delay={(index % 3) * 0.07}>
                <GlassHoverCard className="group h-full p-6">
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-brand-400/20 bg-brand-500/10 text-brand-200 transition duration-500 ease-out group-hover:-translate-y-0.5 group-hover:scale-110 group-hover:rotate-6 group-hover:border-brand-300/60 group-hover:bg-brand-400/20 group-hover:text-brand-100 group-hover:shadow-[0_0_26px_rgba(45,212,191,0.38)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[0.62rem] text-slate-600 transition-colors duration-300 group-hover:text-brand-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="relative z-10 mt-5 font-display text-base font-semibold text-white transition-colors duration-300 group-hover:text-brand-100">
                    {item.title}
                  </h3>
                  <p className="relative z-10 mt-2 text-sm leading-relaxed text-slate-400 transition-colors duration-300 group-hover:text-slate-300">
                    {item.description}
                  </p>
                </GlassHoverCard>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
