import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { founders } from "@/config/founders";
import { siteConfig, whatsappGreeting } from "@/config/site";
import { LinkedInIcon } from "@/components/ui/social-icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { GlassHoverCard } from "@/components/ui/glass-hover-card";
import { StartProjectButton } from "@/components/ui/start-project-button";
import { mailtoHref, telHref, whatsappHref } from "@/lib/site";

export function ContactSection() {
  const businessWhatsApp = whatsappHref(siteConfig.business.whatsappNumber, whatsappGreeting);
  const businessEmail = siteConfig.business.email;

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
          description="Tell us about the project, or reach a founder directly. Every enquiry is read by the team who will actually work on it."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <GlassHoverCard tiltStrength={2.2} liftY={-5} className="group h-full p-6 sm:p-8">
              <div className="relative z-10">
                <h3 className="font-display text-xl font-semibold text-white transition-colors duration-300 group-hover:text-brand-100">
                  Send a project enquiry
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400 transition-colors duration-300 group-hover:text-slate-300">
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
              </div>
            </GlassHoverCard>
          </Reveal>

          <div className="grid gap-4 lg:col-span-5">
            <Reveal delay={0.08}>
              <GlassHoverCard tiltStrength={2.4} liftY={-5} className="group p-5 sm:p-6">
                <div className="relative z-10">
                  <h3 className="font-display text-base font-semibold text-white transition-colors duration-300 group-hover:text-brand-100">
                    Direct channels
                  </h3>
                  {(businessEmail || businessWhatsApp) && (
                    <ul className="mt-4 space-y-3 text-sm">
                      {businessEmail && (
                        <li>
                          <a
                            href={mailtoHref(businessEmail)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/item flex items-center gap-3"
                          >
                            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-500/10 text-brand-300 transition duration-300 group-hover/item:scale-110 group-hover/item:bg-brand-400/20 group-hover/item:text-brand-100">
                              <Mail className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <span>
                              <span className="block text-slate-200 transition group-hover/item:text-white">{businessEmail}</span>
                              <span className="text-[0.66rem] text-slate-500">Official business email</span>
                            </span>
                          </a>
                        </li>
                      )}
                      {businessWhatsApp && (
                        <li>
                          <a
                            href={businessWhatsApp}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/item flex items-center gap-3"
                          >
                            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-500/10 text-brand-300 transition duration-300 group-hover/item:scale-110 group-hover/item:bg-brand-400/20 group-hover/item:text-brand-100">
                              <MessageCircle className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <span>
                              <span className="block text-slate-200 transition group-hover/item:text-white">Chat on WhatsApp</span>
                              <span className="text-[0.66rem] text-slate-500">Official business number</span>
                            </span>
                          </a>
                        </li>
                      )}
                    </ul>
                  )}

                  <div className={`space-y-3 ${businessEmail || businessWhatsApp ? "mt-5 border-t border-white/8 pt-4" : "mt-4"}`}>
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
                            target="_blank"
                            rel="noopener noreferrer"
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
              </GlassHoverCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
