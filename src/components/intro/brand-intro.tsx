"use client";

import { useCallback, useEffect, useState, type PointerEvent } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { Intro3DCanvas } from "@/components/intro/intro-3d-canvas";
import { logo } from "@/config/assets";
import { siteConfig } from "@/config/site";

const STORAGE_KEY = "bw-intro-3d-seen";
const EASE_EXPO = [0.22, 1, 0.36, 1] as const;

/**
 * Smooth 3D cinematic brand intro.
 * - Plays once per browser session when opening the homepage.
 * - Combines a 3D perspective canvas scene with a multi-depth CSS 3D stage.
 * - Zooms forward cleanly on completion or skip, and honors prefers-reduced-motion.
 */
export function BrandIntro() {
  const pathname = usePathname();
  const reduceMotion = Boolean(useReducedMotion());
  const [visible, setVisible] = useState(false);
  const [dismissing, setDismissing] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 110, damping: 20, mass: 0.5 });
  const rotateY = useSpring(rawRotateY, { stiffness: 110, damping: 20, mass: 0.5 });

  useEffect(() => {
    if (pathname !== "/") return;
    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === "true") return;
    } catch {
      /* storage unavailable (private mode) — show the intro once */
    }
    queueMicrotask(() => setVisible(true));
  }, [pathname]);

  const dismiss = useCallback(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {
      /* ignore */
    }
    setDismissing(true);
    window.setTimeout(() => setVisible(false), reduceMotion ? 140 : 680);
  }, [reduceMotion]);

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(dismiss, reduceMotion ? 900 : 3800);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [visible, dismiss, reduceMotion]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || dismissing) return;
    const nx = event.clientX / Math.max(window.innerWidth, 1) - 0.5;
    const ny = event.clientY / Math.max(window.innerHeight, 1) - 0.5;
    rawRotateY.set(nx * 14);
    rawRotateX.set(-ny * 12);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="brand-intro"
        role="dialog"
        aria-label="BUILTWITH 3D brand introduction"
        aria-live="polite"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#030606]"
        initial={{ opacity: 1 }}
        animate={{ opacity: dismissing ? 0 : 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduceMotion ? 0.14 : 0.65, ease: EASE_EXPO }}
        style={{
          pointerEvents: dismissing ? "none" : "auto",
          perspective: "1400px",
        }}
      >
        <div
          className="bg-grid pointer-events-none absolute inset-0 opacity-[0.14]"
          aria-hidden="true"
        />

        <Intro3DCanvas dismissing={dismissing} reduceMotion={reduceMotion} />

        <button
          type="button"
          onClick={dismiss}
          className="absolute right-4 top-4 z-20 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-slate-200 backdrop-blur-md transition hover:border-brand-300/60 hover:bg-brand-400/10 hover:text-white sm:right-8 sm:top-8"
        >
          Skip Intro
        </button>

        {/* 3D Perspective Centerpiece Stage */}
        <motion.div
          style={{
            transformStyle: "preserve-3d",
            rotateX: reduceMotion ? 0 : rotateX,
            rotateY: reduceMotion ? 0 : rotateY,
          }}
          initial={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.72, z: -260, rotateX: 24, rotateY: -18 }
          }
          animate={
            dismissing
              ? reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 1.24, z: 220, filter: "blur(10px)" }
              : { opacity: 1, scale: 1, z: 0, rotateX: 0, rotateY: 0, filter: "blur(0px)" }
          }
          transition={{
            duration: dismissing ? (reduceMotion ? 0.14 : 0.65) : reduceMotion ? 0.2 : 1.15,
            ease: EASE_EXPO,
          }}
          className="relative z-10 flex flex-col items-center px-6 text-center"
        >
          {/* Depth Layer 1: 3D tilted orbital halo rings behind emblem */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 h-44 w-44 sm:-top-12 sm:h-52 sm:w-52"
            style={{ transform: "translateZ(-60px)", transformStyle: "preserve-3d" }}
          >
            <motion.div
              className="absolute inset-0 rounded-full border border-brand-300/35 shadow-[0_0_32px_rgba(45,212,191,0.22)]"
              style={{ rotateX: 68, rotateY: 16 }}
              animate={reduceMotion ? undefined : { rotateZ: 360 }}
              transition={{ duration: 11, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-3 rounded-full border border-dashed border-brand-200/30"
              style={{ rotateX: -62, rotateY: 28 }}
              animate={reduceMotion ? undefined : { rotateZ: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            />
          </div>

          {/* Depth Layer 2: Floating 3D glass prism housing + emblem */}
          <div style={{ transform: "translateZ(42px)", transformStyle: "preserve-3d" }}>
            <motion.div
              initial={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 24, rotateX: 35, scale: 0.85 }
              }
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              transition={{
                duration: reduceMotion ? 0.2 : 1.0,
                delay: reduceMotion ? 0 : 0.22,
                ease: EASE_EXPO,
              }}
              className="relative grid h-24 w-24 place-items-center rounded-3xl border border-brand-200/30 bg-gradient-to-br from-white/[0.12] via-brand-400/[0.08] to-ink-950/70 shadow-[0_26px_65px_-16px_rgba(20,184,166,0.55),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-xl sm:h-28 sm:w-28"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 -z-10 rounded-[2rem] bg-brand-400/20 blur-xl"
              />
              <Image
                src={logo.markSrc}
                alt=""
                width={88}
                height={88}
                unoptimized
                priority
                className="h-16 w-16 rounded-2xl drop-shadow-[0_12px_24px_rgba(0,0,0,0.65)] sm:h-20 sm:w-20"
              />
            </motion.div>
          </div>

          {/* Depth Layer 3: Extruded 3D Wordmark */}
          <div className="mt-8 overflow-hidden" style={{ transform: "translateZ(64px)" }}>
            <motion.div
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20, rotateX: -28 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                duration: reduceMotion ? 0.2 : 0.95,
                delay: reduceMotion ? 0 : 0.65,
                ease: EASE_EXPO,
              }}
            >
              <motion.h1
                className="font-display text-3xl font-bold tracking-[0.3em] text-white drop-shadow-[0_12px_30px_rgba(4,7,7,0.85)] sm:text-5xl"
                initial={reduceMotion ? { opacity: 0 } : { letterSpacing: "0.72em", opacity: 0 }}
                animate={{ letterSpacing: reduceMotion ? "0.3em" : "0.26em", opacity: 1 }}
                transition={{
                  duration: reduceMotion ? 0.2 : 1.05,
                  delay: reduceMotion ? 0 : 0.72,
                  ease: EASE_EXPO,
                }}
              >
                BUILT<span className="text-brand-300">WITH</span>
              </motion.h1>
            </motion.div>
          </div>

          {/* Depth Layer 4: Laser horizon line + tagline */}
          <div style={{ transform: "translateZ(48px)" }}>
            <motion.div
              className="mt-4 h-px w-44 bg-gradient-to-r from-transparent via-brand-300 to-transparent sm:w-72"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{
                duration: reduceMotion ? 0.2 : 0.9,
                delay: reduceMotion ? 0 : 1.1,
                ease: EASE_EXPO,
              }}
              aria-hidden="true"
            />
          </div>

          <div style={{ transform: "translateZ(36px)" }}>
            <motion.p
              className="mt-4 max-w-md text-[0.72rem] font-medium uppercase tracking-[0.26em] text-slate-300 sm:text-xs"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0.2 : 0.8,
                delay: reduceMotion ? 0 : 1.35,
                ease: EASE_EXPO,
              }}
            >
              {siteConfig.tagline}
            </motion.p>
          </div>
        </motion.div>

        {/* Bottom progress indicator */}
        <div
          className="absolute bottom-10 left-1/2 z-20 h-[2px] w-44 -translate-x-1/2 overflow-hidden rounded-full bg-white/10"
          aria-hidden="true"
        >
          <motion.span
            className="block h-full bg-gradient-to-r from-brand-300 via-brand-200 to-brand-500"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: reduceMotion ? 0.8 : 3.6, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
