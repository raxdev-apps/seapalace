/* Renderer, light, weather mood, camera and adaptive quality. */
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { buildTerrain, loadMap, height } from './terrain.js';
import { createWater } from './water.js';
import { createSky, createRain } from './sky.js';
import { buildVillage, layout, SITES, SC } from './village.js';
import { createFlora, wind } from './flora.js';
import { createLife } from './life.js';
import { Bag, ID, rng } from './geo.js';

const C = (h) => new THREE.Color(h);
const WX = {
  sunny: { wave: 0.24, speed: 1.0, foam: 0.05, sway: 0.5, rain: 0, vel: [0, -30, -4], cover: 0, cloud: 0.3, fog: 0.00062, sun: 1, top: C(0x4b9bdc), hor: C(0xc2e2f2), sh: C(0x36bdb4), dp: C(0x0b4079), dir: [0.6, -0.6] },
  jugo: { wave: 0.85, speed: 1.35, foam: 0.35, sway: 1.7, rain: 0.1, vel: [-8, -30, -12], cover: 0.72, cloud: 0.85, fog: 0.00125, sun: 0.5, top: C(0x74889a), hor: C(0xa3b1ba), sh: C(0x3b9e97), dp: C(0x143f5c), dir: [-0.6, -0.8] },
  bura: { wave: 1.35, speed: 1.9, foam: 0.95, sway: 3.6, rain: 0.16, vel: [-46, -10, 34], cover: 0.6, cloud: 0.62, fog: 0.00115, sun: 0.66, top: C(0x5f7f9c), hor: C(0x9db4c6), sh: C(0x2f8f9b), dp: C(0x0d3350), dir: [-0.8, 0.6] },
  storm: { wave: 2.15, speed: 2.3, foam: 1.25, sway: 5.4, rain: 0.42, vel: [-10, -46, -30], cover: 0.94, cloud: 1.0, fog: 0.0026, sun: 0.24, top: C(0x2a3a4c), hor: C(0x4a5d6d), sh: C(0x23606b), dp: C(0x0a2636), dir: [-0.25, -1] }
};
// hour, sun colour, sun power, sky light, ground light, power, zenith, horizon, tint strength on weather sky, lamps
const K = [
  [4.6, 0x7ea4d6, 0.42, 0x32507c, 0x1a2230, 0.62, 0x0b1a33, 0x1d3553, 0.2, 1.25],
  [6.2, 0xffb27a, 0.75, 0xb9a9c4, 0x5a4a44, 0.66, 0x5e8fc4, 0xf6c7a4, 0.62, 0.55],
  [7.6, 0xffdca8, 1.22, 0xa9d2ee, 0x6e5d47, 0.62, 0x4b97d8, 0xd8e6e8, 0.95, 0.03],
  [12, 0xffeecb, 1.42, 0xb4d4ec, 0x6e6048, 0.5, 0x4b9bdc, 0xc2e2f2, 1, 0],
  [16, 0xffe7bd, 1.34, 0xa6d4f2, 0x786650, 0.6, 0x4d99d6, 0xcbe2ec, 1, 0],
  [18.6, 0xffc27c, 1.4, 0xf0b88e, 0x5c4334, 0.64, 0x5b8fc6, 0xf7cf9c, 0.9, 0.3],
  [20, 0xff9a4e, 1.2, 0xe0a98c, 0x5a4034, 0.72, 0x5676ad, 0xfbab70, 0.72, 0.85],
  [21.2, 0xc99a86, 0.5, 0x7f86ad, 0x3a3034, 0.72, 0x2b4379, 0xc48a80, 0.42, 1.1],
  [22.6, 0x7ea4d6, 0.42, 0x32507c, 0x1a2230, 0.62, 0x0b1a33, 0x1d3553, 0.2, 1.3]
].map((k) => ({ h: k[0], sc: C(k[1]), si: k[2], hs: C(k[3]), hg: C(k[4]), hi: k[5], top: C(k[6]), hor: C(k[7]), lum: k[8], lamp: k[9] }));
const QUAL = { // pixel ratio cap, shadow size, shadow every n frames, terrain, trees, rain
  high: { pr: 2, sh: 2048, every: 1, seg: 2.2, dens: 1 }, medium: { pr: 1.5, sh: 1024, every: 2, seg: 2.8, dens: 0.62 }, low: { pr: 1, sh: 0, every: 9, seg: 3.6, dens: 0.3 }
};
const lerp = THREE.MathUtils.lerp, tmp = new THREE.Vector3();

