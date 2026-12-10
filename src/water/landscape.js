/* =====================================================================
   landscape.js — the miniature valley for Jal Chakra
   ---------------------------------------------------------------------
   Everything here is procedural (made with maths, not downloaded
   models) so the project works offline and can be read by students.

   World layout (x = right, y = up, z = towards the viewer):
     • The lake sits around the origin.
     • Mountains rise to the north-west and north-east.
     • A river snakes from the north valley down into the lake.
     • Forest, meadow, a village and the soil cutaway fill the rest.
   Terrain height is one shared function `terrainHeight(x, z)` so the
   water, trees, houses and the river all agree on the ground shape.
   ===================================================================== */

import * as THREE from 'three';
import { makeRandom, clamp, fbm2D, smoothstep, lerp } from '../shared/utils.js';

/* ------------------------------------------------------------------ */
/* Shared terrain shape                                               */
/* ------------------------------------------------------------------ */

export const LAKE_CENTER = new THREE.Vector2(-1.5, 8);

/** The rectangular hole in the ground where the soil cutaway lives. */
export const CUTAWAY = { x: 27, z: 38, w: 17, d: 8.5, h: 4.8, topH: 1.3 };

/** Is this ground point inside the cutaway hole? */
export function insideCutaway(x, z) {
  return Math.abs(x - CUTAWAY.x) < CUTAWAY.w / 2 && Math.abs(z - CUTAWAY.z) < CUTAWAY.d / 2;
}
export const LAKE_RADIUS = 15.5;

/** Centre line of the river valley at any z (used by the terrain). */
export function riverCenterX(z) {
  const t = clamp((z + 40) / 42.5, 0, 1);
  return -6 - Math.sin(t * Math.PI * 1.5) * 6.5 - t * 2.5;
}

/** Height of the ground at any (x, z). Water level is y = 0. */
export function terrainHeight(x, z) {
  const lakeD =
    Math.hypot((x - LAKE_CENTER.x) / 1.12, (z - LAKE_CENTER.y) / 0.92) / LAKE_RADIUS;

  // Mountain ring to the north (negative z) and along the west/east edges.
  const northness = smoothstep(2, -34, z);
  const sideRidge = smoothstep(20, 44, Math.abs(x)) * 0.55;
  const massif = Math.pow(clamp(northness * 0.85 + sideRidge, 0, 1), 1.6);

  const ridges = fbm2D(x * 0.045 + 11.3, z * 0.045 + 4.7, 4, 2.1, 0.52) * 0.5 + 0.5;
  const detail = fbm2D(x * 0.16 + 40, z * 0.16 + 15, 3, 2.0, 0.5);
  const roughness = smoothstep(4, -20, z);

  let height = massif * (10.5 + ridges * 15) + detail * (0.55 + roughness * 2.2);

  // Beach: shallow ground near the lake so the shoreline looks natural.
  const beach = smoothstep(1.55, 0.92, lakeD);
  height = lerp(height, -1.5 - (1 - lakeD) * 1.4, beach);

  // Carve a shallow valley for the river so the water lies on the ground.
  const rc = riverCenterX(z);
  const riverBand = smoothstep(7, 1.2, Math.abs(x - rc)) * smoothstep(56, 30, Math.abs(z + 18));
  if (riverBand > 0.001) {
    height = lerp(height, 0.06, riverBand * 0.92);
  }

  // Level a generous apron of meadow around the underground cutaway, so
  // the pit is never hidden behind a slope.
  const cutD = Math.hypot((x - CUTAWAY.x) / 15, (z - CUTAWAY.z) / 11);
  if (cutD < 1.4) {
    height = lerp(height, -0.05 + detail * 0.06, smoothstep(1.4, 0.9, cutD));
  }

  // A gentle terrace for the village in the south-east.
  const village = smoothstep(14, 6, Math.hypot(x - 15, z - 25));
  height = lerp(height, 1.1, village * 0.85);

  // A wide flat meadow in the south where the sun hits the ground.
  const meadow = smoothstep(16, 4, Math.hypot(x + 14, z - 24));
  height = lerp(height, 0.9 + detail * 0.4, meadow * 0.8);

  return height;
}

