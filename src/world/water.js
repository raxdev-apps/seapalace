/* The sea. Four large waves move the mesh, six shape the light, two baked ripple maps add the sparkle.
   The bed is the real baked sea floor, seen through water that absorbs red first, as in clear coastal water.
   Everything here is in linear light; tone mapping comes last. */
import * as THREE from 'three';
import { MAP, height } from './terrain.js';
import { glsl, isle } from './isledata.js';
import { rng } from './geo.js';
import { AREA } from './ripples.js';

const v4 = (a) => `vec4(${a.map((v) => v.toFixed(3)).join(',')})`;
/* length in units (1 = 2 m) and travel direction; real deep-water speed. Only the amplitudes change with weather. */
const W = [[52, -0.10, -1], [33, 0.28, -0.96], [20, -0.38, -0.92], [13, 0.62, -0.78], [8, -0.72, -0.69], [5.2, 0.12, -0.99]].map(([l, x, z]) => { const n = Math.hypot(x, z), k = 2 * Math.PI / l; return { kx: x / n * k, kz: z / n * k, w: Math.sqrt(9.81 / 2 * k) }; });
export const SEA = { // six amplitudes, foam, ripple strength, wind drift
  sunny: { a: [0.03, 0.04, 0.05, 0.05, 0.035, 0.022], foam: 0.0, rip: 0.42 },
  jugo: { a: [0.62, 0.42, 0.18, 0.08, 0.05, 0.03], foam: 0.34, rip: 0.62 },
  bura: { a: [0.08, 0.16, 0.34, 0.30, 0.18, 0.09], foam: 1.0, rip: 1.0 },
  storm: { a: [1.05, 0.78, 0.5, 0.28, 0.15, 0.08], foam: 1.15, rip: 0.95 }
};
const COMMON = () => glsl() + `
  uniform float uA[6], uP[6];
  const vec2 K[6]=vec2[6](${W.map((w) => `vec2(${w.kx.toFixed(5)},${w.kz.toFixed(5)})`).join(',')});
  uniform sampler2D uDepth,uDepthF;
  float metres(vec2 p){ float bw=bayW(p), di=texture2D(iA,iuv(p)).b*20.; if(bw<=0.) return di; vec4 a=${v4(MAP.shore)}, b=${v4(MAP.far)}; vec2 u=(p-a.xy)/a.zw, f=(p-b.xy)/b.zw; vec2 e=min(u,1.-u), g=min(f,1.-f);
    float d=mix(20.,texture2D(uDepthF,f).r*20.,smoothstep(0.,.04,min(g.x,g.y))); return mix(di,mix(d,texture2D(uDepth,u).r*20.,smoothstep(0.,.02,min(e.x,e.y))),bw); }
  float open(vec2 p){ return .30+.70*smoothstep(-30.,170.,p.y-p.x*.25); }   // the inner bay is sheltered
  float shoal(float d){ return smoothstep(.1,4.5,d); }`;

