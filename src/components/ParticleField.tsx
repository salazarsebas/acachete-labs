"use client";

import { useEffect, useRef } from "react";

/**
 * A fixed WebGL2 field of ink particles. Sections announce a scene with
 * `window.dispatchEvent(new CustomEvent("lab:scene", { detail: id }))`; the
 * particles spring into that scene's word, or drift as dust when it has none.
 */

type Box = { x: number; y: number; w: number; h: number };
type SceneDef = { word: string | null; box: (w: number, h: number) => Box; alpha: number };

const right = (w: number, h: number): Box =>
  w >= 900 ? { x: w * 0.52, y: h * 0.1, w: w * 0.44, h: h * 0.8 } : { x: w * 0.06, y: h * 0.08, w: w * 0.88, h: h * 0.3 };

export const SCENES: Record<string, SceneDef> = {
  hero: { word: "Acachete", box: (w, h) => ({ x: w * 0.04, y: h * 0.16, w: w * 0.92, h: h * 0.52 }), alpha: 1 },
  dust: { word: null, box: () => ({ x: 0, y: 0, w: 0, h: 0 }), alpha: 0.35 },
  ch1: { word: "01", box: right, alpha: 0.95 },
  ch2: { word: "02", box: right, alpha: 0.95 },
  ch3: { word: "03", box: right, alpha: 0.95 },
  ch4: { word: "04", box: right, alpha: 0.95 },
  ch5: { word: "05", box: right, alpha: 0.95 },
  contact: { word: "Pura vida", box: (w, h) => ({ x: w * 0.06, y: h * 0.1, w: w * 0.88, h: h * 0.38 }), alpha: 0.9 },
};

const VS = `#version 300 es
in vec2 a_pos; in float a_tint;
uniform vec2 u_res; uniform float u_size;
out float v_tint;
void main() {
  vec2 c = a_pos / u_res * 2.0 - 1.0;
  gl_Position = vec4(c.x, -c.y, 0.0, 1.0);
  gl_PointSize = u_size * (a_tint > 0.5 ? 1.5 : 1.0);
  v_tint = a_tint;
}`;

const FS = `#version 300 es
precision mediump float;
in float v_tint;
uniform float u_alpha; uniform vec3 u_ink; uniform vec3 u_mark;
out vec4 o;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.1, d);
  o = vec4(mix(u_ink, u_mark, v_tint), a * u_alpha);
}`;

