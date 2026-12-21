(()=>{var es={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ns={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nf=0,Yc=1,sf=2;var ws=1,rf=2,pr=3,is=0,ln=1,ui=2,fi=0,Ci=1,ss=2,Zc=3,Jc=4,Jo=5;var Es=100,af=101,of=102,lf=103,cf=104,hf=200,Ko=201,uf=202,ff=203,pa=204,Kc=205,df=206,pf=207,mf=208,gf=209,xf=210,vf=211,_f=212,yf=213,Mf=214,mo=0,go=1,xo=2,rr=3,vo=4,_o=5,yo=6,Mo=7,jo=0,bf=1,Sf=2,Qn=0,jc=1,Qc=2,th=3,ma=4,eh=5,nh=6,ih=7;var sh=300,rs=301,Ts=302,Qo=303,tl=304,ga=306,Zn=1e3,oi=1001,bo=1002,nn=1003,wf=1004;var xa=1005;var Ve=1006,el=1007;var di=1008;var wn=1009,rh=1010,ah=1011,mr=1012,nl=1013,ti=1014,On=1015,Mn=1016,il=1017,sl=1018,gr=1020,oh=35902,lh=35899,ch=1021,hh=1022,En=1023,ci=1026,as=1027,rl=1028,al=1029,os=1030,ol=1031;var ll=1033,va=33776,_a=33777,ya=33778,Ma=33779,cl=35840,hl=35841,ul=35842,fl=35843,dl=36196,pl=37492,ml=37496,gl=37488,xl=37489,ba=37490,vl=37491,_l=37808,yl=37809,Ml=37810,bl=37811,Sl=37812,wl=37813,El=37814,Tl=37815,Al=37816,Rl=37817,Cl=37818,Pl=37819,Il=37820,Ll=37821,Dl=36492,Ul=36494,Nl=36495,Fl=36283,Ol=36284,Sa=36285,Bl=36286;var Vr=2300,So=2301,fo=2302,kc=2303,zc=2400,Hc=2401,Vc=2402;var Ef=3200;var kl=0,Tf=1,Pi="",dn="srgb",Gr="srgb-linear",Wr="linear",we="srgb";var po=7680;var Af=519,Rf=512,Cf=513,Pf=514,zl=515,If=516,Lf=517,Hl=518,Df=519,Uf=35044,ls=35048;var uh="300 es",Yn=2e3,ar=2001;function Zp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nf(){let i=Xr("canvas");return i.style.display="block",i}var bu={},or=null;function fh(...i){let t="THREE."+i.shift();or?or("log",t,...i):console.log(t,...i)}function Ff(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=Ff(i);let t="THREE."+i.shift();if(or)or("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){i=Ff(i);let t="THREE."+i.shift();if(or)or("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ms(...i){let t=i.join(" ");t in bu||(bu[t]=!0,qt(...i))}function Of(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Bf={[mo]:go,[xo]:yo,[vo]:Mo,[rr]:_o,[go]:mo,[yo]:xo,[Mo]:vo,[_o]:rr},Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Su=1234567,zr=Math.PI/180,lr=180/Math.PI;function xr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function dh(i,t){return(i%t+t)%t}function Kp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function jp(i,t,e){return i!==t?(e-i)/(t-i):0}function Hr(i,t,e){return(1-e)*i+e*t}function Qp(i,t,e,n){return Hr(i,t,1-Math.exp(-e*n))}function t0(i,t=1){return t-Math.abs(dh(i,t*2)-t)}function e0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function n0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function i0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function s0(i,t){return i+Math.random()*(t-i)}function r0(i){return i*(.5-Math.random())}function a0(i){i!==void 0&&(Su=i);let t=Su+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function o0(i){return i*zr}function l0(i){return i*lr}function c0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function h0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function u0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function f0(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),f=r((t-n)/2),h=a((t-n)/2),p=r((n-t)/2),x=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*f,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*x,l*p,o*c);break;case"YXY":i.set(l*p,o*u,l*x,o*c);break;case"ZYZ":i.set(l*x,l*p,o*u,o*c);break;default:qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ir(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function _n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var wa={DEG2RAD:zr,RAD2DEG:lr,generateUUID:xr,clamp:ie,euclideanModulo:dh,mapLinear:Kp,inverseLerp:jp,lerp:Hr,damp:Qp,pingpong:t0,smoothstep:e0,smootherstep:n0,randInt:i0,randFloat:s0,randFloatSpread:r0,seededRandom:a0,degToRad:o0,radToDeg:l0,isPowerOfTwo:c0,ceilPowerOfTwo:h0,floorPowerOfTwo:u0,setQuaternionFromProperEuler:f0,normalize:_n,denormalize:ir},_h=class _h{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_h.prototype.isVector2=!0;var Ot=_h,sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],p=r[a+1],x=r[a+2],b=r[a+3];if(f!==b||l!==h||c!==p||u!==x){let m=l*h+c*p+u*x+f*b;m<0&&(h=-h,p=-p,x=-x,b=-b,m=-m);let d=1-o;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);d=Math.sin(d*y)/M,o=Math.sin(o*y)/M,l=l*d+h*o,c=c*d+p*o,u=u*d+x*o,f=f*d+b*o}else{l=l*d+h*o,c=c*d+p*o,u=u*d+x*o,f=f*d+b*o;let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+u*f+l*p-c*h,t[e+1]=l*x+u*h+c*f-o*p,t[e+2]=c*x+u*p+o*h-l*f,t[e+3]=u*x-o*f-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"YXZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"ZXY":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"ZYX":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"YZX":this._x=h*u*f+c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f-h*p*x;break;case"XZY":this._x=h*u*f-c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f+h*p*x;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+o+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yh=class yh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pc.copy(this).projectOnVector(t),this.sub(pc)}reflect(t){return this.sub(pc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yh.prototype.isVector3=!0;var k=yh,pc=new k,wu=new sn,Mh=class Mh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],p=n[5],x=n[8],b=s[0],m=s[3],d=s[6],y=s[1],M=s[4],_=s[7],w=s[2],S=s[5],C=s[8];return r[0]=a*b+o*y+l*w,r[3]=a*m+o*M+l*S,r[6]=a*d+o*_+l*C,r[1]=c*b+u*y+f*w,r[4]=c*m+u*M+f*S,r[7]=c*d+u*_+f*C,r[2]=h*b+p*y+x*w,r[5]=h*m+p*M+x*S,r[8]=h*d+p*_+x*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,p=c*r-a*l,x=e*f+n*h+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return t[0]=f*b,t[1]=(s*c-u*n)*b,t[2]=(o*n-s*a)*b,t[3]=h*b,t[4]=(u*e-s*l)*b,t[5]=(s*r-o*e)*b,t[6]=p*b,t[7]=(n*l-c*e)*b,t[8]=(a*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ms("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mc.makeScale(t,e)),this}rotate(t){return Ms("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mc.makeRotation(-t)),this}translate(t,e){return Ms("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Mh.prototype.isMatrix3=!0;var jt=Mh,mc=new jt,Eu=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tu=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function d0(){let i={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?Wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ms("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ms("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gr]:{primaries:t,whitePoint:n,transfer:Wr,toXYZ:Eu,fromXYZ:Tu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Eu,fromXYZ:Tu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}var he=d0();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gs,wo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gs===void 0&&(Gs=Xr("canvas")),Gs.width=t.width,Gs.height=t.height;let s=Gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Xr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},p0=0,cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=xr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(gc(s[a].image)):r.push(gc(s[a]))}else r=gc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function gc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var m0=0,xc=new k,on=class i extends Jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=oi,s=oi,r=Ve,a=di,o=En,l=wn,c=i.DEFAULT_ANISOTROPY,u=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=xr(),this.name="",this.source=new cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(xc).x}get height(){return this.source.getSize(xc).y}get depth(){return this.source.getSize(xc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zn:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zn:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=sh;on.DEFAULT_ANISOTROPY=1;var bh=class bh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],x=l[9],b=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-b)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+b)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(p+1)/2,w=(d+1)/2,S=(u+h)/4,C=(f+b)/4,v=(x+m)/4;return M>_&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=C/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=v/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=C/r,s=v/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-x)*(m-x)+(f-b)*(f-b)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(f-b)/y,this.z=(h-u)/y,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bh.prototype.isVector4=!0;var Ee=bh,Eo=class extends Jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new on(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new cr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends Eo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qr=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Zo=class Zo{constructor(t,e,n,s,r,a,o,l,c,u,f,h,p,x,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,h,p,x,b,m)}set(t,e,n,s,r,a,o,l,c,u,f,h,p,x,b,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=x,d[11]=b,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ws.setFromMatrixColumn(t,0).length(),r=1/Ws.setFromMatrixColumn(t,1).length(),a=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,p=a*f,x=o*u,b=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=p+x*c,e[5]=h-b*c,e[9]=-o*l,e[2]=b-h*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,p=l*f,x=c*u,b=c*f;e[0]=h+b*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=p*o-x,e[6]=b+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,p=l*f,x=c*u,b=c*f;e[0]=h-b*o,e[4]=-a*f,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*u,e[9]=b-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,p=a*f,x=o*u,b=o*f;e[0]=l*u,e[4]=x*c-p,e[8]=h*c+b,e[1]=l*f,e[5]=b*c+h,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,p=a*c,x=o*l,b=o*c;e[0]=l*u,e[4]=b-h*f,e[8]=x*f+p,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*f+x,e[10]=h-b*f}else if(t.order==="XZY"){let h=a*l,p=a*c,x=o*l,b=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+b,e[5]=a*u,e[9]=p*f-x,e[2]=x*f-p,e[6]=o*u,e[10]=b*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(g0,t,x0)}lookAt(t,e,n){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),ki.crossVectors(n,Rn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),ki.crossVectors(n,Rn)),ki.normalize(),Va.crossVectors(Rn,ki),s[0]=ki.x,s[4]=Va.x,s[8]=Rn.x,s[1]=ki.y,s[5]=Va.y,s[9]=Rn.y,s[2]=ki.z,s[6]=Va.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],p=n[13],x=n[2],b=n[6],m=n[10],d=n[14],y=n[3],M=n[7],_=n[11],w=n[15],S=s[0],C=s[4],v=s[8],E=s[12],R=s[1],I=s[5],N=s[9],H=s[13],U=s[2],D=s[6],Y=s[10],Q=s[14],ct=s[3],J=s[7],at=s[11],ft=s[15];return r[0]=a*S+o*R+l*U+c*ct,r[4]=a*C+o*I+l*D+c*J,r[8]=a*v+o*N+l*Y+c*at,r[12]=a*E+o*H+l*Q+c*ft,r[1]=u*S+f*R+h*U+p*ct,r[5]=u*C+f*I+h*D+p*J,r[9]=u*v+f*N+h*Y+p*at,r[13]=u*E+f*H+h*Q+p*ft,r[2]=x*S+b*R+m*U+d*ct,r[6]=x*C+b*I+m*D+d*J,r[10]=x*v+b*N+m*Y+d*at,r[14]=x*E+b*H+m*Q+d*ft,r[3]=y*S+M*R+_*U+w*ct,r[7]=y*C+M*I+_*D+w*J,r[11]=y*v+M*N+_*Y+w*at,r[15]=y*E+M*H+_*Q+w*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],p=t[14],x=t[3],b=t[7],m=t[11],d=t[15],y=l*p-c*h,M=o*p-c*f,_=o*h-l*f,w=a*p-c*u,S=a*h-l*u,C=a*f-o*u;return e*(b*y-m*M+d*_)-n*(x*y-m*w+d*S)+s*(x*M-b*w+d*C)-r*(x*_-b*S+m*C)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],p=t[11],x=t[12],b=t[13],m=t[14],d=t[15],y=e*o-n*a,M=e*l-s*a,_=e*c-r*a,w=n*l-s*o,S=n*c-r*o,C=s*c-r*l,v=u*b-f*x,E=u*m-h*x,R=u*d-p*x,I=f*m-h*b,N=f*d-p*b,H=h*d-p*m,U=y*H-M*N+_*I+w*R-S*E+C*v;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/U;return t[0]=(o*H-l*N+c*I)*D,t[1]=(s*N-n*H-r*I)*D,t[2]=(b*C-m*S+d*w)*D,t[3]=(h*S-f*C-p*w)*D,t[4]=(l*R-a*H-c*E)*D,t[5]=(e*H-s*R+r*E)*D,t[6]=(m*_-x*C-d*M)*D,t[7]=(u*C-h*_+p*M)*D,t[8]=(a*N-o*R+c*v)*D,t[9]=(n*R-e*N-r*v)*D,t[10]=(x*S-b*_+d*y)*D,t[11]=(f*_-u*S-p*y)*D,t[12]=(o*E-a*I-l*v)*D,t[13]=(e*I-n*E+s*v)*D,t[14]=(b*M-x*w-m*y)*D,t[15]=(u*w-f*M+h*y)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,p=r*u,x=r*f,b=a*u,m=a*f,d=o*f,y=l*c,M=l*u,_=l*f,w=n.x,S=n.y,C=n.z;return s[0]=(1-(b+d))*w,s[1]=(p+_)*w,s[2]=(x-M)*w,s[3]=0,s[4]=(p-_)*S,s[5]=(1-(h+d))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(x+M)*C,s[9]=(m-y)*C,s[10]=(1-(h+b))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ws.set(s[0],s[1],s[2]).length(),o=Ws.set(s[4],s[5],s[6]).length(),l=Ws.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xn.copy(this);let c=1/a,u=1/o,f=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=u,Xn.elements[5]*=u,Xn.elements[6]*=u,Xn.elements[8]*=f,Xn.elements[9]*=f,Xn.elements[10]*=f,e.setFromRotationMatrix(Xn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Yn,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),p=(n+s)/(n-s),x,b;if(l)x=r/(a-r),b=a*r/(a-r);else if(o===Yn)x=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===ar)x=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Yn,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),p=-(n+s)/(n-s),x,b;if(l)x=1/(a-r),b=a/(a-r);else if(o===Yn)x=-2/(a-r),b=-(a+r)/(a-r);else if(o===ar)x=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Zo.prototype.isMatrix4=!0;var Kt=Zo,Ws=new k,Xn=new Kt,g0=new k(0,0,0),x0=new k(1,1,1),ki=new k,Va=new k,Rn=new k,Au=new Kt,Ru=new sn,Kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ru.setFromEuler(this),this.setFromQuaternion(Ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},v0=0,Cu=new k,Xs=new sn,yi=new Kt,Ga=new k,Dr=new k,_0=new k,y0=new sn,Pu=new k(1,0,0),Iu=new k(0,1,0),Lu=new k(0,0,1),Du={type:"added"},M0={type:"removed"},qs={type:"childadded",child:null},vc={type:"childremoved",child:null},an=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new Kn,n=new sn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new jt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis(Pu,t)}rotateY(t){return this.rotateOnAxis(Iu,t)}rotateZ(t){return this.rotateOnAxis(Lu,t)}translateOnAxis(t,e){return Cu.copy(t).applyQuaternion(this.quaternion),this.position.add(Cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pu,t)}translateY(t){return this.translateOnAxis(Iu,t)}translateZ(t){return this.translateOnAxis(Lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ga.copy(t):Ga.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Dr,Ga,this.up):yi.lookAt(Ga,Dr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(yi),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Du),qs.child=t,this.dispatchEvent(qs),qs.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(M0),vc.child=t,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Du),qs.child=t,this.dispatchEvent(qs),qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,_0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,y0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};an.DEFAULT_UP=new k(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},b0={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,n),d=this._getHandJoint(c,b);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&h>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(b0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new li;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Wa={h:0,s:0,l:0};function _c(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=dh(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=_c(a,r,t+1/3),this.g=_c(a,r,t),this.b=_c(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=dn){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let n=kf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return he.workingToColorSpace(fn.copy(this),t),Math.round(ie(fn.r*255,0,255))*65536+Math.round(ie(fn.g*255,0,255))*256+Math.round(ie(fn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(fn.copy(this),e);let n=fn.r,s=fn.g,r=fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=dn){he.workingToColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,s=fn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Wa);let n=Hr(zi.h,Wa.h,e),s=Hr(zi.s,Wa.s,e),r=Hr(zi.l,Wa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Ut;Ut.NAMES=kf;var $r=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var bs=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qn=new k,Mi=new k,yc=new k,bi=new k,$s=new k,Ys=new k,Uu=new k,Mc=new k,bc=new k,Sc=new k,wc=new Ee,Ec=new Ee,Tc=new Ee,Wi=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qn.subVectors(s,e),Mi.subVectors(n,e),yc.subVectors(t,e);let a=qn.dot(qn),o=qn.dot(Mi),l=qn.dot(yc),c=Mi.dot(Mi),u=Mi.dot(yc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,p=(c*l-o*u)*h,x=(a*u-o*l)*h;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(a,bi.y),l.addScaledVector(o,bi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return wc.setScalar(0),Ec.setScalar(0),Tc.setScalar(0),wc.fromBufferAttribute(t,e),Ec.fromBufferAttribute(t,n),Tc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(wc,r.x),a.addScaledVector(Ec,r.y),a.addScaledVector(Tc,r.z),a}static isFrontFacing(t,e,n,s){return qn.subVectors(n,e),Mi.subVectors(t,e),qn.cross(Mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),qn.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;$s.subVectors(s,n),Ys.subVectors(r,n),Mc.subVectors(t,n);let l=$s.dot(Mc),c=Ys.dot(Mc);if(l<=0&&c<=0)return e.copy(n);bc.subVectors(t,s);let u=$s.dot(bc),f=Ys.dot(bc);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector($s,a);Sc.subVectors(t,r);let p=$s.dot(Sc),x=Ys.dot(Sc);if(x>=0&&p<=x)return e.copy(r);let b=p*c-l*x;if(b<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Ys,o);let m=u*x-p*f;if(m<=0&&f-u>=0&&p-x>=0)return Uu.subVectors(r,s),o=(f-u)/(f-u+(p-x)),e.copy(s).addScaledVector(Uu,o);let d=1/(m+b+h);return a=b*d,o=h*d,e.copy(n).addScaledVector($s,a).addScaledVector(Ys,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Dn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xa.copy(n.boundingBox)),Xa.applyMatrix4(t.matrixWorld),this.union(Xa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ur),qa.subVectors(this.max,Ur),Zs.subVectors(t.a,Ur),Js.subVectors(t.b,Ur),Ks.subVectors(t.c,Ur),Hi.subVectors(Js,Zs),Vi.subVectors(Ks,Js),xs.subVectors(Zs,Ks);let e=[0,-Hi.z,Hi.y,0,-Vi.z,Vi.y,0,-xs.z,xs.y,Hi.z,0,-Hi.x,Vi.z,0,-Vi.x,xs.z,0,-xs.x,-Hi.y,Hi.x,0,-Vi.y,Vi.x,0,-xs.y,xs.x,0];return!Ac(e,Zs,Js,Ks,qa)||(e=[1,0,0,0,1,0,0,0,1],!Ac(e,Zs,Js,Ks,qa))?!1:($a.crossVectors(Hi,Vi),e=[$a.x,$a.y,$a.z],Ac(e,Zs,Js,Ks,qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Si=[new k,new k,new k,new k,new k,new k,new k,new k],$n=new k,Xa=new Dn,Zs=new k,Js=new k,Ks=new k,Hi=new k,Vi=new k,xs=new k,Ur=new k,qa=new k,$a=new k,vs=new k;function Ac(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vs.fromArray(i,r);let o=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),l=t.dot(vs),c=e.dot(vs),u=n.dot(vs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var qe=new k,Ya=new Ot,S0=0,Le=class extends Jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:S0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uf,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ya.fromBufferAttribute(this,e),Ya.applyMatrix3(t),this.setXY(e,Ya.x,Ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ir(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_n(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ir(e,this.array)),e}setX(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ir(e,this.array)),e}setY(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ir(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ir(e,this.array)),e}setW(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),s=_n(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),s=_n(s,this.array),r=_n(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Yr=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Zr=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},w0=new Dn,Nr=new k,Rc=new k,Un=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):w0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Nr.subVectors(t,this.center);let e=Nr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Nr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Nr.copy(t.center).add(Rc)),this.expandByPoint(Nr.copy(t.center).sub(Rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},E0=0,Ln=new Kt,Cc=new an,js=new k,Cn=new Dn,Fr=new Dn,tn=new k,de=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zp(t)?Zr:Yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return Cc.lookAt(t),Cc.updateMatrix(),this.applyMatrix4(Cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(Cn.min,Fr.min),Cn.expandByPoint(tn),tn.addVectors(Cn.max,Fr.max),Cn.expandByPoint(tn)):(Cn.expandByPoint(Fr.min),Cn.expandByPoint(Fr.max))}Cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)tn.fromBufferAttribute(o,c),l&&(js.fromBufferAttribute(t,c),tn.add(js)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Le(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let v=0;v<n.count;v++)o[v]=new k,l[v]=new k;let c=new k,u=new k,f=new k,h=new Ot,p=new Ot,x=new Ot,b=new k,m=new k;function d(v,E,R){c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,R),h.fromBufferAttribute(r,v),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,R),u.sub(c),f.sub(c),p.sub(h),x.sub(h);let I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(b.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(I),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(I),o[v].add(b),o[E].add(b),o[R].add(b),l[v].add(m),l[E].add(m),l[R].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let v=0,E=y.length;v<E;++v){let R=y[v],I=R.start,N=R.count;for(let H=I,U=I+N;H<U;H+=3)d(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let M=new k,_=new k,w=new k,S=new k;function C(v){w.fromBufferAttribute(s,v),S.copy(w);let E=o[v];M.copy(E),M.sub(w.multiplyScalar(w.dot(E))).normalize(),_.crossVectors(S,E);let I=_.dot(l[v])<0?-1:1;a.setXYZW(v,M.x,M.y,M.z,I)}for(let v=0,E=y.length;v<E;++v){let R=y[v],I=R.start,N=R.count;for(let H=I,U=I+N;H<U;H+=3)C(t.getX(H+0)),C(t.getX(H+1)),C(t.getX(H+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,u=new k,f=new k;if(t)for(let h=0,p=t.count;h<p;h+=3){let x=t.getX(h+0),b=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),p=0,x=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?p=l[b]*o.data.stride+o.offset:p=l[b]*u;for(let d=0;d<u;d++)h[x++]=c[p++]}return new Le(h,u,f)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=t(h,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Pc=new k,T0=new k,A0=new jt,yn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Pc.subVectors(n,e).cross(T0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Pc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||A0.getNormalMatrix(t),s=this.coplanarPoint(Pc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},R0=0,hi=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=xr(),this.name="",this.type="Material",this.blending=Ci,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pa,this.blendDst=Kc,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=po,this.stencilZFail=po,this.stencilZPass=po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var wi=new k,Ic=new k,Za=new k,Ja=new k,Ti=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ic.copy(t).add(e).multiplyScalar(.5),Za.copy(e).sub(t).normalize(),Ja.copy(this.origin).sub(Ic);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Za),o=Ja.dot(this.direction),l=-Ja.dot(Za),c=Ja.lengthSq(),u=Math.abs(1-a*a),f,h,p,x;if(u>0)if(f=a*l-o,h=a*o-l,x=r*u,f>=0)if(h>=-x)if(h<=x){let b=1/u;f*=b,h*=b,p=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h<=-x?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c):h<=x?(f=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ic).addScaledVector(Za,h),p}intersectSphere(t,e){if(t.radius<0)return null;wi.subVectors(t.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,p=t.z-a.z,x=e.x-a.x,b=e.y-a.y,m=e.z-a.z,d=n.x-a.x,y=n.y-a.y,M=n.z-a.z,_=Math.abs(l),w=Math.abs(c),S=Math.abs(u),C,v,E,R,I,N,H,U,D,Y,Q,ct;if(_>=w&&_>=S?(E=l,N=f,D=x,ct=d,l>=0?(C=c,v=u,R=h,I=p,H=b,U=m,Y=y,Q=M):(C=u,v=c,R=p,I=h,H=m,U=b,Y=M,Q=y)):w>=S?(E=c,N=h,D=b,ct=y,c>=0?(C=u,v=l,R=p,I=f,H=m,U=x,Y=M,Q=d):(C=l,v=u,R=f,I=p,H=x,U=m,Y=d,Q=M)):(E=u,N=p,D=m,ct=M,u>=0?(C=l,v=c,R=f,I=h,H=x,U=b,Y=d,Q=y):(C=c,v=l,R=h,I=f,H=b,U=x,Y=y,Q=d)),E===0)return null;let J=C/E,at=v/E,ft=1/E,Tt=R-J*N,P=I-at*N,O=H-J*D,G=U-at*D,pt=Y-J*ct,$=Q-at*ct,X=pt*G-$*O,K=Tt*$-P*pt,nt=O*P-G*Tt;if(s){if(X<0||K<0||nt<0)return null}else if((X<0||K<0||nt<0)&&(X>0||K>0||nt>0))return null;let rt=X+K+nt;if(rt===0)return null;let _t=ft*(X*N+K*D+nt*ct);return(rt>0?_t<0:_t>0)?null:this.at(_t/rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xi=class extends hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nu=new Kt,_s=new Ti,Ka=new Un,Fu=new k,ja=new k,Qa=new k,to=new k,Lc=new k,eo=new k,Ou=new k,no=new k,Ae=class extends an{constructor(t=new de,e=new Xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){eo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(Lc.fromBufferAttribute(f,t),a?eo.addScaledVector(Lc,u):eo.addScaledVector(Lc.sub(e),u))}e.add(eo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(r),_s.copy(t.ray).recast(t.near),!(Ka.containsPoint(_s.origin)===!1&&(_s.intersectSphere(Ka,Fu)===null||_s.origin.distanceToSquared(Fu)>(t.far-t.near)**2))&&(Nu.copy(r).invert(),_s.copy(t.ray).applyMatrix4(Nu),!(n.boundingBox!==null&&_s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_s)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,b=h.length;x<b;x++){let m=h[x],d=a[m.materialIndex],y=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,w=M;_<w;_+=3){let S=o.getX(_),C=o.getX(_+1),v=o.getX(_+2);s=io(this,d,t,n,c,u,f,S,C,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=x,d=b;m<d;m+=3){let y=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);s=io(this,a,t,n,c,u,f,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,b=h.length;x<b;x++){let m=h[x],d=a[m.materialIndex],y=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,w=M;_<w;_+=3){let S=_,C=_+1,v=_+2;s=io(this,d,t,n,c,u,f,S,C,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let m=x,d=b;m<d;m+=3){let y=m,M=m+1,_=m+2;s=io(this,a,t,n,c,u,f,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function C0(i,t,e,n,s,r,a,o){let l;if(t.side===ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===is,o),l===null)return null;no.copy(o),no.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(no);return c<e.near||c>e.far?null:{distance:c,point:no.clone(),object:i}}function io(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ja),i.getVertexPosition(l,Qa),i.getVertexPosition(c,to);let u=C0(i,t,e,n,ja,Qa,to,Ou);if(u){let f=new k;Wi.getBarycoord(Ou,ja,Qa,to,f),s&&(u.uv=Wi.getInterpolatedAttribute(s,o,l,c,f,new Ot)),r&&(u.uv1=Wi.getInterpolatedAttribute(r,o,l,c,f,new Ot)),a&&(u.normal=Wi.getInterpolatedAttribute(a,o,l,c,f,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new k,materialIndex:0};Wi.getNormal(ja,Qa,to,h.normal),u.face=h,u.barycoord=f}return u}var qi=class extends on{constructor(t=null,e=1,n=1,s,r,a,o,l,c=nn,u=nn,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=class extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qs=new Kt,Bu=new Kt,so=[],ku=new Dn,P0=new Kt,Or=new Ae,Br=new Un,Ri=class extends Ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,P0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),ku.copy(t.boundingBox).applyMatrix4(Qs),this.boundingBox.union(ku)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),Br.copy(t.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Or.geometry=this.geometry,Or.material=this.material,Or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Br.copy(this.boundingSphere),Br.applyMatrix4(n),t.ray.intersectsSphere(Br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),Bu.multiplyMatrices(n,Qs),Or.matrixWorld=Bu,Or.raycast(t,so);for(let a=0,o=so.length;a<o;a++){let l=so[a];l.instanceId=r,l.object=this,e.push(l)}so.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qi(new Float32Array(s*this.count),s,this.count,rl,On));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ys=new Un,I0=new Ot(.5,.5),ro=new k,fr=class{constructor(t=new yn,e=new yn,n=new yn,s=new yn,r=new yn,a=new yn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],p=r[7],x=r[8],b=r[9],m=r[10],d=r[11],y=r[12],M=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-a,p-u,d-x,w-y).normalize(),s[1].setComponents(c+a,p+u,d+x,w+y).normalize(),s[2].setComponents(c+o,p+f,d+b,w+M).normalize(),s[3].setComponents(c-o,p-f,d-b,w-M).normalize(),n)s[4].setComponents(l,h,m,_).normalize(),s[5].setComponents(c-l,p-h,d-m,w-_).normalize();else if(s[4].setComponents(c-l,p-h,d-m,w-_).normalize(),e===Yn)s[5].setComponents(c+l,p+h,d+m,w+_).normalize();else if(e===ar)s[5].setComponents(l,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){ys.center.set(0,0,0);let e=I0.distanceTo(t.center);return ys.radius=.7071067811865476+e,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ro.x=s.normal.x>0?t.max.x:t.min.x,ro.y=s.normal.y>0?t.max.y:t.min.y,ro.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ao=class extends hi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ro=new k,Co=new k,zu=new Kt,kr=new Ti,ao=new Un,Dc=new k,Hu=new k,Po=class extends an{constructor(t=new de,e=new Ao){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ro.fromBufferAttribute(e,s-1),Co.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ro.distanceTo(Co);t.setAttribute("lineDistance",new oe(n,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,t.ray.intersectsSphere(ao)===!1)return;zu.copy(s).invert(),kr.copy(t.ray).applyMatrix4(zu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let b=p,m=x-1;b<m;b+=c){let d=u.getX(b),y=u.getX(b+1),M=oo(this,t,kr,l,d,y,b);M&&e.push(M)}if(this.isLineLoop){let b=u.getX(x-1),m=u.getX(p),d=oo(this,t,kr,l,b,m,x-1);d&&e.push(d)}}else{let p=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let b=p,m=x-1;b<m;b+=c){let d=oo(this,t,kr,l,b,b+1,b);d&&e.push(d)}if(this.isLineLoop){let b=oo(this,t,kr,l,x-1,p,x-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function oo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ro.fromBufferAttribute(o,s),Co.fromBufferAttribute(o,r),e.distanceSqToSegment(Ro,Co,Dc,Hu)>n)return;Dc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Dc);if(!(c<t.near||c>t.far))return{distance:c,point:Hu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Vu=new k,Gu=new k,Jr=class extends Po{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Vu.fromBufferAttribute(e,s),Gu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Vu.distanceTo(Gu);t.setAttribute("lineDistance",new oe(n,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var $i=class extends hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Wu=new Kt,Gc=new Ti,lo=new Un,co=new k,Ss=class extends an{constructor(t=new de,e=new $i){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(s),lo.radius+=r,t.ray.intersectsSphere(lo)===!1)return;Wu.copy(s).invert(),Gc.copy(t.ray).applyMatrix4(Wu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let x=h,b=p;x<b;x++){let m=c.getX(x);co.fromBufferAttribute(f,m),Xu(co,m,l,s,t,e,this)}}else{let h=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=h,b=p;x<b;x++)co.fromBufferAttribute(f,x),Xu(co,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xu(i,t,e,n,s,r,a){let o=Gc.distanceSqToPoint(i);if(o<e){let l=new k;Gc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Kr=class extends on{constructor(t=[],e=rs,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jr=class extends on{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yi=class extends on{constructor(t,e,n=ti,s,r,a,o=nn,l=nn,c,u=ci,f=1){if(u!==ci&&u!==as)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Io=class extends Yi{constructor(t,e=ti,n=rs,s,r,a=nn,o=nn,l,c=ci){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qr=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Zi=class i extends de{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,p=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(f,2));function x(b,m,d,y,M,_,w,S,C,v,E){let R=_/C,I=w/v,N=_/2,H=w/2,U=S/2,D=C+1,Y=v+1,Q=0,ct=0,J=new k;for(let at=0;at<Y;at++){let ft=at*I-H;for(let Tt=0;Tt<D;Tt++){let P=Tt*R-N;J[b]=P*y,J[m]=ft*M,J[d]=U,c.push(J.x,J.y,J.z),J[b]=0,J[m]=0,J[d]=S>0?1:-1,u.push(J.x,J.y,J.z),f.push(Tt/C),f.push(1-at/v),Q+=1}}for(let at=0;at<v;at++)for(let ft=0;ft<C;ft++){let Tt=h+ft+D*at,P=h+ft+D*(at+1),O=h+(ft+1)+D*(at+1),G=h+(ft+1)+D*at;l.push(Tt,P,G),l.push(P,O,G),ct+=6}o.addGroup(p,ct,E),p+=ct,h+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ta=class i extends de{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new k,u=new Ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ze=class i extends de{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],p=[],x=0,b=[],m=n/2,d=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(p,2));function y(){let _=new k,w=new k,S=0,C=(e-t)/n;for(let v=0;v<=r;v++){let E=[],R=v/r,I=R*(e-t)+t;for(let N=0;N<=s;N++){let H=N/s,U=H*l+o,D=Math.sin(U),Y=Math.cos(U);w.x=I*D,w.y=-R*n+m,w.z=I*Y,f.push(w.x,w.y,w.z),_.set(D,C,Y).normalize(),h.push(_.x,_.y,_.z),p.push(H,1-R),E.push(x++)}b.push(E)}for(let v=0;v<s;v++)for(let E=0;E<r;E++){let R=b[E][v],I=b[E+1][v],N=b[E+1][v+1],H=b[E][v+1];(t>0||E!==0)&&(u.push(R,I,H),S+=3),(e>0||E!==r-1)&&(u.push(I,N,H),S+=3)}c.addGroup(d,S,0),d+=S}function M(_){let w=x,S=new Ot,C=new k,v=0,E=_===!0?t:e,R=_===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,m*R,0),h.push(0,R,0),p.push(.5,.5),x++;let I=x;for(let N=0;N<=s;N++){let U=N/s*l+o,D=Math.cos(U),Y=Math.sin(U);C.x=E*Y,C.y=m*R,C.z=E*D,f.push(C.x,C.y,C.z),h.push(0,R,0),S.x=D*.5+.5,S.y=Y*.5*R+.5,p.push(S.x,S.y),x++}for(let N=0;N<s;N++){let H=w+N,U=I+N;_===!0?u.push(U,U+1,H):u.push(U+1,U,H),v+=3}c.addGroup(d,v,_===!0?1:2),d+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ea=class i extends de{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new k,_=new k,w=new k;for(let S=0;S<e.length;S+=3)p(e[S+0],M),p(e[S+1],_),p(e[S+2],w),l(M,_,w,y)}function l(y,M,_,w){let S=w+1,C=[];for(let v=0;v<=S;v++){C[v]=[];let E=y.clone().lerp(_,v/S),R=M.clone().lerp(_,v/S),I=S-v;for(let N=0;N<=I;N++)N===0&&v===S?C[v][N]=E:C[v][N]=E.clone().lerp(R,N/I)}for(let v=0;v<S;v++)for(let E=0;E<2*(S-v)-1;E++){let R=Math.floor(E/2);E%2===0?(h(C[v][R+1]),h(C[v+1][R]),h(C[v][R])):(h(C[v][R+1]),h(C[v+1][R+1]),h(C[v+1][R]))}}function c(y){let M=new k;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function u(){let y=new k;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let _=m(y)/2/Math.PI+.5,w=d(y)/Math.PI+.5;a.push(_,1-w)}x(),f()}function f(){for(let y=0;y<a.length;y+=6){let M=a[y+0],_=a[y+2],w=a[y+4],S=Math.max(M,_,w),C=Math.min(M,_,w);S>.9&&C<.1&&(M<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function p(y,M){let _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function x(){let y=new k,M=new k,_=new k,w=new k,S=new Ot,C=new Ot,v=new Ot;for(let E=0,R=0;E<r.length;E+=9,R+=6){y.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),_.set(r[E+6],r[E+7],r[E+8]),S.set(a[R+0],a[R+1]),C.set(a[R+2],a[R+3]),v.set(a[R+4],a[R+5]),w.copy(y).add(M).add(_).divideScalar(3);let I=m(w);b(S,R+0,y,I),b(C,R+2,M,I),b(v,R+4,_,I)}}function b(y,M,_,w){w<0&&y.x===1&&(a[M]=y.x-1),_.x===0&&_.z===0&&(a[M]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Lo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,p=(a-u)/h;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ot:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],a=[],o=new k,l=new Kt;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(ie(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ie(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function ph(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,p*=u,s(a,o,h,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var qu=new k,$u=new k,Uc=new ph,Nc=new ph,Fc=new ph,na=class extends Lo{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:($u.subVectors(s[0],s[1]).add(s[0]),c=$u);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(qu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=qu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),p),b=Math.pow(f.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);b<1e-4&&(b=1),x<1e-4&&(x=b),m<1e-4&&(m=b),Uc.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,x,b,m),Nc.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,x,b,m),Fc.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,x,b,m)}else this.curveType==="catmullrom"&&(Uc.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Nc.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Fc.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Uc.calc(l),Nc.calc(l),Fc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Nn=class i extends ea{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ia=class i extends ea{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},sa=class i extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,p=[],x=[],b=[],m=[];for(let d=0;d<u;d++){let y=d*h-a;for(let M=0;M<c;M++){let _=M*f-r;x.push(_,-y,0),b.push(0,0,1),m.push(M/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){let M=y+c*d,_=y+c*(d+1),w=y+1+c*(d+1),S=y+1+c*d;p.push(M,_,S),p.push(_,w,S)}this.setIndex(p),this.setAttribute("position",new oe(x,3)),this.setAttribute("normal",new oe(b,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ra=class i extends de{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=t,h=(e-t)/s,p=new k,x=new Ot;for(let b=0;b<=s;b++){for(let m=0;m<=n;m++){let d=r+m/n*a;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,u.push(x.x,x.y)}f+=h}for(let b=0;b<s;b++){let m=b*(n+1);for(let d=0;d<n;d++){let y=d+m,M=y,_=y+n+1,w=y+n+2,S=y+1;o.push(M,_,S),o.push(_,w,S)}}this.setIndex(o),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Fn=class i extends de{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new k,h=new k,p=[],x=[],b=[],m=[];for(let d=0;d<=n;d++){let y=[],M=d/n,_=a+M*o,w=t*Math.cos(_),S=Math.sqrt(t*t-w*w),C=0;d===0&&a===0?C=.5/e:d===n&&l===Math.PI&&(C=-.5/e);for(let v=0;v<=e;v++){let E=v/e,R=s+E*r;f.x=-S*Math.cos(R),f.y=w,f.z=S*Math.sin(R),x.push(f.x,f.y,f.z),h.copy(f).normalize(),b.push(h.x,h.y,h.z),m.push(E+C,1-M),y.push(c++)}u.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){let M=u[d][y+1],_=u[d][y],w=u[d+1][y],S=u[d+1][y+1];(d!==0||a>0)&&p.push(M,_,S),(d!==n-1||l<Math.PI)&&p.push(_,w,S)}this.setIndex(p),this.setAttribute("position",new oe(x,3)),this.setAttribute("normal",new oe(b,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ji=class i extends de{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new k,p=new k,x=new k;for(let b=0;b<=n;b++){let m=a+b/n*o;for(let d=0;d<=s;d++){let y=d/s*r;p.x=(t+e*Math.cos(m))*Math.cos(y),p.y=(t+e*Math.cos(m))*Math.sin(y),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),x.subVectors(p,h).normalize(),u.push(x.x,x.y,x.z),f.push(d/s),f.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=s;m++){let d=(s+1)*b+m-1,y=(s+1)*(b-1)+m-1,M=(s+1)*(b-1)+m,_=(s+1)*b+m;l.push(d,y,_),l.push(y,M,_)}this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function As(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Yu(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Yu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=As(i[e]);for(let s in n)t[s]=n[s]}return t}function Yu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function L0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var zf={clone:As,merge:pn},D0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D0,this.fragmentShader=U0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=L0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Do=class extends ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var jn=class extends hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=jo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Uo=class extends hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},No=class extends hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function tr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Oc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fo=class extends Ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zc,endingEnd:zc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hc:r=t,o=2*e-n;break;case Vc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hc:a=t,l=2*n-e;break;case Vc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),b=x*x,m=b*x,d=-h*m+2*h*b-h*x,y=(1+h)*m+(-1.5-2*h)*b+(-.5+h)*x+1,M=(-1-p)*m+(1.5+p)*b+.5*x,_=p*m-p*b;for(let w=0;w!==o;++w)r[w]=d*a[u+w]+y*a[c+w]+M*a[l+w]+_*a[f+w];return r}},Oo=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},Bo=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ko=class extends Ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let x=(n-e)/(s-e),b=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*b+a[l+m]*x;return r}let h=o*2,p=t-1;for(let x=0;x!==o;++x){let b=a[c+x],m=a[l+x],d=p*h+x*2,y=f[d],M=f[d+1],_=t*h+x*2,w=u[_],S=u[_+1],C=F0(n,e,y,w,s);r[x]=Hf(C,b,M,S,m)}return r}};function Hf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function N0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function F0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Hf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=N0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=tr(e,this.TimeBufferType),this.values=tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:tr(t.times,Array),values:tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Oc(t.settings)&&(n.settings={inTangents:tr(t.settings.inTangents,Array),outTangents:tr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ko(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vr:e=this.InterpolantFactoryMethodDiscrete;break;case So:e=this.InterpolantFactoryMethodLinear;break;case fo:e=this.InterpolantFactoryMethodSmooth;break;case kc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return fo;case this.InterpolantFactoryMethodBezier:return kc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Oc(this.settings)&&(Zu(this.settings.inTangents,t),Zu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Jp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,h=f-n,p=f+n;for(let x=0;x!==n;++x){let b=e[f+x];if(b!==e[h+x]||b!==e[p+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,h=a*n;for(let p=0;p!==n;++p)e[h+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Oc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=So;var ji=class extends Pn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Vr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};zo.prototype.ValueTypeName="color";var Ho=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};Ho.prototype.ValueTypeName="number";var Vo=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},aa=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Pn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Vr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};Go.prototype.ValueTypeName="vector";var Wo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vf=new Wo,Xo=class{constructor(t){this.manager=t!==void 0?t:Vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var oa=class extends an{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},la=class extends oa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Bc=new Kt,Ju=new k,Ku=new k,qo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fr,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ju),Ku.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ku),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Bc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ar||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Bc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ho=new k,uo=new sn,ai=new k,ca=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ho,uo,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ho,uo,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gi=new k,ju=new Ot,Qu=new Ot,en=class extends ca{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,ju,Qu),e.subVectors(Qu,ju)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ts=class extends ca{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wc=class extends qo{constructor(){super(new ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ha=class extends oa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Wc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ua=class extends de{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var er=-90,nr=1,$o=class extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(er,nr,t,e);s.layers=this.layers,this.add(s);let r=new en(er,nr,t,e);r.layers=this.layers,this.add(r);let a=new en(er,nr,t,e);a.layers=this.layers,this.add(a);let o=new en(er,nr,t,e);o.layers=this.layers,this.add(o);let l=new en(er,nr,t,e);l.layers=this.layers,this.add(l);let c=new en(er,nr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=b,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Yo=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var gh="\\[\\]\\.:\\/",O0=new RegExp("["+gh+"]","g"),xh="[^"+gh+"]",B0="[^"+gh.replace("\\.","")+"]",k0=/((?:WC+[\/:])*)/.source.replace("WC",xh),z0=/(WCOD+)?/.source.replace("WCOD",B0),H0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),V0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),G0=new RegExp("^"+k0+z0+H0+V0+"$"),W0=["material","materials","bones","map"],Xc=class{constructor(t,e,n){let s=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(O0,"")}static parseTrackName(t){let e=G0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);W0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Xc;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U_=new Float32Array(1);var tf=new Kt,fa=class{constructor(t,e,n=0,s=1/0){this.ray=new Ti(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Yt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return tf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tf),this}intersectObject(t,e=!0,n=[]){return qc(t,this,n,e),n.sort(ef),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)qc(t[s],this,n,e);return n.sort(ef),n}};function ef(i,t){return i.distance-t.distance}function qc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)qc(r[a],t,e,!0)}}var dr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ie(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Sh=class Sh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Sh.prototype.isMatrix2=!0;var $c=Sh;var da=class extends Jn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function vh(i,t,e,n){let s=X0(n);switch(e){case ch:return i*t;case rl:return i*t/s.components*s.byteLength;case al:return i*t/s.components*s.byteLength;case os:return i*t*2/s.components*s.byteLength;case ol:return i*t*2/s.components*s.byteLength;case hh:return i*t*3/s.components*s.byteLength;case En:return i*t*4/s.components*s.byteLength;case ll:return i*t*4/s.components*s.byteLength;case va:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:case fl:return Math.max(i,16)*Math.max(t,8)/4;case cl:case ul:return Math.max(i,8)*Math.max(t,8)/2;case dl:case pl:case gl:case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ml:case ba:case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Dl:case Ul:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fl:case Ol:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sa:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function X0(i){switch(i){case wn:case rh:return{byteLength:1,components:1};case mr:case ah:case Mn:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case ti:case nl:case On:return{byteLength:4,components:1};case oh:case lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window!="undefined"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function hd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $0(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((p,x)=>p.start-x.start);let h=0;for(let p=1;p<f.length;p++){let x=f[h],b=f[p];b.start<=x.start+x.count+1?x.count=Math.max(x.count,b.start+b.count-x.start):(++h,f[h]=b)}f.length=h+1;for(let p=0,x=f.length;p<x;p++){let b=f[p];i.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z0=`#ifdef USE_ALPHAHASH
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
#endif`,J0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tm=`#ifdef USE_AOMAP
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
#endif`,em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nm=`#ifdef USE_BATCHING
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
#endif`,im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,om=`#ifdef USE_IRIDESCENCE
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
#endif`,lm=`#ifdef USE_BUMPMAP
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xm=`#define PI 3.141592653589793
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
} // validated`,vm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_m=`vec3 transformedNormal = objectNormal;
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
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nm=`#ifdef USE_GRADIENTMAP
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
}`,Fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,km=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xm=`PhysicalMaterial material;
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
#endif`,qm=`uniform sampler2D dfgLUT;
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
}`,$m=`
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
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jm=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sg=`#if defined( USE_POINTS_UV )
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
#endif`,rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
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
#endif`,ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xg=`#ifdef USE_NORMALMAP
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
#endif`,vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dg=`float getShadowMask() {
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
}`,Ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,Bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zg=`uniform sampler2D t2D;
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`#include <common>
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
}`,e1=`#if DEPTH_PACKING == 3200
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
}`,n1=`#define DISTANCE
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
}`,i1=`#define DISTANCE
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a1=`uniform float scale;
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
}`,o1=`uniform vec3 diffuse;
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
}`,l1=`#include <common>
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
}`,c1=`uniform vec3 diffuse;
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
}`,h1=`#define LAMBERT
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
}`,u1=`#define LAMBERT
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
}`,f1=`#define MATCAP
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
}`,d1=`#define MATCAP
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
}`,p1=`#define NORMAL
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
}`,m1=`#define NORMAL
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
}`,g1=`#define PHONG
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
}`,x1=`#define PHONG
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
}`,v1=`#define STANDARD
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
}`,_1=`#define STANDARD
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
}`,y1=`#define TOON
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
}`,M1=`#define TOON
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
}`,b1=`uniform float size;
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
}`,S1=`uniform vec3 diffuse;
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
}`,w1=`#include <common>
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
}`,E1=`uniform vec3 color;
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
}`,T1=`uniform float rotation;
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
}`,A1=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Y0,alphahash_pars_fragment:Z0,alphamap_fragment:J0,alphamap_pars_fragment:K0,alphatest_fragment:j0,alphatest_pars_fragment:Q0,aomap_fragment:tm,aomap_pars_fragment:em,batching_pars_vertex:nm,batching_vertex:im,begin_vertex:sm,beginnormal_vertex:rm,bsdfs:am,iridescence_fragment:om,bumpmap_pars_fragment:lm,clipping_planes_fragment:cm,clipping_planes_pars_fragment:hm,clipping_planes_pars_vertex:um,clipping_planes_vertex:fm,color_fragment:dm,color_pars_fragment:pm,color_pars_vertex:mm,color_vertex:gm,common:xm,cube_uv_reflection_fragment:vm,defaultnormal_vertex:_m,displacementmap_pars_vertex:ym,displacementmap_vertex:Mm,emissivemap_fragment:bm,emissivemap_pars_fragment:Sm,colorspace_fragment:wm,colorspace_pars_fragment:Em,envmap_fragment:Tm,envmap_common_pars_fragment:Am,envmap_pars_fragment:Rm,envmap_pars_vertex:Cm,envmap_physical_pars_fragment:zm,envmap_vertex:Pm,fog_vertex:Im,fog_pars_vertex:Lm,fog_fragment:Dm,fog_pars_fragment:Um,gradientmap_pars_fragment:Nm,lightmap_pars_fragment:Fm,lights_lambert_fragment:Om,lights_lambert_pars_fragment:Bm,lights_pars_begin:km,lights_toon_fragment:Hm,lights_toon_pars_fragment:Vm,lights_phong_fragment:Gm,lights_phong_pars_fragment:Wm,lights_physical_fragment:Xm,lights_physical_pars_fragment:qm,lights_fragment_begin:$m,lights_fragment_maps:Ym,lights_fragment_end:Zm,lightprobes_pars_fragment:Jm,logdepthbuf_fragment:Km,logdepthbuf_pars_fragment:jm,logdepthbuf_pars_vertex:Qm,logdepthbuf_vertex:tg,map_fragment:eg,map_pars_fragment:ng,map_particle_fragment:ig,map_particle_pars_fragment:sg,metalnessmap_fragment:rg,metalnessmap_pars_fragment:ag,morphinstance_vertex:og,morphcolor_vertex:lg,morphnormal_vertex:cg,morphtarget_pars_vertex:hg,morphtarget_vertex:ug,normal_fragment_begin:fg,normal_fragment_maps:dg,normal_pars_fragment:pg,normal_pars_vertex:mg,normal_vertex:gg,normalmap_pars_fragment:xg,clearcoat_normal_fragment_begin:vg,clearcoat_normal_fragment_maps:_g,clearcoat_pars_fragment:yg,iridescence_pars_fragment:Mg,opaque_fragment:bg,packing:Sg,premultiplied_alpha_fragment:wg,project_vertex:Eg,dithering_fragment:Tg,dithering_pars_fragment:Ag,roughnessmap_fragment:Rg,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Pg,shadowmap_pars_vertex:Ig,shadowmap_vertex:Lg,shadowmask_pars_fragment:Dg,skinbase_vertex:Ug,skinning_pars_vertex:Ng,skinning_vertex:Fg,skinnormal_vertex:Og,specularmap_fragment:Bg,specularmap_pars_fragment:kg,tonemapping_fragment:zg,tonemapping_pars_fragment:Hg,transmission_fragment:Vg,transmission_pars_fragment:Gg,uv_pars_fragment:Wg,uv_pars_vertex:Xg,uv_vertex:qg,worldpos_vertex:$g,background_vert:Yg,background_frag:Zg,backgroundCube_vert:Jg,backgroundCube_frag:Kg,cube_vert:jg,cube_frag:Qg,depth_vert:t1,depth_frag:e1,distance_vert:n1,distance_frag:i1,equirect_vert:s1,equirect_frag:r1,linedashed_vert:a1,linedashed_frag:o1,meshbasic_vert:l1,meshbasic_frag:c1,meshlambert_vert:h1,meshlambert_frag:u1,meshmatcap_vert:f1,meshmatcap_frag:d1,meshnormal_vert:p1,meshnormal_frag:m1,meshphong_vert:g1,meshphong_frag:x1,meshphysical_vert:v1,meshphysical_frag:_1,meshtoon_vert:y1,meshtoon_frag:M1,points_vert:b1,points_frag:S1,shadow_vert:w1,shadow_frag:E1,sprite_vert:T1,sprite_frag:A1},It={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new k},probesMax:{value:new k},probesResolution:{value:new k}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},mi={basic:{uniforms:pn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:pn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:pn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:pn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:pn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Ut(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:pn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:pn([It.points,It.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:pn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:pn([It.common,It.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:pn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:pn([It.sprite,It.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:pn([It.common,It.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:pn([It.lights,It.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};mi.physical={uniforms:pn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Vl={r:0,b:0,g:0},R1=new Kt,ud=new jt;ud.set(-1,0,0,0,1,0,0,0,1);function C1(i,t,e,n,s,r){let a=new Ut(0),o=s===!0?0:1,l,c,u=null,f=0,h=null;function p(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let _=y.backgroundBlurriness>0;M=t.get(M,_)}return M}function x(y){let M=!1,_=p(y);_===null?m(a,o):_&&_.isColor&&(m(_,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(y,M){let _=p(M);_&&(_.isCubeTexture||_.mapping===ga)?(c===void 0&&(c=new Ae(new Zi(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:As(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(R1.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ud),c.material.toneMapped=he.getTransfer(_.colorSpace)!==we,(u!==_||f!==_.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,h=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ae(new sa(2,2),new ze({name:"BackgroundMaterial",uniforms:As(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=he.getTransfer(_.colorSpace)!==we,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,h=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,M){y.getRGB(Vl,mh(i)),e.buffers.color.setClear(Vl.r,Vl.g,Vl.b,M,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:x,addToRenderList:b,dispose:d}}function P1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(I,N,H,U,D){let Y=!1,Q=f(I,U,H,N);r!==Q&&(r=Q,c(r.object)),Y=p(I,U,H,D),Y&&x(I,U,H,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,_(I,N,H,U),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function f(I,N,H,U){let D=U.wireframe===!0,Y=n[N.id];Y===void 0&&(Y={},n[N.id]=Y);let Q=I.isInstancedMesh===!0?I.id:0,ct=Y[Q];ct===void 0&&(ct={},Y[Q]=ct);let J=ct[H.id];J===void 0&&(J={},ct[H.id]=J);let at=J[D];return at===void 0&&(at=h(l()),J[D]=at),at}function h(I){let N=[],H=[],U=[];for(let D=0;D<e;D++)N[D]=0,H[D]=0,U[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:U,object:I,attributes:{},index:null}}function p(I,N,H,U){let D=r.attributes,Y=N.attributes,Q=0,ct=H.getAttributes();for(let J in ct)if(ct[J].location>=0){let ft=D[J],Tt=Y[J];if(Tt===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(Tt=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(Tt=I.instanceColor)),ft===void 0||ft.attribute!==Tt||Tt&&ft.data!==Tt.data)return!0;Q++}return r.attributesNum!==Q||r.index!==U}function x(I,N,H,U){let D={},Y=N.attributes,Q=0,ct=H.getAttributes();for(let J in ct)if(ct[J].location>=0){let ft=Y[J];ft===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(ft=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(ft=I.instanceColor));let Tt={};Tt.attribute=ft,ft&&ft.data&&(Tt.data=ft.data),D[J]=Tt,Q++}r.attributes=D,r.attributesNum=Q,r.index=U}function b(){let I=r.newAttributes;for(let N=0,H=I.length;N<H;N++)I[N]=0}function m(I){d(I,0)}function d(I,N){let H=r.newAttributes,U=r.enabledAttributes,D=r.attributeDivisors;H[I]=1,U[I]===0&&(i.enableVertexAttribArray(I),U[I]=1),D[I]!==N&&(i.vertexAttribDivisor(I,N),D[I]=N)}function y(){let I=r.newAttributes,N=r.enabledAttributes;for(let H=0,U=N.length;H<U;H++)N[H]!==I[H]&&(i.disableVertexAttribArray(H),N[H]=0)}function M(I,N,H,U,D,Y,Q){Q===!0?i.vertexAttribIPointer(I,N,H,D,Y):i.vertexAttribPointer(I,N,H,U,D,Y)}function _(I,N,H,U){b();let D=U.attributes,Y=H.getAttributes(),Q=N.defaultAttributeValues;for(let ct in Y){let J=Y[ct];if(J.location>=0){let at=D[ct];if(at===void 0&&(ct==="instanceMatrix"&&I.instanceMatrix&&(at=I.instanceMatrix),ct==="instanceColor"&&I.instanceColor&&(at=I.instanceColor)),at!==void 0){let ft=at.normalized,Tt=at.itemSize,P=t.get(at);if(P===void 0)continue;let O=P.buffer,G=P.type,pt=P.bytesPerElement,$=G===i.INT||G===i.UNSIGNED_INT||at.gpuType===nl;if(at.isInterleavedBufferAttribute){let X=at.data,K=X.stride,nt=at.offset;if(X.isInstancedInterleavedBuffer){for(let rt=0;rt<J.locationSize;rt++)d(J.location+rt,X.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let rt=0;rt<J.locationSize;rt++)m(J.location+rt);i.bindBuffer(i.ARRAY_BUFFER,O);for(let rt=0;rt<J.locationSize;rt++)M(J.location+rt,Tt/J.locationSize,G,ft,K*pt,(nt+Tt/J.locationSize*rt)*pt,$)}else{if(at.isInstancedBufferAttribute){for(let X=0;X<J.locationSize;X++)d(J.location+X,at.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let X=0;X<J.locationSize;X++)m(J.location+X);i.bindBuffer(i.ARRAY_BUFFER,O);for(let X=0;X<J.locationSize;X++)M(J.location+X,Tt/J.locationSize,G,ft,Tt*pt,Tt/J.locationSize*X*pt,$)}}else if(Q!==void 0){let ft=Q[ct];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(J.location,ft);break;case 3:i.vertexAttrib3fv(J.location,ft);break;case 4:i.vertexAttrib4fv(J.location,ft);break;default:i.vertexAttrib1fv(J.location,ft)}}}}y()}function w(){E();for(let I in n){let N=n[I];for(let H in N){let U=N[H];for(let D in U){let Y=U[D];for(let Q in Y)u(Y[Q].object),delete Y[Q];delete U[D]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let H in N){let U=N[H];for(let D in U){let Y=U[D];for(let Q in Y)u(Y[Q].object),delete Y[Q];delete U[D]}}delete n[I.id]}function C(I){for(let N in n){let H=n[N];for(let U in H){let D=H[U];if(D[I.id]===void 0)continue;let Y=D[I.id];for(let Q in Y)u(Y[Q].object),delete Y[Q];delete D[I.id]}}}function v(I){for(let N in n){let H=n[N],U=I.isInstancedMesh===!0?I.id:0,D=H[U];if(D!==void 0){for(let Y in D){let Q=D[Y];for(let ct in Q)u(Q[ct].object),delete Q[ct];delete D[Y]}delete H[U],Object.keys(H).length===0&&delete n[N]}}}function E(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:C,initAttributes:b,enableAttribute:m,disableUnusedAttributes:y}}function I1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function L1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==En&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let v=C===Mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==wn&&C!==On&&!v&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(qt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:w,samples:S}}function D1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new yn,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||n!==0||s;return s=h,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,p){let x=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,M=y*4,_=d.clippingState||null;l.value=_,_=u(x,h,M,p);for(let w=0;w!==M;++w)_[w]=e[w];d.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,p,x){let b=f!==null?f.length:0,m=null;if(b!==0){if(m=l.value,x!==!0||m===null){let d=p+b*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,_=p;M!==b;++M,_+=4)a.copy(f[M]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}var _r=4,U1=6,N1=20,F1=256,Ea=new ts,Gf=new Ut,wh=null,Eh=0,Th=0,Ah=!1,O1=new k,Rs=new k,Wl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=O1}=r;wh=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),Ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(wh,Eh,Th),this._renderer.xr.enabled=Ah,t.scissorTest=!1,vr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rs||t.mapping===Ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wh=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),Ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ve,minFilter:Ve,generateMipmaps:!1,type:Mn,format:En,colorSpace:Gr,depthBuffer:!1},s=Wf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wf(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=B1(r)),this._blurMaterial=z1(r,t,e),this._ggxMaterial=k1(r,t,e)}return s}_compileMaterial(t){let e=new Ae(new de,t);this._renderer.compile(e,Ea)}_sceneToCubeUV(t,e,n,s,r){let l=new en(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(Gf),f.toneMapping=Qn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ae(new Zi,new Xi({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,m=b.material,d=!1,y=t.background;y?y.isColor&&(m.color.copy(y),t.background=null,d=!0):(m.color.copy(Gf),d=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[M],r.y,r.z)):_===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[M]));let w=this._cubeSize;vr(s,_*w,M>2?w:0,w,w),f.setRenderTarget(s),d&&f.render(b,l),f.render(t,l)}f.toneMapping=p,f.autoClear=h,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===rs||t.mapping===Ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;vr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ea)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-u*u),h=c*1.25,p=f*h,{_lodMax:x}=this,b=this._sizeLods[n],m=3*b*(n>x-_r?n-x+_r:0),d=4*(this._cubeSize-b);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=x-e,vr(r,m,d,3*b,2*b),s.setRenderTarget(r),s.render(o,Ea),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-n,vr(t,m,d,3*b,2*b),s.setRenderTarget(t),s.render(o,Ea)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,a),this._blurPass(r,t,n,n,a)}_blurPass(t,e,n,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let u=this._sizeLods[s],f=3*u*(s>this._lodMax-_r?s-this._lodMax+_r:0),h=4*(this._cubeSize-u);vr(e,f,h,3*u,2*u),a.setRenderTarget(e),a.render(l,Ea)}};function B1(i){let t=[],e=[],n=i,s=i-_r+1+U1;for(let r=0;r<s;r++){let a=Math.pow(2,n);t.push(a);let o=1/(a-2),l=-o,c=1+o,u=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,h=6,p=3,x=new Float32Array(p*h*f),b=new Float32Array(p*h*f);for(let d=0;d<f;d++){let y=d%3*2/3-1,M=d>2?0:-1,_=[y,M,0,y+2/3,M,0,y+2/3,M+1,0,y,M,0,y+2/3,M+1,0,y,M+1,0];x.set(_,p*h*d);for(let w=0;w<h;w++){let S=u[w*2]*2-1,C=u[w*2+1]*2-1;d===0?Rs.set(1,C,S):d===1?Rs.set(-S,1,-C):d===2?Rs.set(-S,C,1):d===3?Rs.set(-1,C,-S):d===4?Rs.set(-S,-1,C):Rs.set(S,C,-1),Rs.toArray(b,(d*h+w)*p)}}let m=new de;m.setAttribute("position",new Le(x,p)),m.setAttribute("outputDirection",new Le(b,p)),e.push(new Ae(m,null)),n>_r&&n--}return{lodMeshes:e,sizeLods:t}}function Wf(i,t,e){let n=new rn(i,t,e);return n.texture.mapping=ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function k1(i,t,e){return new ze({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:F1,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:$l(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function z1(i,t,e){return new ze({name:"SphericalGaussianBlur",defines:{SAMPLES:N1,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:$l(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Xf(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$l(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function qf(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function $l(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Xl=class extends rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Kr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zi(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:fi});r.uniforms.tEquirect.value=e;let a=new Ae(s,r),o=e.minFilter;return e.minFilter===di&&(e.minFilter=Ve),new $o(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function H1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===Qo||p===tl)if(t.has(h)){let x=t.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let b=new Xl(x.height);return b.fromEquirectangularTexture(i,h),t.set(h,b),h.addEventListener("dispose",c),o(b.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let p=h.mapping,x=p===Qo||p===tl,b=p===rs||p===Ts;if(x||b){let m=e.get(h),d=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new Wl(i)),m=x?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return x&&y&&y.height>0||b&&y&&l(y)?(n===null&&(n=new Wl(i)),m=x?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,p){return p===Qo?h.mapping=rs:p===tl&&(h.mapping=Ts),h}function l(h){let p=0,x=6;for(let b=0;b<x;b++)h[b]!==void 0&&p++;return p===x}function c(h){let p=h.target;p.removeEventListener("dispose",c);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function V1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ms("WebGLRenderer: "+n+" extension not supported."),s}}}function G1(i,t,e,n){let s={},r=new WeakMap;function a(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let x in h.attributes)t.remove(h.attributes[x]);h.removeEventListener("dispose",a),delete s[h.id];let p=r.get(h);p&&(t.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function l(f){let h=f.attributes;for(let p in h)t.update(h[p],i.ARRAY_BUFFER)}function c(f){let h=[],p=f.index,x=f.attributes.position,b=0;if(x===void 0)return;if(p!==null){let y=p.array;b=p.version;for(let M=0,_=y.length;M<_;M+=3){let w=y[M+0],S=y[M+1],C=y[M+2];h.push(w,S,S,C,C,w)}}else{let y=x.array;b=x.version;for(let M=0,_=y.length/3-1;M<_;M+=3){let w=M+0,S=M+1,C=M+2;h.push(w,S,S,C,C,w)}}let m=new(x.count>=65535?Zr:Yr)(h,1);m.version=b;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function u(f){let h=r.get(f);if(h){let p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function W1(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),e.update(h,n,1)}function c(f,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,f*a,p),e.update(h,n,p))}function u(f,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,p);let b=0;for(let m=0;m<p;m++)b+=h[m];e.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function X1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function q1(i,t,e){let n=new WeakMap,s=new Ee;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let E=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;p===!0&&(M=1),x===!0&&(M=2),b===!0&&(M=3);let _=o.attributes.position.count*M,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*w*4*f),C=new qr(S,_,w,f);C.type=On,C.needsUpdate=!0;let v=M*4;for(let R=0;R<f;R++){let I=m[R],N=d[R],H=y[R],U=_*w*4*R;for(let D=0;D<I.count;D++){let Y=D*v;p===!0&&(s.fromBufferAttribute(I,D),S[U+Y+0]=s.x,S[U+Y+1]=s.y,S[U+Y+2]=s.z,S[U+Y+3]=0),x===!0&&(s.fromBufferAttribute(N,D),S[U+Y+4]=s.x,S[U+Y+5]=s.y,S[U+Y+6]=s.z,S[U+Y+7]=0),b===!0&&(s.fromBufferAttribute(H,D),S[U+Y+8]=s.x,S[U+Y+9]=s.y,S[U+Y+10]=s.z,S[U+Y+11]=H.itemSize===4?s.w:1)}}h={count:f,texture:C,size:new Ot(_,w)},n.set(o,h),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function $1(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Y1={[jc]:"LINEAR_TONE_MAPPING",[Qc]:"REINHARD_TONE_MAPPING",[th]:"CINEON_TONE_MAPPING",[ma]:"ACES_FILMIC_TONE_MAPPING",[nh]:"AGX_TONE_MAPPING",[ih]:"NEUTRAL_TONE_MAPPING",[eh]:"CUSTOM_TONE_MAPPING"};function Z1(i,t,e,n,s,r){let a=new rn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new de;c.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new oe([0,2,0,0,2,0],2));let u=new Do({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ae(c,u),h=new ts(-1,1,1,-1,0,1),p=null,x=null,b=!1,m,d=null,y=[],M=!1;this.setSize=function(_,w){a.setSize(_,w),o!==null&&o.setSize(_,w),l!==null&&l.setSize(_,w);for(let S=0;S<y.length;S++){let C=y[S];C.setSize&&C.setSize(_,w)}},this.setEffects=function(_){y=_,M=y.length>0&&y[0].isRenderPass===!0;let w=a.width,S=a.height;y.length>0&&o===null&&(o=new rn(w,S,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new rn(w,S,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<y.length;C++){let v=y[C];v.setSize&&v.setSize(w,S)}},this.begin=function(_,w){if(b||_.toneMapping===Qn&&y.length===0)return!1;if(d=w,w!==null){let S=w.width,C=w.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return M===!1&&_.setRenderTarget(a),m=_.toneMapping,_.toneMapping=Qn,!0},this.hasRenderPass=function(){return M},this.end=function(_,w){_.toneMapping=m,b=!0;let S=a,C=o;for(let v=0;v<y.length;v++){let E=y[v];E.enabled!==!1&&(E.render(_,C,S,w),E.needsSwap!==!1&&(S=C,C=C===o?l:o))}if(p!==_.outputColorSpace||x!==_.toneMapping){p=_.outputColorSpace,x=_.toneMapping,u.defines={},he.getTransfer(p)===we&&(u.defines.SRGB_TRANSFER="");let v=Y1[x];v&&(u.defines[v]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=S.texture,_.setRenderTarget(d),_.render(f,h),d=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var fd=new on,Ph=new Yi(1,1),dd=new qr,pd=new To,md=new Kr,$f=[],Yf=[],Zf=new Float32Array(16),Jf=new Float32Array(9),Kf=new Float32Array(4);function Mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=$f[s];if(r===void 0&&(r=new Float32Array(s),$f[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yl(i,t){let e=Yf[t];e===void 0&&(e=new Int32Array(t),Yf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function J1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function K1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function j1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function Q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function tx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;Kf.set(n),i.uniformMatrix2fv(this.addr,!1,Kf),Ke(e,n)}}function ex(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;Jf.set(n),i.uniformMatrix3fv(this.addr,!1,Jf),Ke(e,n)}}function nx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;Zf.set(n),i.uniformMatrix4fv(this.addr,!1,Zf),Ke(e,n)}}function ix(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function ox(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function ux(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ph.compareFunction=e.isReversedDepthBuffer()?Hl:zl,r=Ph):r=fd,e.setTexture2D(t||r,s)}function fx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pd,s)}function dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||md,s)}function px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||dd,s)}function mx(i){switch(i){case 5126:return J1;case 35664:return K1;case 35665:return j1;case 35666:return Q1;case 35674:return tx;case 35675:return ex;case 35676:return nx;case 5124:case 35670:return ix;case 35667:case 35671:return sx;case 35668:case 35672:return rx;case 35669:case 35673:return ax;case 5125:return ox;case 36294:return lx;case 36295:return cx;case 36296:return hx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return dx;case 36289:case 36303:case 36311:case 36292:return px}}function gx(i,t){i.uniform1fv(this.addr,t)}function xx(i,t){let e=Mr(t,this.size,2);i.uniform2fv(this.addr,e)}function vx(i,t){let e=Mr(t,this.size,3);i.uniform3fv(this.addr,e)}function _x(i,t){let e=Mr(t,this.size,4);i.uniform4fv(this.addr,e)}function yx(i,t){let e=Mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Mx(i,t){let e=Mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bx(i,t){let e=Mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Sx(i,t){i.uniform1iv(this.addr,t)}function wx(i,t){i.uniform2iv(this.addr,t)}function Ex(i,t){i.uniform3iv(this.addr,t)}function Tx(i,t){i.uniform4iv(this.addr,t)}function Ax(i,t){i.uniform1uiv(this.addr,t)}function Rx(i,t){i.uniform2uiv(this.addr,t)}function Cx(i,t){i.uniform3uiv(this.addr,t)}function Px(i,t){i.uniform4uiv(this.addr,t)}function Ix(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ph:a=fd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Lx(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pd,r[a])}function Dx(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||md,r[a])}function Ux(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||dd,r[a])}function Nx(i){switch(i){case 5126:return gx;case 35664:return xx;case 35665:return vx;case 35666:return _x;case 35674:return yx;case 35675:return Mx;case 35676:return bx;case 5124:case 35670:return Sx;case 35667:case 35671:return wx;case 35668:case 35672:return Ex;case 35669:case 35673:return Tx;case 5125:return Ax;case 36294:return Rx;case 36295:return Cx;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Lx;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return Ux}}var Ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mx(e.type)}},Lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nx(e.type)}},Dh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Rh=/(\w+)(\])?(\[|\.)?/g;function jf(i,t){i.seq.push(t),i.map[t.id]=t}function Fx(i,t,e){let n=i.name,s=n.length;for(Rh.lastIndex=0;;){let r=Rh.exec(n),a=Rh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){jf(e,c===void 0?new Ih(o,i,t):new Lh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Dh(o),jf(e,f)),e=f}}}var yr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Fx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Qf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ox=37297,Bx=0;function kx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var td=new jt;function zx(i){he._getMatrix(td,he.workingColorSpace,i);let t=`mat3( ${td.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case Wr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ed(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+kx(i.getShaderSource(t),o)}else return r}function Hx(i,t){let e=zx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Vx={[jc]:"Linear",[Qc]:"Reinhard",[th]:"Cineon",[ma]:"ACESFilmic",[nh]:"AgX",[ih]:"Neutral",[eh]:"Custom"};function Gx(i,t){let e=Vx[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Gl=new k;function Wx(){he.getLuminanceCoefficients(Gl);let i=Gl.x.toFixed(4),t=Gl.y.toFixed(4),e=Gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function qx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $x(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Aa(i){return i!==""}function nd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function id(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(i){return i.replace(Yx,Jx)}var Zx=new Map;function Jx(i,t){let e=se[t];if(e===void 0){let n=Zx.get(t);if(n!==void 0)e=se[n],qt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Uh(e)}var Kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(i){return i.replace(Kx,jx)}function jx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Qx={[ws]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function tv(i){return Qx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ev={[rs]:"ENVMAP_TYPE_CUBE",[Ts]:"ENVMAP_TYPE_CUBE",[ga]:"ENVMAP_TYPE_CUBE_UV"};function nv(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":ev[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var iv={[Ts]:"ENVMAP_MODE_REFRACTION"};function sv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":iv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rv={[jo]:"ENVMAP_BLENDING_MULTIPLY",[bf]:"ENVMAP_BLENDING_MIX",[Sf]:"ENVMAP_BLENDING_ADD"};function av(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":rv[i.combine]||"ENVMAP_BLENDING_NONE"}function ov(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function lv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=tv(e),c=nv(e),u=sv(e),f=av(e),h=ov(e),p=Xx(e),x=qx(r),b=s.createProgram(),m,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Aa).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Aa).join(`
`),d.length>0&&(d+=`
`)):(m=[rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),d=[rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?se.tonemapping_pars_fragment:"",e.toneMapping!==Qn?Gx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Hx("linearToOutputTexel",e.outputColorSpace),Wx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Aa).join(`
`)),a=Uh(a),a=nd(a,e),a=id(a,e),o=Uh(o),o=nd(o,e),o=id(o,e),a=sd(a),o=sd(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=y+m+a,_=y+d+o,w=Qf(s,s.VERTEX_SHADER,M),S=Qf(s,s.FRAGMENT_SHADER,_);s.attachShader(b,w),s.attachShader(b,S),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function C(I){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(b)||"",H=s.getShaderInfoLog(w)||"",U=s.getShaderInfoLog(S)||"",D=N.trim(),Y=H.trim(),Q=U.trim(),ct=!0,J=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(ct=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,w,S);else{let at=ed(s,w,"vertex"),ft=ed(s,S,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+D+`
`+at+`
`+ft)}else D!==""?qt("WebGLProgram: Program Info Log:",D):(Y===""||Q==="")&&(J=!1);J&&(I.diagnostics={runnable:ct,programLog:D,vertexShader:{log:Y,prefix:m},fragmentShader:{log:Q,prefix:d}})}s.deleteShader(w),s.deleteShader(S),v=new yr(s,b),E=$x(s,b)}let v;this.getUniforms=function(){return v===void 0&&C(this),v};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(b,Ox)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bx++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=w,this.fragmentShader=S,this}var cv=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fh(t),e.set(t,n)),n}},Fh=class{constructor(t){this.id=cv++,this.code=t,this.usedTimes=0}};function hv(i){return i===os||i===ba||i===Sa}function uv(i,t,e,n,s,r){let a=new hr,o=new Nh,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function b(v,E,R,I,N,H){let U=I.fog,D=N.geometry,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,Q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,ct=t.get(v.envMap||Y,Q),J=ct&&ct.mapping===ga?ct.image.height:null,at=p[v.type];v.precision!==null&&(h=n.getMaxPrecision(v.precision),h!==v.precision&&qt("WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));let ft=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Tt=ft!==void 0?ft.length:0,P=0;D.morphAttributes.position!==void 0&&(P=1),D.morphAttributes.normal!==void 0&&(P=2),D.morphAttributes.color!==void 0&&(P=3);let O,G,pt,$;if(at){let Me=mi[at];O=Me.vertexShader,G=Me.fragmentShader}else{O=v.vertexShader,G=v.fragmentShader;let Me=o.getVertexShaderStage(v),te=o.getFragmentShaderStage(v);o.update(v,Me,te),pt=Me.id,$=te.id}let X=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),nt=N.isInstancedMesh===!0,rt=N.isBatchedMesh===!0,_t=!!v.map,Ft=!!v.matcap,Rt=!!ct,Et=!!v.aoMap,Jt=!!v.lightMap,Pt=!!v.bumpMap&&v.wireframe===!1,Wt=!!v.normalMap,le=!!v.displacementMap,Xt=!!v.emissiveMap,At=!!v.metalnessMap,Zt=!!v.roughnessMap,W=v.anisotropy>0,ae=v.clearcoat>0,ee=v.dispersion>0,L=v.retroreflectivity>0,g=v.iridescence>0,F=v.sheen>0,V=v.transmission>0,j=W&&!!v.anisotropyMap,dt=ae&&!!v.clearcoatMap,vt=ae&&!!v.clearcoatNormalMap,et=ae&&!!v.clearcoatRoughnessMap,B=g&&!!v.iridescenceMap,tt=g&&!!v.iridescenceThicknessMap,xt=F&&!!v.sheenColorMap,ut=F&&!!v.sheenRoughnessMap,A=!!v.specularMap,ht=!!v.specularColorMap,gt=!!v.specularIntensityMap,wt=V&&!!v.transmissionMap,z=V&&!!v.thicknessMap,yt=!!v.gradientMap,lt=!!v.alphaMap,Mt=v.alphaTest>0,bt=!!v.alphaHash,mt=!!v.extensions,Ct=Qn;v.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ct=i.toneMapping);let Nt={shaderID:at,shaderType:v.type,shaderName:v.name,vertexShader:O,fragmentShader:G,defines:v.defines,customVertexShaderID:pt,customFragmentShaderID:$,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:rt,batchingColor:rt&&N._colorsTexture!==null,instancing:nt,instancingColor:nt&&N.instanceColor!==null,instancingMorph:nt&&N.morphTexture!==null,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:_t,matcap:Ft,envMap:Rt,envMapMode:Rt&&ct.mapping,envMapCubeUVHeight:J,aoMap:Et,lightMap:Jt,bumpMap:Pt,normalMap:Wt,displacementMap:le,emissiveMap:Xt,normalMapObjectSpace:Wt&&v.normalMapType===Tf,normalMapTangentSpace:Wt&&v.normalMapType===kl,packedNormalMap:Wt&&v.normalMapType===kl&&hv(v.normalMap.format),metalnessMap:At,roughnessMap:Zt,anisotropy:W,anisotropyMap:j,clearcoat:ae,clearcoatMap:dt,clearcoatNormalMap:vt,clearcoatRoughnessMap:et,dispersion:ee,retroreflection:L,iridescence:g,iridescenceMap:B,iridescenceThicknessMap:tt,sheen:F,sheenColorMap:xt,sheenRoughnessMap:ut,specularMap:A,specularColorMap:ht,specularIntensityMap:gt,transmission:V,transmissionMap:wt,thicknessMap:z,gradientMap:yt,opaque:v.transparent===!1&&v.blending===Ci&&v.alphaToCoverage===!1,alphaMap:lt,alphaTest:Mt,alphaHash:bt,combine:v.combine,mapUv:_t&&x(v.map.channel),aoMapUv:Et&&x(v.aoMap.channel),lightMapUv:Jt&&x(v.lightMap.channel),bumpMapUv:Pt&&x(v.bumpMap.channel),normalMapUv:Wt&&x(v.normalMap.channel),displacementMapUv:le&&x(v.displacementMap.channel),emissiveMapUv:Xt&&x(v.emissiveMap.channel),metalnessMapUv:At&&x(v.metalnessMap.channel),roughnessMapUv:Zt&&x(v.roughnessMap.channel),anisotropyMapUv:j&&x(v.anisotropyMap.channel),clearcoatMapUv:dt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:vt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:B&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:ut&&x(v.sheenRoughnessMap.channel),specularMapUv:A&&x(v.specularMap.channel),specularColorMapUv:ht&&x(v.specularColorMap.channel),specularIntensityMapUv:gt&&x(v.specularIntensityMap.channel),transmissionMapUv:wt&&x(v.transmissionMap.channel),thicknessMapUv:z&&x(v.thicknessMap.channel),alphaMapUv:lt&&x(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Wt||W),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(_t||lt),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&Wt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:K,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:P,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:H.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ct,decodeVideoTexture:_t&&v.map.isVideoTexture===!0&&he.getTransfer(v.map.colorSpace)===we,decodeVideoTextureEmissive:Xt&&v.emissiveMap.isVideoTexture===!0&&he.getTransfer(v.emissiveMap.colorSpace)===we,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ui,flipSided:v.side===ln,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:mt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&v.extensions.multiDraw===!0||rt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function m(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)E.push(R),E.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(d(E,v),y(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function d(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapCubeUVHeight),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.morphAttributeCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function y(v,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function M(v){let E=p[v.type],R;if(E){let I=mi[E];R=zf.clone(I.uniforms)}else R=v.uniforms;return R}function _(v,E){let R=u.get(E);return R!==void 0?++R.usedTimes:(R=new lv(i,E,v,s),c.push(R),u.set(E,R)),R}function w(v){if(--v.usedTimes===0){let E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function C(){o.dispose()}return{getParameters:b,getProgramCacheKey:m,getUniforms:M,acquireProgram:_,releaseProgram:w,releaseShaderCache:S,programs:c,dispose:C}}function fv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function dv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ad(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function od(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,x,b,m,d){let y=i[t];return y===void 0?(y={id:h.id,object:h,geometry:p,material:x,materialVariant:a(h),groupOrder:b,renderOrder:h.renderOrder,z:m,group:d},i[t]=y):(y.id=h.id,y.object=h,y.geometry=p,y.material=x,y.materialVariant=a(h),y.groupOrder=b,y.renderOrder=h.renderOrder,y.z=m,y.group=d),t++,y}function l(h,p,x,b,m,d,y){y.reversedDepth===!0&&(m=-m);let M=o(h,p,x,b,m,d);x.transmission>0?n.push(M):x.transparent===!0?s.push(M):e.push(M)}function c(h,p,x,b,m,d){let y=o(h,p,x,b,m,d);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):e.unshift(y)}function u(h,p){e.length>1&&e.sort(h||dv),n.length>1&&n.sort(p||ad),s.length>1&&s.sort(p||ad)}function f(){for(let h=t,p=i.length;h<p;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function pv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new od,i.set(n,[a])):s>=r.length?(a=new od,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function mv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Ut};break;case"SpotLight":e={position:new k,direction:new k,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function gv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var xv=0;function vv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _v(i){let t=new mv,e=gv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new Kt,a=new Kt;function o(c){let u=0,f=0,h=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let p=0,x=0,b=0,m=0,d=0,y=0,M=0,_=0,w=0,S=0,C=0,v=0,E=0,R=0;c.sort(vv);for(let N=0,H=c.length;N<H;N++){let U=c[N],D=U.color,Y=U.intensity,Q=U.distance,ct=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===os?ct=U.shadow.map.texture:ct=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=D.r*Y,f+=D.g*Y,h+=D.b*Y;else if(U.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(U.sh.coefficients[J],Y);R++}else if(U.isSunLight){let J=t.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let at=U.shadow,ft=e.get(U);ft.shadowIntensity=at.intensity,ft.shadowBias=at.bias,ft.shadowNormalBias=at.normalBias,ft.shadowRadius=at.radius,ft.shadowMapSize.copy(at.mapSize).multiply(at.getFrameExtents()),n.sunShadow[x]=ft,n.sunShadowMap[x]=ct;let Tt=at.getViewportCount();for(let P=0;P<Tt;P++)n.sunShadowMatrix[b+P]=at.getMatrix(P),n.sunShadowCascade[b+P]=at._cascadeData[P];b+=Tt,x++}n.sun[p]=J,p++}else if(U.isDirectionalLight){let J=t.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let at=U.shadow,ft=e.get(U);ft.shadowIntensity=at.intensity,ft.shadowBias=at.bias,ft.shadowNormalBias=at.normalBias,ft.shadowRadius=at.radius,ft.shadowMapSize=at.mapSize,n.directionalShadow[m]=ft,n.directionalShadowMap[m]=ct,n.directionalShadowMatrix[m]=U.shadow.matrix,w++}n.directional[m]=J,m++}else if(U.isSpotLight){let J=t.get(U);J.position.setFromMatrixPosition(U.matrixWorld),J.color.copy(D).multiplyScalar(Y),J.distance=Q,J.coneCos=Math.cos(U.angle),J.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),J.decay=U.decay,n.spot[y]=J;let at=U.shadow;if(U.map&&(n.spotLightMap[v]=U.map,v++,at.updateMatrices(U),U.castShadow&&E++),n.spotLightMatrix[y]=at.matrix,U.castShadow){let ft=e.get(U);ft.shadowIntensity=at.intensity,ft.shadowBias=at.bias,ft.shadowNormalBias=at.normalBias,ft.shadowRadius=at.radius,ft.shadowMapSize=at.mapSize,n.spotShadow[y]=ft,n.spotShadowMap[y]=ct,C++}y++}else if(U.isRectAreaLight){let J=t.get(U);J.color.copy(D).multiplyScalar(Y),J.halfWidth.set(U.width*.5,0,0),J.halfHeight.set(0,U.height*.5,0),n.rectArea[M]=J,M++}else if(U.isPointLight){let J=t.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),J.distance=U.distance,J.decay=U.decay,U.castShadow){let at=U.shadow,ft=e.get(U);ft.shadowIntensity=at.intensity,ft.shadowBias=at.bias,ft.shadowNormalBias=at.normalBias,ft.shadowRadius=at.radius,ft.shadowMapSize=at.mapSize,ft.shadowCameraNear=at.camera.near,ft.shadowCameraFar=at.camera.far,n.pointShadow[d]=ft,n.pointShadowMap[d]=ct,n.pointShadowMatrix[d]=U.shadow.matrix,S++}n.point[d]=J,d++}else if(U.isHemisphereLight){let J=t.get(U);J.skyColor.copy(U.color).multiplyScalar(Y),J.groundColor.copy(U.groundColor).multiplyScalar(Y),n.hemi[_]=J,_++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let I=n.hash;(I.sunLength!==p||I.directionalLength!==m||I.pointLength!==d||I.spotLength!==y||I.rectAreaLength!==M||I.hemiLength!==_||I.numSunShadows!==x||I.numDirectionalShadows!==w||I.numPointShadows!==S||I.numSpotShadows!==C||I.numSpotMaps!==v||I.numLightProbes!==R)&&(n.sun.length=p,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=d,n.hemi.length=_,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=C,n.spotShadowMap.length=C,n.spotLightMatrix.length=C+v-E,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,I.sunLength=p,I.directionalLength=m,I.pointLength=d,I.spotLength=y,I.rectAreaLength=M,I.hemiLength=_,I.numSunShadows=x,I.numDirectionalShadows=w,I.numPointShadows=S,I.numSpotShadows=C,I.numSpotMaps=v,I.numLightProbes=R,n.version=xv++)}function l(c,u){let f=0,h=0,p=0,x=0,b=0,m=0,d=u.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let _=c[y];if(_.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(d),f++}else if(_.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(d),h++}else if(_.isSpotLight){let w=n.spot[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(d),x++}else if(_.isRectAreaLight){let w=n.rectArea[b];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(d),a.identity(),r.copy(_.matrixWorld),r.premultiply(d),a.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),b++}else if(_.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(d),p++}else if(_.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(d),m++}}}return{setup:o,setupView:l,state:n}}function ld(i){let t=new _v(i),e=[],n=[],s=[];function r(h){f.camera=h,e.length=0,n.length=0,s.length=0}function a(h){e.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){t.setup(e)}function u(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function yv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ld(i),t.set(s,[o])):r>=a.length?(o=new ld(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bv=`uniform sampler2D shadow_pass;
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
}`,Sv=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],wv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],cd=new Kt,Ta=new k,Ch=new k;function Ev(i,t,e){let n=new fr,s=new Ot,r=new Ot,a=new Ee,o=new Uo,l=new No,c={},u=e.maxTextureSize,f={[is]:ln,[ln]:is,[ui]:ui},h=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:Mv,fragmentShader:bv}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let x=new de;x.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ae(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let d=this.type;this.render=function(S,C,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===rf&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);let E=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(fi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let H=d!==this.type;H&&C.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(D=>D.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,D=S.length;U<D;U++){let Y=S[U],Q=Y.shadow;if(Q===void 0){qt("WebGLShadowMap:",Y,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let ct=Q.getFrameExtents();s.multiply(ct),r.copy(Q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ct.x),s.x=r.x*ct.x,Q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ct.y),s.y=r.y*ct.y,Q.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=J,Q.map===null||H===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===pr){if(Y.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new rn(s.x,s.y,{format:os,type:Mn,minFilter:Ve,magFilter:Ve,generateMipmaps:!1}),Q.map.texture.name=Y.name+".shadowMap",Q.map.depthTexture=new Yi(s.x,s.y,On),Q.map.depthTexture.name=Y.name+".shadowMapDepth",Q.map.depthTexture.format=ci,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=nn,Q.map.depthTexture.magFilter=nn}else Y.isPointLight?(Q.map=new Xl(s.x),Q.map.depthTexture=new Io(s.x,ti)):(Q.map=new rn(s.x,s.y),Q.map.depthTexture=new Yi(s.x,s.y,ti)),Q.map.depthTexture.name=Y.name+".shadowMap",Q.map.depthTexture.format=ci,this.type===ws?(Q.map.depthTexture.compareFunction=J?Hl:zl,Q.map.depthTexture.minFilter=Ve,Q.map.depthTexture.magFilter=Ve):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=nn,Q.map.depthTexture.magFilter=nn);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let at=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();Y.isPointLight!==!0&&Q.updateMatrices(Y,v);for(let ft=0;ft<at;ft++){let Tt=Q.getCamera(ft);if(Y.isPointLight){let P=Q.camera,O=Q.matrix,G=Y.distance||P.far;G!==P.far&&(P.far=G,P.updateProjectionMatrix()),Ta.setFromMatrixPosition(Y.matrixWorld),P.position.copy(Ta),Ch.copy(P.position),Ch.add(Sv[ft]),P.up.copy(wv[ft]),P.lookAt(Ch),P.updateMatrixWorld(),O.makeTranslation(-Ta.x,-Ta.y,-Ta.z),cd.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(cd,P.coordinateSystem,P.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(Q.map),i.clear());let P=Q.getViewport(ft);a.set(r.x*P.x,r.y*P.y,r.x*P.z,r.y*P.w),N.viewport(a)}n=Q.getFrustum(ft),_(C,v,Tt,Y,this.type)}Q.isPointLightShadow!==!0&&this.type===pr&&y(Q,v),Q.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(E,R,I)};function y(S,C){let v=t.update(b);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new rn(s.x,s.y,{format:os,type:Mn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(C,null,v,h,b,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(C,null,v,p,b,null)}function M(S,C,v,E){let R=null,I=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)R=I;else if(R=v.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let N=R.uuid,H=C.uuid,U=c[N];U===void 0&&(U={},c[N]=U);let D=U[H];D===void 0&&(D=R.clone(),U[H]=D,C.addEventListener("dispose",w)),R=D}if(R.visible=C.visible,R.wireframe=C.wireframe,E===pr?R.side=C.shadowSide!==null?C.shadowSide:C.side:R.side=C.shadowSide!==null?C.shadowSide:f[C.side],R.alphaMap=C.alphaMap,R.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,R.map=C.map,R.clipShadows=C.clipShadows,R.clippingPlanes=C.clippingPlanes,R.clipIntersection=C.clipIntersection,R.displacementMap=C.displacementMap,R.displacementScale=C.displacementScale,R.displacementBias=C.displacementBias,R.wireframeLinewidth=C.wireframeLinewidth,R.linewidth=C.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=i.properties.get(R);N.light=v}return R}function _(S,C,v,E,R){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===pr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);let H=t.update(S),U=S.material;if(Array.isArray(U)){let D=H.groups;for(let Y=0,Q=D.length;Y<Q;Y++){let ct=D[Y],J=U[ct.materialIndex];if(J&&J.visible){let at=M(S,J,E,R);S.onBeforeShadow(i,S,C,v,H,at,ct),i.renderBufferDirect(v,null,H,at,S,ct),S.onAfterShadow(i,S,C,v,H,at,ct)}}}else if(U.visible){let D=M(S,U,E,R);S.onBeforeShadow(i,S,C,v,H,D,null),i.renderBufferDirect(v,null,H,D,S,null),S.onAfterShadow(i,S,C,v,H,D,null)}}let N=S.children;for(let H=0,U=N.length;H<U;H++)_(N[H],C,v,E,R)}function w(S){S.target.removeEventListener("dispose",w);for(let v in c){let E=c[v],R=S.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function Tv(i,t){function e(){let z=!1,yt=new Ee,lt=null,Mt=new Ee(0,0,0,0);return{setMask:function(bt){lt!==bt&&!z&&(i.colorMask(bt,bt,bt,bt),lt=bt)},setLocked:function(bt){z=bt},setClear:function(bt,mt,Ct,Nt,Me){Me===!0&&(bt*=Nt,mt*=Nt,Ct*=Nt),yt.set(bt,mt,Ct,Nt),Mt.equals(yt)===!1&&(i.clearColor(bt,mt,Ct,Nt),Mt.copy(yt))},reset:function(){z=!1,lt=null,Mt.set(-1,0,0,0)}}}function n(){let z=!1,yt=!1,lt=null,Mt=null,bt=null;return{setReversed:function(mt){if(yt!==mt){let Ct=t.get("EXT_clip_control");mt?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),yt=mt;let Nt=bt;bt=null,this.setClear(Nt)}},getReversed:function(){return yt},setTest:function(mt){mt?X(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(mt){lt!==mt&&!z&&(i.depthMask(mt),lt=mt)},setFunc:function(mt){if(yt&&(mt=Bf[mt]),Mt!==mt){switch(mt){case mo:i.depthFunc(i.NEVER);break;case go:i.depthFunc(i.ALWAYS);break;case xo:i.depthFunc(i.LESS);break;case rr:i.depthFunc(i.LEQUAL);break;case vo:i.depthFunc(i.EQUAL);break;case _o:i.depthFunc(i.GEQUAL);break;case yo:i.depthFunc(i.GREATER);break;case Mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=mt}},setLocked:function(mt){z=mt},setClear:function(mt){bt!==mt&&(bt=mt,yt&&(mt=1-mt),i.clearDepth(mt))},reset:function(){z=!1,lt=null,Mt=null,bt=null,yt=!1}}}function s(){let z=!1,yt=null,lt=null,Mt=null,bt=null,mt=null,Ct=null,Nt=null,Me=null;return{setTest:function(te){z||(te?X(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(te){yt!==te&&!z&&(i.stencilMask(te),yt=te)},setFunc:function(te,cn,Be){(lt!==te||Mt!==cn||bt!==Be)&&(i.stencilFunc(te,cn,Be),lt=te,Mt=cn,bt=Be)},setOp:function(te,cn,Be){(mt!==te||Ct!==cn||Nt!==Be)&&(i.stencilOp(te,cn,Be),mt=te,Ct=cn,Nt=Be)},setLocked:function(te){z=te},setClear:function(te){Me!==te&&(i.clearStencil(te),Me=te)},reset:function(){z=!1,yt=null,lt=null,Mt=null,bt=null,mt=null,Ct=null,Nt=null,Me=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},f={},h={},p=new WeakMap,x=[],b=null,m=!1,d=null,y=null,M=null,_=null,w=null,S=null,C=null,v=new Ut(0,0,0),E=0,R=!1,I=null,N=null,H=null,U=null,D=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ct=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(J)[1]),Q=ct>=1):J.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Q=ct>=2);let at=null,ft={},Tt=i.getParameter(i.SCISSOR_BOX),P=i.getParameter(i.VIEWPORT),O=new Ee().fromArray(Tt),G=new Ee().fromArray(P);function pt(z,yt,lt,Mt){let bt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(z,mt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<lt;Ct++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(yt+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return mt}let $={};$[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),X(i.DEPTH_TEST),a.setFunc(rr),Pt(!1),Wt(Yc),X(i.CULL_FACE),Et(fi);function X(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function K(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function nt(z,yt){return h[z]!==yt?(i.bindFramebuffer(z,yt),h[z]=yt,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=yt),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function rt(z,yt){let lt=x,Mt=!1;if(z){lt=p.get(yt),lt===void 0&&(lt=[],p.set(yt,lt));let bt=z.textures;if(lt.length!==bt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Ct=bt.length;mt<Ct;mt++)lt[mt]=i.COLOR_ATTACHMENT0+mt;lt.length=bt.length,Mt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(lt)}function _t(z){return b!==z?(i.useProgram(z),b=z,!0):!1}let Ft={[Es]:i.FUNC_ADD,[af]:i.FUNC_SUBTRACT,[of]:i.FUNC_REVERSE_SUBTRACT};Ft[lf]=i.MIN,Ft[cf]=i.MAX;let Rt={[hf]:i.ZERO,[Ko]:i.ONE,[uf]:i.SRC_COLOR,[pa]:i.SRC_ALPHA,[xf]:i.SRC_ALPHA_SATURATE,[mf]:i.DST_COLOR,[df]:i.DST_ALPHA,[ff]:i.ONE_MINUS_SRC_COLOR,[Kc]:i.ONE_MINUS_SRC_ALPHA,[gf]:i.ONE_MINUS_DST_COLOR,[pf]:i.ONE_MINUS_DST_ALPHA,[vf]:i.CONSTANT_COLOR,[_f]:i.ONE_MINUS_CONSTANT_COLOR,[yf]:i.CONSTANT_ALPHA,[Mf]:i.ONE_MINUS_CONSTANT_ALPHA};function Et(z,yt,lt,Mt,bt,mt,Ct,Nt,Me,te){if(z===fi){m===!0&&(K(i.BLEND),m=!1);return}if(m===!1&&(X(i.BLEND),m=!0),z!==Jo){if(z!==d||te!==R){if((y!==Es||w!==Es)&&(i.blendEquation(i.FUNC_ADD),y=Es,w=Es),te)switch(z){case Ci:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ss:i.blendFunc(i.ONE,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",z);break}else switch(z){case Ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zc:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jc:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",z);break}M=null,_=null,S=null,C=null,v.set(0,0,0),E=0,d=z,R=te}return}bt=bt||yt,mt=mt||lt,Ct=Ct||Mt,(yt!==y||bt!==w)&&(i.blendEquationSeparate(Ft[yt],Ft[bt]),y=yt,w=bt),(lt!==M||Mt!==_||mt!==S||Ct!==C)&&(i.blendFuncSeparate(Rt[lt],Rt[Mt],Rt[mt],Rt[Ct]),M=lt,_=Mt,S=mt,C=Ct),(Nt.equals(v)===!1||Me!==E)&&(i.blendColor(Nt.r,Nt.g,Nt.b,Me),v.copy(Nt),E=Me),d=z,R=!1}function Jt(z,yt){z.side===ui?K(i.CULL_FACE):X(i.CULL_FACE);let lt=z.side===ln;yt&&(lt=!lt),Pt(lt),z.blending===Ci&&z.transparent===!1?Et(fi):Et(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let Mt=z.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Xt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(z){I!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),I=z)}function Wt(z){z!==nf?(X(i.CULL_FACE),z!==N&&(z===Yc?i.cullFace(i.BACK):z===sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),N=z}function le(z){z!==H&&(Q&&i.lineWidth(z),H=z)}function Xt(z,yt,lt){z?(X(i.POLYGON_OFFSET_FILL),(U!==yt||D!==lt)&&(U=yt,D=lt,a.getReversed()&&(yt=-yt),i.polygonOffset(yt,lt))):K(i.POLYGON_OFFSET_FILL)}function At(z){z?X(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function Zt(z){z===void 0&&(z=i.TEXTURE0+Y-1),at!==z&&(i.activeTexture(z),at=z)}function W(z,yt,lt){lt===void 0&&(at===null?lt=i.TEXTURE0+Y-1:lt=at);let Mt=ft[lt];Mt===void 0&&(Mt={type:void 0,texture:void 0},ft[lt]=Mt),(Mt.type!==z||Mt.texture!==yt)&&(at!==lt&&(i.activeTexture(lt),at=lt),i.bindTexture(z,yt||$[z]),Mt.type=z,Mt.texture=yt)}function ae(){let z=ft[at];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ee(){try{i.compressedTexImage2D(...arguments)}catch(z){Yt("WebGLState:",z)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(z){Yt("WebGLState:",z)}}function g(){try{i.texSubImage2D(...arguments)}catch(z){Yt("WebGLState:",z)}}function F(){try{i.texSubImage3D(...arguments)}catch(z){Yt("WebGLState:",z)}}function V(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Yt("WebGLState:",z)}}function j(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Yt("WebGLState:",z)}}function dt(){try{i.texStorage2D(...arguments)}catch(z){Yt("WebGLState:",z)}}function vt(){try{i.texStorage3D(...arguments)}catch(z){Yt("WebGLState:",z)}}function et(){try{i.texImage2D(...arguments)}catch(z){Yt("WebGLState:",z)}}function B(){try{i.texImage3D(...arguments)}catch(z){Yt("WebGLState:",z)}}function tt(z){return f[z]!==void 0?f[z]:i.getParameter(z)}function xt(z,yt){f[z]!==yt&&(i.pixelStorei(z,yt),f[z]=yt)}function ut(z){O.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),O.copy(z))}function A(z){G.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),G.copy(z))}function ht(z,yt){let lt=c.get(yt);lt===void 0&&(lt=new WeakMap,c.set(yt,lt));let Mt=lt.get(z);Mt===void 0&&(Mt=i.getUniformBlockIndex(yt,z.name),lt.set(z,Mt))}function gt(z,yt){let Mt=c.get(yt).get(z);l.get(yt)!==Mt&&(i.uniformBlockBinding(yt,Mt,z.__bindingPointIndex),l.set(yt,Mt))}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},at=null,ft={},h={},p=new WeakMap,x=[],b=null,m=!1,d=null,y=null,M=null,_=null,w=null,S=null,C=null,v=new Ut(0,0,0),E=0,R=!1,I=null,N=null,H=null,U=null,D=null,O.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:X,disable:K,bindFramebuffer:nt,drawBuffers:rt,useProgram:_t,setBlending:Et,setMaterial:Jt,setFlipSided:Pt,setCullFace:Wt,setLineWidth:le,setPolygonOffset:Xt,setScissorTest:At,activeTexture:Zt,bindTexture:W,unbindTexture:ae,compressedTexImage2D:ee,compressedTexImage3D:L,texImage2D:et,texImage3D:B,pixelStorei:xt,getParameter:tt,updateUBOMapping:ht,uniformBlockBinding:gt,texStorage2D:dt,texStorage3D:vt,texSubImage2D:g,texSubImage3D:F,compressedTexSubImage2D:V,compressedTexSubImage3D:j,scissor:ut,viewport:A,reset:wt}}function Av(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,u=new WeakMap,f=new Set,h,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(L,g){return x?new OffscreenCanvas(L,g):Xr("canvas")}function m(L,g,F){let V=1,j=ee(L);if((j.width>F||j.height>F)&&(V=F/Math.max(j.width,j.height)),V<1)if(typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&L instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&L instanceof ImageBitmap||typeof VideoFrame!="undefined"&&L instanceof VideoFrame){let dt=Math.floor(V*j.width),vt=Math.floor(V*j.height);h===void 0&&(h=b(dt,vt));let et=g?b(dt,vt):h;return et.width=dt,et.height=vt,et.getContext("2d").drawImage(L,0,0,dt,vt),qt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+dt+"x"+vt+")."),et}else return"data"in L&&qt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),L;return L}function d(L){return L.generateMipmaps}function y(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(L,g,F,V,j,dt=!1){if(L!==null){if(i[L]!==void 0)return i[L];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let vt;V&&(vt=t.get("EXT_texture_norm16"),vt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=g;if(g===i.RED&&(F===i.FLOAT&&(et=i.R32F),F===i.HALF_FLOAT&&(et=i.R16F),F===i.UNSIGNED_BYTE&&(et=i.R8),F===i.UNSIGNED_SHORT&&vt&&(et=vt.R16_EXT),F===i.SHORT&&vt&&(et=vt.R16_SNORM_EXT)),g===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(et=i.R8UI),F===i.UNSIGNED_SHORT&&(et=i.R16UI),F===i.UNSIGNED_INT&&(et=i.R32UI),F===i.BYTE&&(et=i.R8I),F===i.SHORT&&(et=i.R16I),F===i.INT&&(et=i.R32I)),g===i.RG&&(F===i.FLOAT&&(et=i.RG32F),F===i.HALF_FLOAT&&(et=i.RG16F),F===i.UNSIGNED_BYTE&&(et=i.RG8),F===i.UNSIGNED_SHORT&&vt&&(et=vt.RG16_EXT),F===i.SHORT&&vt&&(et=vt.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(et=i.RG8UI),F===i.UNSIGNED_SHORT&&(et=i.RG16UI),F===i.UNSIGNED_INT&&(et=i.RG32UI),F===i.BYTE&&(et=i.RG8I),F===i.SHORT&&(et=i.RG16I),F===i.INT&&(et=i.RG32I)),g===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(et=i.RGB8UI),F===i.UNSIGNED_SHORT&&(et=i.RGB16UI),F===i.UNSIGNED_INT&&(et=i.RGB32UI),F===i.BYTE&&(et=i.RGB8I),F===i.SHORT&&(et=i.RGB16I),F===i.INT&&(et=i.RGB32I)),g===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),F===i.UNSIGNED_INT&&(et=i.RGBA32UI),F===i.BYTE&&(et=i.RGBA8I),F===i.SHORT&&(et=i.RGBA16I),F===i.INT&&(et=i.RGBA32I)),g===i.RGB&&(F===i.UNSIGNED_SHORT&&vt&&(et=vt.RGB16_EXT),F===i.SHORT&&vt&&(et=vt.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),g===i.RGBA){let B=dt?Wr:he.getTransfer(j);F===i.FLOAT&&(et=i.RGBA32F),F===i.HALF_FLOAT&&(et=i.RGBA16F),F===i.UNSIGNED_BYTE&&(et=B===we?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&vt&&(et=vt.RGBA16_EXT),F===i.SHORT&&vt&&(et=vt.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function w(L,g){let F;return L?g===null||g===ti||g===gr?F=i.DEPTH24_STENCIL8:g===On?F=i.DEPTH32F_STENCIL8:g===mr&&(F=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===ti||g===gr?F=i.DEPTH_COMPONENT24:g===On?F=i.DEPTH_COMPONENT32F:g===mr&&(F=i.DEPTH_COMPONENT16),F}function S(L,g){return d(L)===!0||L.isFramebufferTexture&&L.minFilter!==nn&&L.minFilter!==Ve?Math.log2(Math.max(g.width,g.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?g.mipmaps.length:1}function C(L){let g=L.target;g.removeEventListener("dispose",C),E(g),g.isVideoTexture&&u.delete(g),g.isHTMLTexture&&f.delete(g)}function v(L){let g=L.target;g.removeEventListener("dispose",v),I(g)}function E(L){let g=n.get(L);if(g.__webglInit===void 0)return;let F=L.source,V=p.get(F);if(V){let j=V[g.__cacheKey];j.usedTimes--,j.usedTimes===0&&R(L),Object.keys(V).length===0&&p.delete(F)}n.remove(L)}function R(L){let g=n.get(L);i.deleteTexture(g.__webglTexture);let F=L.source,V=p.get(F);delete V[g.__cacheKey],a.memory.textures--}function I(L){let g=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(g.__webglFramebuffer[V]))for(let j=0;j<g.__webglFramebuffer[V].length;j++)i.deleteFramebuffer(g.__webglFramebuffer[V][j]);else i.deleteFramebuffer(g.__webglFramebuffer[V]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[V])}else{if(Array.isArray(g.__webglFramebuffer))for(let V=0;V<g.__webglFramebuffer.length;V++)i.deleteFramebuffer(g.__webglFramebuffer[V]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let V=0;V<g.__webglColorRenderbuffer.length;V++)g.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[V]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let F=L.textures;for(let V=0,j=F.length;V<j;V++){let dt=n.get(F[V]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(F[V])}n.remove(L)}let N=0;function H(){N=0}function U(){return N}function D(L){N=L}function Y(){let L=N;return L>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,L}function Q(L){let g=[];return g.push(L.wrapS),g.push(L.wrapT),g.push(L.wrapR||0),g.push(L.magFilter),g.push(L.minFilter),g.push(L.anisotropy),g.push(L.internalFormat),g.push(L.format),g.push(L.type),g.push(L.generateMipmaps),g.push(L.premultiplyAlpha),g.push(L.flipY),g.push(L.unpackAlignment),g.push(L.colorSpace),g.join()}function ct(L,g){let F=n.get(L);if(L.isVideoTexture&&W(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&F.__version!==L.version){let V=L.image;if(V===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{K(F,L,g);return}}else L.isExternalTexture&&(F.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+g)}function J(L,g){let F=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&F.__version!==L.version){K(F,L,g);return}else L.isExternalTexture&&(F.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+g)}function at(L,g){let F=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&F.__version!==L.version){K(F,L,g);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+g)}function ft(L,g){let F=n.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&F.__version!==L.version){nt(F,L,g);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+g)}let Tt={[Zn]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[bo]:i.MIRRORED_REPEAT},P={[nn]:i.NEAREST,[wf]:i.NEAREST_MIPMAP_NEAREST,[xa]:i.NEAREST_MIPMAP_LINEAR,[Ve]:i.LINEAR,[el]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},O={[Rf]:i.NEVER,[Df]:i.ALWAYS,[Cf]:i.LESS,[zl]:i.LEQUAL,[Pf]:i.EQUAL,[Hl]:i.GEQUAL,[If]:i.GREATER,[Lf]:i.NOTEQUAL};function G(L,g){if(g.type===On&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===Ve||g.magFilter===el||g.magFilter===xa||g.magFilter===di||g.minFilter===Ve||g.minFilter===el||g.minFilter===xa||g.minFilter===di)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Tt[g.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Tt[g.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Tt[g.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,P[g.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,P[g.minFilter]),g.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,O[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===nn||g.minFilter!==xa&&g.minFilter!==di||g.type===On&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function pt(L,g){let F=!1;L.__webglInit===void 0&&(L.__webglInit=!0,g.addEventListener("dispose",C));let V=g.source,j=p.get(V);j===void 0&&(j={},p.set(V,j));let dt=Q(g);if(dt!==L.__cacheKey){j[dt]===void 0&&(j[dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),j[dt].usedTimes++;let vt=j[L.__cacheKey];vt!==void 0&&(j[L.__cacheKey].usedTimes--,vt.usedTimes===0&&R(g)),L.__cacheKey=dt,L.__webglTexture=j[dt].texture}return F}function $(L,g,F){return Math.floor(Math.floor(L/F)/g)}function X(L,g,F,V){let dt=L.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,F,V,g.data);else{dt.sort((xt,ut)=>xt.start-ut.start);let vt=0;for(let xt=1;xt<dt.length;xt++){let ut=dt[vt],A=dt[xt],ht=ut.start+ut.count,gt=$(A.start,g.width,4),wt=$(ut.start,g.width,4);A.start<=ht+1&&gt===wt&&$(A.start+A.count-1,g.width,4)===gt?ut.count=Math.max(ut.count,A.start+A.count-ut.start):(++vt,dt[vt]=A)}dt.length=vt+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),B=e.getParameter(i.UNPACK_SKIP_PIXELS),tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let xt=0,ut=dt.length;xt<ut;xt++){let A=dt[xt],ht=Math.floor(A.start/4),gt=Math.ceil(A.count/4),wt=ht%g.width,z=Math.floor(ht/g.width),yt=gt,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,wt,z,yt,lt,F,V,g.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,B),e.pixelStorei(i.UNPACK_SKIP_ROWS,tt)}}function K(L,g,F){let V=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(V=i.TEXTURE_3D);let j=pt(L,g),dt=g.source;e.bindTexture(V,L.__webglTexture,i.TEXTURE0+F);let vt=n.get(dt);if(dt.version!==vt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap!="undefined"&&g.image instanceof ImageBitmap)===!1){let lt=he.getPrimaries(he.workingColorSpace),Mt=g.colorSpace===Pi?null:he.getPrimaries(g.colorSpace),bt=g.colorSpace===Pi||lt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let B=m(g.image,!1,s.maxTextureSize);B=ae(g,B);let tt=r.convert(g.format,g.colorSpace),xt=r.convert(g.type),ut=_(g.internalFormat,tt,xt,g.normalized,g.colorSpace,g.isVideoTexture);G(V,g);let A,ht=g.mipmaps,gt=g.isVideoTexture!==!0,wt=vt.__version===void 0||j===!0,z=dt.dataReady,yt=S(g,B);if(g.isDepthTexture)ut=w(g.format===as,g.type),wt&&(gt?e.texStorage2D(i.TEXTURE_2D,1,ut,B.width,B.height):e.texImage2D(i.TEXTURE_2D,0,ut,B.width,B.height,0,tt,xt,null));else if(g.isDataTexture)if(ht.length>0){gt&&wt&&e.texStorage2D(i.TEXTURE_2D,yt,ut,ht[0].width,ht[0].height);for(let lt=0,Mt=ht.length;lt<Mt;lt++)A=ht[lt],gt?z&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,A.width,A.height,tt,xt,A.data):e.texImage2D(i.TEXTURE_2D,lt,ut,A.width,A.height,0,tt,xt,A.data);g.generateMipmaps=!1}else gt?(wt&&e.texStorage2D(i.TEXTURE_2D,yt,ut,B.width,B.height),z&&X(g,B,tt,xt)):e.texImage2D(i.TEXTURE_2D,0,ut,B.width,B.height,0,tt,xt,B.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){gt&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,ut,ht[0].width,ht[0].height,B.depth);for(let lt=0,Mt=ht.length;lt<Mt;lt++)if(A=ht[lt],g.format!==En)if(tt!==null)if(gt){if(z)if(g.layerUpdates.size>0){let bt=vh(A.width,A.height,g.format,g.type);for(let mt of g.layerUpdates){let Ct=A.data.subarray(mt*bt/A.data.BYTES_PER_ELEMENT,(mt+1)*bt/A.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,mt,A.width,A.height,1,tt,Ct)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,A.width,A.height,B.depth,tt,A.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,ut,A.width,A.height,B.depth,0,A.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,A.width,A.height,B.depth,tt,xt,A.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,ut,A.width,A.height,B.depth,0,tt,xt,A.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{gt&&wt&&e.texStorage2D(i.TEXTURE_2D,yt,ut,ht[0].width,ht[0].height);for(let lt=0,Mt=ht.length;lt<Mt;lt++)A=ht[lt],g.format!==En?tt!==null?gt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,A.width,A.height,tt,A.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,ut,A.width,A.height,0,A.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?z&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,A.width,A.height,tt,xt,A.data):e.texImage2D(i.TEXTURE_2D,lt,ut,A.width,A.height,0,tt,xt,A.data)}else if(g.isDataArrayTexture)if(gt){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,ut,B.width,B.height,B.depth),z)if(g.layerUpdates.size>0){let lt=vh(B.width,B.height,g.format,g.type);for(let Mt of g.layerUpdates){let bt=B.data.subarray(Mt*lt/B.data.BYTES_PER_ELEMENT,(Mt+1)*lt/B.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Mt,B.width,B.height,1,tt,xt,bt)}g.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,tt,xt,B.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ut,B.width,B.height,B.depth,0,tt,xt,B.data);else if(g.isData3DTexture)gt?(wt&&e.texStorage3D(i.TEXTURE_3D,yt,ut,B.width,B.height,B.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,tt,xt,B.data)):e.texImage3D(i.TEXTURE_3D,0,ut,B.width,B.height,B.depth,0,tt,xt,B.data);else if(g.isFramebufferTexture){if(wt)if(gt)e.texStorage2D(i.TEXTURE_2D,yt,ut,B.width,B.height);else{let lt=B.width,Mt=B.height;for(let bt=0;bt<yt;bt++)e.texImage2D(i.TEXTURE_2D,bt,ut,lt,Mt,0,tt,xt,null),lt>>=1,Mt>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){let lt=i.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),B.parentNode!==lt){lt.appendChild(B),f.add(g),lt.onpaint=Mt=>{let bt=Mt.changedElements;for(let mt of f)bt.includes(mt.image)&&(mt.needsUpdate=!0)},lt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,B);else{let bt=i.RGBA,mt=i.RGBA,Ct=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,bt,mt,Ct,B)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(gt&&wt){let lt=ee(ht[0]);e.texStorage2D(i.TEXTURE_2D,yt,ut,lt.width,lt.height)}for(let lt=0,Mt=ht.length;lt<Mt;lt++)A=ht[lt],gt?z&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,tt,xt,A):e.texImage2D(i.TEXTURE_2D,lt,ut,tt,xt,A);g.generateMipmaps=!1}else if(gt){if(wt){let lt=ee(B);e.texStorage2D(i.TEXTURE_2D,yt,ut,lt.width,lt.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt,xt,B)}else e.texImage2D(i.TEXTURE_2D,0,ut,tt,xt,B);d(g)&&y(V),vt.__version=dt.version,g.onUpdate&&g.onUpdate(g)}L.__version=g.version}function nt(L,g,F){if(g.image.length!==6)return;let V=pt(L,g),j=g.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+F);let dt=n.get(j);if(j.version!==dt.__version||V===!0){e.activeTexture(i.TEXTURE0+F);let vt=he.getPrimaries(he.workingColorSpace),et=g.colorSpace===Pi?null:he.getPrimaries(g.colorSpace),B=g.colorSpace===Pi||vt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);let tt=g.isCompressedTexture||g.image[0].isCompressedTexture,xt=g.image[0]&&g.image[0].isDataTexture,ut=[];for(let mt=0;mt<6;mt++)!tt&&!xt?ut[mt]=m(g.image[mt],!0,s.maxCubemapSize):ut[mt]=xt?g.image[mt].image:g.image[mt],ut[mt]=ae(g,ut[mt]);let A=ut[0],ht=r.convert(g.format,g.colorSpace),gt=r.convert(g.type),wt=_(g.internalFormat,ht,gt,g.normalized,g.colorSpace),z=g.isVideoTexture!==!0,yt=dt.__version===void 0||V===!0,lt=j.dataReady,Mt=S(g,A);G(i.TEXTURE_CUBE_MAP,g);let bt;if(tt){z&&yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,wt,A.width,A.height);for(let mt=0;mt<6;mt++){bt=ut[mt].mipmaps;for(let Ct=0;Ct<bt.length;Ct++){let Nt=bt[Ct];g.format!==En?ht!==null?z?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ct,0,0,Nt.width,Nt.height,ht,Nt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ct,wt,Nt.width,Nt.height,0,Nt.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ct,0,0,Nt.width,Nt.height,ht,gt,Nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ct,wt,Nt.width,Nt.height,0,ht,gt,Nt.data)}}}else{if(bt=g.mipmaps,z&&yt){bt.length>0&&Mt++;let mt=ee(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,wt,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(xt){z?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,ut[mt].width,ut[mt].height,ht,gt,ut[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,wt,ut[mt].width,ut[mt].height,0,ht,gt,ut[mt].data);for(let Ct=0;Ct<bt.length;Ct++){let Me=bt[Ct].image[mt].image;z?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ct+1,0,0,Me.width,Me.height,ht,gt,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ct+1,wt,Me.width,Me.height,0,ht,gt,Me.data)}}else{z?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,ht,gt,ut[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,wt,ht,gt,ut[mt]);for(let Ct=0;Ct<bt.length;Ct++){let Nt=bt[Ct];z?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ct+1,0,0,ht,gt,Nt.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ct+1,wt,ht,gt,Nt.image[mt])}}}d(g)&&y(i.TEXTURE_CUBE_MAP),dt.__version=j.version,g.onUpdate&&g.onUpdate(g)}L.__version=g.version}function rt(L,g,F,V,j,dt){let vt=r.convert(F.format,F.colorSpace),et=r.convert(F.type),B=_(F.internalFormat,vt,et,F.normalized,F.colorSpace),tt=n.get(g),xt=n.get(F);if(xt.__renderTarget=g,!tt.__hasExternalTextures){let ut=Math.max(1,g.width>>dt),A=Math.max(1,g.height>>dt);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,dt,B,ut,A,g.depth,0,vt,et,null):e.texImage2D(j,dt,B,ut,A,0,vt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Zt(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,j,xt.__webglTexture,0,At(g)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,j,xt.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(L,g,F){if(i.bindRenderbuffer(i.RENDERBUFFER,L),g.depthBuffer){let V=g.depthTexture,j=V&&V.isDepthTexture?V.type:null,dt=w(g.stencilBuffer,j),vt=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Zt(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(g),dt,g.width,g.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(g),dt,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,dt,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,L)}else{let V=g.textures;for(let j=0;j<V.length;j++){let dt=V[j],vt=r.convert(dt.format,dt.colorSpace),et=r.convert(dt.type),B=_(dt.internalFormat,vt,et,dt.normalized,dt.colorSpace);Zt(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(g),B,g.width,g.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(g),B,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,B,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(L,g,F){let V=g.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(g.depthTexture);if(j.__renderTarget=g,(!j.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),V){if(j.__webglInit===void 0&&(j.__webglInit=!0,g.depthTexture.addEventListener("dispose",C)),j.__webglTexture===void 0){j.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),G(i.TEXTURE_CUBE_MAP,g.depthTexture);let tt=r.convert(g.depthTexture.format),xt=r.convert(g.depthTexture.type),ut;g.depthTexture.format===ci?ut=i.DEPTH_COMPONENT24:g.depthTexture.format===as&&(ut=i.DEPTH24_STENCIL8);for(let A=0;A<6;A++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,ut,g.width,g.height,0,tt,xt,null)}}else ct(g.depthTexture,0);let dt=j.__webglTexture,vt=At(g),et=V?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,B=g.depthTexture.format===as?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===ci)Zt(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,et,dt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,B,et,dt,0);else if(g.depthTexture.format===as)Zt(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,et,dt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,B,et,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(L){let g=n.get(L),F=L.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==L.depthTexture){let V=L.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),V){let j=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,V.removeEventListener("dispose",j)};V.addEventListener("dispose",j),g.__depthDisposeCallback=j}g.__boundDepthTexture=V}if(L.depthTexture&&!g.__autoAllocateDepthBuffer)if(F)for(let V=0;V<6;V++)Ft(g.__webglFramebuffer[V],L,V);else{let V=L.texture.mipmaps;V&&V.length>0?Ft(g.__webglFramebuffer[0],L,0):Ft(g.__webglFramebuffer,L,0)}else if(F){g.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[V]),g.__webglDepthbuffer[V]===void 0)g.__webglDepthbuffer[V]=i.createRenderbuffer(),_t(g.__webglDepthbuffer[V],L,!1);else{let j=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=g.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,dt)}}else{let V=L.texture.mipmaps;if(V&&V.length>0?e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),_t(g.__webglDepthbuffer,L,!1);else{let j=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,dt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(L,g,F){let V=n.get(L);g!==void 0&&rt(V.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Rt(L)}function Jt(L){let g=L.texture,F=n.get(L),V=n.get(g);L.addEventListener("dispose",v);let j=L.textures,dt=L.isWebGLCubeRenderTarget===!0,vt=j.length>1;if(vt||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=g.version,a.memory.textures++),dt){F.__webglFramebuffer=[];for(let et=0;et<6;et++)if(g.mipmaps&&g.mipmaps.length>0){F.__webglFramebuffer[et]=[];for(let B=0;B<g.mipmaps.length;B++)F.__webglFramebuffer[et][B]=i.createFramebuffer()}else F.__webglFramebuffer[et]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){F.__webglFramebuffer=[];for(let et=0;et<g.mipmaps.length;et++)F.__webglFramebuffer[et]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(vt)for(let et=0,B=j.length;et<B;et++){let tt=n.get(j[et]);tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Zt(L)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let et=0;et<j.length;et++){let B=j[et];F.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[et]);let tt=r.convert(B.format,B.colorSpace),xt=r.convert(B.type),ut=_(B.internalFormat,tt,xt,B.normalized,B.colorSpace,L.isXRRenderTarget===!0),A=At(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,A,ut,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,F.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),_t(F.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),G(i.TEXTURE_CUBE_MAP,g);for(let et=0;et<6;et++)if(g.mipmaps&&g.mipmaps.length>0)for(let B=0;B<g.mipmaps.length;B++)rt(F.__webglFramebuffer[et][B],L,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,B);else rt(F.__webglFramebuffer[et],L,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);d(g)&&y(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let et=0,B=j.length;et<B;et++){let tt=j[et],xt=n.get(tt),ut=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ut=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,xt.__webglTexture),G(ut,tt),rt(F.__webglFramebuffer,L,tt,i.COLOR_ATTACHMENT0+et,ut,0),d(tt)&&y(ut)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(et=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,V.__webglTexture),G(et,g),g.mipmaps&&g.mipmaps.length>0)for(let B=0;B<g.mipmaps.length;B++)rt(F.__webglFramebuffer[B],L,g,i.COLOR_ATTACHMENT0,et,B);else rt(F.__webglFramebuffer,L,g,i.COLOR_ATTACHMENT0,et,0);d(g)&&y(et),e.unbindTexture()}L.depthBuffer&&Rt(L)}function Pt(L){let g=L.textures;for(let F=0,V=g.length;F<V;F++){let j=g[F];if(d(j)){let dt=M(L),vt=n.get(j).__webglTexture;e.bindTexture(dt,vt),y(dt),e.unbindTexture()}}}let Wt=[],le=[];function Xt(L){if(L.samples>0){if(Zt(L)===!1){let g=L.textures,F=L.width,V=L.height,j=i.COLOR_BUFFER_BIT,dt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(L),et=g.length>1;if(et)for(let tt=0;tt<g.length;tt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer);let B=L.texture.mipmaps;B&&B.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let tt=0;tt<g.length;tt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[tt]);let xt=n.get(g[tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,F,V,0,0,F,V,j,i.NEAREST),l===!0&&(Wt.length=0,le.length=0,Wt.push(i.COLOR_ATTACHMENT0+tt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&(Wt.push(dt),le.push(dt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,le)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let tt=0;tt<g.length;tt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[tt]);let xt=n.get(g[tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.TEXTURE_2D,xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let g=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function At(L){return Math.min(s.maxSamples,L.samples)}function Zt(L){let g=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function W(L){let g=a.render.frame;u.get(L)!==g&&(u.set(L,g),L.update())}function ae(L,g){let F=L.colorSpace,V=L.format,j=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||F!==Gr&&F!==Pi&&(he.getTransfer(F)===we?(V!==En||j!==wn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",F)),g}function ee(L){return typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame!="undefined"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=H,this.getTextureUnits=U,this.setTextureUnits=D,this.setTexture2D=ct,this.setTexture2DArray=J,this.setTexture3D=at,this.setTextureCube=ft,this.rebindTextures=Et,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=Pt,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=Zt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Rv(i,t){function e(n,s=Pi){let r,a=he.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rh)return i.BYTE;if(n===ah)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===ch)return i.ALPHA;if(n===hh)return i.RGB;if(n===En)return i.RGBA;if(n===ci)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===rl)return i.RED;if(n===al)return i.RED_INTEGER;if(n===os)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===ll)return i.RGBA_INTEGER;if(n===va||n===_a||n===ya||n===Ma)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===ul||n===fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dl||n===pl||n===ml||n===gl||n===xl||n===ba||n===vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dl||n===pl)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gl)return r.COMPRESSED_R11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ba)return r.COMPRESSED_RG11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_l||n===yl||n===Ml||n===bl||n===Sl||n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===El)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Al)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ll)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dl||n===Ul||n===Nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Dl)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===Ol||n===Sa||n===Bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pv=`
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

}`,Oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:Cv,fragmentShader:Pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new sa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends Jn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,x=null,b=typeof XRWebGLBinding!="undefined",m=new Oh,d={},y=e.getContextAttributes(),M=null,_=null,w=[],S=[],C=new Ot,v=null,E=null,R=new en;R.viewport=new Ee;let I=new en;I.viewport=new Ee;let N=[R,I],H=new Yo,U=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let X=w[$];return X===void 0&&(X=new ur,w[$]=X),X.getTargetRaySpace()},this.getControllerGrip=function($){let X=w[$];return X===void 0&&(X=new ur,w[$]=X),X.getGripSpace()},this.getHand=function($){let X=w[$];return X===void 0&&(X=new ur,w[$]=X),X.getHandSpace()};function Y($){let X=S.indexOf($.inputSource);if(X===-1)return;let K=w[X];K!==void 0&&(K.update($.inputSource,$.frame,c||a),K.dispatchEvent({type:$.type,data:$.inputSource}))}function Q(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",ct);for(let $=0;$<w.length;$++){let X=S[$];X!==null&&(S[$]=null,w[$].disconnect(X))}U=null,D=null,m.reset();for(let $ in d)delete d[$];if(t.setRenderTarget(M),p=null,h=null,f=null,s=null,_=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(C.width,C.height,!1),E!==null){let $=E.camera;$.fov=E.fov,$.zoom=E.zoom,$.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",ct),y.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(C),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,nt=null,rt=null;y.depth&&(rt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=y.stencil?as:ci,nt=y.stencil?gr:ti);let _t={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(_t),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new rn(h.textureWidth,h.textureHeight,{format:En,type:wn,depthTexture:new Yi(h.textureWidth,h.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let K={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new rn(p.framebufferWidth,p.framebufferHeight,{format:En,type:wn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ct($){for(let X=0;X<$.removed.length;X++){let K=$.removed[X],nt=S.indexOf(K);nt>=0&&(S[nt]=null,w[nt].disconnect(K))}for(let X=0;X<$.added.length;X++){let K=$.added[X],nt=S.indexOf(K);if(nt===-1){for(let _t=0;_t<w.length;_t++)if(_t>=S.length){S.push(K),nt=_t;break}else if(S[_t]===null){S[_t]=K,nt=_t;break}if(nt===-1)break}let rt=w[nt];rt&&rt.connect(K)}}let J=new k,at=new k;function ft($,X,K){J.setFromMatrixPosition(X.matrixWorld),at.setFromMatrixPosition(K.matrixWorld);let nt=J.distanceTo(at),rt=X.projectionMatrix.elements,_t=K.projectionMatrix.elements,Ft=rt[14]/(rt[10]-1),Rt=rt[14]/(rt[10]+1),Et=(rt[9]+1)/rt[5],Jt=(rt[9]-1)/rt[5],Pt=(rt[8]-1)/rt[0],Wt=(_t[8]+1)/_t[0],le=Ft*Pt,Xt=Ft*Wt,At=nt/(-Pt+Wt),Zt=At*-Pt;if(X.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Zt),$.translateZ(At),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),rt[10]===-1)$.projectionMatrix.copy(X.projectionMatrix),$.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let W=Ft+At,ae=Rt+At,ee=le-Zt,L=Xt+(nt-Zt),g=Et*Rt/ae*W,F=Jt*Rt/ae*W;$.projectionMatrix.makePerspective(ee,L,g,F,W,ae),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Tt($,X){X===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(X.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let X=$.near,K=$.far;m.texture!==null&&(m.depthNear>0&&(X=m.depthNear),m.depthFar>0&&(K=m.depthFar)),H.near=I.near=R.near=X,H.far=I.far=R.far=K,(U!==H.near||D!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),U=H.near,D=H.far),H.layers.mask=$.layers.mask|6,R.layers.mask=H.layers.mask&-5,I.layers.mask=H.layers.mask&-3;let nt=$.parent,rt=H.cameras;Tt(H,nt);for(let _t=0;_t<rt.length;_t++)Tt(rt[_t],nt);rt.length===2?ft(H,R,I):H.projectionMatrix.copy(R.projectionMatrix),E===null&&$.isPerspectiveCamera&&(E={camera:$,fov:$.fov,zoom:$.zoom}),P($,H,nt)};function P($,X,K){K===null?$.matrix.copy(X.matrixWorld):($.matrix.copy(K.matrixWorld),$.matrix.invert(),$.matrix.multiply(X.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(X.projectionMatrix),$.projectionMatrixInverse.copy(X.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=lr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function($){return d[$]};let O=null;function G($,X){if(u=X.getViewerPose(c||a),x=X,u!==null){let K=u.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let nt=!1;K.length!==H.cameras.length&&(H.cameras.length=0,nt=!0);for(let Rt=0;Rt<K.length;Rt++){let Et=K[Rt],Jt=null;if(p!==null)Jt=p.getViewport(Et);else{let Wt=f.getViewSubImage(h,Et);Jt=Wt.viewport,Rt===0&&(t.setRenderTargetTextures(_,Wt.colorTexture,Wt.depthStencilTexture),t.setRenderTarget(_))}let Pt=N[Rt];Pt===void 0&&(Pt=new en,Pt.layers.enable(Rt),Pt.viewport=new Ee,N[Rt]=Pt),Pt.matrix.fromArray(Et.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Et.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Rt===0&&(H.matrix.copy(Pt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),nt===!0&&H.cameras.push(Pt)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let Rt=f.getDepthInformation(K[0]);Rt&&Rt.isValid&&Rt.texture&&m.init(Rt,s.renderState)}if(rt&&rt.includes("camera-access")&&b){t.state.unbindTexture(),f=n.getBinding();for(let Rt=0;Rt<K.length;Rt++){let Et=K[Rt].camera;if(Et){let Jt=d[Et];Jt||(Jt=new Qr,d[Et]=Jt);let Pt=f.getCameraImage(Et);Jt.sourceTexture=Pt}}}}for(let K=0;K<w.length;K++){let nt=S[K],rt=w[K];nt!==null&&rt!==void 0&&rt.update(nt,X,c||a)}O&&O($,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),x=null}let pt=new hd;pt.setAnimationLoop(G),this.setAnimationLoop=function($){O=$},this.dispose=function(){}}},Iv=new Kt,gd=new jt;gd.set(-1,0,0,0,1,0,0,0,1);function Lv(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,mh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,M,_){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),b(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,y,M):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===ln&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===ln&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=t.get(d),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gd),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=M*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ln&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function b(m,d){let y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Dv(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,w){let S=w.program;n.uniformBlockBinding(_,S)}function c(_,w){let S=s[_.id];S===void 0&&(m(_),S=u(_),s[_.id]=S,_.addEventListener("dispose",y));let C=w.program;n.updateUBOMapping(_,C);let v=t.render.frame;r[_.id]!==v&&(h(_),r[_.id]=v)}function u(_){let w=f();_.__bindingPointIndex=w;let S=i.createBuffer(),C=_.__size,v=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,C,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,S),S}function f(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return Yt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let w=s[_.id],S=_.uniforms,C=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let v=0,E=S.length;v<E;v++){let R=S[v];if(Array.isArray(R))for(let I=0,N=R.length;I<N;I++)p(R[I],v,I,C);else p(R,v,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,w,S,C){if(b(_,w,S,C)===!0){let v=_.__offset,E=_.value;if(Array.isArray(E)){let R=0;for(let I=0;I<E.length;I++){let N=E[I],H=d(N);x(N,_.__data,R),typeof N!="number"&&typeof N!="boolean"&&!N.isMatrix3&&!ArrayBuffer.isView(N)&&(R+=H.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(E,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,_.__data)}}function x(_,w,S){typeof _=="number"||typeof _=="boolean"?w[0]=_:_.isMatrix3?(w[0]=_.elements[0],w[1]=_.elements[1],w[2]=_.elements[2],w[3]=0,w[4]=_.elements[3],w[5]=_.elements[4],w[6]=_.elements[5],w[7]=0,w[8]=_.elements[6],w[9]=_.elements[7],w[10]=_.elements[8],w[11]=0):ArrayBuffer.isView(_)?w.set(new _.constructor(_.buffer,_.byteOffset,w.length)):_.toArray(w,S)}function b(_,w,S,C){let v=_.value,E=w+"_"+S;if(C[E]===void 0)return typeof v=="number"||typeof v=="boolean"?C[E]=v:ArrayBuffer.isView(v)?C[E]=v.slice():C[E]=v.clone(),!0;{let R=C[E];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return C[E]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function m(_){let w=_.uniforms,S=0,C=16;for(let E=0,R=w.length;E<R;E++){let I=Array.isArray(w[E])?w[E]:[w[E]];for(let N=0,H=I.length;N<H;N++){let U=I[N],D=Array.isArray(U.value)?U.value:[U.value];for(let Y=0,Q=D.length;Y<Q;Y++){let ct=D[Y],J=d(ct),at=S%C,ft=at%J.boundary,Tt=at+ft;S+=ft,Tt!==0&&C-Tt<J.storage&&(S+=C-Tt),U.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=S,S+=J.storage}}}let v=S%C;return v>0&&(S+=C-v),_.__size=S,_.__cache={},this}function d(_){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=48,w.storage=48):_.isMatrix4?(w.boundary=64,w.storage=64):_.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",_),w}function y(_){let w=_.target;w.removeEventListener("dispose",y);let S=a.indexOf(w.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function M(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:M}}var Uv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function Nv(){return pi===null&&(pi=new qi(Uv,16,16,os,Mn),pi.name="DFG_LUT",pi.minFilter=Ve,pi.magFilter=Ve,pi.wrapS=oi,pi.wrapT=oi,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var ql=class{constructor(t={}){let{canvas:e=Nf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=wn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let b=p,m=new Set([ll,ol,al]),d=new Set([wn,ti,mr,gr,il,sl]),y=new Uint32Array(4),M=new Int32Array(4),_=new k,w=null,S=null,C=[],v=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,N=null,H=null,U=null,D=null;this._outputColorSpace=dn;let Y=0,Q=0,ct=null,J=-1,at=null,ft=new Ee,Tt=new Ee,P=null,O=new Ut(0),G=0,pt=e.width,$=e.height,X=1,K=null,nt=null,rt=new Ee(0,0,pt,$),_t=new Ee(0,0,pt,$),Ft=!1,Rt=new fr,Et=!1,Jt=!1,Pt=new Kt,Wt=new k,le=new Ee,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function Zt(){return ct===null?X:1}let W=n;function ae(T,Z){return e.getContext(T,Z)}let ee,L,g,F,V,j,dt,vt,et,B,tt,xt,ut,A,ht,gt,wt,z,yt,lt,Mt,bt,mt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Me,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",cn,!1),W===null){let Z="webgl2";if(W=ae(Z,T),W===null)throw ae(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(T){throw e.removeEventListener("webglcontextlost",Me,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",cn,!1),Yt("WebGLRenderer: "+T.message),T}function Ct(){ee=new V1(W),ee.init(),Mt=new Rv(W,ee),L=new L1(W,ee,t,Mt),g=new Tv(W,ee),L.reversedDepthBuffer&&h&&g.buffers.depth.setReversed(!0),H=W.createFramebuffer(),U=W.createFramebuffer(),D=W.createFramebuffer(),F=new X1(W),V=new fv,j=new Av(W,ee,g,V,L,Mt,F),dt=new H1(R),vt=new $0(W),bt=new P1(W,vt),et=new G1(W,vt,F,bt),B=new $1(W,et,vt,bt,F),z=new q1(W,L,j),ht=new D1(V),tt=new uv(R,dt,ee,L,bt,ht),xt=new Lv(R,V),ut=new pv,A=new yv(ee),wt=new C1(R,dt,g,B,x,l),gt=new Ev(R,B,L),mt=new Dv(W,F,L,g),yt=new I1(W,ee,F),lt=new W1(W,ee,F),F.programs=tt.programs,R.capabilities=L,R.extensions=ee,R.properties=V,R.renderLists=ut,R.shadowMap=gt,R.state=g,R.info=F}b!==wn&&(E=new Z1(b,e.width,e.height,o,s,r));let Nt=new Bh(R,W);this.xr=Nt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let T=ee.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ee.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(pt,$,!1))},this.getSize=function(T){return T.set(pt,$)},this.setSize=function(T,Z,ot=!0){if(Nt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=T,$=Z,e.width=Math.floor(T*X),e.height=Math.floor(Z*X),ot===!0&&(e.style.width=T+"px",e.style.height=Z+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,T,Z)},this.getDrawingBufferSize=function(T){return T.set(pt*X,$*X).floor()},this.setDrawingBufferSize=function(T,Z,ot){pt=T,$=Z,X=ot,e.width=Math.floor(T*ot),e.height=Math.floor(Z*ot),this.setViewport(0,0,T,Z)},this.setEffects=function(T){if(b===wn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let Z=0;Z<T.length;Z++)if(T[Z].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ft)},this.getViewport=function(T){return T.copy(rt)},this.setViewport=function(T,Z,ot,it){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,Z,ot,it),g.viewport(ft.copy(rt).multiplyScalar(X).round())},this.getScissor=function(T){return T.copy(_t)},this.setScissor=function(T,Z,ot,it){T.isVector4?_t.set(T.x,T.y,T.z,T.w):_t.set(T,Z,ot,it),g.scissor(Tt.copy(_t).multiplyScalar(X).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(T){g.setScissorTest(Ft=T)},this.setOpaqueSort=function(T){K=T},this.setTransparentSort=function(T){nt=T},this.getClearColor=function(T){return T.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(T=!0,Z=!0,ot=!0){let it=0;if(T){let st=!1;if(ct!==null){let Dt=ct.texture.format;st=m.has(Dt)}if(st){let Dt=ct.texture.type,kt=d.has(Dt),Lt=wt.getClearColor(),zt=wt.getClearAlpha(),Gt=Lt.r,ne=Lt.g,ce=Lt.b;kt?(y[0]=Gt,y[1]=ne,y[2]=ce,y[3]=zt,W.clearBufferuiv(W.COLOR,0,y)):(M[0]=Gt,M[1]=ne,M[2]=ce,M[3]=zt,W.clearBufferiv(W.COLOR,0,M))}else it|=W.COLOR_BUFFER_BIT}Z&&(it|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(it|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),it!==0&&W.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Me,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",cn,!1),wt.dispose(),ut.dispose(),A.dispose(),V.dispose(),dt.dispose(),B.dispose(),bt.dispose(),mt.dispose(),tt.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",du),Nt.removeEventListener("sessionend",pu),gs.stop()};function Me(T){T.preventDefault(),fh("WebGLRenderer: Context Lost."),I=!0}function te(){fh("WebGLRenderer: Context Restored."),I=!1;let T=F.autoReset,Z=gt.enabled,ot=gt.autoUpdate,it=gt.needsUpdate,st=gt.type;Ct(),F.autoReset=T,gt.enabled=Z,gt.autoUpdate=ot,gt.needsUpdate=it,gt.type=st}function cn(T){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Be(T){let Z=T.target;Z.removeEventListener("dispose",Be),Ni(Z)}function Ni(T){ke(T),V.remove(T)}function ke(T){let Z=V.get(T).programs;Z!==void 0&&(Z.forEach(function(ot){tt.releaseProgram(ot)}),T.isShaderMaterial&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,Z,ot,it,st,Dt){Z===null&&(Z=Xt);let kt=st.isMesh&&st.matrixWorld.determinantAffine()<0,Lt=qp(T,Z,ot,it,st);g.setMaterial(it,kt);let zt=ot.index,Gt=1;if(it.wireframe===!0){if(zt=et.getWireframeAttribute(ot),zt===void 0)return;Gt=2}let ne=ot.drawRange,ce=ot.attributes.position,Ht=ne.start*Gt,Se=(ne.start+ne.count)*Gt;Dt!==null&&(Ht=Math.max(Ht,Dt.start*Gt),Se=Math.min(Se,(Dt.start+Dt.count)*Gt)),zt!==null?(Ht=Math.max(Ht,0),Se=Math.min(Se,zt.count)):ce!=null&&(Ht=Math.max(Ht,0),Se=Math.min(Se,ce.count));let Xe=Se-Ht;if(Xe<0||Xe===1/0)return;bt.setup(st,it,Lt,ot,zt);let Ne,De=yt;if(zt!==null&&(Ne=vt.get(zt),De=lt,De.setIndex(Ne)),st.isMesh)it.wireframe===!0?(g.setLineWidth(it.wireframeLinewidth*Zt()),De.setMode(W.LINES)):De.setMode(W.TRIANGLES);else if(st.isLine){let hn=it.linewidth;hn===void 0&&(hn=1),g.setLineWidth(hn*Zt()),st.isLineSegments?De.setMode(W.LINES):st.isLineLoop?De.setMode(W.LINE_LOOP):De.setMode(W.LINE_STRIP)}else st.isPoints?De.setMode(W.POINTS):st.isSprite&&De.setMode(W.TRIANGLES);if(st.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))De.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let hn=st._multiDrawStarts,Bt=st._multiDrawCounts,vn=st._multiDrawCount,me=zt?vt.get(zt).bytesPerElement:1,In=V.get(it).currentProgram.getUniforms();for(let ri=0;ri<vn;ri++)In.setValue(W,"_gl_DrawID",ri),De.render(hn[ri]/me,Bt[ri])}else if(st.isInstancedMesh)De.renderInstances(Ht,Xe,st.count);else if(ot.isInstancedBufferGeometry){let hn=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Bt=Math.min(ot.instanceCount,hn);De.renderInstances(Ht,Xe,Bt)}else De.render(Ht,Xe)};function zs(T,Z,ot,it){N!==null&&T.isNodeMaterial&&N.setObject(it,T),Et===!0&&ht.setState(T,ot,!1),T.transparent===!0&&T.side===ui&&T.forceSinglePass===!1?(T.side=ln,T.needsUpdate=!0,Ha(T,Z,it),T.side=is,T.needsUpdate=!0,Ha(T,Z,it),T.side=ui):Ha(T,Z,it)}this.compile=function(T,Z,ot=null){ot===null&&(ot=T),N!==null&&N.renderStart(T,Z,ot),S=A.get(ot),S.init(Z),v.push(S),ot.traverseVisible(function(st){st.isLight&&st.layers.test(Z.layers)&&(S.pushLight(st),st.castShadow&&S.pushShadow(st))}),T!==ot&&T.traverseVisible(function(st){st.isLight&&st.layers.test(Z.layers)&&(S.pushLight(st),st.castShadow&&S.pushShadow(st))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),Jt=this.localClippingEnabled,Et=ht.init(this.clippingPlanes,Jt),Et===!0&&ht.setGlobalState(this.clippingPlanes,Z),N!==null&&gt.render(S.state.shadowsArray,ot,Z);let it=new Set;return T.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let Dt=st.material;if(Dt)if(Array.isArray(Dt))for(let kt=0;kt<Dt.length;kt++){let Lt=Dt[kt];zs(Lt,ot,Z,st),it.add(Lt)}else zs(Dt,ot,Z,st),it.add(Dt)}),S=v.pop(),N!==null&&N.renderEnd(),it},this.compileAsync=function(T,Z,ot=null){let it=this.compile(T,Z,ot);return new Promise(st=>{function Dt(){if(it.forEach(function(kt){let zt=V.get(kt).currentProgram;(zt===void 0||zt.isReady())&&it.delete(kt)}),it.size===0){st(T);return}setTimeout(Dt,10)}ee.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let fc=null;function Wp(T){fc&&fc(T)}function du(){gs.stop()}function pu(){gs.start()}let gs=new hd;gs.setAnimationLoop(Wp),typeof self!="undefined"&&gs.setContext(self),this.setAnimationLoop=function(T){fc=T,Nt.setAnimationLoop(T),T===null?gs.stop():gs.start()},Nt.addEventListener("sessionstart",du),Nt.addEventListener("sessionend",pu),this.render=function(T,Z){if(Z!==void 0&&Z.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(T,Z);let ot=Nt.enabled===!0&&Nt.isPresenting===!0,it=E!==null&&(ct===null||ot)&&E.begin(R,ct);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(Z),Z=Nt.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,Z,ct),S=A.get(T,v.length),S.init(Z),S.state.textureUnits=j.getTextureUnits(),v.push(S),Pt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Rt.setFromProjectionMatrix(Pt,Yn,Z.reversedDepth),Jt=this.localClippingEnabled,Et=ht.init(this.clippingPlanes,Jt),w=ut.get(T,C.length),w.init(),C.push(w),Nt.enabled===!0&&Nt.isPresenting===!0){let kt=R.xr.getDepthSensingMesh();kt!==null&&dc(kt,Z,-1/0,R.sortObjects)}dc(T,Z,0,R.sortObjects),w.finish(),N!==null&&N.updateLights(S.state.lightsArray),R.sortObjects===!0&&w.sort(K,nt),At=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,At&&wt.addToRenderList(w,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Et===!0&&ht.beginShadows();let st=S.state.shadowsArray;if(gt.render(st,T,Z),Et===!0&&ht.endShadows(),(it&&E.hasRenderPass())===!1){let kt=w.opaque,Lt=w.transmissive;if(S.setupLights(),Z.isArrayCamera){let zt=Z.cameras;if(Lt.length>0)for(let Gt=0,ne=zt.length;Gt<ne;Gt++){let ce=zt[Gt];gu(kt,Lt,T,ce)}At&&wt.render(T);for(let Gt=0,ne=zt.length;Gt<ne;Gt++){let ce=zt[Gt];mu(w,T,ce,ce.viewport)}}else Lt.length>0&&gu(kt,Lt,T,Z),At&&wt.render(T),mu(w,T,Z)}ct!==null&&Q===0&&(j.updateMultisampleRenderTarget(ct),j.updateRenderTargetMipmap(ct)),it&&E.end(R),T.isScene===!0&&T.onAfterRender(R,T,Z),bt.resetDefaultState(),J=-1,at=null,v.pop(),v.length>0?(S=v[v.length-1],j.setTextureUnits(S.state.textureUnits),Et===!0&&ht.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,C.pop(),C.length>0?w=C[C.length-1]:w=null,N!==null&&N.renderEnd()};function dc(T,Z,ot,it){if(T.visible===!1)return;if(T.layers.test(Z.layers)){if(T.isGroup)ot=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(Z);else if(T.isLightProbeGrid)S.pushLightProbeGrid(T);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(Rt)){it&&le.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Pt);let kt=B.update(T),Lt=T.material;Lt.visible&&w.push(T,kt,Lt,ot,le.z,null,Z)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(Rt))){let kt=B.update(T),Lt=T.material;if(it&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),le.copy(T.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),le.copy(kt.boundingSphere.center)),le.applyMatrix4(T.matrixWorld).applyMatrix4(Pt)),Array.isArray(Lt)){let zt=kt.groups;for(let Gt=0,ne=zt.length;Gt<ne;Gt++){let ce=zt[Gt],Ht=Lt[ce.materialIndex];Ht&&Ht.visible&&w.push(T,kt,Ht,ot,le.z,ce,Z)}}else Lt.visible&&w.push(T,kt,Lt,ot,le.z,null,Z)}}let Dt=T.children;for(let kt=0,Lt=Dt.length;kt<Lt;kt++)dc(Dt[kt],Z,ot,it)}function mu(T,Z,ot,it){let{opaque:st,transmissive:Dt,transparent:kt}=T;S.setupLightsView(ot),Et===!0&&ht.setGlobalState(R.clippingPlanes,ot),it&&g.viewport(ft.copy(it)),st.length>0&&za(st,Z,ot),Dt.length>0&&za(Dt,Z,ot),kt.length>0&&za(kt,Z,ot),g.buffers.depth.setTest(!0),g.buffers.depth.setMask(!0),g.buffers.color.setMask(!0),g.setPolygonOffset(!1)}function gu(T,Z,ot,it){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[it.id]===void 0){let Ht=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[it.id]=new rn(1,1,{generateMipmaps:!0,type:Ht?Mn:wn,minFilter:di,samples:Math.max(4,L.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let Dt=S.state.transmissionRenderTarget[it.id],kt=it.viewport||ft;Dt.setSize(kt.z*R.transmissionResolutionScale,kt.w*R.transmissionResolutionScale);let Lt=R.getRenderTarget(),zt=R.getActiveCubeFace(),Gt=R.getActiveMipmapLevel();R.setRenderTarget(Dt),R.getClearColor(O),G=R.getClearAlpha(),G<1&&R.setClearColor(16777215,.5),R.clear(),At&&wt.render(ot);let ne=R.toneMapping;R.toneMapping=Qn;let ce=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),S.setupLightsView(it),Et===!0&&ht.setGlobalState(R.clippingPlanes,it),za(T,ot,it),j.updateMultisampleRenderTarget(Dt),j.updateRenderTargetMipmap(Dt),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Se=0,Xe=Z.length;Se<Xe;Se++){let Ne=Z[Se],{object:De,geometry:hn,material:Bt,group:vn}=Ne;if(Bt.side===ui&&De.layers.test(it.layers)){let me=Bt.side;Bt.side=ln,Bt.needsUpdate=!0,xu(De,ot,it,hn,Bt,vn),Bt.side=me,Bt.needsUpdate=!0,Ht=!0}}Ht===!0&&(j.updateMultisampleRenderTarget(Dt),j.updateRenderTargetMipmap(Dt))}R.setRenderTarget(Lt,zt,Gt),R.setClearColor(O,G),ce!==void 0&&(it.viewport=ce),R.toneMapping=ne}function za(T,Z,ot){let it=Z.isScene===!0?Z.overrideMaterial:null;for(let st=0,Dt=T.length;st<Dt;st++){let kt=T[st],{object:Lt,geometry:zt,group:Gt}=kt,ne=kt.material;ne.allowOverride===!0&&it!==null&&(ne=it),Lt.layers.test(ot.layers)&&xu(Lt,Z,ot,zt,ne,Gt)}}function xu(T,Z,ot,it,st,Dt){N!==null&&st.isNodeMaterial&&N.setObject(T,st),T.onBeforeRender(R,Z,ot,it,st,Dt),T.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),st.onBeforeRender(R,Z,ot,it,T,Dt),st.transparent===!0&&st.side===ui&&st.forceSinglePass===!1?(st.side=ln,st.needsUpdate=!0,R.renderBufferDirect(ot,Z,it,st,T,Dt),st.side=is,st.needsUpdate=!0,R.renderBufferDirect(ot,Z,it,st,T,Dt),st.side=ui):R.renderBufferDirect(ot,Z,it,st,T,Dt),T.onAfterRender(R,Z,ot,it,st,Dt)}function Ha(T,Z,ot){Z.isScene!==!0&&(Z=Xt);let it=V.get(T),st=S.state.lights,Dt=S.state.shadowsArray,kt=st.state.version,Lt=tt.getParameters(T,st.state,Dt,Z,ot,S.state.lightProbeGridArray),zt=tt.getProgramCacheKey(Lt),Gt=it.programs;it.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?Z.environment:null,it.fog=Z.fog;let ne=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;it.envMap=dt.get(T.envMap||it.environment,ne),it.envMapRotation=it.environment!==null&&T.envMap===null?Z.environmentRotation:T.envMapRotation,Gt===void 0&&(T.addEventListener("dispose",Be),Gt=new Map,it.programs=Gt);let ce=Gt.get(zt);if(ce!==void 0){if(it.currentProgram===ce&&it.lightsStateVersion===kt)return _u(T,Lt),ce}else Lt.uniforms=tt.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,ot,Lt),T.onBeforeCompile(Lt,R),ce=tt.acquireProgram(Lt,zt),Gt.set(zt,ce),it.uniforms=Lt.uniforms;let Ht=it.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ht.clippingPlanes=ht.uniform),_u(T,Lt),it.needsLights=Yp(T),it.lightsStateVersion=kt,it.needsLights&&(Ht.ambientLightColor.value=st.state.ambient,Ht.lightProbe.value=st.state.probe,Ht.sunLights.value=st.state.sun,Ht.sunLightShadows.value=st.state.sunShadow,Ht.directionalLights.value=st.state.directional,Ht.directionalLightShadows.value=st.state.directionalShadow,Ht.spotLights.value=st.state.spot,Ht.spotLightShadows.value=st.state.spotShadow,Ht.rectAreaLights.value=st.state.rectArea,Ht.ltc_1.value=st.state.rectAreaLTC1,Ht.ltc_2.value=st.state.rectAreaLTC2,Ht.pointLights.value=st.state.point,Ht.pointLightShadows.value=st.state.pointShadow,Ht.hemisphereLights.value=st.state.hemi,Ht.sunShadowMatrix.value=st.state.sunShadowMatrix,Ht.sunShadowCascade.value=st.state.sunShadowCascade,Ht.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Ht.spotLightMatrix.value=st.state.spotLightMatrix,Ht.spotLightMap.value=st.state.spotLightMap,Ht.pointShadowMatrix.value=st.state.pointShadowMatrix),it.lightProbeGrid=S.state.lightProbeGridArray.length>0,it.currentProgram=ce,it.uniformsList=null,ce}function vu(T){if(T.uniformsList===null){let Z=T.currentProgram.getUniforms();T.uniformsList=yr.seqWithValue(Z.seq,T.uniforms)}return T.uniformsList}function _u(T,Z){let ot=V.get(T);ot.outputColorSpace=Z.outputColorSpace,ot.batching=Z.batching,ot.batchingColor=Z.batchingColor,ot.instancing=Z.instancing,ot.instancingColor=Z.instancingColor,ot.instancingMorph=Z.instancingMorph,ot.skinning=Z.skinning,ot.morphTargets=Z.morphTargets,ot.morphNormals=Z.morphNormals,ot.morphColors=Z.morphColors,ot.morphTargetsCount=Z.morphTargetsCount,ot.numClippingPlanes=Z.numClippingPlanes,ot.numIntersection=Z.numClipIntersection,ot.vertexAlphas=Z.vertexAlphas,ot.vertexTangents=Z.vertexTangents,ot.toneMapping=Z.toneMapping}function Xp(T,Z){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;_.setFromMatrixPosition(Z.matrixWorld);for(let ot=0,it=T.length;ot<it;ot++){let st=T[ot];if(st.texture!==null&&st.boundingBox.containsPoint(_))return st}return null}function qp(T,Z,ot,it,st){Z.isScene!==!0&&(Z=Xt),j.resetTextureUnits();let Dt=Z.fog,kt=it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial?Z.environment:null,Lt=ct===null?R.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:he.workingColorSpace,zt=it.isMeshStandardMaterial||it.isMeshLambertMaterial&&!it.envMap||it.isMeshPhongMaterial&&!it.envMap,Gt=dt.get(it.envMap||kt,zt),ne=it.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ce=!!ot.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Ht=!!ot.morphAttributes.position,Se=!!ot.morphAttributes.normal,Xe=!!ot.morphAttributes.color,Ne=Qn;it.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ne=R.toneMapping);let De=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,hn=De!==void 0?De.length:0,Bt=V.get(it),vn=S.state.lights;if(Et===!0&&(Jt===!0||T!==at)){let Ue=T===at&&it.id===J;ht.setState(it,T,Ue)}let me=!1;it.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==vn.state.version||Bt.outputColorSpace!==Lt||st.isBatchedMesh&&Bt.batching===!1||!st.isBatchedMesh&&Bt.batching===!0||st.isBatchedMesh&&Bt.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&Bt.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&Bt.instancing===!1||!st.isInstancedMesh&&Bt.instancing===!0||st.isSkinnedMesh&&Bt.skinning===!1||!st.isSkinnedMesh&&Bt.skinning===!0||st.isInstancedMesh&&Bt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&Bt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&Bt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&Bt.instancingMorph===!1&&st.morphTexture!==null||Bt.envMap!==Gt||it.fog===!0&&Bt.fog!==Dt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ht.numPlanes||Bt.numIntersection!==ht.numIntersection)||Bt.vertexAlphas!==ne||Bt.vertexTangents!==ce||Bt.morphTargets!==Ht||Bt.morphNormals!==Se||Bt.morphColors!==Xe||Bt.toneMapping!==Ne||Bt.morphTargetsCount!==hn||!!Bt.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(me=!0):(me=!0,Bt.__version=it.version);let In=Bt.currentProgram;me===!0&&(In=Ha(it,Z,st),N&&it.isNodeMaterial&&N.onUpdateProgram(it,In,Bt));let ri=!1,Fi=!1,Hs=!1,Ie=In.getUniforms(),He=Bt.uniforms;if(g.useProgram(In.program)&&(ri=!0,Fi=!0,Hs=!0),it.id!==J&&(J=it.id,Fi=!0),Bt.needsLights){let Ue=Xp(S.state.lightProbeGridArray,st);Bt.lightProbeGrid!==Ue&&(Bt.lightProbeGrid=Ue,Fi=!0)}if(ri||at!==T){g.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ie.setValue(W,"projectionMatrix",T.projectionMatrix),Ie.setValue(W,"viewMatrix",T.matrixWorldInverse);let Bi=Ie.map.cameraPosition;Bi!==void 0&&Bi.setValue(W,Wt.setFromMatrixPosition(T.matrixWorld)),L.logarithmicDepthBuffer&&Ie.setValue(W,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Ie.setValue(W,"isOrthographic",T.isOrthographicCamera===!0),at!==T&&(at=T,Fi=!0,Hs=!0)}if(Bt.needsLights&&(vn.state.sunShadowMap.length>0&&Ie.setValue(W,"sunShadowMap",vn.state.sunShadowMap,j),vn.state.directionalShadowMap.length>0&&Ie.setValue(W,"directionalShadowMap",vn.state.directionalShadowMap,j),vn.state.spotShadowMap.length>0&&Ie.setValue(W,"spotShadowMap",vn.state.spotShadowMap,j),vn.state.pointShadowMap.length>0&&Ie.setValue(W,"pointShadowMap",vn.state.pointShadowMap,j)),st.isSkinnedMesh){Ie.setOptional(W,st,"bindMatrix"),Ie.setOptional(W,st,"bindMatrixInverse");let Ue=st.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),Ie.setValue(W,"boneTexture",Ue.boneTexture,j))}st.isBatchedMesh&&(Ie.setOptional(W,st,"batchingTexture"),Ie.setValue(W,"batchingTexture",st._matricesTexture,j),Ie.setOptional(W,st,"batchingIdTexture"),Ie.setValue(W,"batchingIdTexture",st._indirectTexture,j),Ie.setOptional(W,st,"batchingColorTexture"),st._colorsTexture!==null&&Ie.setValue(W,"batchingColorTexture",st._colorsTexture,j));let Oi=ot.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&z.update(st,ot,In),(Fi||Bt.receiveShadow!==st.receiveShadow)&&(Bt.receiveShadow=st.receiveShadow,Ie.setValue(W,"receiveShadow",st.receiveShadow)),(it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial)&&it.envMap===null&&Z.environment!==null&&(He.envMapIntensity.value=Z.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=Nv()),Fi){if(Ie.setValue(W,"toneMappingExposure",R.toneMappingExposure),Bt.needsLights&&$p(He,Hs),Dt&&it.fog===!0&&xt.refreshFogUniforms(He,Dt),xt.refreshMaterialUniforms(He,it,X,$,S.state.transmissionRenderTarget[T.id]),Bt.needsLights&&Bt.lightProbeGrid){let Ue=Bt.lightProbeGrid;He.probesSH.value=Ue.texture,He.probesMin.value.copy(Ue.boundingBox.min),He.probesMax.value.copy(Ue.boundingBox.max),He.probesResolution.value.copy(Ue.resolution)}yr.upload(W,vu(Bt),He,j)}if(it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(yr.upload(W,vu(Bt),He,j),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Ie.setValue(W,"center",st.center),Ie.setValue(W,"modelViewMatrix",st.modelViewMatrix),Ie.setValue(W,"normalMatrix",st.normalMatrix),Ie.setValue(W,"modelMatrix",st.matrixWorld),it.uniformsGroups!==void 0){let Ue=it.uniformsGroups;for(let Bi=0,Vs=Ue.length;Bi<Vs;Bi++){let Mu=Ue[Bi];mt.update(Mu,In),mt.bind(Mu,In)}}return In}function $p(T,Z){T.ambientLightColor.needsUpdate=Z,T.lightProbe.needsUpdate=Z,T.sunLights.needsUpdate=Z,T.sunLightShadows.needsUpdate=Z,T.directionalLights.needsUpdate=Z,T.directionalLightShadows.needsUpdate=Z,T.pointLights.needsUpdate=Z,T.pointLightShadows.needsUpdate=Z,T.spotLights.needsUpdate=Z,T.spotLightShadows.needsUpdate=Z,T.rectAreaLights.needsUpdate=Z,T.hemisphereLights.needsUpdate=Z}function Yp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(T,Z,ot){let it=V.get(T);it.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),V.get(T.texture).__webglTexture=Z,V.get(T.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:ot,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,Z){let ot=V.get(T);ot.__webglFramebuffer=Z,ot.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(T,Z=0,ot=0){ct=T,Y=Z,Q=ot;let it=null,st=!1,Dt=!1;if(T){let Lt=V.get(T);if(Lt.__useDefaultFramebuffer!==void 0){g.bindFramebuffer(W.FRAMEBUFFER,Lt.__webglFramebuffer),ft.copy(T.viewport),Tt.copy(T.scissor),P=T.scissorTest,g.viewport(ft),g.scissor(Tt),g.setScissorTest(P),J=-1;return}else if(Lt.__webglFramebuffer===void 0)j.setupRenderTarget(T);else if(Lt.__hasExternalTextures)j.rebindTextures(T,V.get(T.texture).__webglTexture,V.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ne=T.depthTexture;if(Lt.__boundDepthTexture!==ne){if(ne!==null&&V.has(ne)&&(T.width!==ne.image.width||T.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(T)}}let zt=T.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Dt=!0);let Gt=V.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Gt[Z])?it=Gt[Z][ot]:it=Gt[Z],st=!0):T.samples>0&&j.useMultisampledRTT(T)===!1?it=V.get(T).__webglMultisampledFramebuffer:Array.isArray(Gt)?it=Gt[ot]:it=Gt,ft.copy(T.viewport),Tt.copy(T.scissor),P=T.scissorTest}else ft.copy(rt).multiplyScalar(X).floor(),Tt.copy(_t).multiplyScalar(X).floor(),P=Ft;if(ot!==0&&(it=H),g.bindFramebuffer(W.FRAMEBUFFER,it)&&g.drawBuffers(T,it),g.viewport(ft),g.scissor(Tt),g.setScissorTest(P),st){let Lt=V.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Lt.__webglTexture,ot)}else if(Dt){let Lt=Z;for(let zt=0;zt<T.textures.length;zt++){let Gt=V.get(T.textures[zt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+zt,Gt.__webglTexture,ot,Lt)}}else if(T!==null&&ot!==0){let Lt=V.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Lt.__webglTexture,ot)}J=-1};function yu(T){let Z=V.get(T);return(Z.__readFormat!==T.format||Z.__readType!==T.type)&&(Z.__readFormat=T.format,Z.__readType=T.type,Z.__formatReadable=L.textureFormatReadable(T.format),Z.__typeReadable=L.textureTypeReadable(T.type)),Z}this.readRenderTargetPixels=function(T,Z,ot,it,st,Dt,kt,Lt=0){if(!(T&&T.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=V.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&kt!==void 0&&(zt=zt[kt]),zt){g.bindFramebuffer(W.FRAMEBUFFER,zt);try{let Gt=T.textures[Lt],ne=Gt.format,ce=Gt.type;T.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Lt);let Ht=yu(Gt);if(Ht.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=T.width-it&&ot>=0&&ot<=T.height-st&&W.readPixels(Z,ot,it,st,Mt.convert(ne),Mt.convert(ce),Dt)}finally{let Gt=ct!==null?V.get(ct).__webglFramebuffer:null;g.bindFramebuffer(W.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(T,Z,ot,it,st,Dt,kt,Lt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=V.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&kt!==void 0&&(zt=zt[kt]),zt)if(Z>=0&&Z<=T.width-it&&ot>=0&&ot<=T.height-st){g.bindFramebuffer(W.FRAMEBUFFER,zt);let Gt=T.textures[Lt],ne=Gt.format,ce=Gt.type;T.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Lt);let Ht=yu(Gt);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Se),W.bufferData(W.PIXEL_PACK_BUFFER,Dt.byteLength,W.STREAM_READ),W.readPixels(Z,ot,it,st,Mt.convert(ne),Mt.convert(ce),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let Xe=ct!==null?V.get(ct).__webglFramebuffer:null;g.bindFramebuffer(W.FRAMEBUFFER,Xe);let Ne=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Of(W,Ne,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Se),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Dt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Se),W.deleteSync(Ne),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,Z=null,ot=0){let it=Math.pow(2,-ot),st=Math.floor(T.image.width*it),Dt=Math.floor(T.image.height*it),kt=Z!==null?Z.x:0,Lt=Z!==null?Z.y:0;j.setTexture2D(T,0),W.copyTexSubImage2D(W.TEXTURE_2D,ot,0,0,kt,Lt,st,Dt),g.unbindTexture()},this.copyTextureToTexture=function(T,Z,ot=null,it=null,st=0,Dt=0){let kt,Lt,zt,Gt,ne,ce,Ht,Se,Xe,Ne=T.isCompressedTexture?T.mipmaps[Dt]:T.image;if(ot!==null)kt=ot.max.x-ot.min.x,Lt=ot.max.y-ot.min.y,zt=ot.isBox3?ot.max.z-ot.min.z:1,Gt=ot.min.x,ne=ot.min.y,ce=ot.isBox3?ot.min.z:0;else{let He=Math.pow(2,-st);kt=Math.floor(Ne.width*He),Lt=Math.floor(Ne.height*He),T.isDataArrayTexture?zt=Ne.depth:T.isData3DTexture?zt=Math.floor(Ne.depth*He):zt=1,Gt=0,ne=0,ce=0}it!==null?(Ht=it.x,Se=it.y,Xe=it.z):(Ht=0,Se=0,Xe=0);let De=Mt.convert(Z.format),hn=Mt.convert(Z.type),Bt;Z.isData3DTexture?(j.setTexture3D(Z,0),Bt=W.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(j.setTexture2DArray(Z,0),Bt=W.TEXTURE_2D_ARRAY):(j.setTexture2D(Z,0),Bt=W.TEXTURE_2D),g.activeTexture(W.TEXTURE0),g.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Z.flipY),g.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),g.pixelStorei(W.UNPACK_ALIGNMENT,Z.unpackAlignment);let vn=g.getParameter(W.UNPACK_ROW_LENGTH),me=g.getParameter(W.UNPACK_IMAGE_HEIGHT),In=g.getParameter(W.UNPACK_SKIP_PIXELS),ri=g.getParameter(W.UNPACK_SKIP_ROWS),Fi=g.getParameter(W.UNPACK_SKIP_IMAGES);g.pixelStorei(W.UNPACK_ROW_LENGTH,Ne.width),g.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ne.height),g.pixelStorei(W.UNPACK_SKIP_PIXELS,Gt),g.pixelStorei(W.UNPACK_SKIP_ROWS,ne),g.pixelStorei(W.UNPACK_SKIP_IMAGES,ce);let Hs=T.isDataArrayTexture||T.isData3DTexture,Ie=Z.isDataArrayTexture||Z.isData3DTexture;if(T.isDepthTexture){let He=V.get(T),Oi=V.get(Z),Ue=V.get(He.__renderTarget),Bi=V.get(Oi.__renderTarget);g.bindFramebuffer(W.READ_FRAMEBUFFER,Ue.__webglFramebuffer),g.bindFramebuffer(W.DRAW_FRAMEBUFFER,Bi.__webglFramebuffer);for(let Vs=0;Vs<zt;Vs++)Hs&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,V.get(T).__webglTexture,st,ce+Vs),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,V.get(Z).__webglTexture,Dt,Xe+Vs)),W.blitFramebuffer(Gt,ne,kt,Lt,Ht,Se,kt,Lt,W.DEPTH_BUFFER_BIT,W.NEAREST);g.bindFramebuffer(W.READ_FRAMEBUFFER,null),g.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(st!==0||T.isRenderTargetTexture||V.has(T)){let He=V.get(T),Oi=V.get(Z);g.bindFramebuffer(W.READ_FRAMEBUFFER,U),g.bindFramebuffer(W.DRAW_FRAMEBUFFER,D);for(let Ue=0;Ue<zt;Ue++)Hs?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,He.__webglTexture,st,ce+Ue):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,He.__webglTexture,st),Ie?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Oi.__webglTexture,Dt,Xe+Ue):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Oi.__webglTexture,Dt),st!==0?W.blitFramebuffer(Gt,ne,kt,Lt,Ht,Se,kt,Lt,W.COLOR_BUFFER_BIT,W.NEAREST):Ie?W.copyTexSubImage3D(Bt,Dt,Ht,Se,Xe+Ue,Gt,ne,kt,Lt):W.copyTexSubImage2D(Bt,Dt,Ht,Se,Gt,ne,kt,Lt);g.bindFramebuffer(W.READ_FRAMEBUFFER,null),g.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ie?T.isDataTexture||T.isData3DTexture?W.texSubImage3D(Bt,Dt,Ht,Se,Xe,kt,Lt,zt,De,hn,Ne.data):Z.isCompressedArrayTexture?W.compressedTexSubImage3D(Bt,Dt,Ht,Se,Xe,kt,Lt,zt,De,Ne.data):W.texSubImage3D(Bt,Dt,Ht,Se,Xe,kt,Lt,zt,De,hn,Ne):T.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Dt,Ht,Se,kt,Lt,De,hn,Ne.data):T.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Dt,Ht,Se,Ne.width,Ne.height,De,Ne.data):W.texSubImage2D(W.TEXTURE_2D,Dt,Ht,Se,kt,Lt,De,hn,Ne);g.pixelStorei(W.UNPACK_ROW_LENGTH,vn),g.pixelStorei(W.UNPACK_IMAGE_HEIGHT,me),g.pixelStorei(W.UNPACK_SKIP_PIXELS,In),g.pixelStorei(W.UNPACK_SKIP_ROWS,ri),g.pixelStorei(W.UNPACK_SKIP_IMAGES,Fi),Dt===0&&Z.generateMipmaps&&W.generateMipmap(Bt),g.unbindTexture()},this.initRenderTarget=function(T){V.get(T).__webglFramebuffer===void 0&&j.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?j.setTextureCube(T,0):T.isData3DTexture?j.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?j.setTexture2DArray(T,0):j.setTexture2D(T,0),g.unbindTexture()},this.resetState=function(){Y=0,Q=0,ct=null,g.reset(),bt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var xd={type:"change"},zh={type:"start"},_d={type:"end"},Zl=new Ti,vd=new yn,Fv=Math.cos(70*wa.DEG2RAD),je=new k,Tn=2*Math.PI,Re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},kh=1e-6,Jl=class extends da{constructor(t,e=null){super(t,e),this.state=Re.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:es.ROTATE,MIDDLE:es.DOLLY,RIGHT:es.PAN},this.touches={ONE:ns.ROTATE,TWO:ns.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new sn,this._lastTargetPosition=new k,this._quat=new sn().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new dr,this._sphericalDelta=new dr,this._scale=1,this._panOffset=new k,this._rotateStart=new Ot,this._rotateEnd=new Ot,this._rotateDelta=new Ot,this._panStart=new Ot,this._panEnd=new Ot,this._panDelta=new Ot,this._dollyStart=new Ot,this._dollyEnd=new Ot,this._dollyDelta=new Ot,this._dollyDirection=new k,this._mouse=new Ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Bv.bind(this),this._onPointerDown=Ov.bind(this),this._onPointerUp=kv.bind(this),this._onContextMenu=qv.bind(this),this._onMouseWheel=Vv.bind(this),this._onKeyDown=Gv.bind(this),this._onTouchStart=Wv.bind(this),this._onTouchMove=Xv.bind(this),this._onMouseDown=zv.bind(this),this._onMouseMove=Hv.bind(this),this._interceptControlDown=$v.bind(this),this._interceptControlUp=Yv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Re.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xd),this.update(),this.state=Re.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;je.copy(e).sub(this.target),je.applyQuaternion(this._quat),this._spherical.setFromVector3(je),this.autoRotate&&this.state===Re.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Tn:n>Math.PI&&(n-=Tn),s<-Math.PI?s+=Tn:s>Math.PI&&(s-=Tn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(je.setFromSpherical(this._spherical),je.applyQuaternion(this._quatInverse),e.copy(this.target).add(je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=je.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new k(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Zl.origin.copy(this.object.position),Zl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Zl.direction))<Fv?this.object.lookAt(this.target):(vd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Zl.intersectPlane(vd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>kh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>kh||this._lastTargetPosition.distanceToSquared(this.target)>kh?(this.dispatchEvent(xd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Tn/60*this.autoRotateSpeed*t:Tn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){je.setFromMatrixColumn(e,0),je.multiplyScalar(-t),this._panOffset.add(je)}_panUp(t,e){this.screenSpacePanning===!0?je.setFromMatrixColumn(e,1):(je.setFromMatrixColumn(e,0),je.crossVectors(this.object.up,je)),je.multiplyScalar(t),this._panOffset.add(je)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;je.copy(s).sub(this.target);let r=je.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ot,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Ov(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Bv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function kv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_d),this.state=Re.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function zv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case es.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Re.DOLLY;break;case es.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Re.ROTATE}break;case es.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Re.PAN}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(zh)}function Hv(i){switch(this.state){case Re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Vv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Re.NONE||(i.preventDefault(),this.dispatchEvent(zh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(_d))}function Gv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Wv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ns.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Re.TOUCH_ROTATE;break;case ns.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Re.TOUCH_PAN;break;default:this.state=Re.NONE}break;case 2:switch(this.touches.TWO){case ns.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Re.TOUCH_DOLLY_PAN;break;case ns.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Re.TOUCH_DOLLY_ROTATE;break;default:this.state=Re.NONE}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(zh)}function Xv(i){switch(this._trackPointer(i),this.state){case Re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Re.NONE}}function qv(i){this.enabled!==!1&&i.preventDefault()}function $v(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Yv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Bn=Uint8Array,br=Uint16Array,Zv=Int32Array,yd=new Bn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Md=new Bn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Jv=new Bn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),bd=function(i,t){for(var e=new br(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new Zv(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},Sd=bd(yd,2),wd=Sd.b,Kv=Sd.r;wd[28]=258,Kv[258]=28;var Ed=bd(Md,0),jv=Ed.b,ZM=Ed.r,Gh=new br(32768);for(be=0;be<32768;++be)Ii=(be&43690)>>1|(be&21845)<<1,Ii=(Ii&52428)>>2|(Ii&13107)<<2,Ii=(Ii&61680)>>4|(Ii&3855)<<4,Gh[be]=((Ii&65280)>>8|(Ii&255)<<8)>>1;var Ii,be,Ra=(function(i,t,e){for(var n=i.length,s=0,r=new br(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new br(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new br(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],u=t-i[s],f=a[i[s]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)o[Gh[f]>>l]=c}else for(o=new br(n),s=0;s<n;++s)i[s]&&(o[s]=Gh[a[i[s]-1]++]>>15-i[s]);return o}),Ca=new Bn(288);for(be=0;be<144;++be)Ca[be]=8;var be;for(be=144;be<256;++be)Ca[be]=9;var be;for(be=256;be<280;++be)Ca[be]=7;var be;for(be=280;be<288;++be)Ca[be]=8;var be,Td=new Bn(32);for(be=0;be<32;++be)Td[be]=5;var be;var Qv=Ra(Ca,9,1);var t_=Ra(Td,5,1),Hh=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},ei=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},Vh=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},e_=function(i){return(i+7)/8|0},n_=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new Bn(i.subarray(t,e))};var i_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],ni=function(i,t,e){var n=new Error(t||i_[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,ni),!e)throw n;return n},s_=function(i,t,e,n){var s=i.length,r=n?n.length:0,a=s*8,o=!e,l=t.i,c=o||l!=2,u=t.f||0,f=t.p||0,h=t.b||0,p=t.l,x=t.d,b=t.m,m=t.n;if(!s||u&&!p)return o?new Bn(0):e.subarray(0,t.b||0);o&&(e=new Bn(s*3));var d=function(rt){var _t=e.length;if(rt>_t){var Ft=new Bn(Math.max(_t*2,rt));Ft.set(e),e=Ft}};do{if(!p){u=ei(i,f,1);var y=ei(i,f+1,3);if(f+=3,y)if(y==1)p=Qv,x=t_,b=9,m=5;else if(y==2){var S=ei(i,f,31)+257,C=ei(i,f+10,15)+4,v=S+ei(i,f+5,31)+1;f+=14;for(var E=new Bn(v),R=new Bn(19),I=0;I<C;++I)R[Jv[I]]=ei(i,f+I*3,7);f+=C*3;for(var N=Hh(R),H=(1<<N)-1,U=Ra(R,N,1),I=0;I<v;){var D=U[ei(i,f,H)];f+=D&15;var M=D>>4;if(M<16)E[I++]=M;else{var Y=0,Q=0;for(M==16?(Q=3+ei(i,f,3),f+=2,Y=E[I-1]):M==17?(Q=3+ei(i,f,7),f+=3):M==18&&(Q=11+ei(i,f,127),f+=7);Q--;)E[I++]=Y}}var ct=E.subarray(0,S),J=E.subarray(S);b=Hh(ct),m=Hh(J),p=Ra(ct,b,1),x=Ra(J,m,1)}else ni(1);else{var M=e_(f)+4,_=i[M-4]|i[M-3]<<8,w=M+_;if(w>s){l&&ni(0);break}c&&d(h+_),e.set(i.subarray(M,Math.min(w,M+e.length-h)),h),t.b=h+=_,t.p=f=w*8,t.f=u;continue}if(f>a){l&&ni(0);break}}c&&d(h+131072);for(var at=(1<<b)-1,ft=(1<<m)-1,Tt=f;;Tt=f){var Y=p[Vh(i,f)&at],P=Y>>4;if(f+=Y&15,f>a){l&&ni(0);break}if(Y||ni(2),P<256)e[h++]=P;else if(P==256){Tt=f,p=null;break}else{var O=P-254;if(P>264){var I=P-257,G=yd[I];O=ei(i,f,(1<<G)-1)+wd[I],f+=G}var pt=x[Vh(i,f)&ft],$=pt>>4;pt||ni(3),f+=pt&15;var J=jv[$];if($>3){var G=Md[$];J+=Vh(i,f)&(1<<G)-1,f+=G}if(f>a){l&&ni(0);break}c&&d(h+131072);var X=h+O;if(h<J){var K=r-J,nt=Math.min(J,X);for(K+h<0&&ni(3);h<nt;++h)e[h]=n[K+h]}for(;h<X;++h)e[h]=e[h-J]}}t.l=p,t.p=Tt,t.b=h,t.f=u,p&&(u=1,t.m=b,t.d=x,t.n=m)}while(!u&&(c||h<e.length));return h!=e.length&&o?n_(e,0,h):e.subarray(0,h)};var r_=new Bn(0);var a_=function(i,t){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&ni(6,"invalid zlib data"),(i[1]>>5&1)==+!t&&ni(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function Ad(i,t){return s_(i.subarray(a_(i,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var o_=typeof TextDecoder!="undefined"&&new TextDecoder,l_=0;try{o_.decode(r_,{stream:!0}),l_=1}catch{}var Ge={far:[-1300,-925,1800,1700],near:[-310,-125,460,230],shore:[-352,-111,512,256],quay:[-256,72.14,-256,75.5,-250.5,75.5,-249.5,71.5,-247.5,70.5,-247,69,-247,69,-244.5,69.5,-243.5,68.5,-238,61,-237,62.5,-233.5,60.5,-228.5,56,-231.5,60,-227.5,59,-228.5,56,-220.5,56,-220.5,53,-217,53,-218,56,-217,56,-207.8,41.87,-202,48.5,-202,47,-197.98,38.47,-196,46,-190.5,44,-186,43,-190,45.5,-185.5,45,-172.5,44,-183.5,45.5,-172.5,45.5,-152.5,39,-157.5,42.5,-152.5,40,-149,37,-148,38.5,-142.5,35.5,-143.83,27.87,-140.5,35.5,-137,32,-127.71,15.74,-134,29.5,-119.5,19.5,-113,14.5,-112.5,16,-109.5,15,-100,12.5,-109,17.5,-98.5,16,-87.07,3.02,-91,12.5,-61,2.5,-47.5,-4.5,-50.5,-.5,-46.5,-3,-47.5,-4.5,-43,-7.5,-43.5,-9,-43.5,-9,-42,-10,-43,-11,-41,-12.5,-39.5,-10,-34.5,-13,-37.05,-21.47,-31,-16,-29,-20.5,-23.5,-25.5,-24.5,-23,-22.5,-24.5,-18,-30,-21,-26,-17,-29,-18.27,-39.54,-15.5,-31.5,-6.5,-40,-6.5,-40,-5,-38,-1.5,-40.5,5.5,-35.5,3.5,-33,5,-33.5,5.5,-35.5,7.5,-35.5,7,-36.5,1,-42,5.5,-43.5,5.5,-45.5,10.5,-46,10.5,-43.5,15.5,-43.5,21,-44,20.5,-42,22.5,-41.5,46.98,-28.4,24,-38.5,47,-18,60.27,-23.14,55.5,-17,63,-12,63,-8.5,60.5,-10,60,-9,63,-8.5,64,-7.5,65,-8,68,12.5,65.5,6,65.5,9.5,65.5,6,68,12.5,71,14,68,.5,72,15.07,72,-12.46,63,-12,69.44,-16.31,67.91,-18,50.5,-21.5,53,-28.84,50.69,-29.25,50.5,-21.5,49.13,-29.13,46.98,-28.4,26,-41,33.61,-42.48,32.49,-45.24,24,-43.5,27.7,-50.31,25.53,-51.1,23,-43.5,21.77,-51.71,21,-44,3.24,-52.91,10.5,-46,11.25,-53.71,.02,-50.98,5.5,-45.5,1.19,-51.94,5.5,-45.5,.02,-50.98,-1.16,-49.45,1,-42,-2.83,-48.74,-4.17,-47.77,-6.5,-40,-6.99,-47.73,-8.5,-47.49,-6.5,-40,-11.24,-46.13,-18.27,-39.54,-16.5,-32,-19.73,-39.04,-21.66,-37.78,-23.5,-25.5,-26.92,-32.99,-30.08,-29.58,-29,-20.5,-34.49,-25.98,-35.76,-24.28,-41,-12.5,-42.17,-20.16,-45.02,-19.13,-43,-11,-49.28,-15.53,-50.35,-13.46,-43,-11,-50.35,-13.46,-50.78,-11.63,-51.5,-2.5,-64.05,-4.65,-61,2.5,-92,9,-89.05,1.83,-90.54,1.39,-92,9,-92.09,1.25,-94.38,1.62,-100,12.5,-105.03,6.6,-106.27,7.96,-113,14.5,-121.69,8.73,-119,16,-120,16.5,-124.13,9.94,-125.85,11.42,-120,16.5,-127.07,13.33,-127.71,15.74,-135,28.5,-137.84,21.29,-139.78,22.4,-135,28.5,-141.33,24.02,-143.21,27.25,-142.5,35.5,-147.5,29.4,-149,37,-149,37,-149.92,29.3,-152.15,29.92,-152.5,39,-156.97,32.67,-158.78,34.48,-172.5,44,-175.47,36.84,-177.07,37.75,-183.5,43,-179.85,36.17,-181.99,35.4,-186,43,-187.55,35.41,-189.86,36.29,-190.5,44,-192.41,36.49,-197.98,38.47,-202,47,-206.16,40.46,-207.8,41.87,-213,51,-215.61,43.7,-218.83,45.25,-220.5,53,-224.81,46.56,-226.61,48.25,-228.5,56,-231.51,48.86,-233.81,50.37,-234.5,58.5,-238.51,51.87,-240.57,53.69,-250.04,60.85,-243.5,65,-248.63,59.19,-243.5,65,-250.04,60.85,-250.73,62.21,-256,72.14,-256.18,67.57,-256.8,68.91,-256,72.14,-256.8,68.91,-257.99,73.51,-256,72.14,-250.5,75.5,-249.5,71.5,-247,69,-243.5,68.5,-243.5,65,-238,61,-233.5,60.5,-234.5,58.5,-231.5,60,-228.5,56,-232.5,58,-218,56,-217,53,-218.5,53,-190,45.5,-186,43,-190.5,44,-183.5,45.5,-172.5,44,-183.5,43,-158.78,34.48,-157.5,42.5,-152.5,39,-143.21,27.25,-137,32,-135,28.5,-127.71,15.74,-119.5,19.5,-120,16.5,-109,17.5,-100,12.5,-109.5,15,-52.81,-10.13,-51.5,-2.5,-47.5,-4.5,-50.5,-.5,-47.5,-4.5,-51.5,-2.5,-50.78,-11.63,-43.5,-9,-43,-11,-41,-12.5,-34.5,-13,-34.5,-14,-24.5,-23,-23.5,-25.5,-26,-23,-21,-26,-18,-30,-22,-27,7.5,-35.5,5.5,-35.5,5,-33.5,10.5,-46,15.5,-43.5,16,-44.5,21,-44,22.5,-41.5,23,-43.5,46.98,-28.4,47,-18,50.5,-21.5,60.5,-10,63,-8.5,63,-9.5,65.5,6,71,14,68,.5,66.5,-7,72,-12.46,70.58,-13.59,63,-12,67.91,-18,60.27,-23.14,49.13,-29.13,50.5,-21.5,50.69,-29.25,24,-43.5,32.49,-45.24,29.54,-48.92,16,-44.5,21.77,-51.71,15.14,-52.2,1.19,-51.94,5.5,-45.5,3.24,-52.91,-6.5,-40,-8.5,-47.49,-11.24,-46.13,-16.5,-32,-21.66,-37.78,-24.39,-34.36,-26,-23,-30.08,-29.58,-34.49,-25.98,-43,-11,-45.02,-19.13,-48.25,-16.7,-92,9,-90.54,1.39,-92.09,1.25,-105.03,6.6,-100,12.5,-103.78,5.74,-124.13,9.94,-119,16,-121.69,8.73,-120,16.5,-125.85,11.42,-127.07,13.33,-135,28.5,-139.78,22.4,-141.33,24.02,-149,37,-152.15,29.92,-156.97,32.67,-177.81,37.75,-172.5,44,-177.07,37.75,-186,43,-181.99,35.4,-187.55,35.41,-202,47,-204.03,39.52,-206.16,40.46,-224.81,46.56,-220.5,53,-222.75,45.58,-231.51,48.86,-228.5,56,-229.27,48.29,-238.51,51.87,-234.5,58.5,-237.12,51.21,-248.63,59.19,-243.5,65,-242.56,54.73,-256.18,67.57,-256,72.14,-249.5,71.5,-252.38,63.42,-249.5,71.5,-247,69,-233.81,50.37,-232.5,58,-228.5,56,-218.83,45.25,-217,53,-213,51,-156.97,32.67,-152.5,39,-149,37,-143.83,27.87,-137,32,-143.21,27.25,-106.27,7.96,-109.5,15,-100,12.5,-50.78,-11.63,-47.5,-4.5,-43.5,-9,-31,-16,-37.05,-21.47,-34.5,-14,-30.08,-29.58,-26,-23,-23.5,-25.5,-24.39,-34.36,-18,-30,-16.5,-32,3.5,-33,5.5,-35.5,-1.5,-40.5,21.77,-51.71,16,-44.5,21,-44,25.53,-51.1,23,-43.5,24,-43.5,24,-38.5,33.71,-40.23,26,-41,63,-9.5,63,-8.5,65,-8,72,15.07,68,.5,71,14,53,-28.84,50.5,-21.5,54.42,-28.19,24,-43.5,29.54,-48.92,27.7,-50.31,10.5,-46,3.24,-52.91,5.5,-45.5,-6.99,-47.73,-6.5,-40,-4.73,-47.54,-22,-27,-24.39,-34.36,-26.92,-32.99,-43,-11,-48.25,-16.7,-49.28,-15.53,-92,9,-94.38,1.62,-103.78,5.74,-121.69,8.73,-113,14.5,-113.35,6.76,-140.5,35.5,-143.83,27.87,-142.5,35.5,-157.5,42.5,-158.78,34.48,-159.69,34.93,-190.5,44,-189.86,36.29,-192.41,36.49,-222.75,45.58,-220.5,53,-218.83,45.25,-234.5,58.5,-233.81,50.37,-237.12,51.21,-256.18,67.57,-249.5,71.5,-252.38,63.42,-250.73,62.21,-247,69,-243.5,65,-217,53,-218.83,45.25,-218.5,53,-157.5,42.5,-159.69,34.93,-172.5,44,-145.51,28.36,-142.5,35.5,-143.83,27.87,-103.78,5.74,-100,12.5,-92,9,-64.05,-4.65,-51.5,-2.5,-55.11,-9.36,-34.49,-25.98,-29,-20.5,-26,-23,-1.5,-40.5,5.5,-35.5,1,-42,21.77,-51.71,23,-43.5,25.53,-51.1,55.5,-17,60.27,-23.14,50.5,-21.5,63,-12,63,-9.5,65,-8,68,.5,72,-12.46,66.5,-7,54.42,-28.19,50.5,-21.5,60.27,-23.14,32.49,-45.24,24,-43.5,26,-41,-2.83,-48.74,1,-42,-1.16,-49.45,-19.73,-39.04,-16.5,-32,-18.27,-39.54,-42.17,-20.16,-41,-12.5,-39.32,-20.06,-113.35,6.76,-113,14.5,-108.14,7.37,-137.84,21.29,-135,28.5,-134.97,20.75,-149.92,29.3,-149,37,-147.5,29.4,-202,47,-197.98,38.47,-204.03,39.52,-228.5,56,-226.61,48.25,-229.27,48.29,-247,69,-250.73,62.21,-252.38,63.42,-242.56,54.73,-238,61,-240.57,53.69,-202,48.5,-207.8,41.87,-213,51,-174.02,36.4,-172.5,44,-159.69,34.93,-87.07,3.02,-61,2.5,-64.05,-4.65,-45.02,-19.13,-43,-11,-41,-12.5,-26.92,-32.99,-23.5,-25.5,-22,-27,-4.17,-47.77,-1.5,-40.5,1,-42,70.58,-13.59,65,-8,66.5,-7,-1.5,-40.5,-4.73,-47.54,-6.5,-40,-47.5,-4.5,-50.78,-11.63,-52.81,-10.13,-189.86,36.29,-190.5,44,-186,43,-238,61,-242.56,54.73,-243.5,65,-175.47,36.84,-172.5,44,-174.02,36.4,-91,12.5,-87.07,3.02,-92,9,-24.39,-34.36,-22,-27,-18,-30,-1.16,-49.45,1,-42,5.5,-45.5,65,-8,70.58,-13.59,63,-12,-213,51,-207.8,41.87,-215.61,43.7,-240.57,53.69,-238,61,-234.5,58.5,-172.5,44,-177.81,37.75,-183.5,43,-15.5,-31.5,-18.27,-39.54,-16.5,-32,69.44,-16.31,63,-12,70.58,-13.59,-197.98,38.47,-202,47,-196,46,-233.81,50.37,-234.5,58.5,-232.5,58,24,-38.5,46.98,-28.4,33.71,-40.23,-226.61,48.25,-228.5,56,-220.5,53,33.61,-42.48,26,-41,33.71,-40.23,-218.83,45.25,-220.5,53,-218.5,53,16,-44.5,15.14,-52.2,10.5,-46,-181.99,35.4,-186,43,-183.5,43,13.46,-53.16,10.5,-46,15.14,-52.2,-179.85,36.17,-183.5,43,-177.81,37.75,11.25,-53.71,10.5,-46,13.46,-53.16,-147.5,29.4,-142.5,35.5,-145.51,28.36,-4.73,-47.54,-1.5,-40.5,-4.17,-47.77,-134,29.5,-134.97,20.75,-135,28.5,-29,-20.5,-35.76,-24.28,-37.05,-21.47,-134.97,20.75,-134,29.5,-127.71,15.74,-39.32,-20.06,-34.5,-14,-37.05,-21.47,-124.13,9.94,-120,16.5,-119,16,-34.5,-14,-39.32,-20.06,-41,-12.5,-109.5,15,-108.14,7.37,-113,14.5,-51.5,-2.5,-52.81,-10.13,-55.11,-9.36,-108.14,7.37,-109.5,15,-106.27,7.96,-89.05,1.83,-92,9,-87.07,3.02],wall:[-256,72.14,-256,75.5,-250.5,75.5,-249.5,71.5,-247.5,70.5,-247,69,-244.5,69.5,-243.5,68.5,-243.5,65,-238,61,-237,62.5,-233.5,60.5,-234.5,58.5,-232.5,58,-231.5,60,-227.5,59,-228.5,56,-220.5,56,-220.5,53,-218.5,53,-218,56,-217,56,-217,53,-213,51,-202,48.5,-202,47,-196,46,-190.5,44,-190,45.5,-185.5,45,-186,43,-183.5,43,-183.5,45.5,-172.5,45.5,-172.5,44,-157.5,42.5,-152.5,40,-152.5,39,-149,37,-148,38.5,-142.5,35.5,-140.5,35.5,-137,32,-135,28.5,-134,29.5,-119.5,19.5,-120,16.5,-119,16,-113,14.5,-112.5,16,-109.5,15,-109,17.5,-98.5,16,-100,12.5,-92,9,-91,12.5,-61,2.5,-51.5,-2.5,-50.5,-.5,-46.5,-3,-47.5,-4.5,-43,-7.5,-43.5,-9,-42,-10,-43,-11,-41,-12.5,-39.5,-10,-34.5,-13,-34.5,-14,-31,-16,-29,-20.5,-26,-23,-24.5,-23,-22.5,-24.5,-23.5,-25.5,-22,-27,-21,-26,-17,-29,-18,-30,-16.5,-32,-15.5,-31.5,-6.5,-40,-5,-38,-1.5,-40.5,3.5,-33,5,-33.5,7.5,-35.5,7,-36.5,5.5,-35.5,1,-42,5.5,-43.5,5.5,-45.5,10.5,-46,10.5,-43.5,15.5,-43.5,16,-44.5,21,-44,20.5,-42,22.5,-41.5,23,-43.5,24,-43.5,26,-41,24,-38.5,47,-18,50.5,-21.5,55.5,-17,63,-12,63,-9.5,60.5,-10,60,-9,63,-8.5,64,-7.5,65,-8,66.5,-7,68,.5,65.5,6,65.5,9.5,68,12.5,71,14,72,15.07,72,-12.46,70.58,-13.59,69.44,-16.31,67.91,-18,60.27,-23.14,54.42,-28.19,53,-28.84,50.69,-29.25,49.13,-29.13,46.98,-28.4,33.71,-40.23,33.61,-42.48,32.49,-45.24,29.54,-48.92,27.7,-50.31,25.53,-51.1,21.77,-51.71,15.14,-52.2,13.46,-53.16,11.25,-53.71,3.24,-52.91,1.19,-51.94,.02,-50.98,-1.16,-49.45,-2.83,-48.74,-4.17,-47.77,-4.73,-47.54,-6.99,-47.73,-8.5,-47.49,-11.24,-46.13,-18.27,-39.54,-19.73,-39.04,-21.66,-37.78,-24.39,-34.36,-26.92,-32.99,-30.08,-29.58,-34.49,-25.98,-35.76,-24.28,-37.05,-21.47,-39.32,-20.06,-42.17,-20.16,-45.02,-19.13,-48.25,-16.7,-49.28,-15.53,-50.35,-13.46,-50.78,-11.63,-52.81,-10.13,-55.11,-9.36,-64.05,-4.65,-87.07,3.02,-89.05,1.83,-90.54,1.39,-92.09,1.25,-94.38,1.62,-103.78,5.74,-105.03,6.6,-106.27,7.96,-108.14,7.37,-113.35,6.76,-121.69,8.73,-124.13,9.94,-125.85,11.42,-127.07,13.33,-127.71,15.74,-134.97,20.75,-137.84,21.29,-139.78,22.4,-141.33,24.02,-143.21,27.25,-143.83,27.87,-145.51,28.36,-147.5,29.4,-149.92,29.3,-152.15,29.92,-156.97,32.67,-158.78,34.48,-159.69,34.93,-174.02,36.4,-175.47,36.84,-177.07,37.75,-177.81,37.75,-179.85,36.17,-181.99,35.4,-187.55,35.41,-189.86,36.29,-192.41,36.49,-197.98,38.47,-204.03,39.52,-206.16,40.46,-207.8,41.87,-215.61,43.7,-218.83,45.25,-222.75,45.58,-224.81,46.56,-226.61,48.25,-229.27,48.29,-231.51,48.86,-233.81,50.37,-237.12,51.21,-238.51,51.87,-240.57,53.69,-242.56,54.73,-248.63,59.19,-250.04,60.85,-250.73,62.21,-252.38,63.42,-256.18,67.57,-256.8,68.91,-257.99,73.51,-256,72.14],houses:[[-17,-56.5,6.5,5,141,1.36,2.87,19.6,-6.5,-40],[-245,49,9.5,5.5,150,.74,1.35,13.9,-238,61],[-254.5,54,8.5,5.5,155,.75,1.06,15.6,-243.5,65],[-127,11,9,7,147,.45,.82,8.9,-120,16.5],[14,-83,3,3,48,7.43,7.9,37.2,10.5,-46],[20,-82,4,3,41,7.72,8.19,37.2,10.5,-46],[15,-61.5,7.5,2.5,20,1.53,2.58,16.1,10.5,-46],[13,-53,9,4.5,2,.45,.9,7.4,10.5,-46],[18,-64.5,8.5,4.5,23,2.04,4.28,20,10.5,-46],[52,-53.5,4.5,4,120,5.12,7.6,28.8,26,-41],[33.5,-50.5,6.5,4.5,34,.74,1.42,11.8,24.29,-43.13],[27,-55.5,8.5,5,23,.83,1.89,12.4,24,-43.5],[38.5,-46,4,6.5,122,.8,1.77,13.5,26,-41],[5.5,-49.5,3,4.5,74,.45,.45,4,5.9,-45.54],[-9,-43.5,4,3.5,54,.45,.54,4.3,-6.5,-40],[-3.5,-51,10.5,5,150,.52,1.01,10.1,1,-42],[34.5,-66.5,4.5,2.5,31,4.98,6.31,25.3,24,-43.5],[-10,-61,2.5,2.5,61,2.28,3.08,21.3,-6.5,-40],[46.5,-57,9,4,30,3.99,7.06,26,26,-41],[22,-72.5,7.5,3.5,27,5.37,7.08,28.5,19.17,-44.18],[-3,-45.5,6.5,2,148,.45,.41,5.2,-1.5,-40.5],[56,-49.5,6.5,3.5,42,5.29,7.16,28.5,50.5,-21.5],[-6,-57,4,4,148,1.17,1.97,16.3,5.5,-45.5],[64.5,-22,7.5,6,134,.68,1.31,9.2,59.42,-14.38],[45.5,-52.5,4.5,2.5,35,3.06,4.63,22.6,26,-41],[51.5,-47,3,8,133,3.46,4.82,24.6,35.1,-28.6],[36,-42,6,4,33,.5,1.01,10,26,-41],[-41.5,-19,5.5,5,153,.45,.7,6.5,-41,-12.5],[-98,-0,5,5,82,.57,.75,10.7,-93.73,9.76],[-160.5,27,4,3.5,163,.7,.79,14.4,-152.5,39],[123,60,9,3,55,1.64,3.26,14.8,117,73.5],[-86,9,10.5,3,161,.45,.39,1.7,-85.45,10.65],[-158,21,4.5,1.5,64,.79,1.16,18.4,-149,37],[-87.5,-3,7.5,5,159,.65,.77,12.8,-92,9],[57,-70.5,5.5,8,47,10.02,11.38,42.6,24,-43.5],[30,-46.5,6,4.5,30,.45,.77,6.6,24.88,-42.4],[-78,-6,6,5.5,159,.67,.89,13.4,-73.75,6.75],[-117,5.5,6.5,6,158,.46,.83,9.7,-114.65,14.91],[-150.5,25,7.5,6,147,.58,.79,12.1,-149,37],[-189,33,5.5,5,171,.64,.94,10.4,-186,43],[-167.5,42,9,1.5,174,.45,.36,1.5,-167.35,43.49],[41,-75,5.5,5,39,8.69,9.77,35.8,24,-43.5],[115.5,57.5,6.5,5.5,57,1.35,2.98,16,115.5,73.5],[-223,38,5,5,170,.79,1.53,15.2,-220.5,53],[-176,42,4,2.5,179,.45,.39,3.5,-176,45.5],[22,-51,4.5,3.5,110,.45,.82,7.1,21,-44],[25.5,-50,4,3,111,.45,.78,6.7,24,-43.5],[-108.5,2,6.5,6.5,70,.62,.9,13,-109.5,15],[-169.5,30.5,5.5,8,83,.65,.85,13.1,-168.19,43.57],[-36,-23,7,5.5,52,.45,.72,7.4,-29.23,-19.99],[-159,31.5,5,3,167,.51,.7,9.9,-152.5,39],[-179.5,30.5,7,6.5,174,.69,1.14,13.1,-183.5,43],[131,53.5,7.5,4,110,4.41,9.13,24.3,119.21,74.73],[-233,42,6,7,66,.8,1.6,14.7,-228.5,56],[100,-16,8,5,49,5.4,5.98,34.7,66.5,-7],[-71,-9,7,6,160,.69,1.04,14.1,-66.55,4.35],[-237.5,42,5,2.5,70,1.01,1.95,16.6,-228.5,56],[-209.5,37,6,5.5,170,.65,.96,12.5,-202,47],[-218,37.5,4.5,5,171,.74,1.19,14.4,-213,51],[-65.5,2,2.5,10.5,67,.45,.39,1.9,-64.9,3.8],[-54,-15.5,6.5,5,65,.55,.98,11.9,-43,-11],[-60.5,-11.5,8,5,158,.57,.88,12.2,-54.84,-.74],[-103.5,13.5,7.5,3,165,.45,.37,3.2,-103.05,16.65],[-30.5,-28.5,8,7.5,139,.45,.73,7.1,-26,-23],[130,30,10,9.5,124,7.61,10.21,40.9,92.68,46.79],[-135,16.5,7.5,6,145,.51,.8,11.3,-128.6,25.78],[-215,32,4.5,4,81,1.05,1.96,19,-210.8,50.5],[-193.5,34,2,2,80,.7,.79,10.4,-190.5,44],[-48,-16.5,5,3.5,155,.45,.72,7.4,-43,-11],[27.5,-39,2.5,2,41,.45,.42,2.4,25.61,-40.51],[40,-30.5,2.5,2,132,.45,.47,4.7,36.89,-27.01],[25.5,-78,3.5,3,50,7.54,8.2,34.3,21,-44],[51,-29.5,3,2,133,.56,.81,8,50.5,-21.5],[48.5,-33,4.5,3,46,.61,1.08,11.7,50.5,-21.5],[51.5,-35.5,4.5,3.5,45,.97,1.81,14,50.5,-21.5],[54.5,-38,5,3.5,44,1.47,2.84,17,50.5,-21.5],[57,-40.5,5,4,44,2.24,4.21,20.1,50.5,-21.5],[57,-35.5,2.5,3.5,44,1.33,2.31,15.4,50.5,-21.5]],street:[[-259,64],[-254.82,62.88],[-250.77,61.48],[-247.26,58.94],[-243.74,56.41],[-240.23,53.88],[-236.48,51.74],[-232.61,49.8],[-228.62,48.2],[-224.38,47.3],[-220.15,46.39],[-215.91,45.48],[-211.68,44.57],[-207.45,43.67],[-203.21,42.76],[-198.98,41.85],[-194.74,40.94],[-190.51,40.04],[-186.24,39.34],[-181.93,38.96],[-177.62,38.57],[-173.3,38.19],[-168.99,37.8],[-164.68,37.42],[-160.36,37.03],[-156.14,36.11],[-152.07,34.72],[-148.27,32.65],[-144.47,30.57],[-140.8,28.3],[-137.26,25.8],[-133.73,23.29],[-130.19,20.79],[-126.66,18.29],[-123.12,15.79],[-119.29,13.81],[-115.32,12.08],[-111.21,10.77],[-107.02,9.66],[-102.83,8.56],[-98.65,7.46],[-94.46,6.36],[-90.27,5.26],[-86.08,4.15],[-81.89,3.05],[-77.71,1.95],[-73.63,.52],[-69.62,-1.13],[-65.62,-2.77],[-61.62,-4.42],[-57.66,-6.18],[-53.81,-8.15],[-49.95,-10.12],[-46.09,-12.09],[-42.24,-14.06],[-38.38,-16.03],[-34.66,-18.2],[-31.33,-20.97],[-28,-23.75],[-24.68,-26.52],[-21.35,-29.29],[-18.02,-32.06],[-14.7,-34.84],[-11.37,-37.61],[-8,-40.32],[-4.37,-42.67],[-.73,-45.03],[3.39,-46.21],[7.62,-47.1],[11.91,-47.5],[16.24,-47.5],[20.53,-47.29],[24.55,-45.68],[28.26,-43.46],[31.93,-41.17],[35.38,-38.55],[38.73,-35.8],[42.07,-33.06],[45.42,-30.31],[48.77,-27.57],[52.12,-24.82],[55.47,-22.08],[58.87,-19.4],[62.44,-16.95],[66.01,-14.5],[70.26,-13.68],[74.51,-12.86],[78.77,-12.05],[82.92,-10.82],[86.5,-8.5]],coast:[[-256,75.5],[-253,75.5],[-250.38,75.01],[-249.65,72.1],[-247.46,70.37],[-245.47,69.31],[-243.5,67.9],[-243.42,64.94],[-241,63.18],[-238.57,61.41],[-236.57,62.26],[-233.97,60.77],[-234.28,58.45],[-231.98,59.04],[-229.63,59.53],[-227.75,58.24],[-227.86,56],[-224.86,56],[-221.86,56],[-220.5,54.36],[-218.86,53],[-218.07,55.61],[-217,54.4],[-215.57,52.28],[-212.87,50.97],[-209.95,50.31],[-207.02,49.64],[-204.1,48.98],[-202,47.65],[-199.68,46.61],[-196.72,46.12],[-193.87,45.23],[-191.05,44.2],[-189.17,45.41],[-186.19,45.08],[-185.76,43],[-183.5,43.74],[-182.26,45.5],[-179.26,45.5],[-176.26,45.5],[-173.26,45.5],[-171.76,43.93],[-168.78,43.63],[-165.79,43.33],[-162.81,43.03],[-159.82,42.73],[-156.9,42.2],[-154.22,40.86],[-152.43,38.96],[-149.83,37.47],[-147.79,38.38],[-145.15,36.95],[-142.52,35.51],[-139.81,34.81],[-137.69,32.69],[-135.99,30.24],[-134.29,29.21],[-131.87,28.03],[-129.4,26.33],[-126.93,24.63],[-124.46,22.92],[-121.99,21.22],[-119.52,19.52],[-119.99,16.57],[-117.24,15.56],[-114.33,14.83],[-112.46,15.99],[-109.61,15.04],[-108.67,17.45],[-105.7,17.03],[-102.73,16.6],[-99.76,16.18],[-99.18,14.41],[-99.16,12.13],[-96.41,10.93],[-93.66,9.73],[-91.67,10.14],[-90.48,12.33],[-87.64,11.38],[-84.79,10.43],[-81.94,9.48],[-79.1,8.53],[-76.25,7.58],[-73.41,6.64],[-70.56,5.69],[-67.71,4.74],[-64.87,3.79],[-62.02,2.84],[-59.3,1.6],[-56.64,.21],[-53.99,-1.19],[-51.42,-2.33],[-49.69,-1],[-47.15,-2.59],[-47.14,-4.74],[-44.64,-6.4],[-43.32,-8.47],[-42.45,-10.45],[-41.22,-12.34],[-39.6,-10.16],[-37.09,-11.45],[-34.52,-12.99],[-32.78,-14.98],[-30.61,-16.87],[-29.4,-19.61],[-27.45,-21.8],[-24.88,-23],[-22.58,-24.58],[-22.29,-26.71],[-20.06,-26.7],[-17.66,-28.5],[-17.55,-30.6],[-15.4,-31.59],[-13.22,-33.65],[-11.04,-35.71],[-8.86,-37.77],[-6.68,-39.83],[-4.79,-38.15],[-2.35,-39.89],[-.42,-38.87],[1.25,-36.38],[2.91,-33.88],[5.28,-33.73],[7.43,-35.64],[5.36,-35.7],[3.66,-38.16],[1.95,-40.63],[2.26,-42.42],[5.11,-43.37],[6.09,-45.56],[9.07,-45.86],[10.5,-44.44],[12.56,-43.5],[15.53,-43.56],[17.94,-44.31],[20.92,-44.01],[21.33,-41.79],[22.94,-43.24],[25.09,-42.14],[25.04,-39.8],[25,-37.61],[27.24,-35.62],[29.47,-33.62],[31.71,-31.62],[33.95,-29.63],[36.19,-27.63],[38.43,-25.64],[40.67,-23.64],[42.91,-21.64],[45.15,-19.65],[47.37,-18.37],[49.49,-20.49],[51.67,-20.45],[53.9,-18.44],[56.21,-16.53],[58.7,-14.87],[61.2,-13.2],[63,-11.17],[61.69,-9.76],[60.66,-8.89],[63.44,-8.06],[65.91,-7.39],[66.95,-4.75],[67.54,-1.81],[67.73,1.08],[66.49,3.81],[65.5,6.6],[65.56,9.58],[67.48,11.88],[69.96,13.48],[72.26,15.34],[74.31,17.53],[76.36,19.72],[78.41,21.91],[80.06,24.42],[81.68,26.94],[83.31,29.46],[84.94,31.98],[86.56,34.5],[88.19,37.02],[89.5,39.71],[90.73,42.45],[91.96,45.19],[93,47.96],[93,50.96],[91.36,53.47],[91,56.36],[92.58,58.88],[94.69,60.99],[96.94,62.97],[99.19,64.95],[101.45,66.93],[103.7,68.91],[105.31,71.07],[104.89,73.7],[107.58,75.04],[109.94,75.27],[111.93,73.5],[114.93,73.5],[117.82,73.95],[120.44,75.41],[122.3,77.6],[123.64,80.28],[124.98,82.96]]};var qh=720,$h=680,Yh=460,Zh=230,Dd,Ud,cs,[Pa,Kl,Jh,Nd]=Ge.far,[Wh,Xh,Rd,Cd]=Ge.near;async function Fd(i,t,e){let n=0,s=S=>(e&&e(++n/(t?12:18)),S),r=t?2048:4096,a=fetch(i+"world.json").then(S=>{if(!S.ok)throw new Error("map "+S.status);return S.json()}).then(S=>{let C=atob(S.data),v=new Uint8Array(C.length);for(let E=0;E<v.length;E++)v[E]=C.charCodeAt(E);return v}).then(s),o=S=>new Promise((C,v)=>{let E=new Image;E.onload=()=>(E.decode?E.decode().catch(()=>0):Promise.resolve()).then(()=>C(E)),E.onerror=()=>v(new Error(S)),E.src=i+S}).then(C=>{let v=C;C.width>r&&(v=document.createElement("canvas"),v.width=r,v.height=Math.round(C.height*r/C.width),v.getContext("2d").drawImage(C,0,0,v.width,v.height));let E=new on(v);return E.flipY=!1,E.needsUpdate=!0,E.anisotropy=t?2:8,s(E)}),l=S=>(S.colorSpace=dn,S),c={},u=["stone","ruin","plaster","brick","roof","quay"],f=Promise.all(u.flatMap(S=>t?[S]:[S,S+"_n"]).map(S=>o("mat/"+S+".webp").then(C=>{C.wrapS=C.wrapT=Zn,C.flipY=!1,S.endsWith("_n")||(C.colorSpace=dn),c[S]=C}))),[h,p,x,b,m,d]=await Promise.all([a,o("far.webp").then(l),o("near.webp").then(l),o("leaf.webp"),o("depth.png"),o("depthfar.png")]);await f;let y=Ad(h),M=new Uint16Array(y.buffer,y.byteOffset,y.byteLength>>1),_=0,w=(S,C)=>{let v=new Float32Array(S*C);for(let E=0;E<C;E++){let R=0;for(let I=0;I<S;I++)R=R+M[_++]&65535,v[E*S+I]=(R/10-40)/2}return v};Dd=w(qh,$h),Ud=w(Yh,Zh),cs=M.slice(_),b.wrapS=b.wrapT=Zn,m.anisotropy=d.anisotropy=1;for(let S of[m,d])S.generateMipmaps=!1,S.minFilter=Ve;return{far:p,near:x,leaf:b,depth:m,depthFar:d,mat:c}}function Pd(i,t,e,n,s){n=Math.max(0,Math.min(t-1.001,n)),s=Math.max(0,Math.min(e-1.001,s));let r=n|0,a=s|0,o=n-r,l=s-a,c=a*t+r;return(i[c]*(1-o)+i[c+1]*o)*(1-l)+(i[c+t]*(1-o)+i[c+t+1]*o)*l}var Id=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function Ce(i,t){let e=Pd(Dd,qh,$h,(i-Pa)/Jh*qh-.5,(t-Kl)/Nd*$h-.5),n=Math.min(i-Wh,Wh+Rd-i,t-Xh,Xh+Cd-t),s=n<=0?e:e+(Pd(Ud,Yh,Zh,(i-Wh)/Rd*Yh-.5,(t-Xh)/Cd*Zh-.5)-e)*Id(0,10,n),r=Math.min(i-Pa,Pa+Jh-i,t-Kl);return r<70&&(s=-8+(s+8)*Id(4,70,r)),s}function c_(i){let t=new jn({color:16777215});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,{tF:{value:i.far},tN:{value:i.near},tL:{value:i.leaf},rF:{value:new Ee(...Ge.far)},rN:{value:new Ee(...Ge.near)}}),e.vertexShader=`varying vec3 vW;
`+e.vertexShader.replace("#include <project_vertex>",`vW=(modelMatrix*vec4(transformed,1.)).xyz;
#include <project_vertex>`),e.fragmentShader=`varying vec3 vW; uniform sampler2D tF,tN,tL; uniform vec4 rF,rN;
`+e.fragmentShader.replace("#include <map_fragment>",`
      vec2 a=(vW.xz-rF.xy)/rF.zw, b=(vW.xz-rN.xy)/rN.zw; vec3 g=texture2D(tF,a).rgb;
      float fo=smoothstep(-.002,.022,g.g-g.r); float d=texture2D(tL,vW.xz*.033).r*1.42; g*=mix(1.,d*d,fo*.75);
      vec2 q=min(b,1.-b); float k=smoothstep(0.,.03,min(q.x*2.,q.y)); if(k>0.) g=mix(g,texture2D(tN,b).rgb,k);
      g=max(vec3(0.),mix(vec3(dot(g,vec3(.3,.59,.11))),g,1.12)); g*=mix(1.,.86,fo); diffuseColor.rgb*=g;`)},t}function Ld(i,t,e,n,s){let r=[];for(let c=i;c<=t;c+=s)r.push(c);let a=r[r.length-1],o=s;for(;a<n;)o=Math.min(15,o*1.07),a=Math.min(n,a+o),r.push(a);let l=[];for(a=i,o=s;a>e;)o=Math.min(15,o*1.07),a=Math.max(e,a-o),l.unshift(a);return l.concat(r)}function Od(i,t){let e=Ld(-262,96,Pa,Pa+Jh,t),n=Ld(-108,48,Kl,Kl+Nd,t),s=e.length,r=n.length,a=new Float32Array(s*r*3),o=[];for(let m=0;m<r;m++)for(let d=0;d<s;d++){let y=(m*s+d)*3;a[y]=e[d],a[y+1]=Ce(e[d],n[m]),a[y+2]=n[m]}for(let m=0;m<r-1;m++)for(let d=0;d<s-1;d++){let y=m*s+d,M=y+1,_=y+s,w=_+1;Math.max(a[y*3+1],a[M*3+1],a[_*3+1],a[w*3+1])<-5||(d+m&1?o.push(y,_,M,M,_,w):o.push(y,_,w,y,w,M))}let l=new de;l.setAttribute("position",new Le(a,3)),l.setIndex(new Le(new Uint32Array(o),1)),l.computeVertexNormals();let c=c_(i),u=new Ae(l,c);u.receiveShadow=!0,u.castShadow=!1,u.matrixAutoUpdate=!1;let f=Ge.quay,h=new Float32Array(f.length/2*3),p=new Float32Array(h.length);for(let m=0;m<f.length/2;m++)h[m*3]=f[m*2],h[m*3+1]=xi,h[m*3+2]=f[m*2+1],p[m*3+1]=1;for(let m=0;m<h.length;m+=9)if((h[m+5]-h[m+2])*(h[m+6]-h[m])-(h[m+3]-h[m])*(h[m+8]-h[m+2])<0)for(let y=0;y<3;y++){let M=h[m+3+y];h[m+3+y]=h[m+6+y],h[m+6+y]=M}let x=new de;x.setAttribute("position",new Le(h,3)),x.setAttribute("normal",new Le(p,3));let b=new Ae(x,c);return b.receiveShadow=!0,b.matrixAutoUpdate=!1,[u,b]}var xi=.46,Ia=(i,t)=>Math.max(xi,Ce(i,t));var Cs=new k,mn=new k,Bd=new jt,kn=new Ut,xe=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}add(t,e,n,s){let r=t.index?t.toNonIndexed():t,a=r.attributes.position,o=r.attributes.normal,l=r.attributes.uv;Bd.getNormalMatrix(e),kn.set(n);for(let c=0;c<a.count;c++){let u=s?s(a.getX(c),a.getY(c),a.getZ(c)):1;Cs.fromBufferAttribute(a,c).applyMatrix4(e),mn.fromBufferAttribute(o,c).applyMatrix3(Bd).normalize(),this.p.push(Cs.x,Cs.y,Cs.z),this.n.push(mn.x,mn.y,mn.z),this.c.push(kn.r*u,kn.g*u,kn.b*u),this.u.push(l?l.getX(c):0,l?l.getY(c):0)}return this}quad(t,e,n,s,r,a,o=2,l=1,c=1){kn.set(a);let u=t.distanceTo(e)/o,f=t.distanceTo(s)/o,h=t.clone().applyMatrix4(r),p=e.clone().applyMatrix4(r),x=n.clone().applyMatrix4(r),b=s.clone().applyMatrix4(r);if(mn.copy(p).sub(h).cross(Cs.copy(b).sub(h)),mn.lengthSq()<1e-14&&(mn.copy(x).sub(p).cross(Cs.copy(b).sub(p)),mn.lengthSq()<1e-14))return this;mn.normalize();for(let[m,d,y,M]of[[h,0,0,l],[p,u,0,l],[x,u,f,c],[h,0,0,l],[x,u,f,c],[b,0,f,c]])this.p.push(m.x,m.y,m.z),this.n.push(mn.x,mn.y,mn.z),this.c.push(kn.r*M,kn.g*M,kn.b*M),this.u.push(d,y);return this}tri(t,e,n,s,r,a=2,o=1){kn.set(r);let l=t.clone().applyMatrix4(s),c=e.clone().applyMatrix4(s),u=n.clone().applyMatrix4(s);mn.copy(c).sub(l).cross(Cs.copy(u).sub(l)).normalize();for(let[f,h]of[[l,t],[c,e],[u,n]])this.p.push(f.x,f.y,f.z),this.n.push(mn.x,mn.y,mn.z),this.c.push(kn.r*o,kn.g*o,kn.b*o),this.u.push((h.x+h.z)/a,h.y/a);return this}box(t,e,n,s,r,a,o,l,c=1,u=2){let f=t/2,h=n/2,p=(x,b,m)=>q(s+x*f,r+(b?e:0),a+m*h);return this.quad(p(-1,0,1),p(1,0,1),p(1,1,1),p(-1,1,1),o,l,u,c,1),this.quad(p(1,0,-1),p(-1,0,-1),p(-1,1,-1),p(1,1,-1),o,l,u,c,1),this.quad(p(1,0,1),p(1,0,-1),p(1,1,-1),p(1,1,1),o,l,u,c,1),this.quad(p(-1,0,-1),p(-1,0,1),p(-1,1,1),p(-1,1,-1),o,l,u,c,1),this.quad(p(-1,1,1),p(1,1,1),p(1,1,-1),p(-1,1,-1),o,l,u),this}geo(){let t=new de,e=(n,s)=>new oe(n,s);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("color",e(this.c,3)),t.setAttribute("uv",e(this.u,2)),t}mesh(t,e=!0,n=!0){let s=new Ae(this.geo(),t);return s.castShadow=e,s.receiveShadow=n,s.matrixAutoUpdate=!1,s}},q=(i,t,e)=>new k(i,t,e),ge=(i=0,t=0,e=0,n=0,s=1)=>new Kt().makeRotationY(n).scale(q(s,s,s)).setPosition(i,t,e),St=new Kt;function gn(i){return()=>(i=i*16807%2147483647,(i-1)/2147483646)}function h_(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new jr(n);return s.wrapS=s.wrapT=Zn,s.anisotropy=4,s}function kd(){return h_(64,64,i=>{let t=i.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)})}var Ql=i=>`vec4(${i.map(t=>t.toFixed(3)).join(",")})`,jl=[[52,-.1,-1],[33,.28,-.96],[20,-.38,-.92],[13,.62,-.78],[8,-.72,-.69],[5.2,.12,-.99]].map(([i,t,e])=>{let n=Math.hypot(t,e),s=2*Math.PI/i;return{kx:t/n*s,kz:e/n*s,w:Math.sqrt(9.81/2*s)}}),zd={sunny:{a:[.03,.04,.05,.05,.035,.022],foam:0,rip:.42},jugo:{a:[.62,.42,.18,.08,.05,.03],foam:.34,rip:.62},bura:{a:[.08,.16,.34,.3,.18,.09],foam:1,rip:1},storm:{a:[1.05,.78,.5,.28,.15,.08],foam:1.15,rip:.95}},Hd=`
  uniform float uA[6], uP[6];
  const vec2 K[6]=vec2[6](${jl.map(i=>`vec2(${i.kx.toFixed(5)},${i.kz.toFixed(5)})`).join(",")});
  uniform sampler2D uDepth,uDepthF;
  float metres(vec2 p){ vec4 a=${Ql(Ge.shore)}, b=${Ql(Ge.far)}; vec2 u=(p-a.xy)/a.zw, f=(p-b.xy)/b.zw; vec2 e=min(u,1.-u), g=min(f,1.-f);
    float d=mix(20.,texture2D(uDepthF,f).r*20.,smoothstep(0.,.04,min(g.x,g.y))); return mix(d,texture2D(uDepth,u).r*20.,smoothstep(0.,.02,min(e.x,e.y))); }
  float open(vec2 p){ return .30+.70*smoothstep(-30.,170.,p.y-p.x*.25); }   // the inner bay is sheltered
  float shoal(float d){ return smoothstep(.1,4.5,d); }`;function u_(i){let t=gn(91),e=new Float32Array(i*i),n=[];for(let x=0;x<46;x++){let b=t()*6.283,m=2+Math.pow(t(),1.5)*26,d=Math.round(Math.cos(b)*m),y=Math.round(Math.sin(b)*m);(d||y)&&n.push([d,y,t()*6.283,1/Math.pow(Math.hypot(d,y),1.15)])}let s=Float32Array.from({length:i},(x,b)=>Math.sin(b/i*6.283185)),r=x=>s[(x%i+i)%i];for(let[x,b,m,d]of n){let y=Math.round(m/6.283*i);for(let M=0;M<i;M++)for(let _=0;_<i;_++)e[M*i+_]+=r(_*x+M*b+y)*d}let a=Array.from({length:150},()=>[t()*i,t()*i]),o=16,l=i/o,c=Array.from({length:o*o},()=>[]);a.forEach(x=>c[(x[1]/l|0)*o+(x[0]/l|0)].push(x));let u=new Uint8Array(i*i*4),f=x=>(x+i)%i,h=0;for(let x of e)h=Math.max(h,Math.abs(x));for(let x=0;x<i;x++)for(let b=0;b<i;b++){let m=(x*i+b)*4,d=(e[x*i+f(b+1)]-e[x*i+f(b-1)])*i/256,y=(e[f(x+1)*i+b]-e[f(x-1)*i+b])*i/256,M=1e9,_=1e9,w=b/l|0,S=x/l|0;for(let C=-2;C<=2;C++)for(let v=-2;v<=2;v++)for(let E of c[(S+C+o)%o*o+(w+v+o)%o]){let R=Math.abs(E[0]-b),I=Math.abs(E[1]-x);R>i/2&&(R=i-R),I>i/2&&(I=i-I);let N=Math.hypot(R,I);N<M?(_=M,M=N):N<_&&(_=N)}u[m]=Math.max(0,Math.min(255,128-d*260)),u[m+1]=Math.max(0,Math.min(255,128-y*260)),u[m+2]=128+e[x*i+b]/h*127,u[m+3]=255*Math.max(0,1-Math.min(1,(Math.min(_,1e3)-M)/(i*.05)))}let p=new qi(u,i,i,En);return p.wrapS=p.wrapT=Zn,p.magFilter=Ve,p.minFilter=di,p.generateMipmaps=!0,p.anisotropy=4,p.needsUpdate=!0,p}function Vd(i,t){let e=zd.sunny.a.slice(),n=jl.map(()=>0),s=u_(t==="low"?128:256),r=new qi(new Uint8Array(4),1,1);r.needsUpdate=!0;let a={uA:{value:e},uP:{value:n},uTime:{value:0},uFoam:{value:0},uRip:{value:.4},uWind:{value:new Ot(-.7,-.7)},uGlow:{value:0},uSunDir:{value:new k(.5,.7,.4)},uSun:{value:new Ut(1,1,1)},uAmb:{value:new Ut(1,1,1)},uMurk:{value:0},uTop:{value:new Ut},uHor:{value:new Ut},uFogColor:{value:new Ut},uFogDensity:{value:6e-4},uDepth:{value:i.depth},uDepthF:{value:i.depthFar},tN:{value:i.near},tF:{value:i.far},tR:{value:s},tM:{value:r},uMir:{value:0},uRes:{value:new Ot(1,1)}},o=new ze({uniforms:a,transparent:!0,defines:t==="low"?{LOW:1}:{},vertexShader:`${Hd} varying vec3 vP; varying float vC;
      void main(){ vec4 w=modelMatrix*vec4(position,1.); float d=metres(w.xz), s=open(w.xz)*shoal(d)*(1.-smoothstep(300.,800.,length(w.xz-cameraPosition.xz))), y=0., m=.0001;
        for(int i=0;i<4;i++){ float f=dot(K[i],w.xz)-uP[i], c=cos(f); y+=uA[i]*(c+uA[i]*length(K[i])*.5*cos(2.*f)); m+=uA[i]; }
        vC=y/m; w.y+=y*s; vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`${Hd}
      uniform float uTime,uFoam,uRip,uGlow,uFogDensity,uMurk,uMir; uniform vec2 uWind,uRes; uniform vec3 uSunDir,uSun,uAmb,uTop,uHor,uFogColor; uniform sampler2D tN,tF,tR,tM;
      varying vec3 vP; varying float vC;
      vec3 bedAt(vec2 p){ vec4 a=${Ql(Ge.near)}, b=${Ql(Ge.far)}; vec2 u=(p-a.xy)/a.zw; vec2 e=min(u,1.-u); float k=smoothstep(0.,.03,min(e.x*2.,e.y));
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
      }`}),l=t==="low"?80:120,c=[0],u=0,f=t==="low"?3.6:2.5;for(;u<2400;)u+=f,c.push(u),u>130&&(f*=1.13);let h=[],p=[];for(let d of c)for(let y=0;y<=l;y++){let M=y/l*Math.PI*2;h.push(Math.cos(M)*d-60,0,Math.sin(M)*d+40)}for(let d=0;d<c.length-1;d++)for(let y=0;y<l;y++){let M=d*(l+1)+y,_=M+l+1;p.push(M,M+1,_,_,M+1,_+1)}let x=new de;x.setAttribute("position",new oe(h,3)),x.setIndex(p);let b=new Ae(x,o);b.frustumCulled=!1,b.matrixAutoUpdate=!1,b.renderOrder=1;let m=(d,y,M)=>{let _=Math.min(1,Math.max(0,(M-d)/(y-d)));return _*_*(3-2*_)};return{mesh:b,U:a,rip:s,step(d,y,M){let _=zd[y],w=M?1:1-Math.exp(-d*.9);for(let S=0;S<6;S++)e[S]+=(_.a[S]-e[S])*w,n[S]=(n[S]+jl[S].w*d)%6283.185307;a.uFoam.value+=(_.foam-a.uFoam.value)*w,a.uRip.value+=(_.rip-a.uRip.value)*w},at(d,y){let M=0;for(let _=0;_<4;_++){let w=jl[_],S=w.kx*d+w.kz*y-n[_];M+=e[_]*Math.cos(S)}return M*(.3+.7*m(-30,170,y-d*.25))*m(.1,4.5,-Ce(d,y)*2)}}}function Gd(i){let t={uTop:{value:new Ut(4165584)},uHor:{value:new Ut(12377328)},uSunDir:{value:new k(0,1,0)},uSunColor:{value:new Ut(16774364)},uSun:{value:1},uCloud:{value:.3},uDark:{value:0},uLit:{value:new Ut(16777215)},uShade:{value:new Ut(10135736)},uStars:{value:0},uTime:{value:0},uFlash:{value:0},uWind:{value:new Ot(.6,-.4)}},e=new ze({uniforms:t,side:ln,depthWrite:!1,depthTest:!0,defines:{OCT:i?3:5},vertexShader:"varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 d; uniform vec3 uTop,uHor,uSunDir,uSunColor,uLit,uShade; uniform float uSun,uCloud,uStars,uTime,uFlash,uDark; uniform vec2 uWind;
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
      }`}),n=new Ae(new Fn(1,24,16),e);return n.frustumCulled=!1,n.renderOrder=-1,n.matrixAutoUpdate=!1,{mesh:n,U:t}}function Wd(i=900){let t=new Float32Array(i*6),e=new Float32Array(i*2);for(let a=0;a<i;a++){let o=Math.random(),l=Math.random(),c=Math.random();t.set([o,l,c,o,l,c],a*6),e[a*2+1]=1}let n=new de;n.setAttribute("position",new Le(t,3)),n.setAttribute("e",new Le(e,1));let s={uV:{value:new k(0,-30,-10)},uO:{value:0},uC:{value:new Ut(14412542)},uCam:{value:new k},uOff:{value:new k}},r=new Jr(n,new ze({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`attribute float e; uniform vec3 uV,uCam,uOff; varying float a;
      void main(){ vec3 b=vec3(70.,42.,70.); vec3 w=mod(position*b+uOff-uCam,b)-b*.5+uCam; w+=uV*e*.032; a=(1.-e)*.8+.2; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`uniform float uO; uniform vec3 uC; varying float a; void main(){ gl_FragColor=vec4(uC,uO*a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}));return r.frustumCulled=!1,r.renderOrder=5,r.visible=!1,{mesh:r,U:s}}var Xd=new de;Xd.setAttribute("position",new Le(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var f_="varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Kh=new ts(-1,1,1,-1,0,1),jh=(i,t)=>{let e=new bs,n=new Ae(Xd,new ze({uniforms:t,vertexShader:f_,fragmentShader:i,depthTest:!1,depthWrite:!1}));return n.frustumCulled=!1,e.add(n),{s:e,U:t,m:n}};function qd(i){let t={type:Mn,depthBuffer:!1},e=new rn(4,4,{type:Mn,samples:4}),n=[0,1,2,3].map(()=>new rn(4,4,t)),s=jh(`varying vec2 u; uniform sampler2D t; uniform vec2 px; uniform float first; void main(){ vec3 c=texture2D(t,u).rgb*.25; for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,(i&1)==0?-1.:1.); c+=texture2D(t,u+o*px*1.1).rgb*.1875; }
    if(first>.5){ c=min(c,vec3(12.)); float b=max(c.r,max(c.g,c.b)); c*=smoothstep(.95,2.2,b); } gl_FragColor=vec4(c,1.); }`,{t:{value:null},px:{value:new Ot},first:{value:0}}),r=jh("varying vec2 u; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,(i&1)==0?-1.:1.); c+=texture2D(t,u+o*px).rgb*.25; } gl_FragColor=vec4(c,.7); }",{t:{value:null},px:{value:new Ot}});r.m.material.blending=Jo,r.m.material.blendSrc=pa,r.m.material.blendDst=Ko,r.m.material.transparent=!0;let a=jh(`varying vec2 u; uniform sampler2D t,b; void main(){ vec3 c=texture2D(t,u).rgb+texture2D(b,u).rgb*.20; vec2 q=u-.5; c*=1.-dot(q,q)*.34; gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`,{t:{value:e.texture},b:{value:n[0].texture}});return{size(o,l){e.setSize(o,l),n.forEach((c,u)=>c.setSize(Math.max(2,o>>u+2),Math.max(2,l>>u+2)))},render(o,l){i.setRenderTarget(e),i.render(o,l);let c=i.autoClear,u=e;for(let f=0;f<4;f++)s.U.t.value=u.texture,s.U.px.value.set(1/u.width,1/u.height),s.U.first.value=f?0:1,i.setRenderTarget(n[f]),i.render(s.s,Kh),u=n[f];i.autoClear=!1;for(let f=3;f>0;f--)r.U.t.value=n[f].texture,r.U.px.value.set(1/n[f].width,1/n[f].height),i.setRenderTarget(n[f-1]),i.render(r.s,Kh);i.autoClear=c,i.setRenderTarget(null),i.render(a.s,Kh)}}}function $d(i){let t=new rn(4,4,{type:Mn}),e=new en,n=new Ee,s=new Ee,r=new yn,a=new k(0,1,0),o=new k(0,.02,0),l=new k,c=new k,u=new Ut;return{rt:t,size(f,h){t.setSize(Math.max(2,f>>1),Math.max(2,h>>1))},render(f,h,p){e.position.copy(h.position),e.position.y=-h.position.y,h.getWorldDirection(l),c.copy(h.position).add(l),c.y=-c.y,e.up.set(0,1,0),e.near=h.near,e.far=h.far,e.fov=h.fov,e.aspect=h.aspect,e.lookAt(c),e.updateMatrixWorld(),e.projectionMatrix.copy(h.projectionMatrix),e.matrixWorldInverse.copy(e.matrixWorld).invert(),r.setFromNormalAndCoplanarPoint(a,o).applyMatrix4(e.matrixWorldInverse),n.set(r.normal.x,r.normal.y,r.normal.z,r.constant);let x=e.projectionMatrix.elements;s.set((Math.sign(n.x)+x[8])/x[0],(Math.sign(n.y)+x[9])/x[5],-1,(1+x[10])/x[14]),n.multiplyScalar(2/n.dot(s)),x[2]=n.x,x[6]=n.y,x[10]=n.z+1,x[14]=n.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert();let b=p.map(d=>d.visible);p.forEach(d=>{d.visible=!1}),i.getClearColor(u);let m=i.getClearAlpha();i.setClearColor(0,0),i.setRenderTarget(t),i.clear(),i.render(f,e),i.setRenderTarget(null),i.setClearColor(u,m),p.forEach((d,y)=>{d.visible=b[y]})}}}var We=.64,d_=(i,t)=>[-(i-700)/2,-(t-150)/2],Yd={konoba:{at:[628,234],h:6.2,awning:[13129021,16050904],shutter:4160099,floors:2,stone:1},bikes:{at:[772,196],h:3.2,awning:[3112872,16050904],shutter:4158353,floors:1},bakery:{at:[821,173],h:6,shutter:10119746,floors:2},boats:{at:[896,150],h:3.1,shutter:3563418,floors:1},workshop:{at:[734,263],h:3.4,shutter:7033152,floors:1,stone:1},apartments:{at:[586,291],h:8.8,shutter:4160099,floors:3,stone:1}},Zd=[16183005,16643814,15785148,16049868,15317138,16314852],Jd=[14077114,13352873,14537664],Kd=[13666915,13007445,14260856,12153690,13600096],jd=[4160099,4158353,9264958,5996362,15262420,7031347],ip=15327181;var Hn={},tc=[],Is=-.57,Vn={x:64.5+Math.sin(Is)*6.6-Math.cos(Is)*.6,z:-22+Math.cos(Is)*6.6+Math.sin(Is)*.6,ry:Is},p_=[[[628,234],{mat:"plain",wall:16180956,floors:2,gable:1,porch:1,hip:!1}],[[640,243],{mat:"stone",wall:13617338,floors:2,dorm:2,vine:1,hip:!1}],[[646,261],{mat:"stone",wall:14208957,floors:3,hip:!0,shutter:15789282}],[[633,251],{mat:"stone",wall:13617338,floors:2,hip:!1}],[[607,264],{mat:"plain",wall:15854560,floors:2,vine:1,roof:11823434,hip:!1}],[[588,249],{mat:"plain",wall:14654086,floors:2,hip:!1,shutter:15789282}],[[707,252],{mat:"plain",wall:16249060,floors:2,twin:1,hip:!1,shutter:15328472}],[[706,241],{open:1}],[[821,173],{mat:"brick",wall:12610128,floors:3,balc:2,hip:!1}],[[808,181],{mat:"stone",wall:14471096,floors:2,porch:1,hip:!1}],[[796,183],{mat:"plain",wall:16052198,floors:2,tent:15235118}],[[761,207],{mat:"plain",wall:16050650,floors:2,hip:!0,balc:1,shutter:3106899}],[[734,263],{mat:"plain",wall:15984328,floors:2,hip:!1}],[[500,182],{mat:"stone",wall:13813424,floors:1,h:4.2,hip:!1}],[[598,209],{front:1,mat:"stone",wall:12563100,floors:1,h:3.6}],[[603,216],{front:1,mat:"stone",wall:12168600,floors:2,h:5.2}],[[597,221],{front:1,mat:"stone",wall:12760738,floors:2,h:6.2}],[[591,226],{front:1,mat:"stone",wall:13154720,floors:2,h:6.6}],[[586,231],{front:1,mat:"stone",wall:13483942,floors:3,h:8}]];function sp(){let i=gn(21),t=Ge.houses.map((s,r)=>{let[a,o,l,c,u,f,h,p,x,b]=s,m=-u*Math.PI/180;l<c&&([l,c]=[c,l],m+=Math.PI/2);let d=x-a,y=b-o;Math.sin(m)*d+Math.cos(m)*y<0&&(m+=Math.PI);let M=l*c*4,_=M<60,w=_&&p<7,S=_?1:M>170?3:i()<.75?2:3;return{i:r,x:a,z:o,w:l/We,d:c/We,ry:m,tx:d,tz:y,y:Math.max(xi,f+.1),drop:(h-f)/We+3,shore:p,area:M,kiosk:w,floors:S,h:_?2.7:S*2.75+.3,mat:i()<.42?"stone":"plain",wall:0,roof:Kd[i()*Kd.length|0],shutter:jd[i()*jd.length|0],hip:!_&&i()<.5,k:i()}});for(let s of t)s.wall=s.mat==="stone"?Jd[s.k*3|0]:Zd[s.k*Zd.length|0];let e=s=>{let[r,a]=d_(...s);return t.reduce((o,l)=>Math.hypot(l.x-r,l.z-a)<Math.hypot(o.x-r,o.z-a)?l:o)},n=e([571,194]);t.splice(t.indexOf(n),1);for(let[s,r]of p_){let a=e(s);if(Object.assign(a,r,{look:1}),r.open){a.kiosk=!0;continue}a.kiosk=!1,r.floors&&!r.h&&(a.h=r.floors*2.75+.3),r.front&&Math.abs(Math.cos(a.ry)*Math.sin(Is)-Math.sin(a.ry)*Math.cos(Is))<.7&&([a.w,a.d]=[a.d,a.w],a.ry+=Math.PI/2)}for(let s in Yd){let r=Yd[s],a=e(r.at),o=a.look;Object.assign(a,{id:s,awning:r.awning,kiosk:!1}),o||Object.assign(a,{h:r.h,floors:r.floors,shutter:r.shutter,hip:!1}),r.stone&&!o&&(a.mat="stone",a.wall=Jd[2]),a.d=Math.max(a.d,4),a.w=Math.max(a.w,6),Hn[s]=a}return tc=t,t}var Qd=()=>({stone:new xe,ruin:new xe,plain:new xe,brick:new xe,roof:new xe,quay:new xe,misc:new xe,glow:new xe}),zn=4,rp={stone:2.7,plain:4.5,brick:2.4};function wr(i,t,e,n,s,r,a,o,l,c){let u=new Kt().multiplyMatrices(r,ge(t,e,n,s)),f=l?.5:.74,h=l?.62:1.12,p=.5+o()*.65,x=!l&&o()<.3,b=c?15986402:ip;i.misc.box(f+.3,.12,.17,0,-h/2-.12,.05,u,b),i.misc.box(f+.22,.13,.1,0,h/2,.03,u,b);for(let m of[-1,1])i.misc.box(.1,h,.1,m*(f/2+.05),-h/2,.03,u,b,.9);if(x){for(let m of[-1,1])for(let d=0;d<zn;d++)i.misc.quad(q(m*f/4-f/4+.015,-h/2+d*h/zn,.06),q(m*f/4+f/4-.015,-h/2+d*h/zn,.06),q(m*f/4+f/4-.015,-h/2+(d+1)*h/zn,.045),q(m*f/4-f/4+.015,-h/2+(d+1)*h/zn,.045),u,a,2,1,.72);return}if(i.glow.quad(q(-f/2,-h/2,.02),q(f/2,-h/2,.02),q(f/2,h/2,.02),q(-f/2,h/2,.02),u,16777215,2,p,p*.8),!l){i.misc.box(.045,h,.03,0,-h/2,.03,u,16052196),i.misc.box(f,.04,.03,0,h*.12,.03,u,16052196);for(let m of[-1,1]){let d=m*(f/2+.29);for(let y=0;y<zn;y++)i.misc.quad(q(d-.18,-h/2+y*h/zn,.09),q(d+.18,-h/2+y*h/zn,.09),q(d+.18,-h/2+(y+1)*h/zn,.07),q(d-.18,-h/2+(y+1)*h/zn,.07),u,a,2,1,.7)}}}function m_(i,t,e,n,s){let a=t.w/2+.38,o=t.d/2+.38,l=Math.min(2.7,t.d*.27+.25),c=n-.1,u=t.hip?Math.max(.05,a-o*.95):a,f=i.roof,h=3.2,p=.9,x=1.04;f.quad(q(-a,c,o),q(a,c,o),q(u,n+l,0),q(-u,n+l,0),e,s,h,p,x),f.quad(q(a,c,-o),q(-a,c,-o),q(-u,n+l,0),q(u,n+l,0),e,s,h,p,x);let b=(m,d)=>{let y=d.clone().sub(m),M=y.length(),_=new Kt().lookAt(new k,y,q(0,1,0)).setPosition(m);i.misc.box(.2,.12,M,0,-.03,-M/2,new Kt().multiplyMatrices(e,_),13208166,.8)};if(t.hip){f.quad(q(a,c,o),q(a,c,-o),q(u,n+l,-.01),q(u,n+l,.01),e,s,h,p,x),f.quad(q(-a,c,-o),q(-a,c,o),q(-u,n+l,.01),q(-u,n+l,-.01),e,s,h,p,x);for(let m of[-1,1])for(let d of[-1,1])b(q(m*a,c,d*o),q(m*u,n+l,0))}else for(let m of[1,-1])t.B.tri(q(m*t.w/2,n,m*t.d/2),q(m*t.w/2,n,-m*t.d/2),q(m*t.w/2,n+l*.94,0),e,t.wall,rp[t.mat],.98);u>.1&&b(q(-u,n+l,0),q(u,n+l,0));for(let m of[-1,1])i.misc.box(2*a,.13,.1,0,c-.13,m*(o-.05),e,11102282);if(!t.hip)for(let m of[-1,1])for(let d of[-1,1])b(q(m*(a-.08),c,d*o),q(m*(a-.08),n+l,0));return l}function Qh(i,t,e,n,s,r,a,o,l,c,u,f,h,p){let x=a*.32,b=.16;t.box(a,o,l,n,s,r-l/2,e,c,.9,f),t.tri(q(n-a/2,s+o,r),q(n+a/2,s+o,r),q(n,s+o+x,r),e,c,f);for(let m of[-1,1]){let d=q(n+m*(a/2+b),s+o-b*.64,r+b),y=q(n+m*(a/2+b),s+o-b*.64,r-l),M=q(n,s+o+x,r+b),_=q(n,s+o+x,r-l);m>0?i.roof.quad(d,y,_,M,e,u,3.2,.92,1.03):i.roof.quad(y,d,M,_,e,u,3.2,.92,1.03)}p&&wr(i,n,s+o*.52,r,0,e,7031347,h,!0)}function tp(i,t,e){let n=ge(t.x,t.y,t.z,t.ry,t.scale||We),{w:s,h:r,d:a}=t,o=t.floors,l=r/o,c=t.B=i[t.mat]||i.plain,u=rp[t.mat],f=a/2;if(t.open){i.roof.quad(q(-s/2,2.3,f+.4),q(s/2,2.3,f+.4),q(s/2,3.2,-a/2),q(-s/2,3.2,-a/2),n,t.roof,3.2);for(let M=0;M<=5;M++)i.stone.box(.32,2.35,.32,(M/5-.5)*(s-.4),0,f,n,15129800,.8);i.stone.box(s,.75,.2,0,0,f,n,15129800,.8);return}if(c.box(s,r,a,0,0,0,n,t.wall,.8,u),i.stone.box(s+.16,t.drop||3,a+.16,0,-(t.drop||3)+.12,0,n,12892320,.7,2.7),t.kiosk){i.roof.quad(q(-s/2-.4,r,f+.5),q(s/2+.4,r,f+.5),q(s/2+.4,r+.7,-a/2-.3),q(-s/2-.4,r+.7,-a/2-.3),n,t.roof,3.2);return}if(t.mat==="stone")for(let M of[-1,1])for(let _ of[-1,1])for(let w=0;zn>1&&w<r/.55-.5;w++)i.misc.box(w%2?.34:.5,.5,w%2?.5:.34,M*(s/2-(w%2?.13:.21)),w*.55,_*(a/2-(w%2?.21:.13)),n,w%3?14866628:14076595,.9);if(t.mat==="brick"){for(let M=0;M<=o;M++)i.misc.box(s+.08,.28,a+.08,0,M*l-.1,0,n,11775652);for(let M of[-1,0,1])for(let _ of[-1,1])i.misc.box(.3,r,.12,M*(s/2-.12),0,_*(a/2+.02),n,11775652)}let h=m_(i,t,n,r,t.roof),p=Math.max(1,Math.round(s/2.3)),x=t.mat!=="stone",b=p>>1;for(let M=0;M<o;M++)for(let _=0;_<p;_++){let w=(_-(p-1)/2)*(s/p),S=M*l+l*.55;M===0&&_===b?(i.misc.box(1.2,2.05,.12,w,0,f+.02,n,ip),i.misc.box(.92,1.88,.16,w,0,f+.04,n,t.shutter,.7),i.misc.box(1.5,.16,.5,w,0,f+.25,n,14208180)):wr(i,w,S,f,0,n,t.shutter,e,!1,x),e()<.8&&wr(i,w,S,-f,Math.PI,n,t.shutter,e,!1,x)}let m=a>5?2:1;for(let M of[-1,1])for(let _=0;_<o;_++)for(let w=0;w<m;w++)wr(i,M*s/2,_*l+l*.58,(w-(m-1)/2)*a*.5,M*Math.PI/2,n,t.shutter,e,!t.k||t.k<.6,x);c.box(.6,1.1,.6,s*.24,r+h*.5,-a*.12,n,t.wall,.9,u),i.misc.box(.8,.1,.8,s*.24,r+h*.5+1.1,-a*.12,n,12088666);for(let M of[-1,1])i.misc.box(.12,.24,.6,s*.24+M*.24,r+h*.5+1.2,-a*.12,n,12088666);if(t.dorm)for(let M=0;M<t.dorm;M++)Qh(i,c,n,(M-(t.dorm-1)/2)*s*.28+s*.06,r+h*.24,f*.72,1.05,.85,1.7,t.wall,t.roof,u,e,!0);if(t.gable&&(Qh(i,c,n,0,r-.2,f+.06,s*.34,1.05,f,t.wall,t.roof,u,e,!1),i.glow.quad(q(-s*.13,r-1,f+.09),q(s*.13,r-1,f+.09),q(s*.13,r+.35,f+.09),q(-s*.13,r+.35,f+.09),n,16777215,2,.6,.5)),t.twin)for(let M of[-1,1])Qh(i,c,n,M*s*.36,0,f+1.5,s*.25,r-.3,1.6+f,t.wall,t.roof,u,e,!1),wr(i,M*s*.36-.6,l*1.5,f+1.5,0,n,t.shutter,e,!0,1),wr(i,M*s*.36+.6,l*1.5,f+1.5,0,n,t.shutter,e,!0,1);let d=(M,_,w)=>{i.misc.box(_,.06,.07,0,M+.88,w,n,15328472);for(let S=0;S<=_/.34;S++)i.misc.box(.05,.88,.05,-_/2+S*.34,M,w,n,15328472)},y=t.balc||(!t.id&&!t.look&&o>1&&t.k>.5?1:0);for(let M=1;M<=y&&M<o;M++){let _=s*(y>1||t.k>.75?.94:.52),w=l*(o-M);if(i.misc.box(_,.16,1.2,0,w-.08,f+.6,n,14274751,.8),d(w+.08,_,f+1.15),e()<.6)for(let S=0;S<5;S++)e()<.6&&i.misc.box(.5,.75,.03,-_*.38+S*_*.18,w+.24,f+1.2,n,[16053488,7316424,14840411,15777888][e()*4|0])}if((t.porch||!t.id&&!t.look&&t.area>90&&t.k<.28)&&(i.roof.quad(q(-s*.5,2.25,f+2.3+.3),q(s*.5,2.25,f+2.3+.3),q(s*.5,2.95,f),q(-s*.5,2.95,f),n,t.roof,3.2,.9,1.02),i.misc.box(s,.14,.12,0,2.1,f+2.3+.2,n,11102282),t.id!=="konoba"))for(let _=0;_<=4;_++)i.stone.box(.26,2.2,.26,(_/4-.5)*(s-.5),0,f+2.3,n,15129800,.8);if(t.vine){for(let M=0;M<=4;M++)i.misc.box(.1,2.35,.1,(M/4-.5)*s*.9,0,f+2.2,n,7162931),i.misc.box(.08,.1,2.4,(M/4-.5)*s*.9,2.35,f+1.15,n,7162931);for(let M=0;M<9;M++)i.misc.add(new Nn(.62+e()*.3,1),new Kt().multiplyMatrices(n,ge((e()-.5)*s*.9,2.5,f+.5+e()*1.7).scale(q(1.3,.42,1))),e()<.5?6258490:8231754,(_,w)=>.7+w*.3)}if(t.tent&&(i.misc.quad(q(-s*.46,2.1,f+1.5),q(s*.46,2.1,f+1.5),q(s*.46,2.7,f),q(-s*.46,2.7,f),n,t.tent),i.misc.box(s*.92,.3,.05,0,1.85,f+1.5,n,t.tent)),x&&e()<.6&&i.misc.box(.62,.45,.24,s*.36,l*(o-1)+.35,f+.14,n,15527660,.85),e()<.7)for(let M of[-1,1]){let _=M*(s/2-.55);i.misc.add(new Ze(.24,.17,.4,7).translate(0,.2,0),new Kt().multiplyMatrices(n,ge(_,0,f+.6)),12083774),i.misc.add(new Nn(.4,1).translate(0,.72,0),new Kt().multiplyMatrices(n,ge(_,0,f+.6)),e()<.5?13130374:6785087,(w,S)=>.62+S*.4)}}function ep(i,t,e,n,s,r,a,o,l){let c=i.u.length;i.quad(t,e,n,s,r,a,l,.7,1);let u=t.distanceTo(e);[[0,t.y],[u,e.y],[u,n.y],[0,t.y],[u,n.y],[0,s.y]].forEach(([f,h],p)=>{i.u[c+p*2]=(o+f)/l,i.u[c+p*2+1]=h/l})}function Ps(i,t,e,n,s,r,a,o=12827304,l=1){let c=gn(r),u=0,f=[0];for(let y=1;y<t.length;y++)f.push(u+=Math.hypot(t[y][0]-t[y-1][0],t[y][1]-t[y-1][1]));let h=Math.ceil(u/.3),p=[],x=2.9,b=0;for(let y=0;y<=h;y++)b=b*.78+((c()-.5)*.36-(c()<.04?.5:0))*l,p.push(Math.max(.3,e(y/h)+b));let m=y=>{let M=t[Math.max(0,y-1)],_=t[Math.min(t.length-1,y+1)],w=Math.hypot(_[0]-M[0],_[1]-M[1])||1;return[-(_[1]-M[1])/w,(_[0]-M[0])/w]},d=y=>{let M=1;for(;M<f.length-1&&f[M]<y;)M++;let _=(y-f[M-1])/(f[M]-f[M-1]||1),w=t[M-1],S=t[M],C=m(M-1),v=m(M),E=C[0]+(v[0]-C[0])*_,R=C[1]+(v[1]-C[1])*_,I=Math.hypot(E,R)||1;return[w[0]+(S[0]-w[0])*_,w[1]+(S[1]-w[1])*_,E/I,R/I]};for(let y=0;y<h;y++){let M=d(y/h*u),_=d((y+1)/h*u),w=a&&a((y+.5)/h),S=(E,R,I)=>q(E[0]+E[2]*R*n/2,I,E[1]+E[3]*R*n/2),C=y/h*u,v=(E,R,I,N)=>{ep(i.ruin,S(M,1,E),S(_,1,E),S(_,1,I),S(M,1,R),s,o,C,x),ep(i.ruin,S(_,-1,E),S(M,-1,E),S(M,-1,R),S(_,-1,I),s,o,u-C-u/h,x),i.ruin.quad(S(M,1,R),S(_,1,I),S(_,-1,I),S(M,-1,R),s,14209214,x),E>0&&i.ruin.quad(S(M,-1,E),S(_,-1,E),S(_,1,E),S(M,1,E),s,9274484,x),(N||y===0)&&i.ruin.quad(S(M,-1,E),S(M,1,E),S(M,1,R),S(M,-1,R),s,11774357,x),(N||y===h-1)&&i.ruin.quad(S(_,1,E),S(_,-1,E),S(_,-1,I),S(_,1,I),s,11774357,x)};w?(w[0]>-1&&v(-2,w[0],w[0]),p[y]>w[1]+.2&&v(w[1],p[y],p[y+1],!0)):v(-2,p[y],p[y+1],a&&(a((y-.5)/h)||a((y+1.5)/h)))}}var Sr=(i,t,e,n)=>s=>{let r=Math.abs(s-i)/t;return r<1?[e,n-(1-Math.sqrt(1-r*r))*Math.min(1.1,n-e)]:null},np=(...i)=>t=>{for(let e of i){let n=e(t);if(n)return n}return null};function g_(i){let t=Math.max(xi,Ce(Vn.x,Vn.z))-.1,e=ge(Vn.x,t,Vn.z,Vn.ry,.92),n=(o,l,c,u,f,h)=>Array.from({length:h+1},(p,x)=>{let b=u+(f-u)*x/h;return[o+Math.cos(b)*c,l+Math.sin(b)*c]}),s=Math.PI,r=(o,l,c)=>{let u=Math.min(1,Math.max(0,(c-o)/(l-o)));return u*u*(3-2*u)};Ps(i,[[-5.6,-.2],[-5.9,2.2],[-4.3,3.3],[-3.9,4.6],[-1.6,5.5],[1.4,5.8],[4.2,5.2],[6.3,3.4],[6.9,1]],o=>{let l=8.3-Math.abs(o-.36)*7,c=8.2-Math.abs(o-.76)*9,u=r(.4,.5,o)*(1-r(.6,.7,o));return Math.max(1.3,(o<.55?l:c)*(1-u)+1.5*u)},.95,e,51,null,10721928),Ps(i,n(.9,-4.4,6.3,s*1.03,s*1.97,22),o=>10.6-r(.86,1,o)*3.2,.95,e,80,null,9800828,.45),Ps(i,[[-9.2,-4.6],[-5.4,-4.6]],()=>10.1,.95,e,81,Sr(.62,.17,1.8,7.6),9866621,.45),Ps(i,[[-9.2,-4.6],[-9.4,-8.6]],o=>10-o*2,.9,e,82,null,9866621,.6),Ps(i,[[-5.2,-9.4],[-2.2,-14.5],[1,-19.8]],o=>10.8+o*2.2-r(.93,1,o)*2,.85,e,83,Sr(.72,.035,5.2,7.6),11247755,.5),Ps(i,[[-6,2.6],[-11.4,2.2]],o=>4-o*.7+Math.sin(o*8)*.3,.7,e,90,np(Sr(.2,.09,0,2.4),Sr(.47,.1,0,2.3)),11116170),Ps(i,[[-14,2.2],[-20.4,1.6],[-20.8,-1.6]],o=>4-o*.6+Math.sin(o*11)*.25,.7,e,91,np(Sr(.3,.06,0,2.2),Sr(.88,.05,1.5,2.7)),11313806);let a=gn(5);for(let o=0;o<26;o++){let l=(a()-.5)*12,c=-7+a()*11;i.ruin.box(.3+a()*.6,.2+a()*.35,.3+a()*.5,l,-.05,c,new Kt().multiplyMatrices(e,ge(0,0,0,0)),12169116,.8,2.9)}}function ap(i,t){zn=t.mat.stone_n?4:1;let e=gn(9),n=Qd();tc.forEach(R=>tp(n,R,e)),g_(n);let s=Ge.wall;for(let R=0;R<s.length-2;R+=2){let I=q(s[R],-2.4,s[R+1]),N=q(s[R+2],-2.4,s[R+3]),H=N.clone().setY(xi),U=I.clone().setY(xi);Ce((I.x+N.x)/2,(I.z+N.z)/2)>.62||(n.quay.quad(I,N,H,U,St,14208180,1.8,.5,1),n.quay.quad(N,I,U,H,St,14208180,1.8,.5,1))}let r=Ge.coast,a=R=>{let I=r[Math.max(0,R-1)],N=r[Math.min(r.length-1,R+1)],H=Math.hypot(N[0]-I[0],N[1]-I[1])||1,U=-(N[1]-I[1])/H,D=(N[0]-I[0])/H;return Ce(r[R][0]+U*5,r[R][1]+D*5)>Ce(r[R][0]-U*5,r[R][1]-D*5)&&(U=-U,D=-D),[U,D]},o=[13666915,13481610,13666915,15776060,14206880],l=-9,c=[];for(let R=6;R<r.length-4;R++){let[I,N]=r[R];if(R-l<5||e()<.45)continue;let[H,U]=a(R),D=I-H*2.6,Y=N-U*2.6;if(Ce(D,Y)>.6||Math.hypot(D-5,Y+33)<11||Math.hypot(D-Vn.x,Y-Vn.z)<14||tc.some(Tt=>Math.hypot(Tt.x-D,Tt.z-Y)<Math.max(Tt.w,Tt.d)*We*.62+2.2)||["konoba","bikes","boats"].some(Tt=>Math.hypot(Hn[Tt].x-D,Hn[Tt].z-Y)<11))continue;l=R;let Q=Math.atan2(H,U),ct=ge(D,xi,Y,Q),J=5+e()*3.5,at=o[e()*5|0],ft=at===13666915?n.roof:n.misc;c.push([D,Y]),ft.quad(q(-J/2,1.35,1.9),q(J/2,1.35,1.9),q(J/2,1.85,-1.7),q(-J/2,1.85,-1.7),ct,at,2),n.misc.quad(q(J/2,1.34,1.9),q(-J/2,1.34,1.9),q(-J/2,1.84,-1.7),q(J/2,1.84,-1.7),ct,9402972);for(let Tt of[-1,0,1])for(let P of[-1,1])n.misc.box(.1,P>0?1.36:1.8,.1,Tt*(J/2-.2),0,P*1.6,ct,8018492);for(let Tt=0;Tt<6;Tt++)n.misc.box(.55,.4,.55,-J/2+.8+Tt%3*(J-1.6)/2,0,Tt>2?.8:-.7,ct,Tt%2?16183264:12159582)}let u=[16053490,16053490,3159612,9410204,3104655,11680300,14926394],f=Ge.street;for(let R=4;R<f.length-3;R+=1){if(e()<.62)continue;let I=f[R],N=f[R+1],H=Math.atan2(N[0]-I[0],N[1]-I[1]),U=I[0]+Math.cos(H)*1.75,D=I[1]-Math.sin(H)*1.75,Y=e()<.2;if(tc.some(J=>Math.hypot(J.x-U,J.z-D)<Math.min(J.w,J.d)*We*.5+1.4))continue;let Q=ge(U,Ia(U,D),D,H),ct=Y?16053490:u[e()*u.length|0];n.misc.box(.86,Y?.78:.36,Y?2.3:2,0,.14,0,Q,ct,.75),Y?n.misc.box(.88,.26,.5,0,.6,.75,Q,2239024):n.misc.box(.74,.27,1.05,0,.5,-.1,Q,2239024)}for(let R=0;R<16;R++){let I=10+(e()*(r.length-20)|0),[N,H]=a(I),U=r[I][0]-N*1.5,D=r[I][1]-H*1.5;if(!(Ce(U,D)>.6||c.some(Y=>Math.hypot(Y[0]-U,Y[1]-D)<5)||Math.hypot(U-Vn.x,D-Vn.z)<13))for(let Y=0;Y<3;Y++){let Q=ge(U+H*Y*.62,xi+.12,D-N*Y*.62,Math.atan2(N,H)+.2);n.misc.add(new Fn(1,7,5).scale(.2,.12,1.05),Q,[15250730,14172975,15235626,3903416][e()*4|0],(ct,J)=>.75+J*2)}}let h=[],p=new xe,x=(R,I,N,H=!0)=>{H&&(n.misc.box(.08,1.9,.08,R,I,N,St,3488061),n.glow.box(.17,.26,.17,R,I+1.92,N,St,16777215,1.3),p.quad(q(R-3.4,I+.07,N+3.4),q(R+3.4,I+.07,N+3.4),q(R+3.4,I+.07,N-3.4),q(R-3.4,I+.07,N-3.4),St,16777215,6.8)),h.push(R,I+(H?2.05:0),N)};for(let R=5;R<r.length-3;R+=5){let[I,N]=a(R),H=r[R][0]-I*.7,U=r[R][1]-N*.7;Ce(H,U)<.6&&x(H,xi,U)}let b={glow:kd()},m=R=>{let I=new jn({vertexColors:!0});return R&&(I.map=t.mat[R],I.color.setScalar(1.55),t.mat[R+"_n"]&&(I.normalMap=t.mat[R+"_n"],I.normalScale.set(1.1,1.1))),I},d={misc:m(),glow:new Xi({vertexColors:!0,color:3359309}),halo:new $i({map:b.glow,color:16757611,size:3,transparent:!0,opacity:0,depthWrite:!1,blending:ss}),disc:new Xi({map:b.glow,color:16754002,transparent:!0,opacity:0,depthWrite:!1,blending:ss,fog:!1})},y={stone:m("stone"),ruin:m("ruin"),plain:m("plaster"),brick:m("brick"),roof:m("roof"),quay:m("quay")},M={};for(let R of["konoba","bikes","workshop"]){let I=Hn[R],N=new li;N.position.set(I.x,I.y,I.z),N.rotation.y=I.ry,N.scale.setScalar(We),i.add(N);let H=M[R]={group:N};if(I.awning){let U=new xe,D=9,Y=I.w*.94;for(let Q=0;Q<D;Q++){let ct=(Q-(D-1)/2)*(Y/D);U.box(Y/D,.07,1.75,ct,0,.87,St,I.awning[Q%2]),U.box(Y/D,.26,.05,ct,-.2,1.73,St,I.awning[Q%2])}H.awning=U.mesh(d.misc),H.awning.matrixAutoUpdate=!0,H.awning.position.set(0,2.5,I.d/2+.04),H.awning.rotation.x=.26,N.add(H.awning)}{let U=Qd();tp(U,{x:R==="workshop"?-I.w/2-1.6:I.w/2-1.5,y:R==="workshop"?0:I.h+.15,z:0,ry:0,scale:1,w:2.8,h:2.3,d:2.8,drop:R==="workshop"?3:.6,floors:1,mat:I.mat==="brick"?"plain":I.mat,wall:I.wall,look:1,area:50,hip:!1,roof:I.roof,shutter:I.shutter,id:1,k:.3},e),H.annex=new li;for(let D of["stone","plain","roof"])U[D].p.length&&H.annex.add(U[D].mesh(y[D]));H.annex.add(U.misc.mesh(d.misc),U.glow.mesh(d.glow,!1,!1)),H.annex.visible=!1,N.add(H.annex)}{let U=new xe,D=I.d/2+.4,Y=Math.min(2.6,I.d*.27+.25),Q=(ct,J)=>q(ct,I.h+Y*J+.05,D*(1-J));U.quad(Q(-1.7,.2),Q(.5,.12),Q(.7,.82),Q(-1.5,.9),St,4161456),U.quad(Q(1,.3),Q(2,.26),Q(1.95,.7),Q(1.05,.74),St,4008994),H.tarp=U.mesh(d.misc),H.tarp.visible=!1,N.add(H.tarp)}}let _=Hn.konoba,w=ge(_.x,_.y,_.z,_.ry,We);for(let R=0;R<14;R++){let I=R/13,N=q((I-.5)*8,2.9-Math.sin(I*Math.PI*2)**2*.35,_.d/2+3.4).applyMatrix4(w);x(N.x,N.y,N.z,!1)}{let R=new xe;for(let I of[-4,0,4])R.box(.08,2.95,.08,I,0,_.d/2+3.4,St,7162931);M.konoba.poles=R.mesh(d.misc),M.konoba.group.add(M.konoba.poles)}for(let R in y)n[R].p.length&&i.add(n[R].mesh(y[R]));i.add(n.misc.mesh(d.misc),n.glow.mesh(d.glow,!1,!1));let S=p.mesh(d.disc,!1,!1);S.renderOrder=2,i.add(S);let C=new de;C.setAttribute("position",new oe(h,3));let v=new Ss(C,d.halo);v.renderOrder=4,v.matrixAutoUpdate=!1,i.add(v);let E=Object.entries(Hn).map(([R,I])=>{let N=new Ae(new Zi((I.w+1)*We,(I.h+2.4)*We,(I.d+3)*We));return N.position.set(I.x,I.y+(I.h/2+1)*We,I.z),N.rotation.y=I.ry,N.updateMatrixWorld(),N.userData.id=R,N});return{mats:d,parts:M,hit:E,tex:b,sea:a,overlays:[S,v]}}var La={uSwayT:{value:0},uSway:{value:.03},uDir:{value:new Ot(0,-1)}};function op(i){let t=new jn({vertexColors:!0});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,La),e.vertexShader=`varying vec3 vO; uniform float uSwayT,uSway; uniform vec2 uDir;
`+e.vertexShader.replace("#include <project_vertex>",`
      vec4 mvPosition=instanceMatrix*vec4(transformed,1.); vO=mvPosition.xyz; float ph=instanceMatrix[3].x*.31+instanceMatrix[3].z*.43;
      float hh=max(0.,transformed.y); float g=.6+.55*sin(uSwayT*1.7+ph)+.2*sin(uSwayT*4.3+ph*2.+transformed.x*2.);
      mvPosition.xz+=uDir*uSway*g*hh*hh*${i.toFixed(3)}; mvPosition=modelViewMatrix*mvPosition; gl_Position=projectionMatrix*mvPosition;`),e.fragmentShader=`varying vec3 vO; float w1,w2; float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
      float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float dl=length(vViewPosition0()); w1=1.-smoothstep(140.,330.,dl); w2=1.-smoothstep(55.,130.,dl);
      float c=1.; if(w1>0.) c*=mix(1.,.38+1.24*n3(vO*vec3(1.9,2.6,1.9)),w1); if(w2>0.) c*=mix(1.,.5+1.*n3(vO*6.5),w2)*mix(1.,.6+.8*n3(vO*19.),w2*w2); diffuseColor.rgb*=c;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      if(w2>0.){ vec3 q=vO*4.2; vec3 j=vec3(n3(q),n3(q+17.3),n3(q+41.7))-.5; float rim=abs(dot(normal,normalize(vViewPosition))); if(rim<.36&&n3(vO*13.)*.75+rim<.52*w2) discard; normal=normalize(normal+j*1.5*w2); }`).replace(/vViewPosition0\(\)/g,"vO-cameraPosition")},t}function Er(i,t,e,n,s,r,a,o,l,c){let u=new Nn(1,c),f=u.attributes.position,h={};for(let M=0;M<f.count;M++){let _=[f.getX(M),f.getY(M),f.getZ(M)].map(S=>S.toFixed(2)).join(),w=h[_]=h[_]||.74+a()*.46;f.setXYZ(M,f.getX(M)*w,f.getY(M)*w,f.getZ(M)*w)}let p=new Ut(o),x=new Ut(l),b=ge(t,e,n).scale(q(s,r,s)),m=i.c.length,d=i.u.length,y=i.p.length;i.add(u,b,16777215);for(let M=0;M<f.count;M++){let _=Math.min(1,Math.max(0,f.getY(M)*.6+.42)),w=p.clone().lerp(x,_);i.c[m+M*3]=w.r,i.c[m+M*3+1]=w.g,i.c[m+M*3+2]=w.b,i.u[d+M*2]=(i.p[y+M*3]+i.p[y+M*3+1]*.7)*.3,i.u[d+M*2+1]=(i.p[y+M*3+2]+i.p[y+M*3+1]*.5)*.3}}function lp(i,t){let e=gn(42),n={p:[new xe,new xe],m:[new xe,new xe]},s=4018736,r=9674844,a=3622956,o=7373388,l=(_,w,S)=>{_.add(new Ze(.035,.075,1.5,6,1,!0).translate(0,.62,0),St,7296064);for(let C=0;C<4;C++){let v=C*1.57+.4;_.add(new Ze(.014,.032,.75,4,1,!0).translate(0,.37,0).rotateZ(.85).rotateY(v),new Kt().makeTranslation(0,1.05,0),7296064)}for(let C=0;C<w;C++){let v=C*2.4,E=.78*Math.sqrt((C+.4)/w),R=S*(1.12-E*.35)*(.85+e()*.3);Er(_,Math.cos(v)*E,1.95-E*E*.75+(e()-.5)*.12,Math.sin(v)*E,R,R*.66,e,s,r,1)}};l(n.p[0],7,.5);let c=new xe;l(c,19,.34),Er(n.p[1],0,1.62,0,1.06,.72,e,s,r,0),Er(n.p[1],.3,1.95,.05,.6,.46,e,s,r,0),Er(n.m[0],0,.42,0,1,.82,e,a,o,1),Er(n.m[0],.45,.62,-.3,.55,.5,e,a,o,0),Er(n.m[1],0,.42,0,1.1,.92,e,a,o,0);let u={p:n.p.map(_=>_.geo()),m:n.m.map(_=>_.geo()),b:[c.geo(),n.p[1].geo()]},f={p:op(.05),m:op(.03)};f.b=f.p;let h=new Map,p=96,x=cs.length/4*t|0;for(let _=0;_<x;_++){let w=_*4,S=cs[w]/20-1e3,C=cs[w+1]/20-1e3,v=Math.floor(S/p)+","+Math.floor(C/p);h.has(v)||h.set(v,{p:[],m:[],b:[]}),h.get(v)[cs[w+3]>=1e3?"p":"m"].push([S,C,cs[w+2]/200,cs[w+3]%1e3/999])}for(let[_,w,S]of[[641,214,2.7],[633,209,2.4],[648,221,2.5],[624,203,2.2],[656,227,2],[549,178,2.7],[544,169,2.3],[557,184,1.9],[688,262,1.8],[779,206,1.7]]){let C=-(_-700)/2,v=-(w-150)/2,E=Math.floor(C/p)+","+Math.floor(v/p);h.has(E)||h.set(E,{p:[],m:[],b:[]}),h.get(E).b.push([C,v,S,_%10/10])}let b=new Kt,m=new sn,d=q(0,1,0),y=new Ut,M=[];for(let _ of h.values())for(let w of["p","m","b"]){let S=_[w];if(!S.length)continue;let C=new Dn,v=new Ri(u[w][0],f[w],S.length);S.forEach(([E,R,I,N],H)=>{let U=Ce(E,R)-.15;b.compose(q(E,U,R),m.setFromAxisAngle(d,N*40),q(I*1.12,I*(.95+N*.4),I*1.12)),v.setMatrixAt(H,b),y.setRGB(.92+N*.34,.95+N*.26,.88+N*.2),v.setColorAt(H,y),C.expandByPoint(q(E-3,U-1,R-3)),C.expandByPoint(q(E+3,U+6,R+3))}),v.boundingSphere=C.getBoundingSphere(new Un),v.castShadow=!0,v.matrixAutoUpdate=!1,i.add(v),M.push({im:v,lod:u[w],kind:w,s:v.boundingSphere})}return{update(_){for(let w of M){let S=_.position.distanceTo(w.s.center)-w.s.radius,C=S>(w.kind==="b"?130:48)?1:0;w.im.geometry!==w.lod[C]&&(w.im.geometry=w.lod[C]),w.im.castShadow=w.kind!=="m"?S<260:S<60}}}}var Vt=16250351,Ye=11567957,Ls=1450540,dp=2046550,_i=13225424,Ua=2830390,An=(i,t,e)=>i+(t-i)*e,Di=(i,t=0,e=1)=>Math.max(t,Math.min(e,i));function vi(i,t){let{L:e,W:n,H:s,D:r=.35,tr:a=.8,sheer:o=.35,rake:l=.5,full:c=2.3,x:u=0,y:f=0,z:h=0,top:p=Vt,band:x=dp,boot:b=8007466,deck:m=Ye,n:d=12,rail:y=16777215,line:M=.8,open:_=0}=t,w=D=>n/2*(D<.42?An(a,1,Math.sin(D/.42*Math.PI/2)):Math.pow(Math.max(0,1-Math.pow((D-.42)/.58,c)),.85)),S=D=>s*(1+o*Math.pow(Math.max(0,D-.3)/.7,2)+.08*Math.pow(Math.max(0,.3-D)/.3,2)),C=D=>r*Math.pow(Math.max(0,Math.sin(Math.PI*Di(.12+D*.88))),.5),v=(D,Y,Q)=>{let ct=S(D),J=C(D),at=Di((ct-Y)/(ct+J));return q(u+Q*w(D)*Math.pow(Math.max(0,1-Math.pow(at,3.2)),.6)*(1-.1*at),f+Y,h+(D-.5)*e+l*Math.pow(D,5)*(1-at)*.55)},E=D=>{let Y=S(D);return[Y,Y*M,s*.26,s*.14,-C(D)*.45,-C(D)]},R=[p,p,x,b,b];t.stripe&&(R[0]=t.stripe);let I=(D,Y,Q)=>{let J=v(Di(D+.02),Y,Q).sub(v(Di(D-.02),Y,Q)),at=v(D,Y+.03,Q).sub(v(D,Y-.03,Q)),ft=J.cross(at);return ft.x*Q<0&&ft.negate(),D>.985&&ft.set(Q*.5,.05,.9),ft.normalize()},N=new Ut,H=(D,Y)=>{i.p.push(D.x,D.y,D.z),i.n.push(Y.x,Y.y,Y.z),i.c.push(N.r,N.g,N.b),i.u.push(0,0)};for(let D of[1,-1])for(let Y=0;Y<d;Y++){let Q=Y/d,ct=(Y+1)/d,J=E(Q),at=E(ct);for(let X=0;X<5;X++){N.set(R[X]);let K=[v(Q,J[X],D),I(Q,J[X],D)],nt=[v(ct,at[X],D),I(ct,at[X],D)],rt=[v(ct,at[X+1],D),I(ct,at[X+1],D)],_t=[v(Q,J[X+1],D),I(Q,J[X+1],D)];for(let Ft of D>0?[K,rt,_t,K,nt,rt]:[K,_t,rt,K,rt,nt])H(...Ft)}let ft=v(Q,J[0],D),Tt=v(ct,at[0],D),P=ft.clone(),O=Tt.clone();P.x=u+(ft.x-u)*.9,O.x=u+(Tt.x-u)*.9,D<0?i.quad(ft,Tt,O,P,St,y):i.quad(Tt,ft,P,O,St,y);let G=-s*(_||.1),pt=P.clone().setY(P.y+G),$=O.clone().setY(O.y+G);if(D<0?i.quad(P,O,$,pt,St,_?y:14605007,2,1,.7):i.quad(O,P,pt,$,St,_?y:14605007,2,1,.7),D>0){let X=K=>q(2*u-K.x,K.y,K.z);i.quad(pt,X(pt),X($),$,St,m)}}let U=E(0);for(let D=0;D<5;D++){N.set(R[D]).multiplyScalar(.88);let Y=[v(0,U[D+1],1),v(0,U[D+1],-1),v(0,U[D],-1),v(0,U[D],1)],Q=q(0,0,-1);for(let ct of[0,1,2,0,2,3])H(Y[ct],Q)}return S}function ve(i,t,e,n,s,r,a,o={}){let{tw:l=.84,f:c=.5,a:u=.12,win:f,x:h=0,roof:p=a}=o,x=(y,M=0)=>{let _=t/2*An(1,l,y)+M,w=r-e/2+u*y*n-M,S=r+e/2-c*y*n+M,C=s+n*y;return[q(h-_,C,w),q(h+_,C,w),q(h+_,C,S),q(h-_,C,S)]},b=(y,M,_)=>{for(let w=0;w<4;w++){let S=(w+1)%4;i.quad(y[S],y[w],M[w],M[S],St,_,2,.94,1)}},m=x(0),d=x(1);b(m,d,a),i.quad(d[0],d[3],d[2],d[1],St,p),f&&b(x(f[0],.012),x(f[1],.012),Ls)}function ue(i,t,e,n,s,r=n,a=5){let o=e.clone().sub(t),l=o.length();i.add(new Ze(r,n,l,a,1,!0).translate(0,l/2,0),new Kt().makeRotationFromQuaternion(new sn().setFromUnitVectors(q(0,1,0),o.normalize())).setPosition(t),s)}var x_=[14840411,15921126,3899041,15774796,5940620,14248586];function $e(i,t,e,n,s,r){let a=x_[s%6],o=r?.42:.62;i.add(new Ze(.09,.13,o,5,1,!0).translate(0,o/2,0),ge(t,e,n),a),i.add(new ia(.115,1).translate(0,o+.1,0),ge(t,e,n),13212276)}function Li(i,t,e,n,s,r=.42){for(let a of[-1,1]){ue(i,q(a*t,s+r,e),q(a*t,s+r,n),.018,_i,.018,4);for(let o=e;o<=n+.01;o+=(n-e)/Math.max(1,Math.round((n-e)/1.1)))ue(i,q(a*t,s,o),q(a*t,s+r,o),.014,_i,.014,3)}}function cp(i,t,e,n,s,r){let l=(c,u)=>{let f=c/7,h=u/4,p=t.clone().lerp(e,f),x=n.clone().lerp(e,f),b=p.lerp(x,h);return b.x+=s*Math.sin(Math.PI*Math.pow(h,.75))*Math.sin(Math.PI*Math.min(1,.18+f*.8)),b};for(let c=0;c<7;c++)for(let u=0;u<4;u++){let f=[l(c,u),l(c,u+1),l(c+1,u+1),l(c+1,u)],h=c%2?.965:1;i.quad(f[0],f[1],f[2],f[3],St,r,2,h,h),i.quad(f[1],f[0],f[3],f[2],St,r,2,h,h);for(let p=i.n.length-36;p<i.n.length;p+=3)i.n[p]*=.45,i.n[p+1]=.8,i.n[p+2]*=.45}}var hp=(i,t,e,n,s,r,a,o=2.4)=>{ue(i,q(0,e,t),q(0,n,t),.045,15329249,.03,6);for(let l of[.45,.72])ue(i,q(-.5,n*l,t-.05),q(.5,n*l,t-.05),.02,15329249,.02,4);ue(i,q(0,n,t),s,.012,_i,.012,3),ue(i,q(0,n,t),r,.012,_i,.012,3);for(let l of[-1,1])ue(i,q(0,n*.97,t),q(l*.5,n*.72,t-.05),.01,_i,.01,3),ue(i,q(l*.5,n*.72,t-.05),q(l*.82,.6,t-.1),.01,_i,.01,3);ue(i,q(0,e+.95,t-.05),q(0,e+1,t-o),.045,15329249),a&&ue(i,q(0,e+1.08,t-.1),q(0,e+1.1,t-o+.1),.13,a,.08,6)},up=(i,t,e,n,s=.2)=>{i.add(new Ji(s,.018,4,10),ge(t,e,n),Ua),i.box(.05,s,.05,t,e-s,n,St,Vt)},fp=(i,t,e)=>{i.box(.18,.3,.22,t,.32,e,St,Ua),i.box(.08,.5,.1,t,-.15,e,St,4870232)},bn={sloop:i=>t=>{let e=i?15327954:3102336;vi(t,{L:6,W:1.95,H:.56,D:.3,tr:.82,rake:.5,sheer:.3,top:i?dp:Vt,band:i?14275782:3102336,deck:15328472}),ve(t,1.12,2.5,.27,.54,.55,Vt,{f:2.4,tw:.78,win:[.3,.78]}),t.box(1.3,.03,1.75,0,.51,-1.75,St,Ye);for(let n of[-1,1])t.box(.3,.16,1.5,n*.52,.53,-1.6,St,15854816);for(let n of[-1,1])up(t,n*.33,.86,-2.25,.17);t.box(.3,.2,.42,0,.53,-1.7,St,Ye),ve(t,1.15,.5,.36,.8,-.72,e,{f:.9,tw:.8}),t.box(1.35,.04,1.2,0,1.5,-1.9,St,e);for(let n of[-1,1])for(let s of[-2.4,-1.4])ue(t,q(n*.62,.56,s),q(n*.62,1.5,s),.016,_i,.016,3);hp(t,.75,.8,8.6,q(0,.8,3.3),q(0,.62,-2.95),e),ue(t,q(0,1,3.15),q(0,8,.95),.045,Vt,.02,5),Li(t,.86,-2.6,1.4,.56,.32),t.box(.5,.05,.3,0,.72,2.5,St,Ua)},sails:i=>{cp(i,q(0,1.85,.68),q(0,8.4,.72),q(.42,1.85,-1.75),.34,16776436),cp(i,q(0,.95,3.2),q(0,7.9,.95),q(.62,1.1,.15),.42,16512746),$e(i,.32,.62,-2.45,2),$e(i,-.5,.62,-1.5,0,1),$e(i,.5,.62,-1.3,3,1)},cat:i=>{for(let t of[-1,1])vi(i,{L:6.8,W:.78,H:.72,D:.25,tr:.7,rake:.1,sheer:.12,full:2.8,x:t*1.45,band:10335426,deck:15526109,n:10});i.box(2.5,.34,4.2,0,.36,-.9,St,Vt,.6),i.box(3,.03,1.7,0,.71,-2.1,St,Ye),i.quad(q(-1.15,.6,2.5),q(1.15,.6,2.5),q(1.1,.62,1.25),q(-1.1,.62,1.25),St,5858155),ue(i,q(-1.45,.66,2.55),q(1.45,.66,2.55),.05,_i),ve(i,3,2.9,.78,.7,.1,Vt,{f:1.5,tw:.84,win:[.28,.82]}),i.box(2.9,.07,1.9,0,1.5,-1.9,St,Vt);for(let t of[-1,1])ue(i,q(t*1.3,.72,-2.7),q(t*1.3,1.5,-2.7),.035,Vt);i.box(1.5,.2,.5,0,.72,-2.6,St,15854816),i.box(.8,.26,.5,-.5,.72,-1.9,St,Ye),hp(i,.55,1.45,9.8,q(0,.7,2.5),q(0,1.55,-2.75),3950672,2.9),ue(i,q(0,.9,2.45),q(0,9.2,.75),.07,Vt,.03,5),up(i,.95,1.85,-1,.17),$e(i,.6,.74,-2.2,1),$e(i,-1,.74,-2.5,4,1)},cruiser:i=>{vi(i,{L:5.6,W:1.95,H:.66,D:.25,tr:.92,rake:.8,sheer:.35,band:2830390,deck:15526109,line:.62}),ve(i,1.45,2.6,.55,.66,.35,Vt,{f:2.3,tw:.8,win:[.35,.9]}),i.box(1.5,.03,1.6,0,.62,-1.8,St,Ye),ve(i,1.2,1.3,.1,1.22,-.2,Vt,{}),ve(i,1.1,.12,.28,1.3,.35,Ls,{f:.7}),i.box(.95,.18,.34,0,1.3,-.55,St,15854816),i.box(1.3,.2,.42,0,.64,-2.35,St,15854816),i.box(1.2,.09,1,0,.98,1.3,St,15194559),i.box(1.7,.05,.42,0,.14,-2.95,St,Ye);for(let t of[-1,1])ue(i,q(t*.72,.7,-1.1),q(t*.5,1.9,-.8),.04,Vt);ue(i,q(-.5,1.9,-.8),q(.5,1.9,-.8),.04,Vt),Li(i,.72,.6,1.9,.8,.22)},rib:i=>{for(let t of[-1,1])ue(i,q(t*.42,.22,-1.1),q(t*.42,.24,.55),.15,14211542,.15,7),ue(i,q(t*.42,.24,.5),q(0,.36,1.25),.15,14211542,.12,7);i.box(.62,.05,1.8,0,.1,-.2,St,9410460),i.box(.28,.42,.24,0,.12,-.1,St,Vt),i.box(.5,.2,.22,0,.12,-.62,St,Ua),fp(i,0,-1.2),$e(i,0,.16,-.42,1),$e(i,.12,.16,.4,3,1)},pasara:(i,t)=>e=>{vi(e,{L:2.7,W:1.08,H:.36,D:.16,tr:.34,rake:.18,sheer:.5,top:i,stripe:t,band:t,boot:6237994,deck:10252358,rail:8213554,n:9,open:.45,line:.72});for(let n of[-.75,.1,.7])e.box(n>.5?.6:.88,.05,.2,0,.3,n,St,9134659);e.box(.32,.26,.42,0,.2,-.32,St,12093530),fp(e,0,-1.38),e.add(new Ji(.16,.05,5,9).rotateX(Math.PI/2),ge(.12,.27,.42),4165498);for(let n of[-1,1])e.add(new Fn(.08,6,4),ge(n*.56,.24,-.1),15235119)},fisher:i=>{vi(i,{L:5.2,W:1.75,H:.68,D:.35,tr:.7,rake:.4,sheer:.55,top:3108751,stripe:Vt,band:Vt,deck:10252358,rail:8213554,open:.3}),ve(i,1.05,1.15,.95,.5,.55,Vt,{f:.12,tw:.92,win:[.52,.85],roof:3108751}),i.box(1.15,.05,1.3,0,1.45,.5,St,3108751),ue(i,q(0,1.5,.35),q(0,2.7,.3),.03,14272932);for(let t of[-1,1])ue(i,q(t*.62,.5,-2),q(t*.45,1.6,-2.15),.035,15235119);ue(i,q(-.45,1.6,-2.15),q(.45,1.6,-2.15),.035,15235119),i.add(new Ze(.24,.24,.8,9).rotateZ(Math.PI/2),ge(0,.76,-1.45),4165498);for(let[t,e,n]of[[-.45,-.55,15235119],[.42,-.6,3899041],[.4,-.95,15921126]])i.box(.36,.2,.28,t,.5,e,St,n);$e(i,-.3,.5,-.95,5)},yacht:i=>{let t=vi(i,{L:19,W:4.3,H:1.55,D:.7,tr:.88,rake:2.2,sheer:.4,top:2242123,stripe:Vt,band:14275782,deck:Ye,n:18,line:.72});for(let e of[-1,1])for(let n=0;n<7;n++)i.box(.03,.2,.75,e*(2.1-Math.max(0,n-4)*.13),.72,-4.2+n*1.35,St,Ls);ve(i,3.7,10,1.1,1.45,0,Vt,{f:1.6,tw:.95,win:[.3,.82]}),ve(i,3.9,11.6,.12,2.55,-.9,Vt,{roof:Ye}),ve(i,3.1,6.6,1,2.67,0,Vt,{f:1.7,tw:.93,win:[.28,.82]}),ve(i,3.2,7.6,.1,3.67,-.5,Vt,{roof:14999249}),ve(i,1.9,1.5,.35,3.77,1.1,Ls,{f:1.2});for(let e of[-1,1])ue(i,q(e*1.3,3.77,-2.2),q(e*.9,5,-1.5),.12,Vt);ve(i,2.4,1.6,.14,4.95,-1.4,Vt),i.add(new Fn(.34,8,6),ge(.6,5.35,-1.4),Vt),ue(i,q(0,5.05,-1.4),q(0,6.4,-1.5),.04,Vt),i.add(new Ze(.72,.72,.28,12),ge(0,3.9,-2.9),Vt),i.add(new ta(.6,12).rotateX(-Math.PI/2),ge(0,4.05,-2.9),5227478),i.box(3.7,.12,1.5,0,.32,-10,St,Ye);for(let e of[-1,0,1])i.box(.62,.16,1.5,e,1.5,-7.1,St,15854816);i.box(1.6,.3,.8,0,2.7,-4.6,St,Ye),Li(i,1.85,-6.6,-3.4,2.67),Li(i,1.55,5.4,7.4,t(.86)-.1),$e(i,.9,2.7,-4.4,1),$e(i,-.8,1.5,-6.2,3),$e(i,.3,4,-2.8,5,1)},my:i=>{let t=vi(i,{L:11,W:2.9,H:1,D:.45,tr:.92,rake:1.6,sheer:.42,band:2830390,deck:15526109,n:14,line:.6});for(let e of[-1,1])for(let n of[-1.6,-.1,1.3])i.box(.03,.2,.95,e*(n>1?1.43:1.44),.5,n,St,Ls);i.box(2.3,.03,2.6,0,.95,-4,St,Ye),ve(i,2.35,5.6,.85,.96,0,Vt,{f:2.6,tw:.86,win:[.26,.86]}),ve(i,2.6,6.4,.1,1.81,-1.4,Vt,{roof:Ye}),ve(i,1.9,.14,.4,1.9,1.55,Ls,{f:.8}),i.box(1.7,.3,.45,0,1.91,.75,St,15854816),i.box(1.9,.24,.5,0,1.91,-3.9,St,15854816),i.box(.9,.3,.5,0,1.91,-2.9,St,Ye);for(let e of[-1,1])ue(i,q(e*1.15,1.9,-2.6),q(e*.95,3.05,-1.9),.08,Vt),ue(i,q(e*1.05,1.9,.9),q(e*.9,3.05,.4),.045,Vt),ue(i,q(e*1.05,.95,-4.4),q(e*1.15,1.8,-4.3),.05,Vt);ve(i,2.2,3.2,.12,3.05,-.8,Vt),ue(i,q(0,3.15,-1.3),q(0,3.9,-1.5),.04,Vt),i.add(new Fn(.2,7,5),ge(.5,3.3,-1.2),Vt),i.box(2.5,.08,1,0,.2,-5.95,St,Ye),i.box(1.6,.12,1.5,0,t(.78)-.12,2.9,St,15194559),Li(i,1.1,1.8,4,t(.75)-.08,.3),i.box(1.3,.22,.45,0,.96,-5,St,15854816),$e(i,.5,.97,-3.6,1),$e(i,-.5,1.92,-3.4,0,1)},mega:i=>{let t=vi(i,{L:25,W:5,H:1.9,D:.8,tr:.9,rake:1.4,sheer:.3,full:2.7,band:2111052,deck:Ye,n:20,line:.7});for(let e of[-1,1])for(let n=0;n<9;n++)i.box(.03,.24,.9,e*(2.46-Math.max(0,n-5)*.09),.85,-7+n*1.6,St,Ls);ve(i,4.4,14.5,1.15,1.8,-1.5,Vt,{f:1.2,tw:.96,win:[.28,.82]}),ve(i,4.6,16.5,.12,2.95,-2.6,Vt,{roof:Ye}),ve(i,3.8,10.5,1.05,3.07,-1.6,Vt,{f:1.4,tw:.95,win:[.26,.84]}),ve(i,4,12,.12,4.12,-2.6,Vt,{roof:Ye}),ve(i,3,6,.95,4.24,-1.4,Vt,{f:1.8,tw:.92,win:[.26,.84]}),ve(i,3.1,6.8,.1,5.19,-1.8,Vt);for(let e of[-1,1])ue(i,q(e*1.2,5.2,-2.6),q(e*.6,6.5,-2),.12,Vt);ve(i,1.8,1.4,.14,6.45,-1.9,Vt);for(let e of[-1,1])i.add(new Fn(.36,8,6),ge(e*.6,6.85,-1.9),Vt);ue(i,q(0,6.5,-1.9),q(0,8,-2),.05,Vt),i.add(new Ze(1.75,1.75,.08,20),ge(0,t(.8)+.02,7.7),7174272),i.add(new ra(1.25,1.4,20).rotateX(-Math.PI/2),ge(0,t(.8)+.075,7.7),15921126);for(let e of[-1,1])i.box(.14,.02,1.2,e*.35,t(.8)+.065,7.7,St,15921126);i.box(.6,.02,.14,0,t(.8)+.066,7.7,St,15921126),i.box(4.2,.12,1.8,0,.36,-13.2,St,Ye),i.box(2.2,.1,1.3,0,1.82,-10.6,St,Vt),i.box(1.9,.02,1,0,1.92,-10.6,St,5227478);for(let e of[-1.5,0,1.5])i.box(.62,.16,1.4,e,3.08,-9.6,St,15854816);Li(i,2.15,-10.4,-7,3.08),Li(i,1.85,-8.2,-5,4.24),$e(i,1,3.08,-8.4,1),$e(i,-.9,1.82,-9.3,3),$e(i,.4,4.24,-6.4,5),$e(i,-.6,4.24,-6.2,2,1)},plank:i=>{i.box(1.1,.07,5,0,.75,0,St,9410460);for(let t of[-.55,.55]){ue(i,q(t,1.25,-2.4),q(t,1.25,2.4),.02,_i,.02,4);for(let e of[-2.4,0,2.4])ue(i,q(t,.8,e),q(t,1.25,e),.02,_i,.02,3)}},ferry:i=>{vi(i,{L:19,W:5.2,H:1.5,D:.6,tr:.96,rake:.6,sheer:.16,full:4.2,top:Vt,stripe:2779804,band:2779804,boot:5909288,deck:7305856,n:14,open:.35,line:.62});for(let t of[-1,1]){i.box(.42,1.3,12.5,t*2.2,1.2,-1.4,St,Vt,.9);for(let e=0;e<9;e++)i.box(.46,.42,.7,t*2.2,1.7,-6.8+e*1.3,St,3228495)}i.box(4.9,.14,11,0,2.5,-1.6,St,Vt),ve(i,4.3,6.6,1.05,2.64,-1.4,Vt,{f:.3,tw:.97,win:[.35,.78]}),i.box(4.7,.1,8.4,0,3.69,-1.9,St,15001316),ve(i,5,1.5,.9,3.79,1.2,Vt,{f:-.25,tw:.98,win:[.4,.86]}),i.box(5.1,.07,1.7,0,4.69,1.2,St,Vt);for(let t of[-1,1])ve(i,.55,1.1,1.25,3.79,-4.6,2779804,{x:t*1.5,a:.3,tw:.9,roof:Ua}),i.box(.5,.36,1.7,t*2.35,3.85,-2.4,St,15235119);ue(i,q(0,4.7,1),q(0,6.4,.8),.06,Vt),i.box(1.2,.07,.12,0,5.6,.85,St,Vt),i.quad(q(-1.5,1.35,8.9),q(1.5,1.35,8.9),q(1.4,2.9,9.3),q(-1.4,2.9,9.3),St,9411235),i.quad(q(1.5,1.35,8.88),q(-1.5,1.35,8.88),q(-1.4,2.9,9.28),q(1.4,2.9,9.28),St,9411235);for(let[t,e,n]of[[-.9,6.4,13129021],[.7,5.6,15921126],[.8,3.4,3899041]])ve(i,.85,1.9,.34,1.12,e,n,{x:t}),ve(i,.75,1.1,.28,1.46,e-.1,n,{x:t,f:.7,a:.4,win:[.1,.9]});Li(i,2.3,-6,1.9,3.79);for(let t=0;t<14;t++)$e(i,-1.8+t*1.37%3.6,3.79,-4+t*2.3%3.8,t,t%3===0)},pax:i=>{for(let e of[-1,1])vi(i,{L:17.5,W:1.45,H:1.2,D:.45,tr:.92,rake:.7,sheer:.18,full:3,x:e*2,band:14721338,boot:2306364,deck:14672608,n:13});i.box(3.4,.6,13,0,.65,-1.6,St,Vt,.6),i.box(5.3,.1,15,0,1.22,-1.2,St,14672608),ve(i,5.1,12.4,1.15,1.32,0,Vt,{f:2.2,tw:.94,win:[.3,.8]}),ve(i,5.14,12.2,.12,1.36,0,14721338,{f:0}),i.box(4.9,.1,11.4,0,2.47,-1.2,St,15001316),ve(i,3.4,2.4,.9,2.57,2.7,Vt,{f:1.4,tw:.9,win:[.3,.88]}),Li(i,2.35,-6.6,1.4,2.57),i.box(4.6,.06,5.4,0,3.85,-2.4,St,16447728);for(let e of[-1,1])for(let n of[-4.9,-2.4,.1])ue(i,q(e*2.1,2.57,n),q(e*2.1,3.85,n),.035,Vt);let t=0;for(let e=-6.2;e<1.2;e+=.85){for(let n of[-1,1])i.box(1.6,.18,.26,n*1.1,2.57,e,St,2779804);for(let n of[-1.7,-1.2,-.65,.6,1.1,1.65])t++*7%11<7&&$e(i,n,2.62,e+.03,t,1)}ue(i,q(0,3.47,2.2),q(0,5,1.8),.06,Vt),i.box(1,.06,.12,0,4.4,1.95,St,Vt);for(let e of[-1,1])i.box(.8,.06,.8,e*2,1.25,-8.3,St,Ye);for(let e=0;e<5;e++)$e(i,-1.8+e*.9,1.32,-7.3+e%2*.5,e+2)}},tu=[[-640,104],[-470,108],[-300,106],[-190,90],[-110,66],[-52,38]],pp=-1.1;function Tr(i,t){let e=new na(i.map(([a,o])=>q(a,0,o)),!!t,"centripetal"),n=e.getLength(),s=Math.max(12,Math.round(n/5)),r=e.getSpacedPoints(s);return{x:r.map(a=>a.x),z:r.map(a=>a.z),n:s,len:n,closed:t}}var Da=(i,t=0)=>{for(let e=t;e<=i.n;e++)if(Ce(i.x[e],i.z[e])>pp)return!1;return!0},Ds={x:0,z:0,d:0};function Ar(i,t){let e=t/i.len;e=i.closed?(e%1+1)%1:Di(e);let n=Math.min(i.n-1e-4,e*i.n),s=n|0,r=n-s,a=i.closed?(s+2)%i.n:Math.min(i.n,s+2),o=Math.max(0,s-(i.closed?0:1));return Ds.x=i.x[s]+(i.x[s+1]-i.x[s])*r,Ds.z=i.z[s]+(i.z[s+1]-i.z[s])*r,Ds.d=Math.atan2(i.x[a]-i.x[o],i.z[a]-i.z[o]),Ds}var ec=(i,t,e)=>{let n=(t-i)%6.28318;return n>Math.PI&&(n-=6.28318),n<-Math.PI&&(n+=6.28318),i+n*e};function mp(i,t,e,n,s,r,a){let o=gn(2207),l={},c=new sn,u=new Kn(0,0,0,"YXZ"),f=q(0,0,0),h=q(1,1,1),p=new Kt,x=(g,F,V,j,dt)=>{let vt=new xe;F(vt);let et=new Ri(vt.geo(),t,V);et.castShadow=et.receiveShadow=!0,et.frustumCulled=!1,et.matrixAutoUpdate=!1,et.count=0,et.instanceMatrix.setUsage(ls),i.add(et),l[g]={m:et,L:j,W:dt,max:V,n:0}};x("sloopA",bn.sloop(!1),24,6,1.9),x("sloopB",bn.sloop(!0),14,6,1.9),x("sails",bn.sails,10,6,1.9),x("cat",bn.cat,24,6.8,3.7),x("my",bn.my,24,11,2.9),x("cruiser",bn.cruiser,4,5.6,1.9),x("rib",bn.rib,12,2.6,1),x("plank",bn.plank,1,4,1),x("pasA",bn.pasara(16184040,3108751),12,2.7,1.1),x("pasB",bn.pasara(3899041,16184040),12,2.7,1.1),x("fisher",bn.fisher,5,5.2,1.7),x("yacht",bn.yacht,14,19,4.3),x("mega",bn.mega,4,25,5),x("ferry",bn.ferry,1,19,5.2),x("pax",bn.pax,1,17.5,5.4);let b=0,m=0,d=1;function y(g,F,V,j,dt=1,vt=0,et=1){let B=l[g];if(B.n>=B.max)return;let tt=Math.cos(j),xt=Math.sin(j),ut=B.L*dt*.42,A=Math.max(.8,B.W*dt*.5),ht=n.at(F+xt*ut,V+tt*ut),gt=n.at(F-xt*ut,V-tt*ut),wt=n.at(F+tt*A,V-xt*A),z=n.at(F-tt*A,V+xt*A);return f.set(F,(ht+gt)*.5,V),u.set(Math.atan2(gt-ht,2*ut)*.9,j,Math.atan2(wt-z,2*A)*.5*et+vt,"YXZ"),h.setScalar(dt),p.compose(f,c.setFromEuler(u),h),p.toArray(B.m.instanceMatrix.array,B.n++*16),g!=="sails"&&g!=="plank"&&r.shade.put(F-b*B.L*.09,.07,V-m*B.L*.09,j,B.W*dt*.72,B.L*dt*.6,.55*d),f.y}let M=[],_=[];{let g=[],F=[],V=gn(8),j=Ge.coast,dt=(B,tt)=>Math.hypot(B,tt+25)<16||Math.hypot(B-Vn.x,tt-Vn.z)<16,vt=["my","sloopA","cat","sloopB","my","cat","sloopA"],et=0;for(let B=6;B<j.length-5;B++){if(B%19>12)continue;let tt=vt[et%7],xt=tt==="my"?.8+V()*.18:.9+V()*.22,ut=l[tt].L*xt,A=l[tt].W*xt,ht=j[B],[gt,wt]=s(B),z=ut/2+1.1,yt=ht[0]+gt*z,lt=ht[1]+wt*z;Ce(ht[0]+gt*2.4,ht[1]+wt*2.4)>-.5||Ce(yt,lt)>-1||Ce(yt+gt*ut*.5,lt+wt*ut*.5)>-1.3||dt(yt,lt)||g.some(Mt=>{let bt=Mt.x-yt,mt=Mt.z-lt;return Math.abs(bt*wt-mt*gt)<(Mt.w+A)/2+.45&&Math.hypot(bt,mt)<(Mt.l+ut)/2})||(g.push({x:yt,z:lt,ry:Math.atan2(gt,wt),s:xt,w:A,l:ut,o:V(),id:tt}),et++)}for(let B=9;B<j.length-4;B+=4+(V()*5|0)){let tt=j[B],[xt,ut]=s(B),A=tt[0]+xt*2,ht=tt[1]+ut*2;Ce(A,ht)>-.35||Math.hypot(A+6,ht+23)<5||g.some(gt=>Math.abs((gt.x-A)*ut-(gt.z-ht)*xt)<gt.w/2+.8&&Math.hypot(gt.x-A,gt.z-ht)<gt.l)||F.push({x:A,z:ht,ry:Math.atan2(xt,ut)+Math.PI+(V()-.5)*.35,id:V()<.55?"pasA":"pasB",o:V()*9,s:.95+V()*.2})}g.sort((B,tt)=>B.o-tt.o),M.push(...g.slice(0,a?14:30)),_.push(...F.slice(0,20))}let w=Tr([[-120,78],[-250,98],[-430,108],[-540,128],[-520,156],[-380,164],[-200,152],[-60,122],[-34,92]],!0),S=Tr([[-20,66],[-140,88],[-330,122],[-400,146],[-250,150],[-90,132],[30,108],[40,84]],!0),C=Da(w),v=Da(S),E=Tr([...tu,[-27,10],[-8,-7],[.4,-23.6]]),R=[],I=(g,F,V)=>{for(let[j,dt]of[[E,0],[w,-4],[S,-4]])for(let vt=0;vt<=j.n;vt++)if(Math.hypot(j.x[vt]-g,j.z[vt]-F)<V+dt)return!0;return!1},N=(g,F,V)=>{if(I(g,F,Math.max(10,V+4))||M.some(j=>Math.hypot(j.x-g,j.z-F)<V+j.l*.6+2)||R.some(j=>Math.hypot(j.x-g,j.z-F)<V+j.gap))return null;for(let j=0;j<6.28;j+=.79)if(Ce(g+Math.cos(j)*V,F+Math.sin(j)*V)>pp-.3)return null;for(let j of[6,5,4,3,2,1]){if(tu[j-1][0]>g-14)continue;let dt=Tr([...tu.slice(0,j),[g,F]]);if(Da(dt))return dt}return null},H=(g,F,V,j,dt=1)=>{for(let vt=0;vt<60;vt++){let et=An(j[0],j[1],o()),B=An(j[2],j[3],o()),tt=N(et,B,F);if(tt)return R.push({id:g,gap:F,o:V,x:et,z:B,r:tt,s:dt,d:tt.len,want:!0,wait:0,ry:o()*6,ph:o()*9,v:0}),R[R.length-1]}return null},U=[-24,52,-8,40],D=[-85,62,-12,80],Y=[-210,60,30,125],Q=[-300,10,70,135],ct=[-460,-90,66,175],J=M.length+(a?12:27),at={s:0,cat:0,my:0},ft=[];for(let g of M)at[g.id[0]==="s"?"s":g.id]++;let Tt=Math.max(2,Math.round(J*.1));for(let g=0;g<Tt;g++)ft.push(H(g%2?"yacht":"mega",g%2?13:14.5,.4+g/Tt*.5,g?ct:[-230,-100,74,130],g%2?1.15+o()*.15:.95+o()*.2));let P=Math.max(0,Math.round(J*.3)-at.my),O=Math.ceil(P*.7);for(let g=0;g<O;g++)ft.push(H("yacht",10,.3+g/O*.6,Q,.74+o()*.12)||H("yacht",10,.3+g/O*.6,ct,.76));let G=Array(P-O).fill("my");for(let g of["cat","s"])for(let F=Math.round(J*.3)-at[g];F>0;F--)G.push(g);for(let g=G.length-1;g>0;g--){let F=o()*(g+1)|0;[G[g],G[F]]=[G[F],G[g]]}G.forEach((g,F)=>{let V=g==="s"?o()<.35?"sloopB":"sloopA":g,j=(F+.5)/G.length,dt=.92+o()*.2,vt=g==="my"?7.5:g==="cat"?6:5;H(V,vt,j,g!=="my"&&F%3<2?U:F%3?D:Y,dt)||H(V,vt,j,Y,dt)||H(V,vt,j,ct,dt)});let pt=[];for(let g=0;g<5;g++)pt.push({id:g%2?"sloopB":"sloopA",r:w,s:w.len*g/5,v:2.4+o()*.7,sail:1,o:(g+.5)/5,k:0});for(let g=0;g<3;g++)pt.push({id:g===1?"rib":"cruiser",r:S,s:S.len*g/3,v:6.5+g,o:.35+g*.25,k:0});let $=[];for(let g of[..._].sort((F,V)=>F.x-V.x)){if($.length>=3)break;if($.some(et=>Math.hypot(et.x-g.x,et.z-g.z)<30))continue;let F=-Math.sin(g.ry),V=-Math.cos(g.ry),j=g.x+F*3.4,dt=g.z+V*3.4,vt=Tr([[j,dt],[j+F*14,dt+V*14],[An(j,-110,.55),An(dt,66,.75)],[-180,92],[-300,112+$.length*14]]);Ce(j,dt)>-.7||!Da(vt)||M.some(et=>Math.hypot(et.x-j,et.z-dt)<4)||$.push({x:j,z:dt,r:vt,d:0,st:0,t:4+$.length*11,ry:g.ry})}let X=[];{let g=Ge.coast;for(let F of[[-58,0],[-34,0],[14,0],[34,0],[-86,0]]){let V=null,j=1e9;for(let dt=6;dt<g.length-5;dt++){let[vt,et]=s(dt),B=g[dt][0]+vt*1.7,tt=g[dt][1]+et*1.7,xt=Math.abs(g[dt][0]-F[0]);xt<j&&Ce(B,tt)<-.35&&Ce(B+vt*3,tt+et*3)<-.8&&Math.hypot(B-1,tt+26)>11&&!M.some(ut=>Math.hypot(ut.x-B,ut.z-tt)<ut.l/2+1.6)&&!_.some(ut=>Math.hypot(ut.x-B,ut.z-tt)<2.4)&&(j=xt,V={x:B,z:tt,nx:vt,nz:et,cx:g[dt][0]-vt*.8,cz:g[dt][1]-et*.8})}V&&j<22&&!X.some(dt=>Math.hypot(dt.x-V.x,dt.z-V.z)<3)&&X.push(V)}}let K=[];ft.filter(Boolean).forEach((g,F)=>{if(!X.length||K.length>=(a?4:10))return;let V=X[F%X.length],j=[g.x+4.5*g.s,g.z-5*g.s],dt=[[V.x+V.nx*6,V.z+V.nz*6],[V.x,V.z]],vt=null,et=-1;for(let B=0;B<46;B++){let tt=B?[[An(g.x,V.x,.35)+(o()-.5)*70,An(g.z,V.z,.35)+(o()-.5)*50],[An(g.x,V.x,.7)+(o()-.5)*50,An(g.z,V.z,.7)+(o()-.5)*34]]:[],xt=Tr([j,...tt,...dt]),ut=9;for(let ht=0;ht<xt.n-1&&ut>0;ht++)if(Ce(xt.x[ht],xt.z[ht])>-.7)ut=-1;else for(let gt of[...R,...M])gt!==g&&(ut=Math.min(ut,Math.hypot(gt.x-xt.x[ht],gt.z-xt.z[ht])-(gt.gap?gt.gap*.75:gt.l*.5)));let A=ut<0?-1:Math.min(ut,3)-xt.len*.004;A>et&&(et=A,vt=xt)}vt&&K.push({b:g,l:V,r:vt,d:0,dir:1,t:2+o()*26,ry:0,w:[99,99,99,99],k:[o(),o(),o(),o()]})});let nt={id:"ferry",st:"gone",d:0,t:1,ry:0,back:!1},rt={x:0,z:0,d:0};Ar(E,E.len),Object.assign(rt,{x:Ds.x,z:Ds.z,d:Ds.d});let _t=Array.from({length:44},()=>({t:-1,k:o()})),Ft={x:rt.x+Math.sin(rt.d)*8.7,z:rt.z+Math.cos(rt.d)*8.7},Rt=[[rt.x+Math.sin(rt.d)*6.6,rt.z+Math.cos(rt.d)*6.6],[4.3,-34.4],[1,-39.8]],Et=0,Jt=170,Pt=new de,Wt=new Le(new Float32Array(Jt*3),3);Wt.setUsage(ls),Pt.setAttribute("position",Wt),Pt.setAttribute("color",new Le(new Float32Array(Jt*3).fill(1),3));let le=new $i({map:e.map,color:16766880,size:2.4,transparent:!0,opacity:0,depthWrite:!1,blending:ss,fog:!1}),Xt=new Ss(Pt,le);Xt.renderOrder=5,Xt.frustumCulled=!1,i.add(Xt);let At=0,Zt=(g,F,V)=>{At<Jt&&Wt.setXYZ(At++,g,F,V)},W={sloopA:8.7,sloopB:8.7,cat:9.9,cruiser:2,my:4,yacht:6.5,mega:8.1},ae={cat:[[1.4,-2]],my:[[1.7,-3.6],[2.7,-1.5]],yacht:[[2.4,-5.6],[3.4,-3.6],[1.9,5]],mega:[[2.8,-9],[4,-7],[5,-4.6],[2.6,7]]},ee={yacht:9,mega:9},L=!1;return{overlays:[Xt],kinds:l,list:R,line:nt,tenders:K,update(g,F,V,j,dt,vt){let et=1+Math.max(0,F.pace-1)*.3,B=Math.atan2(-j.x,-j.y),tt=F.wx==="storm"?1:F.wx==="bura"?.7:F.wx==="jugo"?.35:0;b=F.sx,m=F.sz,d=F.shadow,At=0;for(let A in l)l[A].n=0;let xt=!L;L=!0;let ut=Math.min(M.length,Math.round(F.moored*M.length));for(let A=0;A<ut;A++){let ht=M[A];y(ht.id,ht.x,ht.z,ht.ry+Math.sin(V*.5+ht.o*20)*.025,ht.s,Math.sin(V*1.1+ht.o*30)*(.012+tt*.05))}if(F.small)for(let A of _)y(A.id,A.x,A.z,A.ry+Math.sin(V*.6+A.o)*.05,A.s,Math.sin(V*1.4+A.o)*.03);for(let A of R){let ht=A.o<F.anchor;if(ht!==A.want&&(A.want=ht,A.wait=o()*9),xt&&(A.d=ht?A.r.len:0),(A.wait-=g*et)>0&&!xt&&A.d<=0)continue;let gt=A.want?A.r.len-A.d:A.d,wt=A.wait<=0&&(A.want?gt>.05:A.d>0);if(A.d<=0&&!A.want)continue;let z=wt?Math.min(ee[A.id]||13,.5+.24*Math.min(gt+(A.want?0:60),A.want?1e9:A.r.len-A.d+3)):0;A.v+=(z-A.v)*Math.min(1,g*.8),wt&&(A.d=Di(A.d+(A.want?1:-1)*A.v*et*g,0,A.r.len));let yt=Ar(A.r,A.d),lt=A.want&&gt<4,Mt=B+Math.sin(V*.11+A.ph)*.3+Math.sin(V*.27+A.ph*2)*.08;A.ry=xt&&lt?Mt:ec(A.ry,lt||!wt?Mt:yt.d+(A.want?0:Math.PI),Math.min(1,g*(lt?.35:1.4)));let bt=yt.x,mt=yt.z,Ct=y(A.id,bt,mt,A.ry,A.s,0,ee[A.id]?.4:1);r.trail("a"+A.ph,bt,mt,l[A.id].L*A.s,l[A.id].W*.7,g),Zt(bt,Ct+W[A.id]*A.s,mt);let Nt=ae[A.id];if(Nt)for(let[Me,te]of Nt)Zt(bt+Math.sin(A.ry)*te*A.s,Ct+Me*A.s,mt+Math.cos(A.ry)*te*A.s)}for(let A of pt){let ht=A.o<F.tours&&(A.r===w?C:v)?1:0;if(A.k=xt?ht:Di(A.k+(ht?g:-g)*.25),A.k<=.01)continue;A.s+=A.v*et*g;let gt=Ar(A.r,A.s),wt=gt.x,z=gt.z,yt=gt.d,lt=Math.hypot(j.x,j.y)||1,Mt=Math.sin(yt)*j.y-Math.cos(yt)*j.x,bt=A.sail?Di(Mt/lt,-1,1)*.13:0;y(A.id,wt,z,yt,A.k,bt),A.sail&&y("sails",wt,z,yt,A.k,bt),r.trail("t"+A.v+A.o,wt,z,l[A.id].L,l[A.id].W*(A.sail?.55:.8),g)}for(let A of $){A.t-=g*et,A.st===0&&A.t<0&&F.fish?A.st=1:A.st===1?(A.d=Math.min(A.r.len,A.d+4.2*et*g),(A.d>=A.r.len||!F.fish)&&(A.st=2,A.t=F.fish?24:0)):A.st===2&&A.t<0?A.st=3:A.st===3&&(A.d-=Math.min(4.2,.8+A.d*.25)*et*g,A.d<=.05&&(A.d=0,A.st=0,A.t=18));let ht=Ar(A.r,A.d),gt=ht.x,wt=ht.z;A.ry=ec(A.ry,A.st===1?ht.d:A.st===3?A.d<5?ht.d:ht.d+Math.PI:A.st===2?B:ht.d,Math.min(1,g*1.1)),y("fisher",gt,wt,A.ry,.92),r.trail("f"+A.x,gt,wt,4.6,1.3,g),A.st&&Zt(gt,2.7,wt)}for(let A of K){for(let Mt=0;Mt<4;Mt++)if(A.w[Mt]<7){A.w[Mt]+=g*et;let bt=A.w[Mt]/7,mt=A.k[Mt]<.5?-1:1,Ct=Math.max(0,bt-.3);bt>0&&dt(An(A.l.x,A.l.cx,Math.min(1,bt/.3))-A.l.nx*Ct*3.6+A.l.nz*mt*Ct*9,An(A.l.z,A.l.cz,Math.min(1,bt/.3))-A.l.nz*Ct*3.6-A.l.nx*mt*Ct*9,Math.atan2(-A.l.nx+(Ct?A.l.nz*mt*2.5:0),-A.l.nz-(Ct?A.l.nx*mt*2.5:0)),Mt,V,bt<.12?.2:0)}if(!(A.b.want&&A.b.r.len-A.b.d<1)&&A.d<=.01)continue;let gt=A.r.len,wt=F.wx==="sunny"||F.wx==="jugo";if((A.t-=g*et)<0&&(wt||A.d>.01)){let Mt=A.dir>0?gt-A.d:A.d;if(A.d=Di(A.d+A.dir*Math.min(9,.6+Mt*.45,1+(gt-Mt)*.7)*et*g,0,gt),Mt<.1){if(A.dir>0)for(let bt=0;bt<4;bt++)A.w[bt]=-.6-bt*.7,A.k[bt]=o();A.dir*=-1,A.t=A.dir<0?7:12+o()*16}}let z=Ar(A.r,A.d),yt=z.x,lt=z.z;A.ry=ec(A.ry,z.d+(A.dir<0&&gt-A.d>1.5?Math.PI:0),Math.min(1,g*2.5)),y("rib",yt,lt,A.ry),r.trail(A,yt,lt,2.6,.8,g),A.d>1&&Zt(yt,1.1,lt)}{let A=nt,ht=E.len;if(A.t-=g*et,xt&&(A.id=F.pax?"pax":"ferry",A.st=F.ferry||F.pax?"dock":"gone",A.d=F.ferry||F.pax?ht:0,A.t=14,A.ry=rt.d,Et=0),A.st==="gone"&&A.t<0){let gt=A.id==="ferry"&&F.pax?"pax":F.ferry?"ferry":F.pax?"pax":null;gt?(A.id=gt,A.st="in",A.d=0,A.v=0):A.t=3}else A.st==="in"?(A.d=Math.min(ht,A.d+Math.min(A.id==="pax"?26:19,.5+.2*(ht-A.d))*et*g),ht-A.d<.15&&(A.d=ht,A.st="dock",A.t=A.id==="pax"?26:16,Et=A.id==="pax"?_t.length:10,_t.forEach((gt,wt)=>{gt.t=wt<Et?-wt*.38-.6:99,gt.k=o()}))):A.st==="dock"&&A.t<0?(A.st="out",A.back=!0,A.v=0):A.st==="out"&&(A.v=Math.min(A.back?2.2:15,(A.v||0)+g*(A.back?.7:1.6)),A.d-=A.v*et*g,A.back&&ht-A.d>15&&(A.back=!1),A.d<1&&(A.st="gone",A.t=F.pax?5:28));if(A.st!=="gone"){let gt=Ar(E,A.d),wt=gt.x,z=gt.z,yt=A.st==="out"&&!A.back?gt.d+Math.PI:gt.d;A.ry=xt?yt:ec(A.ry,yt,Math.min(1,g*(A.back?.4:.5))),y(A.id,wt,z,A.ry,1,0,.35),r.trail("l"+A.id,wt,z,17,A.id==="pax"?4:3.4,g),Zt(wt,A.id==="pax"?5.1:6.5,z),A.st==="dock"&&y("plank",Ft.x,Ft.z,rt.d,1,0,0)}if(Et&&dt){let gt=0;for(let wt=0;wt<Et;wt++){let z=_t[wt];if((z.t+=g*et)>13||(gt++,z.t<0))continue;let yt=z.k<.5?-1:1,lt=z.t/13*24,Mt=lt<7.5?0:lt<14?1:2,bt=Rt[Mt],mt=Mt<2?Rt[Mt+1]:[1+yt*17,-39.8-(yt>0?6:1.5)-z.k*1.5],Ct=Mt===0?lt/7.5:Mt===1?(lt-7.5)/6.5:(lt-14)/10,Nt=(z.k*7%1-.5)*(Mt?1.1:.7);dt(An(bt[0],mt[0],Ct)+Nt,An(bt[1],mt[1],Ct)+Nt*.3,Math.atan2(mt[0]-bt[0],mt[1]-bt[1]),wt,V,Mt?0:.42*(1-Math.max(0,Ct-.75)*4))}gt||(Et=0)}}for(let A in l){let ht=l[A];ht.m.count=ht.n,ht.m.visible=ht.n>0,ht.n&&(ht.m.instanceMatrix.needsUpdate=!0)}Pt.setDrawRange(0,At),le.opacity=Math.min(1,e.opacity*1.3),Xt.visible=le.opacity>.02,Wt.needsUpdate=!0},debug:()=>({li:At,op:le.opacity,mix:[...M,...R].reduce((g,F)=>(g[F.id]=(g[F.id]||0)+1,g),{}),tris:Object.fromEntries(Object.entries(l).map(([g,F])=>[g,F.m.geometry.attributes.position.count/3])),berth:M.length,pas:_.length,anchored:R.length,tenders:K.length,lands:X.length,far:R.filter(g=>ee[g.id]).map(g=>[g.id,+g.s.toFixed(2),Math.round(Math.hypot(g.x,g.z+20))*2]),okA:C,okB:v,fish:$.length,main:Da(E),dock:rt,line:nt.st+nt.id})}}var v_=(i,t)=>[-(i-700)/2,-(t-150)/2],us=Ge.street,nc=[0];for(let i=1;i<us.length;i++)nc.push(nc[i-1]+Math.hypot(us[i][0]-us[i-1][0],us[i][1]-us[i-1][1]));var gp=nc[nc.length-1],hs={x:0,z:0,tx:0,tz:0};function eu(i,t){let e=Math.max(0,Math.min(.9999,i))*(us.length-1),n=e|0,s=e-n,r=us[n],a=us[n+1],o=Math.hypot(a[0]-r[0],a[1]-r[1])||1;hs.tx=(a[0]-r[0])/o,hs.tz=(a[1]-r[1])/o;let l=hs.tx>0?-1:1;return hs.x=r[0]+(a[0]-r[0])*s+hs.tz*t*l,hs.z=r[1]+(a[1]-r[1])*s-hs.tx*t*l,hs}var xp=[14840411,15921126,3899041,15774796,5940620,14248586,5070735,16777215,10208472].map(i=>new Ut(i)),vp=[13212530,15255968,12093023,15785906,14265219].map(i=>new Ut(i)),Na=230,nu=32,Gn=.66;function _p(i,t,e,n,s,r){var X;let a=gn(314),o=(K,nt,rt=!0)=>{let _t=new Ri(K.geo(),t,nt);return _t.castShadow=rt,_t.frustumCulled=!1,_t.matrixAutoUpdate=!1,_t.count=0,_t.instanceColor=new Ai(new Float32Array(nt*3).fill(1),3),_t.instanceMatrix.setUsage(ls),i.add(_t),_t},l=(K,nt,rt,_t,Ft,Rt,Et=1,Jt=Et)=>{let Pt=K.instanceMatrix.array,Wt=nt*16,le=Math.cos(Rt),Xt=Math.sin(Rt);Pt[Wt]=le*Et,Pt[Wt+1]=0,Pt[Wt+2]=-Xt*Et,Pt[Wt+3]=0,Pt[Wt+4]=0,Pt[Wt+5]=Jt,Pt[Wt+6]=0,Pt[Wt+7]=0,Pt[Wt+8]=Xt*Et,Pt[Wt+9]=0,Pt[Wt+10]=le*Et,Pt[Wt+11]=0,Pt[Wt+12]=rt,Pt[Wt+13]=_t,Pt[Wt+14]=Ft,Pt[Wt+15]=1},c=new xe;c.add(new Ze(.13,.17,.52,6).translate(0,.42,0),St,9076856),c.add(new Ze(.15,.21,.5,6).translate(0,.86,0),St,16777215);let u=new xe;u.add(new Nn(.16,1).translate(0,1.27,0),St,16777215),u.add(new Ze(.1,.22,.08,7).translate(0,1.38,0),St,16773320);let f=o(c,Na),h=o(u,Na,!1),p=[];for(let K=0;K<Na;K++)p.push({o:.03+Math.pow(a(),.8)*.94,R:1.1+a()*1.5,v:(.42+a()*.4)/gp*(a()<.5?-1:1),ph:a()*9,s:.92+a()*.2,stop:0}),f.setColorAt(K,xp[a()*xp.length|0]),h.setColorAt(K,vp[a()*vp.length|0]);let x=new xe,b=new Ji(.25,.035,5,12).rotateY(Math.PI/2);x.add(b,ge(0,.28,-.38),3159098),x.add(b,ge(0,.28,.38),3159098),x.box(.05,.06,.62,0,.5,0,St,16777215),x.box(.05,.42,.05,0,.3,-.12,St,16777215),x.box(.05,.42,.05,0,.42,.34,St,16777215),x.box(.42,.05,.05,0,.82,.34,St,3159098),x.box(.14,.05,.24,0,.72,-.14,St,3159098);let m=o(x,nu),d=[3112872,14840411,15774796,5940620].map(K=>new Ut(K));for(let K=0;K<nu;K++)m.setColorAt(K,d[K%4]);let y=new xe;y.add(new Ze(.46,.46,.06,10).translate(0,.68,0),St,16447212),y.box(.08,.68,.08,0,0,0,St,5982778);for(let K of[-1,1])y.box(.34,.06,.34,K*.72,.4,0,St,11107671),y.box(.06,.5,.34,K*.88,.4,0,St,11107671),y.box(.28,.4,.28,K*.72,0,0,St,9134659);let M=new xe;M.box(.06,2.1,.06,0,0,0,St,9134659);for(let nt=0;nt<8;nt++){let rt=nt/8*6.283,_t=(nt+1)/8*6.283,Ft=nt%2?16777215:15915460;M.tri(q(Math.cos(_t)*1.12,1.9,Math.sin(_t)*1.12),q(Math.cos(rt)*1.12,1.9,Math.sin(rt)*1.12),q(0,2.4,0),St,Ft),M.tri(q(Math.cos(rt)*1.12,1.9,Math.sin(rt)*1.12),q(Math.cos(_t)*1.12,1.9,Math.sin(_t)*1.12),q(0,2.38,0),St,Ft,2,.7)}let _=o(y,12),w=o(M,40),S=(()=>{let K=new xe;return K.box(.62,.05,1.5,0,0,0,St,16777215),o(K,28,!1)})(),C=Hn.konoba,v=ge(C.x,C.y,C.z,C.ry,We),E=[],R=[];for(let K=0;K<12;K++){let nt=(X=[2,1,3,0,4,5][K/2|0])!=null?X:0,rt=q(-3.6+nt*1.45,0,C.d/2+.95+K%2*1.35).applyMatrix4(v);E.push(rt),l(_,K,rt.x,rt.y,rt.z,C.ry,We);for(let _t of[-1,1])R.push({x:rt.x+Math.cos(C.ry)*.72*_t*We,y:rt.y+.02,z:rt.z-Math.sin(C.ry)*.72*_t*We,ry:C.ry-_t*Math.PI/2})}_.instanceMatrix.needsUpdate=!0;let I=[14840411,15774796,3906483,16777215,5940620].map(K=>new Ut(K)),N=[];for(let K=0;K<28;K++){let nt=a(),rt=512+nt*50-4-a()*11,_t=66+nt*92,[Ft,Rt]=v_(rt,_t);N.push({x:Ft,z:Rt,y:Math.max(.12,Ce(Ft,Rt)),ry:-1.1+a()*.5}),l(S,K,Ft,N[K].y+.03,Rt,N[K].ry,Gn),S.setColorAt(K,I[a()*5|0])}S.instanceMatrix.needsUpdate=!0;for(let K=0;K<40;K++)w.setColorAt(K,K<12?new Ut(16774886):I[a()*5|0]);let H=Hn.bikes,U=ge(H.x,H.y,H.z,H.ry,We),D=[];for(let K=0;K<16;K++){let nt=q(-2.1+K%8*.6,0,H.d/2+.8+(K>>3)*1.15).applyMatrix4(U);D.push({x:nt.x,y:nt.y,z:nt.z,ry:H.ry+.25})}let Y=(K,nt,rt,_t)=>{let Ft=new ua;Ft.setAttribute("position",new Le(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,1]),3)),Ft.setIndex([0,2,1,0,3,2]);let Rt=new Ai(new Float32Array(K*4),4),Et=new Ai(new Float32Array(K*4),4);Rt.setUsage(ls),Et.setUsage(ls),Ft.setAttribute("a",Rt),Ft.setAttribute("b",Et),Ft.instanceCount=0;let Jt=new Ae(Ft,new ze({uniforms:rt,transparent:!0,depthWrite:!1,blending:_t,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-40,vertexShader:"attribute vec4 a,b; varying vec2 u; varying float o; varying vec2 w; void main(){ u=position.xz; o=b.z; float c=cos(a.w),s=sin(a.w); vec2 q=position.xz*b.xy; vec3 p=vec3(a.x+q.x*c+q.y*s,a.y,a.z-q.x*s+q.y*c); w=p.xz; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:nt}));return Jt.frustumCulled=!1,i.add(Jt),{m:Jt,a:Rt.array,b:Et.array,n:0,put(Pt,Wt,le,Xt,At,Zt,W){if(this.n>=K)return;let ae=this.n++*4;this.a[ae]=Pt,this.a[ae+1]=Wt,this.a[ae+2]=le,this.a[ae+3]=Xt,this.b[ae]=At,this.b[ae+1]=Zt,this.b[ae+2]=W},done(){Ft.instanceCount=this.n,Rt.needsUpdate=Et.needsUpdate=!0,this.n=0}}},Q=Y(130,"varying vec2 u; varying float o; varying vec2 w; void main(){ float d=dot(u,u); gl_FragColor=vec4(0.,.012,.03,o*(1.-smoothstep(.15,1.,d))); }",{},Ci),ct={t:{value:n.rip},T:{value:0},L:{value:1}},J=Y(34,`varying vec2 u; varying float o; varying vec2 w; uniform sampler2D t; uniform float T,L; void main(){ float k=1.-(u.y*.5+.5), x=abs(u.x); // k: 0 at the stern, 1 at the tail
    float n=texture2D(t,w*.11+T*.01).b*.6+texture2D(t,w*.37).b*.4, arm=1.-smoothstep(0.,.16+.1*k,abs(x-.10-k*.72)), core=1.-smoothstep(.05,.22+.1*k,x); float f=(arm*.7*(1.-k)+core*(1.-smoothstep(.1,.75,k)))*smoothstep(.34,.66,n+.12*(1.-k)); gl_FragColor=vec4(vec3(.85,.9,.93)*L,clamp(f*o,0.,.9));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`,ct,Ci);Q.m.renderOrder=2,J.m.renderOrder=3;let at=new Map,Tt=mp(i,t,e,n,s,{shade:Q,trail:(K,nt,rt,_t,Ft,Rt)=>{let Et=at.get(K);Et||at.set(K,Et={x:nt,z:rt,s:0,d:0});let Jt=Rt>0?Math.min(30,Math.hypot(nt-Et.x,rt-Et.z)/Rt):0;if(Et.s+=(Math.min(1,Jt/6)-Et.s)*Math.min(1,Rt*2),Jt>.2&&(Et.d=Math.atan2(nt-Et.x,rt-Et.z)),Et.x=nt,Et.z=rt,Et.s>.04){let Pt=_t*(1.1+Et.s*1.3);J.put(nt-Math.sin(Et.d)*(Pt+_t*.1),.1,rt-Math.cos(Et.d)*(Pt+_t*.1),Et.d,Ft*2.6,Pt,Et.s)}}},r),P={t:-1,c:-1},O=Array.from({length:241},(K,nt)=>{let rt=eu(nt/240,1.2);return Ia(rt.x,rt.z)+.03}),G=K=>{let nt=Math.max(0,Math.min(239.99,K*240)),rt=nt|0;return O[rt]+(O[rt+1]-O[rt])*(nt-rt)},pt=0,$=(K,nt,rt,_t,Ft,Rt)=>{if(pt>=Na)return;let Et=Math.max(Ia(K,nt),0)+.03+Rt+Math.abs(Math.sin(Ft*7+_t))*.04;l(f,pt,K,Et,nt,rt,.97*Gn),l(h,pt,K,Et,nt,rt,.97*Gn),pt++};return{boats:Tt,overlays:[Q.m,J.m,...Tt.overlays],update(K,nt,rt,_t,Ft){let Rt=0,Et=Math.min(118,Math.round(nt.crowd*118)),Jt=Math.min(8,nt.riders);for(let Xt=0;Xt<Et;Xt++){let At=p[Xt];At.stop>0?At.stop-=K:(At.o+=At.v*K,Math.random()<K*.03&&(At.stop=1.5+Math.random()*4)),At.o>.98?At.v=-Math.abs(At.v):At.o<.02&&(At.v=Math.abs(At.v));let Zt=eu(At.o,At.R),W=Zt.x,ae=Zt.z,ee=At.stop>0,L=Math.sign(At.v),g=G(At.o)+(ee?0:Math.abs(Math.sin(rt*7+At.ph))*.04),F=ee?At.ph:Math.atan2(Zt.tx*L,Zt.tz*L);l(f,Rt,W,g,ae,F,At.s*Gn),l(h,Rt,W,g,ae,F,At.s*Gn),Rt++}let Pt=0;for(let Xt=0;Xt<Jt;Xt++){let At=Xt%2?1:-1,Zt=((rt*2.1/gp+Xt*.137)*At%1+1)%1,W=eu(Zt,Xt%2?.5:-.5),ae=W.x,ee=W.z,L=G(Zt),g=Math.atan2(W.tx*At,W.tz*At);l(m,Pt++,ae,L,ee,g,Gn),l(f,Rt,ae,L+.16,ee,g,.95*Gn,.8*Gn),l(h,Rt,ae,L+.13,ee,g,.95*Gn),Rt++}let Wt=Math.min(D.length,nt.parked);for(let Xt=0;Xt<Wt&&Pt<nu;Xt++){let At=D[Xt];l(m,Pt++,At.x,At.y,At.z,At.ry,Gn)}m.count=Pt,m.instanceMatrix.needsUpdate=!0;for(let Xt=0;Xt<nt.diners&&Xt<nt.tables*2&&Rt<Na;Xt++){let At=R[Xt*5%Math.max(1,nt.tables*2)];l(f,Rt,At.x,At.y,At.z,At.ry,.95*Gn),l(h,Rt,At.x,At.y,At.z,At.ry,.95*Gn),Rt++}pt=Rt,Tt.update(K,nt,rt,_t,$,Ft),Rt=pt,Q.done(),J.done(),ct.T.value=rt,ct.L.value=nt.light,f.count=h.count=Rt,f.instanceMatrix.needsUpdate=h.instanceMatrix.needsUpdate=!0;let le=Math.round(nt.beach*28);if(P.t!==nt.tables||P.c!==le){P={t:nt.tables,c:le},_.count=nt.tables,S.count=le;let Xt=0;for(let At=0;At<nt.tables;At+=2){let Zt=E[At],W=E[At+1];l(w,Xt,(Zt.x+W.x)/2,Zt.y,(Zt.z+W.z)/2,C.ry,1.02*We),Xt++}for(let At=0;At<le;At++){let Zt=N[At];At%3!==2&&(l(w,Xt,Zt.x+.5,Zt.y-.05,Zt.z+.2,Zt.ry,.78,.6),Xt++)}w.count=Xt,w.instanceMatrix.needsUpdate=!0}}}}var Pe=i=>new Ut(i),Rr={sunny:{wave:.24,speed:1,foam:.05,sway:.5,rain:0,vel:[0,-30,-4],cover:0,cloud:.3,fog:5e-4,sun:1,top:Pe(4955100),hor:Pe(12772082),sh:Pe(3587508),dp:Pe(737401),dir:[-.7,-.7]},jugo:{wave:.85,speed:1.35,foam:.35,sway:1.7,rain:.1,vel:[14,-30,14],cover:.72,cloud:.85,fog:.00125,sun:.5,top:Pe(7637146),hor:Pe(10727866),sh:Pe(3907223),dp:Pe(1326940),dir:[.7,.7]},bura:{wave:1.35,speed:1.9,foam:.95,sway:3.6,rain:.16,vel:[46,-9,-46],cover:.42,cloud:.55,fog:.00115,sun:.86,top:Pe(6258588),hor:Pe(10335430),sh:Pe(3116955),dp:Pe(865104),dir:[.7,-.7]},storm:{wave:2.15,speed:2.3,foam:1.25,sway:5.4,rain:.42,vel:[-8,-46,-34],cover:.94,cloud:1,fog:.0026,sun:.24,top:Pe(2767436),hor:Pe(4873581),sh:Pe(2318443),dp:Pe(665142),dir:[-.25,-1]}},Us=[[4.6,10139876,.5,5665960,2897480,.95,1254986,3100020,.22,1.25],[6.2,16760720,.85,12892368,7891556,.95,6197188,16172964,.62,.55],[7.6,16768168,1.22,11129582,7232839,.62,4954072,14214888,.95,.03],[12,16773332,1.4,12375786,9075292,.62,4955100,12772082,1,0],[16,16771005,1.34,10933490,7890512,.6,5085654,13361900,1,0],[18.6,16763790,1.45,15254698,8414542,.8,6000582,16240540,.9,.3],[20,16754533,1.25,14465200,9071192,1.05,6258872,16758916,.75,.8],[21.2,13215388,.55,9410756,5787224,1.15,3428748,13802130,.45,1.1],[22.6,10139876,.5,5665960,2897480,.95,1254986,3100020,.22,1.3]].map(i=>({h:i[0],sc:Pe(i[1]),si:i[2],hs:Pe(i[3]),hg:Pe(i[4]),hi:i[5],top:Pe(i[6]),hor:Pe(i[7]),lum:i[8],lamp:i[9]})),yp={high:{pr:2,sh:2048,every:1,seg:2.2,dens:1,post:1,mir:1},medium:{pr:1.5,sh:1024,every:2,seg:2.8,dens:.62},low:{pr:1,sh:0,every:9,seg:3.6,dens:.3}},Cr=wa.lerp,Ui=new k;function Mp(){let i=matchMedia("(pointer:coarse)").matches,t=navigator.deviceMemory||6,e=navigator.hardwareConcurrency||4;return t<=3||e<=3?"low":i&&(t<6||e<8)?"medium":"high"}async function bp(i,t,e,n){let s=await Fd(e,t==="low",n);sp();let r=yp[t]||yp.high,a=1,o=new ql({antialias:t==="medium",powerPreference:"high-performance",stencil:!1});o.toneMapping=ma,o.toneMappingExposure=1,o.shadowMap.enabled=r.sh>0,o.shadowMap.type=ws,o.shadowMap.autoUpdate=!1,o.info.autoReset=!0,o.sortObjects=!0,i.appendChild(o.domElement);let l=new bs;l.fog=new $r(12377328,.0036);let c=new en(42,1,2,3200),u=new Jl(c,o.domElement);Object.assign(u,{enableDamping:!0,dampingFactor:.08,minDistance:14,maxDistance:620,maxPolarAngle:1.47,minPolarAngle:.12,rotateSpeed:.55,zoomSpeed:.8,panSpeed:.9,screenSpacePanning:!1});let f=new la(16777215,7829367,.8),h=new ha(16777215,1.4);h.castShadow=r.sh>0,r.sh&&h.shadow.mapSize.set(r.sh,r.sh),Object.assign(h.shadow.camera,{near:20,far:760,left:-50,right:50,top:46,bottom:-46}),h.shadow.bias=-8e-4,h.shadow.normalBias=.18,h.target.position.set(0,0,-8),l.add(f,h,h.target);let p=Gd(t==="low"),x=Wd(t==="low"?420:900),b=ap(l,s),m=Od(s,r.seg),d=Vd(s,t);l.add(p.mesh,...m,d.mesh,x.mesh);let y=lp(l,r.dens),M=r.post?qd(o):null,_=r.mir?$d(o):null,w=!!M,S=!!_;_&&(d.U.tM.value=_.rt.texture);let C=_p(l,b.mats.misc,b.mats.halo,d,b.sea,t==="low");{let B=new xe,tt=gn(4);for(let[ut,A,ht]of[[-1500,900,420],[-700,1500,500],[200,1700,520],[1100,1500,480],[-2e3,200,380]])for(let gt=0;gt<4;gt++){let wt=new Nn(1,2);wt.scale(ht*(.5+tt()*.6),26+tt()*52,ht*.4),B.add(wt,St.clone().setPosition(ut+(tt()-.5)*ht*2.1,-8,A+(tt()-.5)*120),6256483)}let xt=B.mesh(new jn({vertexColors:!0}),!1,!1);l.add(xt)}h.shadow.intensity=.94;let v={...Rr.sunny,top:Rr.sunny.top.clone(),hor:Rr.sunny.hor.clone(),sh:Rr.sunny.sh.clone(),dp:Rr.sunny.dp.clone(),vel:new k(0,-30,-4),dir:new Ot(.6,-.6)},E={sc:Pe(0),hs:Pe(0),hg:Pe(0),top:Pe(0),hor:Pe(0),si:1,hi:1,lum:1,lamp:0},R=Pe(16760426),I=Pe(3096652),N=Pe(0),H=new k,U=0,D=0,Y=0,Q=3,ct=0,J=null,at=1,ft=1,Tt=null,P=9;function O(){at=i.clientWidth||innerWidth,ft=i.clientHeight||innerHeight,o.setPixelRatio(Math.max(.7,Math.min(devicePixelRatio||1,r.pr)*a)),o.setSize(at,ft);{let B=o.getDrawingBufferSize(new Ot);w&&M.size(B.x,B.y),_&&_.size(B.x,B.y),d.U.uRes.value.copy(B)}c.aspect=at/ft,c.fov=at<ft?56:42,c.updateProjectionMatrix()}let G=()=>at<ft?{p:[42,112,104],t:[26,0,-26]}:{p:[30,66,74],t:[10,0,-34]};function pt(B){nt=!1;let tt=G();$(new k(...tt.p),new k(...tt.t),B?0:1.1)}function $(B,tt,xt){xt?J={p0:c.position.clone(),t0:u.target.clone(),p:B,t:tt,k:0,d:xt}:(c.position.copy(B),u.target.copy(tt),u.update(),J=null)}let X=[[[200,230,260],[40,60,90],[-40,0,-50]],[[70,26,40],[-70,22,30],[0,2,-30]],[[-8,9,-16],[-44,8,-4],[-20,2,-34]],[[60,40,70],[-20,26,50],[0,0,-30]],[[30,14,-26],[-20,12,-22],[-14,3,30]]];function K(B,tt){let[xt,ut,A]=X[B],ht=tt*tt*(3-2*tt);J=null,c.position.set(Cr(xt[0],ut[0],ht),Cr(xt[1],ut[1],ht),Cr(xt[2],ut[2],ht)),u.target.set(...A)}let nt=!1;function rt(){return nt=!nt,nt?($(new k(6,at<ft?62:50,-112),new k(-22,2,-4),1.5),nt):(pt(),nt)}function _t(B,tt){let xt=Hn[B];if(!xt)return;let ut=at<ft,A=xt.ry+.25,ht=ut?31:23,gt=new k(xt.x,xt.y+1.4,xt.z),wt=new k(Math.sin(A),.72,Math.cos(A)).normalize(),z=gt.clone().addScaledVector(wt,ht);if(tt)if(ut)gt.y-=6.6,z.y-=2;else{let yt=new k(wt.z,0,-wt.x).normalize().multiplyScalar(5);gt.add(yt),z.add(yt)}$(z,gt,.9)}u.addEventListener("start",()=>{J=null});let Ft=new fa,Rt=new Ot,Et=null,Jt=null;o.domElement.addEventListener("pointerdown",B=>{Et=[B.clientX,B.clientY,performance.now()]}),o.domElement.addEventListener("pointerup",B=>{if(!Et||Math.hypot(B.clientX-Et[0],B.clientY-Et[1])>8||performance.now()-Et[2]>500)return;Rt.set(B.clientX/at*2-1,1-B.clientY/ft*2),Ft.setFromCamera(Rt,c);let tt=Ft.intersectObjects(b.hit,!1)[0];Jt&&Jt(tt?tt.object.userData.id:null)});let Pt=0,Wt=0,le=0,Xt=0,At=0,Zt=!1;function W(B){if(B>200||Zt||(Pt+=B,++Wt<50))return;let tt=Pt/Wt;if(Pt=Wt=0,Xt>=3&&tt>At*.93){Zt=!0,a=1,O();return}if(tt>21&&S){S=!1,d.U.uMir.value=0;return}if(tt>21&&w){w=!1,O();return}tt>21&&a>.55?(Xt++||(At=tt),a=Math.max(.55,a*.86),le=0,O()):tt<17.6&&a<1&&++le>9&&(le=0,a=Math.min(1,a*1.08),O())}let ae=0,ee=new k;function L(){if(!r.sh)return;let B=c.position.distanceTo(u.target),tt=B<50?48:B<95?85:B<190?140:215;if(tt!==ae){ae=tt;let ut=h.shadow.camera;ut.left=-tt,ut.right=tt,ut.top=tt,ut.bottom=-tt,ut.updateProjectionMatrix()}ee.copy(u.target).sub(c.position).setY(0).normalize().multiplyScalar(ae*.35).add(u.target);let xt=ae/16;h.target.position.set(Math.round(ee.x/xt)*xt,0,Math.round(ee.z/xt)*xt)}function g(B,tt,xt,ut){let A=Rr[tt],ht=ut?1:1-Math.exp(-xt*1.5);for(let ke of["wave","speed","foam","sway","rain","cover","cloud","fog","sun"])v[ke]+=(A[ke]-v[ke])*ht;for(let ke of["top","hor","sh","dp"])v[ke].lerp(A[ke],ht);v.vel.lerp(Ui.set(...A.vel),ht),v.dir.x+=(A.dir[0]-v.dir.x)*ht,v.dir.y+=(A.dir[1]-v.dir.y)*ht;let gt=B>=24?B-24:B,wt=0;for(gt<Us[0].h&&(gt+=24);wt<Us.length-1&&Us[wt+1].h<=gt;)wt++;let z=Us[wt],yt=Us[(wt+1)%Us.length],lt=wt===Us.length-1?yt.h+24:yt.h,Mt=Math.min(1,Math.max(0,(gt-z.h)/(lt-z.h)));for(let ke of["sc","hs","hg","top","hor"])E[ke].copy(z[ke]).lerp(yt[ke],Mt);for(let ke of["si","hi","lum","lamp"])E[ke]=Cr(z[ke],yt[ke],Mt);N.setScalar(E.lum);let bt=v.cover,mt=p.U.uTop.value.copy(v.top).multiplyScalar(E.lum).lerp(E.top,1-bt),Ct=p.U.uHor.value.copy(v.hor).multiplyScalar(E.lum).lerp(E.hor,1-bt),Nt=B>5.6&&B<20.9;if(Nt){let ke=(B-5.6)/15.3,zs=Math.PI*ke;H.set(Math.cos(zs)*.95,.16+Math.sin(zs)*.95,.42+Math.sin(zs)*.12)}else H.set(-.45,.75,.42);H.normalize();let Me=Math.min(1,Math.min(Math.abs(B-5.6),Math.abs(B-20.9))/.45);L(),h.position.copy(H).multiplyScalar(360).add(h.target.position),h.color.copy(E.sc),h.intensity=(E.si*v.sun*(.25+.75*Me)+Y*1.4)*2.55,f.color.copy(E.hs).lerp(Ct,bt*.6),f.groundColor.copy(E.hg),f.intensity=(E.hi*(.78+.22*v.sun)+Y*.5)*2.5,l.fog.color.copy(Ct).lerp(mt,.12),l.fog.density=v.fog;let te=d.U;te.uTime.value=U,te.uSunDir.value.copy(H),te.uSun.value.copy(E.sc).multiplyScalar(h.intensity*.36),te.uAmb.value.copy(f.color).multiplyScalar(f.intensity*.3),te.uMurk.value+=((tt==="storm"?.75:tt==="jugo"?.45:tt==="bura"?.12:0)-te.uMurk.value)*ht,te.uWind.value.copy(v.dir),te.uTop.value.copy(mt),te.uHor.value.copy(Ct),te.uFogColor.value.copy(l.fog.color),te.uFogDensity.value=v.fog;let cn=Math.min(1.3,Math.max(E.lamp,bt*.95-.35));te.uGlow.value=cn*(Nt?.25:.7);let Be=p.U;Be.uSunDir.value.copy(H),Be.uSunColor.value.copy(E.sc),Be.uSun.value=v.sun*v.sun*(Nt?Me:.28),Be.uCloud.value=v.cloud,Be.uDark.value=bt,Be.uLit.value.copy(Ct).lerp(E.sc,.65*(1-bt)).multiplyScalar(Cr(1.15,.85,bt)),Be.uShade.value.copy(mt).lerp(Ct,.55).multiplyScalar(Cr(.82,.5,bt)),Be.uWind.value.set(-v.dir.x,-v.dir.y).multiplyScalar(v.speed),Be.uStars.value=Math.max(0,1-E.lum*2.4)*(1-bt),Be.uTime.value=U,Be.uFlash.value=Y,b.mats.glow.color.copy(I).multiplyScalar(.45+.55*E.lum).lerp(R,Math.min(1,cn)),b.mats.halo.opacity=Math.min(.85,cn*.7),b.mats.disc.opacity=cn*.5,La.uSwayT.value=D*1.15,La.uSway.value=v.sway,La.uDir.value.copy(v.dir);let Ni=x.U;if(x.mesh.visible=v.rain>.015,x.mesh.visible){Ni.uV.value.copy(v.vel),Ni.uOff.value.addScaledVector(v.vel,xt);let ke=Ni.uOff.value;ke.x%=70,ke.y%=42,ke.z%=70,Ni.uO.value=v.rain,Ni.uCam.value.copy(c.position),Ni.uC.value.setRGB(.86,.92,1).multiplyScalar(.45+.55*E.lum)}}function F(B,tt,xt){U+=B,D+=B*v.speed,ct++,tt.wx==="storm"&&(Q-=B,Q<=0&&(Y=1,Q=4+Math.random()*7,Tt&&Tt())),Y=Y>.01?Y*Math.exp(-B*7)+(Y>.35&&Math.random()<.12?.25:0):0,d.step(B,tt.wx,xt),g(tt.hour,tt.wx,B,xt),tt.sx=H.x/Math.max(.35,H.y)*1.1,tt.sz=H.z/Math.max(.35,H.y)*1.1,tt.shadow=v.sun,tt.light=Math.min(1,.12+E.lum*(.45+.55*v.sun)),C.update(B,tt,U,v.dir,xt),ct%12===1&&y.update(c);for(let ut of["konoba","bikes","workshop"]){let A=b.parts[ut],ht=tt.biz[ut];if(A.annex.visible=ht.lvl>=3,A.tarp.visible=ht.cond<62,A.awning){A.awning.visible=ht.lvl>0&&!ht.stowed;let gt=(100-ht.cond)/100;A.awning.rotation.x=.26+Math.sin(U*9+A.group.position.x)*.012*v.sway,A.awning.rotation.z=gt*.2}A.poles&&(A.poles.visible=ht.lvl>0)}if(J){J.k=Math.min(1,J.k+B/J.d);let ut=1-Math.pow(1-J.k,3);c.position.lerpVectors(J.p0,J.p,ut),u.target.lerpVectors(J.t0,J.t,ut),J.k>=1&&(J=null)}if(tt.spin){let ut=B*.02,A=c.position.x-u.target.x,ht=c.position.z-u.target.z,gt=Math.atan2(A,ht),wt=gt>1?-1:gt<.15?1:F.s||-1;F.s=wt,c.position.x=u.target.x+A*Math.cos(ut*wt)+ht*Math.sin(ut*wt),c.position.z=u.target.z-A*Math.sin(ut*wt)+ht*Math.cos(ut*wt)}u.target.x=Math.max(-270,Math.min(140,u.target.x)),u.target.z=Math.max(-150,Math.min(110,u.target.z)),u.target.y=Math.max(-5,Math.min(12,u.target.y)),u.update();{let ut=Math.max(2.5,Ce(c.position.x,c.position.z)+4);c.position.y<ut&&(c.position.y=ut)}r.sh&&(ct%r.every===0||!h.shadow.map)&&(o.shadowMap.needsUpdate=!0)}let V=[d.mesh,p.mesh,x.mesh,...C.overlays,...b.overlays],j=0;function dt(){_&&(j=S&&v.wave<.7&&c.position.y<130?Math.max(0,1-Math.max(0,c.position.y-90)/40):0,d.U.uMir.value=j,j>.02&&_.render(l,c,V)),w?M.render(l,c):o.render(l,c)}let vt=Object.fromEntries(Object.entries(Hn).map(([B,tt])=>[B,new k(tt.x,tt.y+(tt.h+5)*We,tt.z)]));function et(B,tt){return Ui.copy(vt[B]).project(c),tt.x=(Ui.x*.5+.5)*at,tt.y=(.5-Ui.y*.5)*ft,tt.on=Ui.z<1&&Ui.x>-1.1&&Ui.x<1.1&&Ui.y>-1.1&&Ui.y<1.15,tt}return O(),addEventListener("resize",O),pt(!0),r.sh&&(o.shadowMap.needsUpdate=!0),{life:C,fly:K,lookOut:rt,gpu:()=>{try{let B=o.getContext(),tt=B.getExtension("WEBGL_debug_renderer_info");return B.getParameter(tt?tt.UNMASKED_RENDERER_WEBGL:B.RENDERER)}catch{return"unknown"}},update:F,render:dt,resize:O,focus:_t,home:pt,project:et,adapt:W,renderer:o,scene:l,cam:c,ctl:u,set onPick(B){Jt=B},set onBolt(B){Tt=B},get scale(){return a},get fx(){return[S&&"mirror",w&&"bloom",r.sh&&"shadows"].filter(Boolean).join(", ")||"basic"},calls:()=>{let B=o.info;B.autoReset=!1,B.reset(),o.shadowMap.needsUpdate=r.sh>0,dt();let tt=[B.render.calls,B.render.triangles];return B.autoReset=!0,tt},cur:v}}var Os=["May","June","July","August","September","October","November","December","January","February","March","April"];var iu=[.5,.72,.95,1,.72,.4,.07,.05,.04,.05,.09,.2],__=[[.74,.2,.06,0],[.85,.12,.03,0],[.9,.08,.02,0],[.86,.09,.03,.02],[.74,.17,.06,.03],[.56,.25,.13,.06],[.4,.28,.22,.1],[.4,.23,.27,.1],[.38,.2,.31,.11],[.38,.2,.33,.09],[.5,.25,.19,.06],[.66,.23,.09,.02]],Sp=["sunny","jugo","bura","storm"],ii={sunny:{name:"Maestral",kts:9,from:"NW",deg:315,text:"Fair summer breeze. Best days for business."},jugo:{name:"Jugo",kts:24,from:"SE",deg:135,text:"Warm wind and heavy swell. Fewer guests, ferry runs a day late."},bura:{name:"Bura",kts:48,from:"NE",deg:45,text:"Violent dry gusts. Ferry cancelled, unsecured property gets damaged."},storm:{name:"Mega storm",kts:76,from:"S",deg:180,text:"The bay takes the full force of the sea. Secure everything."}},pe={workshop:{name:"The Workshop",price:0,upkeep:[22,32,46,66,94],upgrade:[900,2600,6200,14e3],speed:[1,1.4,1.9,2.5,3.3],partsOff:[0,.1,.2,.3,.4]},bikes:{name:"Rent-a-Bike",price:0,upkeep:[18,28,42,62,90],upgrade:[800,2200,5200,11500],fleet:[6,10,15,21,30],rate:[20,22,24,27,30]},konoba:{name:"Local Konoba",price:2400,upkeep:[78,126,190,280,400],upgrade:[2600,6500,14500,3e4],seats:[16,24,34,48,66],spend:[20,22,24,27,31]}},Pr=["workshop","bikes","konoba"],Lr={bakery:{name:"Bakery & Grocery",text:"Fresh bread at six in the morning for campers, apartment guests and yacht crews."},boats:{name:"Rent-a-Boat & Moorings",text:"High hourly profit and overnight berths, always one swell away from trouble."},apartments:{name:"Stone Apartments",text:"Terraced rooms above the bay with steady summer income."}},fs={ferryFee:30,vanTrip:90,food:{ferry:6,van:4},parts:{ferry:15,van:10}},ic=45,Fs={bikes:{name:"Stow the bikes",cost:35,text:"Protects the bike shop and fleet. No rentals while stowed."},konoba:{name:"Take in awnings and terrace",cost:60,text:"Protects the Konoba. Indoor tables only, 40% of seats."},riva:{name:"Double the moorings, close shutters",cost:45,text:"Protects the Riva, piers and Workshop."}},Ns=(i,t,e)=>i<t?t:i>e?e:i,xn=Math.round,su=i=>i<.86?6+i/.86*17:23+(i-.86)/.14*7,Ir=class i{constructor(t){this.listeners=[],this.s=t||i.fresh(),t||(this.rollTo(0),this.startDay(!0))}static fresh(t=Math.random()*2**31|0){return{v:1,seed:t||1,tick:0,day:0,cash:1500,rep:3,food:0,parts:4,biz:{workshop:{lvl:1,cond:100},bikes:{lvl:1,cond:100,fleet:82,price:1},konoba:{lvl:0,cond:70,price:1}},riva:88,wx:[],guess:[],prep:{bikes:!1,konoba:!1,riva:!1},jobs:[],orders:[],van:0,hand:!1,loan:0,loanUsed:!1,today:null,hist:[],months:[],goal:0,stats:{rentals:0,guests:0,repairs:0,ferries:0,vans:0,prepared:0,survived:0,best:0},over:!1,log:[]}}on(t){this.listeners.push(t)}emit(t,e){for(let n of this.listeners)n(t,e||{})}note(t,e="info"){this.s.log.unshift({d:this.s.day,text:t,tone:e}),this.s.log.length>40&&(this.s.log.length=40),this.emit("note",{text:t,tone:e})}rnd(){let t=this.s.seed=this.s.seed+1831565813|0;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}get month(){return Math.floor(this.s.day/10)%12}get summer(){return this.month<6}get year(){return Math.floor(this.s.day/120)+1}get dom(){return this.s.day%10+1}get hour(){return su(this.s.tick/40)}get weather(){return this.s.wx[0].k}get wild(){let t=this.weather;return t==="bura"||t==="storm"}daysToSummer(){return this.summer?0:120-this.s.day%120}daysToWinter(){return this.summer?60-this.s.day%120:0}rollTo(){let t=this.s;for(;t.wx.length<3;){let e=t.wx.length,n=t.day+e,s=Math.floor(n/10)%12,r=e?t.wx[e-1].k:"sunny",a=__[s].slice();n<5?(a[0]=1,a[1]=a[2]=a[3]=0):n===7?(a[0]=a[1]=a[3]=0,a[2]=1):n<24&&(a[3]=0,n<14&&(a[2]=0)),r==="storm"?(a[0]+=a[3]+a[2],a[3]=a[2]=0):r==="bura"&&(a[2]*=1.25,a[3]=0);let o=this.rnd()*(a[0]+a[1]+a[2]+a[3]),l=0;for(;l<3&&(o-=a[l])>=0;)l++;let c={k:Sp[l],p:n===7?.7:.8+this.rnd()*.45};c.sure=70+xn(this.rnd()*20),c.g=this.rnd()*100<c.sure?c.k:Sp[Ns(l+(this.rnd()<.5&&l>0?-1:1),0,3)],t.wx.push(c)}}forecast(){let[t,e,n]=this.s.wx;return[{k:t.k,sure:100},{k:e.k,sure:100},{k:n.g,sure:n.sure}]}lvl(t){return this.s.biz[t].lvl}owned(t){return!!(this.s.biz[t]&&this.s.biz[t].lvl)}integrity(){let t=1,e=this.s.riva;for(let n of Pr)this.owned(n)&&(e+=this.s.biz[n].cond,t++);return e/t}cond(t){return t==="riva"?this.s.riva:t==="fleet"?this.s.biz.bikes.fleet:this.s.biz[t].cond}foodCap(){return 40+this.lvl("konoba")*60}partsCap(){return 15+this.lvl("workshop")*15}usableBikes(){let t=this.s.biz.bikes;return t.lvl?xn(pe.bikes.fleet[t.lvl-1]*Ns((t.fleet-8)/47,0,1)):0}seats(){let t=this.s.biz.konoba;return t.lvl?xn(pe.konoba.seats[t.lvl-1]*(this.s.prep.konoba?.4:1)*(t.cond<35?0:t.cond<60?.6:1)):0}efficiency(){return this.s.van>0?this.s.hand?.85:.5:1}upkeepOf(t){let e=this.s.biz[t];return e.lvl?xn(pe[t].upkeep[e.lvl-1]*(this.summer?1:.75)):0}upkeep(){return Pr.reduce((t,e)=>t+this.upkeepOf(e),0)+(this.s.hand?ic:0)+(this.s.loan>0?50:0)}priceDemand(t){return t===0?1.25:t===1?1:.5+.1*this.s.rep}demand(t,e=this.weather,n=this.month){let s=this.s,r=s.biz[t];if(!r.lvl)return 0;let a=t==="bikes"?{sunny:1,jugo:.55,bura:.08,storm:0}[e]:{sunny:1,jugo:.8,bura:.4,storm:.06}[e],o=(t==="bikes"?27:78)*iu[n];return t==="konoba"&&(o+=5),o*a*(.55+.15*s.rep)*(.6+.4*s.riva/100)*this.priceDemand(r.price)}ticket(t){let e=this.s.biz[t];return(t==="bikes"?pe.bikes.rate:pe.konoba.spend)[Math.max(0,e.lvl-1)]*[.8,1,1.3][e.price]}repParts(){let t=this.s,e=[["Bay in good repair",Ns((this.integrity()-30)/65,0,1)]];e.push(["Bikes in good shape",Ns((t.biz.bikes.fleet-20)/60,0,1)]),this.owned("konoba")&&e.push(["Kitchen stocked",t.food>25?1:t.food/25]);let n=["bikes","konoba"].filter(s=>this.owned(s));return e.push(["Fair prices",n.reduce((s,r)=>s+[1,.72,.25][t.biz[r].price],0)/n.length]),e.push(["Quality of the village",Ns(Pr.reduce((s,r)=>s+this.lvl(r),0)/12,.2,1)]),e}no(t){return{ok:!1,msg:t}}pay(t,e){this.s.cash-=t,this.s.today&&(this.s.today.out[e]=(this.s.today.out[e]||0)+t)}earn(t,e){this.s.cash+=t,this.s.today&&(this.s.today.in[e]=(this.s.today.in[e]||0)+t)}done(t,e){return this.checkGoal(),this.emit("change"),this.emit(t,{}),{ok:!0,msg:e}}buy(t){let e=this.s.biz[t],n=pe[t].price;return e.lvl?this.no("You already own it."):this.s.cash<n?this.no(`You need \u20AC${n} to buy it.`):(this.pay(n,"invest"),e.lvl=1,e.cond=Math.max(e.cond,88),this.note(`${pe[t].name} is yours. Stock up on food before the first evening.`,"good"),this.done("build",`${pe[t].name} bought`))}upgradeCost(t){return pe[t].upgrade[this.lvl(t)-1]||0}upgrade(t){let e=this.upgradeCost(t),n=this.s.biz[t];return e?this.s.cash<e?this.no(`You need \u20AC${e} for this upgrade.`):n.cond<60?this.no("Repair the building first."):(this.pay(e,"invest"),n.lvl++,t==="bikes"&&(n.fleet=Math.min(100,n.fleet+15)),this.note(`${pe[t].name} upgraded to level ${n.lvl}.`,"good"),this.done("build",`Upgraded to level ${n.lvl}`)):this.no("Already at the top level.")}setPrice(t,e){return this.s.biz[t].price=e,this.done("tap")}jobSpec(t){let e=100-this.cond(t),n=this.lvl("workshop")-1,s=1-pe.workshop.partsOff[n];if(t==="fleet"){let r=pe.bikes.fleet[this.lvl("bikes")-1];return{parts:Math.max(1,Math.ceil(r*e/100*.8*s)),cash:0,hours:1.5+r*e/100*.7}}return{parts:Math.max(1,Math.ceil(e/6*s)),cash:xn(e*7*s),hours:1+e*.32}}repair(t,e){let n=this.s;if(n.jobs.some(r=>r.t===t))return this.no("Already on the Workshop list.");if(this.cond(t)>98)return this.no("Nothing to fix here.");let s=this.jobSpec(t);return n.parts<s.parts?this.no(`Needs ${s.parts} spare parts, you have ${n.parts}.`):s.cash&&n.cash<s.cash?this.no(`Needs \u20AC${s.cash} for materials.`):(n.parts-=s.parts,s.cash&&this.pay(s.cash,"repairs"),n.jobs.push({t,h:s.hours,left:s.hours}),e?{ok:!0}:this.done("hammer",n.jobs.length>1?"Added to the Workshop list":"The crew is on it"))}orderCost(t,e,n){return e*fs.food[t]+n*fs.parts[t]+(t==="ferry"?fs.ferryFee:fs.vanTrip)}incoming(t){return this.s.orders.reduce((e,n)=>e+n[t],0)}ferryEta(){return this.hour<14?1:2}order(t,e,n){let s=this.s;if(e=Math.max(0,e|0),n=Math.max(0,n|0),!e&&!n)return this.no("Choose what to order first.");let r=this.orderCost(t,e,n);if(s.cash<r)return this.no(`You need \u20AC${r} for this order.`);if(s.food+this.incoming("food")+e>this.foodCap())return this.no(`Food store holds ${this.foodCap()}.`);if(s.parts+this.incoming("parts")+n>this.partsCap())return this.no(`Parts store holds ${this.partsCap()}.`);if(t==="van")return this.wild?this.no("No ferry today, so the van cannot leave the island."):s.van>0?this.no("You are still catching up from the last van run."):(this.pay(r,"supplies"),s.food+=e,s.parts+=n,s.van=40,s.stats.vans++,this.note(`Van run done. The village runs at ${s.hand?85:50}% for a day.`),this.done("coin","Stock is in the store"));this.pay(r,"supplies");let a=this.ferryEta();return s.orders.push({food:e,parts:n,cost:r,day:s.day+a}),this.note(`Order placed. Ferry due ${a===1?"tomorrow":"in 2 days"} at 10:00.`),this.done("coin","Order placed")}prepare(t,e=!0,n){let s=this.s;if(s.prep[t]===e)return this.no("");if(e){if(t==="konoba"&&!this.owned("konoba"))return this.no("You do not own the Konoba yet.");if(s.cash-Fs[t].cost<-1500)return this.no("Not enough cash.");this.pay(Fs[t].cost,"storm"),s.stats.prepared++}return s.prep[t]=e,n?{ok:!0}:this.done("tap",e?"Secured":"Open again")}prepIds(){return this.owned("konoba")?["bikes","konoba","riva"]:["bikes","riva"]}prepareAll(){let t=this.prepIds().filter(e=>!this.s.prep[e]);if(!t.length)return this.no("Everything is already secured.");for(let e of t){let n=this.prepare(e,!0,!0);if(!n.ok)return n}return this.done("build","The bay is secured")}planNight(){return this.s.plan=!this.s.plan,this.done("tap",this.s.plan?"The crew will secure the bay at 23:00":"Plan cancelled")}toggleHand(){return this.s.hand=!this.s.hand,this.note(this.s.hand?"Island hand hired.":"Island hand let go."),this.done("tap")}takeLoan(){let t=this.s;return t.loanUsed?this.no("The bank will not lend again."):(t.loanUsed=!0,t.loan=80,t.over=!1,this.earn(3e3,"loan"),this.note("The bank lent you \u20AC3,000. It takes \u20AC50 a day for 80 days."),this.done("coin","\u20AC3,000 received"))}startDay(t){let e=this.s,n=this.weather;e.today={d:e.day,in:{},out:{},bikes:0,guests:0,lost:0,acc:{bikes:this.rnd(),konoba:this.rnd()}},!t&&!this.wild&&(e.prep.bikes||e.prep.konoba||e.prep.riva)&&(e.prep.bikes=e.prep.konoba=e.prep.riva=!1,this.note("The wind has dropped. Bikes and terrace are out again.")),n==="bura"&&this.note(this.prepIds().every(r=>e.prep[r])?"Bura is here and the bay is secured.":"Bura is here. Ferry cancelled.","warn"),n==="storm"&&this.note("Mega storm over the bay. Hold on.","bad");let s=e.wx[1].k;if((s==="bura"||s==="storm")&&this.emit("warning",{k:s}),e.hand)for(let r of["fleet","riva",...Pr])Pr.includes(r)&&!this.owned(r)||this.cond(r)<(r==="fleet"?65:85)&&!this.wild&&this.repair(r,!0)}tickOnce(){let t=this.s;if(t.over)return;let e=this.hour,n=this.weather,s=t.wx[0],r=t.today,a=this.efficiency();if((n==="bura"||n==="storm")&&e>=9&&e<21){let o=(n==="bura"?15:40)*s.p/28,l=n==="bura"?.15:.3,c=(u,f,h)=>Math.max(0,u-o*f*(h?l:1)*(.6+this.rnd()*.8));t.riva=c(t.riva,1.1,t.prep.riva),t.biz.workshop.cond=c(t.biz.workshop.cond,.55,t.prep.riva),t.biz.bikes.cond=c(t.biz.bikes.cond,.9,t.prep.bikes),t.biz.bikes.fleet=c(t.biz.bikes.fleet,1,t.prep.bikes),this.owned("konoba")&&(t.biz.konoba.cond=c(t.biz.konoba.cond,1.15,t.prep.konoba))}if(e>=8&&e<18&&!t.prep.bikes&&t.biz.bikes.cond>25)for(r.acc.bikes+=this.demand("bikes")*a/23.5;r.acc.bikes>=1;)if(r.acc.bikes--,r.bikes<this.usableBikes()){r.bikes++,t.stats.rentals++;let o=pe.bikes.fleet[this.lvl("bikes")-1];t.biz.bikes.fleet=Math.max(0,t.biz.bikes.fleet-5.2/o);let l=xn(this.ticket("bikes"));this.earn(l,"bikes"),this.emit("income",{id:"bikes",v:l})}else r.lost++;if(this.owned("konoba")&&(e>=12&&e<14.5||e>=18&&e<23)&&(r.acc.konoba+=this.demand("konoba")*a/17.6,r.acc.konoba>=2)){let o=Math.floor(r.acc.konoba),l=Math.floor(this.seats()*1.5)-r.guests;r.acc.konoba-=o;let c=Math.max(0,Math.min(o,l,t.food));if(c){t.food-=c,r.guests+=c,t.stats.guests+=c;let u=xn(c*this.ticket("konoba"));this.earn(u,"konoba"),this.emit("income",{id:"konoba",v:u})}r.lost+=o-c,t.food<=0&&!r.dry&&(r.dry=1,this.note("The Konoba is out of food. Guests are leaving hungry.","bad"))}if(t.jobs.length&&e>=6&&e<22){let o=t.jobs[0],l=n==="storm"?.25:n==="bura"?.5:1;o.left-=17/34.4*pe.workshop.speed[this.lvl("workshop")-1]*a*l*(t.biz.workshop.cond<40?.6:1),o.left<=0&&(t.jobs.shift(),t.stats.repairs++,o.t==="riva"?t.riva=100:o.t==="fleet"?t.biz.bikes.fleet=100:t.biz[o.t].cond=100,this.note(`${ru[o.t]}: repaired.`,"good"),this.checkGoal(),this.emit("repaired",{t:o.t}))}if(!r.ferry&&e>=10){r.ferry=1;let o=t.orders.filter(l=>l.day<=t.day);if(o.length)if(n==="jugo"&&!o[0].late)o.forEach(l=>{l.day=t.day+1,l.late=1}),this.note("Heavy swell. Your delivery comes a day late.","warn");else if(this.wild){let l=o.reduce((c,u)=>c+u.cost,0);t.orders=t.orders.filter(c=>!o.includes(c)),this.earn(l,"refund"),this.note(`Ferry cancelled by ${ii[n].name}. Order refunded: \u20AC${l}.`,"bad"),this.emit("cancelled")}else{t.orders=t.orders.filter(u=>!o.includes(u));let l=0,c=0;o.forEach(u=>{l+=u.food,c+=u.parts}),t.food+=l,t.parts+=c,t.stats.ferries++,this.note(`Ferry is in: ${[l&&l+" food",c&&c+" parts"].filter(Boolean).join(" and ")}.`,"good"),this.checkGoal(),this.emit("ferry")}}if(t.plan&&e>=23){t.plan=!1;let o=this.prepareAll();this.note(o.ok?"The crew has secured the bay for the night.":o.msg,o.ok?"good":"warn")}t.van>0&&t.van--,++t.tick>=40&&(t.tick=0,this.endDay())}endDay(){let t=this.s,e=t.today,n=this.summer;for(let h of Pr)this.owned(h)&&this.pay(this.upkeepOf(h),"upkeep");t.hand&&this.pay(ic,"wages"),t.loan>0&&(t.loan--,this.pay(50,"loan"));let s=this.repParts(),r=s.reduce((h,p)=>h+p[1],0)/s.length,a=Ns(1+r*4-Math.min(.8,e.lost*.015),1,5);t.rep=Ns(t.rep+(a-t.rep)*(n?.07:.025),1,5);let o=h=>Object.values(h).reduce((p,x)=>p+x,0),l=o(e.in),c=o(e.out);t.hist.push({d:t.day,i:xn(l),e:xn(c),c:xn(t.cash)}),t.hist.length>30&&t.hist.shift();let u=Math.floor(t.day/10),f=t.months[t.months.length-1];(!f||f.k!==u)&&(f={k:u,i:0,e:0,x:0},t.months.push(f),t.months.length>24&&t.months.shift()),f.i+=xn(l-(e.in.loan||0)),f.e+=xn(c-(e.out.invest||0)),f.x+=xn(e.out.invest||0),f.c=xn(t.cash),t.stats.best=Math.max(t.stats.best,xn(l-c+(e.out.invest||0))),this.wild&&t.stats.survived++,this.emit("dayend",{net:xn(l-c),day:t.day}),t.day++,t.wx.shift(),this.rollTo(),t.cash<-1500&&(t.over=!0,this.emit("over")),this.startDay(),this.checkGoal(),t.day%120===60&&this.emit("winter"),t.day%120===0&&this.emit("year",{year:this.year-1}),this.emit("newday"),this.emit("change")}checkGoal(){let t=wp[this.s.goal];!t||this.s.over||t.test(this)&&(this.s.goal++,t.reward&&this.earn(t.reward,"goals"),this.emit("goal",{g:t}))}goal(){return wp[this.s.goal]}},ru={fleet:"Bike service",riva:"Riva and piers",workshop:"The Workshop",bikes:"Bike shop",konoba:"Local Konoba"},wp=[{t:"Order spare parts",d:"You have 4 parts. Order at least 8 more by ferry.",open:"supplies",reward:60,test:i=>i.s.stats.ferries+i.s.stats.vans>0||i.incoming("parts")>=8},{t:"Service the bikes",d:"Worn bikes stand idle. Service the fleet in your Workshop.",open:"bikes",reward:60,test:i=>i.s.stats.repairs>0},{t:"Secure the bay",d:"Watch the forecast. Before Bura hits, secure bikes and moorings.",open:"storm",reward:100,test:i=>i.s.stats.prepared>=2},{t:"Buy the Konoba",d:"For sale at \u20AC2,400. Keep about \u20AC250 on the side for the first food order.",open:"konoba",reward:200,test:i=>i.owned("konoba")},{t:"Serve 60 guests",d:"Order food and keep the kitchen stocked every evening.",open:"supplies",reward:150,test:i=>i.s.stats.guests>=60},{t:"Upgrade the Workshop",d:"Level 2 repairs faster. You will need it in winter.",open:"workshop",reward:200,test:i=>i.lvl("workshop")>=2},{t:"Reach 3.8 stars",d:"Tap the stars to see what guests think of the bay.",open:"rep",reward:300,test:i=>i.s.rep>=3.8},{t:"Survive the winter",d:"Keep cash for upkeep and repairs until 1 May.",open:"ledger",reward:1e3,test:i=>i.s.day>=120},{t:"Grow the Konoba to level 4",d:"Yacht crews want a proper terrace.",open:"konoba",reward:1500,test:i=>i.lvl("konoba")>=4},{t:"Reach 4.5 stars",d:"Make this the best bay on the coast.",open:"rep",reward:2500,test:i=>i.s.rep>=4.5}];var y_={euro:'<path d="M18 6.5A7.5 7.5 0 1 0 18 17.5"/><path d="M4 10.4h9M4 13.6h8"/>',star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9L3.500 9.700l5.900-.8z"/>',shield:'<path d="M12 3l7.500 2.800v5.400c0 4.600-3 8-7.500 9.800-4.500-1.800-7.500-5.200-7.500-9.800V5.800z"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',pause:'<path d="M8.500 5v14M15.500 5v14" stroke-width="3"/>',play:'<path d="M8 5l11 7-11 7z" fill="currentColor"/>',bike:'<circle cx="6" cy="16" r="3.700"/><circle cx="18" cy="16" r="3.700"/><path d="M6 16l3.800-7h5.400L18 16M9.800 9l3.400 7H6M8.300 7h2.500M15.200 9l-.7-2.500H17"/>',fork:'<path d="M7 3v7a2.500 2.500 0 0 0 5 0V3M9.500 3v18M17 21V3c-2 1-3 3.500-3 6.500V13h3"/>',wrench:'<path d="M14.700 6.300a4.600 4.600 0 0 1 5.600-1.500l-3 3 .4 2.500 2.500.4 1.400-1.400a4.600 4.600 0 0 1-6.300 4.700L8.500 20.800a2.200 2.200 0 0 1-3.200-3.200l6.800-6.800a4.600 4.600 0 0 1 2.600-4.500z"/>',bread:'<path d="M4 11c0-3 3.500-5 8-5s8 2 8 5c0 1.200-.8 2-2 2v5H6v-5c-1.200 0-2-.8-2-2zM9.500 9.500l1 2M14 9.500l1 2"/>',boat:'<path d="M3 15h18l-2.500 5h-13zM11 12V3l7 9zM8.500 12V7L5 12z"/>',bed:'<path d="M3 19V6M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-8v6M6.500 12.500a1.600 1.600 0 1 0 0-3.200 1.600 1.600 0 0 0 0 3.200z"/>',crate:'<path d="M4 8l8-4 8 4v8.500L12 21l-8-4.500zM4 8l8 4.300L20 8M12 12.300V21"/>',gear:'<circle cx="12" cy="12" r="3.200"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200"/>',ferry:'<path d="M3 14h18l-2 5H5zM6 14V9.500h12V14M9 9.500V6h5v3.500"/>',van:'<path d="M3 16V7h11v9M14 10h4l3 3v3h-2.500M9.500 16h5"/><circle cx="7" cy="16.800" r="2"/><circle cx="16.800" cy="16.800" r="2"/>',wind:'<path d="M3 9h11a2.700 2.700 0 1 0-2.600-3.500M3 13h15.500a2.700 2.700 0 1 1-2.600 3.500M3 17h7"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M18.400 5.600L17 7M7 17l-1.400 1.400"/>',cloud:'<path d="M7 18a4 4 0 0 1-.4-8 5.500 5.500 0 0 1 10.600 1.300A3.400 3.400 0 0 1 17 18z"/>',bolt:'<path d="M7 14a4 4 0 0 1 0-7.500 5.500 5.500 0 0 1 10.300 1.200A3.300 3.300 0 0 1 17 14M12.800 11l-2.600 4.500h3.600L11.500 20"/>',book:'<path d="M5 19V5.500A2 2 0 0 1 7 3.500h12v14H7a2 2 0 0 0-2 2 1.800 1.800 0 0 0 1.800 1.500H19M9 8h6M9 11.500h4"/>',lock:'<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>',check:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',warn:'<path d="M12 4l9 16H3zM12 10v4.500M12 17.300v.2"/>',up:'<path d="M12 19V6M6 11.500L12 5.500l6 6"/>',flag:'<path d="M6 21V4h11l-2.500 4L17 12H6"/>',sound:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',anchor:'<circle cx="12" cy="5.500" r="2"/><path d="M12 7.500V21M8 11h8M4.500 14a7.500 7.500 0 0 0 15 0"/>',horizon:'<path d="M3 13h18M6 17.500c1.500-1.300 2.500-1.300 4 0s2.500 1.300 4 0 2.500-1.300 4 0M7.500 13a4.500 4.500 0 0 1 9 0M12 4v1.500M5 7l1 1M19 7l-1 1"/>',needle:'<path d="M12 2.500l5 17-5-3.500-5 3.500z" fill="currentColor" stroke="none"/>',eye:'<path d="M4 12l8-7 8 7M6 10.500V20h12v-9.500"/>'},Sn=(i,t="")=>`<svg class="i ${t}" viewBox="0 0 24 24" aria-hidden="true">${y_[i]||""}</svg>`,Ep={sunny:"sun",jugo:"cloud",bura:"wind",storm:"bolt"};var re,ds,Bs={},Oa=!0,sc,Tp=6,M_={sunny:[.1,.012,0],jugo:[.2,.06,.02],bura:[.22,.2,0],storm:[.3,.2,.16]};function ou(i){Oa=i,ds&&ds.gain.setTargetAtTime(i?.8:0,re.currentTime,.1)}function Ap(){if(re){re.state!=="running"&&!document.hidden&&re.resume();return}try{re=new(window.AudioContext||window.webkitAudioContext)}catch{return}ds=re.createGain(),ds.gain.value=Oa?.8:0,ds.connect(re.destination),sc=re.createBuffer(1,re.sampleRate*3,re.sampleRate);let i=sc.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1;let t=(e,n,s,r,a)=>{let o=re.createBufferSource();o.buffer=sc,o.loop=!0;let l=re.createBiquadFilter();l.type=e,l.frequency.value=n,l.Q.value=s;let c=re.createGain();c.gain.value=0;let u=re.createGain();u.gain.value=1-a;let f=re.createOscillator(),h=re.createGain();return f.frequency.value=r,h.gain.value=a,f.connect(h),h.connect(u.gain),f.start(),o.connect(l),l.connect(u),u.connect(c),c.connect(ds),o.start(Math.random()),{g:c,b:l}};Bs.sea=t("lowpass",520,.3,.13,.45),Bs.wind=t("bandpass",430,2.2,.21,.4),Bs.rain=t("highpass",2600,.2,.07,.1),_e.g=re.createGain(),_e.g.gain.value=0,_e.g.connect(re.destination),document.addEventListener("visibilitychange",()=>{document.hidden?re.suspend():re.resume()}),cu()}var _e={on:!0,vol:.62,src:null,g:null,buf:null,busy:!1};function lu(i){if(_e.on=i,!!re){if(_e.g.gain.setTargetAtTime(i?_e.vol:0,re.currentTime,.25),i)cu();else if(_e.src){let t=_e.src;_e.src=null,t.onended=null,t.stop(re.currentTime+1.2)}}}async function cu(i=.6){if(!(!_e.on||_e.src||_e.busy)){_e.busy=!0;try{if(!_e.buf){let t=await fetch("map/music/theme.mp3");if(!t.ok)throw 0;let e=await t.arrayBuffer(),n=window.OfflineAudioContext||window.webkitOfflineAudioContext,s=new n(2,1,32e3);_e.buf=await new Promise((r,a)=>{let o=s.decodeAudioData(e,r,a);o&&o.catch&&o.catch(a)})}if(_e.on){let t=_e.src=re.createBufferSource();t.buffer=_e.buf,t.connect(_e.g),t.onended=()=>{_e.src=null,cu(14+Math.random()*14)},_e.g.gain.setTargetAtTime(_e.vol,re.currentTime,.3),t.start(re.currentTime+i)}}catch{}_e.busy=!1}}function Fa(i,t,e){if(!re||document.hidden)return;let n=M_[i],s=re.currentTime,r={sunny:.62,jugo:.46,bura:.36,storm:.2}[i];if(r!==_e.vol&&(_e.vol=r,_e.on&&_e.g.gain.setTargetAtTime(r,s,2.5)),!!Oa&&((Fa.a=(Fa.a||0)+t)>.5&&(Fa.a=0,Bs.sea.g.gain.setTargetAtTime(n[0],s,1.2),Bs.wind.g.gain.setTargetAtTime(n[1],s,1.2),Bs.wind.b.frequency.setTargetAtTime(330+n[1]*1500+Math.random()*160,s,1),Bs.rain.g.gain.setTargetAtTime(n[2],s,1.2)),i==="sunny"&&e<20&&(Tp-=t)<0)){Tp=9+Math.random()*16;for(let a=0;a<3;a++)Wn(1250-a*60,.22,.014,"triangle",a*.27,820)}}function Wn(i,t,e,n="sine",s=0,r){if(!re||!Oa)return;let a=re.currentTime+s,o=re.createOscillator(),l=re.createGain();o.type=n,o.frequency.setValueAtTime(i,a),r&&o.frequency.exponentialRampToValueAtTime(r,a+t),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(e,a+.012),l.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(l),l.connect(ds),o.start(a),o.stop(a+t+.03)}function au(i,t,e){if(!re||!Oa)return;let n=re.currentTime,s=re.createBufferSource(),r=re.createBiquadFilter(),a=re.createGain();s.buffer=sc,r.type="lowpass",r.frequency.setValueAtTime(e,n),r.frequency.exponentialRampToValueAtTime(60,n+i),a.gain.setValueAtTime(t,n),a.gain.exponentialRampToValueAtTime(1e-4,n+i),s.connect(r),r.connect(a),a.connect(ds),s.start(n,Math.random()),s.stop(n+i)}var Qe={tap:()=>Wn(620,.07,.05,"triangle"),no:()=>Wn(210,.16,.07,"triangle",0,150),coin:()=>{Wn(990,.1,.05),Wn(1480,.2,.05,"sine",.07)},income:()=>Wn(1180,.09,.016),build:()=>{[392,523,659,784].forEach((i,t)=>Wn(i,.3,.05,"triangle",t*.08))},hammer:()=>{au(.08,.35,1800),setTimeout(()=>au(.08,.3,1600),170)},goal:()=>{[523,659,784,1047].forEach((i,t)=>Wn(i,.45,.055,"sine",t*.11))},horn:()=>{Wn(155,1.1,.09,"sawtooth"),Wn(196,1.1,.06,"sawtooth")},warn:()=>{Wn(440,.22,.07,"triangle"),Wn(349,.32,.07,"triangle",.24)},thunder:()=>setTimeout(()=>au(2.6,.7,420),350+Math.random()*900)},Rp=()=>({ctx:re&&re.state,playing:!!_e.src,len:_e.buf&&_e.buf.duration,gain:_e.g&&_e.g.gain.value});var fe=i=>document.getElementById(i),Qt=i=>(i<0?"\u2212\u20AC":"\u20AC")+Math.abs(Math.round(i)).toLocaleString("en-GB"),ks=i=>Math.round(i)+"%",Ba=new Map,si=(i,t)=>{Ba.get(i)!==t&&(Ba.set(i,t),fe(i).textContent=t)},ps=(i,t)=>Ba.get(i)!==t?(Ba.set(i,t),fe(i).innerHTML=t,!0):!1,Pp={workshop:"wrench",bikes:"bike",konoba:"fork",bakery:"bread",boats:"boat",apartments:"bed"},Ip=i=>`<div class="meter"><i class="${i<40?"low":i<70?"mid":""}" style="width:${Math.max(2,i)}%"></i></div>`,Te=(i,t,e="")=>`<div class="kv"><span>${i}</span><b class="${e}">${t}</b></div>`,Lp=(i,t)=>`<span class="dial">${t?Sn(Ep[i]):`<svg class="i" viewBox="0 0 24 24" style="transform:rotate(${ii[i].deg+180}deg)"><path d="M12 2.5l5 17-5-3.500-5 3.500z" fill="currentColor" stroke="none"/></svg>`}</span>`,rc=i=>`${i%10+1} ${Os[Math.floor(i/10)%12]}`;function Dp(i){let t=null,e={food:0,parts:0,mode:"ferry"},n=!1,s=!1,r=()=>i.sim;ps("h-star",Sn("star")),ps("h-shield",Sn("shield")),ps("h-menu",Sn("menu")),fe("dock").innerHTML=[["workshop","wrench","Workshop"],["supplies","crate","Supplies"],["storm","wind","Storm"],["ledger","book","Ledger"]].map(([P,O,G])=>`<button data-open="${P}">${Sn(O)}<span>${G}</span><small id="d-${P}"></small><i class="dot" id="dot-${P}" hidden></i></button>`).join(""),fe("speed").innerHTML=`<button data-act="look" aria-label="Look out to sea">${Sn("horizon")}</button>`+[[0,Sn("pause")],[1,"1\xD7"],[2,"2\xD7"],[4,"4\xD7"]].map(([P,O])=>`<button data-speed="${P}" aria-label="${P?P+" times speed":"Pause"}">${O}</button>`).join("");let a=(P,O="")=>`<div class="sh"><h2>${P}${O?`<small>${O}</small>`:""}</h2><button class="ib" data-close aria-label="Close">${Sn("close")}</button></div>`,o=(P,O,G=!0,pt="")=>`<button class="btn ${G?pt:"off"}" data-act="${O}">${P}</button>`;function l(P,O){let G=r(),pt=G.cond(P),$=G.s.jobs.findIndex(_t=>_t.t===P),X=G.jobSpec(P),K=P==="fleet"?"Service":"Repair",nt=$>=0?G.s.jobs[$]:null,rt=nt?$===0?`In progress, ${ks((1-nt.left/nt.h)*100)}`:`Waiting, ${$+1} in line`:pt>98?"In top shape":`${X.parts} ${X.parts>1?"parts":"part"}${X.cash?`, ${Qt(X.cash)}`:""}, about ${Math.max(1,Math.round(X.hours/pe.workshop.speed[G.lvl("workshop")-1]))} h`;return`<div class="line"><div><b>${ru[P]} <span style="font-weight:500;color:var(--mute)">${ks(pt)}</span></b>${Ip(pt)}<small>${O&&!nt?O+" ":""}${rt}</small></div>${nt||pt>98?"":o(K,"repair:"+P,G.s.parts>=X.parts&&G.s.cash>=X.cash,"sm").replace("btn off","btn off sm")}</div>`}function c(P){let O=r(),G=O.lvl(P),pt=pe[P],$=O.upgradeCost(P);if(!$)return'<div class="sec"><h3>Top level reached</h3><p>Nothing left to build here.</p></div>';let X=(_t,Ft,Rt)=>`<div>${_t}<b>${Ft} <em>\u203A ${Rt}</em></b></div>`,K=G-1,nt=X("Upkeep a day",Qt(pt.upkeep[K]),Qt(pt.upkeep[G])),rt=P==="bikes"?X("Bikes",pt.fleet[K],pt.fleet[G])+X("Rate",Qt(pt.rate[K]),Qt(pt.rate[G]))+nt:P==="konoba"?X("Seats",pt.seats[K],pt.seats[G])+X("Per guest",Qt(pt.spend[K]),Qt(pt.spend[G]))+nt+X("Food store",O.foodCap(),O.foodCap()+60):X("Repair speed",pt.speed[K]+"\xD7",pt.speed[G]+"\xD7")+X("Parts saved",ks(pt.partsOff[K]*100),ks(pt.partsOff[G]*100))+nt+X("Parts store",O.partsCap(),O.partsCap()+15);return`<div class="sec"><h3>Upgrade to level ${G+1}</h3><div class="up">${rt}</div>${o(`Upgrade <small>${Qt($)}</small>`,"upgrade:"+P,O.s.cash>=$)}</div>`}let u=P=>{let O=r(),G=O.s.biz[P].price;return`<div class="sec"><h3>Prices</h3><div class="seg">${["Low","Fair","Premium"].map((pt,$)=>{let X=O.s.biz[P].price;O.s.biz[P].price=$;let K=O.ticket(P);return O.s.biz[P].price=X,`<button class="${$===G?"on":""}" data-act="price:${P}:${$}">${pt}<small>${Qt(K)}</small></button>`}).join("")}</div><p style="margin:9px 0 0;font-size:14px">${["More guests and happier reviews, less from each.","A steady balance.","More from each guest. Works best with a high star rating."][G]}</p></div>`},f={bikes(){let P=r(),O=P.s.biz.bikes,G=P.s.today,pt=P.usableBikes();return a(pe.bikes.name,`Level ${O.lvl}, ${pe.bikes.fleet[O.lvl-1]} bikes`)+`<div class="sec">${P.s.prep.bikes?Te("Today","Stowed for the storm"):Te("Rented today",`${G.bikes} of ${pt} ready`)}${Te("Earned today",Qt(G.in.bikes||0))}${Te("Upkeep a day",Qt(P.upkeepOf("bikes")))}</div><div class="sec">${l("fleet","Worn bikes stay in the rack.")}${l("bikes")}</div>${u("bikes")}${c("bikes")}`},konoba(){let P=r(),O=P.s.biz.konoba,G=P.s.today;return O.lvl?a(pe.konoba.name,`Level ${O.lvl}, ${P.seats()} seats open`)+`<div class="sec">${Te("Guests today",`${G.guests} of ${Math.floor(P.seats()*1.5)}`)}${Te("Earned today",Qt(G.in.konoba||0))}${Te("Food in store",`${P.s.food} of ${P.foodCap()}`,P.s.food<20?"neg":"")}${Te("Upkeep a day",Qt(P.upkeepOf("konoba")))}${P.s.food<25?o("Order food","open:supplies",!0,"alt"):""}</div><div class="sec">${l("konoba")}</div>${u("konoba")}${c("konoba")}`:a(pe.konoba.name,"For sale")+`<p>A stone tavern right on the Riva, closed since the old owner retired. It earns more than bikes, but every guest eats one unit of food and the kitchen is only as good as your deliveries.</p><div class="up"><div>Seats<b>${pe.konoba.seats[0]}</b></div><div>Per guest<b>${Qt(pe.konoba.spend[0])}</b></div><div>Upkeep a day<b>${Qt(pe.konoba.upkeep[0])}</b></div><div>Open<b>All year</b></div></div>${o(`Buy the Konoba <small>${Qt(pe.konoba.price)}</small>`,"buy:konoba",P.s.cash>=pe.konoba.price)}${P.s.cash<pe.konoba.price?`<p style="margin:10px 0 0">You need ${Qt(pe.konoba.price-P.s.cash)} more.</p>`:""}`},workshop(){let P=r(),O=P.s;return a(pe.workshop.name,`Level ${P.lvl("workshop")}, ${O.jobs.length?O.jobs.length+(O.jobs.length>1?" jobs":" job")+" on the list":"crew is free"}`)+`<div class="sec">${Te("Spare parts",`${O.parts} of ${P.partsCap()}`,O.parts<5?"neg":"")}${O.parts<8?o("Order parts","open:supplies",!0,"alt"):""}</div><div class="sec">${["fleet","riva","workshop","bikes",...P.owned("konoba")?["konoba"]:[]].map(G=>l(G)).join("")}</div>
      <div class="sec"><button class="line hitrow" data-act="hand"><div><b>Island hand</b><small>${Qt(ic)} a day. Starts repairs by himself each morning and covers for you on van runs.</small></div><span class="sw ${O.hand?"on":""}"></span></button></div>${c("workshop")}`},supplies(){let P=r(),O=P.s,G=e,pt=P.orderCost(G.mode,G.food,G.parts),$=G.food+G.parts>0,X=P.ferryEta(),K=P.forecast(),nt=K[X],rt=nt.k==="bura"||nt.k==="storm",_t={food:P.foodCap()-O.food-P.incoming("food"),parts:P.partsCap()-O.parts-P.incoming("parts")},Ft=(Et,Jt,Pt,Wt)=>`<div class="line">${Sn(Pt)}<div><b>${Jt}</b><small>${O[Et]} of ${Et==="food"?P.foodCap():P.partsCap()} in store${P.incoming(Et)?`, ${P.incoming(Et)} on the way`:""}. ${Qt(fs[Et][G.mode])} each</small></div><div class="step" style="flex:none"><button data-act="cart:${Et}:${-Wt}" aria-label="Less">\u2212</button><b>${G[Et]}</b><button data-act="cart:${Et}:${Wt}" aria-label="More">+</button></div></div>`;G.food=Math.max(0,Math.min(G.food,_t.food)),G.parts=Math.max(0,Math.min(G.parts,_t.parts));let Rt=G.mode==="ferry"?rt?`<p style="color:#ffc6b3">${ii[nt.k].name} is forecast for the delivery day${nt.sure<100?` (${nt.sure}%)`:""}. A cancelled ferry is refunded, but the goods will not come.</p>`:`<p>Arrives ${X===1?"tomorrow":"in 2 days"} at 10:00. ${nt.k==="jugo"?"Jugo may delay it by a day.":"Bura cancels the ferry."}</p>`:`<p>${P.wild?"No ferry today, so the van cannot leave the island.":`Lower prices and stock right away. You are gone for a day: the village runs at ${O.hand?85:50}%.`}</p>`;return a("Supplies","Everything here comes across the sea")+`<div class="seg"><button class="${G.mode==="ferry"?"on":""}" data-act="mode:ferry">Ferry delivery<small>${Qt(fs.ferryFee)} fee</small></button><button class="${G.mode==="van"?"on":""}" data-act="mode:van">Mainland van run<small>${Qt(fs.vanTrip)} trip</small></button></div><div style="padding:8px 0">${Ft("food","Food","fork",10)}${Ft("parts","Spare parts","gear",4)}</div>${Rt}${o($?`${G.mode==="ferry"?"Place order":"Send the van"} <small>${Qt(pt)}</small>`:"Choose food or parts","order",$&&O.cash>=pt&&!(G.mode==="van"&&(P.wild||O.van>0)))}${O.orders.length?`<div class="sec" style="margin-top:14px"><h3>On the way</h3>${O.orders.map(Et=>Te([Et.food&&Et.food+" food",Et.parts&&Et.parts+" parts"].filter(Boolean).join(", "),rc(Et.day)+(Et.late?", late":""))).join("")}</div>`:""}`},storm(){let P=r(),O=P.s,G=P.forecast(),pt=P.prepIds(),$=pt.every(nt=>O.prep[nt]),X=pt.filter(nt=>!O.prep[nt]).reduce((nt,rt)=>nt+Fs[rt].cost,0),K=G[1].k==="bura"||G[1].k==="storm";return a("Storm watch",`Bay condition ${ks(P.integrity())}`)+`<div class="days">${G.map((nt,rt)=>`<div class="w-${nt.k}">${Lp(nt.k)}<b>${ii[nt.k].name}</b><small>${["Today","Tomorrow",nt.sure+"% sure"][rt]}</small><small>${ii[nt.k].kts} kn ${ii[nt.k].from}</small></div>`).join("")}</div><p style="margin:12px 0 4px">${ii[K?G[1].k:G[0].k].text}</p>
      <div class="sec">${pt.map(nt=>`<button class="line hitrow" data-act="prep:${nt}"><div><b>${Fs[nt].name}</b><small>${Qt(Fs[nt].cost)}. ${Fs[nt].text}</small></div><span class="sw ${O.prep[nt]?"on":""}"></span></button>`).join("")}<p style="font-size:14px;margin:6px 0 12px">Damage starts at 9:00. The crew opens everything again on the first calm morning.</p>
      ${$?o("Everything is secured","none",!1):(()=>{let nt=Ft=>o(`Secure everything now <small>${Qt(X)}</small>`,"prepall",!0,Ft),rt=Ft=>o(O.plan?"Planned for 23:00. Tap to cancel":`Secure tonight at 23:00 <small>${Qt(X)}</small>`,"plan",!0,Ft),_t='<div style="height:8px"></div>';return P.wild?nt("")+_t+rt("alt"):rt("")+_t+nt("alt")})()}</div><div class="sec">${l("riva","A damaged Riva keeps guests away.")}</div>`},ledger(){let P=r(),O=P.s,G=O.today,pt={bikes:"Bike rentals",konoba:"Konoba",goals:"Goal rewards",refund:"Refunds",loan:"Bank loan",invest:"Upgrades",repairs:"Repairs",supplies:"Supplies",storm:"Storm prep",upkeep:"Upkeep",wages:"Wages"},$=Object.entries(G.in).map(([K,nt])=>Te(pt[K],"+"+Qt(nt))).join("")+Object.entries(G.out).map(([K,nt])=>Te(pt[K],"\u2212"+Qt(nt),"neg")).join(""),X=P.summer?Te("Days until winter",P.daysToWinter())+Te("Winter upkeep, 60 days",Qt(P.upkeep()*.76*60)):Te("Days until 1 May",P.daysToSummer())+Te("Cash lasts at this upkeep",O.cash>0?Math.floor(O.cash/P.upkeep())+" days":"Overdrawn",O.cash/P.upkeep()<P.daysToSummer()?"neg":"");return a("Ledger",`${rc(O.day)}, year ${P.year}`)+`<div class="sec">${Te("In the bank",Qt(O.cash),O.cash<0?"neg":"")}${Te("Due at midnight","\u2212"+Qt(P.upkeep()))}${X}${O.loan?Te("Loan, days left",O.loan):""}</div><div class="sec"><h3>Today</h3>${$||"<p>Nothing booked yet.</p>"}</div>${O.months.length?`<div class="sec"><h3>By month</h3>${h(O.months.slice(-12))}</div>`:""}${!O.loanUsed&&O.cash<600?`<div class="sec"><h3>Bank loan</h3><p>\u20AC3,000 now, \u20AC50 a day for 80 days. Only once.</p>${o("Take the loan","loan",!0,"alt")}</div>`:""}<div class="sec log"><h3>Harbour log</h3>${O.log.slice(0,14).map(K=>`<div class="${K.tone}"><span>${K.d%10+1} ${Os[Math.floor(K.d/10)%12].slice(0,3)}</span>${K.text}</div>`).join("")||"<p>Quiet so far.</p>"}</div>`},rep(){let P=r(),O=P.s.rep;return a("Reputation","More stars bring more guests")+`<div class="line"><div class="stars">${[1,2,3,4,5].map(G=>Sn("star",O>=G-.25?"f":"")).join("")}</div><b style="font-size:22px">${O.toFixed(1)}</b></div><div class="sec">${P.repParts().map(([G,pt])=>`<div class="kv" style="padding-bottom:0"><span style="color:var(--txt)">${G}</span><b>${ks(pt*100)}</b></div>${Ip(pt*100)}`).join("")}${P.s.today.lost?`<p>${P.s.today.lost} guests turned away today.</p>`:""}</div>`},goal(){let P=r().goal();return P?a(P.t,`Reward ${Qt(P.reward)}`)+`<p>${P.d}</p>${o({supplies:"Open supplies",bikes:"Open the bike shop",storm:"Open storm watch",konoba:"Go to the Konoba",workshop:"Open the Workshop",rep:"See what guests think",ledger:"Open the ledger"}[P.open],"open:"+P.open)}`:a("All goals reached","The bay is yours")+"<p>More of the village opens in the next version.</p>"},menu(){let P=i.opts;return a("Menu",`SeaPalace ${i.version}`)+`<div class="sec"><button class="line hitrow" data-act="opt:sound"><div><b>Sound</b><small>Sea, wind and weather</small></div><span class="sw ${P.sound?"on":""}"></span></button><button class="line hitrow" data-act="opt:music"><div><b>Music</b><small>Slow Tide, calm guitar and keys</small></div><span class="sw ${P.music?"on":""}"></span></button><button class="line hitrow" data-act="opt:hold"><div><b>Pause while a panel is open</b><small>Plan in peace. Turn off for a harder game.</small></div><span class="sw ${P.hold?"on":""}"></span></button></div>
      <div class="sec"><h3>Graphics</h3><div class="seg">${["low","medium","high"].map(O=>`<button class="${P.q===O?"on":""}" data-act="q:${O}">${O[0].toUpperCase()+O.slice(1)}</button>`).join("")}</div><p style="margin:9px 0 0;font-size:14px">Resolution adapts by itself to keep the picture smooth. Changing this reloads the game, your progress is saved.</p><div style="height:10px"></div>${o("Run speed test <small>35 seconds</small>","bench",!0,"alt")}</div>
      <div class="sec"><h3>How the bay works</h3><p>From May to October guests come and money flows. From November to April the bay is empty, upkeep goes on and the storms arrive. Read the forecast, secure the bay before Bura, and keep enough cash and spare parts for the winter.</p></div>
      <div class="sec"><a class="rx" href="https://raxdev-apps.github.io/" target="_blank" rel="noopener"><strong>RX</strong><span><b>More from RAXDEV</b><br>Games, apps and tools</span></a></div>${o("Start over","restart",!0,"alt")}<p style="font-size:13px;margin:14px 0 0;color:var(--mute)">Map data \xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" style="color:inherit">OpenStreetMap contributors</a>. Heights from <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noopener" style="color:inherit">Terrain Tiles</a>. Stone and roof materials from <a href="https://polyhaven.com" target="_blank" rel="noopener" style="color:inherit">Poly Haven</a>.</p>`}};for(let P of Object.keys(Lr))f[P]=()=>a(Lr[P].name,"Boarded up for now")+`<p>${Lr[P].text}</p><p>Opens in the next version of the village.</p>`;function h(P){let O=Math.max(1,...P.map(G=>Math.max(G.i,G.e)));return`<div class="bars">${P.map(G=>`<div title="${Os[G.k%12]}: in ${Qt(G.i)}, out ${Qt(G.e)}"><i style="height:${G.i/O*100}%"></i><i style="height:${G.e/O*100}%"></i></div>`).join("")}</div><div class="xl">${P.map(G=>`<span>${Os[G.k%12].slice(0,P.length>7?1:3)}</span>`).join("")}</div><div class="key"><span>Income</span><span>Running costs</span></div>`}function p(P){if(!f[P])return;let O=t===P;t=P,P==="supplies"&&!O&&b(),Ba.delete("sheet-in"),ps("sheet-in",f[P]()),fe("sheet-in").scrollTop=0,fe("sheet").classList.add("open"),fe("sheet").setAttribute("aria-hidden","false"),document.querySelectorAll("#dock button").forEach(G=>G.classList.toggle("on",G.dataset.open===P)),i.onPanel(P)}function x(){t&&(t=null,fe("sheet").classList.remove("open"),fe("sheet").setAttribute("aria-hidden","true"),document.querySelectorAll("#dock .on").forEach(P=>P.classList.remove("on")),i.onPanel(null))}function b(){let P=r(),O=P.s;e.mode="ferry";let G=P.owned("konoba")?Math.min(P.foodCap()-O.food-P.incoming("food"),Math.ceil(Math.min(P.demand("konoba","sunny"),pe.konoba.seats[P.lvl("konoba")-1]*1.5)*2.5)-O.food-P.incoming("food")):0;for(e.food=Math.max(0,Math.round(G/10)*10),e.parts=Math.max(0,Math.min(P.partsCap()-O.parts-P.incoming("parts"),12-O.parts-P.incoming("parts"))),e.parts=Math.ceil(e.parts/4)*4;P.orderCost("ferry",e.food,e.parts)>O.cash&&e.food+e.parts>0;)e.food>=10?e.food-=10:(e.food=0,e.parts=Math.max(0,e.parts-4))}function m(){if(!t)return;if(n){s=!0;return}let P=fe("sheet-in").scrollTop;ps("sheet-in",f[t]())&&(fe("sheet-in").scrollTop=P)}function d(P){let O=r(),[G,pt,$]=P.split(":"),X={ok:!0};if(G==="open")return p(pt);if(G==="cart"){let K=pt==="food"?O.foodCap()-O.s.food-O.incoming("food"):O.partsCap()-O.s.parts-O.incoming("parts"),nt=e[pt];e[pt]=Math.max(0,Math.min(K,e[pt]+ +$)),nt===e[pt]&&+$>0?X={ok:!1,msg:"The store has no more room."}:Qe.tap()}else if(G==="mode")e.mode=pt,Qe.tap();else if(G==="order")X=O.order(e.mode,e.food,e.parts),X.ok&&(e.food=e.parts=0);else if(G==="repair")X=O.repair(pt);else if(G==="upgrade")X=O.upgrade(pt);else if(G==="buy")X=O.buy(pt);else if(G==="price")X=O.setPrice(pt,+$);else if(G==="prep")X=O.prepare(pt,!O.s.prep[pt]);else if(G==="prepall")X=O.prepareAll();else if(G==="plan")X=O.planNight();else if(G==="hand")X=O.toggleHand();else if(G==="bench"){i.startBench();return}else if(G==="copybench"){let K=fe("bench-t");(navigator.clipboard?navigator.clipboard.writeText(K.textContent):Promise.reject()).then(()=>M("Result copied"),()=>{let nt=getSelection(),rt=document.createRange();K.style.userSelect="text",K.style.webkitUserSelect="text",rt.selectNodeContents(K),nt.removeAllRanges(),nt.addRange(rt),M("Select and copy the text")});return}else if(G==="look"){x(),i.look(),Qe.tap();return}else if(G==="loan")X=O.takeLoan(),X.ok&&w();else if(G==="opt"||G==="q")i.setOpt(G==="q"?"q":pt,G==="q"?pt:!i.opts[pt]),Qe.tap();else if(G==="restart"){_('<h2>Start over?</h2><p>This deletes your bay and begins again on 1 May. It cannot be undone.</p><button class="btn" data-act="closemodal">Keep my bay</button><button class="btn alt" data-act="wipe">Delete and start over</button>');return}else if(G==="closemodal")w();else if(G==="wipe"){w(),x(),i.newGame();return}else if(G==="play"){i.play(pt==="new");return}X.msg&&M(X.msg,X.ok?"":"bad"),!X.ok&&X.msg&&Qe.no(),m(),R()}addEventListener("pointerdown",()=>{n=!0,i.unlock()},!0),addEventListener("click",()=>i.unlock(),!0);let y=()=>{n=!1,s&&(s=!1,setTimeout(m,60))};addEventListener("pointerup",y,!0),addEventListener("pointercancel",y,!0),document.addEventListener("click",P=>{let O=P.target.closest("[data-act],[data-open],[data-close],[data-speed]");O&&(O.dataset.act?d(O.dataset.act):"close"in O.dataset?(Qe.tap(),x()):O.dataset.speed?(Qe.tap(),i.setSpeed(+O.dataset.speed)):(Qe.tap(),t===O.dataset.open?x():p(O.dataset.open)))}),addEventListener("keydown",P=>{P.key==="Escape"?x():P.key===" "&&P.target===document.body?(P.preventDefault(),i.setSpeed(i.speed?0:i.last||1)):"124".includes(P.key)&&i.mode==="play"&&P.key.length===1&&i.setSpeed(+P.key)});function M(P,O=""){let G=document.createElement("div");G.className="toast "+O,G.textContent=P;let pt=fe("toasts");for(;pt.children.length>1;)pt.firstChild.remove();pt.append(G),setTimeout(()=>G.remove(),2900)}function _(P){fe("modal").innerHTML=`<div class="card" role="dialog" aria-modal="true">${P}</div>`,fe("modal").hidden=!1,i.onModal(!0)}function w(){fe("modal").hidden||(fe("modal").hidden=!0,i.onModal(!1))}function S(){let P=r(),O=P.upkeep()*60,G=P.s.cash;_(`<h2>Winter is here</h2><p>The last guests are gone. Until 1 May the bay lives on savings, and most of the storms come now.</p><div class="sec">${Te("In the bank",Qt(G))}${Te("Upkeep, 60 days","\u2212"+Qt(O))}${Te("Left for repairs",Qt(G-O),G<O?"neg":"")}${Te("Spare parts",P.s.parts)}</div><p>${G<O?"You are short. The Konoba still feeds the locals, and the bank lends once.":"You can make it, if you secure the bay before each Bura."}</p><button class="btn" data-act="closemodal">Into the winter</button>`)}function C(P){let O=r(),G=O.s.months.slice(-12),pt=$=>G.reduce((X,K)=>X+K[$],0);_(`<h2>Year ${P} survived</h2><p>It is 1 May. The first ferry with guests is on its way.</p>${h(G)}<div class="sec" style="margin-top:14px">${Te("Income",Qt(pt("i")))}${Te("Running costs","\u2212"+Qt(pt("e")))}${Te("Invested in the village","\u2212"+Qt(pt("x")))}${Te("In the bank",Qt(O.s.cash))}${Te("Storm days so far",O.s.stats.survived)}${Te("Reputation",O.s.rep.toFixed(1)+" stars")}</div><button class="btn" data-act="closemodal">Start year ${P+1}</button>`)}function v(P,O){let G=Math.min(...P.map($=>$.fps)),pt=G>=55?"Smooth everywhere":G>=40?"Good, with room to improve":G>=28?"Playable, but not smooth":"Too slow on this device";_(`<h2>${pt}</h2><p>Average frames per second, and the slowest one percent.</p><div class="sec">${P.map($=>Te($.n,`${Math.round($.fps)} <span style="color:var(--mute);font-weight:500">/ ${Math.round($.low)}</span>`,$.fps<40?"neg":"")).join("")}</div><pre id="bench-t"></pre><button class="btn" data-act="copybench">Copy result</button><button class="btn alt" data-act="closemodal">Back to the bay</button>`),fe("bench-t").textContent=[`SeaPalace ${i.version} speed test`,...P.map($=>`${$.n}: ${Math.round($.fps)} fps, low ${Math.round($.low)}`),`Graphics: ${O.q}, ${O.fx}`,`Picture: ${O.size}, scale ${O.scale}`,`Load: ${O.calls[0]} calls, ${Math.round(O.calls[1]/1e3)}k triangles`,`GPU: ${O.gpu}`,`Device: ${O.device}`].join(`
`)}function E(){let P=r();_(`<h2>The bank has closed the account</h2><p>You are ${Qt(-P.s.cash)} overdrawn on ${rc(P.s.day)}, year ${P.year}. The limit is ${Qt(1500)}.</p>${P.s.loanUsed?"":'<button class="btn" data-act="loan">Take a \u20AC3,000 loan and go on</button>'}<button class="btn ${P.s.loanUsed?"":"alt"}" data-act="wipe">Start again on 1 May</button>`)}function R(){let P=r(),O=P.s,G=O.today,pt=P.hour,$=_t=>Object.values(_t).reduce((Ft,Rt)=>Ft+Rt,0),X=$(G.in)-(G.in.loan||0)-$(G.out)+(G.out.invest||0);si("h-cash",Qt(O.cash)),si("h-net",X?(X>0?"+":"")+Qt(X):"today"),fe("h-net").classList.toggle("neg",X<0),fe("h-cash").classList.toggle("neg",O.cash<0),si("h-rep",O.rep.toFixed(1));let K=P.integrity();si("h-int",ks(K)),fe("h-int").parentNode.classList.toggle("bad",K<60),si("h-date",rc(O.day)),si("h-time",`${String(Math.floor(pt%24)).padStart(2,"0")}:00`),si("h-season",P.summer?`${P.daysToWinter()} days to winter`:`${P.daysToSummer()} days to summer`);let nt=P.forecast();ps("fc",nt.map((_t,Ft)=>`<span class="w-${_t.k}">${Lp(_t.k)}<span><small>${Ft===0?ii[_t.k].kts+" kn":Ft===1?"Tomorrow":_t.sure+"% likely"}</small><b>${_t.k==="storm"?"Storm":ii[_t.k].name}</b></span></span>`).join(""));let rt=P.goal();ps("goal",rt?`${Sn("flag")}<span><b>${rt.t}</b><small>Reward ${Qt(rt.reward)}</small></span>`:`${Sn("check")}<span><b>All goals reached</b></span>`),si("d-workshop",O.jobs.length?`${O.jobs.length} ${O.jobs.length>1?"jobs":"job"}`:"Free"),si("d-supplies",P.owned("konoba")?`${O.food} / ${O.parts}`:`${O.parts} parts`),si("d-storm",P.prepIds().every(_t=>O.prep[_t])?"Secured":O.plan?"23:00":"Open"),si("d-ledger",Qt(-P.upkeep())+"/d"),fe("dot-supplies").hidden=!(P.owned("konoba")&&O.food+P.incoming("food")<20||O.parts+P.incoming("parts")<3),fe("dot-storm").hidden=!(!P.prepIds().every(_t=>O.prep[_t])&&!O.plan&&nt.slice(0,2).some(_t=>_t.k==="bura"||_t.k==="storm")),fe("dot-workshop").hidden=!["riva","workshop","bikes",...P.owned("konoba")?["konoba"]:[]].some(_t=>P.cond(_t)<60&&!O.jobs.some(Ft=>Ft.t===_t)),I(nt)}function I(P){let O=r(),G=O.s,pt=O.prepIds().every(nt=>G.prep[nt])||G.plan,$=P[0].k==="bura"||P[0].k==="storm"?0:P[1].k==="bura"||P[1].k==="storm"?1:-1,X=$>=0&&!pt&&!($===0&&O.hour>20)&&!t,K=fe("alert");K.hidden===X&&(K.hidden=!X),X&&(K.classList.toggle("storm",P[$].k==="storm"),ps("alert",`${Sn("warn")}<p><b>${ii[P[$].k].name} ${$?"tomorrow":"is here"}</b>${$?"Secure the bay tonight.":"Damage grows by the hour."}</p>${$?'<button class="btn sm" data-act="plan">Secure tonight</button>':'<button class="btn sm" data-act="prepall">Secure now</button>'}`))}function N(){let P=r();fe("needle").style.left=((P.s.day%120+P.s.tick/40)/120*100).toFixed(2)+"%"}function H(P){document.querySelectorAll("#speed button").forEach(O=>O.classList.toggle("on",+O.dataset.speed===P))}let U={},D={x:0,y:0,on:!1};for(let P of Object.keys(Pp)){let O=document.createElement("button");O.className="pin",O.dataset.open=P,O.setAttribute("aria-label",(pe[P]||Lr[P]).name),fe("pins").append(O),U[P]={el:O,k:""}}function Y(){let P=r(),O=P.s;for(let G in U){let pt="",$=Pp[G],X=0;Lr[G]?(pt="locked",$="lock"):P.owned(G)?((O.biz[G].cond<60||G==="bikes"&&P.cond("fleet")<45||G==="konoba"&&O.food<10)&&(pt="need"),G==="workshop"&&O.jobs.length&&(X=Math.round((1-O.jobs[0].left/O.jobs[0].h)*12)/12||.04)):(pt=O.cash>=pe[G].price?"sale":"locked",$=pt==="sale"?"fork":"lock");let K=pt+$+X;U[G].k!==K&&(U[G].k=K,U[G].el.className="pin "+pt,U[G].el.innerHTML=`<span>${Sn($)}</span>${X?`<i><svg viewBox="0 0 42 42"><circle cx="21" cy="21" r="19.500" pathLength="100" stroke-dasharray="${X*100} 100"/></svg></i>`:""}`)}}function Q(P){for(let O in U){let G=U[O];P.project(O,D),D.on!==G.on&&(G.on=D.on,G.el.style.display=D.on?"":"none"),D.on&&(G.el.style.transform=`translate3d(${D.x.toFixed(1)}px,${D.y.toFixed(1)}px,0)`)}}let ct=Array.from({length:6},()=>{let P=document.createElement("div");return P.className="pop",fe("fx").append(P),P}),J=0,at={};function ft(P,O){at[P]=(at[P]||0)+O}function Tt(P){for(let O in at){if(P.project(O,D),D.on){let G=ct[J++%ct.length];G.innerHTML=`<b>+${Qt(at[O])}</b>`,G.style.opacity=1,G.style.transform=`translate3d(${D.x+14}px,${D.y-34}px,0)`,Qe.income()}delete at[O]}}return{benchResult:v,show:p,hide:x,refresh:m,hud:R,toast:M,modal:_,closeModal:w,winter:S,year:C,over:E,needle:N,speed:H,pinState:Y,placePins:Q,income:ft,flushPops:Tt,get open(){return t},get modalOpen(){return!fe("modal").hidden},title(P){fe("title").classList.remove("boot"),fe("t-act").innerHTML=P?`<button class="btn" data-act="play">Continue <small>${P}</small></button><button class="btn alt" data-act="restart">New game</button>`:'<button class="btn" data-act="play:new">Open the bay</button>'},enter(){fe("title").classList.add("gone"),setTimeout(()=>{fe("title").hidden=!0},520);for(let P of["hud","low","dock","pins"])fe(P).hidden=!1},bar(P){fe("t-bar").style.transform=`scaleX(${P})`}}}var Bp="seapalace.save.v1",kp="seapalace.settings",zp=i=>{try{return JSON.parse(localStorage.getItem(i))}catch{return null}},Hp=(i,t)=>{try{localStorage.setItem(i,JSON.stringify(t))}catch{}},$t={version:"0.5.0",music:Rp,mode:"title",speed:1,last:1,held:!1,modal:!1,opts:Object.assign({sound:!0,music:!0,hold:!0,q:Mp()},zp(kp)||{}),bench:null,startBench:T_,sim:null,look:()=>Oe.lookOut(),unlock:Ap,setSpeed:uc,setOpt:w_,newGame:P_,play:Vp,onPanel:E_,onModal:C_},Oe,ye,ka=0,lc=0,Up=0,Np=0,Fp=0;function fu(){$t.sim.on((i,t)=>{i==="income"?ye.income(t.id,t.v):i==="note"?t.tone!=="info"&&ye.toast(t.text,t.tone==="good"?"good":t.tone==="bad"?"bad":""):i==="goal"?(Qe.goal(),ye.toast(`${t.g.t}: done. +\u20AC${t.g.reward}`,"good")):i==="warning"?(Qe.warn(),$t.speed>1&&uc(1)):i==="ferry"?Qe.horn():i==="repaired"?Qe.hammer():Qe[i]&&Qe[i](),i==="winter"&&ye.winter(),i==="year"&&ye.year(t.year),i==="over"&&ye.over(),(i==="newday"||i==="build")&&ms()})}function ms(){$t.mode==="play"&&Hp(Bp,$t.sim.s)}function uc(i){$t.speed=i,i&&($t.last=i),ye.speed(i)}function w_(i,t){$t.opts[i]=t,Hp(kp,$t.opts),i==="sound"&&ou(t),i==="music"&&lu(t),i==="q"&&(ms(),location.reload()),ye.refresh()}function E_(i){$t.held=!!i&&$t.opts.hold,i?Oe.focus({storm:"none",supplies:"none"}[i]||i,!0):$t.mode==="play"&&Oe.home()}var cc=[["Whole bay, midday",12,"sunny"],["Waterfront, afternoon",15.5,"sunny"],["Street close up",11,"sunny"],["Mega storm",14,"storm"],["Sunset over the sea",19.6,"sunny"]];function T_(){ye.closeModal(),ye.hide(),$t.bench={i:0,t:-.7,ms:[],out:[]},document.body.classList.add("bench")}function A_(i){let t=$t.bench;if(t){if(t.t+=i/1e3,t.t>0&&t.ms.push(i),t.t>=6){let e=t.ms.slice().sort((s,r)=>s-r),n=e.reduce((s,r)=>s+r,0)/e.length;if(t.out.push({n:cc[t.i][0],fps:1e3/n,low:1e3/e[Math.min(e.length-1,Math.floor(e.length*.99))]}),t.ms=[],t.t=-.7,++t.i>=cc.length)return R_()}Oe.fly(t.i,Math.max(0,Math.min(1,t.t/6)))}}function R_(){let i=$t.bench.out;$t.bench=null,document.body.classList.remove("bench"),Oe.home(!0);let t=Oe.renderer.domElement;ye.benchResult(i,{device:(navigator.userAgent.match(/\(([^)]+)\)/)||[])[1]||"",gpu:Oe.gpu(),size:`${t.width} \xD7 ${t.height}`,scale:Math.round(Oe.scale*100)+"%",q:$t.opts.q,fx:Oe.fx,calls:Oe.calls()})}function C_(i){$t.modal=i}function P_(){$t.sim=new Ir,fu(),$t.mode==="title"?Vp(!0):(ms(),uc(1),ye.hud(),ye.pinState(),Oe.home())}function Vp(i){i&&($t.sim=new Ir,fu()),$t.mode="play",ye.enter(),ye.hud(),ye.pinState(),uc(1),Oe.home(),ms(),$t.sim.s.over&&ye.over()}var hc={hour:9,wx:"sunny",crowd:0,riders:0,parked:0,tables:0,diners:0,beach:0,anchor:0,tours:0,pax:!1,fish:!0,ferry:!0,small:!0,pace:1,moored:0,spin:!1,biz:{workshop:{},bikes:{},konoba:{}}},I_={sunny:1,jugo:.6,bura:.14,storm:.02},oc=(i,t,e,n)=>Math.max(0,Math.min(1,(i-t)/n,(e-i)/n));function L_(i,t){let e=$t.sim,n=e.s,s=$t.mode==="title"||!!$t.bench,r=$t.bench?cc[$t.bench.i][1]:s?18.7:su(Math.min(.9999,(n.tick+i)/40)),a=$t.bench?cc[$t.bench.i][2]:s?"sunny":e.weather,o=s?3:e.month,l=hc,c=I_[a],u=iu[o];l.hour=r,l.wx=a,l.spin=s&&!$t.bench,l.pace=s?4:Math.max(1,t),l.crowd=s?.8:(.05+u*.95)*c*oc(r,6.5,24.5,2.5)*(.6+n.rep*.08);let f=pe.bikes.fleet[n.biz.bikes.lvl-1],h=s?5:r>8&&r<19&&!n.prep.bikes?Math.min(8,Math.ceil(n.today.bikes*.6)):0;l.riders=h,l.parked=n.prep.bikes||a==="storm"?0:Math.max(0,f-(r<19?n.today.bikes:0));let p=s?3:n.biz.konoba.lvl,x=p&&!n.prep.konoba;l.tables=x?[0,4,6,8,10,12][p]:0,l.diners=s?12:x?Math.min(l.tables*2,Math.round(e.demand("konoba")/4*(oc(r,17.8,23.6,1)+.4*oc(r,11.8,14.8,.6)))):0,n.food<=0&&!s&&(l.diners=0),l.beach=u*(a==="sunny"?1:a==="jugo"?.2:0)*oc(r,8.5,20,1.6),u<.3&&(l.beach=0);let b=a==="storm"?.2:a==="bura"?.45:a==="jugo"?.75:1;l.anchor=s?.85:(u*.98+.01)*b,l.moored=Math.min(1,u*1.1+.04)*(a==="storm"?.35:a==="bura"?.6:1),l.tours=s?.9:(a==="sunny"?u:a==="jugo"?u*.4:0)*(r>7.5&&r<21?1:.3),l.pax=s||u>.45&&(a==="sunny"||a==="jugo"),l.fish=a==="sunny"||a==="jugo",l.ferry=a==="sunny"||a==="jugo",l.small=s||!n.prep.riva;for(let m in l.biz){let d=l.biz[m];d.lvl=s?Math.max(1,n.biz[m].lvl):n.biz[m].lvl,d.cond=s?100:n.biz[m].cond,d.stowed=m==="konoba"?n.prep.konoba:n.prep.bikes}return l}var hu=24/40;function uu(i,t){let e=$t.mode==="play"&&!$t.held&&!$t.modal&&!$t.bench&&$t.speed>0&&!$t.sim.s.over,n=e?$t.speed:0;if(e){ka+=i*n;let s=0;for(;ka>=hu&&s++<8;)if(ka-=hu,$t.sim.tickOnce(),$t.modal||$t.sim.s.over){ka=0;break}}Oe.update(i,L_(ka/hu,n),t),Fa(hc.wx,i,hc.hour),$t.mode==="play"&&(ye.placePins(Oe),(Up+=i)>.25&&(Up=0,ye.hud(),ye.pinState(),ye.needle(),ye.refresh()),(Np+=i)>.45&&(Np=0,ye.flushPops(Oe)),(Fp+=i)>20&&(Fp=0,ms()))}function Gp(i){if(requestAnimationFrame(Gp),$t.frozen)return;let t=i-lc;lc=i,Oe.adapt(t),A_(t),uu(Math.min(.05,t/1e3)),Oe.render()}document.addEventListener("visibilitychange",()=>{document.hidden&&ms(),lc=performance.now()});addEventListener("pagehide",ms);async function D_(){let i=()=>new Promise(n=>{let s=setTimeout(n,60);requestAnimationFrame(()=>setTimeout(()=>{clearTimeout(s),n()},0))});document.getElementById("title").classList.add("boot"),document.documentElement.classList.toggle("hq",$t.opts.q==="high"&&!matchMedia("(pointer:coarse)").matches),ou($t.opts.sound),lu($t.opts.music);let t=zp(Bp);$t.sim=new Ir(t&&t.v===1?t:null),ye=Dp($t),fu(),ye.bar(.3),await i();try{Oe=await bp(document.getElementById("world"),$t.opts.q,"map/",n=>ye.bar(.3+n*.45))}catch(n){console.error(n),document.getElementById("t-line").textContent=/map|fetch|webp|png/i.test(n.message)?"The map could not be loaded. Check the connection and reload.":"This device cannot show 3D graphics. Try another browser, or turn on hardware acceleration.",document.getElementById("t-act").innerHTML="";return}Oe.onPick=n=>{$t.mode==="play"&&(n?(Qe.tap(),ye.show(n)):ye.hide())},Oe.onBolt=Qe.thunder;let e=Oe.renderer.domElement;e.addEventListener("webglcontextlost",n=>{n.preventDefault(),ms()}),e.addEventListener("webglcontextrestored",()=>location.reload()),ye.bar(.8),await i(),uu(.016,!0),Oe.render(),ye.bar(1),await i(),ye.title(t&&t.v===1?`${t.day%10+1} ${Os[Math.floor(t.day/10)%12]}, year ${Math.floor(t.day/120)+1}`:""),lc=performance.now(),location.hash==="#test"&&($t.frozen=!0,window.SP={app:$t,get eng(){return Oe},ui:ye,step:uu,view:hc}),requestAnimationFrame(Gp)}D_();})();
