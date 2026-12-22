/* Living water: a wave equation on a grid laid over the bay. Hulls push the water, waves run outward, bounce off the
   quay and die away; foam stays where it was made and slowly thins out. Red: height, green: speed, blue: foam, alpha: fresh bubbles. */
import * as THREE from 'three';
import { MAP } from './terrain.js';

const v4 = (a) => `vec4(${a.map((v) => v.toFixed(3)).join(',')})`;
export const AREA = [-440, -50, 580, 240];   // x, z, width, depth in units
const MAXS = 96;

export function createRipples(renderer, T, quality) {
  const gl = renderer.getContext(), ok = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float')), W = quality === 'ultra' ? 1450 : quality === 'high' ? 1160 : quality === 'medium' ? 870 : 580, H = Math.round(W * AREA[3] / AREA[2]), dx = AREA[2] / W;
  const mk = () => new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, generateMipmaps: false }); let a = mk(), b = mk();
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  const U = { t: { value: null }, D: { value: T.depth }, F: { value: T.depthFar }, px: { value: new THREE.Vector2(1 / W, 1 / H) }, k: { value: (2.7 / 60 / dx) ** 2 } };
  const sim = new THREE.Scene(), sm = new THREE.Mesh(tri, new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false, blending: THREE.NoBlending, vertexShader: 'varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: `precision highp float; varying vec2 u; uniform sampler2D t,D,F; uniform vec2 px; uniform float k;
      float deep(vec2 q){ vec4 A=${v4(AREA)}, a=${v4(MAP.shore)}, b=${v4(MAP.far)}; vec2 p=A.xy+q*A.zw, s=(p-a.xy)/a.zw, f=(p-b.xy)/b.zw; vec2 e=min(s,1.-s); float w=smoothstep(0.,.02,min(e.x,e.y)); return mix(texture2D(F,f).r,texture2D(D,s).r,w)*20.; }
      void main(){ vec4 c=texture2D(t,u); float d=deep(u); if(d<.12){ gl_FragColor=vec4(0.); return; }
        vec2 o[4]; o[0]=vec2(px.x,0.); o[1]=vec2(-px.x,0.); o[2]=vec2(0.,px.y); o[3]=vec2(0.,-px.y); float s=0.; vec2 fo=vec2(0.);
        for(int i=0;i<4;i++){ vec4 n=texture2D(t,u+o[i]); bool wall=deep(u+o[i])<.12; s+=wall?c.r:n.r; fo+=wall?c.ba:n.ba; }
        float c2=k*(.35+.65*smoothstep(.2,3.,d)), v=(c.g+(s-4.*c.r)*c2)*.9958, h=c.r+v; h=mix(h,s*.25,.012)*.9992;
        vec2 e=min(u,1.-u); float edge=smoothstep(0.,.03,min(e.x,e.y*1.5)); h*=mix(.9,1.,edge); v*=mix(.9,1.,edge);
        fo*=.25; float foam=mix(c.b,fo.x,.06)*.9962-.00026, fresh=mix(c.a,fo.y,.03)*.986;
        if(!(h>-9.&&h<9.&&v>-9.&&v<9.&&foam>-9.&&foam<9.&&fresh<9.)){ gl_FragColor=vec4(0.); return; }   // one bad value must never spread
        gl_FragColor=vec4(clamp(h,-1.5,1.5),clamp(v,-1.,1.),clamp(foam,0.,1.6),clamp(fresh,0.,1.5)); }` })); sm.frustumCulled = false; sim.add(sm);
  /* pushes: a = x, z, heading, kind (0 hull, 1 splash, 2 paddle), b = half width, half length, push, foam */
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  const A = new THREE.InstancedBufferAttribute(new Float32Array(MAXS * 4), 4), B = new THREE.InstancedBufferAttribute(new Float32Array(MAXS * 4), 4); A.setUsage(THREE.DynamicDrawUsage); B.setUsage(THREE.DynamicDrawUsage); g.setAttribute('a', A); g.setAttribute('b', B); g.instanceCount = 0;
  const push = new THREE.Scene(), pm = new THREE.Mesh(g, new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor,
    vertexShader: `attribute vec4 a,b; varying vec2 q; varying vec4 k; void main(){ q=position.xy*1.6; k=vec4(a.w,b.z,b.w,b.y/max(b.x,.01)); float c=cos(a.z),s=sin(a.z); vec2 l=q*b.xy, p=a.xy+vec2(l.x*c+l.y*s,-l.x*s+l.y*c); vec4 A=${v4(AREA)}; vec2 u=(p-A.xy)/A.zw; gl_Position=vec4(u*2.-1.,0.,1.); }`,
    fragmentShader: `precision highp float; varying vec2 q; varying vec4 k; float sq(float v){ return v*v; } void main(){ float x=q.x,y=q.y,v=0.,f=0.,r=0.;
      if(k.x<.5){ float w=exp(-x*x*2.6); v=w*(exp(-sq((y-.82)*3.4))-.92*exp(-sq((y+.72)*2.9))); f=exp(-sq(x*1.9))*exp(-sq((y+1.12)*4.2))+.42*exp(-pow((abs(x)-.92*(1.-max(0.,y)*.8))*4.2,2.))*smoothstep(-.6,.5,y)*(1.-smoothstep(.75,1.15,y)); r=f; }
      else if(k.x<1.5){ float d=length(q); v=exp(-sq((d-.95)*3.4))-1.35*exp(-d*d*4.5); f=exp(-d*d*2.2); r=f; }
      else { float d=length(q); v=exp(-d*d*4.)-.55*exp(-d*d*1.3); f=exp(-d*d*3.); r=f*.5; }
      gl_FragColor=vec4(0.,v*k.y,f*k.z,r*k.z); }` })); pm.frustumCulled = false; push.add(pm);
  let n = 0, acc = 0, t0 = false; const add = (x, z, r, kind, w, l, p, f) => { if (!(x + z + r + w + l + p + f < 1e9)) { api.bad = (api.bad || 0) + 1; api.last = [x, z, r, kind, w, l, p, f]; return; } if (n >= MAXS || x < AREA[0] || x > AREA[0] + AREA[2] || z < AREA[1] || z > AREA[1] + AREA[3]) return; const i = n++ * 4; A.array[i] = x; A.array[i + 1] = z; A.array[i + 2] = r; A.array[i + 3] = kind; B.array[i] = w; B.array[i + 1] = l; B.array[i + 2] = p; B.array[i + 3] = f; };
  const api = {
    ok, uniform: { value: a.texture }, size: [W, H],
    /* a moving hull: speed in units per second; wide slow hulls lift more water, fast ones make more foam */
    hull(x, z, dir, w, l, v, dt) { if (!ok || v < 0.25) return; const s = Math.min(1, v / 11), size = Math.min(1.5, 0.5 + w * 0.32); add(x, z, dir, 0, Math.max(w, dx * 1.5), l, dt * 60 * 0.0105 * Math.min(1, v / 5) * (0.55 + s) * size, dt * (0.9 + 2.2 * s * s + 2.6 * s) * Math.min(1.15, 0.75 + size * 0.3) * (w < 1.4 ? 2.2 : 1)); },
    splash(x, z, r = 0.8, p = 1) { if (ok) add(x, z, 0, 1, Math.max(r, dx * 2.4), Math.max(r, dx * 2.4), 0.10 * p, 0.85 * p); },
    paddle(x, z, r, p, dt) { if (ok) add(x, z, 0, 2, Math.max(r, dx * 1.7), Math.max(r, dx * 1.7), 0.006 * p * dt * 60, 0.5 * p * dt); },
    step(dt) {
      if (!ok) { n = 0; return; } acc = Math.min(acc + dt, 0.05); const old = renderer.getRenderTarget(), ac = renderer.autoClear; renderer.autoClear = false; const sh = renderer.shadowMap.needsUpdate; renderer.shadowMap.needsUpdate = false;
      if (!t0) { t0 = true; const cc = renderer.getClearColor(new THREE.Color()), ca = renderer.getClearAlpha(); renderer.setClearColor(0, 0); renderer.setRenderTarget(a); renderer.clear(); renderer.setRenderTarget(b); renderer.clear(); renderer.setClearColor(cc, ca); }   // alpha is foam: it must start at zero
      if (n) { g.instanceCount = n; A.needsUpdate = B.needsUpdate = true; renderer.setRenderTarget(a); renderer.render(push, cam); n = 0; }
      while (acc >= 1 / 60) { acc -= 1 / 60; U.t.value = a.texture; renderer.setRenderTarget(b); renderer.render(sim, cam); const q = a; a = b; b = q; }
      this.uniform.value = a.texture; renderer.setRenderTarget(old); renderer.autoClear = ac; renderer.shadowMap.needsUpdate = sh;
    }
  };
  return api;
}
