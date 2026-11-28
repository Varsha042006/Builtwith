import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { Logo } from "@/components/brand/logo";
import { FooterWordmark } from "@/components/layout/footer-wordmark";
import { siteConfig } from "@/config/site";
import { founders } from "@/config/founders";
import { services } from "@/data/services";
import { mailtoHref, telHref } from "@/lib/site";

const businessSocials = [
  { label: "Instagram", href: siteConfig.business.instagram, Icon: InstagramIcon },
  { label: "LinkedIn", href: siteConfig.business.linkedin, Icon: LinkedInIcon },
  { label: "GitHub", href: siteConfig.business.github, Icon: GitHubIcon },
];

export function Footer() {
  return (
    <footer className="relative mt-8 overflow-hidden border-t border-white/12 bg-ink-950/55 backdrop-blur-xl">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/40 to-transparent" />
      <div className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-brand-500/10 blur-[100px]" />

      <div className="shell relative pb-10 pt-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-4 max-w-sm font-display text-sm font-medium text-brand-200">
              {siteConfig.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              {siteConfig.shortDescription} Based in India, working with clients internationally.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {businessSocials.map(({ label, href, Icon }) =>
                href ? (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`BUILTWITH on ${label}`}
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-brand-300/50 hover:text-brand-200"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <span
                    key={label}
                    title={`Official BUILTWITH ${label} — coming soon`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-white/12 px-2.5 py-1.5 text-[0.65rem] text-slate-500"
                  >
                    <Icon className="h-3 w-3" aria-hidden="true" />
                    {label} soon
                  </span>
                ),
              )}
            </div>
          </div>

          <nav aria-label="Footer navigation" className="lg:col-span-2">
            <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-slate-300">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Our Work", href: "/work" },
                { label: "Our Process", href: "/process" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition hover:text-brand-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="lg:col-span-3">
            <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-slate-300">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-slate-400 transition hover:text-brand-200"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-slate-300">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5 text-slate-400">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                {siteConfig.business.email ? (
                  <a href={mailtoHref(siteConfig.business.email)} className="transition hover:text-brand-200">
                    {siteConfig.business.email}
                  </a>
                ) : (
                  <span className="text-slate-500">
                    Official business email
                    <span className="block text-[0.7rem] text-slate-600">to be published</span>
                  </span>
                )}
              </li>
              <li className="flex items-start gap-2.5 text-slate-500">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                <span>
                  WhatsApp Business
                  <span className="block text-[0.7rem] text-slate-600">number to be published</span>
                </span>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                {siteConfig.location.address ?? `${siteConfig.location.region}, ${siteConfig.location.country}`}
              </li>
            </ul>

            <h2 className="mt-6 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-slate-300">
              Founders
            </h2>
            <ul className="mt-3 space-y-3 text-sm">
              {founders.map((founder) => (
                <li key={founder.id} className="text-slate-400">
                  <span className="block text-slate-300">{founder.name}</span>
                  <span className="flex flex-wrap gap-x-3 text-xs">
                    <a
                      href={mailtoHref(founder.email)}
                      className="inline-flex items-center gap-1 transition hover:text-brand-200"
                    >
                      <Mail className="h-3 w-3" aria-hidden="true" /> Email
                    </a>
                    <a
                      href={telHref(founder.phoneHref)}
                      className="inline-flex items-center gap-1 transition hover:text-brand-200"
                    >
                      <Phone className="h-3 w-3" aria-hidden="true" /> {founder.phone}
                    </a>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/8 pt-6">
          <div className="flex flex-col gap-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 BUILTWITH. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {siteConfig.legal.map((item) => (
                <Link key={item.href} href={item.href} className="transition hover:text-brand-200">
                  {item.label}
                </Link>
              ))}
              <Link href="/services" className="transition hover:text-brand-200">
                All services
              </Link>
            </div>
          </div>
          <p className="mt-4 max-w-2xl text-[0.68rem] leading-relaxed text-slate-600">
            BUILTWITH is an early-stage digital solutions agency. No client counts, awards or
            performance guarantees are published on this website. Project scope, timelines and
            deliverables are confirmed in writing for each engagement.
          </p>
        </div>
      </div>

      <FooterWordmark />
    </footer>
  );
}
