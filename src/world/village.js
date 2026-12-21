/* The village: every house stands on its mapped footprint. Roman palace ruins, terraces, lamps, moorings. */
import * as THREE from 'three';
import { Bag, V, M, ID, rng, stoneTex, roofTex, glowTex } from './geo.js';
import { MAP, height, groundAt, QUAY_Y } from './terrain.js';

export const SC = 0.64;                       // detail scale: a storey is about 3.5 m
const toG = (e, s) => [-(e - 700) / 2, -(s - 150) / 2];
const PICK = { // game business -> real plot
  konoba: { at: [628, 234], h: 6.2, awning: [0xc8553d, 0xf4ead8], shutter: 0x3f7a63, floors: 2, stone: 1 },
  bikes: { at: [772, 196], h: 3.2, awning: [0x2f7fa8, 0xf4ead8], shutter: 0x3f7391, floors: 1 },
  bakery: { at: [821, 173], h: 6, shutter: 0x9a6a42, floors: 2 },
  boats: { at: [896, 150], h: 3.1, shutter: 0x365f9a, floors: 1 },
  workshop: { at: [734, 263], h: 3.4, shutter: 0x6b5140, floors: 1, stone: 1 },
  apartments: { at: [586, 291], h: 8.8, shutter: 0x3f7a63, floors: 3, stone: 1 }
};
const PLASTER = [0xf6eedd, 0xfdf6e6, 0xf0dcbc, 0xf4e6cc, 0xe9b892, 0xf8f1e4], STONE = [0xd9ccb2, 0xcfc1a6, 0xe2d6bd], ROOF = [0xcc7f55, 0xc26f49, 0xd58d66, 0xb4694a, 0xcb7a54], SHUT = [0x3f7a63, 0x3f7391, 0x8d5f3e, 0x5b7f4a, 0xe8e2d4, 0x6b4a33];
const LIME = 0xe9dfcd, DARK = 0x2a2420;
export const SITES = {}; let houses = [];
export const palace = { x: toG(573, 193)[0], z: toG(573, 193)[1], ry: 0 };

export function layout() {
  const r = rng(21), list = MAP.houses.map((q, i) => {
    let [x, z, w, d, a, y0, y1, shore, cx, cz] = q; let ry = -a * Math.PI / 180; if (w < d) { [w, d] = [d, w]; ry += Math.PI / 2; }
    const tx = cx - x, tz = cz - z; if (Math.sin(ry) * tx + Math.cos(ry) * tz < 0) ry += Math.PI;   // front faces the sea
    const area = w * d * 4, small = area < 60, kiosk = small && shore < 7, floors = small ? 1 : area > 170 ? 3 : r() < 0.75 ? 2 : 3;
    return { i, x, z, w: w / SC, d: d / SC, ry, y: Math.max(QUAY_Y, y0 + 0.1), drop: (y1 - y0) / SC + 3, shore, area, kiosk, floors, h: (small ? 2.7 : floors * 2.75 + 0.3), stone: r() < 0.38, wall: 0, roof: ROOF[(r() * ROOF.length) | 0], shutter: SHUT[(r() * SHUT.length) | 0], hip: !small && r() < 0.5, k: r() };
  });
  for (const h of list) h.wall = h.stone ? STONE[(h.k * 3) | 0] : PLASTER[(h.k * PLASTER.length) | 0];
  const near = (at) => { const [x, z] = toG(...at); return list.reduce((b, h) => (Math.hypot(h.x - x, h.z - z) < Math.hypot(b.x - x, b.z - z) ? h : b)); };
  const ruin = near([571, 194]); palace.ry = ruin.ry; for (let i = list.length; i--;) if (list[i] === ruin || Math.hypot(list[i].x - ruin.x + Math.sin(ruin.ry) * 4, list[i].z - ruin.z + Math.cos(ruin.ry) * 4) < 9.5 && list[i].area < 100) list.splice(i, 1);   // ruins stand here
  for (const id in PICK) { const p = PICK[id], h = near(p.at); Object.assign(h, { id, h: p.h, floors: p.floors, shutter: p.shutter, awning: p.awning, kiosk: false, hip: false }); if (p.stone) { h.stone = true; h.wall = STONE[2]; } h.d = Math.max(h.d, 4); h.w = Math.max(h.w, 6); SITES[id] = h; }
  houses = list; return list;
}

