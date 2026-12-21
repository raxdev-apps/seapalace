/* People: one jointed body, drawn hundreds of times. Joints turn in the vertex shader, so a moving crowd costs the
   same as a still one. Two levels of detail share the same skeleton. Model is in metres, facing +z. */
import * as THREE from 'three';

export const ACT = { idle: 0, walk: 1, sit: 2, eat: 3, grill: 4, pump: 5, ride: 6, lie: 7, photo: 8, hammer: 9, wave: 10, edge: 11, note: 12, swim: 13, jump: 14 };
const SKIN = [0xf0c8a4, 0xe2b48c, 0xc98f66, 0xf6d6b8, 0x9c6844, 0x6f4730], HAIR = [0x2a1d16, 0x4a3122, 0x7a5230, 0xc79a5a, 0x1b1a1c, 0x9b9a98];
const KIT = 0.54;   // metres to world units, a touch above life size so people read from the air

/* bones: 0 torso 1 head 2/3 left arm 4/5 right arm 6/7 left leg 8/9 right leg 10 tray. slots: 0 fixed 1 shirt 2 trousers 3 skin 4 hair 5 shin 6 forearm
   features: 0 always 1 her hair 2 his hair 3 sun hat 4 apron 5 tray 6 skirt */
class Body {
  constructor() { this.p = []; this.n = []; this.c = []; this.b = []; }
  add(g, bone, slot, feat = 0, color = 0xffffff) { g = g.index ? g.toNonIndexed() : g; const P = g.attributes.position, N = g.attributes.normal, c = new THREE.Color(color); for (let i = 0; i < P.count; i++) { this.p.push(P.getX(i), P.getY(i), P.getZ(i)); this.n.push(N.getX(i), N.getY(i), N.getZ(i)); this.c.push(c.r, c.g, c.b); this.b.push(bone, slot, feat); } return this; }
  geo(n) {
    const g = new THREE.InstancedBufferGeometry(), f = (a, k) => new THREE.Float32BufferAttribute(a, k); g.setAttribute('position', f(this.p, 3)); g.setAttribute('normal', f(this.n, 3)); g.setAttribute('color', f(this.c, 3)); g.setAttribute('bone', f(this.b, 3));
    for (const k of ['aPose', 'aTop', 'aLow', 'aLook']) { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); } return g;
  }
}
const cyl = (r1, r0, y1, y0, x, z, s, open) => new THREE.CylinderGeometry(r1, r0, y1 - y0, s, 1, !!open).translate(x, (y0 + y1) / 2, z), ball = (r, x, y, z, sx, sy, sz, a = 8, b = 6) => new THREE.SphereGeometry(r, a, b).scale(sx, sy, sz).translate(x, y, z);
const lathe = (pts, s, zs) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), s).scale(1, 1, zs);
function build(hi) {
  const B = new Body(), S = hi ? 10 : 6, L = hi ? 7 : 4;
  B.add(lathe([[0.12, 0.94], [0.166, 1.0], [0.158, 1.1], [0.178, 1.25], [0.186, 1.36], [0.15, 1.45], [0.055, 1.49]], S, 0.62), 0, 1); B.add(lathe([[0.02, 0.8], [0.13, 0.82], [0.17, 0.9], [0.166, 1.01]], S, 0.66), 0, 2);
  if (hi) B.add(cyl(0.05, 0.055, 1.55, 1.44, 0, 0, 7, 1), 0, 3);
  B.add(ball(0.104, 0, 1.625, 0.004, 0.92, 1.2, 1, hi ? 12 : 6, hi ? 9 : 5), 1, 3);
  if (hi) { for (const s of [-1, 1]) { B.add(ball(0.0125, s * 0.036, 1.638, 0.097, 1, 1.25, 0.6, 5, 4), 1, 0, 0, 0x241a16); B.add(new THREE.BoxGeometry(0.034, 0.007, 0.01).rotateZ(-s * 0.1).translate(s * 0.037, 1.664, 0.099), 1, 4); B.add(ball(0.02, s * 0.097, 1.62, 0, 0.5, 1.2, 0.9, 5, 4), 1, 3); } B.add(ball(0.014, 0, 1.612, 0.108, 0.8, 1.5, 1, 5, 4), 1, 3); B.add(new THREE.BoxGeometry(0.044, 0.008, 0.008).translate(0, 1.572, 0.098), 1, 0, 0, 0xa8584a); }
  /* hair: short for him, long with a bun for her */
  const cap = (r, t) => new THREE.SphereGeometry(r, hi ? 11 : 6, hi ? 6 : 3, 0, 6.2832, 0, t);
  B.add(cap(0.113, 1.45).scale(0.95, 1.15, 1.04).rotateX(-0.38).translate(0, 1.638, -0.008), 1, 4, 2); B.add(cap(0.117, 1.62).scale(0.97, 1.17, 1.05).rotateX(-0.52).translate(0, 1.637, -0.01), 1, 4, 1); B.add(ball(0.09, 0, 1.55, -0.062, 1.08, 1.5, 0.62, hi ? 9 : 5, hi ? 7 : 4), 1, 4, 1); if (hi) B.add(ball(0.045, 0, 1.76, -0.075, 1.1, 0.9, 1, 7, 5), 1, 4, 1);
  B.add(cyl(0.215, 0.225, 1.70, 1.685, 0, 0, hi ? 14 : 7), 1, 0, 3, 0xe9d8ac); B.add(cyl(0.085, 0.115, 1.80, 1.69, 0, 0, hi ? 10 : 6), 1, 0, 3, 0xe9d8ac); if (hi) B.add(cyl(0.117, 0.119, 1.725, 1.695, 0, 0, 10, 1), 1, 0, 3, 0x8b5a3a);
  for (const s of [1, -1]) { // s 1: her or his left, on +x
    const a = s > 0 ? 2 : 4, l = s > 0 ? 6 : 8, x = s * 0.205, h = s * 0.088;
    if (hi) B.add(ball(0.062, x - s * 0.012, 1.405, 0, 1, 1, 0.95, 7, 6), a, 1); B.add(cyl(0.056, 0.05, 1.41, 1.25, x, 0, L, !hi ? 1 : 1), a, 1); B.add(cyl(0.042, 0.038, 1.27, 1.13, x, 0, L, 1), a, 6); B.add(cyl(0.039, 0.03, 1.15, 0.90, x, 0, L, 1), a + 1, 6); B.add(ball(0.037, x, 0.865, 0.008, 0.7, 1.35, 1, hi ? 7 : 4, hi ? 6 : 3), a + 1, 3);
    B.add(cyl(0.092, 0.066, 0.92, 0.48, h, 0, L, 1), l, 2); if (hi) B.add(ball(0.064, h, 0.485, 0, 1, 1, 1, 7, 5), l, 5); B.add(cyl(0.062, 0.042, 0.5, 0.1, h, 0, L, 1), l + 1, 5); B.add(hi ? ball(0.055, h, 0.045, 0.045, 0.85, 0.75, 2.2, 8, 5) : new THREE.BoxGeometry(0.09, 0.08, 0.24).translate(h, 0.04, 0.045), l + 1, 0, 0, 0xf1ede2);
  }
  B.add(new THREE.CylinderGeometry(0.187, 0.2, 0.62, hi ? 9 : 5, 1, true, -1.15, 2.3).scale(1, 1, 0.78).translate(0, 0.93, 0.012), 0, 0, 4, 0x24405a); B.add(lathe([[0.17, 0.99], [0.2, 0.8], [0.255, 0.56]], S, 0.8), 0, 2, 6);
  B.add(cyl(0.2, 0.18, 1.325, 1.31, -0.3, 0.3, hi ? 14 : 7), 10, 0, 5, 0xb9bec2); B.add(cyl(0.085, 0.06, 1.345, 1.325, -0.36, 0.33, hi ? 10 : 5), 10, 0, 5, 0xffffff); if (hi) { B.add(ball(0.045, -0.36, 1.35, 0.33, 1.3, 0.5, 0.8, 7, 5), 10, 0, 5, 0xe2904a); B.add(cyl(0.028, 0.022, 1.42, 1.325, -0.23, 0.24, 7), 10, 0, 5, 0xe9c35f); }
  return B;
}
const lin = (a) => a.map((h) => { const c = new THREE.Color(h); return `vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`; }).join(',');
/* aPose: action, phase, amount, drop. aTop: shirt rgb, skin. aLow: trousers rgb, hair. aLook: gender (1 her), outfit bits, tray, bare legs */
const HEAD = `attribute vec3 bone; attribute vec4 aPose,aTop,aLow,aLook; vec3 pP,pN;
  void rx(vec2 o,float a){ float c=cos(a),s=sin(a); vec2 q=pP.yz-o; pP.yz=o+vec2(q.x*c-q.y*s,q.x*s+q.y*c); pN.yz=vec2(pN.y*c-pN.z*s,pN.y*s+pN.z*c); }
  void rz(vec2 o,float a){ float c=cos(a),s=sin(a); vec2 q=pP.xy-o; pP.xy=o+vec2(q.x*c-q.y*s,q.x*s+q.y*c); pN.xy=vec2(pN.x*c-pN.y*s,pN.x*s+pN.y*c); }
  bool has(float b){ return mod(floor(aLook.y/b),2.)>.5; }
  void pose(){ float A=aPose.x,w=aPose.y,m=aPose.z,B=bone.x,s=sin(w),c=cos(w); float hL=0.,hR=0.,kL=0.,kR=0.,sL=.06,sR=.06,eL=-.18,eR=-.18,ln=0.,dy=0.,hd=0.,ot=.055,fl=0.;
    if(A<.5){ ln=.015*sin(w*.23); sL+=.05*sin(w*.21); sR-=.05*sin(w*.19); hd=.06*sin(w*.13); hR=-.05; }
    else if(A<1.5){ hL=-.55*s*m; hR=.55*s*m; kL=.95*max(0.,c)*m; kR=.95*max(0.,-c)*m; sL=.5*s*m; sR=-.5*s*m; eL=-.25-.2*m; eR=eL; ln=.05*m; dy=-.022*abs(s)*m; }
    else if(A<3.5){ hL=-1.5; hR=-1.44; kL=1.46; kR=1.4; sL=-.62; eL=-1.05; sR=-.62; eR=-1.05; dy=-.4; ln=.03*sin(w*.2); if(A>2.5){ float e=smoothstep(.55,1.,sin(w*.55)); sR=mix(-.62,-.95,e); eR=mix(-1.05,-2.05,e); hd=.1*e; } }
    else if(A<4.5){ ln=.16; sR=-.95+.28*sin(w*.9); eR=-.75; sL=-.35; eL=-.9; hd=.28; }
    else if(A<5.5){ float u=sin(w*1.5); ln=.72+.14*u; sL=-1.-.1*u; sR=sL; eL=-.25-.25*(1.+u); eR=eL; hL=-.42; hR=.1; kL=.55; kR=.12; dy=-.06; ot=-.12; hd=-.3; }
    else if(A<6.5){ hL=-1.05-.5*s; hR=-1.05+.5*s; kL=1.25-.55*c; kR=1.25+.55*c; ln=.5; sL=-1.2; sR=-1.2; eL=-.2; eR=-.2; dy=.05; hd=-.42; }
    else if(A<7.5){ kL=.35+.05*sin(w*.2); hL=-.3; sL=-2.7; eL=-1.3; sR=.1; fl=1.; }
    else if(A<8.5){ sL=-1.15; sR=-1.15; eL=-1.15; eR=-1.15; ot=-.2; hd=-.08; ln=-.04; }
    else if(A<9.5){ float u=pow(.5+.5*sin(w*1.7),3.); ln=.3; sR=-1.9+1.25*u; eR=-.75; sL=-.75; eL=-.6; hL=-.3; kL=.3; hd=.25; }
    else if(A<10.5){ sR=-2.75; eR=-.35; hd=.03*sin(w*.5); ln=-.02; }
    else if(A<11.5){ hL=-1.45; hR=-1.45; kL=1.25+.22*sin(w*.35); kR=1.25-.22*sin(w*.35); dy=-.86; ln=-.12; sL=.42; sR=.42; eL=-.1; eR=-.1; }
    else if(A>12.5&&A<13.5){ sL=-1.6-1.5*s; sR=-1.6+1.5*s; eL=-.35-.35*c; eR=-.35+.35*c; hL=.12*sin(w*2.4); hR=-hL; kL=.15; kR=.15; hd=-.55; fl=2.; }
    else if(A>13.5){ sL=-2.5; sR=-2.5; eL=-.3; eR=-.3; ot=-.5; hL=-1.15*m; hR=-.8*m; kL=1.5*m; kR=1.2*m; ln=.12; }
    else { sL=-.75; eL=-1.35; sR=-.7+.05*sin(w*2.6); eR=-1.5; ot=-.14; hd=.3; ln=.06; }
    if(aLook.z>.5&&A<1.5){ sR=-.55; eR=-1.75; ot=.16; }
    pP=position; pN=normal; float F=bone.z, fem=aLook.x;
    if((F>.5&&F<1.5&&fem<.5)||(F>1.5&&F<2.5&&fem>.5)||(F>2.5&&F<3.5&&!has(2.))||(F>3.5&&F<4.5&&!has(1.))||(F>4.5&&F<5.5&&aLook.z<.5)||(F>5.5&&!has(4.))){ pP=vec3(0.,1.2,0.); pN=vec3(0.,1.,0.); }
    if(fem>.5){ if(B<.5){ float wa=1.-.14*(1.-smoothstep(.0,.13,abs(pP.y-1.12))); pP.x*=wa*(pP.y>1.2?.9:1.02); pP.z*=wa+.12*(1.-smoothstep(0.,.1,abs(pP.y-1.27)))*step(0.,pP.z); } else if(B>1.5&&B<5.5) pP.x*=.88; if(B>1.5&&B<9.5&&B!=6.&&B!=8.) pP.x*=.985; }
    if(B>5.5&&B<9.5){ bool R=B>7.5; if(B==7.||B==9.) rx(vec2(.49,0.),R?kR:kL); rx(vec2(.9,0.),R?hR:hL); }
    else { if(B>1.5&&B<5.5){ bool R=B>3.5; float sd=R?-1.:1.; if(B==3.||B==5.) rx(vec2(1.14,0.),R?eR:eL); rx(vec2(1.4,0.),R?sR:sL); rz(vec2(sd*.19,1.4),sd*(ot+(A>9.5&&A<10.5&&R?-.25-.3*sin(w*1.6):0.))); if(A>9.5&&A<10.5&&R) pP.x-=.02; }
      if(B==1.) rx(vec2(1.5,0.),hd); if(B>9.5) pP.y+=.012*abs(s)*m; rx(vec2(.94,0.),ln); }
    pP.y+=dy; if(fl>1.5){ rx(vec2(1.1,0.),1.42); pP.y-=1.12; } else if(fl>.5){ rx(vec2(0.,0.),-1.5708); pP.y+=.13; pP.z+=.85; } }
  const vec3 SK[6]=vec3[6](${lin(SKIN)}); const vec3 HR[6]=vec3[6](${lin(HAIR)});
  vec3 tint(vec3 c){ float S=bone.y; vec3 k=SK[int(aTop.w+.5)]; return S<.5?c:S<1.5?aTop.rgb:S<2.5?aLow.rgb:S<3.5?k:S<4.5?HR[int(aLow.w+.5)]:S<5.5?(aLook.w>.5?k:aLow.rgb):(has(8.)?aTop.rgb:k); }`;

