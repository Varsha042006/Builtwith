import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { founders } from "@/config/founders";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { mailtoHref, telHref } from "@/lib/site";

export function Founders() {
  return (
    <section id="founders" aria-labelledby="founders-heading" className="section relative">
      <div className="shell">
        <SectionHeading
          id="founders-heading"
          eyebrow="Meet the Founders"
          title={
            <>
              Two people. One accountable team for your{" "}
              <span className="gradient-text">entire build.</span>
            </>
          }
          description="BUILTWITH is a two-member founding team. You speak directly with the people designing and building your project — no layers, no handoffs between sales and delivery."
        />

        <ul className="mt-12 grid gap-5 lg:grid-cols-2">
          {founders.map((founder, index) => (
            <Reveal as="li" key={founder.id} delay={index * 0.1}>
              <article className="card card-lift group relative h-full overflow-hidden p-6 sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-brand-500/10 blur-3xl transition duration-700 group-hover:bg-brand-400/20"
                />
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                  <div className="relative shrink-0">
                    <div className="relative grid h-24 w-24 place-items-center overflow-hidden rounded-full border border-brand-300/30 bg-gradient-to-br from-brand-500/25 via-ink-800 to-ink-950 shadow-[0_0_0_6px_rgba(20,184,166,0.06)] sm:h-28 sm:w-28">
                      {founder.photo.src ? (
                        <Image
                          src={founder.photo.src}
                          alt={founder.photo.alt}
                          width={224}
                          height={224}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span
                          className="font-display text-3xl font-semibold tracking-[0.08em] text-brand-100/90"
                          aria-label={`Placeholder avatar for ${founder.name}`}
                        >
                          {founder.initials}
                        </span>
                      )}
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full ring-1 ring-brand-300/30 transition duration-500 group-hover:ring-brand-200/60"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-semibold text-white">{founder.name}</h3>
                    <p className="mt-1 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-brand-300">
                      {founder.role}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-[0.7rem] text-slate-500">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      {founder.location} · available for remote collaboration
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-slate-400">
                      {founder.bio}
                      {founder.photo.isPlaceholder && (
                        <span className="mt-2 block text-[0.65rem] italic text-slate-600">
                          Draft profile copy and portrait placeholder — final approved biography and
                          photograph will replace these.
                        </span>
                      )}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${founder.name} focus areas`}>
                      {founder.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-1 text-[0.66rem] text-slate-300"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      <a
                        href={telHref(founder.phoneHref)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-200 transition hover:border-brand-300/50 hover:text-white"
                      >
                        <Phone className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
                        {founder.phone}
                      </a>
                      <a
                        href={mailtoHref(founder.email, "Hello BUILTWITH")}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-200 transition hover:border-brand-300/50 hover:text-white"
                      >
                        <Mail className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
                        Email
                        <span className="sr-only">{founder.name}</span>
                      </a>

                      {founder.socials.linkedin && (
                        <a
                          href={founder.socials.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-brand-300/50 hover:text-brand-200"
                        >
                          <LinkedInIcon />
                          <span className="sr-only">{founder.name} on LinkedIn</span>
                        </a>
                      )}
                      {founder.socials.github && (
                        <a
                          href={founder.socials.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-brand-300/50 hover:text-brand-200"
                        >
                          <GitHubIcon />
                          <span className="sr-only">{founder.name} on GitHub</span>
                        </a>
                      )}
                      {!founder.socials.instagram && (
                        <span
                          title="Instagram profile not provided yet"
                          className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-white/12 px-2.5 py-1.5 text-[0.66rem] text-slate-500"
                        >
                          <InstagramIcon className="h-3.5 w-3.5" />
                          Instagram soon
                        </span>
                      )}
                      {!founder.socials.github && founder.id === "varsha" && (
                        <span
                          title="GitHub profile not provided yet"
                          className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-white/12 px-2.5 py-1.5 text-[0.66rem] text-slate-500"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          GitHub soon
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        <p className="mt-6 text-center text-[0.72rem] text-slate-500">
          Founder phone numbers and emails are published here with their approval. Official
          BUILTWITH business channels are being finalised and will be listed separately.
        </p>
      </div>
    </section>
  );
}
