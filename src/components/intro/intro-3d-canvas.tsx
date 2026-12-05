"use client";

import { useEffect, useRef } from "react";

type Vec3 = { x: number; y: number; z: number };

type Particle3D = {
  x: number;
  y: number;
  z: number;
  speed: number;
  radius: number;
  alpha: number;
};

type Props = {
  dismissing: boolean;
  reduceMotion: boolean;
};

const PHI = (1 + Math.sqrt(5)) / 2;

const ICOSA_VERTS: Vec3[] = [
  { x: -1, y: PHI, z: 0 },
  { x: 1, y: PHI, z: 0 },
  { x: -1, y: -PHI, z: 0 },
  { x: 1, y: -PHI, z: 0 },
  { x: 0, y: -1, z: PHI },
  { x: 0, y: 1, z: PHI },
  { x: 0, y: -1, z: -PHI },
  { x: 0, y: 1, z: -PHI },
  { x: PHI, y: 0, z: -1 },
  { x: PHI, y: 0, z: 1 },
  { x: -PHI, y: 0, z: -1 },
  { x: -PHI, y: 0, z: 1 },
].map((v) => {
  const len = Math.hypot(v.x, v.y, v.z);
  return { x: v.x / len, y: v.y / len, z: v.z / len };
});

const ICOSA_EDGES: [number, number][] = [
  [0, 1], [0, 5], [0, 7], [0, 10], [0, 11],
  [1, 5], [1, 7], [1, 8], [1, 9],
  [2, 3], [2, 4], [2, 6], [2, 10], [2, 11],
  [3, 4], [3, 6], [3, 8], [3, 9],
  [4, 5], [4, 9], [4, 11],
  [5, 9], [5, 11],
  [6, 7], [6, 8], [6, 10],
  [7, 8], [7, 10],
  [8, 9], [10, 11],
];

const OCTA_VERTS: Vec3[] = [
  { x: 0, y: 1, z: 0 },
  { x: 0, y: -1, z: 0 },
  { x: 1, y: 0, z: 0 },
  { x: -1, y: 0, z: 0 },
  { x: 0, y: 0, z: 1 },
  { x: 0, y: 0, z: -1 },
];

const OCTA_EDGES: [number, number][] = [
  [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 2], [1, 3], [1, 4], [1, 5],
  [2, 4], [4, 3], [3, 5], [5, 2],
];

function rotatePoint(p: Vec3, rx: number, ry: number, rz: number): Vec3 {
  const cy = Math.cos(ry);
  const sy = Math.sin(ry);
  const x1 = p.x * cy + p.z * sy;
  const z1 = -p.x * sy + p.z * cy;

  const cx = Math.cos(rx);
  const sx = Math.sin(rx);
  const y2 = p.y * cx - z1 * sx;
  const z2 = p.y * sx + z1 * cx;

  const cz = Math.cos(rz);
  const sz = Math.sin(rz);
  return {
    x: x1 * cz - y2 * sz,
    y: x1 * sz + y2 * cz,
    z: z2,
  };
}

function projectPoint(
  p: Vec3,
  fov: number,
  cameraZ: number,
  cx: number,
  cy: number,
) {
  const depth = Math.max(0.25, cameraZ - p.z);
  const scale = fov / depth;
  return {
    x: cx + p.x * scale,
    y: cy + p.y * scale,
    z: p.z,
    scale,
  };
}

function createParticles(count: number): Particle3D[] {
  const items: Particle3D[] = [];
  for (let i = 0; i < count; i += 1) {
    // Deterministic-friendly golden-angle distribution for clean depth balance
    const angle = i * 2.3999632;
    const radial = 1.4 + ((i * 73) % 100) / 28;
    items.push({
      x: Math.cos(angle) * radial,
      y: Math.sin(angle) * radial * 0.72,
      z: -4.5 + ((i * 37) % 100) / 14,
      speed: 0.55 + ((i * 19) % 10) * 0.08,
      radius: 1.1 + ((i * 13) % 7) * 0.25,
      alpha: 0.25 + ((i * 29) % 10) * 0.055,
    });
  }
  return items;
}

/**
 * High-DPI 3D perspective canvas rendering nested rotating polyhedra,
 * tilted orbital rings, and depth-sorted 3D particles for the brand intro.
 */
