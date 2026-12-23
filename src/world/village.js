/* The village: every house stands on its mapped footprint. Roman palace ruins, terraces, lamps, moorings. */
import * as THREE from 'three';
import { Bag, V, M, ID, rng, glowTex } from './geo.js';
import { MAP, height, groundAt, QUAY_Y, SC, PARK, prosto } from './terrain.js';
export { SC };

const toG = (e, s) => [-(e - 700) / 2, -(s - 150) / 2];
const PICK = { // game business -> real plot
  konoba: { at: [628, 234], h: 6.2, awning: [0xc8553d, 0xf4ead8], shutter: 0x3f7a63, floors: 2, stone: 1 },
  bikes: { at: [772, 196], h: 3.2, awning: [0x2f9a4e, 0xf7f7f0], shutter: 0x2f7d47, floors: 1 },
  bakery: { at: [821, 173], h: 6, shutter: 0x9a6a42, floors: 2 },
  boats: { at: [896, 150], h: 3.1, shutter: 0x365f9a, floors: 1 },
  workshop: { at: [734, 263], h: 3.4, shutter: 0x6b5140, floors: 1, stone: 1 },
  apartments: { at: [586, 291], h: 8.8, shutter: 0x3f7a63, floors: 3, stone: 1 }
};
const PLASTER = [0xf6eedd, 0xfdf6e6, 0xf0dcbc, 0xf4e6cc, 0xe9b892, 0xf8f1e4], STONE = [0xd6ccba, 0xcbbfa9, 0xddd3c0], ROOF = [0xd08a63, 0xc67a55, 0xd99a78, 0xb9735a, 0xcf8560], SHUT = [0x3f7a63, 0x3f7391, 0x8d5f3e, 0x5b7f4a, 0xe8e2d4, 0x6b4a33];
const LIME = 0xe9dfcd, DARK = 0x2a2420;
export const SITES = {}; let houses = [];
/* the street runs through the ruin: sea front on one side, apse on the other */
const PR = -0.57; export const palace = { x: 64.5 + Math.sin(PR) * 6.6 - Math.cos(PR) * 0.6, z: -22 + Math.cos(PR) * 6.6 + Math.sin(PR) * 0.6, ry: PR };

/* what the photographs of the bay show, by plot */
const LOOK = [
  [[628, 234], { mat: 'plain', wall: 0xf6e6dc, floors: 2, gable: 1, porch: 1, hip: false }], [[640, 243], { mat: 'stone', wall: 0xcfc8ba, floors: 2, dorm: 2, vine: 1, hip: false }], [[646, 261], { mat: 'stone', wall: 0xd8cfbd, floors: 3, hip: true, shutter: 0xf0ece2 }],
  [[633, 251], { mat: 'stone', wall: 0xcfc8ba, floors: 2, hip: false }], [[607, 264], { mat: 'plain', wall: 0xf1ebe0, floors: 2, vine: 1, roof: 0xb4694a, hip: false }], [[588, 249], { mat: 'plain', wall: 0xdf9a86, floors: 2, hip: false, shutter: 0xf0ece2 }],
  [[707, 252], { mat: 'plain', wall: 0xf7f0e4, floors: 2, twin: 1, hip: false, shutter: 0xe9e4d8 }], [[706, 241], { open: 1 }], [[821, 173], { mat: 'brick', wall: 0xc06a50, floors: 3, balc: 2, hip: false }], [[808, 181], { mat: 'stone', wall: 0xdccfb8, floors: 2, porch: 1, hip: false }],
  [[796, 183], { mat: 'plain', wall: 0xf4efe6, floors: 2, tent: 0xe8782e }], [[761, 207], { mat: 'plain', wall: 0xf4e9da, floors: 2, hip: true, balc: 1, shutter: 0x2f6853 }], [[734, 263], { mat: 'plain', wall: 0xf3e6c8, floors: 2, hip: false }], [[500, 182], { mat: 'stone', wall: 0xd2c6b0, floors: 1, h: 4.2, hip: false }],
  [[598, 209], { front: 1, mat: 'stone', wall: 0xbfb29c, floors: 1, h: 3.6 }], [[603, 216], { front: 1, mat: 'stone', wall: 0xb9ad98, floors: 2, h: 5.2 }], [[597, 221], { front: 1, mat: 'stone', wall: 0xc2b6a2, floors: 2, h: 6.2 }], [[591, 226], { front: 1, mat: 'stone', wall: 0xc8b9a0, floors: 2, h: 6.6 }], [[586, 231], { front: 1, mat: 'stone', wall: 0xcdbfa6, floors: 3, h: 8 }]
];

export function layout() {
  const r = rng(21), list = MAP.houses.map((q, i) => {
    let [x, z, w, d, a, y0, y1, shore, cx, cz] = q; let ry = -a * Math.PI / 180; if (w < d) { [w, d] = [d, w]; ry += Math.PI / 2; }
    const tx = cx - x, tz = cz - z; if (Math.sin(ry) * tx + Math.cos(ry) * tz < 0) ry += Math.PI;   // front faces the sea
    const area = w * d * 4, small = area < 60, kiosk = small && shore < 7, floors = small ? 1 : area > 170 ? 3 : r() < 0.75 ? 2 : 3;
    return { i, x, z, w: w / SC, d: d / SC, ry, tx, tz, y: Math.max(QUAY_Y, y0 + 0.1), drop: (y1 - y0) / SC + 3, shore, area, kiosk, floors, h: (small ? 2.7 : floors * 2.75 + 0.3), mat: r() < 0.42 ? 'stone' : 'plain', wall: 0, roof: ROOF[(r() * ROOF.length) | 0], shutter: SHUT[(r() * SHUT.length) | 0], hip: !small && r() < 0.5, k: r() };
  });
  for (const h of list) h.wall = h.mat === 'stone' ? STONE[(h.k * 3) | 0] : PLASTER[(h.k * PLASTER.length) | 0];
  const near = (at) => { const [x, z] = toG(...at); return list.reduce((b, h) => (Math.hypot(h.x - x, h.z - z) < Math.hypot(b.x - x, b.z - z) ? h : b)); };
  const ruin = near([571, 194]); list.splice(list.indexOf(ruin), 1);
  for (const [at, o] of LOOK) { const h = near(at); Object.assign(h, o, { look: 1 }); if (o.open) { h.kiosk = true; continue; } h.kiosk = false; if (o.floors && !o.h) h.h = o.floors * 2.75 + 0.3; if (o.front && Math.abs(Math.cos(h.ry) * Math.sin(PR) - Math.sin(h.ry) * Math.cos(PR)) < 0.7) { [h.w, h.d] = [h.d, h.w]; h.ry += Math.PI / 2; } /* gable toward the sea */ }
  for (const id in PICK) { const p = PICK[id], h = near(p.at), keep = h.look; Object.assign(h, { id, awning: p.awning, kiosk: false }); if (!keep) Object.assign(h, { h: p.h, floors: p.floors, shutter: p.shutter, hip: false }); if (p.stone && !keep) { h.mat = 'stone'; h.wall = STONE[2]; } h.d = Math.max(h.d, 4); h.w = Math.max(h.w, 6); SITES[id] = h; }
  houses = list; return list;
}

