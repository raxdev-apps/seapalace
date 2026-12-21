/* Village: houses, Riva, piers, lanterns and per-business props. */
import * as THREE from 'three';
import { Bag, V, M, ID, rng, stoneTex, roofTex, paveTex, glowTex } from './geo.js';
import { slot, addPad, height, QUAY_R, BAY_Z } from './terrain.js';

const FRONT = 24.1;
export const SITES = {
  konoba: { ...slot(-0.66, FRONT), w: 6.2, h: 3.3, d: 4, y: 1.35, awning: [0xc8553d, 0xf4ead8], shutter: 0x3f7a63, roof: 0xc4613f },
  bikes: { ...slot(-0.34, FRONT), w: 4.8, h: 3.0, d: 3.6, y: 1.35, awning: [0x2f7fa8, 0xf4ead8], shutter: 0x3f7391, roof: 0xb9573a },
  bakery: { ...slot(-0.03, FRONT), w: 4.8, h: 3.2, d: 3.6, y: 1.35, shutter: 0x9a6a42, roof: 0xc96a45 },
  boats: { ...slot(0.62, FRONT), w: 4.6, h: 2.9, d: 3.6, y: 1.35, shutter: 0x365f9a, roof: 0xb9573a },
  workshop: { ...slot(-0.17, 32.5), w: 6, h: 3.3, d: 4.4, shutter: 0x6b5140, roof: 0x9c4d35, wall: 0xf0d9b2 },
  apartments: { ...slot(0.27, 33), w: 6, h: 5.6, d: 4.2, shutter: 0x3f7a63, roof: 0xc4613f, floors: 2, wall: 0xffeccb }
};
const FILL = [ // quiet houses that make it a village
  [-1.0, 24.4, 4.4, 4.6, 3.6, 2], [0.3, 24.2, 4.6, 5, 3.6, 2], [0.96, 24.4, 4.8, 3.1, 3.6, 1], [-0.42, 32, 4.4, 3.4, 3.6, 1], [0.52, 32.6, 4.6, 4.8, 3.6, 2],
  [-0.9, 32.5, 4.6, 3.3, 3.8, 1], [0.04, 41, 5, 3.4, 4, 1], [0.8, 34, 4.4, 3.2, 3.6, 1], [-0.3, 41.5, 4.6, 4.8, 3.8, 2], [0.36, 42, 4.4, 3.2, 3.6, 1]
];
const PAL = { wall: [0xfbe9c9, 0xf3ddb8, 0xffefd4, 0xeed6ae], roof: [0xc4613f, 0xb9573a, 0xcd7049, 0xa9502f], shut: [0x3f7a63, 0x3f7391, 0x8d5f3e, 0x5b7f4a] };

for (const k of ['workshop', 'apartments']) SITES[k].y = addPad(SITES[k].x, SITES[k].z, 5);
const fill = FILL.map(([o, r, w, h, d, f], i) => { const s = slot(o, r); return { ...s, w, h, d, floors: f, y: r < 26 ? 1.35 : addPad(s.x, s.z, 4.2), wall: PAL.wall[i % 4], roof: PAL.roof[(i * 3) % 4], shutter: PAL.shut[(i * 7 + 1) % 4], quiet: 1 }; });
const church = { ...slot(-0.62, 38) }; church.y = addPad(church.x, church.z, 5.2);
export const PADS = [...Object.values(SITES), ...fill, church].map((s) => [s.x, s.z, 5.2]);
const riv = (o) => { const s = slot(o, 24.5); return [s.x, s.z]; };
const link = (a, b) => [a[0], a[1], b.x, b.z];
export const PATHS = [link(riv(-0.18), SITES.workshop), link(riv(0.14), SITES.apartments), link(riv(-0.5), fill[3]), link(riv(0.47), fill[4]), link(riv(-0.84), fill[5]), link(riv(0.8), fill[7]),
  [fill[3].x, fill[3].z, church.x, church.z], [SITES.workshop.x, SITES.workshop.z, fill[6].x, fill[6].z], [fill[6].x, fill[6].z, fill[8].x, fill[8].z], [SITES.apartments.x, SITES.apartments.z, fill[9].x, fill[9].z]];

const LIME = 0xe9dfcd, DARK = 0x2a2420, WOOD = 0x8b6243;

