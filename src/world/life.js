/* Everything that moves on land: people, bikes, terrace, beach. Vessels live in boats.js. */
import * as THREE from 'three';
import { Bag, V, M, ID, rng } from './geo.js';
import { SITES, SC } from './village.js';
import { createBoats } from './boats.js';
import { createPeople, guest, look, ACT, PLAYER, WORK } from './people.js';
import { MAP, groundAt, height } from './terrain.js';

const G = (e, s) => [-(e - 700) / 2, -(s - 150) / 2];
// the waterfront street as a walkable line: point at t 0..1, side offset toward the sea
const ST = MAP.street, SL = [0]; for (let i = 1; i < ST.length; i++) SL.push(SL[i - 1] + Math.hypot(ST[i][0] - ST[i - 1][0], ST[i][1] - ST[i - 1][1]));
const LEN = SL[SL.length - 1], pt = { x: 0, z: 0, tx: 0, tz: 0 };
function street(t, off) { const k = Math.max(0, Math.min(0.9999, t)) * (ST.length - 1), i = k | 0, f = k - i, a = ST[i], b = ST[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; pt.tx = (b[0] - a[0]) / l; pt.tz = (b[1] - a[1]) / l; const s = pt.tx > 0 ? -1 : 1; pt.x = a[0] + (b[0] - a[0]) * f + pt.tz * off * s; pt.z = a[1] + (b[1] - a[1]) * f - pt.tx * off * s; return pt; }

const MAXB = 40, PS = 0.66;

const SKINS = [0xf0c8a4, 0xe2b48c, 0xc98f66, 0xf6d6b8, 0x9c6844, 0x6f4730];
export function createLife(scene, mat, halo, water, sea, few) {
  const r = rng(314), inst = (bag, n, cast = true) => { const m = new THREE.InstancedMesh(bag.geo(), mat, n); m.castShadow = cast; m.frustumCulled = false; m.matrixAutoUpdate = false; m.count = 0; m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m); return m; };
  const set = (m, i, x, y, z, ry, s = 1, sy = s) => { const a = m.instanceMatrix.array, o = i * 16, c = Math.cos(ry), n = Math.sin(ry); a[o] = c * s; a[o + 1] = 0; a[o + 2] = -n * s; a[o + 3] = 0; a[o + 4] = 0; a[o + 5] = sy; a[o + 6] = 0; a[o + 7] = 0; a[o + 8] = n * s; a[o + 9] = 0; a[o + 10] = c * s; a[o + 11] = 0; a[o + 12] = x; a[o + 13] = y; a[o + 14] = z; a[o + 15] = 1; };

  /* people */
  const P = createPeople(scene, few), NW = few ? 70 : 210, agents = [], LOOKS = Array.from({ length: 48 }, () => guest(r));
  for (let i = 0; i < NW; i++) agents.push({ o: 0.03 + Math.pow(r(), 0.8) * 0.94, R: 0.95 + r() * 1.75, v: (0.42 + r() * 0.36) / LEN * (r() < 0.5 ? -1 : 1), ph: r() * 9, s: 0.93 + r() * 0.13, stop: 0, act: 0, l: guest(r) });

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
  /* the bike stand: on the quay across the street from the shop, facing the sea */
  const bs = SITES.bikes, rack = [], stand = {}; { let bo = 0, bd0 = 1e9; for (let i = 0; i <= 400; i++) { const p = street(i / 400, 0), d = Math.hypot(p.x - bs.x, p.z - bs.z); if (d < bd0) { bd0 = d; bo = i / 400; } } const so = (o) => { let q = 2.5; for (; q > 1.1; q -= 0.1) { const p = street(o, q + 0.45); if (height(p.x, p.z) > 0.2) break; } return q; }; let off = 2.5; for (let i = 0; i < 16; i++) off = Math.min(off, so(bo + (i - 7.5) * 0.5 / LEN)); const p0 = street(bo, 0), q0 = { x: p0.x, z: p0.z }, p1 = street(bo, 1), ry = Math.atan2(p1.x - q0.x, p1.z - q0.z); Object.assign(stand, { ry, off, bo }); for (let i = 0; i < 16; i++) { const p = street(bo + (i - 7.5) * 0.5 / LEN, off); rack.push({ x: p.x, y: groundAt(p.x, p.z) + 0.02, z: p.z, ry: ry + 0.12 }); } const d = street(bo - 1.4 / LEN, off - 1.5); stand.desk = { x: d.x, y: groundAt(d.x, d.z) + 0.02, z: d.z }; const h = street(bo + 1.2 / LEN, off - 1.2); stand.home = { x: h.x, y: groundAt(h.x, h.z) + 0.02, z: h.z }; }

  const flat = (n, fs, U, blend) => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1]), 3)); g.setIndex([0, 2, 1, 0, 3, 2]); const a = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4), b = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); a.setUsage(THREE.DynamicDrawUsage); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute('a', a); g.setAttribute('b', b); g.instanceCount = 0;
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: blend, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -40,
      vertexShader: 'attribute vec4 a,b; varying vec2 u; varying float o; varying vec2 w; void main(){ u=position.xz; o=b.z; float c=cos(a.w),s=sin(a.w); vec2 q=position.xz*b.xy; vec3 p=vec3(a.x+q.x*c+q.y*s,a.y,a.z-q.x*s+q.y*c); w=p.xz; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }', fragmentShader: fs })); m.frustumCulled = false; scene.add(m);
    return { m, a: a.array, b: b.array, n: 0, put(x, y, z, r, sx, sz, op) { if (this.n >= n) return; const i = this.n++ * 4; this.a[i] = x; this.a[i + 1] = y; this.a[i + 2] = z; this.a[i + 3] = r; this.b[i] = sx; this.b[i + 1] = sz; this.b[i + 2] = op; }, done() { g.instanceCount = this.n; a.needsUpdate = b.needsUpdate = true; this.n = 0; } }; };
  const shade = flat(130, 'varying vec2 u; varying float o; varying vec2 w; void main(){ float d=dot(u,u); gl_FragColor=vec4(0.,.012,.03,o*(1.-smoothstep(.15,1.,d))); }', {}, THREE.NormalBlending), WU = { t: { value: water.rip }, T: { value: 0 }, L: { value: 1 } };
  const wake = flat(34, `varying vec2 u; varying float o; varying vec2 w; uniform sampler2D t; uniform float T,L; void main(){ float k=1.-(u.y*.5+.5), x=abs(u.x); // k: 0 at the stern, 1 at the tail
    float n=texture2D(t,w*.11+T*.01).b*.6+texture2D(t,w*.37).b*.4, arm=1.-smoothstep(0.,.16+.1*k,abs(x-.10-k*.72)), core=1.-smoothstep(.05,.22+.1*k,x); float f=(arm*.7*(1.-k)+core*(1.-smoothstep(.1,.75,k)))*smoothstep(.34,.66,n+.12*(1.-k)); gl_FragColor=vec4(vec3(.85,.9,.93)*L,clamp(f*o,0.,.9));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`, WU, THREE.NormalBlending);
  shade.m.renderOrder = 2; wake.m.renderOrder = 3; const last = new Map();
  const trail = (key, x, z, L, Wd, dt) => { let q = last.get(key); if (!q) last.set(key, q = { x, z, s: 0, d: 0 }); const v = dt > 0 ? Math.min(30, Math.hypot(x - q.x, z - q.z) / dt) : 0; q.s += (Math.min(1, v / 6) - q.s) * Math.min(1, dt * 2); if (v > 0.2) q.d = Math.atan2(x - q.x, z - q.z); q.x = x; q.z = z; if (q.s > 0.04) { const len = L * (1.1 + q.s * 1.3); wake.put(x - Math.sin(q.d) * (len + L * 0.1), 0.1, z - Math.cos(q.d) * (len + L * 0.1), q.d, Wd * 2.6, len, q.s); } };
  const boats = createBoats(scene, mat, halo, water, sea, { shade, trail }, few);
  let shown = { t: -1, c: -1 };
  const yA = Array.from({ length: 241 }, (_, i) => { const p = street(i / 240, 1.2); return groundAt(p.x, p.z) + 0.03; }), yAt = (t) => { const k = Math.max(0, Math.min(239.99, t * 240)), i = k | 0; return yA[i] + (yA[i + 1] - yA[i]) * (k - i); };

  const person = (x, z, ry, i, T, up) => P.put('g' + i, x, Math.max(groundAt(x, z), 0) + 0.02 + up, z, ry, ACT.walk, T * 6.4 + i * 1.7, 1, LOOKS[(i * 7) % 48]);

  /* ---------- people at work ---------- */
  const at = (m, x, z) => { const p = V(x, 0, z).applyMatrix4(m); return { x: p.x, y: Math.max(p.y, groundAt(p.x, p.z)) + 0.02, z: p.z }; }, kd = k.d / 2;
  const door = at(km, 0.3, kd + 0.15), rest = at(km, -4.4, kd + 1.5), gx = -k.w / 2 - 1.0, grill = at(km, gx, kd + 0.5), cookAt = at(km, gx, kd - 0.35), gline = [-1.35, -0.45, 0.45, 1.35].map((d) => at(km, gx + d, kd + 0.5));
  const gb = new Bag(); { const g3 = M(0, 0, 0, 0, 1); gb.box(4.0, 0.72, 0.72, 0, 0, 0, g3, 0x9a8f80); gb.box(4.14, 0.08, 0.84, 0, 0.72, 0, g3, 0xd8d0c2); for (let i = 0; i < 4; i++) { const x = -1.35 + i * 0.9; gb.box(0.74, 0.03, 0.62, x, 0.8, 0, g3, 0x2b2622); gb.box(0.62, 0.02, 0.5, x, 0.815, 0, g3, 0xe2602a); for (let b = -2; b < 3; b++) gb.box(0.018, 0.03, 0.62, x + b * 0.13, 0.83, 0, g3, 0x4a4440); } gb.box(0.07, 1.6, 0.07, -1.95, 0.8, -0.3, g3, 0x6b5a48); gb.box(0.07, 1.6, 0.07, 1.95, 0.8, -0.3, g3, 0x6b5a48); gb.box(4.4, 0.05, 1.3, 0, 2.4, 0, g3, 0xb5552f); }
  const gm = gb.mesh(mat); gm.matrix.copy(M(grill.x, grill.y, grill.z, k.ry, SC)); gm.matrixWorldNeedsUpdate = true; scene.add(gm);
  const fb = new Bag(); fb.add(new THREE.SphereGeometry(0.2, 8, 5).scale(1.35, 0.28, 0.5), ID, 0xffffff); fb.add(new THREE.ConeGeometry(0.1, 0.18, 4).rotateZ(1.57).scale(1, 1, 0.3), M(0.32, 0, 0), 0xffffff); const fishes = inst(fb, 4, false), FC = [new THREE.Color(0xb8c4cc), new THREE.Color(0xc98a4c), new THREE.Color(0x3a2a20)];
  const pb = new Bag(); pb.add(new THREE.CylinderGeometry(0.17, 0.12, 0.03, 9), ID, 0xffffff); pb.add(new THREE.SphereGeometry(0.09, 7, 4).scale(1.2, 0.5, 0.8), M(0, 0.03, 0), 0xe2904a); const plates = inst(pb, 24, false);
  const SN = 26, sg = new THREE.BufferGeometry(), sa = new THREE.BufferAttribute(new Float32Array(SN * 3), 3); sa.setUsage(THREE.DynamicDrawUsage); sg.setAttribute('position', sa); const smoke = new THREE.Points(sg, new THREE.PointsMaterial({ map: halo.map, color: 0xe6e2dc, size: 1.15, transparent: true, opacity: 0.17, depthWrite: false })); smoke.frustumCulled = false; smoke.renderOrder = 4; scene.add(smoke);
  const desk = stand.desk, RS = [2, 4, 6, 8, 10, 12], bspots = RS.map((i) => ({ x: rack[i].x, y: rack[i].y, z: rack[i].z })), ws = SITES.workshop, wm = M(ws.x, ws.y, ws.z, ws.ry, SC), bench = at(wm, 1.4, ws.d / 2 + 1.1), wman = at(wm, 1.4, ws.d / 2 + 0.55), sh = SITES.bakery, shm = M(sh.x, sh.y, sh.z, sh.ry, SC), clerk = at(shm, 0.9, sh.d / 2 + 0.7);
  { const b = new Bag(), t = M(bench.x, bench.y, bench.z, ws.ry, SC); b.box(1.7, 0.08, 0.7, 0, 0.78, 0, t, 0xa97d57); for (const x of [-0.75, 0.75]) b.box(0.08, 0.78, 0.6, x, 0, 0, t, 0x7d5b3c); b.box(1.1, 0.07, 0.24, 0.1, 0.86, 0, t, 0xd9b483); b.box(0.12, 0.12, 0.2, -0.6, 0.86, 0.1, t, 0x3b7ea1); const c = M(clerk.x, clerk.y, clerk.z, sh.ry, SC); for (const [x, z, k2] of [[-1.1, 0.2, 0xe2725b], [-0.6, 0.25, 0x8fb573], [-1.1, 0.75, 0xf0b44c], [-0.6, 0.8, 0xe8e0cc]]) { b.box(0.46, 0.3, 0.42, x, 0, z, c, 0xa97d57); b.box(0.4, 0.1, 0.36, x, 0.28, z, c, k2); } const d = M(desk.x, desk.y, desk.z, stand.ry, SC); b.box(1.1, 0.8, 0.5, 0, 0, -0.55, d, 0x3b7ea1); b.box(1.2, 0.06, 0.6, 0, 0.8, -0.55, d, 0xf6f2e8); for (const x of [-0.3, 0.05, 0.4]) b.add(new THREE.SphereGeometry(0.14, 7, 5).scale(1, 0.8, 1.2), new THREE.Matrix4().multiplyMatrices(d, M(x, 0.92, -0.55)), [0xe2725b, 0xf6f2e8, 0xf0b44c][Math.round(x * 3 + 1)] || 0xf6f2e8); scene.add(b.mesh(mat)); }
  const face = (a, b) => Math.atan2(b.x - a.x, b.z - a.z), toSea = k.ry;
  const PLACES = { waiter: { spots: [3, 1, 0, 2, 4, 5].map((q, c) => { const t = q * 2 + (c & 1), p = tablePos[t]; return { x: p.x + Math.sin(k.ry) * 0.56, y: p.y, z: p.z + Math.cos(k.ry) * 0.56, t }; }), via: door, home: rest, ry: k.ry, y: door.y }, cook: { spots: gline, via: cookAt, home: cookAt, ry: k.ry + Math.PI, y: cookAt.y }, bikes: { spots: bspots, via: desk, home: stand.home, ry: stand.ry, y: desk.y }, shop: { spots: [], home: clerk, ry: sh.ry, y: clerk.y } };
  const NPC = { waiter: look({ top: 0xfbfaf5, low: 0x20262c, hair: 1, skin: 2, apron: 1 }), waiter2: look({ g: 1, top: 0xfbfaf5, low: 0x20262c, hair: 0, skin: 1, apron: 1 }), cook: look({ top: 0xfbfaf5, low: 0x39424a, hair: 5, skin: 1, apron: 1, sleeves: 1 }), mech: look({ g: 1, top: 0xf0b44c, low: 0x3a4c63, hair: 3, skin: 1, bare: 1 }), smith: look({ top: 0x5b7690, low: 0x3a3f46, hair: 4, skin: 2 }), clerk: look({ g: 1, top: 0x7d9c6a, low: 0xd9ccb2, hair: 1, skin: 0, apron: 1 }), old: look({ top: 0x8a8f96, low: 0x4b4238, hair: 5, skin: 2, hat: 1 }) };
  /* a waiter's round between the kitchen and the tables, no logic needed */
  const round = (key, l, T, seed, tables, rate) => { const c = T * rate + seed * 3.7, n = Math.floor(c), u = c - n, t = tablePos[((n * 5 + seed * 3) % Math.max(1, tables)) | 0], a = door, sx = t.x + Math.cos(k.ry) * 0.3, sz = t.z - Math.sin(k.ry) * 0.3 + 0.42; const q = u < 0.34 ? u / 0.34 : u < 0.56 ? 1 : u < 0.9 ? 1 - (u - 0.56) / 0.34 : 0, mv = q > 0 && q < 1, x = a.x + (sx - a.x) * q, z = a.z + (sz - a.z) * q; P.put(key, x, a.y + (t.y - a.y) * q, z, mv ? Math.atan2(sx - a.x, sz - a.z) + (u > 0.5 ? Math.PI : 0) : q ? face({ x: sx, z: sz }, t) : k.ry, mv || u < 0.4 ? (mv ? ACT.walk : 0) : q ? ACT.note : 0, T * 7, mv ? 1 : 0, l, u < 0.36 && n % 3 ? 1 : 0); };
  const seated = Array.from({ length: 24 }, () => guest(r)), lying = Array.from({ length: 28 }, () => { const l = guest(r); l.top = l.low; l.bare = 1; l.bits = 0; if (!l.g) l.top = new THREE.Color(SKINS[l.skin]); return l; });
  /* the player */
  const me = { x: 0, y: 0, z: 0, ry: 0, o: 0.42, st: 0, act: 0 }, pier = [{ x: 3.72, z: -35.15 }, { x: 4.78, z: -35.0 }].map((p) => ({ ...p, y: groundAt(p.x, p.z) + 0.02 }));
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.34, 0.43, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffbe62, transparent: true, opacity: 0.85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); ring.visible = false; ring.renderOrder = 3; scene.add(ring);

  return {
    boats, P, PLACES, me, pier, stage: { a: pier[0], b: pier[1] }, overlays: [shade.m, wake.m, smoke, ring, ...boats.overlays],
    /* v: view state from main.js */
    update(dt, v, T, wind, first, cam) {
      P.begin(cam); const mv = v.me || {}, S = mv.shift, J = mv.job, on = mv.on;   // on: the player is at work right now
      const pl = mv.g ? PLAYER[mv.g] : null, wl = pl && J ? (mv.cl === J + mv.g ? mv.lk : (mv.cl = J + mv.g, mv.lk = WORK[J](pl))) : pl;
      if (v.stage) for (const [i, g] of [[0, 'f'], [1, 'm']]) { const p = pier[i], sel = v.stage === g; P.put('me' + g, p.x, p.y, p.z, 0.1, sel ? ACT.wave : 0, T * 4 + i * 2, 0, PLAYER[g]); if (sel) { ring.visible = true; ring.position.set(p.x, p.y + 0.02, p.z); } }
      /* the player first, so nobody can take the last free slot */
      if (pl && !v.stage) {
        if (S) { me.x = S.x; me.z = S.z; me.y = PLACES[J].y; const sp = S.queue.length ? S.spots[S.queue[0]] : null, a = S.acting > 0; me.ry = a && sp ? (J === 'waiter' ? k.ry + Math.PI : face(me, sp.p)) : S.moving ? S.dir : J === 'cook' ? PLACES.cook.ry + Math.PI : PLACES[J].ry; me.act = a ? (J === 'cook' ? ACT.grill : J === 'bikes' && S.step(sp) && S.step(sp).k === 'check' ? ACT.pump : ACT.note) : S.moving ? ACT.walk : J === 'cook' ? ACT.grill : 0; P.put('me', me.x, me.y, me.z, me.ry, me.act, T * (S.moving ? 9.5 : 5), S.moving ? 1 : 0.4, wl, J === 'waiter' && S.carry ? 1 : 0); }
        else if (on) { const h = PLACES[J].home; if (J === 'waiter') round('me', wl, T, 0, v.tables, 0.13); else P.put('me', me.x = h.x, me.y = PLACES[J].y, me.z = h.z, J === 'cook' ? k.ry : PLACES[J].ry, J === 'cook' ? ACT.grill : J === 'bikes' ? ACT.pump : ACT.note, T * 5, 1, wl); if (J === 'waiter') { const q = P.count - 1; me.x = P.pos[q * 3]; me.y = P.pos[q * 3 + 1] - 0.5; me.z = P.pos[q * 3 + 2]; } }
        else if (!mv.home) { // free time: a stroll, then the edge of the pier
          if ((me.st -= dt) < 0) { me.sit = !me.sit && v.wx === 'sunny'; me.st = me.sit ? 14 : 18; me.v = (Math.random() < 0.5 ? -1 : 1) * 0.55 / LEN; }
          if (me.sit) { me.x = 5.0; me.z = -34.25; me.y = 0.5; P.put('me', me.x, me.y, me.z, 0.05, ACT.edge, T * 5, 0, pl); } else { me.o = Math.max(0.3, Math.min(0.62, me.o + me.v * dt)); if (me.o <= 0.3 || me.o >= 0.62) me.v *= -1; const p = street(me.o, 1.5), g = Math.sign(me.v || 1); me.x = p.x; me.z = p.z; me.y = yAt(me.o); P.put('me', me.x, me.y, me.z, Math.atan2(p.tx * g, p.tz * g), ACT.walk, T * 6, 1, pl); }
        }
        const show = !mv.home; ring.visible = show; if (show) { ring.position.set(me.x, me.y + (me.sit && !on && !S ? 0.03 : 0.015), me.z); ring.scale.setScalar(1 + 0.05 * Math.sin(T * 4)); }
      } else if (!v.stage) ring.visible = false;

      /* staff */
      if (v.open) { const nW = v.tables > 6 ? 2 : 1; if (!(J === 'waiter' && (S || on))) round('waiter', NPC.waiter, T, 1, v.tables, 0.12); if (nW > 1) { if (!S || J !== 'waiter') round('waiter2', NPC.waiter2, T, 2, v.tables, 0.11); } if (!(J === 'cook' && (S || on))) P.put('cook', cookAt.x, cookAt.y, cookAt.z, k.ry, ACT.grill, T * 5, 0, NPC.cook); }
      if (v.bikesOpen && !(J === 'bikes' && (S || on))) P.put('mech', rack[14].x - Math.sin(stand.ry) * 0.72, rack[14].y, rack[14].z - Math.cos(stand.ry) * 0.72, stand.ry, Math.sin(T * 0.2) > -0.2 ? ACT.pump : 0, T * 4.4, 0, NPC.mech);
      if (v.smith) P.put('smith', wman.x, wman.y, wman.z, ws.ry, ACT.hammer, T * 4.2, 0, NPC.smith);
      if (v.shop && !(J === 'shop' && on)) P.put('clerk', clerk.x, clerk.y, clerk.z, sh.ry, Math.sin(T * 0.3) > 0.3 ? ACT.note : 0, T * 4, 0, NPC.clerk);
      if (v.oldman) P.put('old', -11.5, groundAt(-11.5, -36.4) + 0.02, -36.4, 0.5, 0, T * 3, 0, NPC.old);

      /* guests at the tables: real ones during a shift, a full evening otherwise */
      const tn = Math.max(1, v.tables * 2); let pc = 0; if (S && J === 'waiter') { for (const sp of S.spots) { const st = S.step(sp); if (!st) continue; const eat = st.k === 'eating' || st.k === 'bill'; for (const q of [0, 1]) { const s = seats[sp.p.t * 2 + q]; P.put('s' + (sp.p.t * 2 + q), s.x, s.y, s.z, s.ry, eat ? ACT.eat : ACT.sit, T * 4 + q * 3 + sp.i, 0, seated[(sp.i * 2 + q + S.served) % 24]); if (eat) { const t = tablePos[sp.p.t]; set(plates, pc++, t.x + (s.x - t.x) * 0.42, t.y + 0.75 * SC, t.z + (s.z - t.z) * 0.42, 0, SC); } } } }
      else for (let i = 0; i < v.diners && i < tn; i++) { const h = (i * 5) % tn, s = seats[h], eat = Math.sin(T * 0.12 + h * 2.1) > -0.35; P.put('s' + h, s.x, s.y, s.z, s.ry, eat ? ACT.eat : ACT.sit, T * 4 + h * 1.9, 0, seated[h]); if (eat && pc < 24) { const t = tablePos[h >> 1]; set(plates, pc++, t.x + (s.x - t.x) * 0.42, t.y + 0.75 * SC, t.z + (s.z - t.z) * 0.42, 0, SC); } }
      plates.count = pc; plates.visible = pc > 0; if (pc) plates.instanceMatrix.needsUpdate = true;
      { let f = 0; if (v.open) for (let i = 0; i < 4; i++) { let c = -1, t = 0; if (S && J === 'cook') { const st = S.step(S.spots[i]); if (st) { c = st.k === 'raw' ? 0 : st.k === 'grill' ? (S.spots[i].t > S.spots[i].T * 0.6 ? 1 : 0) : S.spots[i].t > S.spots[i].T * 0.75 ? 2 : 1; if (st.k === 'raw') t = 1; } } else c = (Math.floor(T * 0.2 + i * 0.7) % 3) ? 1 : 0; if (c < 0) continue; const p = gline[i]; set(fishes, f, p.x + Math.sin(k.ry) * t * 0.42, p.y + 0.9 * SC, p.z + Math.cos(k.ry) * t * 0.42, k.ry + 0.3, SC * 1.15); fishes.setColorAt(f++, FC[c]); } fishes.count = f; fishes.visible = f > 0; if (f) { fishes.instanceMatrix.needsUpdate = true; fishes.instanceColor.needsUpdate = true; }
        smoke.visible = !!v.open; if (v.open) { for (let i = 0; i < SN; i++) { const u = (T * 0.16 + i / SN) % 1, p = gline[i & 3]; sa.setXYZ(i, p.x + Math.sin(i * 7.1 + T * 0.6) * 0.18 * (1 + u * 3) + wind.x * u * u * 2.4, p.y + 0.7 + u * 4.2, p.z + Math.cos(i * 5.3 + T * 0.5) * 0.18 * (1 + u * 3) + wind.y * u * u * 2.4); } sa.needsUpdate = true; } }

      /* bikes: in the rack, on the road, or in the player's hands */
      let b = 0; const ride = Math.min(10, v.riders);
      for (let i = 0; i < ride; i++) { const d = i % 2 ? 1 : -1, o = ((((T * 2.1 / LEN + i * 0.137) * d) % 1) + 1) % 1, p = street(o, (i % 2 ? 0.5 : -0.5)), y = yAt(o), ry = Math.atan2(p.tx * d, p.tz * d); set(bikes, b++, p.x, y, p.z, ry, PS); P.put('r' + i, p.x - Math.sin(ry) * 0.06, y + 0.03, p.z - Math.cos(ry) * 0.06, ry, ACT.ride, T * 7 + i, 1, LOOKS[i]); }
      if (S && J === 'bikes') { for (const sp of S.spots) { const st = S.step(sp), q = rack[RS[sp.i]]; if (!st || st.k !== 'out') set(bikes, b++, q.x, q.y, q.z, q.ry, PS); if (st && st.k !== 'out') P.put('s' + sp.i, q.x - Math.sin(stand.ry) * 0.8, q.y, q.z - Math.cos(stand.ry) * 0.8, stand.ry, 0, T * 4 + sp.i, 0, seated[(sp.i + S.served * 3) % 24]); } for (let i = 0; i < 16; i++) { if (RS.includes(i)) continue; const q = rack[i]; set(bikes, b++, q.x, q.y, q.z, q.ry, PS); } }
      else { const parked = Math.min(rack.length, v.parked); for (let i = 0; i < parked && b < MAXB; i++) { const q = rack[i]; set(bikes, b++, q.x, q.y, q.z, q.ry, PS); } }
      bikes.count = b; bikes.instanceMatrix.needsUpdate = true;

      /* the crowd */
      const walk = Math.min(NW, Math.round(v.crowd * NW));
      for (let i = 0; i < walk; i++) {
        const a = agents[i]; if (a.stop > 0) a.stop -= dt; else { a.o += a.v * dt; if (Math.random() < dt * 0.03) { a.stop = 2 + Math.random() * 5; a.act = Math.random() < 0.35 ? ACT.photo : 0; } }
        if (a.o > 0.98) a.v = -Math.abs(a.v); else if (a.o < 0.02) a.v = Math.abs(a.v);
        const p = street(a.o, a.R), st = a.stop > 0, g = Math.sign(a.v), ry = st ? a.ph : Math.atan2(p.tx * g, p.tz * g); P.put('w' + i, p.x, yAt(a.o), p.z, ry, st ? a.act : ACT.walk, T * 6.6 + a.ph * 5, 1, a.l, 0, a.s);
      }
      { const bn = Math.round(v.beach * 28); for (let i = 0; i < bn; i++) { const p = beach[i]; if (i % 4 === 3) continue; const sit = i % 5 === 1; P.put('b' + i, p.x - Math.sin(p.ry) * (sit ? 0 : 0.02), p.y + (sit ? 0.0 : 0.03), p.z - Math.cos(p.ry) * (sit ? 0 : 0.02), p.ry, sit ? ACT.edge : ACT.lie, T * 3 + i, 0, lying[i]); } }
      v.clear = S && J === 'bikes' ? stand.home : null; boats.update(dt, v, T, wind, person, first); shade.done(); wake.done(); WU.T.value = T; WU.L.value = v.light; P.end();

      const bn = Math.round(v.beach * 28), uo = !(S && J === 'waiter'); para.visible = uo;
      if (shown.t !== v.tables || shown.c !== bn) {
        shown = { t: v.tables, c: bn }; tables.count = v.tables; towel.count = bn; let u = 0;
        for (let i = 0; i < v.tables; i += 2) { const p = tablePos[i], q = tablePos[i + 1]; set(para, u, (p.x + q.x) / 2, p.y, (p.z + q.z) / 2, k.ry, 1.02 * SC); u++; }
        for (let i = 0; i < bn; i++) { const p = beach[i]; if (i % 3 === 2) continue; set(para, u, p.x + 0.5, p.y - 0.05, p.z + 0.2, p.ry, 0.78, 0.6); u++; }
        para.count = u; para.instanceMatrix.needsUpdate = true;
      }

    }
  };
}