export function Intro3DCanvas({ dismissing, reduceMotion }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dismissingRef = useRef(dismissing);

  useEffect(() => {
    dismissingRef.current = dismissing;
  }, [dismissing]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles = createParticles(68);
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;

    const onPointerMove = (event: PointerEvent) => {
      pointerX = (event.clientX / Math.max(width, 1) - 0.5) * 2;
      pointerY = (event.clientY / Math.max(height, 1) - 0.5) * 2;
    };

    window.addEventListener("resize", resize, { passive: true });
    if (!reduceMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    let rafId = 0;
    const startTime = performance.now();
    let lastTime = startTime;
    let flyThrough = 0;

    const drawWireframe = (
      verts: Vec3[],
      edges: [number, number][],
      radius: number,
      rx: number,
      ry: number,
      rz: number,
      fov: number,
      cameraZ: number,
      cx: number,
      cy: number,
      strokeRgb: string,
      baseAlpha: number,
      drawNodes: boolean,
    ) => {
      const projected = verts.map((v) => {
        const scaled = { x: v.x * radius, y: v.y * radius, z: v.z * radius };
        const rotated = rotatePoint(scaled, rx, ry, rz);
        return projectPoint(rotated, fov, cameraZ, cx, cy);
      });

      const sortedEdges = edges
        .map(([a, b]) => ({
          a: projected[a],
          b: projected[b],
          avgZ: (projected[a].z + projected[b].z) * 0.5,
        }))
        .sort((e1, e2) => e1.avgZ - e2.avgZ);

      ctx.lineWidth = 1.15;
      for (const edge of sortedEdges) {
        const depthFactor = Math.max(0.2, Math.min(1, (edge.avgZ + radius) / (radius * 2)));
        ctx.strokeStyle = `rgba(${strokeRgb}, ${(baseAlpha * (0.35 + depthFactor * 0.75)).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(edge.a.x, edge.a.y);
        ctx.lineTo(edge.b.x, edge.b.y);
        ctx.stroke();
      }

      if (drawNodes) {
        for (const pt of projected) {
          const depthFactor = Math.max(0.25, Math.min(1, (pt.z + radius) / (radius * 2)));
          ctx.fillStyle = `rgba(165, 243, 252, ${(baseAlpha * (0.4 + depthFactor * 0.75)).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.5 + depthFactor * 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const drawOrbitRing = (
      radius: number,
      tiltX: number,
      tiltY: number,
      spinZ: number,
      fov: number,
      cameraZ: number,
      cx: number,
      cy: number,
      rgb: string,
      alpha: number,
    ) => {
      const segments = 72;
      const ringPoints = [];
      for (let i = 0; i <= segments; i += 1) {
        const theta = (i / segments) * Math.PI * 2;
        const p = rotatePoint(
          { x: Math.cos(theta) * radius, y: Math.sin(theta) * radius, z: 0 },
          tiltX,
          tiltY,
          spinZ,
        );
        ringPoints.push(projectPoint(p, fov, cameraZ, cx, cy));
      }

      ctx.lineWidth = 1.1;
      for (let i = 0; i < segments; i += 1) {
        const p1 = ringPoints[i];
        const p2 = ringPoints[i + 1];
        const depthFactor = Math.max(0.18, Math.min(1, (p1.z + radius) / (radius * 2)));
        ctx.strokeStyle = `rgba(${rgb}, ${(alpha * (0.28 + depthFactor * 0.72)).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
    };

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) * 0.001);
      lastTime = now;
      const elapsed = reduceMotion ? 1.4 : (now - startTime) * 0.001;

      smoothX += (pointerX - smoothX) * 0.07;
      smoothY += (pointerY - smoothY) * 0.07;

      if (dismissingRef.current) {
        flyThrough = Math.min(1, flyThrough + dt * 2.1);
      }

      const easeIn = Math.min(1, elapsed / 1.2);
      const easeOutCubic = 1 - Math.pow(1 - easeIn, 3);
      const zoomOut = flyThrough * flyThrough * 3.1;

      const cx = width * 0.5;
      const cy = height * 0.5;
      const minDim = Math.min(width, height);
      const fov = minDim * 0.88;
      const cameraZ = 6.2 - easeOutCubic * 1.45 - zoomOut;

      ctx.clearRect(0, 0, width, height);

      // Soft volumetric radial core glow
      const glowRadius = minDim * (0.44 + flyThrough * 0.28);
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowRadius);
      glow.addColorStop(0, "rgba(45, 212, 191, 0.22)");
      glow.addColorStop(0.45, "rgba(13, 148, 136, 0.09)");
      glow.addColorStop(1, "rgba(4, 7, 7, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // 3D drifting particles
      for (const pt of particles) {
        if (!reduceMotion) {
          pt.z += pt.speed * dt * (1 + flyThrough * 4);
          if (pt.z > cameraZ - 0.8) {
            pt.z = -4.6;
          }
        }
        const rotated = rotatePoint(
          { x: pt.x, y: pt.y, z: pt.z },
          smoothY * 0.14,
          smoothX * 0.18 + elapsed * 0.06,
          0,
        );
        if (cameraZ - rotated.z <= 0.35) continue;
        const proj = projectPoint(rotated, fov, cameraZ, cx, cy);
        const fade = Math.max(0, Math.min(1, (rotated.z + 4.5) / 6.5));
        const size = Math.max(0.8, pt.radius * (proj.scale / (fov * 0.22)));
        ctx.fillStyle = `rgba(146, 251, 232, ${(pt.alpha * fade).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, Math.min(4.2, size), 0, Math.PI * 2);
        ctx.fill();
      }

      const tiltX = smoothY * 0.24;
      const tiltY = smoothX * 0.32;

      // Tilted 3D orbital rings
      drawOrbitRing(
        2.35,
        1.12 + tiltX * 0.5,
        0.35 + tiltY * 0.5,
        elapsed * 0.32,
        fov,
        cameraZ,
        cx,
        cy,
        "45, 212, 191",
        0.38,
      );
      drawOrbitRing(
        2.75,
        -0.95 + tiltX * 0.4,
        -0.45 + tiltY * 0.4,
        -elapsed * 0.24,
        fov,
        cameraZ,
        cx,
        cy,
        "165, 243, 252",
        0.24,
      );

      // Outer 3D icosahedron wireframe
      drawWireframe(
        ICOSA_VERTS,
        ICOSA_EDGES,
        2.05,
        0.38 + elapsed * 0.22 + tiltX,
        elapsed * 0.34 + tiltY,
        elapsed * 0.12,
        fov,
        cameraZ,
        cx,
        cy,
        "45, 212, 191",
        0.36,
        true,
      );

      // Inner counter-rotating 3D crystal octahedron
      drawWireframe(
        OCTA_VERTS,
        OCTA_EDGES,
        1.32,
        -0.32 - elapsed * 0.28 + tiltX * 1.15,
        -elapsed * 0.42 + tiltY * 1.15,
        0.25,
        fov,
        cameraZ,
        cx,
        cy,
        "165, 243, 252",
        0.32,
        false,
      );

      if (!reduceMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render(performance.now());

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
