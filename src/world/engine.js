/* Renderer, light, weather mood, camera and adaptive quality. */
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { buildTerrain, loadMap, height, ground } from './terrain.js';
import { createWater } from './water.js';
import { createSky, createRain, createSpray, createSmoke } from './sky.js';
import { createRipples } from './ripples.js';
import { createFauna } from './fauna.js';
import { createPost, createMirror } from './post.js';
import { buildVillage, layout, SITES, SC, palace } from './village.js';
import { createFlora, wind } from './flora.js';
import { createLife } from './life.js';
import { createIsle } from './isle.js';

const C = (h) => new THREE.Color(h);
const WX = {
  sunny: { wave: 0.24, speed: 1.0, foam: 0.05, sway: 0.5, rain: 0, vel: [0, -30, -4], cover: 0, cloud: 0.3, fog: 0.0005, sun: 1, top: C(0x4b9bdc), hor: C(0xc2e2f2), sh: C(0x36bdb4), dp: C(0x0b4079), dir: [-0.7, -0.7] },
  jugo: { wave: 0.85, speed: 1.35, foam: 0.35, sway: 1.7, rain: 0.1, vel: [14, -30, 14], cover: 0.72, cloud: 0.85, fog: 0.00125, sun: 0.5, top: C(0x74889a), hor: C(0xa3b1ba), sh: C(0x3b9e97), dp: C(0x143f5c), dir: [0.7, 0.7] },
  bura: { wave: 1.35, speed: 1.9, foam: 0.95, sway: 3.6, rain: 0.16, vel: [46, -9, -46], cover: 0.42, cloud: 0.55, fog: 0.00115, sun: 0.86, top: C(0x5f7f9c), hor: C(0x9db4c6), sh: C(0x2f8f9b), dp: C(0x0d3350), dir: [0.7, -0.7] },
  storm: { wave: 2.15, speed: 2.3, foam: 1.25, sway: 5.4, rain: 0.42, vel: [-8, -46, -34], cover: 0.94, cloud: 1.0, fog: 0.0026, sun: 0.24, top: C(0x2a3a4c), hor: C(0x4a5d6d), sh: C(0x23606b), dp: C(0x0a2636), dir: [-0.25, -1] }
};
// hour, sun colour, sun power, sky light, ground light, power, zenith, horizon, tint strength on weather sky, lamps
const K = [
  [4.6, 0x9ab8e4, 0.5, 0x5674a8, 0x2c3648, 0.95, 0x13264a, 0x2f4d74, 0.22, 1.25],
  [6.2, 0xffbf90, 0.85, 0xc4b8d0, 0x786a64, 0.95, 0x5e8fc4, 0xf6c7a4, 0.62, 0.55],
  [7.6, 0xffdca8, 1.22, 0xa9d2ee, 0x6e5d47, 0.62, 0x4b97d8, 0xd8e6e8, 0.95, 0.03],
  [12, 0xfff0d4, 1.4, 0xbcd6ea, 0x8a7a5c, 0.62, 0x4b9bdc, 0xc2e2f2, 1, 0],
  [16, 0xffe7bd, 1.34, 0xa6d4f2, 0x786650, 0.6, 0x4d99d6, 0xcbe2ec, 1, 0],
  [18.6, 0xffcb8e, 1.45, 0xe8c4aa, 0x80654e, 0.8, 0x5b8fc6, 0xf7cf9c, 0.9, 0.3],
  [20, 0xffa765, 1.25, 0xdcb8b0, 0x8a6a58, 1.05, 0x5f80b8, 0xffb884, 0.75, 0.8],
  [21.2, 0xc9a69c, 0.55, 0x8f98c4, 0x584e58, 1.15, 0x34518c, 0xd29a92, 0.45, 1.1],
  [22.6, 0x9ab8e4, 0.5, 0x5674a8, 0x2c3648, 0.95, 0x13264a, 0x2f4d74, 0.22, 1.3]
].map((k) => ({ h: k[0], sc: C(k[1]), si: k[2], hs: C(k[3]), hg: C(k[4]), hi: k[5], top: C(k[6]), hor: C(k[7]), lum: k[8], lamp: k[9] }));
const QUAL = { // pixel ratio cap, shadow size, shadow every n frames, terrain, trees, rain
  ultra: { pr: 3, sh: 4096, every: 1, seg: 1.7, dens: 1, post: 1, mir: 1, ultra: 1 },
  high: { pr: 2, sh: 2048, every: 1, seg: 2.2, dens: 1, post: 1, mir: 1 }, medium: { pr: 1.5, sh: 1024, every: 2, seg: 2.8, dens: 0.62 }, low: { pr: 1, sh: 0, every: 9, seg: 3.6, dens: 0.3 }
};
const lerp = THREE.MathUtils.lerp, tmp = new THREE.Vector3(), tmp2 = new THREE.Color();

export function guessQuality() {
  const m = matchMedia('(pointer:coarse)').matches, mem = navigator.deviceMemory || 6, cores = navigator.hardwareConcurrency || 4;
  return mem <= 3 || cores <= 3 ? 'low' : m && (mem < 6 || cores < 8) ? 'medium' : 'high';
}