const bags = () => ({ stone: new Bag(), ruin: new Bag(), plain: new Bag(), brick: new Bag(), roof: new Bag(), quay: new Bag(), misc: new Bag(), glow: new Bag(), les: new Bag(), zel: new Bag(), blago: new Bag(), drob: new Bag() });
let DX = null;   // close-up details of the 3D island, never in the view from above
let SL = 4;   // slats per shutter, 1 on weak devices
const US = { stone: 2.7, plain: 4.5, brick: 2.4 };
function win(B, x, y, z, ry, m, shutter, r, small, plainWall) {
  const L = new THREE.Matrix4().multiplyMatrices(m, M(x, y, z, ry)), w = small ? 0.5 : 0.74, h = small ? 0.62 : 1.12, k = 0.5 + r() * 0.65, shut = !small && r() < 0.3, f = plainWall ? 0xf3eee2 : LIME;
  B.misc.box(w + 0.3, 0.12, 0.17, 0, -h / 2 - 0.12, 0.05, L, f); B.misc.box(w + 0.22, 0.13, 0.1, 0, h / 2, 0.03, L, f); for (const s of [-1, 1]) B.misc.box(0.1, h, 0.1, s * (w / 2 + 0.05), -h / 2, 0.03, L, f, 0.9);
  if (DX) return DX.okno(B, L, w, h, shutter, shut, small, k);
  if (shut) { for (const s of [-1, 1]) for (let i = 0; i < SL; i++) B.misc.quad(V(s * w / 4 - w / 4 + 0.015, -h / 2 + i * h / SL, 0.06), V(s * w / 4 + w / 4 - 0.015, -h / 2 + i * h / SL, 0.06), V(s * w / 4 + w / 4 - 0.015, -h / 2 + (i + 1) * h / SL, 0.045), V(s * w / 4 - w / 4 + 0.015, -h / 2 + (i + 1) * h / SL, 0.045), L, shutter, 2, 1, 0.72); return; }
  B.glow.quad(V(-w / 2, -h / 2, 0.02), V(w / 2, -h / 2, 0.02), V(w / 2, h / 2, 0.02), V(-w / 2, h / 2, 0.02), L, 0xffffff, 2, k, k * 0.8);
  if (!small) { B.misc.box(0.045, h, 0.03, 0, -h / 2, 0.03, L, 0xf4efe4); B.misc.box(w, 0.04, 0.03, 0, h * 0.12, 0.03, L, 0xf4efe4); for (const s of [-1, 1]) { const c = s * (w / 2 + 0.29); for (let i = 0; i < SL; i++) B.misc.quad(V(c - 0.18, -h / 2 + i * h / SL, 0.09), V(c + 0.18, -h / 2 + i * h / SL, 0.09), V(c + 0.18, -h / 2 + (i + 1) * h / SL, 0.07), V(c - 0.18, -h / 2 + (i + 1) * h / SL, 0.07), L, shutter, 2, 1, 0.7); } }
}
/* tiled roof with ridge, hips, eaves and a thin overhang */
function roof(B, s, m, y, color) {
  const o = 0.38, W = s.w / 2 + o, D = s.d / 2 + o, H = Math.min(2.7, s.d * 0.27 + 0.25), y0 = y - 0.1, R = s.hip ? Math.max(0.05, W - D * 0.95) : W, q = B.roof, u = 3.2, f0 = 0.9, f1 = 1.04;
  q.quad(V(-W, y0, D), V(W, y0, D), V(R, y + H, 0), V(-R, y + H, 0), m, color, u, f0, f1); q.quad(V(W, y0, -D), V(-W, y0, -D), V(-R, y + H, 0), V(R, y + H, 0), m, color, u, f0, f1);
  const cap = (a, b) => { const d = b.clone().sub(a), l = d.length(), L = new THREE.Matrix4().lookAt(new THREE.Vector3(), d, V(0, 1, 0)).setPosition(a); B.misc.box(0.2, 0.12, l, 0, -0.03, -l / 2, new THREE.Matrix4().multiplyMatrices(m, L), 0xc98a66, 0.8); };
  if (s.hip) { q.quad(V(W, y0, D), V(W, y0, -D), V(R, y + H, -0.01), V(R, y + H, 0.01), m, color, u, f0, f1); q.quad(V(-W, y0, -D), V(-W, y0, D), V(-R, y + H, 0.01), V(-R, y + H, -0.01), m, color, u, f0, f1); for (const a of [-1, 1]) for (const b of [-1, 1]) cap(V(a * W, y0, b * D), V(a * R, y + H, 0)); }
  else for (const k of [1, -1]) s.B.tri(V(k * s.w / 2, y, k * s.d / 2), V(k * s.w / 2, y, -k * s.d / 2), V(k * s.w / 2, y + H * 0.94, 0), m, s.wall, US[s.mat], 0.98);
  if (R > 0.1) cap(V(-R, y + H, 0), V(R, y + H, 0)); for (const k of [-1, 1]) B.misc.box(2 * W, 0.13, 0.1, 0, y0 - 0.13, k * (D - 0.05), m, 0xa9684a); if (!s.hip) for (const k of [-1, 1]) for (const g of [-1, 1]) cap(V(k * (W - 0.08), y0, g * D), V(k * (W - 0.08), y + H, 0));
  return H;
}
/* small gabled volume facing the front: dormers, cross gables */
function nose(B, W, m, x, y, z, w, h, d, wall, tile, us, r, glass) {
  const t = w * 0.32, o = 0.16; W.box(w, h, d, x, y, z - d / 2, m, wall, 0.9, us); W.tri(V(x - w / 2, y + h, z), V(x + w / 2, y + h, z), V(x, y + h + t, z), m, wall, us);
  for (const s of [-1, 1]) { const e = V(x + s * (w / 2 + o), y + h - o * 0.64, z + o), f = V(x + s * (w / 2 + o), y + h - o * 0.64, z - d), a = V(x, y + h + t, z + o), b = V(x, y + h + t, z - d); if (s > 0) B.roof.quad(e, f, b, a, m, tile, 3.2, 0.92, 1.03); else B.roof.quad(f, e, a, b, m, tile, 3.2, 0.92, 1.03); }
  if (glass) win(B, x, y + h * 0.52, z, 0, m, 0x6b4a33, r, true);
}
function house(B, s, r) {
  const m = M(s.x, s.y, s.z, s.ry, s.scale || SC), { w, h, d } = s, fl = s.floors, fh = h / fl, W = (s.B = B[s.mat] || B.plain), us = US[s.mat], front = d / 2;
  if (s.open) { B.roof.quad(V(-w / 2, 2.3, front + 0.4), V(w / 2, 2.3, front + 0.4), V(w / 2, 3.2, -d / 2), V(-w / 2, 3.2, -d / 2), m, s.roof, 3.2); for (let i = 0; i <= 5; i++) B.stone.box(0.32, 2.35, 0.32, (i / 5 - 0.5) * (w - 0.4), 0, front, m, 0xe6dcc8, 0.8); B.stone.box(w, 0.75, 0.2, 0, 0, front, m, 0xe6dcc8, 0.8); return; }
  W.box(w, h, d, 0, 0, 0, m, s.wall, 0.8, us); B.stone.box(w + 0.16, s.drop || 3, d + 0.16, 0, -(s.drop || 3) + 0.12, 0, m, 0xc4b8a0, 0.7, 2.7);
  if (s.kiosk) { B.roof.quad(V(-w / 2 - 0.4, h, front + 0.5), V(w / 2 + 0.4, h, front + 0.5), V(w / 2 + 0.4, h + 0.7, -d / 2 - 0.3), V(-w / 2 - 0.4, h + 0.7, -d / 2 - 0.3), m, s.roof, 3.2); for (const k of [-1, 1]) W.tri(V(k * w / 2, h, k * d / 2), V(k * w / 2, h, -k * d / 2), V(k * w / 2, h + 0.66, -d / 2), m, s.wall, us); W.quad(V(w / 2, h, -d / 2), V(-w / 2, h, -d / 2), V(-w / 2, h + 0.66, -d / 2), V(w / 2, h + 0.66, -d / 2), m, s.wall, us); if (w > 3) { const n = Math.max(1, Math.round(w / 3)); for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * w / n; if (DX) DX.naoknica(B, m, x, 1.0, front + 0.02, 1.5, 1.05, s.shutter); else B.misc.box(1.5, 1.05, 0.06, x, 1.0, front + 0.02, m, s.shutter, 0.85); B.misc.box(1.7, 0.1, 0.3, x, 0.92, front + 0.1, m, 0x9a6b42); for (let q = 1; q < 5 && !DX; q++) B.misc.box(1.5, 0.02, 0.075, x, 1.0 + q * 0.21, front + 0.02, m, 0x2f3a3c); } } return; }
  if (s.mat === 'stone') for (const a of [-1, 1]) for (const b of [-1, 1]) for (let i = 0; SL > 1 && i < h / 0.55 - 0.5; i++) B.misc.box(i % 2 ? 0.34 : 0.5, 0.5, i % 2 ? 0.5 : 0.34, a * (w / 2 - (i % 2 ? 0.13 : 0.21)), i * 0.55, b * (d / 2 - (i % 2 ? 0.21 : 0.13)), m, i % 3 ? 0xe2d8c4 : 0xd6cab3, 0.9);   // dressed corner stones
  if (s.mat === 'brick') { for (let f = 0; f <= fl; f++) B.misc.box(w + 0.08, 0.28, d + 0.08, 0, f * fh - 0.1, 0, m, 0xb3aea4); for (const a of [-1, 0, 1]) for (const b of [-1, 1]) B.misc.box(0.3, h, 0.12, a * (w / 2 - 0.12), 0, b * (d / 2 + 0.02), m, 0xb3aea4); }
  const H = roof(B, s, m, h, s.roof), n = Math.max(1, Math.round(w / 2.3)), pw = s.mat !== 'stone', door = n >> 1;
  for (let f = 0; f < fl; f++) for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * (w / n), y = f * fh + fh * 0.55;
    if (DX && f === 0 && i === door) DX.vrata(B, m, x, front, s.shutter, pw ? 0xf0e9da : LIME);
    else if (f === 0 && i === door) { B.misc.box(1.2, 2.05, 0.12, x, 0, front + 0.02, m, LIME); B.misc.box(0.92, 1.88, 0.16, x, 0, front + 0.04, m, s.shutter, 0.7); B.misc.box(1.5, 0.16, 0.5, x, 0, front + 0.25, m, 0xd8ccb4); }
    else win(B, x, y, front, 0, m, s.shutter, r, false, pw);
    if (r() < 0.8) win(B, x, y, -front, Math.PI, m, s.shutter, r, false, pw);
  }
  const ns = d > 5 ? 2 : 1; for (const k of [-1, 1]) for (let f = 0; f < fl; f++) for (let i = 0; i < ns; i++) win(B, k * w / 2, f * fh + fh * 0.58, (i - (ns - 1) / 2) * d * 0.5, k * Math.PI / 2, m, s.shutter, r, !s.k || s.k < 0.6, pw);
  W.box(0.6, 1.1, 0.6, w * 0.24, h + H * 0.5, -d * 0.12, m, s.wall, 0.9, us); B.misc.box(0.8, 0.1, 0.8, w * 0.24, h + H * 0.5 + 1.1, -d * 0.12, m, 0xb8755a); for (const a of [-1, 1]) B.misc.box(0.12, 0.24, 0.6, w * 0.24 + a * 0.24, h + H * 0.5 + 1.2, -d * 0.12, m, 0xb8755a);
  if (s.dorm) for (let i = 0; i < s.dorm; i++) nose(B, W, m, (i - (s.dorm - 1) / 2) * w * 0.28 + w * 0.06, h + H * 0.24, front * 0.72, 1.05, 0.85, 1.7, s.wall, s.roof, us, r, true);
  if (s.gable) { nose(B, W, m, 0, h - 0.2, front + 0.06, w * 0.34, 1.05, front, s.wall, s.roof, us, r, false); B.glow.quad(V(-w * 0.13, h - 1.0, front + 0.09), V(w * 0.13, h - 1.0, front + 0.09), V(w * 0.13, h + 0.35, front + 0.09), V(-w * 0.13, h + 0.35, front + 0.09), m, 0xffffff, 2, 0.6, 0.5); }
  if (s.twin) for (const k of [-1, 1]) nose(B, W, m, k * w * 0.36, 0, front + 1.5, w * 0.25, h - 0.3, 1.6 + front, s.wall, s.roof, us, r, false), win(B, k * w * 0.36 - 0.6, fh * 1.5, front + 1.5, 0, m, s.shutter, r, true, 1), win(B, k * w * 0.36 + 0.6, fh * 1.5, front + 1.5, 0, m, s.shutter, r, true, 1);
  const rails = (y, bw, dz) => { if (DX) return DX.ograja(B, m, y, bw, dz, front); B.misc.box(bw, 0.06, 0.07, 0, y + 0.88, dz, m, 0xe9e4d8); for (let i = 0; i <= bw / 0.34; i++) B.misc.box(0.05, 0.88, 0.05, -bw / 2 + i * 0.34, y, dz, m, 0xe9e4d8); };
  const nb = s.balc || (!s.id && !s.look && fl > 1 && s.k > 0.5 ? 1 : 0); for (let f = 1; f <= nb && f < fl; f++) { const bw = w * (nb > 1 || s.k > 0.75 ? 0.94 : 0.52), y = fh * (fl - f); B.misc.box(bw, 0.16, 1.2, 0, y - 0.08, front + 0.6, m, 0xd9d0bf, 0.8); rails(y + 0.08, bw, front + 1.15); if (r() < 0.6) for (let i = 0; i < 5; i++) if (r() < 0.6) { const c = [0xf4f4f0, 0x6fa3c8, 0xe2725b, 0xf0c060][(r() * 4) | 0]; if (!DX) B.misc.box(0.5, 0.75, 0.03, -bw * 0.38 + i * bw * 0.18, y + 0.24, front + 1.2, m, c); } }
  if (s.porch || (!s.id && !s.look && s.area > 90 && s.k < 0.28)) { const pd = 2.3; B.roof.quad(V(-w * 0.5, 2.25, front + pd + 0.3), V(w * 0.5, 2.25, front + pd + 0.3), V(w * 0.5, 2.95, front), V(-w * 0.5, 2.95, front), m, s.roof, 3.2, 0.9, 1.02); B.misc.box(w, 0.14, 0.12, 0, 2.1, front + pd + 0.2, m, 0xa9684a); if (s.id !== 'konoba') for (let i = 0; i <= 4; i++) B.stone.box(0.26, 2.2, 0.26, (i / 4 - 0.5) * (w - 0.5), 0, front + pd, m, 0xe6dcc8, 0.8); }
  if (s.vine) { for (let i = 0; i <= 4; i++) { B.misc.box(0.1, 2.35, 0.1, (i / 4 - 0.5) * w * 0.9, 0, front + 2.2, m, 0x6d4c33); B.misc.box(0.08, 0.1, 2.4, (i / 4 - 0.5) * w * 0.9, 2.35, front + 1.15, m, 0x6d4c33); } if (DX) for (let i = 0; i < 36; i++) r(); if (DX) for (let i = 0; i < 16; i++) DX.grm(B.zel, m, ((i % 8) / 7 - 0.5) * w * 0.88, 2.5, front + 0.6 + (i >> 3) * 1.3, 0.55, 0.24, 0.6, 9, 0.62, 'trta'); else for (let i = 0; i < 9; i++) B.misc.add(new THREE.IcosahedronGeometry(0.62 + r() * 0.3, 1), new THREE.Matrix4().multiplyMatrices(m, M((r() - 0.5) * w * 0.9, 2.5, front + 0.5 + r() * 1.7).scale(V(1.3, 0.42, 1))), r() < 0.5 ? 0x5f7f3a : 0x7d9b4a, (a, b2) => 0.7 + b2 * 0.3); }
  if (s.tent) { B.misc.quad(V(-w * 0.46, 2.1, front + 1.5), V(w * 0.46, 2.1, front + 1.5), V(w * 0.46, 2.7, front), V(-w * 0.46, 2.7, front), m, s.tent); B.misc.box(w * 0.92, 0.3, 0.05, 0, 1.85, front + 1.5, m, s.tent); }
  if (pw && r() < 0.6) B.misc.box(0.62, 0.45, 0.24, w * 0.36, fh * (fl - 1) + 0.35, front + 0.14, m, 0xeceeec, 0.85);                    // air conditioner
  if (DX) DX.hisa(B, s, m, { n, fh, fl, door, front, w, h });
  if (r() < 0.7) for (const k of [-1, 1]) { if (DX) { r(); DX.lonec(B, m, k * (w / 2 - 0.55), front + 0.6, 1.1); continue; } const x = k * (w / 2 - 0.55); B.misc.add(new THREE.CylinderGeometry(0.24, 0.17, 0.4, 7).translate(0, 0.2, 0), new THREE.Matrix4().multiplyMatrices(m, M(x, 0, front + 0.6)), 0xb8623e); B.misc.add(new THREE.IcosahedronGeometry(0.4, 1).translate(0, 0.72, 0), new THREE.Matrix4().multiplyMatrices(m, M(x, 0, front + 0.6)), r() < 0.5 ? 0xc85a86 : 0x67883f, (a, b2) => 0.62 + b2 * 0.4); }
}

