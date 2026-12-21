import * as THREE from 'three';
import { SIZE } from './terrain.js';

const WAVES = `
  // swell rolling in from the open sea (+Z), calmer in the inner bay
  float amp(vec2 p){ float d=length(p-vec2(0.,12.)); return uWaveHeight*(.32+.68*smoothstep(-12.,26.,p.y))*(1.-smoothstep(120.,240.,d)*.8); }
  float elev(vec2 p,float t){
    return sin(p.y*.22+t*1.4+p.x*.05)*.55+sin(p.x*.31-t*1.1+p.y*.14)*.28+cos((p.x+p.y)*.45+t*1.9)*.17; }`;

export function createWater(depthTex) {
  const U = {
    uTime: { value: 0 }, uPhase: { value: 0 }, uWaveHeight: { value: 0.25 }, uFoam: { value: 0.08 }, uGlow: { value: 0 },
    uShallow: { value: new THREE.Color(0x2dd4bf) }, uDeep: { value: new THREE.Color(0x0c5b85) },
    uSunDir: { value: new THREE.Vector3(0.5, 0.7, 0.4) }, uSunColor: { value: new THREE.Color(0xfff4dc) }, uSpec: { value: 1 },
    uSky: { value: new THREE.Color(0x87c5eb) }, uLight: { value: 1 },
    uFogColor: { value: new THREE.Color(0xbcdcf0) }, uFogDensity: { value: 0.0042 }, uDepth: { value: depthTex }
  };
  const mat = new THREE.ShaderMaterial({
    uniforms: U, transparent: true,
    vertexShader: `precision highp float;
      uniform float uPhase,uWaveHeight; varying vec3 vP; varying float vE; ${WAVES}
      void main(){ vec4 w=modelMatrix*vec4(position,1.); vE=elev(w.xz,uPhase); w.y+=vE*amp(w.xz); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `precision highp float;
      uniform float uTime,uPhase,uWaveHeight,uFoam,uGlow,uSpec,uLight,uFogDensity;
      uniform vec3 uShallow,uDeep,uSunDir,uSunColor,uSky,uFogColor; uniform sampler2D uDepth;
      varying vec3 vP; varying float vE; ${WAVES}
      float h21(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); }
      float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
      void main(){
        vec2 p=vP.xz; float dist=length(cameraPosition-vP);
        vec2 uv=p/${SIZE.toFixed(1)}+.5; float inside=step(0.,uv.x)*step(uv.x,1.)*step(0.,uv.y)*step(uv.y,1.);
        float bed=mix(-7.,texture2D(uDepth,uv).r*9.-7.5,inside), depth=max(0.,vP.y*.35-bed);

        // normal: analytic swell plus fine ripples that fade with distance
        float a=amp(p),t=uPhase;
        float dx=(cos(p.y*.22+t*1.4+p.x*.05)*.0275+cos(p.x*.31-t*1.1+p.y*.14)*.0868-sin((p.x+p.y)*.45+t*1.9)*.0765)*a;
        float dz=(cos(p.y*.22+t*1.4+p.x*.05)*.121+cos(p.x*.31-t*1.1+p.y*.14)*.0392-sin((p.x+p.y)*.45+t*1.9)*.0765)*a;
        float fade=exp(-dist*.011), rs=(.105+uWaveHeight*.06)*fade;
        vec2 q=p*1.15; float T=uTime;
        dx+=rs*(cos(q.x*1.7+q.y*.6+T*1.7)+cos(q.x*2.9-q.y*2.1-T*2.3)*.7+cos(q.x*-1.1+q.y*3.3+T*2.)*.4);
        dz+=rs*(cos(q.y*1.9-q.x*.5+T*1.5)+cos(q.y*3.1+q.x*1.7+T*2.6)*.7+cos(q.x*2.3+q.y*1.2-T*1.8)*.4);
        vec3 n=normalize(vec3(-dx,1.,-dz)), v=normalize(cameraPosition-vP);

        float k=1.-exp(-depth*.24);
        vec3 col=mix(uShallow,uDeep,k); col=mix(col,vec3(.93,.88,.72)*uLight,exp(-depth*2.6)*.55);
        col*=.92+.2*vE*min(1.,uWaveHeight*1.4)+(noise(p*.09+T*.02)-.5)*.22+(noise(p*vec2(.5,1.3)+vec2(T*.25,T*.4))-.5)*.16*fade;
        float fr=.03+.72*pow(1.-max(dot(v,n),0.),4.); col=mix(col,mix(uFogColor,uSky,clamp(n.y*1.2-dist*.002,0.,1.)),fr);
        vec3 hv=normalize(uSunDir+v); float nh=max(dot(n,hv),0.);
        col+=uSunColor*uSpec*(pow(nh,220.)*2.2+pow(nh,36.)*.14);
        col+=vec3(1.,.55,.2)*uGlow*exp(-depth*.8)*smoothstep(6.,-6.,p.y)*(.12+.3*noise(p*vec2(1.6,.8)+T*.7))*inside;

        // foam: along the shore and on breaking crests
        float n1=noise(p*1.1+vec2(T*.35,-T*.2)), n2=noise(p*3.1-vec2(T*.5,T*.3));
        float shore=smoothstep(.55+uWaveHeight*.5,0.,depth+sin(T*.9+n1*5.)*.13)*smoothstep(.28,.62,n1*.55+n2*.45);
        float st=noise(vec2(p.x*.55+p.y*.12,p.y*2.1)+vec2(T*.15,T*.9))*.55+noise(p*5.3+T*.6)*.25+n2*.2;
        float crest=smoothstep(.3,1.,vE+(n1-.5)*.8)*uFoam*smoothstep(.36,.78,st)*exp(-dist*.004);
        col=mix(col,vec3(.95,.98,1.)*uLight,clamp(shore*.75+crest,0.,.92));

        float f=1.-exp(-pow(dist*uFogDensity,2.)); f=max(f,smoothstep(260.,620.,dist));
        gl_FragColor=vec4(mix(col,uFogColor,f),mix(.62,.985,clamp(depth*.55+f+shore,0.,1.)));
      }`
  });
  // rings: dense in the bay, sparse at the horizon
  const seg = 88, R = [0]; let r = 0, st = 1.5; while (r < 760) { r += st; R.push(r); if (r > 46) st *= 1.16; }
  const pos = [], idx = [];
  for (const q of R) for (let i = 0; i <= seg; i++) { const a = (i / seg) * Math.PI * 2; pos.push(Math.cos(a) * q, 0, Math.sin(a) * q + 12); }
  for (let j = 0; j < R.length - 1; j++) for (let i = 0; i < seg; i++) { const a = j * (seg + 1) + i, b = a + seg + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.renderOrder = 1;

  let H = 0.25, P = 0;
  return {
    mesh, U,
    set(height, phase) { H = height; P = phase; },
    /* same wave on the CPU, so boats sit on the water */
    at(x, z) {
      const e = Math.sin(z * 0.22 + P * 1.4 + x * 0.05) * 0.55 + Math.sin(x * 0.31 - P * 1.1 + z * 0.14) * 0.28 + Math.cos((x + z) * 0.45 + P * 1.9) * 0.17;
      const s = Math.min(1, Math.max(0, (z + 12) / 38)); return e * H * (0.32 + 0.68 * s * s * (3 - 2 * s));
    }
  };
}
