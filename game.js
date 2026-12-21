(()=>{var Bi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ki={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Iu=0,wc=1,Lu=2;var as=1,Du=2,$s=3,zi=0,je=1,jn=2,Qn=0,mi=1,Ys=2,Ec=3,Tc=4,Eo=5;var os=100,Uu=101,Nu=102,Fu=103,Ou=104,Bu=200,To=201,ku=202,zu=203,Gr=204,Ac=205,Vu=206,Hu=207,Gu=208,Wu=209,Xu=210,qu=211,$u=212,Yu=213,Zu=214,Ha=0,Ga=1,Wa=2,Os=3,Xa=4,qa=5,$a=6,Ya=7,Ao=0,Ju=1,Ku=2,Bn=0,Rc=1,Cc=2,Pc=3,Wr=4,Ic=5,Lc=6,Dc=7;var Uc=300,Vi=301,ls=302,Ro=303,Co=304,Xr=306,Yn=1e3,qn=1001,Za=1002,Ye=1003,ju=1004;var qr=1005;var Oe=1006,Po=1007;var ti=1008;var mn=1009,Nc=1010,Fc=1011,Zs=1012,Io=1013,kn=1014,Tn=1015,un=1016,Lo=1017,Do=1018,Js=1020,Oc=35902,Bc=35899,kc=1021,zc=1022,gn=1023,Zn=1026,Hi=1027,Uo=1028,No=1029,Gi=1030,Fo=1031;var Oo=1033,$r=33776,Yr=33777,Zr=33778,Jr=33779,Bo=35840,ko=35841,zo=35842,Vo=35843,Ho=36196,Go=37492,Wo=37496,Xo=37488,qo=37489,Kr=37490,$o=37491,Yo=37808,Zo=37809,Jo=37810,Ko=37811,jo=37812,Qo=37813,tl=37814,el=37815,nl=37816,il=37817,sl=37818,rl=37819,al=37820,ol=37821,ll=36492,cl=36494,hl=36495,ul=36283,fl=36284,jr=36285,dl=36286;var _r=2300,Ja=2301,za=2302,mc=2303,gc=2400,xc=2401,_c=2402;var Qu=3200;var pl=0,tf=1,gi="",ln="srgb",vr="srgb-linear",yr="linear",ge="srgb";var Va=7680;var ef=519,nf=512,sf=513,rf=514,ml=515,af=516,of=517,gl=518,lf=519,cf=35044,Qr=35048;var Vc="300 es",Nn=2e3,Bs=2001;function mp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function gp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hf(){let i=Mr("canvas");return i.style.display="block",i}var Kh={},ks=null;function Hc(...i){let t="THREE."+i.shift();ks?ks("log",t,...i):console.log(t,...i)}function uf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=uf(i);let t="THREE."+i.shift();if(ks)ks("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=uf(i);let t="THREE."+i.shift();if(ks)ks("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function is(...i){let t=i.join(" ");t in Kh||(Kh[t]=!0,qt(...i))}function ff(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var df={[Ha]:Ga,[Wa]:$a,[Xa]:Ya,[Os]:qa,[Ga]:Ha,[$a]:Wa,[Ya]:Xa,[qa]:Os},Fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jh=1234567,gr=Math.PI/180,zs=180/Math.PI;function Ks(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function Gc(i,t){return(i%t+t)%t}function xp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function _p(i,t,e){return i!==t?(e-i)/(t-i):0}function xr(i,t,e){return(1-e)*i+e*t}function vp(i,t,e,n){return xr(i,t,1-Math.exp(-e*n))}function yp(i,t=1){return t-Math.abs(Gc(i,t*2)-t)}function Mp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function bp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Sp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function wp(i,t){return i+Math.random()*(t-i)}function Ep(i){return i*(.5-Math.random())}function Tp(i){i!==void 0&&(jh=i);let t=jh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ap(i){return i*gr}function Rp(i){return i*zs}function Cp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Pp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ip(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ns(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function on(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var ta={DEG2RAD:gr,RAD2DEG:zs,generateUUID:Ks,clamp:ne,euclideanModulo:Gc,mapLinear:xp,inverseLerp:_p,lerp:xr,damp:vp,pingpong:yp,smoothstep:Mp,smootherstep:bp,randInt:Sp,randFloat:wp,randFloatSpread:Ep,seededRandom:Tp,degToRad:Ap,radToDeg:Rp,isPowerOfTwo:Cp,ceilPowerOfTwo:Pp,floorPowerOfTwo:Ip,setQuaternionFromProperEuler:Lp,normalize:on,denormalize:Ns},Zc=class Zc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zc.prototype.isVector2=!0;var Ft=Zc,hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],g=r[a+2],y=r[a+3];if(f!==y||l!==u||c!==d||h!==g){let m=l*u+c*d+h*g+f*y;m<0&&(u=-u,d=-d,g=-g,y=-y,m=-m);let p=1-o;if(m<.9995){let M=Math.acos(m),S=Math.sin(M);p=Math.sin(p*M)/S,o=Math.sin(o*M)/S,l=l*p+u*o,c=c*p+d*o,h=h*p+g*o,f=f*p+y*o}else{l=l*p+u*o,c=c*p+d*o,h=h*p+g*o,f=f*p+y*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-o*d,t[e+2]=c*g+h*d+o*u-l*f,t[e+3]=h*g-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Jc=class Jc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wl.copy(this).projectOnVector(t),this.sub(Wl)}reflect(t){return this.sub(Wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Jc.prototype.isVector3=!0;var F=Jc,Wl=new F,Qh=new hn,Kc=class Kc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],y=s[0],m=s[3],p=s[6],M=s[1],S=s[4],v=s[7],b=s[2],E=s[5],I=s[8];return r[0]=a*y+o*M+l*b,r[3]=a*m+o*S+l*E,r[6]=a*p+o*v+l*I,r[1]=c*y+h*M+f*b,r[4]=c*m+h*S+f*E,r[7]=c*p+h*v+f*I,r[2]=u*y+d*M+g*b,r[5]=u*m+d*S+g*E,r[8]=u*p+d*v+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=f*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xl.makeScale(t,e)),this}rotate(t){return is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xl.makeRotation(-t)),this}translate(t,e){return is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Kc.prototype.isMatrix3=!0;var Jt=Kc,Xl=new Jt,tu=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dp(){let i={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return is("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return is("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vr]:{primaries:t,whitePoint:n,transfer:yr,toXYZ:tu,fromXYZ:eu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:tu,fromXYZ:eu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var oe=Dp();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ms,Ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ms===void 0&&(Ms=Mr("canvas")),Ms.width=t.width,Ms.height=t.height;let s=Ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Mr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Up=0,Vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Ks(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ql(s[a].image)):r.push(ql(s[a]))}else r=ql(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ql(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var Np=0,$l=new F,Ke=class i extends Fn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qn,s=qn,r=Oe,a=ti,o=gn,l=mn,c=i.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Ks(),this.name="",this.source=new Vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize($l).x}get height(){return this.source.getSize($l).y}get depth(){return this.source.getSize($l).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yn:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case Za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yn:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case Za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Uc;Ke.DEFAULT_ANISOTROPY=1;var jc=class jc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(d+1)/2,b=(p+1)/2,E=(h+u)/4,I=(f+y)/4,_=(g+m)/4;return S>v&&S>b?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=I/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=_/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=I/r,s=_/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-y)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jc.prototype.isVector4=!0;var xe=jc,ja=class extends Fn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new Ke(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Oe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ze=class extends ja{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},br=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var wo=class wo{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,g,y,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/bs.setFromMatrixColumn(t,0).length(),r=1/bs.setFromMatrixColumn(t,1).length(),a=1/bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,g=o*h,y=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,y=c*f;e[0]=u+y*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,y=c*f;e[0]=u-y*o,e[4]=-a*f,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,g=o*h,y=o*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+y,e[1]=l*f,e[5]=y*c+u,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-u*f,e[8]=g*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-y*f}else if(t.order==="XZY"){let u=a*l,d=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+y,e[5]=a*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=o*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fp,t,Op)}lookAt(t,e,n){let s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),wi.crossVectors(n,vn),wi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),wi.crossVectors(n,vn)),wi.normalize(),ga.crossVectors(vn,wi),s[0]=wi.x,s[4]=ga.x,s[8]=vn.x,s[1]=wi.y,s[5]=ga.y,s[9]=vn.y,s[2]=wi.z,s[6]=ga.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],M=n[3],S=n[7],v=n[11],b=n[15],E=s[0],I=s[4],_=s[8],T=s[12],A=s[1],P=s[5],U=s[9],k=s[13],D=s[2],V=s[6],Z=s[10],J=s[14],rt=s[3],$=s[7],nt=s[11],st=s[15];return r[0]=a*E+o*A+l*D+c*rt,r[4]=a*I+o*P+l*V+c*$,r[8]=a*_+o*U+l*Z+c*nt,r[12]=a*T+o*k+l*J+c*st,r[1]=h*E+f*A+u*D+d*rt,r[5]=h*I+f*P+u*V+d*$,r[9]=h*_+f*U+u*Z+d*nt,r[13]=h*T+f*k+u*J+d*st,r[2]=g*E+y*A+m*D+p*rt,r[6]=g*I+y*P+m*V+p*$,r[10]=g*_+y*U+m*Z+p*nt,r[14]=g*T+y*k+m*J+p*st,r[3]=M*E+S*A+v*D+b*rt,r[7]=M*I+S*P+v*V+b*$,r[11]=M*_+S*U+v*Z+b*nt,r[15]=M*T+S*k+v*J+b*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],y=t[7],m=t[11],p=t[15],M=l*d-c*u,S=o*d-c*f,v=o*u-l*f,b=a*d-c*h,E=a*u-l*h,I=a*f-o*h;return e*(y*M-m*S+p*v)-n*(g*M-m*b+p*E)+s*(g*S-y*b+p*I)-r*(g*v-y*E+m*I)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],y=t[13],m=t[14],p=t[15],M=e*o-n*a,S=e*l-s*a,v=e*c-r*a,b=n*l-s*o,E=n*c-r*o,I=s*c-r*l,_=h*y-f*g,T=h*m-u*g,A=h*p-d*g,P=f*m-u*y,U=f*p-d*y,k=u*p-d*m,D=M*k-S*U+v*P+b*A-E*T+I*_;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/D;return t[0]=(o*k-l*U+c*P)*V,t[1]=(s*U-n*k-r*P)*V,t[2]=(y*I-m*E+p*b)*V,t[3]=(u*E-f*I-d*b)*V,t[4]=(l*A-a*k-c*T)*V,t[5]=(e*k-s*A+r*T)*V,t[6]=(m*v-g*I-p*S)*V,t[7]=(h*I-u*v+d*S)*V,t[8]=(a*U-o*A+c*_)*V,t[9]=(n*A-e*U-r*_)*V,t[10]=(g*E-y*v+p*M)*V,t[11]=(f*v-h*E-d*M)*V,t[12]=(o*T-a*P-l*_)*V,t[13]=(e*P-n*T+s*_)*V,t[14]=(y*S-g*b-m*M)*V,t[15]=(h*b-f*S+u*M)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,g=r*f,y=a*h,m=a*f,p=o*f,M=l*c,S=l*h,v=l*f,b=n.x,E=n.y,I=n.z;return s[0]=(1-(y+p))*b,s[1]=(d+v)*b,s[2]=(g-S)*b,s[3]=0,s[4]=(d-v)*E,s[5]=(1-(u+p))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(g+S)*I,s[9]=(m-M)*I,s[10]=(1-(u+y))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=bs.set(s[0],s[1],s[2]).length(),o=bs.set(s[4],s[5],s[6]).length(),l=bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);let c=1/a,h=1/o,f=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=f,Ln.elements[9]*=f,Ln.elements[10]*=f,e.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Nn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===Nn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Bs)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Nn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===Nn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Bs)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};wo.prototype.isMatrix4=!0;var re=wo,bs=new F,Ln=new re,Fp=new F(0,0,0),Op=new F(1,1,1),wi=new F,ga=new F,vn=new F,nu=new re,iu=new hn,ui=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return iu.setFromEuler(this),this.setFromQuaternion(iu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var Hs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bp=0,su=new F,Ss=new hn,ri=new re,xa=new F,cr=new F,kp=new F,zp=new hn,ru=new F(1,0,0),au=new F(0,1,0),ou=new F(0,0,1),lu={type:"added"},Vp={type:"removed"},ws={type:"childadded",child:null},Yl={type:"childremoved",child:null},Je=class i extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new ui,n=new hn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Jt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(ru,t)}rotateY(t){return this.rotateOnAxis(au,t)}rotateZ(t){return this.rotateOnAxis(ou,t)}translateOnAxis(t,e){return su.copy(t).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ru,t)}translateY(t){return this.translateOnAxis(au,t)}translateZ(t){return this.translateOnAxis(ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xa.copy(t):xa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(cr,xa,this.up):ri.lookAt(xa,cr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(ri),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lu),ws.child=t,this.dispatchEvent(ws),ws.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vp),Yl.child=t,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lu),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Je.DEFAULT_UP=new F(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hp={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},_a={h:0,s:0,l:0};function Zl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Gc(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Zl(a,r,t+1/3),this.g=Zl(a,r,t),this.b=Zl(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=pf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return oe.workingToColorSpace(nn.copy(this),t),Math.round(ne(nn.r*255,0,255))*65536+Math.round(ne(nn.g*255,0,255))*256+Math.round(ne(nn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(nn.copy(this),e);let n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=ln){oe.workingToColorSpace(nn.copy(this),t);let e=nn.r,n=nn.g,s=nn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(_a);let n=xr(Ei.h,_a.h,e),s=xr(Ei.s,_a.s,e),r=xr(Ei.l,_a.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Lt;Lt.NAMES=pf;var Sr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ss=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Dn=new F,ai=new F,Jl=new F,oi=new F,Es=new F,Ts=new F,cu=new F,Kl=new F,jl=new F,Ql=new F,tc=new xe,ec=new xe,nc=new xe,Ci=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Dn.subVectors(t,e),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Dn.subVectors(s,e),ai.subVectors(n,e),Jl.subVectors(t,e);let a=Dn.dot(Dn),o=Dn.dot(ai),l=Dn.dot(Jl),c=ai.dot(ai),h=ai.dot(Jl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return tc.setScalar(0),ec.setScalar(0),nc.setScalar(0),tc.fromBufferAttribute(t,e),ec.fromBufferAttribute(t,n),nc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(tc,r.x),a.addScaledVector(ec,r.y),a.addScaledVector(nc,r.z),a}static isFrontFacing(t,e,n,s){return Dn.subVectors(n,e),ai.subVectors(t,e),Dn.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Dn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Es.subVectors(s,n),Ts.subVectors(r,n),Kl.subVectors(t,n);let l=Es.dot(Kl),c=Ts.dot(Kl);if(l<=0&&c<=0)return e.copy(n);jl.subVectors(t,s);let h=Es.dot(jl),f=Ts.dot(jl);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Es,a);Ql.subVectors(t,r);let d=Es.dot(Ql),g=Ts.dot(Ql);if(g>=0&&d<=g)return e.copy(r);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ts,o);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return cu.subVectors(r,s),o=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(cu,o);let p=1/(m+y+u);return a=y*p,o=u*p,e.copy(n).addScaledVector(Es,a).addScaledVector(Ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(t.matrixWorld),this.union(va)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hr),ya.subVectors(this.max,hr),As.subVectors(t.a,hr),Rs.subVectors(t.b,hr),Cs.subVectors(t.c,hr),Ti.subVectors(Rs,As),Ai.subVectors(Cs,Rs),Qi.subVectors(As,Cs);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Qi.z,Qi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Qi.z,0,-Qi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Qi.y,Qi.x,0];return!ic(e,As,Rs,Cs,ya)||(e=[1,0,0,0,1,0,0,0,1],!ic(e,As,Rs,Cs,ya))?!1:(Ma.crossVectors(Ti,Ai),e=[Ma.x,Ma.y,Ma.z],ic(e,As,Rs,Cs,ya))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new F,new F,new F,new F,new F,new F,new F,new F],Un=new F,va=new wn,As=new F,Rs=new F,Cs=new F,Ti=new F,Ai=new F,Qi=new F,hr=new F,ya=new F,Ma=new F,ts=new F;function ic(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ts.fromArray(i,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ze=new F,ba=new Ft,Gp=0,Pe=class extends Fn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cf,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ba.fromBufferAttribute(this,e),ba.applyMatrix3(t),this.setXY(e,ba.x,ba.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ns(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=on(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array),s=on(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array),s=on(s,this.array),r=on(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var wr=class extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Er=class extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wp=new wn,ur=new F,sc=new F,En=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(sc)),this.expandByPoint(ur.copy(t.center).sub(sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xp=0,Sn=new re,rc=new Je,Ps=new F,yn=new wn,fr=new wn,qe=new F,_e=class i extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mp(t)?Er:wr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return rc.lookAt(t),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];fr.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(yn.min,fr.min),yn.expandByPoint(qe),qe.addVectors(yn.max,fr.max),yn.expandByPoint(qe)):(yn.expandByPoint(fr.min),yn.expandByPoint(fr.max))}yn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qe.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(t,c),qe.add(Ps)),s=Math.max(s,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let _=0;_<n.count;_++)o[_]=new F,l[_]=new F;let c=new F,h=new F,f=new F,u=new Ft,d=new Ft,g=new Ft,y=new F,m=new F;function p(_,T,A){c.fromBufferAttribute(n,_),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,A),u.fromBufferAttribute(r,_),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,A),h.sub(c),f.sub(c),d.sub(u),g.sub(u);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(P),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),o[_].add(y),o[T].add(y),o[A].add(y),l[_].add(m),l[T].add(m),l[A].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let _=0,T=M.length;_<T;++_){let A=M[_],P=A.start,U=A.count;for(let k=P,D=P+U;k<D;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let S=new F,v=new F,b=new F,E=new F;function I(_){b.fromBufferAttribute(s,_),E.copy(b);let T=o[_];S.copy(T),S.sub(b.multiplyScalar(b.dot(T))).normalize(),v.crossVectors(E,T);let P=v.dot(l[_])<0?-1:1;a.setXYZW(_,S.x,S.y,S.z,P)}for(let _=0,T=M.length;_<T;++_){let A=M[_],P=A.start,U=A.count;for(let k=P,D=P+U;k<D;k+=3)I(t.getX(k+0)),I(t.getX(k+1)),I(t.getX(k+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,f=new F;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new Pe(u,h,f)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ac=new F,qp=new F,$p=new Jt,cn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ac.subVectors(n,e).cross(qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ac),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$p.getNormalMatrix(t),s=this.coplanarPoint(ac).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Yp=0,Jn=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Ks(),this.name="",this.type="Material",this.blending=mi,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gr,this.blendDst=Ac,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Va,this.stencilZFail=Va,this.stencilZPass=Va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new cn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ci=new F,oc=new F,Sa=new F,wa=new F,fi=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oc.copy(t).add(e).multiplyScalar(.5),Sa.copy(e).sub(t).normalize(),wa.copy(this.origin).sub(oc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Sa),o=wa.dot(this.direction),l=-wa.dot(Sa),c=wa.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let y=1/h;f*=y,u*=y,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(oc).addScaledVector(Sa,u),d}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,g=e.x-a.x,y=e.y-a.y,m=e.z-a.z,p=n.x-a.x,M=n.y-a.y,S=n.z-a.z,v=Math.abs(l),b=Math.abs(c),E=Math.abs(h),I,_,T,A,P,U,k,D,V,Z,J,rt;if(v>=b&&v>=E?(T=l,U=f,V=g,rt=p,l>=0?(I=c,_=h,A=u,P=d,k=y,D=m,Z=M,J=S):(I=h,_=c,A=d,P=u,k=m,D=y,Z=S,J=M)):b>=E?(T=c,U=u,V=y,rt=M,c>=0?(I=h,_=l,A=d,P=f,k=m,D=g,Z=S,J=p):(I=l,_=h,A=f,P=d,k=g,D=m,Z=p,J=S)):(T=h,U=d,V=m,rt=S,h>=0?(I=l,_=c,A=f,P=u,k=g,D=y,Z=p,J=M):(I=c,_=l,A=u,P=f,k=y,D=g,Z=M,J=p)),T===0)return null;let $=I/T,nt=_/T,st=1/T,Mt=A-$*U,R=P-nt*U,N=k-$*V,H=D-nt*V,ot=Z-$*rt,X=J-nt*rt,q=ot*H-X*N,lt=Mt*X-R*ot,ct=N*R-H*Mt;if(s){if(q<0||lt<0||ct<0)return null}else if((q<0||lt<0||ct<0)&&(q>0||lt>0||ct>0))return null;let mt=q+lt+ct;if(mt===0)return null;let Tt=st*(q*U+lt*V+ct*rt);return(mt>0?Tt<0:Tt>0)?null:this.at(Tt/mt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pi=class extends Jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hu=new re,es=new fi,Ea=new En,uu=new F,Ta=new F,Aa=new F,Ra=new F,lc=new F,Ca=new F,fu=new F,Pa=new F,Me=class extends Je{constructor(t=new _e,e=new Pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ca.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(lc.fromBufferAttribute(f,t),a?Ca.addScaledVector(lc,h):Ca.addScaledVector(lc.sub(e),h))}e.add(Ca)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(Ea.containsPoint(es.origin)===!1&&(es.intersectSphere(Ea,uu)===null||es.origin.distanceToSquared(uu)>(t.far-t.near)**2))&&(hu.copy(r).invert(),es.copy(t.ray).applyMatrix4(hu),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,b=S;v<b;v+=3){let E=o.getX(v),I=o.getX(v+1),_=o.getX(v+2);s=Ia(this,p,t,n,c,h,f,E,I,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let M=o.getX(m),S=o.getX(m+1),v=o.getX(m+2);s=Ia(this,a,t,n,c,h,f,M,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,b=S;v<b;v+=3){let E=v,I=v+1,_=v+2;s=Ia(this,p,t,n,c,h,f,E,I,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let M=m,S=m+1,v=m+2;s=Ia(this,a,t,n,c,h,f,M,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Zp(i,t,e,n,s,r,a,o){let l;if(t.side===je?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===zi,o),l===null)return null;Pa.copy(o),Pa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Pa);return c<e.near||c>e.far?null:{distance:c,point:Pa.clone(),object:i}}function Ia(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ta),i.getVertexPosition(l,Aa),i.getVertexPosition(c,Ra);let h=Zp(i,t,e,n,Ta,Aa,Ra,fu);if(h){let f=new F;Ci.getBarycoord(fu,Ta,Aa,Ra,f),s&&(h.uv=Ci.getInterpolatedAttribute(s,o,l,c,f,new Ft)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,o,l,c,f,new Ft)),a&&(h.normal=Ci.getInterpolatedAttribute(a,o,l,c,f,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};Ci.getNormal(Ta,Aa,Ra,u.normal),h.face=u,h.barycoord=f}return h}var Ii=class extends Ke{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ye,h=Ye,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var di=class extends Pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Is=new re,du=new re,La=[],pu=new wn,Jp=new re,dr=new Me,pr=new En,rs=class extends Me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),pu.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),pr.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),t.ray.intersectsSphere(pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),du.multiplyMatrices(n,Is),dr.matrixWorld=du,dr.raycast(t,La);for(let a=0,o=La.length;a<o;a++){let l=La[a];l.instanceId=r,l.object=this,e.push(l)}La.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ii(new Float32Array(s*this.count),s,this.count,Uo,Tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ns=new En,Kp=new Ft(.5,.5),Da=new F,Ws=class{constructor(t=new cn,e=new cn,n=new cn,s=new cn,r=new cn,a=new cn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],y=r[9],m=r[10],p=r[11],M=r[12],S=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-a,d-h,p-g,b-M).normalize(),s[1].setComponents(c+a,d+h,p+g,b+M).normalize(),s[2].setComponents(c+o,d+f,p+y,b+S).normalize(),s[3].setComponents(c-o,d-f,p-y,b-S).normalize(),n)s[4].setComponents(l,u,m,v).normalize(),s[5].setComponents(c-l,d-u,p-m,b-v).normalize();else if(s[4].setComponents(c-l,d-u,p-m,b-v).normalize(),e===Nn)s[5].setComponents(c+l,d+u,p+m,b+v).normalize();else if(e===Bs)s[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=Kp.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Da.x=s.normal.x>0?t.max.x:t.min.x,Da.y=s.normal.y>0?t.max.y:t.min.y,Da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var to=class extends Jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},eo=new F,no=new F,mu=new re,mr=new fi,Ua=new En,cc=new F,gu=new F,io=class extends Je{constructor(t=new _e,e=new to){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)eo.fromBufferAttribute(e,s-1),no.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=eo.distanceTo(no);t.setAttribute("lineDistance",new fe(n,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,t.ray.intersectsSphere(Ua)===!1)return;mu.copy(s).invert(),mr.copy(t.ray).applyMatrix4(mu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=d,m=g-1;y<m;y+=c){let p=h.getX(y),M=h.getX(y+1),S=Na(this,t,mr,l,p,M,y);S&&e.push(S)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(d),p=Na(this,t,mr,l,y,m,g-1);p&&e.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=d,m=g-1;y<m;y+=c){let p=Na(this,t,mr,l,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){let y=Na(this,t,mr,l,g-1,d,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Na(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(eo.fromBufferAttribute(o,s),no.fromBufferAttribute(o,r),e.distanceSqToSegment(eo,no,cc,gu)>n)return;cc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(cc);if(!(c<t.near||c>t.far))return{distance:c,point:gu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var xu=new F,_u=new F,Tr=class extends io{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)xu.fromBufferAttribute(e,s),_u.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+xu.distanceTo(_u);t.setAttribute("lineDistance",new fe(n,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xs=class extends Jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vu=new re,vc=new fi,Fa=new En,Oa=new F,Ar=class extends Je{constructor(t=new _e,e=new Xs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=r,t.ray.intersectsSphere(Fa)===!1)return;vu.copy(s).invert(),vc.copy(t.ray).applyMatrix4(vu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=u,y=d;g<y;g++){let m=c.getX(g);Oa.fromBufferAttribute(f,m),yu(Oa,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,y=d;g<y;g++)Oa.fromBufferAttribute(f,g),yu(Oa,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yu(i,t,e,n,s,r,a){let o=vc.distanceSqToPoint(i);if(o<e){let l=new F;vc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Rr=class extends Ke{constructor(t=[],e=Vi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cr=class extends Ke{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Li=class extends Ke{constructor(t,e,n=kn,s,r,a,o=Ye,l=Ye,c,h=Zn,f=1){if(h!==Zn&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},so=class extends Li{constructor(t,e=kn,n=Vi,s,r,a=Ye,o=Ye,l,c=Zn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pr=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Di=class i extends _e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(f,2));function g(y,m,p,M,S,v,b,E,I,_,T){let A=v/I,P=b/_,U=v/2,k=b/2,D=E/2,V=I+1,Z=_+1,J=0,rt=0,$=new F;for(let nt=0;nt<Z;nt++){let st=nt*P-k;for(let Mt=0;Mt<V;Mt++){let R=Mt*A-U;$[y]=R*M,$[m]=st*S,$[p]=D,c.push($.x,$.y,$.z),$[y]=0,$[m]=0,$[p]=E>0?1:-1,h.push($.x,$.y,$.z),f.push(Mt/I),f.push(1-nt/_),J+=1}}for(let nt=0;nt<_;nt++)for(let st=0;st<I;st++){let Mt=u+st+V*nt,R=u+st+V*(nt+1),N=u+(st+1)+V*(nt+1),H=u+(st+1)+V*nt;l.push(Mt,R,H),l.push(R,N,H),rt+=6}o.addGroup(d,rt,T),d+=rt,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Kn=class i extends _e{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,y=[],m=n/2,p=0;M(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(d,2));function M(){let v=new F,b=new F,E=0,I=(e-t)/n;for(let _=0;_<=r;_++){let T=[],A=_/r,P=A*(e-t)+t;for(let U=0;U<=s;U++){let k=U/s,D=k*l+o,V=Math.sin(D),Z=Math.cos(D);b.x=P*V,b.y=-A*n+m,b.z=P*Z,f.push(b.x,b.y,b.z),v.set(V,I,Z).normalize(),u.push(v.x,v.y,v.z),d.push(k,1-A),T.push(g++)}y.push(T)}for(let _=0;_<s;_++)for(let T=0;T<r;T++){let A=y[T][_],P=y[T+1][_],U=y[T+1][_+1],k=y[T][_+1];(t>0||T!==0)&&(h.push(A,P,k),E+=3),(e>0||T!==r-1)&&(h.push(P,U,k),E+=3)}c.addGroup(p,E,0),p+=E}function S(v){let b=g,E=new Ft,I=new F,_=0,T=v===!0?t:e,A=v===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,m*A,0),u.push(0,A,0),d.push(.5,.5),g++;let P=g;for(let U=0;U<=s;U++){let D=U/s*l+o,V=Math.cos(D),Z=Math.sin(D);I.x=T*Z,I.y=m*A,I.z=T*V,f.push(I.x,I.y,I.z),u.push(0,A,0),E.x=V*.5+.5,E.y=Z*.5*A+.5,d.push(E.x,E.y),g++}for(let U=0;U<s;U++){let k=b+U,D=P+U;v===!0?h.push(D,D+1,k):h.push(D+1,D,k),_+=3}c.addGroup(p,_,v===!0?1:2),p+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ro=class i extends _e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let S=new F,v=new F,b=new F;for(let E=0;E<e.length;E+=3)d(e[E+0],S),d(e[E+1],v),d(e[E+2],b),l(S,v,b,M)}function l(M,S,v,b){let E=b+1,I=[];for(let _=0;_<=E;_++){I[_]=[];let T=M.clone().lerp(v,_/E),A=S.clone().lerp(v,_/E),P=E-_;for(let U=0;U<=P;U++)U===0&&_===E?I[_][U]=T:I[_][U]=T.clone().lerp(A,U/P)}for(let _=0;_<E;_++)for(let T=0;T<2*(E-_)-1;T++){let A=Math.floor(T/2);T%2===0?(u(I[_][A+1]),u(I[_+1][A]),u(I[_][A])):(u(I[_][A+1]),u(I[_+1][A+1]),u(I[_+1][A]))}}function c(M){let S=new F;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(M),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){let M=new F;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];let v=m(M)/2/Math.PI+.5,b=p(M)/Math.PI+.5;a.push(v,1-b)}g(),f()}function f(){for(let M=0;M<a.length;M+=6){let S=a[M+0],v=a[M+2],b=a[M+4],E=Math.max(S,v,b),I=Math.min(S,v,b);E>.9&&I<.1&&(S<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),b<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,S){let v=M*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function g(){let M=new F,S=new F,v=new F,b=new F,E=new Ft,I=new Ft,_=new Ft;for(let T=0,A=0;T<r.length;T+=9,A+=6){M.set(r[T+0],r[T+1],r[T+2]),S.set(r[T+3],r[T+4],r[T+5]),v.set(r[T+6],r[T+7],r[T+8]),E.set(a[A+0],a[A+1]),I.set(a[A+2],a[A+3]),_.set(a[A+4],a[A+5]),b.copy(M).add(S).add(v).divideScalar(3);let P=m(b);y(E,A+0,M,P),y(I,A+2,S,P),y(_,A+4,v,P)}}function y(M,S,v,b){b<0&&M.x===1&&(a[S]=M.x-1),v.x===0&&v.z===0&&(a[S]=b/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ao=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ft:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new re;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ne(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ne(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Wc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Mu=new F,bu=new F,hc=new Wc,uc=new Wc,fc=new Wc,Ir=class extends ao{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(bu.subVectors(s[0],s[1]).add(s[0]),c=bu);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Mu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Mu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),hc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,y,m),uc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,y,m),fc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(hc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),uc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),fc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(hc.calc(l),uc.calc(l),fc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var pi=class i extends ro{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Lr=class i extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let M=p*u-a;for(let S=0;S<c;S++){let v=S*f-r;g.push(v,-M,0),y.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let S=M+c*p,v=M+c*(p+1),b=M+1+c*(p+1),E=M+1+c*p;d.push(S,v,E),d.push(v,b,E)}this.setIndex(d),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(y,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Dr=class i extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new F,u=new F,d=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let M=[],S=p/n,v=a+S*o,b=t*Math.cos(v),E=Math.sqrt(t*t-b*b),I=0;p===0&&a===0?I=.5/e:p===n&&l===Math.PI&&(I=-.5/e);for(let _=0;_<=e;_++){let T=_/e,A=s+T*r;f.x=-E*Math.cos(A),f.y=b,f.z=E*Math.sin(A),g.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),m.push(T+I,1-S),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let S=h[p][M+1],v=h[p][M],b=h[p+1][M],E=h[p+1][M+1];(p!==0||a>0)&&d.push(S,v,E),(p!==n-1||l<Math.PI)&&d.push(v,b,E)}this.setIndex(d),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(y,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ur=class i extends _e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new F,d=new F,g=new F;for(let y=0;y<=n;y++){let m=a+y/n*o;for(let p=0;p<=s;p++){let M=p/s*r;d.x=(t+e*Math.cos(m))*Math.cos(M),d.y=(t+e*Math.cos(m))*Math.sin(M),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(p/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,M=(s+1)*(y-1)+m-1,S=(s+1)*(y-1)+m,v=(s+1)*y+m;l.push(p,M,v),l.push(M,S,v)}this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Su(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Su(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function sn(i){let t={};for(let e=0;e<i.length;e++){let n=cs(i[e]);for(let s in n)t[s]=n[s]}return t}function Su(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var mf={clone:cs,merge:sn},Qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends Jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qp,this.fragmentShader=t0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},oo=class extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var On=class extends Jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pl,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Ao,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},lo=class extends Jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},co=class extends Jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ls(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function dc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ui=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ho=class extends Ui{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gc,endingEnd:gc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xc:r=t,o=2*e-n;break;case _c:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xc:a=t,l=2*n-e;break;case _c:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,p=-u*m+2*u*y-u*g,M=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,S=(-1-d)*m+(1.5+d)*y+.5*g,v=d*m-d*y;for(let b=0;b!==o;++b)r[b]=p*a[h+b]+M*a[c+b]+S*a[l+b]+v*a[f+b];return r}},uo=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},fo=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},po=class extends Ui{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),y=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*g;return r}let u=o*2,d=t-1;for(let g=0;g!==o;++g){let y=a[c+g],m=a[l+g],p=d*u+g*2,M=f[p],S=f[p+1],v=t*u+g*2,b=h[v],E=h[v+1],I=n0(n,e,M,b,s);r[g]=gf(I,y,S,E,m)}return r}};function gf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function e0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function n0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=gf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=e0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ls(e,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ls(t.times,Array),values:Ls(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),dc(t.settings)&&(n.settings={inTangents:Ls(t.settings.inTangents,Array),outTangents:Ls(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new po(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _r:e=this.InterpolantFactoryMethodDiscrete;break;case Ja:e=this.InterpolantFactoryMethodLinear;break;case za:e=this.InterpolantFactoryMethodSmooth;break;case mc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return za;case this.InterpolantFactoryMethodBezier:return mc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;dc(this.settings)&&(wu(this.settings.inTangents,t),wu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&gp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===za,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let y=e[f+g];if(y!==e[u+g]||y!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,dc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Ja;var Ni=class extends Mn{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=_r;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};mo.prototype.ValueTypeName="color";var go=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};go.prototype.ValueTypeName="number";var xo=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Nr=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new xo(this.times,this.values,this.getValueSize(),t)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Mn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=_r;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};_o.prototype.ValueTypeName="vector";var vo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xf=new vo,yo=class{constructor(t){this.manager=t!==void 0?t:xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fr=class extends Je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Or=class extends Fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},pc=new re,Eu=new F,Tu=new F,Mo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Eu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Eu),Tu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){pc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(pc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Bs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ba=new F,ka=new hn,Xn=new F,Br=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ba,ka,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,ka,Xn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ba,ka,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,ka,Xn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ri=new F,Au=new Ft,Ru=new Ft,$e=class extends Br{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,Au,Ru),e.subVectors(Ru,Au)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Oi=class extends Br{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yc=class extends Mo{constructor(){super(new Oi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends Fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new yc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var zr=class extends _e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ds=-90,Us=1,bo=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(Ds,Us,t,e);s.layers=this.layers,this.add(s);let r=new $e(Ds,Us,t,e);r.layers=this.layers,this.add(r);let a=new $e(Ds,Us,t,e);a.layers=this.layers,this.add(a);let o=new $e(Ds,Us,t,e);o.layers=this.layers,this.add(o);let l=new $e(Ds,Us,t,e);l.layers=this.layers,this.add(l);let c=new $e(Ds,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},So=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var qc="\\[\\]\\.:\\/",i0=new RegExp("["+qc+"]","g"),$c="[^"+qc+"]",s0="[^"+qc.replace("\\.","")+"]",r0=/((?:WC+[\/:])*)/.source.replace("WC",$c),a0=/(WCOD+)?/.source.replace("WCOD",s0),o0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$c),l0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$c),c0=new RegExp("^"+r0+a0+o0+l0+"$"),h0=["material","materials","bones","map"],Mc=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(i0,"")}static parseTrackName(t){let e=c0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);h0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Mc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J_=new Float32Array(1);var Cu=new re,Vr=class{constructor(t,e,n=0,s=1/0){this.ray=new fi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Cu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cu),this}intersectObject(t,e=!0,n=[]){return bc(t,this,n,e),n.sort(Pu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)bc(t[s],this,n,e);return n.sort(Pu),n}};function Pu(i,t){return i.distance-t.distance}function bc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)bc(r[a],t,e,!0)}}var qs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ne(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ne(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Qc=class Qc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Qc.prototype.isMatrix2=!0;var Sc=Qc;var Hr=class extends Fn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Yc(i,t,e,n){let s=u0(n);switch(e){case kc:return i*t;case Uo:return i*t/s.components*s.byteLength;case No:return i*t/s.components*s.byteLength;case Gi:return i*t*2/s.components*s.byteLength;case Fo:return i*t*2/s.components*s.byteLength;case zc:return i*t*3/s.components*s.byteLength;case gn:return i*t*4/s.components*s.byteLength;case Oo:return i*t*4/s.components*s.byteLength;case $r:case Yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zr:case Jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:case Vo:return Math.max(i,16)*Math.max(t,8)/4;case Bo:case zo:return Math.max(i,8)*Math.max(t,8)/2;case Ho:case Go:case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wo:case Kr:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ll:case cl:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ul:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case jr:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function u0(i){switch(i){case mn:case Nc:return{byteLength:1,components:1};case Zs:case Fc:case un:return{byteLength:2,components:1};case Lo:case Do:return{byteLength:2,components:4};case kn:case Io:case Tn:return{byteLength:4,components:1};case Oc:case Bc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window!="undefined"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function kf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function d0(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],y=f[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let y=f[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,S0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,A0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,R0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,O0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,B0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,k0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W0="gl_FragColor = linearToOutputTexel( gl_FragColor );",X0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,K0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,em=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,am=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,um=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,fm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,dm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,pm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,mm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gm=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,wm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Om=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$m=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Qm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ig=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,og=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,lg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,cg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Mg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,bg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Sg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ag=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Cg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ig=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Dg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ug=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ng=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Fg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Og=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,kg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Gg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$g=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ie={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:x0,alphatest_fragment:_0,alphatest_pars_fragment:v0,aomap_fragment:y0,aomap_pars_fragment:M0,batching_pars_vertex:b0,batching_vertex:S0,begin_vertex:w0,beginnormal_vertex:E0,bsdfs:T0,iridescence_fragment:A0,bumpmap_pars_fragment:R0,clipping_planes_fragment:C0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:L0,color_fragment:D0,color_pars_fragment:U0,color_pars_vertex:N0,color_vertex:F0,common:O0,cube_uv_reflection_fragment:B0,defaultnormal_vertex:k0,displacementmap_pars_vertex:z0,displacementmap_vertex:V0,emissivemap_fragment:H0,emissivemap_pars_fragment:G0,colorspace_fragment:W0,colorspace_pars_fragment:X0,envmap_fragment:q0,envmap_common_pars_fragment:$0,envmap_pars_fragment:Y0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:am,envmap_vertex:J0,fog_vertex:K0,fog_pars_vertex:j0,fog_fragment:Q0,fog_pars_fragment:tm,gradientmap_pars_fragment:em,lightmap_pars_fragment:nm,lights_lambert_fragment:im,lights_lambert_pars_fragment:sm,lights_pars_begin:rm,lights_toon_fragment:om,lights_toon_pars_fragment:lm,lights_phong_fragment:cm,lights_phong_pars_fragment:hm,lights_physical_fragment:um,lights_physical_pars_fragment:fm,lights_fragment_begin:dm,lights_fragment_maps:pm,lights_fragment_end:mm,lightprobes_pars_fragment:gm,logdepthbuf_fragment:xm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:vm,logdepthbuf_vertex:ym,map_fragment:Mm,map_pars_fragment:bm,map_particle_fragment:Sm,map_particle_pars_fragment:wm,metalnessmap_fragment:Em,metalnessmap_pars_fragment:Tm,morphinstance_vertex:Am,morphcolor_vertex:Rm,morphnormal_vertex:Cm,morphtarget_pars_vertex:Pm,morphtarget_vertex:Im,normal_fragment_begin:Lm,normal_fragment_maps:Dm,normal_pars_fragment:Um,normal_pars_vertex:Nm,normal_vertex:Fm,normalmap_pars_fragment:Om,clearcoat_normal_fragment_begin:Bm,clearcoat_normal_fragment_maps:km,clearcoat_pars_fragment:zm,iridescence_pars_fragment:Vm,opaque_fragment:Hm,packing:Gm,premultiplied_alpha_fragment:Wm,project_vertex:Xm,dithering_fragment:qm,dithering_pars_fragment:$m,roughnessmap_fragment:Ym,roughnessmap_pars_fragment:Zm,shadowmap_pars_fragment:Jm,shadowmap_pars_vertex:Km,shadowmap_vertex:jm,shadowmask_pars_fragment:Qm,skinbase_vertex:tg,skinning_pars_vertex:eg,skinning_vertex:ng,skinnormal_vertex:ig,specularmap_fragment:sg,specularmap_pars_fragment:rg,tonemapping_fragment:ag,tonemapping_pars_fragment:og,transmission_fragment:lg,transmission_pars_fragment:cg,uv_pars_fragment:hg,uv_pars_vertex:ug,uv_vertex:fg,worldpos_vertex:dg,background_vert:pg,background_frag:mg,backgroundCube_vert:gg,backgroundCube_frag:xg,cube_vert:_g,cube_frag:vg,depth_vert:yg,depth_frag:Mg,distance_vert:bg,distance_frag:Sg,equirect_vert:wg,equirect_frag:Eg,linedashed_vert:Tg,linedashed_frag:Ag,meshbasic_vert:Rg,meshbasic_frag:Cg,meshlambert_vert:Pg,meshlambert_frag:Ig,meshmatcap_vert:Lg,meshmatcap_frag:Dg,meshnormal_vert:Ug,meshnormal_frag:Ng,meshphong_vert:Fg,meshphong_frag:Og,meshphysical_vert:Bg,meshphysical_frag:kg,meshtoon_vert:zg,meshtoon_frag:Vg,points_vert:Hg,points_frag:Gg,shadow_vert:Wg,shadow_frag:Xg,sprite_vert:qg,sprite_frag:$g},At={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},ni={basic:{uniforms:sn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:sn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:sn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:sn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:sn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Lt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:sn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:sn([At.points,At.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:sn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:sn([At.common,At.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:sn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:sn([At.sprite,At.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:sn([At.common,At.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:sn([At.lights,At.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};ni.physical={uniforms:sn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var xl={r:0,b:0,g:0},Yg=new re,zf=new Jt;zf.set(-1,0,0,0,1,0,0,0,1);function Zg(i,t,e,n,s,r){let a=new Lt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){let v=M.backgroundBlurriness>0;S=t.get(S,v)}return S}function g(M){let S=!1,v=d(M);v===null?m(a,o):v&&v.isColor&&(m(v,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,S){let v=d(S);v&&(v.isCubeTexture||v.mapping===Xr)?(c===void 0&&(c=new Me(new Di(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:cs(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zf),c.material.toneMapped=oe.getTransfer(v.colorSpace)!==ge,(h!==v||f!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Me(new Lr(2,2),new Ne({name:"BackgroundMaterial",uniforms:cs(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=oe.getTransfer(v.colorSpace)!==ge,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,S){M.getRGB(xl,Xc(i)),e.buffers.color.setClear(xl.r,xl.g,xl.b,S,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:g,addToRenderList:y,dispose:p}}function Jg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(P,U,k,D,V){let Z=!1,J=f(P,D,k,U);r!==J&&(r=J,c(r.object)),Z=d(P,D,k,V),Z&&g(P,D,k,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,v(P,U,k,D),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function f(P,U,k,D){let V=D.wireframe===!0,Z=n[U.id];Z===void 0&&(Z={},n[U.id]=Z);let J=P.isInstancedMesh===!0?P.id:0,rt=Z[J];rt===void 0&&(rt={},Z[J]=rt);let $=rt[k.id];$===void 0&&($={},rt[k.id]=$);let nt=$[V];return nt===void 0&&(nt=u(l()),$[V]=nt),nt}function u(P){let U=[],k=[],D=[];for(let V=0;V<e;V++)U[V]=0,k[V]=0,D[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:D,object:P,attributes:{},index:null}}function d(P,U,k,D){let V=r.attributes,Z=U.attributes,J=0,rt=k.getAttributes();for(let $ in rt)if(rt[$].location>=0){let st=V[$],Mt=Z[$];if(Mt===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(Mt=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(Mt=P.instanceColor)),st===void 0||st.attribute!==Mt||Mt&&st.data!==Mt.data)return!0;J++}return r.attributesNum!==J||r.index!==D}function g(P,U,k,D){let V={},Z=U.attributes,J=0,rt=k.getAttributes();for(let $ in rt)if(rt[$].location>=0){let st=Z[$];st===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(st=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(st=P.instanceColor));let Mt={};Mt.attribute=st,st&&st.data&&(Mt.data=st.data),V[$]=Mt,J++}r.attributes=V,r.attributesNum=J,r.index=D}function y(){let P=r.newAttributes;for(let U=0,k=P.length;U<k;U++)P[U]=0}function m(P){p(P,0)}function p(P,U){let k=r.newAttributes,D=r.enabledAttributes,V=r.attributeDivisors;k[P]=1,D[P]===0&&(i.enableVertexAttribArray(P),D[P]=1),V[P]!==U&&(i.vertexAttribDivisor(P,U),V[P]=U)}function M(){let P=r.newAttributes,U=r.enabledAttributes;for(let k=0,D=U.length;k<D;k++)U[k]!==P[k]&&(i.disableVertexAttribArray(k),U[k]=0)}function S(P,U,k,D,V,Z,J){J===!0?i.vertexAttribIPointer(P,U,k,V,Z):i.vertexAttribPointer(P,U,k,D,V,Z)}function v(P,U,k,D){y();let V=D.attributes,Z=k.getAttributes(),J=U.defaultAttributeValues;for(let rt in Z){let $=Z[rt];if($.location>=0){let nt=V[rt];if(nt===void 0&&(rt==="instanceMatrix"&&P.instanceMatrix&&(nt=P.instanceMatrix),rt==="instanceColor"&&P.instanceColor&&(nt=P.instanceColor)),nt!==void 0){let st=nt.normalized,Mt=nt.itemSize,R=t.get(nt);if(R===void 0)continue;let N=R.buffer,H=R.type,ot=R.bytesPerElement,X=H===i.INT||H===i.UNSIGNED_INT||nt.gpuType===Io;if(nt.isInterleavedBufferAttribute){let q=nt.data,lt=q.stride,ct=nt.offset;if(q.isInstancedInterleavedBuffer){for(let mt=0;mt<$.locationSize;mt++)p($.location+mt,q.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let mt=0;mt<$.locationSize;mt++)m($.location+mt);i.bindBuffer(i.ARRAY_BUFFER,N);for(let mt=0;mt<$.locationSize;mt++)S($.location+mt,Mt/$.locationSize,H,st,lt*ot,(ct+Mt/$.locationSize*mt)*ot,X)}else{if(nt.isInstancedBufferAttribute){for(let q=0;q<$.locationSize;q++)p($.location+q,nt.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let q=0;q<$.locationSize;q++)m($.location+q);i.bindBuffer(i.ARRAY_BUFFER,N);for(let q=0;q<$.locationSize;q++)S($.location+q,Mt/$.locationSize,H,st,Mt*ot,Mt/$.locationSize*q*ot,X)}}else if(J!==void 0){let st=J[rt];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv($.location,st);break;case 3:i.vertexAttrib3fv($.location,st);break;case 4:i.vertexAttrib4fv($.location,st);break;default:i.vertexAttrib1fv($.location,st)}}}}M()}function b(){T();for(let P in n){let U=n[P];for(let k in U){let D=U[k];for(let V in D){let Z=D[V];for(let J in Z)h(Z[J].object),delete Z[J];delete D[V]}}delete n[P]}}function E(P){if(n[P.id]===void 0)return;let U=n[P.id];for(let k in U){let D=U[k];for(let V in D){let Z=D[V];for(let J in Z)h(Z[J].object),delete Z[J];delete D[V]}}delete n[P.id]}function I(P){for(let U in n){let k=n[U];for(let D in k){let V=k[D];if(V[P.id]===void 0)continue;let Z=V[P.id];for(let J in Z)h(Z[J].object),delete Z[J];delete V[P.id]}}}function _(P){for(let U in n){let k=n[U],D=P.isInstancedMesh===!0?P.id:0,V=k[D];if(V!==void 0){for(let Z in V){let J=V[Z];for(let rt in J)h(J[rt].object),delete J[rt];delete V[Z]}delete k[D],Object.keys(k).length===0&&delete n[U]}}}function T(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:_,releaseStatesOfProgram:I,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function Kg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function jg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==gn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let _=I===un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==mn&&I!==Tn&&!_&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:v,maxSamples:b,samples:E}}function Qg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new cn,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,S=M*4,v=p.clippingState||null;l.value=v,v=h(g,u,S,d);for(let b=0;b!==S;++b)v[b]=e[b];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=d+y*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,v=d;S!==y;++S,v+=4)a.copy(f[S]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Qs=4,t1=6,e1=20,n1=256,ea=new Oi,_f=new Lt,th=null,eh=0,nh=0,ih=!1,i1=new F,hs=new F,vl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=i1}=r;th=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(th,eh,nh),this._renderer.xr.enabled=ih,t.scissorTest=!1,js(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vi||t.mapping===ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),th=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Oe,minFilter:Oe,generateMipmaps:!1,type:un,format:gn,colorSpace:vr,depthBuffer:!1},s=vf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vf(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=s1(r)),this._blurMaterial=a1(r,t,e),this._ggxMaterial=r1(r,t,e)}return s}_compileMaterial(t){let e=new Me(new _e,t);this._renderer.compile(e,ea)}_sceneToCubeUV(t,e,n,s,r){let l=new $e(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(_f),f.toneMapping=Bn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Me(new Di,new Pi({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,m=y.material,p=!1,M=t.background;M?M.isColor&&(m.color.copy(M),t.background=null,p=!0):(m.color.copy(_f),p=!0);for(let S=0;S<6;S++){let v=S%3;v===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):v===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let b=this._cubeSize;js(s,v*b,S>2?b:0,b,b),f.setRenderTarget(s),p&&f.render(y,l),f.render(t,l)}f.toneMapping=d,f.autoClear=u,t.background=M}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Vi||t.mapping===ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;js(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ea)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=c*1.25,d=f*u,{_lodMax:g}=this,y=this._sizeLods[n],m=3*y*(n>g-Qs?n-g+Qs:0),p=4*(this._cubeSize-y);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=g-e,js(r,m,p,3*y,2*y),s.setRenderTarget(r),s.render(o,ea),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,js(t,m,p,3*y,2*y),s.setRenderTarget(t),s.render(o,ea)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,a),this._blurPass(r,t,n,n,a)}_blurPass(t,e,n,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],f=3*h*(s>this._lodMax-Qs?s-this._lodMax+Qs:0),u=4*(this._cubeSize-h);js(e,f,u,3*h,2*h),a.setRenderTarget(e),a.render(l,ea)}};function s1(i){let t=[],e=[],n=i,s=i-Qs+1+t1;for(let r=0;r<s;r++){let a=Math.pow(2,n);t.push(a);let o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,u=6,d=3,g=new Float32Array(d*u*f),y=new Float32Array(d*u*f);for(let p=0;p<f;p++){let M=p%3*2/3-1,S=p>2?0:-1,v=[M,S,0,M+2/3,S,0,M+2/3,S+1,0,M,S,0,M+2/3,S+1,0,M,S+1,0];g.set(v,d*u*p);for(let b=0;b<u;b++){let E=h[b*2]*2-1,I=h[b*2+1]*2-1;p===0?hs.set(1,I,E):p===1?hs.set(-E,1,-I):p===2?hs.set(-E,I,1):p===3?hs.set(-1,I,-E):p===4?hs.set(-E,-1,I):hs.set(E,I,-1),hs.toArray(y,(p*u+b)*d)}}let m=new _e;m.setAttribute("position",new Pe(g,d)),m.setAttribute("outputDirection",new Pe(y,d)),e.push(new Me(m,null)),n>Qs&&n--}return{lodMeshes:e,sizeLods:t}}function vf(i,t,e){let n=new Ze(i,t,e);return n.texture.mapping=Xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function js(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function r1(i,t,e){return new Ne({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:n1,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:bl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function a1(i,t,e){return new Ne({name:"SphericalGaussianBlur",defines:{SAMPLES:e1,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:bl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function yf(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Mf(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function bl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var yl=class extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Di(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Qn});r.uniforms.tEquirect.value=e;let a=new Me(s,r),o=e.minFilter;return e.minFilter===ti&&(e.minFilter=Oe),new bo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function o1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ro||d===Co)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new yl(g.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let d=u.mapping,g=d===Ro||d===Co,y=d===Vi||d===ls;if(g||y){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new vl(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return g&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new vl(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Ro?u.mapping=Vi:d===Co&&(u.mapping=ls),u}function l(u){let d=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function l1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&is("WebGLRenderer: "+n+" extension not supported."),s}}}function c1(i,t,e,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)t.update(u[d],i.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,g=f.attributes.position,y=0;if(g===void 0)return;if(d!==null){let M=d.array;y=d.version;for(let S=0,v=M.length;S<v;S+=3){let b=M[S+0],E=M[S+1],I=M[S+2];u.push(b,E,E,I,I,b)}}else{let M=g.array;y=g.version;for(let S=0,v=M.length/3-1;S<v;S+=3){let b=S+0,E=S+1,I=S+2;u.push(b,E,E,I,I,b)}}let m=new(g.count>=65535?Er:wr)(u,1);m.version=y;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function h1(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let y=0;for(let m=0;m<d;m++)y+=u[m];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function u1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function f1(i,t,e){let n=new WeakMap,s=new xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let T=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),y===!0&&(S=3);let v=o.attributes.position.count*S,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*b*4*f),I=new br(E,v,b,f);I.type=Tn,I.needsUpdate=!0;let _=S*4;for(let A=0;A<f;A++){let P=m[A],U=p[A],k=M[A],D=v*b*4*A;for(let V=0;V<P.count;V++){let Z=V*_;d===!0&&(s.fromBufferAttribute(P,V),E[D+Z+0]=s.x,E[D+Z+1]=s.y,E[D+Z+2]=s.z,E[D+Z+3]=0),g===!0&&(s.fromBufferAttribute(U,V),E[D+Z+4]=s.x,E[D+Z+5]=s.y,E[D+Z+6]=s.z,E[D+Z+7]=0),y===!0&&(s.fromBufferAttribute(k,V),E[D+Z+8]=s.x,E[D+Z+9]=s.y,E[D+Z+10]=s.z,E[D+Z+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:I,size:new Ft(v,b)},n.set(o,u),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function d1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var p1={[Rc]:"LINEAR_TONE_MAPPING",[Cc]:"REINHARD_TONE_MAPPING",[Pc]:"CINEON_TONE_MAPPING",[Wr]:"ACES_FILMIC_TONE_MAPPING",[Lc]:"AGX_TONE_MAPPING",[Dc]:"NEUTRAL_TONE_MAPPING",[Ic]:"CUSTOM_TONE_MAPPING"};function m1(i,t,e,n,s,r){let a=new Ze(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new _e;c.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new fe([0,2,0,0,2,0],2));let h=new oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Me(c,h),u=new Oi(-1,1,1,-1,0,1),d=null,g=null,y=!1,m,p=null,M=[],S=!1;this.setSize=function(v,b){a.setSize(v,b),o!==null&&o.setSize(v,b),l!==null&&l.setSize(v,b);for(let E=0;E<M.length;E++){let I=M[E];I.setSize&&I.setSize(v,b)}},this.setEffects=function(v){M=v,S=M.length>0&&M[0].isRenderPass===!0;let b=a.width,E=a.height;M.length>0&&o===null&&(o=new Ze(b,E,{type:un,depthBuffer:!1,stencilBuffer:!1}),l=new Ze(b,E,{type:un,depthBuffer:!1,stencilBuffer:!1}));for(let I=0;I<M.length;I++){let _=M[I];_.setSize&&_.setSize(b,E)}},this.begin=function(v,b){if(y||v.toneMapping===Bn&&M.length===0)return!1;if(p=b,b!==null){let E=b.width,I=b.height;(a.width!==E||a.height!==I)&&this.setSize(E,I)}return S===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=Bn,!0},this.hasRenderPass=function(){return S},this.end=function(v,b){v.toneMapping=m,y=!0;let E=a,I=o;for(let _=0;_<M.length;_++){let T=M[_];T.enabled!==!1&&(T.render(v,I,E,b),T.needsSwap!==!1&&(E=I,I=I===o?l:o))}if(d!==v.outputColorSpace||g!==v.toneMapping){d=v.outputColorSpace,g=v.toneMapping,h.defines={},oe.getTransfer(d)===ge&&(h.defines.SRGB_TRANSFER="");let _=p1[g];_&&(h.defines[_]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=E.texture,v.setRenderTarget(p),v.render(f,u),p=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Vf=new Ke,ah=new Li(1,1),Hf=new br,Gf=new Qa,Wf=new Rr,bf=[],Sf=[],wf=new Float32Array(16),Ef=new Float32Array(9),Tf=new Float32Array(4);function er(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=bf[s];if(r===void 0&&(r=new Float32Array(s),bf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Sl(i,t){let e=Sf[t];e===void 0&&(e=new Int32Array(t),Sf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function g1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function y1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;Tf.set(n),i.uniformMatrix2fv(this.addr,!1,Tf),Ge(e,n)}}function M1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;Ef.set(n),i.uniformMatrix3fv(this.addr,!1,Ef),Ge(e,n)}}function b1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;wf.set(n),i.uniformMatrix4fv(this.addr,!1,wf),Ge(e,n)}}function S1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function A1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function I1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ah.compareFunction=e.isReversedDepthBuffer()?gl:ml,r=ah):r=Vf,e.setTexture2D(t||r,s)}function L1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gf,s)}function D1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Wf,s)}function U1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hf,s)}function N1(i){switch(i){case 5126:return g1;case 35664:return x1;case 35665:return _1;case 35666:return v1;case 35674:return y1;case 35675:return M1;case 35676:return b1;case 5124:case 35670:return S1;case 35667:case 35671:return w1;case 35668:case 35672:return E1;case 35669:case 35673:return T1;case 5125:return A1;case 36294:return R1;case 36295:return C1;case 36296:return P1;case 35678:case 36198:case 36298:case 36306:case 35682:return I1;case 35679:case 36299:case 36307:return L1;case 35680:case 36300:case 36308:case 36293:return D1;case 36289:case 36303:case 36311:case 36292:return U1}}function F1(i,t){i.uniform1fv(this.addr,t)}function O1(i,t){let e=er(t,this.size,2);i.uniform2fv(this.addr,e)}function B1(i,t){let e=er(t,this.size,3);i.uniform3fv(this.addr,e)}function k1(i,t){let e=er(t,this.size,4);i.uniform4fv(this.addr,e)}function z1(i,t){let e=er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function V1(i,t){let e=er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function H1(i,t){let e=er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function G1(i,t){i.uniform1iv(this.addr,t)}function W1(i,t){i.uniform2iv(this.addr,t)}function X1(i,t){i.uniform3iv(this.addr,t)}function q1(i,t){i.uniform4iv(this.addr,t)}function $1(i,t){i.uniform1uiv(this.addr,t)}function Y1(i,t){i.uniform2uiv(this.addr,t)}function Z1(i,t){i.uniform3uiv(this.addr,t)}function J1(i,t){i.uniform4uiv(this.addr,t)}function K1(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ah:a=Vf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function j1(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gf,r[a])}function Q1(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Wf,r[a])}function tx(i,t,e){let n=this.cache,s=t.length,r=Sl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hf,r[a])}function ex(i){switch(i){case 5126:return F1;case 35664:return O1;case 35665:return B1;case 35666:return k1;case 35674:return z1;case 35675:return V1;case 35676:return H1;case 5124:case 35670:return G1;case 35667:case 35671:return W1;case 35668:case 35672:return X1;case 35669:case 35673:return q1;case 5125:return $1;case 36294:return Y1;case 36295:return Z1;case 36296:return J1;case 35678:case 36198:case 36298:case 36306:case 35682:return K1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return Q1;case 36289:case 36303:case 36311:case 36292:return tx}}var oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=N1(e.type)}},lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ex(e.type)}},ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},sh=/(\w+)(\])?(\[|\.)?/g;function Af(i,t){i.seq.push(t),i.map[t.id]=t}function nx(i,t,e){let n=i.name,s=n.length;for(sh.lastIndex=0;;){let r=sh.exec(n),a=sh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Af(e,c===void 0?new oh(o,i,t):new lh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new ch(o),Af(e,f)),e=f}}}var tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);nx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Rf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ix=37297,sx=0;function rx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Cf=new Jt;function ax(i){oe._getMatrix(Cf,oe.workingColorSpace,i);let t=`mat3( ${Cf.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case yr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+rx(i.getShaderSource(t),o)}else return r}function ox(i,t){let e=ax(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var lx={[Rc]:"Linear",[Cc]:"Reinhard",[Pc]:"Cineon",[Wr]:"ACESFilmic",[Lc]:"AgX",[Dc]:"Neutral",[Ic]:"Custom"};function cx(i,t){let e=lx[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _l=new F;function hx(){oe.getLuminanceCoefficients(_l);let i=_l.x.toFixed(4),t=_l.y.toFixed(4),e=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ux(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function fx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function dx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ia(i){return i!==""}function If(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var px=/^[ \t]*#include +<([\w\d./]+)>/gm;function hh(i){return i.replace(px,gx)}var mx=new Map;function gx(i,t){let e=ie[t];if(e===void 0){let n=mx.get(t);if(n!==void 0)e=ie[n],qt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return hh(e)}var xx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Df(i){return i.replace(xx,_x)}function _x(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var vx={[as]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};function yx(i){return vx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mx={[Vi]:"ENVMAP_TYPE_CUBE",[ls]:"ENVMAP_TYPE_CUBE",[Xr]:"ENVMAP_TYPE_CUBE_UV"};function bx(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Mx[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Sx={[ls]:"ENVMAP_MODE_REFRACTION"};function wx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Sx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ex={[Ao]:"ENVMAP_BLENDING_MULTIPLY",[Ju]:"ENVMAP_BLENDING_MIX",[Ku]:"ENVMAP_BLENDING_ADD"};function Tx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ex[i.combine]||"ENVMAP_BLENDING_NONE"}function Ax(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Rx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=yx(e),c=bx(e),h=wx(e),f=Tx(e),u=Ax(e),d=ux(e),g=fx(r),y=s.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ia).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ia).join(`
`),p.length>0&&(p+=`
`)):(m=[Uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),p=[Uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?ie.tonemapping_pars_fragment:"",e.toneMapping!==Bn?cx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,ox("linearToOutputTexel",e.outputColorSpace),hx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ia).join(`
`)),a=hh(a),a=If(a,e),a=Lf(a,e),o=hh(o),o=If(o,e),o=Lf(o,e),a=Df(a),o=Df(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=M+m+a,v=M+p+o,b=Rf(s,s.VERTEX_SHADER,S),E=Rf(s,s.FRAGMENT_SHADER,v);s.attachShader(y,b),s.attachShader(y,E),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function I(P){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(y)||"",k=s.getShaderInfoLog(b)||"",D=s.getShaderInfoLog(E)||"",V=U.trim(),Z=k.trim(),J=D.trim(),rt=!0,$=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(rt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,b,E);else{let nt=Pf(s,b,"vertex"),st=Pf(s,E,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+nt+`
`+st)}else V!==""?qt("WebGLProgram: Program Info Log:",V):(Z===""||J==="")&&($=!1);$&&(P.diagnostics={runnable:rt,programLog:V,vertexShader:{log:Z,prefix:m},fragmentShader:{log:J,prefix:p}})}s.deleteShader(b),s.deleteShader(E),_=new tr(s,y),T=dx(s,y)}let _;this.getUniforms=function(){return _===void 0&&I(this),_};let T;this.getAttributes=function(){return T===void 0&&I(this),T};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(y,ix)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sx++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=b,this.fragmentShader=E,this}var Cx=0,uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fh(t),e.set(t,n)),n}},fh=class{constructor(t){this.id=Cx++,this.code=t,this.usedTimes=0}};function Px(i){return i===Gi||i===Kr||i===jr}function Ix(i,t,e,n,s,r){let a=new Hs,o=new uh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function y(_,T,A,P,U,k){let D=P.fog,V=U.geometry,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,rt=t.get(_.envMap||Z,J),$=rt&&rt.mapping===Xr?rt.image.height:null,nt=d[_.type];_.precision!==null&&(u=n.getMaxPrecision(_.precision),u!==_.precision&&qt("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let st=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Mt=st!==void 0?st.length:0,R=0;V.morphAttributes.position!==void 0&&(R=1),V.morphAttributes.normal!==void 0&&(R=2),V.morphAttributes.color!==void 0&&(R=3);let N,H,ot,X;if(nt){let ye=ni[nt];N=ye.vertexShader,H=ye.fragmentShader}else{N=_.vertexShader,H=_.fragmentShader;let ye=o.getVertexShaderStage(_),te=o.getFragmentShaderStage(_);o.update(_,ye,te),ot=ye.id,X=te.id}let q=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),ct=U.isInstancedMesh===!0,mt=U.isBatchedMesh===!0,Tt=!!_.map,jt=!!_.matcap,$t=!!rt,Bt=!!_.aoMap,ae=!!_.lightMap,Qt=!!_.bumpMap&&_.wireframe===!1,it=!!_.normalMap,ht=!!_.displacementMap,xt=!!_.emissiveMap,wt=!!_.metalnessMap,Dt=!!_.roughnessMap,O=_.anisotropy>0,kt=_.clearcoat>0,Pt=_.dispersion>0,C=_.retroreflectivity>0,x=_.iridescence>0,L=_.sheen>0,B=_.transmission>0,Y=O&&!!_.anisotropyMap,pt=kt&&!!_.clearcoatMap,gt=kt&&!!_.clearcoatNormalMap,Q=kt&&!!_.clearcoatRoughnessMap,G=x&&!!_.iridescenceMap,tt=x&&!!_.iridescenceThicknessMap,yt=L&&!!_.sheenColorMap,ft=L&&!!_.sheenRoughnessMap,dt=!!_.specularMap,_t=!!_.specularColorMap,It=!!_.specularIntensityMap,Vt=B&&!!_.transmissionMap,z=B&&!!_.thicknessMap,vt=!!_.gradientMap,at=!!_.alphaMap,Et=_.alphaTest>0,bt=!!_.alphaHash,ut=!!_.extensions,Ht=Bn;_.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ht=i.toneMapping);let Ot={shaderID:nt,shaderType:_.type,shaderName:_.name,vertexShader:N,fragmentShader:H,defines:_.defines,customVertexShaderID:ot,customFragmentShaderID:X,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:mt,batchingColor:mt&&U._colorsTexture!==null,instancing:ct,instancingColor:ct&&U.instanceColor!==null,instancingMorph:ct&&U.morphTexture!==null,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Tt,matcap:jt,envMap:$t,envMapMode:$t&&rt.mapping,envMapCubeUVHeight:$,aoMap:Bt,lightMap:ae,bumpMap:Qt,normalMap:it,displacementMap:ht,emissiveMap:xt,normalMapObjectSpace:it&&_.normalMapType===tf,normalMapTangentSpace:it&&_.normalMapType===pl,packedNormalMap:it&&_.normalMapType===pl&&Px(_.normalMap.format),metalnessMap:wt,roughnessMap:Dt,anisotropy:O,anisotropyMap:Y,clearcoat:kt,clearcoatMap:pt,clearcoatNormalMap:gt,clearcoatRoughnessMap:Q,dispersion:Pt,retroreflection:C,iridescence:x,iridescenceMap:G,iridescenceThicknessMap:tt,sheen:L,sheenColorMap:yt,sheenRoughnessMap:ft,specularMap:dt,specularColorMap:_t,specularIntensityMap:It,transmission:B,transmissionMap:Vt,thicknessMap:z,gradientMap:vt,opaque:_.transparent===!1&&_.blending===mi&&_.alphaToCoverage===!1,alphaMap:at,alphaTest:Et,alphaHash:bt,combine:_.combine,mapUv:Tt&&g(_.map.channel),aoMapUv:Bt&&g(_.aoMap.channel),lightMapUv:ae&&g(_.lightMap.channel),bumpMapUv:Qt&&g(_.bumpMap.channel),normalMapUv:it&&g(_.normalMap.channel),displacementMapUv:ht&&g(_.displacementMap.channel),emissiveMapUv:xt&&g(_.emissiveMap.channel),metalnessMapUv:wt&&g(_.metalnessMap.channel),roughnessMapUv:Dt&&g(_.roughnessMap.channel),anisotropyMapUv:Y&&g(_.anisotropyMap.channel),clearcoatMapUv:pt&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:gt&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:G&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:ft&&g(_.sheenRoughnessMap.channel),specularMapUv:dt&&g(_.specularMap.channel),specularColorMapUv:_t&&g(_.specularColorMap.channel),specularIntensityMapUv:It&&g(_.specularIntensityMap.channel),transmissionMapUv:Vt&&g(_.transmissionMap.channel),thicknessMapUv:z&&g(_.thicknessMap.channel),alphaMapUv:at&&g(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(it||O),vertexNormals:!!V.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(Tt||at),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||V.attributes.normal===void 0&&it===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:lt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:R,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:k.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ht,decodeVideoTexture:Tt&&_.map.isVideoTexture===!0&&oe.getTransfer(_.map.colorSpace)===ge,decodeVideoTextureEmissive:xt&&_.emissiveMap.isVideoTexture===!0&&oe.getTransfer(_.emissiveMap.colorSpace)===ge,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===jn,flipSided:_.side===je,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ut&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&_.extensions.multiDraw===!0||mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function m(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)T.push(A),T.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(p(T,_),M(T,_),T.push(i.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function p(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapCubeUVHeight),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.morphAttributeCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function M(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function S(_){let T=d[_.type],A;if(T){let P=ni[T];A=mf.clone(P.uniforms)}else A=_.uniforms;return A}function v(_,T){let A=h.get(T);return A!==void 0?++A.usedTimes:(A=new Rx(i,T,_,s),c.push(A),h.set(T,A)),A}function b(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function I(){o.dispose()}return{getParameters:y,getProgramCacheKey:m,getUniforms:S,acquireProgram:v,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:I}}function Lx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Nf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ff(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,y,m,p){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:p},i[t]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=g,M.materialVariant=a(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=m,M.group=p),t++,M}function l(u,d,g,y,m,p,M){M.reversedDepth===!0&&(m=-m);let S=o(u,d,g,y,m,p);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(u,d,g,y,m,p){let M=o(u,d,g,y,m,p);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,d){e.length>1&&e.sort(u||Dx),n.length>1&&n.sort(d||Nf),s.length>1&&s.sort(d||Nf)}function f(){for(let u=t,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Ux(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ff,i.set(n,[a])):s>=r.length?(a=new Ff,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Nx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Lt};break;case"SpotLight":e={position:new F,direction:new F,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Fx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ox=0;function Bx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kx(i){let t=new Nx,e=Fx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new re,a=new re;function o(c){let h=0,f=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,M=0,S=0,v=0,b=0,E=0,I=0,_=0,T=0,A=0;c.sort(Bx);for(let U=0,k=c.length;U<k;U++){let D=c[U],V=D.color,Z=D.intensity,J=D.distance,rt=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Gi?rt=D.shadow.map.texture:rt=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=V.r*Z,f+=V.g*Z,u+=V.b*Z;else if(D.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(D.sh.coefficients[$],Z);A++}else if(D.isSunLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let nt=D.shadow,st=e.get(D);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),n.sunShadow[g]=st,n.sunShadowMap[g]=rt;let Mt=nt.getViewportCount();for(let R=0;R<Mt;R++)n.sunShadowMatrix[y+R]=nt.getMatrix(R),n.sunShadowCascade[y+R]=nt._cascadeData[R];y+=Mt,g++}n.sun[d]=$,d++}else if(D.isDirectionalLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let nt=D.shadow,st=e.get(D);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,n.directionalShadow[m]=st,n.directionalShadowMap[m]=rt,n.directionalShadowMatrix[m]=D.shadow.matrix,b++}n.directional[m]=$,m++}else if(D.isSpotLight){let $=t.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(V).multiplyScalar(Z),$.distance=J,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,n.spot[M]=$;let nt=D.shadow;if(D.map&&(n.spotLightMap[_]=D.map,_++,nt.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[M]=nt.matrix,D.castShadow){let st=e.get(D);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,n.spotShadow[M]=st,n.spotShadowMap[M]=rt,I++}M++}else if(D.isRectAreaLight){let $=t.get(D);$.color.copy(V).multiplyScalar(Z),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=$,S++}else if(D.isPointLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),$.distance=D.distance,$.decay=D.decay,D.castShadow){let nt=D.shadow,st=e.get(D);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,st.shadowCameraNear=nt.camera.near,st.shadowCameraFar=nt.camera.far,n.pointShadow[p]=st,n.pointShadowMap[p]=rt,n.pointShadowMatrix[p]=D.shadow.matrix,E++}n.point[p]=$,p++}else if(D.isHemisphereLight){let $=t.get(D);$.skyColor.copy(D.color).multiplyScalar(Z),$.groundColor.copy(D.groundColor).multiplyScalar(Z),n.hemi[v]=$,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let P=n.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==M||P.rectAreaLength!==S||P.hemiLength!==v||P.numSunShadows!==g||P.numDirectionalShadows!==b||P.numPointShadows!==E||P.numSpotShadows!==I||P.numSpotMaps!==_||P.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=M,n.rectArea.length=S,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=I,n.spotShadowMap.length=I,n.spotLightMatrix.length=I+_-T,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,P.sunLength=d,P.directionalLength=m,P.pointLength=p,P.spotLength=M,P.rectAreaLength=S,P.hemiLength=v,P.numSunShadows=g,P.numDirectionalShadows=b,P.numPointShadows=E,P.numSpotShadows=I,P.numSpotMaps=_,P.numLightProbes=A,n.version=Ox++)}function l(c,h){let f=0,u=0,d=0,g=0,y=0,m=0,p=h.matrixWorldInverse;for(let M=0,S=c.length;M<S;M++){let v=c[M];if(v.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(p),f++}else if(v.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),u++}else if(v.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let b=n.rectArea[y];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Of(i){let t=new kx(i),e=[],n=[],s=[];function r(u){f.camera=u,e.length=0,n.length=0,s.length=0}function a(u){e.push(u)}function o(u){n.push(u)}function l(u){s.push(u)}function c(){t.setup(e)}function h(u){t.setupView(e,u)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function zx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Of(i),t.set(s,[o])):r>=a.length?(o=new Of(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Gx=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Wx=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Bf=new re,na=new F,rh=new F;function Xx(i,t,e){let n=new Ws,s=new Ft,r=new Ft,a=new xe,o=new lo,l=new co,c={},h=e.maxTextureSize,f={[zi]:je,[je]:zi,[jn]:jn},u=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Vx,fragmentShader:Hx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new _e;g.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Me(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=as;let p=this.type;this.render=function(E,I,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Du&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=as);let T=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Qn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let k=p!==this.type;k&&I.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(V=>V.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,V=E.length;D<V;D++){let Z=E[D],J=Z.shadow;if(J===void 0){qt("WebGLShadowMap:",Z,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let rt=J.getFrameExtents();s.multiply(rt),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,J.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=$,J.map===null||k===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===$s){if(Z.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new Ze(s.x,s.y,{format:Gi,type:un,minFilter:Oe,magFilter:Oe,generateMipmaps:!1}),J.map.texture.name=Z.name+".shadowMap",J.map.depthTexture=new Li(s.x,s.y,Tn),J.map.depthTexture.name=Z.name+".shadowMapDepth",J.map.depthTexture.format=Zn,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Ye,J.map.depthTexture.magFilter=Ye}else Z.isPointLight?(J.map=new yl(s.x),J.map.depthTexture=new so(s.x,kn)):(J.map=new Ze(s.x,s.y),J.map.depthTexture=new Li(s.x,s.y,kn)),J.map.depthTexture.name=Z.name+".shadowMap",J.map.depthTexture.format=Zn,this.type===as?(J.map.depthTexture.compareFunction=$?gl:ml,J.map.depthTexture.minFilter=Oe,J.map.depthTexture.magFilter=Oe):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Ye,J.map.depthTexture.magFilter=Ye);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let nt=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();Z.isPointLight!==!0&&J.updateMatrices(Z,_);for(let st=0;st<nt;st++){let Mt=J.getCamera(st);if(Z.isPointLight){let R=J.camera,N=J.matrix,H=Z.distance||R.far;H!==R.far&&(R.far=H,R.updateProjectionMatrix()),na.setFromMatrixPosition(Z.matrixWorld),R.position.copy(na),rh.copy(R.position),rh.add(Gx[st]),R.up.copy(Wx[st]),R.lookAt(rh),R.updateMatrixWorld(),N.makeTranslation(-na.x,-na.y,-na.z),Bf.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),J._frustum.setFromProjectionMatrix(Bf,R.coordinateSystem,R.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,st),i.clear();else{st===0&&(i.setRenderTarget(J.map),i.clear());let R=J.getViewport(st);a.set(r.x*R.x,r.y*R.y,r.x*R.z,r.y*R.w),U.viewport(a)}n=J.getFrustum(st),v(I,_,Mt,Z,this.type)}J.isPointLightShadow!==!0&&this.type===$s&&M(J,_),J.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(T,A,P)};function M(E,I){let _=t.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ze(s.x,s.y,{format:Gi,type:un}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(I,null,_,u,y,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(I,null,_,d,y,null)}function S(E,I,_,T){let A=null,P=_.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)A=P;else if(A=_.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let U=A.uuid,k=I.uuid,D=c[U];D===void 0&&(D={},c[U]=D);let V=D[k];V===void 0&&(V=A.clone(),D[k]=V,I.addEventListener("dispose",b)),A=V}if(A.visible=I.visible,A.wireframe=I.wireframe,T===$s?A.side=I.shadowSide!==null?I.shadowSide:I.side:A.side=I.shadowSide!==null?I.shadowSide:f[I.side],A.alphaMap=I.alphaMap,A.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,A.map=I.map,A.clipShadows=I.clipShadows,A.clippingPlanes=I.clippingPlanes,A.clipIntersection=I.clipIntersection,A.displacementMap=I.displacementMap,A.displacementScale=I.displacementScale,A.displacementBias=I.displacementBias,A.wireframeLinewidth=I.wireframeLinewidth,A.linewidth=I.linewidth,_.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=i.properties.get(A);U.light=_}return A}function v(E,I,_,T,A){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&A===$s)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,E.matrixWorld);let k=t.update(E),D=E.material;if(Array.isArray(D)){let V=k.groups;for(let Z=0,J=V.length;Z<J;Z++){let rt=V[Z],$=D[rt.materialIndex];if($&&$.visible){let nt=S(E,$,T,A);E.onBeforeShadow(i,E,I,_,k,nt,rt),i.renderBufferDirect(_,null,k,nt,E,rt),E.onAfterShadow(i,E,I,_,k,nt,rt)}}}else if(D.visible){let V=S(E,D,T,A);E.onBeforeShadow(i,E,I,_,k,V,null),i.renderBufferDirect(_,null,k,V,E,null),E.onAfterShadow(i,E,I,_,k,V,null)}}let U=E.children;for(let k=0,D=U.length;k<D;k++)v(U[k],I,_,T,A)}function b(E){E.target.removeEventListener("dispose",b);for(let _ in c){let T=c[_],A=E.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}function qx(i,t){function e(){let z=!1,vt=new xe,at=null,Et=new xe(0,0,0,0);return{setMask:function(bt){at!==bt&&!z&&(i.colorMask(bt,bt,bt,bt),at=bt)},setLocked:function(bt){z=bt},setClear:function(bt,ut,Ht,Ot,ye){ye===!0&&(bt*=Ot,ut*=Ot,Ht*=Ot),vt.set(bt,ut,Ht,Ot),Et.equals(vt)===!1&&(i.clearColor(bt,ut,Ht,Ot),Et.copy(vt))},reset:function(){z=!1,at=null,Et.set(-1,0,0,0)}}}function n(){let z=!1,vt=!1,at=null,Et=null,bt=null;return{setReversed:function(ut){if(vt!==ut){let Ht=t.get("EXT_clip_control");ut?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),vt=ut;let Ot=bt;bt=null,this.setClear(Ot)}},getReversed:function(){return vt},setTest:function(ut){ut?q(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(ut){at!==ut&&!z&&(i.depthMask(ut),at=ut)},setFunc:function(ut){if(vt&&(ut=df[ut]),Et!==ut){switch(ut){case Ha:i.depthFunc(i.NEVER);break;case Ga:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case qa:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case Ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=ut}},setLocked:function(ut){z=ut},setClear:function(ut){bt!==ut&&(bt=ut,vt&&(ut=1-ut),i.clearDepth(ut))},reset:function(){z=!1,at=null,Et=null,bt=null,vt=!1}}}function s(){let z=!1,vt=null,at=null,Et=null,bt=null,ut=null,Ht=null,Ot=null,ye=null;return{setTest:function(te){z||(te?q(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(te){vt!==te&&!z&&(i.stencilMask(te),vt=te)},setFunc:function(te,Qe,De){(at!==te||Et!==Qe||bt!==De)&&(i.stencilFunc(te,Qe,De),at=te,Et=Qe,bt=De)},setOp:function(te,Qe,De){(ut!==te||Ht!==Qe||Ot!==De)&&(i.stencilOp(te,Qe,De),ut=te,Ht=Qe,Ot=De)},setLocked:function(te){z=te},setClear:function(te){ye!==te&&(i.clearStencil(te),ye=te)},reset:function(){z=!1,vt=null,at=null,Et=null,bt=null,ut=null,Ht=null,Ot=null,ye=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],y=null,m=!1,p=null,M=null,S=null,v=null,b=null,E=null,I=null,_=new Lt(0,0,0),T=0,A=!1,P=null,U=null,k=null,D=null,V=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,rt=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec($)[1]),J=rt>=1):$.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),J=rt>=2);let nt=null,st={},Mt=i.getParameter(i.SCISSOR_BOX),R=i.getParameter(i.VIEWPORT),N=new xe().fromArray(Mt),H=new xe().fromArray(R);function ot(z,vt,at,Et){let bt=new Uint8Array(4),ut=i.createTexture();i.bindTexture(z,ut),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<at;Ht++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(vt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return ut}let X={};X[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(i.DEPTH_TEST),a.setFunc(Os),Qt(!1),it(wc),q(i.CULL_FACE),Bt(Qn);function q(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function lt(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function ct(z,vt){return u[z]!==vt?(i.bindFramebuffer(z,vt),u[z]=vt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=vt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function mt(z,vt){let at=g,Et=!1;if(z){at=d.get(vt),at===void 0&&(at=[],d.set(vt,at));let bt=z.textures;if(at.length!==bt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Ht=bt.length;ut<Ht;ut++)at[ut]=i.COLOR_ATTACHMENT0+ut;at.length=bt.length,Et=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,Et=!0);Et&&i.drawBuffers(at)}function Tt(z){return y!==z?(i.useProgram(z),y=z,!0):!1}let jt={[os]:i.FUNC_ADD,[Uu]:i.FUNC_SUBTRACT,[Nu]:i.FUNC_REVERSE_SUBTRACT};jt[Fu]=i.MIN,jt[Ou]=i.MAX;let $t={[Bu]:i.ZERO,[To]:i.ONE,[ku]:i.SRC_COLOR,[Gr]:i.SRC_ALPHA,[Xu]:i.SRC_ALPHA_SATURATE,[Gu]:i.DST_COLOR,[Vu]:i.DST_ALPHA,[zu]:i.ONE_MINUS_SRC_COLOR,[Ac]:i.ONE_MINUS_SRC_ALPHA,[Wu]:i.ONE_MINUS_DST_COLOR,[Hu]:i.ONE_MINUS_DST_ALPHA,[qu]:i.CONSTANT_COLOR,[$u]:i.ONE_MINUS_CONSTANT_COLOR,[Yu]:i.CONSTANT_ALPHA,[Zu]:i.ONE_MINUS_CONSTANT_ALPHA};function Bt(z,vt,at,Et,bt,ut,Ht,Ot,ye,te){if(z===Qn){m===!0&&(lt(i.BLEND),m=!1);return}if(m===!1&&(q(i.BLEND),m=!0),z!==Eo){if(z!==p||te!==A){if((M!==os||b!==os)&&(i.blendEquation(i.FUNC_ADD),M=os,b=os),te)switch(z){case mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ys:i.blendFunc(i.ONE,i.ONE);break;case Ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",z);break}else switch(z){case mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ec:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tc:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",z);break}S=null,v=null,E=null,I=null,_.set(0,0,0),T=0,p=z,A=te}return}bt=bt||vt,ut=ut||at,Ht=Ht||Et,(vt!==M||bt!==b)&&(i.blendEquationSeparate(jt[vt],jt[bt]),M=vt,b=bt),(at!==S||Et!==v||ut!==E||Ht!==I)&&(i.blendFuncSeparate($t[at],$t[Et],$t[ut],$t[Ht]),S=at,v=Et,E=ut,I=Ht),(Ot.equals(_)===!1||ye!==T)&&(i.blendColor(Ot.r,Ot.g,Ot.b,ye),_.copy(Ot),T=ye),p=z,A=!1}function ae(z,vt){z.side===jn?lt(i.CULL_FACE):q(i.CULL_FACE);let at=z.side===je;vt&&(at=!at),Qt(at),z.blending===mi&&z.transparent===!1?Bt(Qn):Bt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let Et=z.stencilWrite;o.setTest(Et),Et&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),xt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(z){P!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),P=z)}function it(z){z!==Iu?(q(i.CULL_FACE),z!==U&&(z===wc?i.cullFace(i.BACK):z===Lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),U=z}function ht(z){z!==k&&(J&&i.lineWidth(z),k=z)}function xt(z,vt,at){z?(q(i.POLYGON_OFFSET_FILL),(D!==vt||V!==at)&&(D=vt,V=at,a.getReversed()&&(vt=-vt),i.polygonOffset(vt,at))):lt(i.POLYGON_OFFSET_FILL)}function wt(z){z?q(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function Dt(z){z===void 0&&(z=i.TEXTURE0+Z-1),nt!==z&&(i.activeTexture(z),nt=z)}function O(z,vt,at){at===void 0&&(nt===null?at=i.TEXTURE0+Z-1:at=nt);let Et=st[at];Et===void 0&&(Et={type:void 0,texture:void 0},st[at]=Et),(Et.type!==z||Et.texture!==vt)&&(nt!==at&&(i.activeTexture(at),nt=at),i.bindTexture(z,vt||X[z]),Et.type=z,Et.texture=vt)}function kt(){let z=st[nt];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Pt(){try{i.compressedTexImage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function C(){try{i.compressedTexImage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function x(){try{i.texSubImage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function L(){try{i.texSubImage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function B(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function Y(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function pt(){try{i.texStorage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function gt(){try{i.texStorage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function Q(){try{i.texImage2D(...arguments)}catch(z){Zt("WebGLState:",z)}}function G(){try{i.texImage3D(...arguments)}catch(z){Zt("WebGLState:",z)}}function tt(z){return f[z]!==void 0?f[z]:i.getParameter(z)}function yt(z,vt){f[z]!==vt&&(i.pixelStorei(z,vt),f[z]=vt)}function ft(z){N.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),N.copy(z))}function dt(z){H.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),H.copy(z))}function _t(z,vt){let at=c.get(vt);at===void 0&&(at=new WeakMap,c.set(vt,at));let Et=at.get(z);Et===void 0&&(Et=i.getUniformBlockIndex(vt,z.name),at.set(z,Et))}function It(z,vt){let Et=c.get(vt).get(z);l.get(vt)!==Et&&(i.uniformBlockBinding(vt,Et,z.__bindingPointIndex),l.set(vt,Et))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},nt=null,st={},u={},d=new WeakMap,g=[],y=null,m=!1,p=null,M=null,S=null,v=null,b=null,E=null,I=null,_=new Lt(0,0,0),T=0,A=!1,P=null,U=null,k=null,D=null,V=null,N.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:q,disable:lt,bindFramebuffer:ct,drawBuffers:mt,useProgram:Tt,setBlending:Bt,setMaterial:ae,setFlipSided:Qt,setCullFace:it,setLineWidth:ht,setPolygonOffset:xt,setScissorTest:wt,activeTexture:Dt,bindTexture:O,unbindTexture:kt,compressedTexImage2D:Pt,compressedTexImage3D:C,texImage2D:Q,texImage3D:G,pixelStorei:yt,getParameter:tt,updateUBOMapping:_t,uniformBlockBinding:It,texStorage2D:pt,texStorage3D:gt,texSubImage2D:x,texSubImage3D:L,compressedTexSubImage2D:B,compressedTexSubImage3D:Y,scissor:ft,viewport:dt,reset:Vt}}function $x(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap,f=new Set,u,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(C,x){return g?new OffscreenCanvas(C,x):Mr("canvas")}function m(C,x,L){let B=1,Y=Pt(C);if((Y.width>L||Y.height>L)&&(B=L/Math.max(Y.width,Y.height)),B<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let pt=Math.floor(B*Y.width),gt=Math.floor(B*Y.height);u===void 0&&(u=y(pt,gt));let Q=x?y(pt,gt):u;return Q.width=pt,Q.height=gt,Q.getContext("2d").drawImage(C,0,0,pt,gt),qt("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+pt+"x"+gt+")."),Q}else return"data"in C&&qt("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),C;return C}function p(C){return C.generateMipmaps}function M(C){i.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,x,L,B,Y,pt=!1){if(C!==null){if(i[C]!==void 0)return i[C];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let gt;B&&(gt=t.get("EXT_texture_norm16"),gt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=x;if(x===i.RED&&(L===i.FLOAT&&(Q=i.R32F),L===i.HALF_FLOAT&&(Q=i.R16F),L===i.UNSIGNED_BYTE&&(Q=i.R8),L===i.UNSIGNED_SHORT&&gt&&(Q=gt.R16_EXT),L===i.SHORT&&gt&&(Q=gt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(Q=i.R8UI),L===i.UNSIGNED_SHORT&&(Q=i.R16UI),L===i.UNSIGNED_INT&&(Q=i.R32UI),L===i.BYTE&&(Q=i.R8I),L===i.SHORT&&(Q=i.R16I),L===i.INT&&(Q=i.R32I)),x===i.RG&&(L===i.FLOAT&&(Q=i.RG32F),L===i.HALF_FLOAT&&(Q=i.RG16F),L===i.UNSIGNED_BYTE&&(Q=i.RG8),L===i.UNSIGNED_SHORT&&gt&&(Q=gt.RG16_EXT),L===i.SHORT&&gt&&(Q=gt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(Q=i.RG8UI),L===i.UNSIGNED_SHORT&&(Q=i.RG16UI),L===i.UNSIGNED_INT&&(Q=i.RG32UI),L===i.BYTE&&(Q=i.RG8I),L===i.SHORT&&(Q=i.RG16I),L===i.INT&&(Q=i.RG32I)),x===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),L===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),L===i.UNSIGNED_INT&&(Q=i.RGB32UI),L===i.BYTE&&(Q=i.RGB8I),L===i.SHORT&&(Q=i.RGB16I),L===i.INT&&(Q=i.RGB32I)),x===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),L===i.UNSIGNED_INT&&(Q=i.RGBA32UI),L===i.BYTE&&(Q=i.RGBA8I),L===i.SHORT&&(Q=i.RGBA16I),L===i.INT&&(Q=i.RGBA32I)),x===i.RGB&&(L===i.UNSIGNED_SHORT&&gt&&(Q=gt.RGB16_EXT),L===i.SHORT&&gt&&(Q=gt.RGB16_SNORM_EXT),L===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),x===i.RGBA){let G=pt?yr:oe.getTransfer(Y);L===i.FLOAT&&(Q=i.RGBA32F),L===i.HALF_FLOAT&&(Q=i.RGBA16F),L===i.UNSIGNED_BYTE&&(Q=G===ge?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT&&gt&&(Q=gt.RGBA16_EXT),L===i.SHORT&&gt&&(Q=gt.RGBA16_SNORM_EXT),L===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function b(C,x){let L;return C?x===null||x===kn||x===Js?L=i.DEPTH24_STENCIL8:x===Tn?L=i.DEPTH32F_STENCIL8:x===Zs&&(L=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===kn||x===Js?L=i.DEPTH_COMPONENT24:x===Tn?L=i.DEPTH_COMPONENT32F:x===Zs&&(L=i.DEPTH_COMPONENT16),L}function E(C,x){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ye&&C.minFilter!==Oe?Math.log2(Math.max(x.width,x.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?x.mipmaps.length:1}function I(C){let x=C.target;x.removeEventListener("dispose",I),T(x),x.isVideoTexture&&h.delete(x),x.isHTMLTexture&&f.delete(x)}function _(C){let x=C.target;x.removeEventListener("dispose",_),P(x)}function T(C){let x=n.get(C);if(x.__webglInit===void 0)return;let L=C.source,B=d.get(L);if(B){let Y=B[x.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&A(C),Object.keys(B).length===0&&d.delete(L)}n.remove(C)}function A(C){let x=n.get(C);i.deleteTexture(x.__webglTexture);let L=C.source,B=d.get(L);delete B[x.__cacheKey],a.memory.textures--}function P(C){let x=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(x.__webglFramebuffer[B]))for(let Y=0;Y<x.__webglFramebuffer[B].length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[B][Y]);else i.deleteFramebuffer(x.__webglFramebuffer[B]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[B])}else{if(Array.isArray(x.__webglFramebuffer))for(let B=0;B<x.__webglFramebuffer.length;B++)i.deleteFramebuffer(x.__webglFramebuffer[B]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let B=0;B<x.__webglColorRenderbuffer.length;B++)x.__webglColorRenderbuffer[B]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[B]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let L=C.textures;for(let B=0,Y=L.length;B<Y;B++){let pt=n.get(L[B]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(L[B])}n.remove(C)}let U=0;function k(){U=0}function D(){return U}function V(C){U=C}function Z(){let C=U;return C>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,C}function J(C){let x=[];return x.push(C.wrapS),x.push(C.wrapT),x.push(C.wrapR||0),x.push(C.magFilter),x.push(C.minFilter),x.push(C.anisotropy),x.push(C.internalFormat),x.push(C.format),x.push(C.type),x.push(C.generateMipmaps),x.push(C.premultiplyAlpha),x.push(C.flipY),x.push(C.unpackAlignment),x.push(C.colorSpace),x.join()}function rt(C,x){let L=n.get(C);if(C.isVideoTexture&&O(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&L.__version!==C.version){let B=C.image;if(B===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(L,C,x);return}}else C.isExternalTexture&&(L.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+x)}function $(C,x){let L=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&L.__version!==C.version){lt(L,C,x);return}else C.isExternalTexture&&(L.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+x)}function nt(C,x){let L=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&L.__version!==C.version){lt(L,C,x);return}e.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+x)}function st(C,x){let L=n.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&L.__version!==C.version){ct(L,C,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+x)}let Mt={[Yn]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[Za]:i.MIRRORED_REPEAT},R={[Ye]:i.NEAREST,[ju]:i.NEAREST_MIPMAP_NEAREST,[qr]:i.NEAREST_MIPMAP_LINEAR,[Oe]:i.LINEAR,[Po]:i.LINEAR_MIPMAP_NEAREST,[ti]:i.LINEAR_MIPMAP_LINEAR},N={[nf]:i.NEVER,[lf]:i.ALWAYS,[sf]:i.LESS,[ml]:i.LEQUAL,[rf]:i.EQUAL,[gl]:i.GEQUAL,[af]:i.GREATER,[of]:i.NOTEQUAL};function H(C,x){if(x.type===Tn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Oe||x.magFilter===Po||x.magFilter===qr||x.magFilter===ti||x.minFilter===Oe||x.minFilter===Po||x.minFilter===qr||x.minFilter===ti)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Mt[x.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Mt[x.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Mt[x.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,R[x.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,R[x.minFilter]),x.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,N[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ye||x.minFilter!==qr&&x.minFilter!==ti||x.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let L=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ot(C,x){let L=!1;C.__webglInit===void 0&&(C.__webglInit=!0,x.addEventListener("dispose",I));let B=x.source,Y=d.get(B);Y===void 0&&(Y={},d.set(B,Y));let pt=J(x);if(pt!==C.__cacheKey){Y[pt]===void 0&&(Y[pt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,L=!0),Y[pt].usedTimes++;let gt=Y[C.__cacheKey];gt!==void 0&&(Y[C.__cacheKey].usedTimes--,gt.usedTimes===0&&A(x)),C.__cacheKey=pt,C.__webglTexture=Y[pt].texture}return L}function X(C,x,L){return Math.floor(Math.floor(C/L)/x)}function q(C,x,L,B){let pt=C.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,L,B,x.data);else{pt.sort((yt,ft)=>yt.start-ft.start);let gt=0;for(let yt=1;yt<pt.length;yt++){let ft=pt[gt],dt=pt[yt],_t=ft.start+ft.count,It=X(dt.start,x.width,4),Vt=X(ft.start,x.width,4);dt.start<=_t+1&&It===Vt&&X(dt.start+dt.count-1,x.width,4)===It?ft.count=Math.max(ft.count,dt.start+dt.count-ft.start):(++gt,pt[gt]=dt)}pt.length=gt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),G=e.getParameter(i.UNPACK_SKIP_PIXELS),tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let yt=0,ft=pt.length;yt<ft;yt++){let dt=pt[yt],_t=Math.floor(dt.start/4),It=Math.ceil(dt.count/4),Vt=_t%x.width,z=Math.floor(_t/x.width),vt=It,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,Vt,z,vt,at,L,B,x.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,G),e.pixelStorei(i.UNPACK_SKIP_ROWS,tt)}}function lt(C,x,L){let B=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(B=i.TEXTURE_3D);let Y=ot(C,x),pt=x.source;e.bindTexture(B,C.__webglTexture,i.TEXTURE0+L);let gt=n.get(pt);if(pt.version!==gt.__version||Y===!0){if(e.activeTexture(i.TEXTURE0+L),(typeof ImageBitmap!="undefined"&&x.image instanceof ImageBitmap)===!1){let at=oe.getPrimaries(oe.workingColorSpace),Et=x.colorSpace===gi?null:oe.getPrimaries(x.colorSpace),bt=x.colorSpace===gi||at===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let G=m(x.image,!1,s.maxTextureSize);G=kt(x,G);let tt=r.convert(x.format,x.colorSpace),yt=r.convert(x.type),ft=v(x.internalFormat,tt,yt,x.normalized,x.colorSpace,x.isVideoTexture);H(B,x);let dt,_t=x.mipmaps,It=x.isVideoTexture!==!0,Vt=gt.__version===void 0||Y===!0,z=pt.dataReady,vt=E(x,G);if(x.isDepthTexture)ft=b(x.format===Hi,x.type),Vt&&(It?e.texStorage2D(i.TEXTURE_2D,1,ft,G.width,G.height):e.texImage2D(i.TEXTURE_2D,0,ft,G.width,G.height,0,tt,yt,null));else if(x.isDataTexture)if(_t.length>0){It&&Vt&&e.texStorage2D(i.TEXTURE_2D,vt,ft,_t[0].width,_t[0].height);for(let at=0,Et=_t.length;at<Et;at++)dt=_t[at],It?z&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,dt.width,dt.height,tt,yt,dt.data):e.texImage2D(i.TEXTURE_2D,at,ft,dt.width,dt.height,0,tt,yt,dt.data);x.generateMipmaps=!1}else It?(Vt&&e.texStorage2D(i.TEXTURE_2D,vt,ft,G.width,G.height),z&&q(x,G,tt,yt)):e.texImage2D(i.TEXTURE_2D,0,ft,G.width,G.height,0,tt,yt,G.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){It&&Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,ft,_t[0].width,_t[0].height,G.depth);for(let at=0,Et=_t.length;at<Et;at++)if(dt=_t[at],x.format!==gn)if(tt!==null)if(It){if(z)if(x.layerUpdates.size>0){let bt=Yc(dt.width,dt.height,x.format,x.type);for(let ut of x.layerUpdates){let Ht=dt.data.subarray(ut*bt/dt.data.BYTES_PER_ELEMENT,(ut+1)*bt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,ut,dt.width,dt.height,1,tt,Ht)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,dt.width,dt.height,G.depth,tt,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,ft,dt.width,dt.height,G.depth,0,dt.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,dt.width,dt.height,G.depth,tt,yt,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,ft,dt.width,dt.height,G.depth,0,tt,yt,dt.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{It&&Vt&&e.texStorage2D(i.TEXTURE_2D,vt,ft,_t[0].width,_t[0].height);for(let at=0,Et=_t.length;at<Et;at++)dt=_t[at],x.format!==gn?tt!==null?It?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,dt.width,dt.height,tt,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,at,ft,dt.width,dt.height,0,dt.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?z&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,dt.width,dt.height,tt,yt,dt.data):e.texImage2D(i.TEXTURE_2D,at,ft,dt.width,dt.height,0,tt,yt,dt.data)}else if(x.isDataArrayTexture)if(It){if(Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,ft,G.width,G.height,G.depth),z)if(x.layerUpdates.size>0){let at=Yc(G.width,G.height,x.format,x.type);for(let Et of x.layerUpdates){let bt=G.data.subarray(Et*at/G.data.BYTES_PER_ELEMENT,(Et+1)*at/G.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Et,G.width,G.height,1,tt,yt,bt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,tt,yt,G.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ft,G.width,G.height,G.depth,0,tt,yt,G.data);else if(x.isData3DTexture)It?(Vt&&e.texStorage3D(i.TEXTURE_3D,vt,ft,G.width,G.height,G.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,tt,yt,G.data)):e.texImage3D(i.TEXTURE_3D,0,ft,G.width,G.height,G.depth,0,tt,yt,G.data);else if(x.isFramebufferTexture){if(Vt)if(It)e.texStorage2D(i.TEXTURE_2D,vt,ft,G.width,G.height);else{let at=G.width,Et=G.height;for(let bt=0;bt<vt;bt++)e.texImage2D(i.TEXTURE_2D,bt,ft,at,Et,0,tt,yt,null),at>>=1,Et>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let at=i.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),G.parentNode!==at){at.appendChild(G),f.add(x),at.onpaint=Et=>{let bt=Et.changedElements;for(let ut of f)bt.includes(ut.image)&&(ut.needsUpdate=!0)},at.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,G);else{let bt=i.RGBA,ut=i.RGBA,Ht=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,bt,ut,Ht,G)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(It&&Vt){let at=Pt(_t[0]);e.texStorage2D(i.TEXTURE_2D,vt,ft,at.width,at.height)}for(let at=0,Et=_t.length;at<Et;at++)dt=_t[at],It?z&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,tt,yt,dt):e.texImage2D(i.TEXTURE_2D,at,ft,tt,yt,dt);x.generateMipmaps=!1}else if(It){if(Vt){let at=Pt(G);e.texStorage2D(i.TEXTURE_2D,vt,ft,at.width,at.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt,yt,G)}else e.texImage2D(i.TEXTURE_2D,0,ft,tt,yt,G);p(x)&&M(B),gt.__version=pt.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function ct(C,x,L){if(x.image.length!==6)return;let B=ot(C,x),Y=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+L);let pt=n.get(Y);if(Y.version!==pt.__version||B===!0){e.activeTexture(i.TEXTURE0+L);let gt=oe.getPrimaries(oe.workingColorSpace),Q=x.colorSpace===gi?null:oe.getPrimaries(x.colorSpace),G=x.colorSpace===gi||gt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let tt=x.isCompressedTexture||x.image[0].isCompressedTexture,yt=x.image[0]&&x.image[0].isDataTexture,ft=[];for(let ut=0;ut<6;ut++)!tt&&!yt?ft[ut]=m(x.image[ut],!0,s.maxCubemapSize):ft[ut]=yt?x.image[ut].image:x.image[ut],ft[ut]=kt(x,ft[ut]);let dt=ft[0],_t=r.convert(x.format,x.colorSpace),It=r.convert(x.type),Vt=v(x.internalFormat,_t,It,x.normalized,x.colorSpace),z=x.isVideoTexture!==!0,vt=pt.__version===void 0||B===!0,at=Y.dataReady,Et=E(x,dt);H(i.TEXTURE_CUBE_MAP,x);let bt;if(tt){z&&vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,Vt,dt.width,dt.height);for(let ut=0;ut<6;ut++){bt=ft[ut].mipmaps;for(let Ht=0;Ht<bt.length;Ht++){let Ot=bt[Ht];x.format!==gn?_t!==null?z?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht,0,0,Ot.width,Ot.height,_t,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht,Vt,Ot.width,Ot.height,0,Ot.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht,0,0,Ot.width,Ot.height,_t,It,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht,Vt,Ot.width,Ot.height,0,_t,It,Ot.data)}}}else{if(bt=x.mipmaps,z&&vt){bt.length>0&&Et++;let ut=Pt(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,Vt,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(yt){z?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,ft[ut].width,ft[ut].height,_t,It,ft[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Vt,ft[ut].width,ft[ut].height,0,_t,It,ft[ut].data);for(let Ht=0;Ht<bt.length;Ht++){let ye=bt[Ht].image[ut].image;z?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht+1,0,0,ye.width,ye.height,_t,It,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht+1,Vt,ye.width,ye.height,0,_t,It,ye.data)}}else{z?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,_t,It,ft[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Vt,_t,It,ft[ut]);for(let Ht=0;Ht<bt.length;Ht++){let Ot=bt[Ht];z?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht+1,0,0,_t,It,Ot.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht+1,Vt,_t,It,Ot.image[ut])}}}p(x)&&M(i.TEXTURE_CUBE_MAP),pt.__version=Y.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function mt(C,x,L,B,Y,pt){let gt=r.convert(L.format,L.colorSpace),Q=r.convert(L.type),G=v(L.internalFormat,gt,Q,L.normalized,L.colorSpace),tt=n.get(x),yt=n.get(L);if(yt.__renderTarget=x,!tt.__hasExternalTextures){let ft=Math.max(1,x.width>>pt),dt=Math.max(1,x.height>>pt);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?e.texImage3D(Y,pt,G,ft,dt,x.depth,0,gt,Q,null):e.texImage2D(Y,pt,G,ft,dt,0,gt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Dt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,Y,yt.__webglTexture,0,wt(x)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,Y,yt.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(C,x,L){if(i.bindRenderbuffer(i.RENDERBUFFER,C),x.depthBuffer){let B=x.depthTexture,Y=B&&B.isDepthTexture?B.type:null,pt=b(x.stencilBuffer,Y),gt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Dt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(x),pt,x.width,x.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(x),pt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,pt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,C)}else{let B=x.textures;for(let Y=0;Y<B.length;Y++){let pt=B[Y],gt=r.convert(pt.format,pt.colorSpace),Q=r.convert(pt.type),G=v(pt.internalFormat,gt,Q,pt.normalized,pt.colorSpace);Dt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(x),G,x.width,x.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(x),G,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,G,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function jt(C,x,L){let B=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=n.get(x.depthTexture);if(Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),B){if(Y.__webglInit===void 0&&(Y.__webglInit=!0,x.depthTexture.addEventListener("dispose",I)),Y.__webglTexture===void 0){Y.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),H(i.TEXTURE_CUBE_MAP,x.depthTexture);let tt=r.convert(x.depthTexture.format),yt=r.convert(x.depthTexture.type),ft;x.depthTexture.format===Zn?ft=i.DEPTH_COMPONENT24:x.depthTexture.format===Hi&&(ft=i.DEPTH24_STENCIL8);for(let dt=0;dt<6;dt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ft,x.width,x.height,0,tt,yt,null)}}else rt(x.depthTexture,0);let pt=Y.__webglTexture,gt=wt(x),Q=B?i.TEXTURE_CUBE_MAP_POSITIVE_X+L:i.TEXTURE_2D,G=x.depthTexture.format===Hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Zn)Dt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,Q,pt,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,G,Q,pt,0);else if(x.depthTexture.format===Hi)Dt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,Q,pt,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,G,Q,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(C){let x=n.get(C),L=C.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==C.depthTexture){let B=C.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),B){let Y=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,B.removeEventListener("dispose",Y)};B.addEventListener("dispose",Y),x.__depthDisposeCallback=Y}x.__boundDepthTexture=B}if(C.depthTexture&&!x.__autoAllocateDepthBuffer)if(L)for(let B=0;B<6;B++)jt(x.__webglFramebuffer[B],C,B);else{let B=C.texture.mipmaps;B&&B.length>0?jt(x.__webglFramebuffer[0],C,0):jt(x.__webglFramebuffer,C,0)}else if(L){x.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[B]),x.__webglDepthbuffer[B]===void 0)x.__webglDepthbuffer[B]=i.createRenderbuffer(),Tt(x.__webglDepthbuffer[B],C,!1);else{let Y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=x.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,pt)}}else{let B=C.texture.mipmaps;if(B&&B.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Tt(x.__webglDepthbuffer,C,!1);else{let Y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,pt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(C,x,L){let B=n.get(C);x!==void 0&&mt(B.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&$t(C)}function ae(C){let x=C.texture,L=n.get(C),B=n.get(x);C.addEventListener("dispose",_);let Y=C.textures,pt=C.isWebGLCubeRenderTarget===!0,gt=Y.length>1;if(gt||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=x.version,a.memory.textures++),pt){L.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(x.mipmaps&&x.mipmaps.length>0){L.__webglFramebuffer[Q]=[];for(let G=0;G<x.mipmaps.length;G++)L.__webglFramebuffer[Q][G]=i.createFramebuffer()}else L.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){L.__webglFramebuffer=[];for(let Q=0;Q<x.mipmaps.length;Q++)L.__webglFramebuffer[Q]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(gt)for(let Q=0,G=Y.length;Q<G;Q++){let tt=n.get(Y[Q]);tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Dt(C)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let Q=0;Q<Y.length;Q++){let G=Y[Q];L.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[Q]);let tt=r.convert(G.format,G.colorSpace),yt=r.convert(G.type),ft=v(G.internalFormat,tt,yt,G.normalized,G.colorSpace,C.isXRRenderTarget===!0),dt=wt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,ft,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,L.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),Tt(L.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),H(i.TEXTURE_CUBE_MAP,x);for(let Q=0;Q<6;Q++)if(x.mipmaps&&x.mipmaps.length>0)for(let G=0;G<x.mipmaps.length;G++)mt(L.__webglFramebuffer[Q][G],C,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,G);else mt(L.__webglFramebuffer[Q],C,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);p(x)&&M(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(gt){for(let Q=0,G=Y.length;Q<G;Q++){let tt=Y[Q],yt=n.get(tt),ft=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ft=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,yt.__webglTexture),H(ft,tt),mt(L.__webglFramebuffer,C,tt,i.COLOR_ATTACHMENT0+Q,ft,0),p(tt)&&M(ft)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,B.__webglTexture),H(Q,x),x.mipmaps&&x.mipmaps.length>0)for(let G=0;G<x.mipmaps.length;G++)mt(L.__webglFramebuffer[G],C,x,i.COLOR_ATTACHMENT0,Q,G);else mt(L.__webglFramebuffer,C,x,i.COLOR_ATTACHMENT0,Q,0);p(x)&&M(Q),e.unbindTexture()}C.depthBuffer&&$t(C)}function Qt(C){let x=C.textures;for(let L=0,B=x.length;L<B;L++){let Y=x[L];if(p(Y)){let pt=S(C),gt=n.get(Y).__webglTexture;e.bindTexture(pt,gt),M(pt),e.unbindTexture()}}}let it=[],ht=[];function xt(C){if(C.samples>0){if(Dt(C)===!1){let x=C.textures,L=C.width,B=C.height,Y=i.COLOR_BUFFER_BIT,pt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(C),Q=x.length>1;if(Q)for(let tt=0;tt<x.length;tt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer);let G=C.texture.mipmaps;G&&G.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let tt=0;tt<x.length;tt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[tt]);let yt=n.get(x[tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,yt,0)}i.blitFramebuffer(0,0,L,B,0,0,L,B,Y,i.NEAREST),l===!0&&(it.length=0,ht.length=0,it.push(i.COLOR_ATTACHMENT0+tt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(it.push(pt),ht.push(pt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ht)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let tt=0;tt<x.length;tt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[tt]);let yt=n.get(x[tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.TEXTURE_2D,yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let x=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function wt(C){return Math.min(s.maxSamples,C.samples)}function Dt(C){let x=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function O(C){let x=a.render.frame;h.get(C)!==x&&(h.set(C,x),C.update())}function kt(C,x){let L=C.colorSpace,B=C.format,Y=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||L!==vr&&L!==gi&&(oe.getTransfer(L)===ge?(B!==gn||Y!==mn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",L)),x}function Pt(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=k,this.getTextureUnits=D,this.setTextureUnits=V,this.setTexture2D=rt,this.setTexture2DArray=$,this.setTexture3D=nt,this.setTextureCube=st,this.rebindTextures=Bt,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Dt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Yx(i,t){function e(n,s=gi){let r,a=oe.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===Lo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Do)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nc)return i.BYTE;if(n===Fc)return i.SHORT;if(n===Zs)return i.UNSIGNED_SHORT;if(n===Io)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===kc)return i.ALPHA;if(n===zc)return i.RGB;if(n===gn)return i.RGBA;if(n===Zn)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===Uo)return i.RED;if(n===No)return i.RED_INTEGER;if(n===Gi)return i.RG;if(n===Fo)return i.RG_INTEGER;if(n===Oo)return i.RGBA_INTEGER;if(n===$r||n===Yr||n===Zr||n===Jr)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bo||n===ko||n===zo||n===Vo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ho||n===Go||n===Wo||n===Xo||n===qo||n===Kr||n===$o)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ho||n===Go)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xo)return r.COMPRESSED_R11_EAC;if(n===qo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Kr)return r.COMPRESSED_RG11_EAC;if(n===$o)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yo||n===Zo||n===Jo||n===Ko||n===jo||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ko)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===al)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ll||n===cl||n===hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ll)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ul||n===fl||n===jr||n===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:Zx,fragmentShader:Jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new Lr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ph=class extends Fn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,y=typeof XRWebGLBinding!="undefined",m=new dh,p={},M=e.getContextAttributes(),S=null,v=null,b=[],E=[],I=new Ft,_=null,T=null,A=new $e;A.viewport=new xe;let P=new $e;P.viewport=new xe;let U=[A,P],k=new So,D=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let q=b[X];return q===void 0&&(q=new Gs,b[X]=q),q.getTargetRaySpace()},this.getControllerGrip=function(X){let q=b[X];return q===void 0&&(q=new Gs,b[X]=q),q.getGripSpace()},this.getHand=function(X){let q=b[X];return q===void 0&&(q=new Gs,b[X]=q),q.getHandSpace()};function Z(X){let q=E.indexOf(X.inputSource);if(q===-1)return;let lt=b[q];lt!==void 0&&(lt.update(X.inputSource,X.frame,c||a),lt.dispatchEvent({type:X.type,data:X.inputSource}))}function J(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",rt);for(let X=0;X<b.length;X++){let q=E[X];q!==null&&(E[X]=null,b[X].disconnect(q))}D=null,V=null,m.reset();for(let X in p)delete p[X];if(t.setRenderTarget(S),d=null,u=null,f=null,s=null,v=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(I.width,I.height,!1),T!==null){let X=T.camera;X.fov=T.fov,X.zoom=T.zoom,X.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",J),s.addEventListener("inputsourceschange",rt),M.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(I),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,ct=null,mt=null;M.depth&&(mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=M.stencil?Hi:Zn,ct=M.stencil?Js:kn);let Tt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Tt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Ze(u.textureWidth,u.textureHeight,{format:gn,type:mn,depthTexture:new Li(u.textureWidth,u.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let lt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ze(d.framebufferWidth,d.framebufferHeight,{format:gn,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function rt(X){for(let q=0;q<X.removed.length;q++){let lt=X.removed[q],ct=E.indexOf(lt);ct>=0&&(E[ct]=null,b[ct].disconnect(lt))}for(let q=0;q<X.added.length;q++){let lt=X.added[q],ct=E.indexOf(lt);if(ct===-1){for(let Tt=0;Tt<b.length;Tt++)if(Tt>=E.length){E.push(lt),ct=Tt;break}else if(E[Tt]===null){E[Tt]=lt,ct=Tt;break}if(ct===-1)break}let mt=b[ct];mt&&mt.connect(lt)}}let $=new F,nt=new F;function st(X,q,lt){$.setFromMatrixPosition(q.matrixWorld),nt.setFromMatrixPosition(lt.matrixWorld);let ct=$.distanceTo(nt),mt=q.projectionMatrix.elements,Tt=lt.projectionMatrix.elements,jt=mt[14]/(mt[10]-1),$t=mt[14]/(mt[10]+1),Bt=(mt[9]+1)/mt[5],ae=(mt[9]-1)/mt[5],Qt=(mt[8]-1)/mt[0],it=(Tt[8]+1)/Tt[0],ht=jt*Qt,xt=jt*it,wt=ct/(-Qt+it),Dt=wt*-Qt;if(q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Dt),X.translateZ(wt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),mt[10]===-1)X.projectionMatrix.copy(q.projectionMatrix),X.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let O=jt+wt,kt=$t+wt,Pt=ht-Dt,C=xt+(ct-Dt),x=Bt*$t/kt*O,L=ae*$t/kt*O;X.projectionMatrix.makePerspective(Pt,C,x,L,O,kt),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Mt(X,q){q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let q=X.near,lt=X.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(lt=m.depthFar)),k.near=P.near=A.near=q,k.far=P.far=A.far=lt,(D!==k.near||V!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),D=k.near,V=k.far),k.layers.mask=X.layers.mask|6,A.layers.mask=k.layers.mask&-5,P.layers.mask=k.layers.mask&-3;let ct=X.parent,mt=k.cameras;Mt(k,ct);for(let Tt=0;Tt<mt.length;Tt++)Mt(mt[Tt],ct);mt.length===2?st(k,A,P):k.projectionMatrix.copy(A.projectionMatrix),T===null&&X.isPerspectiveCamera&&(T={camera:X,fov:X.fov,zoom:X.zoom}),R(X,k,ct)};function R(X,q,lt){lt===null?X.matrix.copy(q.matrixWorld):(X.matrix.copy(lt.matrixWorld),X.matrix.invert(),X.matrix.multiply(q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(q.projectionMatrix),X.projectionMatrixInverse.copy(q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=zs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(X){return p[X]};let N=null;function H(X,q){if(h=q.getViewerPose(c||a),g=q,h!==null){let lt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let ct=!1;lt.length!==k.cameras.length&&(k.cameras.length=0,ct=!0);for(let $t=0;$t<lt.length;$t++){let Bt=lt[$t],ae=null;if(d!==null)ae=d.getViewport(Bt);else{let it=f.getViewSubImage(u,Bt);ae=it.viewport,$t===0&&(t.setRenderTargetTextures(v,it.colorTexture,it.depthStencilTexture),t.setRenderTarget(v))}let Qt=U[$t];Qt===void 0&&(Qt=new $e,Qt.layers.enable($t),Qt.viewport=new xe,U[$t]=Qt),Qt.matrix.fromArray(Bt.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Bt.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(ae.x,ae.y,ae.width,ae.height),$t===0&&(k.matrix.copy(Qt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ct===!0&&k.cameras.push(Qt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let $t=f.getDepthInformation(lt[0]);$t&&$t.isValid&&$t.texture&&m.init($t,s.renderState)}if(mt&&mt.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let $t=0;$t<lt.length;$t++){let Bt=lt[$t].camera;if(Bt){let ae=p[Bt];ae||(ae=new Pr,p[Bt]=ae);let Qt=f.getCameraImage(Bt);ae.sourceTexture=Qt}}}}for(let lt=0;lt<b.length;lt++){let ct=E[lt],mt=b[lt];ct!==null&&mt!==void 0&&mt.update(ct,q,c||a)}N&&N(X,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let ot=new kf;ot.setAnimationLoop(H),this.setAnimationLoop=function(X){N=X},this.dispose=function(){}}},Kx=new re,Xf=new Jt;Xf.set(-1,0,0,0,1,0,0,0,1);function jx(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Xc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,S,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),S=M.envMap,v=M.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qx(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,b){let E=b.program;n.uniformBlockBinding(v,E)}function c(v,b){let E=s[v.id];E===void 0&&(m(v),E=h(v),s[v.id]=E,v.addEventListener("dispose",M));let I=b.program;n.updateUBOMapping(v,I);let _=t.render.frame;r[v.id]!==_&&(u(v),r[v.id]=_)}function h(v){let b=f();v.__bindingPointIndex=b;let E=i.createBuffer(),I=v.__size,_=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,I,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,E),E}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return Zt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let b=s[v.id],E=v.uniforms,I=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let _=0,T=E.length;_<T;_++){let A=E[_];if(Array.isArray(A))for(let P=0,U=A.length;P<U;P++)d(A[P],_,P,I);else d(A,_,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,b,E,I){if(y(v,b,E,I)===!0){let _=v.__offset,T=v.value;if(Array.isArray(T)){let A=0;for(let P=0;P<T.length;P++){let U=T[P],k=p(U);g(U,v.__data,A),typeof U!="number"&&typeof U!="boolean"&&!U.isMatrix3&&!ArrayBuffer.isView(U)&&(A+=k.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,v.__data)}}function g(v,b,E){typeof v=="number"||typeof v=="boolean"?b[0]=v:v.isMatrix3?(b[0]=v.elements[0],b[1]=v.elements[1],b[2]=v.elements[2],b[3]=0,b[4]=v.elements[3],b[5]=v.elements[4],b[6]=v.elements[5],b[7]=0,b[8]=v.elements[6],b[9]=v.elements[7],b[10]=v.elements[8],b[11]=0):ArrayBuffer.isView(v)?b.set(new v.constructor(v.buffer,v.byteOffset,b.length)):v.toArray(b,E)}function y(v,b,E,I){let _=v.value,T=b+"_"+E;if(I[T]===void 0)return typeof _=="number"||typeof _=="boolean"?I[T]=_:ArrayBuffer.isView(_)?I[T]=_.slice():I[T]=_.clone(),!0;{let A=I[T];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return I[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function m(v){let b=v.uniforms,E=0,I=16;for(let T=0,A=b.length;T<A;T++){let P=Array.isArray(b[T])?b[T]:[b[T]];for(let U=0,k=P.length;U<k;U++){let D=P[U],V=Array.isArray(D.value)?D.value:[D.value];for(let Z=0,J=V.length;Z<J;Z++){let rt=V[Z],$=p(rt),nt=E%I,st=nt%$.boundary,Mt=nt+st;E+=st,Mt!==0&&I-Mt<$.storage&&(E+=I-Mt),D.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=E,E+=$.storage}}}let _=E%I;return _>0&&(E+=I-_),v.__size=E,v.__cache={},this}function p(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",v),b}function M(v){let b=v.target;b.removeEventListener("dispose",M);let E=a.indexOf(b.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function S(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:S}}var t_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ei=null;function e_(){return ei===null&&(ei=new Ii(t_,16,16,Gi,un),ei.name="DFG_LUT",ei.minFilter=Oe,ei.magFilter=Oe,ei.wrapS=qn,ei.wrapT=qn,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}var Ml=class{constructor(t={}){let{canvas:e=hf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=mn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=d,m=new Set([Oo,Fo,No]),p=new Set([mn,kn,Zs,Js,Lo,Do]),M=new Uint32Array(4),S=new Int32Array(4),v=new F,b=null,E=null,I=[],_=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,U=null,k=null,D=null,V=null;this._outputColorSpace=ln;let Z=0,J=0,rt=null,$=-1,nt=null,st=new xe,Mt=new xe,R=null,N=new Lt(0),H=0,ot=e.width,X=e.height,q=1,lt=null,ct=null,mt=new xe(0,0,ot,X),Tt=new xe(0,0,ot,X),jt=!1,$t=new Ws,Bt=!1,ae=!1,Qt=new re,it=new F,ht=new xe,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function Dt(){return rt===null?q:1}let O=n;function kt(w,W){return e.getContext(w,W)}let Pt,C,x,L,B,Y,pt,gt,Q,G,tt,yt,ft,dt,_t,It,Vt,z,vt,at,Et,bt,ut;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",ye,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",Qe,!1),O===null){let W="webgl2";if(O=kt(W,w),O===null)throw kt(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(w){throw e.removeEventListener("webglcontextlost",ye,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Qe,!1),Zt("WebGLRenderer: "+w.message),w}function Ht(){Pt=new l1(O),Pt.init(),Et=new Yx(O,Pt),C=new jg(O,Pt,t,Et),x=new qx(O,Pt),C.reversedDepthBuffer&&u&&x.buffers.depth.setReversed(!0),k=O.createFramebuffer(),D=O.createFramebuffer(),V=O.createFramebuffer(),L=new u1(O),B=new Lx,Y=new $x(O,Pt,x,B,C,Et,L),pt=new o1(A),gt=new d0(O),bt=new Jg(O,gt),Q=new c1(O,gt,L,bt),G=new d1(O,Q,gt,bt,L),z=new f1(O,C,Y),_t=new Qg(B),tt=new Ix(A,pt,Pt,C,bt,_t),yt=new jx(A,B),ft=new Ux,dt=new zx(Pt),Vt=new Zg(A,pt,x,G,g,l),It=new Xx(A,G,C),ut=new Qx(O,L,C,x),vt=new Kg(O,Pt,L),at=new h1(O,Pt,L),L.programs=tt.programs,A.capabilities=C,A.extensions=Pt,A.properties=B,A.renderLists=ft,A.shadowMap=It,A.state=x,A.info=L}y!==mn&&(T=new m1(y,e.width,e.height,o,s,r));let Ot=new ph(A,O);this.xr=Ot,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=Pt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Pt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(ot,X,!1))},this.getSize=function(w){return w.set(ot,X)},this.setSize=function(w,W,et=!0){if(Ot.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=w,X=W,e.width=Math.floor(w*q),e.height=Math.floor(W*q),et===!0&&(e.style.width=w+"px",e.style.height=W+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,w,W)},this.getDrawingBufferSize=function(w){return w.set(ot*q,X*q).floor()},this.setDrawingBufferSize=function(w,W,et){ot=w,X=W,q=et,e.width=Math.floor(w*et),e.height=Math.floor(W*et),this.setViewport(0,0,w,W)},this.setEffects=function(w){if(y===mn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let W=0;W<w.length;W++)if(w[W].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(st)},this.getViewport=function(w){return w.copy(mt)},this.setViewport=function(w,W,et,K){w.isVector4?mt.set(w.x,w.y,w.z,w.w):mt.set(w,W,et,K),x.viewport(st.copy(mt).multiplyScalar(q).round())},this.getScissor=function(w){return w.copy(Tt)},this.setScissor=function(w,W,et,K){w.isVector4?Tt.set(w.x,w.y,w.z,w.w):Tt.set(w,W,et,K),x.scissor(Mt.copy(Tt).multiplyScalar(q).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(w){x.setScissorTest(jt=w)},this.setOpaqueSort=function(w){lt=w},this.setTransparentSort=function(w){ct=w},this.getClearColor=function(w){return w.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(w=!0,W=!0,et=!0){let K=0;if(w){let j=!1;if(rt!==null){let Ct=rt.texture.format;j=m.has(Ct)}if(j){let Ct=rt.texture.type,Nt=p.has(Ct),Rt=Vt.getClearColor(),Gt=Vt.getClearAlpha(),Xt=Rt.r,ee=Rt.g,se=Rt.b;Nt?(M[0]=Xt,M[1]=ee,M[2]=se,M[3]=Gt,O.clearBufferuiv(O.COLOR,0,M)):(S[0]=Xt,S[1]=ee,S[2]=se,S[3]=Gt,O.clearBufferiv(O.COLOR,0,S))}else K|=O.COLOR_BUFFER_BIT}W&&(K|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(K|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&O.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){e.removeEventListener("webglcontextlost",ye,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Qe,!1),Vt.dispose(),ft.dispose(),dt.dispose(),B.dispose(),pt.dispose(),G.dispose(),bt.dispose(),ut.dispose(),tt.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",Hh),Ot.removeEventListener("sessionend",Gh),ji.stop()};function ye(w){w.preventDefault(),Hc("WebGLRenderer: Context Lost."),P=!0}function te(){Hc("WebGLRenderer: Context Restored."),P=!1;let w=L.autoReset,W=It.enabled,et=It.autoUpdate,K=It.needsUpdate,j=It.type;Ht(),L.autoReset=w,It.enabled=W,It.autoUpdate=et,It.needsUpdate=K,It.type=j}function Qe(w){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function De(w){let W=w.target;W.removeEventListener("dispose",De),yi(W)}function yi(w){Ue(w),B.remove(w)}function Ue(w){let W=B.get(w).programs;W!==void 0&&(W.forEach(function(et){tt.releaseProgram(et)}),w.isShaderMaterial&&tt.releaseShaderCache(w))}this.renderBufferDirect=function(w,W,et,K,j,Ct){W===null&&(W=xt);let Nt=j.isMesh&&j.matrixWorld.determinantAffine()<0,Rt=fp(w,W,et,K,j);x.setMaterial(K,Nt);let Gt=et.index,Xt=1;if(K.wireframe===!0){if(Gt=Q.getWireframeAttribute(et),Gt===void 0)return;Xt=2}let ee=et.drawRange,se=et.attributes.position,Wt=ee.start*Xt,me=(ee.start+ee.count)*Xt;Ct!==null&&(Wt=Math.max(Wt,Ct.start*Xt),me=Math.min(me,(Ct.start+Ct.count)*Xt)),Gt!==null?(Wt=Math.max(Wt,0),me=Math.min(me,Gt.count)):se!=null&&(Wt=Math.max(Wt,0),me=Math.min(me,se.count));let ke=me-Wt;if(ke<0||ke===1/0)return;bt.setup(j,K,Rt,et,Gt);let Re,Ee=vt;if(Gt!==null&&(Re=gt.get(Gt),Ee=at,Ee.setIndex(Re)),j.isMesh)K.wireframe===!0?(x.setLineWidth(K.wireframeLinewidth*Dt()),Ee.setMode(O.LINES)):Ee.setMode(O.TRIANGLES);else if(j.isLine){let tn=K.linewidth;tn===void 0&&(tn=1),x.setLineWidth(tn*Dt()),j.isLineSegments?Ee.setMode(O.LINES):j.isLineLoop?Ee.setMode(O.LINE_LOOP):Ee.setMode(O.LINE_STRIP)}else j.isPoints?Ee.setMode(O.POINTS):j.isSprite&&Ee.setMode(O.TRIANGLES);if(j.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let tn=j._multiDrawStarts,Ut=j._multiDrawCounts,an=j._multiDrawCount,he=Gt?gt.get(Gt).bytesPerElement:1,bn=B.get(K).currentProgram.getUniforms();for(let Wn=0;Wn<an;Wn++)bn.setValue(O,"_gl_DrawID",Wn),Ee.render(tn[Wn]/he,Ut[Wn])}else if(j.isInstancedMesh)Ee.renderInstances(Wt,ke,j.count);else if(et.isInstancedBufferGeometry){let tn=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Ut=Math.min(et.instanceCount,tn);Ee.renderInstances(Wt,ke,Ut)}else Ee.render(Wt,ke)};function _s(w,W,et,K){U!==null&&w.isNodeMaterial&&U.setObject(K,w),Bt===!0&&_t.setState(w,et,!1),w.transparent===!0&&w.side===jn&&w.forceSinglePass===!1?(w.side=je,w.needsUpdate=!0,ma(w,W,K),w.side=zi,w.needsUpdate=!0,ma(w,W,K),w.side=jn):ma(w,W,K)}this.compile=function(w,W,et=null){et===null&&(et=w),U!==null&&U.renderStart(w,W,et),E=dt.get(et),E.init(W),_.push(E),et.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),w!==et&&w.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),ae=this.localClippingEnabled,Bt=_t.init(this.clippingPlanes,ae),Bt===!0&&_t.setGlobalState(this.clippingPlanes,W),U!==null&&It.render(E.state.shadowsArray,et,W);let K=new Set;return w.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ct=j.material;if(Ct)if(Array.isArray(Ct))for(let Nt=0;Nt<Ct.length;Nt++){let Rt=Ct[Nt];_s(Rt,et,W,j),K.add(Rt)}else _s(Ct,et,W,j),K.add(Ct)}),E=_.pop(),U!==null&&U.renderEnd(),K},this.compileAsync=function(w,W,et=null){let K=this.compile(w,W,et);return new Promise(j=>{function Ct(){if(K.forEach(function(Nt){let Gt=B.get(Nt).currentProgram;(Gt===void 0||Gt.isReady())&&K.delete(Nt)}),K.size===0){j(w);return}setTimeout(Ct,10)}Pt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Hl=null;function hp(w){Hl&&Hl(w)}function Hh(){ji.stop()}function Gh(){ji.start()}let ji=new kf;ji.setAnimationLoop(hp),typeof self!="undefined"&&ji.setContext(self),this.setAnimationLoop=function(w){Hl=w,Ot.setAnimationLoop(w),w===null?ji.stop():ji.start()},Ot.addEventListener("sessionstart",Hh),Ot.addEventListener("sessionend",Gh),this.render=function(w,W){if(W!==void 0&&W.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(w,W);let et=Ot.enabled===!0&&Ot.isPresenting===!0,K=T!==null&&(rt===null||et)&&T.begin(A,rt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(W),W=Ot.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,W,rt),E=dt.get(w,_.length),E.init(W),E.state.textureUnits=Y.getTextureUnits(),_.push(E),Qt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),$t.setFromProjectionMatrix(Qt,Nn,W.reversedDepth),ae=this.localClippingEnabled,Bt=_t.init(this.clippingPlanes,ae),b=ft.get(w,I.length),b.init(),I.push(b),Ot.enabled===!0&&Ot.isPresenting===!0){let Nt=A.xr.getDepthSensingMesh();Nt!==null&&Gl(Nt,W,-1/0,A.sortObjects)}Gl(w,W,0,A.sortObjects),b.finish(),U!==null&&U.updateLights(E.state.lightsArray),A.sortObjects===!0&&b.sort(lt,ct),wt=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,wt&&Vt.addToRenderList(b,w),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Bt===!0&&_t.beginShadows();let j=E.state.shadowsArray;if(It.render(j,w,W),Bt===!0&&_t.endShadows(),(K&&T.hasRenderPass())===!1){let Nt=b.opaque,Rt=b.transmissive;if(E.setupLights(),W.isArrayCamera){let Gt=W.cameras;if(Rt.length>0)for(let Xt=0,ee=Gt.length;Xt<ee;Xt++){let se=Gt[Xt];Xh(Nt,Rt,w,se)}wt&&Vt.render(w);for(let Xt=0,ee=Gt.length;Xt<ee;Xt++){let se=Gt[Xt];Wh(b,w,se,se.viewport)}}else Rt.length>0&&Xh(Nt,Rt,w,W),wt&&Vt.render(w),Wh(b,w,W)}rt!==null&&J===0&&(Y.updateMultisampleRenderTarget(rt),Y.updateRenderTargetMipmap(rt)),K&&T.end(A),w.isScene===!0&&w.onAfterRender(A,w,W),bt.resetDefaultState(),$=-1,nt=null,_.pop(),_.length>0?(E=_[_.length-1],Y.setTextureUnits(E.state.textureUnits),Bt===!0&&_t.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,I.pop(),I.length>0?b=I[I.length-1]:b=null,U!==null&&U.renderEnd()};function Gl(w,W,et,K){if(w.visible===!1)return;if(w.layers.test(W.layers)){if(w.isGroup)et=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(W);else if(w.isLightProbeGrid)E.pushLightProbeGrid(w);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||w.intersectsFrustum($t)){K&&ht.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Qt);let Nt=G.update(w),Rt=w.material;Rt.visible&&b.push(w,Nt,Rt,et,ht.z,null,W)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||w.intersectsFrustum($t))){let Nt=G.update(w),Rt=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ht.copy(w.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),ht.copy(Nt.boundingSphere.center)),ht.applyMatrix4(w.matrixWorld).applyMatrix4(Qt)),Array.isArray(Rt)){let Gt=Nt.groups;for(let Xt=0,ee=Gt.length;Xt<ee;Xt++){let se=Gt[Xt],Wt=Rt[se.materialIndex];Wt&&Wt.visible&&b.push(w,Nt,Wt,et,ht.z,se,W)}}else Rt.visible&&b.push(w,Nt,Rt,et,ht.z,null,W)}}let Ct=w.children;for(let Nt=0,Rt=Ct.length;Nt<Rt;Nt++)Gl(Ct[Nt],W,et,K)}function Wh(w,W,et,K){let{opaque:j,transmissive:Ct,transparent:Nt}=w;E.setupLightsView(et),Bt===!0&&_t.setGlobalState(A.clippingPlanes,et),K&&x.viewport(st.copy(K)),j.length>0&&pa(j,W,et),Ct.length>0&&pa(Ct,W,et),Nt.length>0&&pa(Nt,W,et),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function Xh(w,W,et,K){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[K.id]===void 0){let Wt=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[K.id]=new Ze(1,1,{generateMipmaps:!0,type:Wt?un:mn,minFilter:ti,samples:Math.max(4,C.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let Ct=E.state.transmissionRenderTarget[K.id],Nt=K.viewport||st;Ct.setSize(Nt.z*A.transmissionResolutionScale,Nt.w*A.transmissionResolutionScale);let Rt=A.getRenderTarget(),Gt=A.getActiveCubeFace(),Xt=A.getActiveMipmapLevel();A.setRenderTarget(Ct),A.getClearColor(N),H=A.getClearAlpha(),H<1&&A.setClearColor(16777215,.5),A.clear(),wt&&Vt.render(et);let ee=A.toneMapping;A.toneMapping=Bn;let se=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),E.setupLightsView(K),Bt===!0&&_t.setGlobalState(A.clippingPlanes,K),pa(w,et,K),Y.updateMultisampleRenderTarget(Ct),Y.updateRenderTargetMipmap(Ct),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let me=0,ke=W.length;me<ke;me++){let Re=W[me],{object:Ee,geometry:tn,material:Ut,group:an}=Re;if(Ut.side===jn&&Ee.layers.test(K.layers)){let he=Ut.side;Ut.side=je,Ut.needsUpdate=!0,qh(Ee,et,K,tn,Ut,an),Ut.side=he,Ut.needsUpdate=!0,Wt=!0}}Wt===!0&&(Y.updateMultisampleRenderTarget(Ct),Y.updateRenderTargetMipmap(Ct))}A.setRenderTarget(Rt,Gt,Xt),A.setClearColor(N,H),se!==void 0&&(K.viewport=se),A.toneMapping=ee}function pa(w,W,et){let K=W.isScene===!0?W.overrideMaterial:null;for(let j=0,Ct=w.length;j<Ct;j++){let Nt=w[j],{object:Rt,geometry:Gt,group:Xt}=Nt,ee=Nt.material;ee.allowOverride===!0&&K!==null&&(ee=K),Rt.layers.test(et.layers)&&qh(Rt,W,et,Gt,ee,Xt)}}function qh(w,W,et,K,j,Ct){U!==null&&j.isNodeMaterial&&U.setObject(w,j),w.onBeforeRender(A,W,et,K,j,Ct),w.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),j.onBeforeRender(A,W,et,K,w,Ct),j.transparent===!0&&j.side===jn&&j.forceSinglePass===!1?(j.side=je,j.needsUpdate=!0,A.renderBufferDirect(et,W,K,j,w,Ct),j.side=zi,j.needsUpdate=!0,A.renderBufferDirect(et,W,K,j,w,Ct),j.side=jn):A.renderBufferDirect(et,W,K,j,w,Ct),w.onAfterRender(A,W,et,K,j,Ct)}function ma(w,W,et){W.isScene!==!0&&(W=xt);let K=B.get(w),j=E.state.lights,Ct=E.state.shadowsArray,Nt=j.state.version,Rt=tt.getParameters(w,j.state,Ct,W,et,E.state.lightProbeGridArray),Gt=tt.getProgramCacheKey(Rt),Xt=K.programs;K.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?W.environment:null,K.fog=W.fog;let ee=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;K.envMap=pt.get(w.envMap||K.environment,ee),K.envMapRotation=K.environment!==null&&w.envMap===null?W.environmentRotation:w.envMapRotation,Xt===void 0&&(w.addEventListener("dispose",De),Xt=new Map,K.programs=Xt);let se=Xt.get(Gt);if(se!==void 0){if(K.currentProgram===se&&K.lightsStateVersion===Nt)return Yh(w,Rt),se}else Rt.uniforms=tt.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,et,Rt),w.onBeforeCompile(Rt,A),se=tt.acquireProgram(Rt,Gt),Xt.set(Gt,se),K.uniforms=Rt.uniforms;let Wt=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Wt.clippingPlanes=_t.uniform),Yh(w,Rt),K.needsLights=pp(w),K.lightsStateVersion=Nt,K.needsLights&&(Wt.ambientLightColor.value=j.state.ambient,Wt.lightProbe.value=j.state.probe,Wt.sunLights.value=j.state.sun,Wt.sunLightShadows.value=j.state.sunShadow,Wt.directionalLights.value=j.state.directional,Wt.directionalLightShadows.value=j.state.directionalShadow,Wt.spotLights.value=j.state.spot,Wt.spotLightShadows.value=j.state.spotShadow,Wt.rectAreaLights.value=j.state.rectArea,Wt.ltc_1.value=j.state.rectAreaLTC1,Wt.ltc_2.value=j.state.rectAreaLTC2,Wt.pointLights.value=j.state.point,Wt.pointLightShadows.value=j.state.pointShadow,Wt.hemisphereLights.value=j.state.hemi,Wt.sunShadowMatrix.value=j.state.sunShadowMatrix,Wt.sunShadowCascade.value=j.state.sunShadowCascade,Wt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Wt.spotLightMatrix.value=j.state.spotLightMatrix,Wt.spotLightMap.value=j.state.spotLightMap,Wt.pointShadowMatrix.value=j.state.pointShadowMatrix),K.lightProbeGrid=E.state.lightProbeGridArray.length>0,K.currentProgram=se,K.uniformsList=null,se}function $h(w){if(w.uniformsList===null){let W=w.currentProgram.getUniforms();w.uniformsList=tr.seqWithValue(W.seq,w.uniforms)}return w.uniformsList}function Yh(w,W){let et=B.get(w);et.outputColorSpace=W.outputColorSpace,et.batching=W.batching,et.batchingColor=W.batchingColor,et.instancing=W.instancing,et.instancingColor=W.instancingColor,et.instancingMorph=W.instancingMorph,et.skinning=W.skinning,et.morphTargets=W.morphTargets,et.morphNormals=W.morphNormals,et.morphColors=W.morphColors,et.morphTargetsCount=W.morphTargetsCount,et.numClippingPlanes=W.numClippingPlanes,et.numIntersection=W.numClipIntersection,et.vertexAlphas=W.vertexAlphas,et.vertexTangents=W.vertexTangents,et.toneMapping=W.toneMapping}function up(w,W){if(w.length===0)return null;if(w.length===1)return w[0].texture!==null?w[0]:null;v.setFromMatrixPosition(W.matrixWorld);for(let et=0,K=w.length;et<K;et++){let j=w[et];if(j.texture!==null&&j.boundingBox.containsPoint(v))return j}return null}function fp(w,W,et,K,j){W.isScene!==!0&&(W=xt),Y.resetTextureUnits();let Ct=W.fog,Nt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?W.environment:null,Rt=rt===null?A.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:oe.workingColorSpace,Gt=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Xt=pt.get(K.envMap||Nt,Gt),ee=K.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,se=!!et.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Wt=!!et.morphAttributes.position,me=!!et.morphAttributes.normal,ke=!!et.morphAttributes.color,Re=Bn;K.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Re=A.toneMapping);let Ee=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,tn=Ee!==void 0?Ee.length:0,Ut=B.get(K),an=E.state.lights;if(Bt===!0&&(ae===!0||w!==nt)){let Ae=w===nt&&K.id===$;_t.setState(K,w,Ae)}let he=!1;K.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==an.state.version||Ut.outputColorSpace!==Rt||j.isBatchedMesh&&Ut.batching===!1||!j.isBatchedMesh&&Ut.batching===!0||j.isBatchedMesh&&Ut.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ut.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ut.instancing===!1||!j.isInstancedMesh&&Ut.instancing===!0||j.isSkinnedMesh&&Ut.skinning===!1||!j.isSkinnedMesh&&Ut.skinning===!0||j.isInstancedMesh&&Ut.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ut.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ut.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ut.instancingMorph===!1&&j.morphTexture!==null||Ut.envMap!==Xt||K.fog===!0&&Ut.fog!==Ct||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==_t.numPlanes||Ut.numIntersection!==_t.numIntersection)||Ut.vertexAlphas!==ee||Ut.vertexTangents!==se||Ut.morphTargets!==Wt||Ut.morphNormals!==me||Ut.morphColors!==ke||Ut.toneMapping!==Re||Ut.morphTargetsCount!==tn||!!Ut.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(he=!0):(he=!0,Ut.__version=K.version);let bn=Ut.currentProgram;he===!0&&(bn=ma(K,W,j),U&&K.isNodeMaterial&&U.onUpdateProgram(K,bn,Ut));let Wn=!1,Mi=!1,vs=!1,we=bn.getUniforms(),Fe=Ut.uniforms;if(x.useProgram(bn.program)&&(Wn=!0,Mi=!0,vs=!0),K.id!==$&&($=K.id,Mi=!0),Ut.needsLights){let Ae=up(E.state.lightProbeGridArray,j);Ut.lightProbeGrid!==Ae&&(Ut.lightProbeGrid=Ae,Mi=!0)}if(Wn||nt!==w){x.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),we.setValue(O,"projectionMatrix",w.projectionMatrix),we.setValue(O,"viewMatrix",w.matrixWorldInverse);let Si=we.map.cameraPosition;Si!==void 0&&Si.setValue(O,it.setFromMatrixPosition(w.matrixWorld)),C.logarithmicDepthBuffer&&we.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&we.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),nt!==w&&(nt=w,Mi=!0,vs=!0)}if(Ut.needsLights&&(an.state.sunShadowMap.length>0&&we.setValue(O,"sunShadowMap",an.state.sunShadowMap,Y),an.state.directionalShadowMap.length>0&&we.setValue(O,"directionalShadowMap",an.state.directionalShadowMap,Y),an.state.spotShadowMap.length>0&&we.setValue(O,"spotShadowMap",an.state.spotShadowMap,Y),an.state.pointShadowMap.length>0&&we.setValue(O,"pointShadowMap",an.state.pointShadowMap,Y)),j.isSkinnedMesh){we.setOptional(O,j,"bindMatrix"),we.setOptional(O,j,"bindMatrixInverse");let Ae=j.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),we.setValue(O,"boneTexture",Ae.boneTexture,Y))}j.isBatchedMesh&&(we.setOptional(O,j,"batchingTexture"),we.setValue(O,"batchingTexture",j._matricesTexture,Y),we.setOptional(O,j,"batchingIdTexture"),we.setValue(O,"batchingIdTexture",j._indirectTexture,Y),we.setOptional(O,j,"batchingColorTexture"),j._colorsTexture!==null&&we.setValue(O,"batchingColorTexture",j._colorsTexture,Y));let bi=et.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&z.update(j,et,bn),(Mi||Ut.receiveShadow!==j.receiveShadow)&&(Ut.receiveShadow=j.receiveShadow,we.setValue(O,"receiveShadow",j.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&W.environment!==null&&(Fe.envMapIntensity.value=W.environmentIntensity),Fe.dfgLUT!==void 0&&(Fe.dfgLUT.value=e_()),Mi){if(we.setValue(O,"toneMappingExposure",A.toneMappingExposure),Ut.needsLights&&dp(Fe,vs),Ct&&K.fog===!0&&yt.refreshFogUniforms(Fe,Ct),yt.refreshMaterialUniforms(Fe,K,q,X,E.state.transmissionRenderTarget[w.id]),Ut.needsLights&&Ut.lightProbeGrid){let Ae=Ut.lightProbeGrid;Fe.probesSH.value=Ae.texture,Fe.probesMin.value.copy(Ae.boundingBox.min),Fe.probesMax.value.copy(Ae.boundingBox.max),Fe.probesResolution.value.copy(Ae.resolution)}tr.upload(O,$h(Ut),Fe,Y)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(tr.upload(O,$h(Ut),Fe,Y),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&we.setValue(O,"center",j.center),we.setValue(O,"modelViewMatrix",j.modelViewMatrix),we.setValue(O,"normalMatrix",j.normalMatrix),we.setValue(O,"modelMatrix",j.matrixWorld),K.uniformsGroups!==void 0){let Ae=K.uniformsGroups;for(let Si=0,ys=Ae.length;Si<ys;Si++){let Jh=Ae[Si];ut.update(Jh,bn),ut.bind(Jh,bn)}}return bn}function dp(w,W){w.ambientLightColor.needsUpdate=W,w.lightProbe.needsUpdate=W,w.sunLights.needsUpdate=W,w.sunLightShadows.needsUpdate=W,w.directionalLights.needsUpdate=W,w.directionalLightShadows.needsUpdate=W,w.pointLights.needsUpdate=W,w.pointLightShadows.needsUpdate=W,w.spotLights.needsUpdate=W,w.spotLightShadows.needsUpdate=W,w.rectAreaLights.needsUpdate=W,w.hemisphereLights.needsUpdate=W}function pp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(w,W,et){let K=B.get(w);K.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),B.get(w.texture).__webglTexture=W,B.get(w.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:et,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,W){let et=B.get(w);et.__webglFramebuffer=W,et.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(w,W=0,et=0){rt=w,Z=W,J=et;let K=null,j=!1,Ct=!1;if(w){let Rt=B.get(w);if(Rt.__useDefaultFramebuffer!==void 0){x.bindFramebuffer(O.FRAMEBUFFER,Rt.__webglFramebuffer),st.copy(w.viewport),Mt.copy(w.scissor),R=w.scissorTest,x.viewport(st),x.scissor(Mt),x.setScissorTest(R),$=-1;return}else if(Rt.__webglFramebuffer===void 0)Y.setupRenderTarget(w);else if(Rt.__hasExternalTextures)Y.rebindTextures(w,B.get(w.texture).__webglTexture,B.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ee=w.depthTexture;if(Rt.__boundDepthTexture!==ee){if(ee!==null&&B.has(ee)&&(w.width!==ee.image.width||w.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(w)}}let Gt=w.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Ct=!0);let Xt=B.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xt[W])?K=Xt[W][et]:K=Xt[W],j=!0):w.samples>0&&Y.useMultisampledRTT(w)===!1?K=B.get(w).__webglMultisampledFramebuffer:Array.isArray(Xt)?K=Xt[et]:K=Xt,st.copy(w.viewport),Mt.copy(w.scissor),R=w.scissorTest}else st.copy(mt).multiplyScalar(q).floor(),Mt.copy(Tt).multiplyScalar(q).floor(),R=jt;if(et!==0&&(K=k),x.bindFramebuffer(O.FRAMEBUFFER,K)&&x.drawBuffers(w,K),x.viewport(st),x.scissor(Mt),x.setScissorTest(R),j){let Rt=B.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+W,Rt.__webglTexture,et)}else if(Ct){let Rt=W;for(let Gt=0;Gt<w.textures.length;Gt++){let Xt=B.get(w.textures[Gt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Gt,Xt.__webglTexture,et,Rt)}}else if(w!==null&&et!==0){let Rt=B.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Rt.__webglTexture,et)}$=-1};function Zh(w){let W=B.get(w);return(W.__readFormat!==w.format||W.__readType!==w.type)&&(W.__readFormat=w.format,W.__readType=w.type,W.__formatReadable=C.textureFormatReadable(w.format),W.__typeReadable=C.textureTypeReadable(w.type)),W}this.readRenderTargetPixels=function(w,W,et,K,j,Ct,Nt,Rt=0){if(!(w&&w.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=B.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(Gt=Gt[Nt]),Gt){x.bindFramebuffer(O.FRAMEBUFFER,Gt);try{let Xt=w.textures[Rt],ee=Xt.format,se=Xt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Rt);let Wt=Zh(Xt);if(Wt.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=w.width-K&&et>=0&&et<=w.height-j&&O.readPixels(W,et,K,j,Et.convert(ee),Et.convert(se),Ct)}finally{let Xt=rt!==null?B.get(rt).__webglFramebuffer:null;x.bindFramebuffer(O.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(w,W,et,K,j,Ct,Nt,Rt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=B.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(Gt=Gt[Nt]),Gt)if(W>=0&&W<=w.width-K&&et>=0&&et<=w.height-j){x.bindFramebuffer(O.FRAMEBUFFER,Gt);let Xt=w.textures[Rt],ee=Xt.format,se=Xt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Rt);let Wt=Zh(Xt);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,me),O.bufferData(O.PIXEL_PACK_BUFFER,Ct.byteLength,O.STREAM_READ),O.readPixels(W,et,K,j,Et.convert(ee),Et.convert(se),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let ke=rt!==null?B.get(rt).__webglFramebuffer:null;x.bindFramebuffer(O.FRAMEBUFFER,ke);let Re=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ff(O,Re,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,me),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ct),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(me),O.deleteSync(Re),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,W=null,et=0){let K=Math.pow(2,-et),j=Math.floor(w.image.width*K),Ct=Math.floor(w.image.height*K),Nt=W!==null?W.x:0,Rt=W!==null?W.y:0;Y.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,et,0,0,Nt,Rt,j,Ct),x.unbindTexture()},this.copyTextureToTexture=function(w,W,et=null,K=null,j=0,Ct=0){let Nt,Rt,Gt,Xt,ee,se,Wt,me,ke,Re=w.isCompressedTexture?w.mipmaps[Ct]:w.image;if(et!==null)Nt=et.max.x-et.min.x,Rt=et.max.y-et.min.y,Gt=et.isBox3?et.max.z-et.min.z:1,Xt=et.min.x,ee=et.min.y,se=et.isBox3?et.min.z:0;else{let Fe=Math.pow(2,-j);Nt=Math.floor(Re.width*Fe),Rt=Math.floor(Re.height*Fe),w.isDataArrayTexture?Gt=Re.depth:w.isData3DTexture?Gt=Math.floor(Re.depth*Fe):Gt=1,Xt=0,ee=0,se=0}K!==null?(Wt=K.x,me=K.y,ke=K.z):(Wt=0,me=0,ke=0);let Ee=Et.convert(W.format),tn=Et.convert(W.type),Ut;W.isData3DTexture?(Y.setTexture3D(W,0),Ut=O.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Y.setTexture2DArray(W,0),Ut=O.TEXTURE_2D_ARRAY):(Y.setTexture2D(W,0),Ut=O.TEXTURE_2D),x.activeTexture(O.TEXTURE0),x.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,W.flipY),x.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),x.pixelStorei(O.UNPACK_ALIGNMENT,W.unpackAlignment);let an=x.getParameter(O.UNPACK_ROW_LENGTH),he=x.getParameter(O.UNPACK_IMAGE_HEIGHT),bn=x.getParameter(O.UNPACK_SKIP_PIXELS),Wn=x.getParameter(O.UNPACK_SKIP_ROWS),Mi=x.getParameter(O.UNPACK_SKIP_IMAGES);x.pixelStorei(O.UNPACK_ROW_LENGTH,Re.width),x.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Re.height),x.pixelStorei(O.UNPACK_SKIP_PIXELS,Xt),x.pixelStorei(O.UNPACK_SKIP_ROWS,ee),x.pixelStorei(O.UNPACK_SKIP_IMAGES,se);let vs=w.isDataArrayTexture||w.isData3DTexture,we=W.isDataArrayTexture||W.isData3DTexture;if(w.isDepthTexture){let Fe=B.get(w),bi=B.get(W),Ae=B.get(Fe.__renderTarget),Si=B.get(bi.__renderTarget);x.bindFramebuffer(O.READ_FRAMEBUFFER,Ae.__webglFramebuffer),x.bindFramebuffer(O.DRAW_FRAMEBUFFER,Si.__webglFramebuffer);for(let ys=0;ys<Gt;ys++)vs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,B.get(w).__webglTexture,j,se+ys),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,B.get(W).__webglTexture,Ct,ke+ys)),O.blitFramebuffer(Xt,ee,Nt,Rt,Wt,me,Nt,Rt,O.DEPTH_BUFFER_BIT,O.NEAREST);x.bindFramebuffer(O.READ_FRAMEBUFFER,null),x.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(j!==0||w.isRenderTargetTexture||B.has(w)){let Fe=B.get(w),bi=B.get(W);x.bindFramebuffer(O.READ_FRAMEBUFFER,D),x.bindFramebuffer(O.DRAW_FRAMEBUFFER,V);for(let Ae=0;Ae<Gt;Ae++)vs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fe.__webglTexture,j,se+Ae):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Fe.__webglTexture,j),we?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,bi.__webglTexture,Ct,ke+Ae):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,bi.__webglTexture,Ct),j!==0?O.blitFramebuffer(Xt,ee,Nt,Rt,Wt,me,Nt,Rt,O.COLOR_BUFFER_BIT,O.NEAREST):we?O.copyTexSubImage3D(Ut,Ct,Wt,me,ke+Ae,Xt,ee,Nt,Rt):O.copyTexSubImage2D(Ut,Ct,Wt,me,Xt,ee,Nt,Rt);x.bindFramebuffer(O.READ_FRAMEBUFFER,null),x.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else we?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Ut,Ct,Wt,me,ke,Nt,Rt,Gt,Ee,tn,Re.data):W.isCompressedArrayTexture?O.compressedTexSubImage3D(Ut,Ct,Wt,me,ke,Nt,Rt,Gt,Ee,Re.data):O.texSubImage3D(Ut,Ct,Wt,me,ke,Nt,Rt,Gt,Ee,tn,Re):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ct,Wt,me,Nt,Rt,Ee,tn,Re.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ct,Wt,me,Re.width,Re.height,Ee,Re.data):O.texSubImage2D(O.TEXTURE_2D,Ct,Wt,me,Nt,Rt,Ee,tn,Re);x.pixelStorei(O.UNPACK_ROW_LENGTH,an),x.pixelStorei(O.UNPACK_IMAGE_HEIGHT,he),x.pixelStorei(O.UNPACK_SKIP_PIXELS,bn),x.pixelStorei(O.UNPACK_SKIP_ROWS,Wn),x.pixelStorei(O.UNPACK_SKIP_IMAGES,Mi),Ct===0&&W.generateMipmaps&&O.generateMipmap(Ut),x.unbindTexture()},this.initRenderTarget=function(w){B.get(w).__webglFramebuffer===void 0&&Y.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Y.setTextureCube(w,0):w.isData3DTexture?Y.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Y.setTexture2DArray(w,0):Y.setTexture2D(w,0),x.unbindTexture()},this.resetState=function(){Z=0,J=0,rt=null,x.reset(),bt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var qf={type:"change"},gh={type:"start"},Yf={type:"end"},wl=new fi,$f=new cn,n_=Math.cos(70*ta.DEG2RAD),We=new F,xn=2*Math.PI,be={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},mh=1e-6,El=class extends Hr{constructor(t,e=null){super(t,e),this.state=be.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Bi.ROTATE,MIDDLE:Bi.DOLLY,RIGHT:Bi.PAN},this.touches={ONE:ki.ROTATE,TWO:ki.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new hn,this._lastTargetPosition=new F,this._quat=new hn().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qs,this._sphericalDelta=new qs,this._scale=1,this._panOffset=new F,this._rotateStart=new Ft,this._rotateEnd=new Ft,this._rotateDelta=new Ft,this._panStart=new Ft,this._panEnd=new Ft,this._panDelta=new Ft,this._dollyStart=new Ft,this._dollyEnd=new Ft,this._dollyDelta=new Ft,this._dollyDirection=new F,this._mouse=new Ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=s_.bind(this),this._onPointerDown=i_.bind(this),this._onPointerUp=r_.bind(this),this._onContextMenu=f_.bind(this),this._onMouseWheel=l_.bind(this),this._onKeyDown=c_.bind(this),this._onTouchStart=h_.bind(this),this._onTouchMove=u_.bind(this),this._onMouseDown=a_.bind(this),this._onMouseMove=o_.bind(this),this._interceptControlDown=d_.bind(this),this._interceptControlUp=p_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=be.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(qf),this.update(),this.state=be.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;We.copy(e).sub(this.target),We.applyQuaternion(this._quat),this._spherical.setFromVector3(We),this.autoRotate&&this.state===be.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=xn:n>Math.PI&&(n-=xn),s<-Math.PI?s+=xn:s>Math.PI&&(s-=xn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(We.setFromSpherical(this._spherical),We.applyQuaternion(this._quatInverse),e.copy(this.target).add(We),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=We.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=We.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(wl.origin.copy(this.object.position),wl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(wl.direction))<n_?this.object.lookAt(this.target):($f.setFromNormalAndCoplanarPoint(this.object.up,this.target),wl.intersectPlane($f,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>mh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>mh||this._lastTargetPosition.distanceToSquared(this.target)>mh?(this.dispatchEvent(qf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?xn/60*this.autoRotateSpeed*t:xn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){We.setFromMatrixColumn(e,0),We.multiplyScalar(-t),this._panOffset.add(We)}_panUp(t,e){this.screenSpacePanning===!0?We.setFromMatrixColumn(e,1):(We.setFromMatrixColumn(e,0),We.crossVectors(this.object.up,We)),We.multiplyScalar(t),this._panOffset.add(We)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;We.copy(s).sub(this.target);let r=We.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function i_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function s_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function r_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Yf),this.state=be.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function a_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Bi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=be.DOLLY;break;case Bi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=be.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=be.ROTATE}break;case Bi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=be.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=be.PAN}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(gh)}function o_(i){switch(this.state){case be.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case be.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case be.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function l_(i){this.enabled===!1||this.enableZoom===!1||this.state!==be.NONE||(i.preventDefault(),this.dispatchEvent(gh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Yf))}function c_(i){this.enabled!==!1&&this._handleKeyDown(i)}function h_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ki.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=be.TOUCH_ROTATE;break;case ki.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=be.TOUCH_PAN;break;default:this.state=be.NONE}break;case 2:switch(this.touches.TWO){case ki.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=be.TOUCH_DOLLY_PAN;break;case ki.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=be.TOUCH_DOLLY_ROTATE;break;default:this.state=be.NONE}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(gh)}function u_(i){switch(this._trackPointer(i),this.state){case be.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case be.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case be.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case be.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=be.NONE}}function f_(i){this.enabled!==!1&&i.preventDefault()}function d_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function p_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var An=Uint8Array,nr=Uint16Array,m_=Int32Array,Zf=new An([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Jf=new An([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),g_=new An([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Kf=function(i,t){for(var e=new nr(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new m_(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},jf=Kf(Zf,2),Qf=jf.b,x_=jf.r;Qf[28]=258,x_[258]=28;var td=Kf(Jf,0),__=td.b,pb=td.r,vh=new nr(32768);for(pe=0;pe<32768;++pe)_i=(pe&43690)>>1|(pe&21845)<<1,_i=(_i&52428)>>2|(_i&13107)<<2,_i=(_i&61680)>>4|(_i&3855)<<4,vh[pe]=((_i&65280)>>8|(_i&255)<<8)>>1;var _i,pe,sa=(function(i,t,e){for(var n=i.length,s=0,r=new nr(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new nr(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new nr(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=t-i[s],f=a[i[s]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)o[vh[f]>>l]=c}else for(o=new nr(n),s=0;s<n;++s)i[s]&&(o[s]=vh[a[i[s]-1]++]>>15-i[s]);return o}),ra=new An(288);for(pe=0;pe<144;++pe)ra[pe]=8;var pe;for(pe=144;pe<256;++pe)ra[pe]=9;var pe;for(pe=256;pe<280;++pe)ra[pe]=7;var pe;for(pe=280;pe<288;++pe)ra[pe]=8;var pe,ed=new An(32);for(pe=0;pe<32;++pe)ed[pe]=5;var pe;var v_=sa(ra,9,1);var y_=sa(ed,5,1),xh=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},zn=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},_h=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},M_=function(i){return(i+7)/8|0},b_=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new An(i.subarray(t,e))};var S_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Vn=function(i,t,e){var n=new Error(t||S_[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Vn),!e)throw n;return n},w_=function(i,t,e,n){var s=i.length,r=n?n.length:0,a=s*8,o=!e,l=t.i,c=o||l!=2,h=t.f||0,f=t.p||0,u=t.b||0,d=t.l,g=t.d,y=t.m,m=t.n;if(!s||h&&!d)return o?new An(0):e.subarray(0,t.b||0);o&&(e=new An(s*3));var p=function(mt){var Tt=e.length;if(mt>Tt){var jt=new An(Math.max(Tt*2,mt));jt.set(e),e=jt}};do{if(!d){h=zn(i,f,1);var M=zn(i,f+1,3);if(f+=3,M)if(M==1)d=v_,g=y_,y=9,m=5;else if(M==2){var E=zn(i,f,31)+257,I=zn(i,f+10,15)+4,_=E+zn(i,f+5,31)+1;f+=14;for(var T=new An(_),A=new An(19),P=0;P<I;++P)A[g_[P]]=zn(i,f+P*3,7);f+=I*3;for(var U=xh(A),k=(1<<U)-1,D=sa(A,U,1),P=0;P<_;){var V=D[zn(i,f,k)];f+=V&15;var S=V>>4;if(S<16)T[P++]=S;else{var Z=0,J=0;for(S==16?(J=3+zn(i,f,3),f+=2,Z=T[P-1]):S==17?(J=3+zn(i,f,7),f+=3):S==18&&(J=11+zn(i,f,127),f+=7);J--;)T[P++]=Z}}var rt=T.subarray(0,E),$=T.subarray(E);y=xh(rt),m=xh($),d=sa(rt,y,1),g=sa($,m,1)}else Vn(1);else{var S=M_(f)+4,v=i[S-4]|i[S-3]<<8,b=S+v;if(b>s){l&&Vn(0);break}c&&p(u+v),e.set(i.subarray(S,Math.min(b,S+e.length-u)),u),t.b=u+=v,t.p=f=b*8,t.f=h;continue}if(f>a){l&&Vn(0);break}}c&&p(u+131072);for(var nt=(1<<y)-1,st=(1<<m)-1,Mt=f;;Mt=f){var Z=d[_h(i,f)&nt],R=Z>>4;if(f+=Z&15,f>a){l&&Vn(0);break}if(Z||Vn(2),R<256)e[u++]=R;else if(R==256){Mt=f,d=null;break}else{var N=R-254;if(R>264){var P=R-257,H=Zf[P];N=zn(i,f,(1<<H)-1)+Qf[P],f+=H}var ot=g[_h(i,f)&st],X=ot>>4;ot||Vn(3),f+=ot&15;var $=__[X];if(X>3){var H=Jf[X];$+=_h(i,f)&(1<<H)-1,f+=H}if(f>a){l&&Vn(0);break}c&&p(u+131072);var q=u+N;if(u<$){var lt=r-$,ct=Math.min($,q);for(lt+u<0&&Vn(3);u<ct;++u)e[u]=n[lt+u]}for(;u<q;++u)e[u]=e[u-$]}}t.l=d,t.p=Mt,t.b=u,t.f=h,d&&(h=1,t.m=y,t.d=g,t.n=m)}while(!h&&(c||u<e.length));return u!=e.length&&o?b_(e,0,u):e.subarray(0,u)};var E_=new An(0);var T_=function(i,t){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&Vn(6,"invalid zlib data"),(i[1]>>5&1)==+!t&&Vn(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function nd(i,t){return w_(i.subarray(T_(i,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var A_=typeof TextDecoder!="undefined"&&new TextDecoder,R_=0;try{A_.decode(E_,{stream:!0}),R_=1}catch{}var Ie={far:[-1300,-925,1800,1700],near:[-310,-125,460,230],shore:[-352,-111,512,256],quay:[-256,72.14,-256,75.5,-250.5,75.5,-249.5,71.5,-247.5,70.5,-247,69,-247,69,-244.5,69.5,-243.5,68.5,-238,61,-237,62.5,-233.5,60.5,-228.5,56,-231.5,60,-227.5,59,-228.5,56,-220.5,56,-220.5,53,-217,53,-218,56,-217,56,-207.8,41.87,-202,48.5,-202,47,-197.98,38.47,-196,46,-190.5,44,-186,43,-190,45.5,-185.5,45,-172.5,44,-183.5,45.5,-172.5,45.5,-152.5,39,-157.5,42.5,-152.5,40,-149,37,-148,38.5,-142.5,35.5,-143.83,27.87,-140.5,35.5,-137,32,-127.71,15.74,-134,29.5,-119.5,19.5,-113,14.5,-112.5,16,-109.5,15,-100,12.5,-109,17.5,-98.5,16,-87.07,3.02,-91,12.5,-61,2.5,-47.5,-4.5,-50.5,-.5,-46.5,-3,-47.5,-4.5,-43,-7.5,-43.5,-9,-43.5,-9,-42,-10,-43,-11,-41,-12.5,-39.5,-10,-34.5,-13,-37.05,-21.47,-31,-16,-29,-20.5,-23.5,-25.5,-24.5,-23,-22.5,-24.5,-18,-30,-21,-26,-17,-29,-18.27,-39.54,-15.5,-31.5,-6.5,-40,-6.5,-40,-5,-38,-1.5,-40.5,5.5,-35.5,3.5,-33,5,-33.5,5.5,-35.5,7.5,-35.5,7,-36.5,1,-42,5.5,-43.5,5.5,-45.5,10.5,-46,10.5,-43.5,15.5,-43.5,21,-44,20.5,-42,22.5,-41.5,46.98,-28.4,24,-38.5,47,-18,60.27,-23.14,55.5,-17,63,-12,63,-8.5,60.5,-10,60,-9,63,-8.5,64,-7.5,65,-8,68,12.5,65.5,6,65.5,9.5,65.5,6,68,12.5,71,14,68,.5,72,15.07,72,-12.46,63,-12,69.44,-16.31,67.91,-18,50.5,-21.5,53,-28.84,50.69,-29.25,50.5,-21.5,49.13,-29.13,46.98,-28.4,26,-41,33.61,-42.48,32.49,-45.24,24,-43.5,27.7,-50.31,25.53,-51.1,23,-43.5,21.77,-51.71,21,-44,3.24,-52.91,10.5,-46,11.25,-53.71,.02,-50.98,5.5,-45.5,1.19,-51.94,5.5,-45.5,.02,-50.98,-1.16,-49.45,1,-42,-2.83,-48.74,-4.17,-47.77,-6.5,-40,-6.99,-47.73,-8.5,-47.49,-6.5,-40,-11.24,-46.13,-18.27,-39.54,-16.5,-32,-19.73,-39.04,-21.66,-37.78,-23.5,-25.5,-26.92,-32.99,-30.08,-29.58,-29,-20.5,-34.49,-25.98,-35.76,-24.28,-41,-12.5,-42.17,-20.16,-45.02,-19.13,-43,-11,-49.28,-15.53,-50.35,-13.46,-43,-11,-50.35,-13.46,-50.78,-11.63,-51.5,-2.5,-64.05,-4.65,-61,2.5,-92,9,-89.05,1.83,-90.54,1.39,-92,9,-92.09,1.25,-94.38,1.62,-100,12.5,-105.03,6.6,-106.27,7.96,-113,14.5,-121.69,8.73,-119,16,-120,16.5,-124.13,9.94,-125.85,11.42,-120,16.5,-127.07,13.33,-127.71,15.74,-135,28.5,-137.84,21.29,-139.78,22.4,-135,28.5,-141.33,24.02,-143.21,27.25,-142.5,35.5,-147.5,29.4,-149,37,-149,37,-149.92,29.3,-152.15,29.92,-152.5,39,-156.97,32.67,-158.78,34.48,-172.5,44,-175.47,36.84,-177.07,37.75,-183.5,43,-179.85,36.17,-181.99,35.4,-186,43,-187.55,35.41,-189.86,36.29,-190.5,44,-192.41,36.49,-197.98,38.47,-202,47,-206.16,40.46,-207.8,41.87,-213,51,-215.61,43.7,-218.83,45.25,-220.5,53,-224.81,46.56,-226.61,48.25,-228.5,56,-231.51,48.86,-233.81,50.37,-234.5,58.5,-238.51,51.87,-240.57,53.69,-250.04,60.85,-243.5,65,-248.63,59.19,-243.5,65,-250.04,60.85,-250.73,62.21,-256,72.14,-256.18,67.57,-256.8,68.91,-256,72.14,-256.8,68.91,-257.99,73.51,-256,72.14,-250.5,75.5,-249.5,71.5,-247,69,-243.5,68.5,-243.5,65,-238,61,-233.5,60.5,-234.5,58.5,-231.5,60,-228.5,56,-232.5,58,-218,56,-217,53,-218.5,53,-190,45.5,-186,43,-190.5,44,-183.5,45.5,-172.5,44,-183.5,43,-158.78,34.48,-157.5,42.5,-152.5,39,-143.21,27.25,-137,32,-135,28.5,-127.71,15.74,-119.5,19.5,-120,16.5,-109,17.5,-100,12.5,-109.5,15,-52.81,-10.13,-51.5,-2.5,-47.5,-4.5,-50.5,-.5,-47.5,-4.5,-51.5,-2.5,-50.78,-11.63,-43.5,-9,-43,-11,-41,-12.5,-34.5,-13,-34.5,-14,-24.5,-23,-23.5,-25.5,-26,-23,-21,-26,-18,-30,-22,-27,7.5,-35.5,5.5,-35.5,5,-33.5,10.5,-46,15.5,-43.5,16,-44.5,21,-44,22.5,-41.5,23,-43.5,46.98,-28.4,47,-18,50.5,-21.5,60.5,-10,63,-8.5,63,-9.5,65.5,6,71,14,68,.5,66.5,-7,72,-12.46,70.58,-13.59,63,-12,67.91,-18,60.27,-23.14,49.13,-29.13,50.5,-21.5,50.69,-29.25,24,-43.5,32.49,-45.24,29.54,-48.92,16,-44.5,21.77,-51.71,15.14,-52.2,1.19,-51.94,5.5,-45.5,3.24,-52.91,-6.5,-40,-8.5,-47.49,-11.24,-46.13,-16.5,-32,-21.66,-37.78,-24.39,-34.36,-26,-23,-30.08,-29.58,-34.49,-25.98,-43,-11,-45.02,-19.13,-48.25,-16.7,-92,9,-90.54,1.39,-92.09,1.25,-105.03,6.6,-100,12.5,-103.78,5.74,-124.13,9.94,-119,16,-121.69,8.73,-120,16.5,-125.85,11.42,-127.07,13.33,-135,28.5,-139.78,22.4,-141.33,24.02,-149,37,-152.15,29.92,-156.97,32.67,-177.81,37.75,-172.5,44,-177.07,37.75,-186,43,-181.99,35.4,-187.55,35.41,-202,47,-204.03,39.52,-206.16,40.46,-224.81,46.56,-220.5,53,-222.75,45.58,-231.51,48.86,-228.5,56,-229.27,48.29,-238.51,51.87,-234.5,58.5,-237.12,51.21,-248.63,59.19,-243.5,65,-242.56,54.73,-256.18,67.57,-256,72.14,-249.5,71.5,-252.38,63.42,-249.5,71.5,-247,69,-233.81,50.37,-232.5,58,-228.5,56,-218.83,45.25,-217,53,-213,51,-156.97,32.67,-152.5,39,-149,37,-143.83,27.87,-137,32,-143.21,27.25,-106.27,7.96,-109.5,15,-100,12.5,-50.78,-11.63,-47.5,-4.5,-43.5,-9,-31,-16,-37.05,-21.47,-34.5,-14,-30.08,-29.58,-26,-23,-23.5,-25.5,-24.39,-34.36,-18,-30,-16.5,-32,3.5,-33,5.5,-35.5,-1.5,-40.5,21.77,-51.71,16,-44.5,21,-44,25.53,-51.1,23,-43.5,24,-43.5,24,-38.5,33.71,-40.23,26,-41,63,-9.5,63,-8.5,65,-8,72,15.07,68,.5,71,14,53,-28.84,50.5,-21.5,54.42,-28.19,24,-43.5,29.54,-48.92,27.7,-50.31,10.5,-46,3.24,-52.91,5.5,-45.5,-6.99,-47.73,-6.5,-40,-4.73,-47.54,-22,-27,-24.39,-34.36,-26.92,-32.99,-43,-11,-48.25,-16.7,-49.28,-15.53,-92,9,-94.38,1.62,-103.78,5.74,-121.69,8.73,-113,14.5,-113.35,6.76,-140.5,35.5,-143.83,27.87,-142.5,35.5,-157.5,42.5,-158.78,34.48,-159.69,34.93,-190.5,44,-189.86,36.29,-192.41,36.49,-222.75,45.58,-220.5,53,-218.83,45.25,-234.5,58.5,-233.81,50.37,-237.12,51.21,-256.18,67.57,-249.5,71.5,-252.38,63.42,-250.73,62.21,-247,69,-243.5,65,-217,53,-218.83,45.25,-218.5,53,-157.5,42.5,-159.69,34.93,-172.5,44,-145.51,28.36,-142.5,35.5,-143.83,27.87,-103.78,5.74,-100,12.5,-92,9,-64.05,-4.65,-51.5,-2.5,-55.11,-9.36,-34.49,-25.98,-29,-20.5,-26,-23,-1.5,-40.5,5.5,-35.5,1,-42,21.77,-51.71,23,-43.5,25.53,-51.1,55.5,-17,60.27,-23.14,50.5,-21.5,63,-12,63,-9.5,65,-8,68,.5,72,-12.46,66.5,-7,54.42,-28.19,50.5,-21.5,60.27,-23.14,32.49,-45.24,24,-43.5,26,-41,-2.83,-48.74,1,-42,-1.16,-49.45,-19.73,-39.04,-16.5,-32,-18.27,-39.54,-42.17,-20.16,-41,-12.5,-39.32,-20.06,-113.35,6.76,-113,14.5,-108.14,7.37,-137.84,21.29,-135,28.5,-134.97,20.75,-149.92,29.3,-149,37,-147.5,29.4,-202,47,-197.98,38.47,-204.03,39.52,-228.5,56,-226.61,48.25,-229.27,48.29,-247,69,-250.73,62.21,-252.38,63.42,-242.56,54.73,-238,61,-240.57,53.69,-202,48.5,-207.8,41.87,-213,51,-174.02,36.4,-172.5,44,-159.69,34.93,-87.07,3.02,-61,2.5,-64.05,-4.65,-45.02,-19.13,-43,-11,-41,-12.5,-26.92,-32.99,-23.5,-25.5,-22,-27,-4.17,-47.77,-1.5,-40.5,1,-42,70.58,-13.59,65,-8,66.5,-7,-1.5,-40.5,-4.73,-47.54,-6.5,-40,-47.5,-4.5,-50.78,-11.63,-52.81,-10.13,-189.86,36.29,-190.5,44,-186,43,-238,61,-242.56,54.73,-243.5,65,-175.47,36.84,-172.5,44,-174.02,36.4,-91,12.5,-87.07,3.02,-92,9,-24.39,-34.36,-22,-27,-18,-30,-1.16,-49.45,1,-42,5.5,-45.5,65,-8,70.58,-13.59,63,-12,-213,51,-207.8,41.87,-215.61,43.7,-240.57,53.69,-238,61,-234.5,58.5,-172.5,44,-177.81,37.75,-183.5,43,-15.5,-31.5,-18.27,-39.54,-16.5,-32,69.44,-16.31,63,-12,70.58,-13.59,-197.98,38.47,-202,47,-196,46,-233.81,50.37,-234.5,58.5,-232.5,58,24,-38.5,46.98,-28.4,33.71,-40.23,-226.61,48.25,-228.5,56,-220.5,53,33.61,-42.48,26,-41,33.71,-40.23,-218.83,45.25,-220.5,53,-218.5,53,16,-44.5,15.14,-52.2,10.5,-46,-181.99,35.4,-186,43,-183.5,43,13.46,-53.16,10.5,-46,15.14,-52.2,-179.85,36.17,-183.5,43,-177.81,37.75,11.25,-53.71,10.5,-46,13.46,-53.16,-147.5,29.4,-142.5,35.5,-145.51,28.36,-4.73,-47.54,-1.5,-40.5,-4.17,-47.77,-134,29.5,-134.97,20.75,-135,28.5,-29,-20.5,-35.76,-24.28,-37.05,-21.47,-134.97,20.75,-134,29.5,-127.71,15.74,-39.32,-20.06,-34.5,-14,-37.05,-21.47,-124.13,9.94,-120,16.5,-119,16,-34.5,-14,-39.32,-20.06,-41,-12.5,-109.5,15,-108.14,7.37,-113,14.5,-51.5,-2.5,-52.81,-10.13,-55.11,-9.36,-108.14,7.37,-109.5,15,-106.27,7.96,-89.05,1.83,-92,9,-87.07,3.02],wall:[-256,72.14,-256,75.5,-250.5,75.5,-249.5,71.5,-247.5,70.5,-247,69,-244.5,69.5,-243.5,68.5,-243.5,65,-238,61,-237,62.5,-233.5,60.5,-234.5,58.5,-232.5,58,-231.5,60,-227.5,59,-228.5,56,-220.5,56,-220.5,53,-218.5,53,-218,56,-217,56,-217,53,-213,51,-202,48.5,-202,47,-196,46,-190.5,44,-190,45.5,-185.5,45,-186,43,-183.5,43,-183.5,45.5,-172.5,45.5,-172.5,44,-157.5,42.5,-152.5,40,-152.5,39,-149,37,-148,38.5,-142.5,35.5,-140.5,35.5,-137,32,-135,28.5,-134,29.5,-119.5,19.5,-120,16.5,-119,16,-113,14.5,-112.5,16,-109.5,15,-109,17.5,-98.5,16,-100,12.5,-92,9,-91,12.5,-61,2.5,-51.5,-2.5,-50.5,-.5,-46.5,-3,-47.5,-4.5,-43,-7.5,-43.5,-9,-42,-10,-43,-11,-41,-12.5,-39.5,-10,-34.5,-13,-34.5,-14,-31,-16,-29,-20.5,-26,-23,-24.5,-23,-22.5,-24.5,-23.5,-25.5,-22,-27,-21,-26,-17,-29,-18,-30,-16.5,-32,-15.5,-31.5,-6.5,-40,-5,-38,-1.5,-40.5,3.5,-33,5,-33.5,7.5,-35.5,7,-36.5,5.5,-35.5,1,-42,5.5,-43.5,5.5,-45.5,10.5,-46,10.5,-43.5,15.5,-43.5,16,-44.5,21,-44,20.5,-42,22.5,-41.5,23,-43.5,24,-43.5,26,-41,24,-38.5,47,-18,50.5,-21.5,55.5,-17,63,-12,63,-9.5,60.5,-10,60,-9,63,-8.5,64,-7.5,65,-8,66.5,-7,68,.5,65.5,6,65.5,9.5,68,12.5,71,14,72,15.07,72,-12.46,70.58,-13.59,69.44,-16.31,67.91,-18,60.27,-23.14,54.42,-28.19,53,-28.84,50.69,-29.25,49.13,-29.13,46.98,-28.4,33.71,-40.23,33.61,-42.48,32.49,-45.24,29.54,-48.92,27.7,-50.31,25.53,-51.1,21.77,-51.71,15.14,-52.2,13.46,-53.16,11.25,-53.71,3.24,-52.91,1.19,-51.94,.02,-50.98,-1.16,-49.45,-2.83,-48.74,-4.17,-47.77,-4.73,-47.54,-6.99,-47.73,-8.5,-47.49,-11.24,-46.13,-18.27,-39.54,-19.73,-39.04,-21.66,-37.78,-24.39,-34.36,-26.92,-32.99,-30.08,-29.58,-34.49,-25.98,-35.76,-24.28,-37.05,-21.47,-39.32,-20.06,-42.17,-20.16,-45.02,-19.13,-48.25,-16.7,-49.28,-15.53,-50.35,-13.46,-50.78,-11.63,-52.81,-10.13,-55.11,-9.36,-64.05,-4.65,-87.07,3.02,-89.05,1.83,-90.54,1.39,-92.09,1.25,-94.38,1.62,-103.78,5.74,-105.03,6.6,-106.27,7.96,-108.14,7.37,-113.35,6.76,-121.69,8.73,-124.13,9.94,-125.85,11.42,-127.07,13.33,-127.71,15.74,-134.97,20.75,-137.84,21.29,-139.78,22.4,-141.33,24.02,-143.21,27.25,-143.83,27.87,-145.51,28.36,-147.5,29.4,-149.92,29.3,-152.15,29.92,-156.97,32.67,-158.78,34.48,-159.69,34.93,-174.02,36.4,-175.47,36.84,-177.07,37.75,-177.81,37.75,-179.85,36.17,-181.99,35.4,-187.55,35.41,-189.86,36.29,-192.41,36.49,-197.98,38.47,-204.03,39.52,-206.16,40.46,-207.8,41.87,-215.61,43.7,-218.83,45.25,-222.75,45.58,-224.81,46.56,-226.61,48.25,-229.27,48.29,-231.51,48.86,-233.81,50.37,-237.12,51.21,-238.51,51.87,-240.57,53.69,-242.56,54.73,-248.63,59.19,-250.04,60.85,-250.73,62.21,-252.38,63.42,-256.18,67.57,-256.8,68.91,-257.99,73.51,-256,72.14],houses:[[-17,-56.5,6.5,5,141,1.36,2.87,19.6,-6.5,-40],[-245,49,9.5,5.5,150,.74,1.35,13.9,-238,61],[-254.5,54,8.5,5.5,155,.75,1.06,15.6,-243.5,65],[-127,11,9,7,147,.45,.82,8.9,-120,16.5],[14,-83,3,3,48,7.43,7.9,37.2,10.5,-46],[20,-82,4,3,41,7.72,8.19,37.2,10.5,-46],[15,-61.5,7.5,2.5,20,1.53,2.58,16.1,10.5,-46],[13,-53,9,4.5,2,.45,.9,7.4,10.5,-46],[18,-64.5,8.5,4.5,23,2.04,4.28,20,10.5,-46],[52,-53.5,4.5,4,120,5.12,7.6,28.8,26,-41],[33.5,-50.5,6.5,4.5,34,.74,1.42,11.8,24.29,-43.13],[27,-55.5,8.5,5,23,.83,1.89,12.4,24,-43.5],[38.5,-46,4,6.5,122,.8,1.77,13.5,26,-41],[5.5,-49.5,3,4.5,74,.45,.45,4,5.9,-45.54],[-9,-43.5,4,3.5,54,.45,.54,4.3,-6.5,-40],[-3.5,-51,10.5,5,150,.52,1.01,10.1,1,-42],[34.5,-66.5,4.5,2.5,31,4.98,6.31,25.3,24,-43.5],[-10,-61,2.5,2.5,61,2.28,3.08,21.3,-6.5,-40],[46.5,-57,9,4,30,3.99,7.06,26,26,-41],[22,-72.5,7.5,3.5,27,5.37,7.08,28.5,19.17,-44.18],[-3,-45.5,6.5,2,148,.45,.41,5.2,-1.5,-40.5],[56,-49.5,6.5,3.5,42,5.29,7.16,28.5,50.5,-21.5],[-6,-57,4,4,148,1.17,1.97,16.3,5.5,-45.5],[64.5,-22,7.5,6,134,.68,1.31,9.2,59.42,-14.38],[45.5,-52.5,4.5,2.5,35,3.06,4.63,22.6,26,-41],[51.5,-47,3,8,133,3.46,4.82,24.6,35.1,-28.6],[36,-42,6,4,33,.5,1.01,10,26,-41],[-41.5,-19,5.5,5,153,.45,.7,6.5,-41,-12.5],[-98,-0,5,5,82,.57,.75,10.7,-93.73,9.76],[-160.5,27,4,3.5,163,.7,.79,14.4,-152.5,39],[123,60,9,3,55,1.64,3.26,14.8,117,73.5],[-86,9,10.5,3,161,.45,.39,1.7,-85.45,10.65],[-158,21,4.5,1.5,64,.79,1.16,18.4,-149,37],[-87.5,-3,7.5,5,159,.65,.77,12.8,-92,9],[57,-70.5,5.5,8,47,10.02,11.38,42.6,24,-43.5],[30,-46.5,6,4.5,30,.45,.77,6.6,24.88,-42.4],[-78,-6,6,5.5,159,.67,.89,13.4,-73.75,6.75],[-117,5.5,6.5,6,158,.46,.83,9.7,-114.65,14.91],[-150.5,25,7.5,6,147,.58,.79,12.1,-149,37],[-189,33,5.5,5,171,.64,.94,10.4,-186,43],[-167.5,42,9,1.5,174,.45,.36,1.5,-167.35,43.49],[41,-75,5.5,5,39,8.69,9.77,35.8,24,-43.5],[115.5,57.5,6.5,5.5,57,1.35,2.98,16,115.5,73.5],[-223,38,5,5,170,.79,1.53,15.2,-220.5,53],[-176,42,4,2.5,179,.45,.39,3.5,-176,45.5],[22,-51,4.5,3.5,110,.45,.82,7.1,21,-44],[25.5,-50,4,3,111,.45,.78,6.7,24,-43.5],[-108.5,2,6.5,6.5,70,.62,.9,13,-109.5,15],[-169.5,30.5,5.5,8,83,.65,.85,13.1,-168.19,43.57],[-36,-23,7,5.5,52,.45,.72,7.4,-29.23,-19.99],[-159,31.5,5,3,167,.51,.7,9.9,-152.5,39],[-179.5,30.5,7,6.5,174,.69,1.14,13.1,-183.5,43],[131,53.5,7.5,4,110,4.41,9.13,24.3,119.21,74.73],[-233,42,6,7,66,.8,1.6,14.7,-228.5,56],[100,-16,8,5,49,5.4,5.98,34.7,66.5,-7],[-71,-9,7,6,160,.69,1.04,14.1,-66.55,4.35],[-237.5,42,5,2.5,70,1.01,1.95,16.6,-228.5,56],[-209.5,37,6,5.5,170,.65,.96,12.5,-202,47],[-218,37.5,4.5,5,171,.74,1.19,14.4,-213,51],[-65.5,2,2.5,10.5,67,.45,.39,1.9,-64.9,3.8],[-54,-15.5,6.5,5,65,.55,.98,11.9,-43,-11],[-60.5,-11.5,8,5,158,.57,.88,12.2,-54.84,-.74],[-103.5,13.5,7.5,3,165,.45,.37,3.2,-103.05,16.65],[-30.5,-28.5,8,7.5,139,.45,.73,7.1,-26,-23],[130,30,10,9.5,124,7.61,10.21,40.9,92.68,46.79],[-135,16.5,7.5,6,145,.51,.8,11.3,-128.6,25.78],[-215,32,4.5,4,81,1.05,1.96,19,-210.8,50.5],[-193.5,34,2,2,80,.7,.79,10.4,-190.5,44],[-48,-16.5,5,3.5,155,.45,.72,7.4,-43,-11],[27.5,-39,2.5,2,41,.45,.42,2.4,25.61,-40.51],[40,-30.5,2.5,2,132,.45,.47,4.7,36.89,-27.01],[25.5,-78,3.5,3,50,7.54,8.2,34.3,21,-44],[51,-29.5,3,2,133,.56,.81,8,50.5,-21.5],[48.5,-33,4.5,3,46,.61,1.08,11.7,50.5,-21.5],[51.5,-35.5,4.5,3.5,45,.97,1.81,14,50.5,-21.5],[54.5,-38,5,3.5,44,1.47,2.84,17,50.5,-21.5],[57,-40.5,5,4,44,2.24,4.21,20.1,50.5,-21.5],[57,-35.5,2.5,3.5,44,1.33,2.31,15.4,50.5,-21.5]],street:[[-259,64],[-254.82,62.88],[-250.77,61.48],[-247.26,58.94],[-243.74,56.41],[-240.23,53.88],[-236.48,51.74],[-232.61,49.8],[-228.62,48.2],[-224.38,47.3],[-220.15,46.39],[-215.91,45.48],[-211.68,44.57],[-207.45,43.67],[-203.21,42.76],[-198.98,41.85],[-194.74,40.94],[-190.51,40.04],[-186.24,39.34],[-181.93,38.96],[-177.62,38.57],[-173.3,38.19],[-168.99,37.8],[-164.68,37.42],[-160.36,37.03],[-156.14,36.11],[-152.07,34.72],[-148.27,32.65],[-144.47,30.57],[-140.8,28.3],[-137.26,25.8],[-133.73,23.29],[-130.19,20.79],[-126.66,18.29],[-123.12,15.79],[-119.29,13.81],[-115.32,12.08],[-111.21,10.77],[-107.02,9.66],[-102.83,8.56],[-98.65,7.46],[-94.46,6.36],[-90.27,5.26],[-86.08,4.15],[-81.89,3.05],[-77.71,1.95],[-73.63,.52],[-69.62,-1.13],[-65.62,-2.77],[-61.62,-4.42],[-57.66,-6.18],[-53.81,-8.15],[-49.95,-10.12],[-46.09,-12.09],[-42.24,-14.06],[-38.38,-16.03],[-34.66,-18.2],[-31.33,-20.97],[-28,-23.75],[-24.68,-26.52],[-21.35,-29.29],[-18.02,-32.06],[-14.7,-34.84],[-11.37,-37.61],[-8,-40.32],[-4.37,-42.67],[-.73,-45.03],[3.39,-46.21],[7.62,-47.1],[11.91,-47.5],[16.24,-47.5],[20.53,-47.29],[24.55,-45.68],[28.26,-43.46],[31.93,-41.17],[35.38,-38.55],[38.73,-35.8],[42.07,-33.06],[45.42,-30.31],[48.77,-27.57],[52.12,-24.82],[55.47,-22.08],[58.87,-19.4],[62.44,-16.95],[66.01,-14.5],[70.26,-13.68],[74.51,-12.86],[78.77,-12.05],[82.92,-10.82],[86.5,-8.5]],coast:[[-256,75.5],[-253,75.5],[-250.38,75.01],[-249.65,72.1],[-247.46,70.37],[-245.47,69.31],[-243.5,67.9],[-243.42,64.94],[-241,63.18],[-238.57,61.41],[-236.57,62.26],[-233.97,60.77],[-234.28,58.45],[-231.98,59.04],[-229.63,59.53],[-227.75,58.24],[-227.86,56],[-224.86,56],[-221.86,56],[-220.5,54.36],[-218.86,53],[-218.07,55.61],[-217,54.4],[-215.57,52.28],[-212.87,50.97],[-209.95,50.31],[-207.02,49.64],[-204.1,48.98],[-202,47.65],[-199.68,46.61],[-196.72,46.12],[-193.87,45.23],[-191.05,44.2],[-189.17,45.41],[-186.19,45.08],[-185.76,43],[-183.5,43.74],[-182.26,45.5],[-179.26,45.5],[-176.26,45.5],[-173.26,45.5],[-171.76,43.93],[-168.78,43.63],[-165.79,43.33],[-162.81,43.03],[-159.82,42.73],[-156.9,42.2],[-154.22,40.86],[-152.43,38.96],[-149.83,37.47],[-147.79,38.38],[-145.15,36.95],[-142.52,35.51],[-139.81,34.81],[-137.69,32.69],[-135.99,30.24],[-134.29,29.21],[-131.87,28.03],[-129.4,26.33],[-126.93,24.63],[-124.46,22.92],[-121.99,21.22],[-119.52,19.52],[-119.99,16.57],[-117.24,15.56],[-114.33,14.83],[-112.46,15.99],[-109.61,15.04],[-108.67,17.45],[-105.7,17.03],[-102.73,16.6],[-99.76,16.18],[-99.18,14.41],[-99.16,12.13],[-96.41,10.93],[-93.66,9.73],[-91.67,10.14],[-90.48,12.33],[-87.64,11.38],[-84.79,10.43],[-81.94,9.48],[-79.1,8.53],[-76.25,7.58],[-73.41,6.64],[-70.56,5.69],[-67.71,4.74],[-64.87,3.79],[-62.02,2.84],[-59.3,1.6],[-56.64,.21],[-53.99,-1.19],[-51.42,-2.33],[-49.69,-1],[-47.15,-2.59],[-47.14,-4.74],[-44.64,-6.4],[-43.32,-8.47],[-42.45,-10.45],[-41.22,-12.34],[-39.6,-10.16],[-37.09,-11.45],[-34.52,-12.99],[-32.78,-14.98],[-30.61,-16.87],[-29.4,-19.61],[-27.45,-21.8],[-24.88,-23],[-22.58,-24.58],[-22.29,-26.71],[-20.06,-26.7],[-17.66,-28.5],[-17.55,-30.6],[-15.4,-31.59],[-13.22,-33.65],[-11.04,-35.71],[-8.86,-37.77],[-6.68,-39.83],[-4.79,-38.15],[-2.35,-39.89],[-.42,-38.87],[1.25,-36.38],[2.91,-33.88],[5.28,-33.73],[7.43,-35.64],[5.36,-35.7],[3.66,-38.16],[1.95,-40.63],[2.26,-42.42],[5.11,-43.37],[6.09,-45.56],[9.07,-45.86],[10.5,-44.44],[12.56,-43.5],[15.53,-43.56],[17.94,-44.31],[20.92,-44.01],[21.33,-41.79],[22.94,-43.24],[25.09,-42.14],[25.04,-39.8],[25,-37.61],[27.24,-35.62],[29.47,-33.62],[31.71,-31.62],[33.95,-29.63],[36.19,-27.63],[38.43,-25.64],[40.67,-23.64],[42.91,-21.64],[45.15,-19.65],[47.37,-18.37],[49.49,-20.49],[51.67,-20.45],[53.9,-18.44],[56.21,-16.53],[58.7,-14.87],[61.2,-13.2],[63,-11.17],[61.69,-9.76],[60.66,-8.89],[63.44,-8.06],[65.91,-7.39],[66.95,-4.75],[67.54,-1.81],[67.73,1.08],[66.49,3.81],[65.5,6.6],[65.56,9.58],[67.48,11.88],[69.96,13.48],[72.26,15.34],[74.31,17.53],[76.36,19.72],[78.41,21.91],[80.06,24.42],[81.68,26.94],[83.31,29.46],[84.94,31.98],[86.56,34.5],[88.19,37.02],[89.5,39.71],[90.73,42.45],[91.96,45.19],[93,47.96],[93,50.96],[91.36,53.47],[91,56.36],[92.58,58.88],[94.69,60.99],[96.94,62.97],[99.19,64.95],[101.45,66.93],[103.7,68.91],[105.31,71.07],[104.89,73.7],[107.58,75.04],[109.94,75.27],[111.93,73.5],[114.93,73.5],[117.82,73.95],[120.44,75.41],[122.3,77.6],[123.64,80.28],[124.98,82.96]]};var bh=720,Sh=680,wh=460,Eh=230,ld,cd,Wi,[aa,Tl,Th,hd]=Ie.far,[yh,Mh,id,sd]=Ie.near;async function ud(i,t,e){let n=0,s=S=>(e&&e(++n/6),S),r=t?2048:4096,a=fetch(i+"world.json").then(S=>{if(!S.ok)throw new Error("map "+S.status);return S.json()}).then(S=>{let v=atob(S.data),b=new Uint8Array(v.length);for(let E=0;E<b.length;E++)b[E]=v.charCodeAt(E);return b}).then(s),o=S=>new Promise((v,b)=>{let E=new Image;E.onload=()=>(E.decode?E.decode().catch(()=>0):Promise.resolve()).then(()=>v(E)),E.onerror=()=>b(new Error(S)),E.src=i+S}).then(v=>{let b=v;v.width>r&&(b=document.createElement("canvas"),b.width=r,b.height=Math.round(v.height*r/v.width),b.getContext("2d").drawImage(v,0,0,b.width,b.height));let E=new Ke(b);return E.flipY=!1,E.needsUpdate=!0,E.anisotropy=t?2:8,s(E)}),l=S=>(S.colorSpace=ln,S),[c,h,f,u,d,g]=await Promise.all([a,o("far.webp").then(l),o("near.webp").then(l),o("leaf.webp"),o("depth.png"),o("depthfar.png")]),y=nd(c),m=new Uint16Array(y.buffer,y.byteOffset,y.byteLength>>1),p=0,M=(S,v)=>{let b=new Float32Array(S*v);for(let E=0;E<v;E++){let I=0;for(let _=0;_<S;_++)I=I+m[p++]&65535,b[E*S+_]=(I/10-40)/2}return b};ld=M(bh,Sh),cd=M(wh,Eh),Wi=m.slice(p),u.wrapS=u.wrapT=Yn,d.anisotropy=g.anisotropy=1;for(let S of[d,g])S.generateMipmaps=!1,S.minFilter=Oe;return{far:h,near:f,leaf:u,depth:d,depthFar:g}}function rd(i,t,e,n,s){n=Math.max(0,Math.min(t-1.001,n)),s=Math.max(0,Math.min(e-1.001,s));let r=n|0,a=s|0,o=n-r,l=s-a,c=a*t+r;return(i[c]*(1-o)+i[c+1]*o)*(1-l)+(i[c+t]*(1-o)+i[c+t+1]*o)*l}var ad=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function Ve(i,t){let e=rd(ld,bh,Sh,(i-aa)/Th*bh-.5,(t-Tl)/hd*Sh-.5),n=Math.min(i-yh,yh+id-i,t-Mh,Mh+sd-t),s=n<=0?e:e+(rd(cd,wh,Eh,(i-yh)/id*wh-.5,(t-Mh)/sd*Eh-.5)-e)*ad(0,10,n),r=Math.min(i-aa,aa+Th-i,t-Tl);return r<70&&(s=-8+(s+8)*ad(4,70,r)),s}function C_(i){let t=new On({color:16777215});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,{tF:{value:i.far},tN:{value:i.near},tL:{value:i.leaf},rF:{value:new xe(...Ie.far)},rN:{value:new xe(...Ie.near)}}),e.vertexShader=`varying vec3 vW;
`+e.vertexShader.replace("#include <project_vertex>",`vW=(modelMatrix*vec4(transformed,1.)).xyz;
#include <project_vertex>`),e.fragmentShader=`varying vec3 vW; uniform sampler2D tF,tN,tL; uniform vec4 rF,rN;
`+e.fragmentShader.replace("#include <map_fragment>",`
      vec2 a=(vW.xz-rF.xy)/rF.zw, b=(vW.xz-rN.xy)/rN.zw; vec3 g=texture2D(tF,a).rgb;
      float fo=smoothstep(-.002,.022,g.g-g.r); float d=texture2D(tL,vW.xz*.033).r*1.42; g*=mix(1.,d*d,fo*.75);
      vec2 q=min(b,1.-b); float k=smoothstep(0.,.03,min(q.x*2.,q.y)); if(k>0.) g=mix(g,texture2D(tN,b).rgb,k);
      g=max(vec3(0.),mix(vec3(dot(g,vec3(.3,.59,.11))),g,1.12)); g*=mix(1.,.86,fo); diffuseColor.rgb*=g;`)},t}function od(i,t,e,n,s){let r=[];for(let c=i;c<=t;c+=s)r.push(c);let a=r[r.length-1],o=s;for(;a<n;)o=Math.min(15,o*1.07),a=Math.min(n,a+o),r.push(a);let l=[];for(a=i,o=s;a>e;)o=Math.min(15,o*1.07),a=Math.max(e,a-o),l.unshift(a);return l.concat(r)}function fd(i,t){let e=od(-262,96,aa,aa+Th,t),n=od(-108,48,Tl,Tl+hd,t),s=e.length,r=n.length,a=new Float32Array(s*r*3),o=[];for(let m=0;m<r;m++)for(let p=0;p<s;p++){let M=(m*s+p)*3;a[M]=e[p],a[M+1]=Ve(e[p],n[m]),a[M+2]=n[m]}for(let m=0;m<r-1;m++)for(let p=0;p<s-1;p++){let M=m*s+p,S=M+1,v=M+s,b=v+1;Math.max(a[M*3+1],a[S*3+1],a[v*3+1],a[b*3+1])<-5||(p+m&1?o.push(M,v,S,S,v,b):o.push(M,v,b,M,b,S))}let l=new _e;l.setAttribute("position",new Pe(a,3)),l.setIndex(new Pe(new Uint32Array(o),1)),l.computeVertexNormals();let c=C_(i),h=new Me(l,c);h.receiveShadow=!0,h.castShadow=!1,h.matrixAutoUpdate=!1;let f=Ie.quay,u=new Float32Array(f.length/2*3),d=new Float32Array(u.length);for(let m=0;m<f.length/2;m++)u[m*3]=f[m*2],u[m*3+1]=ii,u[m*3+2]=f[m*2+1],d[m*3+1]=1;for(let m=0;m<u.length;m+=9)if((u[m+5]-u[m+2])*(u[m+6]-u[m])-(u[m+3]-u[m])*(u[m+8]-u[m+2])<0)for(let M=0;M<3;M++){let S=u[m+3+M];u[m+3+M]=u[m+6+M],u[m+6+M]=S}let g=new _e;g.setAttribute("position",new Pe(u,3)),g.setAttribute("normal",new Pe(d,3));let y=new Me(g,c);return y.receiveShadow=!0,y.matrixAutoUpdate=!1,[h,y]}var ii=.46,Al=(i,t)=>Math.max(ii,Ve(i,t));var ir=new F,Rn=new F,dd=new Jt,Cn=new Lt,ue=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}add(t,e,n,s){let r=t.index?t.toNonIndexed():t,a=r.attributes.position,o=r.attributes.normal,l=r.attributes.uv;dd.getNormalMatrix(e),Cn.set(n);for(let c=0;c<a.count;c++){let h=s?s(a.getX(c),a.getY(c),a.getZ(c)):1;ir.fromBufferAttribute(a,c).applyMatrix4(e),Rn.fromBufferAttribute(o,c).applyMatrix3(dd).normalize(),this.p.push(ir.x,ir.y,ir.z),this.n.push(Rn.x,Rn.y,Rn.z),this.c.push(Cn.r*h,Cn.g*h,Cn.b*h),this.u.push(l?l.getX(c):0,l?l.getY(c):0)}return this}quad(t,e,n,s,r,a,o=2,l=1,c=1){Cn.set(a);let h=t.distanceTo(e)/o,f=t.distanceTo(s)/o,u=t.clone().applyMatrix4(r),d=e.clone().applyMatrix4(r),g=n.clone().applyMatrix4(r),y=s.clone().applyMatrix4(r);Rn.copy(d).sub(u).cross(ir.copy(y).sub(u)).normalize();for(let[m,p,M,S]of[[u,0,0,l],[d,h,0,l],[g,h,f,c],[u,0,0,l],[g,h,f,c],[y,0,f,c]])this.p.push(m.x,m.y,m.z),this.n.push(Rn.x,Rn.y,Rn.z),this.c.push(Cn.r*S,Cn.g*S,Cn.b*S),this.u.push(p,M);return this}tri(t,e,n,s,r,a=2,o=1){Cn.set(r);let l=t.clone().applyMatrix4(s),c=e.clone().applyMatrix4(s),h=n.clone().applyMatrix4(s);Rn.copy(c).sub(l).cross(ir.copy(h).sub(l)).normalize();for(let[f,u]of[[l,t],[c,e],[h,n]])this.p.push(f.x,f.y,f.z),this.n.push(Rn.x,Rn.y,Rn.z),this.c.push(Cn.r*o,Cn.g*o,Cn.b*o),this.u.push((u.x+u.z)/a,u.y/a);return this}box(t,e,n,s,r,a,o,l,c=1,h=2){let f=t/2,u=n/2,d=(g,y,m)=>St(s+g*f,r+(y?e:0),a+m*u);return this.quad(d(-1,0,1),d(1,0,1),d(1,1,1),d(-1,1,1),o,l,h,c,1),this.quad(d(1,0,-1),d(-1,0,-1),d(-1,1,-1),d(1,1,-1),o,l,h,c,1),this.quad(d(1,0,1),d(1,0,-1),d(1,1,-1),d(1,1,1),o,l,h,c,1),this.quad(d(-1,0,-1),d(-1,0,1),d(-1,1,1),d(-1,1,-1),o,l,h,c,1),this.quad(d(-1,1,1),d(1,1,1),d(1,1,-1),d(-1,1,-1),o,l,h),this}geo(){let t=new _e,e=(n,s)=>new fe(n,s);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("color",e(this.c,3)),t.setAttribute("uv",e(this.u,2)),t}mesh(t,e=!0,n=!0){let s=new Me(this.geo(),t);return s.castShadow=e,s.receiveShadow=n,s.matrixAutoUpdate=!1,s}},St=(i,t,e)=>new F(i,t,e),_n=(i=0,t=0,e=0,n=0,s=1)=>new re().makeRotationY(n).scale(St(s,s,s)).setPosition(i,t,e),zt=new re;function fn(i){return()=>(i=i*16807%2147483647,(i-1)/2147483646)}function Ah(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Cr(n);return s.wrapS=s.wrapT=Yn,s.anisotropy=4,s}var us=i=>`rgb(${i|0},${i*.985|0},${i*.955|0})`;function pd(){return Ah(256,256,(i,t,e)=>{let n=fn(11);i.fillStyle=us(206),i.fillRect(0,0,t,e);let s=8,r=e/s;for(let a=0;a<s;a++){let o=a%2?-18:0;for(;o<t;){let l=30+n()*34,c=o+l>t-16?t+(a%2?-18:0)-o:l;i.fillStyle=us(232+n()*23),i.beginPath();let h=o+1.5,f=a*r+1.5,u=c-3,d=r-3;if(i.rect(h,f,u,d),i.fill(),o<0&&(i.beginPath(),i.rect(h+t,f,u,d),i.fill()),o+=c,c!==l)break}}for(let a=0;a<900;a++)i.fillStyle=`rgba(90,75,55,${n()*.1})`,i.fillRect(n()*t,n()*e,1+n()*3,1+n()*2)})}function md(){return Ah(128,128,(i,t,e)=>{let n=fn(5),s=8,r=6,a=t/s,o=e/r;i.fillStyle=us(150),i.fillRect(0,0,t,e);for(let l=0;l<r;l++)for(let c=0;c<s;c++){let h=205+n()*50,f=i.createLinearGradient(c*a,0,(c+1)*a,0);f.addColorStop(0,us(h*.55)),f.addColorStop(.35,us(h)),f.addColorStop(.65,us(h*.96)),f.addColorStop(1,us(h*.52)),i.fillStyle=f,i.fillRect(c*a,l*o,a,o-2.5)}})}function gd(){return Ah(64,64,i=>{let t=i.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)})}var Cl=i=>`vec4(${i.map(t=>t.toFixed(3)).join(",")})`,Rl=[[52,-.1,-1],[33,.28,-.96],[20,-.38,-.92],[13,.62,-.78],[8,-.72,-.69],[5.2,.12,-.99]].map(([i,t,e])=>{let n=Math.hypot(t,e),s=2*Math.PI/i;return{kx:t/n*s,kz:e/n*s,w:Math.sqrt(9.81/2*s)}}),xd={sunny:{a:[.03,.04,.05,.05,.035,.022],foam:0,rip:.42},jugo:{a:[.62,.42,.18,.08,.05,.03],foam:.34,rip:.62},bura:{a:[.08,.16,.34,.3,.18,.09],foam:1,rip:1},storm:{a:[1.05,.78,.5,.28,.15,.08],foam:1.15,rip:.95}},_d=`
  uniform float uA[6], uP[6];
  const vec2 K[6]=vec2[6](${Rl.map(i=>`vec2(${i.kx.toFixed(5)},${i.kz.toFixed(5)})`).join(",")});
  uniform sampler2D uDepth,uDepthF;
  float metres(vec2 p){ vec4 a=${Cl(Ie.shore)}, b=${Cl(Ie.far)}; vec2 u=(p-a.xy)/a.zw, f=(p-b.xy)/b.zw; vec2 e=min(u,1.-u), g=min(f,1.-f);
    float d=mix(20.,texture2D(uDepthF,f).r*20.,smoothstep(0.,.04,min(g.x,g.y))); return mix(d,texture2D(uDepth,u).r*20.,smoothstep(0.,.02,min(e.x,e.y))); }
  float open(vec2 p){ return .30+.70*smoothstep(-30.,170.,p.y-p.x*.25); }   // the inner bay is sheltered
  float shoal(float d){ return smoothstep(.1,4.5,d); }`;function P_(i){let t=fn(91),e=new Float32Array(i*i),n=[];for(let g=0;g<46;g++){let y=t()*6.283,m=2+Math.pow(t(),1.5)*26,p=Math.round(Math.cos(y)*m),M=Math.round(Math.sin(y)*m);(p||M)&&n.push([p,M,t()*6.283,1/Math.pow(Math.hypot(p,M),1.15)])}let s=Float32Array.from({length:i},(g,y)=>Math.sin(y/i*6.283185)),r=g=>s[(g%i+i)%i];for(let[g,y,m,p]of n){let M=Math.round(m/6.283*i);for(let S=0;S<i;S++)for(let v=0;v<i;v++)e[S*i+v]+=r(v*g+S*y+M)*p}let a=Array.from({length:150},()=>[t()*i,t()*i]),o=16,l=i/o,c=Array.from({length:o*o},()=>[]);a.forEach(g=>c[(g[1]/l|0)*o+(g[0]/l|0)].push(g));let h=new Uint8Array(i*i*4),f=g=>(g+i)%i,u=0;for(let g of e)u=Math.max(u,Math.abs(g));for(let g=0;g<i;g++)for(let y=0;y<i;y++){let m=(g*i+y)*4,p=(e[g*i+f(y+1)]-e[g*i+f(y-1)])*i/256,M=(e[f(g+1)*i+y]-e[f(g-1)*i+y])*i/256,S=1e9,v=1e9,b=y/l|0,E=g/l|0;for(let I=-2;I<=2;I++)for(let _=-2;_<=2;_++)for(let T of c[(E+I+o)%o*o+(b+_+o)%o]){let A=Math.abs(T[0]-y),P=Math.abs(T[1]-g);A>i/2&&(A=i-A),P>i/2&&(P=i-P);let U=Math.hypot(A,P);U<S?(v=S,S=U):U<v&&(v=U)}h[m]=Math.max(0,Math.min(255,128-p*260)),h[m+1]=Math.max(0,Math.min(255,128-M*260)),h[m+2]=128+e[g*i+y]/u*127,h[m+3]=255*Math.max(0,1-Math.min(1,(Math.min(v,1e3)-S)/(i*.05)))}let d=new Ii(h,i,i,gn);return d.wrapS=d.wrapT=Yn,d.magFilter=Oe,d.minFilter=ti,d.generateMipmaps=!0,d.anisotropy=4,d.needsUpdate=!0,d}function vd(i,t){let e=xd.sunny.a.slice(),n=Rl.map(()=>0),s=P_(t==="low"?128:256),r=new Ii(new Uint8Array(4),1,1);r.needsUpdate=!0;let a={uA:{value:e},uP:{value:n},uTime:{value:0},uFoam:{value:0},uRip:{value:.4},uWind:{value:new Ft(-.7,-.7)},uGlow:{value:0},uSunDir:{value:new F(.5,.7,.4)},uSun:{value:new Lt(1,1,1)},uAmb:{value:new Lt(1,1,1)},uMurk:{value:0},uTop:{value:new Lt},uHor:{value:new Lt},uFogColor:{value:new Lt},uFogDensity:{value:6e-4},uDepth:{value:i.depth},uDepthF:{value:i.depthFar},tN:{value:i.near},tF:{value:i.far},tR:{value:s},tM:{value:r},uMir:{value:0},uRes:{value:new Ft(1,1)}},o=new Ne({uniforms:a,transparent:!0,defines:t==="low"?{LOW:1}:{},vertexShader:`${_d} varying vec3 vP; varying float vC;
      void main(){ vec4 w=modelMatrix*vec4(position,1.); float d=metres(w.xz), s=open(w.xz)*shoal(d)*(1.-smoothstep(300.,800.,length(w.xz-cameraPosition.xz))), y=0., m=.0001;
        for(int i=0;i<4;i++){ float f=dot(K[i],w.xz)-uP[i], c=cos(f); y+=uA[i]*(c+uA[i]*length(K[i])*.5*cos(2.*f)); m+=uA[i]; }
        vC=y/m; w.y+=y*s; vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`${_d}
      uniform float uTime,uFoam,uRip,uGlow,uFogDensity,uMurk,uMir; uniform vec2 uWind,uRes; uniform vec3 uSunDir,uSun,uAmb,uTop,uHor,uFogColor; uniform sampler2D tN,tF,tR,tM;
      varying vec3 vP; varying float vC;
      vec3 bedAt(vec2 p){ vec4 a=${Cl(Ie.near)}, b=${Cl(Ie.far)}; vec2 u=(p-a.xy)/a.zw; vec2 e=min(u,1.-u); float k=smoothstep(0.,.03,min(e.x*2.,e.y));
        vec3 c=texture2D(tF,(p-b.xy)/b.zw).rgb; return k>0.?mix(c,texture2D(tN,u).rgb,k):c; }
      vec3 skyAt(vec3 r){ return mix(uHor,uTop,pow(smoothstep(0.,.55,max(r.y,0.)),.7)); }
      void main(){
        vec2 p=vP.xz; vec3 V=cameraPosition-vP; float dist=length(V); V/=dist;
        float depth=max(0.,metres(p)+vP.y*1.2), s=open(p)*shoal(depth);

        // slope of the surface
        vec2 g=vec2(0.); for(int i=0;i<6;i++){ float f=dot(K[i],p)-uP[i]; float fa=1.-smoothstep(90.,520.,dist*(1.+float(i)*.35)); g-=K[i]*uA[i]*sin(f)*fa; } g*=s;
        vec2 w=uWind*uTime; vec4 r1=texture2D(tR,p*.043+w*.011), r2=texture2D(tR,mat2(.80,.60,-.60,.80)*p*.107+w*.021), r3=texture2D(tR,mat2(.92,-.39,.39,.92)*p*.0173-w*.004);
        float far=1.-smoothstep(200.,1100.,dist); vec2 rp=((r1.xy-.502)*.85+(r2.xy-.502)*.5+(r3.xy-.502)*.5)*uRip*(.45+.55*open(p))*mix(.18,1.,far*far);
        // gusts: darker, rougher patches drifting with the wind
        float gust=texture2D(tR,p*.0031+w*.0016).b*.65+texture2D(tR,p*.0083-w*.002).b*.35; rp*=.55+gust*.95;
        vec3 n=normalize(vec3(-g.x-rp.x,1.,-g.y-rp.y));
        float nv=max(dot(n,V),.02), F=.02+.98*pow(1.-nv,5.); F=min(F,.72);

        // light through the water: the bed fades to blue with depth
        vec2 q=p-V.xz/max(V.y,.25)*min(depth,8.)*.18+n.xz*min(depth,4.)*.55;
        vec3 bed=bedAt(q); bed=mix(bed,vec3(.46,.44,.33),.42); float path=depth*(1.+.55/max(V.y,.35));
        vec3 sig=mix(vec3(.33,.082,.050),vec3(.36,.13,.15),uMurk);
        #ifndef LOW
        float ca=min(texture2D(tR,q*.092+uTime*vec2(.012,.009)).b,texture2D(tR,q*.079-uTime*vec2(.010,.013)).b); ca=pow(smoothstep(.30,.62,ca),2.)*exp(-depth*.24)*smoothstep(.15,1.,depth);
        bed*=1.+ca*1.7*uSunDir.y*min(1.,uSun.g);
        #endif
        vec3 light=uSun*max(uSunDir.y,.05)*.62+uAmb;
        vec3 scat=mix(vec3(.003,.038,.100),vec3(.020,.052,.060),uMurk);
        vec3 col=bed*light*exp(-sig*path)*.78+scat*light*(1.-exp(-(sig+vec3(.02,.035,.03))*path*.85));
        // sun glowing through thin crests
        col+=vec3(.01,.11,.095)*uSun*pow(max(dot(V,-uSunDir),0.)*.5+.5,3.)*max(0.,vC)*min(1.,uA[1]*3.+uA[2])*s*.6;

        // sky, mirrored village, sun path
        vec3 R=reflect(-V,n); R.y=abs(R.y); vec3 refl=skyAt(R);
        if(uMir>0.){ vec2 uv=gl_FragCoord.xy/uRes; uv.y=1.-uv.y; vec4 m=texture2D(tM,uv+n.xz*vec2(.055,.13)*(1.+25./(dist+12.))); refl=mix(refl,m.rgb,m.a*uMir); }
        col=mix(col,refl,F);
        vec3 H=normalize(uSunDir+V); float nh=max(dot(n,H),0.), a=mix(.0016,.010,smoothstep(40.,700.,dist))+uRip*.0022, dn=nh*nh*(a-1.)+1.;
        col+=uSun*min(26.,a/(3.1416*dn*dn))*(.02+.98*pow(1.-max(dot(H,V),0.),5.))*step(0.,uSunDir.y)*.9;

        // foam: broken crests, wind streaks, wash along rocks and quay
        float fo=0., cell=texture2D(tR,p*.055+w*.006+n.xz*.05).a, fine=texture2D(tR,p*.21-w*.01).b;
        if(uFoam>.01){ float patchy=smoothstep(.42,.72,gust*.6+r1.b*.4); float cr=smoothstep(.45,1.05,vC+(r1.b-.5)*1.1+uFoam*.12); fo=cr*patchy*smoothstep(.25,.85,cell*.55+fine*.65)*uFoam*open(p)*shoal(depth)*1.5;
          vec2 sd=normalize(uWind), st=vec2(dot(p,sd)*.012,dot(p,vec2(-sd.y,sd.x))*.17); float sk=texture2D(tR,st*vec2(.55,.62)+vec2(uTime*.013,0.)).b*.6+texture2D(tR,st*vec2(1.3,1.7)+vec2(uTime*.03,.3)).b*.4; fo+=smoothstep(.54,.80,sk)*(.35+.65*patchy)*(.5+.5*fine)*smoothstep(.55,1.,uFoam)*.34*open(p); }
        float swash=depth+sin(uTime*.8+r1.b*7.)*.22*(.35+uA[0]+uA[1]*2.+uA[2]*2.), rollers=sin(depth*3.1+uTime*1.15+r1.b*5.)*.5+.5;
        float sh=(1.-smoothstep(.05,.75+uFoam*.9,swash))*smoothstep(.22,.75,cell*.5+fine*.6)+pow(rollers,7.)*(1.-smoothstep(.3,1.7+uFoam*2.5,depth))*smoothstep(.45,.75,fine*.6+cell*.4)*(.22+uFoam*.7); fo+=sh*(.42+uFoam*.6);
        col=mix(col,vec3(.86,.90,.92)*light*.95,clamp(fo,0.,.94));

        col+=vec3(1.,.36,.09)*uGlow*exp(-depth*.5)*(1.-smoothstep(.4,7.,depth))*(.02+.20*pow(r1.b,2.))*(1.-smoothstep(48.,62.,p.x))*(1.-smoothstep(120.,260.,length(p-vec2(-20.,-20.))));
        float f=1.-exp(-pow(dist*uFogDensity,2.)); f=max(f,smoothstep(1100.,2100.,dist));
        gl_FragColor=vec4(mix(col,uFogColor,f),smoothstep(.0,.28,depth+fo*.1));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),l=t==="low"?80:120,c=[0],h=0,f=t==="low"?3.6:2.5;for(;h<2400;)h+=f,c.push(h),h>130&&(f*=1.13);let u=[],d=[];for(let p of c)for(let M=0;M<=l;M++){let S=M/l*Math.PI*2;u.push(Math.cos(S)*p-60,0,Math.sin(S)*p+40)}for(let p=0;p<c.length-1;p++)for(let M=0;M<l;M++){let S=p*(l+1)+M,v=S+l+1;d.push(S,S+1,v,v,S+1,v+1)}let g=new _e;g.setAttribute("position",new fe(u,3)),g.setIndex(d);let y=new Me(g,o);y.frustumCulled=!1,y.matrixAutoUpdate=!1,y.renderOrder=1;let m=(p,M,S)=>{let v=Math.min(1,Math.max(0,(S-p)/(M-p)));return v*v*(3-2*v)};return{mesh:y,U:a,rip:s,step(p,M,S){let v=xd[M],b=S?1:1-Math.exp(-p*.9);for(let E=0;E<6;E++)e[E]+=(v.a[E]-e[E])*b,n[E]=(n[E]+Rl[E].w*p)%6283.185307;a.uFoam.value+=(v.foam-a.uFoam.value)*b,a.uRip.value+=(v.rip-a.uRip.value)*b},at(p,M){let S=0;for(let v=0;v<4;v++){let b=Rl[v],E=b.kx*p+b.kz*M-n[v];S+=e[v]*Math.cos(E)}return S*(.3+.7*m(-30,170,M-p*.25))*m(.1,4.5,-Ve(p,M)*2)}}}function yd(i){let t={uTop:{value:new Lt(4165584)},uHor:{value:new Lt(12377328)},uSunDir:{value:new F(0,1,0)},uSunColor:{value:new Lt(16774364)},uSun:{value:1},uCloud:{value:.3},uDark:{value:0},uLit:{value:new Lt(16777215)},uShade:{value:new Lt(10135736)},uStars:{value:0},uTime:{value:0},uFlash:{value:0},uWind:{value:new Ft(.6,-.4)}},e=new Ne({uniforms:t,side:je,depthWrite:!1,depthTest:!0,defines:{OCT:i?3:5},vertexShader:"varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 d; uniform vec3 uTop,uHor,uSunDir,uSunColor,uLit,uShade; uniform float uSun,uCloud,uStars,uTime,uFlash,uDark; uniform vec2 uWind;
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
      }`}),n=new Me(new Dr(1,24,16),e);return n.frustumCulled=!1,n.renderOrder=-1,n.matrixAutoUpdate=!1,{mesh:n,U:t}}function Md(i=900){let t=new Float32Array(i*6),e=new Float32Array(i*2);for(let a=0;a<i;a++){let o=Math.random(),l=Math.random(),c=Math.random();t.set([o,l,c,o,l,c],a*6),e[a*2+1]=1}let n=new _e;n.setAttribute("position",new Pe(t,3)),n.setAttribute("e",new Pe(e,1));let s={uV:{value:new F(0,-30,-10)},uO:{value:0},uC:{value:new Lt(14412542)},uCam:{value:new F},uOff:{value:new F}},r=new Tr(n,new Ne({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`attribute float e; uniform vec3 uV,uCam,uOff; varying float a;
      void main(){ vec3 b=vec3(70.,42.,70.); vec3 w=mod(position*b+uOff-uCam,b)-b*.5+uCam; w+=uV*e*.032; a=(1.-e)*.8+.2; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`uniform float uO; uniform vec3 uC; varying float a; void main(){ gl_FragColor=vec4(uC,uO*a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}));return r.frustumCulled=!1,r.renderOrder=5,r.visible=!1,{mesh:r,U:s}}var bd=new _e;bd.setAttribute("position",new Pe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var I_="varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Rh=new Oi(-1,1,1,-1,0,1),Ch=(i,t)=>{let e=new ss,n=new Me(bd,new Ne({uniforms:t,vertexShader:I_,fragmentShader:i,depthTest:!1,depthWrite:!1}));return n.frustumCulled=!1,e.add(n),{s:e,U:t,m:n}};function Sd(i){let t={type:un,depthBuffer:!1},e=new Ze(4,4,{type:un,samples:4}),n=[0,1,2,3].map(()=>new Ze(4,4,t)),s=Ch(`varying vec2 u; uniform sampler2D t; uniform vec2 px; uniform float first; void main(){ vec3 c=texture2D(t,u).rgb*.25; for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,(i&1)==0?-1.:1.); c+=texture2D(t,u+o*px*1.1).rgb*.1875; }
    if(first>.5){ c=min(c,vec3(12.)); float b=max(c.r,max(c.g,c.b)); c*=smoothstep(.95,2.2,b); } gl_FragColor=vec4(c,1.); }`,{t:{value:null},px:{value:new Ft},first:{value:0}}),r=Ch("varying vec2 u; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,(i&1)==0?-1.:1.); c+=texture2D(t,u+o*px).rgb*.25; } gl_FragColor=vec4(c,.7); }",{t:{value:null},px:{value:new Ft}});r.m.material.blending=Eo,r.m.material.blendSrc=Gr,r.m.material.blendDst=To,r.m.material.transparent=!0;let a=Ch(`varying vec2 u; uniform sampler2D t,b; void main(){ vec3 c=texture2D(t,u).rgb+texture2D(b,u).rgb*.20; vec2 q=u-.5; c*=1.-dot(q,q)*.34; gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`,{t:{value:e.texture},b:{value:n[0].texture}});return{size(o,l){e.setSize(o,l),n.forEach((c,h)=>c.setSize(Math.max(2,o>>h+2),Math.max(2,l>>h+2)))},render(o,l){i.setRenderTarget(e),i.render(o,l);let c=i.autoClear,h=e;for(let f=0;f<4;f++)s.U.t.value=h.texture,s.U.px.value.set(1/h.width,1/h.height),s.U.first.value=f?0:1,i.setRenderTarget(n[f]),i.render(s.s,Rh),h=n[f];i.autoClear=!1;for(let f=3;f>0;f--)r.U.t.value=n[f].texture,r.U.px.value.set(1/n[f].width,1/n[f].height),i.setRenderTarget(n[f-1]),i.render(r.s,Rh);i.autoClear=c,i.setRenderTarget(null),i.render(a.s,Rh)}}}function wd(i){let t=new Ze(4,4,{type:un}),e=new $e,n=new xe,s=new xe,r=new cn,a=new F(0,1,0),o=new F(0,.02,0),l=new F,c=new F,h=new Lt;return{rt:t,size(f,u){t.setSize(Math.max(2,f>>1),Math.max(2,u>>1))},render(f,u,d){e.position.copy(u.position),e.position.y=-u.position.y,u.getWorldDirection(l),c.copy(u.position).add(l),c.y=-c.y,e.up.set(0,1,0),e.near=u.near,e.far=u.far,e.fov=u.fov,e.aspect=u.aspect,e.lookAt(c),e.updateMatrixWorld(),e.projectionMatrix.copy(u.projectionMatrix),e.matrixWorldInverse.copy(e.matrixWorld).invert(),r.setFromNormalAndCoplanarPoint(a,o).applyMatrix4(e.matrixWorldInverse),n.set(r.normal.x,r.normal.y,r.normal.z,r.constant);let g=e.projectionMatrix.elements;s.set((Math.sign(n.x)+g[8])/g[0],(Math.sign(n.y)+g[9])/g[5],-1,(1+g[10])/g[14]),n.multiplyScalar(2/n.dot(s)),g[2]=n.x,g[6]=n.y,g[10]=n.z+1,g[14]=n.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert();let y=d.map(p=>p.visible);d.forEach(p=>{p.visible=!1}),i.getClearColor(h);let m=i.getClearAlpha();i.setClearColor(0,0),i.setRenderTarget(t),i.clear(),i.render(f,e),i.setRenderTarget(null),i.setClearColor(h,m),d.forEach((p,M)=>{p.visible=y[M]})}}}var Be=.64,Ih=(i,t)=>[-(i-700)/2,-(t-150)/2],Ed={konoba:{at:[628,234],h:6.2,awning:[13129021,16050904],shutter:4160099,floors:2,stone:1},bikes:{at:[772,196],h:3.2,awning:[3112872,16050904],shutter:4158353,floors:1},bakery:{at:[821,173],h:6,shutter:10119746,floors:2},boats:{at:[896,150],h:3.1,shutter:3563418,floors:1},workshop:{at:[734,263],h:3.4,shutter:7033152,floors:1,stone:1},apartments:{at:[586,291],h:8.8,shutter:4160099,floors:3,stone:1}},Td=[16183005,16643814,15785148,16049868,15317138,16314852],Ad=[14273714,13615526,14866109],Rd=[13401941,12742473,13995366,11823434,13335124],Cd=[4160099,4158353,9264958,5996362,15262420,7031347],Id=15327181;var Pn={},Pl=[],dn={x:Ih(573,193)[0],z:Ih(573,193)[1],ry:0};function Ld(){let i=fn(21),t=Ie.houses.map((s,r)=>{let[a,o,l,c,h,f,u,d,g,y]=s,m=-h*Math.PI/180;l<c&&([l,c]=[c,l],m+=Math.PI/2);let p=g-a,M=y-o;Math.sin(m)*p+Math.cos(m)*M<0&&(m+=Math.PI);let S=l*c*4,v=S<60,b=v&&d<7,E=v?1:S>170?3:i()<.75?2:3;return{i:r,x:a,z:o,w:l/Be,d:c/Be,ry:m,y:Math.max(ii,f+.1),drop:(u-f)/Be+3,shore:d,area:S,kiosk:b,floors:E,h:v?2.7:E*2.75+.3,stone:i()<.38,wall:0,roof:Rd[i()*Rd.length|0],shutter:Cd[i()*Cd.length|0],hip:!v&&i()<.5,k:i()}});for(let s of t)s.wall=s.stone?Ad[s.k*3|0]:Td[s.k*Td.length|0];let e=s=>{let[r,a]=Ih(...s);return t.reduce((o,l)=>Math.hypot(l.x-r,l.z-a)<Math.hypot(o.x-r,o.z-a)?l:o)},n=e([571,194]);dn.ry=n.ry;for(let s=t.length;s--;)(t[s]===n||Math.hypot(t[s].x-n.x+Math.sin(n.ry)*4,t[s].z-n.z+Math.cos(n.ry)*4)<9.5&&t[s].area<100)&&t.splice(s,1);for(let s in Ed){let r=Ed[s],a=e(r.at);Object.assign(a,{id:s,h:r.h,floors:r.floors,shutter:r.shutter,awning:r.awning,kiosk:!1,hip:!1}),r.stone&&(a.stone=!0,a.wall=Ad[2]),a.d=Math.max(a.d,4),a.w=Math.max(a.w,6),Pn[s]=a}return Pl=t,t}function Ph(i,t,e,n,s,r,a,o,l){let c=new re().multiplyMatrices(r,_n(t,e,n,s)),h=l?.5:.72,f=l?.62:1.05,u=.5+o()*.65;if(i.misc.box(h+.24,.12,.14,0,-f/2-.12,.05,c,Id),i.glow.quad(St(-h/2,-f/2,.04),St(h/2,-f/2,.04),St(h/2,f/2,.04),St(-h/2,f/2,.04),c,16777215,2,u,u*.9),!l)for(let d of[-1,1])i.misc.quad(St(d*(h/2+.2)-.17,-f/2,.07),St(d*(h/2+.2)+.17,-f/2,.07),St(d*(h/2+.2)+.17,f/2,.07),St(d*(h/2+.2)-.17,f/2,.07),c,a,2,.85,1)}function L_(i,t,e,n,s){let a=t.w/2+.4,o=t.d/2+.4,l=Math.min(2.6,t.d*.27+.25),c=n-.12,h=t.hip?Math.max(.05,a-o*.95):a,f=i.roof,u=.88,d=1.05;if(f.quad(St(-a,c,o),St(a,c,o),St(h,n+l,0),St(-h,n+l,0),e,s,1.7,u,d),f.quad(St(a,c,-o),St(-a,c,-o),St(-h,n+l,0),St(h,n+l,0),e,s,1.7,u,d),t.hip)f.quad(St(a,c,o),St(a,c,-o),St(h,n+l,-.01),St(h,n+l,.01),e,s,1.7,u,d),f.quad(St(-a,c,-o),St(-a,c,o),St(-h,n+l,.01),St(-h,n+l,-.01),e,s,1.7,u,d);else for(let g of[1,-1])t.B.tri(St(g*t.w/2,n,g*t.d/2),St(g*t.w/2,n,-g*t.d/2),St(g*t.w/2,n+l*.94,0),e,t.wall,2,.98);return i.misc.box(2*a,.12,.08,0,c-.12,o-.04,e,11558972),i.misc.box(2*a,.12,.08,0,c-.12,-o+.04,e,11558972),i.misc.box(2*h,.12,.24,0,n+l-.05,0,e,15442548),l}function Pd(i,t,e){let n=_n(t.x,t.y,t.z,t.ry,t.scale||Be),{w:s,h:r,d:a}=t,o=t.floors,l=r/o;if((t.B=t.stone?i.wall:i.plain).box(s,r,a,0,0,0,n,t.wall,.82,2.4),i.wall.box(s+.16,t.drop||3,a+.16,0,-(t.drop||3)+.12,0,n,13220767,.7,2.4),t.kiosk){i.roof.quad(St(-s/2-.4,r,a/2+.5),St(s/2+.4,r,a/2+.5),St(s/2+.4,r+.7,-a/2-.3),St(-s/2-.4,r+.7,-a/2-.3),n,t.roof,1.7);return}let h=L_(i,t,n,r,t.roof),f=Math.max(1,Math.round(s/2.3));for(let d=0;d<o;d++)for(let g=0;g<f;g++){let y=(g-(f-1)/2)*(s/f),m=d*l+l*.55;d===0&&g===f>>1?(i.misc.box(1.15,1.95,.1,y,0,a/2+.02,n,Id),i.misc.box(.9,1.8,.14,y,0,a/2+.04,n,t.shutter,.75)):Ph(i,y,m,a/2,0,n,t.shutter,e),Ph(i,y,m,-a/2,Math.PI,n,t.shutter,e)}let u=a>5?2:1;for(let d of[-1,1])for(let g=0;g<o;g++)for(let y=0;y<u;y++)Ph(i,d*s/2,g*l+l*.58,(y-(u-1)/2)*a*.5,d*Math.PI/2,n,t.shutter,e,!t.k||t.k<.6);if(i.wall.box(.6,1.1,.6,s*.24,r+h*.5,-a*.12,n,15129286),i.misc.box(.78,.12,.78,s*.24,r+h*.5+1.1,-a*.12,n,12083774),!t.id&&o>1&&t.k>.45){let d=s*(t.k>.75?.9:.5),g=l*(o-1);i.misc.box(d,.14,1.15,0,g-.07,a/2+.57,n,14866630),i.misc.box(d,.07,.07,0,g+.85,a/2+1.1,n,5527644);for(let y=0;y<=6;y++)i.misc.box(.05,.85,.05,(y/6-.5)*d,g,a/2+1.1,n,5527644)}if(!t.id&&t.area>90&&t.k<.28){i.misc.box(s*.7,.12,1.9,0,2.35,a/2+.95,n,16777215),i.roof.box(s*.74,.1,2.1,0,2.47,a/2+1,n,t.roof);for(let d of[-1,0,1])i.misc.box(.14,2.35,.14,d*s*.33,0,a/2+1.75,n,14208440)}}function D_(i,t,e,n,s,r,a,o){let l=i.u.length;i.quad(t,e,n,s,r,a,1.7,.72,1);let c=t.distanceTo(e);[[0,t.y],[c,e.y],[c,n.y],[0,t.y],[c,n.y],[0,s.y]].forEach(([h,f],u)=>{i.u[l+u*2]=(o+h)/1.7,i.u[l+u*2+1]=f/1.7})}function oa(i,t,e,n,s,r,a){let o=fn(r),l=0,c=[0];for(let g=1;g<t.length;g++)c.push(l+=Math.hypot(t[g][0]-t[g-1][0],t[g][1]-t[g-1][1]));let h=Math.ceil(l/.42),f=[],u=0;for(let g=0;g<=h;g++)u=u*.8+(o()-.5)*.42-(o()<.05?.7:0),f.push(Math.max(.35,e(g/h)+u));let d=g=>{let y=1;for(;y<c.length-1&&c[y]<g;)y++;let m=(g-c[y-1])/(c[y]-c[y-1]||1),p=t[y-1],M=t[y],S=c[y]-c[y-1]||1;return[p[0]+(M[0]-p[0])*m,p[1]+(M[1]-p[1])*m,-(M[1]-p[1])/S,(M[0]-p[0])/S]};for(let g=0;g<h;g++){let y=d(g/h*l),m=d((g+1)/h*l),p=f[g],M=f[g+1],S=13680539,v=a&&a(g/h),b=(I,_,T)=>St(I[0]+I[2]*_*n/2,T,I[1]+I[3]*_*n/2),E=(I,_,T)=>{for(let A of[1,-1]){let P=A>0?y:m,U=A>0?m:y;D_(i.wall,b(P,A,I),b(U,A,I),b(U,A,A>0?T:_),b(P,A,A>0?_:T),s,S,(A>0?g:h-g)*l/h)}i.wall.quad(b(y,1,_),b(m,1,T),b(m,-1,T),b(y,-1,_),s,14208178,1.5),i.wall.quad(b(y,-1,I),b(y,1,I),b(y,1,_),b(y,-1,_),s,10720889,1.5),i.wall.quad(b(m,1,I),b(m,-1,I),b(m,-1,T),b(m,1,T),s,10720889,1.5)};v?(v[0]>-1&&E(-1.5,v[0],v[0]),p>v[1]+.3&&E(v[1],p,M)):E(-1.5,p,M)}}function U_(i){let t=Math.max(ii,Ve(dn.x,dn.z))-.1,e=_n(dn.x-Math.sin(dn.ry)*3.4,t,dn.z-Math.cos(dn.ry)*3.4,dn.ry,.94),n=(r,a,o,l,c,h=9)=>Array.from({length:h+1},(f,u)=>{let d=l+(c-l)*u/h;return[r+Math.cos(d)*o,a+Math.sin(d)*o]}),s=Math.PI;for(let r of[-1,1])oa(i,n(r*4.7,3.4,2.3,r>0?-s*.55:s*1.55,r>0?s*1.05:-s*.05,12),a=>8.2+Math.sin(a*7+r)*.9-(r<0&&a>.62?(a-.62)*13:0),.62,e,50+r,a=>a>.42&&a<.52?[2.6,4.6]:null);oa(i,[[-2.6,3.7],[2.6,3.7]],r=>5.4+Math.abs(r-.5)*5.5,.7,e,61,r=>r>.27&&r<.73?[.7,4.6]:null);for(let r of[-1,1])oa(i,[[r*5.6,1.5],[r*5.6,-6],[r*5.4,-9.5]],a=>(r>0?8.4-a*2.4:7.2-a*3.6)+Math.sin(a*15)*.4,.7,e,70+r,a=>a>.45&&a<.55?[0,2.4]:null);return oa(i,n(0,-8.4,5.4,s*1.98,s*1.02,14),r=>7.4-Math.abs(r-.35)*4.5,.7,e,80),oa(i,[[-6.2,3],[-11.5,2.4],[-11.8,-3.5],[-7,-4]],r=>2.6+Math.sin(r*9)*.9,.5,e,90,r=>r>.12&&r<.2?[.6,2]:null),{x:dn.x,z:dn.z}}function Dd(i){let t=fn(9),e={wall:new ue,plain:new ue,roof:new ue,misc:new ue,glow:new ue};Pl.forEach(A=>Pd(e,A,t)),U_(e);let n=Ie.wall;for(let A=0;A<n.length-2;A+=2){let P=St(n[A],-2.4,n[A+1]),U=St(n[A+2],-2.4,n[A+3]),k=U.clone().setY(ii),D=P.clone().setY(ii);Ve((P.x+U.x)/2,(P.z+U.z)/2)>.62||(e.wall.quad(P,U,k,D,zt,14207662,2,.5,1),e.wall.quad(U,P,D,k,zt,14207662,2,.5,1))}let s=Ie.coast,r=A=>{let P=s[Math.max(0,A-1)],U=s[Math.min(s.length-1,A+1)],k=Math.hypot(U[0]-P[0],U[1]-P[1])||1,D=-(U[1]-P[1])/k,V=(U[0]-P[0])/k;return Ve(s[A][0]+D*5,s[A][1]+V*5)>Ve(s[A][0]-D*5,s[A][1]-V*5)&&(D=-D,V=-V),[D,V]},a=[13401941,13481610,13401941,15776060,14206880],o=-9,l=[];for(let A=6;A<s.length-4;A++){let[P,U]=s[A];if(A-o<5||t()<.45)continue;let[k,D]=r(A),V=P-k*2.6,Z=U-D*2.6;if(Ve(V,Z)>.6||Math.hypot(V-5,Z+33)<11||Math.hypot(V-dn.x,Z-dn.z)<14||Pl.some(Mt=>Math.hypot(Mt.x-V,Mt.z-Z)<Math.max(Mt.w,Mt.d)*Be*.62+2.2)||["konoba","bikes","boats"].some(Mt=>Math.hypot(Pn[Mt].x-V,Pn[Mt].z-Z)<11))continue;o=A;let J=Math.atan2(k,D),rt=_n(V,ii,Z,J),$=5+t()*3.5,nt=a[t()*5|0],st=nt===13401941?e.roof:e.misc;l.push([V,Z]),st.quad(St(-$/2,1.35,1.9),St($/2,1.35,1.9),St($/2,1.85,-1.7),St(-$/2,1.85,-1.7),rt,nt,1.1),e.misc.quad(St($/2,1.34,1.9),St(-$/2,1.34,1.9),St(-$/2,1.84,-1.7),St($/2,1.84,-1.7),rt,9402972);for(let Mt of[-1,0,1])for(let R of[-1,1])e.misc.box(.1,R>0?1.36:1.8,.1,Mt*($/2-.2),0,R*1.6,rt,8018492);for(let Mt=0;Mt<6;Mt++)e.misc.box(.55,.4,.55,-$/2+.8+Mt%3*($-1.6)/2,0,Mt>2?.8:-.7,rt,Mt%2?16183264:12159582)}let c=[16053490,16053490,3159612,9410204,3104655,11680300,14926394],h=Ie.street;for(let A=4;A<h.length-3;A+=1){if(t()<.62)continue;let P=h[A],U=h[A+1],k=Math.atan2(U[0]-P[0],U[1]-P[1]),D=P[0]+Math.cos(k)*1.75,V=P[1]-Math.sin(k)*1.75,Z=t()<.2;if(Pl.some($=>Math.hypot($.x-D,$.z-V)<Math.min($.w,$.d)*Be*.5+1.4))continue;let J=_n(D,Al(D,V),V,k),rt=Z?16053490:c[t()*c.length|0];e.misc.box(.86,Z?.78:.36,Z?2.3:2,0,.14,0,J,rt,.75),Z?e.misc.box(.88,.26,.5,0,.6,.75,J,2239024):e.misc.box(.74,.27,1.05,0,.5,-.1,J,2239024)}let f=[],u=new ue,d=(A,P,U,k=!0)=>{k&&(e.misc.box(.08,1.9,.08,A,P,U,zt,3488061),e.glow.box(.17,.26,.17,A,P+1.92,U,zt,16777215,1.3),u.quad(St(A-3.4,P+.07,U+3.4),St(A+3.4,P+.07,U+3.4),St(A+3.4,P+.07,U-3.4),St(A-3.4,P+.07,U-3.4),zt,16777215,6.8)),f.push(A,P+(k?2.05:0),U)};for(let A=5;A<s.length-3;A+=5){let[P,U]=r(A),k=s[A][0]-P*.7,D=s[A][1]-U*.7;Ve(k,D)<.6&&d(k,ii,D)}let g={stone:pd(),roof:md(),glow:gd()},y=A=>new On({vertexColors:!0,map:A||null}),m={misc:y(),glow:new Pi({vertexColors:!0,color:3359309}),halo:new Xs({map:g.glow,color:16757611,size:3,transparent:!0,opacity:0,depthWrite:!1,blending:Ys}),disc:new Pi({map:g.glow,color:16754002,transparent:!0,opacity:0,depthWrite:!1,blending:Ys,fog:!1})},p=y(g.stone),M=y(g.roof),S={};for(let A of["konoba","bikes","workshop"]){let P=Pn[A],U=new $n;U.position.set(P.x,P.y,P.z),U.rotation.y=P.ry,U.scale.setScalar(Be),i.add(U);let k=S[A]={group:U};if(P.awning){let D=new ue,V=9,Z=P.w*.94;for(let J=0;J<V;J++){let rt=(J-(V-1)/2)*(Z/V);D.box(Z/V,.07,1.75,rt,0,.87,zt,P.awning[J%2]),D.box(Z/V,.26,.05,rt,-.2,1.73,zt,P.awning[J%2])}k.awning=D.mesh(m.misc),k.awning.matrixAutoUpdate=!0,k.awning.position.set(0,2.5,P.d/2+.04),k.awning.rotation.x=.26,U.add(k.awning)}{let D={wall:new ue,plain:new ue,roof:new ue,misc:new ue,glow:new ue};Pd(D,{x:A==="workshop"?-P.w/2-1.6:P.w/2-1.5,y:A==="workshop"?0:P.h+.15,z:0,ry:0,scale:1,w:2.8,h:2.3,d:2.8,drop:A==="workshop"?3:.6,floors:1,stone:!0,wall:P.wall,roof:P.roof,shutter:P.shutter,id:1,k:.3},t),k.annex=new $n,k.annex.add(D.wall.mesh(p),D.roof.mesh(M),D.misc.mesh(m.misc),D.glow.mesh(m.glow,!1,!1)),k.annex.visible=!1,U.add(k.annex)}{let D=new ue,V=P.d/2+.4,Z=Math.min(2.6,P.d*.27+.25),J=(rt,$)=>St(rt,P.h+Z*$+.05,V*(1-$));D.quad(J(-1.7,.2),J(.5,.12),J(.7,.82),J(-1.5,.9),zt,4161456),D.quad(J(1,.3),J(2,.26),J(1.95,.7),J(1.05,.74),zt,4008994),k.tarp=D.mesh(m.misc),k.tarp.visible=!1,U.add(k.tarp)}}let v=Pn.konoba,b=_n(v.x,v.y,v.z,v.ry,Be);for(let A=0;A<14;A++){let P=A/13,U=St((P-.5)*8,2.9-Math.sin(P*Math.PI*2)**2*.35,v.d/2+3.4).applyMatrix4(b);d(U.x,U.y,U.z,!1)}{let A=new ue;for(let P of[-4,0,4])A.box(.08,2.95,.08,P,0,v.d/2+3.4,zt,7162931);S.konoba.poles=A.mesh(m.misc),S.konoba.group.add(S.konoba.poles)}i.add(e.wall.mesh(p),e.plain.mesh(m.misc),e.roof.mesh(M),e.misc.mesh(m.misc),e.glow.mesh(m.glow,!1,!1));let E=u.mesh(m.disc,!1,!1);E.renderOrder=2,i.add(E);let I=new _e;I.setAttribute("position",new fe(f,3));let _=new Ar(I,m.halo);_.renderOrder=4,_.matrixAutoUpdate=!1,i.add(_);let T=Object.entries(Pn).map(([A,P])=>{let U=new Me(new Di((P.w+1)*Be,(P.h+2.4)*Be,(P.d+3)*Be));return U.position.set(P.x,P.y+(P.h/2+1)*Be,P.z),U.rotation.y=P.ry,U.updateMatrixWorld(),U.userData.id=A,U});return{mats:m,parts:S,hit:T,tex:g,sea:r,overlays:[E,_]}}var la={uSwayT:{value:0},uSway:{value:.03},uDir:{value:new Ft(0,-1)}};function Ud(i){let t=new On({vertexColors:!0});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,la),e.vertexShader=`varying vec3 vO; uniform float uSwayT,uSway; uniform vec2 uDir;
`+e.vertexShader.replace("#include <project_vertex>",`
      vec4 mvPosition=instanceMatrix*vec4(transformed,1.); vO=mvPosition.xyz; float ph=instanceMatrix[3].x*.31+instanceMatrix[3].z*.43;
      float hh=max(0.,transformed.y); float g=.6+.55*sin(uSwayT*1.7+ph)+.2*sin(uSwayT*4.3+ph*2.+transformed.x*2.);
      mvPosition.xz+=uDir*uSway*g*hh*hh*${i.toFixed(3)}; mvPosition=modelViewMatrix*mvPosition; gl_Position=projectionMatrix*mvPosition;`),e.fragmentShader=`varying vec3 vO; float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
      float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float dl=length(vViewPosition0()); float w1=1.-smoothstep(140.,330.,dl), w2=1.-smoothstep(45.,120.,dl);
      float c=1.; if(w1>0.) c*=mix(1.,.38+1.24*n3(vO*vec3(1.9,2.6,1.9)),w1); if(w2>0.) c*=mix(1.,.45+1.1*n3(vO*6.5),w2); diffuseColor.rgb*=c;`).replace(/vViewPosition0\(\)/g,"vO-cameraPosition")},t}function Xi(i,t,e,n,s,r,a,o,l,c){let h=new pi(1,c),f=h.attributes.position,u={};for(let S=0;S<f.count;S++){let v=[f.getX(S),f.getY(S),f.getZ(S)].map(E=>E.toFixed(2)).join(),b=u[v]=u[v]||.74+a()*.46;f.setXYZ(S,f.getX(S)*b,f.getY(S)*b,f.getZ(S)*b)}let d=new Lt(o),g=new Lt(l),y=_n(t,e,n).scale(St(s,r,s)),m=i.c.length,p=i.u.length,M=i.p.length;i.add(h,y,16777215);for(let S=0;S<f.count;S++){let v=Math.min(1,Math.max(0,f.getY(S)*.6+.42)),b=d.clone().lerp(g,v);i.c[m+S*3]=b.r,i.c[m+S*3+1]=b.g,i.c[m+S*3+2]=b.b,i.u[p+S*2]=(i.p[M+S*3]+i.p[M+S*3+1]*.7)*.3,i.u[p+S*2+1]=(i.p[M+S*3+2]+i.p[M+S*3+1]*.5)*.3}}function Nd(i,t){let e=fn(42),n={p:[new ue,new ue],m:[new ue,new ue]},s=4018736,r=9674844,a=3622956,o=7373388;n.p[0].add(new Kn(.06,.11,1.5,5,1,!0).translate(0,.6,0),zt,7164994),Xi(n.p[0],0,1.5,0,.95,.66,e,s,r,1),Xi(n.p[0],.45,1.95,.2,.52,.42,e,s,r,1),Xi(n.p[0],-.38,1.85,-.3,.56,.44,e,s,r,1),Xi(n.p[1],0,1.4,0,1.08,.9,e,s,r,0),Xi(n.p[1],.3,1.95,.05,.6,.5,e,s,r,0),Xi(n.m[0],0,.42,0,1,.82,e,a,o,1),Xi(n.m[0],.45,.62,-.3,.55,.5,e,a,o,0),Xi(n.m[1],0,.42,0,1.1,.92,e,a,o,0);let l={p:n.p.map(M=>M.geo()),m:n.m.map(M=>M.geo())},c={p:Ud(.05),m:Ud(.03)},h=new Map,f=96,u=Wi.length/4*t|0;for(let M=0;M<u;M++){let S=M*4,v=Wi[S]/20-1e3,b=Wi[S+1]/20-1e3,E=Math.floor(v/f)+","+Math.floor(b/f);h.has(E)||h.set(E,{p:[],m:[]}),h.get(E)[Wi[S+3]>=1e3?"p":"m"].push([v,b,Wi[S+2]/200,Wi[S+3]%1e3/999])}let d=new re,g=new hn,y=St(0,1,0),m=new Lt,p=[];for(let M of h.values())for(let S of["p","m"]){let v=M[S];if(!v.length)continue;let b=new wn,E=new rs(l[S][0],c[S],v.length);v.forEach(([I,_,T,A],P)=>{let U=Ve(I,_)-.15;d.compose(St(I,U,_),g.setFromAxisAngle(y,A*40),St(T*1.12,T*(.95+A*.4),T*1.12)),E.setMatrixAt(P,d),m.setRGB(.92+A*.34,.95+A*.26,.88+A*.2),E.setColorAt(P,m),b.expandByPoint(St(I-3,U-1,_-3)),b.expandByPoint(St(I+3,U+6,_+3))}),E.boundingSphere=b.getBoundingSphere(new En),E.castShadow=!0,E.matrixAutoUpdate=!1,i.add(E),p.push({im:E,lod:l[S],kind:S,s:E.boundingSphere})}return{update(M){for(let S of p){let v=M.position.distanceTo(S.s.center)-S.s.radius,b=v>62?1:0;S.im.geometry!==S.lod[b]&&(S.im.geometry=S.lod[b]),S.im.castShadow=S.kind==="p"?v<260:v<60}}}}var Fd=(i,t)=>[-(i-700)/2,-(t-150)/2],$i=Ie.street,Ll=[0];for(let i=1;i<$i.length;i++)Ll.push(Ll[i-1]+Math.hypot($i[i][0]-$i[i-1][0],$i[i][1]-$i[i-1][1]));var Od=Ll[Ll.length-1],qi={x:0,z:0,tx:0,tz:0};function Lh(i,t){let e=Math.max(0,Math.min(.9999,i))*($i.length-1),n=e|0,s=e-n,r=$i[n],a=$i[n+1],o=Math.hypot(a[0]-r[0],a[1]-r[1])||1;qi.tx=(a[0]-r[0])/o,qi.tz=(a[1]-r[1])/o;let l=qi.tx>0?-1:1;return qi.x=r[0]+(a[0]-r[0])*s+qi.tz*t*l,qi.z=r[1]+(a[1]-r[1])*s-qi.tx*t*l,qi}var Bd=[14840411,15921126,3899041,15774796,5940620,14248586,5070735,16777215,10208472].map(i=>new Lt(i)),kd=[13212530,15255968,12093023,15785906,14265219].map(i=>new Lt(i)),Il=170,Dh=32,si=.66;function ca(i,t,e,n,s,r,a=zt){let l=h=>e/2*(h<0?1-.16*h*h:1-Math.pow(h,2.3)),c=(h,f,u)=>{let d=-1+2*h/9;return u?St(f*l(d),n*(1+.28*Math.max(0,d)**2),d*t/2):St(f*l(d)*.55,-n*.45,d*t*.43)};for(let h=0;h<9;h++){i.quad(c(h+1,1,0),c(h,1,0),c(h,1,1),c(h+1,1,1),a,s,2,.7,1),i.quad(c(h,-1,0),c(h+1,-1,0),c(h+1,-1,1),c(h,-1,1),a,s,2,.7,1);let f=St(0,-n*.14,0);i.quad(c(h,-1,1).add(f),c(h,1,1).add(f),c(h+1,1,1).add(f),c(h+1,-1,1).add(f),a,r),i.quad(c(h,1,1),c(h,1,1).multiply(St(.88,1,1)),c(h+1,1,1).multiply(St(.88,1,1)),c(h+1,1,1),a,16777215),i.quad(c(h,-1,1).multiply(St(.88,1,1)),c(h,-1,1),c(h+1,-1,1),c(h+1,-1,1).multiply(St(.88,1,1)),a,16777215)}i.quad(c(0,1,0),c(0,-1,0),c(0,-1,1),c(0,1,1),a,s,2,.7,1)}function zd(i,t,e,n){var Qt;let s=fn(314),r=(it,ht,xt=!0)=>{let wt=new rs(it.geo(),t,ht);return wt.castShadow=xt,wt.frustumCulled=!1,wt.matrixAutoUpdate=!1,wt.count=0,wt.instanceColor=new di(new Float32Array(ht*3).fill(1),3),wt.instanceMatrix.setUsage(Qr),i.add(wt),wt},a=(it,ht,xt,wt,Dt,O,kt=1,Pt=kt)=>{let C=it.instanceMatrix.array,x=ht*16,L=Math.cos(O),B=Math.sin(O);C[x]=L*kt,C[x+1]=0,C[x+2]=-B*kt,C[x+3]=0,C[x+4]=0,C[x+5]=Pt,C[x+6]=0,C[x+7]=0,C[x+8]=B*kt,C[x+9]=0,C[x+10]=L*kt,C[x+11]=0,C[x+12]=xt,C[x+13]=wt,C[x+14]=Dt,C[x+15]=1},o=new ue;o.add(new Kn(.13,.17,.52,6).translate(0,.42,0),zt,9076856),o.add(new Kn(.15,.21,.5,6).translate(0,.86,0),zt,16777215);let l=new ue;l.add(new pi(.16,1).translate(0,1.27,0),zt,16777215),l.add(new Kn(.1,.22,.08,7).translate(0,1.38,0),zt,16773320);let c=r(o,Il),h=r(l,Il,!1),f=[];for(let it=0;it<Il;it++)f.push({o:.03+Math.pow(s(),.8)*.94,R:1.1+s()*1.5,v:(.42+s()*.4)/Od*(s()<.5?-1:1),ph:s()*9,s:.92+s()*.2,stop:0}),c.setColorAt(it,Bd[s()*Bd.length|0]),h.setColorAt(it,kd[s()*kd.length|0]);let u=new ue,d=new Ur(.25,.035,5,12).rotateY(Math.PI/2);u.add(d,_n(0,.28,-.38),3159098),u.add(d,_n(0,.28,.38),3159098),u.box(.05,.06,.62,0,.5,0,zt,16777215),u.box(.05,.42,.05,0,.3,-.12,zt,16777215),u.box(.05,.42,.05,0,.42,.34,zt,16777215),u.box(.42,.05,.05,0,.82,.34,zt,3159098),u.box(.14,.05,.24,0,.72,-.14,zt,3159098);let g=r(u,Dh),y=[3112872,14840411,15774796,5940620].map(it=>new Lt(it));for(let it=0;it<Dh;it++)g.setColorAt(it,y[it%4]);let m=new ue;m.add(new Kn(.46,.46,.06,10).translate(0,.68,0),zt,16447212),m.box(.08,.68,.08,0,0,0,zt,5982778);for(let it of[-1,1])m.box(.34,.06,.34,it*.72,.4,0,zt,11107671),m.box(.06,.5,.34,it*.88,.4,0,zt,11107671),m.box(.28,.4,.28,it*.72,0,0,zt,9134659);let p=new ue;p.box(.06,2.1,.06,0,0,0,zt,9134659);for(let ht=0;ht<8;ht++){let xt=ht/8*6.283,wt=(ht+1)/8*6.283,Dt=ht%2?16777215:15915460;p.tri(St(Math.cos(wt)*1.12,1.9,Math.sin(wt)*1.12),St(Math.cos(xt)*1.12,1.9,Math.sin(xt)*1.12),St(0,2.4,0),zt,Dt),p.tri(St(Math.cos(xt)*1.12,1.9,Math.sin(xt)*1.12),St(Math.cos(wt)*1.12,1.9,Math.sin(wt)*1.12),St(0,2.38,0),zt,Dt,2,.7)}let M=r(m,12),S=r(p,40),v=(()=>{let it=new ue;return it.box(.62,.05,1.5,0,0,0,zt,16777215),r(it,28,!1)})(),b=Pn.konoba,E=_n(b.x,b.y,b.z,b.ry,Be),I=[],_=[];for(let it=0;it<12;it++){let ht=(Qt=[2,1,3,0,4,5][it/2|0])!=null?Qt:0,xt=St(-3.6+ht*1.45,0,b.d/2+.95+it%2*1.35).applyMatrix4(E);I.push(xt),a(M,it,xt.x,xt.y,xt.z,b.ry,Be);for(let wt of[-1,1])_.push({x:xt.x+Math.cos(b.ry)*.72*wt*Be,y:xt.y+.02,z:xt.z-Math.sin(b.ry)*.72*wt*Be,ry:b.ry-wt*Math.PI/2})}M.instanceMatrix.needsUpdate=!0;let T=[14840411,15774796,3906483,16777215,5940620].map(it=>new Lt(it)),A=[];for(let it=0;it<28;it++){let ht=s(),xt=512+ht*50-4-s()*11,wt=66+ht*92,[Dt,O]=Fd(xt,wt);A.push({x:Dt,z:O,y:Math.max(.12,Ve(Dt,O)),ry:-1.1+s()*.5}),a(v,it,Dt,A[it].y+.03,O,A[it].ry,si),v.setColorAt(it,T[s()*5|0])}v.instanceMatrix.needsUpdate=!0;for(let it=0;it<40;it++)S.setColorAt(it,it<12?new Lt(16774886):T[s()*5|0]);let P=Pn.bikes,U=_n(P.x,P.y,P.z,P.ry,Be),k=[];for(let it=0;it<16;it++){let ht=St(-2.1+it%8*.6,0,P.d/2+.8+(it>>3)*1.15).applyMatrix4(U);k.push({x:ht.x,y:ht.y,z:ht.z,ry:P.ry+.25})}let D=it=>{let ht=new ue;it(ht);let xt=ht.mesh(t);return xt.matrixAutoUpdate=!0,xt.frustumCulled=!0,i.add(xt),xt},V=(it,ht)=>xt=>{ca(xt,6,1.9,.75,it,12159582),xt.box(1.05,.42,2,0,.62,-.1,zt,16315626),xt.box(.08,7,.08,0,.6,.6,zt,15262422),xt.box(.07,.07,2.7,0,1.45,-.75,zt,15262422);for(let wt of[0,1]){let Dt=(O,kt,Pt,C)=>wt?xt.tri(O,Pt,kt,zt,C):xt.tri(O,kt,Pt,zt,C);Dt(St(0,1.6,.52),St(0,7.3,.55),St(.12,1.6,-2),ht),Dt(St(0,1.3,2.7),St(0,6.6,.68),St(.18,1.4,.8),16775920)}},Z=[D(V(16184040,16775142)),D(V(2574182,16775920)),D(V(16184040,15911328))].map((it,ht)=>({mesh:it,at:[[14,20,.5],[-34,34,-.7],[-92,52,1.1]][ht],from:[[-760,120],[-820,60],[-700,160]][ht],p:0,L:6,side:1})),J=[...Array(18)].map((it,ht)=>{let xt=9+(ht*5.7|0),wt=Ie.coast[Math.min(Ie.coast.length-4,xt)],[Dt,O]=n(Math.min(Ie.coast.length-4,xt));return[wt[0]+Dt*1.9,wt[1]+O*1.9,Math.atan2(Dt,O)+Math.PI+(s()-.5)*.4,[16184040,16184040,3899041,13129021][s()*4|0]]}).filter(it=>Ve(it[0],it[1])<-.4).map(([it,ht,xt,wt])=>({mesh:D(Dt=>{ca(Dt,2.9,1.1,.42,wt,12159582),Dt.box(.8,.07,.3,0,.36,-.3,zt,9134659),Dt.box(.8,.07,.3,0,.36,.55,zt,9134659),Dt.box(.24,.5,.2,0,.25,-1.5,zt,3488061)}),x:it,z:ht,ry:xt})),rt=D(it=>{ca(it,13,4.4,1.25,16184040,9411235),it.box(4.46,.24,11,0,.62,-1,zt,3112872),it.box(3.6,1.15,6.4,0,1.1,-1.5,zt,16777215,.9),it.box(3.66,.42,6,0,1.55,-1.5,zt,2900819),it.box(2.9,1,2.4,0,2.25,.1,zt,16777215),it.box(2.96,.42,2.2,0,2.62,.12,zt,2900819),it.box(.9,1.3,1,0,2.25,-3,zt,13129021),it.box(.92,.3,1.02,0,3.3,-3,zt,3488061),it.box(.06,1.4,.06,0,3.2,.3,zt,3488061)}),$=new Ir([[712,196],[730,172],[800,120],[960,40],[1300,-40],[1750,-80],[2300,-60]].map(it=>{let ht=Fd(...it);return St(ht[0],0,ht[1])})),nt=D(it=>{ca(it,19,5,1.7,16513782,12159582),it.box(3.7,1.2,10,0,1.5,-1.4,zt,16777215),it.box(3.76,.5,9.4,0,1.95,-1.4,zt,2372157),it.box(3,1.1,5.6,0,2.7,-1.4,zt,16777215),it.box(3.06,.45,5.2,0,3.1,-1.4,zt,2372157),it.box(1.6,.12,2.6,0,4,-1.6,zt,16777215),it.box(.08,1.3,.08,0,4,-1.6,zt,13685976)}),st={mesh:nt,at:[-150,74,.9],from:[-900,90],p:0},Mt=(it,ht,xt,wt)=>{let Dt=new zr;Dt.setAttribute("position",new Pe(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,1]),3)),Dt.setIndex([0,2,1,0,3,2]);let O=new di(new Float32Array(it*4),4),kt=new di(new Float32Array(it*4),4);O.setUsage(Qr),kt.setUsage(Qr),Dt.setAttribute("a",O),Dt.setAttribute("b",kt),Dt.instanceCount=0;let Pt=new Me(Dt,new Ne({uniforms:xt,transparent:!0,depthWrite:!1,blending:wt,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-40,vertexShader:"attribute vec4 a,b; varying vec2 u; varying float o; varying vec2 w; void main(){ u=position.xz; o=b.z; float c=cos(a.w),s=sin(a.w); vec2 q=position.xz*b.xy; vec3 p=vec3(a.x+q.x*c+q.y*s,a.y,a.z-q.x*s+q.y*c); w=p.xz; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:ht}));return Pt.frustumCulled=!1,i.add(Pt),{m:Pt,a:O.array,b:kt.array,n:0,put(C,x,L,B,Y,pt,gt){if(this.n>=it)return;let Q=this.n++*4;this.a[Q]=C,this.a[Q+1]=x,this.a[Q+2]=L,this.a[Q+3]=B,this.b[Q]=Y,this.b[Q+1]=pt,this.b[Q+2]=gt},done(){Dt.instanceCount=this.n,O.needsUpdate=kt.needsUpdate=!0,this.n=0}}},R=Mt(70,"varying vec2 u; varying float o; varying vec2 w; void main(){ float d=dot(u,u); gl_FragColor=vec4(0.,.012,.03,o*(1.-smoothstep(.15,1.,d))); }",{},mi),N={t:{value:e.rip},T:{value:0},L:{value:1}},H=Mt(8,`varying vec2 u; varying float o; varying vec2 w; uniform sampler2D t; uniform float T,L; void main(){ float k=1.-(u.y*.5+.5), x=abs(u.x); // k: 0 at the stern, 1 at the tail
    float n=texture2D(t,w*.11+T*.01).b*.6+texture2D(t,w*.37).b*.4, arm=1.-smoothstep(0.,.16+.1*k,abs(x-.10-k*.72)), core=1.-smoothstep(.05,.22+.1*k,x); float f=(arm*.7*(1.-k)+core*(1.-smoothstep(.1,.75,k)))*smoothstep(.34,.66,n+.12*(1.-k)); gl_FragColor=vec4(vec3(.85,.9,.93)*L,clamp(f*o,0.,.9));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`,N,mi);R.m.renderOrder=2,H.m.renderOrder=3;let ot=new Map,X=(it,ht,xt,wt,Dt,O=0)=>{let kt=ht.position,Pt=ot.get(it)||{x:kt.x,z:kt.z,s:0},C=Dt>0?Math.min(30,Math.hypot(kt.x-Pt.x,kt.z-Pt.z)/Dt):0;if(Pt.s+=(Math.min(1,C/5)-Pt.s)*Math.min(1,Dt*2),C>.2&&(Pt.d=Math.atan2(kt.x-Pt.x,kt.z-Pt.z)),Pt.x=kt.x,Pt.z=kt.z,ot.set(it,Pt),Pt.s>.04){let x=xt*1.9,L=Pt.d||0;H.put(kt.x-Math.sin(L)*(x+xt*.1),.1+O,kt.z-Math.cos(L)*(x+xt*.1),L,wt*2.6,x,Pt.s)}},q=(it,ht,xt,wt,Dt,O=1)=>{let kt=Math.cos(wt),Pt=Math.sin(wt),C=e.at(ht+Pt*Dt/2,xt+kt*Dt/2),x=e.at(ht-Pt*Dt/2,xt-kt*Dt/2),L=e.at(ht+kt,xt-Pt),B=e.at(ht-kt,xt+Pt);it.position.set(ht,(C+x)/2,xt),it.rotation.set(Math.atan2(x-C,Dt)*.9,wt,Math.atan2(L-B,2)*.55*O,"YXZ")},lt=it=>it*it*(3-2*it),ct={t:-1,c:-1},mt=Array.from({length:241},(it,ht)=>{let xt=Lh(ht/240,1.2);return Al(xt.x,xt.z)+.03}),Tt=it=>{let ht=Math.max(0,Math.min(239.99,it*240)),xt=ht|0;return mt[xt]+(mt[xt+1]-mt[xt])*(ht-xt)},jt=34,$t=[],Bt=new ue;ca(Bt,6,1.9,.75,16315886,12159582),Bt.box(1.1,.4,2.2,0,.62,-.1,zt,16777215),Bt.box(1.14,.16,1.5,0,.74,-.1,zt,2899016),Bt.box(.07,7.4,.07,0,.6,.6,zt,15526628),Bt.box(.22,.2,2.6,0,1.35,-.75,zt,4022150),Bt.box(.9,.04,.03,0,4.6,.6,zt,15526628),Bt.box(1.3,.05,1.1,0,1.6,-2.1,zt,4022150);let ae=r(Bt,jt);{let it=fn(8),ht=[];for(let xt=6;xt<Ie.coast.length-5;xt++){let wt=Ie.coast[xt],[Dt,O]=n(xt),kt=wt[0]+Dt*4.1,Pt=wt[1]+O*4.1;Ve(kt,Pt)>-.8||Ve(kt+Dt*3,Pt+O*3)>-1||Math.hypot(kt-2,Pt+26)<13||Math.hypot(kt-dn.x,Pt-dn.z)<16||ht.some(C=>Math.hypot(C.x-kt,C.z-Pt)<2.7)||xt%17>10||ht.push({x:kt,z:Pt,ry:Math.atan2(Dt,O),s:.95+it()*.35,o:it()})}ht.sort((xt,wt)=>xt.o-wt.o),$t.push(...ht.slice(0,jt))}return{ferry:rt,overlays:[R.m,H.m],update(it,ht,xt){let wt=0,Dt=Math.min(118,Math.round(ht.crowd*118)),O=Math.min(8,ht.riders);for(let x=0;x<Dt;x++){let L=f[x];L.stop>0?L.stop-=it:(L.o+=L.v*it,Math.random()<it*.03&&(L.stop=1.5+Math.random()*4)),L.o>.98?L.v=-Math.abs(L.v):L.o<.02&&(L.v=Math.abs(L.v));let B=Lh(L.o,L.R),Y=B.x,pt=B.z,gt=L.stop>0,Q=Math.sign(L.v),G=Tt(L.o)+(gt?0:Math.abs(Math.sin(xt*7+L.ph))*.04),tt=gt?L.ph:Math.atan2(B.tx*Q,B.tz*Q);a(c,wt,Y,G,pt,tt,L.s*si),a(h,wt,Y,G,pt,tt,L.s*si),wt++}let kt=0;for(let x=0;x<O;x++){let L=x%2?1:-1,B=((xt*2.1/Od+x*.137)*L%1+1)%1,Y=Lh(B,x%2?.5:-.5),pt=Y.x,gt=Y.z,Q=Tt(B),G=Math.atan2(Y.tx*L,Y.tz*L);a(g,kt++,pt,Q,gt,G,si),a(c,wt,pt,Q+.16,gt,G,.95*si,.8*si),a(h,wt,pt,Q+.13,gt,G,.95*si),wt++}let Pt=Math.min(k.length,ht.parked);for(let x=0;x<Pt&&kt<Dh;x++){let L=k[x];a(g,kt++,L.x,L.y,L.z,L.ry,si)}g.count=kt,g.instanceMatrix.needsUpdate=!0;for(let x=0;x<ht.diners&&x<ht.tables*2&&wt<Il;x++){let L=_[x*5%Math.max(1,ht.tables*2)];a(c,wt,L.x,L.y,L.z,L.ry,.95*si),a(h,wt,L.x,L.y,L.z,L.ry,.95*si),wt++}c.count=h.count=wt,c.instanceMatrix.needsUpdate=h.instanceMatrix.needsUpdate=!0;let C=Math.round(ht.beach*28);if(ct.t!==ht.tables||ct.c!==C){ct={t:ht.tables,c:C},M.count=ht.tables,v.count=C;let x=0;for(let L=0;L<ht.tables;L+=2){let B=I[L],Y=I[L+1];a(S,x,(B.x+Y.x)/2,B.y,(B.z+Y.z)/2,b.ry,1.02*Be),x++}for(let L=0;L<C;L++){let B=A[L];L%3!==2&&(a(S,x,B.x+.5,B.y-.05,B.z+.2,B.ry,.78,.6),x++)}S.count=x,S.instanceMatrix.needsUpdate=!0}{let x=Math.min($t.length,Math.round(ht.moored*jt));for(let B=0;B<x;B++){let Y=$t[B];a(ae,B,Y.x,e.at(Y.x,Y.z)+Math.sin(xt*1.3+Y.o*9)*.03,Y.z,Y.ry+Math.sin(xt*.5+Y.o*20)*.03,Y.s)}ae.count=x,ae.instanceMatrix.needsUpdate=!0;let L=ht.shadow;for(let B=0;B<x;B++){let Y=$t[B];R.put(Y.x-ht.sx,.07,Y.z-ht.sz,Y.ry,1.5,3.7,.5*L)}for(let B of J)ht.small&&R.put(B.x-ht.sx*.5,.06,B.z-ht.sz*.5,B.ry,.85,1.8,.45*L);if(Z.forEach((B,Y)=>{if(!B.mesh.visible)return;let pt=B.mesh.position;R.put(pt.x-ht.sx,.07,pt.z-ht.sz,B.mesh.rotation.y,1.5,3.7,.5*L),X("s"+Y,B.mesh,6,1.5,it)}),rt.visible){let B=rt.position;R.put(B.x-ht.sx*1.5,.07,B.z-ht.sz*1.5,rt.rotation.y,3.4,8,.6*L),X("f",rt,13,3.4,it)}if(nt.visible){let B=nt.position;R.put(B.x-ht.sx*2,.07,B.z-ht.sz*2,nt.rotation.y,4,11,.6*L),X("y",nt,19,3.6,it)}R.done(),H.done(),N.T.value=xt,N.L.value=ht.light}for(let x of J){let L=ht.small;x.mesh.visible=L,L&&q(x.mesh,x.x,x.z,x.ry,2.9)}Z.forEach((x,L)=>{let B=L<ht.sails?1:0;if(x.p+=Math.sign(B-x.p)*Math.min(Math.abs(B-x.p),it*ht.pace*.03),x.mesh.visible=x.p>.002,!x.mesh.visible)return;let Y=lt(x.p),pt=x.from[0]+(x.at[0]-x.from[0])*Y,gt=x.from[1]+(x.at[1]-x.from[1])*Y,Q=Math.atan2(x.at[0]-x.from[0],x.at[1]-x.from[1])+(B?0:Math.PI),G=Math.max(0,1-(1-x.p)*30);q(x.mesh,pt,gt,Q+(x.at[2]+Math.PI-Q)*G*(B?1:0)+0,6)});{let x=ht.yacht?1:0;if(st.p+=Math.sign(x-st.p)*Math.min(Math.abs(x-st.p),it*ht.pace*.03),nt.visible=st.p>.002,nt.visible){let L=lt(st.p);q(nt,st.from[0]+(st.at[0]-st.from[0])*L,st.from[1]+(st.at[1]-st.from[1])*L,2.6,19,.3)}}{let x=ht.hour,L=ht.ferry?x<8?1:x<10?1-lt((x-8)/2):x<12?0:x<14?lt((x-12)/2):1:1;if(rt.visible=L<.995,rt.visible){let B=$.getPoint(L),Y=$.getTangent(Math.min(.99,Math.max(.01,L)));q(rt,B.x,B.z,Math.atan2(-Y.x,-Y.z),13,.35)}}}}}var Se=i=>new Lt(i),sr={sunny:{wave:.24,speed:1,foam:.05,sway:.5,rain:0,vel:[0,-30,-4],cover:0,cloud:.3,fog:5e-4,sun:1,top:Se(4955100),hor:Se(12772082),sh:Se(3587508),dp:Se(737401),dir:[-.7,-.7]},jugo:{wave:.85,speed:1.35,foam:.35,sway:1.7,rain:.1,vel:[14,-30,14],cover:.72,cloud:.85,fog:.00125,sun:.5,top:Se(7637146),hor:Se(10727866),sh:Se(3907223),dp:Se(1326940),dir:[.7,.7]},bura:{wave:1.35,speed:1.9,foam:.95,sway:3.6,rain:.16,vel:[46,-9,-46],cover:.42,cloud:.55,fog:.00115,sun:.86,top:Se(6258588),hor:Se(10335430),sh:Se(3116955),dp:Se(865104),dir:[.7,-.7]},storm:{wave:2.15,speed:2.3,foam:1.25,sway:5.4,rain:.42,vel:[-8,-46,-34],cover:.94,cloud:1,fog:.0026,sun:.24,top:Se(2767436),hor:Se(4873581),sh:Se(2318443),dp:Se(665142),dir:[-.25,-1]}},fs=[[4.6,10139876,.5,5665960,2897480,.95,1254986,3100020,.22,1.25],[6.2,16760720,.85,12892368,7891556,.95,6197188,16172964,.62,.55],[7.6,16768168,1.22,11129582,7232839,.62,4954072,14214888,.95,.03],[12,16773332,1.4,12375786,9075292,.62,4955100,12772082,1,0],[16,16771005,1.34,10933490,7890512,.6,5085654,13361900,1,0],[18.6,16763790,1.45,15254698,8414542,.8,6000582,16240540,.9,.3],[20,16754533,1.25,14465200,9071192,1.05,6258872,16758916,.75,.8],[21.2,13215388,.55,9410756,5787224,1.15,3428748,13802130,.45,1.1],[22.6,10139876,.5,5665960,2897480,.95,1254986,3100020,.22,1.3]].map(i=>({h:i[0],sc:Se(i[1]),si:i[2],hs:Se(i[3]),hg:Se(i[4]),hi:i[5],top:Se(i[6]),hor:Se(i[7]),lum:i[8],lamp:i[9]})),Vd={high:{pr:2,sh:2048,every:1,seg:2.2,dens:1,post:1,mir:1},medium:{pr:1.5,sh:1024,every:2,seg:2.8,dens:.62},low:{pr:1,sh:0,every:9,seg:3.6,dens:.3}},rr=ta.lerp,vi=new F;function Hd(){let i=matchMedia("(pointer:coarse)").matches,t=navigator.deviceMemory||6,e=navigator.hardwareConcurrency||4;return t<=3||e<=3?"low":i&&(t<6||e<8)?"medium":"high"}async function Gd(i,t,e,n){let s=await ud(e,t==="low",n);Ld();let r=Vd[t]||Vd.high,a=1,o=new Ml({antialias:t==="medium",powerPreference:"high-performance",stencil:!1});o.toneMapping=Wr,o.toneMappingExposure=1,o.shadowMap.enabled=r.sh>0,o.shadowMap.type=as,o.shadowMap.autoUpdate=!1,o.info.autoReset=!0,o.sortObjects=!0,i.appendChild(o.domElement);let l=new ss;l.fog=new Sr(12377328,.0036);let c=new $e(42,1,2,3200),h=new El(c,o.domElement);Object.assign(h,{enableDamping:!0,dampingFactor:.08,minDistance:14,maxDistance:620,maxPolarAngle:1.47,minPolarAngle:.12,rotateSpeed:.55,zoomSpeed:.8,panSpeed:.9,screenSpacePanning:!1});let f=new Or(16777215,7829367,.8),u=new kr(16777215,1.4);u.castShadow=r.sh>0,r.sh&&u.shadow.mapSize.set(r.sh,r.sh),Object.assign(u.shadow.camera,{near:20,far:760,left:-50,right:50,top:46,bottom:-46}),u.shadow.bias=-8e-4,u.shadow.normalBias=.18,u.target.position.set(0,0,-8),l.add(f,u,u.target);let d=yd(t==="low"),g=Md(t==="low"?420:900),y=Dd(l),m=fd(s,r.seg),p=vd(s,t);l.add(d.mesh,...m,p.mesh,g.mesh);let M=Nd(l,r.dens),S=r.post?Sd(o):null,v=r.mir?wd(o):null,b=!!S,E=!!v;v&&(p.U.tM.value=v.rt.texture);let I=zd(l,y.mats.misc,p,y.sea);{let G=new ue,tt=fn(4);for(let[ft,dt,_t]of[[-1500,900,420],[-700,1500,500],[200,1700,520],[1100,1500,480],[-2e3,200,380]])for(let It=0;It<4;It++){let Vt=new pi(1,2);Vt.scale(_t*(.5+tt()*.6),26+tt()*52,_t*.4),G.add(Vt,zt.clone().setPosition(ft+(tt()-.5)*_t*2.1,-8,dt+(tt()-.5)*120),6256483)}let yt=G.mesh(new On({vertexColors:!0}),!1,!1);l.add(yt)}u.shadow.intensity=.94;let _={...sr.sunny,top:sr.sunny.top.clone(),hor:sr.sunny.hor.clone(),sh:sr.sunny.sh.clone(),dp:sr.sunny.dp.clone(),vel:new F(0,-30,-4),dir:new Ft(.6,-.6)},T={sc:Se(0),hs:Se(0),hg:Se(0),top:Se(0),hor:Se(0),si:1,hi:1,lum:1,lamp:0},A=Se(16760426),P=Se(3096652),U=Se(0),k=new F,D=0,V=0,Z=0,J=3,rt=0,$=null,nt=1,st=1,Mt=null,R=9;function N(){nt=i.clientWidth||innerWidth,st=i.clientHeight||innerHeight,o.setPixelRatio(Math.max(.7,Math.min(devicePixelRatio||1,r.pr)*a)),o.setSize(nt,st);{let G=o.getDrawingBufferSize(new Ft);b&&S.size(G.x,G.y),v&&v.size(G.x,G.y),p.U.uRes.value.copy(G)}c.aspect=nt/st,c.fov=nt<st?56:42,c.updateProjectionMatrix()}let H=()=>nt<st?{p:[42,112,104],t:[26,0,-26]}:{p:[30,66,74],t:[10,0,-34]};function ot(G){ct=!1;let tt=H();X(new F(...tt.p),new F(...tt.t),G?0:1.1)}function X(G,tt,yt){yt?$={p0:c.position.clone(),t0:h.target.clone(),p:G,t:tt,k:0,d:yt}:(c.position.copy(G),h.target.copy(tt),h.update(),$=null)}let q=[[[200,230,260],[40,60,90],[-40,0,-50]],[[70,26,40],[-70,22,30],[0,2,-30]],[[-8,9,-16],[-44,8,-4],[-20,2,-34]],[[60,40,70],[-20,26,50],[0,0,-30]],[[30,14,-26],[-20,12,-22],[-14,3,30]]];function lt(G,tt){let[yt,ft,dt]=q[G],_t=tt*tt*(3-2*tt);$=null,c.position.set(rr(yt[0],ft[0],_t),rr(yt[1],ft[1],_t),rr(yt[2],ft[2],_t)),h.target.set(...dt)}let ct=!1;function mt(){return ct=!ct,ct?(X(new F(6,nt<st?62:50,-112),new F(-22,2,-4),1.5),ct):(ot(),ct)}function Tt(G,tt){let yt=Pn[G];if(!yt)return;let ft=nt<st,dt=yt.ry+.25,_t=ft?25:23,It=new F(yt.x,yt.y+1.4,yt.z),Vt=new F(Math.sin(dt),.72,Math.cos(dt)).normalize(),z=It.clone().addScaledVector(Vt,_t);if(tt)if(ft)It.y-=5.2,z.y-=2;else{let vt=new F(Vt.z,0,-Vt.x).normalize().multiplyScalar(5);It.add(vt),z.add(vt)}X(z,It,.9)}h.addEventListener("start",()=>{$=null});let jt=new Vr,$t=new Ft,Bt=null,ae=null;o.domElement.addEventListener("pointerdown",G=>{Bt=[G.clientX,G.clientY,performance.now()]}),o.domElement.addEventListener("pointerup",G=>{if(!Bt||Math.hypot(G.clientX-Bt[0],G.clientY-Bt[1])>8||performance.now()-Bt[2]>500)return;$t.set(G.clientX/nt*2-1,1-G.clientY/st*2),jt.setFromCamera($t,c);let tt=jt.intersectObjects(y.hit,!1)[0];ae&&ae(tt?tt.object.userData.id:null)});let Qt=0,it=0,ht=0,xt=0,wt=0,Dt=!1;function O(G){if(G>200||Dt||(Qt+=G,++it<50))return;let tt=Qt/it;if(Qt=it=0,xt>=3&&tt>wt*.93){Dt=!0,a=1,N();return}if(tt>21&&E){E=!1,p.U.uMir.value=0;return}if(tt>21&&b){b=!1,N();return}tt>21&&a>.55?(xt++||(wt=tt),a=Math.max(.55,a*.86),ht=0,N()):tt<17.6&&a<1&&++ht>9&&(ht=0,a=Math.min(1,a*1.08),N())}let kt=0,Pt=new F;function C(){if(!r.sh)return;let G=c.position.distanceTo(h.target),tt=G<50?48:G<95?85:G<190?140:215;if(tt!==kt){kt=tt;let ft=u.shadow.camera;ft.left=-tt,ft.right=tt,ft.top=tt,ft.bottom=-tt,ft.updateProjectionMatrix()}Pt.copy(h.target).sub(c.position).setY(0).normalize().multiplyScalar(kt*.35).add(h.target);let yt=kt/16;u.target.position.set(Math.round(Pt.x/yt)*yt,0,Math.round(Pt.z/yt)*yt)}function x(G,tt,yt,ft){let dt=sr[tt],_t=ft?1:1-Math.exp(-yt*1.5);for(let Ue of["wave","speed","foam","sway","rain","cover","cloud","fog","sun"])_[Ue]+=(dt[Ue]-_[Ue])*_t;for(let Ue of["top","hor","sh","dp"])_[Ue].lerp(dt[Ue],_t);_.vel.lerp(vi.set(...dt.vel),_t),_.dir.x+=(dt.dir[0]-_.dir.x)*_t,_.dir.y+=(dt.dir[1]-_.dir.y)*_t;let It=G>=24?G-24:G,Vt=0;for(It<fs[0].h&&(It+=24);Vt<fs.length-1&&fs[Vt+1].h<=It;)Vt++;let z=fs[Vt],vt=fs[(Vt+1)%fs.length],at=Vt===fs.length-1?vt.h+24:vt.h,Et=Math.min(1,Math.max(0,(It-z.h)/(at-z.h)));for(let Ue of["sc","hs","hg","top","hor"])T[Ue].copy(z[Ue]).lerp(vt[Ue],Et);for(let Ue of["si","hi","lum","lamp"])T[Ue]=rr(z[Ue],vt[Ue],Et);U.setScalar(T.lum);let bt=_.cover,ut=d.U.uTop.value.copy(_.top).multiplyScalar(T.lum).lerp(T.top,1-bt),Ht=d.U.uHor.value.copy(_.hor).multiplyScalar(T.lum).lerp(T.hor,1-bt),Ot=G>5.6&&G<20.9;if(Ot){let Ue=(G-5.6)/15.3,_s=Math.PI*Ue;k.set(Math.cos(_s)*.95,.16+Math.sin(_s)*.95,.42+Math.sin(_s)*.12)}else k.set(-.45,.75,.42);k.normalize();let ye=Math.min(1,Math.min(Math.abs(G-5.6),Math.abs(G-20.9))/.45);C(),u.position.copy(k).multiplyScalar(360).add(u.target.position),u.color.copy(T.sc),u.intensity=(T.si*_.sun*(.25+.75*ye)+Z*1.4)*2.55,f.color.copy(T.hs).lerp(Ht,bt*.6),f.groundColor.copy(T.hg),f.intensity=(T.hi*(.78+.22*_.sun)+Z*.5)*2.5,l.fog.color.copy(Ht).lerp(ut,.12),l.fog.density=_.fog;let te=p.U;te.uTime.value=D,te.uSunDir.value.copy(k),te.uSun.value.copy(T.sc).multiplyScalar(u.intensity*.36),te.uAmb.value.copy(f.color).multiplyScalar(f.intensity*.3),te.uMurk.value+=((tt==="storm"?.75:tt==="jugo"?.45:tt==="bura"?.12:0)-te.uMurk.value)*_t,te.uWind.value.copy(_.dir),te.uTop.value.copy(ut),te.uHor.value.copy(Ht),te.uFogColor.value.copy(l.fog.color),te.uFogDensity.value=_.fog;let Qe=Math.min(1.3,Math.max(T.lamp,bt*.95-.35));te.uGlow.value=Qe*(Ot?.25:.7);let De=d.U;De.uSunDir.value.copy(k),De.uSunColor.value.copy(T.sc),De.uSun.value=_.sun*_.sun*(Ot?ye:.28),De.uCloud.value=_.cloud,De.uDark.value=bt,De.uLit.value.copy(Ht).lerp(T.sc,.65*(1-bt)).multiplyScalar(rr(1.15,.85,bt)),De.uShade.value.copy(ut).lerp(Ht,.55).multiplyScalar(rr(.82,.5,bt)),De.uWind.value.set(-_.dir.x,-_.dir.y).multiplyScalar(_.speed),De.uStars.value=Math.max(0,1-T.lum*2.4)*(1-bt),De.uTime.value=D,De.uFlash.value=Z,y.mats.glow.color.copy(P).multiplyScalar(.45+.55*T.lum).lerp(A,Math.min(1,Qe)),y.mats.halo.opacity=Math.min(.85,Qe*.7),y.mats.disc.opacity=Qe*.5,la.uSwayT.value=V*1.15,la.uSway.value=_.sway,la.uDir.value.copy(_.dir);let yi=g.U;if(g.mesh.visible=_.rain>.015,g.mesh.visible){yi.uV.value.copy(_.vel),yi.uOff.value.addScaledVector(_.vel,yt);let Ue=yi.uOff.value;Ue.x%=70,Ue.y%=42,Ue.z%=70,yi.uO.value=_.rain,yi.uCam.value.copy(c.position),yi.uC.value.setRGB(.86,.92,1).multiplyScalar(.45+.55*T.lum)}}function L(G,tt,yt){D+=G,V+=G*_.speed,rt++,tt.wx==="storm"&&(J-=G,J<=0&&(Z=1,J=4+Math.random()*7,Mt&&Mt())),Z=Z>.01?Z*Math.exp(-G*7)+(Z>.35&&Math.random()<.12?.25:0):0,p.step(G,tt.wx,yt),x(tt.hour,tt.wx,G,yt),tt.sx=k.x/Math.max(.35,k.y)*1.1,tt.sz=k.z/Math.max(.35,k.y)*1.1,tt.shadow=_.sun,tt.light=Math.min(1,.12+T.lum*(.45+.55*_.sun)),I.update(G,tt,D),rt%12===1&&M.update(c);for(let ft of["konoba","bikes","workshop"]){let dt=y.parts[ft],_t=tt.biz[ft];if(dt.annex.visible=_t.lvl>=3,dt.tarp.visible=_t.cond<62,dt.awning){dt.awning.visible=_t.lvl>0&&!_t.stowed;let It=(100-_t.cond)/100;dt.awning.rotation.x=.26+Math.sin(D*9+dt.group.position.x)*.012*_.sway,dt.awning.rotation.z=It*.2}dt.poles&&(dt.poles.visible=_t.lvl>0)}if($){$.k=Math.min(1,$.k+G/$.d);let ft=1-Math.pow(1-$.k,3);c.position.lerpVectors($.p0,$.p,ft),h.target.lerpVectors($.t0,$.t,ft),$.k>=1&&($=null)}if(tt.spin){let ft=G*.02,dt=c.position.x-h.target.x,_t=c.position.z-h.target.z,It=Math.atan2(dt,_t),Vt=It>1?-1:It<.15?1:L.s||-1;L.s=Vt,c.position.x=h.target.x+dt*Math.cos(ft*Vt)+_t*Math.sin(ft*Vt),c.position.z=h.target.z-dt*Math.sin(ft*Vt)+_t*Math.cos(ft*Vt)}h.target.x=Math.max(-270,Math.min(140,h.target.x)),h.target.z=Math.max(-150,Math.min(110,h.target.z)),h.target.y=Math.max(-5,Math.min(12,h.target.y)),h.update();{let ft=Math.max(2.5,Ve(c.position.x,c.position.z)+4);c.position.y<ft&&(c.position.y=ft)}r.sh&&(rt%r.every===0||!u.shadow.map)&&(o.shadowMap.needsUpdate=!0)}let B=[p.mesh,d.mesh,g.mesh,...I.overlays,...y.overlays],Y=0;function pt(){v&&(Y=E&&_.wave<.7&&c.position.y<130?Math.max(0,1-Math.max(0,c.position.y-90)/40):0,p.U.uMir.value=Y,Y>.02&&v.render(l,c,B)),b?S.render(l,c):o.render(l,c)}let gt=Object.fromEntries(Object.entries(Pn).map(([G,tt])=>[G,new F(tt.x,tt.y+(tt.h+5)*Be,tt.z)]));function Q(G,tt){return vi.copy(gt[G]).project(c),tt.x=(vi.x*.5+.5)*nt,tt.y=(.5-vi.y*.5)*st,tt.on=vi.z<1&&vi.x>-1.1&&vi.x<1.1&&vi.y>-1.1&&vi.y<1.15,tt}return N(),addEventListener("resize",N),ot(!0),r.sh&&(o.shadowMap.needsUpdate=!0),{fly:lt,lookOut:mt,gpu:()=>{try{let G=o.getContext(),tt=G.getExtension("WEBGL_debug_renderer_info");return G.getParameter(tt?tt.UNMASKED_RENDERER_WEBGL:G.RENDERER)}catch{return"unknown"}},update:L,render:pt,resize:N,focus:Tt,home:ot,project:Q,adapt:O,renderer:o,scene:l,cam:c,ctl:h,set onPick(G){ae=G},set onBolt(G){Mt=G},get scale(){return a},get fx(){return[E&&"mirror",b&&"bloom",r.sh&&"shadows"].filter(Boolean).join(", ")||"basic"},calls:()=>{let G=o.info;G.autoReset=!1,G.reset(),o.shadowMap.needsUpdate=r.sh>0,pt();let tt=[G.render.calls,G.render.triangles];return G.autoReset=!0,tt},cur:_}}var ms=["May","June","July","August","September","October","November","December","January","February","March","April"];var Uh=[.5,.72,.95,1,.72,.4,.07,.05,.04,.05,.09,.2],N_=[[.74,.2,.06,0],[.85,.12,.03,0],[.9,.08,.02,0],[.86,.09,.03,.02],[.74,.17,.06,.03],[.56,.25,.13,.06],[.4,.28,.22,.1],[.4,.23,.27,.1],[.38,.2,.31,.11],[.38,.2,.33,.09],[.5,.25,.19,.06],[.66,.23,.09,.02]],Wd=["sunny","jugo","bura","storm"],Hn={sunny:{name:"Maestral",kts:9,from:"NW",deg:315,text:"Fair summer breeze. Best days for business."},jugo:{name:"Jugo",kts:24,from:"SE",deg:135,text:"Warm wind and heavy swell. Fewer guests, ferry runs a day late."},bura:{name:"Bura",kts:48,from:"NE",deg:45,text:"Violent dry gusts. Ferry cancelled, unsecured property gets damaged."},storm:{name:"Mega storm",kts:76,from:"S",deg:180,text:"The bay takes the full force of the sea. Secure everything."}},ce={workshop:{name:"The Workshop",price:0,upkeep:[22,32,46,66,94],upgrade:[900,2600,6200,14e3],speed:[1,1.4,1.9,2.5,3.3],partsOff:[0,.1,.2,.3,.4]},bikes:{name:"Rent-a-Bike",price:0,upkeep:[18,28,42,62,90],upgrade:[800,2200,5200,11500],fleet:[6,10,15,21,30],rate:[20,22,24,27,30]},konoba:{name:"Local Konoba",price:2400,upkeep:[78,126,190,280,400],upgrade:[2600,6500,14500,3e4],seats:[16,24,34,48,66],spend:[20,22,24,27,31]}},ar=["workshop","bikes","konoba"],lr={bakery:{name:"Bakery & Grocery",text:"Fresh bread at six in the morning for campers, apartment guests and yacht crews."},boats:{name:"Rent-a-Boat & Moorings",text:"High hourly profit and overnight berths, always one swell away from trouble."},apartments:{name:"Stone Apartments",text:"Terraced rooms above the bay with steady summer income."}},Yi={ferryFee:30,vanTrip:90,food:{ferry:6,van:4},parts:{ferry:15,van:10}},Dl=45,ps={bikes:{name:"Stow the bikes",cost:35,text:"Protects the bike shop and fleet. No rentals while stowed."},konoba:{name:"Take in awnings and terrace",cost:60,text:"Protects the Konoba. Indoor tables only, 40% of seats."},riva:{name:"Double the moorings, close shutters",cost:45,text:"Protects the Riva, piers and Workshop."}},ds=(i,t,e)=>i<t?t:i>e?e:i,rn=Math.round,Nh=i=>i<.86?6+i/.86*17:23+(i-.86)/.14*7,or=class i{constructor(t){this.listeners=[],this.s=t||i.fresh(),t||(this.rollTo(0),this.startDay(!0))}static fresh(t=Math.random()*2**31|0){return{v:1,seed:t||1,tick:0,day:0,cash:1500,rep:3,food:0,parts:4,biz:{workshop:{lvl:1,cond:100},bikes:{lvl:1,cond:100,fleet:82,price:1},konoba:{lvl:0,cond:70,price:1}},riva:88,wx:[],guess:[],prep:{bikes:!1,konoba:!1,riva:!1},jobs:[],orders:[],van:0,hand:!1,loan:0,loanUsed:!1,today:null,hist:[],months:[],goal:0,stats:{rentals:0,guests:0,repairs:0,ferries:0,vans:0,prepared:0,survived:0,best:0},over:!1,log:[]}}on(t){this.listeners.push(t)}emit(t,e){for(let n of this.listeners)n(t,e||{})}note(t,e="info"){this.s.log.unshift({d:this.s.day,text:t,tone:e}),this.s.log.length>40&&(this.s.log.length=40),this.emit("note",{text:t,tone:e})}rnd(){let t=this.s.seed=this.s.seed+1831565813|0;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}get month(){return Math.floor(this.s.day/10)%12}get summer(){return this.month<6}get year(){return Math.floor(this.s.day/120)+1}get dom(){return this.s.day%10+1}get hour(){return Nh(this.s.tick/40)}get weather(){return this.s.wx[0].k}get wild(){let t=this.weather;return t==="bura"||t==="storm"}daysToSummer(){return this.summer?0:120-this.s.day%120}daysToWinter(){return this.summer?60-this.s.day%120:0}rollTo(){let t=this.s;for(;t.wx.length<3;){let e=t.wx.length,n=t.day+e,s=Math.floor(n/10)%12,r=e?t.wx[e-1].k:"sunny",a=N_[s].slice();n<5?(a[0]=1,a[1]=a[2]=a[3]=0):n===7?(a[0]=a[1]=a[3]=0,a[2]=1):n<24&&(a[3]=0,n<14&&(a[2]=0)),r==="storm"?(a[0]+=a[3]+a[2],a[3]=a[2]=0):r==="bura"&&(a[2]*=1.25,a[3]=0);let o=this.rnd()*(a[0]+a[1]+a[2]+a[3]),l=0;for(;l<3&&(o-=a[l])>=0;)l++;let c={k:Wd[l],p:n===7?.7:.8+this.rnd()*.45};c.sure=70+rn(this.rnd()*20),c.g=this.rnd()*100<c.sure?c.k:Wd[ds(l+(this.rnd()<.5&&l>0?-1:1),0,3)],t.wx.push(c)}}forecast(){let[t,e,n]=this.s.wx;return[{k:t.k,sure:100},{k:e.k,sure:100},{k:n.g,sure:n.sure}]}lvl(t){return this.s.biz[t].lvl}owned(t){return!!(this.s.biz[t]&&this.s.biz[t].lvl)}integrity(){let t=1,e=this.s.riva;for(let n of ar)this.owned(n)&&(e+=this.s.biz[n].cond,t++);return e/t}cond(t){return t==="riva"?this.s.riva:t==="fleet"?this.s.biz.bikes.fleet:this.s.biz[t].cond}foodCap(){return 40+this.lvl("konoba")*60}partsCap(){return 15+this.lvl("workshop")*15}usableBikes(){let t=this.s.biz.bikes;return t.lvl?rn(ce.bikes.fleet[t.lvl-1]*ds((t.fleet-8)/47,0,1)):0}seats(){let t=this.s.biz.konoba;return t.lvl?rn(ce.konoba.seats[t.lvl-1]*(this.s.prep.konoba?.4:1)*(t.cond<35?0:t.cond<60?.6:1)):0}efficiency(){return this.s.van>0?this.s.hand?.85:.5:1}upkeepOf(t){let e=this.s.biz[t];return e.lvl?rn(ce[t].upkeep[e.lvl-1]*(this.summer?1:.75)):0}upkeep(){return ar.reduce((t,e)=>t+this.upkeepOf(e),0)+(this.s.hand?Dl:0)+(this.s.loan>0?50:0)}priceDemand(t){return t===0?1.25:t===1?1:.5+.1*this.s.rep}demand(t,e=this.weather,n=this.month){let s=this.s,r=s.biz[t];if(!r.lvl)return 0;let a=t==="bikes"?{sunny:1,jugo:.55,bura:.08,storm:0}[e]:{sunny:1,jugo:.8,bura:.4,storm:.06}[e],o=(t==="bikes"?27:78)*Uh[n];return t==="konoba"&&(o+=5),o*a*(.55+.15*s.rep)*(.6+.4*s.riva/100)*this.priceDemand(r.price)}ticket(t){let e=this.s.biz[t];return(t==="bikes"?ce.bikes.rate:ce.konoba.spend)[Math.max(0,e.lvl-1)]*[.8,1,1.3][e.price]}repParts(){let t=this.s,e=[["Bay in good repair",ds((this.integrity()-30)/65,0,1)]];e.push(["Bikes in good shape",ds((t.biz.bikes.fleet-20)/60,0,1)]),this.owned("konoba")&&e.push(["Kitchen stocked",t.food>25?1:t.food/25]);let n=["bikes","konoba"].filter(s=>this.owned(s));return e.push(["Fair prices",n.reduce((s,r)=>s+[1,.72,.25][t.biz[r].price],0)/n.length]),e.push(["Quality of the village",ds(ar.reduce((s,r)=>s+this.lvl(r),0)/12,.2,1)]),e}no(t){return{ok:!1,msg:t}}pay(t,e){this.s.cash-=t,this.s.today&&(this.s.today.out[e]=(this.s.today.out[e]||0)+t)}earn(t,e){this.s.cash+=t,this.s.today&&(this.s.today.in[e]=(this.s.today.in[e]||0)+t)}done(t,e){return this.checkGoal(),this.emit("change"),this.emit(t,{}),{ok:!0,msg:e}}buy(t){let e=this.s.biz[t],n=ce[t].price;return e.lvl?this.no("You already own it."):this.s.cash<n?this.no(`You need \u20AC${n} to buy it.`):(this.pay(n,"invest"),e.lvl=1,e.cond=Math.max(e.cond,88),this.note(`${ce[t].name} is yours. Stock up on food before the first evening.`,"good"),this.done("build",`${ce[t].name} bought`))}upgradeCost(t){return ce[t].upgrade[this.lvl(t)-1]||0}upgrade(t){let e=this.upgradeCost(t),n=this.s.biz[t];return e?this.s.cash<e?this.no(`You need \u20AC${e} for this upgrade.`):n.cond<60?this.no("Repair the building first."):(this.pay(e,"invest"),n.lvl++,t==="bikes"&&(n.fleet=Math.min(100,n.fleet+15)),this.note(`${ce[t].name} upgraded to level ${n.lvl}.`,"good"),this.done("build",`Upgraded to level ${n.lvl}`)):this.no("Already at the top level.")}setPrice(t,e){return this.s.biz[t].price=e,this.done("tap")}jobSpec(t){let e=100-this.cond(t),n=this.lvl("workshop")-1,s=1-ce.workshop.partsOff[n];if(t==="fleet"){let r=ce.bikes.fleet[this.lvl("bikes")-1];return{parts:Math.max(1,Math.ceil(r*e/100*.8*s)),cash:0,hours:1.5+r*e/100*.7}}return{parts:Math.max(1,Math.ceil(e/6*s)),cash:rn(e*7*s),hours:1+e*.32}}repair(t,e){let n=this.s;if(n.jobs.some(r=>r.t===t))return this.no("Already on the Workshop list.");if(this.cond(t)>98)return this.no("Nothing to fix here.");let s=this.jobSpec(t);return n.parts<s.parts?this.no(`Needs ${s.parts} spare parts, you have ${n.parts}.`):s.cash&&n.cash<s.cash?this.no(`Needs \u20AC${s.cash} for materials.`):(n.parts-=s.parts,s.cash&&this.pay(s.cash,"repairs"),n.jobs.push({t,h:s.hours,left:s.hours}),e?{ok:!0}:this.done("hammer",n.jobs.length>1?"Added to the Workshop list":"The crew is on it"))}orderCost(t,e,n){return e*Yi.food[t]+n*Yi.parts[t]+(t==="ferry"?Yi.ferryFee:Yi.vanTrip)}incoming(t){return this.s.orders.reduce((e,n)=>e+n[t],0)}ferryEta(){return this.hour<14?1:2}order(t,e,n){let s=this.s;if(e=Math.max(0,e|0),n=Math.max(0,n|0),!e&&!n)return this.no("Choose what to order first.");let r=this.orderCost(t,e,n);if(s.cash<r)return this.no(`You need \u20AC${r} for this order.`);if(s.food+this.incoming("food")+e>this.foodCap())return this.no(`Food store holds ${this.foodCap()}.`);if(s.parts+this.incoming("parts")+n>this.partsCap())return this.no(`Parts store holds ${this.partsCap()}.`);if(t==="van")return this.wild?this.no("No ferry today, so the van cannot leave the island."):s.van>0?this.no("You are still catching up from the last van run."):(this.pay(r,"supplies"),s.food+=e,s.parts+=n,s.van=40,s.stats.vans++,this.note(`Van run done. The village runs at ${s.hand?85:50}% for a day.`),this.done("coin","Stock is in the store"));this.pay(r,"supplies");let a=this.ferryEta();return s.orders.push({food:e,parts:n,cost:r,day:s.day+a}),this.note(`Order placed. Ferry due ${a===1?"tomorrow":"in 2 days"} at 10:00.`),this.done("coin","Order placed")}prepare(t,e=!0,n){let s=this.s;if(s.prep[t]===e)return this.no("");if(e){if(t==="konoba"&&!this.owned("konoba"))return this.no("You do not own the Konoba yet.");if(s.cash-ps[t].cost<-1500)return this.no("Not enough cash.");this.pay(ps[t].cost,"storm"),s.stats.prepared++}return s.prep[t]=e,n?{ok:!0}:this.done("tap",e?"Secured":"Open again")}prepIds(){return this.owned("konoba")?["bikes","konoba","riva"]:["bikes","riva"]}prepareAll(){let t=this.prepIds().filter(e=>!this.s.prep[e]);if(!t.length)return this.no("Everything is already secured.");for(let e of t){let n=this.prepare(e,!0,!0);if(!n.ok)return n}return this.done("build","The bay is secured")}planNight(){return this.s.plan=!this.s.plan,this.done("tap",this.s.plan?"The crew will secure the bay at 23:00":"Plan cancelled")}toggleHand(){return this.s.hand=!this.s.hand,this.note(this.s.hand?"Island hand hired.":"Island hand let go."),this.done("tap")}takeLoan(){let t=this.s;return t.loanUsed?this.no("The bank will not lend again."):(t.loanUsed=!0,t.loan=80,t.over=!1,this.earn(3e3,"loan"),this.note("The bank lent you \u20AC3,000. It takes \u20AC50 a day for 80 days."),this.done("coin","\u20AC3,000 received"))}startDay(t){let e=this.s,n=this.weather;e.today={d:e.day,in:{},out:{},bikes:0,guests:0,lost:0,acc:{bikes:this.rnd(),konoba:this.rnd()}},!t&&!this.wild&&(e.prep.bikes||e.prep.konoba||e.prep.riva)&&(e.prep.bikes=e.prep.konoba=e.prep.riva=!1,this.note("The wind has dropped. Bikes and terrace are out again.")),n==="bura"&&this.note(this.prepIds().every(r=>e.prep[r])?"Bura is here and the bay is secured.":"Bura is here. Ferry cancelled.","warn"),n==="storm"&&this.note("Mega storm over the bay. Hold on.","bad");let s=e.wx[1].k;if((s==="bura"||s==="storm")&&this.emit("warning",{k:s}),e.hand)for(let r of["fleet","riva",...ar])ar.includes(r)&&!this.owned(r)||this.cond(r)<(r==="fleet"?65:85)&&!this.wild&&this.repair(r,!0)}tickOnce(){let t=this.s;if(t.over)return;let e=this.hour,n=this.weather,s=t.wx[0],r=t.today,a=this.efficiency();if((n==="bura"||n==="storm")&&e>=9&&e<21){let o=(n==="bura"?15:40)*s.p/28,l=n==="bura"?.15:.3,c=(h,f,u)=>Math.max(0,h-o*f*(u?l:1)*(.6+this.rnd()*.8));t.riva=c(t.riva,1.1,t.prep.riva),t.biz.workshop.cond=c(t.biz.workshop.cond,.55,t.prep.riva),t.biz.bikes.cond=c(t.biz.bikes.cond,.9,t.prep.bikes),t.biz.bikes.fleet=c(t.biz.bikes.fleet,1,t.prep.bikes),this.owned("konoba")&&(t.biz.konoba.cond=c(t.biz.konoba.cond,1.15,t.prep.konoba))}if(e>=8&&e<18&&!t.prep.bikes&&t.biz.bikes.cond>25)for(r.acc.bikes+=this.demand("bikes")*a/23.5;r.acc.bikes>=1;)if(r.acc.bikes--,r.bikes<this.usableBikes()){r.bikes++,t.stats.rentals++;let o=ce.bikes.fleet[this.lvl("bikes")-1];t.biz.bikes.fleet=Math.max(0,t.biz.bikes.fleet-5.2/o);let l=rn(this.ticket("bikes"));this.earn(l,"bikes"),this.emit("income",{id:"bikes",v:l})}else r.lost++;if(this.owned("konoba")&&(e>=12&&e<14.5||e>=18&&e<23)&&(r.acc.konoba+=this.demand("konoba")*a/17.6,r.acc.konoba>=2)){let o=Math.floor(r.acc.konoba),l=Math.floor(this.seats()*1.5)-r.guests;r.acc.konoba-=o;let c=Math.max(0,Math.min(o,l,t.food));if(c){t.food-=c,r.guests+=c,t.stats.guests+=c;let h=rn(c*this.ticket("konoba"));this.earn(h,"konoba"),this.emit("income",{id:"konoba",v:h})}r.lost+=o-c,t.food<=0&&!r.dry&&(r.dry=1,this.note("The Konoba is out of food. Guests are leaving hungry.","bad"))}if(t.jobs.length&&e>=6&&e<22){let o=t.jobs[0],l=n==="storm"?.25:n==="bura"?.5:1;o.left-=17/34.4*ce.workshop.speed[this.lvl("workshop")-1]*a*l*(t.biz.workshop.cond<40?.6:1),o.left<=0&&(t.jobs.shift(),t.stats.repairs++,o.t==="riva"?t.riva=100:o.t==="fleet"?t.biz.bikes.fleet=100:t.biz[o.t].cond=100,this.note(`${Fh[o.t]}: repaired.`,"good"),this.checkGoal(),this.emit("repaired",{t:o.t}))}if(!r.ferry&&e>=10){r.ferry=1;let o=t.orders.filter(l=>l.day<=t.day);if(o.length)if(n==="jugo"&&!o[0].late)o.forEach(l=>{l.day=t.day+1,l.late=1}),this.note("Heavy swell. Your delivery comes a day late.","warn");else if(this.wild){let l=o.reduce((c,h)=>c+h.cost,0);t.orders=t.orders.filter(c=>!o.includes(c)),this.earn(l,"refund"),this.note(`Ferry cancelled by ${Hn[n].name}. Order refunded: \u20AC${l}.`,"bad"),this.emit("cancelled")}else{t.orders=t.orders.filter(h=>!o.includes(h));let l=0,c=0;o.forEach(h=>{l+=h.food,c+=h.parts}),t.food+=l,t.parts+=c,t.stats.ferries++,this.note(`Ferry is in: ${[l&&l+" food",c&&c+" parts"].filter(Boolean).join(" and ")}.`,"good"),this.checkGoal(),this.emit("ferry")}}if(t.plan&&e>=23){t.plan=!1;let o=this.prepareAll();this.note(o.ok?"The crew has secured the bay for the night.":o.msg,o.ok?"good":"warn")}t.van>0&&t.van--,++t.tick>=40&&(t.tick=0,this.endDay())}endDay(){let t=this.s,e=t.today,n=this.summer;for(let u of ar)this.owned(u)&&this.pay(this.upkeepOf(u),"upkeep");t.hand&&this.pay(Dl,"wages"),t.loan>0&&(t.loan--,this.pay(50,"loan"));let s=this.repParts(),r=s.reduce((u,d)=>u+d[1],0)/s.length,a=ds(1+r*4-Math.min(.8,e.lost*.015),1,5);t.rep=ds(t.rep+(a-t.rep)*(n?.07:.025),1,5);let o=u=>Object.values(u).reduce((d,g)=>d+g,0),l=o(e.in),c=o(e.out);t.hist.push({d:t.day,i:rn(l),e:rn(c),c:rn(t.cash)}),t.hist.length>30&&t.hist.shift();let h=Math.floor(t.day/10),f=t.months[t.months.length-1];(!f||f.k!==h)&&(f={k:h,i:0,e:0,x:0},t.months.push(f),t.months.length>24&&t.months.shift()),f.i+=rn(l-(e.in.loan||0)),f.e+=rn(c-(e.out.invest||0)),f.x+=rn(e.out.invest||0),f.c=rn(t.cash),t.stats.best=Math.max(t.stats.best,rn(l-c+(e.out.invest||0))),this.wild&&t.stats.survived++,this.emit("dayend",{net:rn(l-c),day:t.day}),t.day++,t.wx.shift(),this.rollTo(),t.cash<-1500&&(t.over=!0,this.emit("over")),this.startDay(),this.checkGoal(),t.day%120===60&&this.emit("winter"),t.day%120===0&&this.emit("year",{year:this.year-1}),this.emit("newday"),this.emit("change")}checkGoal(){let t=Xd[this.s.goal];!t||this.s.over||t.test(this)&&(this.s.goal++,t.reward&&this.earn(t.reward,"goals"),this.emit("goal",{g:t}))}goal(){return Xd[this.s.goal]}},Fh={fleet:"Bike service",riva:"Riva and piers",workshop:"The Workshop",bikes:"Bike shop",konoba:"Local Konoba"},Xd=[{t:"Order spare parts",d:"You have 4 parts. Order at least 8 more by ferry.",open:"supplies",reward:60,test:i=>i.s.stats.ferries+i.s.stats.vans>0||i.incoming("parts")>=8},{t:"Service the bikes",d:"Worn bikes stand idle. Service the fleet in your Workshop.",open:"bikes",reward:60,test:i=>i.s.stats.repairs>0},{t:"Secure the bay",d:"Watch the forecast. Before Bura hits, secure bikes and moorings.",open:"storm",reward:100,test:i=>i.s.stats.prepared>=2},{t:"Buy the Konoba",d:"For sale at \u20AC2,400. Keep about \u20AC250 on the side for the first food order.",open:"konoba",reward:200,test:i=>i.owned("konoba")},{t:"Serve 60 guests",d:"Order food and keep the kitchen stocked every evening.",open:"supplies",reward:150,test:i=>i.s.stats.guests>=60},{t:"Upgrade the Workshop",d:"Level 2 repairs faster. You will need it in winter.",open:"workshop",reward:200,test:i=>i.lvl("workshop")>=2},{t:"Reach 3.8 stars",d:"Tap the stars to see what guests think of the bay.",open:"rep",reward:300,test:i=>i.s.rep>=3.8},{t:"Survive the winter",d:"Keep cash for upkeep and repairs until 1 May.",open:"ledger",reward:1e3,test:i=>i.s.day>=120},{t:"Grow the Konoba to level 4",d:"Yacht crews want a proper terrace.",open:"konoba",reward:1500,test:i=>i.lvl("konoba")>=4},{t:"Reach 4.5 stars",d:"Make this the best bay on the coast.",open:"rep",reward:2500,test:i=>i.s.rep>=4.5}];var F_={euro:'<path d="M18 6.5A7.5 7.5 0 1 0 18 17.5"/><path d="M4 10.4h9M4 13.6h8"/>',star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9L3.500 9.700l5.900-.8z"/>',shield:'<path d="M12 3l7.500 2.800v5.400c0 4.600-3 8-7.500 9.800-4.500-1.800-7.500-5.200-7.500-9.800V5.800z"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',pause:'<path d="M8.500 5v14M15.500 5v14" stroke-width="3"/>',play:'<path d="M8 5l11 7-11 7z" fill="currentColor"/>',bike:'<circle cx="6" cy="16" r="3.700"/><circle cx="18" cy="16" r="3.700"/><path d="M6 16l3.800-7h5.400L18 16M9.800 9l3.400 7H6M8.300 7h2.500M15.200 9l-.7-2.500H17"/>',fork:'<path d="M7 3v7a2.500 2.500 0 0 0 5 0V3M9.500 3v18M17 21V3c-2 1-3 3.500-3 6.500V13h3"/>',wrench:'<path d="M14.700 6.300a4.600 4.600 0 0 1 5.600-1.500l-3 3 .4 2.500 2.500.4 1.400-1.400a4.600 4.600 0 0 1-6.300 4.700L8.500 20.800a2.200 2.200 0 0 1-3.200-3.200l6.800-6.800a4.600 4.600 0 0 1 2.600-4.500z"/>',bread:'<path d="M4 11c0-3 3.500-5 8-5s8 2 8 5c0 1.200-.8 2-2 2v5H6v-5c-1.200 0-2-.8-2-2zM9.500 9.500l1 2M14 9.500l1 2"/>',boat:'<path d="M3 15h18l-2.500 5h-13zM11 12V3l7 9zM8.500 12V7L5 12z"/>',bed:'<path d="M3 19V6M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-8v6M6.500 12.500a1.600 1.600 0 1 0 0-3.200 1.600 1.600 0 0 0 0 3.200z"/>',crate:'<path d="M4 8l8-4 8 4v8.500L12 21l-8-4.500zM4 8l8 4.300L20 8M12 12.300V21"/>',gear:'<circle cx="12" cy="12" r="3.200"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200"/>',ferry:'<path d="M3 14h18l-2 5H5zM6 14V9.500h12V14M9 9.500V6h5v3.500"/>',van:'<path d="M3 16V7h11v9M14 10h4l3 3v3h-2.500M9.500 16h5"/><circle cx="7" cy="16.800" r="2"/><circle cx="16.800" cy="16.800" r="2"/>',wind:'<path d="M3 9h11a2.700 2.700 0 1 0-2.600-3.500M3 13h15.500a2.700 2.700 0 1 1-2.600 3.500M3 17h7"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M18.400 5.600L17 7M7 17l-1.400 1.400"/>',cloud:'<path d="M7 18a4 4 0 0 1-.4-8 5.500 5.500 0 0 1 10.600 1.300A3.400 3.400 0 0 1 17 18z"/>',bolt:'<path d="M7 14a4 4 0 0 1 0-7.500 5.500 5.500 0 0 1 10.300 1.200A3.300 3.300 0 0 1 17 14M12.800 11l-2.600 4.500h3.600L11.500 20"/>',book:'<path d="M5 19V5.500A2 2 0 0 1 7 3.500h12v14H7a2 2 0 0 0-2 2 1.800 1.800 0 0 0 1.800 1.500H19M9 8h6M9 11.500h4"/>',lock:'<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>',check:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',warn:'<path d="M12 4l9 16H3zM12 10v4.500M12 17.300v.2"/>',up:'<path d="M12 19V6M6 11.500L12 5.500l6 6"/>',flag:'<path d="M6 21V4h11l-2.500 4L17 12H6"/>',sound:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',anchor:'<circle cx="12" cy="5.500" r="2"/><path d="M12 7.500V21M8 11h8M4.500 14a7.500 7.500 0 0 0 15 0"/>',horizon:'<path d="M3 13h18M6 17.500c1.500-1.300 2.500-1.300 4 0s2.500 1.300 4 0 2.500-1.300 4 0M7.500 13a4.500 4.500 0 0 1 9 0M12 4v1.500M5 7l1 1M19 7l-1 1"/>',needle:'<path d="M12 2.500l5 17-5-3.500-5 3.500z" fill="currentColor" stroke="none"/>',eye:'<path d="M4 12l8-7 8 7M6 10.500V20h12v-9.500"/>'},pn=(i,t="")=>`<svg class="i ${t}" viewBox="0 0 24 24" aria-hidden="true">${F_[i]||""}</svg>`,qd={sunny:"sun",jugo:"cloud",bura:"wind",storm:"bolt"};var Te,Zi,gs={},ua=!0,Ul,$d=6,O_={sunny:[.1,.012,0],jugo:[.2,.06,.02],bura:[.22,.2,0],storm:[.3,.2,.16]};function Bh(i){ua=i,Zi&&Zi.gain.setTargetAtTime(i?.8:0,Te.currentTime,.1)}function Yd(){if(Te){Te.state==="suspended"&&Te.resume();return}try{Te=new(window.AudioContext||window.webkitAudioContext)}catch{return}Zi=Te.createGain(),Zi.gain.value=ua?.8:0,Zi.connect(Te.destination),Ul=Te.createBuffer(1,Te.sampleRate*3,Te.sampleRate);let i=Ul.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1;let t=(e,n,s,r,a)=>{let o=Te.createBufferSource();o.buffer=Ul,o.loop=!0;let l=Te.createBiquadFilter();l.type=e,l.frequency.value=n,l.Q.value=s;let c=Te.createGain();c.gain.value=0;let h=Te.createGain();h.gain.value=1-a;let f=Te.createOscillator(),u=Te.createGain();return f.frequency.value=r,u.gain.value=a,f.connect(u),u.connect(h.gain),f.start(),o.connect(l),l.connect(h),h.connect(c),c.connect(Zi),o.start(Math.random()),{g:c,b:l}};gs.sea=t("lowpass",520,.3,.13,.45),gs.wind=t("bandpass",430,2.2,.21,.4),gs.rain=t("highpass",2600,.2,.07,.1)}function ha(i,t,e){if(!Te||!ua||document.hidden)return;let n=O_[i],s=Te.currentTime;if((ha.a=(ha.a||0)+t)>.5&&(ha.a=0,gs.sea.g.gain.setTargetAtTime(n[0],s,1.2),gs.wind.g.gain.setTargetAtTime(n[1],s,1.2),gs.wind.b.frequency.setTargetAtTime(330+n[1]*1500+Math.random()*160,s,1),gs.rain.g.gain.setTargetAtTime(n[2],s,1.2)),i==="sunny"&&e<20&&($d-=t)<0){$d=9+Math.random()*16;for(let r=0;r<3;r++)In(1250-r*60,.22,.014,"triangle",r*.27,820)}}function In(i,t,e,n="sine",s=0,r){if(!Te||!ua)return;let a=Te.currentTime+s,o=Te.createOscillator(),l=Te.createGain();o.type=n,o.frequency.setValueAtTime(i,a),r&&o.frequency.exponentialRampToValueAtTime(r,a+t),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(e,a+.012),l.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(l),l.connect(Zi),o.start(a),o.stop(a+t+.03)}function Oh(i,t,e){if(!Te||!ua)return;let n=Te.currentTime,s=Te.createBufferSource(),r=Te.createBiquadFilter(),a=Te.createGain();s.buffer=Ul,r.type="lowpass",r.frequency.setValueAtTime(e,n),r.frequency.exponentialRampToValueAtTime(60,n+i),a.gain.setValueAtTime(t,n),a.gain.exponentialRampToValueAtTime(1e-4,n+i),s.connect(r),r.connect(a),a.connect(Zi),s.start(n,Math.random()),s.stop(n+i)}var Xe={tap:()=>In(620,.07,.05,"triangle"),no:()=>In(210,.16,.07,"triangle",0,150),coin:()=>{In(990,.1,.05),In(1480,.2,.05,"sine",.07)},income:()=>In(1180,.09,.016),build:()=>{[392,523,659,784].forEach((i,t)=>In(i,.3,.05,"triangle",t*.08))},hammer:()=>{Oh(.08,.35,1800),setTimeout(()=>Oh(.08,.3,1600),170)},goal:()=>{[523,659,784,1047].forEach((i,t)=>In(i,.45,.055,"sine",t*.11))},horn:()=>{In(155,1.1,.09,"sawtooth"),In(196,1.1,.06,"sawtooth")},warn:()=>{In(440,.22,.07,"triangle"),In(349,.32,.07,"triangle",.24)},thunder:()=>setTimeout(()=>Oh(2.6,.7,420),350+Math.random()*900)};var le=i=>document.getElementById(i),Kt=i=>(i<0?"\u2212\u20AC":"\u20AC")+Math.abs(Math.round(i)).toLocaleString("en-GB"),xs=i=>Math.round(i)+"%",fa=new Map,Gn=(i,t)=>{fa.get(i)!==t&&(fa.set(i,t),le(i).textContent=t)},Ji=(i,t)=>fa.get(i)!==t?(fa.set(i,t),le(i).innerHTML=t,!0):!1,Jd={workshop:"wrench",bikes:"bike",konoba:"fork",bakery:"bread",boats:"boat",apartments:"bed"},Kd=i=>`<div class="meter"><i class="${i<40?"low":i<70?"mid":""}" style="width:${Math.max(2,i)}%"></i></div>`,ve=(i,t,e="")=>`<div class="kv"><span>${i}</span><b class="${e}">${t}</b></div>`,jd=(i,t)=>`<span class="dial">${t?pn(qd[i]):`<svg class="i" viewBox="0 0 24 24" style="transform:rotate(${Hn[i].deg+180}deg)"><path d="M12 2.5l5 17-5-3.500-5 3.500z" fill="currentColor" stroke="none"/></svg>`}</span>`,Nl=i=>`${i%10+1} ${ms[Math.floor(i/10)%12]}`;function Qd(i){let t=null,e={food:0,parts:0,mode:"ferry"},n=!1,s=!1,r=()=>i.sim;Ji("h-star",pn("star")),Ji("h-shield",pn("shield")),Ji("h-menu",pn("menu")),le("dock").innerHTML=[["workshop","wrench","Workshop"],["supplies","crate","Supplies"],["storm","wind","Storm"],["ledger","book","Ledger"]].map(([R,N,H])=>`<button data-open="${R}">${pn(N)}<span>${H}</span><small id="d-${R}"></small><i class="dot" id="dot-${R}" hidden></i></button>`).join(""),le("speed").innerHTML=`<button data-act="look" aria-label="Look out to sea">${pn("horizon")}</button>`+[[0,pn("pause")],[1,"1\xD7"],[2,"2\xD7"],[4,"4\xD7"]].map(([R,N])=>`<button data-speed="${R}" aria-label="${R?R+" times speed":"Pause"}">${N}</button>`).join("");let a=(R,N="")=>`<div class="sh"><h2>${R}${N?`<small>${N}</small>`:""}</h2><button class="ib" data-close aria-label="Close">${pn("close")}</button></div>`,o=(R,N,H=!0,ot="")=>`<button class="btn ${H?ot:"off"}" data-act="${N}">${R}</button>`;function l(R,N){let H=r(),ot=H.cond(R),X=H.s.jobs.findIndex(Tt=>Tt.t===R),q=H.jobSpec(R),lt=R==="fleet"?"Service":"Repair",ct=X>=0?H.s.jobs[X]:null,mt=ct?X===0?`In progress, ${xs((1-ct.left/ct.h)*100)}`:`Waiting, ${X+1} in line`:ot>98?"In top shape":`${q.parts} ${q.parts>1?"parts":"part"}${q.cash?`, ${Kt(q.cash)}`:""}, about ${Math.max(1,Math.round(q.hours/ce.workshop.speed[H.lvl("workshop")-1]))} h`;return`<div class="line"><div><b>${Fh[R]} <span style="font-weight:500;color:var(--mute)">${xs(ot)}</span></b>${Kd(ot)}<small>${N&&!ct?N+" ":""}${mt}</small></div>${ct||ot>98?"":o(lt,"repair:"+R,H.s.parts>=q.parts&&H.s.cash>=q.cash,"sm").replace("btn off","btn off sm")}</div>`}function c(R){let N=r(),H=N.lvl(R),ot=ce[R],X=N.upgradeCost(R);if(!X)return'<div class="sec"><h3>Top level reached</h3><p>Nothing left to build here.</p></div>';let q=(Tt,jt,$t)=>`<div>${Tt}<b>${jt} <em>\u203A ${$t}</em></b></div>`,lt=H-1,ct=q("Upkeep a day",Kt(ot.upkeep[lt]),Kt(ot.upkeep[H])),mt=R==="bikes"?q("Bikes",ot.fleet[lt],ot.fleet[H])+q("Rate",Kt(ot.rate[lt]),Kt(ot.rate[H]))+ct:R==="konoba"?q("Seats",ot.seats[lt],ot.seats[H])+q("Per guest",Kt(ot.spend[lt]),Kt(ot.spend[H]))+ct+q("Food store",N.foodCap(),N.foodCap()+60):q("Repair speed",ot.speed[lt]+"\xD7",ot.speed[H]+"\xD7")+q("Parts saved",xs(ot.partsOff[lt]*100),xs(ot.partsOff[H]*100))+ct+q("Parts store",N.partsCap(),N.partsCap()+15);return`<div class="sec"><h3>Upgrade to level ${H+1}</h3><div class="up">${mt}</div>${o(`Upgrade <small>${Kt(X)}</small>`,"upgrade:"+R,N.s.cash>=X)}</div>`}let h=R=>{let N=r(),H=N.s.biz[R].price;return`<div class="sec"><h3>Prices</h3><div class="seg">${["Low","Fair","Premium"].map((ot,X)=>{let q=N.s.biz[R].price;N.s.biz[R].price=X;let lt=N.ticket(R);return N.s.biz[R].price=q,`<button class="${X===H?"on":""}" data-act="price:${R}:${X}">${ot}<small>${Kt(lt)}</small></button>`}).join("")}</div><p style="margin:9px 0 0;font-size:14px">${["More guests and happier reviews, less from each.","A steady balance.","More from each guest. Works best with a high star rating."][H]}</p></div>`},f={bikes(){let R=r(),N=R.s.biz.bikes,H=R.s.today,ot=R.usableBikes();return a(ce.bikes.name,`Level ${N.lvl}, ${ce.bikes.fleet[N.lvl-1]} bikes`)+`<div class="sec">${R.s.prep.bikes?ve("Today","Stowed for the storm"):ve("Rented today",`${H.bikes} of ${ot} ready`)}${ve("Earned today",Kt(H.in.bikes||0))}${ve("Upkeep a day",Kt(R.upkeepOf("bikes")))}</div><div class="sec">${l("fleet","Worn bikes stay in the rack.")}${l("bikes")}</div>${h("bikes")}${c("bikes")}`},konoba(){let R=r(),N=R.s.biz.konoba,H=R.s.today;return N.lvl?a(ce.konoba.name,`Level ${N.lvl}, ${R.seats()} seats open`)+`<div class="sec">${ve("Guests today",`${H.guests} of ${Math.floor(R.seats()*1.5)}`)}${ve("Earned today",Kt(H.in.konoba||0))}${ve("Food in store",`${R.s.food} of ${R.foodCap()}`,R.s.food<20?"neg":"")}${ve("Upkeep a day",Kt(R.upkeepOf("konoba")))}${R.s.food<25?o("Order food","open:supplies",!0,"alt"):""}</div><div class="sec">${l("konoba")}</div>${h("konoba")}${c("konoba")}`:a(ce.konoba.name,"For sale")+`<p>A stone tavern right on the Riva, closed since the old owner retired. It earns more than bikes, but every guest eats one unit of food and the kitchen is only as good as your deliveries.</p><div class="up"><div>Seats<b>${ce.konoba.seats[0]}</b></div><div>Per guest<b>${Kt(ce.konoba.spend[0])}</b></div><div>Upkeep a day<b>${Kt(ce.konoba.upkeep[0])}</b></div><div>Open<b>All year</b></div></div>${o(`Buy the Konoba <small>${Kt(ce.konoba.price)}</small>`,"buy:konoba",R.s.cash>=ce.konoba.price)}${R.s.cash<ce.konoba.price?`<p style="margin:10px 0 0">You need ${Kt(ce.konoba.price-R.s.cash)} more.</p>`:""}`},workshop(){let R=r(),N=R.s;return a(ce.workshop.name,`Level ${R.lvl("workshop")}, ${N.jobs.length?N.jobs.length+(N.jobs.length>1?" jobs":" job")+" on the list":"crew is free"}`)+`<div class="sec">${ve("Spare parts",`${N.parts} of ${R.partsCap()}`,N.parts<5?"neg":"")}${N.parts<8?o("Order parts","open:supplies",!0,"alt"):""}</div><div class="sec">${["fleet","riva","workshop","bikes",...R.owned("konoba")?["konoba"]:[]].map(H=>l(H)).join("")}</div>
      <div class="sec"><button class="line hitrow" data-act="hand"><div><b>Island hand</b><small>${Kt(Dl)} a day. Starts repairs by himself each morning and covers for you on van runs.</small></div><span class="sw ${N.hand?"on":""}"></span></button></div>${c("workshop")}`},supplies(){let R=r(),N=R.s,H=e,ot=R.orderCost(H.mode,H.food,H.parts),X=H.food+H.parts>0,q=R.ferryEta(),lt=R.forecast(),ct=lt[q],mt=ct.k==="bura"||ct.k==="storm",Tt={food:R.foodCap()-N.food-R.incoming("food"),parts:R.partsCap()-N.parts-R.incoming("parts")},jt=(Bt,ae,Qt,it)=>`<div class="line">${pn(Qt)}<div><b>${ae}</b><small>${N[Bt]} of ${Bt==="food"?R.foodCap():R.partsCap()} in store${R.incoming(Bt)?`, ${R.incoming(Bt)} on the way`:""}. ${Kt(Yi[Bt][H.mode])} each</small></div><div class="step" style="flex:none"><button data-act="cart:${Bt}:${-it}" aria-label="Less">\u2212</button><b>${H[Bt]}</b><button data-act="cart:${Bt}:${it}" aria-label="More">+</button></div></div>`;H.food=Math.max(0,Math.min(H.food,Tt.food)),H.parts=Math.max(0,Math.min(H.parts,Tt.parts));let $t=H.mode==="ferry"?mt?`<p style="color:#ffc6b3">${Hn[ct.k].name} is forecast for the delivery day${ct.sure<100?` (${ct.sure}%)`:""}. A cancelled ferry is refunded, but the goods will not come.</p>`:`<p>Arrives ${q===1?"tomorrow":"in 2 days"} at 10:00. ${ct.k==="jugo"?"Jugo may delay it by a day.":"Bura cancels the ferry."}</p>`:`<p>${R.wild?"No ferry today, so the van cannot leave the island.":`Lower prices and stock right away. You are gone for a day: the village runs at ${N.hand?85:50}%.`}</p>`;return a("Supplies","Everything here comes across the sea")+`<div class="seg"><button class="${H.mode==="ferry"?"on":""}" data-act="mode:ferry">Ferry delivery<small>${Kt(Yi.ferryFee)} fee</small></button><button class="${H.mode==="van"?"on":""}" data-act="mode:van">Mainland van run<small>${Kt(Yi.vanTrip)} trip</small></button></div><div style="padding:8px 0">${jt("food","Food","fork",10)}${jt("parts","Spare parts","gear",4)}</div>${$t}${o(X?`${H.mode==="ferry"?"Place order":"Send the van"} <small>${Kt(ot)}</small>`:"Choose food or parts","order",X&&N.cash>=ot&&!(H.mode==="van"&&(R.wild||N.van>0)))}${N.orders.length?`<div class="sec" style="margin-top:14px"><h3>On the way</h3>${N.orders.map(Bt=>ve([Bt.food&&Bt.food+" food",Bt.parts&&Bt.parts+" parts"].filter(Boolean).join(", "),Nl(Bt.day)+(Bt.late?", late":""))).join("")}</div>`:""}`},storm(){let R=r(),N=R.s,H=R.forecast(),ot=R.prepIds(),X=ot.every(ct=>N.prep[ct]),q=ot.filter(ct=>!N.prep[ct]).reduce((ct,mt)=>ct+ps[mt].cost,0),lt=H[1].k==="bura"||H[1].k==="storm";return a("Storm watch",`Bay condition ${xs(R.integrity())}`)+`<div class="days">${H.map((ct,mt)=>`<div class="w-${ct.k}">${jd(ct.k)}<b>${Hn[ct.k].name}</b><small>${["Today","Tomorrow",ct.sure+"% sure"][mt]}</small><small>${Hn[ct.k].kts} kn ${Hn[ct.k].from}</small></div>`).join("")}</div><p style="margin:12px 0 4px">${Hn[lt?H[1].k:H[0].k].text}</p>
      <div class="sec">${ot.map(ct=>`<button class="line hitrow" data-act="prep:${ct}"><div><b>${ps[ct].name}</b><small>${Kt(ps[ct].cost)}. ${ps[ct].text}</small></div><span class="sw ${N.prep[ct]?"on":""}"></span></button>`).join("")}<p style="font-size:14px;margin:6px 0 12px">Damage starts at 9:00. The crew opens everything again on the first calm morning.</p>
      ${X?o("Everything is secured","none",!1):(()=>{let ct=jt=>o(`Secure everything now <small>${Kt(q)}</small>`,"prepall",!0,jt),mt=jt=>o(N.plan?"Planned for 23:00. Tap to cancel":`Secure tonight at 23:00 <small>${Kt(q)}</small>`,"plan",!0,jt),Tt='<div style="height:8px"></div>';return R.wild?ct("")+Tt+mt("alt"):mt("")+Tt+ct("alt")})()}</div><div class="sec">${l("riva","A damaged Riva keeps guests away.")}</div>`},ledger(){let R=r(),N=R.s,H=N.today,ot={bikes:"Bike rentals",konoba:"Konoba",goals:"Goal rewards",refund:"Refunds",loan:"Bank loan",invest:"Upgrades",repairs:"Repairs",supplies:"Supplies",storm:"Storm prep",upkeep:"Upkeep",wages:"Wages"},X=Object.entries(H.in).map(([lt,ct])=>ve(ot[lt],"+"+Kt(ct))).join("")+Object.entries(H.out).map(([lt,ct])=>ve(ot[lt],"\u2212"+Kt(ct),"neg")).join(""),q=R.summer?ve("Days until winter",R.daysToWinter())+ve("Winter upkeep, 60 days",Kt(R.upkeep()*.76*60)):ve("Days until 1 May",R.daysToSummer())+ve("Cash lasts at this upkeep",N.cash>0?Math.floor(N.cash/R.upkeep())+" days":"Overdrawn",N.cash/R.upkeep()<R.daysToSummer()?"neg":"");return a("Ledger",`${Nl(N.day)}, year ${R.year}`)+`<div class="sec">${ve("In the bank",Kt(N.cash),N.cash<0?"neg":"")}${ve("Due at midnight","\u2212"+Kt(R.upkeep()))}${q}${N.loan?ve("Loan, days left",N.loan):""}</div><div class="sec"><h3>Today</h3>${X||"<p>Nothing booked yet.</p>"}</div>${N.months.length?`<div class="sec"><h3>By month</h3>${u(N.months.slice(-12))}</div>`:""}${!N.loanUsed&&N.cash<600?`<div class="sec"><h3>Bank loan</h3><p>\u20AC3,000 now, \u20AC50 a day for 80 days. Only once.</p>${o("Take the loan","loan",!0,"alt")}</div>`:""}<div class="sec log"><h3>Harbour log</h3>${N.log.slice(0,14).map(lt=>`<div class="${lt.tone}"><span>${lt.d%10+1} ${ms[Math.floor(lt.d/10)%12].slice(0,3)}</span>${lt.text}</div>`).join("")||"<p>Quiet so far.</p>"}</div>`},rep(){let R=r(),N=R.s.rep;return a("Reputation","More stars bring more guests")+`<div class="line"><div class="stars">${[1,2,3,4,5].map(H=>pn("star",N>=H-.25?"f":"")).join("")}</div><b style="font-size:22px">${N.toFixed(1)}</b></div><div class="sec">${R.repParts().map(([H,ot])=>`<div class="kv" style="padding-bottom:0"><span style="color:var(--txt)">${H}</span><b>${xs(ot*100)}</b></div>${Kd(ot*100)}`).join("")}${R.s.today.lost?`<p>${R.s.today.lost} guests turned away today.</p>`:""}</div>`},goal(){let R=r().goal();return R?a(R.t,`Reward ${Kt(R.reward)}`)+`<p>${R.d}</p>${o({supplies:"Open supplies",bikes:"Open the bike shop",storm:"Open storm watch",konoba:"Go to the Konoba",workshop:"Open the Workshop",rep:"See what guests think",ledger:"Open the ledger"}[R.open],"open:"+R.open)}`:a("All goals reached","The bay is yours")+"<p>More of the village opens in the next version.</p>"},menu(){let R=i.opts;return a("Menu",`SeaPalace ${i.version}`)+`<div class="sec"><button class="line hitrow" data-act="opt:sound"><div><b>Sound</b><small>Sea, wind and weather</small></div><span class="sw ${R.sound?"on":""}"></span></button><button class="line hitrow" data-act="opt:hold"><div><b>Pause while a panel is open</b><small>Plan in peace. Turn off for a harder game.</small></div><span class="sw ${R.hold?"on":""}"></span></button></div>
      <div class="sec"><h3>Graphics</h3><div class="seg">${["low","medium","high"].map(N=>`<button class="${R.q===N?"on":""}" data-act="q:${N}">${N[0].toUpperCase()+N.slice(1)}</button>`).join("")}</div><p style="margin:9px 0 0;font-size:14px">Resolution adapts by itself to keep the picture smooth. Changing this reloads the game, your progress is saved.</p><div style="height:10px"></div>${o("Run speed test <small>35 seconds</small>","bench",!0,"alt")}</div>
      <div class="sec"><h3>How the bay works</h3><p>From May to October guests come and money flows. From November to April the bay is empty, upkeep goes on and the storms arrive. Read the forecast, secure the bay before Bura, and keep enough cash and spare parts for the winter.</p></div>
      <div class="sec"><a class="rx" href="https://raxdev-apps.github.io/" target="_blank" rel="noopener"><strong>RX</strong><span><b>More from RAXDEV</b><br>Games, apps and tools</span></a></div>${o("Start over","restart",!0,"alt")}<p style="font-size:13px;margin:14px 0 0;color:var(--mute)">Map data \xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" style="color:inherit">OpenStreetMap contributors</a>. Heights from <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noopener" style="color:inherit">Terrain Tiles</a>.</p>`}};for(let R of Object.keys(lr))f[R]=()=>a(lr[R].name,"Boarded up for now")+`<p>${lr[R].text}</p><p>Opens in the next version of the village.</p>`;function u(R){let N=Math.max(1,...R.map(H=>Math.max(H.i,H.e)));return`<div class="bars">${R.map(H=>`<div title="${ms[H.k%12]}: in ${Kt(H.i)}, out ${Kt(H.e)}"><i style="height:${H.i/N*100}%"></i><i style="height:${H.e/N*100}%"></i></div>`).join("")}</div><div class="xl">${R.map(H=>`<span>${ms[H.k%12].slice(0,R.length>7?1:3)}</span>`).join("")}</div><div class="key"><span>Income</span><span>Running costs</span></div>`}function d(R){if(!f[R])return;let N=t===R;t=R,R==="supplies"&&!N&&y(),fa.delete("sheet-in"),Ji("sheet-in",f[R]()),le("sheet-in").scrollTop=0,le("sheet").classList.add("open"),le("sheet").setAttribute("aria-hidden","false"),document.querySelectorAll("#dock button").forEach(H=>H.classList.toggle("on",H.dataset.open===R)),i.onPanel(R)}function g(){t&&(t=null,le("sheet").classList.remove("open"),le("sheet").setAttribute("aria-hidden","true"),document.querySelectorAll("#dock .on").forEach(R=>R.classList.remove("on")),i.onPanel(null))}function y(){let R=r(),N=R.s;e.mode="ferry";let H=R.owned("konoba")?Math.min(R.foodCap()-N.food-R.incoming("food"),Math.ceil(Math.min(R.demand("konoba","sunny"),ce.konoba.seats[R.lvl("konoba")-1]*1.5)*2.5)-N.food-R.incoming("food")):0;for(e.food=Math.max(0,Math.round(H/10)*10),e.parts=Math.max(0,Math.min(R.partsCap()-N.parts-R.incoming("parts"),12-N.parts-R.incoming("parts"))),e.parts=Math.ceil(e.parts/4)*4;R.orderCost("ferry",e.food,e.parts)>N.cash&&e.food+e.parts>0;)e.food>=10?e.food-=10:(e.food=0,e.parts=Math.max(0,e.parts-4))}function m(){if(!t)return;if(n){s=!0;return}let R=le("sheet-in").scrollTop;Ji("sheet-in",f[t]())&&(le("sheet-in").scrollTop=R)}function p(R){let N=r(),[H,ot,X]=R.split(":"),q={ok:!0};if(H==="open")return d(ot);if(H==="cart"){let lt=ot==="food"?N.foodCap()-N.s.food-N.incoming("food"):N.partsCap()-N.s.parts-N.incoming("parts"),ct=e[ot];e[ot]=Math.max(0,Math.min(lt,e[ot]+ +X)),ct===e[ot]&&+X>0?q={ok:!1,msg:"The store has no more room."}:Xe.tap()}else if(H==="mode")e.mode=ot,Xe.tap();else if(H==="order")q=N.order(e.mode,e.food,e.parts),q.ok&&(e.food=e.parts=0);else if(H==="repair")q=N.repair(ot);else if(H==="upgrade")q=N.upgrade(ot);else if(H==="buy")q=N.buy(ot);else if(H==="price")q=N.setPrice(ot,+X);else if(H==="prep")q=N.prepare(ot,!N.s.prep[ot]);else if(H==="prepall")q=N.prepareAll();else if(H==="plan")q=N.planNight();else if(H==="hand")q=N.toggleHand();else if(H==="bench"){i.startBench();return}else if(H==="copybench"){let lt=le("bench-t");(navigator.clipboard?navigator.clipboard.writeText(lt.textContent):Promise.reject()).then(()=>S("Result copied"),()=>{let ct=getSelection(),mt=document.createRange();lt.style.userSelect="text",lt.style.webkitUserSelect="text",mt.selectNodeContents(lt),ct.removeAllRanges(),ct.addRange(mt),S("Select and copy the text")});return}else if(H==="look"){g(),i.look(),Xe.tap();return}else if(H==="loan")q=N.takeLoan(),q.ok&&b();else if(H==="opt"||H==="q")i.setOpt(H==="q"?"q":ot,H==="q"?ot:!i.opts[ot]),Xe.tap();else if(H==="restart"){v('<h2>Start over?</h2><p>This deletes your bay and begins again on 1 May. It cannot be undone.</p><button class="btn" data-act="closemodal">Keep my bay</button><button class="btn alt" data-act="wipe">Delete and start over</button>');return}else if(H==="closemodal")b();else if(H==="wipe"){b(),g(),i.newGame();return}else if(H==="play"){i.play(ot==="new");return}q.msg&&S(q.msg,q.ok?"":"bad"),!q.ok&&q.msg&&Xe.no(),m(),A()}addEventListener("pointerdown",()=>{n=!0,i.unlock()},!0);let M=()=>{n=!1,s&&(s=!1,setTimeout(m,60))};addEventListener("pointerup",M,!0),addEventListener("pointercancel",M,!0),document.addEventListener("click",R=>{let N=R.target.closest("[data-act],[data-open],[data-close],[data-speed]");N&&(N.dataset.act?p(N.dataset.act):"close"in N.dataset?(Xe.tap(),g()):N.dataset.speed?(Xe.tap(),i.setSpeed(+N.dataset.speed)):(Xe.tap(),t===N.dataset.open?g():d(N.dataset.open)))}),addEventListener("keydown",R=>{R.key==="Escape"?g():R.key===" "&&R.target===document.body?(R.preventDefault(),i.setSpeed(i.speed?0:i.last||1)):"124".includes(R.key)&&i.mode==="play"&&R.key.length===1&&i.setSpeed(+R.key)});function S(R,N=""){let H=document.createElement("div");H.className="toast "+N,H.textContent=R;let ot=le("toasts");for(;ot.children.length>1;)ot.firstChild.remove();ot.append(H),setTimeout(()=>H.remove(),2900)}function v(R){le("modal").innerHTML=`<div class="card" role="dialog" aria-modal="true">${R}</div>`,le("modal").hidden=!1,i.onModal(!0)}function b(){le("modal").hidden||(le("modal").hidden=!0,i.onModal(!1))}function E(){let R=r(),N=R.upkeep()*60,H=R.s.cash;v(`<h2>Winter is here</h2><p>The last guests are gone. Until 1 May the bay lives on savings, and most of the storms come now.</p><div class="sec">${ve("In the bank",Kt(H))}${ve("Upkeep, 60 days","\u2212"+Kt(N))}${ve("Left for repairs",Kt(H-N),H<N?"neg":"")}${ve("Spare parts",R.s.parts)}</div><p>${H<N?"You are short. The Konoba still feeds the locals, and the bank lends once.":"You can make it, if you secure the bay before each Bura."}</p><button class="btn" data-act="closemodal">Into the winter</button>`)}function I(R){let N=r(),H=N.s.months.slice(-12),ot=X=>H.reduce((q,lt)=>q+lt[X],0);v(`<h2>Year ${R} survived</h2><p>It is 1 May. The first ferry with guests is on its way.</p>${u(H)}<div class="sec" style="margin-top:14px">${ve("Income",Kt(ot("i")))}${ve("Running costs","\u2212"+Kt(ot("e")))}${ve("Invested in the village","\u2212"+Kt(ot("x")))}${ve("In the bank",Kt(N.s.cash))}${ve("Storm days so far",N.s.stats.survived)}${ve("Reputation",N.s.rep.toFixed(1)+" stars")}</div><button class="btn" data-act="closemodal">Start year ${R+1}</button>`)}function _(R,N){let H=Math.min(...R.map(X=>X.fps)),ot=H>=55?"Smooth everywhere":H>=40?"Good, with room to improve":H>=28?"Playable, but not smooth":"Too slow on this device";v(`<h2>${ot}</h2><p>Average frames per second, and the slowest one percent.</p><div class="sec">${R.map(X=>ve(X.n,`${Math.round(X.fps)} <span style="color:var(--mute);font-weight:500">/ ${Math.round(X.low)}</span>`,X.fps<40?"neg":"")).join("")}</div><pre id="bench-t"></pre><button class="btn" data-act="copybench">Copy result</button><button class="btn alt" data-act="closemodal">Back to the bay</button>`),le("bench-t").textContent=[`SeaPalace ${i.version} speed test`,...R.map(X=>`${X.n}: ${Math.round(X.fps)} fps, low ${Math.round(X.low)}`),`Graphics: ${N.q}, ${N.fx}`,`Picture: ${N.size}, scale ${N.scale}`,`Load: ${N.calls[0]} calls, ${Math.round(N.calls[1]/1e3)}k triangles`,`GPU: ${N.gpu}`,`Device: ${N.device}`].join(`
`)}function T(){let R=r();v(`<h2>The bank has closed the account</h2><p>You are ${Kt(-R.s.cash)} overdrawn on ${Nl(R.s.day)}, year ${R.year}. The limit is ${Kt(1500)}.</p>${R.s.loanUsed?"":'<button class="btn" data-act="loan">Take a \u20AC3,000 loan and go on</button>'}<button class="btn ${R.s.loanUsed?"":"alt"}" data-act="wipe">Start again on 1 May</button>`)}function A(){let R=r(),N=R.s,H=N.today,ot=R.hour,X=Tt=>Object.values(Tt).reduce((jt,$t)=>jt+$t,0),q=X(H.in)-(H.in.loan||0)-X(H.out)+(H.out.invest||0);Gn("h-cash",Kt(N.cash)),Gn("h-net",q?(q>0?"+":"")+Kt(q):"today"),le("h-net").classList.toggle("neg",q<0),le("h-cash").classList.toggle("neg",N.cash<0),Gn("h-rep",N.rep.toFixed(1));let lt=R.integrity();Gn("h-int",xs(lt)),le("h-int").parentNode.classList.toggle("bad",lt<60),Gn("h-date",Nl(N.day)),Gn("h-time",`${String(Math.floor(ot%24)).padStart(2,"0")}:00`),Gn("h-season",R.summer?`${R.daysToWinter()} days to winter`:`${R.daysToSummer()} days to summer`);let ct=R.forecast();Ji("fc",ct.map((Tt,jt)=>`<span class="w-${Tt.k}">${jd(Tt.k)}<span><small>${jt===0?Hn[Tt.k].kts+" kn":jt===1?"Tomorrow":Tt.sure+"% likely"}</small><b>${Tt.k==="storm"?"Storm":Hn[Tt.k].name}</b></span></span>`).join(""));let mt=R.goal();Ji("goal",mt?`${pn("flag")}<span><b>${mt.t}</b><small>Reward ${Kt(mt.reward)}</small></span>`:`${pn("check")}<span><b>All goals reached</b></span>`),Gn("d-workshop",N.jobs.length?`${N.jobs.length} ${N.jobs.length>1?"jobs":"job"}`:"Free"),Gn("d-supplies",R.owned("konoba")?`${N.food} / ${N.parts}`:`${N.parts} parts`),Gn("d-storm",R.prepIds().every(Tt=>N.prep[Tt])?"Secured":N.plan?"23:00":"Open"),Gn("d-ledger",Kt(-R.upkeep())+"/d"),le("dot-supplies").hidden=!(R.owned("konoba")&&N.food+R.incoming("food")<20||N.parts+R.incoming("parts")<3),le("dot-storm").hidden=!(!R.prepIds().every(Tt=>N.prep[Tt])&&!N.plan&&ct.slice(0,2).some(Tt=>Tt.k==="bura"||Tt.k==="storm")),le("dot-workshop").hidden=!["riva","workshop","bikes",...R.owned("konoba")?["konoba"]:[]].some(Tt=>R.cond(Tt)<60&&!N.jobs.some(jt=>jt.t===Tt)),P(ct)}function P(R){let N=r(),H=N.s,ot=N.prepIds().every(ct=>H.prep[ct])||H.plan,X=R[0].k==="bura"||R[0].k==="storm"?0:R[1].k==="bura"||R[1].k==="storm"?1:-1,q=X>=0&&!ot&&!(X===0&&N.hour>20)&&!t,lt=le("alert");lt.hidden===q&&(lt.hidden=!q),q&&(lt.classList.toggle("storm",R[X].k==="storm"),Ji("alert",`${pn("warn")}<p><b>${Hn[R[X].k].name} ${X?"tomorrow":"is here"}</b>${X?"Secure the bay tonight.":"Damage grows by the hour."}</p>${X?'<button class="btn sm" data-act="plan">Secure tonight</button>':'<button class="btn sm" data-act="prepall">Secure now</button>'}`))}function U(){let R=r();le("needle").style.left=((R.s.day%120+R.s.tick/40)/120*100).toFixed(2)+"%"}function k(R){document.querySelectorAll("#speed button").forEach(N=>N.classList.toggle("on",+N.dataset.speed===R))}let D={},V={x:0,y:0,on:!1};for(let R of Object.keys(Jd)){let N=document.createElement("button");N.className="pin",N.dataset.open=R,N.setAttribute("aria-label",(ce[R]||lr[R]).name),le("pins").append(N),D[R]={el:N,k:""}}function Z(){let R=r(),N=R.s;for(let H in D){let ot="",X=Jd[H],q=0;lr[H]?(ot="locked",X="lock"):R.owned(H)?((N.biz[H].cond<60||H==="bikes"&&R.cond("fleet")<45||H==="konoba"&&N.food<10)&&(ot="need"),H==="workshop"&&N.jobs.length&&(q=Math.round((1-N.jobs[0].left/N.jobs[0].h)*12)/12||.04)):(ot=N.cash>=ce[H].price?"sale":"locked",X=ot==="sale"?"fork":"lock");let lt=ot+X+q;D[H].k!==lt&&(D[H].k=lt,D[H].el.className="pin "+ot,D[H].el.innerHTML=`<span>${pn(X)}</span>${q?`<i><svg viewBox="0 0 42 42"><circle cx="21" cy="21" r="19.500" pathLength="100" stroke-dasharray="${q*100} 100"/></svg></i>`:""}`)}}function J(R){for(let N in D){let H=D[N];R.project(N,V),V.on!==H.on&&(H.on=V.on,H.el.style.display=V.on?"":"none"),V.on&&(H.el.style.transform=`translate3d(${V.x.toFixed(1)}px,${V.y.toFixed(1)}px,0)`)}}let rt=Array.from({length:6},()=>{let R=document.createElement("div");return R.className="pop",le("fx").append(R),R}),$=0,nt={};function st(R,N){nt[R]=(nt[R]||0)+N}function Mt(R){for(let N in nt){if(R.project(N,V),V.on){let H=rt[$++%rt.length];H.innerHTML=`<b>+${Kt(nt[N])}</b>`,H.style.opacity=1,H.style.transform=`translate3d(${V.x+14}px,${V.y-34}px,0)`,Xe.income()}delete nt[N]}}return{benchResult:_,show:d,hide:g,refresh:m,hud:A,toast:S,modal:v,closeModal:b,winter:E,year:I,over:T,needle:U,speed:k,pinState:Z,placePins:J,income:st,flushPops:Mt,get open(){return t},get modalOpen(){return!le("modal").hidden},title(R){le("title").classList.remove("boot"),le("t-act").innerHTML=R?`<button class="btn" data-act="play">Continue <small>${R}</small></button><button class="btn alt" data-act="restart">New game</button>`:'<button class="btn" data-act="play:new">Open the bay</button>'},enter(){le("title").classList.add("gone"),setTimeout(()=>{le("title").hidden=!0},520);for(let R of["hud","low","dock","pins"])le(R).hidden=!1},bar(R){le("t-bar").style.transform=`scaleX(${R})`}}}var sp="seapalace.save.v1",rp="seapalace.settings",ap=i=>{try{return JSON.parse(localStorage.getItem(i))}catch{return null}},op=(i,t)=>{try{localStorage.setItem(i,JSON.stringify(t))}catch{}},Yt={version:"0.3.0",mode:"title",speed:1,last:1,held:!1,modal:!1,opts:Object.assign({sound:!0,hold:!0,q:Hd()},ap(rp)||{}),bench:null,startBench:H_,sim:null,look:()=>Le.lookOut(),unlock:Yd,setSpeed:Vl,setOpt:z_,newGame:q_,play:lp,onPanel:V_,onModal:X_},Le,de,da=0,Bl=0,tp=0,ep=0,np=0;function Vh(){Yt.sim.on((i,t)=>{i==="income"?de.income(t.id,t.v):i==="note"?t.tone!=="info"&&de.toast(t.text,t.tone==="good"?"good":t.tone==="bad"?"bad":""):i==="goal"?(Xe.goal(),de.toast(`${t.g.t}: done. +\u20AC${t.g.reward}`,"good")):i==="warning"?(Xe.warn(),Yt.speed>1&&Vl(1)):i==="ferry"?Xe.horn():i==="repaired"?Xe.hammer():Xe[i]&&Xe[i](),i==="winter"&&de.winter(),i==="year"&&de.year(t.year),i==="over"&&de.over(),(i==="newday"||i==="build")&&Ki()})}function Ki(){Yt.mode==="play"&&op(sp,Yt.sim.s)}function Vl(i){Yt.speed=i,i&&(Yt.last=i),de.speed(i)}function z_(i,t){Yt.opts[i]=t,op(rp,Yt.opts),i==="sound"&&Bh(t),i==="q"&&(Ki(),location.reload()),de.refresh()}function V_(i){Yt.held=!!i&&Yt.opts.hold,i?Le.focus({storm:"none",supplies:"none"}[i]||i,!0):Yt.mode==="play"&&Le.home()}var kl=[["Whole bay, midday",12,"sunny"],["Waterfront, afternoon",15.5,"sunny"],["Street close up",11,"sunny"],["Mega storm",14,"storm"],["Sunset over the sea",19.6,"sunny"]];function H_(){de.closeModal(),de.hide(),Yt.bench={i:0,t:-.7,ms:[],out:[]},document.body.classList.add("bench")}function G_(i){let t=Yt.bench;if(t){if(t.t+=i/1e3,t.t>0&&t.ms.push(i),t.t>=6){let e=t.ms.slice().sort((s,r)=>s-r),n=e.reduce((s,r)=>s+r,0)/e.length;if(t.out.push({n:kl[t.i][0],fps:1e3/n,low:1e3/e[Math.min(e.length-1,Math.floor(e.length*.99))]}),t.ms=[],t.t=-.7,++t.i>=kl.length)return W_()}Le.fly(t.i,Math.max(0,Math.min(1,t.t/6)))}}function W_(){let i=Yt.bench.out;Yt.bench=null,document.body.classList.remove("bench"),Le.home(!0);let t=Le.renderer.domElement;de.benchResult(i,{device:(navigator.userAgent.match(/\(([^)]+)\)/)||[])[1]||"",gpu:Le.gpu(),size:`${t.width} \xD7 ${t.height}`,scale:Math.round(Le.scale*100)+"%",q:Yt.opts.q,fx:Le.fx,calls:Le.calls()})}function X_(i){Yt.modal=i}function q_(){Yt.sim=new or,Vh(),Yt.mode==="title"?lp(!0):(Ki(),Vl(1),de.hud(),de.pinState(),Le.home())}function lp(i){i&&(Yt.sim=new or,Vh()),Yt.mode="play",de.enter(),de.hud(),de.pinState(),Vl(1),Le.home(),Ki(),Yt.sim.s.over&&de.over()}var zl={hour:9,wx:"sunny",crowd:0,riders:0,parked:0,tables:0,diners:0,beach:0,sails:0,yacht:!1,ferry:!0,small:!0,pace:1,moored:0,spin:!1,biz:{workshop:{},bikes:{},konoba:{}}},$_={sunny:1,jugo:.6,bura:.14,storm:.02},Ol=(i,t,e,n)=>Math.max(0,Math.min(1,(i-t)/n,(e-i)/n));function Y_(i,t){let e=Yt.sim,n=e.s,s=Yt.mode==="title"||!!Yt.bench,r=Yt.bench?kl[Yt.bench.i][1]:s?18.7:Nh(Math.min(.9999,(n.tick+i)/40)),a=Yt.bench?kl[Yt.bench.i][2]:s?"sunny":e.weather,o=s?3:e.month,l=zl,c=$_[a],h=Uh[o];l.hour=r,l.wx=a,l.spin=s&&!Yt.bench,l.pace=s?4:Math.max(1,t),l.crowd=s?.8:(.05+h*.95)*c*Ol(r,6.5,24.5,2.5)*(.6+n.rep*.08);let f=ce.bikes.fleet[n.biz.bikes.lvl-1],u=s?5:r>8&&r<19&&!n.prep.bikes?Math.min(8,Math.ceil(n.today.bikes*.6)):0;l.riders=u,l.parked=n.prep.bikes||a==="storm"?0:Math.max(0,f-(r<19?n.today.bikes:0));let d=s?3:n.biz.konoba.lvl,g=d&&!n.prep.konoba;l.tables=g?[0,4,6,8,10,12][d]:0,l.diners=s?12:g?Math.min(l.tables*2,Math.round(e.demand("konoba")/4*(Ol(r,17.8,23.6,1)+.4*Ol(r,11.8,14.8,.6)))):0,n.food<=0&&!s&&(l.diners=0),l.beach=h*(a==="sunny"?1:a==="jugo"?.2:0)*Ol(r,8.5,20,1.6),h<.3&&(l.beach=0),l.sails=a==="sunny"?Math.round(h*3):a==="jugo"?Math.round(h*1.5):0,l.moored=Math.min(1,h*1.1+.04)*(a==="storm"?.35:a==="bura"?.6:1),l.yacht=s||h>.9&&a==="sunny"&&n.rep>3.4,l.ferry=a==="sunny"||a==="jugo",l.small=s||!n.prep.riva;for(let y in l.biz){let m=l.biz[y];m.lvl=s?Math.max(1,n.biz[y].lvl):n.biz[y].lvl,m.cond=s?100:n.biz[y].cond,m.stowed=y==="konoba"?n.prep.konoba:n.prep.bikes}return l}var kh=24/40;function zh(i,t){let e=Yt.mode==="play"&&!Yt.held&&!Yt.modal&&!Yt.bench&&Yt.speed>0&&!Yt.sim.s.over,n=e?Yt.speed:0;if(e){da+=i*n;let s=0;for(;da>=kh&&s++<8;)if(da-=kh,Yt.sim.tickOnce(),Yt.modal||Yt.sim.s.over){da=0;break}}Le.update(i,Y_(da/kh,n),t),ha(zl.wx,i,zl.hour),Yt.mode==="play"&&(de.placePins(Le),(tp+=i)>.25&&(tp=0,de.hud(),de.pinState(),de.needle(),de.refresh()),(ep+=i)>.45&&(ep=0,de.flushPops(Le)),(np+=i)>20&&(np=0,Ki()))}function cp(i){if(requestAnimationFrame(cp),Yt.frozen)return;let t=i-Bl;Bl=i,Le.adapt(t),G_(t),zh(Math.min(.05,t/1e3)),Le.render()}document.addEventListener("visibilitychange",()=>{document.hidden&&Ki(),Bl=performance.now()});addEventListener("pagehide",Ki);async function Z_(){let i=()=>new Promise(n=>{let s=setTimeout(n,60);requestAnimationFrame(()=>setTimeout(()=>{clearTimeout(s),n()},0))});document.getElementById("title").classList.add("boot"),document.documentElement.classList.toggle("hq",Yt.opts.q==="high"&&!matchMedia("(pointer:coarse)").matches),Bh(Yt.opts.sound);let t=ap(sp);Yt.sim=new or(t&&t.v===1?t:null),de=Qd(Yt),Vh(),de.bar(.3),await i();try{Le=await Gd(document.getElementById("world"),Yt.opts.q,"map/",n=>de.bar(.3+n*.45))}catch(n){console.error(n),document.getElementById("t-line").textContent=/map|fetch|webp|png/i.test(n.message)?"The map could not be loaded. Check the connection and reload.":"This device cannot show 3D graphics. Try another browser, or turn on hardware acceleration.",document.getElementById("t-act").innerHTML="";return}Le.onPick=n=>{Yt.mode==="play"&&(n?(Xe.tap(),de.show(n)):de.hide())},Le.onBolt=Xe.thunder;let e=Le.renderer.domElement;e.addEventListener("webglcontextlost",n=>{n.preventDefault(),Ki()}),e.addEventListener("webglcontextrestored",()=>location.reload()),de.bar(.8),await i(),zh(.016,!0),Le.render(),de.bar(1),await i(),de.title(t&&t.v===1?`${t.day%10+1} ${ms[Math.floor(t.day/10)%12]}, year ${Math.floor(t.day/120)+1}`:""),Bl=performance.now(),location.hash==="#test"&&(Yt.frozen=!0,window.SP={app:Yt,get eng(){return Le},ui:de,step:zh,view:zl}),requestAnimationFrame(cp)}Z_();})();
