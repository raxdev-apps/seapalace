/* People: one jointed body, drawn hundreds of times. Joints turn in the vertex shader, so a moving crowd costs the
   same as a still one. Three levels of detail share the same skeleton (telo.js). Model is in metres, facing +z. */
import * as THREE from 'three';
import { telo, HC } from './telo.js';

export const ACT = { idle: 0, walk: 1, sit: 2, eat: 3, grill: 4, pump: 5, ride: 6, lie: 7, photo: 8, hammer: 9, wave: 10, edge: 11, note: 12, swim: 13, jump: 14, talk: 15, mend: 16, sing: 17, throw: 18, helm: 19 };
const SKIN = [0xf0c8a4, 0xe2b48c, 0xc98f66, 0xf6d6b8, 0x9c6844, 0x6f4730], HAIR = [0x2a1d16, 0x4a3122, 0x7a5230, 0xc79a5a, 0x1b1a1c, 0x9b9a98];
const KIT = 0.52;   // metres to world units, a touch above life size so people read from the air

const lin = (a) => a.map((h) => { const c = new THREE.Color(h); return `vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`; }).join(',');
/* aPose: action, phase, amount, drop. aTop: shirt rgb, skin. aLow: trousers rgb, hair. aLook: gender (1 her), outfit bits, tray, bare legs */
const HEAD = `attribute vec3 bone; attribute vec4 aPose,aTop,aLow,aLook; vec3 pP,pN; varying vec3 vRest; varying vec4 vKit;
  void rx(vec2 o,float a){ float c=cos(a),s=sin(a); vec2 q=pP.yz-o; pP.yz=o+vec2(q.x*c-q.y*s,q.x*s+q.y*c); pN.yz=vec2(pN.y*c-pN.z*s,pN.y*s+pN.z*c); }
  void rz(vec2 o,float a){ float c=cos(a),s=sin(a); vec2 q=pP.xy-o; pP.xy=o+vec2(q.x*c-q.y*s,q.x*s+q.y*c); pN.xy=vec2(pN.x*c-pN.y*s,pN.x*s+pN.y*c); }
  void ry(float a){ float c=cos(a),s=sin(a); pP.xz=vec2(pP.x*c+pP.z*s,-pP.x*s+pP.z*c); pN.xz=vec2(pN.x*c+pN.z*s,-pN.x*s+pN.z*c); }
  bool has(float b){ return mod(floor(aLook.y/b),2.)>.5; }
  /* dva člena do cilja: d je (gor, naprej) od sklepa, f 1 koleno naprej, -1 komolec nazaj */
  void ik(vec2 d,float a,float b,float f,out float h,out float k){ float L=clamp(length(d),abs(a-b)+.02,a+b-.005), al=acos(clamp((a*a+L*L-b*b)/(2.*a*L),-1.,1.)); h=atan(-d.y,-d.x)-f*al; k=f*(3.14159-acos(clamp((a*a+b*b-L*L)/(2.*a*b),-1.,1.))); }
  void pose(){ float A=aPose.x,w=aPose.y,m=aPose.z,B=bone.x,s=sin(w),c=cos(w); float hL=0.,hR=0.,kL=0.,kR=0.,sL=.06,sR=.06,eL=-.18,eR=-.18,ln=0.,dy=0.,hd=0.,ot=.075,fl=0.,hy=0.,tl=0.,tw=0.,fL=0.,fR=0.,dz=0.,sp=0.,cu=A>3.5&&A<6.5||A>8.5&&A<9.5||A>15.5&&A<16.5||A>17.5?1.35:A>7.5&&A<8.5?1.1:.12;
    if(A<.5||(A>1.5&&A<3.5)) hy=.62*smoothstep(.2,.9,sin(w*.11+1.))-.55*smoothstep(.3,.95,sin(w*.083+4.));
    if(A<.5){ dy=.004*sin(w*.55); tl=.035*sin(w*.14); ln=.015*sin(w*.23); sL+=.05*sin(w*.21); sR-=.05*sin(w*.19); hd=.06*sin(w*.13); hR=-.05; }
    else if(A<1.5){ hL=-.55*s*m; hR=.55*s*m; kL=.95*max(0.,c)*m; kR=.95*max(0.,-c)*m; sL=.5*s*m; sR=-.5*s*m; eL=-.25-.2*m; eR=eL; ln=.05*m; dy=-.022*abs(s)*m; tw=.13*s*m; tl=.02*c*m; fL=-(hL+kL)*.62; fR=-(hR+kR)*.62; }
    else if(A<3.5){ hL=-1.5; hR=-1.44; kL=1.46; kR=1.4; sL=-.62; eL=-1.05; sR=-.62; eR=-1.05; dy=-.4; ln=.03*sin(w*.2); if(A>2.5){ float e=smoothstep(.55,1.,sin(w*.55)); sR=mix(-.62,-.95,e); eR=mix(-1.05,-2.05,e); hd=.1*e; } }
    else if(A<4.5){ ln=.16; sR=-.95+.28*sin(w*.9); eR=-.75; sL=-.35; eL=-.9; hd=.28; }
    else if(A<5.5){ float u=sin(w*1.5); ln=.72+.14*u; sL=-1.-.1*u; sR=sL; eL=-.25-.25*(1.+u); eR=eL; hL=-.42; hR=.1; kL=.55; kR=.12; dy=-.06; ot=-.12; hd=-.3; }
    else if(A<6.5){ /* kolo, skuter, štirikolesnik (količina 1, 2, 3): dlani na ročkah, stopala na pedalih ali podnožju */
      float fs=aLook.x>.5?.95:1.; vec3 gr=vec3(.26,.985,.435); vec2 pL=vec2(.300+.127*c,.077+.127*s), pR=vec2(.300-.127*c,.077-.127*s); dy=.065; dz=-.085; ln=.42; sp=.05;
      if(m>2.5){ gr=vec3(.335,1.08,.31); pL=pR=vec2(.32,.17); dy=.05; dz=-.23; ln=.12; sp=.34; } else if(m>1.5){ gr=vec3(.285,1.125,.47); pL=pR=vec2(.395,.31); dy=.03; dz=-.135; ln=.10; sp=.04; }
      gr/=fs; pL/=fs; pR/=fs; dy/=fs; vec2 hp=vec2(.92+dy,dz); ik(pL+vec2(.098,-.065)-hp,.43,.405,1.,hL,kL); ik(pR+vec2(.098,-.065)-hp,.43,.405,1.,hR,kR); fL=.12-(hL+kL); fR=.12-(hR+kR);
      vec2 rm=vec2(.94+dy+.465*cos(ln),dz+.465*sin(ln)), q=gr.yz+vec2(-.008,-.004)-rm; q=vec2(q.x*cos(ln)+q.y*sin(ln),q.y*cos(ln)-q.x*sin(ln)); ot=asin(clamp((gr.x+.022-(aLook.x>.5?.171:.190))/max(length(q),.3),-.5,.7)); q*=cos(ot)*.985; ik(q,.265,.362,-1.,sL,eL); sR=sL; eR=eL; hd=-ln*.8; }
    else if(A<7.5){ kL=.35+.05*sin(w*.2); hL=-.3; sL=-2.7; eL=-1.3; sR=.1; fl=1.; }
    else if(A<8.5){ sL=-1.15; sR=-1.15; eL=-1.15; eR=-1.15; ot=-.2; hd=-.08; ln=-.04; }
    else if(A<9.5){ float u=pow(.5+.5*sin(w*1.7),3.); ln=.3; sR=-1.9+1.25*u; eR=-.75; sL=-.75; eL=-.6; hL=-.3; kL=.3; hd=.25; }
    else if(A<10.5){ sR=-2.75; eR=-.35; hd=.03*sin(w*.5); ln=-.02; }
    else if(A<11.5){ hL=-1.45; hR=-1.45; kL=1.25+.22*sin(w*.35); kR=1.25-.22*sin(w*.35); dy=-.86; ln=-.12; sL=.42; sR=.42; eL=-.1; eR=-.1; }
    else if(A>12.5&&A<13.5){ sL=-1.6-1.5*s; sR=-1.6+1.5*s; eL=-.35-.35*c; eR=-.35+.35*c; hL=.12*sin(w*2.4); hR=-hL; kL=.15; kR=.15; hd=-.55; fl=2.; }
    else if(A>18.5){ float fs=aLook.x>.5?.95:1.; vec3 gr=vec3(.15,.975,.33)/fs; kL=.16; kR=.22; hL=-.10; hR=-.13; dy=-.012; ln=.07; hy=.25*sin(w*.13); vec2 q=gr.yz-vec2(1.40,.03); ot=asin(clamp((gr.x+.02-.19)/.5,-.4,.4)); ik(q,.265,.362,-1.,sL,eL); sR=sL; eR=eL; }
    else if(A>17.5){ float u=fract(w*.05),q=smoothstep(0.,.35,u)-smoothstep(.4,.55,u); sR=.9*q-1.5*smoothstep(.42,.55,u)*(1.-smoothstep(.7,.95,u)); eR=-.25; ln=.12+.2*smoothstep(.4,.55,u)*(1.-smoothstep(.7,.95,u)); hL=-.35*smoothstep(.4,.55,u)*(1.-smoothstep(.7,.95,u)); }
    else if(A>16.5){ sL=-.35; eL=-1.7; sR=-.55-.25*max(0.,sin(w*.21)); eR=-1.2; hd=-.12+.05*sin(w*.4); tl=.06*sin(w*.2); ot=.16; }
    else if(A>15.5){ hL=-1.5; hR=-1.44; kL=1.46; kR=1.4; dy=-.4; sL=-.72+.12*sin(w); eL=-.95; sR=-.72+.16*sin(w*1.1+1.6); eR=-.95-.2*sin(w*1.1); hd=.34; ln=.1; }
    else if(A>14.5){ sR=-.55+.35*sin(w*.7); eR=-1.25-.35*sin(w*.7+.8); sL=-.2+.18*sin(w*.5+2.); eL=-.9; hy=.18*sin(w*.33); hd=.05*sin(w*.9); tl=.05*sin(w*.37); dy=.004*sin(w*.55); }
    else if(A>13.5){ sL=-2.5; sR=-2.5; eL=-.3; eR=-.3; ot=-.5; hL=-1.15*m; hR=-.8*m; kL=1.5*m; kR=1.2*m; ln=.12; }
    else { sL=-.75; eL=-1.35; sR=-.7+.05*sin(w*2.6); eR=-1.5; ot=-.14; hd=.3; ln=.06; }
    if(aLook.z>.5&&A<1.5){ sR=-.55; eR=-1.75; ot=.16; }
    pP=position; pN=normal; float F=bone.z, fem=aLook.x;
    bool hatty=has(2.)||has(64.), bald=has(512.), dolgi=has(256.)&&!hatty; if((F==1.&&(fem<.5||bald||dolgi))||(F==15.&&(fem<.5||bald||!dolgi))||(F==2.&&(fem>.5||bald))||(F==3.&&!has(2.))||(F==4.&&!has(1.))||(F==5.&&aLook.z<.5)||(F==6.&&!has(4.))||(F==7.&&!has(16.))||(F==12.&&!has(64.))||(F==9.&&(fem<.5||!has(128.)))||(F==10.&&(fem<.5||has(128.)||has(256.)||hatty||bald))||(F==11.&&!bald)||(F==13.&&!has(1024.))||(F==17.&&(A<7.5||A>8.5))){ pP=vec3(0.,1.2,0.); pN=vec3(0.,1.,0.); vRest=pP; return; }
    float y0=pP.y, sd=(B==4.||B==8.)?-1.:1., S=bone.y; vRest=pP;
    /* oblačila: dolge hlače in dolg rokav sta širša od noge oziroma roke; brada je kratka plast na koži */
    if(S==5.&&aLook.w<.5){ vec2 c=vec2(sd*.088,0.); pP.xz=c+normalize(pP.xz-c)*mix(.063,.0785,smoothstep(.10,.56,y0)); if(y0<.10) pP.y=max(y0,.074); } if(S==2.&&B>5.5&&B<9.5){ if(has(4.)){ pP.y=max(pP.y,.60); float t=smoothstep(.93,.84,y0); pP.xz=mix(pP.xz,vec2(sd*.088,0.)+(pP.xz-vec2(sd*.088,0.))*.76,t); } else if(aLook.w<.5) pP.xz=mix(pP.xz,vec2(sd*.088,0.)+(pP.xz-vec2(sd*.088,0.))*.90,smoothstep(.66,.56,y0)); } if(S==6.&&has(8.)){ pP.x=sd*.19+(pP.x-sd*.19)*1.34; pP.z*=1.34; } if(S==1.&&has(8.)&&B>1.5&&B<5.5){ float t=smoothstep(1.30,1.22,y0); pP.x=mix(pP.x,sd*.19+(pP.x-sd*.19)*.90,t); pP.z*=1.-.10*t; } if(S==1.&&B<.5&&has(4.)){ float t=smoothstep(1.06,.99,y0); pP.xz*=1.-.17*t; pP.y=max(pP.y,.96); } if(S>3.02&&S<3.99&&has(32.)) pP+=pN*.0075*(S-3.);
    if(hatty&&(F==1.||F==2.||F==11.)&&y0>1.668){ float t=smoothstep(1.668,1.700,y0); pP.x*=1.-.10*t; pP.z*=1.-.10*t; pP.y-=.012*t; }
    if(fem>.5){ if(B<.5){ float pas=exp(-pow((y0-1.10)/.09,2.)), pr=exp(-pow((y0-1.285)/.058,2.)); pP.x*=(1.-.13*pas)*mix(1.,.90,smoothstep(1.12,1.32,y0)); pP.z*=1.-.10*pas; if(S==1.){ float bk=exp(-pow((y0-.92)/.10,2.)); pP.x*=1.+.06*bk; pP.z*=1.+.07*bk*step(pP.z,0.); } if(F==0.&&S==1.) pP.z+=.036*pr*step(0.,pP.z)*exp(-pow((abs(pP.x)-.062)/.052,2.)); } else if(B>1.5&&B<5.5){ pP.x-=sd*.019; pP.x=sd*.171+(pP.x-sd*.171)*.88; pP.z*=.88; } else if(B>5.5&&B<9.5){ float bk=exp(-pow((y0-.90)/.13,2.)); pP.x*=1.+.06*bk; pP.z*=1.+.07*bk*step(pP.z,0.); if(S!=2.){ pP.x=sd*.088+(pP.x-sd*.088)*.91; pP.z*=S==9.?.95:.92; } } else if(B==12.){ pP.xz*=.88; } else if(B==1.&&F==0.&&S>=3.&&S<4.){ float ce=smoothstep(1.62,1.54,y0); pP.x*=1.-.07*ce; pP.z-=.003*ce; } }
    if(B>5.5&&B<9.5){ bool R=B>7.5; float aw=smoothstep(.125,.07,y0), kw=smoothstep(.565,.425,y0), hw=smoothstep(1.03,.84,y0); if(aw>0.) rx(vec2(.085,-.006),(R?fR:fL)*aw); if(kw>0.) rx(vec2(.49,0.),(R?kR:kL)*kw); rx(vec2(.92,0.),(R?hR:hL)*hw); if(sp!=0.) rz(vec2(sd*.088,.92),sd*sp*hw); }
    else if(B==11.){ float hw=smoothstep(1.,.80,y0), q=clamp(pP.x*6.+.5,0.,1.), hh=mix(hR,hL,q); if(A>.5&&A<1.5) hh*=.85; if(F==4.) hh=min(hh,min(hL,hR)*.8); float se=smoothstep(.5,1.35,-hh); if(y0<.92){ pP.y=.92-(.92-y0)*(1.-.18*se); pP.z*=1.-.42*se; pP.x*=1.-.12*se; } rx(vec2(.92,0.),hh*hw*.96); }
    else { if(B>1.5&&B<5.5){ bool R=B>3.5; if(S>=3.&&S<4.&&y0<.86&&cu>0.) rz(vec2(sd*.182,.806),-sd*cu*(vRest.z>.036?.45:1.)*smoothstep(.812,.755,y0)); rx(vec2(1.14,0.),(R?eR:eL)*smoothstep(1.205,1.075,y0)); rx(vec2(1.405,0.),R?sR:sL); rz(vec2(sd*.172,1.405),sd*(ot+(A>9.5&&A<10.5&&R?-.25-.3*sin(w*1.6):0.))); if(A>9.5&&A<10.5&&R) pP.x-=.02; }
      float up=B<.5?smoothstep(1.,1.36,y0):1.; if(B==1.||B==12.){ float g=B==1.?1.:smoothstep(1.47,1.60,y0); if(S==8.||(S==10.&&F==16.)){ float bl=step(.965,fract(w*.037+aTop.w*.21+aLow.r)); pP.y=mix(pP.y,${(HC - 0.0015).toFixed(4)},bl*.93); pP.z-=bl*.002; } rz(vec2(0.,1.51),tl*g); ry(hy*g); rx(vec2(1.51,-.005),hd*g); up=0.; }
      if(tw!=0.) ry(-tw*up*(B<.5?1.:.9)); if(B==10.) pP.y+=.012*abs(s)*m; rx(vec2(.94,0.),ln*(B<.5?smoothstep(.90,1.12,y0):1.)); if(A>.5&&A<1.5) pP.x+=.012*c*m; }
    pP.y+=dy; pP.z+=dz; if(fl>1.5){ rx(vec2(1.1,0.),1.42); pP.y-=1.12; } else if(fl>.5){ rx(vec2(0.,0.),-1.5708); pP.y+=.13; pP.z+=.85; } }
  const vec3 SK[6]=vec3[6](${lin(SKIN)}); const vec3 HR[6]=vec3[6](${lin(HAIR)});
  vec3 tint(vec3 c){ float S=bone.y; vec3 k=SK[int(aTop.w+.5)], h=HR[int(aLow.w+.5)]; vKit=vec4(S,fract(aTop.r*5.3+aTop.b*9.1+aLow.g*3.7),aLook.x,has(8.)||has(1.)?1.:0.);
    if(S==8.) return c; if(S==9.) return c*mix(vec3(.33,.20,.12),aTop.rgb*.45+.16,step(.5,fract(aLow.r*7.3))); if(S==10.){ if(bone.z==16.) return c*mix(vec3(.13,.065,.03),mix(vec3(.10,.17,.22),vec3(.14,.17,.08),step(.75,fract(aLow.b*17.))),step(.62,fract(aLow.r*11.+aTop.g*5.))); if(bone.z==4.) return aLow.a>9.?c:c*mix(vec3(.03,.09,.16),vec3(.75,.72,.64),step(.62,fract(aTop.r*3.7))); return c; }
    if(S>=3.&&S<4.){ float br=(S-3.)*(aLook.x>.5?0.:1.); return mix(k*c,h*(.75+.35*c.r),br*(has(32.)?.93:.17)); }
    return S<.5?c:S<1.5?aTop.rgb*c:S<2.5?(has(4.)&&bone.x<10.&&position.y<.9?k:aLow.rgb*c):S<4.5?h*c:S<5.5?(aLook.w>.5?k:aLow.rgb)*c:(has(8.)?aTop.rgb:k)*c; }`;