function roofGable(B, w, h, d, y, m, color, over = 0.32) {
  const W = w / 2 + over, D = d / 2 + over, H = d * 0.34 + 0.35, t = 0.14, y0 = y - over * (H / (d / 2 + over));
  // two slopes along x, ridge on x axis
  B.roof.quad(V(-W, y0, D), V(W, y0, D), V(W, y + H, 0), V(-W, y + H, 0), m, color, 1.6, 0.86, 1.04);
  B.roof.quad(V(W, y0, -D), V(-W, y0, -D), V(-W, y + H, 0), V(W, y + H, 0), m, color, 1.6, 0.86, 1.04);
  B.misc.box(2 * W, t, 0.1, 0, y0 - t, D - 0.05, m, 0x9a4a31); B.misc.box(2 * W, t, 0.1, 0, y0 - t, -D + 0.05, m, 0x9a4a31);
  B.misc.box(2 * W, 0.13, 0.26, 0, y + H - 0.07, 0, m, 0xd98a62);
  for (const s of [1, -1]) B.wall.tri(V(s * w / 2, y, s * d / 2), V(s * w / 2, y, -s * d / 2), V(s * w / 2, y + H * 0.93, 0), m, B.wc, 2, 0.98);
  return H;
}
function windowAt(B, x, y, z, ry, m, shutter, r, small) {
  const L = new THREE.Matrix4().multiplyMatrices(m, M(x, y, z, ry)), w = small ? 0.5 : 0.66, h = small ? 0.62 : 0.95, k = 0.55 + r() * 0.6;
  B.misc.box(w + 0.24, 0.13, 0.16, 0, -h / 2 - 0.13, 0.05, L, LIME); B.misc.box(w + 0.24, 0.12, 0.12, 0, h / 2, 0.04, L, LIME);
  B.glow.quad(V(-w / 2, -h / 2, 0.03), V(w / 2, -h / 2, 0.03), V(w / 2, h / 2, 0.03), V(-w / 2, h / 2, 0.03), L, 0xffffff, 2, k, k * 0.9);
  B.misc.box(0.05, h, 0.04, 0, -h / 2, 0.04, L, 0xe9e2d4);
  if (!small) for (const s of [-1, 1]) B.misc.box(0.3, h + 0.04, 0.07, s * (w / 2 + 0.2), -h / 2 - 0.02, 0.05, L, shutter, 0.85);
}
function house(B, s, r) {
  const m = M(s.x, s.y, s.z, s.ry), { w, h, d } = s, fl = s.floors || 1, fh = h / fl;
  B.wc = s.wall || 0xfae7c6;
  B.wall.box(w, h, d, 0, 0, 0, m, B.wc, 0.8, 2.4);
  B.misc.box(w + 0.5, 3.2, d + 0.5, 0, -3.15, 0, m, 0xd8c59f, 0.8);                      // plinth
  for (const sx of [-1, 1]) B.misc.box(0.24, h, 0.24, sx * (w / 2 - 0.08), 0, d / 2 - 0.08, m, LIME, 0.86); // corner stones
  const H = roofGable(B, w, h, d, h, m, s.roof || 0xc4613f);
  const n = Math.max(2, Math.round(w / 1.75));
  for (let f = 0; f < fl; f++) for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * (w / n), door = f === 0 && i === (n >> 1);
    if (door) {
      B.misc.box(1.2, 2.02, 0.12, x, 0, d / 2 + 0.02, m, LIME); B.misc.box(0.92, 1.86, 0.16, x, 0, d / 2 + 0.04, m, s.shutter, 0.75);
    } else windowAt(B, x, f * fh + fh * 0.58, d / 2, 0, m, s.shutter, r);
  }
  for (const sx of [-1, 1]) for (let f = 0; f < fl; f++) windowAt(B, sx * w / 2, f * fh + fh * 0.6, 0, sx * Math.PI / 2, m, s.shutter, r, true);
  B.wall.box(0.55, 1.2, 0.55, w * 0.28, h + H * 0.42, -d * 0.16, m, 0xe6dac6); B.misc.box(0.75, 0.12, 0.75, w * 0.28, h + H * 0.42 + 1.2, -d * 0.16, m, 0xa9502f);
}
function ringTop(B, r0, r1, y, a0, a1, n, color, m = ID) {
  for (let i = 0; i < n; i++) {
    const p = slot(a0 + (a1 - a0) * i / n, 1), q = slot(a0 + (a1 - a0) * (i + 1) / n, 1), P = (s, r, yy) => V(s.x * r, yy, BAY_Z + (s.z - BAY_Z) * r);
    B.quad(P(p, r0, y), P(q, r0, y), P(q, r1, y), P(p, r1, y), m, color, 1.9);
  }
}

