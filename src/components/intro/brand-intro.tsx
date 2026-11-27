"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { logo } from "@/config/assets";
import { siteConfig } from "@/config/site";

const STORAGE_KEY = "bw-intro-skipped";

/**
 * Cinematic brand intro.
 * - Plays once per browser session, only on the homepage.
 * - Skip button is always available and the choice is remembered for the session.
 * - Respects prefers-reduced-motion: no long sequence, no decorative motion.
 */
export function BrandIntro() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [dismissing, setDismissing] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;
    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === "true") return;
    } catch {
      /* storage unavailable (private mode) — show the intro once, no error */
    }
    setVisible(true);
  }, [pathname]);

  const dismiss = useCallback(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {
      /* ignore */
    }
    setDismissing(true);
    window.setTimeout(() => setVisible(false), reduceMotion ? 120 : 620);
  }, [reduceMotion]);

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(dismiss, reduceMotion ? 900 : 3400);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [visible, dismiss, reduceMotion]);

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="brand-intro"
        role="dialog"
        aria-label="BUILTWITH brand introduction"
        aria-live="polite"
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#030606]"
        initial={{ opacity: 1 }}
        animate={{ opacity: dismissing ? 0 : 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduceMotion ? 0.12 : 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ pointerEvents: dismissing ? "none" : "auto" }}
      >
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.18]" aria-hidden="true" />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute h-[26rem] w-[26rem] rounded-full bg-brand-500/20 blur-[120px] sm:h-[34rem] sm:w-[34rem]"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: [0, 0.75, 0.55], scale: [0.6, 1, 1.05] }}
          transition={{ duration: reduceMotion ? 0.3 : 2.6, ease: "easeOut" }}
        />

        <button
          type="button"
          onClick={dismiss}
          className="absolute right-4 top-4 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-slate-300 backdrop-blur transition hover:border-brand-300/50 hover:text-white sm:right-8 sm:top-8"
        >
          Skip Intro
        </button>

        <div className="relative flex flex-col items-center px-6 text-center">
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.82, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: reduceMotion ? 0.2 : 1.05, delay: reduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <motion.span
              aria-hidden="true"
              className="absolute -inset-4 rounded-full border border-brand-400/30"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: [0, 0.9, 0.25], scale: [0.9, 1.15, 1.35] }}
              transition={{ duration: reduceMotion ? 0.2 : 2.2, delay: reduceMotion ? 0 : 0.5 }}
            />
            <Image
              src={logo.markSrc}
              alt=""
              width={96}
              height={96}
              unoptimized
              priority
              className="relative h-[4.5rem] w-[4.5rem] rounded-2xl sm:h-24 sm:w-24"
            />
          </motion.div>

          <motion.div
            className="mt-6 overflow-hidden"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, delay: reduceMotion ? 0 : 1.15 }}
          >
            <motion.h1
              className="font-display text-2xl font-bold tracking-[0.42em] text-white sm:text-4xl"
              initial={reduceMotion ? { opacity: 0 } : { letterSpacing: "0.9em", opacity: 0 }}
              animate={{ letterSpacing: reduceMotion ? "0.42em" : "0.28em", opacity: 1 }}
              transition={{ duration: reduceMotion ? 0.2 : 1.15, delay: reduceMotion ? 0 : 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              BUILT<span className="text-brand-300">WITH</span>
            </motion.h1>
          </motion.div>

          <motion.div
            className="mt-4 h-px w-40 bg-gradient-to-r from-transparent via-brand-300 to-transparent sm:w-64"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: reduceMotion ? 0.2 : 1, delay: reduceMotion ? 0 : 1.6 }}
            aria-hidden="true"
          />

          <motion.p
            className="mt-4 max-w-sm text-[0.7rem] font-medium uppercase tracking-[0.24em] text-slate-400 sm:text-xs"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0.2 : 0.8, delay: reduceMotion ? 0 : 1.95 }}
          >
            {siteConfig.tagline}
          </motion.p>
        </div>

        <div className="absolute bottom-10 left-1/2 h-[2px] w-40 -translate-x-1/2 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
          <motion.span
            className="block h-full bg-gradient-to-r from-brand-300 to-brand-500"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: reduceMotion ? 0.8 : 3.2, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
