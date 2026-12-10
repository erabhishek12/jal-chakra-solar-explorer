import { defineConfig } from 'vite';

// Minimal Vite setup: no React plugin, no extra tooling — just the dev server
// and the production build for our plain HTML/CSS/JS modules.
export default defineConfig({
  base: './',
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
  preview: {
    host: '0.0.0.0',
    port: 5199,
    // The sandbox serves the app through a proxy host, so allow any host name.
    allowedHosts: true,
  },
  build: {
    target: 'es2020',
    // Three.js is one big library; a slightly larger chunk warning is expected.
    chunkSizeWarningLimit: 900,
  },
});