function win(B, x, y, z, ry, m, shutter, r, small) {
  const L = new THREE.Matrix4().multiplyMatrices(m, M(x, y, z, ry)), w = small ? 0.5 : 0.72, h = small ? 0.62 : 1.05, k = 0.5 + r() * 0.65;
  B.misc.box(w + 0.24, 0.12, 0.14, 0, -h / 2 - 0.12, 0.05, L, LIME);
  B.glow.quad(V(-w / 2, -h / 2, 0.04), V(w / 2, -h / 2, 0.04), V(w / 2, h / 2, 0.04), V(-w / 2, h / 2, 0.04), L, 0xffffff, 2, k, k * 0.9);
  if (!small) for (const s of [-1, 1]) B.misc.quad(V(s * (w / 2 + 0.2) - 0.17, -h / 2, 0.07), V(s * (w / 2 + 0.2) + 0.17, -h / 2, 0.07), V(s * (w / 2 + 0.2) + 0.17, h / 2, 0.07), V(s * (w / 2 + 0.2) - 0.17, h / 2, 0.07), L, shutter, 2, 0.85, 1);
}
function roof(B, s, m, y, color) {
  const o = 0.4, W = s.w / 2 + o, D = s.d / 2 + o, H = Math.min(2.6, s.d * 0.27 + 0.25), y0 = y - 0.12, R = s.hip ? Math.max(0.05, W - D * 0.95) : W, q = B.roof, f0 = 0.88, f1 = 1.05;
  q.quad(V(-W, y0, D), V(W, y0, D), V(R, y + H, 0), V(-R, y + H, 0), m, color, 1.7, f0, f1); q.quad(V(W, y0, -D), V(-W, y0, -D), V(-R, y + H, 0), V(R, y + H, 0), m, color, 1.7, f0, f1);
  if (s.hip) { q.quad(V(W, y0, D), V(W, y0, -D), V(R, y + H, -0.01), V(R, y + H, 0.01), m, color, 1.7, f0, f1); q.quad(V(-W, y0, -D), V(-W, y0, D), V(-R, y + H, 0.01), V(-R, y + H, -0.01), m, color, 1.7, f0, f1); }
  else for (const k of [1, -1]) s.B.tri(V(k * s.w / 2, y, k * s.d / 2), V(k * s.w / 2, y, -k * s.d / 2), V(k * s.w / 2, y + H * 0.94, 0), m, s.wall, 2, 0.98);
  B.misc.box(2 * W, 0.12, 0.08, 0, y0 - 0.12, D - 0.04, m, 0xb0603c); B.misc.box(2 * W, 0.12, 0.08, 0, y0 - 0.12, -D + 0.04, m, 0xb0603c); B.misc.box(2 * R, 0.12, 0.24, 0, y + H - 0.05, 0, m, 0xeba274); return H;
}
function house(B, s, r) {
  const m = M(s.x, s.y, s.z, s.ry, s.scale || SC), { w, h, d } = s, fl = s.floors, fh = h / fl, W = (s.B = s.stone ? B.wall : B.plain);
  W.box(w, h, d, 0, 0, 0, m, s.wall, 0.82, 2.4); B.wall.box(w + 0.16, s.drop || 3, d + 0.16, 0, -(s.drop || 3) + 0.12, 0, m, 0xc9bb9f, 0.7, 2.4);
  if (s.kiosk) { B.roof.quad(V(-w / 2 - 0.4, h, d / 2 + 0.5), V(w / 2 + 0.4, h, d / 2 + 0.5), V(w / 2 + 0.4, h + 0.7, -d / 2 - 0.3), V(-w / 2 - 0.4, h + 0.7, -d / 2 - 0.3), m, s.roof, 1.7); return; }
  const H = roof(B, s, m, h, s.roof), n = Math.max(1, Math.round(w / 2.3));
  for (let f = 0; f < fl; f++) for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * (w / n), y = f * fh + fh * 0.55;
    if (f === 0 && i === (n >> 1)) { B.misc.box(1.15, 1.95, 0.1, x, 0, d / 2 + 0.02, m, LIME); B.misc.box(0.9, 1.8, 0.14, x, 0, d / 2 + 0.04, m, s.shutter, 0.75); }
    else win(B, x, y, d / 2, 0, m, s.shutter, r);
    win(B, x, y, -d / 2, Math.PI, m, s.shutter, r);
  }
  const ns = d > 5 ? 2 : 1; for (const k of [-1, 1]) for (let f = 0; f < fl; f++) for (let i = 0; i < ns; i++) win(B, k * w / 2, f * fh + fh * 0.58, (i - (ns - 1) / 2) * d * 0.5, k * Math.PI / 2, m, s.shutter, r, !s.k || s.k < 0.6);
  B.wall.box(0.6, 1.1, 0.6, w * 0.24, h + H * 0.5, -d * 0.12, m, 0xe6dac6); B.misc.box(0.78, 0.12, 0.78, w * 0.24, h + H * 0.5 + 1.1, -d * 0.12, m, 0xb8623e);
  if (!s.id && fl > 1 && s.k > 0.45) { // balcony
    const bw = w * (s.k > 0.75 ? 0.9 : 0.5), y = fh * (fl - 1); B.misc.box(bw, 0.14, 1.15, 0, y - 0.07, d / 2 + 0.57, m, 0xe2d8c6); B.misc.box(bw, 0.07, 0.07, 0, y + 0.85, d / 2 + 1.1, m, 0x54585c); for (let i = 0; i <= 6; i++) B.misc.box(0.05, 0.85, 0.05, (i / 6 - 0.5) * bw, y, d / 2 + 1.1, m, 0x54585c);
  }
  if (!s.id && s.area > 90 && s.k < 0.28) { B.misc.box(w * 0.7, 0.12, 1.9, 0, 2.35, d / 2 + 0.95, m, 0xffffff); B.roof.box(w * 0.74, 0.1, 2.1, 0, 2.47, d / 2 + 1, m, s.roof); for (const k of [-1, 0, 1]) B.misc.box(0.14, 2.35, 0.14, k * w * 0.33, 0, d / 2 + 1.75, m, 0xd8cdb8); }
}

