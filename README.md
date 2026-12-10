# Jal Chakra + Solar Explorer

**Live site:** <https://erabhi.in/jal-chakra-solar-explorer/>
(the same page is also served at
<https://erabhishek12.github.io/jal-chakra-solar-explorer/>, which redirects to the
custom domain)

| Path | Lab | Direct link |
| --- | --- | --- |
| `/` | picker page with both labs | <https://erabhi.in/jal-chakra-solar-explorer/> |
| `/water/` | Jal Chakra (water cycle) | <https://erabhi.in/jal-chakra-solar-explorer/water/> |
| `/solar/` | Solar Explorer (solar system) | <https://erabhi.in/jal-chakra-solar-explorer/solar/> |

Source code: <https://github.com/erabhishek12/jal-chakra-solar-explorer>

Two interactive 3D science labs that run in the browser. They were built from two
school project briefs (water cycle and solar system) and are meant for Class 7–8
students: real physics, real 3D, and code you can actually read.

| Lab | What it shows |
| --- | --- |
| **Jal Chakra** (जल चक्र) | A water cycle you can steer: sun, temperature, humidity, wind, cloud cooling and soil type change evaporation, condensation, rain, runoff and groundwater — with a water budget that always adds up to 1000 units. |
| **Solar Explorer** | The Sun and all eight planets orbiting at their true relative speeds, with correct tilts, Saturn's rings, Earth's Moon, a size-comparison view, an Earth day/night lab and a clock measured in Earth days. |

Switch labs with the button in the top bar (or the `☰` menu on a phone). The
choice is remembered on the next visit.

---

## 1. Run it

```bash
npm install      # once
npm run dev      # http://localhost:5173 — development server with hot reload
npm run build    # production build into dist/
npm run preview  # serve the built files to check the production version
```

You need Node.js 18 or newer. Only two packages are used: **three** (3D) and
**vite** (dev server + build). No React, no UI framework, no CSS library.

---

## 2. Files, and why they are split this way

```
index.html                 all the page markup (rails, buttons, sliders, modals)
src/main.js                wires buttons to code: loads the labs, handles language,
                           themes, the loading bar, keyboard shortcuts
src/style.css              the whole design in one commented stylesheet
src/shared/
  renderer.js              WebGL renderer, camera, OrbitControls, resize + the
                           animation loop (frame-time clamped)
  ui.js                    small DOM helpers (element lookups, toasts, sliders)
  i18n.js                  translation lookups
  en.js / hi.js            the English and Hindi text dictionaries
src/water/
  simulation.js            THE MODEL. Pure maths, no 3D at all. Runs in Node too.
  landscape.js             procedural terrain: mountains, lake, river, forest,
                           village, soil block with wells
src/water/
  watervisuals.js          vapour puffs, rain, runoff streams, water surface,
                           clouds, water table, animated arrows
  scene.js                 the 3D scene: lights, camera views, labels, raycasting
  lab.js                   buttons ↔ model ↔ scene ↔ dashboard
src/solar/
  planets.js               planet data (NASA values) + scale settings
  textures.js              procedural textures drawn on canvas (no image files)
  scene.js                 orbits, tilts, rings, starfield, camera moves, labels
  lab.js                   controls, Earth Lab, compare, quiz, tour
tests/                     the test scripts described in section 7
```

The most important rule in this project: **`simulation.js` never touches the
page or the 3D scene.** It only stores numbers and steps them forward in time.
The scene draws whatever the model says, and the dashboard prints the same
numbers. That is why the picture on screen can never disagree with the numbers.

---

## 3. How the water model works (in student language)

Everything is measured in **units of water**. There are exactly **1000 units** in
the whole experiment, and water only *moves* — it is never created or destroyed.

The five stores (plus one temporary one):

```
surface (lake + river)     vapour (invisible gas in the air)
cloud (liquid droplets)    soil (water held in the ground)
groundwater (deep store)   land (rain currently on the ground, before it sinks)
```

Each time step (24 steps per model day) the model does this:

1. **Evaporation** lifts water from the lake *and* from plants (transpiration).
   It depends on sunlight, temperature and wind, and it slows down when the air
   is already humid — exactly what you feel on a muggy day.
   `evaporation = base × sunlightFactor × tempFactor × (1 − humidity/100) × windFactor`
2. **Condensation** turns vapour into cloud droplets. The key idea is
   **saturation**: warm air can hold more vapour than cold air. Cooling the cloud
   level lowers how much vapour the air can hold, so the *saturation ratio* goes
   up and condensation speeds up. It is not a timer — you can watch the number.
