"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Transparent ambient glass-caustic shader layer for the landing page.
 * Uses GPU-composited translucent light fields and faint refractive prism lines
 * so frosted-glass cards across the page visibly blur and refract depth behind them.
 */
export function LandingGlassShader() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-30 overflow-hidden bg-transparent"
    >
      {/* Subtle crystalline mesh grid */}
      <div className="bg-grid absolute inset-0 opacity-[0.14] [mask-image:radial-gradient(80%_75%_at_50%_30%,black,transparent)]" />

      {/* Top-left translucent aqua-glass caustic field */}
      <motion.div
        className="absolute -left-32 -top-24 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.22)_0%,rgba(20,184,166,0.08)_45%,transparent_72%)] blur-3xl sm:h-[42rem] sm:w-[42rem]"
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, 48, -18, 0],
                y: [0, 32, 12, 0],
                scale: [1, 1.08, 0.96, 1],
              }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Right-center cool ice-silver & teal glass refraction highlight */}
      <motion.div
        className="absolute -right-28 top-[22%] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(165,243,252,0.16)_0%,rgba(45,212,191,0.11)_42%,transparent_74%)] blur-3xl sm:h-[40rem] sm:w-[40rem]"
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, -56, 20, 0],
                y: [0, -34, 24, 0],
                scale: [1, 0.94, 1.07, 1],
              }
        }
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Lower ambient emerald-glass pool so lower sections refract light */}
      <motion.div
        className="absolute bottom-[-12rem] left-[22%] h-[30rem] w-[42rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(20,184,166,0.18)_0%,rgba(13,148,136,0.06)_50%,transparent_75%)] blur-3xl"
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, 40, -35, 0],
                opacity: [0.65, 0.95, 0.7, 0.65],
              }
        }
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Translucent diagonal glass refraction beam */}
      <motion.div
        className="absolute -top-1/4 left-1/3 h-[150vh] w-56 -rotate-[24deg] bg-gradient-to-r from-transparent via-white/[0.035] to-transparent blur-xl"
        animate={
          reduceMotion
            ? undefined
            : {
                x: [-140, 180, -140],
                opacity: [0.4, 0.85, 0.4],
              }
        }
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