function sampleWord(word: string, box: Box, family: string): Float32Array {
  const c = document.createElement("canvas");
  const w = Math.max(1, Math.floor(box.w));
  const h = Math.max(1, Math.floor(box.h));
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  let size = h * 0.9;
  ctx.font = `400 ${size}px ${family}`;
  const measured = ctx.measureText(word).width;
  size = Math.min(size, (size * w * 0.96) / measured);
  ctx.font = `400 ${size}px ${family}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff";
  ctx.fillText(word, w / 2, h / 2);
  const data = ctx.getImageData(0, 0, w, h).data;
  const step = 2;
  const pts: number[] = [];
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      if (data[(y * w + x) * 4 + 3] > 140) pts.push(box.x + x, box.y + y);
    }
  }
  return new Float32Array(pts);
}

export default function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl2", { antialias: false, premultipliedAlpha: false });
    if (!gl) {
      canvas.style.display = "none";
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uSize = gl.getUniformLocation(prog, "u_size");
    const uAlpha = gl.getUniformLocation(prog, "u_alpha");
    gl.uniform3f(gl.getUniformLocation(prog, "u_ink"), 0.96, 0.94, 0.89);
    gl.uniform3f(gl.getUniformLocation(prog, "u_mark"), 0.878, 0.376, 0.247);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const family =
      getComputedStyle(document.documentElement).getPropertyValue("--font-newsreader").trim() || "Georgia, serif";

    let W = 0, H = 0, dpr = 1, N = 0;
    let pos = new Float32Array(0), vel = new Float32Array(0), home = new Float32Array(0), tint = new Float32Array(0);
    let target = new Float32Array(0);
    let hasTarget = false;
    let scene = "hero";
    let alpha = 1, alphaGoal = 1;
    const mouse = { x: -9999, y: -9999 };
    const cache = new Map<string, Float32Array>();

    const posBuf = gl.createBuffer();
    const tintBuf = gl.createBuffer();
    const aPos = gl.getAttribLocation(prog, "a_pos");
    const aTint = gl.getAttribLocation(prog, "a_tint");

    const setScene = (id: string) => {
      const def = SCENES[id] ?? SCENES.dust;
      scene = id;
      alphaGoal = def.alpha;
      if (!def.word) {
        hasTarget = false;
        return;
      }
      const key = `${id}:${W}x${H}`;
      let pts = cache.get(key);
      if (!pts) {
        pts = sampleWord(def.word, def.box(W, H), family);
        cache.set(key, pts);
      }
      const count = pts.length / 2;
      if (!count) {
        hasTarget = false;
        return;
      }
      // Each particle lands on a random pixel inside the glyphs: organic, never a dot grid.
      for (let i = 0; i < N; i++) {
        const j = Math.floor(Math.random() * count) * 2;
        target[i * 2] = pts[j] + (Math.random() - 0.5) * 2;
        target[i * 2 + 1] = pts[j + 1] + (Math.random() - 0.5) * 2;
      }
      hasTarget = true;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      const nextN = Math.round(Math.min(14000, Math.max(3500, (W * H) / 90)));
      if (nextN !== N) {
        const first = N === 0;
        N = nextN;
        pos = new Float32Array(N * 2);
        vel = new Float32Array(N * 2);
        home = new Float32Array(N * 2);
        target = new Float32Array(N * 2);
        tint = new Float32Array(N);
        for (let i = 0; i < N; i++) {
          home[i * 2] = Math.random() * W;
          home[i * 2 + 1] = Math.random() * H;
          pos[i * 2] = first ? W / 2 + (Math.random() - 0.5) * W * 1.4 : home[i * 2];
          pos[i * 2 + 1] = first ? H / 2 + (Math.random() - 0.5) * H * 1.4 : home[i * 2 + 1];
          tint[i] = Math.random() < 0.06 ? 1 : 0;
        }
        gl.bindBuffer(gl.ARRAY_BUFFER, tintBuf);
        gl.bufferData(gl.ARRAY_BUFFER, tint, gl.STATIC_DRAW);
      }
      cache.clear();
      setScene(scene);
    };

    let t = 0;
    let raf = 0;
    const draw = (gpuPos: Float32Array) => {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uSize, (W < 700 ? 1.7 : 2.1) * dpr);
      gl.uniform1f(uAlpha, alpha);
      gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
      gl.bufferData(gl.ARRAY_BUFFER, gpuPos, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, tintBuf);
      gl.enableVertexAttribArray(aTint);
      gl.vertexAttribPointer(aTint, 1, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.POINTS, 0, N);
    };

    let gpu = new Float32Array(0);
    const tick = () => {
      t += 0.004;
      alpha += (alphaGoal - alpha) * 0.05;
      // On the hero, scrolling loosens the word back into dust.
      const loosen = scene === "hero" ? Math.min(1, window.scrollY / (H * 0.9)) : 0;
      const R = Math.min(W, H) * 0.12;
      const R2 = R * R;
      for (let i = 0; i < N; i++) {
        const ix = i * 2, iy = ix + 1;
        const hx = home[ix] + Math.sin(t + i * 0.37) * 18;
        const hy = home[iy] + Math.cos(t * 0.8 + i * 0.21) * 18;
        let tx = hx, ty = hy;
        if (hasTarget) {
          tx = target[ix] + (hx - target[ix]) * loosen * 0.9;
          ty = target[iy] + (hy - target[iy]) * loosen * 0.9;
        }
        let ax = (tx - pos[ix]) * 0.018;
        let ay = (ty - pos[iy]) * 0.018;
        const dx = pos[ix] - mouse.x, dy = pos[iy] - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < R2 && d2 > 0.01) {
          const d = Math.sqrt(d2);
          const f = (1 - d / R) * 2.2;
          ax += (dx / d) * f;
          ay += (dy / d) * f;
        }
        vel[ix] = (vel[ix] + ax) * 0.86;
        vel[iy] = (vel[iy] + ay) * 0.86;
        pos[ix] += vel[ix];
        pos[iy] += vel[iy];
      }
      if (gpu.length !== pos.length) gpu = new Float32Array(pos.length);
      for (let i = 0; i < pos.length; i++) gpu[i] = pos[i] * dpr;
      draw(gpu);
      raf = requestAnimationFrame(tick);
    };

    const renderStatic = () => {
      // Reduced motion: no animation, particles sit on the word or on their home.
      for (let i = 0; i < N * 2; i++) pos[i] = hasTarget ? target[i] : home[i];
      alpha = alphaGoal;
      const g = new Float32Array(pos.length);
      for (let i = 0; i < pos.length; i++) g[i] = pos[i] * dpr;
      draw(g);
    };

    const onScene = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (id === scene && hasTarget) return;
      setScene(id);
      if (reduced) renderStatic();
    };
    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduced) raf = requestAnimationFrame(tick);
    };
    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resize();
        if (reduced) renderStatic();
      }, 120);
    };

    document.fonts.ready.then(() => {
      resize();
      if (reduced) renderStatic();
      else raf = requestAnimationFrame(tick);
    });
    window.addEventListener("lab:scene", onScene);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("lab:scene", onScene);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0 h-full w-full" />;
}
