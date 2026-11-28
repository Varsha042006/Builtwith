"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Clock, Users } from "lucide-react";
import { processStages } from "@/data/process";
import { logo } from "@/config/assets";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassHoverCard } from "@/components/ui/glass-hover-card";

const RADIUS = 41;

function polar(angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: 50 + RADIUS * Math.cos(rad), y: 50 + RADIUS * Math.sin(rad) };
}

function nodeStyle(index: number) {
  const angle = -90 + index * (360 / processStages.length);
  const point = polar(angle);
  return { left: `${point.x}%`, top: `${point.y}%` };
}

function arcPath(index: number) {
  const step = 360 / processStages.length;
  const start = -90 + index * step + 6;
  const end = -90 + (index + 1) * step - 6;
  const a = polar(start);
  const b = polar(end);
  return `M ${a.x} ${a.y} A ${RADIUS} ${RADIUS} 0 0 1 ${b.x} ${b.y}`;
}

export function ProcessCircle() {
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const active = hovered ?? selected;
  const stage = processStages[selected];
  const preview = processStages[active];

  return (
    <section id="process" aria-labelledby="process-heading" className="section relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/10 blur-[120px]"
      />
      <div className="shell">
        <SectionHeading
          align="center"
          id="process-heading"
          eyebrow="Our Process"
          title={
            <>
              A continuous loop, not a{" "}
              <span className="gradient-text">one-way handoff.</span>
            </>
          }
          description="Five connected stages. Select any stage to see what happens, what we need from you, and how the next stage begins."
        />

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_23rem] lg:gap-14">
          {/* Circular diagram */}
          <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 h-full w-full"
              role="presentation"
              aria-hidden="true"
            >
              <defs>
                <marker id="process-arrow" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
                  <path d="M0 0 L6 3 L0 6 z" fill="#2dd4bf" opacity="0.85" />
                </marker>
              </defs>
              <circle cx="50" cy="50" r="47" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.35" />
              <circle
                cx="50"
                cy="50"
                r="30"
                fill="none"
                stroke="rgba(45,212,191,0.18)"
                strokeWidth="0.35"
                strokeDasharray="1 3"
                className={reduceMotion ? undefined : "animate-spin-slow origin-center"}
                style={{ transformOrigin: "50px 50px", animationDuration: "60s" }}
              />
              <circle cx="50" cy="50" r={RADIUS} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="0.45" />
              {processStages.map((item, index) => (
                <path
                  key={item.id}
                  d={arcPath(index)}
                  fill="none"
                  stroke={active === index ? "#2dd4bf" : "rgba(255,255,255,0.16)"}
                  strokeWidth={active === index ? 0.9 : 0.55}
                  strokeLinecap="round"
                  markerEnd="url(#process-arrow)"
                  className="transition-all duration-500"
                />
              ))}
              <circle cx="50" cy="50" r="24" fill="rgba(5,11,12,0.75)" stroke="rgba(45,212,191,0.16)" strokeWidth="0.35" />
            </svg>

            {/* Centre emblem */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 w-[38%] max-w-[10rem] -translate-x-1/2 -translate-y-1/2 text-center">
              <div className="relative mx-auto grid h-14 w-14 place-items-center sm:h-16 sm:w-16">
                <span className="absolute inset-0 animate-pulse-soft rounded-full bg-brand-400/20 blur-xl" aria-hidden="true" />
                <Image src={logo.markSrc} alt="" width={64} height={64} unoptimized className="relative h-full w-full rounded-2xl" />
              </div>
              <p className="mt-3 font-display text-[0.6rem] font-bold uppercase tracking-[0.28em] text-white sm:text-[0.7rem]">
                BUILTWITH
              </p>
              <p className="mt-1.5 line-clamp-3 text-[0.6rem] leading-snug text-brand-200/90 sm:text-[0.68rem]">
                {preview.tagline}
              </p>
            </div>

            {/* Stage nodes */}
            {processStages.map((item, index) => {
              const isActive = selected === index;
              const isHovered = hovered === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  style={nodeStyle(index)}
                  onClick={() => setSelected(index)}
                  onMouseEnter={() => setHovered(index)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(index)}
                  onBlur={() => setHovered(null)}
                  aria-pressed={isActive}
                  aria-describedby="process-detail"
                  className={`absolute flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border text-center transition-all duration-500 sm:h-20 sm:w-20 ${
                    isActive
                      ? "border-brand-300/80 bg-brand-400/20 text-white shadow-[0_0_36px_-6px_rgba(45,212,191,0.65)]"
                      : isHovered
                        ? "border-brand-300/50 bg-brand-500/10 text-brand-100"
                        : "border-white/12 bg-ink-900/90 text-slate-300 hover:border-brand-300/40"
                  }`}
                >
                  <span className={`font-mono text-[0.55rem] sm:text-[0.62rem] ${isActive ? "text-brand-200" : "text-slate-500"}`}>
                    {item.index}
                  </span>
                  <span className="mt-0.5 max-w-[3.4rem] font-display text-[0.5rem] font-semibold uppercase leading-tight tracking-[0.08em] sm:max-w-[4.6rem] sm:text-[0.58rem]">
                    {item.title}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="process-active-ring"
                      className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-brand-200/60"
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Detail panel */}
          <div aria-live="polite" className="lg:pl-2">
            <div className="mb-4 flex flex-wrap gap-1.5 lg:hidden">
              {processStages.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelected(index)}
                  aria-pressed={selected === index}
                  className={`rounded-full border px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.1em] transition ${
                    selected === index
                      ? "border-brand-300/60 bg-brand-400/15 text-brand-100"
                      : "border-white/10 text-slate-400"
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>

            <GlassHoverCard id="process-detail" tiltStrength={2} liftY={-4} className="p-6 sm:p-7">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent" aria-hidden="true" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={stage.id}
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: reduceMotion ? 0.15 : 0.32 }}
                  className="relative z-10"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="eyebrow">Stage {stage.index}</p>
                    <span className="rounded-full border border-white/10 px-2.5 py-1 text-[0.6rem] uppercase tracking-[0.12em] text-slate-400">
                      {stage.duration}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-white">{stage.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{stage.description}</p>

                  <ul className="mt-5 space-y-2.5">
                    {stage.details.map((detail) => (
                      <li key={detail} className="flex gap-2.5 text-[0.82rem] leading-relaxed text-slate-300">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-300" aria-hidden="true" />
                        {detail}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 grid gap-3 border-t border-white/8 pt-4 text-xs">
                    <p className="flex items-start gap-2 text-slate-400">
                      <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-300" aria-hidden="true" />
                      <span>
                        <span className="font-semibold text-slate-200">Your role: </span>
                        {stage.clientRole}
                      </span>
                    </p>
                    <p className="flex items-start gap-2 text-slate-400">
                      <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-300" aria-hidden="true" />
                      <span>
                        <span className="font-semibold text-slate-200">Cadence: </span>
                        {stage.duration} · timelines agreed per project
                      </span>
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </GlassHoverCard>

            <p className="mt-4 text-[0.7rem] leading-relaxed text-slate-500">
              Hover a stage for a quick summary, or select it to expand the detail. The loop
              continues after launch as agreed improvements and support.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
