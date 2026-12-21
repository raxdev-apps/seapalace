/* Vessels: lofted hulls, one instanced mesh per type, and the traffic that sails them.
   Boats move on wall time, not on the game clock, so they never race. 1 unit = 2 m. */
import * as THREE from 'three';
import { Bag, V, M, ID, rng } from './geo.js';
import { palace } from './village.js';
import { MAP, height } from './terrain.js';

const WHITE = 0xf7f5ef, TEAK = 0xb08355, GLASS = 0x16222c, NAVY = 0x1f3a56, STEEL = 0xc9cdd0, DARK = 0x2b3036;
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

/* ---------- modelling ---------- */
/* hull lofted from stern (u 0) to bow (u 1); colour bands follow the waterline */
function hull(b, o) {
  const { L, W, H, D = 0.35, tr = 0.8, sheer = 0.35, rake = 0.5, full = 2.3, x: ox = 0, y: oy = 0, z: oz = 0, top = WHITE, band = NAVY, boot = 0x7a2f2a, deck = TEAK, n = 12, rail = 0xffffff, line = 0.8, open = 0 } = o;
  const wid = (u) => W / 2 * (u < 0.42 ? lerp(tr, 1, Math.sin(u / 0.42 * Math.PI / 2)) : Math.pow(Math.max(0, 1 - Math.pow((u - 0.42) / 0.58, full)), 0.85));
  const shy = (u) => H * (1 + sheer * Math.pow(Math.max(0, u - 0.3) / 0.7, 2) + 0.08 * Math.pow(Math.max(0, 0.3 - u) / 0.3, 2)), keel = (u) => D * Math.pow(Math.max(0, Math.sin(Math.PI * clamp(0.12 + u * 0.88))), 0.5);
  const P = (u, y, s) => { const h = shy(u), d = keel(u), t = clamp((h - y) / (h + d)); return V(ox + s * wid(u) * Math.pow(Math.max(0, 1 - Math.pow(t, 3.2)), 0.6) * (1 - 0.1 * t), oy + y, oz + (u - 0.5) * L + rake * Math.pow(u, 5) * (1 - t) * 0.55); };
  const lev = (u) => { const h = shy(u); return [h, h * line, H * 0.26, H * 0.14, -keel(u) * 0.45, -keel(u)]; }, cols = [top, top, band, boot, boot]; if (o.stripe) cols[0] = o.stripe;
  const N = (u, y, s) => { const e = 0.02, a = P(clamp(u + e), y, s).sub(P(clamp(u - e), y, s)), c = P(u, y + 0.03, s).sub(P(u, y - 0.03, s)); const q = a.cross(c); if (q.x * s < 0) q.negate(); if (u > 0.985) q.set(s * 0.5, 0.05, 0.9); return q.normalize(); };
  const col = new THREE.Color(), put = (p, q) => { b.p.push(p.x, p.y, p.z); b.n.push(q.x, q.y, q.z); b.c.push(col.r, col.g, col.b); b.u.push(0, 0); };
  for (const s of [1, -1]) for (let i = 0; i < n; i++) {
    const u0 = i / n, u1 = (i + 1) / n, a = lev(u0), c = lev(u1);
    for (let k = 0; k < 5; k++) { col.set(cols[k]); const A = [P(u0, a[k], s), N(u0, a[k], s)], B = [P(u1, c[k], s), N(u1, c[k], s)], C = [P(u1, c[k + 1], s), N(u1, c[k + 1], s)], E = [P(u0, a[k + 1], s), N(u0, a[k + 1], s)]; for (const q of s > 0 ? [A, C, E, A, B, C] : [A, E, C, A, C, B]) put(...q); }
    const p = P(u0, a[0], s), q = P(u1, c[0], s), pi = p.clone(), qi = q.clone(); pi.x = ox + (p.x - ox) * 0.9; qi.x = ox + (q.x - ox) * 0.9; if (s < 0) b.quad(p, q, qi, pi, ID, rail); else b.quad(q, p, pi, qi, ID, rail);
    const dn = -H * (open || 0.1), pd = pi.clone().setY(pi.y + dn), qd = qi.clone().setY(qi.y + dn); if (s < 0) b.quad(pi, qi, qd, pd, ID, open ? rail : 0xdedacf, 2, 1, 0.7); else b.quad(qi, pi, pd, qd, ID, open ? rail : 0xdedacf, 2, 1, 0.7);
    if (s > 0) { const m = (v) => V(2 * ox - v.x, v.y, v.z); b.quad(pd, m(pd), m(qd), qd, ID, deck); }
  }
  const a = lev(0); for (let k = 0; k < 5; k++) { col.set(cols[k]).multiplyScalar(0.88); const q = [P(0, a[k + 1], 1), P(0, a[k + 1], -1), P(0, a[k], -1), P(0, a[k], 1)], back = V(0, 0, -1); for (const i of [0, 1, 2, 0, 2, 3]) put(q[i], back); }   // explicit normal: the keel end has no width
  return shy;
}
/* tapered cabin with an optional dark window band; f: how much the front leans back */
function cab(b, w, l, h, y, z, c, o = {}) {
  const { tw = 0.84, f = 0.5, a = 0.12, win, x = 0, roof = c } = o, ring = (t, g = 0) => { const W = w / 2 * lerp(1, tw, t) + g, z0 = z - l / 2 + a * t * h - g, z1 = z + l / 2 - f * t * h + g, Y = y + h * t; return [V(x - W, Y, z0), V(x + W, Y, z0), V(x + W, Y, z1), V(x - W, Y, z1)]; };
  const wall = (p, q, k) => { for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; b.quad(p[j], p[i], q[i], q[j], ID, k, 2, 0.94, 1); } };
  const lo = ring(0), hi = ring(1); wall(lo, hi, c); b.quad(hi[0], hi[3], hi[2], hi[1], ID, roof); if (win) wall(ring(win[0], 0.012), ring(win[1], 0.012), GLASS);
}
function rod(b, p, q, r0, c, r1 = r0, seg = 5) { const d = q.clone().sub(p), l = d.length(); b.add(new THREE.CylinderGeometry(r1, r0, l, seg, 1, true).translate(0, l / 2, 0), new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())).setPosition(p), c); }
const SH = [0xe2725b, 0xf2efe6, 0x3b7ea1, 0xf0b44c, 0x5aa58c, 0xd96a8a];
function man(b, x, y, z, k, sit) { const c = SH[k % 6], h = sit ? 0.42 : 0.62; b.add(new THREE.CylinderGeometry(0.09, 0.13, h, 5, 1, true).translate(0, h / 2, 0), M(x, y, z), c); b.add(new THREE.OctahedronGeometry(0.115, 1).translate(0, h + 0.1, 0), M(x, y, z), 0xc99a74); }
function rails(b, W, z0, z1, y, h = 0.42) { for (const s of [-1, 1]) { rod(b, V(s * W, y + h, z0), V(s * W, y + h, z1), 0.018, STEEL, 0.018, 4); for (let z = z0; z <= z1 + 0.01; z += (z1 - z0) / Math.max(1, Math.round((z1 - z0) / 1.1))) rod(b, V(s * W, y, z), V(s * W, y + h, z), 0.014, STEEL, 0.014, 3); } }
/* curved sail between three corners, visible from both sides */
function sail(b, tack, head, clew, belly, c) {
  const n = 7, m = 4, P = (i, j) => { const v = i / n, u = j / m, a = tack.clone().lerp(head, v), e = clew.clone().lerp(head, v); const p = a.lerp(e, u); p.x += belly * Math.sin(Math.PI * Math.pow(u, 0.75)) * Math.sin(Math.PI * Math.min(1, 0.18 + v * 0.8)); return p; };
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const q = [P(i, j), P(i, j + 1), P(i + 1, j + 1), P(i + 1, j)], f = i % 2 ? 0.965 : 1; b.quad(q[0], q[1], q[2], q[3], ID, c, 2, f, f); b.quad(q[1], q[0], q[3], q[2], ID, c, 2, f, f); for (let k = b.n.length - 36; k < b.n.length; k += 3) { b.n[k] *= 0.45; b.n[k + 1] = 0.8; b.n[k + 2] *= 0.45; } }   // cloth lets light through: shade it mostly from the sky
}
const rig = (b, z, y, h, bow, stern, cover, boom = 2.4) => { rod(b, V(0, y, z), V(0, h, z), 0.045, 0xe9e7e1, 0.03, 6); for (const k of [0.45, 0.72]) rod(b, V(-0.5, h * k, z - 0.05), V(0.5, h * k, z - 0.05), 0.02, 0xe9e7e1, 0.02, 4); rod(b, V(0, h, z), bow, 0.012, STEEL, 0.012, 3); rod(b, V(0, h, z), stern, 0.012, STEEL, 0.012, 3); for (const s of [-1, 1]) { rod(b, V(0, h * 0.97, z), V(s * 0.5, h * 0.72, z - 0.05), 0.01, STEEL, 0.01, 3); rod(b, V(s * 0.5, h * 0.72, z - 0.05), V(s * 0.82, 0.6, z - 0.1), 0.01, STEEL, 0.01, 3); } rod(b, V(0, y + 0.95, z - 0.05), V(0, y + 1.0, z - boom), 0.045, 0xe9e7e1); if (cover) rod(b, V(0, y + 1.08, z - 0.1), V(0, y + 1.1, z - boom + 0.1), 0.13, cover, 0.08, 6); };
const wheel = (b, x, y, z, r = 0.2) => { b.add(new THREE.TorusGeometry(r, 0.018, 4, 10), M(x, y, z), DARK); b.box(0.05, r, 0.05, x, y - r, z, ID, WHITE); };
const outboard = (b, x, z) => { b.box(0.18, 0.3, 0.22, x, 0.32, z, ID, DARK); b.box(0.08, 0.5, 0.1, x, -0.15, z, ID, 0x4a5058); };

