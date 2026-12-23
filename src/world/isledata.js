/* The whole island around the bay: real heights, coast, land use and roads (tools/map/otok.py).
   Island metres (x east, z south) turn into bay units by half a turn: x = (1108.5 - X) / 2, z = (-1296.85 - Z) / 2. */
import * as THREE from 'three';
import { unzlibSync } from 'fflate';

const OX = 1108.5, OZ = -1296.85;
export const bx = (X) => (OX - X) / 2, bz = (Z) => (OZ - Z) / 2;
/* inside this frame the hand-made bay is used; it melts into the real island over the next BL units */
export const CORE = [-420, -190, 230, 170], BL = 170;
export const BOX = [-640, -420, 460, 520];   // the detailed bay mesh; the island mesh takes over outside
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const bayW = (x, z) => 1 - ss(0, BL, Math.max(CORE[0] - x, x - CORE[2], CORE[1] - z, z - CORE[3]));

export const isle = { H: null, g: null, land: null, far: null, c: null, roads: [], houses: [], samo: [], tA: { value: null }, tB: { value: null } };
export async function loadIsle(base, low) {
  const r = await fetch(base + 'otok.json'); if (!r.ok) throw new Error('map ' + r.status); const j = await r.json();
  const s = atob(j.data), b = new Uint8Array(s.length); for (let i = 0; i < b.length; i++) b[i] = s.charCodeAt(i); const raw = unzlibSync(b);
  const [, , gs, w, h] = isle.g = j.g, [, , , cw, ch] = isle.c = j.c, n = w * h; let o = 0;
  const planes = (W, Hh, k) => { const m = W * Hh, a = new Float32Array(m); for (let y = 0, i = 0; y < Hh; y++) { let v = 0; for (let x = 0; x < W; x++, i++) { v = (v + raw[o + i] + (raw[o + m + i] << 8)) & 65535; a[i] = (v / k - 40) / 2; } } o += m * 2; return a; };
  const H = isle.H = planes(w, h, 5), L = isle.land = new Uint8Array(n); for (let y = 0, i = 0; y < h; y++) { let v = 0; for (let x = 0; x < w; x++, i++) { v = (v + raw[o + i]) & 255; L[i] = v; } } o += n;
  isle.far = planes(cw, ch, 1); isle.roads = j.roads; isle.houses = j.houses; isle.samo = j.samo; isle.velike = j.velike;
  /* A: slope of the land and depth of the sea; B: maquis, rock, fields, settlement */
  const A = new Uint8Array(n * 4), B = new Uint8Array(n * 4), q = gs;
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
    const v = H[i], k = i * 4; if (v < -1) { A[k] = A[k + 1] = 128; A[k + 2] = Math.min(255, -v * 25.5); A[k + 3] = 0; continue; }
    const gx = (H[x < w - 1 ? i + 1 : i] - H[x ? i - 1 : i]) / q, gz = (H[y < h - 1 ? i + w : i] - H[y ? i - w : i]) / q, l = 1 / Math.hypot(gx, 1, gz);   // over two cells of gs metres = gs units
    A[k] = 128 + gx * l * 127; A[k + 1] = 128 + gz * l * 127; A[k + 2] = v < 0 ? -v * 25.5 : 0; A[k + 3] = Math.min(255, Math.max(0, v));
    const c = L[i]; B[k] = c === 1 || c === 2 ? 255 : 0; B[k + 1] = c === 2 || c === 6 ? 255 : 0; B[k + 2] = c === 3 || c === 4 ? 255 : 0; B[k + 3] = c === 5 ? 255 : 0;
  }
  const tx = (d) => { const t = new THREE.DataTexture(d, w, h, THREE.RGBAFormat); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = low ? 2 : 8; t.needsUpdate = true; return t; };
  isle.tA.value = tx(A); isle.tB.value = tx(B);
}
function bil(a, w, h, x, y) { const i = Math.floor(x), j = Math.floor(y); if (i < 0 || j < 0 || i >= w - 1 || j >= h - 1) return -15; const f = x - i, g = y - j, k = j * w + i; return (a[k] * (1 - f) + a[k + 1] * f) * (1 - g) + (a[k + w] * (1 - f) + a[k + w + 1] * f) * g; }
export const isleH = (x, z) => { const [X0, Z0, s, w, h] = isle.g; return bil(isle.H, w, h, (OX - 2 * x - X0) / s - 0.5, (OZ - 2 * z - Z0) / s - 0.5); };
export const farH = (x, z) => { const [X0, Z0, s, w, h] = isle.c; return bil(isle.far, w, h, (OX - 2 * x - X0) / s - 0.5, (OZ - 2 * z - Z0) / s - 0.5); };
export const landAt = (x, z) => { const [X0, Z0, s, w, h] = isle.g, i = Math.floor((OX - 2 * x - X0) / s), j = Math.floor((OZ - 2 * z - Z0) / s); return i < 0 || j < 0 || i >= w || j >= h ? 0 : isle.land[j * w + i]; };