/* tkanina, koža in lasje v sličici: vzorci na majicah, gube blaga, prameni, toplejša senca na koži */
const FRAG = `varying vec3 vRest; varying vec4 vKit; float hs(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); } float nz(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1.,0.)),f.x),mix(hs(i+vec2(0.,1.)),hs(i+1.),f.x),f.y); }`;
const BLAGO = `{ float S=vKit.x,q=vKit.y; if(S>.9&&S<1.1&&vKit.w<.5){ vec3 b=diffuseColor.rgb; float y=vRest.y, pr=1.-smoothstep(.002,.006,fwidth(y)); if(q<.17){ float t=smoothstep(.40,.46,abs(fract(y*27.)-.5)*2.*.92); b=mix(b,mix(vec3(.05,.10,.20),vec3(.86,.85,.80),step(dot(b,vec3(.33)),.35)),(1.-t)*pr*.9); } else if(q<.29){ float a=(abs(vRest.x)>.152?vRest.z:vRest.x)*1.25; b*=1.-.22*pr*(step(.5,fract(y*20.))+step(.5,fract(a*16.))); } else if(q<.41){ float a=(abs(vRest.x)>.152?vRest.z:vRest.x)*6.; vec2 c=vec2(a*5.,y*24.); vec2 f=fract(c+vec2(.5*mod(floor(c.y),2.),0.))-.5; b=mix(b,mix(vec3(.88,.86,.80),vec3(.60,.16,.14),step(.6,dot(b,vec3(.33)))),(1.-smoothstep(.16,.24,length(f*vec2(1.,.9))))*pr*.85); } diffuseColor.rgb=b; }
  if(S>3.99&&S<4.01) diffuseColor.rgb*=.84+.32*nz(vec2(atan(vRest.x,vRest.z+.01)*60.,vRest.y*26.)); }`;