const MODEL = {
  sloop: (navy) => (b) => {
    const cv = navy ? 0xe9e2d2 : 0x2f5680; hull(b, { L: 6, W: 1.95, H: 0.56, D: 0.3, tr: 0.82, rake: 0.5, sheer: 0.3, top: navy ? NAVY : WHITE, band: navy ? 0xd9d4c6 : 0x2f5680, deck: 0xe9e4d8 });
    cab(b, 1.12, 2.5, 0.27, 0.54, 0.55, WHITE, { f: 2.4, tw: 0.78, win: [0.3, 0.78] }); b.box(1.3, 0.03, 1.75, 0, 0.51, -1.75, ID, TEAK); for (const s of [-1, 1]) b.box(0.3, 0.16, 1.5, s * 0.52, 0.53, -1.6, ID, 0xf1ece0);
    for (const s of [-1, 1]) wheel(b, s * 0.33, 0.86, -2.25, 0.17); b.box(0.3, 0.2, 0.42, 0, 0.53, -1.7, ID, TEAK); cab(b, 1.15, 0.5, 0.36, 0.8, -0.72, cv, { f: 0.9, tw: 0.8 });
    b.box(1.35, 0.04, 1.2, 0, 1.5, -1.9, ID, cv); for (const s of [-1, 1]) for (const z of [-2.4, -1.4]) rod(b, V(s * 0.62, 0.56, z), V(s * 0.62, 1.5, z), 0.016, STEEL, 0.016, 3);
    rig(b, 0.75, 0.8, 8.6, V(0, 0.8, 3.3), V(0, 0.62, -2.95), cv); rod(b, V(0, 1, 3.15), V(0, 8, 0.95), 0.045, WHITE, 0.02, 5); rails(b, 0.86, -2.6, 1.4, 0.56, 0.32); b.box(0.5, 0.05, 0.3, 0, 0.72, 2.5, ID, DARK);
  },
  sails: (b) => { sail(b, V(0, 1.85, 0.68), V(0, 8.4, 0.72), V(0.42, 1.85, -1.75), 0.34, 0xfffcf4); sail(b, V(0, 0.95, 3.2), V(0, 7.9, 0.95), V(0.62, 1.1, 0.15), 0.42, 0xfbf6ea); man(b, 0.32, 0.62, -2.45, 2); man(b, -0.5, 0.62, -1.5, 0, 1); man(b, 0.5, 0.62, -1.3, 3, 1); },
  cat: (b) => {
    for (const s of [-1, 1]) hull(b, { L: 6.8, W: 0.78, H: 0.72, D: 0.25, tr: 0.7, rake: 0.1, sheer: 0.12, full: 2.8, x: s * 1.45, band: 0x9db4c2, deck: 0xece8dd, n: 10 }); b.box(2.5, 0.34, 4.2, 0, 0.36, -0.9, ID, WHITE, 0.6); b.box(3, 0.03, 1.7, 0, 0.71, -2.1, ID, TEAK);
    b.quad(V(-1.15, 0.6, 2.5), V(1.15, 0.6, 2.5), V(1.1, 0.62, 1.25), V(-1.1, 0.62, 1.25), ID, 0x59636b); rod(b, V(-1.45, 0.66, 2.55), V(1.45, 0.66, 2.55), 0.05, STEEL);
    cab(b, 3, 2.9, 0.78, 0.7, 0.1, WHITE, { f: 1.5, tw: 0.84, win: [0.28, 0.82] }); b.box(2.9, 0.07, 1.9, 0, 1.5, -1.9, ID, WHITE); for (const s of [-1, 1]) rod(b, V(s * 1.3, 0.72, -2.7), V(s * 1.3, 1.5, -2.7), 0.035, WHITE); b.box(1.5, 0.2, 0.5, 0, 0.72, -2.6, ID, 0xf1ece0); b.box(0.8, 0.26, 0.5, -0.5, 0.72, -1.9, ID, TEAK);
    rig(b, 0.55, 1.45, 9.8, V(0, 0.7, 2.5), V(0, 1.55, -2.75), 0x3c4850, 2.9); rod(b, V(0, 0.9, 2.45), V(0, 9.2, 0.75), 0.07, WHITE, 0.03, 5); wheel(b, 0.95, 1.85, -1, 0.17); man(b, 0.6, 0.74, -2.2, 1); man(b, -1, 0.74, -2.5, 4, 1);
  },
  cruiser: (b) => {
    hull(b, { L: 5.6, W: 1.95, H: 0.66, D: 0.25, tr: 0.92, rake: 0.8, sheer: 0.35, band: 0x2b3036, deck: 0xece8dd, line: 0.62 }); cab(b, 1.45, 2.6, 0.55, 0.66, 0.35, WHITE, { f: 2.3, tw: 0.8, win: [0.35, 0.9] }); b.box(1.5, 0.03, 1.6, 0, 0.62, -1.8, ID, TEAK);
    cab(b, 1.2, 1.3, 0.1, 1.22, -0.2, WHITE, {}); cab(b, 1.1, 0.12, 0.28, 1.3, 0.35, GLASS, { f: 0.7 }); b.box(0.95, 0.18, 0.34, 0, 1.3, -0.55, ID, 0xf1ece0); b.box(1.3, 0.2, 0.42, 0, 0.64, -2.35, ID, 0xf1ece0); b.box(1.2, 0.09, 1, 0, 0.98, 1.3, ID, 0xe7d9bf); b.box(1.7, 0.05, 0.42, 0, 0.14, -2.95, ID, TEAK);
    for (const s of [-1, 1]) rod(b, V(s * 0.72, 0.7, -1.1), V(s * 0.5, 1.9, -0.8), 0.04, WHITE); rod(b, V(-0.5, 1.9, -0.8), V(0.5, 1.9, -0.8), 0.04, WHITE); rails(b, 0.72, 0.6, 1.9, 0.8, 0.22);
  },
  rib: (b) => { for (const s of [-1, 1]) { rod(b, V(s * 0.42, 0.22, -1.1), V(s * 0.42, 0.24, 0.55), 0.15, 0xd8d9d6, 0.15, 7); rod(b, V(s * 0.42, 0.24, 0.5), V(0, 0.36, 1.25), 0.15, 0xd8d9d6, 0.12, 7); } b.box(0.62, 0.05, 1.8, 0, 0.1, -0.2, ID, 0x8f979c); b.box(0.28, 0.42, 0.24, 0, 0.12, -0.1, ID, WHITE); b.box(0.5, 0.2, 0.22, 0, 0.12, -0.62, ID, DARK); outboard(b, 0, -1.2); man(b, 0, 0.16, -0.42, 1); man(b, 0.12, 0.16, 0.4, 3, 1); },
  pasara: (c, st) => (b) => { hull(b, { L: 2.7, W: 1.08, H: 0.36, D: 0.16, tr: 0.34, rake: 0.18, sheer: 0.5, top: c, stripe: st, band: st, boot: 0x5f2f2a, deck: 0x9c7046, rail: 0x7d5432, n: 9, open: 0.45, line: 0.72 }); for (const z of [-0.75, 0.1, 0.7]) b.box(z > 0.5 ? 0.6 : 0.88, 0.05, 0.2, 0, 0.3, z, ID, 0x8b6243); b.box(0.32, 0.26, 0.42, 0, 0.2, -0.32, ID, 0xb8885a); outboard(b, 0, -1.38); b.add(new THREE.TorusGeometry(0.16, 0.05, 5, 9).rotateX(Math.PI / 2), M(0.12, 0.27, 0.42), 0x3f8f7a); for (const s of [-1, 1]) b.add(new THREE.SphereGeometry(0.08, 6, 4), M(s * 0.56, 0.24, -0.1), 0xe8782f); },
  fisher: (b) => {
    hull(b, { L: 5.2, W: 1.75, H: 0.68, D: 0.35, tr: 0.7, rake: 0.4, sheer: 0.55, top: 0x2f6f8f, stripe: WHITE, band: WHITE, deck: 0x9c7046, rail: 0x7d5432, open: 0.3 }); cab(b, 1.05, 1.15, 0.95, 0.5, 0.55, WHITE, { f: 0.12, tw: 0.92, win: [0.52, 0.85], roof: 0x2f6f8f }); b.box(1.15, 0.05, 1.3, 0, 1.45, 0.5, ID, 0x2f6f8f);
    rod(b, V(0, 1.5, 0.35), V(0, 2.7, 0.3), 0.03, 0xd9c9a4); for (const s of [-1, 1]) rod(b, V(s * 0.62, 0.5, -2), V(s * 0.45, 1.6, -2.15), 0.035, 0xe8782f); rod(b, V(-0.45, 1.6, -2.15), V(0.45, 1.6, -2.15), 0.035, 0xe8782f);
    b.add(new THREE.CylinderGeometry(0.24, 0.24, 0.8, 9).rotateZ(Math.PI / 2), M(0, 0.76, -1.45), 0x3f8f7a); for (const [x, z, c] of [[-0.45, -0.55, 0xe8782f], [0.42, -0.6, 0x3b7ea1], [0.4, -0.95, 0xf2efe6]]) b.box(0.36, 0.2, 0.28, x, 0.5, z, ID, c); man(b, -0.3, 0.5, -0.95, 5);
  },
  yacht: (b) => {
    const sh = hull(b, { L: 19, W: 4.3, H: 1.55, D: 0.7, tr: 0.88, rake: 2.2, sheer: 0.4, top: 0x22364b, stripe: WHITE, band: 0xd9d4c6, deck: TEAK, n: 18, line: 0.72 }); for (const s of [-1, 1]) for (let i = 0; i < 7; i++) b.box(0.03, 0.2, 0.75, s * (2.1 - Math.max(0, i - 4) * 0.13), 0.72, -4.2 + i * 1.35, ID, GLASS);
    cab(b, 3.7, 10, 1.1, 1.45, 0, WHITE, { f: 1.6, tw: 0.95, win: [0.3, 0.82] }); cab(b, 3.9, 11.6, 0.12, 2.55, -0.9, WHITE, { roof: TEAK }); cab(b, 3.1, 6.6, 1, 2.67, 0, WHITE, { f: 1.7, tw: 0.93, win: [0.28, 0.82] }); cab(b, 3.2, 7.6, 0.1, 3.67, -0.5, WHITE, { roof: 0xe4ded1 }); cab(b, 1.9, 1.5, 0.35, 3.77, 1.1, GLASS, { f: 1.2 });
    for (const s of [-1, 1]) rod(b, V(s * 1.3, 3.77, -2.2), V(s * 0.9, 5, -1.5), 0.12, WHITE); cab(b, 2.4, 1.6, 0.14, 4.95, -1.4, WHITE); b.add(new THREE.SphereGeometry(0.34, 8, 6), M(0.6, 5.35, -1.4), WHITE); rod(b, V(0, 5.05, -1.4), V(0, 6.4, -1.5), 0.04, WHITE); b.add(new THREE.CylinderGeometry(0.72, 0.72, 0.28, 12), M(0, 3.9, -2.9), WHITE); b.add(new THREE.CircleGeometry(0.6, 12).rotateX(-Math.PI / 2), M(0, 4.05, -2.9), 0x4fc3d6);
    b.box(3.7, 0.12, 1.5, 0, 0.32, -10, ID, TEAK); for (const x of [-1, 0, 1]) b.box(0.62, 0.16, 1.5, x, 1.5, -7.1, ID, 0xf1ece0); b.box(1.6, 0.3, 0.8, 0, 2.7, -4.6, ID, TEAK); rails(b, 1.85, -6.6, -3.4, 2.67); rails(b, 1.55, 5.4, 7.4, sh(0.86) - 0.1); man(b, 0.9, 2.7, -4.4, 1); man(b, -0.8, 1.5, -6.2, 3); man(b, 0.3, 4, -2.8, 5, 1);
  },
  my: (b) => { // 24 m flybridge yacht
    const sh = hull(b, { L: 11, W: 2.9, H: 1.0, D: 0.45, tr: 0.92, rake: 1.6, sheer: 0.42, band: 0x2b3036, deck: 0xece8dd, n: 14, line: 0.6 }); for (const s of [-1, 1]) for (const z of [-1.6, -0.1, 1.3]) b.box(0.03, 0.2, 0.95, s * (z > 1 ? 1.43 : 1.44), 0.5, z, ID, GLASS);
    b.box(2.3, 0.03, 2.6, 0, 0.95, -4, ID, TEAK); cab(b, 2.35, 5.6, 0.85, 0.96, 0, WHITE, { f: 2.6, tw: 0.86, win: [0.26, 0.86] }); cab(b, 2.6, 6.4, 0.1, 1.81, -1.4, WHITE, { roof: TEAK }); cab(b, 1.9, 0.14, 0.4, 1.9, 1.55, GLASS, { f: 0.8 }); b.box(1.7, 0.3, 0.45, 0, 1.91, 0.75, ID, 0xf1ece0); b.box(1.9, 0.24, 0.5, 0, 1.91, -3.9, ID, 0xf1ece0); b.box(0.9, 0.3, 0.5, 0, 1.91, -2.9, ID, TEAK);
    for (const s of [-1, 1]) { rod(b, V(s * 1.15, 1.9, -2.6), V(s * 0.95, 3.05, -1.9), 0.08, WHITE); rod(b, V(s * 1.05, 1.9, 0.9), V(s * 0.9, 3.05, 0.4), 0.045, WHITE); rod(b, V(s * 1.05, 0.95, -4.4), V(s * 1.15, 1.8, -4.3), 0.05, WHITE); } cab(b, 2.2, 3.2, 0.12, 3.05, -0.8, WHITE); rod(b, V(0, 3.15, -1.3), V(0, 3.9, -1.5), 0.04, WHITE); b.add(new THREE.SphereGeometry(0.2, 7, 5), M(0.5, 3.3, -1.2), WHITE);
    b.box(2.5, 0.08, 1, 0, 0.2, -5.95, ID, TEAK); b.box(1.6, 0.12, 1.5, 0, sh(0.78) - 0.12, 2.9, ID, 0xe7d9bf); rails(b, 1.1, 1.8, 4, sh(0.75) - 0.08, 0.3); b.box(1.3, 0.22, 0.45, 0, 0.96, -5, ID, 0xf1ece0); man(b, 0.5, 0.97, -3.6, 1); man(b, -0.5, 1.92, -3.4, 0, 1);
  },
  mega: (b) => { // white superyacht with a bow helipad
    const sh = hull(b, { L: 25, W: 5, H: 1.9, D: 0.8, tr: 0.9, rake: 1.4, sheer: 0.3, full: 2.7, band: 0x20364c, deck: TEAK, n: 20, line: 0.7 }); for (const s of [-1, 1]) for (let i = 0; i < 9; i++) b.box(0.03, 0.24, 0.9, s * (2.46 - Math.max(0, i - 5) * 0.09), 0.85, -7 + i * 1.6, ID, GLASS);
    cab(b, 4.4, 14.5, 1.15, 1.8, -1.5, WHITE, { f: 1.2, tw: 0.96, win: [0.28, 0.82] }); cab(b, 4.6, 16.5, 0.12, 2.95, -2.6, WHITE, { roof: TEAK }); cab(b, 3.8, 10.5, 1.05, 3.07, -1.6, WHITE, { f: 1.4, tw: 0.95, win: [0.26, 0.84] }); cab(b, 4, 12, 0.12, 4.12, -2.6, WHITE, { roof: TEAK }); cab(b, 3, 6, 0.95, 4.24, -1.4, WHITE, { f: 1.8, tw: 0.92, win: [0.26, 0.84] }); cab(b, 3.1, 6.8, 0.1, 5.19, -1.8, WHITE);
    for (const s of [-1, 1]) rod(b, V(s * 1.2, 5.2, -2.6), V(s * 0.6, 6.5, -2), 0.12, WHITE); cab(b, 1.8, 1.4, 0.14, 6.45, -1.9, WHITE); for (const s of [-1, 1]) b.add(new THREE.SphereGeometry(0.36, 8, 6), M(s * 0.6, 6.85, -1.9), WHITE); rod(b, V(0, 6.5, -1.9), V(0, 8, -2), 0.05, WHITE);
    b.add(new THREE.CylinderGeometry(1.75, 1.75, 0.08, 20), M(0, sh(0.8) + 0.02, 7.7), 0x6d7880); b.add(new THREE.RingGeometry(1.25, 1.4, 20).rotateX(-Math.PI / 2), M(0, sh(0.8) + 0.075, 7.7), 0xf2efe6); for (const s of [-1, 1]) b.box(0.14, 0.02, 1.2, s * 0.35, sh(0.8) + 0.065, 7.7, ID, 0xf2efe6); b.box(0.6, 0.02, 0.14, 0, sh(0.8) + 0.066, 7.7, ID, 0xf2efe6);
    b.box(4.2, 0.12, 1.8, 0, 0.36, -13.2, ID, TEAK); b.box(2.2, 0.1, 1.3, 0, 1.82, -10.6, ID, WHITE); b.box(1.9, 0.02, 1, 0, 1.92, -10.6, ID, 0x4fc3d6); for (const x of [-1.5, 0, 1.5]) { b.box(0.62, 0.16, 1.4, x, 3.08, -9.6, ID, 0xf1ece0); } rails(b, 2.15, -10.4, -7, 3.08); rails(b, 1.85, -8.2, -5, 4.24); man(b, 1, 3.08, -8.4, 1); man(b, -0.9, 1.82, -9.3, 3); man(b, 0.4, 4.24, -6.4, 5); man(b, -0.6, 4.24, -6.2, 2, 1);
  },
  plank: (b) => { b.box(1.1, 0.07, 5, 0, 0.75, 0, ID, 0x8f979c); for (const x of [-0.55, 0.55]) { rod(b, V(x, 1.25, -2.4), V(x, 1.25, 2.4), 0.02, STEEL, 0.02, 4); for (const z of [-2.4, 0, 2.4]) rod(b, V(x, 0.8, z), V(x, 1.25, z), 0.02, STEEL, 0.02, 3); } },
  ferry: (b) => { // open car deck, bow ramp, bridge across
    hull(b, { L: 19, W: 5.2, H: 1.5, D: 0.6, tr: 0.96, rake: 0.6, sheer: 0.16, full: 4.2, top: WHITE, stripe: 0x2a6a9c, band: 0x2a6a9c, boot: 0x5a2b28, deck: 0x6f7a80, n: 14, open: 0.35, line: 0.62 }); for (const s of [-1, 1]) { b.box(0.42, 1.3, 12.5, s * 2.2, 1.2, -1.4, ID, WHITE, 0.9); for (let i = 0; i < 9; i++) b.box(0.46, 0.42, 0.7, s * 2.2, 1.7, -6.8 + i * 1.3, ID, 0x31434f); }
    b.box(4.9, 0.14, 11, 0, 2.5, -1.6, ID, WHITE); cab(b, 4.3, 6.6, 1.05, 2.64, -1.4, WHITE, { f: 0.3, tw: 0.97, win: [0.35, 0.78] }); b.box(4.7, 0.1, 8.4, 0, 3.69, -1.9, ID, 0xe4e6e4); cab(b, 5, 1.5, 0.9, 3.79, 1.2, WHITE, { f: -0.25, tw: 0.98, win: [0.4, 0.86] }); b.box(5.1, 0.07, 1.7, 0, 4.69, 1.2, ID, WHITE);
    for (const s of [-1, 1]) { cab(b, 0.55, 1.1, 1.25, 3.79, -4.6, 0x2a6a9c, { x: s * 1.5, a: 0.3, tw: 0.9, roof: DARK }); b.box(0.5, 0.36, 1.7, s * 2.35, 3.85, -2.4, ID, 0xe8782f); } rod(b, V(0, 4.7, 1), V(0, 6.4, 0.8), 0.06, WHITE); b.box(1.2, 0.07, 0.12, 0, 5.6, 0.85, ID, WHITE); b.quad(V(-1.5, 1.35, 8.9), V(1.5, 1.35, 8.9), V(1.4, 2.9, 9.3), V(-1.4, 2.9, 9.3), ID, 0x8f9aa3); b.quad(V(1.5, 1.35, 8.88), V(-1.5, 1.35, 8.88), V(-1.4, 2.9, 9.28), V(1.4, 2.9, 9.28), ID, 0x8f9aa3);
    for (const [x, z, c] of [[-0.9, 6.4, 0xc8553d], [0.7, 5.6, 0xf2efe6], [0.8, 3.4, 0x3b7ea1]]) { cab(b, 0.85, 1.9, 0.34, 1.12, z, c, { x }); cab(b, 0.75, 1.1, 0.28, 1.46, z - 0.1, c, { x, f: 0.7, a: 0.4, win: [0.1, 0.9] }); } rails(b, 2.3, -6, 1.9, 3.79); for (let i = 0; i < 14; i++) man(b, -1.8 + (i * 1.37) % 3.6, 3.79, -4 + (i * 2.3) % 3.8, i, i % 3 === 0);
  },
  pax: (b) => { // fast catamaran for 200 day guests
    for (const s of [-1, 1]) hull(b, { L: 17.5, W: 1.45, H: 1.2, D: 0.45, tr: 0.92, rake: 0.7, sheer: 0.18, full: 3, x: s * 2, band: 0xe0a13a, boot: 0x23313c, deck: 0xdfe2e0, n: 13 }); b.box(3.4, 0.6, 13, 0, 0.65, -1.6, ID, WHITE, 0.6); b.box(5.3, 0.1, 15, 0, 1.22, -1.2, ID, 0xdfe2e0);
    cab(b, 5.1, 12.4, 1.15, 1.32, 0, WHITE, { f: 2.2, tw: 0.94, win: [0.3, 0.8] }); cab(b, 5.14, 12.2, 0.12, 1.36, 0, 0xe0a13a, { f: 0 }); b.box(4.9, 0.1, 11.4, 0, 2.47, -1.2, ID, 0xe4e6e4); cab(b, 3.4, 2.4, 0.9, 2.57, 2.7, WHITE, { f: 1.4, tw: 0.9, win: [0.3, 0.88] }); rails(b, 2.35, -6.6, 1.4, 2.57); b.box(4.6, 0.06, 5.4, 0, 3.85, -2.4, ID, 0xfaf8f0); for (const s of [-1, 1]) for (const z of [-4.9, -2.4, 0.1]) rod(b, V(s * 2.1, 2.57, z), V(s * 2.1, 3.85, z), 0.035, WHITE);
    let k = 0; for (let z = -6.2; z < 1.2; z += 0.85) { for (const s of [-1, 1]) b.box(1.6, 0.18, 0.26, s * 1.1, 2.57, z, ID, 0x2a6a9c); for (const x of [-1.7, -1.2, -0.65, 0.6, 1.1, 1.65]) if ((k++ * 7) % 11 < 7) man(b, x, 2.62, z + 0.03, k, 1); }
    rod(b, V(0, 3.47, 2.2), V(0, 5, 1.8), 0.06, WHITE); b.box(1, 0.06, 0.12, 0, 4.4, 1.95, ID, WHITE); for (const s of [-1, 1]) b.box(0.8, 0.06, 0.8, s * 2, 1.25, -8.3, ID, TEAK); for (let i = 0; i < 5; i++) man(b, -1.8 + i * 0.9, 1.32, -7.3 + (i % 2) * 0.5, i + 2);
  }
};

