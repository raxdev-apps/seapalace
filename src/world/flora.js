/* Pines, cypresses and shrubs: three instanced meshes, wind sway on the GPU. */
import * as THREE from 'three';
import { Bag, M, V, ID, rng } from './geo.js';
import { height, BAY_Z } from './terrain.js';
import { PADS, PATHS } from './village.js';

export const wind = { uSwayT: { value: 0 }, uSway: { value: 0.03 }, uDir: { value: new THREE.Vector2(0, -1) } };
export function swayMat(stiff) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, wind);
    s.vertexShader = 'uniform float uSwayT,uSway; uniform vec2 uDir;\n' + s.vertexShader.replace('#include <project_vertex>', `
      vec4 mvPosition=instanceMatrix*vec4(transformed,1.); float ph=instanceMatrix[3].x*.6+instanceMatrix[3].z*.8;
      float hh=max(0.,transformed.y); float g=.6+.55*sin(uSwayT*1.7+ph)+.2*sin(uSwayT*4.3+ph*2.+transformed.x*2.);
      mvPosition.xz+=uDir*uSway*g*hh*hh*${stiff.toFixed(3)}; mvPosition=modelViewMatrix*mvPosition; gl_Position=projectionMatrix*mvPosition;`);
  };
  return m;
}
function blob(b, x, y, z, sx, sy, r, dark, lite) {
  const g = new THREE.IcosahedronGeometry(1, 1), P = g.attributes.position, seen = {};
  for (let i = 0; i < P.count; i++) { const k = [P.getX(i), P.getY(i), P.getZ(i)].map((v) => v.toFixed(2)).join(); const f = (seen[k] = seen[k] || 0.86 + r() * 0.26); P.setXYZ(i, P.getX(i) * f, P.getY(i) * f, P.getZ(i) * f); }
  const d = new THREE.Color(dark), l = new THREE.Color(lite), m = M(x, y, z).scale(V(sx, sy, sx)), n0 = b.c.length; b.add(g, m, 0xffffff);
  for (let i = 0; i < P.count; i++) { const t = Math.min(1, Math.max(0, P.getY(i) * 0.55 + 0.45)), c = d.clone().lerp(l, t); b.c[n0 + i * 3] = c.r; b.c[n0 + i * 3 + 1] = c.g; b.c[n0 + i * 3 + 2] = c.b; }
}
export function createFlora(scene, dens = 1) {
  const r = rng(42), pine = new Bag(), cyp = new Bag(), bush = new Bag();
  pine.add(new THREE.CylinderGeometry(0.1, 0.2, 2.9, 5, 1, true).translate(0, 1.4, 0), ID, 0x7a5a41);
  blob(pine, 0, 3.1, 0, 1.75, 0.62, r, 0x2a4d30, 0x6f9a55); blob(pine, 0.75, 3.45, 0.3, 1.1, 0.5, r, 0x335a37, 0x7ba65c); blob(pine, -0.6, 3.5, -0.45, 1.15, 0.52, r, 0x305534, 0x749f58);
  blob(cyp, 0, 1.5, 0, 0.5, 1.5, r, 0x213f2a, 0x47703f); blob(cyp, 0, 3, 0, 0.36, 1.5, r, 0x294a2f, 0x527c46);
  blob(bush, 0, 0.35, 0, 0.8, 0.55, r, 0x4a6638, 0x93a866); blob(bush, 0.6, 0.25, 0.3, 0.5, 0.4, r, 0x4a6638, 0x86a05c);
  const free = (x, z, k) => PADS.every(([a, b, c]) => Math.hypot(x - a, z - b) > c * k) && PATHS.every(([ax, az, bx, bz]) => { const dx = bx - ax, dz = bz - az, t = Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - ax - dx * t, z - az - dz * t) > 1.5; });
  const put = (bag, n, stiff, rad, scale, minY, k, cast) => {
    const im = new THREE.InstancedMesh(bag.geo(), swayMat(stiff), n), m = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color(); let i = 0;
    for (let tries = 0; i < n && tries < n * 14; tries++) {
      const a = (r() * 2 - 1) * 2.7, R = rad[0] + Math.sqrt(r()) * (rad[1] - rad[0]), x = Math.sin(a) * R, z = BAY_Z - Math.cos(a) * R, y = height(x, z);
      if (y < minY || !free(x, z, k)) continue;
      const s = scale[0] + r() * scale[1]; m.compose(V(x, y - 0.12, z), q.setFromAxisAngle(V(0, 1, 0), r() * 6.28), V(s, s * (0.88 + r() * 0.25), s)); im.setMatrixAt(i, m);
      c.setScalar(0.84 + r() * 0.3); im.setColorAt(i, c); i++;
    }
    im.count = i; im.castShadow = cast; im.receiveShadow = false; im.frustumCulled = false; im.matrixAutoUpdate = false; scene.add(im); return im;
  };
  return [put(pine, 250 * dens | 0, 0.075, [25, 66], [0.72, 0.62], 2, 1, true), put(cyp, 46 * dens | 0, 0.05, [23, 50], [0.75, 0.6], 1.9, 0.75, true), put(bush, 220 * dens | 0, 0.1, [23, 64], [0.5, 0.9], 1.5, 0.7, false)];
}
