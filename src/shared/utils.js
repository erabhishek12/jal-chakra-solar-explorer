/* =====================================================================
   utils.js — small helpers used by both labs
   ---------------------------------------------------------------------
   Everything in this file is plain JavaScript (no Three.js needed) so a
   student can read it on its own. Each helper does one small job.
   ===================================================================== */

/** Keep a number inside a range: clamp(12, 0, 10) -> 10 */
export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

/** Move a fraction of the way from a to b: lerp(0, 10, 0.25) -> 2.5 */
export function lerp(a, b, t) {
  return a + (b - a) * t;
}

/** Reverse of lerp: where does `value` sit between a and b? (0..1) */
export function invLerp(a, b, value) {
  if (b === a) return 0;
  return clamp((value - a) / (b - a), 0, 1);
}

/** Smooth 0..1 ramp between two edges. */
export function smoothstep(edge0, edge1, x) {
  const t = invLerp(edge0, edge1, x);
  return t * t * (3 - 2 * t);
}

/** Soft easing used for camera moves. */
export function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/** A deterministic pseudo-random generator, so the landscape is the same
 *  every time the page loads. (Math.random would change the terrain.) */
export function makeRandom(seed = 12345) {
  let a = seed >>> 0;
  return function random() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* --- Simple 2D value noise + fractal noise for the terrain ----------- */

function hash2(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

export function valueNoise2D(x, y) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi);
  const b = hash2(xi + 1, yi);
  const c = hash2(xi, yi + 1);
  const d = hash2(xi + 1, yi + 1);
  return lerp(lerp(a, b, u), lerp(c, d, u), v) * 2 - 1;
}

/** Fractal Brownian motion: several noise layers added together. */
export function fbm2D(x, y, octaves = 4, lacunarity = 2.05, gain = 0.5) {
  let sum = 0;
  let amp = 1;
  let norm = 0;
  let fx = x;
  let fy = y;
  for (let i = 0; i < octaves; i++) {
    sum += valueNoise2D(fx, fy) * amp;
    norm += amp;
    amp *= gain;
    fx *= lacunarity;
    fy *= lacunarity;
  }
  return sum / norm;
}

/** Number formatting with thousands separators. */
export function formatNumber(value, digits = 0) {
  return Number(value).toLocaleString('en-IN', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

/** Signed number with explicit plus/minus. */
export function formatSigned(value, digits = 1) {
  const s = Math.abs(value).toFixed(digits);
  return (value >= 0 ? '+' : '−') + s;
}

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Create a DOM element from an HTML string (first element only). */
export function el(html) {
  const template = document.createElement('template');
  template.innerHTML = html.trim();
  return template.content.firstElementChild;
}

/** Replace {placeholders} in a sentence. */
export function fill(template, data) {
  return String(template).replace(/\{(\w+)\}/g, (_, key) =>
    data[key] === undefined ? '' : String(data[key])
  );
}

/** A tiny tween object. Call update() every frame. */
export class Tween {
  constructor({ duration = 1, from = 0, to = 1, ease = easeInOutCubic, onUpdate, onDone }) {
    this.duration = duration;
    this.from = from;
    this.to = to;
    this.ease = ease;
    this.onUpdate = onUpdate;
    this.onDone = onDone;
    this.t = 0;
    this.done = false;
  }
  update(dt) {
    if (this.done) return;
    this.t = Math.min(1, this.t + dt / this.duration);
    const v = this.from + (this.to - this.from) * this.ease(this.t);
    if (this.onUpdate) this.onUpdate(v, this.t);
    if (this.t >= 1) {
      this.done = true;
      if (this.onDone) this.onDone();
    }
  }
}

/** Free GPU memory when a scene is removed. */
export function disposeObject3D(root) {
  if (!root) return;
  root.traverse((obj) => {
    if (obj.geometry) obj.geometry.dispose();
    const mats = obj.material ? (Array.isArray(obj.material) ? obj.material : [obj.material]) : [];
    for (const m of mats) {
      for (const key of Object.keys(m)) {
        const value = m[key];
        if (value && value.isTexture) value.dispose();
      }
      m.dispose();
    }
  });
}

/** Degrees to radians, for axial tilts and angles. */
export const DEG2RAD = Math.PI / 180;
export const RAD2DEG = 180 / Math.PI;
