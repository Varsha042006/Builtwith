"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

type GlassHoverCardProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "article";
  tiltStrength?: number;
  liftY?: number;
  id?: string;
};

/**
 * Interactive frosted-glass card wrapper with cursor-tracked radial spotlight,
 * perimeter specular border glow, subtle 3D spring tilt, and diagonal sheen sweep.
 */
export function GlassHoverCard({
  children,
  className = "",
  as = "div",
  tiltStrength = 3.2,
  liftY = -6,
  id,
}: GlassHoverCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 280, damping: 28, mass: 0.35 });
  const smoothY = useSpring(mouseY, { stiffness: 280, damping: 28, mass: 0.35 });
  const rotateX = useSpring(rawRotateX, { stiffness: 240, damping: 24, mass: 0.5 });
  const rotateY = useSpring(rawRotateY, { stiffness: 240, damping: 24, mass: 0.5 });

  const interiorSpotlight = useMotionTemplate`radial-gradient(360px circle at ${smoothX}px ${smoothY}px, rgba(94, 234, 212, 0.14), rgba(255, 255, 255, 0.05) 36%, transparent 72%)`;
  const borderSpotlight = useMotionTemplate`radial-gradient(240px circle at ${smoothX}px ${smoothY}px, rgba(165, 243, 252, 0.65), rgba(45, 212, 191, 0.25) 45%, transparent 75%)`;

  const updatePointer = (event: PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType === "touch" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);

    if (tiltStrength > 0 && rect.width > 0 && rect.height > 0) {
      const normX = (x / rect.width - 0.5) * 2;
      const normY = (y / rect.height - 0.5) * 2;
      rawRotateY.set(normX * tiltStrength);
      rawRotateX.set(-normY * tiltStrength);
    }
  };

  const handlePointerEnter = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    setHovered(true);
    updatePointer(event);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const MotionTag = as === "article" ? motion.article : motion.div;

  return (
    <MotionTag
      ref={cardRef}
      id={id}
      onPointerEnter={handlePointerEnter}
      onPointerMove={updatePointer}
      onPointerLeave={handlePointerLeave}
      style={
        reduceMotion
          ? undefined
          : {
              transformPerspective: 1100,
              rotateX,
              rotateY,
            }
      }
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: liftY,
              scale: 1.01,
              transition: { duration: 0.35, ease },
            }
      }
      className={`card ${className}`}
    >
      {/* Cursor-tracked interior glass caustic spotlight */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 rounded-[inherit]"
          style={{ background: interiorSpotlight }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
        />
      )}

      {/* Cursor-tracked razor-sharp 1px perimeter border glow */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] p-px"
          style={{
            background: borderSpotlight,
            WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        />
      )}

      {/* Top specular glass rim expansion */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 z-20 h-px bg-gradient-to-r from-transparent via-brand-200/80 to-transparent"
          animate={{
            opacity: hovered ? 1 : 0,
            scaleX: hovered ? 1 : 0.25,
          }}
          transition={{ duration: 0.4, ease }}
        />
      )}

      {/* One-shot diagonal crystal glint sweep on hover entry */}
      {!reduceMotion && hovered && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/2 z-20 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.11] to-transparent"
          initial={{ x: "-30%", opacity: 0 }}
          animate={{ x: "330%", opacity: [0, 1, 0] }}
          transition={{ duration: 0.85, ease: "easeOut" }}
        />
      )}

      {children}
    </MotionTag>
  );
}