3. **Precipitation** starts when the cloud store passes the rain threshold
   (120 units), then rain falls at a rate set by how far past the threshold the
   cloud is. *This threshold is a deliberately simplified teaching rule* — real
   clouds rain because of droplet growth and ice processes that are far too slow
   for a school demo.
4. **Interception → infiltration → runoff.** Rain that lands is first held as
   `land` water for a moment. Sandy, permeable soil (high permeability) sends most
   of it down into `soil`, then slowly into `groundwater`. Clay soil (low
   permeability) sends most of it running off into the river and back to
   `surface`.
5. **Return flow** moves groundwater back into the lake slowly, so the lake never
   drains away completely.

Every transfer is **clamped** so a store can never go below zero, and the
leftover is put back where it came from. `sim.conservationError` reports how far
the total is from 1000 — the tests check it stays below 0.000001.

The particle effects are driven by the model: the number of vapour puffs follows
the evaporation rate, rain drops follow the rainfall rate, and runoff streams
follow the runoff rate. When the model is quiet, the scene is quiet.

---

## 4. How the solar model works

* `angle = elapsedDays / orbitalPeriod × 360°` — so a planet's position is a pure
  function of the simulation clock, not of how fast your computer draws frames.
* Rotation uses **sidereal** periods (the true spin, 23.9345 h for Earth) and
  takes its sign from the data: Venus (−243.02 d) and Uranus (−0.718 d) spin
  **backwards**, which is why their arrows turn the other way. Solar day and
  sidereal day are different things, and the Earth Lab explains the difference.
* The clock counts **Earth days**. The speed slider is labelled `1× = 1.0
  Earth days each second`, so you can always read what "fast" means.
* Pausing stops the clock without jumping: on resume the clock continues from
  the same value because every frame uses a clamped delta time.
* Camera animations run in real seconds and are **independent** of the
  simulation clock, so the view still glides while the planets are paused.

Scale is a real problem for a school demo: if sizes and distances were true, the
planets would be dust specks. The model therefore uses two honest compromises,
and both are stated in the UI:

* **Explore view** — distances are compressed and planet sizes enlarged so
  everything stays visible. A panel says "nothing here is to scale".
* **Size comparison** — all bodies share one scale and sit in a row, so relative
  diameters are true (Jupiter really is 11.21× wider than Earth).

Data sources (also linked in the in‑app *About the science* panel):

* NASA Planetary Fact Sheet — <https://nssdc.gsfc.nasa.gov/planetary/factsheet/>
* JPL physical parameters (sidereal rotation) — <https://ssd.jpl.nasa.gov/planets/phys_par.html>
* NASA Solar System — <https://science.nasa.gov/solar-system/>
* NASA Sun — <https://science.nasa.gov/sun/>

Water cycle sources:

* USGS Water Science School — <https://www.usgs.gov/special-topics/water-science-school/science/water-cycle-schools>
* USGS, advanced level — <https://www.usgs.gov/special-topics/water-science-school/science/water-cycle-adults-and-advanced-students>
* NASA GPM water cycle — <https://gpm.nasa.gov/education/water-cycle>

Moon counts on NASA pages change as new moons are confirmed, so the app states
stable facts (diameter, day length, year length, tilt, distance) instead of an
exact moon count.

---

## 5. What you can do in Jal Chakra

* **Six camera views**: landscape overview, lake evaporation, cloud formation,
  rainfall, underground water (soil cutaway with wells and a water table), and the
  complete cycle. Each one also works by clicking a label in the 3D scene.
* **Six controls**: sunlight, air temperature, relative humidity, wind speed,
  cloud-level cooling, soil permeability — plus a **rain demo** button that
  empties a full cloud immediately so you do not have to wait.
* **Pause / resume, speed (0.5×–8×), reset**, low/high quality, fullscreen,
  reset camera, help.
* **Five scenario presets** (sunny day, humid day, cooling clouds, rainy day, dry
  spell) that really change the model's conditions.
* **Three experiments** (low vs high sunlight; dry vs humid air; permeable vs
  clay soil). Each runs two headless copies of the same model for ten model days
  and prints a measured before/after table — the numbers are produced by the
  simulation, not typed in.
* **Dashboard**: live evaporation rate, cloud water, rainfall rate, surface water
  and groundwater, a water-budget bar chart that always totals 1000, and a
  conservation check.
* **Five-question quiz** with explanations and a score at the end.
* **Guided tour** (Next / Previous / Pause / Exit) that walks through the cycle.
* **Hindi / English** toggle, English by default.

