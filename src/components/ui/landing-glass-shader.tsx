"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const VERTEX_SHADER = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
#ifdef GL_ES
precision highp float;
#endif

uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_mouseActive;

float glassField(vec2 p, float t) {
  vec2 q = p;
  q.x += 0.34 * sin(p.y * 1.55 + t * 0.32) + 0.18 * cos(p.x * 1.15 - t * 0.24);
  q.y += 0.34 * cos(p.x * 1.45 - t * 0.28) + 0.18 * sin(p.y * 1.75 + t * 0.22);

  float w1 = sin(q.x * 2.1 + q.y * 1.25 + t * 0.36);
  float w2 = cos(q.x * 1.45 - q.y * 2.35 - t * 0.27);
  float w3 = sin((q.x + q.y) * 2.75 + t * 0.21);
  float w4 = cos((q.x - q.y) * 3.35 - t * 0.17);

  return w1 * 0.36 + w2 * 0.30 + w3 * 0.20 + w4 * 0.14;
}

void main() {
  float minDim = max(min(u_resolution.x, u_resolution.y), 1.0);
  vec2 uv = gl_FragCoord.xy / u_resolution;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution) / minDim;

  // Subtle interactive lens ripple near cursor
  vec2 m = (u_mouse - 0.5 * u_resolution) / minDim;
  vec2 delta = p - m;
  float dist2 = dot(delta, delta);
  p += delta * (0.09 * u_mouseActive * exp(-dist2 * 2.6));

  float t = u_time;
  float eps = 0.012;
  float h0 = glassField(p, t);
  float hx = glassField(p + vec2(eps, 0.0), t);
  float hy = glassField(p + vec2(0.0, eps), t);

  vec3 normal = normalize(vec3((h0 - hx) / eps * 0.42, (h0 - hy) / eps * 0.42, 1.0));
  vec3 viewDir = vec3(0.0, 0.0, 1.0);

  vec3 light1 = normalize(vec3(-0.48, 0.72, 0.55));
  vec3 light2 = normalize(vec3(0.66, -0.32, 0.65));
  vec3 half1 = normalize(light1 + viewDir);
  vec3 half2 = normalize(light2 + viewDir);

  float spec1 = pow(max(dot(normal, half1), 0.0), 36.0);
  float spec2 = pow(max(dot(normal, half2), 0.0), 22.0);
  float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.1);

  // Thin crystalline caustic folds
  float caustic = pow(1.0 - clamp(abs(h0) * 1.45, 0.0, 1.0), 3.4);

  vec3 aqua = vec3(0.176, 0.831, 0.749);     // #2dd4bf
  vec3 iceCyan = vec3(0.647, 0.953, 0.988);  // #a5f3fc
  vec3 crystalWhite = vec3(0.96, 0.99, 1.0);

  // Interactive cursor highlight
  float pointerSpot = u_mouseActive * exp(-dist2 * 3.8) * 0.25;

  vec3 color =
    aqua * (fresnel * 0.62 + caustic * 0.34 + spec2 * 0.5) +
    iceCyan * (fresnel * 0.38 + spec1 * 0.48 + pointerSpot) +
    crystalWhite * (spec1 * 0.72 + caustic * fresnel * 0.45);

  // True transparent alpha — clear open areas stay near-zero alpha so background shows cleanly
  float radialFade = smoothstep(1.35, 0.15, length(uv - vec2(0.54, 0.46)));
  float alpha = clamp(
    (fresnel * 0.34 + caustic * 0.16 + spec1 * 0.42 + spec2 * 0.22 + pointerSpot * 0.65) *
      (0.55 + 0.45 * radialFade),
    0.0,
    0.58
  );

  // Premultiplied alpha output for consistent browser canvas compositing
  gl_FragColor = vec4(color * alpha, alpha);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * Full-viewport transparent WebGL liquid-glass shader for the landing page.
 * Renders premultiplied alpha specular glass waves and caustic reflections with
 * graceful CSS fallback if WebGL is unavailable.
 */
export function LandingGlassShader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });

    if (!gl) {
      queueMicrotask(() => setFallbackMode(true));
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      queueMicrotask(() => setFallbackMode(true));
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      queueMicrotask(() => setFallbackMode(true));
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      queueMicrotask(() => setFallbackMode(true));
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const positionLoc = gl.getAttribLocation(program, "a_position");
    const resolutionLoc = gl.getUniformLocation(program, "u_resolution");
    const timeLoc = gl.getUniformLocation(program, "u_time");
    const mouseLoc = gl.getUniformLocation(program, "u_mouse");
    const mouseActiveLoc = gl.getUniformLocation(program, "u_mouseActive");

    gl.useProgram(program);
    gl.enableVertexAttribArray(positionLoc);
    gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);
    gl.clearColor(0, 0, 0, 0);

    let dpr = Math.min(window.devicePixelRatio || 1, 1);
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1);
      const width = Math.max(1, Math.floor(window.innerWidth * dpr));
      const height = Math.max(1, Math.floor(window.innerHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };
    resize();

    let targetMouseX = canvas.width * 0.62;
    let targetMouseY = canvas.height * 0.42;
    let smoothMouseX = targetMouseX;
    let smoothMouseY = targetMouseY;
    let targetActive = 0;
    let smoothActive = 0;

    const handlePointerMove = (event: PointerEvent) => {
      targetMouseX = event.clientX * dpr;
      targetMouseY = (window.innerHeight - event.clientY) * dpr;
      targetActive = 1;
    };

    const handlePointerLeave = () => {
      targetActive = 0;
    };

    window.addEventListener("resize", resize, { passive: true });
    if (!reduceMotion) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      window.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    }

    let rafId = 0;
    const startTime = performance.now();

    const renderFrame = (now: number) => {
      if (document.hidden && !reduceMotion) {
        rafId = 0;
        return;
      }

      const elapsed = reduceMotion ? 2.4 : (now - startTime) * 0.001;
      smoothMouseX += (targetMouseX - smoothMouseX) * 0.08;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.08;
      smoothActive += (targetActive - smoothActive) * 0.06;

      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(resolutionLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(mouseLoc, smoothMouseX, smoothMouseY);
      gl.uniform1f(mouseActiveLoc, reduceMotion ? 0 : smoothActive);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (!reduceMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const handleVisibilityChange = () => {
      if (!document.hidden && !reduceMotion && rafId === 0) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    renderFrame(performance.now());

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [reduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-30 overflow-hidden bg-transparent"
    >
      {/* Subtle crystalline grid beneath the liquid glass shader */}
      <div className="bg-grid absolute inset-0 opacity-[0.1] [mask-image:radial-gradient(85%_75%_at_50%_35%,black,transparent)]" />

      {!fallbackMode ? (
        <canvas
          ref={canvasRef}
          className="block h-full w-full bg-transparent"
          style={{ background: "transparent" }}
        />
      ) : (
        <div className="h-full w-full bg-[radial-gradient(90%_70%_at_25%_20%,rgba(45,212,191,0.2),transparent_65%),radial-gradient(80%_65%_at_80%_40%,rgba(165,243,252,0.14),transparent_65%)]" />
      )}
    </div>
  );
}