const GUBE = `{ float S=vKit.x; if((S>.9&&S<2.1)||(S>4.9&&S<6.1)){ vec3 r=vRest; vec2 g=vec2(r.x*9.+r.y*7.,r.y*17.-abs(r.x)*22.); float e=.05,a=nz(g),b=nz(g+vec2(e,0.)),c=nz(g+vec2(0.,e)); float moc=.030*(S<2.1?1.:.7)/e; normal=normalize(normal+normalize(vec3(1.,.2,0.))*(a-b)*moc+vec3(0.,1.,0.)*(a-c)*moc); } }`;

export const look = (o = {}) => { const top = new THREE.Color(o.top ?? 0xf2efe6), low = new THREE.Color(o.low ?? 0x3a4654); return { g: o.g ? 1 : 0, top, low, skin: o.skin ?? 1, hair: o.hair ?? 1, bits: (o.apron ? 1 : 0) + (o.hat ? 2 : 0) + (o.skirt ? 4 : 0) + (o.sleeves ? 8 : 0) + (o.pack ? 16 : 0) + (o.beard ? 32 : 0) + (o.cap ? 64 : 0) + (o.pony ? 128 : 0) + (o.bob ? 256 : 0) + (o.bald ? 512 : 0) + (o.shades ? 1024 : 0), sc: o.sc || 1, bare: o.bare ? 1 : 0, tray: 0 }; };
const TOPS = [0xe2725b, 0xf2efe6, 0x3b7ea1, 0xf0b44c, 0x5aa58c, 0xd96a8a, 0x4d5f8f, 0xffffff, 0x9bc4d8, 0xc94f4f, 0x8fb573, 0xf4d9c6], LOWS = [0x3a4c63, 0xd9ccb2, 0x6b7a86, 0xf2efe6, 0x2f3a44, 0xb98f6a, 0x7c96a8];
export function guest(r, kid) { const g = r() < 0.5, h = r(), old = !kid && r() < 0.16, x = r(); return look({ g, top: TOPS[(r() * TOPS.length) | 0], low: LOWS[(r() * LOWS.length) | 0], skin: [0, 0, 1, 1, 1, 2, 3, 3, 4, 5][(r() * 10) | 0], hair: old ? 5 : (r() * 5) | 0, hat: h < 0.2, cap: h > 0.86, bare: r() < 0.8, skirt: g && r() < 0.45, pony: g && x < 0.34, bob: g && x > 0.7, bald: !g && old && x < 0.6, beard: !g && !kid && r() < 0.3, pack: !kid && r() < 0.2, shades: !kid && h >= 0.2 && r() < 0.28 }); }
export const PLAYER = { f: look({ g: 1, top: 0xf6f1e4, low: 0x2f5f7d, skin: 0, hair: 2, bare: 1, pony: 1 }), m: look({ top: 0x2f7f86, low: 0xd8c9a8, skin: 0, hair: 1, bare: 1 }) };
export const WORK = { waiter: (p) => ({ ...p, top: new THREE.Color(0xfbfaf5), low: new THREE.Color(0x20262c), bare: 0, bits: (p.bits & 128) | 1 }), host: (p) => ({ ...p, top: new THREE.Color(0x8fc4d6), low: new THREE.Color(0xf2efe6), bare: 0, bits: p.bits & 128 }), baker: (p) => ({ ...p, top: new THREE.Color(0xfbf7ee), low: new THREE.Color(0x8a93a0), bare: 0, bits: (p.bits & 128) | 9 }), cook: (p) => ({ ...p, top: new THREE.Color(0xfbfaf5), low: new THREE.Color(0x39424a), bare: 0, bits: (p.bits & 128) | 9 }), bikes: (p) => ({ ...p, top: new THREE.Color(0xf0b44c), bits: p.bits & 128 }), shop: (p) => ({ ...p, top: new THREE.Color(0x7d9c6a), bare: 0, bits: (p.bits & 128) | 9 }), fisher: (p) => ({ ...p, top: new THREE.Color(0xe8b52f), low: new THREE.Color(0x33424c), bare: 0, bits: (p.bits & 128) | 72 }), dock: (p) => ({ ...p, top: new THREE.Color(0xf6f2e8), low: new THREE.Color(0x24415c), bits: (p.bits & 128) | 64 }), storm: (p) => ({ ...p, top: new THREE.Color(0xf2b61f), low: new THREE.Color(0xd49a18), bare: 0, bits: (p.bits & 128) | 72 }) };