export function guessQuality() {
  const m = matchMedia('(pointer:coarse)').matches, mem = navigator.deviceMemory || 6, cores = navigator.hardwareConcurrency || 4;
  return mem <= 3 || cores <= 3 ? 'low' : m && (mem < 6 || cores < 8) ? 'medium' : 'high';
}

export async function createEngine(el, quality, base, onStep) {
  const TX = await loadMap(base, quality === 'low', onStep); layout();
  let Q = QUAL[quality] || QUAL.high, scaleDown = 1;
  const renderer = new THREE.WebGLRenderer({ antialias: quality !== 'low', powerPreference: 'high-performance', stencil: false });
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = Q.sh > 0; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  renderer.info.autoReset = true; renderer.sortObjects = true; el.appendChild(renderer.domElement);
  const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0xbcdcf0, 0.0036);
  const cam = new THREE.PerspectiveCamera(42, 1, 2, 3200);
  const ctl = new OrbitControls(cam, renderer.domElement);
  Object.assign(ctl, { enableDamping: true, dampingFactor: 0.08, minDistance: 14, maxDistance: 620, maxPolarAngle: 1.47, minPolarAngle: 0.12, rotateSpeed: 0.55, zoomSpeed: 0.8, panSpeed: 0.9, screenSpacePanning: false });

  const hemi = new THREE.HemisphereLight(0xffffff, 0x777777, 0.8), sun = new THREE.DirectionalLight(0xffffff, 1.4);
  sun.castShadow = Q.sh > 0; if (Q.sh) sun.shadow.mapSize.set(Q.sh, Q.sh);
  Object.assign(sun.shadow.camera, { near: 20, far: 760, left: -50, right: 50, top: 46, bottom: -46 }); sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.18; sun.target.position.set(0, 0, -8);
  scene.add(hemi, sun, sun.target);

  const sky = createSky(), rain = createRain(quality === 'low' ? 420 : 900);
  const village = buildVillage(scene), terrain = buildTerrain(TX, Q.seg), water = createWater(TX);
  scene.add(sky.mesh, ...terrain, water.mesh, rain.mesh);
  const flora = createFlora(scene, Q.dens);
  const life = createLife(scene, village.mats.misc, water, village.sea);
  { // far islands on the horizon
    const b = new Bag(), r = rng(4); for (const [x, z, s] of [[-1500, 900, 420], [-700, 1500, 500], [200, 1700, 520], [1100, 1500, 480], [-2000, 200, 380]]) for (let i = 0; i < 4; i++) { const g = new THREE.IcosahedronGeometry(1, 2); g.scale(s * (0.5 + r() * 0.6), 50 + r() * 110, s * 0.3); b.add(g, ID.clone().setPosition(x + (r() - 0.5) * s * 1.5, -8, z + (r() - 0.5) * 120), 0x5f7763); }
    const m = b.mesh(new THREE.MeshLambertMaterial({ vertexColors: true }), false, false); scene.add(m);
  }

  const cur = { ...WX.sunny, top: WX.sunny.top.clone(), hor: WX.sunny.hor.clone(), sh: WX.sunny.sh.clone(), dp: WX.sunny.dp.clone(), vel: new THREE.Vector3(0, -30, -4), dir: new THREE.Vector2(0.6, -0.6) };
  const L = { sc: C(0), hs: C(0), hg: C(0), top: C(0), hor: C(0), si: 1, hi: 1, lum: 1, lamp: 0 }, amber = C(0xffa23c), glass = C(0x2f404c), lum = C(0), dirV = new THREE.Vector3();
  let T = 0, phase = 0, flash = 0, nextBolt = 3, frame = 0, tween = null, W = 1, H = 1, onBolt = null, sinceSun = 9;

  function resize() {
    W = el.clientWidth || innerWidth; H = el.clientHeight || innerHeight;
    renderer.setPixelRatio(Math.max(0.7, Math.min(devicePixelRatio || 1, Q.pr) * scaleDown)); renderer.setSize(W, H);
    cam.aspect = W / H; cam.fov = W < H ? 56 : 42; cam.updateProjectionMatrix();
  }
  const HOME = () => (W < H ? { p: [42, 112, 104], t: [26, 0, -26] } : { p: [30, 66, 74], t: [10, 0, -34] });
  function home(snap) { out = false; const h = HOME(); go(new THREE.Vector3(...h.p), new THREE.Vector3(...h.t), snap ? 0 : 1.1); }
  function go(p, t, dur) { if (!dur) { cam.position.copy(p); ctl.target.copy(t); ctl.update(); tween = null; } else tween = { p0: cam.position.clone(), t0: ctl.target.clone(), p, t, k: 0, d: dur }; }
  let out = false;
  function lookOut() { // from the rooftops to the open sea, where the weather comes from
    out = !out; if (!out) return home(), out;
    go(new THREE.Vector3(6, W < H ? 62 : 50, -112), new THREE.Vector3(-22, 2, -4), 1.5); return out;
  }
  function focus(id, sheet) { // look at a building; leave room for the open panel
    const s = SITES[id]; if (!s) return; const portrait = W < H, a = s.ry + 0.25, R = portrait ? 25 : 23;
    const t = new THREE.Vector3(s.x, s.y + 1.4, s.z), dir = new THREE.Vector3(Math.sin(a), 0.72, Math.cos(a)).normalize();
    const p = t.clone().addScaledVector(dir, R);
    if (sheet) { if (portrait) { t.y -= 5.2; p.y -= 2; } else { const side = new THREE.Vector3(dir.z, 0, -dir.x).normalize().multiplyScalar(5); t.add(side); p.add(side); } }
    go(p, t, 0.9);
  }
  ctl.addEventListener('start', () => { tween = null; });

  /* picking */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let down = null, onPick = null;
  renderer.domElement.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY, performance.now()]; });
  renderer.domElement.addEventListener('pointerup', (e) => { if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 8 || performance.now() - down[2] > 500) return; ndc.set((e.clientX / W) * 2 - 1, 1 - (e.clientY / H) * 2); ray.setFromCamera(ndc, cam); const h = ray.intersectObjects(village.hit, false)[0]; onPick && onPick(h ? h.object.userData.id : null); });

  /* adaptive resolution: drops pixels before it ever drops frames */
  let acc = 0, cnt = 0, good = 0, drops = 0, before = 0, fixed = false;
  function adapt(ms) {
    if (ms > 200 || fixed) return; acc += ms; if (++cnt < 50) return; const avg = acc / cnt; acc = cnt = 0;
    if (drops >= 3 && avg > before * 0.93) { fixed = true; scaleDown = 1; resize(); return; }   // not pixel bound (e.g. battery saver at 30 fps): keep the picture sharp
    if (avg > 21 && scaleDown > 0.55) { if (!drops++) before = avg; scaleDown = Math.max(0.55, scaleDown * 0.86); good = 0; resize(); }
    else if (avg < 17.6 && scaleDown < 1 && ++good > 9) { good = 0; scaleDown = Math.min(1, scaleDown * 1.08); resize(); }
  }

  let half = 0; const sz = new THREE.Vector3();
  function shadowFit() { // shadow map follows the view: crisp up close, whole village from afar
    if (!Q.sh) return; const d = cam.position.distanceTo(ctl.target), want = d < 50 ? 48 : d < 95 ? 85 : d < 190 ? 140 : 215; if (want !== half) { half = want; const c = sun.shadow.camera; c.left = -want; c.right = want; c.top = want; c.bottom = -want; c.updateProjectionMatrix(); }
    sz.copy(ctl.target).sub(cam.position).setY(0).normalize().multiplyScalar(half * 0.35).add(ctl.target); const st = half / 16; sun.target.position.set(Math.round(sz.x / st) * st, 0, Math.round(sz.z / st) * st);
  }
  function light(hour, wx, dt, first) {
    const w = WX[wx], f = first ? 1 : 1 - Math.exp(-dt * 1.5);
    for (const k of ['wave', 'speed', 'foam', 'sway', 'rain', 'cover', 'cloud', 'fog', 'sun']) cur[k] += (w[k] - cur[k]) * f;
    for (const k of ['top', 'hor', 'sh', 'dp']) cur[k].lerp(w[k], f);
    cur.vel.lerp(tmp.set(...w.vel), f); cur.dir.x += (w.dir[0] - cur.dir.x) * f; cur.dir.y += (w.dir[1] - cur.dir.y) * f;
    let h = hour >= 24 ? hour - 24 : hour, i = 0; if (h < K[0].h) h += 24; while (i < K.length - 1 && K[i + 1].h <= h) i++;
    const a = K[i], b = K[(i + 1) % K.length], bh = i === K.length - 1 ? b.h + 24 : b.h, t = Math.min(1, Math.max(0, (h - a.h) / (bh - a.h)));
    for (const k of ['sc', 'hs', 'hg', 'top', 'hor']) L[k].copy(a[k]).lerp(b[k], t); for (const k of ['si', 'hi', 'lum', 'lamp']) L[k] = lerp(a[k], b[k], t);
    lum.setScalar(L.lum); const cv = cur.cover;
    const top = sky.U.uTop.value.copy(cur.top).multiplyScalar(L.lum).lerp(L.top, 1 - cv), hor = sky.U.uHor.value.copy(cur.hor).multiplyScalar(L.lum).lerp(L.hor, 1 - cv);
    const day = hour > 5.6 && hour < 20.9;
    if (day) { const q = (hour - 5.6) / 15.3, A = Math.PI * q; dirV.set(Math.cos(A) * 0.95, 0.16 + Math.sin(A) * 0.95, 0.42 + Math.sin(A) * 0.12); } else dirV.set(-0.45, 0.75, 0.42);
    dirV.normalize(); const edge = Math.min(1, Math.min(Math.abs(hour - 5.6), Math.abs(hour - 20.9)) / 0.45);
    shadowFit(); sun.position.copy(dirV).multiplyScalar(360).add(sun.target.position); sun.color.copy(L.sc); sun.intensity = L.si * cur.sun * (0.25 + 0.75 * edge) + flash * 1.4;
    hemi.color.copy(L.hs).lerp(hor, cv * 0.6); hemi.groundColor.copy(L.hg); hemi.intensity = L.hi * (0.78 + 0.22 * cur.sun) + flash * 0.5;
    scene.fog.color.copy(hor).lerp(top, 0.12); scene.fog.density = cur.fog;
    const u = water.U; u.uTime.value = T; u.uPhase.value = phase; u.uWaveHeight.value = cur.wave; u.uFoam.value = cur.foam; water.set(cur.wave, phase);
    const dim = lerp(L.lum, 1, 0.12); u.uShallow.value.copy(cur.sh).multiplyScalar(dim); u.uDeep.value.copy(cur.dp).multiplyScalar(dim); u.uLight.value = Math.min(1, dim * (0.55 + 0.45 * cur.sun));
    if (L.lum < 0.95) { u.uShallow.value.lerp(hor, 0.22 * (1 - L.lum)); u.uDeep.value.lerp(top, 0.3 * (1 - L.lum)); }
    u.uSunDir.value.copy(dirV); u.uSunColor.value.copy(L.sc); u.uSpec.value = cur.sun * cur.sun * (day ? 1 : 0.45) * edge; u.uSky.value.copy(top); u.uFogColor.value.copy(scene.fog.color); u.uFogDensity.value = cur.fog;
    const lamps = Math.min(1.3, Math.max(L.lamp, cv * 0.95 - 0.35)); u.uGlow.value = lamps * 0.9;
    const s = sky.U; s.uSunDir.value.copy(dirV); s.uSunColor.value.copy(L.sc); s.uSun.value = cur.sun * cur.sun * (day ? edge : 0.28); s.uCloud.value = cur.cloud; s.uCloudCol.value.copy(hor).lerp(L.sc, 0.45 * (1 - cv)).multiplyScalar(lerp(1.08, 0.8, cv)); s.uStars.value = Math.max(0, 1 - L.lum * 2.4) * (1 - cv); s.uTime.value = T; s.uFlash.value = flash;
    village.mats.glow.color.copy(glass).multiplyScalar(0.45 + 0.55 * L.lum).lerp(amber, Math.min(1, lamps));
    village.mats.halo.opacity = Math.min(0.85, lamps * 0.7); village.mats.disc.opacity = lamps * 0.5;
    wind.uSwayT.value = phase * 1.15; wind.uSway.value = cur.sway; wind.uDir.value.copy(cur.dir);
    const R = rain.U; rain.mesh.visible = cur.rain > 0.015; if (rain.mesh.visible) { R.uV.value.copy(cur.vel); R.uOff.value.addScaledVector(cur.vel, dt); const b = R.uOff.value; b.x %= 70; b.y %= 42; b.z %= 70; R.uO.value = cur.rain; R.uCam.value.copy(cam.position); R.uC.value.setRGB(0.86, 0.92, 1).multiplyScalar(0.45 + 0.55 * L.lum); }
  }

  /* v: view state from the game, see main.js */
  function update(dt, v, first) {
    T += dt; phase += dt * cur.speed; frame++;
    if (v.wx === 'storm') { nextBolt -= dt; if (nextBolt <= 0) { flash = 1; nextBolt = 4 + Math.random() * 7; onBolt && onBolt(); } }
    flash = flash > 0.01 ? flash * Math.exp(-dt * 7) + (flash > 0.35 && Math.random() < 0.12 ? 0.25 : 0) : 0;
    light(v.hour, v.wx, dt, first);
    life.update(dt, v, T); if (frame % 12 === 1) flora.update(cam);
    for (const id of ['konoba', 'bikes', 'workshop']) {
      const p = village.parts[id], b = v.biz[id]; p.annex.visible = b.lvl >= 3; p.tarp.visible = b.cond < 62;
      if (p.awning) { p.awning.visible = b.lvl > 0 && !b.stowed; const d = (100 - b.cond) / 100; p.awning.rotation.x = 0.26 + Math.sin(T * 9 + p.group.position.x) * 0.012 * cur.sway; p.awning.rotation.z = d * 0.2; }
      if (p.poles) p.poles.visible = b.lvl > 0;
    }
    if (tween) { tween.k = Math.min(1, tween.k + dt / tween.d); const e = 1 - Math.pow(1 - tween.k, 3); cam.position.lerpVectors(tween.p0, tween.p, e); ctl.target.lerpVectors(tween.t0, tween.t, e); if (tween.k >= 1) tween = null; }
    if (v.spin) { const a = dt * 0.02, x = cam.position.x - ctl.target.x, z = cam.position.z - ctl.target.z; const ang = Math.atan2(x, z); const s = ang > 1.0 ? -1 : ang < 0.15 ? 1 : (update.s || -1); update.s = s; cam.position.x = ctl.target.x + x * Math.cos(a * s) + z * Math.sin(a * s); cam.position.z = ctl.target.z - x * Math.sin(a * s) + z * Math.cos(a * s); }
    ctl.target.x = Math.max(-270, Math.min(140, ctl.target.x)); ctl.target.z = Math.max(-150, Math.min(110, ctl.target.z)); ctl.target.y = Math.max(-5, Math.min(12, ctl.target.y));
    ctl.update(); { const fl = Math.max(2.5, height(cam.position.x, cam.position.z) + 4); if (cam.position.y < fl) cam.position.y = fl; }
    if (Q.sh && frame % Q.every === 0) renderer.shadowMap.needsUpdate = true;
    void sinceSun;
  }
  function render() { renderer.render(scene, cam); }

  const pinPos = Object.fromEntries(Object.entries(SITES).map(([k, s]) => [k, new THREE.Vector3(s.x, s.y + (s.h + 5) * SC, s.z)]));
  function project(id, out) { tmp.copy(pinPos[id]).project(cam); out.x = (tmp.x * 0.5 + 0.5) * W; out.y = (0.5 - tmp.y * 0.5) * H; out.on = tmp.z < 1 && tmp.x > -1.1 && tmp.x < 1.1 && tmp.y > -1.1 && tmp.y < 1.15; return out; }

  resize(); addEventListener('resize', resize); home(true); renderer.compile(scene, cam);
  return { lookOut, update, render, resize, focus, home, project, adapt, renderer, scene, cam, ctl, set onPick(f) { onPick = f; }, set onBolt(f) { onBolt = f; }, get scale() { return scaleDown; }, cur };
}