/* ---------- traffic ---------- */
const LANE = 5;   // arrivals and departures keep to their own side of the ferry fairway
const SPINE = [[-640, 104], [-470, 108], [-300, 106], [-190, 90], [-110, 66], [-52, 38]], SAFE = -1.1;
function route(pts, closed) { // evenly spaced points, so speed is really constant
  const c = new THREE.CatmullRomCurve3(pts.map(([x, z]) => V(x, 0, z)), !!closed, 'centripetal'), len = c.getLength(), n = Math.max(12, Math.round(len / 5)), a = c.getSpacedPoints(n); return { x: a.map((p) => p.x), z: a.map((p) => p.z), n, len, closed };
}
const deep = (r, from = 0) => { for (let i = from; i <= r.n; i++) if (height(r.x[i], r.z[i]) > SAFE) return false; return true; };
const sm = { x: 0, z: 0, d: 0 };
function along(r, s) { let f = s / r.len; f = r.closed ? ((f % 1) + 1) % 1 : clamp(f); const k = Math.min(r.n - 1e-4, f * r.n), i = k | 0, q = k - i, j = r.closed ? (i + 2) % r.n : Math.min(r.n, i + 2), t = Math.max(0, i - (r.closed ? 0 : 1)); sm.x = r.x[i] + (r.x[i + 1] - r.x[i]) * q; sm.z = r.z[i] + (r.z[i + 1] - r.z[i]) * q; sm.d = Math.atan2(r.x[j] - r.x[t], r.z[j] - r.z[t]); return sm; }
const turn = (a, b, k) => { let d = (b - a) % 6.28318; if (d > Math.PI) d -= 6.28318; if (d < -Math.PI) d += 6.28318; return a + d * k; };

