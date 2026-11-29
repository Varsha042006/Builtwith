"use client";

import {
  useCallback,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type PanInfo,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  MoveHorizontal,
  Phone,
} from "lucide-react";
import { founders } from "@/config/founders";
import { SectionHeading } from "@/components/ui/section-heading";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { mailtoHref, telHref } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;
const SWIPE_DISTANCE = 48;
const SWIPE_VELOCITY = 280;

type ViewportTier = "mobile" | "tablet" | "desktop";

function subscribeMedia(onStoreChange: () => void) {
  const tabletMq = window.matchMedia("(min-width: 640px)");
  const desktopMq = window.matchMedia("(min-width: 1024px)");
  tabletMq.addEventListener("change", onStoreChange);
  desktopMq.addEventListener("change", onStoreChange);
  return () => {
    tabletMq.removeEventListener("change", onStoreChange);
    desktopMq.removeEventListener("change", onStoreChange);
  };
}

function getViewportTier(): ViewportTier {
  if (window.matchMedia("(min-width: 1024px)").matches) return "desktop";
  if (window.matchMedia("(min-width: 640px)").matches) return "tablet";
  return "mobile";
}

function getServerViewportTier(): ViewportTier {
  return "desktop";
}

function getDeckOffsets(tier: ViewportTier) {
  if (tier === "desktop") return { x: 245, scale: 0.85, rotateY: 14, rotateZ: 3.5 };
  if (tier === "tablet") return { x: 165, scale: 0.86, rotateY: 12, rotateZ: 3 };
  return { x: 34, scale: 0.88, rotateY: 6, rotateZ: 3 };
}

function compactFounderLabel(name: string) {
  const parts = name.trim().split(/\s+/);
  if (parts.length <= 1) return name;
  const rest = parts.slice(1);
  if (rest.every((part) => part.length <= 2)) {
    return `${parts[0]} ${rest.join(" ")}`;
  }
  return `${parts[0]} ${rest[0][0]}.`;
}

