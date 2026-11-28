"use client";

import { useId } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export function FooterWordmark() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const rawId = useId();
  const safeId = rawId.replace(/:/g, "");

  if (pathname !== "/") {
    return null;
  }

  const bodyId = `bw-wordmark-body-${safeId}`;
  const rimId = `bw-wordmark-rim-${safeId}`;
  const bevelId = `bw-wordmark-bevel-${safeId}`;
  const maskGradId = `bw-wordmark-mask-grad-${safeId}`;
  const maskId = `bw-wordmark-mask-${safeId}`;
  const glintId = `bw-wordmark-glint-${safeId}`;

  const textStyle = {
    fontFamily: "var(--font-display)",
    fontWeight: 700,
    fontSize: "276px",
    letterSpacing: "-0.055em",
  } as const;

  return (
    <div className="relative mt-2 overflow-hidden border-t border-white/[0.06] pt-6 sm:pt-8">
      {/* Subtle overhead ambient glow behind the tall metallic letters */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-44 w-[70%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06)_0%,rgba(45,212,191,0.05)_42%,transparent_75%)] blur-2xl"
      />

      <motion.div
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: reduceMotion ? 0.2 : 0.9, ease }}
        className="relative mx-auto w-full max-w-[90rem] px-2 sm:px-6"
      >
        <p className="mb-1 text-center text-[0.65rem] font-medium tracking-[0.18em] text-slate-500/85 sm:mb-2 sm:text-[0.7rem]">
          © 2026 Builtwith · Built With Vision. Driven by Innovation.
        </p>

        <div className="relative select-none overflow-hidden">
          <svg
            viewBox="0 0 1180 270"
            preserveAspectRatio="xMidYMax meet"
            aria-hidden="true"
            className="block h-auto w-full"
          >
            <defs>
              {/* Dark brushed graphite metallic fill with subtle mid-height horizontal sheen */}
              <linearGradient id={bodyId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#464d56" />
                <stop offset="22%" stopColor="#1e2329" />
                <stop offset="46%" stopColor="#353c45" />
                <stop offset="68%" stopColor="#15191f" />
                <stop offset="100%" stopColor="#040707" />
              </linearGradient>

              {/* Bright machined chrome edge stroke */}
              <linearGradient id={rimId} x1="15%" y1="0%" x2="85%" y2="100%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.92)" />
                <stop offset="28%" stopColor="rgba(203,213,225,0.48)" />
                <stop offset="48%" stopColor="rgba(255,255,255,0.78)" />
                <stop offset="72%" stopColor="rgba(148,163,184,0.22)" />
                <stop offset="100%" stopColor="rgba(4,7,7,0)" />
              </linearGradient>

              {/* Inner upper bevel highlight */}
              <linearGradient id={bevelId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.95)" />
                <stop offset="14%" stopColor="rgba(226,232,240,0.28)" />
                <stop offset="48%" stopColor="rgba(94,234,212,0.1)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>

              {/* Subtle diagonal specular sweep */}
              <linearGradient id={glintId} x1="0%" y1="0%" x2="100%" y2="20%">
                <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                <stop offset="42%" stopColor="rgba(255,255,255,0)" />
                <stop offset="50%" stopColor="rgba(255,255,255,0.16)" />
                <stop offset="58%" stopColor="rgba(255,255,255,0)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>

              {/* Smooth fade into the bottom dark ground */}
              <linearGradient id={maskGradId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="62%" stopColor="#ffffff" />
                <stop offset="96%" stopColor="#000000" />
              </linearGradient>

              <mask id={maskId}>
                <rect x="0" y="0" width="1180" height="270" fill={`url(#${maskGradId})`} />
              </mask>
            </defs>

            <g mask={`url(#${maskId})`}>
              {/* Outer chrome rim stroke */}
              <text
                x="590"
                y="240"
                textAnchor="middle"
                fill="none"
                stroke={`url(#${rimId})`}
                strokeWidth="3.4"
                strokeLinejoin="round"
                style={textStyle}
              >
                Builtwith
              </text>

              {/* Main dark metallic body */}
              <text
                x="590"
                y="240"
                textAnchor="middle"
                fill={`url(#${bodyId})`}
                style={textStyle}
              >
                Builtwith
              </text>

              {/* Diagonal specular light reflection across letters */}
              <text
                x="590"
                y="240"
                textAnchor="middle"
                fill={`url(#${glintId})`}
                style={textStyle}
              >
                Builtwith
              </text>

              {/* Razor-sharp inner top-edge bevel */}
              <text
                x="590"
                y="239.2"
                textAnchor="middle"
                fill="none"
                stroke={`url(#${bevelId})`}
                strokeWidth="0.9"
                strokeLinejoin="round"
                style={textStyle}
              >
                Builtwith
              </text>
            </g>
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
