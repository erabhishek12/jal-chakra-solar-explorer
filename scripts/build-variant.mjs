/* =====================================================================
   scripts/build-variant.mjs — build ONE lab page into docs/<name>/
   ---------------------------------------------------------------------
   Usage:  node scripts/build-variant.mjs water
           node scripts/build-variant.mjs solar

   Steps
   1. vite build --outDir docs/<name> --emptyOutDir   (relative asset paths)
   2. append  location.hash = '<name>'  to the built index.html so the app
      opens that lab even when someone types /water/ without a hash.
   ===================================================================== */

import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const name = process.argv[2];
if (name !== 'water' && name !== 'solar') {
  console.error('Please pass "water" or "solar"');
  process.exit(1);
}

const root = process.cwd();
const outDir = path.join('docs', name);

execSync(`npx vite build --outDir ${outDir} --emptyOutDir`, {
  stdio: 'inherit',
  cwd: root,
  env: { ...process.env, BUILD_LAB: name },
});

const file = path.join(root, outDir, 'index.html');
let html = fs.readFileSync(file, 'utf8');

// Remember which lab this folder belongs to, so /water/ and /solar/ differ.
const marker = `    <script>
      // This copy of the app always opens the ${name} lab.
      try { localStorage.setItem('jalchakra.lab', '${name}'); } catch (e) {}
      if (!location.hash) location.hash = '${name}';
    </script>
  </head>`;
html = html.replace('  </head>', marker);
fs.writeFileSync(file, html);

console.log(`✓ docs/${name}/index.html ready`);