export function Founders() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [activeHovered, setActiveHovered] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const uid = useId();
  const isInView = useInView(stageRef, { once: true, amount: 0.12 });
  const shouldReduceMotion = useReducedMotion();
  const tier = useSyncExternalStore(subscribeMedia, getViewportTier, getServerViewportTier);

  const cardMouseX = useMotionValue(180);
  const cardMouseY = useMotionValue(220);
  const smoothCardX = useSpring(cardMouseX, { stiffness: 260, damping: 28, mass: 0.35 });
  const smoothCardY = useSpring(cardMouseY, { stiffness: 260, damping: 28, mass: 0.35 });
  const activeCardSpotlight = useMotionTemplate`radial-gradient(360px circle at ${smoothCardX}px ${smoothCardY}px, rgba(94, 234, 212, 0.15), rgba(255, 255, 255, 0.05) 38%, transparent 72%)`;
  const activeCardBorderGlow = useMotionTemplate`radial-gradient(250px circle at ${smoothCardX}px ${smoothCardY}px, rgba(165, 243, 252, 0.72), rgba(45, 212, 191, 0.28) 45%, transparent 75%)`;

  const total = founders.length;
  const activeFounder = founders[activeIndex];
  const deckOffsets = getDeckOffsets(tier);
  const isVisible = Boolean(shouldReduceMotion || isInView || hasInteracted);

  const goTo = useCallback(
    (nextIndex: number, dir: 1 | -1) => {
      const wrapped = ((nextIndex % total) + total) % total;
      setDirection(dir);
      setHasInteracted(true);
      setActiveHovered(false);
      setActiveIndex(wrapped);
    },
    [total],
  );

  const goNext = useCallback(() => {
    goTo(activeIndex + 1, 1);
  }, [activeIndex, goTo]);

  const goPrev = useCallback(() => {
    goTo(activeIndex - 1, -1);
  }, [activeIndex, goTo]);

  const selectIndex = useCallback(
    (targetIndex: number) => {
      if (targetIndex === activeIndex) return;
      let diff = targetIndex - activeIndex;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
      goTo(targetIndex, diff >= 0 ? 1 : -1);
    },
    [activeIndex, goTo, total],
  );

  const handleDragStart = () => {
    isDraggingRef.current = true;
  };

  const handleDragEnd = (_event: globalThis.MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const movedHorizontally = Math.abs(info.offset.x) > 8;

    if (info.offset.x < -SWIPE_DISTANCE || info.velocity.x < -SWIPE_VELOCITY) {
      goNext();
    } else if (info.offset.x > SWIPE_DISTANCE || info.velocity.x > SWIPE_VELOCITY) {
      goPrev();
    }

    if (movedHorizontally) {
      window.setTimeout(() => {
        isDraggingRef.current = false;
      }, 90);
    } else {
      isDraggingRef.current = false;
    }
  };

  const handleClickCapture = (event: MouseEvent<HTMLElement>) => {
    if (isDraggingRef.current) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  const handleActivePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    cardMouseX.set(event.clientX - rect.left);
    cardMouseY.set(event.clientY - rect.top);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    }
  };

  return (
    <section id="founders" aria-labelledby="founders-heading" className="section relative overflow-hidden">
      {/* Ambient refractive backlight behind frosted glass cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[56%] -z-10 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[28%] top-[48%] -z-10 h-64 w-64 rounded-full bg-brand-300/12 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[28%] top-[62%] -z-10 h-64 w-64 rounded-full bg-cyan-400/10 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-[0.16] [mask-image:radial-gradient(62%_58%_at_50%_58%,black,transparent)]"
      />

      <div className="shell">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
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

          <div className="flex items-center gap-3 self-start lg:self-end">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-brand-100 backdrop-blur-xl">
              <MoveHorizontal className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
              Drag or tap cards
            </span>
            <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-xs font-semibold tracking-wider text-slate-300 backdrop-blur-xl">
              <span className="text-brand-300">{String(activeIndex + 1).padStart(2, "0")}</span>
              <span className="text-slate-600"> / </span>
              <span>{String(total).padStart(2, "0")}</span>
            </span>
          </div>
        </div>

        {/* 3D Vertical Glass Card Deck */}
        <div
          ref={stageRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Founding team cards"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          className="relative mt-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 focus-visible:ring-offset-4 focus-visible:ring-offset-ink-950 rounded-3xl"
        >
          <p className="sr-only" aria-live="polite">
            Showing founder {activeIndex + 1} of {total}: {activeFounder.name}, {activeFounder.role}.
          </p>

          {/* Subtle orbital ring behind the deck */}
          {!shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-400/15 sm:h-[34rem] sm:w-[34rem]"
              animate={{ rotate: 360 }}
              transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
            >
              <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-brand-300 shadow-[0_0_20px_5px_rgba(45,212,191,0.55)]" />
              <span className="absolute inset-12 rounded-full border border-white/[0.05]" />
            </motion.div>
          )}

          {/* Stacked Deck Grid — all 3 cards occupy cell (1,1) and fan out smoothly in 3D */}
          <div className="relative grid w-full place-items-center py-3 sm:py-6">
            {founders.map((founder, index) => {
              let diff = index - activeIndex;
              if (diff > total / 2) diff -= total;
              if (diff < -total / 2) diff += total;

              const isActive = diff === 0;
              const isJustExited =
                (direction === 1 && diff === -1) || (direction === -1 && diff === 1);
              const zIndex = isActive ? 30 : isJustExited ? 20 : 10;

              const targetX = isVisible ? diff * deckOffsets.x : 0;
              const targetY = isVisible ? (isActive ? 0 : 14) : 48;
              const targetScale = isVisible ? (isActive ? 1 : deckOffsets.scale) : 0.9;
              const targetRotateY =
                !isVisible || shouldReduceMotion ? 0 : diff * -deckOffsets.rotateY;
              const targetRotateZ =
                !isVisible || shouldReduceMotion ? 0 : diff * deckOffsets.rotateZ;
              const targetOpacity = isVisible ? (isActive ? 1 : 0.62) : 0;
              const cardIndexLabel = String(index + 1).padStart(2, "0");

              return (
                <motion.article
                  key={founder.id}
                  style={{ zIndex, transformPerspective: 1300 }}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 48, scale: 0.9, x: 0, rotateY: 0, rotate: 0 }
                  }
                  animate={{
                    x: targetX,
                    y: targetY,
                    scale: targetScale,
                    rotateY: targetRotateY,
                    rotate: targetRotateZ,
                    opacity: targetOpacity,
                  }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.2 }
                      : {
                          x: { type: "spring", stiffness: 250, damping: 28, mass: 0.9 },
                          scale: { type: "spring", stiffness: 260, damping: 28 },
                          rotateY: { type: "spring", stiffness: 240, damping: 28 },
                          rotate: { type: "spring", stiffness: 240, damping: 28 },
                          y: { duration: 0.7, ease },
                          opacity: { duration: 0.4, ease: "easeOut" },
                        }
                  }
                  drag={isActive && !shouldReduceMotion ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.35}
                  dragDirectionLock
                  whileDrag={shouldReduceMotion ? undefined : { scale: 0.98 }}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : isActive
                        ? { y: -6, scale: 1.015, transition: { duration: 0.35, ease } }
                        : {
                            opacity: 0.92,
                            y: 4,
                            scale: deckOffsets.scale + 0.035,
                            rotate: diff * (deckOffsets.rotateZ * 0.55),
                            transition: { duration: 0.35, ease },
                          }
                  }
                  onPointerEnter={isActive ? (e) => {
                    if (e.pointerType !== "touch") {
                      setActiveHovered(true);
                      handleActivePointerMove(e);
                    }
                  } : undefined}
                  onPointerMove={isActive ? handleActivePointerMove : undefined}
                  onPointerLeave={isActive ? () => setActiveHovered(false) : undefined}
                  onDragStart={handleDragStart}
                  onDragEnd={handleDragEnd}
                  onClickCapture={handleClickCapture}
                  onClick={!isActive ? () => selectIndex(index) : undefined}
                  aria-hidden={!isActive}
                  className={`group relative col-start-1 row-start-1 flex w-[min(78vw,20.5rem)] select-none flex-col overflow-hidden rounded-[1.85rem] border backdrop-blur-xl sm:w-[22.5rem] lg:w-[24rem] ${
                    isActive
                      ? "cursor-grab border-brand-300/45 bg-[linear-gradient(155deg,rgba(255,255,255,0.10)_0%,rgba(20,184,166,0.06)_38%,rgba(7,13,14,0.42)_100%)] shadow-[0_30px_90px_-24px_rgba(0,0,0,0.85),0_0_55px_-18px_rgba(45,212,191,0.34),inset_0_1px_0_rgba(255,255,255,0.32)] active:cursor-grabbing"
                      : "cursor-pointer border-white/18 bg-[linear-gradient(155deg,rgba(255,255,255,0.07)_0%,rgba(12,20,21,0.42)_100%)] shadow-[0_24px_65px_-28px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.2)]"
                  }`}
                >
                  {/* Cursor-tracked glass spotlight & perimeter border glow on active card */}
                  {isActive && !shouldReduceMotion && (
                    <>
                      <motion.div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-0 rounded-[inherit]"
                        style={{ background: activeCardSpotlight }}
                        animate={{ opacity: activeHovered ? 1 : 0 }}
                        transition={{ duration: 0.25 }}
                      />
                      <motion.div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] p-px"
                        style={{
                          background: activeCardBorderGlow,
                          WebkitMask:
                            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                          WebkitMaskComposite: "xor",
                          maskComposite: "exclude",
                        }}
                        animate={{ opacity: activeHovered ? 1 : 0 }}
                        transition={{ duration: 0.25 }}
                      />
                    </>
                  )}
                  {/* Specular Frosted Glass Edge & Reflection Sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 z-10 h-44 w-44 rounded-full bg-white/[0.08] blur-2xl"
                  />

                  {/* Animated light beam sweep when a card takes the active front spotlight */}
                  {isActive && isVisible && !shouldReduceMotion && (
                    <motion.div
                      key={`sheen-${founder.id}-${activeIndex}`}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 -left-1/2 z-30 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent"
                      initial={{ x: "-40%", opacity: 0 }}
                      animate={{ x: "340%", opacity: [0, 1, 0] }}
                      transition={{ duration: 1.15, delay: 0.12, ease: "easeOut" }}
                    />
                  )}

                  {/* Top Portrait Glass Frame */}
                  <div className="p-2.5 pb-0 sm:p-3 sm:pb-0">
                    <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-[1.35rem] border border-white/15 bg-ink-900/90">
                      {founder.photo.src ? (
                        <Image
                          src={founder.photo.src}
                          alt={founder.photo.alt}
                          fill
                          loading="eager"
                          draggable={false}
                          sizes="(max-width: 640px) 80vw, 390px"
                          className={`object-cover object-top transition-transform duration-700 ease-out ${
                            isActive ? "group-hover:scale-105" : "brightness-75 saturate-75"
                          }`}
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-500/20 via-ink-800 to-ink-950">
                          <span className="font-display text-5xl font-bold text-brand-200/80">
                            {founder.initials}
                          </span>
                        </div>
                      )}

                      {/* Soft gradient fade into frosted lower glass panel */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/15 to-transparent"
                      />

                      {/* Floating Glass Status & Card Index */}
                      <div className="absolute inset-x-3 top-3 z-10 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-ink-950/55 px-2.5 py-1 backdrop-blur-md">
                          <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                          </span>
                          <span className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-slate-100">
                            Available
                          </span>
                        </div>

                        <span className="rounded-full border border-white/20 bg-ink-950/55 px-2.5 py-1 font-mono text-[0.65rem] font-semibold tracking-widest text-brand-200 backdrop-blur-md">
                          {cardIndexLabel} / {String(total).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Subtle prompt on peeking side cards */}
                      {!isActive && (
                        <div className="absolute inset-x-3 bottom-3 z-10 flex justify-center">
                          <span className="rounded-full border border-white/20 bg-ink-950/70 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-brand-200 backdrop-blur-md">
                            Tap to view
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Vertical Glass Info Panel */}
                  <div
                    className={`relative z-10 flex flex-1 flex-col justify-between p-5 pt-4 sm:p-6 sm:pt-4 ${
                      isActive ? "" : "pointer-events-none opacity-80"
                    }`}
                  >
                    <div>
                      {/* Hero Masked Name Reveal when card becomes active */}
                      <h3 className="font-display text-2xl font-bold leading-tight tracking-tight text-white sm:text-[1.65rem]">
                        <span className="block overflow-hidden pb-0.5">
                          <motion.span
                            key={`name-${founder.id}-${isActive ? "active" : "idle"}`}
                            className="block"
                            initial={
                              !isActive || shouldReduceMotion
                                ? false
                                : { y: "105%", opacity: 0 }
                            }
                            animate={
                              isVisible
                                ? { y: "0%", opacity: 1 }
                                : { y: "105%", opacity: 0 }
                            }
                            transition={{ duration: shouldReduceMotion ? 0.2 : 0.65, ease }}
                          >
                            {founder.name}
                          </motion.span>
                        </span>
                      </h3>

                      <motion.p
                        key={`role-${founder.id}-${isActive ? "active" : "idle"}`}
                        initial={
                          !isActive || shouldReduceMotion
                            ? false
                            : { opacity: 0, y: 10 }
                        }
                        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                        transition={{ duration: shouldReduceMotion ? 0.2 : 0.55, delay: 0.08, ease }}
                        className="mt-1 text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-brand-300"
                      >
                        {founder.role}
                      </motion.p>

                      <p className="mt-3 text-xs leading-relaxed text-slate-200/85 sm:text-[0.84rem]">
                        {founder.shortAbout}
                      </p>

                      {/* Translucent Glass Skill Chips */}
                      <ul className="mt-3.5 flex flex-wrap gap-1.5" aria-label={`${founder.name} skills`}>
                        {founder.skills.slice(0, 3).map((skill) => (
                          <li
                            key={skill}
                            className="rounded-lg border border-white/14 bg-white/[0.06] px-2.5 py-1 text-[0.67rem] font-medium text-brand-100/95 backdrop-blur-sm"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Glass Card Footer Actions */}
                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/12 pt-3.5">
                      <div className="flex items-center gap-1.5">
                        <span className="mr-1 inline-flex items-center gap-1 text-[0.7rem] text-slate-300/80">
                          <MapPin className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
                          {founder.location}
                        </span>

                        {founder.socials.linkedin && (
                          <a
                            href={founder.socials.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            draggable={false}
                            tabIndex={isActive ? 0 : -1}
                            aria-label={`${founder.name} on LinkedIn`}
                            className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-slate-200 transition hover:border-brand-300/50 hover:bg-brand-500/20 hover:text-brand-100"
                          >
                            <LinkedInIcon className="h-3.5 w-3.5" />
                          </a>
                        )}

                        {founder.socials.github && (
                          <a
                            href={founder.socials.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            draggable={false}
                            tabIndex={isActive ? 0 : -1}
                            aria-label={`${founder.name} on GitHub`}
                            className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-slate-200 transition hover:border-brand-300/50 hover:bg-brand-500/20 hover:text-brand-100"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" />
                          </a>
                        )}

                        <a
                          href={mailtoHref(founder.email, `Hello ${founder.name} — BUILTWITH`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          draggable={false}
                          tabIndex={isActive ? 0 : -1}
                          aria-label={`Email ${founder.name}`}
                          className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-slate-200 transition hover:border-brand-300/50 hover:bg-brand-500/20 hover:text-brand-100"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>

                        <a
                          href={telHref(founder.phoneHref)}
                          draggable={false}
                          tabIndex={isActive ? 0 : -1}
                          aria-label={`Call ${founder.name}`}
                          className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-slate-200 transition hover:border-brand-300/50 hover:bg-brand-500/20 hover:text-brand-100"
                        >
                          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>

                      <Link
                        href={`/team/${founder.id}`}
                        draggable={false}
                        tabIndex={isActive ? 0 : -1}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-brand-300/40 bg-brand-400/20 px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-brand-100 backdrop-blur-md transition hover:border-brand-300 hover:bg-brand-400/30 hover:text-white"
                      >
                        Profile
                        <ArrowUpRight className="h-3.5 w-3.5 text-brand-200" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Glass Dock Controls showing all founders clearly */}
          <div className="mx-auto mt-5 flex max-w-2xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/12 bg-[linear-gradient(160deg,rgba(255,255,255,0.07),rgba(8,14,15,0.65))] px-3.5 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-xl sm:px-5 sm:py-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous founder"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-200 transition hover:border-brand-300/50 hover:bg-brand-500/20 hover:text-white active:scale-95"
            >
              <ArrowLeft className="h-4 w-4 text-brand-300" aria-hidden="true" />
              <span className="hidden sm:inline">Prev</span>
            </button>

            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2" role="group" aria-label="Select founder">
              {founders.map((item, idx) => {
                const isSelected = idx === activeIndex;
                const shortLabel = compactFounderLabel(item.name);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`Show ${item.name}`}
                    onClick={() => selectIndex(idx)}
                    className={`relative flex cursor-pointer items-center gap-2 rounded-full border px-2 py-1 text-xs font-semibold transition sm:px-3 sm:py-1.5 ${
                      isSelected
                        ? "border-brand-300/50 text-white"
                        : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-slate-200"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId={`founder-deck-pill-${uid}`}
                        className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-brand-500/35 to-brand-400/20 shadow-[0_0_20px_rgba(45,212,191,0.35)]"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      />
                    )}
                    <span className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full border border-white/20 bg-ink-900">
                      {item.photo.src ? (
                        <Image
                          src={item.photo.src}
                          alt=""
                          fill
                          sizes="24px"
                          className="object-cover object-top"
                        />
                      ) : (
                        <span className="grid h-full w-full place-items-center text-[0.58rem] text-brand-200">
                          {item.initials}
                        </span>
                      )}
                    </span>
                    <span className="hidden text-[0.72rem] sm:inline">{shortLabel}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next founder"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-brand-300/40 bg-brand-500/20 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand-100 transition hover:border-brand-300 hover:bg-brand-500/30 hover:text-white active:scale-95"
            >
              <span className="hidden sm:inline">Next</span>
              <ArrowRight className="h-4 w-4 text-brand-300" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
