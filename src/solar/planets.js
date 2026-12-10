/* =====================================================================
   planets.js — verified facts + display settings for the solar system
   ---------------------------------------------------------------------
   Where the numbers come from
   ---------------------------
   Diameters, axial tilts, rotation periods, orbital periods and mean
   distances are from NASA planetary fact sheets (NASA/GSFC NSSDC) and
   JPL Solar System Dynamics. The orbital periods used by the model are
   the values given in the project brief (NASA rounded figures).

   Two numbers are deliberately NOT to scale in the 3D scene:
     • distanceFromSun — compressed so all eight planets fit on screen
     • radius           — enlarged relative to those distances
   `scaleRadius` and `orbitRadius` below hold the on-screen values.
   The Compare view uses `relativeRadius` (true diameter ratios).

   Units
   -----
   diameterKm      kilometres (equatorial)
   distanceMkm     million kilometres from the Sun
   orbitDays       Earth days for one revolution (sidereal)
   rotationDays    Earth days for one rotation about the axis.
                   Negative = retrograde (spins backwards).
   tiltDeg         axial tilt in degrees
   moons           confirmed moons (NASA fact sheet, March 2025)
   ===================================================================== */

export const SUN = {
  id: 'sun',
  nameKey: 's.body.sun',
  typeKey: 's.type.star',
  radius: 5.4, // on-screen radius
  relativeRadius: 109.2, // true radius in Earth radii (for reference)
  diameterKm: 1391400,
  orbitDays: null,
  rotationDays: 25.38, // equatorial sidereal rotation
  tiltDeg: 7.25,
  distanceMkm: 0,
  moons: null,
  color: '#ffcf6a',
  swatch: 'radial-gradient(circle at 35% 30%, #fff6d8, #ffc94a 55%, #e08a1e)',
  factKey: 's.sun.note',
};

