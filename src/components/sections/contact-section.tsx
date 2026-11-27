import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { founders } from "@/config/founders";
import { siteConfig, whatsappGreeting } from "@/config/site";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { StartProjectButton } from "@/components/ui/start-project-button";
import { mailtoHref, telHref, whatsappHref } from "@/lib/site";

export function ContactSection() {
  const businessWhatsApp = whatsappHref(siteConfig.business.whatsappNumber, whatsappGreeting);
  const businessEmail = siteConfig.business.email;

  const businessSocials = [
    { label: "Instagram", href: siteConfig.business.instagram, Icon: InstagramIcon },
    { label: "LinkedIn", href: siteConfig.business.linkedin, Icon: LinkedInIcon },
    { label: "GitHub", href: siteConfig.business.github, Icon: GitHubIcon },
  ];

  return (
    <section id="contact" aria-labelledby="contact-heading" className="section relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-radial-teal opacity-70" aria-hidden="true" />
      <div className="shell">
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact"
          title={
            <>
              Let&apos;s build something <span className="gradient-text">worth talking about.</span>
            </>
          }
          description="Tell us about the project, or reach a founder directly. Every enquiry is read by the two people who will actually work on it."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="card relative h-full overflow-hidden p-6 sm:p-8">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-white">Send a project enquiry</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                The detailed form captures your service, budget and timeline so our first reply can
                be specific instead of a generic brochure. It takes about two minutes.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <StartProjectButton>Start a Project</StartProjectButton>
                <Link href="/contact" className="btn btn-ghost">
                  Full contact page
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                <li className="rounded-xl border border-white/8 bg-black/25 p-4">
                  <p className="flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-slate-500">
                    <Clock className="h-3.5 w-3.5 text-brand-400" aria-hidden="true" />
                    Working hours
                  </p>
                  <p className="mt-1.5 text-sm text-slate-300">India Standard Time (IST)</p>
                  <p className="mt-1 text-[0.7rem] text-slate-500">
                    Remote collaboration scheduled to suit your time zone.
                  </p>
                </li>
                <li className="rounded-xl border border-white/8 bg-black/25 p-4">
                  <p className="flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-brand-400" aria-hidden="true" />
                    Based in
                  </p>
                  <p className="mt-1.5 text-sm text-slate-300">
                    {siteConfig.location.region}, {siteConfig.location.country}
                  </p>
                  <p className="mt-1 text-[0.7rem] text-slate-500">
                    Serving clients in India and internationally.
                  </p>
                </li>
              </ul>

              <div className="mt-6 rounded-xl border border-dashed border-white/12 bg-white/[0.02] p-4">
                <p className="flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  <ShieldCheck className="h-3.5 w-3.5 text-brand-400" aria-hidden="true" />
                  Official business channels
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">
                  The official BUILTWITH business email, WhatsApp Business number and social accounts
                  are being finalised. Until they are published, approved founder contacts below are
                  the reliable route — they are personal founder details, not business channels.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {businessSocials.map(({ label, href, Icon }) =>
                    href ? (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-brand-300/30 bg-brand-500/10 px-2.5 py-1.5 text-[0.65rem] text-brand-100"
                      >
                        <Icon className="h-3.5 w-3.5" /> {label}
                      </a>
                    ) : (
                      <span
                        key={label}
                        className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-white/12 px-2.5 py-1.5 text-[0.65rem] text-slate-500"
                      >
                        <Icon className="h-3.5 w-3.5" /> BUILTWITH {label} · soon
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 lg:col-span-5">
            <Reveal delay={0.08}>
              <div className="card p-5 sm:p-6">
                <h3 className="font-display text-base font-semibold text-white">Direct channels</h3>
                <ul className="mt-4 space-y-3 text-sm">
                  <li>
                    {businessEmail ? (
                      <a href={mailtoHref(businessEmail)} className="group flex items-center gap-3">
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-500/10 text-brand-300">
                          <Mail className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block text-slate-200">{businessEmail}</span>
                          <span className="text-[0.66rem] text-slate-500">Official business email</span>
                        </span>
                      </a>
                    ) : (
                      <div className="flex items-center gap-3 text-slate-500">
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-slate-500">
                          <Mail className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block text-slate-400">Business email coming soon</span>
                          <span className="text-[0.66rem] text-slate-600">Use a founder email below</span>
                        </span>
                      </div>
                    )}
                  </li>
                  <li>
                    {businessWhatsApp ? (
                      <a
                        href={businessWhatsApp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3"
                      >
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-500/10 text-brand-300">
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block text-slate-200">Chat on WhatsApp</span>
                          <span className="text-[0.66rem] text-slate-500">Official business number</span>
                        </span>
                      </a>
                    ) : (
                      <div className="flex items-center gap-3 text-slate-500">
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-slate-500">
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block text-slate-400">Business WhatsApp coming soon</span>
                          <span className="text-[0.66rem] text-slate-600">
                            Configured via a single environment variable
                          </span>
                        </span>
                      </div>
                    )}
                  </li>
                </ul>

                <div className="mt-5 space-y-3 border-t border-white/8 pt-4">
                  {founders.map((founder) => (
                    <div key={founder.id}>
                      <p className="text-xs font-semibold text-slate-200">
                        {founder.name}
                        <span className="ml-2 font-normal text-slate-500">{founder.roleShort}</span>
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[0.72rem]">
                        <a
                          href={telHref(founder.phoneHref)}
                          className="inline-flex items-center gap-1.5 text-slate-400 transition hover:text-brand-200"
                        >
                          <Phone className="h-3 w-3" aria-hidden="true" /> {founder.phone}
                        </a>
                        <a
                          href={mailtoHref(founder.email, "Hello BUILTWITH")}
                          className="inline-flex items-center gap-1.5 text-slate-400 transition hover:text-brand-200"
                        >
                          <Mail className="h-3 w-3" aria-hidden="true" /> {founder.email}
                        </a>
                        {founder.socials.linkedin && (
                          <a
                            href={founder.socials.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-slate-400 transition hover:text-brand-200"
                          >
                            <LinkedInIcon className="h-3 w-3" /> LinkedIn
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5 text-xs leading-relaxed text-slate-500">
                <p className="font-semibold text-slate-300">What happens after you send an enquiry?</p>
                <ol className="mt-2.5 space-y-2">
                  <li>1. Your enquiry is stored securely and, once configured, emailed to our business inbox.</li>
                  <li>2. A founder reviews it and replies with clarifying questions.</li>
                  <li>3. If it is a fit, we propose scope, timeline and a custom quotation.</li>
                </ol>
                <p className="mt-3">
                  We never sell or share enquiry details. Read the{" "}
                  <Link href="/privacy" className="text-brand-200 underline decoration-brand-400/40 underline-offset-2">
                    privacy policy
                  </Link>
                  .
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
