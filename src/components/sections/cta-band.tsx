import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { siteConfig, whatsappGreeting } from "@/config/site";
import { StartProjectButton } from "@/components/ui/start-project-button";
import { Reveal } from "@/components/ui/reveal";
import { whatsappHref } from "@/lib/site";

type Props = {
  title?: string;
  description?: string;
  service?: string;
};

export function CtaBand({
  title = "Have a project in mind? Let's scope it properly.",
  description = "Share your requirements and we will respond with questions, honest feasibility feedback and a custom quotation — no obligation.",
  service,
}: Props) {
  const businessWhatsApp = whatsappHref(siteConfig.business.whatsappNumber, whatsappGreeting);

  return (
    <section aria-labelledby="cta-heading" className="relative py-10 sm:py-16">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/18 p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-lg sm:p-12">
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(125deg,rgba(255,255,255,0.075)_0%,rgba(20,184,166,0.07)_38%,rgba(7,13,14,0.24)_100%)]" aria-hidden="true" />
            <div className="bg-grid absolute inset-0 -z-10 opacity-[0.14]" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-24 right-0 -z-10 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl" aria-hidden="true" />

            <p className="eyebrow">Start here</p>
            <h2 id="cta-heading" className="mt-3 max-w-2xl font-display text-2xl font-semibold leading-tight text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">{description}</p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <StartProjectButton service={service}>Start a Project</StartProjectButton>
              {businessWhatsApp ? (
                <a href={businessWhatsApp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp us
                </a>
              ) : (
                <Link href="/contact" className="btn btn-ghost">
                  Contact the founders
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
