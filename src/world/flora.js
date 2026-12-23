/* Aleppo pines and maquis on the slopes around the village, placed from the baked forest map. */
import * as THREE from 'three';
import { Bag, M, V, ID, rng } from './geo.js';
import { height, trees } from './terrain.js';
import { bayW } from './isledata.js';

export const wind = { uWin: { value: 0 }, uSwayT: { value: 0 }, uSway: { value: 0.03 }, uDir: { value: new THREE.Vector2(0, -1) } };
function leafMat(stiff) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, wind);
    s.vertexShader = 'varying vec3 vO; uniform float uSwayT,uSway; uniform vec2 uDir;\n' + s.vertexShader.replace('#include <project_vertex>', `
      vec4 mvPosition=instanceMatrix*vec4(transformed,1.); vO=mvPosition.xyz; float ph=instanceMatrix[3].x*.31+instanceMatrix[3].z*.43;
      float hh=max(0.,transformed.y); float g=.6+.55*sin(uSwayT*1.7+ph)+.2*sin(uSwayT*4.3+ph*2.+transformed.x*2.);
      mvPosition.xz+=uDir*uSway*g*hh*hh*${stiff.toFixed(3)}; mvPosition=modelViewMatrix*mvPosition; gl_Position=projectionMatrix*mvPosition;`);
    // foliage clumps: cheap 3D noise, fades out with distance so it never shimmers
    s.fragmentShader = `varying vec3 vO; uniform float uWin; float w1,w2; float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
      float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }\n`
      + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      float dl=length(vViewPosition0()); w1=1.-smoothstep(140.,330.,dl); w2=1.-smoothstep(55.,130.,dl);
      float c=1.; if(w1>0.) c*=mix(1.,.62+.74*n3(vO*vec3(1.9,2.6,1.9)),w1); if(w2>0.) c*=mix(1.,.5+1.*n3(vO*6.5),w2)*mix(1.,.6+.8*n3(vO*19.),w2*w2); diffuseColor.rgb*=c; diffuseColor.rgb=mix(diffuseColor.rgb,dot(diffuseColor.rgb,vec3(.3,.6,.1))*vec3(1.02,.98,.86),uWin*.38);`).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      if(w2>0.){ vec3 q=vO*4.2; vec3 j=vec3(n3(q),n3(q+17.3),n3(q+41.7))-.5; float rim=abs(dot(normal,normalize(vViewPosition))); if(rim<.36&&n3(vO*13.)*.75+rim<.52*w2) discard; normal=normalize(normal+j*1.5*w2); }`).replace(/vViewPosition0\(\)/g, 'vO-cameraPosition');
  };
  return m;
}
function blob(b, x, y, z, sx, sy, r, dark, lite, det) {
  const g = new THREE.IcosahedronGeometry(1, det), P = g.attributes.position, seen = {};
  for (let i = 0; i < P.count; i++) { const k = [P.getX(i), P.getY(i), P.getZ(i)].map((v) => v.toFixed(2)).join(), f = (seen[k] = seen[k] || (det ? 0.8 + r() * 0.34 : 0.88 + r() * 0.2)); P.setXYZ(i, P.getX(i) * f, P.getY(i) * f, P.getZ(i) * f); }
  const d = new THREE.Color(dark), l = new THREE.Color(lite), m = M(x, y, z).scale(V(sx, sy, sx)), n0 = b.c.length, nn = b.n.length, u0 = b.u.length, p0 = b.p.length; b.add(g, m, 0xffffff);
  { const q = new THREE.Vector3(); for (let i = 0; i < P.count; i++) { q.set(P.getX(i), P.getY(i) * 1.15 + 0.12, P.getZ(i)).normalize(); b.n[nn + i * 3] = q.x; b.n[nn + i * 3 + 1] = q.y; b.n[nn + i * 3 + 2] = q.z; } }   // round light, no facets
  for (let i = 0; i < P.count; i++) { const t = Math.min(1, Math.max(0, P.getY(i) * 0.6 + 0.42)), c = d.clone().lerp(l, t); b.c[n0 + i * 3] = c.r; b.c[n0 + i * 3 + 1] = c.g; b.c[n0 + i * 3 + 2] = c.b; b.u[u0 + i * 2] = (b.p[p0 + i * 3] + b.p[p0 + i * 3 + 1] * 0.7) * 0.3; b.u[u0 + i * 2 + 1] = (b.p[p0 + i * 3 + 2] + b.p[p0 + i * 3 + 1] * 0.5) * 0.3; }
}
export function createFlora(scene, dens, village = [], clear = []) {
  const r = rng(42), g = { p: [new Bag(), new Bag()], m: [new Bag(), new Bag()] }; // unit radius; near and far detail
  const PD = 0x3d5230, PL = 0x93a05c, MD = 0x37482c, ML = 0x70824c;
  const crown = (b, n, size) => { b.add(new THREE.CylinderGeometry(0.035, 0.075, 1.5, 6, 1, true).translate(0, 0.62, 0), ID, 0x6f5440); for (let k = 0; k < 4; k++) { const a = k * 1.57 + 0.4; b.add(new THREE.CylinderGeometry(0.014, 0.032, 0.75, 4, 1, true).translate(0, 0.37, 0).rotateZ(0.85).rotateY(a), new THREE.Matrix4().makeTranslation(0, 1.05, 0), 0x6f5440); }
    for (let k = 0; k < n; k++) { const a = k * 2.4, R = 0.78 * Math.sqrt((k + 0.4) / n), q = size * (1.12 - R * 0.35) * (0.85 + r() * 0.3); blob(b, Math.cos(a) * R, 1.95 - R * R * 0.75 + (r() - 0.5) * 0.12, Math.sin(a) * R, q, q * 0.66, r, PD, PL, 1); } };
  crown(g.p[0], 7, 0.5); const big = new Bag(); crown(big, 19, 0.34);
  blob(g.p[1], 0, 1.62, 0, 1.06, 0.72, r, PD, PL, 0); blob(g.p[1], 0.3, 1.95, 0.05, 0.6, 0.46, r, PD, PL, 0);
  blob(g.m[0], 0, 0.42, 0, 1, 0.82, r, MD, ML, 1); blob(g.m[0], 0.45, 0.62, -0.3, 0.55, 0.5, r, MD, ML, 0); blob(g.m[1], 0, 0.42, 0, 1.1, 0.92, r, MD, ML, dens >= 1 ? 1 : 0);
  /* village trees: cypress, olive, bougainvillea */
  const cy = [new Bag(), new Bag()], ol = [new Bag(), new Bag()], bo = [new Bag(), new Bag()];
  for (const f of [0, 1]) { const n = f ? 3 : 7; for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, w = 0.3 * Math.sin(Math.PI * Math.min(1, 0.16 + u * 0.84)) ** 0.8 + 0.03; blob(cy[f], (r() - 0.5) * 0.07, 0.25 + u * 3.1, (r() - 0.5) * 0.07, w, (f ? 0.95 : 0.52), r, 0x25381f, 0x4d6a38, f ? 0 : 1); }
    ol[f].add(new THREE.CylinderGeometry(0.05, 0.1, 0.9, 6, 1, true).translate(0, 0.4, 0), ID, 0x7d6a55); for (let k = 0; k < (f ? 2 : 8); k++) { const a = k * 2.4, R = f ? 0.15 : 0.42 * Math.sqrt((k + 0.3) / 8); blob(ol[f], Math.cos(a) * R, 1.05 + (k % 3) * 0.16, Math.sin(a) * R, f ? 0.6 : 0.34, f ? 0.46 : 0.27, r, 0x59664a, 0xaeb894, f ? 0 : 1); }
    for (let k = 0; k < (f ? 3 : 11); k++) { const t = k / (f ? 3 : 11); blob(bo[f], Math.sin(k * 2.1) * 0.5, 0.25 + t * 1.75, (r() - 0.5) * 0.16, (f ? 0.4 : 0.2) + r() * 0.14, (f ? 0.34 : 0.19), r, k % 4 === 3 ? 0x3f5a2e : 0xa42a66, k % 4 === 3 ? 0x7c9a4e : 0xe86aa6, f ? 0 : 1); } }
  const geo = { p: g.p.map((b) => b.geo()), m: g.m.map((b) => b.geo()), b: [big.geo(), g.p[1].geo()], c: cy.map((b) => b.geo()), o: ol.map((b) => b.geo()), v: bo.map((b) => b.geo()) }, mat = { p: leafMat(0.05), m: leafMat(0.03) }; mat.b = mat.p; mat.c = leafMat(0.018); mat.o = mat.m; mat.v = mat.m; const cells = new Map(), C = 96;
  const n = (trees.length / 4 * dens) | 0; for (let i = 0; i < n; i++) { const k = i * 4, x = trees[k] / 20 - 1000, z = trees[k + 1] / 20 - 1000; if (bayW(x, z) < 1 && height(x, z) < 0.4) continue; if (clear.some((c) => Math.hypot(c[0] - x, c[1] - z) < c[2])) continue; const key = Math.floor(x / C) + ',' + Math.floor(z / C); if (!cells.has(key)) cells.set(key, { p: [], m: [], b: [] }); cells.get(key)[trees[k + 3] >= 1000 ? 'p' : 'm'].push([x, z, trees[k + 2] / 200, (trees[k + 3] % 1000) / 999]); }
  // the big pines on the quay and beside the ruins
  for (const [e, q, r0] of [[641, 214, 2.7], [633, 209, 2.4], [648, 221, 2.5], [624, 203, 2.2], [656, 227, 2.0], [549, 178, 2.7], [544, 169, 2.3], [557, 184, 1.9], [688, 262, 1.8], [779, 206, 1.7]]) { const x = -(e - 700) / 2, z = -(q - 150) / 2, key = Math.floor(x / C) + ',' + Math.floor(z / C); if (!cells.has(key)) cells.set(key, { p: [], m: [], b: [] }); cells.get(key).b.push([x, z, r0, (e % 10) / 10]); }
  for (const [k, x, z, s, t] of village) { const key = Math.floor(x / C) + ',' + Math.floor(z / C); if (!cells.has(key)) cells.set(key, { p: [], m: [], b: [] }); const c = cells.get(key); (c[k] = c[k] || []).push([x, z, s, t]); }
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = V(0, 1, 0), c = new THREE.Color(), chunks = [];
  for (const cell of cells.values()) for (const kind of ['p', 'm', 'b', 'c', 'o', 'v']) {
    const L = cell[kind]; if (!L || !L.length) continue; const box = new THREE.Box3(), im = new THREE.InstancedMesh(geo[kind][0], mat[kind], L.length);
    L.forEach(([x, z, s, t], i) => { const y = height(x, z) - 0.15; m4.compose(V(x, y, z), q.setFromAxisAngle(up, kind === 'v' ? t : t * 40), V(s * 1.12, s * (0.95 + t * 0.4), s * 1.12)); im.setMatrixAt(i, m4); c.setRGB(0.92 + t * 0.34, 0.95 + t * 0.26, 0.88 + t * 0.2); im.setColorAt(i, c); box.expandByPoint(V(x - 3, y - 1, z - 3)); box.expandByPoint(V(x + 3, y + 6, z + 3)); });
    // one bounding sphere per chunk so whole hillsides are culled when out of view
    im.boundingSphere = box.getBoundingSphere(new THREE.Sphere()); im.castShadow = true; im.matrixAutoUpdate = false; scene.add(im); chunks.push({ im, lod: geo[kind], kind, s: im.boundingSphere });
  }
  return { wild: { p: geo.p[1], m: geo.m[1], mp: mat.p, mm: mat.m }, update(cam) { for (const k of chunks) { const d = cam.position.distanceTo(k.s.center) - k.s.radius, f = d > (k.kind === 'b' || k.kind === 'c' || k.kind === 'o' || k.kind === 'v' ? 130 : 48) ? 1 : 0; if (k.im.geometry !== k.lod[f]) k.im.geometry = k.lod[f]; k.im.castShadow = k.kind !== 'm' ? d < 260 : d < 60; } } };
}
