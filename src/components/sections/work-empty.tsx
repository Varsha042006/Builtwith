import Link from "next/link";
import { ArrowUpRight, ImageIcon, Layers3, MousePointerClick } from "lucide-react";
import { emptyPortfolio, projectCardFields, projects } from "@/data/work";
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
          <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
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
                      { label: "Founder-led delivery", detail: "Two people, full accountability" },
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

            <div>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-slate-500">
                Each future card supports
              </p>
              <ul className="mt-4 space-y-2">
                {projectCardFields.map((field, index) => (
                  <li
                    key={field}
                    className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-xs text-slate-400"
                  >
                    <span className="flex items-center gap-2">
                      {index === 4 ? (
                        <ImageIcon className="h-3.5 w-3.5 text-brand-400/70" aria-hidden="true" />
                      ) : (
                        <Layers3 className="h-3.5 w-3.5 text-brand-400/70" aria-hidden="true" />
                      )}
                      {field}
                    </span>
                    <span className="font-mono text-[0.6rem] text-slate-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[0.68rem] leading-relaxed text-slate-600">
                The card component and data model are already implemented in{" "}
                <code className="rounded bg-white/5 px-1 py-0.5 text-slate-400">src/data/work.ts</code>{" "}
                and <code className="rounded bg-white/5 px-1 py-0.5 text-slate-400">ProjectCard</code>,
                so real work can be published without a redesign.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