export const look = (o = {}) => { const top = new THREE.Color(o.top ?? 0xf2efe6), low = new THREE.Color(o.low ?? 0x3a4654); return { g: o.g ? 1 : 0, top, low, skin: o.skin ?? 1, hair: o.hair ?? 1, bits: (o.apron ? 1 : 0) + (o.hat ? 2 : 0) + (o.skirt ? 4 : 0) + (o.sleeves ? 8 : 0), bare: o.bare ? 1 : 0, tray: 0 }; };
const TOPS = [0xe2725b, 0xf2efe6, 0x3b7ea1, 0xf0b44c, 0x5aa58c, 0xd96a8a, 0x4d5f8f, 0xffffff, 0x9bc4d8, 0xc94f4f, 0x8fb573, 0xf4d9c6], LOWS = [0x3a4c63, 0xd9ccb2, 0x6b7a86, 0xf2efe6, 0x2f3a44, 0xb98f6a, 0x7c96a8];
export function guest(r) { const g = r() < 0.5; return look({ g, top: TOPS[(r() * TOPS.length) | 0], low: LOWS[(r() * LOWS.length) | 0], skin: [0, 0, 1, 1, 1, 2, 3, 3, 4, 5][(r() * 10) | 0], hair: (r() * 6) | 0, hat: r() < 0.3, bare: r() < 0.78, skirt: g && r() < 0.42 }); }
export const PLAYER = { f: look({ g: 1, top: 0xf6f1e4, low: 0x2f5f7d, skin: 1, hair: 2, bare: 1 }), m: look({ top: 0x2f7f86, low: 0xd8c9a8, skin: 1, hair: 1, bare: 1 }) };
export const WORK = { waiter: (p) => ({ ...p, top: new THREE.Color(0xfbfaf5), low: new THREE.Color(0x20262c), bare: 0, bits: 1 }), cook: (p) => ({ ...p, top: new THREE.Color(0xfbfaf5), low: new THREE.Color(0x39424a), bare: 0, bits: 9 }), bikes: (p) => ({ ...p, top: new THREE.Color(0xf0b44c), bits: 0 }), shop: (p) => ({ ...p, top: new THREE.Color(0x7d9c6a), bare: 0, bits: 9 }) };

