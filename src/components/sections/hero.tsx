"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import { heroVideo } from "@/config/assets";
import { siteConfig } from "@/config/site";
import { StartProjectButton } from "@/components/ui/start-project-button";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduceMotion = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);
  const showVideo = Boolean(heroVideo.src) && !videoFailed;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden pb-20 pt-28 sm:pb-24 sm:pt-32"
    >
      {/* ── Background motion layer ───────────────────────────────────────── */}
      <div className="absolute inset-0 -z-20 bg-ink-950" aria-hidden="true">
        {showVideo ? (
          <video
            className="h-full w-full object-cover object-center"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={heroVideo.poster ?? undefined}
            onError={() => setVideoFailed(true)}
            disablePictureInPicture
            controls={false}
            tabIndex={-1}
          >
            {heroVideo.webmSrc && <source src={heroVideo.webmSrc} type="video/webm" />}
            <source src={heroVideo.src ?? undefined} type="video/mp4" />
          </video>
        ) : (
          <HeroFallback />
        )}
      </div>

      {/* ── Readability overlays (they do NOT recolour the footage) ───────── */}
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(3,7,8,0.94)_0%,rgba(3,7,8,0.82)_38%,rgba(3,7,8,0.45)_66%,rgba(3,7,8,0.72)_100%)]"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-52 bg-gradient-to-t from-ink-950 to-transparent" aria-hidden="true" />

      <div className="shell relative">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0.2 : 0.7, delay: reduceMotion ? 0 : 0.15 }}
            className="inline-flex items-center gap-2 rounded-full border border-brand-300/25 bg-brand-500/[0.08] px-3.5 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-brand-100 backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
            Digital solutions agency · India &amp; worldwide
          </motion.p>

          <h1
            id="hero-heading"
            className="mt-6 font-display text-[clamp(2.5rem,7.4vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-white"
          >
            {siteConfig.headline.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${index === siteConfig.headline.length - 1 ? "gradient-text" : ""}`}
                  initial={reduceMotion ? { opacity: 0 } : { y: "112%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: reduceMotion ? 0.25 : 1,
                    delay: reduceMotion ? 0 : 0.3 + index * 0.13,
                    ease,
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0.2 : 0.8, delay: reduceMotion ? 0 : 0.85 }}
            className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-slate-300 sm:text-lg"
          >
            We build modern websites, powerful web applications and intelligent digital solutions
            that help businesses turn ideas into reality.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0.2 : 0.8, delay: reduceMotion ? 0 : 1 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <StartProjectButton className="w-full sm:w-auto">Start a Project</StartProjectButton>
            <a href="#services" className="btn btn-ghost w-full sm:w-auto">
              Explore Our Services
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/**
 * Documented fallback atmosphere, used only when the original reference video
 * has not been registered in `src/config/assets.ts` (or fails to load).
 * It is intentionally abstract — it is not a recreation of the supplied motion.
 */
function HeroFallback() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#04090a]">
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_18%_10%,rgba(13,148,136,0.32),transparent_62%),radial-gradient(80%_70%_at_88%_78%,rgba(20,184,166,0.22),transparent_68%)]" />
      <div className="bg-grid absolute inset-0 opacity-[0.22] [mask-image:radial-gradient(75%_75%_at_50%_45%,black,transparent)]" />

      <motion.div
        aria-hidden="true"
        className="absolute -right-24 top-1/4 h-[34rem] w-[34rem] rounded-full border border-brand-400/20"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-brand-300 shadow-[0_0_24px_6px_rgba(45,212,191,0.55)]" />
        <span className="absolute inset-16 rounded-full border border-white/5" />
        <span className="absolute inset-32 rounded-full border border-brand-300/10" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="absolute -left-32 bottom-0 h-[26rem] w-[26rem] rounded-full bg-brand-600/20 blur-[110px]"
        animate={reduceMotion ? undefined : { opacity: [0.45, 0.85, 0.45], scale: [1, 1.08, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-1/3 h-px bg-gradient-to-r from-transparent via-brand-400/40 to-transparent"
        animate={reduceMotion ? undefined : { opacity: [0.15, 0.6, 0.15], y: [0, 60, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