/** True when a point is inside the lake water surface. */
export function isLake(x, z) {
  const d = Math.hypot((x - LAKE_CENTER.x) / 1.12, (z - LAKE_CENTER.y) / 0.92) / LAKE_RADIUS;
  return d < 1.0;
}

/** Where the river runs, as a list of points from the valley to the lake. */
export function riverPath() {
  const pts = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const z = lerp(-40, 2.5, t);
    const x = riverCenterX(z);
    pts.push(new THREE.Vector3(x, 0.08, z));
  }
  return pts;
}

/* ------------------------------------------------------------------ */
/* Procedural textures (drawn into a canvas, no downloads)             */
/* ------------------------------------------------------------------ */

function makeCanvas(size = 512) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  return c;
}

/** A soft speckle texture used to break up the flat terrain colour. */
export function makeGroundTexture() {
  const size = 512;
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext('2d');
  const rand = makeRandom(7717);

  // A light base colour: this texture only adds gentle detail, it should
  // not darken the vertex colours painted onto the terrain.
  ctx.fillStyle = '#d9d9cf';
  ctx.fillRect(0, 0, size, size);

  // Many small blobs of slightly different greens/sands.
  const palette = [
    'rgba(255,255,255,0.30)',
    'rgba(196,206,176,0.35)',
    'rgba(160,176,140,0.30)',
    'rgba(238,240,224,0.30)',
    'rgba(120,132,96,0.18)',
  ];
  for (let i = 0; i < 2600; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 1 + rand() * 7;
    ctx.fillStyle = palette[(rand() * palette.length) | 0];
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(26, 26);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Water ripple normal map, generated from summed sine waves. */
export function makeWaterNormalTexture() {
  const size = 256;
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  const heightAt = (x, y) => {
    const a = Math.sin(x * 0.09 + y * 0.03) * 0.5;
    const b = Math.sin(x * 0.04 - y * 0.11) * 0.35;
    const c = Math.sin((x + y) * 0.02) * 0.4;
    return a + b + c;
  };
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const hL = heightAt(x - 1, y);
      const hR = heightAt(x + 1, y);
      const hD = heightAt(x, y - 1);
      const hU = heightAt(x, y + 1);
      const nx = (hL - hR) * 0.5;
      const ny = (hD - hU) * 0.5;
      const nz = 1;
      const len = Math.hypot(nx, ny, nz);
      const i = (y * size + x) * 4;
      img.data[i] = ((nx / len) * 0.5 + 0.5) * 255;
      img.data[i + 1] = ((ny / len) * 0.5 + 0.5) * 255;
      img.data[i + 2] = ((nz / len) * 0.5 + 0.5) * 255;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(7, 7);
  return tex;
}

/* ------------------------------------------------------------------ */
/* Terrain mesh                                                       */
/* ------------------------------------------------------------------ */

function buildTerrain(quality) {
  const size = 120;
  const seg = quality === 'low' ? 96 : 168;
  const geo = new THREE.PlaneGeometry(size, size, seg, seg);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const rand = makeRandom(4242);
  const sand = new THREE.Color('#cbb98a');
  const grass = new THREE.Color('#7fa862');
  const grassDark = new THREE.Color('#5d8a4c');
  const rock = new THREE.Color('#9b9a90');
  const snow = new THREE.Color('#f2f4f2');
  const dirt = new THREE.Color('#9c7f5c');
  const col = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const h = terrainHeight(x, z);
    pos.setY(i, h);

    const jitter = (rand() - 0.5) * 0.05;
    // How close this point is to the lake shore (1 = in the water).
    const lakeD = Math.hypot((x - LAKE_CENTER.x) / 1.12, (z - LAKE_CENTER.y) / 0.92) / LAKE_RADIUS;
    const shore = smoothstep(1.22, 0.96, lakeD);
    const valleyGrass = new THREE.Color('#8aae66');
    const uplandGrass = new THREE.Color('#5d8a4c');

    if (h < -0.05) {
      col.copy(sand).lerp(dirt, clamp(-h * 0.3, 0, 0.7));
    } else {
      // Grass, getting darker with altitude.
      col.copy(valleyGrass).lerp(uplandGrass, smoothstep(1.5, 7, h));
      if (h > 7) col.lerp(rock, smoothstep(7, 12, h));
      if (h > 12) col.lerp(snow, smoothstep(12, 19, h));
      // The beach band.
      col.lerp(sand, shore * clamp(1 - h * 0.7, 0, 1) * 0.95);
      // Bare earth patches for variety.
      if (h < 2.2 && fbm2D(x * 0.16 + 3, z * 0.16 + 9, 2) > 0.55) col.lerp(dirt, 0.1);
    }

    // Slope-based rock colouring so cliffs look real.
    const slope = Math.abs(terrainHeight(x + 1, z) - h) + Math.abs(terrainHeight(x, z + 1) - h);
    if (slope > 1.1 && h > 3) col.lerp(rock, clamp((slope - 1.1) * 0.55, 0, 0.75));
    col.offsetHSL(0, 0, jitter);
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.94,
    metalness: 0,
    map: makeGroundTexture(),
    flatShading: false,
  });
  const mesh = new THREE.Mesh(geo, material);
  mesh.receiveShadow = true;
  mesh.castShadow = quality !== 'low';
  mesh.name = 'terrain';
  return mesh;
}