export function buildVillage(scene) {
  const r = rng(9), B = { wall: new Bag(), roof: new Bag(), misc: new Bag(), glow: new Bag(), pave: new Bag(), wc: 0 };
  Object.values(SITES).forEach((s) => house(B, s, r)); fill.forEach((s) => house(B, s, r));

  // church with a tall campanile: the landmark
  { const m = M(church.x, church.y, church.z, church.ry); B.wc = 0xffeed0;
    B.wall.box(4.6, 4.4, 7, 0, 0, 0, m, B.wc, 0.82, 2.4); const mr = new THREE.Matrix4().multiplyMatrices(m, M(0, 0, 0, Math.PI / 2)); roofGable(B, 7, 4.4, 4.6, 4.4, mr, 0xc4613f, 0.25);
    B.misc.box(1.5, 2.5, 0.14, 0, 0, 3.5, m, LIME); B.misc.box(1.15, 2.3, 0.18, 0, 0, 3.52, m, 0x6b4a33, 0.7);
    const g = new THREE.CircleGeometry(0.55, 14); B.glow.add(g, new THREE.Matrix4().multiplyMatrices(m, M(0, 3.7, 3.54)), 0xffffff);
    B.wall.box(2.1, 10.4, 2.1, 3.5, 0, 1.6, m, B.wc, 0.8, 2.4); B.misc.box(2.5, 0.2, 2.5, 3.5, 7.7, 1.6, m, LIME); B.misc.box(2.5, 0.22, 2.5, 3.5, 10.4, 1.6, m, LIME);
    for (const [dx, dz] of [[0, 1.06], [0, -1.06], [1.06, 0], [-1.06, 0]]) B.misc.box(dx ? 0.06 : 0.9, 1.7, dx ? 0.9 : 0.06, 3.5 + dx, 8.2, 1.6 + dz, m, 0x4a4038);
    const cone = new THREE.ConeGeometry(1.75, 2.3, 4); cone.rotateY(Math.PI / 4); B.roof.add(cone, new THREE.Matrix4().multiplyMatrices(m, M(3.5, 11.75, 1.6)), 0xc4613f);
    B.misc.box(0.07, 1, 0.07, 3.5, 12.8, 1.6, m, DARK); B.misc.box(0.5, 0.07, 0.07, 3.5, 13.4, 1.6, m, DARK);
  }

  // Riva: paved crescent with a dressed-stone edge
  const A = 1.32, top = 1.35;
  ringTop(B.pave, QUAY_R + 0.45, 26.6, top, -A, A, 44, 0xe9d3a8);
  ringTop(B.misc, QUAY_R - 0.1, QUAY_R + 0.45, top + 0.07, -A, A, 44, 0xfbf3e4);
  for (let i = 0; i < 44; i++) { // quay wall facing the water
    const p = slot(-A + 2 * A * i / 44, QUAY_R - 0.1), q = slot(-A + 2 * A * (i + 1) / 44, QUAY_R - 0.1);
    B.wall.quad(V(q.x, -3, q.z), V(p.x, -3, p.z), V(p.x, top + 0.07, p.z), V(q.x, top + 0.07, q.z), ID, 0xdcc79e, 2.2, 0.55, 1);
    B.wall.quad(V(p.x, -3, p.z), V(q.x, -3, q.z), V(q.x, top + 0.07, q.z), V(p.x, top + 0.07, p.z), ID, 0xdcc79e, 2.2, 0.55, 1);
  }
  for (const s of [-1, 1]) { const e = slot(s * A, 22.2); B.wall.box(0.5, 4.3, 8.7, 0, -2.9, 0, M(e.x, 0, e.z, e.ry), 0xdcc79e); }
  // main pier (ferry) and the small jetty by the Konoba
  B.wall.box(2.8, 4.2, 14, 9.2, -3, -1.6, ID, 0xe2cfa8, 0.55, 2.2); B.pave.box(2.8, 0.06, 14, 9.2, 1.2, -1.6, ID, 0xe9d3a8);
  B.misc.box(2.2, 0.18, 5, 9.2, 0.95, 7.8, ID, 0xa97d57); for (const z of [5.8, 7.8, 9.8]) for (const x of [8.3, 10.1]) B.misc.box(0.22, 4.4, 0.22, x, -2.9, z, ID, 0x6d4c33);
  B.wall.box(2, 4.1, 8, -8.6, -3, -4.2, ID, 0xe2cfa8, 0.55, 2.2); B.pave.box(2, 0.05, 8, -8.6, 1.1, -4.2, ID, 0xe9d3a8);
  for (const z of [-6, -3, 0, 3, 6]) B.misc.box(0.24, 0.5, 0.24, 10.35, 1.25, z, ID, 0x3b3f45);
  for (const z of [-6, -3, -0.8]) B.misc.box(0.2, 0.42, 0.2, -7.8, 1.15, z, ID, 0x3b3f45);
  // boatyard hoist at the Workshop, planters along the Riva, stone benches
  { const s = SITES.workshop, m = M(s.x, s.y, s.z, s.ry); B.misc.box(0.26, 3.4, 0.26, 4.1, 0, 1.4, m, 0x7c5334); B.misc.box(2.6, 0.2, 0.2, 3.3, 3.2, 1.4, m, 0x7c5334); B.misc.box(0.05, 1.5, 0.05, 2.3, 1.7, 1.4, m, DARK);
    for (let i = 0; i < 4; i++) B.misc.box(0.7, 0.5, 0.6, -3.8 + (i % 2) * 0.75, (i >> 1) * 0.5, 2.6, m, [0xa97d57, 0x8b6243, 0xb58a60][i % 3], 0.8); }
  for (let i = 0; i < 9; i++) { const s = slot(-1.16 + i * 0.29, 21.6); if (Math.abs(i - 1.7) < 0.8) continue; const m = M(s.x, top, s.z, s.ry); B.misc.box(1, 0.5, 0.5, 0, 0, 0, m, 0xc9764f, 0.75); B.misc.add(new THREE.IcosahedronGeometry(0.42, 1), new THREE.Matrix4().multiplyMatrices(m, M(-0.2, 0.7, 0)), 0x6f8f4a); B.misc.add(new THREE.IcosahedronGeometry(0.36, 1), new THREE.Matrix4().multiplyMatrices(m, M(0.25, 0.68, 0)), i % 2 ? 0xc2548a : 0x7d9b52); }

  // lanterns
  const halo = [], disc = new Bag();
  const lamp = (x, y, z, pole = true) => {
    if (pole) { B.misc.box(0.11, 2.5, 0.11, x, y, z, ID, 0x35393d); B.misc.box(0.3, 0.08, 0.3, x, y + 2.92, z, ID, 0x35393d); B.glow.box(0.2, 0.36, 0.2, x, y + 2.54, z, ID, 0xffffff, 1.3); }
    halo.push([x, y + (pole ? 2.7 : 0), z, pole ? 2.4 : 0.8]);
    if (pole) disc.quad(V(x - 3.4, y + 0.09, z + 3.4), V(x + 3.4, y + 0.09, z + 3.4), V(x + 3.4, y + 0.09, z - 3.4), V(x - 3.4, y + 0.09, z - 3.4), ID, 0xffffff, 6.8);
  };
  for (let i = 0; i < 10; i++) { const s = slot(-1.2 + i * 0.267, 18.75); lamp(s.x, top, s.z); }
  lamp(9.2, 1.13, 9.9); lamp(-8.6, 1.15, -0.6); lamp(8.1, 1.25, 2);

  const tex = { stone: stoneTex(), roof: roofTex(), pave: paveTex(), glow: glowTex() }, L = (map) => new THREE.MeshLambertMaterial({ vertexColors: true, map: map || null });
  const mats = { misc: L(), glow: new THREE.MeshBasicMaterial({ vertexColors: true, color: 0x33424d }), halo: new THREE.PointsMaterial({ map: tex.glow, color: 0xff9030, size: 2.6, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }), disc: new THREE.MeshBasicMaterial({ map: tex.glow, color: 0xff7d22, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }) };
  scene.add(B.wall.mesh(L(tex.stone)), B.roof.mesh(L(tex.roof)), B.misc.mesh(mats.misc), B.pave.mesh(L(tex.pave), false), B.glow.mesh(mats.glow, false, false));
  const discs = disc.mesh(mats.disc, false, false); discs.renderOrder = 2; scene.add(discs);

  // ---- per-business parts that change with the game ----
  const parts = {};
  for (const id of ['konoba', 'bikes', 'workshop']) {
    const s = SITES[id], g = new THREE.Group(); g.position.set(s.x, s.y, s.z); g.rotation.y = s.ry; scene.add(g);
    const p = (parts[id] = { group: g });
    if (s.awning) {
      const b = new Bag(), n = 9, W = s.w * 0.94; for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * (W / n); b.box(W / n, 0.07, 1.75, x, 0, 0.87, ID, s.awning[i % 2]); b.box(W / n, 0.26, 0.05, x, -0.2, 1.73, ID, s.awning[i % 2]); }
      p.awning = b.mesh(mats.misc); p.awning.matrixAutoUpdate = true; p.awning.position.set(0, 2.45, s.d / 2 + 0.04); p.awning.rotation.x = 0.26; g.add(p.awning);
    }
    // annex from level 3
    { const b = { wall: new Bag(), roof: new Bag(), misc: new Bag(), glow: new Bag(), wc: 0 }, dx = id === 'workshop' ? -s.w / 2 - 1.5 : s.w / 2 - 1.1;
      if (id === 'workshop') house(b, { x: dx, y: 0, z: -0.4, ry: 0, w: 3, h: 2.5, d: 3.4, roof: s.roof, shutter: s.shutter, wall: s.wall }, r);
      else house(b, { x: dx, y: s.h + 0.1, z: -0.1, ry: 0, w: 2.2, h: 2.1, d: 2.6, roof: s.roof, shutter: s.shutter }, r);
      p.annex = new THREE.Group(); p.annex.add(b.wall.mesh(L(tex.stone)), b.roof.mesh(L(tex.roof)), b.misc.mesh(mats.misc), b.glow.mesh(mats.glow, false, false)); p.annex.visible = false; g.add(p.annex); }
    // tarpaulin over a broken roof
    { const b = new Bag(), D = s.d / 2 + 0.32, H = s.d * 0.34 + 0.35, up = 0.09; const P = (x, t) => V(x, s.h + H * t + up, D * (1 - t)); b.quad(P(-1.7, 0.2), P(0.5, 0.12), P(0.7, 0.82), P(-1.5, 0.9), ID, 0x3f7fb0); b.quad(P(1, 0.3), P(2, 0.26), P(1.95, 0.7), P(1.05, 0.74), ID, 0x3d2c22); b.box(2.4, 0.07, 0.12, -0.5, s.h + H * 0.5 + 0.12, D * 0.5, ID, 0x8b6243); p.tarp = b.mesh(mats.misc); p.tarp.visible = false; g.add(p.tarp); }
  }
  // string lights over the Konoba terrace
  const k = SITES.konoba, km = M(k.x, k.y, k.z, k.ry); for (let i = 0; i < 14; i++) { const t = i / 13, q = V((t - 0.5) * 7, 2.55 - Math.sin(t * Math.PI * 2) ** 2 * 0.35, k.d / 2 + 2.9).applyMatrix4(km); lamp(q.x, q.y, q.z, false); }
  { const b = new Bag(); for (const x of [-3.5, 0, 3.5]) b.box(0.08, 2.6, 0.08, x, 0, k.d / 2 + 2.9, ID, 0x6d4c33); parts.konoba.poles = b.mesh(mats.misc); parts.konoba.group.add(parts.konoba.poles); }
  const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute(halo.flatMap((h) => h.slice(0, 3)), 3));
  const halos = new THREE.Points(hg, mats.halo); halos.renderOrder = 4; halos.matrixAutoUpdate = false; scene.add(halos);

  // invisible click volumes
  const hit = Object.entries(SITES).map(([id, s]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(s.w + 1, s.h + 2.4, s.d + 2.4)); m.position.set(s.x, s.y + s.h / 2 + 1, s.z); m.rotation.y = s.ry; m.updateMatrixWorld(); m.userData.id = id; return m; });
  void WOOD; void height;
  return { mats, parts, hit, tex };
}
