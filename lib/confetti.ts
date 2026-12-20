/**
 * Tiny dependency-free confetti + heart-burst engine on a single canvas.
 * The canvas is created on demand and removed once every particle is gone.
 */
type Shape = "rect" | "circle" | "heart" | "star";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  size: number;
  color: string;
  shape: Shape;
  life: number;
  decay: number;
  gravity: number;
  drag: number;
  wobble: number;
  wobbleSpeed: number;
};

export const PINK_PALETTE = ["#FFC0CB", "#FF69B4", "#E75480", "#FFB6C1", "#FFFFFF", "#FF8FC7", "#F7A8C9"];

let canvas: HTMLCanvasElement | null = null;
let ctx: CanvasRenderingContext2D | null = null;
let particles: Particle[] = [];
let raf = 0;
let dpr = 1;

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function ensureCanvas() {
  if (canvas && ctx) return true;
  if (typeof document === "undefined") return false;
  canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: "9999",
  } as CSSStyleDeclaration);
  document.body.appendChild(canvas);
  ctx = canvas.getContext("2d");
  resize();
  window.addEventListener("resize", resize);
  return !!ctx;
}

function resize() {
  if (!canvas) return;
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function teardown() {
  cancelAnimationFrame(raf);
  raf = 0;
  window.removeEventListener("resize", resize);
  canvas?.remove();
  canvas = null;
  ctx = null;
  particles = [];
}

function drawHeart(c: CanvasRenderingContext2D, s: number) {
  c.beginPath();
  c.moveTo(0, -s * 0.15);
  c.bezierCurveTo(0, -s * 0.45, -s * 0.5, -s * 0.45, -s * 0.5, -s * 0.15);
  c.bezierCurveTo(-s * 0.5, s * 0.1, 0, s * 0.25, 0, s * 0.5);
  c.bezierCurveTo(0, s * 0.25, s * 0.5, s * 0.1, s * 0.5, -s * 0.15);
  c.bezierCurveTo(s * 0.5, -s * 0.45, 0, -s * 0.45, 0, -s * 0.15);
  c.closePath();
  c.fill();
}

function drawStar(c: CanvasRenderingContext2D, s: number) {
  c.beginPath();
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    c.lineTo(Math.cos(a) * s * 0.5, Math.sin(a) * s * 0.5);
    c.lineTo(Math.cos(a + Math.PI / 4) * s * 0.15, Math.sin(a + Math.PI / 4) * s * 0.15);
  }
  c.closePath();
  c.fill();
}

function tick() {
  if (!ctx || !canvas) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  ctx.clearRect(0, 0, w, h);

  particles = particles.filter((p) => p.life > 0 && p.y < h + 60);
  for (const p of particles) {
    p.vx *= p.drag;
    p.vy = p.vy * p.drag + p.gravity;
    p.wobble += p.wobbleSpeed;
    p.x += p.vx + Math.sin(p.wobble) * 0.6;
    p.y += p.vy;
    p.rot += p.vr;
    p.life -= p.decay;

    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    if (p.shape === "rect") {
      ctx.scale(1, Math.cos(p.wobble * 2));
      ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
    } else if (p.shape === "circle") {
      ctx.beginPath();
      ctx.arc(0, 0, p.size / 2.4, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.shape === "heart") {
      drawHeart(ctx, p.size);
    } else {
      drawStar(ctx, p.size);
    }
    ctx.restore();
  }

  if (particles.length) raf = requestAnimationFrame(tick);
  else teardown();
}

function start() {
  if (!raf) raf = requestAnimationFrame(tick);
}

const pick = <T,>(arr: readonly T[]) => arr[Math.floor(Math.random() * arr.length)];

export type BurstOptions = {
  /** Origin in viewport pixels; defaults to the screen centre. */
  x?: number;
  y?: number;
  count?: number;
  /** Spread in degrees around `angle` (360 = full explosion). */
  spread?: number;
  /** Direction in degrees, 270 = straight up. */
  angle?: number;
  velocity?: number;
  shapes?: Shape[];
  colors?: string[];
  size?: number;
};

/** An explosion of particles from a point. */
export function burst(opts: BurstOptions = {}) {
  if (!ensureCanvas()) return;
  const reduced = prefersReducedMotion();
  const {
    x = window.innerWidth / 2,
    y = window.innerHeight / 2,
    count = 120,
    spread = 360,
    angle = 270,
    velocity = 12,
    shapes = ["rect", "circle", "heart"],
    colors = PINK_PALETTE,
    size = 12,
  } = opts;
  const n = Math.round(reduced ? count * 0.25 : count);
  for (let i = 0; i < n; i++) {
    const a = ((angle + (Math.random() - 0.5) * spread) * Math.PI) / 180;
    const v = velocity * (0.45 + Math.random() * 0.75);
    particles.push({
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.25,
      size: size * (0.6 + Math.random() * 0.9),
      color: pick(colors),
      shape: pick(shapes),
      life: 1.4 + Math.random() * 0.6,
      decay: 0.008 + Math.random() * 0.008,
      gravity: 0.22,
      drag: 0.97,
      wobble: Math.random() * 10,
      wobbleSpeed: 0.05 + Math.random() * 0.1,
    });
  }
  start();
}

/** Gentle rain of confetti/hearts from the top edge. */
export function rain(opts: { count?: number; shapes?: Shape[]; colors?: string[] } = {}) {
  if (!ensureCanvas()) return;
  const reduced = prefersReducedMotion();
  const { count = 140, shapes = ["rect", "heart", "circle", "star"], colors = PINK_PALETTE } = opts;
  const n = Math.round(reduced ? count * 0.2 : count);
  for (let i = 0; i < n; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: -20 - Math.random() * window.innerHeight * 0.6,
      vx: (Math.random() - 0.5) * 2,
      vy: 2 + Math.random() * 3,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.15,
      size: 9 + Math.random() * 10,
      color: pick(colors),
      shape: pick(shapes),
      life: 3,
      decay: 0.004 + Math.random() * 0.003,
      gravity: 0.03,
      drag: 0.995,
      wobble: Math.random() * 10,
      wobbleSpeed: 0.03 + Math.random() * 0.06,
    });
  }
  start();
}

/** Big celebration: side cannons + centre heart explosion + rain. */
export function celebrate(origin?: { x: number; y: number }) {
  if (typeof window === "undefined") return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  const big = w > 768;
  burst({ x: origin?.x, y: origin?.y, count: big ? 90 : 55, shapes: ["heart"], velocity: 13, size: 16 });
  burst({ x: 0, y: h * 0.75, angle: 300, spread: 50, count: big ? 90 : 50, velocity: 22 });
  burst({ x: w, y: h * 0.75, angle: 240, spread: 50, count: big ? 90 : 50, velocity: 22 });
  setTimeout(() => rain({ count: big ? 120 : 60 }), 350);
}

/** Point in the viewport at the centre of an element. */
export function centerOf(el: Element | null | undefined) {
  if (!el) return undefined;
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}
