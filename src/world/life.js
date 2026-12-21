/* Everything that moves on land: people, bikes, terrace, beach. Vessels live in boats.js. */
import * as THREE from 'three';
import { Bag, V, M, ID, rng } from './geo.js';
import { SITES, SC } from './village.js';
import { createBoats } from './boats.js';
import { MAP, groundAt, height } from './terrain.js';

const G = (e, s) => [-(e - 700) / 2, -(s - 150) / 2];
// the waterfront street as a walkable line: point at t 0..1, side offset toward the sea
const ST = MAP.street, SL = [0]; for (let i = 1; i < ST.length; i++) SL.push(SL[i - 1] + Math.hypot(ST[i][0] - ST[i - 1][0], ST[i][1] - ST[i - 1][1]));
const LEN = SL[SL.length - 1], pt = { x: 0, z: 0, tx: 0, tz: 0 };
function street(t, off) { const k = Math.max(0, Math.min(0.9999, t)) * (ST.length - 1), i = k | 0, f = k - i, a = ST[i], b = ST[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; pt.tx = (b[0] - a[0]) / l; pt.tz = (b[1] - a[1]) / l; const s = pt.tx > 0 ? -1 : 1; pt.x = a[0] + (b[0] - a[0]) * f + pt.tz * off * s; pt.z = a[1] + (b[1] - a[1]) * f - pt.tx * off * s; return pt; }

const SHIRT = [0xe2725b, 0xf2efe6, 0x3b7ea1, 0xf0b44c, 0x5aa58c, 0xd96a8a, 0x4d5f8f, 0xffffff, 0x9bc4d8].map((c) => new THREE.Color(c));
const HAIR = [0xc99b72, 0xe8c9a0, 0xb8865f, 0xf0dfb2, 0xd9ab83].map((c) => new THREE.Color(c));
const MAXP = 230, MAXB = 32, PS = 0.66;

export function createLife(scene, mat, halo, water, sea, few) {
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

  let pn = 0; const person = (x, z, ry, i, T, up) => { if (pn >= MAXP) return; const y = Math.max(groundAt(x, z), 0) + 0.03 + up + Math.abs(Math.sin(T * 7 + i)) * 0.04; set(body, pn, x, y, z, ry, 0.97 * PS); set(head, pn, x, y, z, ry, 0.97 * PS); pn++; };

  return {
    boats, overlays: [shade.m, wake.m, ...boats.overlays],
    /* v: view state from main.js */
    update(dt, v, T, wind, first) {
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
      pn = n; boats.update(dt, v, T, wind, person, first); n = pn; shade.done(); wake.done(); WU.T.value = T; WU.L.value = v.light;
      body.count = head.count = n; body.instanceMatrix.needsUpdate = head.instanceMatrix.needsUpdate = true;

      const bn = Math.round(v.beach * 28);
      if (shown.t !== v.tables || shown.c !== bn) {
        shown = { t: v.tables, c: bn }; tables.count = v.tables; towel.count = bn; let u = 0;
        for (let i = 0; i < v.tables; i += 2) { const p = tablePos[i], q = tablePos[i + 1]; set(para, u, (p.x + q.x) / 2, p.y, (p.z + q.z) / 2, k.ry, 1.02 * SC); u++; }
        for (let i = 0; i < bn; i++) { const p = beach[i]; if (i % 3 === 2) continue; set(para, u, p.x + 0.5, p.y - 0.05, p.z + 0.2, p.ry, 0.78, 0.6); u++; }
        para.count = u; para.instanceMatrix.needsUpdate = true;
      }

    }
  };
}
