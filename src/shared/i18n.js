/* =====================================================================
   i18n.js — English / Hindi text switching
   ---------------------------------------------------------------------
   All interface text lives in en.js and hi.js. Elements marked with
   data-i18n="key" get their text replaced, data-i18n-title sets the
   tooltip and data-i18n-aria sets the accessible label.
   ===================================================================== */

import en from './en.js';
import hi from './hi.js';

const DICT = { en, hi };
const LANG_KEY = 'jalchakra.lang';

let current = 'en';
const listeners = new Set();

/** How many Hindi keys are missing (printed once in the console during dev). */
if (import.meta.env && import.meta.env.DEV) {
  const missing = Object.keys(en).filter((k) => !(k in hi));
  if (missing.length) console.warn('[i18n] missing Hindi keys:', missing);
}

function readSavedLanguage() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'hi') return saved;
  } catch {
    /* storage can be blocked — fall back to English */
  }
  return 'en';
}

current = readSavedLanguage();

/** Translate a key, optionally filling {placeholders}. */
export function t(key, data) {
  const table = DICT[current] || en;
  let text = table[key];
  if (text === undefined) text = en[key];
  if (text === undefined) {
    if (import.meta.env && import.meta.env.DEV) console.warn('[i18n] unknown key', key);
    return key;
  }
  if (data) text = String(text).replace(/\{(\w+)\}/g, (_, k) => (data[k] ?? ''));
  return text;
}

export function getLanguage() {
  return current;
}

export function setLanguage(lang) {
  if (!DICT[lang] || lang === current) return;
  current = lang;
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    /* ignore */
  }
  document.documentElement.lang = lang;
  applyTranslations(document);
  for (const fn of listeners) fn(lang);
}

export function onLanguageChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function toggleLanguage() {
  setLanguage(current === 'en' ? 'hi' : 'en');
  return current;
}

/** Walk the DOM and translate every marked element. */
export function applyTranslations(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  root.querySelectorAll('[data-i18n-title]').forEach((node) => {
    const text = t(node.dataset.i18nTitle);
    node.title = text;
    node.setAttribute('aria-label', text);
  });
  root.querySelectorAll('[data-i18n-aria]').forEach((node) => {
    node.setAttribute('aria-label', t(node.dataset.i18nAria));
  });
  root.querySelectorAll('[data-i18n-ph]').forEach((node) => {
    node.placeholder = t(node.dataset.i18nPh);
  });
}

document.documentElement.lang = current;