/* ------------------------------------------------------------------ */
/* Water                                                              */
/* ------------------------------------------------------------------ */

function makeLakeMesh(quality) {
  const geo = new THREE.CircleGeometry(LAKE_RADIUS + 2.5, quality === 'low' ? 48 : 96);
  geo.rotateX(-Math.PI / 2);
  // Squash the circle into an oval that matches terrainHeight's ellipse.
  geo.scale(1.12, 1, 0.92);

  const normalMap = makeWaterNormalTexture();
  const material = new THREE.MeshStandardMaterial({
    color: '#2f7fa3',
    roughness: 0.14,
    metalness: 0.32,
    transparent: true,
    opacity: 0.9,
    normalMap,
    normalScale: new THREE.Vector2(0.32, 0.32),
    envMapIntensity: 0.6,
  });
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.set(LAKE_CENTER.x, 0, LAKE_CENTER.y);
  mesh.receiveShadow = true;
  mesh.name = 'lake';
  mesh.userData.normalMap = normalMap;
  return mesh;
}

function makeRiverMesh(quality) {
  const points = riverPath();
  const curve = new THREE.CatmullRomCurve3(points);

  // Build a flat ribbon lying on the ground: sample the curve, offset
  // sideways by the half-width, and make a triangle strip.
  const segments = quality === 'low' ? 50 : 110;
  const halfWidth = 1.25;
  const positions = [];
  const uvs = [];
  const up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t).setY(0).normalize();
    const side = new THREE.Vector3().crossVectors(up, tangent).normalize();
    // The river widens as it approaches the lake.
    const w = halfWidth * (0.55 + t * 0.85);
    const left = p.clone().addScaledVector(side, w);
    const right = p.clone().addScaledVector(side, -w);
    left.y = 0.09;
    right.y = 0.09;
    positions.push(left.x, left.y, left.z, right.x, right.y, right.z);
    uvs.push(0, t * 12, 1, t * 12);
  }
  const indices = [];
  for (let i = 0; i < segments; i++) {
    const a = i * 2;
    indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  const material = new THREE.MeshStandardMaterial({
    color: '#3d88a6',
    roughness: 0.18,
    metalness: 0.3,
    transparent: true,
    opacity: 0.93,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.receiveShadow = true;
  mesh.name = 'river';
  return { mesh, curve };
}

/** A second inset lake for the cutaway view. */
function makeCutawayPond() {
  const geo = new THREE.PlaneGeometry(9, 7, 1, 1);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshStandardMaterial({ color: '#77503a', roughness: 1 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  return mesh;
}

/* ------------------------------------------------------------------ */
/* Vegetation                                                         */
/* ------------------------------------------------------------------ */

function coneTree(scale, rand) {
  const group = new THREE.Group();
  const trunkH = 1.1 * scale;
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11 * scale, 0.16 * scale, trunkH, 6),
    new THREE.MeshStandardMaterial({ color: '#6b4c35', roughness: 0.95 })
  );
  trunk.position.y = trunkH / 2;
  group.add(trunk);

  const green = new THREE.Color().setHSL(0.27 + rand() * 0.06, 0.34 + rand() * 0.12, 0.25 + rand() * 0.08);
  const leafMat = new THREE.MeshStandardMaterial({ color: green, roughness: 0.88, flatShading: true });
  const tiers = 3;
  for (let i = 0; i < tiers; i++) {
    const t = i / tiers;
    const r = (0.95 - t * 0.5) * scale;
    const h = (1.5 - t * 0.3) * scale;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), leafMat);
    cone.position.y = trunkH + i * 0.72 * scale + h * 0.28;
    cone.castShadow = true;
    group.add(cone);
  }
  group.userData.isTree = true;
  return group;
}