/* tileable ripple normals (rg), height (b) and foam cells (a) */
export function rippleTexture(n, q0) {
  const r = rng(91), H = new Float32Array(n * n), waves = []; for (let i = 0; i < 46; i++) { const a = i * 2.39996 + r() * 0.5, f = 5 + Math.pow(r(), 1.3) * 25, x = Math.round(Math.cos(a) * f), y = Math.round(Math.sin(a) * f); if (x || y) waves.push([x, y, r() * 6.283, 1 / Math.pow(Math.hypot(x, y), 1.3)]); }
  const S = Float32Array.from({ length: n }, (_, i) => Math.sin(i / n * 6.283185)); const at = (i) => S[((i % n) + n) % n];
  for (const [x, y, p, a] of waves) { const o = Math.round(p / 6.283 * n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) H[j * n + i] += at(i * x + j * y + o) * a; }
  const pts = Array.from({ length: 150 }, () => [r() * n, r() * n]), g = 16, cs = n / g, cell = Array.from({ length: g * g }, () => []); pts.forEach((p) => cell[((p[1] / cs) | 0) * g + ((p[0] / cs) | 0)].push(p));
  const d = new Uint8Array(n * n * 4), w = (i) => (i + n) % n; let mx = 0, rm = 0; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) rm += (H[j * n + w(i + 1)] - H[j * n + w(i - 1)]) ** 2; const ks = 34 / (Math.sqrt(rm / n / n) * n / 256);   // same roughness whatever the wave mix
  for (const v of H) mx = Math.max(mx, Math.abs(v));
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const k = (j * n + i) * 4, dx = (H[j * n + w(i + 1)] - H[j * n + w(i - 1)]) * n / 256, dy = (H[w(j + 1) * n + i] - H[w(j - 1) * n + i]) * n / 256; let m1 = 1e9, m2 = 1e9; const ci = (i / cs) | 0, cj = (j / cs) | 0;
    for (let v = -2; v <= 2; v++) for (let u = -2; u <= 2; u++) for (const p of cell[((cj + v + g) % g) * g + ((ci + u + g) % g)]) { let x = Math.abs(p[0] - i), y = Math.abs(p[1] - j); if (x > n / 2) x = n - x; if (y > n / 2) y = n - y; const q = Math.hypot(x, y); if (q < m1) { m2 = m1; m1 = q; } else if (q < m2) m2 = q; }
    d[k] = Math.max(0, Math.min(255, 128 - dx * ks)); d[k + 1] = Math.max(0, Math.min(255, 128 - dy * ks)); d[k + 2] = 128 + H[j * n + i] / mx * 127; d[k + 3] = 255 * Math.max(0, 1 - Math.min(1, (Math.min(m2, 1e3) - m1) / (n * 0.05)));
  }
  const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = q0 ? 4 : 12; t.needsUpdate = true; return t;
}

