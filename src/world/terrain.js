/* The real bay: heights, ground and quay from baked map data (tools/map/bake.py).
   1 unit = 2 m. The camera looks south: +x is west, +z is the open sea to the north. */
import * as THREE from 'three';
import { unzlibSync } from 'fflate';
import { MAP } from './mapdata.js';
import { BOX, bayW, glsl, glslLand, isle, isleH, loadIsle } from './isledata.js';
export { MAP };

const FW = 720, FH = 680, NW = 460, NH = 230;
let far, near; export let trees;
const [fx, fz, fw, fh] = MAP.far, [nx, nz, nw, nh] = MAP.near;

export async function loadMap(base, low, onStep) {
  let n = 0; const tick = (v) => { onStep && onStep(++n / (low ? 13 : 19)); return v; }, max = low ? 2048 : 4096;
  const bin = fetch(base + 'world.json').then((r) => { if (!r.ok) throw new Error('map ' + r.status); return r.json(); }).then((j) => { const s = atob(j.data), a = new Uint8Array(s.length); for (let i = 0; i < a.length; i++) a[i] = s.charCodeAt(i); return a; }).then(tick);
  const tex = (f) => new Promise((ok, no) => { const im = new Image(); im.onload = () => (im.decode ? im.decode().catch(() => 0) : Promise.resolve()).then(() => ok(im)); im.onerror = () => no(new Error(f)); im.src = base + f; }).then((im) => {
    let src = im; if (im.width > max) { src = document.createElement('canvas'); src.width = max; src.height = Math.round(im.height * max / im.width); src.getContext('2d').drawImage(im, 0, 0, src.width, src.height); }
    const t = new THREE.Texture(src); t.flipY = false; t.needsUpdate = true; t.anisotropy = low ? 2 : 8; return tick(t); });
  const srgb = (t) => { t.colorSpace = THREE.SRGBColorSpace; return t; };
  const mat = {}, names = ['stone', 'ruin', 'plaster', 'brick', 'roof', 'quay'], mats = Promise.all(names.flatMap((k) => (low ? [k] : [k, k + '_n'])).map((k) => tex('mat/' + k + '.webp').then((t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.flipY = false; if (!k.endsWith('_n')) t.colorSpace = THREE.SRGBColorSpace; mat[k] = t; })));
  const [b, tf, tn, leaf, dn, df] = await Promise.all([bin, tex('far.webp').then(srgb), tex('near.webp').then(srgb), tex('leaf.webp'), tex('depth.png'), tex('depthfar.png'), loadIsle(base, low).then(tick)]); await mats;
  const raw = unzlibSync(b), u = new Uint16Array(raw.buffer, raw.byteOffset, raw.byteLength >> 1); let o = 0;
  const un = (w, h) => { const a = new Float32Array(w * h); for (let j = 0; j < h; j++) { let v = 0; for (let i = 0; i < w; i++) { v = (v + u[o++]) & 65535; a[j * w + i] = (v / 10 - 40) / 2; } } return a; };
  far = un(FW, FH); near = un(NW, NH); trees = u.slice(o); leaf.wrapS = leaf.wrapT = THREE.RepeatWrapping; dn.anisotropy = df.anisotropy = 1; for (const t of [dn, df]) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; }
  return { far: tf, near: tn, leaf, depth: dn, depthFar: df, mat };
}
function bil(a, w, h, x, y) { x = Math.max(0, Math.min(w - 1.001, x)); y = Math.max(0, Math.min(h - 1.001, y)); const i = x | 0, j = y | 0, f = x - i, g = y - j, k = j * w + i; return (a[k] * (1 - f) + a[k + 1] * f) * (1 - g) + (a[k + w] * (1 - f) + a[k + w + 1] * f) * g; }
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export function height(x, z) {
  if (bayW(x, z) <= 0) return isleH(x, z);
  const f = bil(far, FW, FH, (x - fx) / fw * FW - 0.5, (z - fz) / fh * FH - 0.5), d = Math.min(x - nx, nx + nw - x, z - nz, nz + nh - z);
  const h = d <= 0 ? f : f + (bil(near, NW, NH, (x - nx) / nw * NW - 0.5, (z - nz) / nh * NH - 0.5) - f) * ss(0, 10, d);
  const w = bayW(x, z); return w >= 1 ? h : isleH(x, z) * (1 - w) + h * w;
}

