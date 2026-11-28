"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { founders } from "@/config/founders";
import { SectionHeading } from "@/components/ui/section-heading";

export function Founders() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="founders" aria-labelledby="founders-heading" className="section relative overflow-hidden">
      <div className="shell">
        <SectionHeading
          id="founders-heading"
          eyebrow="Meet the Founders"
          title={
            <>
              One accountable team for your{" "}
              <span className="gradient-text">entire build.</span>
            </>
          }
          description="You speak directly with the people designing and building your project — no layers, no handoffs between sales and delivery."
        />

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {founders.map((founder, index) => (
            <motion.li
              key={founder.id}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: shouldReduceMotion ? 0.3 : 0.8,
                delay: shouldReduceMotion ? 0 : index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full"
            >
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] via-ink-900/60 to-ink-950 shadow-xl transition-all duration-500 hover:-translate-y-2 hover:border-brand-400/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.7),0_0_40px_rgba(20,184,166,0.18)]">
                {/* Ambient Top Glow on Hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-56 w-56 rounded-full bg-brand-500/15 blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:bg-brand-400/25"
                />

                {/* Top Border Sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/40 to-transparent transition-all duration-500 group-hover:via-brand-300"
                />

                {/* 1 Full Photo for 1 Full Card */}
                <Link
                  href={`/team/${founder.id}`}
                  className="relative block aspect-[4/5] w-full overflow-hidden bg-ink-900"
                  aria-label={`View ${founder.name}'s full profile`}
                >
                  {founder.photo.src ? (
                    <Image
                      src={founder.photo.src}
                      alt={founder.photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      priority={index === 0}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-500/20 via-ink-800 to-ink-950">
                      <span className="font-display text-5xl font-bold text-brand-200/80">
                        {founder.initials}
                      </span>
                    </div>
                  )}

                  {/* Gradient overlay for seamless blending into card body */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-65" />

                  {/* Active Beacon */}
                  <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full border border-white/10 bg-ink-950/80 px-2.5 py-1 backdrop-blur-md">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    <span className="text-[0.62rem] font-medium uppercase tracking-wider text-slate-300">
                      Available
                    </span>
                  </div>

                  {/* Hover "View Profile" pill */}
                  <div className="absolute bottom-4 right-4 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-300/40 bg-ink-950/90 px-3.5 py-1.5 text-xs font-semibold text-brand-200 shadow-xl backdrop-blur-md">
                      View Profile
                      <ArrowUpRight className="h-3.5 w-3.5 text-brand-300" />
                    </span>
                  </div>
                </Link>

                {/* Below photo: Only name, co-founder role, and short about */}
                <div className="relative z-10 flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link
                          href={`/team/${founder.id}`}
                          className="font-display text-xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-brand-100 sm:text-2xl"
                        >
                          {founder.name}
                        </Link>
                        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-300">
                          {founder.role}
                        </p>
                      </div>

                      <Link
                        href={`/team/${founder.id}`}
                        aria-label={`Open ${founder.name}'s profile`}
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition-all duration-300 group-hover:translate-x-0.5 group-hover:border-brand-400/40 group-hover:bg-brand-500/15 group-hover:text-brand-200"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>

                    <p className="mt-3.5 text-xs leading-relaxed text-slate-300/90 sm:text-sm">
                      {founder.shortAbout}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4">
                    <span className="flex items-center gap-1.5 text-[0.72rem] text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-brand-400" />
                      {founder.location}
                    </span>
                    <Link
                      href={`/team/${founder.id}`}
                      className="inline-flex items-center gap-1 text-[0.75rem] font-semibold text-brand-300 transition-colors hover:text-brand-200"
                    >
                      Full profile
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>

        <p className="mt-8 text-center text-[0.75rem] text-slate-500">
          Click on any founder to view their background, portfolio capabilities and direct contact details.
        </p>
      </div>
    </section>
  );
}