## 6. What you can do in Solar Explorer

* Sun + 8 planets in the right order, correct axial tilts, Saturn's rings, Earth's
  Moon, optional asteroid belt, thin orbit paths, procedural planet textures and a
  starfield.
* **Orbit / zoom / pan** with the mouse or touch; click a planet (or its label, or
  the list) to fly to it with a smooth camera move.
* **Camera modes**: overview, selected planet, Earth–Moon, size comparison.
* **Speed 0.25×–100×**, pause/resume, independent toggles for axial rotation,
  orbital revolution, orbit paths, planet labels and the asteroid belt.
* **Earth Lab**: day/night mode with a draggable longitude marker and a local
  solar-time readout.
* **Compare**: pick two planets and see relative diameters and a small fact table.
* **Five-question quiz**, **exhibition tour** (intro → revolution → Earth day/night
  → Earth vs Jupiter → free explore), reset, about panel.

---

## 7. Tests — what was actually run

All of the following were executed in this workspace with Playwright (Chromium,
software WebGL) against the **production build** served by `vite preview`.
Reproduce with:

```bash
npm run build
npx vite preview --port 5199 --strictPort &
node tests/sim.test.mjs        # pure model tests, no browser needed
node tests/functional.mjs      # 78 end-to-end checks across both labs
node tests/mobile.mjs          # 390 × 844 phone layout screenshots + checks
node tests/pages.mjs           # checks the docs/ build on a static server
node tests/live.mjs            # checks the deployed GitHub Pages site
node tests/views.mjs           # one screenshot per water camera view
node tests/solar3.mjs          # solar screenshots + info-card assertions
```

(Playwright is not installed by `npm install`; the scripts import it from a
separate folder. Install it with `npm i -D playwright && npx playwright install
chromium` and adjust the import path at the top of each test file.)

### Results

| Script | Result |
| --- | --- |
| `tests/sim.test.mjs` | **31 / 31 pass** — conservation over 60 model days (total 1000.000000), no negatives or NaNs, all five presets conserve, dry air evaporates more than humid (234.1 vs 78.1 units), cooling raises the saturation ratio and causes condensation, permeable soil infiltrates 80.6 vs 8.4 for clay, high sunlight evaporates 196.3 vs 123.4, rain happens within 30 model days at defaults with the lake still holding water (440 units), saturation vapour pressure at 20 °C ≈ 23.33 hPa, and the simulation is deterministic (same input → same output). |
| `tests/functional.mjs` | **78 / 78 checks pass, 0 console errors** — sliders change the model and the readouts; humidity lowers evaporation potential (0.325 → 0.017); cooling raises cloud-level saturation (1.99 → 2.41); pause freezes model time and resume continues it; speed reaches 4× and the solar slider spans 0.25× to 100×; the rain demo refuses to start on an empty cloud; all five presets conserve 1000 units and differ in behaviour (dry stores 726 vs rainy 210); all six camera views switch; all three experiments produce measured tables; the quiz scores 5/5 when answered correctly; reset restores the default reservoirs and day 0; Hindi labels apply and switch back; help and About open with sources; the water budget is still 1000 after the whole session (1000.000000000); all eight planets and the Sun/Moon open matching 7-row fact cards; motion toggles work; Earth–Moon, size-comparison and overview cameras work; the Earth Lab marker changes the day/night readout; compare shows "Jupiter is 11.21× wider than Earth"; fullscreen does not throw. |
| `tests/mobile.mjs` | Passes at 390 × 844: no horizontal scrolling, the bottom tab bar is 46 px tall and the canvas fills the rest, the controls sheet opens as a 56 vh bottom sheet, a slider change applies (40%), the planet list is reachable and Mars can be selected. Screenshots: `tests/m-01.png` … `tests/m-06-mars.png`. |
| `tests/pages.mjs` | **All checks pass on a plain static server** (this is how GitHub Pages serves the site): `/` HTTP 200 with both cards, `/water/` opens the water lab with a live canvas and a 1000-unit budget, `/solar/` opens the solar lab with 8 planets, `/water/#solar` deep-links straight to the solar lab. 0 console errors, 0 failed requests. |
| `tests/live.mjs` | **Run against the deployed site** at <https://erabhi.in/jal-chakra-solar-explorer/>: landing page 200, `/water/` → water lab, `/solar/` → solar lab, and the in-app Jal Chakra ↔ Solar Explorer switch works. 0 console errors. |
| `tests/views.mjs`, `tests/solar3.mjs` | Screenshots captured for every water view and for the solar overview, Saturn close-up, Earth Lab, compare, size comparison and quiz, with **no page errors**. |