/* masonry with courses that run on from slab to slab */
function stoneQuad(bag, a, b, c, d, m, color, u, U) {
  const k = bag.u.length; bag.quad(a, b, c, d, m, color, U, 0.7, 1); const w = a.distanceTo(b); [[0, a.y], [w, b.y], [w, c.y], [0, a.y], [w, c.y], [0, d.y]].forEach(([x, y], i) => { bag.u[k + i * 2] = (u + x) / U; bag.u[k + i * 2 + 1] = y / U; });
}
/* a wall with a broken top along a polyline; open(t) gives [sill, head] of a gap or arch */
function ruinWall(B, pts, H, t, m, seed, open, c = 0xc3baa8, rough = 1) {
  const r = rng(seed); let len = 0; const L = [0]; for (let i = 1; i < pts.length; i++) L.push((len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])));
  const n = Math.ceil(len / 0.3), hs = [], U = 2.9; let dr = 0; for (let i = 0; i <= n; i++) { dr = dr * 0.78 + ((r() - 0.5) * 0.36 - (r() < 0.04 ? 0.5 : 0)) * rough; hs.push(Math.max(0.3, H(i / n) + dr)); }
  const nrm = (i) => { const p = pts[Math.max(0, i - 1)], q = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [-(q[1] - p[1]) / l, (q[0] - p[0]) / l]; };
  const at = (d) => { let i = 1; while (i < L.length - 1 && L[i] < d) i++; const f = (d - L[i - 1]) / (L[i] - L[i - 1] || 1), a = pts[i - 1], b = pts[i], u = nrm(i - 1), v = nrm(i), x = u[0] + (v[0] - u[0]) * f, z = u[1] + (v[1] - u[1]) * f, l = Math.hypot(x, z) || 1; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, x / l, z / l]; };
  for (let i = 0; i < n; i++) {
    const p = at(i / n * len), q = at((i + 1) / n * len), op = open && open((i + 0.5) / n), P = (a, s, y) => V(a[0] + a[2] * s * t / 2, y, a[1] + a[3] * s * t / 2), u = i / n * len;
    const slab = (y0, y1, y2, ends) => { stoneQuad(B.ruin, P(p, 1, y0), P(q, 1, y0), P(q, 1, y2), P(p, 1, y1), m, c, u, U); stoneQuad(B.ruin, P(q, -1, y0), P(p, -1, y0), P(p, -1, y1), P(q, -1, y2), m, c, len - u - len / n, U); B.ruin.quad(P(p, 1, y1), P(q, 1, y2), P(q, -1, y2), P(p, -1, y1), m, 0xd8d0be, U);
      if (y0 > 0) B.ruin.quad(P(p, -1, y0), P(q, -1, y0), P(q, 1, y0), P(p, 1, y0), m, 0x8d8474, U); if (ends || i === 0) B.ruin.quad(P(p, -1, y0), P(p, 1, y0), P(p, 1, y1), P(p, -1, y1), m, 0xb3a995, U); if (ends || i === n - 1) B.ruin.quad(P(q, 1, y0), P(q, -1, y0), P(q, -1, y2), P(q, 1, y2), m, 0xb3a995, U); };
    if (op) { if (op[0] > -1) slab(-2, op[0], op[0]); if (hs[i] > op[1] + 0.2) slab(op[1], hs[i], hs[i + 1], true); } else slab(-2, hs[i], hs[i + 1], open && (open((i - 0.5) / n) || open((i + 1.5) / n)));
  }
}
const arch = (c, w, sill, head) => (t) => { const k = Math.abs(t - c) / w; return k < 1 ? [sill, head - (1 - Math.sqrt(1 - k * k)) * Math.min(1.1, head - sill)] : null; };
const either = (...f) => (t) => { for (const g of f) { const v = g(t); if (v) return v; } return null; };
function buildPalace(B) { // after the aerial photographs: split sea front, tall hollow apse, long wall up the slope, low arcade to the west quay
  const y = Math.max(QUAY_Y, height(palace.x, palace.z)) - 0.1, m = M(palace.x, y, palace.z, palace.ry, 0.92), arcP = (cx, cz, R, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * R, cz + Math.sin(a) * R]; }), PI = Math.PI, st = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  // sea front: two leaning stubs around a great ragged breach
  ruinWall(B, [[-5.6, -0.2], [-5.9, 2.2], [-4.3, 3.3], [-3.9, 4.6], [-1.6, 5.5], [1.4, 5.8], [4.2, 5.2], [6.3, 3.4], [6.9, 1]], (t) => { const l = 8.3 - Math.abs(t - 0.36) * 7, q = 8.2 - Math.abs(t - 0.76) * 9, gap = st(0.40, 0.50, t) * (1 - st(0.60, 0.70, t)); return Math.max(1.3, (t < 0.55 ? l : q) * (1 - gap) + 1.5 * gap); }, 0.95, m, 51, null, 0xa39a88);
  // apse: the tallest piece, level on top, crumbling on the right
  ruinWall(B, arcP(0.9, -4.4, 6.3, PI * 1.03, PI * 1.97, 22), (t) => 10.6 - st(0.86, 1, t) * 3.2, 0.95, m, 80, null, 0x958c7c, 0.45);
  ruinWall(B, [[-9.2, -4.6], [-5.4, -4.6]], () => 10.1, 0.95, m, 81, arch(0.62, 0.17, 1.8, 7.6), 0x968d7d, 0.45); ruinWall(B, [[-9.2, -4.6], [-9.4, -8.6]], (t) => 10 - t * 2, 0.9, m, 82, null, 0x968d7d, 0.6);
  // long wall up the slope
  ruinWall(B, [[-5.2, -9.4], [-2.2, -14.5], [1, -19.8]], (t) => 10.8 + t * 2.2 - st(0.93, 1, t) * 2, 0.85, m, 83, arch(0.72, 0.035, 5.2, 7.6), 0xaba08b, 0.5);
  // low arcade beside the quay
  ruinWall(B, [[-6, 2.6], [-11.4, 2.2]], (t) => 4 - t * 0.7 + Math.sin(t * 8) * 0.3, 0.7, m, 90, either(arch(0.2, 0.09, 0, 2.4), arch(0.47, 0.1, 0, 2.3)), 0xa99e8a); ruinWall(B, [[-14, 2.2], [-20.4, 1.6], [-20.8, -1.6]], (t) => 4 - t * 0.6 + Math.sin(t * 11) * 0.25, 0.7, m, 91, either(arch(0.3, 0.06, 0, 2.2), arch(0.88, 0.05, 1.5, 2.7)), 0xaca28e);
  const r = rng(5); for (let i = 0; i < 26; i++) { const x = (r() - 0.5) * 12, z = -7 + r() * 11, q = V(x, 0, z).applyMatrix4(m); if (!prosto(q.x, q.z, 2.1)) { r(); r(); r(); continue; } B.ruin.box(0.3 + r() * 0.6, 0.2 + r() * 0.35, 0.3 + r() * 0.5, x, -0.05, z, new THREE.Matrix4().multiplyMatrices(m, M(0, 0, 0, 0)), 0xb9af9c, 0.8, 2.9); }
}