function roundTree(scale, rand) {
  const group = new THREE.Group();
  const trunkH = 0.9 * scale;
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13 * scale, 0.19 * scale, trunkH, 6),
    new THREE.MeshStandardMaterial({ color: '#71523a', roughness: 0.95 })
  );
  trunk.position.y = trunkH / 2;
  group.add(trunk);
  const green = new THREE.Color().setHSL(0.24 + rand() * 0.06, 0.36 + rand() * 0.1, 0.28 + rand() * 0.1);
  const crown = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.95 * scale, 0),
    new THREE.MeshStandardMaterial({ color: green, roughness: 0.86, flatShading: true })
  );
  crown.position.y = trunkH + 0.7 * scale;
  crown.castShadow = true;
  group.add(crown);
  group.userData.isTree = true;
  return group;
}

/**
 * Scatter trees over the landscape using an InstancedMesh per tree type
 * so hundreds of trees cost only a few draw calls.
 */
function buildForest(quality) {
  const rand = makeRandom(9911);
  const count = quality === 'low' ? 110 : 230;
  const group = new THREE.Group();
  group.name = 'forest';

  // One geometry for conifer canopies and one for round canopies.
  const coneGeo = new THREE.ConeGeometry(0.85, 2.3, 6);
  const trunkGeo = new THREE.CylinderGeometry(0.1, 0.15, 1, 5);
  const ballGeo = new THREE.IcosahedronGeometry(0.95, 0);

  const coneMat = new THREE.MeshStandardMaterial({ color: '#2f5c3a', roughness: 0.9, flatShading: true });
  const ballMat = new THREE.MeshStandardMaterial({ color: '#3b6b40', roughness: 0.88, flatShading: true });
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#63482f', roughness: 0.95 });

  const conesA = new THREE.InstancedMesh(coneGeo, coneMat, count);
  const ballsA = new THREE.InstancedMesh(ballGeo, ballMat, count);
  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, count * 2);

  let coneCount = 0;
  let ballCount = 0;
  let trunkCount = 0;
  let attempts = 0;
  const matrix = new THREE.Matrix4();
  const quat = new THREE.Quaternion();
  const pos = new THREE.Vector3();
  const scaleV = new THREE.Vector3();

  while (coneCount + ballCount < count && attempts < count * 40) {
    attempts++;
    // Place trees in a band around the lake, away from the beach and summit.
    const angle = rand() * Math.PI * 2;
    const radius = 17 + rand() * 26;
    const x = Math.cos(angle) * radius + LAKE_CENTER.x * 0.4;
    const z = Math.sin(angle) * radius * 0.9 + 4;
    const h = terrainHeight(x, z);
    if (h < 0.35 || h > 9.5) continue;
    if (Math.hypot(x - 15, z - 25) < 9) continue; // keep the village clear
    if (Math.hypot(x + 6, 4) < 7) continue; // keep the river mouth clear
    // Keep the cutaway corner clear too.
    if (x > 20 && z > 18) continue;

    const s = 0.7 + rand() * 0.85;
    quat.setFromEuler(new THREE.Euler((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08));
    const isCone = rand() > 0.42;

    if (isCone) {
      pos.set(x, h + 1.35 * s, z);
      scaleV.set(s, s, s);
      matrix.compose(pos, quat, scaleV);
      conesA.setMatrixAt(coneCount++, matrix);
    } else {
      pos.set(x, h + 1.55 * s, z);
      scaleV.set(s * 1.15, s * 1.1, s * 1.15);
      matrix.compose(pos, quat, scaleV);
      ballsA.setMatrixAt(ballCount++, matrix);
    }
    pos.set(x, h + 0.55 * s, z);
    scaleV.set(s, s * 1.2, s);
    matrix.compose(pos, quat, scaleV);
    trunks.setMatrixAt(trunkCount++, matrix);
  }

  conesA.count = coneCount;
  ballsA.count = ballCount;
  trunks.count = trunkCount;
  conesA.castShadow = true;
  ballsA.castShadow = true;
  conesA.instanceMatrix.needsUpdate = true;
  ballsA.instanceMatrix.needsUpdate = true;
  trunks.instanceMatrix.needsUpdate = true;

  group.add(conesA, ballsA, trunks);
  group.userData.treeMeshes = [conesA, ballsA, trunks];
  group.userData.count = coneCount + ballCount;
  return group;
}

