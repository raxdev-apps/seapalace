/* Everything that moves: people, bikes, terrace, beach, boats and the ferry. */
import * as THREE from 'three';
import { Bag, V, M, ID, rng } from './geo.js';
import { SITES, SC, palace } from './village.js';
import { MAP, groundAt, height, QUAY_Y } from './terrain.js';

const G = (e, s) => [-(e - 700) / 2, -(s - 150) / 2];
// the waterfront street as a walkable line: point at t 0..1, side offset toward the sea
const ST = MAP.street, SL = [0]; for (let i = 1; i < ST.length; i++) SL.push(SL[i - 1] + Math.hypot(ST[i][0] - ST[i - 1][0], ST[i][1] - ST[i - 1][1]));
const LEN = SL[SL.length - 1], pt = { x: 0, z: 0, tx: 0, tz: 0 };
function street(t, off) { const k = Math.max(0, Math.min(0.9999, t)) * (ST.length - 1), i = k | 0, f = k - i, a = ST[i], b = ST[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; pt.tx = (b[0] - a[0]) / l; pt.tz = (b[1] - a[1]) / l; const s = pt.tx > 0 ? -1 : 1; pt.x = a[0] + (b[0] - a[0]) * f + pt.tz * off * s; pt.z = a[1] + (b[1] - a[1]) * f - pt.tx * off * s; return pt; }

const SHIRT = [0xe2725b, 0xf2efe6, 0x3b7ea1, 0xf0b44c, 0x5aa58c, 0xd96a8a, 0x4d5f8f, 0xffffff, 0x9bc4d8].map((c) => new THREE.Color(c));
const HAIR = [0xc99b72, 0xe8c9a0, 0xb8865f, 0xf0dfb2, 0xd9ab83].map((c) => new THREE.Color(c));
const MAXP = 170, MAXB = 32, PS = 0.66;

function hull(b, L, W, H, color, deck, m = ID) {
  const n = 9, w = (u) => (W / 2) * (u < 0 ? 1 - 0.16 * u * u : 1 - Math.pow(u, 2.3)), P = (i, s, top) => { const u = -1 + 2 * i / n; return top ? V(s * w(u), H * (1 + 0.28 * Math.max(0, u) ** 2), u * L / 2) : V(s * w(u) * 0.55, -H * 0.45, u * L * 0.43); };
  for (let i = 0; i < n; i++) {
    b.quad(P(i + 1, 1, 0), P(i, 1, 0), P(i, 1, 1), P(i + 1, 1, 1), m, color, 2, 0.7, 1); b.quad(P(i, -1, 0), P(i + 1, -1, 0), P(i + 1, -1, 1), P(i, -1, 1), m, color, 2, 0.7, 1);
    const d = V(0, -H * 0.14, 0); b.quad(P(i, -1, 1).add(d), P(i, 1, 1).add(d), P(i + 1, 1, 1).add(d), P(i + 1, -1, 1).add(d), m, deck);
    b.quad(P(i, 1, 1), P(i, 1, 1).multiply(V(0.88, 1, 1)), P(i + 1, 1, 1).multiply(V(0.88, 1, 1)), P(i + 1, 1, 1), m, 0xffffff); b.quad(P(i, -1, 1).multiply(V(0.88, 1, 1)), P(i, -1, 1), P(i + 1, -1, 1), P(i + 1, -1, 1).multiply(V(0.88, 1, 1)), m, 0xffffff);
  }
  b.quad(P(0, 1, 0), P(0, -1, 0), P(0, -1, 1), P(0, 1, 1), m, color, 2, 0.7, 1);
}

export function createLife(scene, mat, water, sea) {
  const r = rng(314), inst = (bag, n, cast = true) => { const m = new THREE.InstancedMesh(bag.geo(), mat, n); m.castShadow = cast; m.frustumCulled = false; m.matrixAutoUpdate = false; m.count = 0; m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m); return m; };
  const set = (m, i, x, y, z, ry, s = 1, sy = s) => { const a = m.instanceMatrix.array, o = i * 16, c = Math.cos(ry), n = Math.sin(ry); a[o] = c * s; a[o + 1] = 0; a[o + 2] = -n * s; a[o + 3] = 0; a[o + 4] = 0; a[o + 5] = sy; a[o + 6] = 0; a[o + 7] = 0; a[o + 8] = n * s; a[o + 9] = 0; a[o + 10] = c * s; a[o + 11] = 0; a[o + 12] = x; a[o + 13] = y; a[o + 14] = z; a[o + 15] = 1; };

  /* people */
  const pb = new Bag(); pb.add(new THREE.CylinderGeometry(0.13, 0.17, 0.52, 6).translate(0, 0.42, 0), ID, 0x8a8078); pb.add(new THREE.CylinderGeometry(0.15, 0.21, 0.5, 6).translate(0, 0.86, 0), ID, 0xffffff);
  const ph = new Bag(); ph.add(new THREE.IcosahedronGeometry(0.16, 1).translate(0, 1.27, 0), ID, 0xffffff); ph.add(new THREE.CylinderGeometry(0.1, 0.22, 0.08, 7).translate(0, 1.38, 0), ID, 0xfff0c8);
  const body = inst(pb, MAXP), head = inst(ph, MAXP, false), agents = [];
  for (let i = 0; i < MAXP; i++) { agents.push({ o: 0.03 + Math.pow(r(), 0.8) * 0.94, R: 1.1 + r() * 1.5, v: (0.42 + r() * 0.4) / LEN * (r() < 0.5 ? -1 : 1), ph: r() * 9, s: 0.92 + r() * 0.2, stop: 0 }); body.setColorAt(i, SHIRT[(r() * SHIRT.length) | 0]); head.setColorAt(i, HAIR[(r() * HAIR.length) | 0]); }

  /* bikes: parked and ridden */
  const bb = new Bag(), wheel = new THREE.TorusGeometry(0.25, 0.035, 5, 12).rotateY(Math.PI / 2);
  bb.add(wheel, M(0, 0.28, -0.38), 0x30343a); bb.add(wheel, M(0, 0.28, 0.38), 0x30343a); bb.box(0.05, 0.06, 0.62, 0, 0.5, 0, ID, 0xffffff); bb.box(0.05, 0.42, 0.05, 0, 0.3, -0.12, ID, 0xffffff); bb.box(0.05, 0.42, 0.05, 0, 0.42, 0.34, ID, 0xffffff); bb.box(0.42, 0.05, 0.05, 0, 0.82, 0.34, ID, 0x30343a); bb.box(0.14, 0.05, 0.24, 0, 0.72, -0.14, ID, 0x30343a);
  const bikes = inst(bb, MAXB), bc = [0x2f7fa8, 0xe2725b, 0xf0b44c, 0x5aa58c].map((c) => new THREE.Color(c)); for (let i = 0; i < MAXB; i++) bikes.setColorAt(i, bc[i % 4]);

  /* terrace */
  const tb = new Bag(); tb.add(new THREE.CylinderGeometry(0.46, 0.46, 0.06, 10).translate(0, 0.68, 0), ID, 0xfaf6ec); tb.box(0.08, 0.68, 0.08, 0, 0, 0, ID, 0x5b4a3a); for (const s of [-1, 1]) { tb.box(0.34, 0.06, 0.34, s * 0.72, 0.4, 0, ID, 0xa97d57); tb.box(0.06, 0.5, 0.34, s * 0.88, 0.4, 0, ID, 0xa97d57); tb.box(0.28, 0.4, 0.28, s * 0.72, 0, 0, ID, 0x8b6243); }
  const ub = new Bag(); ub.box(0.06, 2.1, 0.06, 0, 0, 0, ID, 0x8b6243); { const n = 8; for (let i = 0; i < n; i++) { const a = i / n * 6.283, b = (i + 1) / n * 6.283, c = i % 2 ? 0xffffff : 0xf2d9c4; ub.tri(V(Math.cos(b) * 1.12, 1.9, Math.sin(b) * 1.12), V(Math.cos(a) * 1.12, 1.9, Math.sin(a) * 1.12), V(0, 2.4, 0), ID, c); ub.tri(V(Math.cos(a) * 1.12, 1.9, Math.sin(a) * 1.12), V(Math.cos(b) * 1.12, 1.9, Math.sin(b) * 1.12), V(0, 2.38, 0), ID, c, 2, 0.7); } }
  const tables = inst(tb, 12), para = inst(ub, 40), towel = (() => { const b = new Bag(); b.box(0.62, 0.05, 1.5, 0, 0, 0, ID, 0xffffff); return inst(b, 28, false); })();
  const k = SITES.konoba, km = M(k.x, k.y, k.z, k.ry, SC), tablePos = [], seats = [];
  for (let i = 0; i < 12; i++) { const c = [2, 1, 3, 0, 4, 5][(i / 2) | 0] ?? 0, p = V(-3.6 + c * 1.45, 0, k.d / 2 + 0.95 + (i % 2) * 1.35).applyMatrix4(km); tablePos.push(p); set(tables, i, p.x, p.y, p.z, k.ry, SC); for (const s of [-1, 1]) seats.push({ x: p.x + Math.cos(k.ry) * 0.72 * s * SC, y: p.y + 0.02, z: p.z - Math.sin(k.ry) * 0.72 * s * SC, ry: k.ry - s * Math.PI / 2 }); }
  tables.instanceMatrix.needsUpdate = true;
  const PC = [0xe2725b, 0xf0b44c, 0x3b9bb3, 0xffffff, 0x5aa58c].map((c) => new THREE.Color(c)), beach = [];
  for (let i = 0; i < 28; i++) { const u = r(), e = 512 + u * 50 - 4 - r() * 11, s = 66 + u * 92, [x, z] = G(e, s); beach.push({ x, z, y: Math.max(0.12, height(x, z)), ry: -1.1 + r() * 0.5 }); set(towel, i, x, beach[i].y + 0.03, z, beach[i].ry, PS); towel.setColorAt(i, PC[(r() * 5) | 0]); }
  towel.instanceMatrix.needsUpdate = true; for (let i = 0; i < 40; i++) para.setColorAt(i, i < 12 ? new THREE.Color(0xfff6e6) : PC[(r() * 5) | 0]);
  const bs = SITES.bikes, bm = M(bs.x, bs.y, bs.z, bs.ry, SC), rack = []; for (let i = 0; i < 16; i++) { const p = V(-2.1 + (i % 8) * 0.6, 0, bs.d / 2 + 0.8 + (i >> 3) * 1.15).applyMatrix4(bm); rack.push({ x: p.x, y: p.y, z: p.z, ry: bs.ry + 0.25 }); }

  /* boats */
  const B = (f) => { const b = new Bag(); f(b); const m = b.mesh(mat); m.matrixAutoUpdate = true; m.frustumCulled = true; scene.add(m); return m; };
  const sail = (hc, sc) => (b) => { hull(b, 6, 1.9, 0.75, hc, 0xb98a5e); b.box(1.05, 0.42, 2, 0, 0.62, -0.1, ID, 0xf8f4ea); b.box(0.08, 7, 0.08, 0, 0.6, 0.6, ID, 0xe8e2d6); b.box(0.07, 0.07, 2.7, 0, 1.45, -0.75, ID, 0xe8e2d6);
    for (const f of [0, 1]) { const q = (a, c, d, col) => (f ? b.tri(a, d, c, ID, col) : b.tri(a, c, d, ID, col)); q(V(0, 1.6, 0.52), V(0, 7.3, 0.55), V(0.12, 1.6, -2), sc); q(V(0, 1.3, 2.7), V(0, 6.6, 0.68), V(0.18, 1.4, 0.8), 0xfffaf0); } };
  const fleet = [B(sail(0xf6f2e8, 0xfff7e6)), B(sail(0x274766, 0xfffaf0)), B(sail(0xf6f2e8, 0xf2c9a0))].map((mesh, i) => ({ mesh, at: [[14, 20, 0.5], [-34, 34, -0.7], [-92, 52, 1.1]][i], from: [[-760, 120], [-820, 60], [-700, 160]][i], p: 0, L: 6, side: 1 }));
  const small = [...Array(18)].map((_, i) => { const j = 9 + ((i * 5.7) | 0), c = MAP.coast[Math.min(MAP.coast.length - 4, j)], [nx, nz] = sea(Math.min(MAP.coast.length - 4, j)); return [c[0] + nx * 1.9, c[1] + nz * 1.9, Math.atan2(nx, nz) + Math.PI + (r() - 0.5) * 0.4, [0xf6f2e8, 0xf6f2e8, 0x3b7ea1, 0xc8553d][(r() * 4) | 0]]; }).filter((b) => height(b[0], b[1]) < -0.4).map(([x, z, ry, c]) => ({ mesh: B((b) => { hull(b, 2.9, 1.1, 0.42, c, 0xb98a5e); b.box(0.8, 0.07, 0.3, 0, 0.36, -0.3, ID, 0x8b6243); b.box(0.8, 0.07, 0.3, 0, 0.36, 0.55, ID, 0x8b6243); b.box(0.24, 0.5, 0.2, 0, 0.25, -1.5, ID, 0x35393d); }), x, z, ry }));
  const ferry = B((b) => { hull(b, 13, 4.4, 1.25, 0xf6f2e8, 0x8f9aa3); b.box(4.46, 0.24, 11, 0, 0.62, -1, ID, 0x2f7fa8); b.box(3.6, 1.15, 6.4, 0, 1.1, -1.5, ID, 0xffffff, 0.9); b.box(3.66, 0.42, 6, 0, 1.55, -1.5, ID, 0x2c4353); b.box(2.9, 1, 2.4, 0, 2.25, 0.1, ID, 0xffffff); b.box(2.96, 0.42, 2.2, 0, 2.62, 0.12, ID, 0x2c4353); b.box(0.9, 1.3, 1, 0, 2.25, -3, ID, 0xc8553d); b.box(0.92, 0.3, 1.02, 0, 3.3, -3, ID, 0x35393d); b.box(0.06, 1.4, 0.06, 0, 3.2, 0.3, ID, 0x35393d); });
  const fpath = new THREE.CatmullRomCurve3([[712, 196], [730, 172], [800, 120], [960, 40], [1300, -40], [1750, -80], [2300, -60]].map((q) => { const g = G(...q); return V(g[0], 0, g[1]); }));
  const yacht = B((b) => { hull(b, 19, 5, 1.7, 0xfbfaf6, 0xb98a5e); b.box(3.7, 1.2, 10, 0, 1.5, -1.4, ID, 0xffffff); b.box(3.76, 0.5, 9.4, 0, 1.95, -1.4, ID, 0x24323d); b.box(3, 1.1, 5.6, 0, 2.7, -1.4, ID, 0xffffff); b.box(3.06, 0.45, 5.2, 0, 3.1, -1.4, ID, 0x24323d); b.box(1.6, 0.12, 2.6, 0, 4, -1.6, ID, 0xffffff); b.box(0.08, 1.3, 0.08, 0, 4, -1.6, ID, 0xd0d4d8); });
  const yach = { mesh: yacht, at: [-150, 74, 0.9], from: [-900, 90], p: 0 };

  const flat = (n, fs, U, blend) => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1]), 3)); g.setIndex([0, 2, 1, 0, 3, 2]); const a = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4), b = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); a.setUsage(THREE.DynamicDrawUsage); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute('a', a); g.setAttribute('b', b); g.instanceCount = 0;
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: blend, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -40,
      vertexShader: 'attribute vec4 a,b; varying vec2 u; varying float o; varying vec2 w; void main(){ u=position.xz; o=b.z; float c=cos(a.w),s=sin(a.w); vec2 q=position.xz*b.xy; vec3 p=vec3(a.x+q.x*c+q.y*s,a.y,a.z-q.x*s+q.y*c); w=p.xz; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }', fragmentShader: fs })); m.frustumCulled = false; scene.add(m);
    return { m, a: a.array, b: b.array, n: 0, put(x, y, z, r, sx, sz, op) { if (this.n >= n) return; const i = this.n++ * 4; this.a[i] = x; this.a[i + 1] = y; this.a[i + 2] = z; this.a[i + 3] = r; this.b[i] = sx; this.b[i + 1] = sz; this.b[i + 2] = op; }, done() { g.instanceCount = this.n; a.needsUpdate = b.needsUpdate = true; this.n = 0; } }; };
  const shade = flat(70, 'varying vec2 u; varying float o; varying vec2 w; void main(){ float d=dot(u,u); gl_FragColor=vec4(0.,.012,.03,o*(1.-smoothstep(.15,1.,d))); }', {}, THREE.NormalBlending), WU = { t: { value: water.rip }, T: { value: 0 }, L: { value: 1 } };
  const wake = flat(8, `varying vec2 u; varying float o; varying vec2 w; uniform sampler2D t; uniform float T,L; void main(){ float k=1.-(u.y*.5+.5), x=abs(u.x); // k: 0 at the stern, 1 at the tail
    float n=texture2D(t,w*.11+T*.01).b*.6+texture2D(t,w*.37).b*.4, arm=1.-smoothstep(0.,.16+.1*k,abs(x-.10-k*.72)), core=1.-smoothstep(.05,.22+.1*k,x); float f=(arm*.7*(1.-k)+core*(1.-smoothstep(.1,.75,k)))*smoothstep(.34,.66,n+.12*(1.-k)); gl_FragColor=vec4(vec3(.85,.9,.93)*L,clamp(f*o,0.,.9));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`, WU, THREE.NormalBlending);
  shade.m.renderOrder = 2; wake.m.renderOrder = 3; const last = new Map();
  const trail = (key, m, L, Wd, dt, y = 0) => { const p = m.position, q = last.get(key) || { x: p.x, z: p.z, s: 0 }, v = dt > 0 ? Math.min(30, Math.hypot(p.x - q.x, p.z - q.z) / dt) : 0; q.s += (Math.min(1, v / 5) - q.s) * Math.min(1, dt * 2); if (v > 0.2) q.d = Math.atan2(p.x - q.x, p.z - q.z); q.x = p.x; q.z = p.z; last.set(key, q); if (q.s > 0.04) { const len = L * 1.9, d = q.d || 0; wake.put(p.x - Math.sin(d) * (len + L * 0.1), 0.1 + y, p.z - Math.cos(d) * (len + L * 0.1), d, Wd * 2.6, len, q.s); } };
  const float = (m, x, z, ry, L, roll = 1) => { const c = Math.cos(ry), s = Math.sin(ry), f = water.at(x + s * L / 2, z + c * L / 2), a = water.at(x - s * L / 2, z - c * L / 2), l = water.at(x + c, z - s), q = water.at(x - c, z + s); m.position.set(x, (f + a) / 2, z); m.rotation.set(Math.atan2(a - f, L) * 0.9, ry, Math.atan2(l - q, 2) * 0.55 * roll, 'YXZ'); };
  const ease = (t) => t * t * (3 - 2 * t);
  let shown = { t: -1, c: -1 };
  const yA = Array.from({ length: 241 }, (_, i) => { const p = street(i / 240, 1.2); return groundAt(p.x, p.z) + 0.03; }), yAt = (t) => { const k = Math.max(0, Math.min(239.99, t * 240)), i = k | 0; return yA[i] + (yA[i + 1] - yA[i]) * (k - i); };

  /* yachts moored stern-to along the quay, filling up with the season */
  const MB = 34, berth = [], mb = new Bag(); hull(mb, 6, 1.9, 0.75, 0xf8f5ee, 0xb98a5e); mb.box(1.1, 0.4, 2.2, 0, 0.62, -0.1, ID, 0xffffff); mb.box(1.14, 0.16, 1.5, 0, 0.74, -0.1, ID, 0x2c3c48); mb.box(0.07, 7.4, 0.07, 0, 0.6, 0.6, ID, 0xeceae4); mb.box(0.22, 0.2, 2.6, 0, 1.35, -0.75, ID, 0x3d5f86); mb.box(0.9, 0.04, 0.03, 0, 4.6, 0.6, ID, 0xeceae4); mb.box(1.3, 0.05, 1.1, 0, 1.6, -2.1, ID, 0x3d5f86);
  const moor = inst(mb, MB); { const R = rng(8), L = []; for (let i = 6; i < MAP.coast.length - 5; i++) { const c = MAP.coast[i], [nx, nz] = sea(i), x = c[0] + nx * 4.1, z = c[1] + nz * 4.1; if (height(x, z) > -0.8 || height(x + nx * 3, z + nz * 3) > -1 || Math.hypot(x - 2, z + 26) < 13 || Math.hypot(x - palace.x, z - palace.z) < 16 || L.some((b) => Math.hypot(b.x - x, b.z - z) < 2.7) || (i % 17) > 10) continue; L.push({ x, z, ry: Math.atan2(nx, nz), s: 0.95 + R() * 0.35, o: R() }); } L.sort((a, b) => a.o - b.o); berth.push(...L.slice(0, MB)); }

  return {
    ferry, overlays: [shade.m, wake.m],
    /* v: {hour, crowd 0..1, riders, parked, tables, diners, beach 0..1, sails 0..3, yacht, ferry, sheltered} */
    update(dt, v, T) {
      let n = 0;
      const walk = Math.min(118, Math.round(v.crowd * 118)), ride = Math.min(8, v.riders);
      for (let i = 0; i < walk; i++) {
        const a = agents[i]; if (a.stop > 0) a.stop -= dt; else { a.o += a.v * dt; if (Math.random() < dt * 0.03) a.stop = 1.5 + Math.random() * 4; }
        if (a.o > 0.98) a.v = -Math.abs(a.v); else if (a.o < 0.02) a.v = Math.abs(a.v);
        const p = street(a.o, a.R), x = p.x, z = p.z, st = a.stop > 0, g = Math.sign(a.v), y = yAt(a.o) + (st ? 0 : Math.abs(Math.sin(T * 7 + a.ph)) * 0.04), ry = st ? a.ph : Math.atan2(p.tx * g, p.tz * g);
        set(body, n, x, y, z, ry, a.s * PS); set(head, n, x, y, z, ry, a.s * PS); n++;
      }
      let b = 0;
      for (let i = 0; i < ride; i++) { // two directions, own lane
        const d = i % 2 ? 1 : -1, o = ((((T * 2.1 / LEN + i * 0.137) * d) % 1) + 1) % 1, p = street(o, (i % 2 ? 0.5 : -0.5)), x = p.x, z = p.z, y = yAt(o), ry = Math.atan2(p.tx * d, p.tz * d);
        set(bikes, b++, x, y, z, ry, PS); set(body, n, x, y + 0.16, z, ry, 0.95 * PS, 0.8 * PS); set(head, n, x, y + 0.13, z, ry, 0.95 * PS); n++;
      }
      const parked = Math.min(rack.length, v.parked); for (let i = 0; i < parked && b < MAXB; i++) { const q = rack[i]; set(bikes, b++, q.x, q.y, q.z, q.ry, PS); }
      bikes.count = b; bikes.instanceMatrix.needsUpdate = true;
      for (let i = 0; i < v.diners && i < v.tables * 2 && n < MAXP; i++) { const s = seats[(i * 5) % Math.max(1, v.tables * 2)]; set(body, n, s.x, s.y, s.z, s.ry, 0.95 * PS); set(head, n, s.x, s.y, s.z, s.ry, 0.95 * PS); n++; }
      body.count = head.count = n; body.instanceMatrix.needsUpdate = head.instanceMatrix.needsUpdate = true;

      const bn = Math.round(v.beach * 28);
      if (shown.t !== v.tables || shown.c !== bn) {
        shown = { t: v.tables, c: bn }; tables.count = v.tables; towel.count = bn; let u = 0;
        for (let i = 0; i < v.tables; i += 2) { const p = tablePos[i], q = tablePos[i + 1]; set(para, u, (p.x + q.x) / 2, p.y, (p.z + q.z) / 2, k.ry, 1.02 * SC); u++; }
        for (let i = 0; i < bn; i++) { const p = beach[i]; if (i % 3 === 2) continue; set(para, u, p.x + 0.5, p.y - 0.05, p.z + 0.2, p.ry, 0.78, 0.6); u++; }
        para.count = u; para.instanceMatrix.needsUpdate = true;
      }

      { const m = Math.min(berth.length, Math.round(v.moored * MB)); for (let i = 0; i < m; i++) { const b = berth[i]; set(moor, i, b.x, water.at(b.x, b.z) + Math.sin(T * 1.3 + b.o * 9) * 0.03, b.z, b.ry + Math.sin(T * 0.5 + b.o * 20) * 0.03, b.s); } moor.count = m; moor.instanceMatrix.needsUpdate = true; const so = v.shadow; for (let i = 0; i < m; i++) { const b = berth[i]; shade.put(b.x - v.sx, 0.07, b.z - v.sz, b.ry, 1.5, 3.7, 0.5 * so); }
        for (const s of small) if (v.small) shade.put(s.x - v.sx * 0.5, 0.06, s.z - v.sz * 0.5, s.ry, 0.85, 1.8, 0.45 * so);
        fleet.forEach((s, i) => { if (!s.mesh.visible) return; const p = s.mesh.position; shade.put(p.x - v.sx, 0.07, p.z - v.sz, s.mesh.rotation.y, 1.5, 3.7, 0.5 * so); trail('s' + i, s.mesh, 6, 1.5, dt); });
        if (ferry.visible) { const p = ferry.position; shade.put(p.x - v.sx * 1.5, 0.07, p.z - v.sz * 1.5, ferry.rotation.y, 3.4, 8, 0.6 * so); trail('f', ferry, 13, 3.4, dt); }
        if (yacht.visible) { const p = yacht.position; shade.put(p.x - v.sx * 2, 0.07, p.z - v.sz * 2, yacht.rotation.y, 4, 11, 0.6 * so); trail('y', yacht, 19, 3.6, dt); }
        shade.done(); wake.done(); WU.T.value = T; WU.L.value = v.light; }

      for (const s of small) { const on = v.small; s.mesh.visible = on; if (on) float(s.mesh, s.x, s.z, s.ry, 2.9); }
      fleet.forEach((s, i) => { const go = i < v.sails ? 1 : 0; s.p += Math.sign(go - s.p) * Math.min(Math.abs(go - s.p), dt * v.pace * 0.03); s.mesh.visible = s.p > 0.002; if (!s.mesh.visible) return;
        const e = ease(s.p), x = s.from[0] + (s.at[0] - s.from[0]) * e, z = s.from[1] + (s.at[1] - s.from[1]) * e, dir = Math.atan2(s.at[0] - s.from[0], s.at[1] - s.from[1]) + (go ? 0 : Math.PI), w = Math.max(0, 1 - (1 - s.p) * 30); float(s.mesh, x, z, dir + (s.at[2] + Math.PI - dir) * w * (go ? 1 : 0) + (go ? 0 : 0), 6); });
      { const go = v.yacht ? 1 : 0; yach.p += Math.sign(go - yach.p) * Math.min(Math.abs(go - yach.p), dt * v.pace * 0.03); yacht.visible = yach.p > 0.002; if (yacht.visible) { const e = ease(yach.p); float(yacht, yach.from[0] + (yach.at[0] - yach.from[0]) * e, yach.from[1] + (yach.at[1] - yach.from[1]) * e, 2.6, 19, 0.3); } }
      { const h = v.hour, t = v.ferry ? (h < 8 ? 1 : h < 10 ? 1 - ease((h - 8) / 2) : h < 12 ? 0 : h < 14 ? ease((h - 12) / 2) : 1) : 1; ferry.visible = t < 0.995; if (ferry.visible) { const p = fpath.getPoint(t), q = fpath.getTangent(Math.min(0.99, Math.max(0.01, t))); float(ferry, p.x, p.z, Math.atan2(-q.x, -q.z), 13, 0.35); } }
    }
  };
}
void QUAY_Y;