export function createPeople(scene, few) {
  /* 0 od blizu, 1 srednje, 2 daleč */
  const dotik = typeof matchMedia !== 'undefined' && matchMedia('(pointer:coarse)').matches, N0 = few ? 2 : dotik ? 5 : 9, NH = few ? 16 : 34, NL = few ? 150 : 380, B0 = telo(0), sets = [[telo(2), N0], [telo(1), NH], [B0, NL], [B0, N0 + NH]].map(([B, n], st) => {
    const patch = (m, depth) => { m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + HEAD).replace('#include <begin_vertex>', (depth ? 'pose();' : '') + 'vec3 transformed=pP' + (depth === 2 ? '-pN*.007' : '') + ';'); if (depth) return; s.vertexShader = s.vertexShader.replace('#include <color_vertex>', 'vColor=vec4(tint(color.rgb),1.);').replace('#include <beginnormal_vertex>', 'pose(); vec3 objectNormal=pN;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + FRAG).replace('#include <color_fragment>', '#include <color_fragment>\n' + (st < 2 ? BLAGO : '')).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + (st < 1 ? GUBE : '')).replace('#include <opaque_fragment>', `vec3 vn=normalize(vViewPosition); float rim=1.-clamp(dot(normalize(normal),vn),0.,1.); outgoingLight*=1.+.30*rim*rim; if(vKit.x>=3.&&vKit.x<4.||vKit.x>6.9&&vKit.x<7.1) outgoingLight=outgoingLight*vec3(1.05,.995,.96)+diffuseColor.rgb*vec3(.055,.018,.010); ${st < 1 ? 'if(vKit.x==8.) outgoingLight+=.10*pow(clamp(dot(normalize(normal),normalize(vn+vec3(.2,.5,.1))),0.,1.),40.); if(vKit.x>3.99&&vKit.x<4.01) outgoingLight+=diffuseColor.rgb*.55*pow(clamp(1.-abs(dot(normalize(normal),normalize(vn+vec3(0.,.9,0.)))-.86)*4.,0.,1.),2.);' : ''}\n#include <opaque_fragment>`); }; m.customProgramCacheKey = () => 'people' + (depth ? 'd' + depth : st); return m; };
    const g = B.geo(n), m = new THREE.InstancedMesh(g, patch(new THREE.MeshLambertMaterial({ vertexColors: true })), n); m.customDepthMaterial = patch(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), st === 3 ? 2 : 1); m.receiveShadow = st < 3; m.castShadow = st > 1; if (st === 3) { /* samo senca bližnjih, s preprostim telesom */ m.material.colorWrite = m.material.depthWrite = false; m.renderOrder = -5; } m.frustumCulled = false; m.matrixAutoUpdate = false; m.count = 0; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m);
    return { m, n, k: 0, M: m.instanceMatrix.array, a: ['aPose', 'aTop', 'aLow', 'aLook'].map((k) => g.attributes[k]) };
  });
  const MAX = N0 + NH + NL, keys = new Array(MAX).fill(null), pos = new Float32Array(MAX * 3), dir = new Float32Array(MAX); let n = 0, cx = 0, cy = 0, cz = 0, near = 0;
  const vpis = (s, x, y, z, ry, act, ph, amt, l, tray, sc) => { const i = s.k++, o = i * 16, f = KIT * sc * (l.g ? 0.95 : 1), c = Math.cos(ry) * f, q = Math.sin(ry) * f, M = s.M, [P, T, W, K] = s.a, j = i * 4;
      M[o] = c; M[o + 1] = 0; M[o + 2] = -q; M[o + 3] = 0; M[o + 4] = 0; M[o + 5] = f; M[o + 6] = 0; M[o + 7] = 0; M[o + 8] = q; M[o + 9] = 0; M[o + 10] = c; M[o + 11] = 0; M[o + 12] = x; M[o + 13] = y; M[o + 14] = z; M[o + 15] = 1;
      let a = P.array; a[j] = act; a[j + 1] = ph % 6283.18; a[j + 2] = amt; a = T.array; a[j] = l.top.r; a[j + 1] = l.top.g; a[j + 2] = l.top.b; a[j + 3] = l.skin; a = W.array; a[j] = l.low.r; a[j + 1] = l.low.g; a[j + 2] = l.low.b; a[j + 3] = l.hair; a = K.array; a[j] = l.g; a[j + 1] = l.bits; a[j + 2] = tray; a[j + 3] = l.bare; };
  return {
    pos, keys, dir, get count() { return n; }, near2: () => near,
    begin(cam) { n = 0; for (const s of sets) s.k = 0; cx = cam.position.x; cy = cam.position.y; cz = cam.position.z; near = few ? 15 * 15 : 22 * 22; },
    /* one person: key for tapping, place, heading, action, phase, how strongly, look, tray, scale */
    put(key, x, y, z, ry, act, ph, amt, l, tray = 0, sc = 1) {
      const d = (x - cx) ** 2 + (y - cy) ** 2 + (z - cz) ** 2; const bl = (few ? 7 : 10) * KIT * sc; let s = d < bl * bl && sets[0].k < sets[0].n ? sets[0] : d < near && sets[1].k < sets[1].n ? sets[1] : sets[2]; if (s.k >= s.n) return false; vpis(s, x, y, z, ry, act, ph, amt, l, tray, sc); if (s !== sets[2]) vpis(sets[3], x, y, z, ry, act, ph, amt, l, tray, sc);
      if (n < MAX) { keys[n] = key; dir[n] = ry; pos[n * 3] = x; pos[n * 3 + 1] = y + 0.5; pos[n * 3 + 2] = z; n++; } return true;
    },
    end() { for (const s of sets) { s.m.count = s.k; s.m.visible = s.k > 0; if (s.k) { s.m.instanceMatrix.needsUpdate = true; for (const a of s.a) a.needsUpdate = true; } } },
    /* something to tap that is drawn elsewhere, like a cat */
    note(key, x, y, z) { if (n < MAX) { keys[n] = key; pos[n * 3] = x; pos[n * 3 + 1] = y; pos[n * 3 + 2] = z; n++; } },
    find(key) { for (let i = 0; i < n; i++) if (keys[i] === key) return i; return -1; }, tris: () => sets.slice(0, 3).map((s) => s.m.geometry.index.count / 3)
  };
}