/** Small grass tufts near the shore for detail. */
function buildShrubs(quality) {
  const rand = makeRandom(3311);
  const count = quality === 'low' ? 60 : 150;
  const geo = new THREE.IcosahedronGeometry(0.32, 0);
  const mat = new THREE.MeshStandardMaterial({ color: '#6b9455', roughness: 0.95, flatShading: true });
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const p = new THREE.Vector3();
  const sc = new THREE.Vector3();
  let n = 0;
  let tries = 0;
  while (n < count && tries < count * 20) {
    tries++;
    const a = rand() * Math.PI * 2;
    const r = 14 + rand() * 30;
    const x = Math.cos(a) * r + LAKE_CENTER.x * 0.5;
    const z = Math.sin(a) * r * 0.95 + 6;
    const h = terrainHeight(x, z);
    if (h < 0.2 || h > 4.5) continue;
    if (x > 20 && z > 18) continue;
    const s = 0.6 + rand() * 1.1;
    q.setFromEuler(new THREE.Euler(0, rand() * 6.28, 0));
    p.set(x, h + 0.12 * s, z);
    sc.set(s, s * (0.6 + rand() * 0.5), s);
    m.compose(p, q, sc);
    mesh.setMatrixAt(n++, m);
  }
  mesh.count = n;
  mesh.castShadow = false;
  return mesh;
}

/* ------------------------------------------------------------------ */
/* Village                                                            */
/* ------------------------------------------------------------------ */