/* ---------- rules of the road ----------
   Right of way, strongest first: ferries held to the fairway, boats that are fishing, boats under sail, power boats, tenders.
   Between equals: meeting head-on both turn to starboard, the one with the other on her starboard side gives way,
   and whoever overtakes keeps clear. Anchored boats are simply gone around. */
const RANK = { ferry: 5, pax: 5, fisher: 4, sloopA: 2, sloopB: 2, cat: 2, my: 2, yacht: 2, mega: 2, cruiser: 2, rib: 1 };
const PR = { x: 0, z: 0, d: 0 }, PO = { x: 0, z: 0, d: 0 }, rate = (a) => 0.5 + 0.2 * Math.max(a.vn || 0, 1.5);
/* where will this boat be in t seconds, at this share of its speed and steering for this offset? */
function ahead(a, t, br, S, out) {
  if (!a.rt || !a.going) { out.x = a.X; out.z = a.Z; out.d = a.D; return out; } const m = rate(a) * t, d = S - a.S, now = a.S + (Math.abs(d) < m ? d : Math.sign(d) * m); let q = a.pr + a.sg * a.vn * br * t; if (!a.rt.closed) q = clamp(q, 0, a.rt.len);
  const p = along(a.rt, q), e = a.rt.closed ? 1 : clamp(Math.min(q, a.rt.len - q) / 9), o = now * a.sg * e; out.x = p.x - Math.cos(p.d) * o; out.z = p.z + Math.sin(p.d) * o; out.d = p.d; return out;
}
/* clear water between two hulls: each is a line along the keel with half its beam around it */
function gap2(ax, az, ad, al, aw, ox, oz, od, ol, ow) {
  const sa = Math.max(0, al / 2 - aw * 0.5), so = Math.max(0, ol / 2 - ow * 0.5), fx = Math.sin(ad), fz = Math.cos(ad), gx = Math.sin(od), gz = Math.cos(od), dx = ox - ax, dz = oz - az; let m = 1e9;
  for (let i = -1; i < 2; i += 0.5) { const px = dx + gx * so * i, pz = dz + gz * so * i, k = clamp(px * fx + pz * fz, -sa, sa); m = Math.min(m, Math.hypot(px - fx * k, pz - fz * k)); const qx = fx * sa * i - dx, qz = fz * sa * i - dz, l = clamp(qx * gx + qz * gz, -so, so); m = Math.min(m, Math.hypot(qx - gx * l, qz - gz * l)); }
  return m - (aw + ow) * 0.5;
}
const gapOf = (a, o) => gap2(a.X, a.Z, a.D, a.L, a.W, o.X, o.Z, o.D, o.L, o.W);
/* who has to act: 2 the whole way, 1 only when it gets close (the stand-on boat must still avoid a collision) */
function duty(a, o) {
  if (!o.going || a.R < o.R) return 2; if (a.R > o.R) return 1; const fx = Math.sin(a.D), fz = Math.cos(a.D), dx = o.X - a.X, dz = o.Z - a.Z, c = fx * Math.sin(o.D) + fz * Math.cos(o.D), lon = dx * fx + dz * fz, lat = -dx * fz + dz * fx;
  if (c < -0.8) return 2; if (c > 0.6) return lon > 0 ? 2 : 1; return lat > 0 ? 2 : 1;
}
const near = [];
function helm(a, all) {
  near.length = 0; for (const o of all) { if (o === a || !o.live || (a.near && (o === a.mate || (!o.going && !a.main)))) continue; if (Math.hypot(o.X - a.X, o.Z - a.Z) < (a.L + o.L) / 2 + (a.vn + (o.going ? o.vn : 0)) * 9 + 3) { o.du = duty(a, o); near.push(o); } }
  let best = 1e9, bs = 0, bb = 1; const now = a.S, home = a.base || 0, SO = a.main ? [0] : [home, now, now + 2.4, now + 5, now - 2.4, now - 5];
  for (const S0 of SO) { const S = clamp(S0, -11, 11); let wet = true; if (S) for (const t of [1.5, 4, 7]) { ahead(a, t, 1, S, PR); if (height(PR.x, PR.z) > SAFE + 0.2) { wet = false; break; } } if (!wet) continue;
    for (const br of [1, 0.6, 0.3, 0]) { let c = (1 - br) * 7 + Math.abs(S - home) * 0.45 + (S < now - 0.1 && S < home ? 1.8 : 0) + Math.abs(S - (a.want || 0)) * 0.25 + (a.stuck > 8 && br === 0 ? 40 : 0); if (c >= best) continue;
      for (const o of near) { const T = o.du === 2 ? 9 : 2.6; for (let t = 0.4; t <= T; t += t < 2 ? 0.4 : 0.9) { ahead(a, t, br, S, PR); ahead(o, t, o.going ? Math.max(0.15, o.br) : 0, o.want || 0, PO); const g = gap2(PR.x, PR.z, PR.d, a.L, a.W, PO.x, PO.z, PO.d, o.L, o.W); if (g < 0.5) { c += 220 * (1.15 - t / 10) + (0.5 - g) * 25; break; } } if (c >= best) break; }
      if (c < best) { best = c; bs = S; bb = br; } } }
  a.want = bs; a.tb = bb;
}
function rules(list, all, dt) {
  for (const a of list) { if (!a.live) continue; if (!a.going) { a.want = 0; a.tb = 1; a.br = 1; a.stuck = 0; } else if ((a.next = (a.next || 0) - dt) <= 0) { a.next = 0.4 + (a.n % 9) * 0.02; helm(a, all); }
    a.stuck = a.tb === 0 ? (a.stuck || 0) + dt : Math.max(0, (a.stuck || 0) - dt * 0.5); a.br += (a.tb - a.br) * Math.min(1, dt * (a.tb < a.br ? 6 : 1.6)); if (a.br < 0.03) a.br = 0; /* last look over the bow: never move into another hull */
    let stop = false; if (a.going) for (const o of all) { if (o === a || !o.live || (a.near && (o === a.mate || (!o.going && !a.main))) || Math.hypot(o.X - a.X, o.Z - a.Z) > (a.L + o.L) / 2 + 2) continue; const g0 = gapOf(a, o); if (g0 > 0.7) continue; ahead(a, 0.35, 1, a.S, PR); if (gap2(PR.x, PR.z, PR.d, a.L, a.W, o.X, o.Z, o.D, o.L, o.W) < Math.min(0.3, g0 - 0.01)) { stop = true; break; } } if (stop && (a.stuck += dt * 0.5) < 16) a.br = 0;
    const w = a.want || 0, m = rate(a) * dt * Math.max(0.25, a.br), was = a.S; a.S = Math.abs(w - was) < m ? w : was + Math.sign(w - was) * m; a.yaw = (a.yaw || 0) + (Math.atan2((a.S - was) / Math.max(dt, 1e-3), Math.max(1.5, a.vn || 0)) - (a.yaw || 0)) * Math.min(1, dt * 1.8); }
}

