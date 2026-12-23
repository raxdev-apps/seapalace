/* The rest of the real island: hills, lakes, every road, houses, woods near the camera and a few electric cars. */
import * as THREE from 'three';
import { Bag, ID, rng } from './geo.js';
import { MAP, groundMat, height } from './terrain.js';
import { BOX, bx, bz, farH, isle, isleH, landAt } from './isledata.js';

const CS = 512, ST = 8, PATHC = 8;   // chunk size, finest cell, cell of the road lookup
const inBay = (x, z) => x > -308 && x < 148 && z > -123 && z < 103;   // streets and houses here are hand made
const inFlora = (x, z) => x > -400 && x < 185 && z > -245 && z < 185;

export function createIsle(scene, TX, water, flora, q, glow) {
  const low = q === 'low', group = new THREE.Group(); scene.add(group); const mat = groundMat(TX, false, true);

  /* ---- land ---- */
  const N = CS / ST, index = {}; for (const s of [1, 2, 4]) { const n = N / s, w = n + 1, I = []; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * w + i, b = a + 1, c = a + w, d = c + 1; if ((i + j) & 1) I.push(a, c, b, b, c, d); else I.push(a, c, d, a, d, b); }
    const e = w * w, edge = (f) => { const o = I.sk = I.sk || { k: e }; const b0 = o.k; for (let i = 0; i < n; i++) { const a = f(i), b = f(i + 1), c = b0 + i, d = c + 1; I.push(a, b, c, b, d, c, a, c, b, b, c, d); } o.k += w; }; edge((i) => i); edge((i) => n * w + i); edge((i) => i * w); edge((i) => i * w + n); index[s] = new THREE.BufferAttribute(new Uint16Array(I), 1); }
  function chunkGeo(x0, z0, s) { const n = N / s, w = n + 1, P = new Float32Array((w * w + 4 * w) * 3), d = ST * s; let k = 0; const put = (i, j, dy) => { const x = x0 + i * d, z = z0 + j * d; P[k++] = x; P[k++] = Math.max(-9, height(x, z)) - dy; P[k++] = z; };
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) put(i, j, 0); const D = 5 + s * 5; for (let i = 0; i <= n; i++) put(i, 0, D); for (let i = 0; i <= n; i++) put(i, n, D); for (let i = 0; i <= n; i++) put(0, i, D); for (let i = 0; i <= n; i++) put(n, i, D);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setIndex(index[s]); g.computeBoundingSphere(); const nn = new Float32Array(P.length); for (let i = 1; i < nn.length; i += 3) nn[i] = 1; g.setAttribute('normal', new THREE.BufferAttribute(nn, 3)); return g; }
  const [gx, gz, gs, gw, gh] = isle.g, chunks = []; const X0 = Math.floor(bx(gx + gw * gs) / CS) * CS, X1 = bx(gx), Z0 = Math.floor(bz(gz + gh * gs) / CS) * CS, Z1 = bz(gz);
  for (let z = Z0; z < Z1; z += CS) for (let x = X0; x < X1; x += CS) { if (x >= BOX[0] && x + CS <= BOX[2] && z >= BOX[1] && z + CS <= BOX[3]) continue; let any = false; for (let j = 0; j <= 64 && !any; j++) for (let i = 0; i <= 64; i++) if (isleH(x + i * 8, z + j * 8) > 0) { any = true; break; } if (!any) continue;
    const m = new THREE.Mesh(chunkGeo(x, z, 4), mat); m.matrixAutoUpdate = false; m.receiveShadow = false; group.add(m); chunks.push({ m, x, z, s: 4 }); }
  function lod(cam, all) { let n = all ? 99 : 1; const F = low ? 0.5 : 1; for (const c of chunks) { const d = Math.hypot(cam.position.x - Math.max(c.x, Math.min(c.x + CS, cam.position.x)), cam.position.y * 0.8, cam.position.z - Math.max(c.z, Math.min(c.z + CS, cam.position.z))); const h = c.s === 1 ? 1.15 : 1, h2 = c.s <= 2 ? 1.12 : 1, s = d < 520 * F * h ? 1 : d < 1700 * F * h2 ? 2 : 4; if (s !== c.s && n-- > 0) { c.m.geometry.dispose(); c.m.geometry = chunkGeo(c.x, c.z, s); c.s = s; } } }

  /* ---- mainland and neighbouring islands on the horizon ---- */
  { const [hx, hz, hs, hw, hh] = isle.c, P = [], CO = [], hs1 = (i, j) => { const q = Math.sin(i * 12.9 + j * 78.2) * 43758.5; return q - Math.floor(q); }, K = new Map(), I = [], at = (i, j) => { const k = j * hw + i; if (!K.has(k)) { K.set(k, P.length / 3); P.push(bx(hx + (i + 0.5) * hs), Math.max(-14, isle.far[k]), bz(hz + (j + 0.5) * hs)); const v = 0.78 + 0.4 * hs1(i, j), u = Math.min(1, Math.max(0, isle.far[k] / 260)); CO.push((0.060 + u * 0.10) * v, (0.085 + u * 0.065) * v, (0.040 + u * 0.07) * v); } return K.get(k); };
    for (let j = 0; j < hh - 1; j++) for (let i = 0; i < hw - 1; i++) { const k = j * hw + i; if (Math.max(isle.far[k], isle.far[k + 1], isle.far[k + hw], isle.far[k + hw + 1]) < 0) continue; const a = at(i, j), b = at(i + 1, j), c = at(i, j + 1), d = at(i + 1, j + 1); I.push(a, c, b, b, c, d); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(CO, 3)); g.setIndex(I); g.computeVertexNormals(); const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true })); m.matrixAutoUpdate = false; m.frustumCulled = false; group.add(m); }

  /* ---- roads: true width up close, always readable from above ---- */
  const lines = isle.roads.map((r) => { const p = []; let x = 0, z = 0; for (let i = 1; i < r.length; i += 2) { x += r[i]; z += r[i + 1]; p.push([bx(x), bz(z)]); } return { t: r[0], p }; });
  const near = new Map(), mark = (x, z, w) => { const i = Math.floor(x / PATHC), j = Math.floor(z / PATHC), k = i * 65536 + j; let a = near.get(k); if (!a) near.set(k, a = []); a.push(x, z, w); };
  const onRoad = (x, z, r) => { const i0 = Math.floor(x / PATHC), j0 = Math.floor(z / PATHC); for (let j = j0 - 1; j <= j0 + 1; j++) for (let i = i0 - 1; i <= i0 + 1; i++) { const a = near.get(i * 65536 + j); if (a) for (let k = 0; k < a.length; k += 3) if ((a[k] - x) ** 2 + (a[k + 1] - z) ** 2 < (r + a[k + 2]) ** 2) return true; } return false; };
  const WD = [1.45, 1.1, 0.75], tracks = [];
  { const P = [], S = [], I = []; for (const { t, p } of [...lines].sort((a, b) => b.t - a.t)) {
    const q = []; for (let i = 0; i < p.length - 1; i++) { const [a, b] = p[i], [c, d] = p[i + 1], l = Math.hypot(c - a, d - b), n = Math.max(1, Math.ceil(l / 5)); for (let k = 0; k < n; k++) q.push([a + (c - a) * k / n, b + (d - b) * k / n]); } q.push(p[p.length - 1]);
    for (let r = 0; r < 2; r++) for (let i = 1; i < q.length - 1; i++) { q[i] = [(q[i - 1][0] + 2 * q[i][0] + q[i + 1][0]) / 4, (q[i - 1][1] + 2 * q[i][1] + q[i + 1][1]) / 4]; }
    const H = q.map(([x, z]) => Math.max(0.45, height(x, z))); if (t === 0) { const s = [0]; for (let i = 1; i < q.length; i++) s.push(s[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1])); tracks.push({ q, H, s, len: s[s.length - 1] }); }
    let prev = -1; q.forEach(([x, z], i) => { mark(x, z, WD[t]); if (inBay(x, z)) { prev = -1; return; } const a = q[Math.max(0, i - 1)], b = q[Math.min(q.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, nz = (b[0] - a[0]) / l, k = P.length / 3; P.push(x, H[i], z, x, H[i], z); S.push(nx, nz, WD[t], t, -nx, -nz, WD[t], t); if (prev >= 0) I.push(prev, prev + 1, k, prev + 1, k + 1, k); prev = k; }); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('sd', new THREE.Float32BufferAttribute(S, 4)); g.setIndex(I);
  var RU = { uPx: { value: 0.001 }, uSun: water.U.uSun, uAmb: water.U.uAmb, uSunDir: water.U.uSunDir, uFogColor: water.U.uFogColor, uFogDensity: water.U.uFogDensity };
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: RU, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: `attribute vec4 sd; uniform float uPx; varying float vS,vT,vD,vA; varying vec2 vP; void main(){ vec3 w=position; float d=distance(cameraPosition,w), mn=sd.w<.5?1.7:sd.w<1.5?1.0:.7, hw=max(sd.z,mn*uPx*d); vS=(sd.x*1.7+sd.y)>0.?1.:-1.; vT=sd.w; vD=d; vP=w.xz; vA=sd.w<.5?1.:sd.w<1.5?1.-smoothstep(3500.,8000.,d):1.-smoothstep(1500.,3600.,d); w.xz+=sd.xy*hw; w.y+=.12; w+=normalize(cameraPosition-w)*min(d*.025,90.); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
    fragmentShader: `varying float vS,vT,vD,vA; varying vec2 vP; uniform vec3 uSun,uAmb,uSunDir,uFogColor; uniform float uFogDensity; float h(vec2 p){ return fract(sin(dot(floor(p),vec2(12.9,78.2)))*43758.5); }
      void main(){ float far=smoothstep(250.,1600.,vD); vec3 c=vT<.5?mix(vec3(.205,.200,.192),vec3(.60,.555,.455),far):vT<1.5?mix(vec3(.25,.235,.205),vec3(.42,.385,.30),far):vec3(.33,.265,.17); { vec2 o=max(vec2(-308.,-123.)-vP,vP-vec2(148.,103.)); c=mix(vec3(.36,.31,.225),c,smoothstep(0.,90.,max(o.x,o.y))); } c*=.94+.12*h(vP*3.)*(1.-smoothstep(40.,140.,vD));
        float e=abs(vS), a=1.-smoothstep(.80,1.,e); if(vT<1.5) c=mix(c,vec3(.44,.40,.31),smoothstep(.72,.86,e)*.6*(1.-far));
        c*=uSun*max(uSunDir.y,.05)*.62+uAmb; float f=1.-exp(-pow(vD*uFogDensity,2.)); gl_FragColor=vec4(mix(c,uFogColor,f),a*vA*(vT<1.5?1.:.8));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }));
  m.frustumCulled = false; m.matrixAutoUpdate = false; m.renderOrder = 2; group.add(m); }

  /* ---- houses ---- */
  { const b = new Bag(), W = 0xe6dcc6, T = 0xc4714a, V = (x, y, z) => new THREE.Vector3(x, y, z); b.box(2, 1.25, 2, 0, -0.25, 0, ID, W);
    const A = V(-1.08, 0.98, 1.08), B = V(1.08, 0.98, 1.08), C = V(1.08, 0.98, -1.08), D = V(-1.08, 0.98, -1.08), R1 = V(-1.02, 1.45, 0), R2 = V(1.02, 1.45, 0); b.quad(A, B, R2, R1, ID, T); b.quad(C, D, R1, R2, ID, T); b.tri(B, C, R2, ID, W); b.tri(D, A, R1, ID, W);
    const big = isle.velike, L = isle.houses.filter((h) => !big.some((b) => Math.hypot(b[0] - h[0], b[1] - h[1]) < 3) && !inBay(bx(h[0]), bz(h[1])) && height(bx(h[0]), bz(h[1])) > 0.15), im = new THREE.InstancedMesh(b.geo(), new THREE.MeshLambertMaterial({ vertexColors: true }), L.length), m4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), up = V(0, 1, 0), c = new THREE.Color(), r = rng(7), hp = [];
    L.forEach((h, i) => { const x = bx(h[0]), z = bz(h[1]), wide = h[2] >= h[3], w = Math.max(2.2, (wide ? h[2] : h[3]) / 2), d = Math.max(1.8, (wide ? h[3] : h[2]) / 2), y = height(x, z), hh = (w * d > 60 ? 4.6 : 2.6 + r() * 1.4); m4.compose(V(x, y, z), Q.setFromAxisAngle(up, h[4] + (wide ? 0 : Math.PI / 2)), V(w / 2, hh, d / 2)); im.setMatrixAt(i, m4); const k = 0.88 + r() * 0.24; im.setColorAt(i, c.setRGB(k, k * (0.97 + r() * 0.05), k * (0.92 + r() * 0.1))); if (r() < 0.62) hp.push(x + (r() - 0.5) * 2, y + hh * 0.7, z + (r() - 0.5) * 2); mark(x, z, Math.max(w, d) * 0.62); });
    im.frustumCulled = false; group.add(im);
    /* the old monastery on its islet in the lake */
    const mb = new Bag(); for (const [k, p] of isle.samo) { const S = new THREE.Shape(p.map(([x, z]) => new THREE.Vector2(bx(x), -bz(z)))), y = Math.max(0.6, height(bx(p[0][0]), bz(p[0][1]))) - 0.3, H = k === 'tower' ? 7.5 : k === 'church' ? 5.2 : 3.8, up2 = (h, z0) => new THREE.ExtrudeGeometry(S, { depth: h, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(0, z0, 0); mb.add(up2(H, y), ID, 0xddd2ba); mb.add(up2(0.45, y + H), ID, 0xb9694a); }
    for (const [cx, cz, fl, p] of big) { const S = new THREE.Shape(p.map(([x, z]) => new THREE.Vector2(bx(x), -bz(z)))); let y = 0; for (const [x, z] of p) y = Math.max(y, height(bx(x), bz(z))); const H = 1.6 * fl, ex = (h, z0) => new THREE.ExtrudeGeometry(S, { depth: h, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(0, z0, 0); mb.add(ex(H + 4, y - 4), ID, 0xe9e0cc); for (let f = 1; f <= fl; f++) mb.add(ex(0.16, y + f * 1.6 - 0.2), ID, f === fl ? 0xc9805a : 0xbfb39b); for (const [x, z] of p) mark(bx(x), bz(z), 4); mark(bx(cx), bz(cz), 9); }
    const mm = new THREE.Mesh(mb.geo(), new THREE.MeshLambertMaterial({ vertexColors: true })); mm.matrixAutoUpdate = false; group.add(mm); for (const [, p] of isle.samo) for (const [x, z] of p) mark(bx(x), bz(z), 3.5);
    /* warm windows after dark */
    const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(hp, 3)); var LU = { map: { value: glow }, uO: { value: 0 }, uS: { value: 400 } };
    const lp = new THREE.Points(lg, new THREE.ShaderMaterial({ uniforms: LU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'uniform float uS; void main(){ vec3 w=position; w+=normalize(cameraPosition-w)*3.; vec4 q=viewMatrix*vec4(w,1.); gl_Position=projectionMatrix*q; gl_PointSize=clamp(uS*7./-q.z,3.,60.); }', fragmentShader: `uniform sampler2D map; uniform float uO; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(vec3(1.,.66,.30)*uO*pow(max(0.,1.-d*2.),2.),1.); }` })); lp.frustumCulled = false; lp.renderOrder = 3; group.add(lp); var lights = lp; }

  /* ---- woods around the point you look at ---- */
  const cap = low ? 1100 : q === 'medium' ? 2800 : 5200, R = low ? 150 : q === 'medium' ? 200 : 250, step = low ? 8.5 : 6.4, wood = {}; for (const k of ['p', 'm']) { const im = new THREE.InstancedMesh(flora.wild[k], flora.wild[k === 'p' ? 'mp' : 'mm'], cap); im.setColorAt(0, new THREE.Color(1, 1, 1)); im.count = 0; im.frustumCulled = false; im.castShadow = im.receiveShadow = false; group.add(im); wood[k] = im; }
  const M4 = new THREE.Matrix4(), QQ = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), cc = new THREE.Color(), hs = (i, j, k) => { let h = (i * 374761393 + j * 668265263 + k * 1274126177) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }; let wx = 1e9, wz = 0;
  function woods(tx, tz, h) { const on = h < 420; wood.p.visible = wood.m.visible = on; if (!on || Math.hypot(tx - wx, tz - wz) < 22) return; wx = tx; wz = tz; const n = { p: 0, m: 0 }, a = Math.floor(R / step), ci = Math.round(tx / step), cj = Math.round(tz / step);
    for (let j = cj - a; j <= cj + a; j++) for (let i = ci - a; i <= ci + a; i++) { const x = (i + hs(i, j, 1) * 0.95) * step, z = (j + hs(i, j, 2) * 0.95) * step, d = Math.hypot(x - tx, z - tz) / R; if (d > 1 || inFlora(x, z)) continue; const L = landAt(x, z), t = hs(i, j, 3); if (L === 4 || L === 6 || (L === 5 && t > 0.3) || (L === 3 && t > 0.6) || (L === 2 && t > 0.35) || t > 0.93) continue; const y = height(x, z); if (y < 0.7 || onRoad(x, z, 1.3)) continue;
      const u = hs(i, j, 4), k = L === 0 ? (u < 0.55 ? 'p' : 'm') : L === 5 ? 'p' : u < 0.1 ? 'p' : 'm'; if (n[k] >= cap) continue; const e = d > 0.75 ? 1 - (d - 0.75) * 4 : 1, s = (k === 'p' ? 1.35 + u * 0.9 : 0.8 + t * 1.1) * (0.25 + 0.75 * e); const c = n[k]++; wood[k].setMatrixAt(c, M4.compose(v1.set(x, y - 0.15, z), QQ.setFromAxisAngle(UP, t * 40), v2.set(s * 1.12, s * (0.95 + u * 0.4), s * 1.12))); wood[k].setColorAt(c, cc.setRGB(0.80 + t * 0.32, 0.84 + t * 0.25, 0.76 + u * 0.2)); }
    for (const k of ['p', 'm']) { const im = wood[k]; im.count = n[k]; im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true; } }

  /* ---- quiet electric cars on the main road ---- */
  const nc = low ? 8 : 18, cb = new Bag(); cb.box(0.95, 0.42, 2.15, 0, 0.14, 0, ID, 0xffffff); cb.box(0.82, 0.36, 1.15, 0, 0.54, -0.1, ID, 0x31424d); cb.box(0.78, 0.05, 1.0, 0, 0.9, -0.1, ID, 0xffffff);
  const cars = new THREE.InstancedMesh(cb.geo(), new THREE.MeshLambertMaterial({ vertexColors: true }), nc), CR = rng(11), CL = [0xf2f2ee, 0x4fa7a0, 0xd9e3ea, 0xe0b04a, 0x7fa3c7, 0xc65a44], tot = tracks.reduce((a, t) => a + t.len, 0), car = Array.from({ length: nc }, (_, i) => { let u = (i + 0.5) / nc * tot, t = 0; while (u > tracks[t].len) u -= tracks[t++].len; cars.setColorAt(i, cc.set(CL[i % CL.length])); return { t, s: u, d: CR() < 0.5 ? 1 : -1, v: 5.5 + CR() * 2.5 }; }); cars.frustumCulled = false; group.add(cars);
  function drive(dt, cam) { cars.visible = cam.position.y < 900; if (!cars.visible) return; car.forEach((c, i) => { const T = tracks[c.t]; c.s += c.d * c.v * dt; if (c.s < 1 || c.s > T.len - 1) { c.d *= -1; c.s = Math.max(1, Math.min(T.len - 1, c.s)); } let a = 0, b = T.s.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (T.s[m] <= c.s) a = m; else b = m; } const f = (c.s - T.s[a]) / Math.max(0.01, T.s[b] - T.s[a]), dx = (T.q[b][0] - T.q[a][0]) * c.d, dz = (T.q[b][1] - T.q[a][1]) * c.d, l = Math.hypot(dx, dz) || 1, x = T.q[a][0] + (T.q[b][0] - T.q[a][0]) * f - dz / l * 0.62, z = T.q[a][1] + (T.q[b][1] - T.q[a][1]) * f + dx / l * 0.62, D = cam.position.distanceTo(v1.set(x, 0, z)), k = inBay(x, z) ? 0 : Math.max(1, Math.min(2.6, D / 150)); cars.setMatrixAt(i, M4.compose(v1.set(x, T.H[a] + (T.H[b] - T.H[a]) * f + 0.2 + Math.min(3, D * 0.008), z), QQ.setFromAxisAngle(UP, Math.atan2(dx, dz)), v2.setScalar(k))); }); cars.instanceMatrix.needsUpdate = true; }

  const at = (X, Z, r, hgt = 26) => { const x = bx(X), z = bz(Z); return { x, z, y: Math.max(0, height(x, z)), r, h: hgt }; };
  const places = { zaliv: { x: 0, z: -34, y: 6, r: 0, h: 34 }, jezera: at(-420, 480, 760), pomina: at(-1800, -1420, 330), jama: at(14612, 5071, 380), sobrica: at(20915, 3930, 420), saplunica: at(30560, 8300, 430) };
  let t = 0; return {
    group, places, lod,
    update(dt, cam, target, H, lamp, fov) { t += dt; lod(cam); woods(target.x, target.z, cam.position.y - Math.max(0, target.y)); drive(dt, cam); RU.uPx.value = 2 * Math.tan(fov * 0.00873) / H; LU.uO.value = Math.min(1, lamp) * 0.9; lights.visible = lamp > 0.05; LU.uS.value = H / Math.tan(fov * 0.00873) * 0.5; },
    warm(cam) { lod(cam, true); }
  };
}