On a phone the solar overview now fans all eight labels outwards from the Sun
and clamps them inside the canvas, and each planet starts at a fixed orbital
angle (so Mercury, Venus, Earth, Mars and Jupiter never stack up on day 0).

Rendering cost measured from `renderer.info` in the water lab: **208 draw calls,
72 k triangles, 104 geometries, 7 textures, 21 shader programs** in the default
high-quality desktop view — comfortable for school laptops and reasonably modern
phones.

### Known limitations (honest list)

* **Orbits are circular and distances are compressed.** Real orbits are ellipses
  and the true distances would make the outer planets invisible. The app says so
  on screen.
* **Planet and Sun sizes are enlarged** in the Explore view so you can see them.
  Only the size-comparison view keeps true proportions.
* **The rain threshold is a teaching simplification** (see section 3), not a real
  cloud microphysics model.
* **The atmosphere is not simulated as 3D air** — humidity is one number for the
  whole valley. Winds only move vapour and rain sideways visually.
* **The soil block is a cutaway diagram**, not a simulation of water flowing
  through individual soil layers; the model tracks one soil store and one
  groundwater store.
* **Physics is time-stepped at 24 steps per model day.** Very large speed values
  (8×) still use that step size, so results are stable but not finer.
* **Moon counts** are deliberately not shown as an exact number.
* **Short laptop screens scroll.** At 1400 × 880 the right rail is 822 px tall
  but its content is taller, so the dashboard and budget chart sit below the
  fold; the Playback block (speed, pause, reset, rain) is pinned to the bottom of
  the rail so it is always reachable. Nothing is cut off, but you do scroll.
* **Phone sheets show one section at a time.** Tapping *Controls* shows the
  sliders and playback buttons; tapping *Data* shows the live numbers and the
  water budget. This is deliberate — the full rail would not fit on a 390 px
  screen — but it means you cannot see a slider and its live number at once.
* The test suite runs on **software WebGL (SwiftShader)** at roughly 2 frames per
  second, which is why some checks wait several seconds and why camera moves were
  screenshotted after forcing `instant` framing. On a real GPU the same code runs
  smoothly; the slow software rendering is a limitation of the test machine, not
  of the app.
* Playwright is not part of `npm install`. The test scripts assume Chromium and
  a preview server on port 5199.

### Accessibility and safety

Keyboard: `Tab` reaches every control with a visible focus ring, `Space`/`Enter`
activate buttons, `1`–`6` jump to camera views, `P` pauses, `?` opens help.
`prefers-reduced-motion` is respected (camera moves snap instead of gliding).
The app has a WebGL fallback card, a loading bar with progress text, capped pixel
ratios (1.25 low / 1.9 high), a loop that stops while the tab is hidden, and
disposal of geometry, materials and textures when the page goes away.

---

## 8. Publishing (GitHub Pages)

The site is hosted from the **`docs/` folder of this one repository**, with each
lab in its own sub-folder:

```
docs/index.html     small picker page linking to both labs
docs/water/         complete build that opens Jal Chakra   → /water/
docs/solar/         complete build that opens Solar Explorer → /solar/
```

Rebuild it after any change:

```bash
npm run build:pages     # node build-pages.mjs
```

`build-pages.mjs` calls `scripts/build-variant.mjs` twice. Each call runs
`vite build` with `--outDir docs/<lab>`, then appends three lines of HTML that
put `#water` or `#solar` into the address so that folder always opens its own
lab. Vite writes **relative** asset paths (`./assets/...`), which is why the same
code works at `/water/` and at a project URL like
`https://<user>.github.io/<repo>/water/`.

In GitHub: **Settings → Pages → Build and deployment → Deploy from a branch →
branch `main`, folder `/docs`** (already configured for this repository). The `.nojekyll` file in `docs/` stops GitHub
from filtering the asset files.

Link directly to a lab from anywhere: `.../#solar` opens Solar Explorer inside
either folder, and the in-app **Jal Chakra / Solar Explorer** button switches
between them.

---

## 9. For teachers

Open `src/water/simulation.js` and read it top to bottom — it is about 300 lines
and every function has a plain-language comment. The experiments panel is a good
class activity: run "permeable vs clay soil" and ask why the lake level falls
faster in one case. In Solar Explorer, switch to the size view, then back to the
overview, and ask students why the overview cannot be to scale.