export const PLANETS = [
  {
    id: 'mercury',
    startAngle: 0.0,
    nameKey: 's.body.mercury',
    typeKey: 's.type.terrestrial',
    diameterKm: 4879,
    relativeRadius: 0.383,
    distanceMkm: 57.9,
    orbitDays: 88,
    rotationDays: 58.646,
    tiltDeg: 0.034,
    moons: 0,
    color: '#928d84',
    accent: '#b7b1a5',
    swatch: 'radial-gradient(circle at 34% 30%, #bdb7ab, #8d877c 60%, #565047)',
    scaleRadius: 1.15,
    orbitRadius: 13,
    atmosphere: null,
    textureStyle: 'mercury',
    factKey: 's.fact.mercury',
    facts: {
      diameter: '4,879 km',
      orbit: '88 Earth days',
      rotation: '58.6 Earth days',
      distance: '57.9 million km',
      tilt: '0.03°',
      moons: '0',
      note:
        'Mercury is the smallest planet and the fastest: it races around the Sun in 88 Earth days. ' +
        'Its day (sunrise to sunrise) lasts about 176 Earth days, longer than its year!',
    },
  },
  {
    id: 'venus',
    startAngle: 2.2,
    nameKey: 's.body.venus',
    typeKey: 's.type.terrestrial',
    diameterKm: 12104,
    relativeRadius: 0.949,
    distanceMkm: 108.2,
    orbitDays: 225,
    rotationDays: -243.025, // retrograde
    tiltDeg: 177.36,
    moons: 0,
    color: '#e6c07a',
    accent: '#f3dcae',
    swatch: 'radial-gradient(circle at 34% 30%, #f6e4bd, #dcb675 60%, #8f6a2f)',
    scaleRadius: 1.6,
    orbitRadius: 19,
    atmosphere: { color: '#f6e3b4', opacity: 0.3 },
    textureStyle: 'venus',
    factKey: 's.fact.venus',
    facts: {
      diameter: '12,104 km',
      orbit: '225 Earth days',
      rotation: '243 Earth days (retrograde)',
      distance: '108.2 million km',
      tilt: '177.4°',
      moons: '0',
      note:
        'Venus is the hottest planet at about 465 °C because its thick carbon dioxide atmosphere traps ' +
        'heat. It spins backwards, and so slowly that its day is longer than its year.',
    },
  },
  {
    id: 'earth',
    startAngle: 4.3,
    nameKey: 's.body.earth',
    typeKey: 's.type.terrestrial',
    diameterKm: 12756,
    relativeRadius: 1,
    distanceMkm: 149.6,
    orbitDays: 365.25,
    rotationDays: 0.99727, // 23 h 56 min 4 s
    tiltDeg: 23.44,
    moons: 1,
    color: '#2f6fb0',
    accent: '#7fc4e8',
    swatch: 'radial-gradient(circle at 34% 30%, #8fd3ef, #2a6dab 55%, #123a5c)',
    scaleRadius: 1.7,
    orbitRadius: 26,
    atmosphere: { color: '#5fa8de', opacity: 0.34 },
    textureStyle: 'earth',
    factKey: 's.fact.earth',
    facts: {
      diameter: '12,756 km',
      orbit: '365.25 Earth days',
      rotation: '23 h 56 min (sidereal)',
      distance: '149.6 million km',
      tilt: '23.44°',
      moons: '1 (the Moon)',
      note:
        'Earth is the only planet known to have liquid water oceans on its surface and life. Its 23.4° ' +
        'tilt gives us seasons, and its rotation gives us day and night.',
    },
  },
  {
    id: 'mars',
    startAngle: 1.1,
    nameKey: 's.body.mars',
    typeKey: 's.type.terrestrial',
    diameterKm: 6792,
    relativeRadius: 0.532,
    distanceMkm: 227.9,
    orbitDays: 687,
    rotationDays: 1.02596,
    tiltDeg: 25.19,
    moons: 2,
    color: '#c1633b',
    accent: '#e08a5c',
    swatch: 'radial-gradient(circle at 34% 30%, #e79a6d, #b95f37 58%, #6d3520)',
    scaleRadius: 1.35,
    orbitRadius: 34,
    atmosphere: { color: '#d99a72', opacity: 0.14 },
    textureStyle: 'mars',
    factKey: 's.fact.mars',
    facts: {
      diameter: '6,792 km',
      orbit: '687 Earth days',
      rotation: '24 h 37 min',
      distance: '227.9 million km',
      tilt: '25.19°',
      moons: '2 (Phobos, Deimos)',
      note:
        'Mars is called the Red Planet because iron oxide (rust) colours its dust. It has the tallest ' +
        'volcano in the solar system, Olympus Mons, about 22 km high.',
    },
  },
  {
    id: 'jupiter',
    startAngle: 5.6,
    nameKey: 's.body.jupiter',
    typeKey: 's.type.gasgiant',
    diameterKm: 142984,
    relativeRadius: 11.209,
    distanceMkm: 778.6,
    orbitDays: 4333,
    rotationDays: 0.41354,
    tiltDeg: 3.13,
    moons: 95,
    color: '#d8b98c',
    accent: '#f0dcc0',
    swatch: 'radial-gradient(circle at 34% 30%, #f0dcc0, #cdae80 58%, #7a5c39)',
    scaleRadius: 3.5,
    orbitRadius: 48,
    atmosphere: { color: '#e3c9a2', opacity: 0.22 },
    textureStyle: 'jupiter',
    factKey: 's.fact.jupiter',
    facts: {
      diameter: '142,984 km',
      orbit: '4,333 Earth days (11.9 years)',
      rotation: '9 h 56 min',
      distance: '778.6 million km',
      tilt: '3.13°',
      moons: '95 (NASA, March 2025)',
      note:
        'Jupiter is the largest planet — over 1,300 Earths would fit inside it. The Great Red Spot is a ' +
        'storm wider than Earth that has lasted for centuries.',
    },
  },
  {
    id: 'saturn',
    startAngle: 3.3,
    nameKey: 's.body.saturn',
    typeKey: 's.type.gasgiant',
    diameterKm: 120536,
    relativeRadius: 9.449,
    distanceMkm: 1433.5,
    orbitDays: 10759,
    rotationDays: 0.44401,
    tiltDeg: 26.73,
    moons: 274,
    color: '#e2cb9a',
    accent: '#f5e8c8',
    swatch: 'radial-gradient(circle at 34% 30%, #f5e8c8, #dcc48f 58%, #8a7345)',
    scaleRadius: 3.1,
    orbitRadius: 62,
    rings: { inner: 1.35, outer: 2.35, color: '#e6d6b0', opacity: 0.85 },
    atmosphere: { color: '#e8d9b6', opacity: 0.18 },
    textureStyle: 'saturn',
    factKey: 's.fact.saturn',
    facts: {
      diameter: '120,536 km',
      orbit: '10,759 Earth days (29.4 years)',
      rotation: '10 h 33 min',
      distance: '1,433.5 million km',
      tilt: '26.73°',
      moons: '274 (NASA, March 2025)',
      note:
        'Saturn\'s rings are made of billions of pieces of ice and rock, from dust grains to house-sized ' +
        'boulders. The rings are wide but often less than 1 km thick.',
    },
  },
  {
    id: 'uranus',
    startAngle: 0.9,
    nameKey: 's.body.uranus',
    typeKey: 's.type.icegiant',
    diameterKm: 51118,
    relativeRadius: 4.007,
    distanceMkm: 2872.5,
    orbitDays: 30688,
    rotationDays: -0.71833, // retrograde
    tiltDeg: 97.77,
    moons: 28,
    color: '#9fd8de',
    accent: '#c8eef2',
    swatch: 'radial-gradient(circle at 34% 30%, #d3f1f4, #98d3da 58%, #4d8b93)',
    scaleRadius: 2.4,
    orbitRadius: 72,
    rings: { inner: 1.55, outer: 1.72, color: '#b9d6da', opacity: 0.28 },
    atmosphere: { color: '#a9e2e8', opacity: 0.2 },
    textureStyle: 'uranus',
    factKey: 's.fact.uranus',
    facts: {
      diameter: '51,118 km',
      orbit: '30,688 Earth days (84.0 years)',
      rotation: '17 h 14 min (retrograde)',
      distance: '2,872.5 million km',
      tilt: '97.77°',
      moons: '28 (NASA, March 2025)',
      note:
        'Uranus is tipped almost completely on its side, so it appears to roll around the Sun. Methane ' +
        'in its atmosphere absorbs red light, which makes the planet look pale blue-green.',
    },
  },
  {
    id: 'neptune',
    startAngle: 2.6,
    nameKey: 's.body.neptune',
    typeKey: 's.type.icegiant',
    diameterKm: 49528,
    relativeRadius: 3.883,
    distanceMkm: 4495.1,
    orbitDays: 60182,
    rotationDays: 0.67125,
    tiltDeg: 28.32,
    moons: 16,
    color: '#4a6fd4',
    accent: '#7f9cec',
    swatch: 'radial-gradient(circle at 34% 30%, #8fa8f0, #4364c9 58%, #1d2f77)',
    scaleRadius: 2.35,
    orbitRadius: 79,
    atmosphere: { color: '#6f8ee6', opacity: 0.22 },
    textureStyle: 'neptune',
    factKey: 's.fact.neptune',
    facts: {
      diameter: '49,528 km',
      orbit: '60,182 Earth days (164.8 years)',
      rotation: '16 h 6 min',
      distance: '4,495.1 million km',
      tilt: '28.32°',
      moons: '16 (NASA, March 2025)',
      note:
        'Neptune has the strongest winds in the solar system, reaching about 2,100 km/h. It was found ' +
        'in 1846 by mathematics before anyone saw it through a telescope.',
    },
  },
];

