import * as THREE from 'three';

export function createSky(low) {
  const U = {
    uTop: { value: new THREE.Color(0x3f8fd0) }, uHor: { value: new THREE.Color(0xbcdcf0) }, uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uSunColor: { value: new THREE.Color(0xfff4dc) }, uSun: { value: 1 }, uCloud: { value: 0.3 }, uDark: { value: 0 }, uLit: { value: new THREE.Color(0xffffff) }, uShade: { value: new THREE.Color(0x9aa8b8) },
    uStars: { value: 0 }, uTime: { value: 0 }, uFlash: { value: 0 }, uWind: { value: new THREE.Vector2(0.6, -0.4) }
  };
  const mat = new THREE.ShaderMaterial({
    uniforms: U, side: THREE.BackSide, depthWrite: false, depthTest: true, defines: { OCT: low ? 3 : 5 },
    vertexShader: 'varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
    fragmentShader: `varying vec3 d; uniform vec3 uTop,uHor,uSunDir,uSunColor,uLit,uShade; uniform float uSun,uCloud,uStars,uTime,uFlash,uDark; uniform vec2 uWind;
      float h21(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); }
      float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
      float fbm(vec2 p){ float a=.5,s=0.; mat2 m=mat2(1.6,1.2,-1.2,1.6); for(int i=0;i<OCT;i++){ s+=a*noise(p); p=m*p+3.1; a*=.5; } return s; }
      void main(){
        vec3 v=normalize(d); float y=max(v.y,0.); vec3 c=mix(uHor,uTop,pow(smoothstep(0.,.55,y),.7));
        float s=max(dot(v,uSunDir),0.); c+=uSunColor*uSun*(pow(s,5.)*.10+pow(s,42.)*.35); float disc=smoothstep(.99965,.9998,s)*uSun*24.+pow(s,700.)*uSun*2.;
        if(uStars>.01&&y>.02){ vec2 g=v.xz/(y+.35)*70.; float r=h21(floor(g)); c+=vec3(.8,.9,1.)*uStars*step(.985,r)*(1.-smoothstep(.05,.45,length(fract(g)-.5)))*(r-.98)*30.; }
        float m=0.; if(y>.012){ vec2 q=v.xz/(y+.13)*1.05+uWind*uTime*.012; float cov=1.02-uCloud*.72, n=fbm(q*1.25), m0=smoothstep(cov-.16,cov+.16,n+.24); m=m0*smoothstep(.012,.13,y);
          float lit=clamp((n-fbm(q*1.25+uSunDir.xz*.16))*3.2+.62,0.,1.);                               // cheap self shadow toward the sun
          vec3 cc=mix(uShade,uLit,lit*(1.-uDark*.55)); cc+=uSunColor*uSun*pow(s,10.)*(1.-m0*.7)*1.3; c=mix(c,cc,m*.93); }
        c+=uSunColor*disc*(1.-m*.92);
        gl_FragColor=vec4(c+uFlash*vec3(.5,.56,.7)*(.4+y),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), mat); mesh.frustumCulled = false; mesh.renderOrder = -1; mesh.matrixAutoUpdate = false;
  return { mesh, U };
}

/* rain and wind-torn spray: streaks animated entirely on the GPU */
export function createRain(n = 900) {
  const p = new Float32Array(n * 6), e = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) { const x = Math.random(), y = Math.random(), z = Math.random(); p.set([x, y, z, x, y, z], i * 6); e[i * 2 + 1] = 1; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('e', new THREE.BufferAttribute(e, 1));
  const U = { uV: { value: new THREE.Vector3(0, -30, -10) }, uO: { value: 0 }, uC: { value: new THREE.Color(0xdbeafe) }, uCam: { value: new THREE.Vector3() }, uOff: { value: new THREE.Vector3() } };
  const m = new THREE.LineSegments(g, new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false,
    vertexShader: `attribute float e; uniform vec3 uV,uCam,uOff; varying float a;
      void main(){ vec3 b=vec3(70.,42.,70.); vec3 w=mod(position*b+uOff-uCam,b)-b*.5+uCam; w+=uV*e*.032; a=(1.-e)*.8+.2; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
    fragmentShader: `uniform float uO; uniform vec3 uC; varying float a; void main(){ gl_FragColor=vec4(uC,uO*a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`
  }));
  m.frustumCulled = false; m.renderOrder = 5; m.visible = false; return { mesh: m, U };
}
