/* =====================================================================
   renderer.js — creates the WebGL renderer + camera + orbit controls
   ---------------------------------------------------------------------
   Both labs use this same file so that quality settings, resizing and
   the animation loop behave identically.
   ===================================================================== */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { clamp } from './utils.js';

/**
 * Try to create a WebGLRenderer. Returns null when WebGL is unavailable
 * so the caller can show a readable fallback instead of crashing.
 */
export function createRenderer(canvas) {
  try {
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    return renderer;
  } catch (err) {
    console.error('WebGL renderer failed:', err);
    return null;
  }
}

export function createCamera(fov = 46, near = 0.1, far = 2000) {
  return new THREE.PerspectiveCamera(fov, 1, near, far);
}

export function createControls(camera, domElement, opts = {}) {
  const controls = new OrbitControls(camera, domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.075;
  controls.rotateSpeed = 0.72;
  controls.zoomSpeed = 0.8;
  controls.panSpeed = 0.7;
  controls.minDistance = opts.minDistance ?? 2;
  controls.maxDistance = opts.maxDistance ?? 140;
  controls.maxPolarAngle = opts.maxPolarAngle ?? Math.PI * 0.62;
  controls.minPolarAngle = opts.minPolarAngle ?? 0.05;
  controls.screenSpacePanning = false;
  controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };
  return controls;
}

/** Device pixel ratio capped for performance on phones and school laptops. */
export function pixelRatioFor(quality) {
  const dpr = window.devicePixelRatio || 1;
  return quality === 'low' ? Math.min(dpr, 1.25) : Math.min(dpr, 1.9);
}

/**
 * Keeps renderer + camera in step with the canvas size. Uses a
 * ResizeObserver so it also works when rails collapse on mobile.
 */
export function attachResize(renderer, camera, canvas, quality) {
  const apply = () => {
    const parent = canvas.parentElement;
    if (!parent) return;
    const w = Math.max(1, parent.clientWidth);
    const h = Math.max(1, parent.clientHeight);
    renderer.setPixelRatio(pixelRatioFor(quality.current));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  apply();
  const ro = new ResizeObserver(apply);
  if (canvas.parentElement) ro.observe(canvas.parentElement);
  window.addEventListener('orientationchange', apply);
  return { apply, disconnect: () => ro.disconnect() };
}

/**
 * One animation loop shared by the labs.
 *
 *   update(dt)  -> advance the simulation with a clamped delta time
 *   render()    -> draw one frame
 *
 * The loop is capped with requestAnimationFrame and pauses itself when
 * the page is hidden, so phones do not waste battery in a background tab.
 */
export function createLoop({ update, render, isHidden }) {
  let last = 0;
  let raf = 0;
  let running = true;
  const clock = { elapsed: 0 };

  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (!last) last = now;
    // Clamp extreme frame intervals (tab switches, slow devices). 0.1 s
    // is slow enough to keep the simulation moving on weak phones, yet
    // short enough that a returning background tab never jumps ahead.
    const dt = clamp((now - last) / 1000, 0, 0.1);
    last = now;
    if (document.hidden || (isHidden && isHidden())) {
      // Skip simulation work while hidden but keep the loop cheap.
      return;
    }
    clock.elapsed += dt;
    update(dt, clock.elapsed);
    render();
  }

  raf = requestAnimationFrame(frame);

  return {
    stop() {
      running = false;
      cancelAnimationFrame(raf);
    },
    resume() {
      if (running) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(frame);
    },
    get elapsed() {
      return clock.elapsed;
    },
  };
}
