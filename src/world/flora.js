/* Aleppo pines and maquis on the slopes around the village, placed from the baked forest map. */
import * as THREE from 'three';
import { Bag, M, V, ID, rng } from './geo.js';
import { height, trees } from './terrain.js';

export const wind = { uSwayT: { value: 0 }, uSway: { value: 0.03 }, uDir: { value: new THREE.Vector2(0, -1) } };
function leafMat(stiff) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, wind);
    s.vertexShader = 'varying vec3 vO; uniform float uSwayT,uSway; uniform vec2 uDir;\n' + s.vertexShader.replace('#include <project_vertex>', `
      vec4 mvPosition=instanceMatrix*vec4(transformed,1.); vO=mvPosition.xyz; float ph=instanceMatrix[3].x*.31+instanceMatrix[3].z*.43;
      float hh=max(0.,transformed.y); float g=.6+.55*sin(uSwayT*1.7+ph)+.2*sin(uSwayT*4.3+ph*2.+transformed.x*2.);
      mvPosition.xz+=uDir*uSway*g*hh*hh*${stiff.toFixed(3)}; mvPosition=modelViewMatrix*mvPosition; gl_Position=projectionMatrix*mvPosition;`);
    // foliage clumps: cheap 3D noise, fades out with distance so it never shimmers
    s.fragmentShader = `varying vec3 vO; float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
      float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }\n`
      + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      float dl=length(vViewPosition0()); float w1=1.-smoothstep(140.,330.,dl), w2=1.-smoothstep(45.,120.,dl);
      float c=1.; if(w1>0.) c*=mix(1.,.38+1.24*n3(vO*vec3(1.9,2.6,1.9)),w1); if(w2>0.) c*=mix(1.,.45+1.1*n3(vO*6.5),w2); diffuseColor.rgb*=c;`).replace(/vViewPosition0\(\)/g, 'vO-cameraPosition');
  };
  return m;
}
function blob(b, x, y, z, sx, sy, r, dark, lite, det) {
  const g = new THREE.IcosahedronGeometry(1, det), P = g.attributes.position, seen = {};
  for (let i = 0; i < P.count; i++) { const k = [P.getX(i), P.getY(i), P.getZ(i)].map((v) => v.toFixed(2)).join(), f = (seen[k] = seen[k] || 0.74 + r() * 0.46); P.setXYZ(i, P.getX(i) * f, P.getY(i) * f, P.getZ(i) * f); }
  const d = new THREE.Color(dark), l = new THREE.Color(lite), m = M(x, y, z).scale(V(sx, sy, sx)), n0 = b.c.length, u0 = b.u.length, p0 = b.p.length; b.add(g, m, 0xffffff);
  for (let i = 0; i < P.count; i++) { const t = Math.min(1, Math.max(0, P.getY(i) * 0.6 + 0.42)), c = d.clone().lerp(l, t); b.c[n0 + i * 3] = c.r; b.c[n0 + i * 3 + 1] = c.g; b.c[n0 + i * 3 + 2] = c.b; b.u[u0 + i * 2] = (b.p[p0 + i * 3] + b.p[p0 + i * 3 + 1] * 0.7) * 0.3; b.u[u0 + i * 2 + 1] = (b.p[p0 + i * 3 + 2] + b.p[p0 + i * 3 + 1] * 0.5) * 0.3; }
}
export function createFlora(scene, dens) {
  const r = rng(42), g = { p: [new Bag(), new Bag()], m: [new Bag(), new Bag()] }; // unit radius; near and far detail
  const PD = 0x2b4418, PL = 0x7f9236, MD = 0x22331a, ML = 0x546c2d;
  g.p[0].add(new THREE.CylinderGeometry(0.06, 0.11, 1.5, 5, 1, true).translate(0, 0.6, 0), ID, 0x6d5442);
  blob(g.p[0], 0, 1.5, 0, 0.95, 0.66, r, PD, PL, 1); blob(g.p[0], 0.45, 1.95, 0.2, 0.52, 0.42, r, PD, PL, 1); blob(g.p[0], -0.38, 1.85, -0.3, 0.56, 0.44, r, PD, PL, 1);
  blob(g.p[1], 0, 1.4, 0, 1.08, 0.9, r, PD, PL, 0); blob(g.p[1], 0.3, 1.95, 0.05, 0.6, 0.5, r, PD, PL, 0);
  blob(g.m[0], 0, 0.42, 0, 1, 0.82, r, MD, ML, 1); blob(g.m[0], 0.45, 0.62, -0.3, 0.55, 0.5, r, MD, ML, 0); blob(g.m[1], 0, 0.42, 0, 1.1, 0.92, r, MD, ML, 0);
  const geo = { p: g.p.map((b) => b.geo()), m: g.m.map((b) => b.geo()) }, mat = { p: leafMat(0.05), m: leafMat(0.03) }, cells = new Map(), C = 96;
  const n = (trees.length / 4 * dens) | 0; for (let i = 0; i < n; i++) { const k = i * 4, x = trees[k] / 20 - 1000, z = trees[k + 1] / 20 - 1000, key = Math.floor(x / C) + ',' + Math.floor(z / C); if (!cells.has(key)) cells.set(key, { p: [], m: [] }); cells.get(key)[trees[k + 3] >= 1000 ? 'p' : 'm'].push([x, z, trees[k + 2] / 200, (trees[k + 3] % 1000) / 999]); }
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = V(0, 1, 0), c = new THREE.Color(), chunks = [];
  for (const cell of cells.values()) for (const kind of ['p', 'm']) {
    const L = cell[kind]; if (!L.length) continue; const box = new THREE.Box3(), im = new THREE.InstancedMesh(geo[kind][0], mat[kind], L.length);
    L.forEach(([x, z, s, t], i) => { const y = height(x, z) - 0.15; m4.compose(V(x, y, z), q.setFromAxisAngle(up, t * 40), V(s * 1.12, s * (0.95 + t * 0.4), s * 1.12)); im.setMatrixAt(i, m4); c.setRGB(0.92 + t * 0.34, 0.95 + t * 0.26, 0.88 + t * 0.2); im.setColorAt(i, c); box.expandByPoint(V(x - 3, y - 1, z - 3)); box.expandByPoint(V(x + 3, y + 6, z + 3)); });
    // one bounding sphere per chunk so whole hillsides are culled when out of view
    const lod = geo[kind].map((b) => { const e = new THREE.BufferGeometry(); for (const a in b.attributes) e.setAttribute(a, b.attributes[a]); e.boundingSphere = box.getBoundingSphere(new THREE.Sphere()); return e; });
    im.geometry = lod[0]; im.castShadow = true; im.matrixAutoUpdate = false; scene.add(im); chunks.push({ im, lod, kind, s: lod[0].boundingSphere });
  }
  return { update(cam) { for (const k of chunks) { const d = cam.position.distanceTo(k.s.center) - k.s.radius, f = d > 62 ? 1 : 0; if (k.im.geometry !== k.lod[f]) k.im.geometry = k.lod[f]; k.im.castShadow = k.kind === 'p' ? d < 260 : d < 60; } } };
}
