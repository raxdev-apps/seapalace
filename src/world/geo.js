/* Geometry helpers: everything static is baked into a few merged meshes. */
import * as THREE from 'three';

const v = new THREE.Vector3(), n = new THREE.Vector3(), nm = new THREE.Matrix3(), col = new THREE.Color();

export class Bag {
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; }
  /* any BufferGeometry, with optional per-vertex colour function (x,y,z local) */
  add(geo, m, color, shade) {
    const g = geo.index ? geo.toNonIndexed() : geo, P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv;
    nm.getNormalMatrix(m); col.set(color);
    for (let i = 0; i < P.count; i++) {
      const f = shade ? shade(P.getX(i), P.getY(i), P.getZ(i)) : 1;
      v.fromBufferAttribute(P, i).applyMatrix4(m); n.fromBufferAttribute(N, i).applyMatrix3(nm).normalize();
      this.p.push(v.x, v.y, v.z); this.n.push(n.x, n.y, n.z); this.c.push(col.r * f, col.g * f, col.b * f);
      this.u.push(U ? U.getX(i) : 0, U ? U.getY(i) : 0);
    }
    return this;
  }
  /* quad a,b,c,d counter-clockwise, uv in world units / s */
  quad(a, b, c, d, m, color, s = 2, f0 = 1, f1 = 1) {
    col.set(color); const w = a.distanceTo(b) / s, h = a.distanceTo(d) / s;
    const A = a.clone().applyMatrix4(m), B = b.clone().applyMatrix4(m), C = c.clone().applyMatrix4(m), D = d.clone().applyMatrix4(m);
    n.copy(B).sub(A).cross(v.copy(D).sub(A)); if (n.lengthSq() < 1e-14) { n.copy(C).sub(B).cross(v.copy(D).sub(B)); if (n.lengthSq() < 1e-14) return this; } n.normalize();   // a collapsed corner must never give a zero normal
    for (const [q, x, y, f] of [[A, 0, 0, f0], [B, w, 0, f0], [C, w, h, f1], [A, 0, 0, f0], [C, w, h, f1], [D, 0, h, f1]]) {
      this.p.push(q.x, q.y, q.z); this.n.push(n.x, n.y, n.z); this.c.push(col.r * f, col.g * f, col.b * f); this.u.push(x, y);
    }
    return this;
  }
  tri(a, b, c, m, color, s = 2, f = 1) {
    col.set(color); const A = a.clone().applyMatrix4(m), B = b.clone().applyMatrix4(m), C = c.clone().applyMatrix4(m);
    n.copy(B).sub(A).cross(v.copy(C).sub(A)).normalize();
    for (const [q, o] of [[A, a], [B, b], [C, c]]) {
      this.p.push(q.x, q.y, q.z); this.n.push(n.x, n.y, n.z); this.c.push(col.r * f, col.g * f, col.b * f); this.u.push((o.x + o.z) / s, o.y / s);
    }
    return this;
  }
  /* box centred on x/z, standing on y; lower edge darkened as baked occlusion */
  box(w, h, d, x, y, z, m, color, ao = 1, s = 2) {
    const X = w / 2, Z = d / 2, P = (i, j, k) => V(x + i * X, y + (j ? h : 0), z + k * Z);
    this.quad(P(-1, 0, 1), P(1, 0, 1), P(1, 1, 1), P(-1, 1, 1), m, color, s, ao, 1);
    this.quad(P(1, 0, -1), P(-1, 0, -1), P(-1, 1, -1), P(1, 1, -1), m, color, s, ao, 1);
    this.quad(P(1, 0, 1), P(1, 0, -1), P(1, 1, -1), P(1, 1, 1), m, color, s, ao, 1);
    this.quad(P(-1, 0, -1), P(-1, 0, 1), P(-1, 1, 1), P(-1, 1, -1), m, color, s, ao, 1);
    this.quad(P(-1, 1, 1), P(1, 1, 1), P(1, 1, -1), P(-1, 1, -1), m, color, s);
    return this;
  }
  geo() {
    const g = new THREE.BufferGeometry(), f = (a, k) => new THREE.Float32BufferAttribute(a, k);
    g.setAttribute('position', f(this.p, 3)); g.setAttribute('normal', f(this.n, 3)); g.setAttribute('color', f(this.c, 3)); g.setAttribute('uv', f(this.u, 2));
    return g;
  }
  mesh(mat, cast = true, receive = true) {
    const m = new THREE.Mesh(this.geo(), mat); m.castShadow = cast; m.receiveShadow = receive; m.matrixAutoUpdate = false; return m;
  }
}
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const M = (x = 0, y = 0, z = 0, ry = 0, s = 1) => new THREE.Matrix4().makeRotationY(ry).scale(V(s, s, s)).setPosition(x, y, z);
export const ID = new THREE.Matrix4();

export function rng(seed) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

/* ---------- small procedural textures (greyscale, multiplied by vertex colour) ---------- */
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t;
}
const grey = (g) => `rgb(${g | 0},${g * 0.985 | 0},${g * 0.955 | 0})`;
export function stoneTex() {
  return canvasTex(256, 256, (x, W, H) => {
    const r = rng(11); x.fillStyle = grey(206); x.fillRect(0, 0, W, H);
    const rows = 8, rh = H / rows;
    for (let j = 0; j < rows; j++) {
      let px = j % 2 ? -18 : 0;
      while (px < W) {
        const w = 30 + r() * 34, end = px + w > W - 16 ? W + (j % 2 ? -18 : 0) - px : w;
        x.fillStyle = grey(232 + r() * 23); x.beginPath();
        const a = px + 1.5, b = j * rh + 1.5, ww = end - 3, hh = rh - 3; x.rect(a, b, ww, hh); x.fill();
        if (px < 0) { x.beginPath(); x.rect(a + W, b, ww, hh); x.fill(); }
        px += end; if (end !== w) break;
      }
    }
    for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(90,75,55,${r() * 0.1})`; x.fillRect(r() * W, r() * H, 1 + r() * 3, 1 + r() * 2); }
  });
}
export function roofTex() {
  return canvasTex(128, 128, (x, W, H) => {
    const r = rng(5), cols = 8, rows = 6, cw = W / cols, rh = H / rows;
    x.fillStyle = grey(150); x.fillRect(0, 0, W, H);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const k = 205 + r() * 50, g = x.createLinearGradient(i * cw, 0, (i + 1) * cw, 0);
      g.addColorStop(0, grey(k * 0.55)); g.addColorStop(0.35, grey(k)); g.addColorStop(0.65, grey(k * 0.96)); g.addColorStop(1, grey(k * 0.52));
      x.fillStyle = g; x.fillRect(i * cw, j * rh, cw, rh - 2.5);
    }
  });
}
export function paveTex() {
  return canvasTex(256, 256, (x, W, H) => {
    const r = rng(23); x.fillStyle = grey(190); x.fillRect(0, 0, W, H);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) {
      const w = W / 3, h = H / 4, ox = j % 2 ? w / 2 : 0; x.fillStyle = grey(228 + r() * 27);
      for (const o of [0, -W]) x.fillRect(i * w + ox + o + 1, j * h + 1, w - 2, h - 2);
    }
    for (let i = 0; i < 500; i++) { x.fillStyle = `rgba(120,100,70,${r() * 0.07})`; x.fillRect(r() * W, r() * H, 2 + r() * 6, 1 + r() * 3); }
  });
}
export function glowTex() {
  return canvasTex(64, 64, (x) => {
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  });
}
