/* =====================================================================
   build-pages.mjs — make a ready-to-host copy of BOTH labs
   ---------------------------------------------------------------------
   GitHub Pages is a plain file server: it cannot run the Vite dev server.
   So this script builds the whole app into two self-contained folders:

       docs/water/index.html   ← Jal Chakra      (links as /water/)
       docs/solar/index.html   ← Solar Explorer  (links as /solar/)
       docs/index.html         ← small picker that links to both

   Why two copies? The app ships as a single page that can show either lab,
   so each folder is one complete build with a different starting lab. That
   keeps every path relative, which is what makes it work on GitHub Pages.

   Run:  node build-pages.mjs
   ===================================================================== */

import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const run = (cmd) => execSync(cmd, { stdio: 'inherit', cwd: root });

console.log('· building the water lab page');
run('node scripts/build-variant.mjs water');

console.log('· building the solar lab page');
run('node scripts/build-variant.mjs solar');

console.log('· writing docs/index.html');
// The landing page links back to the source repository. The repository name
// is read from package.json so this file stays correct after a rename.
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const repoUrl = pkg.repository?.url || `https://github.com/erabhishek12/${pkg.name}`;
const landing = fs
  .readFileSync(path.join(root, 'scripts/landing.html'), 'utf8')
  .replace('<!-- REPO_LINK -->', `· <a href="${repoUrl}">source on GitHub</a>`);
fs.writeFileSync(path.join(root, 'docs/index.html'), landing);

console.log('· copying README so the site root explains itself');
fs.copyFileSync(path.join(root, 'README.md'), path.join(root, 'docs/README.md'));

// .nojekyll tells GitHub Pages not to run Jekyll, so every asset is served as-is.
fs.writeFileSync(path.join(root, 'docs/.nojekyll'), '');

console.log('\nDone. docs/ is ready to publish with GitHub Pages.');