export async function createEngine(el, quality, base, onStep) {
  const TX = await loadMap(base, quality === 'low', onStep); layout();
  let Q = QUAL[quality] || QUAL.high, scaleDown = 1;
  const renderer = new THREE.WebGLRenderer({ antialias: quality === 'medium', powerPreference: 'high-performance', stencil: false });
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = Q.sh > 0; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  renderer.info.autoReset = true; renderer.sortObjects = true; el.appendChild(renderer.domElement);
  const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0xbcdcf0, 0.0036);
  const cam = new THREE.PerspectiveCamera(42, 1, 2, 3200);
  const ctl = new OrbitControls(cam, renderer.domElement);
  Object.assign(ctl, { enableDamping: true, dampingFactor: 0.08, minDistance: 14, maxDistance: 27000, maxPolarAngle: 1.47, minPolarAngle: 0.12, rotateSpeed: 0.55, zoomSpeed: 0.8, panSpeed: 0.9, screenSpacePanning: false });

  const hemi = new THREE.HemisphereLight(0xffffff, 0x777777, 0.8), sun = new THREE.DirectionalLight(0xffffff, 1.4);
  sun.castShadow = Q.sh > 0; if (Q.sh) sun.shadow.mapSize.set(Q.sh, Q.sh);
  Object.assign(sun.shadow.camera, { near: 20, far: 760, left: -50, right: 50, top: 46, bottom: -46 }); sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.18; sun.target.position.set(0, 0, -8);
  scene.add(hemi, sun, sun.target);

  const sky = createSky(quality === 'low'), rain = createRain(quality === 'low' ? 700 : quality === 'medium' ? 1800 : quality === 'ultra' ? 5000 : 3200);
  const village = buildVillage(scene, TX), terrain = buildTerrain(TX, Q.seg), water = createWater(TX, quality);
  scene.add(sky.mesh, ...terrain, water.mesh, rain.mesh);
  const rip = createRipples(renderer, TX, quality); if (rip.ok) { water.U.tW = rip.uniform; water.mesh.material.uniforms.tW = rip.uniform; water.U.uWk.value = 1.15 / rip.size[0]; }
  const life = createLife(scene, village.mats.misc, village.mats.halo, water, village.sea, quality === 'low', rip);
  const yard = [0, 3.4, 6.8].flatMap((d) => life.PLACES.dock.spots.map((q) => [q.x - Math.sin(q.ry) * d, q.z - Math.cos(q.ry) * d, 2.9]));
  const flora = createFlora(scene, Q.dens, village.garden.filter((q) => !yard.some((c) => Math.hypot(c[0] - q[1], c[1] - q[2]) < c[2])), ['workshop', 'bakery', 'apartments'].map((k) => { const s = SITES[k]; return [s.x + Math.sin(s.ry) * 4.2, s.z + Math.cos(s.ry) * 4.2, 4.6]; }).concat(yard)), post = Q.post ? createPost(renderer) : null, mirror = Q.mir ? createMirror(renderer) : null; let usePost = !!post, useMir = !!mirror; if (mirror) water.U.tM.value = mirror.rt.texture;
  const fauna = createFauna(scene, village.mats.misc, water, rip, life, quality === 'low');
  const surf = []; village.coast.forEach(([x, z], i) => { if (i > 2 && i < village.coast.length - 3) { const [nx, nz] = village.sea(i); surf.push([x + nx * 0.3, z + nz * 0.3, nx, nz]); } });
  const spray = createSpray(surf, village.tex.glow, quality === 'low' ? 500 : 3600), smoke = createSmoke(village.chimneys, village.tex.glow); scene.add(spray.mesh, smoke.mesh); let win = 0, wet = 0;
  const land = createIsle(scene, TX, water, flora, quality, village.tex.glow);

  sun.shadow.intensity = 0.94;
  const cur = { ...WX.sunny, top: WX.sunny.top.clone(), hor: WX.sunny.hor.clone(), sh: WX.sunny.sh.clone(), dp: WX.sunny.dp.clone(), vel: new THREE.Vector3(0, -30, -4), dir: new THREE.Vector2(0.6, -0.6) };
  const L = { sc: C(0), hs: C(0), hg: C(0), top: C(0), hor: C(0), si: 1, hi: 1, lum: 1, lamp: 0 }, amber = C(0xffbe6a), glass = C(0x2f404c), lum = C(0), dirV = new THREE.Vector3();
  let T = 0, phase = 0, flash = 0, nextBolt = 3, frame = 0, tween = null, W = 1, H = 1, onBolt = null, sinceSun = 9;

  function resize() {
    W = el.clientWidth || innerWidth; H = el.clientHeight || innerHeight;
    renderer.setPixelRatio(Math.max(0.7, Math.min(devicePixelRatio || 1, Q.pr) * scaleDown)); renderer.setSize(W, H); { const b = renderer.getDrawingBufferSize(new THREE.Vector2()); if (usePost) post.size(b.x, b.y); if (mirror) mirror.size(b.x * (Q.ultra ? 1.4 : 1), b.y * (Q.ultra ? 1.4 : 1)); water.U.uRes.value.copy(b); }
    cam.aspect = W / H; cam.fov = W < H ? 56 : 42; cam.updateProjectionMatrix();
  }
  const HOME = () => (W < H ? { p: [42, 112, 104], t: [26, 0, -26] } : { p: [30, 66, 74], t: [10, 0, -34] });
  function home(snap, dur = 1.1) { if (!snap && away()) dur = Math.max(dur, 2.2); out = false; fol = null; near(false); const h = HOME(); go(new THREE.Vector3(...h.p), new THREE.Vector3(...h.t), snap ? 0 : dur); }
  function go(p, t, dur) { if (!dur) { cam.position.copy(p); ctl.target.copy(t); ctl.update(); tween = null; } else tween = { p0: cam.position.clone(), t0: ctl.target.clone(), p, t, k: 0, d: dur }; }
  /* fixed camera flights for the speed test */
  const FLY = [[[200, 230, 260], [40, 60, 90], [-40, 0, -50]], [[70, 26, 40], [-70, 22, 30], [0, 2, -30]], [[-8, 9, -16], [-44, 8, -4], [-20, 2, -34]], [[60, 40, 70], [-20, 26, 50], [0, 0, -30]], [[30, 14, -26], [-20, 12, -22], [-14, 3, 30]]];
  function fly(i, k) { const [a, b, t] = FLY[i], e = k * k * (3 - 2 * k); tween = null; cam.position.set(lerp(a[0], b[0], e), lerp(a[1], b[1], e), lerp(a[2], b[2], e)); ctl.target.set(...t); }
  const PATH = [[[-66, 15, 62], [12, 6, -32]], [[-24, 24, 88], [14, 3, -30]], [[34, 46, 88], [22, 2, -28]], [[84, 34, 58], [24, 3, -30]], [[72, 15, 36], [40, 7, -24]], [[22, 13, 44], [46, 7, -20]], [[-30, 17, 40], [28, 5, -30]]], TP = [new THREE.Vector3(), new THREE.Vector3()], par = { x: 0, y: 0 };
  function seaAt(x, y) { const n = new THREE.Vector2(x / W * 2 - 1, 1 - y / H * 2), r = new THREE.Raycaster(); r.setFromCamera(n, cam); const o = r.ray.origin, d = r.ray.direction; if (d.y > -0.02) return null; const k = -o.y / d.y, X = o.x + d.x * k, Z = o.z + d.z * k; return height(X, Z) < -0.1 ? [X, Z] : null; }
  function lookRaw(a, t) { tween = null; ctl.maxPolarAngle = 1.62; cam.position.set(...a); ctl.target.set(...t); }
  let out = false;
  function lookOut() { // from the rooftops to the open sea, where the weather comes from
    out = !out; if (!out) return home(), out;
    go(new THREE.Vector3(6, W < H ? 62 : 50, -112), new THREE.Vector3(-22, 2, -4), 1.5); return out;
  }
  function focus(id, sheet) { // look at a building; leave room for the open panel
    const s = SITES[id]; if (!s) return; fol = null; near(false); const portrait = W < H, a = s.ry + 0.25, R = portrait ? 31 : 23;
    const t = new THREE.Vector3(s.x, s.y + 1.4, s.z), dir = new THREE.Vector3(Math.sin(a), 0.72, Math.cos(a)).normalize();
    const p = t.clone().addScaledVector(dir, R);
    if (sheet) { if (portrait) { t.y -= 6.6; p.y -= 2; } else { const side = new THREE.Vector3(dir.z, 0, -dir.x).normalize().multiplyScalar(5); t.add(side); p.add(side); } }
    go(p, t, 0.9);
  }
  /* the whole island: like a map, one finger or the left button moves it once you are above the roofs */
  const flat = (x, z) => { const y = height(x, z); return y > 0 ? y : 0; }, away = () => ctl.target.x < -300 || ctl.target.x > 170 || ctl.target.z < -170 || ctl.target.z > 130 || cam.position.distanceTo(ctl.target) > 700;
  function goPlace(k) { const p = land.places[k]; fol = null; near(false); if (!p || k === 'zaliv') return home(false, 2.4); const t = new THREE.Vector3(p.x, flat(p.x, p.z), p.z), R = p.r * (W < H ? 1.5 : 1), far = cam.position.distanceTo(t); go(t.clone().add(new THREE.Vector3(R * 0.12, R * 0.92, R * 0.72)), t, Math.min(3.4, 1.4 + far / 4000)); }
  function wholeIsle() { fol = null; near(false); const tall = W < H; go(tall ? new THREE.Vector3(6200, 23000, -1500) : new THREE.Vector3(-5900, 13500, 5700), tall ? new THREE.Vector3(-4700, 0, -1900) : new THREE.Vector3(-5900, 0, -2500), 2.6); }
  let mapLike = null; function hands() { const m = !close && cam.position.y > 150; if (m === mapLike) return; mapLike = m; ctl.mouseButtons = { LEFT: m ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: m ? THREE.MOUSE.ROTATE : THREE.MOUSE.PAN }; ctl.touches = { ONE: m ? THREE.TOUCH.PAN : THREE.TOUCH.ROTATE, TWO: m ? THREE.TOUCH.DOLLY_ROTATE : THREE.TOUCH.DOLLY_PAN }; }
  let depthL = 0; function depth() { // clip planes and haze grow with the height of the view
    const l = close ? 1 : Math.max(cam.position.distanceTo(ctl.target), cam.position.y); if (Math.abs(l - depthL) > depthL * 0.12 + 1) { depthL = l; cam.near = close ? 0.6 : Math.max(2, l / 60); cam.far = Math.max(9000, l * 5); cam.updateProjectionMatrix(); }
    const k = Math.min(1, 420 / l, 0.65 / (scene.fog.density * l)); scene.fog.density *= k; water.U.uFogDensity.value *= k; water.U.uFar.value = Math.max(1, l / 420); }
  ctl.addEventListener('start', () => { tween = null; });
  /* close views: follow a person, stand by the workplace, meet the two characters */
  let fol = null, close = false, gone = 0, onGone = null; const fp = new THREE.Vector3(), fd = new THREE.Vector3();
  function near(on) { close = on; ctl.minDistance = on ? 3.4 : 14; depthL = -9; }
  function followPerson(key) { fol = key; if (!key) { near(false); return; } near(true); const i = life.P.find(key); if (i < 0) return; if (/^(old|kate|tonci|jure|cook|clerk|smith|mech|ane)$/.test(key)) { const q = new THREE.Vector3().fromArray(life.P.pos, i * 3), a = life.P.dir[i] + (key === 'kate' ? 0.42 : 0.5), R = W < H ? 4.6 : 3.6; q.y += W < H ? -0.55 : -0.12; go(q.clone().add(new THREE.Vector3(Math.sin(a) * R, key === 'kate' ? 0.75 : 1.0, Math.cos(a) * R)), q, 0.9); return; } const p = new THREE.Vector3().fromArray(life.P.pos, i * 3), d = (key[0] === 'b' ? new THREE.Vector3(-1, 0, 0.6) : cam.position.clone().sub(ctl.target)).setY(0).normalize().multiplyScalar(W < H ? 7.5 : 8.5); go(p.clone().add(d).add(new THREE.Vector3(0, 4.2, 0)), p.clone().setY(p.y - (W < H ? 0.5 : 0)), 0.9); }
  function follow(dt) { if (!fol) return; const i = life.P.find(fol); if (i < 0) { if ((gone += dt) > 1.2) { gone = 0; onGone && onGone(); } return; } gone = 0; fp.fromArray(life.P.pos, i * 3); if (W < H) fp.y -= 0.5; else if (/^(old|kate|tonci|jure|cook|clerk|smith|mech|ane)$/.test(fol)) fp.y -= 0.12; if (tween) { fd.copy(fp).sub(tween.t); if (fd.length() < 12) { tween.t.add(fd); tween.p.add(fd); } return; } fd.copy(fp).sub(ctl.target); if (fd.length() > 14) { ctl.target.copy(fp); cam.position.add(fd); return; } fd.multiplyScalar(1 - Math.exp(-dt * 5)); ctl.target.add(fd); cam.position.add(fd); }
  function workView(job) { fol = null; near(true); const p = life.PLACES[job], c = p.spots.reduce((a, q) => { a.x += q.x / p.spots.length; a.z += q.z / p.spots.length; return a; }, { x: 0, z: 0 }), a = p.ry + (job === 'cook' || p.back ? Math.PI : 0) + (job === 'cook' ? 0.1 : job === 'bikes' ? 0.06 : 0.25), tall = W < H, R = job === 'cook' ? (tall ? 6.6 : 5.6) : job === 'baker' || job === 'host' ? (tall ? 8.8 : 6.6) : tall ? (job === 'dock' ? 26 : job === 'waiter' ? 12 : p.sea ? 11 : 14.2) : p.back ? 9.6 : p.sea ? 7.6 : 9.5, up = job === 'dock' ? (tall ? 2 : 1.55) : job === 'cook' ? 0.62 : job === 'baker' || job === 'host' ? 0.7 : job === 'waiter' ? 1.05 : p.sea ? 0.5 : 0.85; if (job === 'dock') { c.x += Math.sin(p.ry) * 2; c.z += Math.cos(p.ry) * 2; } const t = new THREE.Vector3(c.x, p.y + 0.5, c.z); go(t.clone().add(new THREE.Vector3(Math.sin(a), up, Math.cos(a)).normalize().multiplyScalar(R)), t, 1.2); }
  function lookPalace() { fol = null; near(false); const a = palace.ry + 0.32, t = new THREE.Vector3(palace.x, 5.4, palace.z), R = W < H ? 38 : 29; if (W < H) t.y -= 5; go(t.clone().add(new THREE.Vector3(Math.sin(a) * R, 6.5, Math.cos(a) * R)), t, 2); }
  function arriveView() { fol = null; near(false); const tall = W < H; go(tall ? new THREE.Vector3(32, 17, 17) : new THREE.Vector3(21, 8, -4), tall ? new THREE.Vector3(1, -6, -28) : new THREE.Vector3(-3, 0, -34), 3); cam.position.set(56, 27, 44); tween.p0.copy(cam.position); }   // the first morning: over the catamaran to the village
  function stageView() { fol = null; near(true); const a = life.stage.a, b = life.stage.b, tall = W < H, t = new THREE.Vector3((a.x + b.x) / 2, a.y + (tall ? -0.02 : 0.45), (a.z + b.z) / 2), R = tall ? 3.7 : 3.6; if (!tall) t.x -= 0; go(new THREE.Vector3(t.x + 0.5, a.y + 0.95, t.z + R), t, 1.6); }
  function pickPerson(x, y) { let best = null, bd = 30; const P = life.P, d2 = cam.position.distanceTo(ctl.target); if (d2 > 95) return null; for (let i = 0; i < P.count; i++) { tmp.fromArray(P.pos, i * 3); if (tmp.distanceToSquared(cam.position) > 95 * 95) continue; tmp.project(cam); if (tmp.z > 1) continue; const d = Math.hypot((tmp.x * 0.5 + 0.5) * W - x, (0.5 - tmp.y * 0.5) * H - y); if (d < bd) { bd = d; best = P.keys[i]; } } return best; }

  /* picking */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let down = null, onPick = null, onPerson = null;
  renderer.domElement.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY, performance.now()]; });
  renderer.domElement.addEventListener('pointerup', (e) => { if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 8 || performance.now() - down[2] > 500) return; ndc.set((e.clientX / W) * 2 - 1, 1 - (e.clientY / H) * 2); ray.setFromCamera(ndc, cam); const who = onPerson && pickPerson(e.clientX, e.clientY); if (who) { onPerson(who); return; } const h = ray.intersectObjects(village.hit, false)[0]; if (!h) { const o = ray.ray, t = -o.origin.y / o.direction.y; if (t > 0 && t < 260) { const x = o.origin.x + o.direction.x * t, z = o.origin.z + o.direction.z * t; if (height(x, z) < -0.35) { fauna.plop(x, z); onPick && onPick('sea'); return; } } } onPick && onPick(h ? h.object.userData.id : null); });

  /* adaptive resolution: drops pixels before it ever drops frames */
  let onHeavy = null, acc = 0, cnt = 0, good = 0, drops = 0, before = 0, fixed = false;
  function adapt(ms) {
    if (ms > 200 || fixed) return; acc += ms; if (++cnt < 50) return; const avg = acc / cnt; acc = cnt = 0;
    if (drops >= 3 && avg > before * 0.93) { fixed = true; scaleDown = 1; resize(); return; }   // not pixel bound (e.g. battery saver at 30 fps): keep the picture sharp
    if (Q.ultra && avg > 21 && scaleDown > 0.66) { if (!drops++) before = avg; scaleDown *= 0.86; good = 0; resize(); return; }   // ultra gives up pixels first, effects later
    if (avg > 21 && useMir) { if (Q.ultra && onHeavy) { onHeavy(); onHeavy = null; } useMir = false; water.U.uMir.value = 0; return; }
    if (avg > 21 && usePost) { usePost = false; resize(); return; }
    if (avg > 21 && scaleDown > 0.55) { if (!drops++) before = avg; scaleDown = Math.max(0.55, scaleDown * 0.86); good = 0; resize(); }
    else if (avg < 17.6 && scaleDown < 1 && ++good > 9) { good = 0; scaleDown = Math.min(1, scaleDown * 1.08); resize(); }
  }

  let half = 0; const sz = new THREE.Vector3();
  function shadowFit() { // shadow map follows the view: crisp up close, whole village from afar
    if (!Q.sh) return; const d = cam.position.distanceTo(ctl.target), want = d < 16 ? 22 : d < 50 ? 48 : d < 95 ? 85 : d < 190 ? 140 : 215; if (want !== half) { half = want; const c = sun.shadow.camera; c.left = -want; c.right = want; c.top = want; c.bottom = -want; c.updateProjectionMatrix(); }
    sz.copy(ctl.target).sub(cam.position).setY(0).normalize().multiplyScalar(half * 0.35).add(ctl.target); const st = half / 16; sun.target.position.set(Math.round(sz.x / st) * st, 0, Math.round(sz.z / st) * st);
  }
  let blue = 0; const BH = C(0x5b9fdc), BT = C(0x0c2a5e), BS = C(0x6fa6ee);
  function light(hour, wx, dt, first) {
    if (win > 0.01) { let q = hour > 24 ? hour - 24 : hour; q = 12.9 + (q - 12.9) * (1 + 0.42 * win); hour = q < 0 ? q + 24 : q; }   // short winter days
    const w = WX[wx], f = first ? 1 : 1 - Math.exp(-dt * 1.5);
    for (const k of ['wave', 'speed', 'foam', 'sway', 'rain', 'cover', 'cloud', 'fog', 'sun']) cur[k] += (w[k] - cur[k]) * f;
    for (const k of ['top', 'hor', 'sh', 'dp']) cur[k].lerp(w[k], f);
    cur.vel.lerp(tmp.set(...w.vel), f); cur.dir.x += (w.dir[0] - cur.dir.x) * f; cur.dir.y += (w.dir[1] - cur.dir.y) * f;
    let h = hour >= 24 ? hour - 24 : hour, i = 0; if (h < K[0].h) h += 24; while (i < K.length - 1 && K[i + 1].h <= h) i++;
    const a = K[i], b = K[(i + 1) % K.length], bh = i === K.length - 1 ? b.h + 24 : b.h, t = Math.min(1, Math.max(0, (h - a.h) / (bh - a.h)));
    for (const k of ['sc', 'hs', 'hg', 'top', 'hor']) L[k].copy(a[k]).lerp(b[k], t); for (const k of ['si', 'hi', 'lum', 'lamp']) L[k] = lerp(a[k], b[k], t);
    if (blue > 0.01) { const n = blue * Math.min(1, Math.max(0, 1.15 - L.lum) * 1.5 + 0.22); L.hor.lerp(BH, n * 0.9); L.top.lerp(BT, n * 0.75); L.hs.lerp(BS, n * 0.6); }   // the front page dwells in a true blue hour
    lum.setScalar(L.lum); const cv = cur.cover;
    const top = sky.U.uTop.value.copy(cur.top).multiplyScalar(L.lum).lerp(L.top, 1 - cv), hor = sky.U.uHor.value.copy(cur.hor).multiplyScalar(L.lum).lerp(L.hor, 1 - cv);
    const day = hour > 5.6 && hour < 20.9;
    if (day) { const q = (hour - 5.6) / 15.3, A = Math.PI * q; dirV.set(Math.cos(A) * 0.95, 0.16 + Math.sin(A) * 0.95, 0.42 + Math.sin(A) * 0.12); } else dirV.set(-0.45, 0.75, 0.42);
    if (day) dirV.y *= 1 - 0.42 * win; dirV.normalize(); const edge = Math.min(1, Math.min(Math.abs(hour - 5.6), Math.abs(hour - 20.9)) / 0.45);
    shadowFit(); sun.position.copy(dirV).multiplyScalar(360).add(sun.target.position); sun.color.copy(L.sc); if (win > 0.01) sun.color.lerp(tmp2.setRGB(1, 0.86, 0.68), win * 0.4); sun.intensity = (L.si * cur.sun * (0.25 + 0.75 * edge) + flash * 1.4) * 2.55;
    hemi.color.copy(L.hs).lerp(hor, cv * 0.6); hemi.groundColor.copy(L.hg); hemi.intensity = (L.hi * (0.78 + 0.22 * cur.sun) + flash * 0.5) * 2.5;
    scene.fog.color.copy(hor).lerp(top, 0.12); scene.fog.density = cur.fog * (1 + win * 0.5); cur.top.lerp(tmp2.setRGB(0.33, 0.46, 0.58), 0);
    const u = water.U; u.uTime.value = T; u.uSunDir.value.copy(dirV); u.uSun.value.copy(L.sc).multiplyScalar(sun.intensity * 0.36); u.uAmb.value.copy(hemi.color).multiplyScalar(hemi.intensity * 0.30);
    u.uMurk.value += ((wx === 'storm' ? 0.75 : wx === 'jugo' ? 0.45 : wx === 'bura' ? 0.12 : 0) - u.uMurk.value) * f; u.uWind.value.copy(cur.dir); u.uTop.value.copy(top); u.uHor.value.copy(hor); u.uFogColor.value.copy(scene.fog.color); u.uFogDensity.value = cur.fog;
    const lamps = Math.min(1.3, Math.max(L.lamp, cv * 0.95 - 0.35)); u.uGlow.value = lamps * (day ? 0.25 : 0.7);
    const s = sky.U; s.uSunDir.value.copy(dirV); s.uSunColor.value.copy(L.sc); s.uSun.value = cur.sun * cur.sun * (day ? edge : 0.28); s.uCloud.value = cur.cloud; s.uDark.value = cv; s.uLit.value.copy(hor).lerp(L.sc, 0.65 * (1 - cv)).multiplyScalar(lerp(1.15, 0.85, cv)); s.uShade.value.copy(top).lerp(hor, 0.55).multiplyScalar(lerp(0.82, 0.5, cv)); s.uWind.value.set(-cur.dir.x, -cur.dir.y).multiplyScalar(cur.speed); s.uStars.value = Math.max(0, 1 - L.lum * 2.4) * (1 - cv); s.uTime.value = T; s.uFlash.value = flash;
    village.mats.glow.color.copy(glass).multiplyScalar(0.45 + 0.55 * L.lum).lerp(amber, Math.min(1, lamps));
    village.mats.halo.opacity = Math.min(0.85, lamps * 0.7) * (close ? 0.3 : 1); village.mats.disc.opacity = lamps * (close ? 0.22 : 0.5);
    ground.uWin.value = wind.uWin.value = win; wet += (Math.min(1, cur.rain * 5) * (wx === 'bura' ? 0.4 : 1) - wet) * f * 0.5; ground.uWet.value = wet; ground.uSkyC.value.copy(hor);
    { const px = renderer.domElement.height * 0.5 / Math.tan(cam.fov * 0.00873), P = Math.max(0, cur.wave - 0.45) * 0.62; spray.mesh.visible = P > 0.05; if (spray.mesh.visible) { spray.U.uT.value = T; spray.U.uP.value = P; spray.U.uS.value = px * 0.62; spray.U.uC.value.setRGB(0.9, 0.95, 1).multiplyScalar(0.3 + 0.7 * L.lum); }
      smoke.mesh.visible = win > 0.15; if (smoke.mesh.visible) { smoke.U.uT.value = T; smoke.U.uP.value = win * (wx === 'storm' ? 0.4 : 1); smoke.U.uS.value = px * 0.8; smoke.U.uW.value.copy(cur.dir).multiplyScalar(0.35 + cur.sway * 0.35); smoke.U.uC.value.setRGB(0.82, 0.83, 0.86).multiplyScalar(0.25 + 0.75 * L.lum); } }
    wind.uSwayT.value = phase * 1.15; wind.uSway.value = cur.sway; wind.uDir.value.copy(cur.dir);
    const R = rain.U; rain.mesh.visible = cur.rain > 0.015; if (rain.mesh.visible) { R.uV.value.copy(cur.vel); R.uOff.value.addScaledVector(cur.vel, dt); const b = R.uOff.value; b.x %= 70; b.y %= 42; b.z %= 70; R.uO.value = Math.min(0.42, cur.rain * 1.1); R.uCam.value.copy(cam.position); R.uC.value.setRGB(0.86, 0.92, 1).multiplyScalar(0.45 + 0.55 * L.lum); }
  }

  /* v: view state from the game, see main.js */
  function update(dt, v, first) {
    T += dt; phase += dt * cur.speed; frame++; simT = Math.min(0.05, simT + dt);
    if (v.wx === 'storm') { nextBolt -= dt; if (nextBolt <= 0) { flash = 1; nextBolt = 4 + Math.random() * 7; onBolt && onBolt(); } }
    flash = flash > 0.01 ? flash * Math.exp(-dt * 7) + (flash > 0.35 && Math.random() < 0.12 ? 0.25 : 0) : 0;
    water.step(dt, v.wx, first); win += ((v.win || 0) - win) * (first ? 1 : 1 - Math.exp(-dt * 0.5)); village.flame.visible = !!v.lamp && (v.hour > 18.5 || v.hour < 6.5 || v.wx === 'storm' || v.win > 0.5 && v.hour > 16.5); if (village.flame.visible) { const q = 1 + 0.06 * Math.sin(T * 9) + 0.04 * Math.sin(T * 23); village.flame.children[1].scale.setScalar(5 * q); village.flame.children[2].scale.setScalar(19 * q); }
    blue = v.spin ? 1 : v.stage || first ? 0 : blue * Math.exp(-dt * 1.2); light(v.hour, v.wx, dt, first);
    v.sx = dirV.x / Math.max(0.35, dirV.y) * 1.1; v.sz = dirV.z / Math.max(0.35, dirV.y) * 1.1; v.shadow = cur.sun; v.light = Math.min(1, 0.12 + L.lum * (0.45 + 0.55 * cur.sun));
    life.update(dt, v, T, cur.dir, first, cam, fauna); follow(dt); if (frame % 12 === 1) flora.update(cam);
    for (const id of ['konoba', 'bikes', 'workshop']) {
      const p = village.parts[id], b = v.biz[id]; p.annex.visible = b.lvl >= 3; p.tarp.visible = b.cond < 62;
      if (p.awning) { p.awning.visible = b.lvl > 0 && !b.stowed; const d = (100 - b.cond) / 100; p.awning.rotation.x = 0.26 + Math.sin(T * 9 + p.group.position.x) * 0.012 * cur.sway; p.awning.rotation.z = d * 0.2; }
      if (p.poles) p.poles.visible = b.lvl > 0;
    }
    if (tween) { tween.k = Math.min(1, tween.k + dt / tween.d); const e = 1 - Math.pow(1 - tween.k, 3); cam.position.lerpVectors(tween.p0, tween.p, e); ctl.target.lerpVectors(tween.t0, tween.t, e); if (tween.k >= 1) tween = null; }
    ctl.maxPolarAngle = v.spin ? 1.62 : 1.47;
    if (v.spin) { // a slow closed flight over the bay, entered from far out at sea
      const N = PATH.length, u = (v.tt || 0) / 96 * N, i = Math.floor(u) % N, f = u % 1, at = (e) => { for (let k = 0; k < 3; k++) { const [p0, p1, p2, p3] = [N - 1, 0, 1, 2].map((o) => PATH[(i + o) % N][e][k]); TP[e].setComponent(k, 0.5 * (2 * p1 + (p2 - p0) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (3 * p1 - p0 - 3 * p2 + p3) * f * f * f)); } }; at(0); at(1);
      const e = 1 - Math.pow(1 - Math.min(1, (v.tt || 0) / 9), 4); if (e < 1) { TP[0].lerpVectors(tmp.set(-26, 5, 190), TP[0], e); TP[1].lerpVectors(tmp.set(6, 14, -40), TP[1], e); }
      par.x += ((v.px || 0) - par.x) * Math.min(1, dt * 1.6); par.y += ((v.py || 0) - par.y) * Math.min(1, dt * 1.6); if (W < H) { fp.copy(TP[0]).sub(TP[1]).multiplyScalar(0.1); TP[0].add(fp); } cam.position.copy(TP[0]); cam.position.x += par.x * 2.4; cam.position.y -= par.y * 1.6; ctl.target.copy(TP[1]); }
    ctl.target.x = Math.max(-15300, Math.min(3200, ctl.target.x)); ctl.target.z = Math.max(-5450, Math.min(1500, ctl.target.z)); hands();
    if (!away()) ctl.target.y = Math.max(-5, Math.min(12, ctl.target.y)); else if (!tween) { const dy = (flat(ctl.target.x, ctl.target.z) - ctl.target.y) * (1 - Math.exp(-dt * 4)); ctl.target.y += dy; cam.position.y += dy; }
    ctl.update(); { const fl = close ? Math.max(1.1, height(cam.position.x, cam.position.z) + 1.1) : Math.max(2.5, height(cam.position.x, cam.position.z) + 4); if (cam.position.y < fl) cam.position.y = fl; } depth(); land.update(dt, cam, ctl.target, renderer.domElement.height, Math.min(1.3, Math.max(L.lamp, cur.cover * 0.95 - 0.35)) * (v.hour > 6.6 && v.hour < 18 ? 0 : 1), cam.fov);
    if (Q.sh && (frame % (touch && !Q.ultra ? Math.max(2, Q.every) : Q.every) === 0 || !sun.shadow.map)) renderer.shadowMap.needsUpdate = true;
    void sinceSun;
  }
  /* far away, small things (people, tables, crates, dogs) are left out of the reflection and the shadow map; nobody can see them there */
  const touch = matchMedia('(pointer:coarse)').matches, small = []; scene.traverse((m) => { if (!m.isInstancedMesh || !m.castShadow || m.boundingSphere) return; m.geometry.computeBoundingSphere(); if (m.geometry.boundingSphere.radius < 1.7) small.push(m); }); if (village.misc) small.push(village.misc);
  let far = false; const tiny = small.filter((m) => m !== village.misc);
  const hidden = [water.mesh, land.group, sky.mesh, rain.mesh, spray.mesh, smoke.mesh, ...life.overlays, ...fauna.overlays, ...village.overlays], hiddenFar = [...hidden, ...small]; let mirOn = 0, simT = 0;
  function render() {
    rip.step(simT); simT = 0; { const f = cam.position.distanceTo(ctl.target) > 95; if (f !== far) { far = f; for (const m of tiny) m.castShadow = !f; } }
    if (mirror) { const calm = useMir && cur.wave < 0.7 && cam.position.y < 130; mirOn = calm ? Math.max(0, 1 - Math.max(0, cam.position.y - 90) / 40) : 0; water.U.uMir.value = mirOn; if (mirOn > 0.02) { if (!touch || Q.ultra || frame % 2 || !mirror.used) mirror.render(scene, cam, cam.position.y > 30 ? hiddenFar : hidden); mirror.used = true; } }
    if (usePost) post.render(scene, cam); else renderer.render(scene, cam);
  }

  const pinPos = Object.fromEntries(Object.entries(SITES).map(([k, s]) => [k, new THREE.Vector3(s.x, s.y + (s.h + 5) * SC, s.z)]));
  function project(id, out) { tmp.copy(pinPos[id]).project(cam); out.x = (tmp.x * 0.5 + 0.5) * W; out.y = (0.5 - tmp.y * 0.5) * H; out.on = tmp.z < 1 && tmp.x > -1.1 && tmp.x < 1.1 && tmp.y > -1.1 && tmp.y < 1.15; return out; }

  function projectAt(x, y, z, o) { tmp.set(x, y, z).project(cam); o.x = (tmp.x * 0.5 + 0.5) * W; o.y = (0.5 - tmp.y * 0.5) * H; o.on = tmp.z < 1 && Math.abs(tmp.x) < 1.05 && Math.abs(tmp.y) < 1.05; return o; }
  resize(); addEventListener('resize', resize); home(true); land.warm(cam); if (Q.sh) { renderer.shadowMap.needsUpdate = true; }
  return { land, site: (id) => !!SITES[id], high: () => !close && (away() || cam.position.distanceTo(ctl.target) > 430), goPlace, wholeIsle, away, life, rip, fauna, followPerson, workView, stageView, arriveView, lookPalace, projectAt, get following() { return fol; }, dist: () => cam.position.distanceTo(ctl.target), set onPerson(f) { onPerson = f; }, set onGone(f) { onGone = f; }, set onHeavy(f) { onHeavy = f; }, fly, lookOut, gpu: () => { try { const g = renderer.getContext(), e = g.getExtension('WEBGL_debug_renderer_info'); return g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER); } catch (e) { return 'unknown'; } }, update, render, resize, focus, lookRaw, seaAt, home, project, adapt, renderer, scene, cam, ctl, set onPick(f) { onPick = f; }, set onBolt(f) { onBolt = f; }, get scale() { return scaleDown; }, get fx() { return [useMir && 'mirror', usePost && 'bloom', Q.sh && 'shadows'].filter(Boolean).join(', ') || 'basic'; }, calls: () => { const i = renderer.info; i.autoReset = false; i.reset(); renderer.shadowMap.needsUpdate = Q.sh > 0; render(); const r = [i.render.calls, i.render.triangles]; i.autoReset = true; return r; }, cur };
}
