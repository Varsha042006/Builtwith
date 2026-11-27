import { Heart, LifeBuoy, MessagesSquare, MonitorSmartphone, Palette, Puzzle } from "lucide-react";
import { whyChoose } from "@/data/process";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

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
                <div className="card card-lift group h-full p-6">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-brand-400/20 bg-brand-500/10 text-brand-200 transition duration-500 group-hover:rotate-6 group-hover:border-brand-300/50">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[0.62rem] text-slate-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