export function buildVillage(scene, TX) {
  SL = TX.mat.stone_n ? 4 : 1; DX = TX.blizu || null; const r = rng(9), B = bags();
  houses.forEach((s) => house(B, s, r)); buildPalace(B);
  // dressed edge of quay and piers
  const W = MAP.wall; for (let i = 0; i < W.length - 2; i += 2) { const a = V(W[i], -2.4, W[i + 1]), b = V(W[i + 2], -2.4, W[i + 3]), c = b.clone().setY(QUAY_Y), d = a.clone().setY(QUAY_Y); if (height((a.x + b.x) / 2, (a.z + b.z) / 2) > 0.62) continue; B.quay.quad(a, b, c, d, ID, 0xd8ccb4, 1.8, 0.5, 1); B.quay.quad(b, a, d, c, ID, 0xd8ccb4, 1.8, 0.5, 1); }

  // waterside terraces: tiled, straw or canvas roofs on posts
  const coast = MAP.coast, sea = (i) => { const a = coast[Math.max(0, i - 1)], b = coast[Math.min(coast.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; let nx = -(b[1] - a[1]) / l, nz = (b[0] - a[0]) / l; if (height(coast[i][0] + nx * 5, coast[i][1] + nz * 5) > height(coast[i][0] - nx * 5, coast[i][1] - nz * 5)) { nx = -nx; nz = -nz; } return [nx, nz]; };
  const table = (m, x, z, k) => { const T = new THREE.Matrix4().multiplyMatrices(m, M(x, 0, z, (k % 3) * 0.12)); if (DX) DX.miza(B, T, k); else { B.misc.add(new THREE.CylinderGeometry(0.27, 0.27, 0.03, 12).translate(0, 0.46, 0), T, k % 2 ? 0xfaf6ec : 0x3f7f9f); B.misc.add(new THREE.CylinderGeometry(0.29, 0.3, 0.09, 12, 1, true).translate(0, 0.43, 0), T, k % 2 ? 0xf1e8d6 : 0xf4efe2); B.misc.box(0.05, 0.42, 0.05, 0, 0, 0, T, 0x5b4a3a); }
    for (const s of [-1, 1]) { const c = new THREE.Matrix4().multiplyMatrices(T, M(s * 0.47, 0, 0)), col = 0x9c6f47; B.misc.box(0.25, 0.03, 0.25, 0, 0.26, 0, c, 0xd9c49a); for (const a of [-1, 1]) for (const b of [-1, 1]) B.misc.box(0.03, a === s ? 0.56 : 0.26, 0.03, a * 0.11, 0, b * 0.11, c, col); for (const y of [0.4, 0.49]) B.misc.box(0.025, 0.05, 0.25, s * 0.11, y, 0, c, col); } };
  const shade = [0xd08a63, 0xcdb68a, 0xd08a63, 0xf0b93c, 0xd8c7a0]; let last = -9; const terr = [];
  for (let i = 6; i < coast.length - 4; i++) { const [cx, cz] = coast[i]; if (i - last < 5 || r() < 0.45) continue; const [nx, nz] = sea(i), full = prosto(cx - nx * 2.6, cz - nz * 2.6, 3.25), f = full ? 1 : 0.6, o = full ? 2.6 : 1.45, x = cx - nx * o, z = cz - nz * o;   // on a narrow quay one row of tables, clear of the road
    if (height(x, z) > 0.6 || !prosto(x, z, full ? 3.25 : 2.7) || Math.hypot(x - 5, z + 33) < 11 || Math.hypot(x - palace.x, z - palace.z) < 14 || houses.some((h) => Math.hypot(h.x - x, h.z - z) < Math.max(h.w, h.d) * SC * 0.62 + 2.2) || ['konoba', 'bikes', 'boats'].some((k) => Math.hypot(SITES[k].x - x, SITES[k].z - z) < 11)) continue;
    last = i; const ry = Math.atan2(nx, nz), m = M(x, QUAY_Y, z, ry), w = 5 + r() * 3.5, c = shade[(r() * 5) | 0], bag = c === 0xd08a63 ? B.roof : B.misc; terr.push([x, z]);
    bag.quad(V(-w / 2, 1.35, 1.9 * f), V(w / 2, 1.35, 1.9 * f), V(w / 2, 1.85, -1.7 * f), V(-w / 2, 1.85, -1.7 * f), m, c, 2); B.misc.quad(V(w / 2, 1.34, 1.9 * f), V(-w / 2, 1.34, 1.9 * f), V(-w / 2, 1.84, -1.7 * f), V(w / 2, 1.84, -1.7 * f), m, 0x8f7a5c);
    for (const a of [-1, 0, 1]) for (const b of [-1, 1]) B.misc.box(0.1, b > 0 ? 1.36 : 1.8, 0.1, a * (w / 2 - 0.2), 0, b * 1.6 * f, m, 0x7a5a3c);
    if (DX) DX.terasa(B, m, w, f, c);
    for (let k = 0; k < (full ? 6 : 3); k++) table(m, -w / 2 + 0.9 + (k % 3) * (w - 1.8) / 2, full ? (k > 2 ? 0.85 : -0.75) : 0.15, k); }

  /* room for the fish market: a stretch of quay with nothing on it, not far from the pier */
  let mk = null; { let best = -1e9; for (let i = 8; i < coast.length - 8; i++) { const [nx, nz] = sea(i), [x, z] = coast[i]; if (height(x - nx * 2.2, z - nz * 2.2) > 0.9 || height(x - nx * 0.6, z - nz * 0.6) > 0.6) continue; const d = Math.min(9, ...terr.map((t) => Math.hypot(t[0] - x, t[1] - z)), Math.hypot(x - palace.x, z - palace.z) - 8, Math.hypot(x - 5, z + 33) - 3, ...['konoba', 'bikes', 'boats'].map((k) => Math.hypot(SITES[k].x - x, SITES[k].z - z) - 4), ...houses.map((h) => Math.hypot(h.x - x, h.z - z) - Math.max(h.w, h.d) * SC * 0.5 + 1.5)), a = sea(i - 2), b = sea(i + 2), bend = Math.abs(a[0] * b[1] - a[1] * b[0]), q = d - Math.hypot(x + 6, z + 36) * 0.1 - bend * 6 - (Math.hypot(x + 11.5, z + 36.4) < 9 ? 5 : 0); if (q > best) { best = q; mk = [x - nx * 1.0, z - nz * 1.0, Math.atan2(nx, nz)]; } } }
  const mk2 = (() => { let best = -1e9, o = mk; for (let i = 8; i < coast.length - 8; i++) { const [nx, nz] = sea(i), [x, z] = coast[i], w = Math.hypot(x - mk[0], z - mk[1]); if (w < 11 || height(x - nx * 2.6, z - nz * 2.6) > 0.8) continue; const d = Math.min(7, ...terr.map((t) => Math.hypot(t[0] - x, t[1] - z)), Math.hypot(x - palace.x, z - palace.z) - 10, ...['konoba', 'bikes', 'boats'].map((k) => Math.hypot(SITES[k].x - x, SITES[k].z - z) - 4), ...houses.map((h) => Math.hypot(h.x - x, h.z - z) - Math.max(h.w, h.d) * SC * 0.5 + 1)), a = sea(i - 2), b = sea(i + 2), q = d - w * 0.05 - Math.abs(a[0] * b[1] - a[1] * b[0]) * 8 - (Math.hypot(x + 11.5, z + 36.4) < 8 ? 5 : 0) - (Math.hypot(x - 4, z + 34) < 5 ? 5 : 0); if (q > best) { best = q; o = [x - nx * 1.35, z - nz * 1.35, Math.atan2(nx, nz)]; } } return o; })(), taken = (x, z) => Math.hypot(x - mk[0], z - mk[1]) < 5.5 || Math.hypot(x - mk2[0], z - mk2[1]) < 4.5;
  // the working quay: crates, barrels, nets, buoys, bollards, benches
  for (let i = 7; i < coast.length - 5; i += 2) { const [nx, nz] = sea(i), x = coast[i][0] - nx * 0.42, z = coast[i][1] - nz * 0.42; if (height(x, z) > 0.6 || !prosto(x, z, 1.7) || Math.hypot(x - palace.x, z - palace.z) < 13) continue; B.misc.add(new THREE.CylinderGeometry(0.1, 0.075, 0.26, 8).translate(0, 0.13, 0), M(x, QUAY_Y, z), 0x3b4146); B.misc.add(new THREE.SphereGeometry(0.115, 8, 5).scale(1, 0.55, 1), M(x, QUAY_Y + 0.27, z), 0x4a5157); }
  for (let i = 9; i < coast.length - 6; i += 3) { if (r() < 0.45) continue; const [nx, nz] = sea(i), x = coast[i][0] - nx * 1.15, z = coast[i][1] - nz * 1.15; if (height(x, z) > 0.6 || !prosto(x, z, 2.1) || terr.some((t) => Math.hypot(t[0] - x, t[1] - z) < 4.6) || Math.hypot(x - palace.x, z - palace.z) < 13 || Math.hypot(x - SITES.bikes.x, z - SITES.bikes.z) < 10 || Math.hypot(x - 5, z + 33) < 5 || taken(x, z)) continue;
    const m = M(x, QUAY_Y, z, Math.atan2(nx, nz)), k = r();
    if (k < 0.34) { for (const [a, b, c, h] of [[-0.28, 0, 0, 0xb98d5c], [0.22, 0, 0.05, 0x3f7f9f], [-0.05, 0.27, 0.02, 0xc49a68]]) { for (let q = 0; q < 3; q++) for (const s of [-1, 1]) B.misc.box(0.46, 0.07, 0.025, a, b + 0.01 + q * 0.09, c + s * 0.17, m, h, 0.85); for (const s of [-1, 1]) B.misc.box(0.025, 0.25, 0.34, a + s * 0.22, b, c, m, h, 0.8); B.misc.box(0.43, 0.03, 0.33, a, b + 0.02, c, m, 0x6e553a); } for (let q = 0; q < 7; q++) B.misc.add(new THREE.SphereGeometry(0.06, 6, 4).scale(1.9, 0.6, 0.8), new THREE.Matrix4().multiplyMatrices(m, M(-0.2 + r() * 0.34, 0.47, -0.08 + r() * 0.2, r() * 3)), q % 2 ? 0xb9c6cd : 0x8fa3ae); }
    else if (k < 0.6) { for (let q = 0; q < 9; q++) B.misc.add(new THREE.TorusGeometry(0.16 + r() * 0.24, 0.045, 5, 11).rotateX(Math.PI / 2 + (r() - 0.5) * 0.5), new THREE.Matrix4().multiplyMatrices(m, M((r() - 0.5) * 0.4, 0.06 + q * 0.035, (r() - 0.5) * 0.3)), [0x2f6f73, 0x3f8a80, 0x27585f][q % 3]); for (let q = 0; q < 6; q++) B.misc.add(new THREE.SphereGeometry(0.065, 7, 5), new THREE.Matrix4().multiplyMatrices(m, M((r() - 0.5) * 0.8, 0.28 + r() * 0.12, (r() - 0.5) * 0.6)), q % 2 ? 0xe8792f : 0xf2ead8); }
    else if (k < 0.78) { for (const [a, c] of [[-0.24, 0], [0.2, 0.08]]) { const mm2 = new THREE.Matrix4().multiplyMatrices(m, M(a, 0, c)); B.misc.add(new THREE.LatheGeometry([[0.15, 0], [0.2, 0.15], [0.21, 0.28], [0.2, 0.41], [0.15, 0.55]].map(([q, y]) => new THREE.Vector2(q, y)), 10), mm2, 0x8a5f3c); B.misc.add(new THREE.CircleGeometry(0.15, 10).rotateX(-Math.PI / 2).translate(0, 0.545, 0), mm2, 0xa9794e); for (const y of [0.12, 0.42]) B.misc.add(new THREE.CylinderGeometry(0.206, 0.206, 0.03, 10, 1, true).translate(0, y, 0), mm2, 0x3d3a37); } }
    else { for (let q = 0; q < 3; q++) B.misc.box(1.3, 0.035, 0.1, 0, 0.3, -0.12 + q * 0.12, m, 0x9a6b42); for (let q = 0; q < 2; q++) B.misc.box(1.3, 0.1, 0.03, 0, 0.44 + q * 0.13, -0.2, m, 0x9a6b42); for (const s of [-1, 1]) { B.misc.box(0.05, 0.3, 0.34, s * 0.52, 0, 0, m, 0x2e3338); B.misc.box(0.05, 0.42, 0.05, s * 0.52, 0.26, -0.21, m, 0x2e3338); } } }

  const cars = [];
  // cars and vans on the street and by the ferry pier
  const CAR = [0xf4f4f2, 0xf4f4f2, 0x30363c, 0x8f969c, 0x2f5f8f, 0xb23a2c, 0xe3c23a], st = MAP.street;
  for (let i = 4; i < st.length - 3; i += 1) { if (r() < 0.62) continue; const a = st[i], b = st[i + 1], ry = Math.atan2(b[0] - a[0], b[1] - a[1]), x = a[0] + Math.cos(ry) * PARK, z = a[1] - Math.sin(ry) * PARK, van = r() < 0.2; if (!prosto(x, z, 1.8) || (PARK > 2 && Math.hypot(x - palace.x, z - palace.z) < 13) || Math.hypot(x + 9, z + 38) < 12 || Math.hypot(SITES.bakery.x + Math.sin(SITES.bakery.ry) * 4 - x, SITES.bakery.z + Math.cos(SITES.bakery.ry) * 4 - z) < 7 || houses.some((h) => Math.hypot(h.x - x, h.z - z) < Math.min(h.w, h.d) * SC * 0.5 + 1.4)) continue; cars.push([x, z]); const m = M(x, groundAt(x, z), z, ry), c = van ? [0xe9e6dc, 0x6f9fb0, 0xc9b27c][(r() * 3) | 0] : CAR[(r() * CAR.length) | 0]; if (DX) DX.avti.push([x, groundAt(x, z), z, ry, Math.abs(Math.sin(x * 12.9 + z * 7.3)) * 0.999]); if (DX) { if (cars.length % 2) { B.misc.box(0.17, 0.74, 0.12, 0.6, 0, 1.12, m, 0xf2f5f4); B.misc.box(0.13, 0.15, 0.02, 0.6, 0.5, 1.055, m, 0x46c46a); } continue; } if (van) { B.misc.box(0.875, 0.09, 2.31, 0, 0.42, 0, m, 0x2f6f8a); B.misc.box(0.89, 0.24, 0.62, 0, 0.6, -0.1, m, 0x222a30); B.misc.box(0.6, 0.24, 0.02, 0, 0.6, -1.155, m, 0x222a30); B.misc.box(0.8, 0.26, 0.03, 0, 0.6, 1.145, m, 0x222a30); } B.misc.box(0.86, van ? 0.78 : 0.36, van ? 2.3 : 2, 0, 0.14, 0, m, c, 0.75); if (!van) B.misc.box(0.74, 0.27, 1.05, 0, 0.5, -0.1, m, 0x222a30); else B.misc.box(0.88, 0.26, 0.5, 0, 0.6, 0.75, m, 0x222a30); for (const a of [-1, 1]) for (const b2 of [-1, 1]) B.misc.add(new THREE.CylinderGeometry(0.155, 0.155, 0.1, 10).rotateZ(Math.PI / 2), new THREE.Matrix4().multiplyMatrices(m, M(a * 0.4, 0.155, b2 * 0.66)), 0x1d2023); for (const a of [-1, 1]) { B.misc.box(0.36, 0.035, 0.03, a * 0.19, 0.36, van ? 1.15 : 1.0, m, 0xf4fbff); B.misc.box(0.36, 0.035, 0.03, a * 0.19, 0.36, van ? -1.15 : -1.0, m, 0xd83324); } B.misc.box(0.25, 0.065, 0.03, 0, 0.21, van ? -1.155 : -1.005, m, 0x46c46a); if (cars.length % 2) { B.misc.box(0.17, 0.74, 0.12, 0.6, 0, 1.12, m, 0xf2f5f4); B.misc.box(0.13, 0.15, 0.02, 0.6, 0.5, 1.055, m, 0x46c46a); } }

  // kayaks and dinghies pulled up on the quay
  for (let i = 0; i < 16; i++) { const j = 10 + ((r() * (coast.length - 20)) | 0), [nx, nz] = sea(j), x = coast[j][0] - nx * 1.5, z = coast[j][1] - nz * 1.5; if (height(x, z) > 0.6 || !prosto(x, z, 3.6) || terr.some((t) => Math.hypot(t[0] - x, t[1] - z) < 5) || Math.hypot(x - palace.x, z - palace.z) < 13 || Math.hypot(x - 4.2, z + 35) < 5.5 || taken(x, z)) continue; for (let k = 0; k < 3; k++) { const m = M(x + nz * k * 0.62, QUAY_Y + 0.12, z - nx * k * 0.62, Math.atan2(nx, nz) + 0.2); B.misc.add(new THREE.SphereGeometry(1, 7, 5).scale(0.2, 0.12, 1.05), m, [0xe8b52a, 0xd8432f, 0xe87a2a, 0x3b8fb8][(r() * 4) | 0], (a, b) => 0.75 + b * 2); } }

  // lamps along the street
  const halo = [], disc = new Bag(), lamp = (x, y, z, pole = true) => { if (pole) { if (DX) DX.svetilka(B, x, y, z); else { B.misc.box(0.08, 1.9, 0.08, x, y, z, ID, 0x35393d); B.glow.box(0.17, 0.26, 0.17, x, y + 1.92, z, ID, 0xffffff, 1.3); } disc.quad(V(x - 3.4, y + 0.07, z + 3.4), V(x + 3.4, y + 0.07, z + 3.4), V(x + 3.4, y + 0.07, z - 3.4), V(x - 3.4, y + 0.07, z - 3.4), ID, 0xffffff, 6.8); } halo.push(x, y + (pole ? 2.05 : 0), z); };
  for (let i = 5; i < coast.length - 3; i += 5) { const [nx, nz] = sea(i), x = coast[i][0] - nx * 0.7, z = coast[i][1] - nz * 0.7; if (height(x, z) < 0.6 && prosto(x, z, 1.75)) lamp(x, QUAY_Y, z); }

  const tex = { glow: glowTex() }, L = (n) => { const m = new THREE.MeshLambertMaterial({ vertexColors: true }); if (n) { m.map = TX.mat[n]; m.color.setScalar(1.55); if (TX.mat[n + '_n']) { m.normalMap = TX.mat[n + '_n']; m.normalScale.set(1.1, 1.1); } } return m; };
  const mats = { misc: L(), glow: new THREE.MeshBasicMaterial({ vertexColors: true, color: 0x33424d }), halo: new THREE.PointsMaterial({ map: tex.glow, color: 0xffb36b, size: 3, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }), disc: new THREE.MeshBasicMaterial({ map: tex.glow, color: 0xffa552, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }) };
  const mm = { stone: L('stone'), ruin: L('ruin'), plain: L('plaster'), brick: L('brick'), roof: L('roof'), quay: L('quay') }; if (DX) { Object.assign(mm, DX.mm); DX.steklo(mats.glow); halo.push(...DX.luci); }

  /* trees that belong to houses, placed where nothing stands */
  const garden = [], G3 = rng(77); for (const h of houses) { if (h.kiosk || h.open) continue; const at = (dx, dz) => [h.x + (Math.cos(h.ry) * dx + Math.sin(h.ry) * dz) * SC, h.z + (-Math.sin(h.ry) * dx + Math.cos(h.ry) * dz) * SC], free = (x, z, d) => height(x, z) > 0.55 && !houses.some((o) => Math.hypot(o.x - x, o.z - z) < Math.min(o.w, o.d) * SC * 0.5 + d) && !st.some((q) => Math.hypot(q[0] - x, q[1] - z) < 2.1);
    if (G3() < 0.5) { const s = G3() < 0.5 ? -1 : 1, [x, z] = at(s * (h.w / 2 + 1.3), -h.d * 0.3); if (free(x, z, 0.5)) garden.push(['c', x, z, 0.95 + G3() * 0.55, G3()]); } if (G3() < 0.5) { const [x, z] = at((G3() - 0.5) * h.w, -h.d / 2 - 2.4); if (free(x, z, 0.8)) garden.push(['o', x, z, 0.9 + G3() * 0.5, G3()]); }
    if (!h.id && !h.porch && !h.vine && G3() < 0.4) { const s = G3() < 0.5 ? -1 : 1, [x, z] = at(s * (h.w / 2 - 0.5), h.d / 2 + 0.12); if (Math.abs(height(x, z) - h.y) < 0.8) garden.push(['v', x, z, 0.82 + G3() * 0.35, h.ry]); } }
  const chimneys = houses.filter((h) => !h.kiosk && !h.open && h.k < 0.62).map((h) => { const H = Math.min(2.7, h.d * 0.27 + 0.25), p = V(h.w * 0.24, h.h + H * 0.5 + 1.5, -h.d * 0.12).applyMatrix4(M(h.x, h.y, h.z, h.ry, SC)); return [p.x, p.y, p.z]; });
  /* the lamp on top of the apse, dark until somebody lights it */
  const lampAt = (() => { const y = Math.max(QUAY_Y, height(palace.x, palace.z)) - 0.1; return V(0.9, 10.7, -10.7).applyMatrix4(M(palace.x, y, palace.z, palace.ry, 0.92)); })(); { const b = B.misc, m = M(lampAt.x, lampAt.y, lampAt.z, palace.ry, 0.9); b.add(new THREE.CylinderGeometry(0.42, 0.5, 0.35, 8).translate(0, 0.1, 0), m, 0x8d8474); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; b.box(0.06, 1.1, 0.06, Math.cos(a) * 0.36, 0.25, Math.sin(a) * 0.36, m, 0x2f2a26); } b.add(new THREE.ConeGeometry(0.55, 0.5, 8).translate(0, 1.6, 0), m, 0x3a332d); b.add(new THREE.SphereGeometry(0.08, 7, 5).translate(0, 1.9, 0), m, 0x3a332d); }
  const flame = new THREE.Group(); flame.visible = false; { const core = new THREE.Mesh(new THREE.SphereGeometry(0.27, 10, 8).scale(1, 1.4, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 3.4, 1.5) })), sp = (s, o, c) => { const q = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex.glow, color: c, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending })); q.scale.setScalar(s); return q; }; flame.add(core, sp(5, 0.95, 0xffc26a), sp(19, 0.34, 0xffa24a)); flame.position.set(lampAt.x, lampAt.y + 0.75, lampAt.z); scene.add(flame); }

  sea.mk = mk; sea.terr = terr; sea.cars = cars; sea.houses = houses.map((h) => [h.x, h.z, Math.max(h.w, h.d) * SC * 0.5]); sea.mk2 = mk2; const parts = {};
  for (const id of ['konoba', 'bikes', 'workshop']) {
    const s = SITES[id], g = new THREE.Group(); g.position.set(s.x, s.y, s.z); g.rotation.y = s.ry; g.scale.setScalar(SC); scene.add(g); const p = (parts[id] = { group: g });
    if (s.awning) { const b = new Bag(), n = 9, w = s.w * 0.94; for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * (w / n); b.box(w / n, 0.07, 1.75, x, 0, 0.87, ID, s.awning[i % 2]); b.box(w / n, 0.26, 0.05, x, -0.2, 1.73, ID, s.awning[i % 2]); } p.awning = b.mesh(mats.misc); p.awning.matrixAutoUpdate = true; p.awning.position.set(0, 2.5, s.d / 2 + 0.04); p.awning.rotation.x = 0.26; g.add(p.awning); }
    { const b = bags(), dx = DX; DX = null; house(b, { x: id === 'workshop' ? -s.w / 2 - 1.6 : s.w / 2 - 1.5, y: id === 'workshop' ? 0 : s.h + 0.15, z: 0, ry: 0, scale: 1, w: 2.8, h: 2.3, d: 2.8, drop: id === 'workshop' ? 3 : 0.6, floors: 1, mat: s.mat === 'brick' ? 'plain' : s.mat, wall: s.wall, look: 1, area: 50, hip: false, roof: s.roof, shutter: s.shutter, id: 1, k: 0.3 }, r); DX = dx;
      p.annex = new THREE.Group(); for (const k of ['stone', 'plain', 'roof']) if (b[k].p.length) p.annex.add(b[k].mesh(mm[k])); p.annex.add(b.misc.mesh(mats.misc), b.glow.mesh(mats.glow, false, false)); p.annex.visible = false; g.add(p.annex); }
    { const b = new Bag(), D = s.d / 2 + 0.4, H = Math.min(2.6, s.d * 0.27 + 0.25), P = (x, t) => V(x, s.h + H * t + 0.05, D * (1 - t)); b.quad(P(-1.7, 0.2), P(0.5, 0.12), P(0.7, 0.82), P(-1.5, 0.9), ID, 0x3f7fb0); b.quad(P(1, 0.3), P(2, 0.26), P(1.95, 0.7), P(1.05, 0.74), ID, 0x3d2c22); p.tarp = b.mesh(mats.misc); p.tarp.visible = false; g.add(p.tarp); }
  }
  const k = SITES.konoba, km = M(k.x, k.y, k.z, k.ry, SC); for (let i = 0; i < 14; i++) { const t = i / 13, q = V((t - 0.5) * 8, 2.9 - Math.sin(t * Math.PI * 2) ** 2 * 0.35, k.d / 2 + 3.4).applyMatrix4(km); lamp(q.x, q.y, q.z, false); }
  { const b = new Bag(); for (const x of [-4, 0, 4]) b.box(0.08, 2.95, 0.08, x, 0, k.d / 2 + 3.4, ID, 0x6d4c33); parts.konoba.poles = b.mesh(mats.misc); parts.konoba.group.add(parts.konoba.poles); }

  for (const k in mm) if (B[k].p.length) scene.add(B[k].mesh(mm[k])); const miscMesh = B.misc.mesh(mats.misc); if (DX) { /* drobnarije po odsekih, narisane samo od blizu */ const S = DX.drobno = [], b = B.drob, D = new Map(), n = b.p.length / 3; for (let i = 0; i < n; i += 3) { const k = Math.floor(b.p[i * 3] / 16) + '|' + Math.floor(b.p[i * 3 + 2] / 16); if (!D.has(k)) D.set(k, new Bag()); const o = D.get(k); for (let j = i * 3; j < i * 3 + 9; j++) { o.p.push(b.p[j]); o.n.push(b.n[j]); o.c.push(b.c[j]); } for (let j = i * 2; j < i * 2 + 6; j++) o.u.push(b.u[j]); } for (const [k, o] of D) { const [x, z] = k.split('|').map(Number), q = o.mesh(mats.misc, false, true); S.push([(x + 0.5) * 16, (z + 0.5) * 16, q]); scene.add(q); } }
  scene.add(miscMesh, B.glow.mesh(mats.glow, false, false));
  const discs = disc.mesh(mats.disc, false, false); discs.renderOrder = 2; scene.add(discs);
  const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute(halo, 3)); const halos = new THREE.Points(hg, mats.halo); halos.renderOrder = 4; halos.matrixAutoUpdate = false; scene.add(halos);
  const hit = Object.entries(SITES).map(([id, s]) => { const m = new THREE.Mesh(new THREE.BoxGeometry((s.w + 1) * SC, (s.h + 2.4) * SC, (s.d + 3) * SC)); m.position.set(s.x, s.y + (s.h / 2 + 1) * SC, s.z); m.rotation.y = s.ry; m.updateMatrixWorld(); m.userData.id = id; return m; });
  return { misc: miscMesh, mats, parts, hit, tex, sea, garden, chimneys, flame, coast, overlays: [discs, halos, flame] };
}
