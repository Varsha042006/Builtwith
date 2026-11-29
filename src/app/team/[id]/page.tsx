import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { founders, getFounder } from "@/config/founders";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { GlassHoverCard } from "@/components/ui/glass-hover-card";
import { mailtoHref, telHref } from "@/lib/site";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  return founders.map((founder) => ({
    id: founder.id,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const founder = getFounder(id);

  if (!founder) {
    return { title: "Team Member Not Found" };
  }

  return {
    title: `${founder.name} — ${founder.role} | BUILTWITH`,
    description: `${founder.name} is ${founder.role} at BUILTWITH. ${founder.shortAbout}`,
    alternates: { canonical: `/team/${founder.id}` },
    openGraph: {
      title: `${founder.name} — ${founder.role}`,
      description: founder.bio,
      url: `/team/${founder.id}`,
      type: "profile",
      images: founder.photo.src ? [{ url: founder.photo.src, alt: founder.name }] : [],
    },
  };
}

export default async function TeamMemberPage({ params }: Props) {
  const { id } = await params;
  const founder = getFounder(id);

  if (!founder) {
    notFound();
  }

  const otherFounders = founders.filter((f) => f.id !== founder.id);

  return (
    <main className="min-h-screen pb-20 pt-28 sm:pt-32">
      <div className="shell">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/about#founders"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 transition hover:text-brand-300"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to Team
          </Link>
        </div>

        {/* Member Profile Grid */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Full Portrait */}
          <div className="lg:col-span-5">
            <GlassHoverCard tiltStrength={2} liftY={-4} className="group rounded-3xl p-3 shadow-2xl">
              {/* Top sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/50 to-transparent"
              />

              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-ink-900">
                {founder.photo.src ? (
                  <Image
                    src={founder.photo.src}
                    alt={founder.photo.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top transition duration-700 ease-out group-hover:scale-105"
                    priority
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center bg-gradient-to-br from-brand-500/20 via-ink-800 to-ink-950">
                    <span className="font-display text-7xl font-bold text-brand-200/80">
                      {founder.initials}
                    </span>
                  </div>
                )}

                {/* Subtle vignette */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />

                {/* Active Beacon */}
                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/10 bg-ink-950/80 px-3 py-1 backdrop-blur-md">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </span>
                  <span className="text-[0.68rem] font-medium uppercase tracking-wider text-slate-200">
                    Direct Contact Available
                  </span>
                </div>
              </div>

              {/* Quick direct contact bar beneath photo */}
              <div className="mt-3 flex items-center justify-between px-2 py-1">
                <span className="flex items-center gap-1.5 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-brand-400" />
                  {founder.location} · Remote
                </span>

                <div className="flex items-center gap-2">
                  {founder.socials.linkedin && (
                    <a
                      href={founder.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${founder.name} on LinkedIn`}
                      className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-brand-400/50 hover:bg-brand-500/15 hover:text-brand-200"
                    >
                      <LinkedInIcon />
                    </a>
                  )}
                  {founder.socials.github && (
                    <a
                      href={founder.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${founder.name} on GitHub`}
                      className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-brand-400/50 hover:bg-brand-500/15 hover:text-brand-200"
                    >
                      <GitHubIcon />
                    </a>
                  )}
                </div>
              </div>
            </GlassHoverCard>
          </div>

          {/* Right Column: Bio, Skills, and Direct Reach */}
          <div className="space-y-8 lg:col-span-7">
            {/* Header Identity */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-950/60 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-300">
                <ShieldCheck className="h-3.5 w-3.5 text-brand-400" />
                {founder.role}
              </div>

              <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {founder.name}
              </h1>

              <p className="mt-2 text-base text-brand-200/90 sm:text-lg">
                {founder.shortAbout}
              </p>
            </div>

            {/* Biography */}
            <GlassHoverCard tiltStrength={1.8} liftY={-4} className="rounded-2xl p-6 sm:p-8">
              <div className="relative z-10">
                <h2 className="font-display text-lg font-semibold text-white">About {founder.name}</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {founder.bio}
                </p>
              </div>
            </GlassHoverCard>

            {/* Skills & Capabilities */}
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                Core Focus &amp; Expertise
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label={`${founder.name} skills`}>
                {founder.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-xl border border-brand-400/25 bg-brand-950/40 px-3.5 py-1.5 text-xs font-medium text-brand-200 shadow-sm"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Contact Card */}
            <GlassHoverCard tiltStrength={1.8} liftY={-4} className="rounded-2xl p-6 sm:p-8">
              <div className="relative z-10">
                <h2 className="font-display text-xl font-bold text-white">Get in touch directly</h2>
                <p className="mt-1 text-xs text-slate-400">
                  Reach out to discuss technical architecture, project scope or collaborate.
                </p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <a
                    href={telHref(founder.phoneHref)}
                    className="flex items-center gap-3 rounded-xl border border-white/12 bg-white/[0.04] p-4 text-slate-200 backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-brand-400/50 hover:bg-brand-500/15 hover:text-white"
                  >
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-500/20 text-brand-300">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[0.68rem] uppercase tracking-wider text-slate-400">Phone</p>
                      <p className="truncate text-sm font-semibold">{founder.phone}</p>
                    </div>
                  </a>

                  <a
                    href={mailtoHref(founder.email, `Inquiry for ${founder.name} — BUILTWITH`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-white/12 bg-white/[0.04] p-4 text-slate-200 backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-brand-400/50 hover:bg-brand-500/15 hover:text-white"
                  >
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-500/20 text-brand-300">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[0.68rem] uppercase tracking-wider text-slate-400">Email</p>
                      <p className="truncate text-sm font-semibold">{founder.email}</p>
                    </div>
                  </a>
                </div>

                <div className="mt-5 border-t border-white/8 pt-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-300 transition hover:text-brand-200"
                  >
                    Full project enquiry form
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </GlassHoverCard>
          </div>
        </div>

        {/* Other Team Members Section */}
        {otherFounders.length > 0 && (
          <div className="mt-20 border-t border-white/8 pt-12">
            <h2 className="font-display text-2xl font-bold text-white">Other Founding Members</h2>
            <p className="mt-1 text-sm text-slate-400">
              Meet the rest of the BUILTWITH leadership team.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {otherFounders.map((other) => (
                <Link
                  key={other.id}
                  href={`/team/${other.id}`}
                  className="card card-lift group flex items-center gap-4 p-4"
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-ink-900">
                    {other.photo.src ? (
                      <Image
                        src={other.photo.src}
                        alt={other.photo.alt}
                        fill
                        sizes="64px"
                        className="object-cover object-top transition duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="grid h-full w-full place-items-center bg-brand-500/20">
                        <span className="font-display text-lg font-bold text-brand-200">
                          {other.initials}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-base font-bold text-white transition group-hover:text-brand-200">
                      {other.name}
                    </p>
                    <p className="text-[0.72rem] font-semibold uppercase tracking-wider text-brand-300">
                      {other.role}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-slate-400">{other.shortAbout}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
