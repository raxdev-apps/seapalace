import * as THREE from 'three';
import { MAP } from './terrain.js';
const v4 = (a) => `vec4(${a.map((v) => v.toFixed(3)).join(',')})`;

const WAVES = `
  // swell rolling in from the open sea (+Z), calmer in the inner bay
  float amp(vec2 p){ float d=length(p-vec2(-60.,40.)); return uWaveHeight*(.34+.66*smoothstep(-30.,150.,p.y-p.x*.25))*(1.-smoothstep(260.,600.,d)*.8); }
  float elev(vec2 p,float t){
    return sin(p.y*.22+t*1.4+p.x*.05)*.55+sin(p.x*.31-t*1.1+p.y*.14)*.28+cos((p.x+p.y)*.45+t*1.9)*.17; }`;

export function createWater(T) {
  const U = {
    uTime: { value: 0 }, uPhase: { value: 0 }, uWaveHeight: { value: 0.25 }, uFoam: { value: 0.08 }, uGlow: { value: 0 },
    uShallow: { value: new THREE.Color(0x2dd4bf) }, uDeep: { value: new THREE.Color(0x0c5b85) },
    uSunDir: { value: new THREE.Vector3(0.5, 0.7, 0.4) }, uSunColor: { value: new THREE.Color(0xfff4dc) }, uSpec: { value: 1 },
    uSky: { value: new THREE.Color(0x87c5eb) }, uLight: { value: 1 },
    uFogColor: { value: new THREE.Color(0xbcdcf0) }, uFogDensity: { value: 0.0042 }, uDepth: { value: T.depth }, uDepthF: { value: T.depthFar }
  };
  const mat = new THREE.ShaderMaterial({
    uniforms: U, transparent: true,
    vertexShader: `precision highp float;
      uniform float uPhase,uWaveHeight; varying vec3 vP; varying float vE; ${WAVES}
      void main(){ vec4 w=modelMatrix*vec4(position,1.); vE=elev(w.xz,uPhase); w.y+=vE*amp(w.xz); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `precision highp float;
      uniform float uTime,uPhase,uWaveHeight,uFoam,uGlow,uSpec,uLight,uFogDensity;
      uniform vec3 uShallow,uDeep,uSunDir,uSunColor,uSky,uFogColor; uniform sampler2D uDepth,uDepthF;
      varying vec3 vP; varying float vE; ${WAVES}
      float h21(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); }
      float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
      void main(){
        vec2 p=vP.xz; float dist=length(cameraPosition-vP);
        vec4 rs0=${v4(MAP.shore)}, rf=${v4(MAP.far)}; vec2 uv=(p-rs0.xy)/rs0.zw, uf=(p-rf.xy)/rf.zw;
        vec2 e1=min(uv,1.-uv), e2=min(uf,1.-uf); float inside=smoothstep(0.,.02,min(e1.x,e1.y)), infar=smoothstep(0.,.04,min(e2.x,e2.y));
        float mD=mix(20.,texture2D(uDepthF,uf).r*20.,infar); mD=mix(mD,texture2D(uDepth,uv).r*20.,inside); float depth=max(0.,mD+vP.y*.5);   // metres

        // normal: analytic swell plus fine ripples that fade with distance
        float a=amp(p),t=uPhase;
        float dx=(cos(p.y*.22+t*1.4+p.x*.05)*.0275+cos(p.x*.31-t*1.1+p.y*.14)*.0868-sin((p.x+p.y)*.45+t*1.9)*.0765)*a;
        float dz=(cos(p.y*.22+t*1.4+p.x*.05)*.121+cos(p.x*.31-t*1.1+p.y*.14)*.0392-sin((p.x+p.y)*.45+t*1.9)*.0765)*a;
        float fade=exp(-dist*.0052), rs=(.105+uWaveHeight*.06)*fade;
        vec2 q=p*1.15; float T=uTime;
        dx+=rs*(cos(q.x*1.7+q.y*.6+T*1.7)+cos(q.x*2.9-q.y*2.1-T*2.3)*.7+cos(q.x*-1.1+q.y*3.3+T*2.)*.4);
        dz+=rs*(cos(q.y*1.9-q.x*.5+T*1.5)+cos(q.y*3.1+q.x*1.7+T*2.6)*.7+cos(q.x*2.3+q.y*1.2-T*1.8)*.4);
        vec3 n=normalize(vec3(-dx,1.,-dz)), v=normalize(cameraPosition-vP);

        vec3 mid=mix(uShallow,uDeep,.42)*vec3(.62,1.02,.98); vec3 col=mix(uShallow,mid,smoothstep(.6,6.5,depth)); col=mix(col,uDeep,smoothstep(5.,17.,depth));
        float weed=smoothstep(.5,.64,noise(p*.055+7.)*.7+noise(p*.21)*.3)*smoothstep(1.6,4.,depth)*(1.-smoothstep(8.,15.,depth)); col=mix(col,col*vec3(.45,.66,.72),weed*.7);
        col=mix(col,vec3(.90,.84,.64)*uLight,exp(-depth*1.5)*.5);
        col*=.92+.2*vE*min(1.,uWaveHeight*1.4)+(noise(p*.035+T*.01)-.5)*.2+(noise(p*vec2(.012,.03)+T*.012)-.5)*.16+(noise(p*vec2(.5,1.3)+vec2(T*.25,T*.4))-.5)*.16*fade;
        float fr=.03+.72*pow(1.-max(dot(v,n),0.),4.); col=mix(col,mix(uFogColor,uSky,clamp(n.y*1.2-dist*.0006,0.,1.)),fr);
        vec3 hv=normalize(uSunDir+v); float nh=max(dot(n,hv),0.);
        col+=uSunColor*uSpec*(pow(nh,220.)*2.2+pow(nh,36.)*.14);
        col+=vec3(1.,.55,.2)*uGlow*exp(-depth*.8)*smoothstep(9.,.6,depth)*(.12+.3*noise(p*vec2(1.6,.8)+T*.7))*inside;

        // foam: along the shore and on breaking crests
        float n1=noise(p*1.1+vec2(T*.35,-T*.2)), n2=noise(p*3.1-vec2(T*.5,T*.3));
        float shore=smoothstep(.75+uWaveHeight*.6,0.,depth+sin(T*.9+n1*5.)*.13)*smoothstep(.28,.62,n1*.55+n2*.45);
        float st=noise(vec2(p.x*.55+p.y*.12,p.y*2.1)+vec2(T*.15,T*.9))*.55+noise(p*5.3+T*.6)*.25+n2*.2;
        float crest=smoothstep(.3,1.,vE+(n1-.5)*.8)*uFoam*smoothstep(.36,.78,st)*exp(-dist*.0016);
        col=mix(col,vec3(.95,.98,1.)*uLight,clamp(shore*.75+crest,0.,.92));

        float f=1.-exp(-pow(dist*uFogDensity,2.)); f=max(f,smoothstep(1100.,2100.,dist));
        gl_FragColor=vec4(mix(col,uFogColor,f),mix(.5,1.,clamp(depth*.17+f+shore,0.,1.)));
      }`
  });
  // rings: dense in the bay, sparse at the horizon
  const seg = 110, R = [0]; let r = 0, st = 2.6; while (r < 2400) { r += st; R.push(r); if (r > 130) st *= 1.13; }
  const pos = [], idx = [];
  for (const q of R) for (let i = 0; i <= seg; i++) { const a = (i / seg) * Math.PI * 2; pos.push(Math.cos(a) * q - 60, 0, Math.sin(a) * q + 40); }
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
      const s = Math.min(1, Math.max(0, (z - x * 0.25 + 30) / 180)); return e * H * (0.34 + 0.66 * s * s * (3 - 2 * s));
    }
  };
}