function makeHouse(rand, index) {
  const g = new THREE.Group();
  const w = 1.5 + rand() * 0.6;
  const d = 1.3 + rand() * 0.5;
  const h = 1.05 + rand() * 0.35;

  const wallColors = ['#efe4d0', '#f2ddc4', '#e9d9bf', '#f6ecd9'];
  const wall = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshStandardMaterial({ color: wallColors[index % wallColors.length], roughness: 0.9 })
  );
  wall.position.y = h / 2;
  wall.castShadow = true;
  wall.receiveShadow = true;
  g.add(wall);

  const roofColor = index % 2 === 0 ? '#a9503c' : '#8b4a3a';
  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(Math.hypot(w, d) * 0.62, 0.85, 4),
    new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.82, flatShading: true })
  );
  roof.position.y = h + 0.42;
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  g.add(roof);

  // A door and a small window, so houses read as buildings.
  const door = new THREE.Mesh(
    new THREE.PlaneGeometry(0.3, 0.5),
    new THREE.MeshStandardMaterial({ color: '#7a5232', roughness: 0.85 })
  );
  door.position.set(0, 0.25, d / 2 + 0.01);
  g.add(door);

  const win = new THREE.Mesh(
    new THREE.PlaneGeometry(0.26, 0.26),
    new THREE.MeshStandardMaterial({ color: '#ffe9ad', emissive: '#f6c96a', emissiveIntensity: 0.35, roughness: 0.4 })
  );
  win.position.set(w * 0.28, h * 0.62, d / 2 + 0.01);
  g.add(win);

  return g;
}

function buildVillage() {
  const g = new THREE.Group();
  g.name = 'village';
  const rand = makeRandom(5501);
  const cx = 15;
  const cz = 25;
  const spots = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.4;
    const r = 2.6 + rand() * 2.4;
    spots.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r * 0.8]);
  }
  spots.forEach(([x, z], i) => {
    const house = makeHouse(rand, i);
    house.position.set(x, terrainHeight(x, z) - 0.05, z);
    house.rotation.y = rand() * Math.PI * 2;
    g.add(house);
  });
  return g;
}

/* ------------------------------------------------------------------ */
/* The underground cutaway                                            */
/* ------------------------------------------------------------------ */

/**
 * A "slice" of ground in the south-east corner showing soil layers,
 * water table and the wells/rocks that make infiltration readable.
 * The side faces are textured to show strata.
 */