export function createPeople(scene, few) {
  const NH = few ? 20 : 56, NL = few ? 150 : 380, sets = [[build(true), NH], [build(false), NL]].map(([B, n]) => {
    const patch = (m, depth) => { m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + HEAD).replace('#include <begin_vertex>', (depth ? 'pose();' : '') + 'vec3 transformed=pP;'); if (!depth) s.vertexShader = s.vertexShader.replace('#include <color_vertex>', 'vColor=vec4(tint(color.rgb),1.);').replace('#include <beginnormal_vertex>', 'pose(); vec3 objectNormal=pN;'); }; m.customProgramCacheKey = () => 'people' + (depth ? 'd' : ''); return m; };
    const g = B.geo(n), m = new THREE.InstancedMesh(g, patch(new THREE.MeshLambertMaterial({ vertexColors: true })), n); m.customDepthMaterial = patch(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), 1); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.matrixAutoUpdate = false; m.count = 0; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m);
    return { m, n, k: 0, M: m.instanceMatrix.array, a: ['aPose', 'aTop', 'aLow', 'aLook'].map((k) => g.attributes[k]) };
  });
  const MAX = NH + NL, keys = new Array(MAX).fill(null), pos = new Float32Array(MAX * 3); let n = 0, cx = 0, cy = 0, cz = 0, near = 0;
  return {
    pos, keys, get count() { return n; }, near2: () => near,
    begin(cam) { n = 0; for (const s of sets) s.k = 0; cx = cam.position.x; cy = cam.position.y; cz = cam.position.z; near = few ? 14 * 14 : 24 * 24; },
    /* one person: key for tapping, place, heading, action, phase, how strongly, look, tray, scale */
    put(key, x, y, z, ry, act, ph, amt, l, tray = 0, sc = 1) {
      const d = (x - cx) ** 2 + (y - cy) ** 2 + (z - cz) ** 2; let s = d < near && sets[0].k < sets[0].n ? sets[0] : sets[1]; if (s.k >= s.n) return false; const i = s.k++, o = i * 16, f = KIT * sc * (l.g ? 0.945 : 1), c = Math.cos(ry) * f, q = Math.sin(ry) * f, M = s.M, [P, T, W, K] = s.a, j = i * 4;
      M[o] = c; M[o + 1] = 0; M[o + 2] = -q; M[o + 3] = 0; M[o + 4] = 0; M[o + 5] = f; M[o + 6] = 0; M[o + 7] = 0; M[o + 8] = q; M[o + 9] = 0; M[o + 10] = c; M[o + 11] = 0; M[o + 12] = x; M[o + 13] = y; M[o + 14] = z; M[o + 15] = 1;
      let a = P.array; a[j] = act; a[j + 1] = ph % 6283.18; a[j + 2] = amt; a = T.array; a[j] = l.top.r; a[j + 1] = l.top.g; a[j + 2] = l.top.b; a[j + 3] = l.skin; a = W.array; a[j] = l.low.r; a[j + 1] = l.low.g; a[j + 2] = l.low.b; a[j + 3] = l.hair; a = K.array; a[j] = l.g; a[j + 1] = l.bits; a[j + 2] = tray; a[j + 3] = l.bare;
      if (n < MAX) { keys[n] = key; pos[n * 3] = x; pos[n * 3 + 1] = y + 0.5; pos[n * 3 + 2] = z; n++; } return true;
    },
    end() { for (const s of sets) { s.m.count = s.k; s.m.visible = s.k > 0; if (s.k) { s.m.instanceMatrix.needsUpdate = true; for (const a of s.a) a.needsUpdate = true; } } },
    /* something to tap that is drawn elsewhere, like a cat */
    note(key, x, y, z) { if (n < MAX) { keys[n] = key; pos[n * 3] = x; pos[n * 3 + 1] = y; pos[n * 3 + 2] = z; n++; } },
    find(key) { for (let i = 0; i < n; i++) if (keys[i] === key) return i; return -1; }, tris: () => sets.map((s) => s.m.geometry.attributes.position.count / 3)
  };
}