export function createBoats(scene, mat, halo, water, sea, fx, few) {
  const R = rng(2207), kinds = {}, q4 = new THREE.Quaternion(), eu = new THREE.Euler(0, 0, 0, 'YXZ'), ps = V(0, 0, 0), sc = V(1, 1, 1), m4 = new THREE.Matrix4();
  const kind = (id, build, max, L, W) => { const b = new Bag(); build(b); const m = new THREE.InstancedMesh(b.geo(), mat, max); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.matrixAutoUpdate = false; m.count = 0; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m); kinds[id] = { m, L, W, max, n: 0 }; };
  kind('sloopA', MODEL.sloop(false), 24, 6, 1.9); kind('sloopB', MODEL.sloop(true), 14, 6, 1.9); kind('sails', MODEL.sails, 10, 6, 1.9); kind('cat', MODEL.cat, 24, 6.8, 3.7); kind('my', MODEL.my, 24, 11, 2.9); kind('cruiser', MODEL.cruiser, 4, 5.6, 1.9); kind('rib', MODEL.rib, 12, 2.6, 1); kind('plank', MODEL.plank, 1, 4, 1);
  kind('pasA', MODEL.pasara(0xf6f2e8, 0x2f6f8f), 12, 2.7, 1.1); kind('pasB', MODEL.pasara(0x3b7ea1, 0xf6f2e8), 12, 2.7, 1.1); kind('fisher', MODEL.fisher, 5, 5.2, 1.7); kind('yacht', MODEL.yacht, 14, 19, 4.3); kind('mega', MODEL.mega, 4, 25, 5); kind('ferry', MODEL.ferry, 1, 19, 5.2); kind('pax', MODEL.pax, 1, 17.5, 5.4);
  let sx = 0, sz = 0, so = 1;
  /* place one hull on the waves: heave, pitch and roll come from the same waves the shader draws */
  function put(id, x, z, ry, s = 1, heel = 0, soft = 1) {
    const k = kinds[id]; if (k.n >= k.max) return; const c = Math.cos(ry), n = Math.sin(ry), h = k.L * s * 0.42, w = Math.max(0.8, k.W * s * 0.5), f = water.at(x + n * h, z + c * h), a = water.at(x - n * h, z - c * h), l = water.at(x + c * w, z - n * w), r = water.at(x - c * w, z + n * w);
    ps.set(x, (f + a) * 0.5, z); eu.set(Math.atan2(a - f, 2 * h) * 0.9, ry, Math.atan2(l - r, 2 * w) * 0.5 * soft + heel, 'YXZ'); sc.setScalar(s); m4.compose(ps, q4.setFromEuler(eu), sc); m4.toArray(k.m.instanceMatrix.array, k.n++ * 16);
    if (id !== 'sails') if (id !== 'plank') fx.shade.put(x - sx * k.L * 0.09, 0.07, z - sz * k.L * 0.09, ry, k.W * s * 0.72, k.L * s * 0.6, 0.55 * so);
    return ps.y;
  }

  /* every hull reports where it is; those under way get an offset to starboard (S), a brake (br) and a little yaw */
  const all = [], under = []; let num = 0; const join = (a, id, s, moving) => { a.n = num++; a.L = kinds[id].L * s; a.W = kinds[id].W * s; a.R = a.sail ? 3 : RANK[id] || 2; a.V = 0; a.S = 0; a.br = 1; a.tb = 1; a.want = 0; a.vn = 0; a.going = false; a.X = a.x || 0; a.Z = a.z || 0; a.D = a.ry || 0; all.push(a); if (moving) under.push(a); };
  /* rt, s, sg, vn: the route, progress, direction and unhindered speed, so others can look ahead */
  const report = (a, x, z, d, v, rt, s, sg, vn) => { a.rt = rt; a.pr = s; a.sg = sg; a.vn = vn || 0; a.going = !!(rt && vn > 0.05); a.X = x; a.Z = z; a.D = d; a.V = v; a.live = true; }, W2 = { x: 0, z: 0, d: 0 };
  const ways = (a, r, s, sg = 1) => { const p = along(r, s), e = r.closed ? 1 : clamp(Math.min(s, r.len - s) / 9), o = (a.S || 0) * sg * e, c = Math.cos(p.d), n = Math.sin(p.d); W2.x = p.x - c * o; W2.z = p.z + n * o; W2.d = p.d + (sg < 0 ? Math.PI : 0) - (a.yaw || 0) * e; a.near = !r.closed && Math.min(s, r.len - s) < 8; return W2; };
  /* passing boats rock the ones at rest */
  const rock = (b, dt, T) => { let k = b.k || 0; for (const m of fx.movers) { const d = Math.hypot(m[0] - b.x, m[1] - b.z); if (d < 20 && d > 1) k += dt * (1 - d / 20) * m[2] * 0.75; } b.k = k = Math.min(1, k * Math.exp(-dt / 3.5)); return Math.sin(T * 2.3 + b.x) * k * 0.13; };
  /* berths along the quay: yachts stern-to, small fishing boats in between */
  const berth = [], pas = []; { const L = [], S = [], r8 = rng(8), co = MAP.coast, busy = (x, z) => Math.hypot(x, z + 25) < 16 || Math.hypot(x - palace.x, z - palace.z) < 16;
    /* summer mix: 30% sailing yachts, 30% catamarans, 30% large motor yachts, 10% superyachts (those only at anchor) */
    const PAT = ['my', 'sloopA', 'cat', 'sloopB', 'my', 'cat', 'sloopA']; let pi = 0;
    for (let i = 6; i < co.length - 5; i++) { if ((i % 19) > 12) continue; const id = PAT[pi % 7], s = id === 'my' ? 0.8 + r8() * 0.18 : 0.9 + r8() * 0.22, l = kinds[id].L * s, w = kinds[id].W * s, c = co[i], [nx, nz] = sea(i), off = l / 2 + 1.1, x = c[0] + nx * off, z = c[1] + nz * off;
      if (height(c[0] + nx * 2.4, c[1] + nz * 2.4) > -0.5 || height(x, z) > -1 || height(x + nx * l * 0.5, z + nz * l * 0.5) > -1.3 || busy(x, z) || L.some((b) => { const dx = b.x - x, dz = b.z - z, e = Math.abs(dx * nz - dz * nx); return e < (b.w + w) / 2 + 0.45 && Math.hypot(dx, dz) < (b.l + l) / 2; })) continue; L.push({ x, z, ry: Math.atan2(nx, nz), s, w, l, o: r8(), id }); pi++; }
    for (let j = 9; j < co.length - 4; j += 4 + ((r8() * 5) | 0)) { const c = co[j], [nx, nz] = sea(j), x = c[0] + nx * 2, z = c[1] + nz * 2; if (height(x, z) > -0.35 || Math.hypot(x - 1, z + 28) < 8.5 || L.some((b) => Math.abs((b.x - x) * nz - (b.z - z) * nx) < b.w / 2 + 0.8 && Math.hypot(b.x - x, b.z - z) < b.l)) continue; S.push({ x, z, ry: Math.atan2(nx, nz) + Math.PI + (r8() - 0.5) * 0.35, id: r8() < 0.55 ? 'pasA' : 'pasB', o: r8() * 9, s: 0.95 + r8() * 0.2 }); }
    L.sort((a, b) => a.o - b.o); berth.push(...L.slice(0, few ? 14 : 30)); pas.push(...S.slice(0, 20)); }

  const loopA = route([[-120, 78], [-250, 98], [-430, 108], [-540, 128], [-520, 156], [-380, 164], [-200, 152], [-60, 122], [-34, 92]], true), loopB = route([[-20, 66], [-140, 88], [-330, 122], [-400, 146], [-250, 150], [-90, 132], [30, 108], [40, 84]], true), okA = deep(loopA), okB = deep(loopB);
  /* anchorage: free, deep spots away from the fairway, each with its own way in */
  const main = route([...SPINE, [-27, 10], [-8, -7], [0.4, -23.6]]), boats = []; const nearLane = (x, z, g) => { for (const [r, e] of [[main, 0], [loopA, -4], [loopB, -4]]) for (let i = 0; i <= r.n; i++) if (Math.hypot(r.x[i] - x, r.z[i] - z) < g + e) return true; return false; };
  /* a planned way around everything that lies still: tries bends until the clearance is good enough */
  const still = [], clearOf = (rt, self, W, skip) => { let m = 9; for (let k = 0; k <= rt.n; k++) { const s = k / rt.n * rt.len; if (s < skip[0] || rt.len - s < skip[1]) continue; if (height(rt.x[k], rt.z[k]) > SAFE + 0.3) return -1; for (const o of still) if (o !== self) { const dx = rt.x[k] - o.x, dz = rt.z[k] - o.z, l = o.h; if (o.free) m = Math.min(m, Math.hypot(dx, dz) - l - W); else { const a = dx * Math.sin(o.ry) + dz * Math.cos(o.ry), b = dx * Math.cos(o.ry) - dz * Math.sin(o.ry); m = Math.min(m, Math.hypot(Math.max(0, Math.abs(a) - l), Math.max(0, Math.abs(b) - o.w)) - W); } if (m < 0) return m; } } return m; };
  const plan = (pts, self, W, skip, wob = 26, tries = 70, need = 2.2) => { let best = null, sc = 0; for (let t = 0; t < tries; t++) { const q = pts.map((c, i) => (t && i > 0 && i < pts.length - 1 && !c.fix ? [c[0] + (R() - 0.5) * wob * (0.4 + t / tries), c[1] + (R() - 0.5) * wob * (0.4 + t / tries)] : c)), rt = route(q), c = clearOf(rt, self, W, skip); if (c > sc) { sc = c; best = rt; if (c > need) break; } } return best; };
  for (const b of berth) still.push({ x: b.x, z: b.z, ry: b.ry, h: b.l / 2, w: b.w / 2 }); for (const b of pas) still.push({ x: b.x, z: b.z, ry: b.ry, h: 1.4, w: 0.6 }); { along(main, main.len); still.push({ x: sm.x, z: sm.z, ry: sm.d, h: 9.5, w: 2.8 }); }
  const spot = (x, z, gap) => { if (nearLane(x, z, Math.max(10, gap + 4)) || berth.some((b) => Math.hypot(b.x - x, b.z - z) < gap + b.l * 0.6 + 2) || boats.some((b) => Math.hypot(b.x - x, b.z - z) < gap + b.gap)) return null; for (let a = 0; a < 6.28; a += 0.79) if (height(x + Math.cos(a) * gap, z + Math.sin(a) * gap) > SAFE - 0.3) return null;
    for (const b of boats) for (let k = 0; k <= b.r.n; k++) if (Math.hypot(b.r.x[k] - x, b.r.z[k] - z) < gap * 0.62 + 2.2) return null;
    for (const k of [6, 5, 4, 3, 2, 1]) { if (SPINE[k - 1][0] > x - 14) continue; const pts = [...SPINE.slice(0, k).map(([a, c], i) => [a, c + (i > 0 ? LANE : 0)]), [lerp(SPINE[k - 1][0], x, 0.5), lerp(SPINE[k - 1][1], z, 0.5)], [x, z]], rt = plan(pts, null, gap * 0.3 + 1, [0, 1], 22, 24, 1.2); if (rt) return rt; } return null; };
  const anchor = (id, gap, o, box, s = 1) => { for (let t = 0; t < 110; t++) { const x = lerp(box[0], box[1], R()), z = lerp(box[2], box[3], R()), r = spot(x, z, gap); if (r) { boats.push({ id, gap, o, x, z, r, s, d: r.len, want: true, wait: 0, ry: R() * 6, ph: R() * 9, v: 0 }); still.push({ x, z, h: kinds[id].L * s * 0.5, free: 1, b: boats[boats.length - 1] }); return boats[boats.length - 1]; } } return null; };
  /* the rule of the bay: superyachts and very large yachts stay far out and send a tender; smaller ones come closer */
  const CORE = [-24, 52, -8, 40], IN = [-85, 62, -12, 80], OUT = [-210, 60, 30, 125], WIDE = [-300, 10, 70, 135], FAR = [-460, -90, 66, 175], N = berth.length + (few ? 12 : 27), have = { s: 0, cat: 0, my: 0 }, out = []; for (const b of berth) have[b.id[0] === 's' ? 's' : b.id]++;
  const ns = Math.max(2, Math.round(N * 0.1)); for (let i = 0; i < ns; i++) out.push(anchor(i % 2 ? 'yacht' : 'mega', i % 2 ? 13 : 14.5, 0.4 + i / ns * 0.5, i ? FAR : [-230, -100, 74, 130], i % 2 ? 1.15 + R() * 0.15 : 0.95 + R() * 0.2));
  const myN = Math.max(0, Math.round(N * 0.3) - have.my), vl = Math.ceil(myN * 0.7); for (let i = 0; i < vl; i++) out.push(anchor('yacht', 10, 0.3 + i / vl * 0.6, WIDE, 0.74 + R() * 0.12) || anchor('yacht', 10, 0.3 + i / vl * 0.6, FAR, 0.76));
  const todo = Array(myN - vl).fill('my'); for (const k of ['cat', 's']) for (let i = Math.round(N * 0.3) - have[k]; i > 0; i--) todo.push(k); for (let i = todo.length - 1; i > 0; i--) { const j = (R() * (i + 1)) | 0; [todo[i], todo[j]] = [todo[j], todo[i]]; }
  todo.forEach((k, i) => { const id = k === 's' ? (R() < 0.35 ? 'sloopB' : 'sloopA') : k, o = (i + 0.5) / todo.length, q = 0.92 + R() * 0.2, g = k === 'my' ? 7.5 : k === 'cat' ? 6 : 5; anchor(id, g, o, k !== 'my' && i % 3 < 2 ? CORE : i % 3 ? IN : OUT, q) || anchor(id, g, o, OUT, q) || anchor(id, g, o, FAR, q); });
  /* sailing and motoring for pleasure */
  const tours = []; for (let i = 0; i < 5; i++) tours.push({ id: i % 2 ? 'sloopB' : 'sloopA', r: loopA, s: loopA.len * i / 5, v: 2.4 + R() * 0.7, sail: 1, o: (i + 0.5) / 5, k: 0 }); for (let i = 0; i < 3; i++) tours.push({ id: i === 1 ? 'rib' : 'cruiser', r: loopB, s: loopB.len * i / 3, v: 5.2 + i * 0.7, o: 0.35 + i * 0.25, k: 0 });
  /* fishing boats live here and go out even in the off season */
  const fish = []; for (const b of [...pas].sort((a, c) => a.x - c.x)) { if (fish.length >= 3) break; if (fish.some((f) => Math.hypot(f.x - b.x, f.z - b.z) < 18)) continue; const nx = -Math.sin(b.ry), nz = -Math.cos(b.ry), x = b.x + nx * 4.4, z = b.z + nz * 4.4, r = plan([[x, z], [x + nx * 13, z + nz * 13], [lerp(x, -110, 0.5), lerp(z, 60, 0.7)], [-170, 80], [-300, 112 + fish.length * 14]], null, 1.3, [7, 0], 40, 240, 0.9); if (height(x, z) > -0.7 || !r || pas.some((q) => q !== b && Math.hypot(q.x - x, q.z - z) < 4.6) || berth.some((q) => Math.hypot(q.x - x, q.z - z) < 4)) continue; fish.push({ id: 'fisher', x, z, r, d: 0, st: 0, t: 4 + fish.length * 11, ry: b.ry }); }
  /* tenders: from the far anchorage to a landing on the quay and back, steering clear of anchored boats */
  const lands = []; { const co = MAP.coast; for (const at of [[-58, 0], [-34, 0], [14, 0], [34, 0], [-86, 0], [-46, 0], [-72, 0], [24, 0], [44, 0], [-104, 0]]) { let q = null, bd = 1e9; for (let i = 6; i < co.length - 5; i++) { const [nx, nz] = sea(i), x = co[i][0] + nx * 1.7, z = co[i][1] + nz * 1.7, d = Math.abs(co[i][0] - at[0]); if (d < bd && height(x, z) < -0.35 && height(x + nx * 3, z + nz * 3) < -0.8 && Math.hypot(x - 1, z + 26) > 11 && !berth.some((b) => Math.hypot(b.x - x, b.z - z) < b.l / 2 + 1.6) && !pas.some((b) => Math.hypot(b.x - x, b.z - z) < 2.4)) { bd = d; q = { x, z, nx, nz, cx: co[i][0] - nx * 0.8, cz: co[i][1] - nz * 0.8 }; } } if (q && bd < 22 && !lands.some((l) => Math.hypot(l.x - q.x, l.z - q.z) < 5)) lands.push(q); } }
  const tenders = []; out.filter(Boolean).forEach((b, i) => { if (!lands.length || tenders.length >= (few ? 4 : 10)) return; const l = lands[tenders.length]; if (!l) return; const a0 = [b.x + 4.5 * b.s, b.z - 5 * b.s], end = [[l.x + l.nx * 6, l.z + l.nz * 6], [l.x, l.z]]; const self = still.find((o) => o.b === b), best = plan([a0, [lerp(b.x, l.x, 0.35), lerp(b.z, l.z, 0.35)], [lerp(b.x, l.x, 0.7), lerp(b.z, l.z, 0.7)], Object.assign(end[0], { fix: 1 }), end[1]], self, 0.8, [3, 3], 60, 90, 1.8);
    if (best) tenders.push({ id: 'rib', b, l, r: best, d: 0, dir: 1, t: 2 + R() * 26, ry: 0, w: [99, 99, 99, 99], k: [R(), R(), R(), R()] }); });
  /* one pier, two timetables: ferry and day-trip catamaran take turns */
  const line = { id: 'ferry', st: 'gone', d: 0, t: 1, ry: 0, back: false }, dock = { x: 0, z: 0, d: 0 }; { along(main, main.len); Object.assign(dock, { x: sm.x, z: sm.z, d: sm.d }); }
  const walk = Array.from({ length: 44 }, () => ({ t: -1, k: R() })), plank = { x: dock.x + Math.sin(dock.d) * 8.7, z: dock.z + Math.cos(dock.d) * 8.7 }, WAY = [[dock.x + Math.sin(dock.d) * 6.6, dock.z + Math.cos(dock.d) * 6.6], [4.3, -34.4], [1, -39.8]]; let guests = 0;

  /* masthead lights */
  const ln = 170, lg = new THREE.BufferGeometry(), la = new THREE.BufferAttribute(new Float32Array(ln * 3), 3); la.setUsage(THREE.DynamicDrawUsage); lg.setAttribute('position', la); lg.setAttribute('color', new THREE.BufferAttribute(new Float32Array(ln * 3).fill(1), 3)); const lm = new THREE.PointsMaterial({ map: halo.map, color: 0xffd7a0, size: 2.4, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }), lights = new THREE.Points(lg, lm); lights.renderOrder = 5; lights.frustumCulled = false; scene.add(lights); let li = 0;
  const lamp = (x, y, z) => { if (li < ln) la.setXYZ(li++, x, y, z); }, TOP = { sloopA: 8.7, sloopB: 8.7, cat: 9.9, cruiser: 2, my: 4, yacht: 6.5, mega: 8.1 }, DECK = { cat: [[1.4, -2]], my: [[1.7, -3.6], [2.7, -1.5]], yacht: [[2.4, -5.6], [3.4, -3.6], [1.9, 5]], mega: [[2.8, -9], [4, -7], [5, -4.6], [2.6, 7]] }, SLOW = { yacht: 5.5, mega: 5 };

  let started = false, joined = false, gate = 0;
  return {
    overlays: [lights], berths: [...berth, ...pas], kinds, list: boats, line, tenders,
    /* v.anchor, v.moored, v.tours 0..1, v.fish, v.ferry, v.pax, v.small, wind: direction the wind blows to */
    update(dt, v, T, wind, person, first) {
      const g = 1 + Math.max(0, v.pace - 1) * 0.3, blow = Math.atan2(-wind.x, -wind.y), rough = v.wx === 'storm' ? 1 : v.wx === 'bura' ? 0.7 : v.wx === 'jugo' ? 0.35 : 0; sx = v.sx; sz = v.sz; so = v.shadow; li = 0; for (const k in kinds) kinds[k].n = 0;
      void first; const snap = !started || v.snap; started = true;
      if (!joined) { joined = true; for (const b of berth) join(b, b.id, b.s); for (const b of pas) join(b, b.id, b.s); for (const b of boats) join(b, b.id, b.s, true); for (const t of tours) join(t, t.id, 1, true); for (const f of fish) join(f, 'fisher', 0.92, true); for (const q of tenders) { join(q, 'rib', 1, true); q.mate = q.b; q.b.tq = q; } join(line, 'pax', 1, true); line.main = true; }
      if (dt > 0 && !snap) rules(under, all, Math.min(dt, 0.1) * g); for (const a of all) a.live = false;

      const mo = Math.min(berth.length, Math.round(v.moored * berth.length)); for (let i = 0; i < mo; i++) { const b = berth[i]; if (v.clear && Math.hypot(b.x - v.clear.x, b.z - v.clear.z) < 15) continue; b.live = true; b.V = 0; put(b.id, b.x, b.z, b.ry + Math.sin(T * 0.5 + b.o * 20) * 0.025, b.s, Math.sin(T * 1.1 + b.o * 30) * (0.012 + rough * 0.05) + rock(b, dt, T)); }
      if (v.small) for (const p of pas) { if (v.dock && Math.hypot(p.x - v.clear.x, p.z - v.clear.z) < 12) continue; p.live = true; p.V = 0; put(p.id, p.x, p.z, p.ry + Math.sin(T * 0.6 + p.o) * 0.05, p.s, Math.sin(T * 1.4 + p.o) * 0.03 + rock(p, dt, T) * 1.5); }

      let busyN = 0; for (const b of boats) if (b.go) busyN++; gate -= dt * g;
      for (const b of boats) {
        const want = b.o < v.anchor; if (want !== b.want) { b.want = want; b.wait = R() * 9; } if (snap) b.d = want ? b.r.len : 0; if ((b.wait -= dt * g) > 0 && !snap) { if (b.d <= 0) continue; }
        const left = b.want ? b.r.len - b.d : b.d; let going = b.wait <= 0 && (b.want ? left > 0.05 : b.d > 0) && !(!b.want && b.tq && b.tq.d > 0.02); if (going && !b.go) { if (busyN < 4 && gate <= 0 && !(b.want && b.d < 1 && boats.some((o) => o !== b && o.d > 0.01 && Math.hypot(o.X - b.r.x[0], o.Z - b.r.z[0]) < 42))) { b.go = true; busyN++; gate = 7; } else going = false; } else if (!going) b.go = false; if (!going && b.want && b.d <= 0) continue; if (b.d <= 0 && !b.want) continue;
        const goal = going ? Math.min(SLOW[b.id] || 7, 0.5 + 0.24 * Math.min(left + (b.want ? 0 : 60), b.want ? 1e9 : b.r.len - b.d + 3)) : 0; b.v += (goal - b.v) * Math.min(1, dt * 0.8); const sp = going ? b.v * b.br : 0; if (going) b.d = clamp(b.d + (b.want ? 1 : -1) * sp * g * dt, 0, b.r.len);
        const p = ways(b, b.r, b.d, b.want ? 1 : -1), px = p.x, pz = p.z, pd = p.d, arrived = b.want && left < 4, swing = blow + Math.sin(T * 0.11 + b.ph) * 0.3 + Math.sin(T * 0.27 + b.ph * 2) * 0.08; b.ry = snap && arrived ? swing : turn(b.ry, arrived || !going ? swing : pd, Math.min(1, dt * (arrived ? 0.35 : 1.4)));
        report(b, px, pz, going && !arrived ? pd : b.ry, sp, b.r, b.d, b.want ? 1 : -1, going ? Math.max(b.v, 0.6) : 0); b.live = b.d > 14; b.base = b.want ? 0 : 9.5; const x = px, z = pz, y = put(b.id, x, z, b.ry, b.s, going ? 0 : rock(b, dt, T) * (SLOW[b.id] ? 0.3 : 1), SLOW[b.id] ? 0.4 : 1); fx.trail('a' + b.ph, x, z, kinds[b.id].L * b.s, kinds[b.id].W * 0.7, dt); lamp(x, y + TOP[b.id] * b.s, z); const dk = DECK[b.id]; if (dk) for (const [h, a] of dk) lamp(x + Math.sin(b.ry) * a * b.s, y + h * b.s, z + Math.cos(b.ry) * a * b.s);
      }

      for (const t of tours) { const on = t.o < v.tours && (t.r === loopA ? okA : okB) ? 1 : 0; t.k = snap ? on : clamp(t.k + (on ? dt : -dt) * 0.25); if (t.k <= 0.01) continue; t.s += t.v * t.br * g * dt; const p = ways(t, t.r, t.s), x = p.x, z = p.z, d = p.d; report(t, x, z, d, t.v * t.br, t.r, t.s, 1, t.v); const far = Math.hypot(wind.x, wind.y) || 1, side = Math.sin(d) * wind.y - Math.cos(d) * wind.x, heel = t.sail ? clamp(side / far, -1, 1) * 0.13 : 0; put(t.id, x, z, d, t.k, heel); if (t.sail) put('sails', x, z, d, t.k, heel); fx.trail('t' + t.v + t.o, x, z, kinds[t.id].L, kinds[t.id].W * (t.sail ? 0.55 : 0.8), dt); }

      for (const f of fish) { // home, out, working, back
        f.t -= dt * g; if (f.st === 0 && f.t < 0 && v.fish) f.st = 1; else if (f.st === 1) { f.d = Math.min(f.r.len, f.d + 4.2 * f.br * g * dt); if (f.d >= f.r.len || !v.fish) { f.st = 2; f.t = v.fish ? 24 : 0; } } else if (f.st === 2 && f.t < 0) f.st = 3; else if (f.st === 3) { f.d -= Math.min(4.2, 0.8 + f.d * 0.25) * f.br * g * dt; if (f.d <= 0.05) { f.d = 0; f.st = 0; f.t = 18; } }
        const back = f.st === 3, p = ways(f, f.r, f.d, back ? -1 : 1), x = p.x, z = p.z, pd = p.d; report(f, x, z, f.st === 1 || back ? pd : f.ry, f.st === 1 || back ? 4 * f.br : 0, f.r, f.d, back ? -1 : 1, f.st === 1 ? 4.2 : back ? Math.min(4.2, 0.8 + f.d * 0.25) : 0); f.ry = turn(f.ry, f.st === 1 ? pd : back ? (f.d < 5 ? pd + Math.PI : pd) : f.st === 2 ? blow : pd, Math.min(1, dt * 1.1)); put('fisher', x, z, f.ry, 0.92); fx.trail('f' + f.x, x, z, 4.6, 1.3, dt); if (f.st) lamp(x, 2.7, z);
      }

      for (const q of tenders) { // people board at the yacht, step off at the quay
        for (let i = 0; i < 4; i++) if (q.w[i] < 7) { q.w[i] += dt * g; const u = q.w[i] / 7, side = q.k[i] < 0.5 ? -1 : 1, e = Math.max(0, u - 0.3); if (u > 0) person(lerp(q.l.x, q.l.cx, Math.min(1, u / 0.3)) - q.l.nx * e * 3.6 + q.l.nz * side * e * 9, lerp(q.l.z, q.l.cz, Math.min(1, u / 0.3)) - q.l.nz * e * 3.6 - q.l.nx * side * e * 9, Math.atan2(-q.l.nx + (e ? q.l.nz * side * 2.5 : 0), -q.l.nz - (e ? q.l.nx * side * 2.5 : 0)), i, T, u < 0.12 ? 0.2 : 0); }
        const home = q.b.want && q.b.r.len - q.b.d < 1; if (!home && q.d <= 0.01) continue; const L = q.r.len, calm = v.wx === 'sunny' || v.wx === 'jugo'; if ((q.t -= dt * g) < 0 && (calm || q.d > 0.01)) { const left = q.dir > 0 ? L - q.d : q.d; q.d = clamp(q.d + q.dir * Math.min(6.5, 0.6 + left * 0.45, 1 + (L - left) * 0.7) * q.br * g * dt, 0, L); if (left < 0.1) { if (q.dir > 0) for (let i = 0; i < 4; i++) { q.w[i] = -0.6 - i * 0.7; q.k[i] = R(); } q.dir *= -1; q.t = q.dir < 0 ? 7 : 12 + R() * 16; } }
        const sg = q.dir < 0 && L - q.d > 1.5 ? -1 : 1, p = ways(q, q.r, q.d, sg), x = p.x, z = p.z, pd = p.d; { const lf = q.dir > 0 ? L - q.d : q.d; report(q, x, z, pd, q.t < 0 ? 6 * q.br : 0, q.r, q.d, q.dir, q.t < 0 ? Math.min(6.5, 0.6 + lf * 0.45, 1 + (L - lf) * 0.7) : 0); } q.ry = turn(q.ry, pd, Math.min(1, dt * 2.5)); put('rib', x, z, q.ry); fx.trail(q, x, z, 2.6, 0.8, dt); if (q.d > 1) lamp(x, 1.1, z); }

      { const l = line, len = main.len; l.t -= dt * g;
        if (snap) { l.id = v.pax ? 'pax' : 'ferry'; l.st = v.ferry || v.pax ? 'dock' : 'gone'; l.d = v.ferry || v.pax ? len : 0; l.t = 14; l.ry = dock.d; guests = 0; }
        if (l.st === 'gone' && l.t < 0) { const nx = l.id === 'ferry' && v.pax ? 'pax' : v.ferry ? 'ferry' : v.pax ? 'pax' : null; if (nx) { l.id = nx; l.st = 'in'; l.d = 160; l.L = kinds[nx].L; l.W = kinds[nx].W; l.v = 0; } else l.t = 3; }
        else if (l.st === 'in') { l.d = Math.min(len, l.d + Math.min(l.id === 'pax' ? 13 : 9, 0.5 + 0.2 * (len - l.d)) * l.br * g * dt); if (len - l.d < 0.15) { l.d = len; l.st = 'dock'; l.t = l.id === 'pax' ? 26 : 16; guests = l.id === 'pax' ? walk.length : 10; walk.forEach((w, i) => { w.t = i < guests ? -i * 0.38 - 0.6 : 99; w.k = R(); }); } }
        else if (l.st === 'dock' && l.t < 0) { l.st = 'out'; l.back = true; l.v = 0; }
        else if (l.st === 'out') { l.v = Math.min(l.back ? 2.2 : l.id === 'pax' ? 13 : 9, (l.v || 0) + dt * (l.back ? 0.7 : 1.6)); l.d -= l.v * l.br * g * dt; if (l.back && len - l.d > 15) l.back = false; if (l.d < 160) { l.st = 'gone'; l.t = v.pax ? 5 : 28; } }
        if (l.st !== 'gone' && !v.stage) { const p = along(main, l.d), x = p.x, z = p.z, h = l.st === 'out' && !l.back ? p.d + Math.PI : p.d; report(l, x, z, l.st === 'dock' ? l.ry : l.st === 'out' ? p.d + Math.PI : p.d, l.st === 'dock' ? 0 : l.st === 'in' ? Math.min(l.id === 'pax' ? 13 : 9, 0.5 + 0.2 * (len - l.d)) * l.br : l.v * l.br, main, l.d, l.st === 'in' ? 1 : -1, l.st === 'dock' ? 0 : l.st === 'in' ? Math.min(l.id === 'pax' ? 13 : 9, 0.5 + 0.2 * (len - l.d)) : Math.max(l.v, 0.5)); l.S = 0; l.yaw = 0; l.ry = snap ? h : turn(l.ry, h, Math.min(1, dt * (l.back ? 0.4 : 0.5))); put(l.id, x, z, l.ry, 1, 0, 0.35); fx.trail('l' + l.id, x, z, 17, l.id === 'pax' ? 4 : 3.4, dt); lamp(x, l.id === 'pax' ? 5.1 : 6.5, z); if (l.st === 'dock') put('plank', plank.x, plank.z, dock.d, 1, 0, 0); }
        if (guests && person && !v.stage) { let live = 0; for (let i = 0; i < guests; i++) { const w = walk[i]; if ((w.t += dt * g) > 13) continue; live++; if (w.t < 0) continue; const dir = w.k < 0.5 ? -1 : 1, q = w.t / 13 * 24, k = q < 7.5 ? 0 : q < 14 ? 1 : 2, a = WAY[k], b = k < 2 ? WAY[k + 1] : [1 + dir * 17, -39.8 - (dir > 0 ? 6 : 1.5) - w.k * 1.5], e = k === 0 ? q / 7.5 : k === 1 ? (q - 7.5) / 6.5 : (q - 14) / 10, o = (w.k * 7 % 1 - 0.5) * (k ? 1.1 : 0.7); person(lerp(a[0], b[0], e) + o, lerp(a[1], b[1], e) + o * 0.3, Math.atan2(b[0] - a[0], b[1] - a[1]), i, T, k ? 0 : 0.42 * (1 - Math.max(0, e - 0.75) * 4)); } if (!live) guests = 0; }
      }

      for (const k in kinds) { const q = kinds[k]; q.m.count = q.n; q.m.visible = q.n > 0; if (q.n) q.m.instanceMatrix.needsUpdate = true; } lg.setDrawRange(0, li); lm.opacity = Math.min(1, halo.opacity * 1.3); lights.visible = lm.opacity > 0.02; la.needsUpdate = true;
    },
    close: (x, z) => all.some((a) => a.live && Math.hypot(a.X - x, a.Z - z) < a.L * 0.55 + 2.5),
    audit: () => { const out = []; for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) { const a = all[i], b = all[j]; if (!a.live || !b.live || (a.V < 0.05 && b.V < 0.05)) continue; if (Math.hypot(a.X - b.X, a.Z - b.Z) > (a.L + b.L) / 2 + 1) continue; const g = gapOf(a, b); if (g < 0) out.push([a.id, b.id, +g.toFixed(2), Math.round(a.X), Math.round(a.Z), a.V < 0.1 || b.V < 0.1 ? 'still' : 'moving', i + ':' + j]); } return out; }, stuck: () => under.filter((a) => a.live && a.stuck > 4).length,
    debug: () => ({ li, op: lm.opacity,  mix: [...berth, ...boats].reduce((a, b) => { a[b.id] = (a[b.id] || 0) + 1; return a; }, {}), tris: Object.fromEntries(Object.entries(kinds).map(([k, q]) => [k, q.m.geometry.attributes.position.count / 3])),  berth: berth.length, pas: pas.length, anchored: boats.length, tenders: tenders.length, lands: lands.length, far: boats.filter((b) => SLOW[b.id]).map((b) => [b.id, +b.s.toFixed(2), Math.round(Math.hypot(b.x, b.z + 20)) * 2]), okA, okB, fish: fish.length, main: deep(main), dock, line: line.st + line.id })
  };
}