function buildCutaway(quality) {
  const group = new THREE.Group();
  group.name = 'cutaway';

  const W = CUTAWAY.w;
  const D = CUTAWAY.d;
  const originX = CUTAWAY.x;
  const originZ = CUTAWAY.z;
  // The block sits fully above the meadow, like a museum model of the
  // ground, so every layer can be seen from the side.
  const topY = 4.9;

  /* ------------------------------------------------------------------
     The cutaway is built from stacked, colour-coded layers — exactly
     like a textbook cross-section. Each layer is a simple box, so it is
     easy for students to read and easy for the code to change:

       grass      0.5   green
       root zone  1.1   dark brown (plants drink here)
       dry soil   2.4   tan
       aquifer    2.4   blue (its height follows the groundwater store)
       bedrock    3.0   grey
     ------------------------------------------------------------------ */

  const layerDefs = [
    { key: 'grass', h: 0.45, color: '#83b267', map: 'ground' },
    { key: 'roots', h: 0.85, color: '#6b4a30' },
    { key: 'soil', h: 1.05, color: '#a67d51' },
    { key: 'aquifer', h: 1.45, color: '#3f8fbe', transparent: true, opacity: 0.66 },
    { key: 'bedrock', h: 1.0, color: '#8f8b80' },
  ];

  const layers = {};
  let y = topY;
  for (const def of layerDefs) {
    let mat;
    if (def.map === 'ground') {
      const tex = makeGroundTexture();
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(3, 2);
      mat = new THREE.MeshStandardMaterial({ color: def.color, map: tex, roughness: 0.93 });
    } else {
      mat = new THREE.MeshStandardMaterial({
        color: def.color,
        roughness: def.key === 'aquifer' ? 0.28 : 0.95,
        metalness: def.key === 'aquifer' ? 0.25 : 0,
        transparent: !!def.transparent,
        opacity: def.opacity ?? 1,
        flatShading: def.key === 'bedrock',
      });
    }
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(W, def.h, D), mat);
    mesh.position.set(originX, y - def.h / 2, originZ);
    mesh.castShadow = def.key !== 'aquifer';
    mesh.receiveShadow = true;
    group.add(mesh);
    layers[def.key] = { mesh, h: def.h, y: y - def.h / 2, top: y };
    y -= def.h;
  }

  // Give the bedrock a little texture so it does not look like flat paint.
  const rockScatter = makeRandom(8821);
  const rockMat = new THREE.MeshStandardMaterial({ color: '#a19c90', roughness: 1, flatShading: true });
  for (let i = 0; i < 9; i++) {
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32 + rockScatter() * 0.4, 0), rockMat);
    const bx = originX - W / 2 + 1.6 + rockScatter() * (W - 3.2);
    const bz = originZ - D / 2 + 1 + rockScatter() * (D - 2);
    rock.position.set(bx, layers.bedrock.y + (rockScatter() - 0.5) * 1.4, bz);
    rock.rotation.set(rockScatter() * 3, rockScatter() * 3, rockScatter() * 3);
    group.add(rock);
  }

  // Root lines in the root zone.
  const rootMat = new THREE.LineBasicMaterial({ color: '#d9c6a3', transparent: true, opacity: 0.55 });
  for (let i = 0; i < 12; i++) {
    const x = originX - W / 2 + 1.2 + rockScatter() * (W - 2.4);
    const z = originZ + (rockScatter() - 0.5) * (D - 2);
    const pts = [];
    for (let j = 0; j < 5; j++) {
      pts.push(new THREE.Vector3(x + (rockScatter() - 0.5) * 0.6, layers.roots.top - 0.1 - j * 0.2, z));
    }
    group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), rootMat));
  }

  // Two wells with visible shafts that reach the aquifer.
  const casingMat = new THREE.MeshStandardMaterial({ color: '#cfc6b4', roughness: 0.85 });
  const shaftMat = new THREE.MeshStandardMaterial({ color: '#4f93bd', roughness: 0.25, metalness: 0.2 });
  for (let i = 0; i < 2; i++) {
    const wx = originX + 3.2 + i * 4.6;
    const wz = originZ - 1.4;
    const casing = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.5, 12), casingMat);
    casing.position.set(wx, topY + 0.25, wz);
    casing.castShadow = true;
    group.add(casing);
    // The shaft shows how far down the water is.
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, layers.aquifer.h * 0.9, 8), shaftMat);
    shaft.position.set(wx, layers.aquifer.y, wz);
    group.add(shaft);
  }

  group.userData.layers = layers;
  group.userData.bounds = {
    x: originX, z: originZ, w: W, d: D, topY,
    bottom: layers.bedrock.y - layers.bedrock.h / 2,
  };
  return group;
}

