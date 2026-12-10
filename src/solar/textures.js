/* =====================================================================
   textures.js — procedural planet textures drawn on a canvas
   ---------------------------------------------------------------------
   No image files are downloaded: every planet's surface is painted with
   maths. This keeps the project offline-friendly and shows students how
   textures are just coloured pictures wrapped around a sphere.
   ===================================================================== */

import * as THREE from 'three';
import { makeRandom, clamp, lerp } from '../shared/utils.js';

function canvasPair(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return { canvas: c, ctx: c.getContext('2d') };
}

function finish(canvas, { wrap = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  if (wrap) tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/* A soft blotch helper used by several planets. */
function blotch(ctx, x, y, r, color, alpha = 1) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color.replace('ALPHA', String(alpha)));
  g.addColorStop(0.7, color.replace('ALPHA', String(alpha * 0.6)));
  g.addColorStop(1, color.replace('ALPHA', '0'));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

/* ------------------------------------------------------------------ */
/* Rocky worlds                                                       */
/* ------------------------------------------------------------------ */

function mercuryTexture() {
  const { canvas, ctx } = canvasPair(512, 256);
  const rand = makeRandom(101);
  ctx.fillStyle = '#8f8a80';
  ctx.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 900; i++) {
    const x = rand() * 512;
    const y = rand() * 256;
    const r = 1 + rand() * 16;
    const shade = 110 + rand() * 70;
    ctx.fillStyle = `rgba(${shade},${shade - 5},${shade - 14},${0.18 + rand() * 0.4})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    // bright crater rim
    if (r > 6) {
      ctx.strokeStyle = `rgba(230,225,215,${0.15 + rand() * 0.25})`;
      ctx.lineWidth = 1 + rand();
      ctx.beginPath();
      ctx.arc(x, y, r * 0.92, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  for (let i = 0; i < 40; i++) {
    blotch(ctx, rand() * 512, rand() * 256, 20 + rand() * 45, 'rgba(70,66,60,ALPHA)', 0.22);
  }
  return finish(canvas);
}

function venusTexture() {
  const { canvas, ctx } = canvasPair(512, 256);
  const rand = makeRandom(202);
  ctx.fillStyle = '#d9b778';
  ctx.fillRect(0, 0, 512, 256);
  // Swirling cloud bands.
  for (let i = 0; i < 70; i++) {
    const y = rand() * 256;
    const h = 4 + rand() * 18;
    ctx.fillStyle = `rgba(${240 + rand() * 15},${220 + rand() * 20},${170 + rand() * 35},${0.16 + rand() * 0.3})`;
    ctx.beginPath();
    ctx.ellipse(rand() * 512, y, 60 + rand() * 160, h, (rand() - 0.5) * 0.25, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 26; i++) {
    blotch(ctx, rand() * 512, rand() * 256, 26 + rand() * 60, 'rgba(176,132,68,ALPHA)', 0.18);
  }
  return finish(canvas);
}

function earthTexture() {
  const { canvas, ctx } = canvasPair(1024, 512);
  const rand = makeRandom(303);
  // Ocean
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#0e3f6b');
  grad.addColorStop(0.5, '#175b90');
  grad.addColorStop(1, '#0e3f6b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  // Continents: rough blobs positioned to look like the real map.
  const landColor = '#3f7d46';
  const desert = '#c8b077';
  ctx.fillStyle = landColor;
  const drawBlob = (cx, cy, rx, ry, color, rot = 0) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  // North America
  drawBlob(150, 150, 78, 62, landColor, -0.25);
  drawBlob(190, 195, 52, 40, landColor, 0.2);
  drawBlob(120, 120, 40, 30, landColor);
  // South America
  drawBlob(280, 300, 46, 78, landColor, 0.18);
  drawBlob(300, 355, 24, 40, landColor, 0.06);
  // Europe + Africa
  drawBlob(520, 140, 42, 30, landColor, 0.1);
  drawBlob(540, 240, 54, 62, landColor, -0.06);
  drawBlob(560, 300, 42, 46, desert, 0.05);
  // Asia
  drawBlob(700, 140, 110, 62, landColor, 0.05);
  drawBlob(790, 190, 70, 46, landColor, -0.2);
  drawBlob(830, 145, 46, 34, desert, 0.1);
  drawBlob(660, 200, 42, 30, desert, 0.1);
  // Australia
  drawBlob(880, 340, 54, 34, desert, -0.15);
  // Greenland and islands
  drawBlob(400, 80, 34, 26, '#e9f2f6');
  drawBlob(560, 390, 40, 26, landColor, 0.2);
  drawBlob(660, 330, 26, 22, landColor);
  drawBlob(470, 300, 26, 20, landColor);

  // Ice caps
  const capTop = ctx.createLinearGradient(0, 0, 0, 52);
  capTop.addColorStop(0, 'rgba(255,255,255,0.98)');
  capTop.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = capTop;
  ctx.fillRect(0, 0, 1024, 52);

  const capBottom = ctx.createLinearGradient(0, 512, 0, 440);
  capBottom.addColorStop(0, 'rgba(255,255,255,0.98)');
  capBottom.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = capBottom;
  ctx.fillRect(0, 440, 1024, 72);

  // Soft cloud streaks
  for (let i = 0; i < 90; i++) {
    const x = rand() * 1024;
    const y = 40 + rand() * 430;
    const w = 40 + rand() * 160;
    const h = 6 + rand() * 18;
    ctx.fillStyle = `rgba(255,255,255,${0.08 + rand() * 0.26})`;
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, (rand() - 0.5) * 0.3, 0, Math.PI * 2);
    ctx.fill();
  }

  return finish(canvas);
}

function marsTexture() {
  const { canvas, ctx } = canvasPair(512, 256);
  const rand = makeRandom(404);
  ctx.fillStyle = '#b25a34';
  ctx.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 700; i++) {
    const shade = 150 + rand() * 80;
    ctx.fillStyle = `rgba(${shade + 30},${shade * 0.62},${shade * 0.38},${0.12 + rand() * 0.35})`;
    const r = 4 + rand() * 26;
    ctx.beginPath();
    ctx.ellipse(rand() * 512, rand() * 256, r, r * 0.8, rand() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  // Dark volcanic regions
  for (let i = 0; i < 18; i++) {
    blotch(ctx, rand() * 512, 60 + rand() * 140, 24 + rand() * 40, 'rgba(88,44,28,ALPHA)', 0.4);
  }
  // Polar caps
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.beginPath();
  ctx.ellipse(256, 0, 120, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(180, 256, 90, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  return finish(canvas);
}

/* ------------------------------------------------------------------ */
/* Gas giants                                                         */
/* ------------------------------------------------------------------ */

function bandedTexture({
  seed,
  colors,
  bands = 26,
  turbulence = 6,
  spot = null,
  wrapH = 1024,
  wrapW = 512,
}) {
  const { canvas, ctx } = canvasPair(wrapH, wrapW);
  const rand = makeRandom(seed);
  // Base horizontal bands.
  const bandH = wrapW / bands;
  for (let i = 0; i <= bands; i++) {
    const c = colors[(i * 3) % colors.length];
    ctx.fillStyle = c;
    ctx.fillRect(0, i * bandH - 1, wrapH, bandH + 2);
  }
  // Wavy turbulence between the bands.
  for (let i = 0; i < 260; i++) {
    const y = rand() * wrapW;
    const w = 40 + rand() * 260;
    const h = 3 + rand() * 12;
    const color = colors[(rand() * colors.length) | 0];
    ctx.globalAlpha = 0.12 + rand() * 0.28;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(rand() * wrapH, y, w, h, (rand() - 0.5) * 0.05, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Soft blend streaks to break the hard band edges.
  for (let i = 0; i < 120; i++) {
    const y = rand() * wrapW;
    ctx.fillStyle = `rgba(255,255,255,${0.02 + rand() * 0.05})`;
    ctx.fillRect(0, y, wrapH, 1 + rand() * 3);
  }
  if (spot) {
    const g = ctx.createRadialGradient(spot.x, spot.y, 0, spot.x, spot.y, spot.r);
    g.addColorStop(0, spot.color);
    g.addColorStop(1, 'rgba(150,80,50,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(spot.x, spot.y, spot.r, spot.r * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  return finish(canvas);
}

function jupiterTexture() {
  return bandedTexture({
    seed: 505,
    colors: ['#e6d3b3', '#c9a87c', '#f0e2c9', '#a97f52', '#dcbf95', '#b08a60'],
    bands: 22,
    spot: { x: 300, y: 330, r: 70, color: 'rgba(178,88,52,0.85)' },
  });
}

function saturnTexture() {
  return bandedTexture({
    seed: 606,
    colors: ['#efdfba', '#dcc79b', '#f6ecd2', '#cbb083', '#e5d2ab'],
    bands: 20,
  });
}

function uranusTexture() {
  return bandedTexture({
    seed: 707,
    colors: ['#bde6ea', '#a8d8de', '#cdeff2', '#9fd0d7'],
    bands: 10,
  });
}

function neptuneTexture() {
  return bandedTexture({
    seed: 808,
    colors: ['#4b6fce', '#3d5cb4', '#5f83dd', '#3a55a8'],
    bands: 14,
    spot: { x: 620, y: 300, r: 46, color: 'rgba(24,40,96,0.7)' },
  });
}

/* Ring card for Saturn: alternating translucent bands. */
function ringTexture() {
  const { canvas, ctx } = canvasPair(512, 16);
  const rand = makeRandom(909);
  ctx.clearRect(0, 0, 512, 16);
  for (let x = 0; x < 512; x++) {
    const t = x / 512;
    let a = 0.15 + 0.7 * Math.abs(Math.sin(t * 28)) * (0.55 + 0.45 * Math.sin(t * 7));
    // Cassini-like gap
    if (t > 0.62 && t < 0.68) a *= 0.12;
    if (t > 0.92) a *= 0.35;
    const shade = 220 + rand() * 30;
    ctx.fillStyle = `rgba(${shade},${shade - 18},${shade - 52},${clamp(a, 0, 0.92)})`;
    ctx.fillRect(x, 0, 1, 16);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* Moon surface: grey with craters and dark maria. */
function moonTexture() {
  const { canvas, ctx } = canvasPair(512, 256);
  const rand = makeRandom(1010);
  ctx.fillStyle = '#a9a49a';
  ctx.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 12; i++) {
    blotch(ctx, rand() * 512, rand() * 256, 18 + rand() * 40, 'rgba(88,86,80,ALPHA)', 0.4);
  }
  for (let i = 0; i < 420; i++) {
    const x = rand() * 512;
    const y = rand() * 256;
    const r = 1 + rand() * 9;
    const shade = 140 + rand() * 60;
    ctx.fillStyle = `rgba(${shade},${shade},${shade - 6},${0.2 + rand() * 0.4})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `rgba(240,238,232,${0.1 + rand() * 0.2})`;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  return finish(canvas);
}

/* The Sun: granulated orange surface, used with an emissive material. */
function sunTexture() {
  const { canvas, ctx } = canvasPair(512, 256);
  const rand = makeRandom(1111);
  ctx.fillStyle = '#ffca55';
  ctx.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 1200; i++) {
    const x = rand() * 512;
    const y = rand() * 256;
    const r = 2 + rand() * 14;
    ctx.fillStyle = `rgba(${255},${180 + rand() * 60},${70 + rand() * 60},${0.08 + rand() * 0.2})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 30; i++) {
    blotch(ctx, rand() * 512, rand() * 256, 6 + rand() * 18, 'rgba(190,90,20,ALPHA)', 0.35);
  }
  return finish(canvas);
}

/* A soft round glow used for stars and the Sun's corona. */
export function glowTexture(color = 'rgba(255,255,255,1)') {
  const { canvas, ctx } = canvasPair(128, 128);
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, color);
  g.addColorStop(0.35, color.replace(/[\d.]+\)$/, '0.55)'));
  g.addColorStop(1, color.replace(/[\d.]+\)$/, '0)'));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const CACHE = new Map();

/** Get (and cache) the texture for a planet style. */
export function getPlanetTexture(style) {
  if (CACHE.has(style)) return CACHE.get(style);
  let tex;
  switch (style) {
    case 'mercury': tex = mercuryTexture(); break;
    case 'venus': tex = venusTexture(); break;
    case 'earth': tex = earthTexture(); break;
    case 'mars': tex = marsTexture(); break;
    case 'jupiter': tex = jupiterTexture(); break;
    case 'saturn': tex = saturnTexture(); break;
    case 'uranus': tex = uranusTexture(); break;
    case 'neptune': tex = neptuneTexture(); break;
    case 'moon': tex = moonTexture(); break;
    case 'sun': tex = sunTexture(); break;
    default: tex = earthTexture();
  }
  CACHE.set(style, tex);
  return tex;
}

export function getRingTexture() {
  if (CACHE.has('ring')) return CACHE.get('ring');
  const tex = ringTexture();
  CACHE.set('ring', tex);
  return tex;
}

export function getMoonTexture() {
  if (CACHE.has('moon')) return CACHE.get('moon');
  const tex = moonTexture();
  CACHE.set('moon', tex);
  return tex;
}
