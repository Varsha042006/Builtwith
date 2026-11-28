import Link from "next/link";
import { ArrowUpRight, MousePointerClick } from "lucide-react";
import { emptyPortfolio, projects } from "@/data/work";
import { ProjectCard } from "@/components/work/project-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { StartProjectButton } from "@/components/ui/start-project-button";

export function WorkSection() {
  const hasProjects = projects.length > 0;

  return (
    <section id="work" aria-labelledby="work-heading" className="section relative">
      <div className="shell">
        <SectionHeading
          id="work-heading"
          eyebrow={emptyPortfolio.eyebrow}
          title={
            hasProjects ? (
              <>
                Selected work, built <span className="gradient-text">with our clients.</span>
              </>
            ) : (
              <>
                Your Project Could Be Here<span className="text-brand-300">.</span>
              </>
            )
          }
          description={hasProjects ? undefined : emptyPortfolio.description}
        />

        {hasProjects ? (
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-10">
            <Reveal>
              <div className="card relative overflow-hidden p-6 sm:p-9">
                <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.12]" aria-hidden="true" />
                <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand-500/12 blur-3xl" aria-hidden="true" />
                <div className="relative">
                  <p className="inline-flex items-center gap-2 rounded-full border border-brand-300/25 bg-brand-500/[0.07] px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-brand-200">
                    <MousePointerClick className="h-3.5 w-3.5" aria-hidden="true" />
                    Open for our first collaborations
                  </p>
                  <h3 className="mt-5 max-w-xl font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">
                    An empty portfolio is an honest one.
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
                    {emptyPortfolio.supporting}
                  </p>

                  <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                    {[
                      { label: "Real client projects", detail: "Published only with permission" },
                      { label: "Reusable case study format", detail: "Built and waiting" },
                      { label: "Founder-led delivery", detail: "Full accountability, no middle layers" },
                    ].map((item) => (
                      <li key={item.label} className="rounded-xl border border-white/8 bg-black/25 p-3.5">
                        <p className="text-xs font-semibold text-slate-200">{item.label}</p>
                        <p className="mt-1 text-[0.68rem] leading-relaxed text-slate-500">{item.detail}</p>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <StartProjectButton size="sm">Be our next project</StartProjectButton>
                    <Link href="/services" className="btn btn-ghost btn-sm">
                      Explore what we build
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}