/** Layered soil/rock strata used on the sides of the cutaway block. */
function makeStrataTexture(quality) {
  const size = 256;
  const c = makeCanvas(size);
  const ctx = c.getContext('2d');
  const rand = makeRandom(1234);
  const bands = [
    ['#7a5a3c', 0.0],
    ['#8a6844', 0.14],
    ['#9a7a52', 0.27],
    ['#a98c62', 0.4],
    ['#8c7a5c', 0.55],
    ['#9c9483', 0.7],
    ['#ada69a', 0.85],
  ];
  for (let i = 0; i < bands.length; i++) {
    const [color, start] = bands[i];
    const end = i + 1 < bands.length ? bands[i + 1][1] : 1;
    ctx.fillStyle = color;
    ctx.fillRect(0, size * start, size, size * (end - start) + 1);
  }
  // Grain speckle
  for (let i = 0; i < 1600; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = rand() * 1.8;
    ctx.fillStyle = `rgba(${rand() > 0.5 ? '255,255,255' : '0,0,0'},${0.03 + rand() * 0.06})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Pebbles
  const pebbles = quality === 'low' ? 40 : 90;
  for (let i = 0; i < pebbles; i++) {
    ctx.fillStyle = `rgba(${150 + rand() * 40},${135 + rand() * 40},${110 + rand() * 40},0.5)`;
    ctx.beginPath();
    ctx.ellipse(rand() * size, rand() * size, 1.5 + rand() * 3, 1 + rand() * 2, rand() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Dark crumbly soil seen from above inside the cutaway. */
function makeTopsoilTexture() {
  const size = 256;
  const c = makeCanvas(size);
  const ctx = c.getContext('2d');
  const rand = makeRandom(3303);
  ctx.fillStyle = '#5d4029';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 900; i++) {
    const shade = 60 + rand() * 90;
    ctx.fillStyle = `rgba(${shade + 30},${shade},${shade * 0.72},${0.25 + rand() * 0.5})`;
    ctx.beginPath();
    ctx.arc(rand() * size, rand() * size, 1 + rand() * 5, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeRockTexture() {
  const size = 256;
  const c = makeCanvas(size);
  const ctx = c.getContext('2d');
  const rand = makeRandom(997);
  ctx.fillStyle = '#8b8779';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 500; i++) {
    ctx.fillStyle = `rgba(${60 + rand() * 90},${60 + rand() * 85},${55 + rand() * 80},${0.12 + rand() * 0.22})`;
    ctx.beginPath();
    ctx.arc(rand() * size, rand() * size, 2 + rand() * 12, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ------------------------------------------------------------------ */
/* Public builder                                                     */
/* ------------------------------------------------------------------ */

export function buildLandscape(scene, quality = 'high') {
  const root = new THREE.Group();
  root.name = 'landscape';

  const terrain = buildTerrain(quality);
  root.add(terrain);

  const lake = makeLakeMesh(quality);
  root.add(lake);

  const { mesh: river, curve: riverCurve } = makeRiverMesh(quality);
  root.add(river);

  const forest = buildForest(quality);
  root.add(forest);

  const shrubs = buildShrubs(quality);
  root.add(shrubs);

  const village = buildVillage();
  root.add(village);

  const cutaway = buildCutaway(quality);
  root.add(cutaway);

  // A few decorative shore rocks.
  const rand = makeRandom(6006);
  const rockMat = new THREE.MeshStandardMaterial({ color: '#9a968a', roughness: 1, flatShading: true });
  for (let i = 0; i < 22; i++) {
    const a = rand() * Math.PI * 2;
    const r = LAKE_RADIUS * (0.98 + rand() * 0.22);
    const x = Math.cos(a) * r * 1.12 + LAKE_CENTER.x;
    const z = Math.sin(a) * r * 0.92 + LAKE_CENTER.y;
    const s = 0.35 + rand() * 0.9;
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), rockMat);
    rock.position.set(x, terrainHeight(x, z) + s * 0.3, z);
    rock.rotation.set(rand() * 3, rand() * 3, rand() * 3);
    rock.castShadow = true;
    rock.receiveShadow = true;
    root.add(rock);
  }

  // A wooden jetty reaching into the lake.
  const jetty = new THREE.Group();
  const plankMat = new THREE.MeshStandardMaterial({ color: '#8a6440', roughness: 0.95 });
  for (let i = 0; i < 8; i++) {
    const plank = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.1, 0.62), plankMat);
    plank.position.set(-9.5 + i * 0.2, 0.16, 1.5 + i * 0.72);
    plank.castShadow = true;
    jetty.add(plank);
  }
  for (let i = 0; i < 4; i++) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 1.1, 6), plankMat);
    post.position.set(i % 2 === 0 ? -10.3 : -8.9, -0.35, 1.6 + Math.floor(i / 2) * 4.6);
    jetty.add(post);
  }
  root.add(jetty);

  scene.add(root);

  return {
    root,
    terrain,
    lake,
    river,
    riverCurve,
    forest,
    village,
    cutaway,
    /** Reusable helpers for other modules */
    helpers: {
      terrainHeight,
      isLake,
    },
  };
}

/* Water surface is animated in the scene loop. This helper keeps the
   animation code together. */
export function animateWater(lake, elapsed, speedFactor = 1) {
  const mat = lake.material;
  if (!mat.normalMap) return;
  mat.normalMap.offset.x = elapsed * 0.018 * speedFactor;
  mat.normalMap.offset.y = elapsed * 0.011 * speedFactor;
}