export const MOON = {
  id: 'moon',
  nameKey: 's.body.moon',
  typeKey: 's.type.moon',
  diameterKm: 3475,
  relativeRadius: 0.2727,
  distanceKm: 384400,
  orbitDays: 27.322,
  rotationDays: 27.322, // tidally locked
  tiltDeg: 6.68,
  color: '#b9b3a8',
  swatch: 'radial-gradient(circle at 34% 30%, #d5cfc4, #a9a296 60%, #5e5850)',
  scaleRadius: 0.45,
  orbitRadius: 2.9,
  factKey: 's.fact.moonOrbit',
  facts: {
    diameter: '3,475 km',
    orbit: '27.3 Earth days around Earth',
    rotation: '27.3 Earth days (locked)',
    distance: '384,400 km from Earth',
    tilt: '6.68°',
    moons: '—',
    note:
      'The Moon always shows Earth the same face because it is tidally locked: it turns exactly once ' +
      'for every orbit it makes around Earth.',
  },
};

export const ALL_BODIES = [SUN, ...PLANETS, MOON];

export function getPlanet(id) {
  if (id === 'sun') return SUN;
  if (id === 'moon') return MOON;
  return PLANETS.find((p) => p.id === id);
}

/** Scale factor for the size-comparison camera: one Earth radius = 1.0 */
export function relativeRadiusOf(id) {
  const body = getPlanet(id);
  return body ? body.relativeRadius : 1;
}

/* ------------------------------------------------------------------ */
/* Educational simplifications shown in the About panel                */
/* ------------------------------------------------------------------ */

export const SIMPLIFICATIONS = {
  orbitShape: 'Circular orbits (real orbits are ellipses with small eccentricity).',
  distanceCompression: 'Logarithmic distance compression on screen: the real gaps are far larger.',
  sizeExaggeration: 'Planet radii enlarged up to about 40× their scaled value so they stay visible.',
  gravity: 'No N-body gravity: orbits are fixed geometric paths (kinematic model).',
  lightTime: 'Light travel time, atmosphere and orbital inclination are ignored.',
  moonCounts: 'Moon counts follow the NASA fact sheets dated March 2025 and keep increasing as new small moons are confirmed.',
};