export const ground = { uWin: { value: 0 }, uWet: { value: 0 }, uSkyC: { value: new THREE.Color(0x9fb6c6) } };
/* ground material: near and far aerial texture by world position, canopy detail in the distance */
export function groundMat(T, pave, wide) {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, ground, { tF: { value: T.far }, tN: { value: T.near }, tL: { value: T.leaf }, rF: { value: new THREE.Vector4(...MAP.far) }, rN: { value: new THREE.Vector4(...MAP.near) }, iA: isle.tA, iB: isle.tB });
    s.vertexShader = 'varying vec3 vW;\n' + s.vertexShader.replace('#include <project_vertex>', 'vW=(modelMatrix*vec4(transformed,1.)).xyz;\n#include <project_vertex>');
    s.fragmentShader = 'varying vec3 vW; uniform sampler2D tF,tN,tL; uniform float uWin,uWet; uniform vec3 uSkyC; float h2(vec2 p){ p=fract(p*vec2(.1031,.103)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); } uniform vec4 rF,rN;\n' + glsl() + glslLand(MAP.far) + '\n' + s.fragmentShader.replace('#include <map_fragment>', `
      vec2 a=(vW.xz-rF.xy)/rF.zw, b=(vW.xz-rN.xy)/rN.zw; float dv=length(vW-cameraPosition); ${wide ? `if(vW.x>${BOX[0] + 14}.&&vW.x<${BOX[2] - 14}.&&vW.z>${BOX[1] + 14}.&&vW.z<${BOX[3] - 14}.) discard; vec3 g=isleCol(tF,vW.xz,vW.y,dv);` : `float bw=${pave ? '1.' : 'bayW(vW.xz)'}; vec3 g=vec3(0.); if(bw>0.) g=texture2D(tF,a).rgb; if(bw<1.) g=mix(isleCol(tF,vW.xz,vW.y,dv),g,bw);`}
      float fo=smoothstep(-.002,.022,g.g-g.r); float d=texture2D(tL,vW.xz*.033).r*1.42; g*=mix(1.,d*d,fo*.75*(1.-smoothstep(500.,1600.,dv)*.8));
      vec2 q=min(b,1.-b); float k=smoothstep(0.,.03,min(q.x*2.,q.y)); if(k>0.) g=mix(g,texture2D(tN,b).rgb,k);
      g=max(vec3(0.),mix(vec3(dot(g,vec3(.3,.59,.11))),g,1.12)); g*=mix(1.,.86,fo); ${pave ? `
      { vec2 s=mat2(.83,.56,-.56,.83)*vW.xz*vec2(1.15,1.75); float row=floor(s.y); s.x+=h2(vec2(row,3.))*2.; vec2 id=vec2(floor(s.x),row), fq=fract(s); float gr=smoothstep(.0,.035,min(min(fq.x,1.-fq.x)*.9,min(fq.y,1.-fq.y)*.6)), near=1.-smoothstep(45.,120.,dv);
        float grey=dot(g,vec3(.33)); g=mix(g,mix(vec3(grey),g,.55)*(.86+.26*h2(id))*mix(.62,1.,gr)*(.95+.1*h2(floor(vW.xz*14.))),near); }` : ''}
      g=mix(g,dot(g,vec3(.33))*mix(vec3(1.02,.96,.84),vec3(.98,.96,.90),fo),uWin*.42);
      float fr=pow(1.-clamp(normalize(cameraPosition-vW).y,0.,1.),3.), pud=smoothstep(.42,.62,h2(floor(vW.xz*.5))*.3+.5*sin(vW.x*.9+sin(vW.z*.7)*1.4)*sin(vW.z*.8)+.35); g*=1.-uWet*.46; g+=uSkyC*uWet*(.05+.42*fr)*(.35+.65*pud)*step(vW.y,1.6);
      diffuseColor.rgb*=g;`);
    if (wide) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', '{ vec2 q=texture2D(iA,iuv(vW.xz)).xy*2.-1.; q*=1.25; normal=normalize((viewMatrix*vec4(q.x,sqrt(max(.05,1.-dot(q,q))),q.y,0.)).xyz); }');
  };
  m.customProgramCacheKey = () => 'ground' + (pave ? 'q' : wide ? 'w' : ''); return m;
}
function axis(a, b, lo, hi, st) { // dense between a and b, growing outward
  const r = []; for (let x = a; x <= b; x += st) r.push(x); let x = r[r.length - 1], s = st; while (x < hi) { s = Math.min(15, s * 1.07); x = Math.min(hi, x + s); r.push(x); }
  const l = []; x = a; s = st; while (x > lo) { s = Math.min(15, s * 1.07); x = Math.max(lo, x - s); l.unshift(x); } return l.concat(r);
}
export function buildTerrain(T, st) {
  const X = axis(-262, 96, BOX[0], BOX[2], st), Z = axis(-108, 48, BOX[1], BOX[3], st), w = X.length, h = Z.length, P = new Float32Array(w * h * 3), idx = [];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = (j * w + i) * 3; P[k] = X[i]; P[k + 1] = height(X[i], Z[j]); P[k + 2] = Z[j]; }
  for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) { const a = j * w + i, b = a + 1, c = a + w, d = c + 1; if (Math.max(P[a * 3 + 1], P[b * 3 + 1], P[c * 3 + 1], P[d * 3 + 1]) < -5) continue; if ((i + j) & 1) idx.push(a, c, b, b, c, d); else idx.push(a, c, d, a, d, b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(idx), 1)); g.computeVertexNormals();
  const mat = groundMat(T), m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.castShadow = false; m.matrixAutoUpdate = false;
  // quay and piers: exact outline, flat top
  const q = MAP.quay, qp = new Float32Array(q.length / 2 * 3), qn = new Float32Array(qp.length); for (let i = 0; i < q.length / 2; i++) { qp[i * 3] = q[i * 2]; qp[i * 3 + 1] = QUAY_Y; qp[i * 3 + 2] = q[i * 2 + 1]; qn[i * 3 + 1] = 1; }
  for (let i = 0; i < qp.length; i += 9) { const c = (qp[i + 5] - qp[i + 2]) * (qp[i + 6] - qp[i]) - (qp[i + 3] - qp[i]) * (qp[i + 8] - qp[i + 2]); if (c < 0) for (let k = 0; k < 3; k++) { const t = qp[i + 3 + k]; qp[i + 3 + k] = qp[i + 6 + k]; qp[i + 6 + k] = t; } }
  const qg = new THREE.BufferGeometry(); qg.setAttribute('position', new THREE.BufferAttribute(qp, 3)); qg.setAttribute('normal', new THREE.BufferAttribute(qn, 3)); const quay = new THREE.Mesh(qg, groundMat(T, true)); quay.receiveShadow = true; quay.matrixAutoUpdate = false;
  return [m, quay];
}
export const QUAY_Y = 0.46, SC = 0.64, PARK = 1.75, prosto = () => true;   // SC: detail scale, a storey is about 3.5 m; PARK: parked cars, distance from the middle of the street
export const groundAt = (x, z) => Math.max(QUAY_Y, height(x, z));
