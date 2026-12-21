/* Island heightfield: an open horseshoe bay. Centre of the bay is (0, 8), open sea is +Z. */
import * as THREE from 'three';
import { rng } from './geo.js';

export const BAY_Z = 8, QUAY_R = 18, SIZE = 184;
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/* polar slot on the bay, angle measured from straight back (-Z), + is right */
export function slot(off, r) {
  const x = Math.sin(off) * r, z = BAY_Z - Math.cos(off) * r;
  return { x, z, ry: -off };
}
const pads = [];
export function addPad(x, z, r = 4.4) { const y = Math.max(1.25, raw(x, z)); pads.push({ x, z, r, y }); return y; }

function raw(x, z) {
  const ax = Math.abs(x), r = z <= BAY_Z ? Math.hypot(x, z - BAY_Z) : ax - (z - BAY_Z) * 0.2, e = r - 19;
  let h;
  if (e < 0) h = Math.max(-7.2, -0.2 + e * 0.31);
  else {
    const beach = ss(-1, 3, z) * (1 - ss(11, 16, z));                    // two pebble beaches
    const shelf = ss(0, 1 + beach * 6, e) * 1.45 - 0.2;
    const rise = Math.max(0, e - (z > 14 ? 1.2 : 6.6));
    h = shelf + 25 * (1 - Math.exp(-rise * 0.03 * (z > 14 ? 1.25 : 1)));
    const k = Math.min(1, rise / 7);
    h += k * (Math.sin(x * 0.09) * Math.cos(z * 0.09) * 2.4 + Math.sin(x * 0.21 + 1.3) * Math.sin(z * 0.17) * 1.1 + Math.sin(x * 0.47 + z * 0.39) * 0.35);
  }
  const mask = (1 - ss(56, 84, Math.hypot(x * 0.96, z + 4))) * (1 - ss(32, 58, z + Math.sin(ax * 0.35) * 3)); // it is an island
  if (e < 0) h -= ss(12, 48, z) * 5;                                       // the bay deepens toward the open sea
  return Math.max(-7.4, h * mask - 7.4 * (1 - mask));
}
export function height(x, z) {
  let h = raw(x, z);
  for (const p of pads) {
    const d = Math.hypot(x - p.x, z - p.z);
    if (d < p.r + 3.2) h += (p.y - h) * (1 - ss(p.r, p.r + 3.2, d));
  }
  return h;
}

export function buildTerrain(paths, seg) {
  const g = new THREE.PlaneGeometry(SIZE, SIZE, seg, seg); g.rotateX(-Math.PI / 2);
  const P = g.attributes.position, C = new Float32Array(P.count * 3), c = new THREE.Color(), r = rng(77);
  for (let i = 0; i < P.count; i++) P.setY(i, height(P.getX(i), P.getZ(i)));
  g.computeVertexNormals();
  const N = g.attributes.normal, K = (h) => new THREE.Color(h);
  const sand = K(0xe8d3a8), lime = K(0xc9b893), rock = K(0xb5a384), scrub = K(0x6c8038), forest = K(0x35552a), bed = K(0xb9d2b8), deep = K(0x2f6f7a), path = K(0xd6c39c);
  const rough = (x, z) => Math.sin(x * 0.7 + z * 0.31) * Math.cos(z * 0.62 - x * 0.2);
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i), steep = 1 - N.getY(i), v = rough(x, z);
    if (y < -0.15) c.copy(bed).lerp(deep, Math.min(1, -y / 6));
    else if (z > 0 && z < 15 && Math.abs(x) < 29 && y < 1.7) c.copy(sand);
    else if (y < 1.5) c.copy(lime);
    else {
      c.copy(scrub).lerp(forest, ss(2.5, 9, y + v * 1.6));
      c.lerp(rock, ss(0.16, 0.42, steep + v * 0.05));
      if (y < 3.2) c.lerp(lime, 1 - ss(1.4, 3.2, y));
    }
    for (const [ax, az, bx, bz] of paths) {
      const dx = bx - ax, dz = bz - az, t = Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
      const d = Math.hypot(x - ax - dx * t, z - az - dz * t); if (d < 1.7 && y > 0) c.lerp(path, 0.85 * (1 - ss(0.8, 1.7, d)));
    }
    const k = 0.94 + r() * 0.1; C[i * 3] = c.r * k; C[i * 3 + 1] = c.g * k; C[i * 3 + 2] = c.b * k;
  }
  g.setAttribute('color', new THREE.BufferAttribute(C, 3));
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true }));
  m.receiveShadow = true; m.matrixAutoUpdate = false; return m;
}

/* sea depth baked to a texture: real shallows and shoreline foam in the water shader */
export function depthTexture(n = 256) {
  const d = new Uint8Array(n * n * 4);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = (i / (n - 1) - 0.5) * SIZE, z = (j / (n - 1) - 0.5) * SIZE, h = height(x, z), k = (j * n + i) * 4;
    d[k] = d[k + 1] = d[k + 2] = Math.max(0, Math.min(255, ((h + 7.5) / 9) * 255)); d[k + 3] = 255;
  }
  const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}
