import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, ChevronDown, CircleAlert } from "lucide-react";
import { getService, services, scopeDisclaimer, type Service } from "@/data/services";
import { ServiceIcon } from "@/components/services/service-icon";
import { PageHero } from "@/components/layout/page-hero";
import { StartProjectButton } from "@/components/ui/start-project-button";
import { CtaBand } from "@/components/sections/cta-band";
import { Reveal } from "@/components/ui/reveal";
import { GlassHoverCard } from "@/components/ui/glass-hover-card";
import { absoluteUrl } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) {
    return { title: "Service not found" };
  }
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      url: `/services/${service.slug}`,
      title: `${service.metaTitle} | BUILTWITH`,
      description: service.metaDescription,
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const index = services.findIndex((item) => item.slug === service.slug);
  const related = service.related
    .map((relatedSlug) => getService(relatedSlug))
    .filter((item): item is Service => Boolean(item));

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      serviceType: service.title,
      description: service.metaDescription,
      provider: { "@type": "Organization", name: "BUILTWITH", url: absoluteUrl("/") },
      areaServed: ["IN", "Worldwide"],
      url: absoluteUrl(`/services/${service.slug}`),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Services", item: absoluteUrl("/services") },
        {
          "@type": "ListItem",
          position: 3,
          name: service.title,
          item: absoluteUrl(`/services/${service.slug}`),
        },
      ],
    },
  ];

  return (
    <>
      <PageHero
        eyebrow={`Services · ${String(index + 1).padStart(2, "0")}`}
        title={service.title}
        description={service.summary}
        backHref="/services"
        backLabel="All services"
      >
        <StartProjectButton service={service.title}>Start a Project</StartProjectButton>
        <a href="#service-faq" className="btn btn-ghost">
          Read the FAQs
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </a>
      </PageHero>

      <div className="shell">
        <nav aria-label="Breadcrumb" className="mb-8 text-[0.7rem] text-slate-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-brand-200">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/services" className="hover:text-brand-200">Services</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-slate-300" aria-current="page">{service.shortTitle}</li>
          </ol>
        </nav>

        <div className="grid gap-10 pb-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-8">
            <section aria-labelledby="overview-heading">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-brand-400/20 bg-brand-500/10 text-brand-200">
                  <ServiceIcon name={service.icon} />
                </span>
                <h2 id="overview-heading" className="font-display text-2xl font-semibold text-white">
                  Service overview
                </h2>
              </div>
              <div className="prose-brand mt-5">
                {service.overview.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section aria-labelledby="problems-heading" className="mt-12">
              <h2 id="problems-heading" className="font-display text-2xl font-semibold text-white">
                Problems this solves
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {service.problems.map((problem) => (
                  <li
                    key={problem}
                    className="flex gap-2.5 rounded-xl border border-white/8 bg-white/[0.02] p-4 text-sm leading-relaxed text-slate-300"
                  >
                    <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-brand-400/80" aria-hidden="true" />
                    {problem}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="capabilities-heading" className="mt-12">
              <h2 id="capabilities-heading" className="font-display text-2xl font-semibold text-white">
                Capabilities
              </h2>
              <p className="mt-2 text-sm text-slate-500">{scopeDisclaimer}</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {service.features.map((feature) => (
                  <li key={feature.title} className="rounded-xl border border-white/8 bg-black/25 p-4">
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-100">
                      <Check className="h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-[0.82rem] leading-relaxed text-slate-400">
                      {feature.description}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="approach-heading" className="mt-12">
              <h2 id="approach-heading" className="font-display text-2xl font-semibold text-white">
                Development approach
              </h2>
              <ol className="mt-5 space-y-3">
                {service.approach.map((step, stepIndex) => (
                  <li key={step.title} className="flex gap-4 rounded-xl border border-white/8 bg-white/[0.02] p-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-brand-400/30 bg-brand-500/10 font-mono text-[0.65rem] text-brand-200">
                      {String(stepIndex + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-100">{step.title}</h3>
                      <p className="mt-1 text-[0.82rem] leading-relaxed text-slate-400">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="benefits-heading" className="mt-12">
              <h2 id="benefits-heading" className="font-display text-2xl font-semibold text-white">
                What clients gain
              </h2>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[0.7rem] leading-relaxed text-slate-600">
                Benefits depend on the agreed scope and on factors outside our control. No result,
                ranking or revenue outcome is guaranteed.
              </p>
            </section>

            <section aria-labelledby="usecases-heading" className="mt-12">
              <h2 id="usecases-heading" className="font-display text-2xl font-semibold text-white">
                Illustrative use cases
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Illustrative scenarios only — not claims of delivered client projects.
              </p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                {service.useCases.map((useCase) => (
                  <li key={useCase.title}>
                    <GlassHoverCard className="group h-full p-4">
                      <h3 className="relative z-10 font-display text-sm font-semibold text-white transition-colors duration-300 group-hover:text-brand-100">
                        {useCase.title}
                      </h3>
                      <p className="relative z-10 mt-1.5 text-[0.78rem] leading-relaxed text-slate-400 transition-colors duration-300 group-hover:text-slate-300">
                        {useCase.description}
                      </p>
                    </GlassHoverCard>
                  </li>
                ))}
              </ul>
            </section>

            <section id="service-faq" aria-labelledby="service-faq-heading" className="mt-12 scroll-mt-28">
              <h2 id="service-faq-heading" className="font-display text-2xl font-semibold text-white">
                Frequently asked questions
              </h2>
              <div className="mt-5 space-y-2.5">
                {service.faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-xl border border-white/8 bg-white/[0.02] px-5 py-4 open:border-brand-400/30 open:bg-brand-500/[0.05]"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-slate-100">
                      {faq.question}
                      <ChevronDown className="h-4 w-4 shrink-0 text-slate-500 transition group-open:rotate-180 group-open:text-brand-300" aria-hidden="true" />
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-4">
              <GlassHoverCard tiltStrength={2} liftY={-4} className="p-5">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-brand-300">
                  At a glance
                </p>
                <h2 className="mt-2 font-display text-lg font-semibold text-white">{service.shortTitle}</h2>
                <p className="mt-1.5 text-[0.8rem] leading-relaxed text-slate-400">{service.summary}</p>
                <ul className="mt-4 space-y-2 border-t border-white/8 pt-4 text-[0.75rem] text-slate-300">
                  <li className="flex items-center justify-between gap-3">
                    <span className="text-slate-500">Pricing</span>
                    <span>Custom quotation</span>
                  </li>
                  <li className="flex items-center justify-between gap-3">
                    <span className="text-slate-500">Timeline</span>
                    <span>Scoped per project</span>
                  </li>
                  <li className="flex items-center justify-between gap-3">
                    <span className="text-slate-500">Location</span>
                    <span>India &amp; worldwide</span>
                  </li>
                </ul>
                <StartProjectButton className="mt-4 w-full" service={service.title} size="sm">
                  Enquire about this
                </StartProjectButton>
              </GlassHoverCard>

              <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Related services
                </p>
                <ul className="mt-3 space-y-2">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/services/${item.slug}`}
                        className="group flex items-center justify-between gap-3 rounded-lg border border-white/8 px-3 py-2.5 text-xs text-slate-300 transition hover:border-brand-300/40 hover:text-white"
                      >
                        {item.shortTitle}
                        <ArrowUpRight className="h-3.5 w-3.5 text-slate-600 transition group-hover:text-brand-300" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/services"
                  className="mt-3 inline-flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-brand-300 hover:text-brand-100"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  All services
                </Link>
              </div>

              <p className="rounded-xl border border-dashed border-white/12 p-4 text-[0.68rem] leading-relaxed text-slate-500">
                Illustrative examples on this page are not client case studies. Scope, inclusions and
                exclusions are always confirmed in a written agreement.
              </p>
            </div>
          </aside>
        </div>
      </div>

      <CtaBand
        service={service.title}
        title={`Ready to scope your ${service.shortTitle.toLowerCase()} project?`}
        description="Tell us what you need and what you have already. We will reply with questions, an honest feasibility view and a custom quotation."
      />

      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
