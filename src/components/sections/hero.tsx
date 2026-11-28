"use client";

import { useRef, useState, type PointerEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import { heroVideo } from "@/config/assets";
import { siteConfig } from "@/config/site";
import { StartProjectButton } from "@/components/ui/start-project-button";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduceMotion = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);
  const showVideo = Boolean(heroVideo.src) && !videoFailed;
  const sectionRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(540);
  const mouseY = useMotionValue(320);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.4 });

  const pointerGlow = useMotionTemplate`radial-gradient(640px circle at ${smoothX}px ${smoothY}px, rgba(94, 234, 212, 0.16), rgba(255, 255, 255, 0.05) 36%, transparent 70%)`;

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduceMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden bg-transparent pb-20 pt-28 sm:pb-24 sm:pt-32"
    >
      {/* ── Background motion / transparent glass shader layer ────────────── */}
      <div
        className={`absolute inset-0 -z-20 ${showVideo ? "bg-ink-950" : "bg-transparent"}`}
        aria-hidden="true"
      >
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
          <HeroGlassShader pointerGlow={pointerGlow} />
        )}
      </div>

      {/* ── Whisper-light readability veil so glass shader remains transparent ─ */}
      <div
        className={`pointer-events-none absolute inset-0 -z-10 ${
          showVideo
            ? "bg-[linear-gradient(100deg,rgba(3,7,8,0.94)_0%,rgba(3,7,8,0.82)_38%,rgba(3,7,8,0.45)_66%,rgba(3,7,8,0.72)_100%)]"
            : "bg-[linear-gradient(100deg,rgba(4,7,7,0.42)_0%,rgba(4,7,7,0.18)_45%,transparent_80%)]"
        }`}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-44 bg-gradient-to-t from-ink-950/65 via-ink-950/15 to-transparent"
        aria-hidden="true"
      />

      <div className="shell relative">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0.2 : 0.7, delay: reduceMotion ? 0 : 0.15 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-brand-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-xl"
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
            className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-slate-200/90 sm:text-lg"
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
 * Transparent liquid-glass background shader for the hero section.
 * Combines luminous drifting caustic fields, pointer-reactive glass specular light,
 * and layered frosted translucent glass planes with specular rim highlights.
 */
function HeroGlassShader({
  pointerGlow,
}: {
  pointerGlow: ReturnType<typeof useMotionTemplate>;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative h-full w-full overflow-hidden bg-transparent">
      {/* Translucent liquid caustic light fields */}
      <div className="absolute inset-0 bg-[radial-gradient(110%_85%_at_18%_14%,rgba(45,212,191,0.22),transparent_60%),radial-gradient(85%_75%_at_86%_32%,rgba(165,243,252,0.16),transparent_62%),radial-gradient(75%_65%_at_72%_82%,rgba(20,184,166,0.18),transparent_66%)]" />
      <div className="bg-grid absolute inset-0 opacity-[0.18] [mask-image:radial-gradient(78%_75%_at_50%_45%,black,transparent)]" />

      {/* Pointer-following refractive glass sheen */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: pointerGlow }}
        />
      )}

      {/* Drifting translucent frosted glass plane — upper right */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-[12%] h-[22rem] w-[24rem] rotate-[14deg] rounded-[2.75rem] border border-white/15 bg-[linear-gradient(145deg,rgba(255,255,255,0.09)_0%,rgba(45,212,191,0.05)_48%,rgba(255,255,255,0.01)_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_28px_80px_-30px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:right-[4%] sm:h-[26rem] sm:w-[30rem] lg:h-[30rem] lg:w-[34rem]"
        animate={
          reduceMotion
            ? undefined
            : {
                y: [0, -18, 8, 0],
                rotate: [14, 17, 12, 14],
              }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
      </motion.div>

      {/* Overlapping inner crystal-glass shard */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-[28%] h-[16rem] w-[16rem] -rotate-[12deg] rounded-[2.25rem] border border-brand-200/20 bg-[linear-gradient(160deg,rgba(255,255,255,0.07)_0%,rgba(20,184,166,0.06)_50%,transparent_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.24)] backdrop-blur-xl sm:right-[14%] sm:h-[21rem] sm:w-[22rem]"
        animate={
          reduceMotion
            ? undefined
            : {
                y: [0, 20, -10, 0],
                x: [0, -14, 10, 0],
                rotate: [-12, -8, -14, -12],
              }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-brand-200/60 to-transparent" />
      </motion.div>

      {/* Orbital glass ring with luminous beacon */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 h-[34rem] w-[34rem] rounded-full border border-white/12"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-brand-300 shadow-[0_0_24px_6px_rgba(45,212,191,0.55)]" />
        <span className="absolute inset-16 rounded-full border border-white/[0.06]" />
        <span className="absolute inset-32 rounded-full border border-brand-300/15" />
      </motion.div>

      {/* Translucent drifting glow orb — lower left */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-[26rem] w-[26rem] rounded-full bg-brand-400/18 blur-[110px]"
        animate={reduceMotion ? undefined : { opacity: [0.45, 0.85, 0.45], scale: [1, 1.08, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Horizontal refracted light horizon */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/3 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
        animate={reduceMotion ? undefined : { opacity: [0.15, 0.55, 0.15], y: [0, 60, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
