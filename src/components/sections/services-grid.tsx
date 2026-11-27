import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { ServiceIcon } from "@/components/services/service-icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { StartProjectButton } from "@/components/ui/start-project-button";

export function ServicesGrid({ compact = false }: { compact?: boolean }) {
  const list = compact ? services.slice(0, 6) : services;

  return (
    <section id="services" aria-labelledby="services-heading" className="section relative">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="services-heading"
            eyebrow="Services"
            title={
              <>
                Everything needed to launch and grow a{" "}
                <span className="gradient-text">serious digital product.</span>
              </>
            }
            description="Nine focused services across web, product engineering, AI and optimisation. Every engagement starts from your requirements — the scope is agreed in writing, never assumed."
          />
          <StartProjectButton variant="ghost" className="shrink-0" service="">
            Discuss your project
          </StartProjectButton>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((service, index) => (
            <Reveal as="li" key={service.slug} delay={(index % 3) * 0.06} className="h-full">
              <article className="card card-lift group relative flex h-full flex-col p-5 sm:p-6">
                <div
                  className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-brand-400/0 to-transparent transition-all duration-500 group-hover:via-brand-400/70"
                  aria-hidden="true"
                />
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-brand-400/20 bg-brand-500/10 text-brand-200 transition duration-500 group-hover:border-brand-300/50 group-hover:bg-brand-400/15 group-hover:text-brand-100">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <span className="font-mono text-[0.65rem] text-slate-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-white">
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition group-hover:text-brand-100 focus-visible:text-brand-100"
                  >
                    {service.title}
                  </Link>
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
                  {service.summary}
                </p>

                <Link
                  href={`/services/${service.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-brand-300 transition group-hover:gap-2.5 group-hover:text-brand-100"
                >
                  Learn more
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only"> about {service.title}</span>
                </Link>
              </article>
            </Reveal>
          ))}
        </ul>

        {compact && (
          <div className="mt-8 flex justify-center">
            <Link href="/services" className="btn btn-ghost">
              View all nine services
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
