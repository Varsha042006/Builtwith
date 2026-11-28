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

  const pointerGlow = useMotionTemplate`radial-gradient(560px circle at ${smoothX}px ${smoothY}px, rgba(255, 255, 255, 0.08), rgba(94, 234, 212, 0.09) 34%, transparent 68%)`;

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
      {/* ── Background video or transparent floating crystal glass panes ───── */}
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
          <HeroGlassPanels pointerGlow={pointerGlow} />
        )}
      </div>

      {/* Only apply dark scrim when an opaque video is active; keep shader 100% transparent */}
      {showVideo && (
        <>
          <div
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(3,7,8,0.94)_0%,rgba(3,7,8,0.82)_38%,rgba(3,7,8,0.45)_66%,rgba(3,7,8,0.72)_100%)]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-44 bg-gradient-to-t from-ink-950 to-transparent"
            aria-hidden="true"
          />
        </>
      )}

      <div className="shell relative">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0.2 : 0.7, delay: reduceMotion ? 0 : 0.15 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-brand-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
            Digital solutions agency · India &amp; worldwide
          </motion.p>

          <h1
            id="hero-heading"
            className="mt-6 font-display text-[clamp(2.5rem,7.4vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-white drop-shadow-[0_6px_28px_rgba(4,7,7,0.6)]"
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
            className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-slate-200/95 drop-shadow-[0_2px_14px_rgba(4,7,7,0.65)] sm:text-lg"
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
 * Transparent frosted crystal-glass prism layers sitting over the live WebGL shader.
 * Light blur lets the flowing liquid-glass WebGL waves refract visibly behind the panes.
 */
function HeroGlassPanels({
  pointerGlow,
}: {
  pointerGlow: ReturnType<typeof useMotionTemplate>;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative h-full w-full overflow-hidden bg-transparent">
      {/* Pointer-following transparent glass reflection sheen */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: pointerGlow }}
        />
      )}

      {/* Drifting clear crystal-glass plane — upper right */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-[12%] h-[22rem] w-[24rem] rotate-[14deg] rounded-[2.75rem] border border-white/20 bg-[linear-gradient(145deg,rgba(255,255,255,0.07)_0%,rgba(255,255,255,0.02)_50%,transparent_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.32),0_28px_80px_-30px_rgba(0,0,0,0.3)] backdrop-blur-md sm:right-[4%] sm:h-[26rem] sm:w-[30rem] lg:h-[30rem] lg:w-[34rem]"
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
        <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
      </motion.div>

      {/* Overlapping inner crystal-glass pane */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-[28%] h-[16rem] w-[16rem] -rotate-[12deg] rounded-[2.25rem] border border-brand-200/25 bg-[linear-gradient(160deg,rgba(255,255,255,0.06)_0%,rgba(45,212,191,0.03)_50%,transparent_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] backdrop-blur-sm sm:right-[14%] sm:h-[21rem] sm:w-[22rem]"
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
        <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-brand-200/65 to-transparent" />
      </motion.div>

      {/* Delicate glass orbital ring */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 h-[34rem] w-[34rem] rounded-full border border-white/15"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-brand-200 shadow-[0_0_24px_6px_rgba(94,234,212,0.65)]" />
        <span className="absolute inset-16 rounded-full border border-white/[0.07]" />
        <span className="absolute inset-32 rounded-full border border-brand-300/18" />
      </motion.div>
    </div>
  );
}