/* masonry with courses that run on from slab to slab */
function stoneQuad(bag, a, b, c, d, m, color, u) {
  const k = bag.u.length; bag.quad(a, b, c, d, m, color, 1.7, 0.72, 1); const w = a.distanceTo(b); [[0, a.y], [w, b.y], [w, c.y], [0, a.y], [w, c.y], [0, d.y]].forEach(([x, y], i) => { bag.u[k + i * 2] = (u + x) / 1.7; bag.u[k + i * 2 + 1] = y / 1.7; });
}
/* a wall with a broken top along a polyline */
function ruinWall(B, pts, H, t, m, seed, open) {
  const r = rng(seed); let len = 0; const L = [0]; for (let i = 1; i < pts.length; i++) L.push((len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])));
  const n = Math.ceil(len / 0.42), hs = []; let dr = 0; for (let i = 0; i <= n; i++) { dr = dr * 0.8 + (r() - 0.5) * 0.42 - (r() < 0.05 ? 0.7 : 0); hs.push(Math.max(0.35, H(i / n) + dr)); }
  const at = (d) => { let i = 1; while (i < L.length - 1 && L[i] < d) i++; const f = (d - L[i - 1]) / (L[i] - L[i - 1] || 1), a = pts[i - 1], b = pts[i], l = L[i] - L[i - 1] || 1; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, -(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
  for (let i = 0; i < n; i++) {
    const p = at(i / n * len), q = at((i + 1) / n * len), h = hs[i], h2 = hs[i + 1], c = 0xd0bf9b, op = open && open(i / n), P = (a, s, y) => V(a[0] + a[2] * s * t / 2, y, a[1] + a[3] * s * t / 2);
    const slab = (y0, y1, y2) => { for (const s of [1, -1]) { const A = s > 0 ? p : q, C = s > 0 ? q : p; stoneQuad(B.wall, P(A, s, y0), P(C, s, y0), P(C, s, s > 0 ? y2 : y1), P(A, s, s > 0 ? y1 : y2), m, c, (s > 0 ? i : n - i) * len / n); } B.wall.quad(P(p, 1, y1), P(q, 1, y2), P(q, -1, y2), P(p, -1, y1), m, 0xd8ccb2, 1.5); B.wall.quad(P(p, -1, y0), P(p, 1, y0), P(p, 1, y1), P(p, -1, y1), m, 0xa39679, 1.5); B.wall.quad(P(q, 1, y0), P(q, -1, y0), P(q, -1, y2), P(q, 1, y2), m, 0xa39679, 1.5); };
    if (op) { if (op[0] > -1) slab(-1.5, op[0], op[0]); if (h > op[1] + 0.3) slab(op[1], h, h2); } else slab(-1.5, h, h2);
  }
}
function buildPalace(B) {
  const y = Math.max(QUAY_Y, height(palace.x, palace.z)) - 0.1, m = M(palace.x - Math.sin(palace.ry) * 3.4, y, palace.z - Math.cos(palace.ry) * 3.4, palace.ry, 0.94), arc = (cx, cz, R, a0, a1, n = 9) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * R, cz + Math.sin(a) * R]; }), PI = Math.PI;
  for (const s of [-1, 1]) ruinWall(B, arc(s * 4.7, 3.4, 2.3, s > 0 ? -PI * 0.55 : PI * 1.55, s > 0 ? PI * 1.05 : -PI * 0.05, 12), (t) => 8.2 + Math.sin(t * 7 + s) * 0.9 - (s < 0 && t > 0.62 ? (t - 0.62) * 13 : 0), 0.62, m, 50 + s, (t) => (t > 0.42 && t < 0.52 ? [2.6, 4.6] : null));
  ruinWall(B, [[-2.6, 3.7], [2.6, 3.7]], (t) => 5.4 + Math.abs(t - 0.5) * 5.5, 0.7, m, 61, (t) => (t > 0.27 && t < 0.73 ? [0.7, 4.6] : null));          // sea front with the great window
  for (const s of [-1, 1]) ruinWall(B, [[s * 5.6, 1.5], [s * 5.6, -6], [s * 5.4, -9.5]], (t) => (s > 0 ? 8.4 - t * 2.4 : 7.2 - t * 3.6) + Math.sin(t * 15) * 0.4, 0.7, m, 70 + s, (t) => (t > 0.45 && t < 0.55 ? [0, 2.4] : null));
  ruinWall(B, arc(0, -8.4, 5.4, PI * 1.98, PI * 1.02, 14), (t) => 7.4 - Math.abs(t - 0.35) * 4.5, 0.7, m, 80);                                                   // apse
  ruinWall(B, [[-6.2, 3], [-11.5, 2.4], [-11.8, -3.5], [-7, -4]], (t) => 2.6 + Math.sin(t * 9) * 0.9, 0.5, m, 90, (t) => (t > 0.12 && t < 0.2 ? [0.6, 2] : null));
  return { x: palace.x, z: palace.z };
}