export function createWater(T, q) {
  const amp = SEA.sunny.a.slice(), phase = W.map(() => 0), rip = rippleTexture(q === 'low' ? 128 : 384, q === 'low'), black = new THREE.DataTexture(new Uint8Array(4), 1, 1); black.needsUpdate = true;
  const U = {
    uA: { value: amp }, uP: { value: phase }, uTime: { value: 0 }, uFoam: { value: 0 }, uRip: { value: 0.4 }, uWind: { value: new THREE.Vector2(-0.7, -0.7) }, uGlow: { value: 0 },
    uSunDir: { value: new THREE.Vector3(0.5, 0.7, 0.4) }, uSun: { value: new THREE.Color(1, 1, 1) }, uAmb: { value: new THREE.Color(1, 1, 1) }, uMurk: { value: 0 },
    uTop: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uFogColor: { value: new THREE.Color() }, uFogDensity: { value: 0.0006 },
    uFar: { value: 1 }, iA: isle.tA, iB: isle.tB, uDepth: { value: T.depth }, uDepthF: { value: T.depthFar }, tN: { value: T.near }, tF: { value: T.far }, tR: { value: rip }, tM: { value: black }, uMir: { value: 0 }, tW: { value: black }, uWk: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) }
  };
  const mat = new THREE.ShaderMaterial({
    uniforms: U, transparent: true, defines: q === 'low' ? { LOW: 1 } : {},
    vertexShader: `${COMMON()} varying vec3 vP; varying float vC;
      void main(){ vec4 w=modelMatrix*vec4(position,1.); float d=metres(w.xz), s=open(w.xz)*shoal(d)*(1.-smoothstep(300.,800.,length(w.xz-cameraPosition.xz)))*(1.-smoothstep(500.,900.,length(w.xz-vec2(-60.,40.)))), y=0., m=.0001;
        for(int i=0;i<4;i++){ float f=dot(K[i],w.xz)-uP[i], c=cos(f); y+=uA[i]*(c+uA[i]*length(K[i])*.5*cos(2.*f)); m+=uA[i]; }
        vC=y/m; w.y+=y*s; vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `${COMMON()}
      uniform float uTime,uFoam,uRip,uGlow,uFogDensity,uMurk,uMir; uniform vec2 uWind,uRes; uniform vec3 uSunDir,uSun,uAmb,uTop,uHor,uFogColor; uniform sampler2D tN,tF,tR,tM,tW; uniform float uWk,uFar;
      varying vec3 vP; varying float vC;
      vec3 bedAt(vec2 p){ vec4 a=${v4(MAP.near)}, b=${v4(MAP.far)}; vec2 u=(p-a.xy)/a.zw; vec2 e=min(u,1.-u); float k=smoothstep(0.,.03,min(e.x*2.,e.y));
        float bw=bayW(p); vec3 c=vec3(0.); if(bw>0.) c=texture2D(tF,(p-b.xy)/b.zw).rgb; if(bw<1.) c=mix(mix(vec3(.50,.47,.34),vec3(.085,.130,.095),smoothstep(.44,.56,texture2D(tR,p*.0041).b*.5+texture2D(tR,p*.0137).b*.5)),c,bw); return k>0.?mix(c,texture2D(tN,u).rgb,k):c; }
      vec3 skyAt(vec3 r){ return mix(uHor,uTop,pow(smoothstep(0.,.55,max(r.y,0.)),.7)); }
      void main(){
        vec2 p=vP.xz; vec3 V=cameraPosition-vP; float dist=length(V); V/=dist;
        float depth=max(0.,metres(p)+vP.y*1.2), s=open(p)*shoal(depth);

        // slope of the surface
        vec2 g=vec2(0.); for(int i=0;i<6;i++){ float f=dot(K[i],p)-uP[i]; float fa=1.-smoothstep(90.,520.,dist*(1.+float(i)*.35)); g-=K[i]*uA[i]*sin(f)*fa; } g*=s;
        vec2 w=uWind*uTime; vec2 wb=vec2(sin(p.y*.021+p.x*.007),sin(p.x*.017-p.y*.011))*7.+vec2(sin(p.y*.061+1.7),sin(p.x*.053+.6))*2.2; float mk=smoothstep(.35,.65,texture2D(tR,p*.0047+.31).b);   // bent and cross-faded, so the pattern never lines up
        vec4 r1=mix(texture2D(tR,(p+wb)*.037+w*.011),texture2D(tR,mat2(.31,.95,-.95,.31)*(p-wb)*.052+w*.013+.37),mk), r2=mix(texture2D(tR,mat2(.80,.60,-.60,.80)*(p+wb*.6)*.107+w*.021),texture2D(tR,mat2(-.47,.88,-.88,-.47)*(p-wb*.4)*.083+w*.017+.61),1.-mk), r3=texture2D(tR,mat2(.92,-.39,.39,.92)*p*.0173-w*.004);
        float far=1.-smoothstep(200.,1100.,dist); vec2 rp=((r1.xy-.502)*.85+(r2.xy-.502)*.5+(r3.xy-.502)*.5)*uRip*(.45+.55*open(p))*mix(.18,1.,far*far)*mix(1.,.62,smoothstep(50.,150.,dist));
        // gusts: darker, rougher patches drifting with the wind
        float gust=texture2D(tR,p*.0031+w*.0016).b*.65+texture2D(tR,p*.0083-w*.002).b*.35; rp*=.55+gust*.95;
        // up close the surface breaks into small, round wavelets
        float cl=1.-smoothstep(10.,58.,dist); if(cl>0.){ vec4 r4=texture2D(tR,mat2(.6,.8,-.8,.6)*p*.263+w*.034), r5=texture2D(tR,p*.41-w*.027); vec4 r6=texture2D(tR,mat2(.28,.96,-.96,.28)*p*.93+w*.06); float c2=1.-smoothstep(6.,34.,dist); rp+=((r4.xy-.502)*.72+(r5.xy-.502)*.60+(r6.xy-.502)*.55*c2)*uRip*cl*(.65+.35*open(p)); }
        // waves made by boats, swimmers and splashes
        vec4 wk=vec4(0.); vec2 wu=(p-vec2(${AREA[0].toFixed(1)},${AREA[1].toFixed(1)}))/vec2(${AREA[2].toFixed(1)},${AREA[3].toFixed(1)}); if(uWk>0.&&wu.x>0.&&wu.x<1.&&wu.y>0.&&wu.y<1.){ wk=texture2D(tW,wu); vec2 wo=vec2(uWk,uWk*${(AREA[2] / AREA[3]).toFixed(4)}); float gx=texture2D(tW,wu+vec2(wo.x,0.)).r-texture2D(tW,wu-vec2(wo.x,0.)).r, gz=texture2D(tW,wu+vec2(0.,wo.y)).r-texture2D(tW,wu-vec2(0.,wo.y)).r; vec2 wg=vec2(gx,gz)*.86; g+=wg/(1.+length(wg)*1.6); }
        vec3 n=normalize(vec3(-g.x-rp.x,1.,-g.y-rp.y));
        float nv=max(dot(n,V),.02), F=.02+.98*pow(1.-nv,5.), Fm=.02+.98*pow(1.-max(V.y,.02),5.); F=min(mix(F,Fm*.8,.38),.66);   // many tiny facets blur the mirror: softer light and dark

        // light through the water: the bed fades to blue with depth
        vec2 q=p-V.xz/max(V.y,.25)*min(depth,8.)*.18+n.xz*min(depth,4.)*.55;
        vec3 bed=bedAt(q); bed=mix(bed,vec3(.46,.44,.33),.42); float path=depth*(1.+.55/max(V.y,.35));
        vec3 sig=mix(vec3(.36,.066,.046),vec3(.36,.13,.15),uMurk);
        #ifndef LOW
        float ca=min(texture2D(tR,q*.092+uTime*vec2(.012,.009)).b,texture2D(tR,q*.079-uTime*vec2(.010,.013)).b); ca=pow(smoothstep(.30,.62,ca),2.)*exp(-depth*.24)*smoothstep(.15,1.,depth);
        bed*=1.+ca*1.7*uSunDir.y*min(1.,uSun.g);
        #endif
        vec3 light=uSun*max(uSunDir.y,.05)*.62+uAmb;
        vec3 scat=mix(mix(vec3(.004,.128,.140),vec3(.002,.056,.112),smoothstep(3.,17.,depth)),vec3(.020,.052,.060),uMurk);
        vec3 col=bed*light*exp(-sig*path)*.78+scat*light*(1.-exp(-(sig+vec3(.02,.035,.03))*path*.85));
        // sun glowing through thin crests
        col+=vec3(.01,.11,.095)*uSun*pow(max(dot(V,-uSunDir),0.)*.5+.5,3.)*max(0.,vC)*min(1.,uA[1]*3.+uA[2])*s*.6;

        // sky, mirrored village, sun path
        vec3 R=reflect(-V,n); R.y=abs(R.y); vec3 refl=skyAt(R)*mix(mix(vec3(.62,.86,1.),vec3(.30,.62,.86),smoothstep(.25,.75,V.y)),vec3(1.),uMurk);
        if(uMir>0.){ vec2 uv=gl_FragCoord.xy/uRes; uv.y=1.-uv.y; vec4 m=texture2D(tM,uv+n.xz*vec2(.055,.13)*(1.+25./(dist+12.))); refl=mix(refl,m.rgb,m.a*uMir); }
        col=mix(col,refl,F);
        vec3 H=normalize(uSunDir+V); float nh=max(dot(n,H),0.), a=mix(.0016,.010,smoothstep(40.,700.,dist))+uRip*.0022, dn=nh*nh*(a-1.)+1.;
        col+=uSun*min(26.,a/(3.1416*dn*dn))*mix(1.,.34,smoothstep(.35,.8,V.y))*(.02+.98*pow(1.-max(dot(H,V),0.),5.))*step(0.,uSunDir.y)*.9;

        // air in the wake turns the water turquoise before the foam is gone
        float air=smoothstep(.02,.7,wk.b); col=mix(col,vec3(.075,.33,.36)*light,air*.42);
        // foam: broken crests, wind streaks, wash along rocks and quay
        float fo=0., cell=texture2D(tR,p*.055+w*.006+n.xz*.05).a, fine=texture2D(tR,p*.21-w*.01).b;
        if(uFoam>.01){ float patchy=smoothstep(.42,.72,gust*.6+r1.b*.4); float cr=smoothstep(.45,1.05,vC+(r1.b-.5)*1.1+uFoam*.12); fo=cr*patchy*smoothstep(.25,.85,cell*.55+fine*.65)*uFoam*open(p)*shoal(depth)*1.5;
          vec2 sd=normalize(uWind), st=vec2(dot(p,sd)*.012,dot(p,vec2(-sd.y,sd.x))*.17); float sk=texture2D(tR,st*vec2(.55,.62)+vec2(uTime*.013,0.)).b*.6+texture2D(tR,st*vec2(1.3,1.7)+vec2(uTime*.03,.3)).b*.4; fo+=smoothstep(.54,.80,sk)*(.35+.65*patchy)*(.5+.5*fine)*smoothstep(.55,1.,uFoam)*.34*open(p); }
        // the sea breathing on the shore: a run-up line and one or two soft folds behind it
        float sway=texture2D(tR,p*.012).b*7., run=.09+(.11+.16*uA[0]+.25*uA[1]+.3*uA[2])*(.5+.5*sin(uTime*.62+sway)), lace=smoothstep(.20,.72,cell*.55+fine*.55);
        float edge=(1.-smoothstep(run*.55,run+.10,depth))*(.55+.45*lace), fold=fract(depth*.62+uTime*.085+sway*.12), ridge=smoothstep(.36,.5,fold)*(1.-smoothstep(.5,.62,fold))*smoothstep(.12,.4,depth)*(1.-smoothstep(.9+uFoam,2.1+uFoam*2.5,depth));
        fo+=edge*(.80+uFoam*.5)+ridge*lace*(.16+uA[1]*.9+uFoam*.6);
        // wake: churned and bright when fresh, then lace, then thin threads
        float wn=texture2D(tR,p*.083+n.xz*.02).a*.42+texture2D(tR,mat2(.8,.6,-.6,.8)*p*.21).a*.33+texture2D(tR,p*.37).b*.34, wf=clamp(wk.b,0.,1.);
        float lc=smoothstep(.98-wf*.62,1.34-wf*.40,wn+wf*.18)*smoothstep(0.,.22,wf); fo+=lc*(.30+.55*wf)+smoothstep(.25,1.3,wk.a)*(.32+.42*fine);
        fo+=smoothstep(.035,.16,wk.r)*(1.-smoothstep(.3,1.6,depth))*lace*.7;
        col=mix(col,vec3(.86,.90,.92)*light*.95,clamp(fo,0.,.94));

        col+=vec3(1.,.36,.09)*uGlow*exp(-depth*.5)*(1.-smoothstep(.4,7.,depth))*(.02+.20*pow(r1.b,2.))*(1.-smoothstep(48.,62.,p.x))*(1.-smoothstep(120.,260.,length(p-vec2(-20.,-20.))));
        float f=1.-exp(-pow(dist*uFogDensity,2.)); f=max(f,smoothstep(1100.*uFar,2100.*uFar,dist));
        gl_FragColor=vec4(mix(col,uFogColor,f),smoothstep(.0,.28,depth+fo*.1));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  // rings: dense in the bay, sparse at the horizon
  const seg = q === 'low' ? 80 : q === 'ultra' ? 180 : 120, R = [0]; let r = 0, st = q === 'low' ? 3.6 : 2.5; while (r < 60000) { r += st; R.push(r); if (r > 130) st *= r > 900 ? 1.3 : 1.13; }
  const pos = [], idx = []; for (const o of R) for (let i = 0; i <= seg; i++) { const a = (i / seg) * Math.PI * 2; pos.push(Math.cos(a) * o - 60, 0, Math.sin(a) * o + 40); }
  for (let j = 0; j < R.length - 1; j++) for (let i = 0; i < seg; i++) { const a = j * (seg + 1) + i, b = a + seg + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx);
  const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.renderOrder = 1;
  const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  return {
    mesh, U, rip,
    step(dt, wx, first) { const s = SEA[wx], f = first ? 1 : 1 - Math.exp(-dt * 0.9); for (let i = 0; i < 6; i++) { amp[i] += (s.a[i] - amp[i]) * f; phase[i] = (phase[i] + W[i].w * dt) % 6283.185307; } U.uFoam.value += (s.foam - U.uFoam.value) * f; U.uRip.value += (s.rip - U.uRip.value) * f; },
    /* same waves on the CPU, so boats ride the water */
    at(x, z) { let y = 0; for (let i = 0; i < 4; i++) { const w = W[i], f = w.kx * x + w.kz * z - phase[i]; y += amp[i] * Math.cos(f); } return y * (0.3 + 0.7 * ss(-30, 170, z - x * 0.25)) * ss(0.1, 4.5, -height(x, z) * 2); }
  };
}
