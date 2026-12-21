import * as THREE from 'three';

export function createSky() {
  const U = {
    uTop: { value: new THREE.Color(0x3f8fd0) }, uHor: { value: new THREE.Color(0xbcdcf0) }, uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uSunColor: { value: new THREE.Color(0xfff4dc) }, uSun: { value: 1 }, uCloud: { value: 0.3 }, uCloudCol: { value: new THREE.Color(0xffffff) },
    uStars: { value: 0 }, uTime: { value: 0 }, uFlash: { value: 0 }
  };
  const mat = new THREE.ShaderMaterial({
    uniforms: U, side: THREE.BackSide, depthWrite: false, depthTest: true,
    vertexShader: 'varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
    fragmentShader: `precision highp float; varying vec3 d;
      uniform vec3 uTop,uHor,uSunDir,uSunColor,uCloudCol; uniform float uSun,uCloud,uStars,uTime,uFlash;
      float h21(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); }
      float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
      void main(){
        vec3 v=normalize(d); float y=max(v.y,0.);
        vec3 c=mix(uHor,uTop,pow(smoothstep(0.,.55,y),.7));
        float s=max(dot(v,uSunDir),0.); c+=uSunColor*uSun*(pow(s,900.)*3.+pow(s,60.)*.28+pow(s,6.)*.12);
        if(uStars>.01&&y>.02){ vec2 g=v.xz/(y+.35)*70.; float r=h21(floor(g)); c+=vec3(.9,.95,1.)*uStars*step(.985,r)*smoothstep(.5,.1,length(fract(g)-.5))*(r-.98)*50.; }
        if(y>.015){ vec2 q=v.xz/(y+.12)*1.15+vec2(uTime*.006,uTime*.011);
          float n=noise(q*1.3)*.55+noise(q*2.9+4.)*.28+noise(q*6.3)*.17; float m=smoothstep(1.02-uCloud,1.32-uCloud*.85,n+.28)*smoothstep(.015,.16,y);
          c=mix(c,uCloudCol*(.82+.3*n)+uSunColor*uSun*pow(s,8.)*.35,m*.9); }
        gl_FragColor=vec4(c+uFlash*vec3(.5,.56,.7)*(.4+y),1.);
      }`
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), mat); mesh.frustumCulled = false; mesh.renderOrder = -1; mesh.matrixAutoUpdate = false;
  return { mesh, U };
}

/* rain and spray: line streaks animated entirely on the GPU */
export function createRain(n = 900) {
  const p = new Float32Array(n * 6), e = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) { const x = Math.random(), y = Math.random(), z = Math.random(); p.set([x, y, z, x, y, z], i * 6); e[i * 2 + 1] = 1; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('e', new THREE.BufferAttribute(e, 1));
  const U = { uT: { value: 0 }, uV: { value: new THREE.Vector3(0, -30, -10) }, uO: { value: 0 }, uC: { value: new THREE.Color(0xdbeafe) }, uCam: { value: new THREE.Vector3() }, uOff: { value: new THREE.Vector3() } };
  const m = new THREE.LineSegments(g, new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false,
    vertexShader: `precision highp float; attribute float e; uniform vec3 uV,uCam,uOff; varying float a;
      void main(){ vec3 b=vec3(70.,42.,70.); vec3 w=mod(position*b+uOff-uCam,b)-b*.5+uCam; w+=uV*e*.032; a=(1.-e)*.8+.2; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
    fragmentShader: 'precision mediump float; uniform float uO; uniform vec3 uC; varying float a; void main(){ gl_FragColor=vec4(uC,uO*a); }'
  }));
  m.frustumCulled = false; m.renderOrder = 3; m.visible = false; return { mesh: m, U };
}
