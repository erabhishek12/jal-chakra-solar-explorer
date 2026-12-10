/* =====================================================================
   ui.js — small interface helpers (toasts, drawer, modal, fullscreen)
   ===================================================================== */

import { t } from './i18n.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

export { $, $$ };

/* ------------------------------------------------------------------ */
/* Toasts                                                              */
/* ------------------------------------------------------------------ */
let toastHost = null;

export function toast(message, kind = 'info', ms = 4200) {
  if (!toastHost) toastHost = $('#toast-host');
  if (!toastHost) return;
  const node = document.createElement('div');
  node.className = 'toast' + (kind === 'warn' ? ' is-warn' : kind === 'error' ? ' is-error' : '');
  node.textContent = message;
  toastHost.appendChild(node);
  const remove = () => {
    node.classList.add('is-out');
    setTimeout(() => node.remove(), 320);
  };
  setTimeout(remove, ms);
  return remove;
}

/* ------------------------------------------------------------------ */
/* Drawer (used for Experiments / Compare / Earth Lab)                 */
/* ------------------------------------------------------------------ */
let drawerCleanup = null;

export function openDrawer(title, buildBody, { onClose } = {}) {
  const drawer = $('#drawer');
  const scrim = $('#drawer-scrim');
  const body = $('#drawer-body');
  $('#drawer-title').textContent = title;
  body.innerHTML = '';
  body.scrollTop = 0;
  if (drawerCleanup) drawerCleanup();
  drawerCleanup = null;
  const cleanup = buildBody(body);
  drawerCleanup = typeof cleanup === 'function' ? cleanup : null;
  drawer.dataset.onClose = '1';
  drawer._onClose = onClose || null;
  drawer.classList.remove('hidden');
  scrim.classList.remove('hidden');
  const focusable = drawer.querySelector('button, [href], input, select, textarea');
  if (focusable) focusable.focus({ preventScroll: true });
}

export function closeDrawer() {
  const drawer = $('#drawer');
  const scrim = $('#drawer-scrim');
  drawer.classList.add('hidden');
  scrim.classList.add('hidden');
  if (drawerCleanup) drawerCleanup();
  drawerCleanup = null;
  if (drawer._onClose) {
    const fn = drawer._onClose;
    drawer._onClose = null;
    fn();
  }
}

export function isDrawerOpen() {
  return !$('#drawer').classList.contains('hidden');
}

/* ------------------------------------------------------------------ */
/* Modal (used for Help / About / Quiz)                               */
/* ------------------------------------------------------------------ */
let modalCleanup = null;

export function openModal(title, html, { onBuild } = {}) {
  const modal = $('#modal');
  const scrim = $('#modal-scrim');
  const body = $('#modal-body');
  $('#modal-title').textContent = title;
  body.innerHTML = html;
  if (modalCleanup) modalCleanup();
  modalCleanup = null;
  if (onBuild) {
    const c = onBuild(body);
    if (typeof c === 'function') modalCleanup = c;
  }
  modal._onClose = null;
  modal.classList.remove('hidden');
  scrim.classList.remove('hidden');
  body.scrollTop = 0;
  const btn = modal.querySelector('.modal-head button');
  if (btn) btn.focus({ preventScroll: true });
}

export function setModalCloseHandler(fn) {
  const modal = $('#modal');
  if (modal) modal._onClose = fn;
}

export function closeModal() {
  const modal = $('#modal');
  const scrim = $('#modal-scrim');
  modal.classList.add('hidden');
  scrim.classList.add('hidden');
  if (modalCleanup) modalCleanup();
  modalCleanup = null;
  if (modal._onClose) {
    const fn = modal._onClose;
    modal._onClose = null;
    fn();
  }
}

export function isModalOpen() {
  return !$('#modal').classList.contains('hidden');
}

/* ------------------------------------------------------------------ */
/* Fullscreen                                                          */
/* ------------------------------------------------------------------ */
export function toggleFullscreen() {
  const doc = document;
  if (!doc.fullscreenElement && !doc.webkitFullscreenElement) {
    const el = doc.documentElement;
    const req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (req) req.call(el).catch(() => toast('Fullscreen is not available in this browser.', 'warn'));
  } else {
    const exit = doc.exitFullscreen || doc.webkitExitFullscreen;
    if (exit) exit.call(doc).catch(() => {});
  }
}

export function isFullscreen() {
  return !!(document.fullscreenElement || document.webkitFullscreenElement);
}

/* ------------------------------------------------------------------ */
/* Range slider helper — keeps the filled part of the track correct    */
/* ------------------------------------------------------------------ */
export function paintSlider(input) {
  const min = Number(input.min || 0);
  const max = Number(input.max || 100);
  const value = Number(input.value);
  const pct = max === min ? 0 : ((value - min) / (max - min)) * 100;
  input.style.setProperty('--pct', pct.toFixed(2) + '%');
}

export function paintAllSliders(root = document) {
  root.querySelectorAll('input[type="range"]').forEach(paintSlider);
}

/* ------------------------------------------------------------------ */
/* Escape-key friendly focus trap for open panels                      */
/* ------------------------------------------------------------------ */
export function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])
  );
}

export function announce(message) {
  let node = $('#sr-announcer');
  if (!node) {
    node = document.createElement('div');
    node.id = 'sr-announcer';
    node.className = 'sr-only';
    node.setAttribute('aria-live', 'polite');
    document.body.appendChild(node);
  }
  node.textContent = '';
  setTimeout(() => {
    node.textContent = message;
  }, 60);
}

export function labelFor(key) {
  return t(key);
}