const f = (v) => v.toFixed(3);
export const glsl = () => { const [X0, Z0, s, w, h] = isle.g; return `
  uniform sampler2D iA,iB;
  vec2 iuv(vec2 p){ return vec2((${f(OX - X0)}-2.*p.x)/${f(s * w)},(${f(OZ - Z0)}-2.*p.y)/${f(s * h)}); }
  float bayW(vec2 p){ vec2 d=max(vec2(${f(CORE[0])},${f(CORE[1])})-p,p-vec2(${f(CORE[2])},${f(CORE[3])})); return 1.-smoothstep(0.,${f(BL)},max(d.x,d.y)); }`; };
/* the island seen from above: the same pines, maquis and karst as in the bay, spread by the real land use */
export const glslLand = (fr) => `
  float ih(vec2 p){ p=fract(p*vec2(.1031,.103)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); }
  float ivn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(ih(i),ih(i+vec2(1,0)),f.x),mix(ih(i+vec2(0,1)),ih(i+vec2(1,1)),f.x),f.y); }
  vec3 itile(sampler2D t,vec2 p){ vec2 m=abs(fract(p/vec2(940.,1560.))*2.-1.)*vec2(466.,776.)+vec2(-1292.,-900.); return texture2D(t,(m-vec2(${f(fr[0])},${f(fr[1])}))/vec2(${f(fr[2])},${f(fr[3])})).rgb; }
  vec3 isleCol(sampler2D t,vec2 p,float y,float dv){
    vec2 u=iuv(p)+(vec2(ivn(p*.11),ivn(p*.11+37.))-.5)*vec2(.0009,.0024); vec4 k=texture2D(iB,u); vec2 sl=texture2D(iA,iuv(p)).xy*2.-1.; float slope=length(sl);
    float n1=ivn(p*.0105),n2=ivn(p*.0032+9.),n3=ivn(p*.055+3.); vec3 a=mix(itile(t,p),itile(t,mat2(.62,.785,-.785,.62)*p*.83+211.),smoothstep(.35,.65,n1));
    float d=clamp(dot(a,vec3(.3,.59,.11))*11.,.45,1.9); vec3 c=mix(a,vec3(.040,.073,.022)*d,smoothstep(250.,1500.,dv)*.7)*mix(.74,1.12,n2);
    vec3 mq=mix(vec3(.098,.110,.046),vec3(.150,.146,.080),n3)*mix(d,1.,.25); c=mix(c,mq,k.r*.62*smoothstep(.12,.55,n1*.6+n3*.4+.12));
    float ro=clamp(k.g+smoothstep(.40,.62,slope+(n3-.5)*.25)*.55+smoothstep(.86,.97,n1*.55+n3*.45+k.r*.22)*.5,0.,1.); c=mix(c,vec3(.36,.345,.295)*mix(.75,1.15,d*.6),ro*.8);
    float rows=.5+.5*sin(dot(p,vec2(.8,.6))*1.5); rows=mix(rows,.5,smoothstep(120.,420.,dv)); vec3 pole=mix(vec3(.215,.205,.085),vec3(.120,.150,.050),smoothstep(.3,.7,ivn(p*.034+17.)))*(.72+.5*rows)*(.8+.35*n3); c=mix(c,pole,k.b*.92);
    c=mix(c,vec3(.27,.235,.165)*(.75+.5*n3),k.a*.6);
    c=mix(vec3(.43,.41,.355)*(.7+.5*n3),c,smoothstep(.25,1.3+n3*1.1,y)); return mix(vec3(.32,.30,.22),c,smoothstep(-.5,.1,y)); }`;