export function buildVillage(scene) {
  const r = rng(9), B = { wall: new Bag(), plain: new Bag(), roof: new Bag(), misc: new Bag(), glow: new Bag() };
  houses.forEach((s) => house(B, s, r)); buildPalace(B);
  // dressed edge of quay and piers
  const W = MAP.wall; for (let i = 0; i < W.length - 2; i += 2) { const a = V(W[i], -2.4, W[i + 1]), b = V(W[i + 2], -2.4, W[i + 3]), c = b.clone().setY(QUAY_Y), d = a.clone().setY(QUAY_Y); if (height((a.x + b.x) / 2, (a.z + b.z) / 2) > 0.62) continue; B.wall.quad(a, b, c, d, ID, 0xd8caae, 2, 0.5, 1); B.wall.quad(b, a, d, c, ID, 0xd8caae, 2, 0.5, 1); }

  // waterside terraces: tiled, straw or canvas roofs on posts
  const coast = MAP.coast, sea = (i) => { const a = coast[Math.max(0, i - 1)], b = coast[Math.min(coast.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; let nx = -(b[1] - a[1]) / l, nz = (b[0] - a[0]) / l; if (height(coast[i][0] + nx * 5, coast[i][1] + nz * 5) > height(coast[i][0] - nx * 5, coast[i][1] - nz * 5)) { nx = -nx; nz = -nz; } return [nx, nz]; };
  const shade = [0xcc7f55, 0xcdb68a, 0xcc7f55, 0xf0b93c, 0xd8c7a0]; let last = -9; const terr = [];
  for (let i = 6; i < coast.length - 4; i++) { const [cx, cz] = coast[i]; if (i - last < 5 || r() < 0.45) continue; const [nx, nz] = sea(i), x = cx - nx * 2.6, z = cz - nz * 2.6;
    if (height(x, z) > 0.6 || Math.hypot(x - 5, z + 33) < 11 || Math.hypot(x - palace.x, z - palace.z) < 14 || houses.some((h) => Math.hypot(h.x - x, h.z - z) < Math.max(h.w, h.d) * SC * 0.62 + 2.2) || ['konoba', 'bikes', 'boats'].some((k) => Math.hypot(SITES[k].x - x, SITES[k].z - z) < 11)) continue;
    last = i; const ry = Math.atan2(nx, nz), m = M(x, QUAY_Y, z, ry), w = 5 + r() * 3.5, c = shade[(r() * 5) | 0], bag = c === 0xcc7f55 ? B.roof : B.misc; terr.push([x, z]);
    bag.quad(V(-w / 2, 1.35, 1.9), V(w / 2, 1.35, 1.9), V(w / 2, 1.85, -1.7), V(-w / 2, 1.85, -1.7), m, c, 1.1); B.misc.quad(V(w / 2, 1.34, 1.9), V(-w / 2, 1.34, 1.9), V(-w / 2, 1.84, -1.7), V(w / 2, 1.84, -1.7), m, 0x8f7a5c);
    for (const a of [-1, 0, 1]) for (const b of [-1, 1]) B.misc.box(0.1, b > 0 ? 1.36 : 1.8, 0.1, a * (w / 2 - 0.2), 0, b * 1.6, m, 0x7a5a3c);
    for (let k = 0; k < 6; k++) B.misc.box(0.55, 0.4, 0.55, -w / 2 + 0.8 + (k % 3) * (w - 1.6) / 2, 0, k > 2 ? 0.8 : -0.7, m, k % 2 ? 0xf6efe0 : 0xb98a5e); }

  // cars and vans on the street and by the ferry pier
  const CAR = [0xf4f4f2, 0xf4f4f2, 0x30363c, 0x8f969c, 0x2f5f8f, 0xb23a2c, 0xe3c23a], st = MAP.street;
  for (let i = 4; i < st.length - 3; i += 1) { if (r() < 0.62) continue; const a = st[i], b = st[i + 1], ry = Math.atan2(b[0] - a[0], b[1] - a[1]), x = a[0] + Math.cos(ry) * 1.75, z = a[1] - Math.sin(ry) * 1.75, van = r() < 0.2; if (houses.some((h) => Math.hypot(h.x - x, h.z - z) < Math.min(h.w, h.d) * SC * 0.5 + 1.4)) continue; const m = M(x, groundAt(x, z), z, ry), c = van ? 0xf4f4f2 : CAR[(r() * CAR.length) | 0]; B.misc.box(0.86, van ? 0.78 : 0.36, van ? 2.3 : 2, 0, 0.14, 0, m, c, 0.75); if (!van) B.misc.box(0.74, 0.27, 1.05, 0, 0.5, -0.1, m, 0x222a30); else B.misc.box(0.88, 0.26, 0.5, 0, 0.6, 0.75, m, 0x222a30); }

  // lamps along the street
  const halo = [], disc = new Bag(), lamp = (x, y, z, pole = true) => { if (pole) { B.misc.box(0.08, 1.9, 0.08, x, y, z, ID, 0x35393d); B.glow.box(0.17, 0.26, 0.17, x, y + 1.92, z, ID, 0xffffff, 1.3); disc.quad(V(x - 3.4, y + 0.07, z + 3.4), V(x + 3.4, y + 0.07, z + 3.4), V(x + 3.4, y + 0.07, z - 3.4), V(x - 3.4, y + 0.07, z - 3.4), ID, 0xffffff, 6.8); } halo.push(x, y + (pole ? 2.05 : 0), z); };
  for (let i = 5; i < coast.length - 3; i += 5) { const [nx, nz] = sea(i), x = coast[i][0] - nx * 0.7, z = coast[i][1] - nz * 0.7; if (height(x, z) < 0.6) lamp(x, QUAY_Y, z); }

  const tex = { stone: stoneTex(), roof: roofTex(), glow: glowTex() }, L = (map) => new THREE.MeshLambertMaterial({ vertexColors: true, map: map || null });
  const mats = { misc: L(), glow: new THREE.MeshBasicMaterial({ vertexColors: true, color: 0x33424d }), halo: new THREE.PointsMaterial({ map: tex.glow, color: 0xffb36b, size: 3, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }), disc: new THREE.MeshBasicMaterial({ map: tex.glow, color: 0xffa552, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }) };
  const mWall = L(tex.stone), mRoof = L(tex.roof);

  const parts = {};
  for (const id of ['konoba', 'bikes', 'workshop']) {
    const s = SITES[id], g = new THREE.Group(); g.position.set(s.x, s.y, s.z); g.rotation.y = s.ry; g.scale.setScalar(SC); scene.add(g); const p = (parts[id] = { group: g });
    if (s.awning) { const b = new Bag(), n = 9, w = s.w * 0.94; for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * (w / n); b.box(w / n, 0.07, 1.75, x, 0, 0.87, ID, s.awning[i % 2]); b.box(w / n, 0.26, 0.05, x, -0.2, 1.73, ID, s.awning[i % 2]); } p.awning = b.mesh(mats.misc); p.awning.matrixAutoUpdate = true; p.awning.position.set(0, 2.5, s.d / 2 + 0.04); p.awning.rotation.x = 0.26; g.add(p.awning); }
    { const b = { wall: new Bag(), plain: new Bag(), roof: new Bag(), misc: new Bag(), glow: new Bag() }; house(b, { x: id === 'workshop' ? -s.w / 2 - 1.6 : s.w / 2 - 1.5, y: id === 'workshop' ? 0 : s.h + 0.15, z: 0, ry: 0, scale: 1, w: 2.8, h: 2.3, d: 2.8, drop: id === 'workshop' ? 3 : 0.6, floors: 1, stone: true, wall: s.wall, roof: s.roof, shutter: s.shutter, id: 1, k: 0.3 }, r);
      p.annex = new THREE.Group(); p.annex.add(b.wall.mesh(mWall), b.roof.mesh(mRoof), b.misc.mesh(mats.misc), b.glow.mesh(mats.glow, false, false)); p.annex.visible = false; g.add(p.annex); }
    { const b = new Bag(), D = s.d / 2 + 0.4, H = Math.min(2.6, s.d * 0.27 + 0.25), P = (x, t) => V(x, s.h + H * t + 0.05, D * (1 - t)); b.quad(P(-1.7, 0.2), P(0.5, 0.12), P(0.7, 0.82), P(-1.5, 0.9), ID, 0x3f7fb0); b.quad(P(1, 0.3), P(2, 0.26), P(1.95, 0.7), P(1.05, 0.74), ID, 0x3d2c22); p.tarp = b.mesh(mats.misc); p.tarp.visible = false; g.add(p.tarp); }
  }
  const k = SITES.konoba, km = M(k.x, k.y, k.z, k.ry, SC); for (let i = 0; i < 14; i++) { const t = i / 13, q = V((t - 0.5) * 8, 2.9 - Math.sin(t * Math.PI * 2) ** 2 * 0.35, k.d / 2 + 3.4).applyMatrix4(km); lamp(q.x, q.y, q.z, false); }
  { const b = new Bag(); for (const x of [-4, 0, 4]) b.box(0.08, 2.95, 0.08, x, 0, k.d / 2 + 3.4, ID, 0x6d4c33); parts.konoba.poles = b.mesh(mats.misc); parts.konoba.group.add(parts.konoba.poles); }

  scene.add(B.wall.mesh(mWall), B.plain.mesh(mats.misc), B.roof.mesh(mRoof), B.misc.mesh(mats.misc), B.glow.mesh(mats.glow, false, false));
  const discs = disc.mesh(mats.disc, false, false); discs.renderOrder = 2; scene.add(discs);
  const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute(halo, 3)); const halos = new THREE.Points(hg, mats.halo); halos.renderOrder = 4; halos.matrixAutoUpdate = false; scene.add(halos);
  const hit = Object.entries(SITES).map(([id, s]) => { const m = new THREE.Mesh(new THREE.BoxGeometry((s.w + 1) * SC, (s.h + 2.4) * SC, (s.d + 3) * SC)); m.position.set(s.x, s.y + (s.h / 2 + 1) * SC, s.z); m.rotation.y = s.ry; m.updateMatrixWorld(); m.userData.id = id; return m; });
  return { mats, parts, hit, tex, sea, overlays: [discs, halos] };
}
