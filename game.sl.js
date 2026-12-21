(()=>{var Cs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ps={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Pf=0,Sh=1,If=2;var Js=1,Lf=2,Vr=3,Is=0,Rn=1,ji=2,Xi=0,ls=1,Ls=2,wh=3,Eh=4,El=5;var Ks=100,Df=101,Nf=102,Uf=103,kf=104,Ff=200,Tl=201,Of=202,zf=203,Va=204,Th=205,Bf=206,Hf=207,Vf=208,Gf=209,Wf=210,jf=211,Xf=212,$f=213,qf=214,jo=0,Xo=1,$o=2,Lr=3,qo=4,Yo=5,Zo=6,Jo=7,Al=0,Yf=1,Zf=2,wi=0,Ah=1,Rh=2,Ch=3,Ga=4,Ph=5,Ih=6,Lh=7;var Dh=300,Ds=301,Qs=302,Rl=303,Cl=304,Wa=306,_i=1e3,Oi=1001,Ko=1002,Sn=1003,Jf=1004;var ja=1005;var on=1006,Pl=1007;var $i=1008;var Vn=1009,Nh=1010,Uh=1011,Gr=1012,Il=1013,Ei=1014,si=1015,Bn=1016,Ll=1017,Dl=1018,Wr=1020,kh=35902,Fh=35899,Oh=1021,zh=1022,Gn=1023,Bi=1026,Ns=1027,Nl=1028,Ul=1029,Us=1030,kl=1031;var Fl=1033,Xa=33776,$a=33777,qa=33778,Ya=33779,Ol=35840,zl=35841,Bl=35842,Hl=35843,Vl=36196,Gl=37492,Wl=37496,jl=37488,Xl=37489,Za=37490,$l=37491,ql=37808,Yl=37809,Zl=37810,Jl=37811,Kl=37812,Ql=37813,tc=37814,ec=37815,nc=37816,ic=37817,sc=37818,rc=37819,ac=37820,oc=37821,lc=36492,cc=36494,hc=36495,uc=36283,fc=36284,Ja=36285,dc=36286;var ga=2300,Qo=2301,Go=2302,ph=2303,mh=2400,gh=2401,xh=2402;var Kf=3200,Bh=3201;var pc=0,Qf=1,cs="",Dn="srgb",xa="srgb-linear",va="linear",ze="srgb";var Wo=7680;var td=519,ed=512,nd=513,id=514,mc=515,sd=516,rd=517,gc=518,ad=519,od=35044,ri=35048;var Hh="300 es",vi=2e3,Dr=2001;function M0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function S0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function _a(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ld(){let n=_a("canvas");return n.style.display="block",n}var Yu={},Nr=null;function Vh(...n){let t="THREE."+n.shift();Nr?Nr("log",t,...n):console.log(t,...n)}function cd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qt(...n){n=cd(n);let t="THREE."+n.shift();if(Nr)Nr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ie(...n){n=cd(n);let t="THREE."+n.shift();if(Nr)Nr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function $s(...n){let t=n.join(" ");t in Yu||(Yu[t]=!0,Qt(...n))}function hd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var ud={[jo]:Xo,[$o]:Zo,[qo]:Jo,[Lr]:Yo,[Xo]:jo,[Zo]:$o,[Jo]:qo,[Yo]:Lr},yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zu=1234567,pa=Math.PI/180,Ur=180/Math.PI;function jr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function ge(n,t,e){return Math.max(t,Math.min(e,n))}function Gh(n,t){return(n%t+t)%t}function w0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function E0(n,t,e){return n!==t?(e-n)/(t-n):0}function ma(n,t,e){return(1-e)*n+e*t}function T0(n,t,e,i){return ma(n,t,1-Math.exp(-e*i))}function A0(n,t=1){return t-Math.abs(Gh(n,t*2)-t)}function R0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function C0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function P0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function I0(n,t){return n+Math.random()*(t-n)}function L0(n){return n*(.5-Math.random())}function D0(n){n!==void 0&&(Zu=n);let t=Zu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function N0(n){return n*pa}function U0(n){return n*Ur}function k0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function F0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function O0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function z0(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),f=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),p=r((i-t)/2),x=a((i-t)/2);switch(s){case"XYX":n.set(o*f,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*f,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*f,o*c);break;case"XZX":n.set(o*f,l*x,l*p,o*c);break;case"YXY":n.set(l*p,o*f,l*x,o*c);break;case"ZYZ":n.set(l*x,l*p,o*f,o*c);break;default:Qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function On(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Ka={DEG2RAD:pa,RAD2DEG:Ur,generateUUID:jr,clamp:ge,euclideanModulo:Gh,mapLinear:w0,inverseLerp:E0,lerp:ma,damp:T0,pingpong:A0,smoothstep:R0,smootherstep:C0,randInt:P0,randFloat:I0,randFloatSpread:L0,seededRandom:D0,degToRad:N0,radToDeg:U0,isPowerOfTwo:k0,ceilPowerOfTwo:F0,floorPowerOfTwo:O0,setQuaternionFromProperEuler:z0,normalize:On,denormalize:Pr},Yh=class Yh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yh.prototype.isVector2=!0;var Ut=Yh,wn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],x=r[a+2],w=r[a+3];if(d!==w||l!==u||c!==p||f!==x){let g=l*u+c*p+f*x+d*w;g<0&&(u=-u,p=-p,x=-x,w=-w,g=-g);let m=1-o;if(g<.9995){let b=Math.acos(g),E=Math.sin(b);m=Math.sin(m*b)/E,o=Math.sin(o*b)/E,l=l*m+u*o,c=c*m+p*o,f=f*m+x*o,d=d*m+w*o}else{l=l*m+u*o,c=c*m+p*o,f=f*m+x*o,d=d*m+w*o;let b=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=b,c*=b,f*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],d=r[a],u=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+f*d+l*p-c*u,t[e+1]=l*x+f*u+c*d-o*p,t[e+2]=c*x+f*p+o*u-l*d,t[e+3]=f*x-o*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),d=o(r/2),u=l(i/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*f*d+c*p*x,this._y=c*p*d-u*f*x,this._z=c*f*x+u*p*d,this._w=c*f*d-u*p*x;break;case"YXZ":this._x=u*f*d+c*p*x,this._y=c*p*d-u*f*x,this._z=c*f*x-u*p*d,this._w=c*f*d+u*p*x;break;case"ZXY":this._x=u*f*d-c*p*x,this._y=c*p*d+u*f*x,this._z=c*f*x+u*p*d,this._w=c*f*d-u*p*x;break;case"ZYX":this._x=u*f*d-c*p*x,this._y=c*p*d+u*f*x,this._z=c*f*x-u*p*d,this._w=c*f*d+u*p*x;break;case"YZX":this._x=u*f*d+c*p*x,this._y=c*p*d+u*f*x,this._z=c*f*x-u*p*d,this._w=c*f*d-u*p*x;break;case"XZY":this._x=u*f*d-c*p*x,this._y=c*p*d-u*f*x,this._z=c*f*x+u*p*d,this._w=c*f*d+u*p*x;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],d=e[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(f-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zh=class Zh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ju.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ju.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),f=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*f,this.y=i+l*f+o*c-r*d,this.z=s+l*d+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Gc.copy(this).projectOnVector(t),this.sub(Gc)}reflect(t){return this.sub(Gc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zh.prototype.isVector3=!0;var H=Zh,Gc=new H,Ju=new wn,Jh=class Jh{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],d=i[7],u=i[2],p=i[5],x=i[8],w=s[0],g=s[3],m=s[6],b=s[1],E=s[4],_=s[7],T=s[2],S=s[5],L=s[8];return r[0]=a*w+o*b+l*T,r[3]=a*g+o*E+l*S,r[6]=a*m+o*_+l*L,r[1]=c*w+f*b+d*T,r[4]=c*g+f*E+d*S,r[7]=c*m+f*_+d*L,r[2]=u*w+p*b+x*T,r[5]=u*g+p*E+x*S,r[8]=u*m+p*_+x*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],d=f*a-o*c,u=o*l-f*r,p=c*r-a*l,x=e*d+i*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/x;return t[0]=d*w,t[1]=(s*c-f*i)*w,t[2]=(o*i-s*a)*w,t[3]=u*w,t[4]=(f*e-s*l)*w,t[5]=(s*r-o*e)*w,t[6]=p*w,t[7]=(i*l-c*e)*w,t[8]=(a*e-i*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return $s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wc.makeScale(t,e)),this}rotate(t){return $s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wc.makeRotation(-t)),this}translate(t,e){return $s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Jh.prototype.isMatrix3=!0;var ae=Jh,Wc=new ae,Ku=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qu=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function B0(){let n={enabled:!0,workingColorSpace:xa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ze&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ze&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return $s("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return $s("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xa]:{primaries:t,whitePoint:i,transfer:va,toXYZ:Ku,fromXYZ:Qu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:t,whitePoint:i,transfer:ze,toXYZ:Ku,fromXYZ:Qu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),n}var Te=B0();function rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gr,tl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{gr===void 0&&(gr=_a("canvas")),gr.width=t.width,gr.height=t.height;let s=gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=gr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=_a("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=rs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(rs(e[i]/255)*255):e[i]=rs(e[i]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},H0=0,kr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=jr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jc(s[a].image)):r.push(jc(s[a]))}else r=jc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function jc(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?tl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var V0=0,Xc=new H,An=class n extends yi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Oi,s=Oi,r=on,a=$i,o=Gn,l=Vn,c=n.DEFAULT_ANISOTROPY,f=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=jr(),this.name="",this.source=new kr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _i:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case Ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _i:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case Ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Dh;An.DEFAULT_ANISOTROPY=1;var Kh=class Kh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],f=l[4],d=l[8],u=l[1],p=l[5],x=l[9],w=l[2],g=l[6],m=l[10];if(Math.abs(f-u)<.01&&Math.abs(d-w)<.01&&Math.abs(x-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+w)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,_=(p+1)/2,T=(m+1)/2,S=(f+u)/4,L=(d+w)/4,y=(x+g)/4;return E>_&&E>T?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=S/i,r=L/i):_>T?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=S/s,r=y/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=L/r,s=y/r),this.set(i,s,r,e),this}let b=Math.sqrt((g-x)*(g-x)+(d-w)*(d-w)+(u-f)*(u-f));return Math.abs(b)<.001&&(b=1),this.x=(g-x)/b,this.y=(d-w)/b,this.z=(u-f)/b,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Kh.prototype.isVector4=!0;var Be=Kh,el=class extends yi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new An(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new kr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends el{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ya=class extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var wl=class wl{constructor(t,e,i,s,r,a,o,l,c,f,d,u,p,x,w,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,f,d,u,p,x,w,g)}set(t,e,i,s,r,a,o,l,c,f,d,u,p,x,w,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=d,m[14]=u,m[3]=p,m[7]=x,m[11]=w,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/xr.setFromMatrixColumn(t,0).length(),r=1/xr.setFromMatrixColumn(t,1).length(),a=1/xr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*f,p=a*d,x=o*f,w=o*d;e[0]=l*f,e[4]=-l*d,e[8]=c,e[1]=p+x*c,e[5]=u-w*c,e[9]=-o*l,e[2]=w-u*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*f,p=l*d,x=c*f,w=c*d;e[0]=u+w*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*f,e[9]=-o,e[2]=p*o-x,e[6]=w+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*f,p=l*d,x=c*f,w=c*d;e[0]=u-w*o,e[4]=-a*d,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*f,e[9]=w-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*f,p=a*d,x=o*f,w=o*d;e[0]=l*f,e[4]=x*c-p,e[8]=u*c+w,e[1]=l*d,e[5]=w*c+u,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,x=o*l,w=o*c;e[0]=l*f,e[4]=w-u*d,e[8]=x*d+p,e[1]=d,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=p*d+x,e[10]=u-w*d}else if(t.order==="XZY"){let u=a*l,p=a*c,x=o*l,w=o*c;e[0]=l*f,e[4]=-d,e[8]=c*f,e[1]=u*d+w,e[5]=a*f,e[9]=p*d-x,e[2]=x*d-p,e[6]=o*f,e[10]=w*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(G0,t,W0)}lookAt(t,e,i){let s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),gs.crossVectors(i,qn),gs.lengthSq()===0&&(Math.abs(i.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),gs.crossVectors(i,qn)),gs.normalize(),_o.crossVectors(qn,gs),s[0]=gs.x,s[4]=_o.x,s[8]=qn.x,s[1]=gs.y,s[5]=_o.y,s[9]=qn.y,s[2]=gs.z,s[6]=_o.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],d=i[5],u=i[9],p=i[13],x=i[2],w=i[6],g=i[10],m=i[14],b=i[3],E=i[7],_=i[11],T=i[15],S=s[0],L=s[4],y=s[8],A=s[12],P=s[1],D=s[5],O=s[9],G=s[13],k=s[2],F=s[6],Z=s[10],tt=s[14],ht=s[3],J=s[7],et=s[11],nt=s[15];return r[0]=a*S+o*P+l*k+c*ht,r[4]=a*L+o*D+l*F+c*J,r[8]=a*y+o*O+l*Z+c*et,r[12]=a*A+o*G+l*tt+c*nt,r[1]=f*S+d*P+u*k+p*ht,r[5]=f*L+d*D+u*F+p*J,r[9]=f*y+d*O+u*Z+p*et,r[13]=f*A+d*G+u*tt+p*nt,r[2]=x*S+w*P+g*k+m*ht,r[6]=x*L+w*D+g*F+m*J,r[10]=x*y+w*O+g*Z+m*et,r[14]=x*A+w*G+g*tt+m*nt,r[3]=b*S+E*P+_*k+T*ht,r[7]=b*L+E*D+_*F+T*J,r[11]=b*y+E*O+_*Z+T*et,r[15]=b*A+E*G+_*tt+T*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],d=t[6],u=t[10],p=t[14],x=t[3],w=t[7],g=t[11],m=t[15],b=l*p-c*u,E=o*p-c*d,_=o*u-l*d,T=a*p-c*f,S=a*u-l*f,L=a*d-o*f;return e*(w*b-g*E+m*_)-i*(x*b-g*T+m*S)+s*(x*E-w*T+m*L)-r*(x*_-w*S+g*L)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-i*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],d=t[9],u=t[10],p=t[11],x=t[12],w=t[13],g=t[14],m=t[15],b=e*o-i*a,E=e*l-s*a,_=e*c-r*a,T=i*l-s*o,S=i*c-r*o,L=s*c-r*l,y=f*w-d*x,A=f*g-u*x,P=f*m-p*x,D=d*g-u*w,O=d*m-p*w,G=u*m-p*g,k=b*G-E*O+_*D+T*P-S*A+L*y;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/k;return t[0]=(o*G-l*O+c*D)*F,t[1]=(s*O-i*G-r*D)*F,t[2]=(w*L-g*S+m*T)*F,t[3]=(u*S-d*L-p*T)*F,t[4]=(l*P-a*G-c*A)*F,t[5]=(e*G-s*P+r*A)*F,t[6]=(g*_-x*L-m*E)*F,t[7]=(f*L-u*_+p*E)*F,t[8]=(a*O-o*P+c*y)*F,t[9]=(i*P-e*O-r*y)*F,t[10]=(x*S-w*_+m*b)*F,t[11]=(d*_-f*S-p*b)*F,t[12]=(o*A-a*D-l*y)*F,t[13]=(e*D-i*A+s*y)*F,t[14]=(w*E-x*T-g*b)*F,t[15]=(f*T-d*E+u*b)*F,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,d=o+o,u=r*c,p=r*f,x=r*d,w=a*f,g=a*d,m=o*d,b=l*c,E=l*f,_=l*d,T=i.x,S=i.y,L=i.z;return s[0]=(1-(w+m))*T,s[1]=(p+_)*T,s[2]=(x-E)*T,s[3]=0,s[4]=(p-_)*S,s[5]=(1-(u+m))*S,s[6]=(g+b)*S,s[7]=0,s[8]=(x+E)*L,s[9]=(g-b)*L,s[10]=(1-(u+w))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=xr.set(s[0],s[1],s[2]).length(),o=xr.set(s[4],s[5],s[6]).length(),l=xr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mi.copy(this);let c=1/a,f=1/o,d=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=f,mi.elements[5]*=f,mi.elements[6]*=f,mi.elements[8]*=d,mi.elements[9]*=d,mi.elements[10]*=d,e.setFromRotationMatrix(mi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=vi,l=!1){let c=this.elements,f=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s),x,w;if(l)x=r/(a-r),w=a*r/(a-r);else if(o===vi)x=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(o===Dr)x=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=vi,l=!1){let c=this.elements,f=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),p=-(i+s)/(i-s),x,w;if(l)x=1/(a-r),w=a/(a-r);else if(o===vi)x=-2/(a-r),w=-(a+r)/(a-r);else if(o===Dr)x=-1/(a-r),w=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};wl.prototype.isMatrix4=!0;var se=wl,xr=new H,mi=new se,G0=new H(0,0,0),W0=new H(1,1,1),gs=new H,_o=new H,qn=new H,tf=new se,ef=new wn,bi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return tf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ef.setFromEuler(this),this.setFromQuaternion(ef,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},j0=0,nf=new H,vr=new wn,ts=new se,yo=new H,oa=new H,X0=new H,$0=new wn,sf=new H(1,0,0),rf=new H(0,1,0),af=new H(0,0,1),of={type:"added"},q0={type:"removed"},_r={type:"childadded",child:null},$c={type:"childremoved",child:null},Tn=class n extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new bi,i=new wn,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new ae}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.multiply(vr),this}rotateOnWorldAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.premultiply(vr),this}rotateX(t){return this.rotateOnAxis(sf,t)}rotateY(t){return this.rotateOnAxis(rf,t)}rotateZ(t){return this.rotateOnAxis(af,t)}translateOnAxis(t,e){return nf.copy(t).applyQuaternion(this.quaternion),this.position.add(nf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sf,t)}translateY(t){return this.translateOnAxis(rf,t)}translateZ(t){return this.translateOnAxis(af,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?yo.copy(t):yo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(oa,yo,this.up):ts.lookAt(yo,oa,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(ts),this.quaternion.premultiply(vr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(of),_r.child=t,this.dispatchEvent(_r),_r.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(q0),$c.child=t,this.dispatchEvent($c),$c.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(ts),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(of),_r.child=t,this.dispatchEvent(_r),_r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,t,X0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,$0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Tn.DEFAULT_UP=new H(0,1,0);Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zi=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Y0={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let w of t.hand.values()){let g=e.getJointPose(w,i),m=this._getHandJoint(c,w);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,x=.005;c.inputState.pinching&&u>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Y0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new zi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xs={h:0,s:0,l:0},bo={h:0,s:0,l:0};function qc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var It=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=i,Te.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Te.workingColorSpace){if(t=Gh(t,1),e=ge(e,0,1),i=ge(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=qc(a,r,t+1/3),this.g=qc(a,r,t),this.b=qc(a,r,t-1/3)}return Te.colorSpaceToWorking(this,s),this}setStyle(t,e=Dn){function i(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Dn){let i=fd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}copyLinearToSRGB(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Dn){return Te.workingToColorSpace(Ln.copy(this),t),Math.round(ge(Ln.r*255,0,255))*65536+Math.round(ge(Ln.g*255,0,255))*256+Math.round(ge(Ln.b*255,0,255))}getHexString(t=Dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(Ln.copy(this),e);let i=Ln.r,s=Ln.g,r=Ln.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=Dn){Te.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,i=Ln.g,s=Ln.b;return t!==Dn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(xs),this.setHSL(xs.h+t,xs.s+e,xs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(xs),t.getHSL(bo);let i=ma(xs.h,bo.h,e),s=ma(xs.s,bo.s,e),r=ma(xs.l,bo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new It;It.NAMES=fd;var ba=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new It(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qs=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gi=new H,es=new H,Yc=new H,ns=new H,yr=new H,br=new H,lf=new H,Zc=new H,Jc=new H,Kc=new H,Qc=new Be,th=new Be,eh=new Be,bs=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),gi.subVectors(t,e),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){gi.subVectors(s,e),es.subVectors(i,e),Yc.subVectors(t,e);let a=gi.dot(gi),o=gi.dot(es),l=gi.dot(Yc),c=es.dot(es),f=es.dot(Yc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*f)*u,x=(a*f-o*l)*u;return r.set(1-p-x,x,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ns.x),l.addScaledVector(a,ns.y),l.addScaledVector(o,ns.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Qc.setScalar(0),th.setScalar(0),eh.setScalar(0),Qc.fromBufferAttribute(t,e),th.fromBufferAttribute(t,i),eh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Qc,r.x),a.addScaledVector(th,r.y),a.addScaledVector(eh,r.z),a}static isFrontFacing(t,e,i,s){return gi.subVectors(i,e),es.subVectors(t,e),gi.cross(es).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),es.subVectors(this.a,this.b),gi.cross(es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;yr.subVectors(s,i),br.subVectors(r,i),Zc.subVectors(t,i);let l=yr.dot(Zc),c=br.dot(Zc);if(l<=0&&c<=0)return e.copy(i);Jc.subVectors(t,s);let f=yr.dot(Jc),d=br.dot(Jc);if(f>=0&&d<=f)return e.copy(s);let u=l*d-f*c;if(u<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(i).addScaledVector(yr,a);Kc.subVectors(t,r);let p=yr.dot(Kc),x=br.dot(Kc);if(x>=0&&p<=x)return e.copy(r);let w=p*c-l*x;if(w<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(br,o);let g=f*x-p*d;if(g<=0&&d-f>=0&&p-x>=0)return lf.subVectors(r,s),o=(d-f)/(d-f+(p-x)),e.copy(s).addScaledVector(lf,o);let m=1/(g+w+u);return a=w*m,o=u*m,e.copy(i).addScaledVector(yr,a).addScaledVector(br,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ei=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mo.copy(i.boundingBox)),Mo.applyMatrix4(t.matrixWorld),this.union(Mo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(la),So.subVectors(this.max,la),Mr.subVectors(t.a,la),Sr.subVectors(t.b,la),wr.subVectors(t.c,la),vs.subVectors(Sr,Mr),_s.subVectors(wr,Sr),Gs.subVectors(Mr,wr);let e=[0,-vs.z,vs.y,0,-_s.z,_s.y,0,-Gs.z,Gs.y,vs.z,0,-vs.x,_s.z,0,-_s.x,Gs.z,0,-Gs.x,-vs.y,vs.x,0,-_s.y,_s.x,0,-Gs.y,Gs.x,0];return!nh(e,Mr,Sr,wr,So)||(e=[1,0,0,0,1,0,0,0,1],!nh(e,Mr,Sr,wr,So))?!1:(wo.crossVectors(vs,_s),e=[wo.x,wo.y,wo.z],nh(e,Mr,Sr,wr,So))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},is=[new H,new H,new H,new H,new H,new H,new H,new H],xi=new H,Mo=new ei,Mr=new H,Sr=new H,wr=new H,vs=new H,_s=new H,Gs=new H,la=new H,So=new H,wo=new H,Ws=new H;function nh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ws.fromArray(n,r);let o=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),l=t.dot(Ws),c=e.dot(Ws),f=i.dot(Ws);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var fn=new H,Eo=new Ut,Z0=0,Ge=class extends yi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Z0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=od,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Eo.fromBufferAttribute(this,e),Eo.applyMatrix3(t),this.setXY(e,Eo.x,Eo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Pr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=On(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pr(e,this.array)),e}setX(t,e){return this.normalized&&(e=On(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pr(e,this.array)),e}setY(t,e){return this.normalized&&(e=On(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=On(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pr(e,this.array)),e}setW(t,e){return this.normalized&&(e=On(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=On(e,this.array),i=On(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=On(e,this.array),i=On(i,this.array),s=On(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=On(e,this.array),i=On(i,this.array),s=On(s,this.array),r=On(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Ma=class extends Ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Sa=class extends Ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ue=class extends Ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},J0=new ei,ca=new H,ih=new H,ni=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):J0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ca.subVectors(t,this.center);let e=ca.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ca,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ih.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ca.copy(t.center).add(ih)),this.expandByPoint(ca.copy(t.center).sub(ih))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},K0=0,ti=new se,sh=new Tn,Er=new H,Yn=new ei,ha=new ei,bn=new H,we=class n extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(M0(t)?Sa:Ma)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,i){return ti.makeTranslation(t,e,i),this.applyMatrix4(ti),this}scale(t,e,i){return ti.makeScale(t,e,i),this.applyMatrix4(ti),this}lookAt(t){return sh.lookAt(t),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ha.setFromBufferAttribute(o),this.morphTargetsRelative?(bn.addVectors(Yn.min,ha.min),Yn.expandByPoint(bn),bn.addVectors(Yn.max,ha.max),Yn.expandByPoint(bn)):(Yn.expandByPoint(ha.min),Yn.expandByPoint(ha.max))}Yn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)bn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(bn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)bn.fromBufferAttribute(o,c),l&&(Er.fromBufferAttribute(t,c),bn.add(Er)),s=Math.max(s,i.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ge(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let y=0;y<i.count;y++)o[y]=new H,l[y]=new H;let c=new H,f=new H,d=new H,u=new Ut,p=new Ut,x=new Ut,w=new H,g=new H;function m(y,A,P){c.fromBufferAttribute(i,y),f.fromBufferAttribute(i,A),d.fromBufferAttribute(i,P),u.fromBufferAttribute(r,y),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,P),f.sub(c),d.sub(c),p.sub(u),x.sub(u);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(w.copy(f).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(D),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(D),o[y].add(w),o[A].add(w),o[P].add(w),l[y].add(g),l[A].add(g),l[P].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let y=0,A=b.length;y<A;++y){let P=b[y],D=P.start,O=P.count;for(let G=D,k=D+O;G<k;G+=3)m(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let E=new H,_=new H,T=new H,S=new H;function L(y){T.fromBufferAttribute(s,y),S.copy(T);let A=o[y];E.copy(A),E.sub(T.multiplyScalar(T.dot(A))).normalize(),_.crossVectors(S,A);let D=_.dot(l[y])<0?-1:1;a.setXYZW(y,E.x,E.y,E.z,D)}for(let y=0,A=b.length;y<A;++y){let P=b[y],D=P.start,O=P.count;for(let G=D,k=D+O;G<k;G+=3)L(t.getX(G+0)),L(t.getX(G+1)),L(t.getX(G+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,f=new H,d=new H;if(t)for(let u=0,p=t.count;u<p;u+=3){let x=t.getX(u+0),w=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,w),a.fromBufferAttribute(e,g),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,w),c.fromBufferAttribute(i,g),o.add(f),l.add(f),c.add(f),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(w,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)bn.fromBufferAttribute(t,e),bn.normalize(),t.setXYZ(e,bn.x,bn.y,bn.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,d=o.normalized,u=new c.constructor(l.length*f),p=0,x=0;for(let w=0,g=l.length;w<g;w++){o.isInterleavedBufferAttribute?p=l[w]*o.data.stride+o.offset:p=l[w]*f;for(let m=0;m<f;m++)u[x++]=c[p++]}return new Ge(u,f,d)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,d=c.length;f<d;f++){let u=c[f],p=t(u,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];f.push(p.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],d=r[c];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var rh=new H,Q0=new H,tm=new ae,zn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=rh.subVectors(i,e).cross(Q0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(rh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||tm.getNormalMatrix(t),s=this.coplanarPoint(rh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},em=0,Hi=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=jr(),this.name="",this.type="Material",this.blending=ls,this.side=Is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Va,this.blendDst=Th,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new zn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ut().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ss=new H,ah=new H,To=new H,Ao=new H,as=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ss.copy(this.origin).addScaledVector(this.direction,e),ss.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ah.copy(t).add(e).multiplyScalar(.5),To.copy(e).sub(t).normalize(),Ao.copy(this.origin).sub(ah);let r=t.distanceTo(e)*.5,a=-this.direction.dot(To),o=Ao.dot(this.direction),l=-Ao.dot(To),c=Ao.lengthSq(),f=Math.abs(1-a*a),d,u,p,x;if(f>0)if(d=a*l-o,u=a*o-l,x=r*f,d>=0)if(u>=-x)if(u<=x){let w=1/f;d*=w,u*=w,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-x?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=x?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ah).addScaledVector(To,u),p}intersectSphere(t,e){if(t.radius<0)return null;ss.subVectors(t.center,this.origin);let i=ss.dot(this.direction),s=ss.dot(ss)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ss)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,d=t.x-a.x,u=t.y-a.y,p=t.z-a.z,x=e.x-a.x,w=e.y-a.y,g=e.z-a.z,m=i.x-a.x,b=i.y-a.y,E=i.z-a.z,_=Math.abs(l),T=Math.abs(c),S=Math.abs(f),L,y,A,P,D,O,G,k,F,Z,tt,ht;if(_>=T&&_>=S?(A=l,O=d,F=x,ht=m,l>=0?(L=c,y=f,P=u,D=p,G=w,k=g,Z=b,tt=E):(L=f,y=c,P=p,D=u,G=g,k=w,Z=E,tt=b)):T>=S?(A=c,O=u,F=w,ht=b,c>=0?(L=f,y=l,P=p,D=d,G=g,k=x,Z=E,tt=m):(L=l,y=f,P=d,D=p,G=x,k=g,Z=m,tt=E)):(A=f,O=p,F=g,ht=E,f>=0?(L=l,y=c,P=d,D=u,G=x,k=w,Z=m,tt=b):(L=c,y=l,P=u,D=d,G=w,k=x,Z=b,tt=m)),A===0)return null;let J=L/A,et=y/A,nt=1/A,Ct=P-J*O,At=D-et*O,Ft=G-J*F,qt=k-et*F,Xt=Z-J*ht,it=tt-et*ht,ct=Xt*qt-it*Ft,Rt=Ct*it-At*Xt,Ot=Ft*At-qt*Ct;if(s){if(ct<0||Rt<0||Ot<0)return null}else if((ct<0||Rt<0||Ot<0)&&(ct>0||Rt>0||Ot>0))return null;let St=ct+Rt+Ot;if(St===0)return null;let Ht=nt*(ct*O+Rt*F+Ot*ht);return(St>0?Ht<0:Ht>0)?null:this.at(Ht/St,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vi=class extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},cf=new se,js=new as,Ro=new ni,hf=new H,Co=new H,Po=new H,Io=new H,oh=new H,Lo=new H,uf=new H,Do=new H,He=class extends Tn{constructor(t=new we,e=new Vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],d=r[l];f!==0&&(oh.fromBufferAttribute(d,t),a?Lo.addScaledVector(oh,f):Lo.addScaledVector(oh.sub(e),f))}e.add(Lo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ro.copy(i.boundingSphere),Ro.applyMatrix4(r),js.copy(t.ray).recast(t.near),!(Ro.containsPoint(js.origin)===!1&&(js.intersectSphere(Ro,hf)===null||js.origin.distanceToSquared(hf)>(t.far-t.near)**2))&&(cf.copy(r).invert(),js.copy(t.ray).applyMatrix4(cf),!(i.boundingBox!==null&&js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,js)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,w=u.length;x<w;x++){let g=u[x],m=a[g.materialIndex],b=Math.max(g.start,p.start),E=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let _=b,T=E;_<T;_+=3){let S=o.getX(_),L=o.getX(_+1),y=o.getX(_+2);s=No(this,m,t,i,c,f,d,S,L,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),w=Math.min(o.count,p.start+p.count);for(let g=x,m=w;g<m;g+=3){let b=o.getX(g),E=o.getX(g+1),_=o.getX(g+2);s=No(this,a,t,i,c,f,d,b,E,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,w=u.length;x<w;x++){let g=u[x],m=a[g.materialIndex],b=Math.max(g.start,p.start),E=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=b,T=E;_<T;_+=3){let S=_,L=_+1,y=_+2;s=No(this,m,t,i,c,f,d,S,L,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),w=Math.min(l.count,p.start+p.count);for(let g=x,m=w;g<m;g+=3){let b=g,E=g+1,_=g+2;s=No(this,a,t,i,c,f,d,b,E,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function nm(n,t,e,i,s,r,a,o){let l;if(t.side===Rn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Is,o),l===null)return null;Do.copy(o),Do.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Do);return c<e.near||c>e.far?null:{distance:c,point:Do.clone(),object:n}}function No(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Co),n.getVertexPosition(l,Po),n.getVertexPosition(c,Io);let f=nm(n,t,e,i,Co,Po,Io,uf);if(f){let d=new H;bs.getBarycoord(uf,Co,Po,Io,d),s&&(f.uv=bs.getInterpolatedAttribute(s,o,l,c,d,new Ut)),r&&(f.uv1=bs.getInterpolatedAttribute(r,o,l,c,d,new Ut)),a&&(f.normal=bs.getInterpolatedAttribute(a,o,l,c,d,new H),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new H,materialIndex:0};bs.getNormal(Co,Po,Io,u.normal),f.face=u,f.barycoord=d}return f}var Ms=class extends An{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Sn,f=Sn,d,u){super(null,a,o,l,c,f,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mi=class extends Ge{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Tr=new se,ff=new se,Uo=[],df=new ei,im=new se,ua=new He,fa=new ni,Si=class extends He{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,im)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Tr),df.copy(t.boundingBox).applyMatrix4(Tr),this.boundingBox.union(df)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Tr),fa.copy(t.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(fa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ua.geometry=this.geometry,ua.material=this.material,ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(i),t.ray.intersectsSphere(fa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),ff.multiplyMatrices(i,Tr),ua.matrixWorld=ff,ua.raycast(t,Uo);for(let a=0,o=Uo.length;a<o;a++){let l=Uo[a];l.instanceId=r,l.object=this,e.push(l)}Uo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ms(new Float32Array(s*this.count),s,this.count,Nl,si));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xs=new ni,sm=new Ut(.5,.5),ko=new H,zr=class{constructor(t=new zn,e=new zn,i=new zn,s=new zn,r=new zn,a=new zn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],d=r[5],u=r[6],p=r[7],x=r[8],w=r[9],g=r[10],m=r[11],b=r[12],E=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-a,p-f,m-x,T-b).normalize(),s[1].setComponents(c+a,p+f,m+x,T+b).normalize(),s[2].setComponents(c+o,p+d,m+w,T+E).normalize(),s[3].setComponents(c-o,p-d,m-w,T-E).normalize(),i)s[4].setComponents(l,u,g,_).normalize(),s[5].setComponents(c-l,p-u,m-g,T-_).normalize();else if(s[4].setComponents(c-l,p-u,m-g,T-_).normalize(),e===vi)s[5].setComponents(c+l,p+u,m+g,T+_).normalize();else if(e===Dr)s[5].setComponents(l,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){Xs.center.set(0,0,0);let e=sm.distanceTo(t.center);return Xs.radius=.7071067811865476+e,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ko.x=s.normal.x>0?t.max.x:t.min.x,ko.y=s.normal.y>0?t.max.y:t.min.y,ko.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var il=class extends Hi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},sl=new H,rl=new H,pf=new se,da=new as,Fo=new ni,lh=new H,mf=new H,al=class extends Tn{constructor(t=new we,e=new il){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)sl.fromBufferAttribute(e,s-1),rl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=sl.distanceTo(rl);t.setAttribute("lineDistance",new ue(i,1))}else Qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(s),Fo.radius+=r,t.ray.intersectsSphere(Fo)===!1)return;pf.copy(s).invert(),da.copy(t.ray).applyMatrix4(pf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){let p=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let w=p,g=x-1;w<g;w+=c){let m=f.getX(w),b=f.getX(w+1),E=Oo(this,t,da,l,m,b,w);E&&e.push(E)}if(this.isLineLoop){let w=f.getX(x-1),g=f.getX(p),m=Oo(this,t,da,l,w,g,x-1);m&&e.push(m)}}else{let p=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let w=p,g=x-1;w<g;w+=c){let m=Oo(this,t,da,l,w,w+1,w);m&&e.push(m)}if(this.isLineLoop){let w=Oo(this,t,da,l,x-1,p,x-1);w&&e.push(w)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Oo(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(sl.fromBufferAttribute(o,s),rl.fromBufferAttribute(o,r),e.distanceSqToSegment(sl,rl,lh,mf)>i)return;lh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(lh);if(!(c<t.near||c>t.far))return{distance:c,point:mf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var gf=new H,xf=new H,wa=class extends al{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)gf.fromBufferAttribute(e,s),xf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+gf.distanceTo(xf);t.setAttribute("lineDistance",new ue(i,1))}else Qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Gi=class extends Hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vf=new se,vh=new as,zo=new ni,Bo=new H,os=class extends Tn{constructor(t=new we,e=new Gi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(s),zo.radius+=r,t.ray.intersectsSphere(zo)===!1)return;vf.copy(s).invert(),vh.copy(t.ray).applyMatrix4(vf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let x=u,w=p;x<w;x++){let g=c.getX(x);Bo.fromBufferAttribute(d,g),_f(Bo,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=u,w=p;x<w;x++)Bo.fromBufferAttribute(d,x),_f(Bo,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _f(n,t,e,i,s,r,a){let o=vh.distanceSqToPoint(n);if(o<e){let l=new H;vh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ea=class extends An{constructor(t=[],e=Ds,i,s,r,a,o,l,c,f){super(t,e,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ta=class extends An{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ss=class extends An{constructor(t,e,i=Ei,s,r,a,o=Sn,l=Sn,c,f=Bi,d=1){if(f!==Bi&&f!==Ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new kr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ol=class extends Ss{constructor(t,e=Ei,i=Ds,s,r,a=Sn,o=Sn,l,c=Bi){let f={width:t,height:t,depth:1},d=[f,f,f,f,f,f];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Aa=class extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ii=class n extends we{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],d=[],u=0,p=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(f,3)),this.setAttribute("uv",new ue(d,2));function x(w,g,m,b,E,_,T,S,L,y,A){let P=_/L,D=T/y,O=_/2,G=T/2,k=S/2,F=L+1,Z=y+1,tt=0,ht=0,J=new H;for(let et=0;et<Z;et++){let nt=et*D-G;for(let Ct=0;Ct<F;Ct++){let At=Ct*P-O;J[w]=At*b,J[g]=nt*E,J[m]=k,c.push(J.x,J.y,J.z),J[w]=0,J[g]=0,J[m]=S>0?1:-1,f.push(J.x,J.y,J.z),d.push(Ct/L),d.push(1-et/y),tt+=1}}for(let et=0;et<y;et++)for(let nt=0;nt<L;nt++){let Ct=u+nt+F*et,At=u+nt+F*(et+1),Ft=u+(nt+1)+F*(et+1),qt=u+(nt+1)+F*et;l.push(Ct,At,qt),l.push(At,Ft,qt),ht+=6}o.addGroup(p,ht,A),p+=ht,u+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ra=class n extends we{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new H,f=new Ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let p=i+d/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[u]/t+1)/2,f.y=(a[u+1]/t+1)/2,l.push(f.x,f.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(o,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ln=class n extends we{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],u=[],p=[],x=0,w=[],g=i/2,m=0;b(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(f),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(p,2));function b(){let _=new H,T=new H,S=0,L=(e-t)/i;for(let y=0;y<=r;y++){let A=[],P=y/r,D=P*(e-t)+t;for(let O=0;O<=s;O++){let G=O/s,k=G*l+o,F=Math.sin(k),Z=Math.cos(k);T.x=D*F,T.y=-P*i+g,T.z=D*Z,d.push(T.x,T.y,T.z),_.set(F,L,Z).normalize(),u.push(_.x,_.y,_.z),p.push(G,1-P),A.push(x++)}w.push(A)}for(let y=0;y<s;y++)for(let A=0;A<r;A++){let P=w[A][y],D=w[A+1][y],O=w[A+1][y+1],G=w[A][y+1];(t>0||A!==0)&&(f.push(P,D,G),S+=3),(e>0||A!==r-1)&&(f.push(D,O,G),S+=3)}c.addGroup(m,S,0),m+=S}function E(_){let T=x,S=new Ut,L=new H,y=0,A=_===!0?t:e,P=_===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,g*P,0),u.push(0,P,0),p.push(.5,.5),x++;let D=x;for(let O=0;O<=s;O++){let k=O/s*l+o,F=Math.cos(k),Z=Math.sin(k);L.x=A*Z,L.y=g*P,L.z=A*F,d.push(L.x,L.y,L.z),u.push(0,P,0),S.x=F*.5+.5,S.y=Z*.5*P+.5,p.push(S.x,S.y),x++}for(let O=0;O<s;O++){let G=T+O,k=D+O;_===!0?f.push(k,k+1,G):f.push(k+1,k,G),y+=3}c.addGroup(m,y,_===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ca=class n extends ln{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pa=class n extends we{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),f(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let E=new H,_=new H,T=new H;for(let S=0;S<e.length;S+=3)p(e[S+0],E),p(e[S+1],_),p(e[S+2],T),l(E,_,T,b)}function l(b,E,_,T){let S=T+1,L=[];for(let y=0;y<=S;y++){L[y]=[];let A=b.clone().lerp(_,y/S),P=E.clone().lerp(_,y/S),D=S-y;for(let O=0;O<=D;O++)O===0&&y===S?L[y][O]=A:L[y][O]=A.clone().lerp(P,O/D)}for(let y=0;y<S;y++)for(let A=0;A<2*(S-y)-1;A++){let P=Math.floor(A/2);A%2===0?(u(L[y][P+1]),u(L[y+1][P]),u(L[y][P])):(u(L[y][P+1]),u(L[y+1][P+1]),u(L[y+1][P]))}}function c(b){let E=new H;for(let _=0;_<r.length;_+=3)E.x=r[_+0],E.y=r[_+1],E.z=r[_+2],E.normalize().multiplyScalar(b),r[_+0]=E.x,r[_+1]=E.y,r[_+2]=E.z}function f(){let b=new H;for(let E=0;E<r.length;E+=3){b.x=r[E+0],b.y=r[E+1],b.z=r[E+2];let _=g(b)/2/Math.PI+.5,T=m(b)/Math.PI+.5;a.push(_,1-T)}x(),d()}function d(){for(let b=0;b<a.length;b+=6){let E=a[b+0],_=a[b+2],T=a[b+4],S=Math.max(E,_,T),L=Math.min(E,_,T);S>.9&&L<.1&&(E<.2&&(a[b+0]+=1),_<.2&&(a[b+2]+=1),T<.2&&(a[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function p(b,E){let _=b*3;E.x=t[_+0],E.y=t[_+1],E.z=t[_+2]}function x(){let b=new H,E=new H,_=new H,T=new H,S=new Ut,L=new Ut,y=new Ut;for(let A=0,P=0;A<r.length;A+=9,P+=6){b.set(r[A+0],r[A+1],r[A+2]),E.set(r[A+3],r[A+4],r[A+5]),_.set(r[A+6],r[A+7],r[A+8]),S.set(a[P+0],a[P+1]),L.set(a[P+2],a[P+3]),y.set(a[P+4],a[P+5]),T.copy(b).add(E).add(_).divideScalar(3);let D=g(T);w(S,P+0,b,D),w(L,P+2,E,D),w(y,P+4,_,D)}}function w(b,E,_,T){T<0&&b.x===1&&(a[E]=b.x-1),_.x===0&&_.z===0&&(a[E]=T/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var ll=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let f=i[s],u=i[s+1]-f,p=(a-f)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ut:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new H,s=[],r=[],a=[],o=new H,l=new se;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(ge(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ge(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Wh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,d){let u=(a-r)/c-(o-r)/(c+f)+(o-a)/f,p=(o-a)/f-(l-a)/(f+d)+(l-o)/d;u*=f,p*=f,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var yf=new H,bf=new H,ch=new Wh,hh=new Wh,uh=new Wh,Ia=class extends ll{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new H){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(bf.subVectors(s[0],s[1]).add(s[0]),c=bf);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(yf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=yf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),p),w=Math.pow(d.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(f),p);w<1e-4&&(w=1),x<1e-4&&(x=w),g<1e-4&&(g=w),ch.initNonuniformCatmullRom(c.x,d.x,u.x,f.x,x,w,g),hh.initNonuniformCatmullRom(c.y,d.y,u.y,f.y,x,w,g),uh.initNonuniformCatmullRom(c.z,d.z,u.z,f.z,x,w,g)}else this.curveType==="catmullrom"&&(ch.initCatmullRom(c.x,d.x,u.x,f.x,this.tension),hh.initCatmullRom(c.y,d.y,u.y,f.y,this.tension),uh.initCatmullRom(c.z,d.z,u.z,f.z,this.tension));return i.set(ch.calc(l),hh.calc(l),uh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Wi=class n extends Pa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},La=class n extends we{constructor(t=[new Ut(0,-.5),new Ut(.5,0),new Ut(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ge(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],f=1/e,d=new H,u=new Ut,p=new H,x=new H,w=new H,g=0,m=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,m=t[b+1].y-t[b].y,p.x=m*1,p.y=-g,p.z=m*0,w.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(w.x,w.y,w.z);break;default:g=t[b+1].x-t[b].x,m=t[b+1].y-t[b].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.x+=w.x,p.y+=w.y,p.z+=w.z,p.normalize(),l.push(p.x,p.y,p.z),w.copy(x)}for(let b=0;b<=e;b++){let E=i+b*f*s,_=Math.sin(E),T=Math.cos(E);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*_,d.y=t[S].y,d.z=t[S].x*T,a.push(d.x,d.y,d.z),u.x=b/e,u.y=S/(t.length-1),o.push(u.x,u.y);let L=l[3*S+0]*_,y=l[3*S+1],A=l[3*S+0]*T;c.push(L,y,A)}}for(let b=0;b<e;b++)for(let E=0;E<t.length-1;E++){let _=E+b*t.length,T=_,S=_+t.length,L=_+t.length+1,y=_+1;r.push(T,S,y),r.push(L,y,S)}this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("uv",new ue(o,2)),this.setAttribute("normal",new ue(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Da=class n extends Pa{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Na=class n extends we{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,d=t/o,u=e/l,p=[],x=[],w=[],g=[];for(let m=0;m<f;m++){let b=m*u-a;for(let E=0;E<c;E++){let _=E*d-r;x.push(_,-b,0),w.push(0,0,1),g.push(E/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let E=b+c*m,_=b+c*(m+1),T=b+1+c*(m+1),S=b+1+c*m;p.push(E,_,S),p.push(_,T,S)}this.setIndex(p),this.setAttribute("position",new ue(x,3)),this.setAttribute("normal",new ue(w,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ys=class n extends we{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],f=[],d=t,u=(e-t)/s,p=new H,x=new Ut;for(let w=0;w<=s;w++){for(let g=0;g<=i;g++){let m=r+g/i*a;p.x=d*Math.cos(m),p.y=d*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,f.push(x.x,x.y)}d+=u}for(let w=0;w<s;w++){let g=w*(i+1);for(let m=0;m<i;m++){let b=m+g,E=b,_=b+i+1,T=b+i+2,S=b+1;o.push(E,_,S),o.push(_,T,S)}}this.setIndex(o),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var mn=class n extends we{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],d=new H,u=new H,p=[],x=[],w=[],g=[];for(let m=0;m<=i;m++){let b=[],E=m/i,_=a+E*o,T=t*Math.cos(_),S=Math.sqrt(t*t-T*T),L=0;m===0&&a===0?L=.5/e:m===i&&l===Math.PI&&(L=-.5/e);for(let y=0;y<=e;y++){let A=y/e,P=s+A*r;d.x=-S*Math.cos(P),d.y=T,d.z=S*Math.sin(P),x.push(d.x,d.y,d.z),u.copy(d).normalize(),w.push(u.x,u.y,u.z),g.push(A+L,1-E),b.push(c++)}f.push(b)}for(let m=0;m<i;m++)for(let b=0;b<e;b++){let E=f[m][b+1],_=f[m][b],T=f[m+1][b],S=f[m+1][b+1];(m!==0||a>0)&&p.push(E,_,S),(m!==i-1||l<Math.PI)&&p.push(_,T,S)}this.setIndex(p),this.setAttribute("position",new ue(x,3)),this.setAttribute("normal",new ue(w,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ws=class n extends we{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],d=[],u=new H,p=new H,x=new H;for(let w=0;w<=i;w++){let g=a+w/i*o;for(let m=0;m<=s;m++){let b=m/s*r;p.x=(t+e*Math.cos(g))*Math.cos(b),p.y=(t+e*Math.cos(g))*Math.sin(b),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),x.subVectors(p,u).normalize(),f.push(x.x,x.y,x.z),d.push(m/s),d.push(w/i)}}for(let w=1;w<=i;w++)for(let g=1;g<=s;g++){let m=(s+1)*w+g-1,b=(s+1)*(w-1)+g-1,E=(s+1)*(w-1)+g,_=(s+1)*w+g;l.push(m,b,_),l.push(b,E,_)}this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(f,3)),this.setAttribute("uv",new ue(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function tr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Mf(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Mf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Nn(n){let t={};for(let e=0;e<n.length;e++){let i=tr(n[e]);for(let s in i)t[s]=i[s]}return t}function Mf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function rm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function jh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}var dd={clone:tr,merge:Nn},am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=am,this.fragmentShader=om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=rm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new It().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ut().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[i].value=new se().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},cl=class extends rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Zn=class extends Hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pc,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Al,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Br=class extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hl=class extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ar(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function fh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Es=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ul=class extends Es{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gh:r=t,o=2*e-i;break;case xh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gh:a=t,l=2*i-e;break;case xh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(i-e)/(s-e),w=x*x,g=w*x,m=-u*g+2*u*w-u*x,b=(1+u)*g+(-1.5-2*u)*w+(-.5+u)*x+1,E=(-1-p)*g+(1.5+p)*w+.5*x,_=p*g-p*w;for(let T=0;T!==o;++T)r[T]=m*a[f+T]+b*a[c+T]+E*a[l+T]+_*a[d+T];return r}},fl=class extends Es{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(i-e)/(s-e),d=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*f;return r}},dl=class extends Es{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pl=class extends Es{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let x=(i-e)/(s-e),w=1-x;for(let g=0;g!==o;++g)r[g]=a[c+g]*w+a[l+g]*x;return r}let u=o*2,p=t-1;for(let x=0;x!==o;++x){let w=a[c+x],g=a[l+x],m=p*u+x*2,b=d[m],E=d[m+1],_=t*u+x*2,T=f[_],S=f[_+1],L=cm(i,e,b,T,s);r[x]=pd(L,w,E,S,g)}return r}};function pd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function lm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function cm(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=pd(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=lm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Jn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ar(e,this.TimeBufferType),this.values=Ar(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ar(t.times,Array),values:Ar(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),fh(t.settings)&&(i.settings={inTangents:Ar(t.settings.inTangents,Array),outTangents:Ar(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new pl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ga:e=this.InterpolantFactoryMethodDiscrete;break;case Qo:e=this.InterpolantFactoryMethodLinear;break;case Go:e=this.InterpolantFactoryMethodSmooth;break;case ph:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ga;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return Go;case this.InterpolantFactoryMethodBezier:return ph}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;fh(this.settings)&&(Sf(this.settings.inTangents,t),Sf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ie("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ie("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ie("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&S0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ie("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Go,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,p=d+i;for(let x=0;x!==i;++x){let w=e[d+x];if(w!==e[u+x]||w!==e[p+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)e[u+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,fh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Qo;var Ts=class extends Jn{constructor(t,e,i){super(t,e,i)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=ga;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};ml.prototype.ValueTypeName="color";var gl=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};gl.prototype.ValueTypeName="number";var xl=class extends Es{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ua=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}};Ua.prototype.ValueTypeName="quaternion";Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends Jn{constructor(t,e,i){super(t,e,i)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=ga;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};vl.prototype.ValueTypeName="vector";var _l=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],x=c[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},md=new _l,yl=class{constructor(t){this.manager=t!==void 0?t:md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ka=class extends Tn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Fa=class extends ka{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},dh=new se,wf=new H,Ef=new H,bl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(wf),Ef.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ef),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){dh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(dh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Dr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(dh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ho=new H,Vo=new wn,Fi=new H,Oa=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ho,Vo,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Vo,Fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ho,Vo,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Vo,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ys=new H,Tf=new Ut,Af=new Ut,Mn=class extends Oa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ys.x,ys.y).multiplyScalar(-t/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ys.x,ys.y).multiplyScalar(-t/ys.z)}getViewSize(t,e){return this.getViewBounds(t,Tf,Af),e.subVectors(Af,Tf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Rs=class extends Oa{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_h=class extends bl{constructor(){super(new Rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},za=class extends ka{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new _h}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zs=class extends we{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Rr=-90,Cr=1,Ml=class extends Tn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Rr,Cr,t,e);s.layers=this.layers,this.add(s);let r=new Mn(Rr,Cr,t,e);r.layers=this.layers,this.add(r);let a=new Mn(Rr,Cr,t,e);a.layers=this.layers,this.add(a);let o=new Mn(Rr,Cr,t,e);o.layers=this.layers,this.add(o);let l=new Mn(Rr,Cr,t,e);l.layers=this.layers,this.add(l);let c=new Mn(Rr,Cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Dr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let w=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=w,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(d,u,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Sl=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Xh="\\[\\]\\.:\\/",hm=new RegExp("["+Xh+"]","g"),$h="[^"+Xh+"]",um="[^"+Xh.replace("\\.","")+"]",fm=/((?:WC+[\/:])*)/.source.replace("WC",$h),dm=/(WCOD+)?/.source.replace("WCOD",um),pm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$h),mm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$h),gm=new RegExp("^"+fm+dm+pm+mm+"$"),xm=["material","materials","bones","map"],yh=class{constructor(t,e,i){let s=i||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},tn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hm,"")}static parseTrackName(t){let e=gm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);xm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ie("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=yh;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _y=new Float32Array(1);var Rf=new se,Ba=class{constructor(t,e,i=0,s=1/0){this.ray=new as(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ie("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Rf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rf),this}intersectObject(t,e=!0,i=[]){return bh(t,this,i,e),i.sort(Cf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)bh(t[s],this,i,e);return i.sort(Cf),i}};function Cf(n,t){return n.distance-t.distance}function bh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)bh(r[a],t,e,!0)}}var Hr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ge(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ge(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Qh=class Qh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Qh.prototype.isMatrix2=!0;var Mh=Qh;var Ha=class extends yi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function qh(n,t,e,i){let s=vm(i);switch(e){case Oh:return n*t;case Nl:return n*t/s.components*s.byteLength;case Ul:return n*t/s.components*s.byteLength;case Us:return n*t*2/s.components*s.byteLength;case kl:return n*t*2/s.components*s.byteLength;case zh:return n*t*3/s.components*s.byteLength;case Gn:return n*t*4/s.components*s.byteLength;case Fl:return n*t*4/s.components*s.byteLength;case Xa:case $a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qa:case Ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zl:case Hl:return Math.max(n,16)*Math.max(t,8)/4;case Ol:case Bl:return Math.max(n,8)*Math.max(t,8)/2;case Vl:case Gl:case jl:case Xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wl:case Za:case $l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case tc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ec:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case sc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case rc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ac:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case oc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case lc:case cc:case hc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case uc:case fc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ja:case dc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vm(n){switch(n){case Vn:case Nh:return{byteLength:1,components:1};case Gr:case Uh:case Bn:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case Ei:case Il:case si:return{byteLength:4,components:1};case kh:case Fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window!="undefined"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Fd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ym(n){let t=new WeakMap;function e(o,l){let c=o.array,f=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let f=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,f);else{d.sort((p,x)=>p.start-x.start);let u=0;for(let p=1;p<d.length;p++){let x=d[u],w=d[p];w.start<=x.start+x.count+1?x.count=Math.max(x.count,w.start+w.count-x.start):(++u,d[u]=w)}d.length=u+1;for(let p=0,x=d.length;p<x;p++){let w=d[p];n.bufferSubData(c,w.start*f.BYTES_PER_ELEMENT,f,w.start,w.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mm=`#ifdef USE_ALPHAHASH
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
#endif`,Sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Am=`#ifdef USE_AOMAP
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
#endif`,Rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cm=`#ifdef USE_BATCHING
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
#endif`,Pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nm=`#ifdef USE_IRIDESCENCE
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
#endif`,Um=`#ifdef USE_BUMPMAP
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wm=`#define PI 3.141592653589793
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
} // validated`,jm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xm=`vec3 transformedNormal = objectNormal;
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
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qm=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lg=`#ifdef USE_GRADIENTMAP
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
}`,cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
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
#endif`,_g=`uniform sampler2D dfgLUT;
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
}`,yg=`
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ig=`#if defined( USE_POINTS_UV )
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
#endif`,Lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ug=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fg=`#ifdef USE_MORPHTARGETS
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
#endif`,Og=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wg=`#ifdef USE_NORMALMAP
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
#endif`,jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a1=`float getShadowMask() {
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
}`,o1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l1=`#ifdef USE_SKINNING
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
#endif`,c1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h1=`#ifdef USE_SKINNING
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
#endif`,u1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m1=`#ifdef USE_TRANSMISSION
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
#endif`,g1=`#ifdef USE_TRANSMISSION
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
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,b1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M1=`uniform sampler2D t2D;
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
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A1=`#include <common>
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
}`,R1=`#if DEPTH_PACKING == 3200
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
}`,C1=`#define DISTANCE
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
}`,P1=`#define DISTANCE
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D1=`uniform float scale;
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
}`,N1=`uniform vec3 diffuse;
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
}`,U1=`#include <common>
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
}`,k1=`uniform vec3 diffuse;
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
}`,F1=`#define LAMBERT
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
}`,O1=`#define LAMBERT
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
}`,z1=`#define MATCAP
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
}`,B1=`#define MATCAP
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
}`,H1=`#define NORMAL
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
}`,V1=`#define NORMAL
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
}`,G1=`#define PHONG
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
}`,W1=`#define PHONG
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
}`,j1=`#define STANDARD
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
}`,X1=`#define STANDARD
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
}`,$1=`#define TOON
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
}`,q1=`#define TOON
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
}`,Y1=`uniform float size;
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
}`,Z1=`uniform vec3 diffuse;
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
}`,J1=`#include <common>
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
}`,K1=`uniform vec3 color;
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
}`,Q1=`uniform float rotation;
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
}`,tx=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:bm,alphahash_pars_fragment:Mm,alphamap_fragment:Sm,alphamap_pars_fragment:wm,alphatest_fragment:Em,alphatest_pars_fragment:Tm,aomap_fragment:Am,aomap_pars_fragment:Rm,batching_pars_vertex:Cm,batching_vertex:Pm,begin_vertex:Im,beginnormal_vertex:Lm,bsdfs:Dm,iridescence_fragment:Nm,bumpmap_pars_fragment:Um,clipping_planes_fragment:km,clipping_planes_pars_fragment:Fm,clipping_planes_pars_vertex:Om,clipping_planes_vertex:zm,color_fragment:Bm,color_pars_fragment:Hm,color_pars_vertex:Vm,color_vertex:Gm,common:Wm,cube_uv_reflection_fragment:jm,defaultnormal_vertex:Xm,displacementmap_pars_vertex:$m,displacementmap_vertex:qm,emissivemap_fragment:Ym,emissivemap_pars_fragment:Zm,colorspace_fragment:Jm,colorspace_pars_fragment:Km,envmap_fragment:Qm,envmap_common_pars_fragment:tg,envmap_pars_fragment:eg,envmap_pars_vertex:ng,envmap_physical_pars_fragment:dg,envmap_vertex:ig,fog_vertex:sg,fog_pars_vertex:rg,fog_fragment:ag,fog_pars_fragment:og,gradientmap_pars_fragment:lg,lightmap_pars_fragment:cg,lights_lambert_fragment:hg,lights_lambert_pars_fragment:ug,lights_pars_begin:fg,lights_toon_fragment:pg,lights_toon_pars_fragment:mg,lights_phong_fragment:gg,lights_phong_pars_fragment:xg,lights_physical_fragment:vg,lights_physical_pars_fragment:_g,lights_fragment_begin:yg,lights_fragment_maps:bg,lights_fragment_end:Mg,lightprobes_pars_fragment:Sg,logdepthbuf_fragment:wg,logdepthbuf_pars_fragment:Eg,logdepthbuf_pars_vertex:Tg,logdepthbuf_vertex:Ag,map_fragment:Rg,map_pars_fragment:Cg,map_particle_fragment:Pg,map_particle_pars_fragment:Ig,metalnessmap_fragment:Lg,metalnessmap_pars_fragment:Dg,morphinstance_vertex:Ng,morphcolor_vertex:Ug,morphnormal_vertex:kg,morphtarget_pars_vertex:Fg,morphtarget_vertex:Og,normal_fragment_begin:zg,normal_fragment_maps:Bg,normal_pars_fragment:Hg,normal_pars_vertex:Vg,normal_vertex:Gg,normalmap_pars_fragment:Wg,clearcoat_normal_fragment_begin:jg,clearcoat_normal_fragment_maps:Xg,clearcoat_pars_fragment:$g,iridescence_pars_fragment:qg,opaque_fragment:Yg,packing:Zg,premultiplied_alpha_fragment:Jg,project_vertex:Kg,dithering_fragment:Qg,dithering_pars_fragment:t1,roughnessmap_fragment:e1,roughnessmap_pars_fragment:n1,shadowmap_pars_fragment:i1,shadowmap_pars_vertex:s1,shadowmap_vertex:r1,shadowmask_pars_fragment:a1,skinbase_vertex:o1,skinning_pars_vertex:l1,skinning_vertex:c1,skinnormal_vertex:h1,specularmap_fragment:u1,specularmap_pars_fragment:f1,tonemapping_fragment:d1,tonemapping_pars_fragment:p1,transmission_fragment:m1,transmission_pars_fragment:g1,uv_pars_fragment:x1,uv_pars_vertex:v1,uv_vertex:_1,worldpos_vertex:y1,background_vert:b1,background_frag:M1,backgroundCube_vert:S1,backgroundCube_frag:w1,cube_vert:E1,cube_frag:T1,depth_vert:A1,depth_frag:R1,distance_vert:C1,distance_frag:P1,equirect_vert:I1,equirect_frag:L1,linedashed_vert:D1,linedashed_frag:N1,meshbasic_vert:U1,meshbasic_frag:k1,meshlambert_vert:F1,meshlambert_frag:O1,meshmatcap_vert:z1,meshmatcap_frag:B1,meshnormal_vert:H1,meshnormal_frag:V1,meshphong_vert:G1,meshphong_frag:W1,meshphysical_vert:j1,meshphysical_frag:X1,meshtoon_vert:$1,meshtoon_frag:q1,points_vert:Y1,points_frag:Z1,shadow_vert:J1,shadow_frag:K1,sprite_vert:Q1,sprite_frag:tx},Dt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new H},probesMax:{value:new H},probesResolution:{value:new H}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Yi={basic:{uniforms:Nn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Nn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Nn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Nn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Nn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new It(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Nn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Nn([Dt.points,Dt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Nn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Nn([Dt.common,Dt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Nn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Nn([Dt.sprite,Dt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:Nn([Dt.common,Dt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:Nn([Dt.lights,Dt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Yi.physical={uniforms:Nn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var xc={r:0,b:0,g:0},ex=new se,Od=new ae;Od.set(-1,0,0,0,1,0,0,0,1);function nx(n,t,e,i,s,r){let a=new It(0),o=s===!0?0:1,l,c,f=null,d=0,u=null;function p(b){let E=b.isScene===!0?b.background:null;if(E&&E.isTexture){let _=b.backgroundBlurriness>0;E=t.get(E,_)}return E}function x(b){let E=!1,_=p(b);_===null?g(a,o):_&&_.isColor&&(g(_,1),E=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function w(b,E){let _=p(E);_&&(_.isCubeTexture||_.mapping===Wa)?(c===void 0&&(c=new He(new ii(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:tr(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ex.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Od),c.material.toneMapped=Te.getTransfer(_.colorSpace)!==ze,(f!==_||d!==_.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=_,d=_.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new He(new Na(2,2),new rn({name:"BackgroundMaterial",uniforms:tr(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Te.getTransfer(_.colorSpace)!==ze,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||d!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=_,d=_.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function g(b,E){b.getRGB(xc,jh(n)),e.buffers.color.setClear(xc.r,xc.g,xc.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,E=1){a.set(b),o=E,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,g(a,o)},render:x,addToRenderList:w,dispose:m}}function ix(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(D,O,G,k,F){let Z=!1,tt=d(D,k,G,O);r!==tt&&(r=tt,c(r.object)),Z=p(D,k,G,F),Z&&x(D,k,G,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,_(D,O,G,k),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function f(D){return n.deleteVertexArray(D)}function d(D,O,G,k){let F=k.wireframe===!0,Z=i[O.id];Z===void 0&&(Z={},i[O.id]=Z);let tt=D.isInstancedMesh===!0?D.id:0,ht=Z[tt];ht===void 0&&(ht={},Z[tt]=ht);let J=ht[G.id];J===void 0&&(J={},ht[G.id]=J);let et=J[F];return et===void 0&&(et=u(l()),J[F]=et),et}function u(D){let O=[],G=[],k=[];for(let F=0;F<e;F++)O[F]=0,G[F]=0,k[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:G,attributeDivisors:k,object:D,attributes:{},index:null}}function p(D,O,G,k){let F=r.attributes,Z=O.attributes,tt=0,ht=G.getAttributes();for(let J in ht)if(ht[J].location>=0){let nt=F[J],Ct=Z[J];if(Ct===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(Ct=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(Ct=D.instanceColor)),nt===void 0||nt.attribute!==Ct||Ct&&nt.data!==Ct.data)return!0;tt++}return r.attributesNum!==tt||r.index!==k}function x(D,O,G,k){let F={},Z=O.attributes,tt=0,ht=G.getAttributes();for(let J in ht)if(ht[J].location>=0){let nt=Z[J];nt===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(nt=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(nt=D.instanceColor));let Ct={};Ct.attribute=nt,nt&&nt.data&&(Ct.data=nt.data),F[J]=Ct,tt++}r.attributes=F,r.attributesNum=tt,r.index=k}function w(){let D=r.newAttributes;for(let O=0,G=D.length;O<G;O++)D[O]=0}function g(D){m(D,0)}function m(D,O){let G=r.newAttributes,k=r.enabledAttributes,F=r.attributeDivisors;G[D]=1,k[D]===0&&(n.enableVertexAttribArray(D),k[D]=1),F[D]!==O&&(n.vertexAttribDivisor(D,O),F[D]=O)}function b(){let D=r.newAttributes,O=r.enabledAttributes;for(let G=0,k=O.length;G<k;G++)O[G]!==D[G]&&(n.disableVertexAttribArray(G),O[G]=0)}function E(D,O,G,k,F,Z,tt){tt===!0?n.vertexAttribIPointer(D,O,G,F,Z):n.vertexAttribPointer(D,O,G,k,F,Z)}function _(D,O,G,k){w();let F=k.attributes,Z=G.getAttributes(),tt=O.defaultAttributeValues;for(let ht in Z){let J=Z[ht];if(J.location>=0){let et=F[ht];if(et===void 0&&(ht==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),ht==="instanceColor"&&D.instanceColor&&(et=D.instanceColor)),et!==void 0){let nt=et.normalized,Ct=et.itemSize,At=t.get(et);if(At===void 0)continue;let Ft=At.buffer,qt=At.type,Xt=At.bytesPerElement,it=qt===n.INT||qt===n.UNSIGNED_INT||et.gpuType===Il;if(et.isInterleavedBufferAttribute){let ct=et.data,Rt=ct.stride,Ot=et.offset;if(ct.isInstancedInterleavedBuffer){for(let St=0;St<J.locationSize;St++)m(J.location+St,ct.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let St=0;St<J.locationSize;St++)g(J.location+St);n.bindBuffer(n.ARRAY_BUFFER,Ft);for(let St=0;St<J.locationSize;St++)E(J.location+St,Ct/J.locationSize,qt,nt,Rt*Xt,(Ot+Ct/J.locationSize*St)*Xt,it)}else{if(et.isInstancedBufferAttribute){for(let ct=0;ct<J.locationSize;ct++)m(J.location+ct,et.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ct=0;ct<J.locationSize;ct++)g(J.location+ct);n.bindBuffer(n.ARRAY_BUFFER,Ft);for(let ct=0;ct<J.locationSize;ct++)E(J.location+ct,Ct/J.locationSize,qt,nt,Ct*Xt,Ct/J.locationSize*ct*Xt,it)}}else if(tt!==void 0){let nt=tt[ht];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(J.location,nt);break;case 3:n.vertexAttrib3fv(J.location,nt);break;case 4:n.vertexAttrib4fv(J.location,nt);break;default:n.vertexAttrib1fv(J.location,nt)}}}}b()}function T(){A();for(let D in i){let O=i[D];for(let G in O){let k=O[G];for(let F in k){let Z=k[F];for(let tt in Z)f(Z[tt].object),delete Z[tt];delete k[F]}}delete i[D]}}function S(D){if(i[D.id]===void 0)return;let O=i[D.id];for(let G in O){let k=O[G];for(let F in k){let Z=k[F];for(let tt in Z)f(Z[tt].object),delete Z[tt];delete k[F]}}delete i[D.id]}function L(D){for(let O in i){let G=i[O];for(let k in G){let F=G[k];if(F[D.id]===void 0)continue;let Z=F[D.id];for(let tt in Z)f(Z[tt].object),delete Z[tt];delete F[D.id]}}}function y(D){for(let O in i){let G=i[O],k=D.isInstancedMesh===!0?D.id:0,F=G[k];if(F!==void 0){for(let Z in F){let tt=F[Z];for(let ht in tt)f(tt[ht].object),delete tt[ht];delete F[Z]}delete G[k],Object.keys(G).length===0&&delete i[O]}}}function A(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:L,initAttributes:w,enableAttribute:g,disableUnusedAttributes:b}}function sx(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),e.update(c,i,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let p=0;p<f;p++)u+=c[p];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function rx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==Gn&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let y=L===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Vn&&L!==si&&!y&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Qt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:x,maxTextureSize:w,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:_,maxSamples:T,samples:S}}function ax(n){let t=this,e=null,i=0,s=!1,r=!1,a=new zn,o=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=f(d,u,0)},this.setState=function(d,u,p){let x=d.clippingPlanes,w=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!s||x===null||x.length===0||r&&!g)r?f(null):c();else{let b=r?0:i,E=b*4,_=m.clippingState||null;l.value=_,_=f(x,u,E,p);for(let T=0;T!==E;++T)_[T]=e[T];m.clippingState=_,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(d,u,p,x){let w=d!==null?d.length:0,g=null;if(w!==0){if(g=l.value,x!==!0||g===null){let m=p+w*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,_=p;E!==w;++E,_+=4)a.copy(d[E]).applyMatrix4(b,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,g}}var $r=4,ox=6,lx=20,cx=256,Qa=new Rs,gd=new It,tu=null,eu=0,nu=0,iu=!1,hx=new H,er=new H,_c=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=hx}=r;tu=this._renderer.getRenderTarget(),eu=this._renderer.getActiveCubeFace(),nu=this._renderer.getActiveMipmapLevel(),iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(tu,eu,nu),this._renderer.xr.enabled=iu,t.scissorTest=!1,Xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===Qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tu=this._renderer.getRenderTarget(),eu=this._renderer.getActiveCubeFace(),nu=this._renderer.getActiveMipmapLevel(),iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:on,minFilter:on,generateMipmaps:!1,type:Bn,format:Gn,colorSpace:xa,depthBuffer:!1},s=xd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xd(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=ux(r)),this._blurMaterial=dx(r,t,e),this._ggxMaterial=fx(r,t,e)}return s}_compileMaterial(t){let e=new He(new we,t);this._renderer.compile(e,Qa)}_sceneToCubeUV(t,e,i,s,r){let l=new Mn(90,1,e,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(gd),d.toneMapping=wi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new He(new ii,new Vi({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1})));let w=this._backgroundBox,g=w.material,m=!1,b=t.background;b?b.isColor&&(g.color.copy(b),t.background=null,m=!0):(g.color.copy(gd),m=!0);for(let E=0;E<6;E++){let _=E%3;_===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[E],r.y,r.z)):_===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[E]));let T=this._cubeSize;Xr(s,_*T,E>2?T:0,T,T),d.setRenderTarget(s),m&&d.render(w,l),d.render(t,l)}d.toneMapping=p,d.autoClear=u,t.background=b}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ds||t.mapping===Qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_d()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Xr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Qa)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),f=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-f*f),u=c*1.25,p=d*u,{_lodMax:x}=this,w=this._sizeLods[i],g=3*w*(i>x-$r?i-x+$r:0),m=4*(this._cubeSize-w);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=x-e,Xr(r,g,m,3*w,2*w),s.setRenderTarget(r),s.render(o,Qa),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-i,Xr(t,g,m,3*w,2*w),s.setRenderTarget(t),s.render(o,Qa)}_blur(t,e,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,a),this._blurPass(r,t,i,i,a)}_blurPass(t,e,i,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let f=this._sizeLods[s],d=3*f*(s>this._lodMax-$r?s-this._lodMax+$r:0),u=4*(this._cubeSize-f);Xr(e,d,u,3*f,2*f),a.setRenderTarget(e),a.render(l,Qa)}};function ux(n){let t=[],e=[],i=n,s=n-$r+1+ox;for(let r=0;r<s;r++){let a=Math.pow(2,i);t.push(a);let o=1/(a-2),l=-o,c=1+o,f=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,p=3,x=new Float32Array(p*u*d),w=new Float32Array(p*u*d);for(let m=0;m<d;m++){let b=m%3*2/3-1,E=m>2?0:-1,_=[b,E,0,b+2/3,E,0,b+2/3,E+1,0,b,E,0,b+2/3,E+1,0,b,E+1,0];x.set(_,p*u*m);for(let T=0;T<u;T++){let S=f[T*2]*2-1,L=f[T*2+1]*2-1;m===0?er.set(1,L,S):m===1?er.set(-S,1,-L):m===2?er.set(-S,L,1):m===3?er.set(-1,L,-S):m===4?er.set(-S,-1,L):er.set(S,L,-1),er.toArray(w,(m*u+T)*p)}}let g=new we;g.setAttribute("position",new Ge(x,p)),g.setAttribute("outputDirection",new Ge(w,p)),e.push(new He(g,null)),i>$r&&i--}return{lodMeshes:e,sizeLods:t}}function xd(n,t,e){let i=new En(n,t,e);return i.texture.mapping=Wa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function fx(n,t,e){return new rn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:cx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function dx(n,t,e){return new rn({name:"SphericalGaussianBlur",defines:{SAMPLES:lx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function vd(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function _d(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Mc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var yc=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ea(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ii(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:Xi});r.uniforms.tEquirect.value=e;let a=new He(s,r),o=e.minFilter;return e.minFilter===$i&&(e.minFilter=on),new Ml(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}};function px(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Rl||p===Cl)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let w=new yc(x.height);return w.fromEquirectangularTexture(n,u),t.set(u,w),u.addEventListener("dispose",c),o(w.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let p=u.mapping,x=p===Rl||p===Cl,w=p===Ds||p===Qs;if(x||w){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new _c(n)),g=x?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let b=u.image;return x&&b&&b.height>0||w&&b&&l(b)?(i===null&&(i=new _c(n)),g=x?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",f),g.texture):null}}}return u}function o(u,p){return p===Rl?u.mapping=Ds:p===Cl&&(u.mapping=Qs),u}function l(u){let p=0,x=6;for(let w=0;w<x;w++)u[w]!==void 0&&p++;return p===x}function c(u){let p=u.target;p.removeEventListener("dispose",c);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function mx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&$s("WebGLRenderer: "+i+" extension not supported."),s}}}function gx(n,t,e,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)t.update(u[p],n.ARRAY_BUFFER)}function c(d){let u=[],p=d.index,x=d.attributes.position,w=0;if(x===void 0)return;if(p!==null){let b=p.array;w=p.version;for(let E=0,_=b.length;E<_;E+=3){let T=b[E+0],S=b[E+1],L=b[E+2];u.push(T,S,S,L,L,T)}}else{let b=x.array;w=x.version;for(let E=0,_=b.length/3-1;E<_;E+=3){let T=E+0,S=E+1,L=E+2;u.push(T,S,S,L,L,T)}}let g=new(x.count>=65535?Sa:Ma)(u,1);g.version=w;let m=r.get(d);m&&t.remove(m),r.set(d,g)}function f(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:f}}function xx(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),e.update(u,i,p))}function f(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let w=0;for(let g=0;g<p;g++)w+=u[g];e.update(w,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function vx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ie("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function _x(n,t,e){let i=new WeakMap,s=new Be;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==d){let A=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],E=0;p===!0&&(E=1),x===!0&&(E=2),w===!0&&(E=3);let _=o.attributes.position.count*E,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*T*4*d),L=new ya(S,_,T,d);L.type=si,L.needsUpdate=!0;let y=E*4;for(let P=0;P<d;P++){let D=g[P],O=m[P],G=b[P],k=_*T*4*P;for(let F=0;F<D.count;F++){let Z=F*y;p===!0&&(s.fromBufferAttribute(D,F),S[k+Z+0]=s.x,S[k+Z+1]=s.y,S[k+Z+2]=s.z,S[k+Z+3]=0),x===!0&&(s.fromBufferAttribute(O,F),S[k+Z+4]=s.x,S[k+Z+5]=s.y,S[k+Z+6]=s.z,S[k+Z+7]=0),w===!0&&(s.fromBufferAttribute(G,F),S[k+Z+8]=s.x,S[k+Z+9]=s.y,S[k+Z+10]=s.z,S[k+Z+11]=G.itemSize===4?s.w:1)}}u={count:d,texture:L,size:new Ut(_,T)},i.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let w=0;w<c.length;w++)p+=c[w];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function yx(n,t,e,i,s){let r=new WeakMap;function a(c){let f=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return u}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var bx={[Ah]:"LINEAR_TONE_MAPPING",[Rh]:"REINHARD_TONE_MAPPING",[Ch]:"CINEON_TONE_MAPPING",[Ga]:"ACES_FILMIC_TONE_MAPPING",[Ih]:"AGX_TONE_MAPPING",[Lh]:"NEUTRAL_TONE_MAPPING",[Ph]:"CUSTOM_TONE_MAPPING"};function Mx(n,t,e,i,s,r){let a=new En(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new we;c.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ue([0,2,0,0,2,0],2));let f=new cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new He(c,f),u=new Rs(-1,1,1,-1,0,1),p=null,x=null,w=!1,g,m=null,b=[],E=!1;this.setSize=function(_,T){a.setSize(_,T),o!==null&&o.setSize(_,T),l!==null&&l.setSize(_,T);for(let S=0;S<b.length;S++){let L=b[S];L.setSize&&L.setSize(_,T)}},this.setEffects=function(_){b=_,E=b.length>0&&b[0].isRenderPass===!0;let T=a.width,S=a.height;b.length>0&&o===null&&(o=new En(T,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new En(T,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));for(let L=0;L<b.length;L++){let y=b[L];y.setSize&&y.setSize(T,S)}},this.begin=function(_,T){if(w||_.toneMapping===wi&&b.length===0)return!1;if(m=T,T!==null){let S=T.width,L=T.height;(a.width!==S||a.height!==L)&&this.setSize(S,L)}return E===!1&&_.setRenderTarget(a),g=_.toneMapping,_.toneMapping=wi,!0},this.hasRenderPass=function(){return E},this.end=function(_,T){_.toneMapping=g,w=!0;let S=a,L=o;for(let y=0;y<b.length;y++){let A=b[y];A.enabled!==!1&&(A.render(_,L,S,T),A.needsSwap!==!1&&(S=L,L=L===o?l:o))}if(p!==_.outputColorSpace||x!==_.toneMapping){p=_.outputColorSpace,x=_.toneMapping,f.defines={},Te.getTransfer(p)===ze&&(f.defines.SRGB_TRANSFER="");let y=bx[x];y&&(f.defines[y]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=S.texture,_.setRenderTarget(m),_.render(d,u),m=null,w=!1},this.isCompositing=function(){return w},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}var zd=new An,au=new Ss(1,1),Bd=new ya,Hd=new nl,Vd=new Ea,yd=[],bd=[],Md=new Float32Array(16),Sd=new Float32Array(9),wd=new Float32Array(4);function Yr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=yd[s];if(r===void 0&&(r=new Float32Array(s),yd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function gn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function xn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Sc(n,t){let e=bd[t];e===void 0&&(e=new Int32Array(t),bd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Sx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2fv(this.addr,t),xn(e,t)}}function Ex(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;n.uniform3fv(this.addr,t),xn(e,t)}}function Tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4fv(this.addr,t),xn(e,t)}}function Ax(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;wd.set(i),n.uniformMatrix2fv(this.addr,!1,wd),xn(e,i)}}function Rx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;Sd.set(i),n.uniformMatrix3fv(this.addr,!1,Sd),xn(e,i)}}function Cx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;Md.set(i),n.uniformMatrix4fv(this.addr,!1,Md),xn(e,i)}}function Px(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2iv(this.addr,t),xn(e,t)}}function Lx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3iv(this.addr,t),xn(e,t)}}function Dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4iv(this.addr,t),xn(e,t)}}function Nx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2uiv(this.addr,t),xn(e,t)}}function kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3uiv(this.addr,t),xn(e,t)}}function Fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4uiv(this.addr,t),xn(e,t)}}function Ox(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(au.compareFunction=e.isReversedDepthBuffer()?gc:mc,r=au):r=zd,e.setTexture2D(t||r,s)}function zx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Hd,s)}function Bx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Vd,s)}function Hx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Bd,s)}function Vx(n){switch(n){case 5126:return Sx;case 35664:return wx;case 35665:return Ex;case 35666:return Tx;case 35674:return Ax;case 35675:return Rx;case 35676:return Cx;case 5124:case 35670:return Px;case 35667:case 35671:return Ix;case 35668:case 35672:return Lx;case 35669:case 35673:return Dx;case 5125:return Nx;case 36294:return Ux;case 36295:return kx;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return Hx}}function Gx(n,t){n.uniform1fv(this.addr,t)}function Wx(n,t){let e=Yr(t,this.size,2);n.uniform2fv(this.addr,e)}function jx(n,t){let e=Yr(t,this.size,3);n.uniform3fv(this.addr,e)}function Xx(n,t){let e=Yr(t,this.size,4);n.uniform4fv(this.addr,e)}function $x(n,t){let e=Yr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function qx(n,t){let e=Yr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Yx(n,t){let e=Yr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Zx(n,t){n.uniform1iv(this.addr,t)}function Jx(n,t){n.uniform2iv(this.addr,t)}function Kx(n,t){n.uniform3iv(this.addr,t)}function Qx(n,t){n.uniform4iv(this.addr,t)}function tv(n,t){n.uniform1uiv(this.addr,t)}function ev(n,t){n.uniform2uiv(this.addr,t)}function nv(n,t){n.uniform3uiv(this.addr,t)}function iv(n,t){n.uniform4uiv(this.addr,t)}function sv(n,t,e){let i=this.cache,s=t.length,r=Sc(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=au:a=zd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function rv(n,t,e){let i=this.cache,s=t.length,r=Sc(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Hd,r[a])}function av(n,t,e){let i=this.cache,s=t.length,r=Sc(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Vd,r[a])}function ov(n,t,e){let i=this.cache,s=t.length,r=Sc(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Bd,r[a])}function lv(n){switch(n){case 5126:return Gx;case 35664:return Wx;case 35665:return jx;case 35666:return Xx;case 35674:return $x;case 35675:return qx;case 35676:return Yx;case 5124:case 35670:return Zx;case 35667:case 35671:return Jx;case 35668:case 35672:return Kx;case 35669:case 35673:return Qx;case 5125:return tv;case 36294:return ev;case 36295:return nv;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return sv;case 35679:case 36299:case 36307:return rv;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return ov}}var ou=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Vx(e.type)}},lu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lv(e.type)}},cu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},su=/(\w+)(\])?(\[|\.)?/g;function Ed(n,t){n.seq.push(t),n.map[t.id]=t}function cv(n,t,e){let i=n.name,s=i.length;for(su.lastIndex=0;;){let r=su.exec(i),a=su.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ed(e,c===void 0?new ou(o,n,t):new lu(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new cu(o),Ed(e,d)),e=d}}}var qr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);cv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Td(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var hv=37297,uv=0;function fv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Ad=new ae;function dv(n){Te._getMatrix(Ad,Te.workingColorSpace,n);let t=`mat3( ${Ad.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(n)){case va:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Rd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+fv(n.getShaderSource(t),o)}else return r}function pv(n,t){let e=dv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var mv={[Ah]:"Linear",[Rh]:"Reinhard",[Ch]:"Cineon",[Ga]:"ACESFilmic",[Ih]:"AgX",[Lh]:"Neutral",[Ph]:"Custom"};function gv(n,t){let e=mv[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vc=new H;function xv(){Te.getLuminanceCoefficients(vc);let n=vc.x.toFixed(4),t=vc.y.toFixed(4),e=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function _v(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function yv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function eo(n){return n!==""}function Cd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bv=/^[ \t]*#include +<([\w\d./]+)>/gm;function hu(n){return n.replace(bv,Sv)}var Mv=new Map;function Sv(n,t){let e=_e[t];if(e===void 0){let i=Mv.get(t);if(i!==void 0)e=_e[i],Qt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return hu(e)}var wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Id(n){return n.replace(wv,Ev)}function Ev(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ld(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Tv={[Js]:"SHADOWMAP_TYPE_PCF",[Vr]:"SHADOWMAP_TYPE_VSM"};function Av(n){return Tv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Rv={[Ds]:"ENVMAP_TYPE_CUBE",[Qs]:"ENVMAP_TYPE_CUBE",[Wa]:"ENVMAP_TYPE_CUBE_UV"};function Cv(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Rv[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Pv={[Qs]:"ENVMAP_MODE_REFRACTION"};function Iv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Pv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Lv={[Al]:"ENVMAP_BLENDING_MULTIPLY",[Yf]:"ENVMAP_BLENDING_MIX",[Zf]:"ENVMAP_BLENDING_ADD"};function Dv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Lv[n.combine]||"ENVMAP_BLENDING_NONE"}function Nv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Uv(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Av(e),c=Cv(e),f=Iv(e),d=Dv(e),u=Nv(e),p=vv(e),x=_v(r),w=s.createProgram(),g,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(eo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(eo).join(`
`),m.length>0&&(m+=`
`)):(g=[Ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),m=[Ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?_e.tonemapping_pars_fragment:"",e.toneMapping!==wi?gv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,pv("linearToOutputTexel",e.outputColorSpace),xv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(eo).join(`
`)),a=hu(a),a=Cd(a,e),a=Pd(a,e),o=hu(o),o=Cd(o,e),o=Pd(o,e),a=Id(a),o=Id(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=b+g+a,_=b+m+o,T=Td(s,s.VERTEX_SHADER,E),S=Td(s,s.FRAGMENT_SHADER,_);s.attachShader(w,T),s.attachShader(w,S),e.index0AttributeName!==void 0?s.bindAttribLocation(w,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function L(D){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(w)||"",G=s.getShaderInfoLog(T)||"",k=s.getShaderInfoLog(S)||"",F=O.trim(),Z=G.trim(),tt=k.trim(),ht=!0,J=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(ht=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,w,T,S);else{let et=Rd(s,T,"vertex"),nt=Rd(s,S,"fragment");ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+et+`
`+nt)}else F!==""?Qt("WebGLProgram: Program Info Log:",F):(Z===""||tt==="")&&(J=!1);J&&(D.diagnostics={runnable:ht,programLog:F,vertexShader:{log:Z,prefix:g},fragmentShader:{log:tt,prefix:m}})}s.deleteShader(T),s.deleteShader(S),y=new qr(s,w),A=yv(s,w)}let y;this.getUniforms=function(){return y===void 0&&L(this),y};let A;this.getAttributes=function(){return A===void 0&&L(this),A};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(w,hv)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=uv++,this.cacheKey=t,this.usedTimes=1,this.program=w,this.vertexShader=T,this.fragmentShader=S,this}var kv=0,uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new fu(t),e.set(t,i)),i}},fu=class{constructor(t){this.id=kv++,this.code=t,this.usedTimes=0}};function Fv(n){return n===Us||n===Za||n===Ja}function Ov(n,t,e,i,s,r){let a=new Fr,o=new uu,l=new Set,c=[],f=new Map,d=i.logarithmicDepthBuffer,u=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function w(y,A,P,D,O,G){let k=D.fog,F=O.geometry,Z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,tt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,ht=t.get(y.envMap||Z,tt),J=ht&&ht.mapping===Wa?ht.image.height:null,et=p[y.type];y.precision!==null&&(u=i.getMaxPrecision(y.precision),u!==y.precision&&Qt("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let nt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Ct=nt!==void 0?nt.length:0,At=0;F.morphAttributes.position!==void 0&&(At=1),F.morphAttributes.normal!==void 0&&(At=2),F.morphAttributes.color!==void 0&&(At=3);let Ft,qt,Xt,it;if(et){let _t=Yi[et];Ft=_t.vertexShader,qt=_t.fragmentShader}else{Ft=y.vertexShader,qt=y.fragmentShader;let _t=o.getVertexShaderStage(y),yt=o.getFragmentShaderStage(y);o.update(y,_t,yt),Xt=_t.id,it=yt.id}let ct=n.getRenderTarget(),Rt=n.state.buffers.depth.getReversed(),Ot=O.isInstancedMesh===!0,St=O.isBatchedMesh===!0,Ht=!!y.map,fe=!!y.matcap,Zt=!!ht,ee=!!y.aoMap,de=!!y.lightMap,Jt=!!y.bumpMap&&y.wireframe===!1,he=!!y.normalMap,Ee=!!y.displacementMap,Fe=!!y.emissiveMap,Me=!!y.metalnessMap,Ce=!!y.roughnessMap,K=y.anisotropy>0,Ve=y.clearcoat>0,ce=y.dispersion>0,N=y.retroreflectivity>0,h=y.iridescence>0,v=y.sheen>0,M=y.transmission>0,I=K&&!!y.anisotropyMap,W=Ve&&!!y.clearcoatMap,X=Ve&&!!y.clearcoatNormalMap,B=Ve&&!!y.clearcoatRoughnessMap,V=h&&!!y.iridescenceMap,ot=h&&!!y.iridescenceThicknessMap,mt=v&&!!y.sheenColorMap,ft=v&&!!y.sheenRoughnessMap,R=!!y.specularMap,lt=!!y.specularColorMap,dt=!!y.specularIntensityMap,Pt=M&&!!y.transmissionMap,U=M&&!!y.thicknessMap,vt=!!y.gradientMap,at=!!y.alphaMap,xt=y.alphaTest>0,j=!!y.alphaHash,q=!!y.extensions,z=wi;y.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(z=n.toneMapping);let $={shaderID:et,shaderType:y.type,shaderName:y.name,vertexShader:Ft,fragmentShader:qt,defines:y.defines,customVertexShaderID:Xt,customFragmentShaderID:it,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:St,batchingColor:St&&O._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&O.instanceColor!==null,instancingMorph:Ot&&O.morphTexture!==null,outputColorSpace:ct===null?n.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ht,matcap:fe,envMap:Zt,envMapMode:Zt&&ht.mapping,envMapCubeUVHeight:J,aoMap:ee,lightMap:de,bumpMap:Jt,normalMap:he,displacementMap:Ee,emissiveMap:Fe,normalMapObjectSpace:he&&y.normalMapType===Qf,normalMapTangentSpace:he&&y.normalMapType===pc,packedNormalMap:he&&y.normalMapType===pc&&Fv(y.normalMap.format),metalnessMap:Me,roughnessMap:Ce,anisotropy:K,anisotropyMap:I,clearcoat:Ve,clearcoatMap:W,clearcoatNormalMap:X,clearcoatRoughnessMap:B,dispersion:ce,retroreflection:N,iridescence:h,iridescenceMap:V,iridescenceThicknessMap:ot,sheen:v,sheenColorMap:mt,sheenRoughnessMap:ft,specularMap:R,specularColorMap:lt,specularIntensityMap:dt,transmission:M,transmissionMap:Pt,thicknessMap:U,gradientMap:vt,opaque:y.transparent===!1&&y.blending===ls&&y.alphaToCoverage===!1,alphaMap:at,alphaTest:xt,alphaHash:j,combine:y.combine,mapUv:Ht&&x(y.map.channel),aoMapUv:ee&&x(y.aoMap.channel),lightMapUv:de&&x(y.lightMap.channel),bumpMapUv:Jt&&x(y.bumpMap.channel),normalMapUv:he&&x(y.normalMap.channel),displacementMapUv:Ee&&x(y.displacementMap.channel),emissiveMapUv:Fe&&x(y.emissiveMap.channel),metalnessMapUv:Me&&x(y.metalnessMap.channel),roughnessMapUv:Ce&&x(y.roughnessMap.channel),anisotropyMapUv:I&&x(y.anisotropyMap.channel),clearcoatMapUv:W&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:X&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:V&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:ft&&x(y.sheenRoughnessMap.channel),specularMapUv:R&&x(y.specularMap.channel),specularColorMapUv:lt&&x(y.specularColorMap.channel),specularIntensityMapUv:dt&&x(y.specularIntensityMap.channel),transmissionMapUv:Pt&&x(y.transmissionMap.channel),thicknessMapUv:U&&x(y.thicknessMap.channel),alphaMapUv:at&&x(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(he||K),vertexNormals:!!F.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!F.attributes.uv&&(Ht||at),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||F.attributes.normal===void 0&&he===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Rt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:At,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:G.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:z,decodeVideoTexture:Ht&&y.map.isVideoTexture===!0&&Te.getTransfer(y.map.colorSpace)===ze,decodeVideoTextureEmissive:Fe&&y.emissiveMap.isVideoTexture===!0&&Te.getTransfer(y.emissiveMap.colorSpace)===ze,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ji,flipSided:y.side===Rn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:q&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(q&&y.extensions.multiDraw===!0||St)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return $.vertexUv1s=l.has(1),$.vertexUv2s=l.has(2),$.vertexUv3s=l.has(3),l.clear(),$}function g(y){let A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)A.push(P),A.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(m(A,y),b(A,y),A.push(n.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function m(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapCubeUVHeight),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.morphAttributeCount),y.push(A.numSunLights),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numSunLightShadows),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function b(y,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function E(y){let A=p[y.type],P;if(A){let D=Yi[A];P=dd.clone(D.uniforms)}else P=y.uniforms;return P}function _(y,A){let P=f.get(A);return P!==void 0?++P.usedTimes:(P=new Uv(n,A,y,s),c.push(P),f.set(A,P)),P}function T(y){if(--y.usedTimes===0){let A=c.indexOf(y);c[A]=c[c.length-1],c.pop(),f.delete(y.cacheKey),y.destroy()}}function S(y){o.remove(y)}function L(){o.dispose()}return{getParameters:w,getProgramCacheKey:g,getUniforms:E,acquireProgram:_,releaseProgram:T,releaseShaderCache:S,programs:c,dispose:L}}function zv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Bv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Dd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Nd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,x,w,g,m){let b=n[t];return b===void 0?(b={id:u.id,object:u,geometry:p,material:x,materialVariant:a(u),groupOrder:w,renderOrder:u.renderOrder,z:g,group:m},n[t]=b):(b.id=u.id,b.object=u,b.geometry=p,b.material=x,b.materialVariant=a(u),b.groupOrder=w,b.renderOrder=u.renderOrder,b.z=g,b.group=m),t++,b}function l(u,p,x,w,g,m,b){b.reversedDepth===!0&&(g=-g);let E=o(u,p,x,w,g,m);x.transmission>0?i.push(E):x.transparent===!0?s.push(E):e.push(E)}function c(u,p,x,w,g,m){let b=o(u,p,x,w,g,m);x.transmission>0?i.unshift(b):x.transparent===!0?s.unshift(b):e.unshift(b)}function f(u,p){e.length>1&&e.sort(u||Bv),i.length>1&&i.sort(p||Dd),s.length>1&&s.sort(p||Dd)}function d(){for(let u=t,p=n.length;u<p;u++){let x=n[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:f}}function Hv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Nd,n.set(i,[a])):s>=r.length?(a=new Nd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Vv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new It};break;case"SpotLight":e={position:new H,direction:new H,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function Gv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Wv=0;function jv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Xv(n){let t=new Vv,e=Gv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let s=new H,r=new se,a=new se;function o(c){let f=0,d=0,u=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let p=0,x=0,w=0,g=0,m=0,b=0,E=0,_=0,T=0,S=0,L=0,y=0,A=0,P=0;c.sort(jv);for(let O=0,G=c.length;O<G;O++){let k=c[O],F=k.color,Z=k.intensity,tt=k.distance,ht=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Us?ht=k.shadow.map.texture:ht=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)f+=F.r*Z,d+=F.g*Z,u+=F.b*Z;else if(k.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(k.sh.coefficients[J],Z);P++}else if(k.isSunLight){let J=t.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let et=k.shadow,nt=e.get(k);nt.shadowIntensity=et.intensity,nt.shadowBias=et.bias,nt.shadowNormalBias=et.normalBias,nt.shadowRadius=et.radius,nt.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),i.sunShadow[x]=nt,i.sunShadowMap[x]=ht;let Ct=et.getViewportCount();for(let At=0;At<Ct;At++)i.sunShadowMatrix[w+At]=et.getMatrix(At),i.sunShadowCascade[w+At]=et._cascadeData[At];w+=Ct,x++}i.sun[p]=J,p++}else if(k.isDirectionalLight){let J=t.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let et=k.shadow,nt=e.get(k);nt.shadowIntensity=et.intensity,nt.shadowBias=et.bias,nt.shadowNormalBias=et.normalBias,nt.shadowRadius=et.radius,nt.shadowMapSize=et.mapSize,i.directionalShadow[g]=nt,i.directionalShadowMap[g]=ht,i.directionalShadowMatrix[g]=k.shadow.matrix,T++}i.directional[g]=J,g++}else if(k.isSpotLight){let J=t.get(k);J.position.setFromMatrixPosition(k.matrixWorld),J.color.copy(F).multiplyScalar(Z),J.distance=tt,J.coneCos=Math.cos(k.angle),J.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),J.decay=k.decay,i.spot[b]=J;let et=k.shadow;if(k.map&&(i.spotLightMap[y]=k.map,y++,et.updateMatrices(k),k.castShadow&&A++),i.spotLightMatrix[b]=et.matrix,k.castShadow){let nt=e.get(k);nt.shadowIntensity=et.intensity,nt.shadowBias=et.bias,nt.shadowNormalBias=et.normalBias,nt.shadowRadius=et.radius,nt.shadowMapSize=et.mapSize,i.spotShadow[b]=nt,i.spotShadowMap[b]=ht,L++}b++}else if(k.isRectAreaLight){let J=t.get(k);J.color.copy(F).multiplyScalar(Z),J.halfWidth.set(k.width*.5,0,0),J.halfHeight.set(0,k.height*.5,0),i.rectArea[E]=J,E++}else if(k.isPointLight){let J=t.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity),J.distance=k.distance,J.decay=k.decay,k.castShadow){let et=k.shadow,nt=e.get(k);nt.shadowIntensity=et.intensity,nt.shadowBias=et.bias,nt.shadowNormalBias=et.normalBias,nt.shadowRadius=et.radius,nt.shadowMapSize=et.mapSize,nt.shadowCameraNear=et.camera.near,nt.shadowCameraFar=et.camera.far,i.pointShadow[m]=nt,i.pointShadowMap[m]=ht,i.pointShadowMatrix[m]=k.shadow.matrix,S++}i.point[m]=J,m++}else if(k.isHemisphereLight){let J=t.get(k);J.skyColor.copy(k.color).multiplyScalar(Z),J.groundColor.copy(k.groundColor).multiplyScalar(Z),i.hemi[_]=J,_++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let D=i.hash;(D.sunLength!==p||D.directionalLength!==g||D.pointLength!==m||D.spotLength!==b||D.rectAreaLength!==E||D.hemiLength!==_||D.numSunShadows!==x||D.numDirectionalShadows!==T||D.numPointShadows!==S||D.numSpotShadows!==L||D.numSpotMaps!==y||D.numLightProbes!==P)&&(i.sun.length=p,i.directional.length=g,i.spot.length=b,i.rectArea.length=E,i.point.length=m,i.hemi.length=_,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=L,i.spotShadowMap.length=L,i.spotLightMatrix.length=L+y-A,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=P,D.sunLength=p,D.directionalLength=g,D.pointLength=m,D.spotLength=b,D.rectAreaLength=E,D.hemiLength=_,D.numSunShadows=x,D.numDirectionalShadows=T,D.numPointShadows=S,D.numSpotShadows=L,D.numSpotMaps=y,D.numLightProbes=P,i.version=Wv++)}function l(c,f){let d=0,u=0,p=0,x=0,w=0,g=0,m=f.matrixWorldInverse;for(let b=0,E=c.length;b<E;b++){let _=c[b];if(_.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),d++}else if(_.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(_.isSpotLight){let T=i.spot[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),x++}else if(_.isRectAreaLight){let T=i.rectArea[w];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),w++}else if(_.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Ud(n){let t=new Xv(n),e=[],i=[],s=[];function r(u){d.camera=u,e.length=0,i.length=0,s.length=0}function a(u){e.push(u)}function o(u){i.push(u)}function l(u){s.push(u)}function c(){t.setup(e)}function f(u){t.setupView(e,u)}let d={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:f,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function $v(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ud(n),t.set(s,[o])):r>=a.length?(o=new Ud(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yv=`uniform sampler2D shadow_pass;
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
}`,Zv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Jv=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],kd=new se,to=new H,ru=new H;function Kv(n,t,e){let i=new zr,s=new Ut,r=new Ut,a=new Be,o=new Br,l=new hl,c={},f=e.maxTextureSize,d={[Is]:Rn,[Rn]:Is,[ji]:ji},u=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:qv,fragmentShader:Yv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new we;x.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new He(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Js;let m=this.type;this.render=function(S,L,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Lf&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Js);let A=n.getRenderTarget(),P=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Xi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let G=m!==this.type;G&&L.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(F=>F.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,F=S.length;k<F;k++){let Z=S[k],tt=Z.shadow;if(tt===void 0){Qt("WebGLShadowMap:",Z,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let ht=tt.getFrameExtents();s.multiply(ht),r.copy(tt.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ht.x),s.x=r.x*ht.x,tt.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ht.y),s.y=r.y*ht.y,tt.mapSize.y=r.y));let J=n.state.buffers.depth.getReversed();if(tt.camera._reversedDepth=J,tt.map===null||G===!0){if(tt.map!==null&&(tt.map.depthTexture!==null&&(tt.map.depthTexture.dispose(),tt.map.depthTexture=null),tt.map.dispose()),this.type===Vr){if(Z.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}tt.map=new En(s.x,s.y,{format:Us,type:Bn,minFilter:on,magFilter:on,generateMipmaps:!1}),tt.map.texture.name=Z.name+".shadowMap",tt.map.depthTexture=new Ss(s.x,s.y,si),tt.map.depthTexture.name=Z.name+".shadowMapDepth",tt.map.depthTexture.format=Bi,tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=Sn,tt.map.depthTexture.magFilter=Sn}else Z.isPointLight?(tt.map=new yc(s.x),tt.map.depthTexture=new ol(s.x,Ei)):(tt.map=new En(s.x,s.y),tt.map.depthTexture=new Ss(s.x,s.y,Ei)),tt.map.depthTexture.name=Z.name+".shadowMap",tt.map.depthTexture.format=Bi,this.type===Js?(tt.map.depthTexture.compareFunction=J?gc:mc,tt.map.depthTexture.minFilter=on,tt.map.depthTexture.magFilter=on):(tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=Sn,tt.map.depthTexture.magFilter=Sn);tt.camera.updateProjectionMatrix()}tt.map.isWebGLCubeRenderTarget!==!0&&(tt.map.width!==s.x||tt.map.height!==s.y)&&tt.map.setSize(s.x,s.y);let et=tt.map.isWebGLCubeRenderTarget?6:tt.getViewportCount();Z.isPointLight!==!0&&tt.updateMatrices(Z,y);for(let nt=0;nt<et;nt++){let Ct=tt.getCamera(nt);if(Z.isPointLight){let At=tt.camera,Ft=tt.matrix,qt=Z.distance||At.far;qt!==At.far&&(At.far=qt,At.updateProjectionMatrix()),to.setFromMatrixPosition(Z.matrixWorld),At.position.copy(to),ru.copy(At.position),ru.add(Zv[nt]),At.up.copy(Jv[nt]),At.lookAt(ru),At.updateMatrixWorld(),Ft.makeTranslation(-to.x,-to.y,-to.z),kd.multiplyMatrices(At.projectionMatrix,At.matrixWorldInverse),tt._frustum.setFromProjectionMatrix(kd,At.coordinateSystem,At.reversedDepth)}if(tt.map.isWebGLCubeRenderTarget)n.setRenderTarget(tt.map,nt),n.clear();else{nt===0&&(n.setRenderTarget(tt.map),n.clear());let At=tt.getViewport(nt);a.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),O.viewport(a)}i=tt.getFrustum(nt),_(L,y,Ct,Z,this.type)}tt.isPointLightShadow!==!0&&this.type===Vr&&b(tt,y),tt.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(A,P,D)};function b(S,L){let y=t.update(w);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new En(s.x,s.y,{format:Us,type:Bn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(L,null,y,u,w,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(L,null,y,p,w,null)}function E(S,L,y,A){let P=null,D=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)P=D;else if(P=y.isPointLight===!0?l:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let O=P.uuid,G=L.uuid,k=c[O];k===void 0&&(k={},c[O]=k);let F=k[G];F===void 0&&(F=P.clone(),k[G]=F,L.addEventListener("dispose",T)),P=F}if(P.visible=L.visible,P.wireframe=L.wireframe,A===Vr?P.side=L.shadowSide!==null?L.shadowSide:L.side:P.side=L.shadowSide!==null?L.shadowSide:d[L.side],P.alphaMap=L.alphaMap,P.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,P.map=L.map,P.clipShadows=L.clipShadows,P.clippingPlanes=L.clippingPlanes,P.clipIntersection=L.clipIntersection,P.displacementMap=L.displacementMap,P.displacementScale=L.displacementScale,P.displacementBias=L.displacementBias,P.wireframeLinewidth=L.wireframeLinewidth,P.linewidth=L.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let O=n.properties.get(P);O.light=y}return P}function _(S,L,y,A,P){if(S.visible===!1)return;if(S.layers.test(L.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===Vr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let G=t.update(S),k=S.material;if(Array.isArray(k)){let F=G.groups;for(let Z=0,tt=F.length;Z<tt;Z++){let ht=F[Z],J=k[ht.materialIndex];if(J&&J.visible){let et=E(S,J,A,P);S.onBeforeShadow(n,S,L,y,G,et,ht),n.renderBufferDirect(y,null,G,et,S,ht),S.onAfterShadow(n,S,L,y,G,et,ht)}}}else if(k.visible){let F=E(S,k,A,P);S.onBeforeShadow(n,S,L,y,G,F,null),n.renderBufferDirect(y,null,G,F,S,null),S.onAfterShadow(n,S,L,y,G,F,null)}}let O=S.children;for(let G=0,k=O.length;G<k;G++)_(O[G],L,y,A,P)}function T(S){S.target.removeEventListener("dispose",T);for(let y in c){let A=c[y],P=S.target.uuid;P in A&&(A[P].dispose(),delete A[P])}}}function Qv(n,t){function e(){let U=!1,vt=new Be,at=null,xt=new Be(0,0,0,0);return{setMask:function(j){at!==j&&!U&&(n.colorMask(j,j,j,j),at=j)},setLocked:function(j){U=j},setClear:function(j,q,z,$,_t){_t===!0&&(j*=$,q*=$,z*=$),vt.set(j,q,z,$),xt.equals(vt)===!1&&(n.clearColor(j,q,z,$),xt.copy(vt))},reset:function(){U=!1,at=null,xt.set(-1,0,0,0)}}}function i(){let U=!1,vt=!1,at=null,xt=null,j=null;return{setReversed:function(q){if(vt!==q){let z=t.get("EXT_clip_control");q?z.clipControlEXT(z.LOWER_LEFT_EXT,z.ZERO_TO_ONE_EXT):z.clipControlEXT(z.LOWER_LEFT_EXT,z.NEGATIVE_ONE_TO_ONE_EXT),vt=q;let $=j;j=null,this.setClear($)}},getReversed:function(){return vt},setTest:function(q){q?ct(n.DEPTH_TEST):Rt(n.DEPTH_TEST)},setMask:function(q){at!==q&&!U&&(n.depthMask(q),at=q)},setFunc:function(q){if(vt&&(q=ud[q]),xt!==q){switch(q){case jo:n.depthFunc(n.NEVER);break;case Xo:n.depthFunc(n.ALWAYS);break;case $o:n.depthFunc(n.LESS);break;case Lr:n.depthFunc(n.LEQUAL);break;case qo:n.depthFunc(n.EQUAL);break;case Yo:n.depthFunc(n.GEQUAL);break;case Zo:n.depthFunc(n.GREATER);break;case Jo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=q}},setLocked:function(q){U=q},setClear:function(q){j!==q&&(j=q,vt&&(q=1-q),n.clearDepth(q))},reset:function(){U=!1,at=null,xt=null,j=null,vt=!1}}}function s(){let U=!1,vt=null,at=null,xt=null,j=null,q=null,z=null,$=null,_t=null;return{setTest:function(yt){U||(yt?ct(n.STENCIL_TEST):Rt(n.STENCIL_TEST))},setMask:function(yt){vt!==yt&&!U&&(n.stencilMask(yt),vt=yt)},setFunc:function(yt,Mt,wt){(at!==yt||xt!==Mt||j!==wt)&&(n.stencilFunc(yt,Mt,wt),at=yt,xt=Mt,j=wt)},setOp:function(yt,Mt,wt){(q!==yt||z!==Mt||$!==wt)&&(n.stencilOp(yt,Mt,wt),q=yt,z=Mt,$=wt)},setLocked:function(yt){U=yt},setClear:function(yt){_t!==yt&&(n.clearStencil(yt),_t=yt)},reset:function(){U=!1,vt=null,at=null,xt=null,j=null,q=null,z=null,$=null,_t=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,f={},d={},u={},p=new WeakMap,x=[],w=null,g=!1,m=null,b=null,E=null,_=null,T=null,S=null,L=null,y=new It(0,0,0),A=0,P=!1,D=null,O=null,G=null,k=null,F=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,ht=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(J)[1]),tt=ht>=1):J.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),tt=ht>=2);let et=null,nt={},Ct=n.getParameter(n.SCISSOR_BOX),At=n.getParameter(n.VIEWPORT),Ft=new Be().fromArray(Ct),qt=new Be().fromArray(At);function Xt(U,vt,at,xt){let j=new Uint8Array(4),q=n.createTexture();n.bindTexture(U,q),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let z=0;z<at;z++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,j):n.texImage2D(vt+z,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,j);return q}let it={};it[n.TEXTURE_2D]=Xt(n.TEXTURE_2D,n.TEXTURE_2D,1),it[n.TEXTURE_CUBE_MAP]=Xt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[n.TEXTURE_2D_ARRAY]=Xt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),it[n.TEXTURE_3D]=Xt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(n.DEPTH_TEST),a.setFunc(Lr),Jt(!1),he(Sh),ct(n.CULL_FACE),ee(Xi);function ct(U){f[U]!==!0&&(n.enable(U),f[U]=!0)}function Rt(U){f[U]!==!1&&(n.disable(U),f[U]=!1)}function Ot(U,vt){return u[U]!==vt?(n.bindFramebuffer(U,vt),u[U]=vt,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=vt),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function St(U,vt){let at=x,xt=!1;if(U){at=p.get(vt),at===void 0&&(at=[],p.set(vt,at));let j=U.textures;if(at.length!==j.length||at[0]!==n.COLOR_ATTACHMENT0){for(let q=0,z=j.length;q<z;q++)at[q]=n.COLOR_ATTACHMENT0+q;at.length=j.length,xt=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,xt=!0);xt&&n.drawBuffers(at)}function Ht(U){return w!==U?(n.useProgram(U),w=U,!0):!1}let fe={[Ks]:n.FUNC_ADD,[Df]:n.FUNC_SUBTRACT,[Nf]:n.FUNC_REVERSE_SUBTRACT};fe[Uf]=n.MIN,fe[kf]=n.MAX;let Zt={[Ff]:n.ZERO,[Tl]:n.ONE,[Of]:n.SRC_COLOR,[Va]:n.SRC_ALPHA,[Wf]:n.SRC_ALPHA_SATURATE,[Vf]:n.DST_COLOR,[Bf]:n.DST_ALPHA,[zf]:n.ONE_MINUS_SRC_COLOR,[Th]:n.ONE_MINUS_SRC_ALPHA,[Gf]:n.ONE_MINUS_DST_COLOR,[Hf]:n.ONE_MINUS_DST_ALPHA,[jf]:n.CONSTANT_COLOR,[Xf]:n.ONE_MINUS_CONSTANT_COLOR,[$f]:n.CONSTANT_ALPHA,[qf]:n.ONE_MINUS_CONSTANT_ALPHA};function ee(U,vt,at,xt,j,q,z,$,_t,yt){if(U===Xi){g===!0&&(Rt(n.BLEND),g=!1);return}if(g===!1&&(ct(n.BLEND),g=!0),U!==El){if(U!==m||yt!==P){if((b!==Ks||T!==Ks)&&(n.blendEquation(n.FUNC_ADD),b=Ks,T=Ks),yt)switch(U){case ls:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ls:n.blendFunc(n.ONE,n.ONE);break;case wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ie("WebGLState: Invalid blending: ",U);break}else switch(U){case ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wh:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eh:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",U);break}E=null,_=null,S=null,L=null,y.set(0,0,0),A=0,m=U,P=yt}return}j=j||vt,q=q||at,z=z||xt,(vt!==b||j!==T)&&(n.blendEquationSeparate(fe[vt],fe[j]),b=vt,T=j),(at!==E||xt!==_||q!==S||z!==L)&&(n.blendFuncSeparate(Zt[at],Zt[xt],Zt[q],Zt[z]),E=at,_=xt,S=q,L=z),($.equals(y)===!1||_t!==A)&&(n.blendColor($.r,$.g,$.b,_t),y.copy($),A=_t),m=U,P=!1}function de(U,vt){U.side===ji?Rt(n.CULL_FACE):ct(n.CULL_FACE);let at=U.side===Rn;vt&&(at=!at),Jt(at),U.blending===ls&&U.transparent===!1?ee(Xi):ee(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let xt=U.stencilWrite;o.setTest(xt),xt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Fe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ct(n.SAMPLE_ALPHA_TO_COVERAGE):Rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(U){D!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),D=U)}function he(U){U!==Pf?(ct(n.CULL_FACE),U!==O&&(U===Sh?n.cullFace(n.BACK):U===If?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Rt(n.CULL_FACE),O=U}function Ee(U){U!==G&&(tt&&n.lineWidth(U),G=U)}function Fe(U,vt,at){U?(ct(n.POLYGON_OFFSET_FILL),(k!==vt||F!==at)&&(k=vt,F=at,a.getReversed()&&(vt=-vt),n.polygonOffset(vt,at))):Rt(n.POLYGON_OFFSET_FILL)}function Me(U){U?ct(n.SCISSOR_TEST):Rt(n.SCISSOR_TEST)}function Ce(U){U===void 0&&(U=n.TEXTURE0+Z-1),et!==U&&(n.activeTexture(U),et=U)}function K(U,vt,at){at===void 0&&(et===null?at=n.TEXTURE0+Z-1:at=et);let xt=nt[at];xt===void 0&&(xt={type:void 0,texture:void 0},nt[at]=xt),(xt.type!==U||xt.texture!==vt)&&(et!==at&&(n.activeTexture(at),et=at),n.bindTexture(U,vt||it[U]),xt.type=U,xt.texture=vt)}function Ve(){let U=nt[et];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ce(){try{n.compressedTexImage2D(...arguments)}catch(U){ie("WebGLState:",U)}}function N(){try{n.compressedTexImage3D(...arguments)}catch(U){ie("WebGLState:",U)}}function h(){try{n.texSubImage2D(...arguments)}catch(U){ie("WebGLState:",U)}}function v(){try{n.texSubImage3D(...arguments)}catch(U){ie("WebGLState:",U)}}function M(){try{n.compressedTexSubImage2D(...arguments)}catch(U){ie("WebGLState:",U)}}function I(){try{n.compressedTexSubImage3D(...arguments)}catch(U){ie("WebGLState:",U)}}function W(){try{n.texStorage2D(...arguments)}catch(U){ie("WebGLState:",U)}}function X(){try{n.texStorage3D(...arguments)}catch(U){ie("WebGLState:",U)}}function B(){try{n.texImage2D(...arguments)}catch(U){ie("WebGLState:",U)}}function V(){try{n.texImage3D(...arguments)}catch(U){ie("WebGLState:",U)}}function ot(U){return d[U]!==void 0?d[U]:n.getParameter(U)}function mt(U,vt){d[U]!==vt&&(n.pixelStorei(U,vt),d[U]=vt)}function ft(U){Ft.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Ft.copy(U))}function R(U){qt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),qt.copy(U))}function lt(U,vt){let at=c.get(vt);at===void 0&&(at=new WeakMap,c.set(vt,at));let xt=at.get(U);xt===void 0&&(xt=n.getUniformBlockIndex(vt,U.name),at.set(U,xt))}function dt(U,vt){let xt=c.get(vt).get(U);l.get(vt)!==xt&&(n.uniformBlockBinding(vt,xt,U.__bindingPointIndex),l.set(vt,xt))}function Pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},et=null,nt={},u={},p=new WeakMap,x=[],w=null,g=!1,m=null,b=null,E=null,_=null,T=null,S=null,L=null,y=new It(0,0,0),A=0,P=!1,D=null,O=null,G=null,k=null,F=null,Ft.set(0,0,n.canvas.width,n.canvas.height),qt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Rt,bindFramebuffer:Ot,drawBuffers:St,useProgram:Ht,setBlending:ee,setMaterial:de,setFlipSided:Jt,setCullFace:he,setLineWidth:Ee,setPolygonOffset:Fe,setScissorTest:Me,activeTexture:Ce,bindTexture:K,unbindTexture:Ve,compressedTexImage2D:ce,compressedTexImage3D:N,texImage2D:B,texImage3D:V,pixelStorei:mt,getParameter:ot,updateUBOMapping:lt,uniformBlockBinding:dt,texStorage2D:W,texStorage3D:X,texSubImage2D:h,texSubImage3D:v,compressedTexSubImage2D:M,compressedTexSubImage3D:I,scissor:ft,viewport:R,reset:Pt}}function t_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,f=new WeakMap,d=new Set,u,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(N,h){return x?new OffscreenCanvas(N,h):_a("canvas")}function g(N,h,v){let M=1,I=ce(N);if((I.width>v||I.height>v)&&(M=v/Math.max(I.width,I.height)),M<1)if(typeof HTMLImageElement!="undefined"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&N instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&N instanceof ImageBitmap||typeof VideoFrame!="undefined"&&N instanceof VideoFrame){let W=Math.floor(M*I.width),X=Math.floor(M*I.height);u===void 0&&(u=w(W,X));let B=h?w(W,X):u;return B.width=W,B.height=X,B.getContext("2d").drawImage(N,0,0,W,X),Qt("WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+W+"x"+X+")."),B}else return"data"in N&&Qt("WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),N;return N}function m(N){return N.generateMipmaps}function b(N){n.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(N,h,v,M,I,W=!1){if(N!==null){if(n[N]!==void 0)return n[N];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let X;M&&(X=t.get("EXT_texture_norm16"),X||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let B=h;if(h===n.RED&&(v===n.FLOAT&&(B=n.R32F),v===n.HALF_FLOAT&&(B=n.R16F),v===n.UNSIGNED_BYTE&&(B=n.R8),v===n.UNSIGNED_SHORT&&X&&(B=X.R16_EXT),v===n.SHORT&&X&&(B=X.R16_SNORM_EXT)),h===n.RED_INTEGER&&(v===n.UNSIGNED_BYTE&&(B=n.R8UI),v===n.UNSIGNED_SHORT&&(B=n.R16UI),v===n.UNSIGNED_INT&&(B=n.R32UI),v===n.BYTE&&(B=n.R8I),v===n.SHORT&&(B=n.R16I),v===n.INT&&(B=n.R32I)),h===n.RG&&(v===n.FLOAT&&(B=n.RG32F),v===n.HALF_FLOAT&&(B=n.RG16F),v===n.UNSIGNED_BYTE&&(B=n.RG8),v===n.UNSIGNED_SHORT&&X&&(B=X.RG16_EXT),v===n.SHORT&&X&&(B=X.RG16_SNORM_EXT)),h===n.RG_INTEGER&&(v===n.UNSIGNED_BYTE&&(B=n.RG8UI),v===n.UNSIGNED_SHORT&&(B=n.RG16UI),v===n.UNSIGNED_INT&&(B=n.RG32UI),v===n.BYTE&&(B=n.RG8I),v===n.SHORT&&(B=n.RG16I),v===n.INT&&(B=n.RG32I)),h===n.RGB_INTEGER&&(v===n.UNSIGNED_BYTE&&(B=n.RGB8UI),v===n.UNSIGNED_SHORT&&(B=n.RGB16UI),v===n.UNSIGNED_INT&&(B=n.RGB32UI),v===n.BYTE&&(B=n.RGB8I),v===n.SHORT&&(B=n.RGB16I),v===n.INT&&(B=n.RGB32I)),h===n.RGBA_INTEGER&&(v===n.UNSIGNED_BYTE&&(B=n.RGBA8UI),v===n.UNSIGNED_SHORT&&(B=n.RGBA16UI),v===n.UNSIGNED_INT&&(B=n.RGBA32UI),v===n.BYTE&&(B=n.RGBA8I),v===n.SHORT&&(B=n.RGBA16I),v===n.INT&&(B=n.RGBA32I)),h===n.RGB&&(v===n.UNSIGNED_SHORT&&X&&(B=X.RGB16_EXT),v===n.SHORT&&X&&(B=X.RGB16_SNORM_EXT),v===n.UNSIGNED_INT_5_9_9_9_REV&&(B=n.RGB9_E5),v===n.UNSIGNED_INT_10F_11F_11F_REV&&(B=n.R11F_G11F_B10F)),h===n.RGBA){let V=W?va:Te.getTransfer(I);v===n.FLOAT&&(B=n.RGBA32F),v===n.HALF_FLOAT&&(B=n.RGBA16F),v===n.UNSIGNED_BYTE&&(B=V===ze?n.SRGB8_ALPHA8:n.RGBA8),v===n.UNSIGNED_SHORT&&X&&(B=X.RGBA16_EXT),v===n.SHORT&&X&&(B=X.RGBA16_SNORM_EXT),v===n.UNSIGNED_SHORT_4_4_4_4&&(B=n.RGBA4),v===n.UNSIGNED_SHORT_5_5_5_1&&(B=n.RGB5_A1)}return(B===n.R16F||B===n.R32F||B===n.RG16F||B===n.RG32F||B===n.RGBA16F||B===n.RGBA32F)&&t.get("EXT_color_buffer_float"),B}function T(N,h){let v;return N?h===null||h===Ei||h===Wr?v=n.DEPTH24_STENCIL8:h===si?v=n.DEPTH32F_STENCIL8:h===Gr&&(v=n.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===Ei||h===Wr?v=n.DEPTH_COMPONENT24:h===si?v=n.DEPTH_COMPONENT32F:h===Gr&&(v=n.DEPTH_COMPONENT16),v}function S(N,h){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==Sn&&N.minFilter!==on?Math.log2(Math.max(h.width,h.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?h.mipmaps.length:1}function L(N){let h=N.target;h.removeEventListener("dispose",L),A(h),h.isVideoTexture&&f.delete(h),h.isHTMLTexture&&d.delete(h)}function y(N){let h=N.target;h.removeEventListener("dispose",y),D(h)}function A(N){let h=i.get(N);if(h.__webglInit===void 0)return;let v=N.source,M=p.get(v);if(M){let I=M[h.__cacheKey];I.usedTimes--,I.usedTimes===0&&P(N),Object.keys(M).length===0&&p.delete(v)}i.remove(N)}function P(N){let h=i.get(N);n.deleteTexture(h.__webglTexture);let v=N.source,M=p.get(v);delete M[h.__cacheKey],a.memory.textures--}function D(N){let h=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let M=0;M<6;M++){if(Array.isArray(h.__webglFramebuffer[M]))for(let I=0;I<h.__webglFramebuffer[M].length;I++)n.deleteFramebuffer(h.__webglFramebuffer[M][I]);else n.deleteFramebuffer(h.__webglFramebuffer[M]);h.__webglDepthbuffer&&n.deleteRenderbuffer(h.__webglDepthbuffer[M])}else{if(Array.isArray(h.__webglFramebuffer))for(let M=0;M<h.__webglFramebuffer.length;M++)n.deleteFramebuffer(h.__webglFramebuffer[M]);else n.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&n.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&n.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let M=0;M<h.__webglColorRenderbuffer.length;M++)h.__webglColorRenderbuffer[M]&&n.deleteRenderbuffer(h.__webglColorRenderbuffer[M]);h.__webglDepthRenderbuffer&&n.deleteRenderbuffer(h.__webglDepthRenderbuffer)}let v=N.textures;for(let M=0,I=v.length;M<I;M++){let W=i.get(v[M]);W.__webglTexture&&(n.deleteTexture(W.__webglTexture),a.memory.textures--),i.remove(v[M])}i.remove(N)}let O=0;function G(){O=0}function k(){return O}function F(N){O=N}function Z(){let N=O;return N>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,N}function tt(N){let h=[];return h.push(N.wrapS),h.push(N.wrapT),h.push(N.wrapR||0),h.push(N.magFilter),h.push(N.minFilter),h.push(N.anisotropy),h.push(N.internalFormat),h.push(N.format),h.push(N.type),h.push(N.generateMipmaps),h.push(N.premultiplyAlpha),h.push(N.flipY),h.push(N.unpackAlignment),h.push(N.colorSpace),h.join()}function ht(N,h){let v=i.get(N);if(N.isVideoTexture&&K(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&v.__version!==N.version){let M=N.image;if(M===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(M.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(v,N,h);return}}else N.isExternalTexture&&(v.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,v.__webglTexture,n.TEXTURE0+h)}function J(N,h){let v=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&v.__version!==N.version){Rt(v,N,h);return}else N.isExternalTexture&&(v.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,v.__webglTexture,n.TEXTURE0+h)}function et(N,h){let v=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&v.__version!==N.version){Rt(v,N,h);return}e.bindTexture(n.TEXTURE_3D,v.__webglTexture,n.TEXTURE0+h)}function nt(N,h){let v=i.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&v.__version!==N.version){Ot(v,N,h);return}e.bindTexture(n.TEXTURE_CUBE_MAP,v.__webglTexture,n.TEXTURE0+h)}let Ct={[_i]:n.REPEAT,[Oi]:n.CLAMP_TO_EDGE,[Ko]:n.MIRRORED_REPEAT},At={[Sn]:n.NEAREST,[Jf]:n.NEAREST_MIPMAP_NEAREST,[ja]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[Pl]:n.LINEAR_MIPMAP_NEAREST,[$i]:n.LINEAR_MIPMAP_LINEAR},Ft={[ed]:n.NEVER,[ad]:n.ALWAYS,[nd]:n.LESS,[mc]:n.LEQUAL,[id]:n.EQUAL,[gc]:n.GEQUAL,[sd]:n.GREATER,[rd]:n.NOTEQUAL};function qt(N,h){if(h.type===si&&t.has("OES_texture_float_linear")===!1&&(h.magFilter===on||h.magFilter===Pl||h.magFilter===ja||h.magFilter===$i||h.minFilter===on||h.minFilter===Pl||h.minFilter===ja||h.minFilter===$i)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,Ct[h.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Ct[h.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Ct[h.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,At[h.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,At[h.minFilter]),h.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Ft[h.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===Sn||h.minFilter!==ja&&h.minFilter!==$i||h.type===si&&t.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||i.get(h).__currentAnisotropy){let v=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,v.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,s.getMaxAnisotropy())),i.get(h).__currentAnisotropy=h.anisotropy}}}function Xt(N,h){let v=!1;N.__webglInit===void 0&&(N.__webglInit=!0,h.addEventListener("dispose",L));let M=h.source,I=p.get(M);I===void 0&&(I={},p.set(M,I));let W=tt(h);if(W!==N.__cacheKey){I[W]===void 0&&(I[W]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,v=!0),I[W].usedTimes++;let X=I[N.__cacheKey];X!==void 0&&(I[N.__cacheKey].usedTimes--,X.usedTimes===0&&P(h)),N.__cacheKey=W,N.__webglTexture=I[W].texture}return v}function it(N,h,v){return Math.floor(Math.floor(N/v)/h)}function ct(N,h,v,M){let W=N.updateRanges;if(W.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,h.width,h.height,v,M,h.data);else{W.sort((mt,ft)=>mt.start-ft.start);let X=0;for(let mt=1;mt<W.length;mt++){let ft=W[X],R=W[mt],lt=ft.start+ft.count,dt=it(R.start,h.width,4),Pt=it(ft.start,h.width,4);R.start<=lt+1&&dt===Pt&&it(R.start+R.count-1,h.width,4)===dt?ft.count=Math.max(ft.count,R.start+R.count-ft.start):(++X,W[X]=R)}W.length=X+1;let B=e.getParameter(n.UNPACK_ROW_LENGTH),V=e.getParameter(n.UNPACK_SKIP_PIXELS),ot=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,h.width);for(let mt=0,ft=W.length;mt<ft;mt++){let R=W[mt],lt=Math.floor(R.start/4),dt=Math.ceil(R.count/4),Pt=lt%h.width,U=Math.floor(lt/h.width),vt=dt,at=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,Pt,U,vt,at,v,M,h.data)}N.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,B),e.pixelStorei(n.UNPACK_SKIP_PIXELS,V),e.pixelStorei(n.UNPACK_SKIP_ROWS,ot)}}function Rt(N,h,v){let M=n.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(M=n.TEXTURE_2D_ARRAY),h.isData3DTexture&&(M=n.TEXTURE_3D);let I=Xt(N,h),W=h.source;e.bindTexture(M,N.__webglTexture,n.TEXTURE0+v);let X=i.get(W);if(W.version!==X.__version||I===!0){if(e.activeTexture(n.TEXTURE0+v),(typeof ImageBitmap!="undefined"&&h.image instanceof ImageBitmap)===!1){let at=Te.getPrimaries(Te.workingColorSpace),xt=h.colorSpace===cs?null:Te.getPrimaries(h.colorSpace),j=h.colorSpace===cs||at===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,h.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j)}e.pixelStorei(n.UNPACK_ALIGNMENT,h.unpackAlignment);let V=g(h.image,!1,s.maxTextureSize);V=Ve(h,V);let ot=r.convert(h.format,h.colorSpace),mt=r.convert(h.type),ft=_(h.internalFormat,ot,mt,h.normalized,h.colorSpace,h.isVideoTexture);qt(M,h);let R,lt=h.mipmaps,dt=h.isVideoTexture!==!0,Pt=X.__version===void 0||I===!0,U=W.dataReady,vt=S(h,V);if(h.isDepthTexture)ft=T(h.format===Ns,h.type),Pt&&(dt?e.texStorage2D(n.TEXTURE_2D,1,ft,V.width,V.height):e.texImage2D(n.TEXTURE_2D,0,ft,V.width,V.height,0,ot,mt,null));else if(h.isDataTexture)if(lt.length>0){dt&&Pt&&e.texStorage2D(n.TEXTURE_2D,vt,ft,lt[0].width,lt[0].height);for(let at=0,xt=lt.length;at<xt;at++)R=lt[at],dt?U&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,R.width,R.height,ot,mt,R.data):e.texImage2D(n.TEXTURE_2D,at,ft,R.width,R.height,0,ot,mt,R.data);h.generateMipmaps=!1}else dt?(Pt&&e.texStorage2D(n.TEXTURE_2D,vt,ft,V.width,V.height),U&&ct(h,V,ot,mt)):e.texImage2D(n.TEXTURE_2D,0,ft,V.width,V.height,0,ot,mt,V.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){dt&&Pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,ft,lt[0].width,lt[0].height,V.depth);for(let at=0,xt=lt.length;at<xt;at++)if(R=lt[at],h.format!==Gn)if(ot!==null)if(dt){if(U)if(h.layerUpdates.size>0){let j=qh(R.width,R.height,h.format,h.type);for(let q of h.layerUpdates){let z=R.data.subarray(q*j/R.data.BYTES_PER_ELEMENT,(q+1)*j/R.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,q,R.width,R.height,1,ot,z)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,R.width,R.height,V.depth,ot,R.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,ft,R.width,R.height,V.depth,0,R.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,R.width,R.height,V.depth,ot,mt,R.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,ft,R.width,R.height,V.depth,0,ot,mt,R.data);h.layerUpdates.size>0&&h.clearLayerUpdates()}else{dt&&Pt&&e.texStorage2D(n.TEXTURE_2D,vt,ft,lt[0].width,lt[0].height);for(let at=0,xt=lt.length;at<xt;at++)R=lt[at],h.format!==Gn?ot!==null?dt?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,R.width,R.height,ot,R.data):e.compressedTexImage2D(n.TEXTURE_2D,at,ft,R.width,R.height,0,R.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?U&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,R.width,R.height,ot,mt,R.data):e.texImage2D(n.TEXTURE_2D,at,ft,R.width,R.height,0,ot,mt,R.data)}else if(h.isDataArrayTexture)if(dt){if(Pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,ft,V.width,V.height,V.depth),U)if(h.layerUpdates.size>0){let at=qh(V.width,V.height,h.format,h.type);for(let xt of h.layerUpdates){let j=V.data.subarray(xt*at/V.data.BYTES_PER_ELEMENT,(xt+1)*at/V.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,xt,V.width,V.height,1,ot,mt,j)}h.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,ot,mt,V.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ft,V.width,V.height,V.depth,0,ot,mt,V.data);else if(h.isData3DTexture)dt?(Pt&&e.texStorage3D(n.TEXTURE_3D,vt,ft,V.width,V.height,V.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,ot,mt,V.data)):e.texImage3D(n.TEXTURE_3D,0,ft,V.width,V.height,V.depth,0,ot,mt,V.data);else if(h.isFramebufferTexture){if(Pt)if(dt)e.texStorage2D(n.TEXTURE_2D,vt,ft,V.width,V.height);else{let at=V.width,xt=V.height;for(let j=0;j<vt;j++)e.texImage2D(n.TEXTURE_2D,j,ft,at,xt,0,ot,mt,null),at>>=1,xt>>=1}}else if(h.isHTMLTexture){if("texElementImage2D"in n){let at=n.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),V.parentNode!==at){at.appendChild(V),d.add(h),at.onpaint=xt=>{let j=xt.changedElements;for(let q of d)j.includes(q.image)&&(q.needsUpdate=!0)},at.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,V);else{let j=n.RGBA,q=n.RGBA,z=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,j,q,z,V)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(lt.length>0){if(dt&&Pt){let at=ce(lt[0]);e.texStorage2D(n.TEXTURE_2D,vt,ft,at.width,at.height)}for(let at=0,xt=lt.length;at<xt;at++)R=lt[at],dt?U&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,ot,mt,R):e.texImage2D(n.TEXTURE_2D,at,ft,ot,mt,R);h.generateMipmaps=!1}else if(dt){if(Pt){let at=ce(V);e.texStorage2D(n.TEXTURE_2D,vt,ft,at.width,at.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot,mt,V)}else e.texImage2D(n.TEXTURE_2D,0,ft,ot,mt,V);m(h)&&b(M),X.__version=W.version,h.onUpdate&&h.onUpdate(h)}N.__version=h.version}function Ot(N,h,v){if(h.image.length!==6)return;let M=Xt(N,h),I=h.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+v);let W=i.get(I);if(I.version!==W.__version||M===!0){e.activeTexture(n.TEXTURE0+v);let X=Te.getPrimaries(Te.workingColorSpace),B=h.colorSpace===cs?null:Te.getPrimaries(h.colorSpace),V=h.colorSpace===cs||X===B?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,h.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,h.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let ot=h.isCompressedTexture||h.image[0].isCompressedTexture,mt=h.image[0]&&h.image[0].isDataTexture,ft=[];for(let q=0;q<6;q++)!ot&&!mt?ft[q]=g(h.image[q],!0,s.maxCubemapSize):ft[q]=mt?h.image[q].image:h.image[q],ft[q]=Ve(h,ft[q]);let R=ft[0],lt=r.convert(h.format,h.colorSpace),dt=r.convert(h.type),Pt=_(h.internalFormat,lt,dt,h.normalized,h.colorSpace),U=h.isVideoTexture!==!0,vt=W.__version===void 0||M===!0,at=I.dataReady,xt=S(h,R);qt(n.TEXTURE_CUBE_MAP,h);let j;if(ot){U&&vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,Pt,R.width,R.height);for(let q=0;q<6;q++){j=ft[q].mipmaps;for(let z=0;z<j.length;z++){let $=j[z];h.format!==Gn?lt!==null?U?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,z,0,0,$.width,$.height,lt,$.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,z,Pt,$.width,$.height,0,$.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,z,0,0,$.width,$.height,lt,dt,$.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,z,Pt,$.width,$.height,0,lt,dt,$.data)}}}else{if(j=h.mipmaps,U&&vt){j.length>0&&xt++;let q=ce(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,Pt,q.width,q.height)}for(let q=0;q<6;q++)if(mt){U?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,ft[q].width,ft[q].height,lt,dt,ft[q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Pt,ft[q].width,ft[q].height,0,lt,dt,ft[q].data);for(let z=0;z<j.length;z++){let _t=j[z].image[q].image;U?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,z+1,0,0,_t.width,_t.height,lt,dt,_t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,z+1,Pt,_t.width,_t.height,0,lt,dt,_t.data)}}else{U?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,lt,dt,ft[q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Pt,lt,dt,ft[q]);for(let z=0;z<j.length;z++){let $=j[z];U?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,z+1,0,0,lt,dt,$.image[q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,z+1,Pt,lt,dt,$.image[q])}}}m(h)&&b(n.TEXTURE_CUBE_MAP),W.__version=I.version,h.onUpdate&&h.onUpdate(h)}N.__version=h.version}function St(N,h,v,M,I,W){let X=r.convert(v.format,v.colorSpace),B=r.convert(v.type),V=_(v.internalFormat,X,B,v.normalized,v.colorSpace),ot=i.get(h),mt=i.get(v);if(mt.__renderTarget=h,!ot.__hasExternalTextures){let ft=Math.max(1,h.width>>W),R=Math.max(1,h.height>>W);I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?e.texImage3D(I,W,V,ft,R,h.depth,0,X,B,null):e.texImage2D(I,W,V,ft,R,0,X,B,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),Ce(h)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,M,I,mt.__webglTexture,0,Me(h)):(I===n.TEXTURE_2D||I>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&I<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,M,I,mt.__webglTexture,W),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(N,h,v){if(n.bindRenderbuffer(n.RENDERBUFFER,N),h.depthBuffer){let M=h.depthTexture,I=M&&M.isDepthTexture?M.type:null,W=T(h.stencilBuffer,I),X=h.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ce(h)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me(h),W,h.width,h.height):v?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me(h),W,h.width,h.height):n.renderbufferStorage(n.RENDERBUFFER,W,h.width,h.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,N)}else{let M=h.textures;for(let I=0;I<M.length;I++){let W=M[I],X=r.convert(W.format,W.colorSpace),B=r.convert(W.type),V=_(W.internalFormat,X,B,W.normalized,W.colorSpace);Ce(h)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me(h),V,h.width,h.height):v?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me(h),V,h.width,h.height):n.renderbufferStorage(n.RENDERBUFFER,V,h.width,h.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fe(N,h,v){let M=h.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let I=i.get(h.depthTexture);if(I.__renderTarget=h,(!I.__webglTexture||h.depthTexture.image.width!==h.width||h.depthTexture.image.height!==h.height)&&(h.depthTexture.image.width=h.width,h.depthTexture.image.height=h.height,h.depthTexture.needsUpdate=!0),M){if(I.__webglInit===void 0&&(I.__webglInit=!0,h.depthTexture.addEventListener("dispose",L)),I.__webglTexture===void 0){I.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture),qt(n.TEXTURE_CUBE_MAP,h.depthTexture);let ot=r.convert(h.depthTexture.format),mt=r.convert(h.depthTexture.type),ft;h.depthTexture.format===Bi?ft=n.DEPTH_COMPONENT24:h.depthTexture.format===Ns&&(ft=n.DEPTH24_STENCIL8);for(let R=0;R<6;R++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+R,0,ft,h.width,h.height,0,ot,mt,null)}}else ht(h.depthTexture,0);let W=I.__webglTexture,X=Me(h),B=M?n.TEXTURE_CUBE_MAP_POSITIVE_X+v:n.TEXTURE_2D,V=h.depthTexture.format===Ns?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(h.depthTexture.format===Bi)Ce(h)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,B,W,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,V,B,W,0);else if(h.depthTexture.format===Ns)Ce(h)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,B,W,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,V,B,W,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(N){let h=i.get(N),v=N.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==N.depthTexture){let M=N.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),M){let I=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,M.removeEventListener("dispose",I)};M.addEventListener("dispose",I),h.__depthDisposeCallback=I}h.__boundDepthTexture=M}if(N.depthTexture&&!h.__autoAllocateDepthBuffer)if(v)for(let M=0;M<6;M++)fe(h.__webglFramebuffer[M],N,M);else{let M=N.texture.mipmaps;M&&M.length>0?fe(h.__webglFramebuffer[0],N,0):fe(h.__webglFramebuffer,N,0)}else if(v){h.__webglDepthbuffer=[];for(let M=0;M<6;M++)if(e.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer[M]),h.__webglDepthbuffer[M]===void 0)h.__webglDepthbuffer[M]=n.createRenderbuffer(),Ht(h.__webglDepthbuffer[M],N,!1);else{let I=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=h.__webglDepthbuffer[M];n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,I,n.RENDERBUFFER,W)}}else{let M=N.texture.mipmaps;if(M&&M.length>0?e.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=n.createRenderbuffer(),Ht(h.__webglDepthbuffer,N,!1);else{let I=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=h.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,I,n.RENDERBUFFER,W)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(N,h,v){let M=i.get(N);h!==void 0&&St(M.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),v!==void 0&&Zt(N)}function de(N){let h=N.texture,v=i.get(N),M=i.get(h);N.addEventListener("dispose",y);let I=N.textures,W=N.isWebGLCubeRenderTarget===!0,X=I.length>1;if(X||(M.__webglTexture===void 0&&(M.__webglTexture=n.createTexture()),M.__version=h.version,a.memory.textures++),W){v.__webglFramebuffer=[];for(let B=0;B<6;B++)if(h.mipmaps&&h.mipmaps.length>0){v.__webglFramebuffer[B]=[];for(let V=0;V<h.mipmaps.length;V++)v.__webglFramebuffer[B][V]=n.createFramebuffer()}else v.__webglFramebuffer[B]=n.createFramebuffer()}else{if(h.mipmaps&&h.mipmaps.length>0){v.__webglFramebuffer=[];for(let B=0;B<h.mipmaps.length;B++)v.__webglFramebuffer[B]=n.createFramebuffer()}else v.__webglFramebuffer=n.createFramebuffer();if(X)for(let B=0,V=I.length;B<V;B++){let ot=i.get(I[B]);ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&Ce(N)===!1){v.__webglMultisampledFramebuffer=n.createFramebuffer(),v.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,v.__webglMultisampledFramebuffer);for(let B=0;B<I.length;B++){let V=I[B];v.__webglColorRenderbuffer[B]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,v.__webglColorRenderbuffer[B]);let ot=r.convert(V.format,V.colorSpace),mt=r.convert(V.type),ft=_(V.internalFormat,ot,mt,V.normalized,V.colorSpace,N.isXRRenderTarget===!0),R=Me(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,R,ft,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.RENDERBUFFER,v.__webglColorRenderbuffer[B])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(v.__webglDepthRenderbuffer=n.createRenderbuffer(),Ht(v.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(W){e.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture),qt(n.TEXTURE_CUBE_MAP,h);for(let B=0;B<6;B++)if(h.mipmaps&&h.mipmaps.length>0)for(let V=0;V<h.mipmaps.length;V++)St(v.__webglFramebuffer[B][V],N,h,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+B,V);else St(v.__webglFramebuffer[B],N,h,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);m(h)&&b(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(X){for(let B=0,V=I.length;B<V;B++){let ot=I[B],mt=i.get(ot),ft=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ft=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,mt.__webglTexture),qt(ft,ot),St(v.__webglFramebuffer,N,ot,n.COLOR_ATTACHMENT0+B,ft,0),m(ot)&&b(ft)}e.unbindTexture()}else{let B=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(B=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(B,M.__webglTexture),qt(B,h),h.mipmaps&&h.mipmaps.length>0)for(let V=0;V<h.mipmaps.length;V++)St(v.__webglFramebuffer[V],N,h,n.COLOR_ATTACHMENT0,B,V);else St(v.__webglFramebuffer,N,h,n.COLOR_ATTACHMENT0,B,0);m(h)&&b(B),e.unbindTexture()}N.depthBuffer&&Zt(N)}function Jt(N){let h=N.textures;for(let v=0,M=h.length;v<M;v++){let I=h[v];if(m(I)){let W=E(N),X=i.get(I).__webglTexture;e.bindTexture(W,X),b(W),e.unbindTexture()}}}let he=[],Ee=[];function Fe(N){if(N.samples>0){if(Ce(N)===!1){let h=N.textures,v=N.width,M=N.height,I=n.COLOR_BUFFER_BIT,W=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=i.get(N),B=h.length>1;if(B)for(let ot=0;ot<h.length;ot++)e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,X.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,X.__webglMultisampledFramebuffer);let V=N.texture.mipmaps;V&&V.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,X.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,X.__webglFramebuffer);for(let ot=0;ot<h.length;ot++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(I|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(I|=n.STENCIL_BUFFER_BIT)),B){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,X.__webglColorRenderbuffer[ot]);let mt=i.get(h[ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,mt,0)}n.blitFramebuffer(0,0,v,M,0,0,v,M,I,n.NEAREST),l===!0&&(he.length=0,Ee.length=0,he.push(n.COLOR_ATTACHMENT0+ot),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&(he.push(W),Ee.push(W),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ee)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),B)for(let ot=0;ot<h.length;ot++){e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,X.__webglColorRenderbuffer[ot]);let mt=i.get(h[ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,X.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,mt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,X.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let h=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[h])}}}function Me(N){return Math.min(s.maxSamples,N.samples)}function Ce(N){let h=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function K(N){let h=a.render.frame;f.get(N)!==h&&(f.set(N,h),N.update())}function Ve(N,h){let v=N.colorSpace,M=N.format,I=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||v!==xa&&v!==cs&&(Te.getTransfer(v)===ze?(M!==Gn||I!==Vn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",v)),h}function ce(N){return typeof HTMLImageElement!="undefined"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame!="undefined"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=G,this.getTextureUnits=k,this.setTextureUnits=F,this.setTexture2D=ht,this.setTexture2DArray=J,this.setTexture3D=et,this.setTextureCube=nt,this.rebindTextures=ee,this.setupRenderTarget=de,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Ce,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function e_(n,t){function e(i,s=cs){let r,a=Te.getTransfer(s);if(i===Vn)return n.UNSIGNED_BYTE;if(i===Ll)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Dl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nh)return n.BYTE;if(i===Uh)return n.SHORT;if(i===Gr)return n.UNSIGNED_SHORT;if(i===Il)return n.INT;if(i===Ei)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===Bn)return n.HALF_FLOAT;if(i===Oh)return n.ALPHA;if(i===zh)return n.RGB;if(i===Gn)return n.RGBA;if(i===Bi)return n.DEPTH_COMPONENT;if(i===Ns)return n.DEPTH_STENCIL;if(i===Nl)return n.RED;if(i===Ul)return n.RED_INTEGER;if(i===Us)return n.RG;if(i===kl)return n.RG_INTEGER;if(i===Fl)return n.RGBA_INTEGER;if(i===Xa||i===$a||i===qa||i===Ya)if(a===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ol||i===zl||i===Bl||i===Hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vl||i===Gl||i===Wl||i===jl||i===Xl||i===Za||i===$l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Vl||i===Gl)return a===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===jl)return r.COMPRESSED_R11_EAC;if(i===Xl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Za)return r.COMPRESSED_RG11_EAC;if(i===$l)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ql||i===Yl||i===Zl||i===Jl||i===Kl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===ac||i===oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ql)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ql)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ec)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ic)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ac)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lc||i===cc||i===hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===lc)return a===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uc||i===fc||i===Ja||i===dc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Wr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var n_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i_=`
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

}`,du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new rn({vertexShader:n_,fragmentShader:i_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new Na(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pu=class extends yi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,u=null,p=null,x=null,w=typeof XRWebGLBinding!="undefined",g=new du,m={},b=e.getContextAttributes(),E=null,_=null,T=[],S=[],L=new Ut,y=null,A=null,P=new Mn;P.viewport=new Be;let D=new Mn;D.viewport=new Be;let O=[P,D],G=new Sl,k=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let ct=T[it];return ct===void 0&&(ct=new Or,T[it]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(it){let ct=T[it];return ct===void 0&&(ct=new Or,T[it]=ct),ct.getGripSpace()},this.getHand=function(it){let ct=T[it];return ct===void 0&&(ct=new Or,T[it]=ct),ct.getHandSpace()};function Z(it){let ct=S.indexOf(it.inputSource);if(ct===-1)return;let Rt=T[ct];Rt!==void 0&&(Rt.update(it.inputSource,it.frame,c||a),Rt.dispatchEvent({type:it.type,data:it.inputSource}))}function tt(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",ht);for(let it=0;it<T.length;it++){let ct=S[it];ct!==null&&(S[it]=null,T[it].disconnect(ct))}k=null,F=null,g.reset();for(let it in m)delete m[it];if(t.setRenderTarget(E),p=null,u=null,d=null,s=null,_=null,Xt.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(L.width,L.height,!1),A!==null){let it=A.camera;it.fov=A.fov,it.zoom=A.zoom,it.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,i.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){o=it,i.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&w&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",ht),b.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(L),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Ot=null,St=null;b.depth&&(St=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=b.stencil?Ns:Bi,Ot=b.stencil?Wr:Ei);let Ht={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ht),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new En(u.textureWidth,u.textureHeight,{format:Gn,type:Vn,depthTexture:new Ss(u.textureWidth,u.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Rt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new En(p.framebufferWidth,p.framebufferHeight,{format:Gn,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Xt.setContext(s),Xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ht(it){for(let ct=0;ct<it.removed.length;ct++){let Rt=it.removed[ct],Ot=S.indexOf(Rt);Ot>=0&&(S[Ot]=null,T[Ot].disconnect(Rt))}for(let ct=0;ct<it.added.length;ct++){let Rt=it.added[ct],Ot=S.indexOf(Rt);if(Ot===-1){for(let Ht=0;Ht<T.length;Ht++)if(Ht>=S.length){S.push(Rt),Ot=Ht;break}else if(S[Ht]===null){S[Ht]=Rt,Ot=Ht;break}if(Ot===-1)break}let St=T[Ot];St&&St.connect(Rt)}}let J=new H,et=new H;function nt(it,ct,Rt){J.setFromMatrixPosition(ct.matrixWorld),et.setFromMatrixPosition(Rt.matrixWorld);let Ot=J.distanceTo(et),St=ct.projectionMatrix.elements,Ht=Rt.projectionMatrix.elements,fe=St[14]/(St[10]-1),Zt=St[14]/(St[10]+1),ee=(St[9]+1)/St[5],de=(St[9]-1)/St[5],Jt=(St[8]-1)/St[0],he=(Ht[8]+1)/Ht[0],Ee=fe*Jt,Fe=fe*he,Me=Ot/(-Jt+he),Ce=Me*-Jt;if(ct.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(Ce),it.translateZ(Me),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),St[10]===-1)it.projectionMatrix.copy(ct.projectionMatrix),it.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let K=fe+Me,Ve=Zt+Me,ce=Ee-Ce,N=Fe+(Ot-Ce),h=ee*Zt/Ve*K,v=de*Zt/Ve*K;it.projectionMatrix.makePerspective(ce,N,h,v,K,Ve),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function Ct(it,ct){ct===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(ct.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let ct=it.near,Rt=it.far;g.texture!==null&&(g.depthNear>0&&(ct=g.depthNear),g.depthFar>0&&(Rt=g.depthFar)),G.near=D.near=P.near=ct,G.far=D.far=P.far=Rt,(k!==G.near||F!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),k=G.near,F=G.far),G.layers.mask=it.layers.mask|6,P.layers.mask=G.layers.mask&-5,D.layers.mask=G.layers.mask&-3;let Ot=it.parent,St=G.cameras;Ct(G,Ot);for(let Ht=0;Ht<St.length;Ht++)Ct(St[Ht],Ot);St.length===2?nt(G,P,D):G.projectionMatrix.copy(P.projectionMatrix),A===null&&it.isPerspectiveCamera&&(A={camera:it,fov:it.fov,zoom:it.zoom}),At(it,G,Ot)};function At(it,ct,Rt){Rt===null?it.matrix.copy(ct.matrixWorld):(it.matrix.copy(Rt.matrixWorld),it.matrix.invert(),it.matrix.multiply(ct.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(ct.projectionMatrix),it.projectionMatrixInverse.copy(ct.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Ur*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(it){l=it,u!==null&&(u.fixedFoveation=it),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=it)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(G)},this.getCameraTexture=function(it){return m[it]};let Ft=null;function qt(it,ct){if(f=ct.getViewerPose(c||a),x=ct,f!==null){let Rt=f.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Ot=!1;Rt.length!==G.cameras.length&&(G.cameras.length=0,Ot=!0);for(let Zt=0;Zt<Rt.length;Zt++){let ee=Rt[Zt],de=null;if(p!==null)de=p.getViewport(ee);else{let he=d.getViewSubImage(u,ee);de=he.viewport,Zt===0&&(t.setRenderTargetTextures(_,he.colorTexture,he.depthStencilTexture),t.setRenderTarget(_))}let Jt=O[Zt];Jt===void 0&&(Jt=new Mn,Jt.layers.enable(Zt),Jt.viewport=new Be,O[Zt]=Jt),Jt.matrix.fromArray(ee.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(ee.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(de.x,de.y,de.width,de.height),Zt===0&&(G.matrix.copy(Jt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Ot===!0&&G.cameras.push(Jt)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){d=i.getBinding();let Zt=d.getDepthInformation(Rt[0]);Zt&&Zt.isValid&&Zt.texture&&g.init(Zt,s.renderState)}if(St&&St.includes("camera-access")&&w){t.state.unbindTexture(),d=i.getBinding();for(let Zt=0;Zt<Rt.length;Zt++){let ee=Rt[Zt].camera;if(ee){let de=m[ee];de||(de=new Aa,m[ee]=de);let Jt=d.getCameraImage(ee);de.sourceTexture=Jt}}}}for(let Rt=0;Rt<T.length;Rt++){let Ot=S[Rt],St=T[Rt];Ot!==null&&St!==void 0&&St.update(Ot,ct,c||a)}Ft&&Ft(it,ct),ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ct}),x=null}let Xt=new Fd;Xt.setAnimationLoop(qt),this.setAnimationLoop=function(it){Ft=it},this.dispose=function(){}}},s_=new se,Gd=new ae;Gd.set(-1,0,0,0,1,0,0,0,1);function r_(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,jh(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,E,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),w(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,E):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Rn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Rn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),E=b.envMap,_=b.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(_)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Gd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=E*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,b){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Rn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function w(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function a_(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,T){let S=T.program;i.uniformBlockBinding(_,S)}function c(_,T){let S=s[_.id];S===void 0&&(g(_),S=f(_),s[_.id]=S,_.addEventListener("dispose",b));let L=T.program;i.updateUBOMapping(_,L);let y=t.render.frame;r[_.id]!==y&&(u(_),r[_.id]=y)}function f(_){let T=d();_.__bindingPointIndex=T;let S=n.createBuffer(),L=_.__size,y=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,L,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,S),S}function d(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return ie("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let T=s[_.id],S=_.uniforms,L=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let y=0,A=S.length;y<A;y++){let P=S[y];if(Array.isArray(P))for(let D=0,O=P.length;D<O;D++)p(P[D],y,D,L);else p(P,y,0,L)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,T,S,L){if(w(_,T,S,L)===!0){let y=_.__offset,A=_.value;if(Array.isArray(A)){let P=0;for(let D=0;D<A.length;D++){let O=A[D],G=m(O);x(O,_.__data,P),typeof O!="number"&&typeof O!="boolean"&&!O.isMatrix3&&!ArrayBuffer.isView(O)&&(P+=G.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(A,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,_.__data)}}function x(_,T,S){typeof _=="number"||typeof _=="boolean"?T[0]=_:_.isMatrix3?(T[0]=_.elements[0],T[1]=_.elements[1],T[2]=_.elements[2],T[3]=0,T[4]=_.elements[3],T[5]=_.elements[4],T[6]=_.elements[5],T[7]=0,T[8]=_.elements[6],T[9]=_.elements[7],T[10]=_.elements[8],T[11]=0):ArrayBuffer.isView(_)?T.set(new _.constructor(_.buffer,_.byteOffset,T.length)):_.toArray(T,S)}function w(_,T,S,L){let y=_.value,A=T+"_"+S;if(L[A]===void 0)return typeof y=="number"||typeof y=="boolean"?L[A]=y:ArrayBuffer.isView(y)?L[A]=y.slice():L[A]=y.clone(),!0;{let P=L[A];if(typeof y=="number"||typeof y=="boolean"){if(P!==y)return L[A]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(P.equals(y)===!1)return P.copy(y),!0}}return!1}function g(_){let T=_.uniforms,S=0,L=16;for(let A=0,P=T.length;A<P;A++){let D=Array.isArray(T[A])?T[A]:[T[A]];for(let O=0,G=D.length;O<G;O++){let k=D[O],F=Array.isArray(k.value)?k.value:[k.value];for(let Z=0,tt=F.length;Z<tt;Z++){let ht=F[Z],J=m(ht),et=S%L,nt=et%J.boundary,Ct=et+nt;S+=nt,Ct!==0&&L-Ct<J.storage&&(S+=L-Ct),k.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=S,S+=J.storage}}}let y=S%L;return y>0&&(S+=L-y),_.__size=S,_.__cache={},this}function m(_){let T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=48,T.storage=48):_.isMatrix4?(T.boundary=64,T.storage=64):_.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(T.boundary=16,T.storage=_.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",_),T}function b(_){let T=_.target;T.removeEventListener("dispose",b);let S=a.indexOf(T.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function E(){for(let _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:E}}var o_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function l_(){return qi===null&&(qi=new Ms(o_,16,16,Us,Bn),qi.name="DFG_LUT",qi.minFilter=on,qi.magFilter=on,qi.wrapS=Oi,qi.wrapT=Oi,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var bc=class{constructor(t={}){let{canvas:e=ld(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Vn}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let w=p,g=new Set([Fl,kl,Ul]),m=new Set([Vn,Ei,Gr,Wr,Ll,Dl]),b=new Uint32Array(4),E=new Int32Array(4),_=new H,T=null,S=null,L=[],y=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,O=null,G=null,k=null,F=null;this._outputColorSpace=Dn;let Z=0,tt=0,ht=null,J=-1,et=null,nt=new Be,Ct=new Be,At=null,Ft=new It(0),qt=0,Xt=e.width,it=e.height,ct=1,Rt=null,Ot=null,St=new Be(0,0,Xt,it),Ht=new Be(0,0,Xt,it),fe=!1,Zt=new zr,ee=!1,de=!1,Jt=new se,he=new H,Ee=new Be,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ce(){return ht===null?ct:1}let K=i;function Ve(C,Q){return e.getContext(C,Q)}let ce,N,h,v,M,I,W,X,B,V,ot,mt,ft,R,lt,dt,Pt,U,vt,at,xt,j,q;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),K===null){let Q="webgl2";if(K=Ve(Q,C),K===null)throw Ve(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}z()}catch(C){throw e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),ie("WebGLRenderer: "+C.message),C}function z(){ce=new mx(K),ce.init(),xt=new e_(K,ce),N=new rx(K,ce,t,xt),h=new Qv(K,ce),N.reversedDepthBuffer&&u&&h.buffers.depth.setReversed(!0),G=K.createFramebuffer(),k=K.createFramebuffer(),F=K.createFramebuffer(),v=new vx(K),M=new zv,I=new t_(K,ce,h,M,N,xt,v),W=new px(P),X=new ym(K),j=new ix(K,X),B=new gx(K,X,v,j),V=new yx(K,B,X,j,v),U=new _x(K,N,I),lt=new ax(M),ot=new Ov(P,W,ce,N,j,lt),mt=new r_(P,M),ft=new Hv,R=new $v(ce),Pt=new nx(P,W,h,V,x,l),dt=new Kv(P,V,N),q=new a_(K,v,N,h),vt=new sx(K,ce,v),at=new xx(K,ce,v),v.programs=ot.programs,P.capabilities=N,P.extensions=ce,P.properties=M,P.renderLists=ft,P.shadowMap=dt,P.state=h,P.info=v}w!==Vn&&(A=new Mx(w,e.width,e.height,o,s,r));let $=new pu(P,K);this.xr=$,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let C=ce.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ce.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(C){C!==void 0&&(ct=C,this.setSize(Xt,it,!1))},this.getSize=function(C){return C.set(Xt,it)},this.setSize=function(C,Q,ut=!0){if($.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Xt=C,it=Q,e.width=Math.floor(C*ct),e.height=Math.floor(Q*ct),ut===!0&&(e.style.width=C+"px",e.style.height=Q+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,C,Q)},this.getDrawingBufferSize=function(C){return C.set(Xt*ct,it*ct).floor()},this.setDrawingBufferSize=function(C,Q,ut){Xt=C,it=Q,ct=ut,e.width=Math.floor(C*ut),e.height=Math.floor(Q*ut),this.setViewport(0,0,C,Q)},this.setEffects=function(C){if(w===Vn){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Q=0;Q<C.length;Q++)if(C[Q].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(nt)},this.getViewport=function(C){return C.copy(St)},this.setViewport=function(C,Q,ut,st){C.isVector4?St.set(C.x,C.y,C.z,C.w):St.set(C,Q,ut,st),h.viewport(nt.copy(St).multiplyScalar(ct).round())},this.getScissor=function(C){return C.copy(Ht)},this.setScissor=function(C,Q,ut,st){C.isVector4?Ht.set(C.x,C.y,C.z,C.w):Ht.set(C,Q,ut,st),h.scissor(Ct.copy(Ht).multiplyScalar(ct).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(C){h.setScissorTest(fe=C)},this.setOpaqueSort=function(C){Rt=C},this.setTransparentSort=function(C){Ot=C},this.getClearColor=function(C){return C.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(C=!0,Q=!0,ut=!0){let st=0;if(C){let rt=!1;if(ht!==null){let kt=ht.texture.format;rt=g.has(kt)}if(rt){let kt=ht.texture.type,Bt=m.has(kt),Nt=Pt.getClearColor(),Gt=Pt.getClearAlpha(),$t=Nt.r,ve=Nt.g,Se=Nt.b;Bt?(b[0]=$t,b[1]=ve,b[2]=Se,b[3]=Gt,K.clearBufferuiv(K.COLOR,0,b)):(E[0]=$t,E[1]=ve,E[2]=Se,E[3]=Gt,K.clearBufferiv(K.COLOR,0,E))}else st|=K.COLOR_BUFFER_BIT}Q&&(st|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(st|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&K.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),O=C},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Pt.dispose(),ft.dispose(),R.dispose(),M.dispose(),W.dispose(),V.dispose(),j.dispose(),q.dispose(),ot.dispose(),$.dispose(),$.removeEventListener("sessionstart",sn),$.removeEventListener("sessionend",Ze),en.stop()};function _t(C){C.preventDefault(),Vh("WebGLRenderer: Context Lost."),D=!0}function yt(){Vh("WebGLRenderer: Context Restored."),D=!1;let C=v.autoReset,Q=dt.enabled,ut=dt.autoUpdate,st=dt.needsUpdate,rt=dt.type;z(),v.autoReset=C,dt.enabled=Q,dt.autoUpdate=ut,dt.needsUpdate=st,dt.type=rt}function Mt(C){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function wt(C){let Q=C.target;Q.removeEventListener("dispose",wt),Et(Q)}function Et(C){Vt(C),M.remove(C)}function Vt(C){let Q=M.get(C).programs;Q!==void 0&&(Q.forEach(function(ut){ot.releaseProgram(ut)}),C.isShaderMaterial&&ot.releaseShaderCache(C))}this.renderBufferDirect=function(C,Q,ut,st,rt,kt){Q===null&&(Q=Fe);let Bt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Nt=_0(C,Q,ut,st,rt);h.setMaterial(st,Bt);let Gt=ut.index,$t=1;if(st.wireframe===!0){if(Gt=B.getWireframeAttribute(ut),Gt===void 0)return;$t=2}let ve=ut.drawRange,Se=ut.attributes.position,Wt=ve.start*$t,Oe=(ve.start+ve.count)*$t;kt!==null&&(Wt=Math.max(Wt,kt.start*$t),Oe=Math.min(Oe,(kt.start+kt.count)*$t)),Gt!==null?(Wt=Math.max(Wt,0),Oe=Math.min(Oe,Gt.count)):Se!=null&&(Wt=Math.max(Wt,0),Oe=Math.min(Oe,Se.count));let un=Oe-Wt;if(un<0||un===1/0)return;j.setup(rt,st,Nt,ut,Gt);let Qe,qe=vt;if(Gt!==null&&(Qe=X.get(Gt),qe=at,qe.setIndex(Qe)),rt.isMesh)st.wireframe===!0?(h.setLineWidth(st.wireframeLinewidth*Ce()),qe.setMode(K.LINES)):qe.setMode(K.TRIANGLES);else if(rt.isLine){let Pn=st.linewidth;Pn===void 0&&(Pn=1),h.setLineWidth(Pn*Ce()),rt.isLineSegments?qe.setMode(K.LINES):rt.isLineLoop?qe.setMode(K.LINE_LOOP):qe.setMode(K.LINE_STRIP)}else rt.isPoints?qe.setMode(K.POINTS):rt.isSprite&&qe.setMode(K.TRIANGLES);if(rt.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))qe.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let Pn=rt._multiDrawStarts,zt=rt._multiDrawCounts,Fn=rt._multiDrawCount,Pe=Gt?X.get(Gt).bytesPerElement:1,Qn=M.get(st).currentProgram.getUniforms();for(let ki=0;ki<Fn;ki++)Qn.setValue(K,"_gl_DrawID",ki),qe.render(Pn[ki]/Pe,zt[ki])}else if(rt.isInstancedMesh)qe.renderInstances(Wt,un,rt.count);else if(ut.isInstancedBufferGeometry){let Pn=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,zt=Math.min(ut.instanceCount,Pn);qe.renderInstances(Wt,un,zt)}else qe.render(Wt,un)};function ne(C,Q,ut,st){O!==null&&C.isNodeMaterial&&O.setObject(st,C),ee===!0&&lt.setState(C,ut,!1),C.transparent===!0&&C.side===ji&&C.forceSinglePass===!1?(C.side=Rn,C.needsUpdate=!0,Tt(C,Q,st),C.side=Is,C.needsUpdate=!0,Tt(C,Q,st),C.side=ji):Tt(C,Q,st)}this.compile=function(C,Q,ut=null){ut===null&&(ut=C),O!==null&&O.renderStart(C,Q,ut),S=R.get(ut),S.init(Q),y.push(S),ut.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Q.layers)&&(S.pushLight(rt),rt.castShadow&&S.pushShadow(rt))}),C!==ut&&C.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Q.layers)&&(S.pushLight(rt),rt.castShadow&&S.pushShadow(rt))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),de=this.localClippingEnabled,ee=lt.init(this.clippingPlanes,de),ee===!0&&lt.setGlobalState(this.clippingPlanes,Q),O!==null&&dt.render(S.state.shadowsArray,ut,Q);let st=new Set;return C.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let kt=rt.material;if(kt)if(Array.isArray(kt))for(let Bt=0;Bt<kt.length;Bt++){let Nt=kt[Bt];ne(Nt,ut,Q,rt),st.add(Nt)}else ne(kt,ut,Q,rt),st.add(kt)}),S=y.pop(),O!==null&&O.renderEnd(),st},this.compileAsync=function(C,Q,ut=null){let st=this.compile(C,Q,ut);return new Promise(rt=>{function kt(){if(st.forEach(function(Bt){let Gt=M.get(Bt).currentProgram;(Gt===void 0||Gt.isReady())&&st.delete(Bt)}),st.size===0){rt(C);return}setTimeout(kt,10)}ce.get("KHR_parallel_shader_compile")!==null?kt():setTimeout(kt,10)})};let xe=null;function yn(C){xe&&xe(C)}function sn(){en.stop()}function Ze(){en.start()}let en=new Fd;en.setAnimationLoop(yn),typeof self!="undefined"&&en.setContext(self),this.setAnimationLoop=function(C){xe=C,$.setAnimationLoop(C),C===null?en.stop():en.start()},$.addEventListener("sessionstart",sn),$.addEventListener("sessionend",Ze),this.render=function(C,Q){if(Q!==void 0&&Q.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(C,Q);let ut=$.enabled===!0&&$.isPresenting===!0,st=A!==null&&(ht===null||ut)&&A.begin(P,ht);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(Q),Q=$.getCamera()),C.isScene===!0&&C.onBeforeRender(P,C,Q,ht),S=R.get(C,y.length),S.init(Q),S.state.textureUnits=I.getTextureUnits(),y.push(S),Jt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Zt.setFromProjectionMatrix(Jt,vi,Q.reversedDepth),de=this.localClippingEnabled,ee=lt.init(this.clippingPlanes,de),T=ft.get(C,L.length),T.init(),L.push(T),$.enabled===!0&&$.isPresenting===!0){let Bt=P.xr.getDepthSensingMesh();Bt!==null&&$n(Bt,Q,-1/0,P.sortObjects)}$n(C,Q,0,P.sortObjects),T.finish(),O!==null&&O.updateLights(S.state.lightsArray),P.sortObjects===!0&&T.sort(Rt,Ot),Me=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Me&&Pt.addToRenderList(T,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ee===!0&&lt.beginShadows();let rt=S.state.shadowsArray;if(dt.render(rt,C,Q),ee===!0&&lt.endShadows(),(st&&A.hasRenderPass())===!1){let Bt=T.opaque,Nt=T.transmissive;if(S.setupLights(),Q.isArrayCamera){let Gt=Q.cameras;if(Nt.length>0)for(let $t=0,ve=Gt.length;$t<ve;$t++){let Se=Gt[$t];Vs(Bt,Nt,C,Se)}Me&&Pt.render(C);for(let $t=0,ve=Gt.length;$t<ve;$t++){let Se=Gt[$t];pi(T,C,Se,Se.viewport)}}else Nt.length>0&&Vs(Bt,Nt,C,Q),Me&&Pt.render(C),pi(T,C,Q)}ht!==null&&tt===0&&(I.updateMultisampleRenderTarget(ht),I.updateRenderTargetMipmap(ht)),st&&A.end(P),C.isScene===!0&&C.onAfterRender(P,C,Q),j.resetDefaultState(),J=-1,et=null,y.pop(),y.length>0?(S=y[y.length-1],I.setTextureUnits(S.state.textureUnits),ee===!0&&lt.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,L.pop(),L.length>0?T=L[L.length-1]:T=null,O!==null&&O.renderEnd()};function $n(C,Q,ut,st){if(C.visible===!1)return;if(C.layers.test(Q.layers)){if(C.isGroup)ut=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Q);else if(C.isLightProbeGrid)S.pushLightProbeGrid(C);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||C.intersectsFrustum(Zt)){st&&Ee.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Jt);let Bt=V.update(C),Nt=C.material;Nt.visible&&T.push(C,Bt,Nt,ut,Ee.z,null,Q)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||C.intersectsFrustum(Zt))){let Bt=V.update(C),Nt=C.material;if(st&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ee.copy(C.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Ee.copy(Bt.boundingSphere.center)),Ee.applyMatrix4(C.matrixWorld).applyMatrix4(Jt)),Array.isArray(Nt)){let Gt=Bt.groups;for(let $t=0,ve=Gt.length;$t<ve;$t++){let Se=Gt[$t],Wt=Nt[Se.materialIndex];Wt&&Wt.visible&&T.push(C,Bt,Wt,ut,Ee.z,Se,Q)}}else Nt.visible&&T.push(C,Bt,Nt,ut,Ee.z,null,Q)}}let kt=C.children;for(let Bt=0,Nt=kt.length;Bt<Nt;Bt++)$n(kt[Bt],Q,ut,st)}function pi(C,Q,ut,st){let{opaque:rt,transmissive:kt,transparent:Bt}=C;S.setupLightsView(ut),ee===!0&&lt.setGlobalState(P.clippingPlanes,ut),st&&h.viewport(nt.copy(st)),rt.length>0&&Lt(rt,Q,ut),kt.length>0&&Lt(kt,Q,ut),Bt.length>0&&Lt(Bt,Q,ut),h.buffers.depth.setTest(!0),h.buffers.depth.setMask(!0),h.buffers.color.setMask(!0),h.setPolygonOffset(!1)}function Vs(C,Q,ut,st){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[st.id]===void 0){let Wt=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[st.id]=new En(1,1,{generateMipmaps:!0,type:Wt?Bn:Vn,minFilter:$i,samples:Math.max(4,N.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Te.workingColorSpace})}let kt=S.state.transmissionRenderTarget[st.id],Bt=st.viewport||nt;kt.setSize(Bt.z*P.transmissionResolutionScale,Bt.w*P.transmissionResolutionScale);let Nt=P.getRenderTarget(),Gt=P.getActiveCubeFace(),$t=P.getActiveMipmapLevel();P.setRenderTarget(kt),P.getClearColor(Ft),qt=P.getClearAlpha(),qt<1&&P.setClearColor(16777215,.5),P.clear(),Me&&Pt.render(ut);let ve=P.toneMapping;P.toneMapping=wi;let Se=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),S.setupLightsView(st),ee===!0&&lt.setGlobalState(P.clippingPlanes,st),Lt(C,ut,st),I.updateMultisampleRenderTarget(kt),I.updateRenderTargetMipmap(kt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Oe=0,un=Q.length;Oe<un;Oe++){let Qe=Q[Oe],{object:qe,geometry:Pn,material:zt,group:Fn}=Qe;if(zt.side===ji&&qe.layers.test(st.layers)){let Pe=zt.side;zt.side=Rn,zt.needsUpdate=!0,gt(qe,ut,st,Pn,zt,Fn),zt.side=Pe,zt.needsUpdate=!0,Wt=!0}}Wt===!0&&(I.updateMultisampleRenderTarget(kt),I.updateRenderTargetMipmap(kt))}P.setRenderTarget(Nt,Gt,$t),P.setClearColor(Ft,qt),Se!==void 0&&(st.viewport=Se),P.toneMapping=ve}function Lt(C,Q,ut){let st=Q.isScene===!0?Q.overrideMaterial:null;for(let rt=0,kt=C.length;rt<kt;rt++){let Bt=C[rt],{object:Nt,geometry:Gt,group:$t}=Bt,ve=Bt.material;ve.allowOverride===!0&&st!==null&&(ve=st),Nt.layers.test(ut.layers)&&gt(Nt,Q,ut,Gt,ve,$t)}}function gt(C,Q,ut,st,rt,kt){O!==null&&rt.isNodeMaterial&&O.setObject(C,rt),C.onBeforeRender(P,Q,ut,st,rt,kt),C.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),rt.onBeforeRender(P,Q,ut,st,C,kt),rt.transparent===!0&&rt.side===ji&&rt.forceSinglePass===!1?(rt.side=Rn,rt.needsUpdate=!0,P.renderBufferDirect(ut,Q,st,rt,C,kt),rt.side=Is,rt.needsUpdate=!0,P.renderBufferDirect(ut,Q,st,rt,C,kt),rt.side=ji):P.renderBufferDirect(ut,Q,st,rt,C,kt),C.onAfterRender(P,Q,ut,st,rt,kt)}function Tt(C,Q,ut){Q.isScene!==!0&&(Q=Fe);let st=M.get(C),rt=S.state.lights,kt=S.state.shadowsArray,Bt=rt.state.version,Nt=ot.getParameters(C,rt.state,kt,Q,ut,S.state.lightProbeGridArray),Gt=ot.getProgramCacheKey(Nt),$t=st.programs;st.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Q.environment:null,st.fog=Q.fog;let ve=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;st.envMap=W.get(C.envMap||st.environment,ve),st.envMapRotation=st.environment!==null&&C.envMap===null?Q.environmentRotation:C.envMapRotation,$t===void 0&&(C.addEventListener("dispose",wt),$t=new Map,st.programs=$t);let Se=$t.get(Gt);if(Se!==void 0){if(st.currentProgram===Se&&st.lightsStateVersion===Bt)return le(C,Nt),Se}else Nt.uniforms=ot.getUniforms(C),O!==null&&C.isNodeMaterial&&O.build(C,ut,Nt),C.onBeforeCompile(Nt,P),Se=ot.acquireProgram(Nt,Gt),$t.set(Gt,Se),st.uniforms=Nt.uniforms;let Wt=st.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Wt.clippingPlanes=lt.uniform),le(C,Nt),st.needsLights=b0(C),st.lightsStateVersion=Bt,st.needsLights&&(Wt.ambientLightColor.value=rt.state.ambient,Wt.lightProbe.value=rt.state.probe,Wt.sunLights.value=rt.state.sun,Wt.sunLightShadows.value=rt.state.sunShadow,Wt.directionalLights.value=rt.state.directional,Wt.directionalLightShadows.value=rt.state.directionalShadow,Wt.spotLights.value=rt.state.spot,Wt.spotLightShadows.value=rt.state.spotShadow,Wt.rectAreaLights.value=rt.state.rectArea,Wt.ltc_1.value=rt.state.rectAreaLTC1,Wt.ltc_2.value=rt.state.rectAreaLTC2,Wt.pointLights.value=rt.state.point,Wt.pointLightShadows.value=rt.state.pointShadow,Wt.hemisphereLights.value=rt.state.hemi,Wt.sunShadowMatrix.value=rt.state.sunShadowMatrix,Wt.sunShadowCascade.value=rt.state.sunShadowCascade,Wt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Wt.spotLightMatrix.value=rt.state.spotLightMatrix,Wt.spotLightMap.value=rt.state.spotLightMap,Wt.pointShadowMatrix.value=rt.state.pointShadowMatrix),st.lightProbeGrid=S.state.lightProbeGridArray.length>0,st.currentProgram=Se,st.uniformsList=null,Se}function oe(C){if(C.uniformsList===null){let Q=C.currentProgram.getUniforms();C.uniformsList=qr.seqWithValue(Q.seq,C.uniforms)}return C.uniformsList}function le(C,Q){let ut=M.get(C);ut.outputColorSpace=Q.outputColorSpace,ut.batching=Q.batching,ut.batchingColor=Q.batchingColor,ut.instancing=Q.instancing,ut.instancingColor=Q.instancingColor,ut.instancingMorph=Q.instancingMorph,ut.skinning=Q.skinning,ut.morphTargets=Q.morphTargets,ut.morphNormals=Q.morphNormals,ut.morphColors=Q.morphColors,ut.morphTargetsCount=Q.morphTargetsCount,ut.numClippingPlanes=Q.numClippingPlanes,ut.numIntersection=Q.numClipIntersection,ut.vertexAlphas=Q.vertexAlphas,ut.vertexTangents=Q.vertexTangents,ut.toneMapping=Q.toneMapping}function nn(C,Q){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;_.setFromMatrixPosition(Q.matrixWorld);for(let ut=0,st=C.length;ut<st;ut++){let rt=C[ut];if(rt.texture!==null&&rt.boundingBox.containsPoint(_))return rt}return null}function _0(C,Q,ut,st,rt){Q.isScene!==!0&&(Q=Fe),I.resetTextureUnits();let kt=Q.fog,Bt=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?Q.environment:null,Nt=ht===null?P.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Te.workingColorSpace,Gt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,$t=W.get(st.envMap||Bt,Gt),ve=st.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,Se=!!ut.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Wt=!!ut.morphAttributes.position,Oe=!!ut.morphAttributes.normal,un=!!ut.morphAttributes.color,Qe=wi;st.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Qe=P.toneMapping);let qe=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Pn=qe!==void 0?qe.length:0,zt=M.get(st),Fn=S.state.lights;if(ee===!0&&(de===!0||C!==et)){let Je=C===et&&st.id===J;lt.setState(st,C,Je)}let Pe=!1;st.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Fn.state.version||zt.outputColorSpace!==Nt||rt.isBatchedMesh&&zt.batching===!1||!rt.isBatchedMesh&&zt.batching===!0||rt.isBatchedMesh&&zt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&zt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&zt.instancing===!1||!rt.isInstancedMesh&&zt.instancing===!0||rt.isSkinnedMesh&&zt.skinning===!1||!rt.isSkinnedMesh&&zt.skinning===!0||rt.isInstancedMesh&&zt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&zt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&zt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&zt.instancingMorph===!1&&rt.morphTexture!==null||zt.envMap!==$t||st.fog===!0&&zt.fog!==kt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==lt.numPlanes||zt.numIntersection!==lt.numIntersection)||zt.vertexAlphas!==ve||zt.vertexTangents!==Se||zt.morphTargets!==Wt||zt.morphNormals!==Oe||zt.morphColors!==un||zt.toneMapping!==Qe||zt.morphTargetsCount!==Pn||!!zt.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(Pe=!0):(Pe=!0,zt.__version=st.version);let Qn=zt.currentProgram;Pe===!0&&(Qn=Tt(st,Q,rt),O&&st.isNodeMaterial&&O.onUpdateProgram(st,Qn,zt));let ki=!1,ds=!1,pr=!1,Xe=Qn.getUniforms(),an=zt.uniforms;if(h.useProgram(Qn.program)&&(ki=!0,ds=!0,pr=!0),st.id!==J&&(J=st.id,ds=!0),zt.needsLights){let Je=nn(S.state.lightProbeGridArray,rt);zt.lightProbeGrid!==Je&&(zt.lightProbeGrid=Je,ds=!0)}if(ki||et!==C){h.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Xe.setValue(K,"projectionMatrix",C.projectionMatrix),Xe.setValue(K,"viewMatrix",C.matrixWorldInverse);let ms=Xe.map.cameraPosition;ms!==void 0&&ms.setValue(K,he.setFromMatrixPosition(C.matrixWorld)),N.logarithmicDepthBuffer&&Xe.setValue(K,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Xe.setValue(K,"isOrthographic",C.isOrthographicCamera===!0),et!==C&&(et=C,ds=!0,pr=!0)}if(zt.needsLights&&(Fn.state.sunShadowMap.length>0&&Xe.setValue(K,"sunShadowMap",Fn.state.sunShadowMap,I),Fn.state.directionalShadowMap.length>0&&Xe.setValue(K,"directionalShadowMap",Fn.state.directionalShadowMap,I),Fn.state.spotShadowMap.length>0&&Xe.setValue(K,"spotShadowMap",Fn.state.spotShadowMap,I),Fn.state.pointShadowMap.length>0&&Xe.setValue(K,"pointShadowMap",Fn.state.pointShadowMap,I)),rt.isSkinnedMesh){Xe.setOptional(K,rt,"bindMatrix"),Xe.setOptional(K,rt,"bindMatrixInverse");let Je=rt.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Xe.setValue(K,"boneTexture",Je.boneTexture,I))}rt.isBatchedMesh&&(Xe.setOptional(K,rt,"batchingTexture"),Xe.setValue(K,"batchingTexture",rt._matricesTexture,I),Xe.setOptional(K,rt,"batchingIdTexture"),Xe.setValue(K,"batchingIdTexture",rt._indirectTexture,I),Xe.setOptional(K,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Xe.setValue(K,"batchingColorTexture",rt._colorsTexture,I));let ps=ut.morphAttributes;if((ps.position!==void 0||ps.normal!==void 0||ps.color!==void 0)&&U.update(rt,ut,Qn),(ds||zt.receiveShadow!==rt.receiveShadow)&&(zt.receiveShadow=rt.receiveShadow,Xe.setValue(K,"receiveShadow",rt.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&Q.environment!==null&&(an.envMapIntensity.value=Q.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=l_()),ds){if(Xe.setValue(K,"toneMappingExposure",P.toneMappingExposure),zt.needsLights&&y0(an,pr),kt&&st.fog===!0&&mt.refreshFogUniforms(an,kt),mt.refreshMaterialUniforms(an,st,ct,it,S.state.transmissionRenderTarget[C.id]),zt.needsLights&&zt.lightProbeGrid){let Je=zt.lightProbeGrid;an.probesSH.value=Je.texture,an.probesMin.value.copy(Je.boundingBox.min),an.probesMax.value.copy(Je.boundingBox.max),an.probesResolution.value.copy(Je.resolution)}qr.upload(K,oe(zt),an,I)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(qr.upload(K,oe(zt),an,I),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Xe.setValue(K,"center",rt.center),Xe.setValue(K,"modelViewMatrix",rt.modelViewMatrix),Xe.setValue(K,"normalMatrix",rt.normalMatrix),Xe.setValue(K,"modelMatrix",rt.matrixWorld),st.uniformsGroups!==void 0){let Je=st.uniformsGroups;for(let ms=0,mr=Je.length;ms<mr;ms++){let qu=Je[ms];q.update(qu,Qn),q.bind(qu,Qn)}}return Qn}function y0(C,Q){C.ambientLightColor.needsUpdate=Q,C.lightProbe.needsUpdate=Q,C.sunLights.needsUpdate=Q,C.sunLightShadows.needsUpdate=Q,C.directionalLights.needsUpdate=Q,C.directionalLightShadows.needsUpdate=Q,C.pointLights.needsUpdate=Q,C.pointLightShadows.needsUpdate=Q,C.spotLights.needsUpdate=Q,C.spotLightShadows.needsUpdate=Q,C.rectAreaLights.needsUpdate=Q,C.hemisphereLights.needsUpdate=Q}function b0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return tt},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(C,Q,ut){let st=M.get(C);st.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),M.get(C.texture).__webglTexture=Q,M.get(C.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:ut,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Q){let ut=M.get(C);ut.__webglFramebuffer=Q,ut.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(C,Q=0,ut=0){ht=C,Z=Q,tt=ut;let st=null,rt=!1,kt=!1;if(C){let Nt=M.get(C);if(Nt.__useDefaultFramebuffer!==void 0){h.bindFramebuffer(K.FRAMEBUFFER,Nt.__webglFramebuffer),nt.copy(C.viewport),Ct.copy(C.scissor),At=C.scissorTest,h.viewport(nt),h.scissor(Ct),h.setScissorTest(At),J=-1;return}else if(Nt.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(Nt.__hasExternalTextures)I.rebindTextures(C,M.get(C.texture).__webglTexture,M.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ve=C.depthTexture;if(Nt.__boundDepthTexture!==ve){if(ve!==null&&M.has(ve)&&(C.width!==ve.image.width||C.height!==ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}let Gt=C.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(kt=!0);let $t=M.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($t[Q])?st=$t[Q][ut]:st=$t[Q],rt=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?st=M.get(C).__webglMultisampledFramebuffer:Array.isArray($t)?st=$t[ut]:st=$t,nt.copy(C.viewport),Ct.copy(C.scissor),At=C.scissorTest}else nt.copy(St).multiplyScalar(ct).floor(),Ct.copy(Ht).multiplyScalar(ct).floor(),At=fe;if(ut!==0&&(st=G),h.bindFramebuffer(K.FRAMEBUFFER,st)&&h.drawBuffers(C,st),h.viewport(nt),h.scissor(Ct),h.setScissorTest(At),rt){let Nt=M.get(C.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Nt.__webglTexture,ut)}else if(kt){let Nt=Q;for(let Gt=0;Gt<C.textures.length;Gt++){let $t=M.get(C.textures[Gt]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Gt,$t.__webglTexture,ut,Nt)}}else if(C!==null&&ut!==0){let Nt=M.get(C.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Nt.__webglTexture,ut)}J=-1};function $u(C){let Q=M.get(C);return(Q.__readFormat!==C.format||Q.__readType!==C.type)&&(Q.__readFormat=C.format,Q.__readType=C.type,Q.__formatReadable=N.textureFormatReadable(C.format),Q.__typeReadable=N.textureTypeReadable(C.type)),Q}this.readRenderTargetPixels=function(C,Q,ut,st,rt,kt,Bt,Nt=0){if(!(C&&C.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=M.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Bt!==void 0&&(Gt=Gt[Bt]),Gt){h.bindFramebuffer(K.FRAMEBUFFER,Gt);try{let $t=C.textures[Nt],ve=$t.format,Se=$t.type;C.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Nt);let Wt=$u($t);if(Wt.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=C.width-st&&ut>=0&&ut<=C.height-rt&&K.readPixels(Q,ut,st,rt,xt.convert(ve),xt.convert(Se),kt)}finally{let $t=ht!==null?M.get(ht).__webglFramebuffer:null;h.bindFramebuffer(K.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(C,Q,ut,st,rt,kt,Bt,Nt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=M.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Bt!==void 0&&(Gt=Gt[Bt]),Gt)if(Q>=0&&Q<=C.width-st&&ut>=0&&ut<=C.height-rt){h.bindFramebuffer(K.FRAMEBUFFER,Gt);let $t=C.textures[Nt],ve=$t.format,Se=$t.type;C.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Nt);let Wt=$u($t);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Oe),K.bufferData(K.PIXEL_PACK_BUFFER,kt.byteLength,K.STREAM_READ),K.readPixels(Q,ut,st,rt,xt.convert(ve),xt.convert(Se),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let un=ht!==null?M.get(ht).__webglFramebuffer:null;h.bindFramebuffer(K.FRAMEBUFFER,un);let Qe=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await hd(K,Qe,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Oe),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,kt),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(Oe),K.deleteSync(Qe),kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Q=null,ut=0){let st=Math.pow(2,-ut),rt=Math.floor(C.image.width*st),kt=Math.floor(C.image.height*st),Bt=Q!==null?Q.x:0,Nt=Q!==null?Q.y:0;I.setTexture2D(C,0),K.copyTexSubImage2D(K.TEXTURE_2D,ut,0,0,Bt,Nt,rt,kt),h.unbindTexture()},this.copyTextureToTexture=function(C,Q,ut=null,st=null,rt=0,kt=0){let Bt,Nt,Gt,$t,ve,Se,Wt,Oe,un,Qe=C.isCompressedTexture?C.mipmaps[kt]:C.image;if(ut!==null)Bt=ut.max.x-ut.min.x,Nt=ut.max.y-ut.min.y,Gt=ut.isBox3?ut.max.z-ut.min.z:1,$t=ut.min.x,ve=ut.min.y,Se=ut.isBox3?ut.min.z:0;else{let an=Math.pow(2,-rt);Bt=Math.floor(Qe.width*an),Nt=Math.floor(Qe.height*an),C.isDataArrayTexture?Gt=Qe.depth:C.isData3DTexture?Gt=Math.floor(Qe.depth*an):Gt=1,$t=0,ve=0,Se=0}st!==null?(Wt=st.x,Oe=st.y,un=st.z):(Wt=0,Oe=0,un=0);let qe=xt.convert(Q.format),Pn=xt.convert(Q.type),zt;Q.isData3DTexture?(I.setTexture3D(Q,0),zt=K.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(I.setTexture2DArray(Q,0),zt=K.TEXTURE_2D_ARRAY):(I.setTexture2D(Q,0),zt=K.TEXTURE_2D),h.activeTexture(K.TEXTURE0),h.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,Q.flipY),h.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),h.pixelStorei(K.UNPACK_ALIGNMENT,Q.unpackAlignment);let Fn=h.getParameter(K.UNPACK_ROW_LENGTH),Pe=h.getParameter(K.UNPACK_IMAGE_HEIGHT),Qn=h.getParameter(K.UNPACK_SKIP_PIXELS),ki=h.getParameter(K.UNPACK_SKIP_ROWS),ds=h.getParameter(K.UNPACK_SKIP_IMAGES);h.pixelStorei(K.UNPACK_ROW_LENGTH,Qe.width),h.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Qe.height),h.pixelStorei(K.UNPACK_SKIP_PIXELS,$t),h.pixelStorei(K.UNPACK_SKIP_ROWS,ve),h.pixelStorei(K.UNPACK_SKIP_IMAGES,Se);let pr=C.isDataArrayTexture||C.isData3DTexture,Xe=Q.isDataArrayTexture||Q.isData3DTexture;if(C.isDepthTexture){let an=M.get(C),ps=M.get(Q),Je=M.get(an.__renderTarget),ms=M.get(ps.__renderTarget);h.bindFramebuffer(K.READ_FRAMEBUFFER,Je.__webglFramebuffer),h.bindFramebuffer(K.DRAW_FRAMEBUFFER,ms.__webglFramebuffer);for(let mr=0;mr<Gt;mr++)pr&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,M.get(C).__webglTexture,rt,Se+mr),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,M.get(Q).__webglTexture,kt,un+mr)),K.blitFramebuffer($t,ve,Bt,Nt,Wt,Oe,Bt,Nt,K.DEPTH_BUFFER_BIT,K.NEAREST);h.bindFramebuffer(K.READ_FRAMEBUFFER,null),h.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(rt!==0||C.isRenderTargetTexture||M.has(C)){let an=M.get(C),ps=M.get(Q);h.bindFramebuffer(K.READ_FRAMEBUFFER,k),h.bindFramebuffer(K.DRAW_FRAMEBUFFER,F);for(let Je=0;Je<Gt;Je++)pr?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,an.__webglTexture,rt,Se+Je):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,an.__webglTexture,rt),Xe?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ps.__webglTexture,kt,un+Je):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,ps.__webglTexture,kt),rt!==0?K.blitFramebuffer($t,ve,Bt,Nt,Wt,Oe,Bt,Nt,K.COLOR_BUFFER_BIT,K.NEAREST):Xe?K.copyTexSubImage3D(zt,kt,Wt,Oe,un+Je,$t,ve,Bt,Nt):K.copyTexSubImage2D(zt,kt,Wt,Oe,$t,ve,Bt,Nt);h.bindFramebuffer(K.READ_FRAMEBUFFER,null),h.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Xe?C.isDataTexture||C.isData3DTexture?K.texSubImage3D(zt,kt,Wt,Oe,un,Bt,Nt,Gt,qe,Pn,Qe.data):Q.isCompressedArrayTexture?K.compressedTexSubImage3D(zt,kt,Wt,Oe,un,Bt,Nt,Gt,qe,Qe.data):K.texSubImage3D(zt,kt,Wt,Oe,un,Bt,Nt,Gt,qe,Pn,Qe):C.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,kt,Wt,Oe,Bt,Nt,qe,Pn,Qe.data):C.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,kt,Wt,Oe,Qe.width,Qe.height,qe,Qe.data):K.texSubImage2D(K.TEXTURE_2D,kt,Wt,Oe,Bt,Nt,qe,Pn,Qe);h.pixelStorei(K.UNPACK_ROW_LENGTH,Fn),h.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Pe),h.pixelStorei(K.UNPACK_SKIP_PIXELS,Qn),h.pixelStorei(K.UNPACK_SKIP_ROWS,ki),h.pixelStorei(K.UNPACK_SKIP_IMAGES,ds),kt===0&&Q.generateMipmaps&&K.generateMipmap(zt),h.unbindTexture()},this.initRenderTarget=function(C){M.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),h.unbindTexture()},this.resetState=function(){Z=0,tt=0,ht=null,h.reset(),j.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}};var Wd={type:"change"},gu={type:"start"},Xd={type:"end"},wc=new as,jd=new zn,c_=Math.cos(70*Ka.DEG2RAD),vn=new H,Wn=2*Math.PI,We={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},mu=1e-6,Ec=class extends Ha{constructor(t,e=null){super(t,e),this.state=We.NONE,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Cs.ROTATE,MIDDLE:Cs.DOLLY,RIGHT:Cs.PAN},this.touches={ONE:Ps.ROTATE,TWO:Ps.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new wn,this._lastTargetPosition=new H,this._quat=new wn().setFromUnitVectors(t.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Hr,this._sphericalDelta=new Hr,this._scale=1,this._panOffset=new H,this._rotateStart=new Ut,this._rotateEnd=new Ut,this._rotateDelta=new Ut,this._panStart=new Ut,this._panEnd=new Ut,this._panDelta=new Ut,this._dollyStart=new Ut,this._dollyEnd=new Ut,this._dollyDelta=new Ut,this._dollyDirection=new H,this._mouse=new Ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=u_.bind(this),this._onPointerDown=h_.bind(this),this._onPointerUp=f_.bind(this),this._onContextMenu=__.bind(this),this._onMouseWheel=m_.bind(this),this._onKeyDown=g_.bind(this),this._onTouchStart=x_.bind(this),this._onTouchMove=v_.bind(this),this._onMouseDown=d_.bind(this),this._onMouseMove=p_.bind(this),this._interceptControlDown=y_.bind(this),this._interceptControlUp=b_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=We.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wd),this.update(),this.state=We.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;vn.copy(e).sub(this.target),vn.applyQuaternion(this._quat),this._spherical.setFromVector3(vn),this.autoRotate&&this.state===We.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Wn:i>Math.PI&&(i-=Wn),s<-Math.PI?s+=Wn:s>Math.PI&&(s-=Wn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(vn.setFromSpherical(this._spherical),vn.applyQuaternion(this._quatInverse),e.copy(this.target).add(vn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=vn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new H(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new H(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=vn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(wc.origin.copy(this.object.position),wc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(wc.direction))<c_?this.object.lookAt(this.target):(jd.setFromNormalAndCoplanarPoint(this.object.up,this.target),wc.intersectPlane(jd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>mu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>mu||this._lastTargetPosition.distanceToSquared(this.target)>mu?(this.dispatchEvent(Wd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Wn/60*this.autoRotateSpeed*t:Wn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){vn.setFromMatrixColumn(e,0),vn.multiplyScalar(-t),this._panOffset.add(vn)}_panUp(t,e){this.screenSpacePanning===!0?vn.setFromMatrixColumn(e,1):(vn.setFromMatrixColumn(e,0),vn.crossVectors(this.object.up,vn)),vn.multiplyScalar(t),this._panOffset.add(vn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;vn.copy(s).sub(this.target);let r=vn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ut,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function h_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function u_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function f_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Xd),this.state=We.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function d_(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Cs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=We.DOLLY;break;case Cs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=We.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=We.ROTATE}break;case Cs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=We.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=We.PAN}break;default:this.state=We.NONE}this.state!==We.NONE&&this.dispatchEvent(gu)}function p_(n){switch(this.state){case We.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case We.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case We.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function m_(n){this.enabled===!1||this.enableZoom===!1||this.state!==We.NONE||(n.preventDefault(),this.dispatchEvent(gu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Xd))}function g_(n){this.enabled!==!1&&this._handleKeyDown(n)}function x_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ps.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=We.TOUCH_ROTATE;break;case Ps.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=We.TOUCH_PAN;break;default:this.state=We.NONE}break;case 2:switch(this.touches.TWO){case Ps.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=We.TOUCH_DOLLY_PAN;break;case Ps.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=We.TOUCH_DOLLY_ROTATE;break;default:this.state=We.NONE}break;default:this.state=We.NONE}this.state!==We.NONE&&this.dispatchEvent(gu)}function v_(n){switch(this._trackPointer(n),this.state){case We.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case We.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case We.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case We.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=We.NONE}}function __(n){this.enabled!==!1&&n.preventDefault()}function y_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function b_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ai=Uint8Array,Zr=Uint16Array,M_=Int32Array,$d=new ai([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),qd=new ai([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),S_=new ai([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Yd=function(n,t){for(var e=new Zr(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new M_(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},Zd=Yd($d,2),Jd=Zd.b,w_=Zd.r;Jd[28]=258,w_[258]=28;var Kd=Yd(qd,0),E_=Kd.b,IM=Kd.r,_u=new Zr(32768);for(Ue=0;Ue<32768;++Ue)hs=(Ue&43690)>>1|(Ue&21845)<<1,hs=(hs&52428)>>2|(hs&13107)<<2,hs=(hs&61680)>>4|(hs&3855)<<4,_u[Ue]=((hs&65280)>>8|(hs&255)<<8)>>1;var hs,Ue,no=(function(n,t,e){for(var i=n.length,s=0,r=new Zr(t);s<i;++s)n[s]&&++r[n[s]-1];var a=new Zr(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new Zr(1<<t);var l=15-t;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],f=t-n[s],d=a[n[s]-1]++<<f,u=d|(1<<f)-1;d<=u;++d)o[_u[d]>>l]=c}else for(o=new Zr(i),s=0;s<i;++s)n[s]&&(o[s]=_u[a[n[s]-1]++]>>15-n[s]);return o}),io=new ai(288);for(Ue=0;Ue<144;++Ue)io[Ue]=8;var Ue;for(Ue=144;Ue<256;++Ue)io[Ue]=9;var Ue;for(Ue=256;Ue<280;++Ue)io[Ue]=7;var Ue;for(Ue=280;Ue<288;++Ue)io[Ue]=8;var Ue,Qd=new ai(32);for(Ue=0;Ue<32;++Ue)Qd[Ue]=5;var Ue;var T_=no(io,9,1);var A_=no(Qd,5,1),xu=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},Ai=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},vu=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},R_=function(n){return(n+7)/8|0},C_=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new ai(n.subarray(t,e))};var P_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Ri=function(n,t,e){var i=new Error(t||P_[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Ri),!e)throw i;return i},I_=function(n,t,e,i){var s=n.length,r=i?i.length:0,a=s*8,o=!e,l=t.i,c=o||l!=2,f=t.f||0,d=t.p||0,u=t.b||0,p=t.l,x=t.d,w=t.m,g=t.n;if(!s||f&&!p)return o?new ai(0):e.subarray(0,t.b||0);o&&(e=new ai(s*3));var m=function(St){var Ht=e.length;if(St>Ht){var fe=new ai(Math.max(Ht*2,St));fe.set(e),e=fe}};do{if(!p){f=Ai(n,d,1);var b=Ai(n,d+1,3);if(d+=3,b)if(b==1)p=T_,x=A_,w=9,g=5;else if(b==2){var S=Ai(n,d,31)+257,L=Ai(n,d+10,15)+4,y=S+Ai(n,d+5,31)+1;d+=14;for(var A=new ai(y),P=new ai(19),D=0;D<L;++D)P[S_[D]]=Ai(n,d+D*3,7);d+=L*3;for(var O=xu(P),G=(1<<O)-1,k=no(P,O,1),D=0;D<y;){var F=k[Ai(n,d,G)];d+=F&15;var E=F>>4;if(E<16)A[D++]=E;else{var Z=0,tt=0;for(E==16?(tt=3+Ai(n,d,3),d+=2,Z=A[D-1]):E==17?(tt=3+Ai(n,d,7),d+=3):E==18&&(tt=11+Ai(n,d,127),d+=7);tt--;)A[D++]=Z}}var ht=A.subarray(0,S),J=A.subarray(S);w=xu(ht),g=xu(J),p=no(ht,w,1),x=no(J,g,1)}else Ri(1);else{var E=R_(d)+4,_=n[E-4]|n[E-3]<<8,T=E+_;if(T>s){l&&Ri(0);break}c&&m(u+_),e.set(n.subarray(E,Math.min(T,E+e.length-u)),u),t.b=u+=_,t.p=d=T*8,t.f=f;continue}if(d>a){l&&Ri(0);break}}c&&m(u+131072);for(var et=(1<<w)-1,nt=(1<<g)-1,Ct=d;;Ct=d){var Z=p[vu(n,d)&et],At=Z>>4;if(d+=Z&15,d>a){l&&Ri(0);break}if(Z||Ri(2),At<256)e[u++]=At;else if(At==256){Ct=d,p=null;break}else{var Ft=At-254;if(At>264){var D=At-257,qt=$d[D];Ft=Ai(n,d,(1<<qt)-1)+Jd[D],d+=qt}var Xt=x[vu(n,d)&nt],it=Xt>>4;Xt||Ri(3),d+=Xt&15;var J=E_[it];if(it>3){var qt=qd[it];J+=vu(n,d)&(1<<qt)-1,d+=qt}if(d>a){l&&Ri(0);break}c&&m(u+131072);var ct=u+Ft;if(u<J){var Rt=r-J,Ot=Math.min(J,ct);for(Rt+u<0&&Ri(3);u<Ot;++u)e[u]=i[Rt+u]}for(;u<ct;++u)e[u]=e[u-J]}}t.l=p,t.p=Ct,t.b=u,t.f=f,p&&(f=1,t.m=w,t.d=x,t.n=g)}while(!f&&(c||u<e.length));return u!=e.length&&o?C_(e,0,u):e.subarray(0,u)};var L_=new ai(0);var D_=function(n,t){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&Ri(6,"invalid zlib data"),(n[1]>>5&1)==+!t&&Ri(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function tp(n,t){return I_(n.subarray(D_(n,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var N_=typeof TextDecoder!="undefined"&&new TextDecoder,U_=0;try{N_.decode(L_,{stream:!0}),U_=1}catch{}var cn={far:[-1300,-925,1800,1700],near:[-310,-125,460,230],shore:[-352,-111,512,256],quay:[-256,72.14,-256,75.5,-250.5,75.5,-249.5,71.5,-247.5,70.5,-247,69,-247,69,-244.5,69.5,-243.5,68.5,-238,61,-237,62.5,-233.5,60.5,-228.5,56,-231.5,60,-227.5,59,-228.5,56,-220.5,56,-220.5,53,-217,53,-218,56,-217,56,-207.8,41.87,-202,48.5,-202,47,-197.98,38.47,-196,46,-190.5,44,-186,43,-190,45.5,-185.5,45,-172.5,44,-183.5,45.5,-172.5,45.5,-152.5,39,-157.5,42.5,-152.5,40,-149,37,-148,38.5,-142.5,35.5,-143.83,27.87,-140.5,35.5,-137,32,-127.71,15.74,-134,29.5,-119.5,19.5,-113,14.5,-112.5,16,-109.5,15,-100,12.5,-109,17.5,-98.5,16,-87.07,3.02,-91,12.5,-61,2.5,-47.5,-4.5,-50.5,-.5,-46.5,-3,-47.5,-4.5,-43,-7.5,-43.5,-9,-43.5,-9,-42,-10,-43,-11,-41,-12.5,-39.5,-10,-34.5,-13,-37.05,-21.47,-31,-16,-29,-20.5,-23.5,-25.5,-24.5,-23,-22.5,-24.5,-18,-30,-21,-26,-17,-29,-18.27,-39.54,-15.5,-31.5,-6.5,-40,-6.5,-40,-5,-38,-1.5,-40.5,5.5,-35.5,3.5,-33,5,-33.5,5.5,-35.5,7.5,-35.5,7,-36.5,1,-42,5.5,-43.5,5.5,-45.5,10.5,-46,10.5,-43.5,15.5,-43.5,21,-44,20.5,-42,22.5,-41.5,46.98,-28.4,24,-38.5,47,-18,60.27,-23.14,55.5,-17,63,-12,63,-8.5,60.5,-10,60,-9,63,-8.5,64,-7.5,65,-8,68,12.5,65.5,6,65.5,9.5,65.5,6,68,12.5,71,14,68,.5,72,15.07,72,-12.46,63,-12,69.44,-16.31,67.91,-18,50.5,-21.5,53,-28.84,50.69,-29.25,50.5,-21.5,49.13,-29.13,46.98,-28.4,26,-41,33.61,-42.48,32.49,-45.24,24,-43.5,27.7,-50.31,25.53,-51.1,23,-43.5,21.77,-51.71,21,-44,3.24,-52.91,10.5,-46,11.25,-53.71,.02,-50.98,5.5,-45.5,1.19,-51.94,5.5,-45.5,.02,-50.98,-1.16,-49.45,1,-42,-2.83,-48.74,-4.17,-47.77,-6.5,-40,-6.99,-47.73,-8.5,-47.49,-6.5,-40,-11.24,-46.13,-18.27,-39.54,-16.5,-32,-19.73,-39.04,-21.66,-37.78,-23.5,-25.5,-26.92,-32.99,-30.08,-29.58,-29,-20.5,-34.49,-25.98,-35.76,-24.28,-41,-12.5,-42.17,-20.16,-45.02,-19.13,-43,-11,-49.28,-15.53,-50.35,-13.46,-43,-11,-50.35,-13.46,-50.78,-11.63,-51.5,-2.5,-64.05,-4.65,-61,2.5,-92,9,-89.05,1.83,-90.54,1.39,-92,9,-92.09,1.25,-94.38,1.62,-100,12.5,-105.03,6.6,-106.27,7.96,-113,14.5,-121.69,8.73,-119,16,-120,16.5,-124.13,9.94,-125.85,11.42,-120,16.5,-127.07,13.33,-127.71,15.74,-135,28.5,-137.84,21.29,-139.78,22.4,-135,28.5,-141.33,24.02,-143.21,27.25,-142.5,35.5,-147.5,29.4,-149,37,-149,37,-149.92,29.3,-152.15,29.92,-152.5,39,-156.97,32.67,-158.78,34.48,-172.5,44,-175.47,36.84,-177.07,37.75,-183.5,43,-179.85,36.17,-181.99,35.4,-186,43,-187.55,35.41,-189.86,36.29,-190.5,44,-192.41,36.49,-197.98,38.47,-202,47,-206.16,40.46,-207.8,41.87,-213,51,-215.61,43.7,-218.83,45.25,-220.5,53,-224.81,46.56,-226.61,48.25,-228.5,56,-231.51,48.86,-233.81,50.37,-234.5,58.5,-238.51,51.87,-240.57,53.69,-250.04,60.85,-243.5,65,-248.63,59.19,-243.5,65,-250.04,60.85,-250.73,62.21,-256,72.14,-256.18,67.57,-256.8,68.91,-256,72.14,-256.8,68.91,-257.99,73.51,-256,72.14,-250.5,75.5,-249.5,71.5,-247,69,-243.5,68.5,-243.5,65,-238,61,-233.5,60.5,-234.5,58.5,-231.5,60,-228.5,56,-232.5,58,-218,56,-217,53,-218.5,53,-190,45.5,-186,43,-190.5,44,-183.5,45.5,-172.5,44,-183.5,43,-158.78,34.48,-157.5,42.5,-152.5,39,-143.21,27.25,-137,32,-135,28.5,-127.71,15.74,-119.5,19.5,-120,16.5,-109,17.5,-100,12.5,-109.5,15,-52.81,-10.13,-51.5,-2.5,-47.5,-4.5,-50.5,-.5,-47.5,-4.5,-51.5,-2.5,-50.78,-11.63,-43.5,-9,-43,-11,-41,-12.5,-34.5,-13,-34.5,-14,-24.5,-23,-23.5,-25.5,-26,-23,-21,-26,-18,-30,-22,-27,7.5,-35.5,5.5,-35.5,5,-33.5,10.5,-46,15.5,-43.5,16,-44.5,21,-44,22.5,-41.5,23,-43.5,46.98,-28.4,47,-18,50.5,-21.5,60.5,-10,63,-8.5,63,-9.5,65.5,6,71,14,68,.5,66.5,-7,72,-12.46,70.58,-13.59,63,-12,67.91,-18,60.27,-23.14,49.13,-29.13,50.5,-21.5,50.69,-29.25,24,-43.5,32.49,-45.24,29.54,-48.92,16,-44.5,21.77,-51.71,15.14,-52.2,1.19,-51.94,5.5,-45.5,3.24,-52.91,-6.5,-40,-8.5,-47.49,-11.24,-46.13,-16.5,-32,-21.66,-37.78,-24.39,-34.36,-26,-23,-30.08,-29.58,-34.49,-25.98,-43,-11,-45.02,-19.13,-48.25,-16.7,-92,9,-90.54,1.39,-92.09,1.25,-105.03,6.6,-100,12.5,-103.78,5.74,-124.13,9.94,-119,16,-121.69,8.73,-120,16.5,-125.85,11.42,-127.07,13.33,-135,28.5,-139.78,22.4,-141.33,24.02,-149,37,-152.15,29.92,-156.97,32.67,-177.81,37.75,-172.5,44,-177.07,37.75,-186,43,-181.99,35.4,-187.55,35.41,-202,47,-204.03,39.52,-206.16,40.46,-224.81,46.56,-220.5,53,-222.75,45.58,-231.51,48.86,-228.5,56,-229.27,48.29,-238.51,51.87,-234.5,58.5,-237.12,51.21,-248.63,59.19,-243.5,65,-242.56,54.73,-256.18,67.57,-256,72.14,-249.5,71.5,-252.38,63.42,-249.5,71.5,-247,69,-233.81,50.37,-232.5,58,-228.5,56,-218.83,45.25,-217,53,-213,51,-156.97,32.67,-152.5,39,-149,37,-143.83,27.87,-137,32,-143.21,27.25,-106.27,7.96,-109.5,15,-100,12.5,-50.78,-11.63,-47.5,-4.5,-43.5,-9,-31,-16,-37.05,-21.47,-34.5,-14,-30.08,-29.58,-26,-23,-23.5,-25.5,-24.39,-34.36,-18,-30,-16.5,-32,3.5,-33,5.5,-35.5,-1.5,-40.5,21.77,-51.71,16,-44.5,21,-44,25.53,-51.1,23,-43.5,24,-43.5,24,-38.5,33.71,-40.23,26,-41,63,-9.5,63,-8.5,65,-8,72,15.07,68,.5,71,14,53,-28.84,50.5,-21.5,54.42,-28.19,24,-43.5,29.54,-48.92,27.7,-50.31,10.5,-46,3.24,-52.91,5.5,-45.5,-6.99,-47.73,-6.5,-40,-4.73,-47.54,-22,-27,-24.39,-34.36,-26.92,-32.99,-43,-11,-48.25,-16.7,-49.28,-15.53,-92,9,-94.38,1.62,-103.78,5.74,-121.69,8.73,-113,14.5,-113.35,6.76,-140.5,35.5,-143.83,27.87,-142.5,35.5,-157.5,42.5,-158.78,34.48,-159.69,34.93,-190.5,44,-189.86,36.29,-192.41,36.49,-222.75,45.58,-220.5,53,-218.83,45.25,-234.5,58.5,-233.81,50.37,-237.12,51.21,-256.18,67.57,-249.5,71.5,-252.38,63.42,-250.73,62.21,-247,69,-243.5,65,-217,53,-218.83,45.25,-218.5,53,-157.5,42.5,-159.69,34.93,-172.5,44,-145.51,28.36,-142.5,35.5,-143.83,27.87,-103.78,5.74,-100,12.5,-92,9,-64.05,-4.65,-51.5,-2.5,-55.11,-9.36,-34.49,-25.98,-29,-20.5,-26,-23,-1.5,-40.5,5.5,-35.5,1,-42,21.77,-51.71,23,-43.5,25.53,-51.1,55.5,-17,60.27,-23.14,50.5,-21.5,63,-12,63,-9.5,65,-8,68,.5,72,-12.46,66.5,-7,54.42,-28.19,50.5,-21.5,60.27,-23.14,32.49,-45.24,24,-43.5,26,-41,-2.83,-48.74,1,-42,-1.16,-49.45,-19.73,-39.04,-16.5,-32,-18.27,-39.54,-42.17,-20.16,-41,-12.5,-39.32,-20.06,-113.35,6.76,-113,14.5,-108.14,7.37,-137.84,21.29,-135,28.5,-134.97,20.75,-149.92,29.3,-149,37,-147.5,29.4,-202,47,-197.98,38.47,-204.03,39.52,-228.5,56,-226.61,48.25,-229.27,48.29,-247,69,-250.73,62.21,-252.38,63.42,-242.56,54.73,-238,61,-240.57,53.69,-202,48.5,-207.8,41.87,-213,51,-174.02,36.4,-172.5,44,-159.69,34.93,-87.07,3.02,-61,2.5,-64.05,-4.65,-45.02,-19.13,-43,-11,-41,-12.5,-26.92,-32.99,-23.5,-25.5,-22,-27,-4.17,-47.77,-1.5,-40.5,1,-42,70.58,-13.59,65,-8,66.5,-7,-1.5,-40.5,-4.73,-47.54,-6.5,-40,-47.5,-4.5,-50.78,-11.63,-52.81,-10.13,-189.86,36.29,-190.5,44,-186,43,-238,61,-242.56,54.73,-243.5,65,-175.47,36.84,-172.5,44,-174.02,36.4,-91,12.5,-87.07,3.02,-92,9,-24.39,-34.36,-22,-27,-18,-30,-1.16,-49.45,1,-42,5.5,-45.5,65,-8,70.58,-13.59,63,-12,-213,51,-207.8,41.87,-215.61,43.7,-240.57,53.69,-238,61,-234.5,58.5,-172.5,44,-177.81,37.75,-183.5,43,-15.5,-31.5,-18.27,-39.54,-16.5,-32,69.44,-16.31,63,-12,70.58,-13.59,-197.98,38.47,-202,47,-196,46,-233.81,50.37,-234.5,58.5,-232.5,58,24,-38.5,46.98,-28.4,33.71,-40.23,-226.61,48.25,-228.5,56,-220.5,53,33.61,-42.48,26,-41,33.71,-40.23,-218.83,45.25,-220.5,53,-218.5,53,16,-44.5,15.14,-52.2,10.5,-46,-181.99,35.4,-186,43,-183.5,43,13.46,-53.16,10.5,-46,15.14,-52.2,-179.85,36.17,-183.5,43,-177.81,37.75,11.25,-53.71,10.5,-46,13.46,-53.16,-147.5,29.4,-142.5,35.5,-145.51,28.36,-4.73,-47.54,-1.5,-40.5,-4.17,-47.77,-134,29.5,-134.97,20.75,-135,28.5,-29,-20.5,-35.76,-24.28,-37.05,-21.47,-134.97,20.75,-134,29.5,-127.71,15.74,-39.32,-20.06,-34.5,-14,-37.05,-21.47,-124.13,9.94,-120,16.5,-119,16,-34.5,-14,-39.32,-20.06,-41,-12.5,-109.5,15,-108.14,7.37,-113,14.5,-51.5,-2.5,-52.81,-10.13,-55.11,-9.36,-108.14,7.37,-109.5,15,-106.27,7.96,-89.05,1.83,-92,9,-87.07,3.02],wall:[-256,72.14,-256,75.5,-250.5,75.5,-249.5,71.5,-247.5,70.5,-247,69,-244.5,69.5,-243.5,68.5,-243.5,65,-238,61,-237,62.5,-233.5,60.5,-234.5,58.5,-232.5,58,-231.5,60,-227.5,59,-228.5,56,-220.5,56,-220.5,53,-218.5,53,-218,56,-217,56,-217,53,-213,51,-202,48.5,-202,47,-196,46,-190.5,44,-190,45.5,-185.5,45,-186,43,-183.5,43,-183.5,45.5,-172.5,45.5,-172.5,44,-157.5,42.5,-152.5,40,-152.5,39,-149,37,-148,38.5,-142.5,35.5,-140.5,35.5,-137,32,-135,28.5,-134,29.5,-119.5,19.5,-120,16.5,-119,16,-113,14.5,-112.5,16,-109.5,15,-109,17.5,-98.5,16,-100,12.5,-92,9,-91,12.5,-61,2.5,-51.5,-2.5,-50.5,-.5,-46.5,-3,-47.5,-4.5,-43,-7.5,-43.5,-9,-42,-10,-43,-11,-41,-12.5,-39.5,-10,-34.5,-13,-34.5,-14,-31,-16,-29,-20.5,-26,-23,-24.5,-23,-22.5,-24.5,-23.5,-25.5,-22,-27,-21,-26,-17,-29,-18,-30,-16.5,-32,-15.5,-31.5,-6.5,-40,-5,-38,-1.5,-40.5,3.5,-33,5,-33.5,7.5,-35.5,7,-36.5,5.5,-35.5,1,-42,5.5,-43.5,5.5,-45.5,10.5,-46,10.5,-43.5,15.5,-43.5,16,-44.5,21,-44,20.5,-42,22.5,-41.5,23,-43.5,24,-43.5,26,-41,24,-38.5,47,-18,50.5,-21.5,55.5,-17,63,-12,63,-9.5,60.5,-10,60,-9,63,-8.5,64,-7.5,65,-8,66.5,-7,68,.5,65.5,6,65.5,9.5,68,12.5,71,14,72,15.07,72,-12.46,70.58,-13.59,69.44,-16.31,67.91,-18,60.27,-23.14,54.42,-28.19,53,-28.84,50.69,-29.25,49.13,-29.13,46.98,-28.4,33.71,-40.23,33.61,-42.48,32.49,-45.24,29.54,-48.92,27.7,-50.31,25.53,-51.1,21.77,-51.71,15.14,-52.2,13.46,-53.16,11.25,-53.71,3.24,-52.91,1.19,-51.94,.02,-50.98,-1.16,-49.45,-2.83,-48.74,-4.17,-47.77,-4.73,-47.54,-6.99,-47.73,-8.5,-47.49,-11.24,-46.13,-18.27,-39.54,-19.73,-39.04,-21.66,-37.78,-24.39,-34.36,-26.92,-32.99,-30.08,-29.58,-34.49,-25.98,-35.76,-24.28,-37.05,-21.47,-39.32,-20.06,-42.17,-20.16,-45.02,-19.13,-48.25,-16.7,-49.28,-15.53,-50.35,-13.46,-50.78,-11.63,-52.81,-10.13,-55.11,-9.36,-64.05,-4.65,-87.07,3.02,-89.05,1.83,-90.54,1.39,-92.09,1.25,-94.38,1.62,-103.78,5.74,-105.03,6.6,-106.27,7.96,-108.14,7.37,-113.35,6.76,-121.69,8.73,-124.13,9.94,-125.85,11.42,-127.07,13.33,-127.71,15.74,-134.97,20.75,-137.84,21.29,-139.78,22.4,-141.33,24.02,-143.21,27.25,-143.83,27.87,-145.51,28.36,-147.5,29.4,-149.92,29.3,-152.15,29.92,-156.97,32.67,-158.78,34.48,-159.69,34.93,-174.02,36.4,-175.47,36.84,-177.07,37.75,-177.81,37.75,-179.85,36.17,-181.99,35.4,-187.55,35.41,-189.86,36.29,-192.41,36.49,-197.98,38.47,-204.03,39.52,-206.16,40.46,-207.8,41.87,-215.61,43.7,-218.83,45.25,-222.75,45.58,-224.81,46.56,-226.61,48.25,-229.27,48.29,-231.51,48.86,-233.81,50.37,-237.12,51.21,-238.51,51.87,-240.57,53.69,-242.56,54.73,-248.63,59.19,-250.04,60.85,-250.73,62.21,-252.38,63.42,-256.18,67.57,-256.8,68.91,-257.99,73.51,-256,72.14],houses:[[-17,-56.5,6.5,5,141,1.36,2.87,19.6,-6.5,-40],[-245,49,9.5,5.5,150,.74,1.35,13.9,-238,61],[-254.5,54,8.5,5.5,155,.75,1.06,15.6,-243.5,65],[-127,11,9,7,147,.45,.82,8.9,-120,16.5],[14,-83,3,3,48,7.43,7.9,37.2,10.5,-46],[20,-82,4,3,41,7.72,8.19,37.2,10.5,-46],[15,-61.5,7.5,2.5,20,1.53,2.58,16.1,10.5,-46],[13,-53,9,4.5,2,.45,.9,7.4,10.5,-46],[18,-64.5,8.5,4.5,23,2.04,4.28,20,10.5,-46],[52,-53.5,4.5,4,120,5.12,7.6,28.8,26,-41],[33.5,-50.5,6.5,4.5,34,.74,1.42,11.8,24.29,-43.13],[27,-55.5,8.5,5,23,.83,1.89,12.4,24,-43.5],[38.5,-46,4,6.5,122,.8,1.77,13.5,26,-41],[5.5,-49.5,3,4.5,74,.45,.45,4,5.9,-45.54],[-9,-43.5,4,3.5,54,.45,.54,4.3,-6.5,-40],[-3.5,-51,10.5,5,150,.52,1.01,10.1,1,-42],[34.5,-66.5,4.5,2.5,31,4.98,6.31,25.3,24,-43.5],[-10,-61,2.5,2.5,61,2.28,3.08,21.3,-6.5,-40],[46.5,-57,9,4,30,3.99,7.06,26,26,-41],[22,-72.5,7.5,3.5,27,5.37,7.08,28.5,19.17,-44.18],[-3,-45.5,6.5,2,148,.45,.41,5.2,-1.5,-40.5],[56,-49.5,6.5,3.5,42,5.29,7.16,28.5,50.5,-21.5],[-6,-57,4,4,148,1.17,1.97,16.3,5.5,-45.5],[64.5,-22,7.5,6,134,.68,1.31,9.2,59.42,-14.38],[45.5,-52.5,4.5,2.5,35,3.06,4.63,22.6,26,-41],[51.5,-47,3,8,133,3.46,4.82,24.6,35.1,-28.6],[36,-42,6,4,33,.5,1.01,10,26,-41],[-41.5,-19,5.5,5,153,.45,.7,6.5,-41,-12.5],[-98,-0,5,5,82,.57,.75,10.7,-93.73,9.76],[-160.5,27,4,3.5,163,.7,.79,14.4,-152.5,39],[123,60,9,3,55,1.64,3.26,14.8,117,73.5],[-86,9,10.5,3,161,.45,.39,1.7,-85.45,10.65],[-158,21,4.5,1.5,64,.79,1.16,18.4,-149,37],[-87.5,-3,7.5,5,159,.65,.77,12.8,-92,9],[57,-70.5,5.5,8,47,10.02,11.38,42.6,24,-43.5],[30,-46.5,6,4.5,30,.45,.77,6.6,24.88,-42.4],[-78,-6,6,5.5,159,.67,.89,13.4,-73.75,6.75],[-117,5.5,6.5,6,158,.46,.83,9.7,-114.65,14.91],[-150.5,25,7.5,6,147,.58,.79,12.1,-149,37],[-189,33,5.5,5,171,.64,.94,10.4,-186,43],[-167.5,42,9,1.5,174,.45,.36,1.5,-167.35,43.49],[41,-75,5.5,5,39,8.69,9.77,35.8,24,-43.5],[115.5,57.5,6.5,5.5,57,1.35,2.98,16,115.5,73.5],[-223,38,5,5,170,.79,1.53,15.2,-220.5,53],[-176,42,4,2.5,179,.45,.39,3.5,-176,45.5],[22,-51,4.5,3.5,110,.45,.82,7.1,21,-44],[25.5,-50,4,3,111,.45,.78,6.7,24,-43.5],[-108.5,2,6.5,6.5,70,.62,.9,13,-109.5,15],[-169.5,30.5,5.5,8,83,.65,.85,13.1,-168.19,43.57],[-36,-23,7,5.5,52,.45,.72,7.4,-29.23,-19.99],[-159,31.5,5,3,167,.51,.7,9.9,-152.5,39],[-179.5,30.5,7,6.5,174,.69,1.14,13.1,-183.5,43],[131,53.5,7.5,4,110,4.41,9.13,24.3,119.21,74.73],[-233,42,6,7,66,.8,1.6,14.7,-228.5,56],[100,-16,8,5,49,5.4,5.98,34.7,66.5,-7],[-71,-9,7,6,160,.69,1.04,14.1,-66.55,4.35],[-237.5,42,5,2.5,70,1.01,1.95,16.6,-228.5,56],[-209.5,37,6,5.5,170,.65,.96,12.5,-202,47],[-218,37.5,4.5,5,171,.74,1.19,14.4,-213,51],[-65.5,2,2.5,10.5,67,.45,.39,1.9,-64.9,3.8],[-54,-15.5,6.5,5,65,.55,.98,11.9,-43,-11],[-60.5,-11.5,8,5,158,.57,.88,12.2,-54.84,-.74],[-103.5,13.5,7.5,3,165,.45,.37,3.2,-103.05,16.65],[-30.5,-28.5,8,7.5,139,.45,.73,7.1,-26,-23],[130,30,10,9.5,124,7.61,10.21,40.9,92.68,46.79],[-135,16.5,7.5,6,145,.51,.8,11.3,-128.6,25.78],[-215,32,4.5,4,81,1.05,1.96,19,-210.8,50.5],[-193.5,34,2,2,80,.7,.79,10.4,-190.5,44],[-48,-16.5,5,3.5,155,.45,.72,7.4,-43,-11],[27.5,-39,2.5,2,41,.45,.42,2.4,25.61,-40.51],[40,-30.5,2.5,2,132,.45,.47,4.7,36.89,-27.01],[25.5,-78,3.5,3,50,7.54,8.2,34.3,21,-44],[51,-29.5,3,2,133,.56,.81,8,50.5,-21.5],[48.5,-33,4.5,3,46,.61,1.08,11.7,50.5,-21.5],[51.5,-35.5,4.5,3.5,45,.97,1.81,14,50.5,-21.5],[54.5,-38,5,3.5,44,1.47,2.84,17,50.5,-21.5],[57,-40.5,5,4,44,2.24,4.21,20.1,50.5,-21.5],[57,-35.5,2.5,3.5,44,1.33,2.31,15.4,50.5,-21.5]],street:[[-259,64],[-254.82,62.88],[-250.77,61.48],[-247.26,58.94],[-243.74,56.41],[-240.23,53.88],[-236.48,51.74],[-232.61,49.8],[-228.62,48.2],[-224.38,47.3],[-220.15,46.39],[-215.91,45.48],[-211.68,44.57],[-207.45,43.67],[-203.21,42.76],[-198.98,41.85],[-194.74,40.94],[-190.51,40.04],[-186.24,39.34],[-181.93,38.96],[-177.62,38.57],[-173.3,38.19],[-168.99,37.8],[-164.68,37.42],[-160.36,37.03],[-156.14,36.11],[-152.07,34.72],[-148.27,32.65],[-144.47,30.57],[-140.8,28.3],[-137.26,25.8],[-133.73,23.29],[-130.19,20.79],[-126.66,18.29],[-123.12,15.79],[-119.29,13.81],[-115.32,12.08],[-111.21,10.77],[-107.02,9.66],[-102.83,8.56],[-98.65,7.46],[-94.46,6.36],[-90.27,5.26],[-86.08,4.15],[-81.89,3.05],[-77.71,1.95],[-73.63,.52],[-69.62,-1.13],[-65.62,-2.77],[-61.62,-4.42],[-57.66,-6.18],[-53.81,-8.15],[-49.95,-10.12],[-46.09,-12.09],[-42.24,-14.06],[-38.38,-16.03],[-34.66,-18.2],[-31.33,-20.97],[-28,-23.75],[-24.68,-26.52],[-21.35,-29.29],[-18.02,-32.06],[-14.7,-34.84],[-11.37,-37.61],[-8,-40.32],[-4.37,-42.67],[-.73,-45.03],[3.39,-46.21],[7.62,-47.1],[11.91,-47.5],[16.24,-47.5],[20.53,-47.29],[24.55,-45.68],[28.26,-43.46],[31.93,-41.17],[35.38,-38.55],[38.73,-35.8],[42.07,-33.06],[45.42,-30.31],[48.77,-27.57],[52.12,-24.82],[55.47,-22.08],[58.87,-19.4],[62.44,-16.95],[66.01,-14.5],[70.26,-13.68],[74.51,-12.86],[78.77,-12.05],[82.92,-10.82],[86.5,-8.5]],coast:[[-256,75.5],[-253,75.5],[-250.38,75.01],[-249.65,72.1],[-247.46,70.37],[-245.47,69.31],[-243.5,67.9],[-243.42,64.94],[-241,63.18],[-238.57,61.41],[-236.57,62.26],[-233.97,60.77],[-234.28,58.45],[-231.98,59.04],[-229.63,59.53],[-227.75,58.24],[-227.86,56],[-224.86,56],[-221.86,56],[-220.5,54.36],[-218.86,53],[-218.07,55.61],[-217,54.4],[-215.57,52.28],[-212.87,50.97],[-209.95,50.31],[-207.02,49.64],[-204.1,48.98],[-202,47.65],[-199.68,46.61],[-196.72,46.12],[-193.87,45.23],[-191.05,44.2],[-189.17,45.41],[-186.19,45.08],[-185.76,43],[-183.5,43.74],[-182.26,45.5],[-179.26,45.5],[-176.26,45.5],[-173.26,45.5],[-171.76,43.93],[-168.78,43.63],[-165.79,43.33],[-162.81,43.03],[-159.82,42.73],[-156.9,42.2],[-154.22,40.86],[-152.43,38.96],[-149.83,37.47],[-147.79,38.38],[-145.15,36.95],[-142.52,35.51],[-139.81,34.81],[-137.69,32.69],[-135.99,30.24],[-134.29,29.21],[-131.87,28.03],[-129.4,26.33],[-126.93,24.63],[-124.46,22.92],[-121.99,21.22],[-119.52,19.52],[-119.99,16.57],[-117.24,15.56],[-114.33,14.83],[-112.46,15.99],[-109.61,15.04],[-108.67,17.45],[-105.7,17.03],[-102.73,16.6],[-99.76,16.18],[-99.18,14.41],[-99.16,12.13],[-96.41,10.93],[-93.66,9.73],[-91.67,10.14],[-90.48,12.33],[-87.64,11.38],[-84.79,10.43],[-81.94,9.48],[-79.1,8.53],[-76.25,7.58],[-73.41,6.64],[-70.56,5.69],[-67.71,4.74],[-64.87,3.79],[-62.02,2.84],[-59.3,1.6],[-56.64,.21],[-53.99,-1.19],[-51.42,-2.33],[-49.69,-1],[-47.15,-2.59],[-47.14,-4.74],[-44.64,-6.4],[-43.32,-8.47],[-42.45,-10.45],[-41.22,-12.34],[-39.6,-10.16],[-37.09,-11.45],[-34.52,-12.99],[-32.78,-14.98],[-30.61,-16.87],[-29.4,-19.61],[-27.45,-21.8],[-24.88,-23],[-22.58,-24.58],[-22.29,-26.71],[-20.06,-26.7],[-17.66,-28.5],[-17.55,-30.6],[-15.4,-31.59],[-13.22,-33.65],[-11.04,-35.71],[-8.86,-37.77],[-6.68,-39.83],[-4.79,-38.15],[-2.35,-39.89],[-.42,-38.87],[1.25,-36.38],[2.91,-33.88],[5.28,-33.73],[7.43,-35.64],[5.36,-35.7],[3.66,-38.16],[1.95,-40.63],[2.26,-42.42],[5.11,-43.37],[6.09,-45.56],[9.07,-45.86],[10.5,-44.44],[12.56,-43.5],[15.53,-43.56],[17.94,-44.31],[20.92,-44.01],[21.33,-41.79],[22.94,-43.24],[25.09,-42.14],[25.04,-39.8],[25,-37.61],[27.24,-35.62],[29.47,-33.62],[31.71,-31.62],[33.95,-29.63],[36.19,-27.63],[38.43,-25.64],[40.67,-23.64],[42.91,-21.64],[45.15,-19.65],[47.37,-18.37],[49.49,-20.49],[51.67,-20.45],[53.9,-18.44],[56.21,-16.53],[58.7,-14.87],[61.2,-13.2],[63,-11.17],[61.69,-9.76],[60.66,-8.89],[63.44,-8.06],[65.91,-7.39],[66.95,-4.75],[67.54,-1.81],[67.73,1.08],[66.49,3.81],[65.5,6.6],[65.56,9.58],[67.48,11.88],[69.96,13.48],[72.26,15.34],[74.31,17.53],[76.36,19.72],[78.41,21.91],[80.06,24.42],[81.68,26.94],[83.31,29.46],[84.94,31.98],[86.56,34.5],[88.19,37.02],[89.5,39.71],[90.73,42.45],[91.96,45.19],[93,47.96],[93,50.96],[91.36,53.47],[91,56.36],[92.58,58.88],[94.69,60.99],[96.94,62.97],[99.19,64.95],[101.45,66.93],[103.7,68.91],[105.31,71.07],[104.89,73.7],[107.58,75.04],[109.94,75.27],[111.93,73.5],[114.93,73.5],[117.82,73.95],[120.44,75.41],[122.3,77.6],[123.64,80.28],[124.98,82.96]]};var Mu=720,Su=680,wu=460,Eu=230,ap,op,ks,[so,Tc,Tu,lp]=cn.far,[yu,bu,ep,np]=cn.near;async function cp(n,t,e){let i=0,s=S=>(e&&e(++i/(t?12:18)),S),r=t?2048:4096,a=fetch(n+"world.json").then(S=>{if(!S.ok)throw new Error("map "+S.status);return S.json()}).then(S=>{let L=atob(S.data),y=new Uint8Array(L.length);for(let A=0;A<y.length;A++)y[A]=L.charCodeAt(A);return y}).then(s),o=S=>new Promise((L,y)=>{let A=new Image;A.onload=()=>(A.decode?A.decode().catch(()=>0):Promise.resolve()).then(()=>L(A)),A.onerror=()=>y(new Error(S)),A.src=n+S}).then(L=>{let y=L;L.width>r&&(y=document.createElement("canvas"),y.width=r,y.height=Math.round(L.height*r/L.width),y.getContext("2d").drawImage(L,0,0,y.width,y.height));let A=new An(y);return A.flipY=!1,A.needsUpdate=!0,A.anisotropy=t?2:8,s(A)}),l=S=>(S.colorSpace=Dn,S),c={},f=["stone","ruin","plaster","brick","roof","quay"],d=Promise.all(f.flatMap(S=>t?[S]:[S,S+"_n"]).map(S=>o("mat/"+S+".webp").then(L=>{L.wrapS=L.wrapT=_i,L.flipY=!1,S.endsWith("_n")||(L.colorSpace=Dn),c[S]=L}))),[u,p,x,w,g,m]=await Promise.all([a,o("far.webp").then(l),o("near.webp").then(l),o("leaf.webp"),o("depth.png"),o("depthfar.png")]);await d;let b=tp(u),E=new Uint16Array(b.buffer,b.byteOffset,b.byteLength>>1),_=0,T=(S,L)=>{let y=new Float32Array(S*L);for(let A=0;A<L;A++){let P=0;for(let D=0;D<S;D++)P=P+E[_++]&65535,y[A*S+D]=(P/10-40)/2}return y};ap=T(Mu,Su),op=T(wu,Eu),ks=E.slice(_),w.wrapS=w.wrapT=_i,g.anisotropy=m.anisotropy=1;for(let S of[g,m])S.generateMipmaps=!1,S.minFilter=on;return{far:p,near:x,leaf:w,depth:g,depthFar:m,mat:c}}function ip(n,t,e,i,s){i=Math.max(0,Math.min(t-1.001,i)),s=Math.max(0,Math.min(e-1.001,s));let r=i|0,a=s|0,o=i-r,l=s-a,c=a*t+r;return(n[c]*(1-o)+n[c+1]*o)*(1-l)+(n[c+t]*(1-o)+n[c+t+1]*o)*l}var sp=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function ke(n,t){let e=ip(ap,Mu,Su,(n-so)/Tu*Mu-.5,(t-Tc)/lp*Su-.5),i=Math.min(n-yu,yu+ep-n,t-bu,bu+np-t),s=i<=0?e:e+(ip(op,wu,Eu,(n-yu)/ep*wu-.5,(t-bu)/np*Eu-.5)-e)*sp(0,10,i),r=Math.min(n-so,so+Tu-n,t-Tc);return r<70&&(s=-8+(s+8)*sp(4,70,r)),s}function k_(n){let t=new Zn({color:16777215});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,{tF:{value:n.far},tN:{value:n.near},tL:{value:n.leaf},rF:{value:new Be(...cn.far)},rN:{value:new Be(...cn.near)}}),e.vertexShader=`varying vec3 vW;
`+e.vertexShader.replace("#include <project_vertex>",`vW=(modelMatrix*vec4(transformed,1.)).xyz;
#include <project_vertex>`),e.fragmentShader=`varying vec3 vW; uniform sampler2D tF,tN,tL; uniform vec4 rF,rN;
`+e.fragmentShader.replace("#include <map_fragment>",`
      vec2 a=(vW.xz-rF.xy)/rF.zw, b=(vW.xz-rN.xy)/rN.zw; vec3 g=texture2D(tF,a).rgb;
      float fo=smoothstep(-.002,.022,g.g-g.r); float d=texture2D(tL,vW.xz*.033).r*1.42; g*=mix(1.,d*d,fo*.75);
      vec2 q=min(b,1.-b); float k=smoothstep(0.,.03,min(q.x*2.,q.y)); if(k>0.) g=mix(g,texture2D(tN,b).rgb,k);
      g=max(vec3(0.),mix(vec3(dot(g,vec3(.3,.59,.11))),g,1.12)); g*=mix(1.,.86,fo); diffuseColor.rgb*=g;`)},t}function rp(n,t,e,i,s){let r=[];for(let c=n;c<=t;c+=s)r.push(c);let a=r[r.length-1],o=s;for(;a<i;)o=Math.min(15,o*1.07),a=Math.min(i,a+o),r.push(a);let l=[];for(a=n,o=s;a>e;)o=Math.min(15,o*1.07),a=Math.max(e,a-o),l.unshift(a);return l.concat(r)}function hp(n,t){let e=rp(-262,96,so,so+Tu,t),i=rp(-108,48,Tc,Tc+lp,t),s=e.length,r=i.length,a=new Float32Array(s*r*3),o=[];for(let g=0;g<r;g++)for(let m=0;m<s;m++){let b=(g*s+m)*3;a[b]=e[m],a[b+1]=ke(e[m],i[g]),a[b+2]=i[g]}for(let g=0;g<r-1;g++)for(let m=0;m<s-1;m++){let b=g*s+m,E=b+1,_=b+s,T=_+1;Math.max(a[b*3+1],a[E*3+1],a[_*3+1],a[T*3+1])<-5||(m+g&1?o.push(b,_,E,E,_,T):o.push(b,_,T,b,T,E))}let l=new we;l.setAttribute("position",new Ge(a,3)),l.setIndex(new Ge(new Uint32Array(o),1)),l.computeVertexNormals();let c=k_(n),f=new He(l,c);f.receiveShadow=!0,f.castShadow=!1,f.matrixAutoUpdate=!1;let d=cn.quay,u=new Float32Array(d.length/2*3),p=new Float32Array(u.length);for(let g=0;g<d.length/2;g++)u[g*3]=d[g*2],u[g*3+1]=Zi,u[g*3+2]=d[g*2+1],p[g*3+1]=1;for(let g=0;g<u.length;g+=9)if((u[g+5]-u[g+2])*(u[g+6]-u[g])-(u[g+3]-u[g])*(u[g+8]-u[g+2])<0)for(let b=0;b<3;b++){let E=u[g+3+b];u[g+3+b]=u[g+6+b],u[g+6+b]=E}let x=new we;x.setAttribute("position",new Ge(u,3)),x.setAttribute("normal",new Ge(p,3));let w=new He(x,c);return w.receiveShadow=!0,w.matrixAutoUpdate=!1,[f,w]}var Zi=.46,Ci=(n,t)=>Math.max(Zi,ke(n,t));var nr=new H,Un=new H,up=new ae,oi=new It,Re=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}add(t,e,i,s){let r=t.index?t.toNonIndexed():t,a=r.attributes.position,o=r.attributes.normal,l=r.attributes.uv;up.getNormalMatrix(e),oi.set(i);for(let c=0;c<a.count;c++){let f=s?s(a.getX(c),a.getY(c),a.getZ(c)):1;nr.fromBufferAttribute(a,c).applyMatrix4(e),Un.fromBufferAttribute(o,c).applyMatrix3(up).normalize(),this.p.push(nr.x,nr.y,nr.z),this.n.push(Un.x,Un.y,Un.z),this.c.push(oi.r*f,oi.g*f,oi.b*f),this.u.push(l?l.getX(c):0,l?l.getY(c):0)}return this}quad(t,e,i,s,r,a,o=2,l=1,c=1){oi.set(a);let f=t.distanceTo(e)/o,d=t.distanceTo(s)/o,u=t.clone().applyMatrix4(r),p=e.clone().applyMatrix4(r),x=i.clone().applyMatrix4(r),w=s.clone().applyMatrix4(r);if(Un.copy(p).sub(u).cross(nr.copy(w).sub(u)),Un.lengthSq()<1e-14&&(Un.copy(x).sub(p).cross(nr.copy(w).sub(p)),Un.lengthSq()<1e-14))return this;Un.normalize();for(let[g,m,b,E]of[[u,0,0,l],[p,f,0,l],[x,f,d,c],[u,0,0,l],[x,f,d,c],[w,0,d,c]])this.p.push(g.x,g.y,g.z),this.n.push(Un.x,Un.y,Un.z),this.c.push(oi.r*E,oi.g*E,oi.b*E),this.u.push(m,b);return this}tri(t,e,i,s,r,a=2,o=1){oi.set(r);let l=t.clone().applyMatrix4(s),c=e.clone().applyMatrix4(s),f=i.clone().applyMatrix4(s);Un.copy(c).sub(l).cross(nr.copy(f).sub(l)).normalize();for(let[d,u]of[[l,t],[c,e],[f,i]])this.p.push(d.x,d.y,d.z),this.n.push(Un.x,Un.y,Un.z),this.c.push(oi.r*o,oi.g*o,oi.b*o),this.u.push((u.x+u.z)/a,u.y/a);return this}box(t,e,i,s,r,a,o,l,c=1,f=2){let d=t/2,u=i/2,p=(x,w,g)=>Y(s+x*d,r+(w?e:0),a+g*u);return this.quad(p(-1,0,1),p(1,0,1),p(1,1,1),p(-1,1,1),o,l,f,c,1),this.quad(p(1,0,-1),p(-1,0,-1),p(-1,1,-1),p(1,1,-1),o,l,f,c,1),this.quad(p(1,0,1),p(1,0,-1),p(1,1,-1),p(1,1,1),o,l,f,c,1),this.quad(p(-1,0,-1),p(-1,0,1),p(-1,1,1),p(-1,1,-1),o,l,f,c,1),this.quad(p(-1,1,1),p(1,1,1),p(1,1,-1),p(-1,1,-1),o,l,f),this}geo(){let t=new we,e=(i,s)=>new ue(i,s);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("color",e(this.c,3)),t.setAttribute("uv",e(this.u,2)),t}mesh(t,e=!0,i=!0){let s=new He(this.geo(),t);return s.castShadow=e,s.receiveShadow=i,s.matrixAutoUpdate=!1,s}},Y=(n,t,e)=>new H(n,t,e),pe=(n=0,t=0,e=0,i=0,s=1)=>new se().makeRotationY(i).scale(Y(s,s,s)).setPosition(n,t,e),bt=new se;function kn(n){return()=>(n=n*16807%2147483647,(n-1)/2147483646)}function F_(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Ta(i);return s.wrapS=s.wrapT=_i,s.anisotropy=4,s}function fp(){return F_(64,64,n=>{let t=n.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,64,64)})}var Rc=n=>`vec4(${n.map(t=>t.toFixed(3)).join(",")})`,Ac=[[52,-.1,-1],[33,.28,-.96],[20,-.38,-.92],[13,.62,-.78],[8,-.72,-.69],[5.2,.12,-.99]].map(([n,t,e])=>{let i=Math.hypot(t,e),s=2*Math.PI/n;return{kx:t/i*s,kz:e/i*s,w:Math.sqrt(9.81/2*s)}}),dp={sunny:{a:[.03,.04,.05,.05,.035,.022],foam:0,rip:.42},jugo:{a:[.62,.42,.18,.08,.05,.03],foam:.34,rip:.62},bura:{a:[.08,.16,.34,.3,.18,.09],foam:1,rip:1},storm:{a:[1.05,.78,.5,.28,.15,.08],foam:1.15,rip:.95}},pp=`
  uniform float uA[6], uP[6];
  const vec2 K[6]=vec2[6](${Ac.map(n=>`vec2(${n.kx.toFixed(5)},${n.kz.toFixed(5)})`).join(",")});
  uniform sampler2D uDepth,uDepthF;
  float metres(vec2 p){ vec4 a=${Rc(cn.shore)}, b=${Rc(cn.far)}; vec2 u=(p-a.xy)/a.zw, f=(p-b.xy)/b.zw; vec2 e=min(u,1.-u), g=min(f,1.-f);
    float d=mix(20.,texture2D(uDepthF,f).r*20.,smoothstep(0.,.04,min(g.x,g.y))); return mix(d,texture2D(uDepth,u).r*20.,smoothstep(0.,.02,min(e.x,e.y))); }
  float open(vec2 p){ return .30+.70*smoothstep(-30.,170.,p.y-p.x*.25); }   // the inner bay is sheltered
  float shoal(float d){ return smoothstep(.1,4.5,d); }`;function O_(n){let t=kn(91),e=new Float32Array(n*n),i=[];for(let x=0;x<46;x++){let w=t()*6.283,g=2+Math.pow(t(),1.5)*26,m=Math.round(Math.cos(w)*g),b=Math.round(Math.sin(w)*g);(m||b)&&i.push([m,b,t()*6.283,1/Math.pow(Math.hypot(m,b),1.15)])}let s=Float32Array.from({length:n},(x,w)=>Math.sin(w/n*6.283185)),r=x=>s[(x%n+n)%n];for(let[x,w,g,m]of i){let b=Math.round(g/6.283*n);for(let E=0;E<n;E++)for(let _=0;_<n;_++)e[E*n+_]+=r(_*x+E*w+b)*m}let a=Array.from({length:150},()=>[t()*n,t()*n]),o=16,l=n/o,c=Array.from({length:o*o},()=>[]);a.forEach(x=>c[(x[1]/l|0)*o+(x[0]/l|0)].push(x));let f=new Uint8Array(n*n*4),d=x=>(x+n)%n,u=0;for(let x of e)u=Math.max(u,Math.abs(x));for(let x=0;x<n;x++)for(let w=0;w<n;w++){let g=(x*n+w)*4,m=(e[x*n+d(w+1)]-e[x*n+d(w-1)])*n/256,b=(e[d(x+1)*n+w]-e[d(x-1)*n+w])*n/256,E=1e9,_=1e9,T=w/l|0,S=x/l|0;for(let L=-2;L<=2;L++)for(let y=-2;y<=2;y++)for(let A of c[(S+L+o)%o*o+(T+y+o)%o]){let P=Math.abs(A[0]-w),D=Math.abs(A[1]-x);P>n/2&&(P=n-P),D>n/2&&(D=n-D);let O=Math.hypot(P,D);O<E?(_=E,E=O):O<_&&(_=O)}f[g]=Math.max(0,Math.min(255,128-m*260)),f[g+1]=Math.max(0,Math.min(255,128-b*260)),f[g+2]=128+e[x*n+w]/u*127,f[g+3]=255*Math.max(0,1-Math.min(1,(Math.min(_,1e3)-E)/(n*.05)))}let p=new Ms(f,n,n,Gn);return p.wrapS=p.wrapT=_i,p.magFilter=on,p.minFilter=$i,p.generateMipmaps=!0,p.anisotropy=4,p.needsUpdate=!0,p}function mp(n,t){let e=dp.sunny.a.slice(),i=Ac.map(()=>0),s=O_(t==="low"?128:256),r=new Ms(new Uint8Array(4),1,1);r.needsUpdate=!0;let a={uA:{value:e},uP:{value:i},uTime:{value:0},uFoam:{value:0},uRip:{value:.4},uWind:{value:new Ut(-.7,-.7)},uGlow:{value:0},uSunDir:{value:new H(.5,.7,.4)},uSun:{value:new It(1,1,1)},uAmb:{value:new It(1,1,1)},uMurk:{value:0},uTop:{value:new It},uHor:{value:new It},uFogColor:{value:new It},uFogDensity:{value:6e-4},uDepth:{value:n.depth},uDepthF:{value:n.depthFar},tN:{value:n.near},tF:{value:n.far},tR:{value:s},tM:{value:r},uMir:{value:0},uRes:{value:new Ut(1,1)}},o=new rn({uniforms:a,transparent:!0,defines:t==="low"?{LOW:1}:{},vertexShader:`${pp} varying vec3 vP; varying float vC;
      void main(){ vec4 w=modelMatrix*vec4(position,1.); float d=metres(w.xz), s=open(w.xz)*shoal(d)*(1.-smoothstep(300.,800.,length(w.xz-cameraPosition.xz))), y=0., m=.0001;
        for(int i=0;i<4;i++){ float f=dot(K[i],w.xz)-uP[i], c=cos(f); y+=uA[i]*(c+uA[i]*length(K[i])*.5*cos(2.*f)); m+=uA[i]; }
        vC=y/m; w.y+=y*s; vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`${pp}
      uniform float uTime,uFoam,uRip,uGlow,uFogDensity,uMurk,uMir; uniform vec2 uWind,uRes; uniform vec3 uSunDir,uSun,uAmb,uTop,uHor,uFogColor; uniform sampler2D tN,tF,tR,tM;
      varying vec3 vP; varying float vC;
      vec3 bedAt(vec2 p){ vec4 a=${Rc(cn.near)}, b=${Rc(cn.far)}; vec2 u=(p-a.xy)/a.zw; vec2 e=min(u,1.-u); float k=smoothstep(0.,.03,min(e.x*2.,e.y));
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
      }`}),l=t==="low"?80:120,c=[0],f=0,d=t==="low"?3.6:2.5;for(;f<2400;)f+=d,c.push(f),f>130&&(d*=1.13);let u=[],p=[];for(let m of c)for(let b=0;b<=l;b++){let E=b/l*Math.PI*2;u.push(Math.cos(E)*m-60,0,Math.sin(E)*m+40)}for(let m=0;m<c.length-1;m++)for(let b=0;b<l;b++){let E=m*(l+1)+b,_=E+l+1;p.push(E,E+1,_,_,E+1,_+1)}let x=new we;x.setAttribute("position",new ue(u,3)),x.setIndex(p);let w=new He(x,o);w.frustumCulled=!1,w.matrixAutoUpdate=!1,w.renderOrder=1;let g=(m,b,E)=>{let _=Math.min(1,Math.max(0,(E-m)/(b-m)));return _*_*(3-2*_)};return{mesh:w,U:a,rip:s,step(m,b,E){let _=dp[b],T=E?1:1-Math.exp(-m*.9);for(let S=0;S<6;S++)e[S]+=(_.a[S]-e[S])*T,i[S]=(i[S]+Ac[S].w*m)%6283.185307;a.uFoam.value+=(_.foam-a.uFoam.value)*T,a.uRip.value+=(_.rip-a.uRip.value)*T},at(m,b){let E=0;for(let _=0;_<4;_++){let T=Ac[_],S=T.kx*m+T.kz*b-i[_];E+=e[_]*Math.cos(S)}return E*(.3+.7*g(-30,170,b-m*.25))*g(.1,4.5,-ke(m,b)*2)}}}function gp(n){let t={uTop:{value:new It(4165584)},uHor:{value:new It(12377328)},uSunDir:{value:new H(0,1,0)},uSunColor:{value:new It(16774364)},uSun:{value:1},uCloud:{value:.3},uDark:{value:0},uLit:{value:new It(16777215)},uShade:{value:new It(10135736)},uStars:{value:0},uTime:{value:0},uFlash:{value:0},uWind:{value:new Ut(.6,-.4)}},e=new rn({uniforms:t,side:Rn,depthWrite:!1,depthTest:!0,defines:{OCT:n?3:5},vertexShader:"varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 d; uniform vec3 uTop,uHor,uSunDir,uSunColor,uLit,uShade; uniform float uSun,uCloud,uStars,uTime,uFlash,uDark; uniform vec2 uWind;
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
      }`}),i=new He(new mn(1,24,16),e);return i.frustumCulled=!1,i.renderOrder=-1,i.matrixAutoUpdate=!1,{mesh:i,U:t}}function xp(n=900){let t=new Float32Array(n*6),e=new Float32Array(n*2);for(let a=0;a<n;a++){let o=Math.random(),l=Math.random(),c=Math.random();t.set([o,l,c,o,l,c],a*6),e[a*2+1]=1}let i=new we;i.setAttribute("position",new Ge(t,3)),i.setAttribute("e",new Ge(e,1));let s={uV:{value:new H(0,-30,-10)},uO:{value:0},uC:{value:new It(14412542)},uCam:{value:new H},uOff:{value:new H}},r=new wa(i,new rn({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`attribute float e; uniform vec3 uV,uCam,uOff; varying float a;
      void main(){ vec3 b=vec3(70.,42.,70.); vec3 w=mod(position*b+uOff-uCam,b)-b*.5+uCam; w+=uV*e*.032; a=(1.-e)*.8+.2; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`uniform float uO; uniform vec3 uC; varying float a; void main(){ gl_FragColor=vec4(uC,uO*a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}));return r.frustumCulled=!1,r.renderOrder=5,r.visible=!1,{mesh:r,U:s}}var vp=new we;vp.setAttribute("position",new Ge(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var z_="varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Au=new Rs(-1,1,1,-1,0,1),Ru=(n,t)=>{let e=new qs,i=new He(vp,new rn({uniforms:t,vertexShader:z_,fragmentShader:n,depthTest:!1,depthWrite:!1}));return i.frustumCulled=!1,e.add(i),{s:e,U:t,m:i}};function _p(n){let t={type:Bn,depthBuffer:!1},e=new En(4,4,{type:Bn,samples:4}),i=[0,1,2,3].map(()=>new En(4,4,t)),s=Ru(`varying vec2 u; uniform sampler2D t; uniform vec2 px; uniform float first; void main(){ vec3 c=texture2D(t,u).rgb*.25; for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,(i&1)==0?-1.:1.); c+=texture2D(t,u+o*px*1.1).rgb*.1875; }
    if(first>.5){ c=min(c,vec3(12.)); float b=max(c.r,max(c.g,c.b)); c*=smoothstep(.95,2.2,b); } gl_FragColor=vec4(c,1.); }`,{t:{value:null},px:{value:new Ut},first:{value:0}}),r=Ru("varying vec2 u; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,(i&1)==0?-1.:1.); c+=texture2D(t,u+o*px).rgb*.25; } gl_FragColor=vec4(c,.7); }",{t:{value:null},px:{value:new Ut}});r.m.material.blending=El,r.m.material.blendSrc=Va,r.m.material.blendDst=Tl,r.m.material.transparent=!0;let a=Ru(`varying vec2 u; uniform sampler2D t,b; void main(){ vec3 c=texture2D(t,u).rgb+texture2D(b,u).rgb*.20; vec2 q=u-.5; c*=1.-dot(q,q)*.34; gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`,{t:{value:e.texture},b:{value:i[0].texture}});return{size(o,l){e.setSize(o,l),i.forEach((c,f)=>c.setSize(Math.max(2,o>>f+2),Math.max(2,l>>f+2)))},render(o,l){n.setRenderTarget(e),n.render(o,l);let c=n.autoClear,f=e;for(let d=0;d<4;d++)s.U.t.value=f.texture,s.U.px.value.set(1/f.width,1/f.height),s.U.first.value=d?0:1,n.setRenderTarget(i[d]),n.render(s.s,Au),f=i[d];n.autoClear=!1;for(let d=3;d>0;d--)r.U.t.value=i[d].texture,r.U.px.value.set(1/i[d].width,1/i[d].height),n.setRenderTarget(i[d-1]),n.render(r.s,Au);n.autoClear=c,n.setRenderTarget(null),n.render(a.s,Au)}}}function yp(n){let t=new En(4,4,{type:Bn}),e=new Mn,i=new Be,s=new Be,r=new zn,a=new H(0,1,0),o=new H(0,.02,0),l=new H,c=new H,f=new It;return{rt:t,size(d,u){t.setSize(Math.max(2,d>>1),Math.max(2,u>>1))},render(d,u,p){e.position.copy(u.position),e.position.y=-u.position.y,u.getWorldDirection(l),c.copy(u.position).add(l),c.y=-c.y,e.up.set(0,1,0),e.near=u.near,e.far=u.far,e.fov=u.fov,e.aspect=u.aspect,e.lookAt(c),e.updateMatrixWorld(),e.projectionMatrix.copy(u.projectionMatrix),e.matrixWorldInverse.copy(e.matrixWorld).invert(),r.setFromNormalAndCoplanarPoint(a,o).applyMatrix4(e.matrixWorldInverse),i.set(r.normal.x,r.normal.y,r.normal.z,r.constant);let x=e.projectionMatrix.elements;s.set((Math.sign(i.x)+x[8])/x[0],(Math.sign(i.y)+x[9])/x[5],-1,(1+x[10])/x[14]),i.multiplyScalar(2/i.dot(s)),x[2]=i.x,x[6]=i.y,x[10]=i.z+1,x[14]=i.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert();let w=p.map(m=>m.visible);p.forEach(m=>{m.visible=!1}),n.getClearColor(f);let g=n.getClearAlpha();n.setClearColor(0,0),n.setRenderTarget(t),n.clear(),n.render(d,e),n.setRenderTarget(null),n.setClearColor(f,g),p.forEach((m,b)=>{m.visible=w[b]})}}}var Ie=.64,B_=(n,t)=>[-(n-700)/2,-(t-150)/2],bp={konoba:{at:[628,234],h:6.2,awning:[13129021,16050904],shutter:4160099,floors:2,stone:1},bikes:{at:[772,196],h:3.2,awning:[3112872,16050904],shutter:4158353,floors:1},bakery:{at:[821,173],h:6,shutter:10119746,floors:2},boats:{at:[896,150],h:3.1,shutter:3563418,floors:1},workshop:{at:[734,263],h:3.4,shutter:7033152,floors:1,stone:1},apartments:{at:[586,291],h:8.8,shutter:4160099,floors:3,stone:1}},Mp=[16183005,16643814,15785148,16049868,15317138,16314852],Sp=[14077114,13352873,14537664],wp=[13666915,13007445,14260856,12153690,13600096],Ep=[4160099,4158353,9264958,5996362,15262420,7031347],Pp=15327181;var jn={},Cc=[],sr=-.57,ci={x:64.5+Math.sin(sr)*6.6-Math.cos(sr)*.6,z:-22+Math.cos(sr)*6.6+Math.sin(sr)*.6,ry:sr},H_=[[[628,234],{mat:"plain",wall:16180956,floors:2,gable:1,porch:1,hip:!1}],[[640,243],{mat:"stone",wall:13617338,floors:2,dorm:2,vine:1,hip:!1}],[[646,261],{mat:"stone",wall:14208957,floors:3,hip:!0,shutter:15789282}],[[633,251],{mat:"stone",wall:13617338,floors:2,hip:!1}],[[607,264],{mat:"plain",wall:15854560,floors:2,vine:1,roof:11823434,hip:!1}],[[588,249],{mat:"plain",wall:14654086,floors:2,hip:!1,shutter:15789282}],[[707,252],{mat:"plain",wall:16249060,floors:2,twin:1,hip:!1,shutter:15328472}],[[706,241],{open:1}],[[821,173],{mat:"brick",wall:12610128,floors:3,balc:2,hip:!1}],[[808,181],{mat:"stone",wall:14471096,floors:2,porch:1,hip:!1}],[[796,183],{mat:"plain",wall:16052198,floors:2,tent:15235118}],[[761,207],{mat:"plain",wall:16050650,floors:2,hip:!0,balc:1,shutter:3106899}],[[734,263],{mat:"plain",wall:15984328,floors:2,hip:!1}],[[500,182],{mat:"stone",wall:13813424,floors:1,h:4.2,hip:!1}],[[598,209],{front:1,mat:"stone",wall:12563100,floors:1,h:3.6}],[[603,216],{front:1,mat:"stone",wall:12168600,floors:2,h:5.2}],[[597,221],{front:1,mat:"stone",wall:12760738,floors:2,h:6.2}],[[591,226],{front:1,mat:"stone",wall:13154720,floors:2,h:6.6}],[[586,231],{front:1,mat:"stone",wall:13483942,floors:3,h:8}]];function Ip(){let n=kn(21),t=cn.houses.map((s,r)=>{let[a,o,l,c,f,d,u,p,x,w]=s,g=-f*Math.PI/180;l<c&&([l,c]=[c,l],g+=Math.PI/2);let m=x-a,b=w-o;Math.sin(g)*m+Math.cos(g)*b<0&&(g+=Math.PI);let E=l*c*4,_=E<60,T=_&&p<7,S=_?1:E>170?3:n()<.75?2:3;return{i:r,x:a,z:o,w:l/Ie,d:c/Ie,ry:g,tx:m,tz:b,y:Math.max(Zi,d+.1),drop:(u-d)/Ie+3,shore:p,area:E,kiosk:T,floors:S,h:_?2.7:S*2.75+.3,mat:n()<.42?"stone":"plain",wall:0,roof:wp[n()*wp.length|0],shutter:Ep[n()*Ep.length|0],hip:!_&&n()<.5,k:n()}});for(let s of t)s.wall=s.mat==="stone"?Sp[s.k*3|0]:Mp[s.k*Mp.length|0];let e=s=>{let[r,a]=B_(...s);return t.reduce((o,l)=>Math.hypot(l.x-r,l.z-a)<Math.hypot(o.x-r,o.z-a)?l:o)},i=e([571,194]);t.splice(t.indexOf(i),1);for(let[s,r]of H_){let a=e(s);if(Object.assign(a,r,{look:1}),r.open){a.kiosk=!0;continue}a.kiosk=!1,r.floors&&!r.h&&(a.h=r.floors*2.75+.3),r.front&&Math.abs(Math.cos(a.ry)*Math.sin(sr)-Math.sin(a.ry)*Math.cos(sr))<.7&&([a.w,a.d]=[a.d,a.w],a.ry+=Math.PI/2)}for(let s in bp){let r=bp[s],a=e(r.at),o=a.look;Object.assign(a,{id:s,awning:r.awning,kiosk:!1}),o||Object.assign(a,{h:r.h,floors:r.floors,shutter:r.shutter,hip:!1}),r.stone&&!o&&(a.mat="stone",a.wall=Sp[2]),a.d=Math.max(a.d,4),a.w=Math.max(a.w,6),jn[s]=a}return Cc=t,t}var Tp=()=>({stone:new Re,ruin:new Re,plain:new Re,brick:new Re,roof:new Re,quay:new Re,misc:new Re,glow:new Re}),li=4,Lp={stone:2.7,plain:4.5,brick:2.4};function Kr(n,t,e,i,s,r,a,o,l,c){let f=new se().multiplyMatrices(r,pe(t,e,i,s)),d=l?.5:.74,u=l?.62:1.12,p=.5+o()*.65,x=!l&&o()<.3,w=c?15986402:Pp;n.misc.box(d+.3,.12,.17,0,-u/2-.12,.05,f,w),n.misc.box(d+.22,.13,.1,0,u/2,.03,f,w);for(let g of[-1,1])n.misc.box(.1,u,.1,g*(d/2+.05),-u/2,.03,f,w,.9);if(x){for(let g of[-1,1])for(let m=0;m<li;m++)n.misc.quad(Y(g*d/4-d/4+.015,-u/2+m*u/li,.06),Y(g*d/4+d/4-.015,-u/2+m*u/li,.06),Y(g*d/4+d/4-.015,-u/2+(m+1)*u/li,.045),Y(g*d/4-d/4+.015,-u/2+(m+1)*u/li,.045),f,a,2,1,.72);return}if(n.glow.quad(Y(-d/2,-u/2,.02),Y(d/2,-u/2,.02),Y(d/2,u/2,.02),Y(-d/2,u/2,.02),f,16777215,2,p,p*.8),!l){n.misc.box(.045,u,.03,0,-u/2,.03,f,16052196),n.misc.box(d,.04,.03,0,u*.12,.03,f,16052196);for(let g of[-1,1]){let m=g*(d/2+.29);for(let b=0;b<li;b++)n.misc.quad(Y(m-.18,-u/2+b*u/li,.09),Y(m+.18,-u/2+b*u/li,.09),Y(m+.18,-u/2+(b+1)*u/li,.07),Y(m-.18,-u/2+(b+1)*u/li,.07),f,a,2,1,.7)}}}function V_(n,t,e,i,s){let a=t.w/2+.38,o=t.d/2+.38,l=Math.min(2.7,t.d*.27+.25),c=i-.1,f=t.hip?Math.max(.05,a-o*.95):a,d=n.roof,u=3.2,p=.9,x=1.04;d.quad(Y(-a,c,o),Y(a,c,o),Y(f,i+l,0),Y(-f,i+l,0),e,s,u,p,x),d.quad(Y(a,c,-o),Y(-a,c,-o),Y(-f,i+l,0),Y(f,i+l,0),e,s,u,p,x);let w=(g,m)=>{let b=m.clone().sub(g),E=b.length(),_=new se().lookAt(new H,b,Y(0,1,0)).setPosition(g);n.misc.box(.2,.12,E,0,-.03,-E/2,new se().multiplyMatrices(e,_),13208166,.8)};if(t.hip){d.quad(Y(a,c,o),Y(a,c,-o),Y(f,i+l,-.01),Y(f,i+l,.01),e,s,u,p,x),d.quad(Y(-a,c,-o),Y(-a,c,o),Y(-f,i+l,.01),Y(-f,i+l,-.01),e,s,u,p,x);for(let g of[-1,1])for(let m of[-1,1])w(Y(g*a,c,m*o),Y(g*f,i+l,0))}else for(let g of[1,-1])t.B.tri(Y(g*t.w/2,i,g*t.d/2),Y(g*t.w/2,i,-g*t.d/2),Y(g*t.w/2,i+l*.94,0),e,t.wall,Lp[t.mat],.98);f>.1&&w(Y(-f,i+l,0),Y(f,i+l,0));for(let g of[-1,1])n.misc.box(2*a,.13,.1,0,c-.13,g*(o-.05),e,11102282);if(!t.hip)for(let g of[-1,1])for(let m of[-1,1])w(Y(g*(a-.08),c,m*o),Y(g*(a-.08),i+l,0));return l}function Cu(n,t,e,i,s,r,a,o,l,c,f,d,u,p){let x=a*.32,w=.16;t.box(a,o,l,i,s,r-l/2,e,c,.9,d),t.tri(Y(i-a/2,s+o,r),Y(i+a/2,s+o,r),Y(i,s+o+x,r),e,c,d);for(let g of[-1,1]){let m=Y(i+g*(a/2+w),s+o-w*.64,r+w),b=Y(i+g*(a/2+w),s+o-w*.64,r-l),E=Y(i,s+o+x,r+w),_=Y(i,s+o+x,r-l);g>0?n.roof.quad(m,b,_,E,e,f,3.2,.92,1.03):n.roof.quad(b,m,E,_,e,f,3.2,.92,1.03)}p&&Kr(n,i,s+o*.52,r,0,e,7031347,u,!0)}function Ap(n,t,e){let i=pe(t.x,t.y,t.z,t.ry,t.scale||Ie),{w:s,h:r,d:a}=t,o=t.floors,l=r/o,c=t.B=n[t.mat]||n.plain,f=Lp[t.mat],d=a/2;if(t.open){n.roof.quad(Y(-s/2,2.3,d+.4),Y(s/2,2.3,d+.4),Y(s/2,3.2,-a/2),Y(-s/2,3.2,-a/2),i,t.roof,3.2);for(let E=0;E<=5;E++)n.stone.box(.32,2.35,.32,(E/5-.5)*(s-.4),0,d,i,15129800,.8);n.stone.box(s,.75,.2,0,0,d,i,15129800,.8);return}if(c.box(s,r,a,0,0,0,i,t.wall,.8,f),n.stone.box(s+.16,t.drop||3,a+.16,0,-(t.drop||3)+.12,0,i,12892320,.7,2.7),t.kiosk){n.roof.quad(Y(-s/2-.4,r,d+.5),Y(s/2+.4,r,d+.5),Y(s/2+.4,r+.7,-a/2-.3),Y(-s/2-.4,r+.7,-a/2-.3),i,t.roof,3.2);return}if(t.mat==="stone")for(let E of[-1,1])for(let _ of[-1,1])for(let T=0;li>1&&T<r/.55-.5;T++)n.misc.box(T%2?.34:.5,.5,T%2?.5:.34,E*(s/2-(T%2?.13:.21)),T*.55,_*(a/2-(T%2?.21:.13)),i,T%3?14866628:14076595,.9);if(t.mat==="brick"){for(let E=0;E<=o;E++)n.misc.box(s+.08,.28,a+.08,0,E*l-.1,0,i,11775652);for(let E of[-1,0,1])for(let _ of[-1,1])n.misc.box(.3,r,.12,E*(s/2-.12),0,_*(a/2+.02),i,11775652)}let u=V_(n,t,i,r,t.roof),p=Math.max(1,Math.round(s/2.3)),x=t.mat!=="stone",w=p>>1;for(let E=0;E<o;E++)for(let _=0;_<p;_++){let T=(_-(p-1)/2)*(s/p),S=E*l+l*.55;E===0&&_===w?(n.misc.box(1.2,2.05,.12,T,0,d+.02,i,Pp),n.misc.box(.92,1.88,.16,T,0,d+.04,i,t.shutter,.7),n.misc.box(1.5,.16,.5,T,0,d+.25,i,14208180)):Kr(n,T,S,d,0,i,t.shutter,e,!1,x),e()<.8&&Kr(n,T,S,-d,Math.PI,i,t.shutter,e,!1,x)}let g=a>5?2:1;for(let E of[-1,1])for(let _=0;_<o;_++)for(let T=0;T<g;T++)Kr(n,E*s/2,_*l+l*.58,(T-(g-1)/2)*a*.5,E*Math.PI/2,i,t.shutter,e,!t.k||t.k<.6,x);c.box(.6,1.1,.6,s*.24,r+u*.5,-a*.12,i,t.wall,.9,f),n.misc.box(.8,.1,.8,s*.24,r+u*.5+1.1,-a*.12,i,12088666);for(let E of[-1,1])n.misc.box(.12,.24,.6,s*.24+E*.24,r+u*.5+1.2,-a*.12,i,12088666);if(t.dorm)for(let E=0;E<t.dorm;E++)Cu(n,c,i,(E-(t.dorm-1)/2)*s*.28+s*.06,r+u*.24,d*.72,1.05,.85,1.7,t.wall,t.roof,f,e,!0);if(t.gable&&(Cu(n,c,i,0,r-.2,d+.06,s*.34,1.05,d,t.wall,t.roof,f,e,!1),n.glow.quad(Y(-s*.13,r-1,d+.09),Y(s*.13,r-1,d+.09),Y(s*.13,r+.35,d+.09),Y(-s*.13,r+.35,d+.09),i,16777215,2,.6,.5)),t.twin)for(let E of[-1,1])Cu(n,c,i,E*s*.36,0,d+1.5,s*.25,r-.3,1.6+d,t.wall,t.roof,f,e,!1),Kr(n,E*s*.36-.6,l*1.5,d+1.5,0,i,t.shutter,e,!0,1),Kr(n,E*s*.36+.6,l*1.5,d+1.5,0,i,t.shutter,e,!0,1);let m=(E,_,T)=>{n.misc.box(_,.06,.07,0,E+.88,T,i,15328472);for(let S=0;S<=_/.34;S++)n.misc.box(.05,.88,.05,-_/2+S*.34,E,T,i,15328472)},b=t.balc||(!t.id&&!t.look&&o>1&&t.k>.5?1:0);for(let E=1;E<=b&&E<o;E++){let _=s*(b>1||t.k>.75?.94:.52),T=l*(o-E);if(n.misc.box(_,.16,1.2,0,T-.08,d+.6,i,14274751,.8),m(T+.08,_,d+1.15),e()<.6)for(let S=0;S<5;S++)e()<.6&&n.misc.box(.5,.75,.03,-_*.38+S*_*.18,T+.24,d+1.2,i,[16053488,7316424,14840411,15777888][e()*4|0])}if((t.porch||!t.id&&!t.look&&t.area>90&&t.k<.28)&&(n.roof.quad(Y(-s*.5,2.25,d+2.3+.3),Y(s*.5,2.25,d+2.3+.3),Y(s*.5,2.95,d),Y(-s*.5,2.95,d),i,t.roof,3.2,.9,1.02),n.misc.box(s,.14,.12,0,2.1,d+2.3+.2,i,11102282),t.id!=="konoba"))for(let _=0;_<=4;_++)n.stone.box(.26,2.2,.26,(_/4-.5)*(s-.5),0,d+2.3,i,15129800,.8);if(t.vine){for(let E=0;E<=4;E++)n.misc.box(.1,2.35,.1,(E/4-.5)*s*.9,0,d+2.2,i,7162931),n.misc.box(.08,.1,2.4,(E/4-.5)*s*.9,2.35,d+1.15,i,7162931);for(let E=0;E<9;E++)n.misc.add(new Wi(.62+e()*.3,1),new se().multiplyMatrices(i,pe((e()-.5)*s*.9,2.5,d+.5+e()*1.7).scale(Y(1.3,.42,1))),e()<.5?6258490:8231754,(_,T)=>.7+T*.3)}if(t.tent&&(n.misc.quad(Y(-s*.46,2.1,d+1.5),Y(s*.46,2.1,d+1.5),Y(s*.46,2.7,d),Y(-s*.46,2.7,d),i,t.tent),n.misc.box(s*.92,.3,.05,0,1.85,d+1.5,i,t.tent)),x&&e()<.6&&n.misc.box(.62,.45,.24,s*.36,l*(o-1)+.35,d+.14,i,15527660,.85),e()<.7)for(let E of[-1,1]){let _=E*(s/2-.55);n.misc.add(new ln(.24,.17,.4,7).translate(0,.2,0),new se().multiplyMatrices(i,pe(_,0,d+.6)),12083774),n.misc.add(new Wi(.4,1).translate(0,.72,0),new se().multiplyMatrices(i,pe(_,0,d+.6)),e()<.5?13130374:6785087,(T,S)=>.62+S*.4)}}function Rp(n,t,e,i,s,r,a,o,l){let c=n.u.length;n.quad(t,e,i,s,r,a,l,.7,1);let f=t.distanceTo(e);[[0,t.y],[f,e.y],[f,i.y],[0,t.y],[f,i.y],[0,s.y]].forEach(([d,u],p)=>{n.u[c+p*2]=(o+d)/l,n.u[c+p*2+1]=u/l})}function ir(n,t,e,i,s,r,a,o=12827304,l=1){let c=kn(r),f=0,d=[0];for(let b=1;b<t.length;b++)d.push(f+=Math.hypot(t[b][0]-t[b-1][0],t[b][1]-t[b-1][1]));let u=Math.ceil(f/.3),p=[],x=2.9,w=0;for(let b=0;b<=u;b++)w=w*.78+((c()-.5)*.36-(c()<.04?.5:0))*l,p.push(Math.max(.3,e(b/u)+w));let g=b=>{let E=t[Math.max(0,b-1)],_=t[Math.min(t.length-1,b+1)],T=Math.hypot(_[0]-E[0],_[1]-E[1])||1;return[-(_[1]-E[1])/T,(_[0]-E[0])/T]},m=b=>{let E=1;for(;E<d.length-1&&d[E]<b;)E++;let _=(b-d[E-1])/(d[E]-d[E-1]||1),T=t[E-1],S=t[E],L=g(E-1),y=g(E),A=L[0]+(y[0]-L[0])*_,P=L[1]+(y[1]-L[1])*_,D=Math.hypot(A,P)||1;return[T[0]+(S[0]-T[0])*_,T[1]+(S[1]-T[1])*_,A/D,P/D]};for(let b=0;b<u;b++){let E=m(b/u*f),_=m((b+1)/u*f),T=a&&a((b+.5)/u),S=(A,P,D)=>Y(A[0]+A[2]*P*i/2,D,A[1]+A[3]*P*i/2),L=b/u*f,y=(A,P,D,O)=>{Rp(n.ruin,S(E,1,A),S(_,1,A),S(_,1,D),S(E,1,P),s,o,L,x),Rp(n.ruin,S(_,-1,A),S(E,-1,A),S(E,-1,P),S(_,-1,D),s,o,f-L-f/u,x),n.ruin.quad(S(E,1,P),S(_,1,D),S(_,-1,D),S(E,-1,P),s,14209214,x),A>0&&n.ruin.quad(S(E,-1,A),S(_,-1,A),S(_,1,A),S(E,1,A),s,9274484,x),(O||b===0)&&n.ruin.quad(S(E,-1,A),S(E,1,A),S(E,1,P),S(E,-1,P),s,11774357,x),(O||b===u-1)&&n.ruin.quad(S(_,1,A),S(_,-1,A),S(_,-1,D),S(_,1,D),s,11774357,x)};T?(T[0]>-1&&y(-2,T[0],T[0]),p[b]>T[1]+.2&&y(T[1],p[b],p[b+1],!0)):y(-2,p[b],p[b+1],a&&(a((b-.5)/u)||a((b+1.5)/u)))}}var Jr=(n,t,e,i)=>s=>{let r=Math.abs(s-n)/t;return r<1?[e,i-(1-Math.sqrt(1-r*r))*Math.min(1.1,i-e)]:null},Cp=(...n)=>t=>{for(let e of n){let i=e(t);if(i)return i}return null};function G_(n){let t=Math.max(Zi,ke(ci.x,ci.z))-.1,e=pe(ci.x,t,ci.z,ci.ry,.92),i=(o,l,c,f,d,u)=>Array.from({length:u+1},(p,x)=>{let w=f+(d-f)*x/u;return[o+Math.cos(w)*c,l+Math.sin(w)*c]}),s=Math.PI,r=(o,l,c)=>{let f=Math.min(1,Math.max(0,(c-o)/(l-o)));return f*f*(3-2*f)};ir(n,[[-5.6,-.2],[-5.9,2.2],[-4.3,3.3],[-3.9,4.6],[-1.6,5.5],[1.4,5.8],[4.2,5.2],[6.3,3.4],[6.9,1]],o=>{let l=8.3-Math.abs(o-.36)*7,c=8.2-Math.abs(o-.76)*9,f=r(.4,.5,o)*(1-r(.6,.7,o));return Math.max(1.3,(o<.55?l:c)*(1-f)+1.5*f)},.95,e,51,null,10721928),ir(n,i(.9,-4.4,6.3,s*1.03,s*1.97,22),o=>10.6-r(.86,1,o)*3.2,.95,e,80,null,9800828,.45),ir(n,[[-9.2,-4.6],[-5.4,-4.6]],()=>10.1,.95,e,81,Jr(.62,.17,1.8,7.6),9866621,.45),ir(n,[[-9.2,-4.6],[-9.4,-8.6]],o=>10-o*2,.9,e,82,null,9866621,.6),ir(n,[[-5.2,-9.4],[-2.2,-14.5],[1,-19.8]],o=>10.8+o*2.2-r(.93,1,o)*2,.85,e,83,Jr(.72,.035,5.2,7.6),11247755,.5),ir(n,[[-6,2.6],[-11.4,2.2]],o=>4-o*.7+Math.sin(o*8)*.3,.7,e,90,Cp(Jr(.2,.09,0,2.4),Jr(.47,.1,0,2.3)),11116170),ir(n,[[-14,2.2],[-20.4,1.6],[-20.8,-1.6]],o=>4-o*.6+Math.sin(o*11)*.25,.7,e,91,Cp(Jr(.3,.06,0,2.2),Jr(.88,.05,1.5,2.7)),11313806);let a=kn(5);for(let o=0;o<26;o++){let l=(a()-.5)*12,c=-7+a()*11;n.ruin.box(.3+a()*.6,.2+a()*.35,.3+a()*.5,l,-.05,c,new se().multiplyMatrices(e,pe(0,0,0,0)),12169116,.8,2.9)}}function Dp(n,t){li=t.mat.stone_n?4:1;let e=kn(9),i=Tp();Cc.forEach(P=>Ap(i,P,e)),G_(i);let s=cn.wall;for(let P=0;P<s.length-2;P+=2){let D=Y(s[P],-2.4,s[P+1]),O=Y(s[P+2],-2.4,s[P+3]),G=O.clone().setY(Zi),k=D.clone().setY(Zi);ke((D.x+O.x)/2,(D.z+O.z)/2)>.62||(i.quay.quad(D,O,G,k,bt,14208180,1.8,.5,1),i.quay.quad(O,D,k,G,bt,14208180,1.8,.5,1))}let r=cn.coast,a=P=>{let D=r[Math.max(0,P-1)],O=r[Math.min(r.length-1,P+1)],G=Math.hypot(O[0]-D[0],O[1]-D[1])||1,k=-(O[1]-D[1])/G,F=(O[0]-D[0])/G;return ke(r[P][0]+k*5,r[P][1]+F*5)>ke(r[P][0]-k*5,r[P][1]-F*5)&&(k=-k,F=-F),[k,F]},o=[13666915,13481610,13666915,15776060,14206880],l=-9,c=[];for(let P=6;P<r.length-4;P++){let[D,O]=r[P];if(P-l<5||e()<.45)continue;let[G,k]=a(P),F=D-G*2.6,Z=O-k*2.6;if(ke(F,Z)>.6||Math.hypot(F-5,Z+33)<11||Math.hypot(F-ci.x,Z-ci.z)<14||Cc.some(Ct=>Math.hypot(Ct.x-F,Ct.z-Z)<Math.max(Ct.w,Ct.d)*Ie*.62+2.2)||["konoba","bikes","boats"].some(Ct=>Math.hypot(jn[Ct].x-F,jn[Ct].z-Z)<11))continue;l=P;let tt=Math.atan2(G,k),ht=pe(F,Zi,Z,tt),J=5+e()*3.5,et=o[e()*5|0],nt=et===13666915?i.roof:i.misc;c.push([F,Z]),nt.quad(Y(-J/2,1.35,1.9),Y(J/2,1.35,1.9),Y(J/2,1.85,-1.7),Y(-J/2,1.85,-1.7),ht,et,2),i.misc.quad(Y(J/2,1.34,1.9),Y(-J/2,1.34,1.9),Y(-J/2,1.84,-1.7),Y(J/2,1.84,-1.7),ht,9402972);for(let Ct of[-1,0,1])for(let At of[-1,1])i.misc.box(.1,At>0?1.36:1.8,.1,Ct*(J/2-.2),0,At*1.6,ht,8018492);for(let Ct=0;Ct<6;Ct++)i.misc.box(.55,.4,.55,-J/2+.8+Ct%3*(J-1.6)/2,0,Ct>2?.8:-.7,ht,Ct%2?16183264:12159582)}let f=[16053490,16053490,3159612,9410204,3104655,11680300,14926394],d=cn.street;for(let P=4;P<d.length-3;P+=1){if(e()<.62)continue;let D=d[P],O=d[P+1],G=Math.atan2(O[0]-D[0],O[1]-D[1]),k=D[0]+Math.cos(G)*1.75,F=D[1]-Math.sin(G)*1.75,Z=e()<.2;if(Cc.some(J=>Math.hypot(J.x-k,J.z-F)<Math.min(J.w,J.d)*Ie*.5+1.4))continue;let tt=pe(k,Ci(k,F),F,G),ht=Z?16053490:f[e()*f.length|0];i.misc.box(.86,Z?.78:.36,Z?2.3:2,0,.14,0,tt,ht,.75),Z?i.misc.box(.88,.26,.5,0,.6,.75,tt,2239024):i.misc.box(.74,.27,1.05,0,.5,-.1,tt,2239024)}for(let P=0;P<16;P++){let D=10+(e()*(r.length-20)|0),[O,G]=a(D),k=r[D][0]-O*1.5,F=r[D][1]-G*1.5;if(!(ke(k,F)>.6||c.some(Z=>Math.hypot(Z[0]-k,Z[1]-F)<5)||Math.hypot(k-ci.x,F-ci.z)<13))for(let Z=0;Z<3;Z++){let tt=pe(k+G*Z*.62,Zi+.12,F-O*Z*.62,Math.atan2(O,G)+.2);i.misc.add(new mn(1,7,5).scale(.2,.12,1.05),tt,[15250730,14172975,15235626,3903416][e()*4|0],(ht,J)=>.75+J*2)}}let u=[],p=new Re,x=(P,D,O,G=!0)=>{G&&(i.misc.box(.08,1.9,.08,P,D,O,bt,3488061),i.glow.box(.17,.26,.17,P,D+1.92,O,bt,16777215,1.3),p.quad(Y(P-3.4,D+.07,O+3.4),Y(P+3.4,D+.07,O+3.4),Y(P+3.4,D+.07,O-3.4),Y(P-3.4,D+.07,O-3.4),bt,16777215,6.8)),u.push(P,D+(G?2.05:0),O)};for(let P=5;P<r.length-3;P+=5){let[D,O]=a(P),G=r[P][0]-D*.7,k=r[P][1]-O*.7;ke(G,k)<.6&&x(G,Zi,k)}let w={glow:fp()},g=P=>{let D=new Zn({vertexColors:!0});return P&&(D.map=t.mat[P],D.color.setScalar(1.55),t.mat[P+"_n"]&&(D.normalMap=t.mat[P+"_n"],D.normalScale.set(1.1,1.1))),D},m={misc:g(),glow:new Vi({vertexColors:!0,color:3359309}),halo:new Gi({map:w.glow,color:16757611,size:3,transparent:!0,opacity:0,depthWrite:!1,blending:Ls}),disc:new Vi({map:w.glow,color:16754002,transparent:!0,opacity:0,depthWrite:!1,blending:Ls,fog:!1})},b={stone:g("stone"),ruin:g("ruin"),plain:g("plaster"),brick:g("brick"),roof:g("roof"),quay:g("quay")},E={};for(let P of["konoba","bikes","workshop"]){let D=jn[P],O=new zi;O.position.set(D.x,D.y,D.z),O.rotation.y=D.ry,O.scale.setScalar(Ie),n.add(O);let G=E[P]={group:O};if(D.awning){let k=new Re,F=9,Z=D.w*.94;for(let tt=0;tt<F;tt++){let ht=(tt-(F-1)/2)*(Z/F);k.box(Z/F,.07,1.75,ht,0,.87,bt,D.awning[tt%2]),k.box(Z/F,.26,.05,ht,-.2,1.73,bt,D.awning[tt%2])}G.awning=k.mesh(m.misc),G.awning.matrixAutoUpdate=!0,G.awning.position.set(0,2.5,D.d/2+.04),G.awning.rotation.x=.26,O.add(G.awning)}{let k=Tp();Ap(k,{x:P==="workshop"?-D.w/2-1.6:D.w/2-1.5,y:P==="workshop"?0:D.h+.15,z:0,ry:0,scale:1,w:2.8,h:2.3,d:2.8,drop:P==="workshop"?3:.6,floors:1,mat:D.mat==="brick"?"plain":D.mat,wall:D.wall,look:1,area:50,hip:!1,roof:D.roof,shutter:D.shutter,id:1,k:.3},e),G.annex=new zi;for(let F of["stone","plain","roof"])k[F].p.length&&G.annex.add(k[F].mesh(b[F]));G.annex.add(k.misc.mesh(m.misc),k.glow.mesh(m.glow,!1,!1)),G.annex.visible=!1,O.add(G.annex)}{let k=new Re,F=D.d/2+.4,Z=Math.min(2.6,D.d*.27+.25),tt=(ht,J)=>Y(ht,D.h+Z*J+.05,F*(1-J));k.quad(tt(-1.7,.2),tt(.5,.12),tt(.7,.82),tt(-1.5,.9),bt,4161456),k.quad(tt(1,.3),tt(2,.26),tt(1.95,.7),tt(1.05,.74),bt,4008994),G.tarp=k.mesh(m.misc),G.tarp.visible=!1,O.add(G.tarp)}}let _=jn.konoba,T=pe(_.x,_.y,_.z,_.ry,Ie);for(let P=0;P<14;P++){let D=P/13,O=Y((D-.5)*8,2.9-Math.sin(D*Math.PI*2)**2*.35,_.d/2+3.4).applyMatrix4(T);x(O.x,O.y,O.z,!1)}{let P=new Re;for(let D of[-4,0,4])P.box(.08,2.95,.08,D,0,_.d/2+3.4,bt,7162931);E.konoba.poles=P.mesh(m.misc),E.konoba.group.add(E.konoba.poles)}for(let P in b)i[P].p.length&&n.add(i[P].mesh(b[P]));n.add(i.misc.mesh(m.misc),i.glow.mesh(m.glow,!1,!1));let S=p.mesh(m.disc,!1,!1);S.renderOrder=2,n.add(S);let L=new we;L.setAttribute("position",new ue(u,3));let y=new os(L,m.halo);y.renderOrder=4,y.matrixAutoUpdate=!1,n.add(y);let A=Object.entries(jn).map(([P,D])=>{let O=new He(new ii((D.w+1)*Ie,(D.h+2.4)*Ie,(D.d+3)*Ie));return O.position.set(D.x,D.y+(D.h/2+1)*Ie,D.z),O.rotation.y=D.ry,O.updateMatrixWorld(),O.userData.id=P,O});return{mats:m,parts:E,hit:A,tex:w,sea:a,overlays:[S,y]}}var ro={uSwayT:{value:0},uSway:{value:.03},uDir:{value:new Ut(0,-1)}};function Np(n){let t=new Zn({vertexColors:!0});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,ro),e.vertexShader=`varying vec3 vO; uniform float uSwayT,uSway; uniform vec2 uDir;
`+e.vertexShader.replace("#include <project_vertex>",`
      vec4 mvPosition=instanceMatrix*vec4(transformed,1.); vO=mvPosition.xyz; float ph=instanceMatrix[3].x*.31+instanceMatrix[3].z*.43;
      float hh=max(0.,transformed.y); float g=.6+.55*sin(uSwayT*1.7+ph)+.2*sin(uSwayT*4.3+ph*2.+transformed.x*2.);
      mvPosition.xz+=uDir*uSway*g*hh*hh*${n.toFixed(3)}; mvPosition=modelViewMatrix*mvPosition; gl_Position=projectionMatrix*mvPosition;`),e.fragmentShader=`varying vec3 vO; float w1,w2; float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
      float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float dl=length(vViewPosition0()); w1=1.-smoothstep(140.,330.,dl); w2=1.-smoothstep(55.,130.,dl);
      float c=1.; if(w1>0.) c*=mix(1.,.38+1.24*n3(vO*vec3(1.9,2.6,1.9)),w1); if(w2>0.) c*=mix(1.,.5+1.*n3(vO*6.5),w2)*mix(1.,.6+.8*n3(vO*19.),w2*w2); diffuseColor.rgb*=c;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      if(w2>0.){ vec3 q=vO*4.2; vec3 j=vec3(n3(q),n3(q+17.3),n3(q+41.7))-.5; float rim=abs(dot(normal,normalize(vViewPosition))); if(rim<.36&&n3(vO*13.)*.75+rim<.52*w2) discard; normal=normalize(normal+j*1.5*w2); }`).replace(/vViewPosition0\(\)/g,"vO-cameraPosition")},t}function Qr(n,t,e,i,s,r,a,o,l,c){let f=new Wi(1,c),d=f.attributes.position,u={};for(let E=0;E<d.count;E++){let _=[d.getX(E),d.getY(E),d.getZ(E)].map(S=>S.toFixed(2)).join(),T=u[_]=u[_]||.74+a()*.46;d.setXYZ(E,d.getX(E)*T,d.getY(E)*T,d.getZ(E)*T)}let p=new It(o),x=new It(l),w=pe(t,e,i).scale(Y(s,r,s)),g=n.c.length,m=n.u.length,b=n.p.length;n.add(f,w,16777215);for(let E=0;E<d.count;E++){let _=Math.min(1,Math.max(0,d.getY(E)*.6+.42)),T=p.clone().lerp(x,_);n.c[g+E*3]=T.r,n.c[g+E*3+1]=T.g,n.c[g+E*3+2]=T.b,n.u[m+E*2]=(n.p[b+E*3]+n.p[b+E*3+1]*.7)*.3,n.u[m+E*2+1]=(n.p[b+E*3+2]+n.p[b+E*3+1]*.5)*.3}}function Up(n,t){let e=kn(42),i={p:[new Re,new Re],m:[new Re,new Re]},s=4018736,r=9674844,a=3622956,o=7373388,l=(_,T,S)=>{_.add(new ln(.035,.075,1.5,6,1,!0).translate(0,.62,0),bt,7296064);for(let L=0;L<4;L++){let y=L*1.57+.4;_.add(new ln(.014,.032,.75,4,1,!0).translate(0,.37,0).rotateZ(.85).rotateY(y),new se().makeTranslation(0,1.05,0),7296064)}for(let L=0;L<T;L++){let y=L*2.4,A=.78*Math.sqrt((L+.4)/T),P=S*(1.12-A*.35)*(.85+e()*.3);Qr(_,Math.cos(y)*A,1.95-A*A*.75+(e()-.5)*.12,Math.sin(y)*A,P,P*.66,e,s,r,1)}};l(i.p[0],7,.5);let c=new Re;l(c,19,.34),Qr(i.p[1],0,1.62,0,1.06,.72,e,s,r,0),Qr(i.p[1],.3,1.95,.05,.6,.46,e,s,r,0),Qr(i.m[0],0,.42,0,1,.82,e,a,o,1),Qr(i.m[0],.45,.62,-.3,.55,.5,e,a,o,0),Qr(i.m[1],0,.42,0,1.1,.92,e,a,o,0);let f={p:i.p.map(_=>_.geo()),m:i.m.map(_=>_.geo()),b:[c.geo(),i.p[1].geo()]},d={p:Np(.05),m:Np(.03)};d.b=d.p;let u=new Map,p=96,x=ks.length/4*t|0;for(let _=0;_<x;_++){let T=_*4,S=ks[T]/20-1e3,L=ks[T+1]/20-1e3,y=Math.floor(S/p)+","+Math.floor(L/p);u.has(y)||u.set(y,{p:[],m:[],b:[]}),u.get(y)[ks[T+3]>=1e3?"p":"m"].push([S,L,ks[T+2]/200,ks[T+3]%1e3/999])}for(let[_,T,S]of[[641,214,2.7],[633,209,2.4],[648,221,2.5],[624,203,2.2],[656,227,2],[549,178,2.7],[544,169,2.3],[557,184,1.9],[688,262,1.8],[779,206,1.7]]){let L=-(_-700)/2,y=-(T-150)/2,A=Math.floor(L/p)+","+Math.floor(y/p);u.has(A)||u.set(A,{p:[],m:[],b:[]}),u.get(A).b.push([L,y,S,_%10/10])}let w=new se,g=new wn,m=Y(0,1,0),b=new It,E=[];for(let _ of u.values())for(let T of["p","m","b"]){let S=_[T];if(!S.length)continue;let L=new ei,y=new Si(f[T][0],d[T],S.length);S.forEach(([A,P,D,O],G)=>{let k=ke(A,P)-.15;w.compose(Y(A,k,P),g.setFromAxisAngle(m,O*40),Y(D*1.12,D*(.95+O*.4),D*1.12)),y.setMatrixAt(G,w),b.setRGB(.92+O*.34,.95+O*.26,.88+O*.2),y.setColorAt(G,b),L.expandByPoint(Y(A-3,k-1,P-3)),L.expandByPoint(Y(A+3,k+6,P+3))}),y.boundingSphere=L.getBoundingSphere(new ni),y.castShadow=!0,y.matrixAutoUpdate=!1,n.add(y),E.push({im:y,lod:f[T],kind:T,s:y.boundingSphere})}return{update(_){for(let T of E){let S=_.position.distanceTo(T.s.center)-T.s.radius,L=S>(T.kind==="b"?130:48)?1:0;T.im.geometry!==T.lod[L]&&(T.im.geometry=T.lod[L]),T.im.castShadow=T.kind!=="m"?S<260:S<60}}}}var jt=16250351,pn=11567957,rr=1450540,Bp=2046550,Ki=13225424,oo=2830390,Xn=(n,t,e)=>n+(t-n)*e,fs=(n,t=0,e=1)=>Math.max(t,Math.min(e,n));function Ji(n,t){let{L:e,W:i,H:s,D:r=.35,tr:a=.8,sheer:o=.35,rake:l=.5,full:c=2.3,x:f=0,y:d=0,z:u=0,top:p=jt,band:x=Bp,boot:w=8007466,deck:g=pn,n:m=12,rail:b=16777215,line:E=.8,open:_=0}=t,T=F=>i/2*(F<.42?Xn(a,1,Math.sin(F/.42*Math.PI/2)):Math.pow(Math.max(0,1-Math.pow((F-.42)/.58,c)),.85)),S=F=>s*(1+o*Math.pow(Math.max(0,F-.3)/.7,2)+.08*Math.pow(Math.max(0,.3-F)/.3,2)),L=F=>r*Math.pow(Math.max(0,Math.sin(Math.PI*fs(.12+F*.88))),.5),y=(F,Z,tt)=>{let ht=S(F),J=L(F),et=fs((ht-Z)/(ht+J));return Y(f+tt*T(F)*Math.pow(Math.max(0,1-Math.pow(et,3.2)),.6)*(1-.1*et),d+Z,u+(F-.5)*e+l*Math.pow(F,5)*(1-et)*.55)},A=F=>{let Z=S(F);return[Z,Z*E,s*.26,s*.14,-L(F)*.45,-L(F)]},P=[p,p,x,w,w];t.stripe&&(P[0]=t.stripe);let D=(F,Z,tt)=>{let J=y(fs(F+.02),Z,tt).sub(y(fs(F-.02),Z,tt)),et=y(F,Z+.03,tt).sub(y(F,Z-.03,tt)),nt=J.cross(et);return nt.x*tt<0&&nt.negate(),F>.985&&nt.set(tt*.5,.05,.9),nt.normalize()},O=new It,G=(F,Z)=>{n.p.push(F.x,F.y,F.z),n.n.push(Z.x,Z.y,Z.z),n.c.push(O.r,O.g,O.b),n.u.push(0,0)};for(let F of[1,-1])for(let Z=0;Z<m;Z++){let tt=Z/m,ht=(Z+1)/m,J=A(tt),et=A(ht);for(let ct=0;ct<5;ct++){O.set(P[ct]);let Rt=[y(tt,J[ct],F),D(tt,J[ct],F)],Ot=[y(ht,et[ct],F),D(ht,et[ct],F)],St=[y(ht,et[ct+1],F),D(ht,et[ct+1],F)],Ht=[y(tt,J[ct+1],F),D(tt,J[ct+1],F)];for(let fe of F>0?[Rt,St,Ht,Rt,Ot,St]:[Rt,Ht,St,Rt,St,Ot])G(...fe)}let nt=y(tt,J[0],F),Ct=y(ht,et[0],F),At=nt.clone(),Ft=Ct.clone();At.x=f+(nt.x-f)*.9,Ft.x=f+(Ct.x-f)*.9,F<0?n.quad(nt,Ct,Ft,At,bt,b):n.quad(Ct,nt,At,Ft,bt,b);let qt=-s*(_||.1),Xt=At.clone().setY(At.y+qt),it=Ft.clone().setY(Ft.y+qt);if(F<0?n.quad(At,Ft,it,Xt,bt,_?b:14605007,2,1,.7):n.quad(Ft,At,Xt,it,bt,_?b:14605007,2,1,.7),F>0){let ct=Rt=>Y(2*f-Rt.x,Rt.y,Rt.z);n.quad(Xt,ct(Xt),ct(it),it,bt,g)}}let k=A(0);for(let F=0;F<5;F++){O.set(P[F]).multiplyScalar(.88);let Z=[y(0,k[F+1],1),y(0,k[F+1],-1),y(0,k[F],-1),y(0,k[F],1)],tt=Y(0,0,-1);for(let ht of[0,1,2,0,2,3])G(Z[ht],tt)}return S}function Le(n,t,e,i,s,r,a,o={}){let{tw:l=.84,f:c=.5,a:f=.12,win:d,x:u=0,roof:p=a}=o,x=(b,E=0)=>{let _=t/2*Xn(1,l,b)+E,T=r-e/2+f*b*i-E,S=r+e/2-c*b*i+E,L=s+i*b;return[Y(u-_,L,T),Y(u+_,L,T),Y(u+_,L,S),Y(u-_,L,S)]},w=(b,E,_)=>{for(let T=0;T<4;T++){let S=(T+1)%4;n.quad(b[S],b[T],E[T],E[S],bt,_,2,.94,1)}},g=x(0),m=x(1);w(g,m,a),n.quad(m[0],m[3],m[2],m[1],bt,p),d&&w(x(d[0],.012),x(d[1],.012),rr)}function Ae(n,t,e,i,s,r=i,a=5){let o=e.clone().sub(t),l=o.length();n.add(new ln(r,i,l,a,1,!0).translate(0,l/2,0),new se().makeRotationFromQuaternion(new wn().setFromUnitVectors(Y(0,1,0),o.normalize())).setPosition(t),s)}var W_=[14840411,15921126,3899041,15774796,5940620,14248586];function dn(n,t,e,i,s,r){let a=W_[s%6],o=r?.42:.62;n.add(new ln(.09,.13,o,5,1,!0).translate(0,o/2,0),pe(t,e,i),a),n.add(new Da(.115,1).translate(0,o+.1,0),pe(t,e,i),13212276)}function us(n,t,e,i,s,r=.42){for(let a of[-1,1]){Ae(n,Y(a*t,s+r,e),Y(a*t,s+r,i),.018,Ki,.018,4);for(let o=e;o<=i+.01;o+=(i-e)/Math.max(1,Math.round((i-e)/1.1)))Ae(n,Y(a*t,s,o),Y(a*t,s+r,o),.014,Ki,.014,3)}}function kp(n,t,e,i,s,r){let l=(c,f)=>{let d=c/7,u=f/4,p=t.clone().lerp(e,d),x=i.clone().lerp(e,d),w=p.lerp(x,u);return w.x+=s*Math.sin(Math.PI*Math.pow(u,.75))*Math.sin(Math.PI*Math.min(1,.18+d*.8)),w};for(let c=0;c<7;c++)for(let f=0;f<4;f++){let d=[l(c,f),l(c,f+1),l(c+1,f+1),l(c+1,f)],u=c%2?.965:1;n.quad(d[0],d[1],d[2],d[3],bt,r,2,u,u),n.quad(d[1],d[0],d[3],d[2],bt,r,2,u,u);for(let p=n.n.length-36;p<n.n.length;p+=3)n.n[p]*=.45,n.n[p+1]=.8,n.n[p+2]*=.45}}var Fp=(n,t,e,i,s,r,a,o=2.4)=>{Ae(n,Y(0,e,t),Y(0,i,t),.045,15329249,.03,6);for(let l of[.45,.72])Ae(n,Y(-.5,i*l,t-.05),Y(.5,i*l,t-.05),.02,15329249,.02,4);Ae(n,Y(0,i,t),s,.012,Ki,.012,3),Ae(n,Y(0,i,t),r,.012,Ki,.012,3);for(let l of[-1,1])Ae(n,Y(0,i*.97,t),Y(l*.5,i*.72,t-.05),.01,Ki,.01,3),Ae(n,Y(l*.5,i*.72,t-.05),Y(l*.82,.6,t-.1),.01,Ki,.01,3);Ae(n,Y(0,e+.95,t-.05),Y(0,e+1,t-o),.045,15329249),a&&Ae(n,Y(0,e+1.08,t-.1),Y(0,e+1.1,t-o+.1),.13,a,.08,6)},Op=(n,t,e,i,s=.2)=>{n.add(new ws(s,.018,4,10),pe(t,e,i),oo),n.box(.05,s,.05,t,e-s,i,bt,jt)},zp=(n,t,e)=>{n.box(.18,.3,.22,t,.32,e,bt,oo),n.box(.08,.5,.1,t,-.15,e,bt,4870232)},Hn={sloop:n=>t=>{let e=n?15327954:3102336;Ji(t,{L:6,W:1.95,H:.56,D:.3,tr:.82,rake:.5,sheer:.3,top:n?Bp:jt,band:n?14275782:3102336,deck:15328472}),Le(t,1.12,2.5,.27,.54,.55,jt,{f:2.4,tw:.78,win:[.3,.78]}),t.box(1.3,.03,1.75,0,.51,-1.75,bt,pn);for(let i of[-1,1])t.box(.3,.16,1.5,i*.52,.53,-1.6,bt,15854816);for(let i of[-1,1])Op(t,i*.33,.86,-2.25,.17);t.box(.3,.2,.42,0,.53,-1.7,bt,pn),Le(t,1.15,.5,.36,.8,-.72,e,{f:.9,tw:.8}),t.box(1.35,.04,1.2,0,1.5,-1.9,bt,e);for(let i of[-1,1])for(let s of[-2.4,-1.4])Ae(t,Y(i*.62,.56,s),Y(i*.62,1.5,s),.016,Ki,.016,3);Fp(t,.75,.8,8.6,Y(0,.8,3.3),Y(0,.62,-2.95),e),Ae(t,Y(0,1,3.15),Y(0,8,.95),.045,jt,.02,5),us(t,.86,-2.6,1.4,.56,.32),t.box(.5,.05,.3,0,.72,2.5,bt,oo)},sails:n=>{kp(n,Y(0,1.85,.68),Y(0,8.4,.72),Y(.42,1.85,-1.75),.34,16776436),kp(n,Y(0,.95,3.2),Y(0,7.9,.95),Y(.62,1.1,.15),.42,16512746),dn(n,.32,.62,-2.45,2),dn(n,-.5,.62,-1.5,0,1),dn(n,.5,.62,-1.3,3,1)},cat:n=>{for(let t of[-1,1])Ji(n,{L:6.8,W:.78,H:.72,D:.25,tr:.7,rake:.1,sheer:.12,full:2.8,x:t*1.45,band:10335426,deck:15526109,n:10});n.box(2.5,.34,4.2,0,.36,-.9,bt,jt,.6),n.box(3,.03,1.7,0,.71,-2.1,bt,pn),n.quad(Y(-1.15,.6,2.5),Y(1.15,.6,2.5),Y(1.1,.62,1.25),Y(-1.1,.62,1.25),bt,5858155),Ae(n,Y(-1.45,.66,2.55),Y(1.45,.66,2.55),.05,Ki),Le(n,3,2.9,.78,.7,.1,jt,{f:1.5,tw:.84,win:[.28,.82]}),n.box(2.9,.07,1.9,0,1.5,-1.9,bt,jt);for(let t of[-1,1])Ae(n,Y(t*1.3,.72,-2.7),Y(t*1.3,1.5,-2.7),.035,jt);n.box(1.5,.2,.5,0,.72,-2.6,bt,15854816),n.box(.8,.26,.5,-.5,.72,-1.9,bt,pn),Fp(n,.55,1.45,9.8,Y(0,.7,2.5),Y(0,1.55,-2.75),3950672,2.9),Ae(n,Y(0,.9,2.45),Y(0,9.2,.75),.07,jt,.03,5),Op(n,.95,1.85,-1,.17),dn(n,.6,.74,-2.2,1),dn(n,-1,.74,-2.5,4,1)},cruiser:n=>{Ji(n,{L:5.6,W:1.95,H:.66,D:.25,tr:.92,rake:.8,sheer:.35,band:2830390,deck:15526109,line:.62}),Le(n,1.45,2.6,.55,.66,.35,jt,{f:2.3,tw:.8,win:[.35,.9]}),n.box(1.5,.03,1.6,0,.62,-1.8,bt,pn),Le(n,1.2,1.3,.1,1.22,-.2,jt,{}),Le(n,1.1,.12,.28,1.3,.35,rr,{f:.7}),n.box(.95,.18,.34,0,1.3,-.55,bt,15854816),n.box(1.3,.2,.42,0,.64,-2.35,bt,15854816),n.box(1.2,.09,1,0,.98,1.3,bt,15194559),n.box(1.7,.05,.42,0,.14,-2.95,bt,pn);for(let t of[-1,1])Ae(n,Y(t*.72,.7,-1.1),Y(t*.5,1.9,-.8),.04,jt);Ae(n,Y(-.5,1.9,-.8),Y(.5,1.9,-.8),.04,jt),us(n,.72,.6,1.9,.8,.22)},rib:n=>{for(let t of[-1,1])Ae(n,Y(t*.42,.22,-1.1),Y(t*.42,.24,.55),.15,14211542,.15,7),Ae(n,Y(t*.42,.24,.5),Y(0,.36,1.25),.15,14211542,.12,7);n.box(.62,.05,1.8,0,.1,-.2,bt,9410460),n.box(.28,.42,.24,0,.12,-.1,bt,jt),n.box(.5,.2,.22,0,.12,-.62,bt,oo),zp(n,0,-1.2),dn(n,0,.16,-.42,1),dn(n,.12,.16,.4,3,1)},pasara:(n,t)=>e=>{Ji(e,{L:2.7,W:1.08,H:.36,D:.16,tr:.34,rake:.18,sheer:.5,top:n,stripe:t,band:t,boot:6237994,deck:10252358,rail:8213554,n:9,open:.45,line:.72});for(let i of[-.75,.1,.7])e.box(i>.5?.6:.88,.05,.2,0,.3,i,bt,9134659);e.box(.32,.26,.42,0,.2,-.32,bt,12093530),zp(e,0,-1.38),e.add(new ws(.16,.05,5,9).rotateX(Math.PI/2),pe(.12,.27,.42),4165498);for(let i of[-1,1])e.add(new mn(.08,6,4),pe(i*.56,.24,-.1),15235119)},fisher:n=>{Ji(n,{L:5.2,W:1.75,H:.68,D:.35,tr:.7,rake:.4,sheer:.55,top:3108751,stripe:jt,band:jt,deck:10252358,rail:8213554,open:.3}),Le(n,1.05,1.15,.95,.5,.55,jt,{f:.12,tw:.92,win:[.52,.85],roof:3108751}),n.box(1.15,.05,1.3,0,1.45,.5,bt,3108751),Ae(n,Y(0,1.5,.35),Y(0,2.7,.3),.03,14272932);for(let t of[-1,1])Ae(n,Y(t*.62,.5,-2),Y(t*.45,1.6,-2.15),.035,15235119);Ae(n,Y(-.45,1.6,-2.15),Y(.45,1.6,-2.15),.035,15235119),n.add(new ln(.24,.24,.8,9).rotateZ(Math.PI/2),pe(0,.76,-1.45),4165498);for(let[t,e,i]of[[-.45,-.55,15235119],[.42,-.6,3899041],[.4,-.95,15921126]])n.box(.36,.2,.28,t,.5,e,bt,i);dn(n,-.3,.5,-.95,5)},yacht:n=>{let t=Ji(n,{L:19,W:4.3,H:1.55,D:.7,tr:.88,rake:2.2,sheer:.4,top:2242123,stripe:jt,band:14275782,deck:pn,n:18,line:.72});for(let e of[-1,1])for(let i=0;i<7;i++)n.box(.03,.2,.75,e*(2.1-Math.max(0,i-4)*.13),.72,-4.2+i*1.35,bt,rr);Le(n,3.7,10,1.1,1.45,0,jt,{f:1.6,tw:.95,win:[.3,.82]}),Le(n,3.9,11.6,.12,2.55,-.9,jt,{roof:pn}),Le(n,3.1,6.6,1,2.67,0,jt,{f:1.7,tw:.93,win:[.28,.82]}),Le(n,3.2,7.6,.1,3.67,-.5,jt,{roof:14999249}),Le(n,1.9,1.5,.35,3.77,1.1,rr,{f:1.2});for(let e of[-1,1])Ae(n,Y(e*1.3,3.77,-2.2),Y(e*.9,5,-1.5),.12,jt);Le(n,2.4,1.6,.14,4.95,-1.4,jt),n.add(new mn(.34,8,6),pe(.6,5.35,-1.4),jt),Ae(n,Y(0,5.05,-1.4),Y(0,6.4,-1.5),.04,jt),n.add(new ln(.72,.72,.28,12),pe(0,3.9,-2.9),jt),n.add(new Ra(.6,12).rotateX(-Math.PI/2),pe(0,4.05,-2.9),5227478),n.box(3.7,.12,1.5,0,.32,-10,bt,pn);for(let e of[-1,0,1])n.box(.62,.16,1.5,e,1.5,-7.1,bt,15854816);n.box(1.6,.3,.8,0,2.7,-4.6,bt,pn),us(n,1.85,-6.6,-3.4,2.67),us(n,1.55,5.4,7.4,t(.86)-.1),dn(n,.9,2.7,-4.4,1),dn(n,-.8,1.5,-6.2,3),dn(n,.3,4,-2.8,5,1)},my:n=>{let t=Ji(n,{L:11,W:2.9,H:1,D:.45,tr:.92,rake:1.6,sheer:.42,band:2830390,deck:15526109,n:14,line:.6});for(let e of[-1,1])for(let i of[-1.6,-.1,1.3])n.box(.03,.2,.95,e*(i>1?1.43:1.44),.5,i,bt,rr);n.box(2.3,.03,2.6,0,.95,-4,bt,pn),Le(n,2.35,5.6,.85,.96,0,jt,{f:2.6,tw:.86,win:[.26,.86]}),Le(n,2.6,6.4,.1,1.81,-1.4,jt,{roof:pn}),Le(n,1.9,.14,.4,1.9,1.55,rr,{f:.8}),n.box(1.7,.3,.45,0,1.91,.75,bt,15854816),n.box(1.9,.24,.5,0,1.91,-3.9,bt,15854816),n.box(.9,.3,.5,0,1.91,-2.9,bt,pn);for(let e of[-1,1])Ae(n,Y(e*1.15,1.9,-2.6),Y(e*.95,3.05,-1.9),.08,jt),Ae(n,Y(e*1.05,1.9,.9),Y(e*.9,3.05,.4),.045,jt),Ae(n,Y(e*1.05,.95,-4.4),Y(e*1.15,1.8,-4.3),.05,jt);Le(n,2.2,3.2,.12,3.05,-.8,jt),Ae(n,Y(0,3.15,-1.3),Y(0,3.9,-1.5),.04,jt),n.add(new mn(.2,7,5),pe(.5,3.3,-1.2),jt),n.box(2.5,.08,1,0,.2,-5.95,bt,pn),n.box(1.6,.12,1.5,0,t(.78)-.12,2.9,bt,15194559),us(n,1.1,1.8,4,t(.75)-.08,.3),n.box(1.3,.22,.45,0,.96,-5,bt,15854816),dn(n,.5,.97,-3.6,1),dn(n,-.5,1.92,-3.4,0,1)},mega:n=>{let t=Ji(n,{L:25,W:5,H:1.9,D:.8,tr:.9,rake:1.4,sheer:.3,full:2.7,band:2111052,deck:pn,n:20,line:.7});for(let e of[-1,1])for(let i=0;i<9;i++)n.box(.03,.24,.9,e*(2.46-Math.max(0,i-5)*.09),.85,-7+i*1.6,bt,rr);Le(n,4.4,14.5,1.15,1.8,-1.5,jt,{f:1.2,tw:.96,win:[.28,.82]}),Le(n,4.6,16.5,.12,2.95,-2.6,jt,{roof:pn}),Le(n,3.8,10.5,1.05,3.07,-1.6,jt,{f:1.4,tw:.95,win:[.26,.84]}),Le(n,4,12,.12,4.12,-2.6,jt,{roof:pn}),Le(n,3,6,.95,4.24,-1.4,jt,{f:1.8,tw:.92,win:[.26,.84]}),Le(n,3.1,6.8,.1,5.19,-1.8,jt);for(let e of[-1,1])Ae(n,Y(e*1.2,5.2,-2.6),Y(e*.6,6.5,-2),.12,jt);Le(n,1.8,1.4,.14,6.45,-1.9,jt);for(let e of[-1,1])n.add(new mn(.36,8,6),pe(e*.6,6.85,-1.9),jt);Ae(n,Y(0,6.5,-1.9),Y(0,8,-2),.05,jt),n.add(new ln(1.75,1.75,.08,20),pe(0,t(.8)+.02,7.7),7174272),n.add(new Ys(1.25,1.4,20).rotateX(-Math.PI/2),pe(0,t(.8)+.075,7.7),15921126);for(let e of[-1,1])n.box(.14,.02,1.2,e*.35,t(.8)+.065,7.7,bt,15921126);n.box(.6,.02,.14,0,t(.8)+.066,7.7,bt,15921126),n.box(4.2,.12,1.8,0,.36,-13.2,bt,pn),n.box(2.2,.1,1.3,0,1.82,-10.6,bt,jt),n.box(1.9,.02,1,0,1.92,-10.6,bt,5227478);for(let e of[-1.5,0,1.5])n.box(.62,.16,1.4,e,3.08,-9.6,bt,15854816);us(n,2.15,-10.4,-7,3.08),us(n,1.85,-8.2,-5,4.24),dn(n,1,3.08,-8.4,1),dn(n,-.9,1.82,-9.3,3),dn(n,.4,4.24,-6.4,5),dn(n,-.6,4.24,-6.2,2,1)},plank:n=>{n.box(1.1,.07,5,0,.75,0,bt,9410460);for(let t of[-.55,.55]){Ae(n,Y(t,1.25,-2.4),Y(t,1.25,2.4),.02,Ki,.02,4);for(let e of[-2.4,0,2.4])Ae(n,Y(t,.8,e),Y(t,1.25,e),.02,Ki,.02,3)}},ferry:n=>{Ji(n,{L:19,W:5.2,H:1.5,D:.6,tr:.96,rake:.6,sheer:.16,full:4.2,top:jt,stripe:2779804,band:2779804,boot:5909288,deck:7305856,n:14,open:.35,line:.62});for(let t of[-1,1]){n.box(.42,1.3,12.5,t*2.2,1.2,-1.4,bt,jt,.9);for(let e=0;e<9;e++)n.box(.46,.42,.7,t*2.2,1.7,-6.8+e*1.3,bt,3228495)}n.box(4.9,.14,11,0,2.5,-1.6,bt,jt),Le(n,4.3,6.6,1.05,2.64,-1.4,jt,{f:.3,tw:.97,win:[.35,.78]}),n.box(4.7,.1,8.4,0,3.69,-1.9,bt,15001316),Le(n,5,1.5,.9,3.79,1.2,jt,{f:-.25,tw:.98,win:[.4,.86]}),n.box(5.1,.07,1.7,0,4.69,1.2,bt,jt);for(let t of[-1,1])Le(n,.55,1.1,1.25,3.79,-4.6,2779804,{x:t*1.5,a:.3,tw:.9,roof:oo}),n.box(.5,.36,1.7,t*2.35,3.85,-2.4,bt,15235119);Ae(n,Y(0,4.7,1),Y(0,6.4,.8),.06,jt),n.box(1.2,.07,.12,0,5.6,.85,bt,jt),n.quad(Y(-1.5,1.35,8.9),Y(1.5,1.35,8.9),Y(1.4,2.9,9.3),Y(-1.4,2.9,9.3),bt,9411235),n.quad(Y(1.5,1.35,8.88),Y(-1.5,1.35,8.88),Y(-1.4,2.9,9.28),Y(1.4,2.9,9.28),bt,9411235);for(let[t,e,i]of[[-.9,6.4,13129021],[.7,5.6,15921126],[.8,3.4,3899041]])Le(n,.85,1.9,.34,1.12,e,i,{x:t}),Le(n,.75,1.1,.28,1.46,e-.1,i,{x:t,f:.7,a:.4,win:[.1,.9]});us(n,2.3,-6,1.9,3.79);for(let t=0;t<14;t++)dn(n,-1.8+t*1.37%3.6,3.79,-4+t*2.3%3.8,t,t%3===0)},pax:n=>{for(let e of[-1,1])Ji(n,{L:17.5,W:1.45,H:1.2,D:.45,tr:.92,rake:.7,sheer:.18,full:3,x:e*2,band:14721338,boot:2306364,deck:14672608,n:13});n.box(3.4,.6,13,0,.65,-1.6,bt,jt,.6),n.box(5.3,.1,15,0,1.22,-1.2,bt,14672608),Le(n,5.1,12.4,1.15,1.32,0,jt,{f:2.2,tw:.94,win:[.3,.8]}),Le(n,5.14,12.2,.12,1.36,0,14721338,{f:0}),n.box(4.9,.1,11.4,0,2.47,-1.2,bt,15001316),Le(n,3.4,2.4,.9,2.57,2.7,jt,{f:1.4,tw:.9,win:[.3,.88]}),us(n,2.35,-6.6,1.4,2.57),n.box(4.6,.06,5.4,0,3.85,-2.4,bt,16447728);for(let e of[-1,1])for(let i of[-4.9,-2.4,.1])Ae(n,Y(e*2.1,2.57,i),Y(e*2.1,3.85,i),.035,jt);let t=0;for(let e=-6.2;e<1.2;e+=.85){for(let i of[-1,1])n.box(1.6,.18,.26,i*1.1,2.57,e,bt,2779804);for(let i of[-1.7,-1.2,-.65,.6,1.1,1.65])t++*7%11<7&&dn(n,i,2.62,e+.03,t,1)}Ae(n,Y(0,3.47,2.2),Y(0,5,1.8),.06,jt),n.box(1,.06,.12,0,4.4,1.95,bt,jt);for(let e of[-1,1])n.box(.8,.06,.8,e*2,1.25,-8.3,bt,pn);for(let e=0;e<5;e++)dn(n,-1.8+e*.9,1.32,-7.3+e%2*.5,e+2)}},Pu=[[-640,104],[-470,108],[-300,106],[-190,90],[-110,66],[-52,38]],Hp=-1.1;function ta(n,t){let e=new Ia(n.map(([a,o])=>Y(a,0,o)),!!t,"centripetal"),i=e.getLength(),s=Math.max(12,Math.round(i/5)),r=e.getSpacedPoints(s);return{x:r.map(a=>a.x),z:r.map(a=>a.z),n:s,len:i,closed:t}}var ao=(n,t=0)=>{for(let e=t;e<=n.n;e++)if(ke(n.x[e],n.z[e])>Hp)return!1;return!0},ar={x:0,z:0,d:0};function ea(n,t){let e=t/n.len;e=n.closed?(e%1+1)%1:fs(e);let i=Math.min(n.n-1e-4,e*n.n),s=i|0,r=i-s,a=n.closed?(s+2)%n.n:Math.min(n.n,s+2),o=Math.max(0,s-(n.closed?0:1));return ar.x=n.x[s]+(n.x[s+1]-n.x[s])*r,ar.z=n.z[s]+(n.z[s+1]-n.z[s])*r,ar.d=Math.atan2(n.x[a]-n.x[o],n.z[a]-n.z[o]),ar}var Pc=(n,t,e)=>{let i=(t-n)%6.28318;return i>Math.PI&&(i-=6.28318),i<-Math.PI&&(i+=6.28318),n+i*e};function Vp(n,t,e,i,s,r,a){let o=kn(2207),l={},c=new wn,f=new bi(0,0,0,"YXZ"),d=Y(0,0,0),u=Y(1,1,1),p=new se,x=(h,v,M,I,W)=>{let X=new Re;v(X);let B=new Si(X.geo(),t,M);B.castShadow=B.receiveShadow=!0,B.frustumCulled=!1,B.matrixAutoUpdate=!1,B.count=0,B.instanceMatrix.setUsage(ri),n.add(B),l[h]={m:B,L:I,W,max:M,n:0}};x("sloopA",Hn.sloop(!1),24,6,1.9),x("sloopB",Hn.sloop(!0),14,6,1.9),x("sails",Hn.sails,10,6,1.9),x("cat",Hn.cat,24,6.8,3.7),x("my",Hn.my,24,11,2.9),x("cruiser",Hn.cruiser,4,5.6,1.9),x("rib",Hn.rib,12,2.6,1),x("plank",Hn.plank,1,4,1),x("pasA",Hn.pasara(16184040,3108751),12,2.7,1.1),x("pasB",Hn.pasara(3899041,16184040),12,2.7,1.1),x("fisher",Hn.fisher,5,5.2,1.7),x("yacht",Hn.yacht,14,19,4.3),x("mega",Hn.mega,4,25,5),x("ferry",Hn.ferry,1,19,5.2),x("pax",Hn.pax,1,17.5,5.4);let w=0,g=0,m=1;function b(h,v,M,I,W=1,X=0,B=1){let V=l[h];if(V.n>=V.max)return;let ot=Math.cos(I),mt=Math.sin(I),ft=V.L*W*.42,R=Math.max(.8,V.W*W*.5),lt=i.at(v+mt*ft,M+ot*ft),dt=i.at(v-mt*ft,M-ot*ft),Pt=i.at(v+ot*R,M-mt*R),U=i.at(v-ot*R,M+mt*R);return d.set(v,(lt+dt)*.5,M),f.set(Math.atan2(dt-lt,2*ft)*.9,I,Math.atan2(Pt-U,2*R)*.5*B+X,"YXZ"),u.setScalar(W),p.compose(d,c.setFromEuler(f),u),p.toArray(V.m.instanceMatrix.array,V.n++*16),h!=="sails"&&h!=="plank"&&r.shade.put(v-w*V.L*.09,.07,M-g*V.L*.09,I,V.W*W*.72,V.L*W*.6,.55*m),d.y}let E=[],_=[];{let h=[],v=[],M=kn(8),I=cn.coast,W=(V,ot)=>Math.hypot(V,ot+25)<16||Math.hypot(V-ci.x,ot-ci.z)<16,X=["my","sloopA","cat","sloopB","my","cat","sloopA"],B=0;for(let V=6;V<I.length-5;V++){if(V%19>12)continue;let ot=X[B%7],mt=ot==="my"?.8+M()*.18:.9+M()*.22,ft=l[ot].L*mt,R=l[ot].W*mt,lt=I[V],[dt,Pt]=s(V),U=ft/2+1.1,vt=lt[0]+dt*U,at=lt[1]+Pt*U;ke(lt[0]+dt*2.4,lt[1]+Pt*2.4)>-.5||ke(vt,at)>-1||ke(vt+dt*ft*.5,at+Pt*ft*.5)>-1.3||W(vt,at)||h.some(xt=>{let j=xt.x-vt,q=xt.z-at;return Math.abs(j*Pt-q*dt)<(xt.w+R)/2+.45&&Math.hypot(j,q)<(xt.l+ft)/2})||(h.push({x:vt,z:at,ry:Math.atan2(dt,Pt),s:mt,w:R,l:ft,o:M(),id:ot}),B++)}for(let V=9;V<I.length-4;V+=4+(M()*5|0)){let ot=I[V],[mt,ft]=s(V),R=ot[0]+mt*2,lt=ot[1]+ft*2;ke(R,lt)>-.35||Math.hypot(R+6,lt+23)<5||h.some(dt=>Math.abs((dt.x-R)*ft-(dt.z-lt)*mt)<dt.w/2+.8&&Math.hypot(dt.x-R,dt.z-lt)<dt.l)||v.push({x:R,z:lt,ry:Math.atan2(mt,ft)+Math.PI+(M()-.5)*.35,id:M()<.55?"pasA":"pasB",o:M()*9,s:.95+M()*.2})}h.sort((V,ot)=>V.o-ot.o),E.push(...h.slice(0,a?14:30)),_.push(...v.slice(0,20))}let T=ta([[-120,78],[-250,98],[-430,108],[-540,128],[-520,156],[-380,164],[-200,152],[-60,122],[-34,92]],!0),S=ta([[-20,66],[-140,88],[-330,122],[-400,146],[-250,150],[-90,132],[30,108],[40,84]],!0),L=ao(T),y=ao(S),A=ta([...Pu,[-27,10],[-8,-7],[.4,-23.6]]),P=[],D=(h,v,M)=>{for(let[I,W]of[[A,0],[T,-4],[S,-4]])for(let X=0;X<=I.n;X++)if(Math.hypot(I.x[X]-h,I.z[X]-v)<M+W)return!0;return!1},O=(h,v,M)=>{if(D(h,v,Math.max(10,M+4))||E.some(I=>Math.hypot(I.x-h,I.z-v)<M+I.l*.6+2)||P.some(I=>Math.hypot(I.x-h,I.z-v)<M+I.gap))return null;for(let I=0;I<6.28;I+=.79)if(ke(h+Math.cos(I)*M,v+Math.sin(I)*M)>Hp-.3)return null;for(let I of[6,5,4,3,2,1]){if(Pu[I-1][0]>h-14)continue;let W=ta([...Pu.slice(0,I),[h,v]]);if(ao(W))return W}return null},G=(h,v,M,I,W=1)=>{for(let X=0;X<60;X++){let B=Xn(I[0],I[1],o()),V=Xn(I[2],I[3],o()),ot=O(B,V,v);if(ot)return P.push({id:h,gap:v,o:M,x:B,z:V,r:ot,s:W,d:ot.len,want:!0,wait:0,ry:o()*6,ph:o()*9,v:0}),P[P.length-1]}return null},k=[-24,52,-8,40],F=[-85,62,-12,80],Z=[-210,60,30,125],tt=[-300,10,70,135],ht=[-460,-90,66,175],J=E.length+(a?12:27),et={s:0,cat:0,my:0},nt=[];for(let h of E)et[h.id[0]==="s"?"s":h.id]++;let Ct=Math.max(2,Math.round(J*.1));for(let h=0;h<Ct;h++)nt.push(G(h%2?"yacht":"mega",h%2?13:14.5,.4+h/Ct*.5,h?ht:[-230,-100,74,130],h%2?1.15+o()*.15:.95+o()*.2));let At=Math.max(0,Math.round(J*.3)-et.my),Ft=Math.ceil(At*.7);for(let h=0;h<Ft;h++)nt.push(G("yacht",10,.3+h/Ft*.6,tt,.74+o()*.12)||G("yacht",10,.3+h/Ft*.6,ht,.76));let qt=Array(At-Ft).fill("my");for(let h of["cat","s"])for(let v=Math.round(J*.3)-et[h];v>0;v--)qt.push(h);for(let h=qt.length-1;h>0;h--){let v=o()*(h+1)|0;[qt[h],qt[v]]=[qt[v],qt[h]]}qt.forEach((h,v)=>{let M=h==="s"?o()<.35?"sloopB":"sloopA":h,I=(v+.5)/qt.length,W=.92+o()*.2,X=h==="my"?7.5:h==="cat"?6:5;G(M,X,I,h!=="my"&&v%3<2?k:v%3?F:Z,W)||G(M,X,I,Z,W)||G(M,X,I,ht,W)});let Xt=[];for(let h=0;h<5;h++)Xt.push({id:h%2?"sloopB":"sloopA",r:T,s:T.len*h/5,v:2.4+o()*.7,sail:1,o:(h+.5)/5,k:0});for(let h=0;h<3;h++)Xt.push({id:h===1?"rib":"cruiser",r:S,s:S.len*h/3,v:6.5+h,o:.35+h*.25,k:0});let it=[];for(let h of[..._].sort((v,M)=>v.x-M.x)){if(it.length>=3)break;if(it.some(B=>Math.hypot(B.x-h.x,B.z-h.z)<30))continue;let v=-Math.sin(h.ry),M=-Math.cos(h.ry),I=h.x+v*3.4,W=h.z+M*3.4,X=ta([[I,W],[I+v*14,W+M*14],[Xn(I,-110,.55),Xn(W,66,.75)],[-180,92],[-300,112+it.length*14]]);ke(I,W)>-.7||!ao(X)||E.some(B=>Math.hypot(B.x-I,B.z-W)<4)||it.push({x:I,z:W,r:X,d:0,st:0,t:4+it.length*11,ry:h.ry})}let ct=[];{let h=cn.coast;for(let v of[[-58,0],[-34,0],[14,0],[34,0],[-86,0]]){let M=null,I=1e9;for(let W=6;W<h.length-5;W++){let[X,B]=s(W),V=h[W][0]+X*1.7,ot=h[W][1]+B*1.7,mt=Math.abs(h[W][0]-v[0]);mt<I&&ke(V,ot)<-.35&&ke(V+X*3,ot+B*3)<-.8&&Math.hypot(V-1,ot+26)>11&&!E.some(ft=>Math.hypot(ft.x-V,ft.z-ot)<ft.l/2+1.6)&&!_.some(ft=>Math.hypot(ft.x-V,ft.z-ot)<2.4)&&(I=mt,M={x:V,z:ot,nx:X,nz:B,cx:h[W][0]-X*.8,cz:h[W][1]-B*.8})}M&&I<22&&!ct.some(W=>Math.hypot(W.x-M.x,W.z-M.z)<3)&&ct.push(M)}}let Rt=[];nt.filter(Boolean).forEach((h,v)=>{if(!ct.length||Rt.length>=(a?4:10))return;let M=ct[v%ct.length],I=[h.x+4.5*h.s,h.z-5*h.s],W=[[M.x+M.nx*6,M.z+M.nz*6],[M.x,M.z]],X=null,B=-1;for(let V=0;V<46;V++){let ot=V?[[Xn(h.x,M.x,.35)+(o()-.5)*70,Xn(h.z,M.z,.35)+(o()-.5)*50],[Xn(h.x,M.x,.7)+(o()-.5)*50,Xn(h.z,M.z,.7)+(o()-.5)*34]]:[],mt=ta([I,...ot,...W]),ft=9;for(let lt=0;lt<mt.n-1&&ft>0;lt++)if(ke(mt.x[lt],mt.z[lt])>-.7)ft=-1;else for(let dt of[...P,...E])dt!==h&&(ft=Math.min(ft,Math.hypot(dt.x-mt.x[lt],dt.z-mt.z[lt])-(dt.gap?dt.gap*.75:dt.l*.5)));let R=ft<0?-1:Math.min(ft,3)-mt.len*.004;R>B&&(B=R,X=mt)}X&&Rt.push({b:h,l:M,r:X,d:0,dir:1,t:2+o()*26,ry:0,w:[99,99,99,99],k:[o(),o(),o(),o()]})});let Ot={id:"ferry",st:"gone",d:0,t:1,ry:0,back:!1},St={x:0,z:0,d:0};ea(A,A.len),Object.assign(St,{x:ar.x,z:ar.z,d:ar.d});let Ht=Array.from({length:44},()=>({t:-1,k:o()})),fe={x:St.x+Math.sin(St.d)*8.7,z:St.z+Math.cos(St.d)*8.7},Zt=[[St.x+Math.sin(St.d)*6.6,St.z+Math.cos(St.d)*6.6],[4.3,-34.4],[1,-39.8]],ee=0,de=170,Jt=new we,he=new Ge(new Float32Array(de*3),3);he.setUsage(ri),Jt.setAttribute("position",he),Jt.setAttribute("color",new Ge(new Float32Array(de*3).fill(1),3));let Ee=new Gi({map:e.map,color:16766880,size:2.4,transparent:!0,opacity:0,depthWrite:!1,blending:Ls,fog:!1}),Fe=new os(Jt,Ee);Fe.renderOrder=5,Fe.frustumCulled=!1,n.add(Fe);let Me=0,Ce=(h,v,M)=>{Me<de&&he.setXYZ(Me++,h,v,M)},K={sloopA:8.7,sloopB:8.7,cat:9.9,cruiser:2,my:4,yacht:6.5,mega:8.1},Ve={cat:[[1.4,-2]],my:[[1.7,-3.6],[2.7,-1.5]],yacht:[[2.4,-5.6],[3.4,-3.6],[1.9,5]],mega:[[2.8,-9],[4,-7],[5,-4.6],[2.6,7]]},ce={yacht:9,mega:9},N=!1;return{overlays:[Fe],kinds:l,list:P,line:Ot,tenders:Rt,update(h,v,M,I,W,X){let B=1+Math.max(0,v.pace-1)*.3,V=Math.atan2(-I.x,-I.y),ot=v.wx==="storm"?1:v.wx==="bura"?.7:v.wx==="jugo"?.35:0;w=v.sx,g=v.sz,m=v.shadow,Me=0;for(let R in l)l[R].n=0;let mt=!N;N=!0;let ft=Math.min(E.length,Math.round(v.moored*E.length));for(let R=0;R<ft;R++){let lt=E[R];v.clear&&Math.hypot(lt.x-v.clear.x,lt.z-v.clear.z)<15||b(lt.id,lt.x,lt.z,lt.ry+Math.sin(M*.5+lt.o*20)*.025,lt.s,Math.sin(M*1.1+lt.o*30)*(.012+ot*.05))}if(v.small)for(let R of _)b(R.id,R.x,R.z,R.ry+Math.sin(M*.6+R.o)*.05,R.s,Math.sin(M*1.4+R.o)*.03);for(let R of P){let lt=R.o<v.anchor;if(lt!==R.want&&(R.want=lt,R.wait=o()*9),mt&&(R.d=lt?R.r.len:0),(R.wait-=h*B)>0&&!mt&&R.d<=0)continue;let dt=R.want?R.r.len-R.d:R.d,Pt=R.wait<=0&&(R.want?dt>.05:R.d>0);if(R.d<=0&&!R.want)continue;let U=Pt?Math.min(ce[R.id]||13,.5+.24*Math.min(dt+(R.want?0:60),R.want?1e9:R.r.len-R.d+3)):0;R.v+=(U-R.v)*Math.min(1,h*.8),Pt&&(R.d=fs(R.d+(R.want?1:-1)*R.v*B*h,0,R.r.len));let vt=ea(R.r,R.d),at=R.want&&dt<4,xt=V+Math.sin(M*.11+R.ph)*.3+Math.sin(M*.27+R.ph*2)*.08;R.ry=mt&&at?xt:Pc(R.ry,at||!Pt?xt:vt.d+(R.want?0:Math.PI),Math.min(1,h*(at?.35:1.4)));let j=vt.x,q=vt.z,z=b(R.id,j,q,R.ry,R.s,0,ce[R.id]?.4:1);r.trail("a"+R.ph,j,q,l[R.id].L*R.s,l[R.id].W*.7,h),Ce(j,z+K[R.id]*R.s,q);let $=Ve[R.id];if($)for(let[_t,yt]of $)Ce(j+Math.sin(R.ry)*yt*R.s,z+_t*R.s,q+Math.cos(R.ry)*yt*R.s)}for(let R of Xt){let lt=R.o<v.tours&&(R.r===T?L:y)?1:0;if(R.k=mt?lt:fs(R.k+(lt?h:-h)*.25),R.k<=.01)continue;R.s+=R.v*B*h;let dt=ea(R.r,R.s),Pt=dt.x,U=dt.z,vt=dt.d,at=Math.hypot(I.x,I.y)||1,xt=Math.sin(vt)*I.y-Math.cos(vt)*I.x,j=R.sail?fs(xt/at,-1,1)*.13:0;b(R.id,Pt,U,vt,R.k,j),R.sail&&b("sails",Pt,U,vt,R.k,j),r.trail("t"+R.v+R.o,Pt,U,l[R.id].L,l[R.id].W*(R.sail?.55:.8),h)}for(let R of it){R.t-=h*B,R.st===0&&R.t<0&&v.fish?R.st=1:R.st===1?(R.d=Math.min(R.r.len,R.d+4.2*B*h),(R.d>=R.r.len||!v.fish)&&(R.st=2,R.t=v.fish?24:0)):R.st===2&&R.t<0?R.st=3:R.st===3&&(R.d-=Math.min(4.2,.8+R.d*.25)*B*h,R.d<=.05&&(R.d=0,R.st=0,R.t=18));let lt=ea(R.r,R.d),dt=lt.x,Pt=lt.z;R.ry=Pc(R.ry,R.st===1?lt.d:R.st===3?R.d<5?lt.d:lt.d+Math.PI:R.st===2?V:lt.d,Math.min(1,h*1.1)),b("fisher",dt,Pt,R.ry,.92),r.trail("f"+R.x,dt,Pt,4.6,1.3,h),R.st&&Ce(dt,2.7,Pt)}for(let R of Rt){for(let xt=0;xt<4;xt++)if(R.w[xt]<7){R.w[xt]+=h*B;let j=R.w[xt]/7,q=R.k[xt]<.5?-1:1,z=Math.max(0,j-.3);j>0&&W(Xn(R.l.x,R.l.cx,Math.min(1,j/.3))-R.l.nx*z*3.6+R.l.nz*q*z*9,Xn(R.l.z,R.l.cz,Math.min(1,j/.3))-R.l.nz*z*3.6-R.l.nx*q*z*9,Math.atan2(-R.l.nx+(z?R.l.nz*q*2.5:0),-R.l.nz-(z?R.l.nx*q*2.5:0)),xt,M,j<.12?.2:0)}if(!(R.b.want&&R.b.r.len-R.b.d<1)&&R.d<=.01)continue;let dt=R.r.len,Pt=v.wx==="sunny"||v.wx==="jugo";if((R.t-=h*B)<0&&(Pt||R.d>.01)){let xt=R.dir>0?dt-R.d:R.d;if(R.d=fs(R.d+R.dir*Math.min(9,.6+xt*.45,1+(dt-xt)*.7)*B*h,0,dt),xt<.1){if(R.dir>0)for(let j=0;j<4;j++)R.w[j]=-.6-j*.7,R.k[j]=o();R.dir*=-1,R.t=R.dir<0?7:12+o()*16}}let U=ea(R.r,R.d),vt=U.x,at=U.z;R.ry=Pc(R.ry,U.d+(R.dir<0&&dt-R.d>1.5?Math.PI:0),Math.min(1,h*2.5)),b("rib",vt,at,R.ry),r.trail(R,vt,at,2.6,.8,h),R.d>1&&Ce(vt,1.1,at)}{let R=Ot,lt=A.len;if(R.t-=h*B,mt&&(R.id=v.pax?"pax":"ferry",R.st=v.ferry||v.pax?"dock":"gone",R.d=v.ferry||v.pax?lt:0,R.t=14,R.ry=St.d,ee=0),R.st==="gone"&&R.t<0){let dt=R.id==="ferry"&&v.pax?"pax":v.ferry?"ferry":v.pax?"pax":null;dt?(R.id=dt,R.st="in",R.d=0,R.v=0):R.t=3}else R.st==="in"?(R.d=Math.min(lt,R.d+Math.min(R.id==="pax"?26:19,.5+.2*(lt-R.d))*B*h),lt-R.d<.15&&(R.d=lt,R.st="dock",R.t=R.id==="pax"?26:16,ee=R.id==="pax"?Ht.length:10,Ht.forEach((dt,Pt)=>{dt.t=Pt<ee?-Pt*.38-.6:99,dt.k=o()}))):R.st==="dock"&&R.t<0?(R.st="out",R.back=!0,R.v=0):R.st==="out"&&(R.v=Math.min(R.back?2.2:15,(R.v||0)+h*(R.back?.7:1.6)),R.d-=R.v*B*h,R.back&&lt-R.d>15&&(R.back=!1),R.d<1&&(R.st="gone",R.t=v.pax?5:28));if(R.st!=="gone"&&!v.stage){let dt=ea(A,R.d),Pt=dt.x,U=dt.z,vt=R.st==="out"&&!R.back?dt.d+Math.PI:dt.d;R.ry=mt?vt:Pc(R.ry,vt,Math.min(1,h*(R.back?.4:.5))),b(R.id,Pt,U,R.ry,1,0,.35),r.trail("l"+R.id,Pt,U,17,R.id==="pax"?4:3.4,h),Ce(Pt,R.id==="pax"?5.1:6.5,U),R.st==="dock"&&b("plank",fe.x,fe.z,St.d,1,0,0)}if(ee&&W&&!v.stage){let dt=0;for(let Pt=0;Pt<ee;Pt++){let U=Ht[Pt];if((U.t+=h*B)>13||(dt++,U.t<0))continue;let vt=U.k<.5?-1:1,at=U.t/13*24,xt=at<7.5?0:at<14?1:2,j=Zt[xt],q=xt<2?Zt[xt+1]:[1+vt*17,-39.8-(vt>0?6:1.5)-U.k*1.5],z=xt===0?at/7.5:xt===1?(at-7.5)/6.5:(at-14)/10,$=(U.k*7%1-.5)*(xt?1.1:.7);W(Xn(j[0],q[0],z)+$,Xn(j[1],q[1],z)+$*.3,Math.atan2(q[0]-j[0],q[1]-j[1]),Pt,M,xt?0:.42*(1-Math.max(0,z-.75)*4))}dt||(ee=0)}}for(let R in l){let lt=l[R];lt.m.count=lt.n,lt.m.visible=lt.n>0,lt.n&&(lt.m.instanceMatrix.needsUpdate=!0)}Jt.setDrawRange(0,Me),Ee.opacity=Math.min(1,e.opacity*1.3),Fe.visible=Ee.opacity>.02,he.needsUpdate=!0},debug:()=>({li:Me,op:Ee.opacity,mix:[...E,...P].reduce((h,v)=>(h[v.id]=(h[v.id]||0)+1,h),{}),tris:Object.fromEntries(Object.entries(l).map(([h,v])=>[h,v.m.geometry.attributes.position.count/3])),berth:E.length,pas:_.length,anchored:P.length,tenders:Rt.length,lands:ct.length,far:P.filter(h=>ce[h.id]).map(h=>[h.id,+h.s.toFixed(2),Math.round(Math.hypot(h.x,h.z+20))*2]),okA:L,okB:y,fish:it.length,main:ao(A),dock:St,line:Ot.st+Ot.id})}}var $e={idle:0,walk:1,sit:2,eat:3,grill:4,pump:5,ride:6,lie:7,photo:8,hammer:9,wave:10,edge:11,note:12},j_=[15780004,14857356,13209446,16176824,10250308,7292720],X_=[2759958,4862242,8016432,13081178,1776156,10197656],$_=.54,Lu=class{constructor(){this.p=[],this.n=[],this.c=[],this.b=[]}add(t,e,i,s=0,r=16777215){t=t.index?t.toNonIndexed():t;let a=t.attributes.position,o=t.attributes.normal,l=new It(r);for(let c=0;c<a.count;c++)this.p.push(a.getX(c),a.getY(c),a.getZ(c)),this.n.push(o.getX(c),o.getY(c),o.getZ(c)),this.c.push(l.r,l.g,l.b),this.b.push(e,i,s);return this}geo(t){let e=new Zs,i=(s,r)=>new ue(s,r);e.setAttribute("position",i(this.p,3)),e.setAttribute("normal",i(this.n,3)),e.setAttribute("color",i(this.c,3)),e.setAttribute("bone",i(this.b,3));for(let s of["aPose","aTop","aLow","aLook"]){let r=new Mi(new Float32Array(t*4),4);r.setUsage(ri),e.setAttribute(s,r)}return e}},hi=(n,t,e,i,s,r,a,o)=>new ln(n,t,e-i,a,1,!!o).translate(s,(i+e)/2,r),Pi=(n,t,e,i,s,r,a,o=8,l=6)=>new mn(n,o,l).scale(s,r,a).translate(t,e,i),Iu=(n,t,e)=>new La(n.map(([i,s])=>new Ut(i,s)),t).scale(1,1,e);function Gp(n){let t=new Lu,e=n?10:6,i=n?7:4;if(t.add(Iu([[.12,.94],[.166,1],[.158,1.1],[.178,1.25],[.186,1.36],[.15,1.45],[.055,1.49]],e,.62),0,1),t.add(Iu([[.02,.8],[.13,.82],[.17,.9],[.166,1.01]],e,.66),0,2),n&&t.add(hi(.05,.055,1.55,1.44,0,0,7,1),0,3),t.add(Pi(.104,0,1.625,.004,.92,1.2,1,n?12:6,n?9:5),1,3),n){for(let r of[-1,1])t.add(Pi(.0125,r*.036,1.638,.097,1,1.25,.6,5,4),1,0,0,2365974),t.add(new ii(.034,.007,.01).rotateZ(-r*.1).translate(r*.037,1.664,.099),1,4),t.add(Pi(.02,r*.097,1.62,0,.5,1.2,.9,5,4),1,3);t.add(Pi(.014,0,1.612,.108,.8,1.5,1,5,4),1,3),t.add(new ii(.044,.008,.008).translate(0,1.572,.098),1,0,0,11032650)}let s=(r,a)=>new mn(r,n?11:6,n?6:3,0,6.2832,0,a);t.add(s(.113,1.45).scale(.95,1.15,1.04).rotateX(-.38).translate(0,1.638,-.008),1,4,2),t.add(s(.117,1.62).scale(.97,1.17,1.05).rotateX(-.52).translate(0,1.637,-.01),1,4,1),t.add(Pi(.09,0,1.55,-.062,1.08,1.5,.62,n?9:5,n?7:4),1,4,1),n&&t.add(Pi(.045,0,1.76,-.075,1.1,.9,1,7,5),1,4,1),t.add(hi(.215,.225,1.7,1.685,0,0,n?14:7),1,0,3,15325356),t.add(hi(.085,.115,1.8,1.69,0,0,n?10:6),1,0,3,15325356),n&&t.add(hi(.117,.119,1.725,1.695,0,0,10,1),1,0,3,9132602);for(let r of[1,-1]){let a=r>0?2:4,o=r>0?6:8,l=r*.205,c=r*.088;n&&t.add(Pi(.062,l-r*.012,1.405,0,1,1,.95,7,6),a,1),t.add(hi(.056,.05,1.41,1.25,l,0,i,1),a,1),t.add(hi(.042,.038,1.27,1.13,l,0,i,1),a,6),t.add(hi(.039,.03,1.15,.9,l,0,i,1),a+1,6),t.add(Pi(.037,l,.865,.008,.7,1.35,1,n?7:4,n?6:3),a+1,3),t.add(hi(.092,.066,.92,.48,c,0,i,1),o,2),n&&t.add(Pi(.064,c,.485,0,1,1,1,7,5),o,5),t.add(hi(.062,.042,.5,.1,c,0,i,1),o+1,5),t.add(n?Pi(.055,c,.045,.045,.85,.75,2.2,8,5):new ii(.09,.08,.24).translate(c,.04,.045),o+1,0,0,15855074)}return t.add(new ln(.187,.2,.62,n?9:5,1,!0,-1.15,2.3).scale(1,1,.78).translate(0,.93,.012),0,0,4,2375770),t.add(Iu([[.17,.99],[.2,.8],[.255,.56]],e,.8),0,2,6),t.add(hi(.2,.18,1.325,1.31,-.3,.3,n?14:7),10,0,5,12172994),t.add(hi(.085,.06,1.345,1.325,-.36,.33,n?10:5),10,0,5,16777215),n&&(t.add(Pi(.045,-.36,1.35,.33,1.3,.5,.8,7,5),10,0,5,14848074),t.add(hi(.028,.022,1.42,1.325,-.23,.24,7),10,0,5,15319903)),t}var Wp=n=>n.map(t=>{let e=new It(t);return`vec3(${e.r.toFixed(4)},${e.g.toFixed(4)},${e.b.toFixed(4)})`}).join(","),q_=`attribute vec3 bone; attribute vec4 aPose,aTop,aLow,aLook; vec3 pP,pN;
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
    else { sL=-.75; eL=-1.35; sR=-.7+.05*sin(w*2.6); eR=-1.5; ot=-.14; hd=.3; ln=.06; }
    if(aLook.z>.5&&A<1.5){ sR=-.55; eR=-1.75; ot=.16; }
    pP=position; pN=normal; float F=bone.z, fem=aLook.x;
    if((F>.5&&F<1.5&&fem<.5)||(F>1.5&&F<2.5&&fem>.5)||(F>2.5&&F<3.5&&!has(2.))||(F>3.5&&F<4.5&&!has(1.))||(F>4.5&&F<5.5&&aLook.z<.5)||(F>5.5&&!has(4.))){ pP=vec3(0.,1.2,0.); pN=vec3(0.,1.,0.); }
    if(fem>.5){ if(B<.5){ float wa=1.-.14*(1.-smoothstep(.0,.13,abs(pP.y-1.12))); pP.x*=wa*(pP.y>1.2?.9:1.02); pP.z*=wa+.12*(1.-smoothstep(0.,.1,abs(pP.y-1.27)))*step(0.,pP.z); } else if(B>1.5&&B<5.5) pP.x*=.88; if(B>1.5&&B<9.5&&B!=6.&&B!=8.) pP.x*=.985; }
    if(B>5.5&&B<9.5){ bool R=B>7.5; if(B==7.||B==9.) rx(vec2(.49,0.),R?kR:kL); rx(vec2(.9,0.),R?hR:hL); }
    else { if(B>1.5&&B<5.5){ bool R=B>3.5; float sd=R?-1.:1.; if(B==3.||B==5.) rx(vec2(1.14,0.),R?eR:eL); rx(vec2(1.4,0.),R?sR:sL); rz(vec2(sd*.19,1.4),sd*(ot+(A>9.5&&A<10.5&&R?-.25-.3*sin(w*1.6):0.))); if(A>9.5&&A<10.5&&R) pP.x-=.02; }
      if(B==1.) rx(vec2(1.5,0.),hd); if(B>9.5) pP.y+=.012*abs(s)*m; rx(vec2(.94,0.),ln); }
    pP.y+=dy; if(fl>.5){ rx(vec2(0.,0.),-1.5708); pP.y+=.13; pP.z+=.85; } }
  const vec3 SK[6]=vec3[6](${Wp(j_)}); const vec3 HR[6]=vec3[6](${Wp(X_)});
  vec3 tint(vec3 c){ float S=bone.y; vec3 k=SK[int(aTop.w+.5)]; return S<.5?c:S<1.5?aTop.rgb:S<2.5?aLow.rgb:S<3.5?k:S<4.5?HR[int(aLow.w+.5)]:S<5.5?(aLook.w>.5?k:aLow.rgb):(has(8.)?aTop.rgb:k); }`,Ii=(n={})=>{var i,s,r,a;let t=new It((i=n.top)!=null?i:15921126),e=new It((s=n.low)!=null?s:3819092);return{g:n.g?1:0,top:t,low:e,skin:(r=n.skin)!=null?r:1,hair:(a=n.hair)!=null?a:1,bits:(n.apron?1:0)+(n.hat?2:0)+(n.skirt?4:0)+(n.sleeves?8:0),bare:n.bare?1:0,tray:0}},jp=[14840411,15921126,3899041,15774796,5940620,14248586,5070735,16777215,10208472,13193039,9418099,16046534],Xp=[3820643,14273714,7043718,15921126,3095108,12160874,8165032];function lo(n){let t=n()<.5;return Ii({g:t,top:jp[n()*jp.length|0],low:Xp[n()*Xp.length|0],skin:[0,0,1,1,1,2,3,3,4,5][n()*10|0],hair:n()*6|0,hat:n()<.3,bare:n()<.78,skirt:t&&n()<.42})}var Du={f:Ii({g:1,top:16183780,low:3104637,skin:1,hair:2,bare:1}),m:Ii({top:3112838,low:14207400,skin:1,hair:1,bare:1})},$p={waiter:n=>({...n,top:new It(16513781),low:new It(2106924),bare:0,bits:1}),cook:n=>({...n,top:new It(16513781),low:new It(3752522),bare:0,bits:9}),bikes:n=>({...n,top:new It(15774796),bits:0}),shop:n=>({...n,top:new It(8232042),bare:0,bits:9})};function qp(n,t){let e=t?20:56,i=t?150:380,s=[[Gp(!0),e],[Gp(!1),i]].map(([p,x])=>{let w=(b,E)=>(b.onBeforeCompile=_=>{_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
`+q_).replace("#include <begin_vertex>",(E?"pose();":"")+"vec3 transformed=pP;"),E||(_.vertexShader=_.vertexShader.replace("#include <color_vertex>","vColor=vec4(tint(color.rgb),1.);").replace("#include <beginnormal_vertex>","pose(); vec3 objectNormal=pN;"))},b.customProgramCacheKey=()=>"people"+(E?"d":""),b),g=p.geo(x),m=new Si(g,w(new Zn({vertexColors:!0})),x);return m.customDepthMaterial=w(new Br({depthPacking:Bh}),1),m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1,m.matrixAutoUpdate=!1,m.count=0,m.instanceMatrix.setUsage(ri),n.add(m),{m,n:x,k:0,M:m.instanceMatrix.array,a:["aPose","aTop","aLow","aLook"].map(b=>g.attributes[b])}}),r=e+i,a=new Array(r).fill(null),o=new Float32Array(r*3),l=0,c=0,f=0,d=0,u=0;return{pos:o,keys:a,get count(){return l},near2:()=>u,begin(p){l=0;for(let x of s)x.k=0;c=p.position.x,f=p.position.y,d=p.position.z,u=t?196:576},put(p,x,w,g,m,b,E,_,T,S=0,L=1){let A=(x-c)**2+(w-f)**2+(g-d)**2<u&&s[0].k<s[0].n?s[0]:s[1];if(A.k>=A.n)return!1;let P=A.k++,D=P*16,O=$_*L*(T.g?.945:1),G=Math.cos(m)*O,k=Math.sin(m)*O,F=A.M,[Z,tt,ht,J]=A.a,et=P*4;F[D]=G,F[D+1]=0,F[D+2]=-k,F[D+3]=0,F[D+4]=0,F[D+5]=O,F[D+6]=0,F[D+7]=0,F[D+8]=k,F[D+9]=0,F[D+10]=G,F[D+11]=0,F[D+12]=x,F[D+13]=w,F[D+14]=g,F[D+15]=1;let nt=Z.array;return nt[et]=b,nt[et+1]=E%6283.18,nt[et+2]=_,nt=tt.array,nt[et]=T.top.r,nt[et+1]=T.top.g,nt[et+2]=T.top.b,nt[et+3]=T.skin,nt=ht.array,nt[et]=T.low.r,nt[et+1]=T.low.g,nt[et+2]=T.low.b,nt[et+3]=T.hair,nt=J.array,nt[et]=T.g,nt[et+1]=T.bits,nt[et+2]=S,nt[et+3]=T.bare,l<r&&(a[l]=p,o[l*3]=x,o[l*3+1]=w+.5,o[l*3+2]=g,l++),!0},end(){for(let p of s)if(p.m.count=p.k,p.m.visible=p.k>0,p.k){p.m.instanceMatrix.needsUpdate=!0;for(let x of p.a)x.needsUpdate=!0}},find(p){for(let x=0;x<l;x++)if(a[x]===p)return x;return-1},tris:()=>s.map(p=>p.m.geometry.attributes.position.count/3)}}var Y_=(n,t)=>[-(n-700)/2,-(t-150)/2],Os=cn.street,Ic=[0];for(let n=1;n<Os.length;n++)Ic.push(Ic[n-1]+Math.hypot(Os[n][0]-Os[n-1][0],Os[n][1]-Os[n-1][1]));var or=Ic[Ic.length-1],Fs={x:0,z:0,tx:0,tz:0};function Li(n,t){let e=Math.max(0,Math.min(.9999,n))*(Os.length-1),i=e|0,s=e-i,r=Os[i],a=Os[i+1],o=Math.hypot(a[0]-r[0],a[1]-r[1])||1;Fs.tx=(a[0]-r[0])/o,Fs.tz=(a[1]-r[1])/o;let l=Fs.tx>0?-1:1;return Fs.x=r[0]+(a[0]-r[0])*s+Fs.tz*t*l,Fs.z=r[1]+(a[1]-r[1])*s-Fs.tx*t*l,Fs}var Nu=40,co=.66,Z_=[15780004,14857356,13209446,16176824,10250308,7292720];function Yp(n,t,e,i,s,r){var xt;let a=kn(314),o=(j,q,z=!0)=>{let $=new Si(j.geo(),t,q);return $.castShadow=z,$.frustumCulled=!1,$.matrixAutoUpdate=!1,$.count=0,$.instanceColor=new Mi(new Float32Array(q*3).fill(1),3),$.instanceMatrix.setUsage(ri),n.add($),$},l=(j,q,z,$,_t,yt,Mt=1,wt=Mt)=>{let Et=j.instanceMatrix.array,Vt=q*16,ne=Math.cos(yt),xe=Math.sin(yt);Et[Vt]=ne*Mt,Et[Vt+1]=0,Et[Vt+2]=-xe*Mt,Et[Vt+3]=0,Et[Vt+4]=0,Et[Vt+5]=wt,Et[Vt+6]=0,Et[Vt+7]=0,Et[Vt+8]=xe*Mt,Et[Vt+9]=0,Et[Vt+10]=ne*Mt,Et[Vt+11]=0,Et[Vt+12]=z,Et[Vt+13]=$,Et[Vt+14]=_t,Et[Vt+15]=1},c=qp(n,r),f=r?70:210,d=[],u=Array.from({length:48},()=>lo(a));for(let j=0;j<f;j++)d.push({o:.03+Math.pow(a(),.8)*.94,R:.95+a()*1.75,v:(.42+a()*.36)/or*(a()<.5?-1:1),ph:a()*9,s:.93+a()*.13,stop:0,act:0,l:lo(a)});let p=new Re,x=new ws(.25,.035,5,12).rotateY(Math.PI/2);p.add(x,pe(0,.28,-.38),3159098),p.add(x,pe(0,.28,.38),3159098),p.box(.05,.06,.62,0,.5,0,bt,16777215),p.box(.05,.42,.05,0,.3,-.12,bt,16777215),p.box(.05,.42,.05,0,.42,.34,bt,16777215),p.box(.42,.05,.05,0,.82,.34,bt,3159098),p.box(.14,.05,.24,0,.72,-.14,bt,3159098);let w=o(p,Nu),g=[3112872,14840411,15774796,5940620].map(j=>new It(j));for(let j=0;j<Nu;j++)w.setColorAt(j,g[j%4]);let m=new Re;m.add(new ln(.46,.46,.06,10).translate(0,.68,0),bt,16447212),m.box(.08,.68,.08,0,0,0,bt,5982778);for(let j of[-1,1])m.box(.34,.06,.34,j*.72,.4,0,bt,11107671),m.box(.06,.5,.34,j*.88,.4,0,bt,11107671),m.box(.28,.4,.28,j*.72,0,0,bt,9134659);let b=new Re;b.box(.06,2.1,.06,0,0,0,bt,9134659);for(let q=0;q<8;q++){let z=q/8*6.283,$=(q+1)/8*6.283,_t=q%2?16777215:15915460;b.tri(Y(Math.cos($)*1.12,1.9,Math.sin($)*1.12),Y(Math.cos(z)*1.12,1.9,Math.sin(z)*1.12),Y(0,2.4,0),bt,_t),b.tri(Y(Math.cos(z)*1.12,1.9,Math.sin(z)*1.12),Y(Math.cos($)*1.12,1.9,Math.sin($)*1.12),Y(0,2.38,0),bt,_t,2,.7)}let E=o(m,12),_=o(b,40),T=(()=>{let j=new Re;return j.box(.62,.05,1.5,0,0,0,bt,16777215),o(j,28,!1)})(),S=jn.konoba,L=pe(S.x,S.y,S.z,S.ry,Ie),y=[],A=[];for(let j=0;j<12;j++){let q=(xt=[2,1,3,0,4,5][j/2|0])!=null?xt:0,z=Y(-3.6+q*1.45,0,S.d/2+.95+j%2*1.35).applyMatrix4(L);y.push(z),l(E,j,z.x,z.y,z.z,S.ry,Ie);for(let $ of[-1,1])A.push({x:z.x+Math.cos(S.ry)*.72*$*Ie,y:z.y+.02,z:z.z-Math.sin(S.ry)*.72*$*Ie,ry:S.ry-$*Math.PI/2})}E.instanceMatrix.needsUpdate=!0;let P=[14840411,15774796,3906483,16777215,5940620].map(j=>new It(j)),D=[];for(let j=0;j<28;j++){let q=a(),z=512+q*50-4-a()*11,$=66+q*92,[_t,yt]=Y_(z,$);D.push({x:_t,z:yt,y:Math.max(.12,ke(_t,yt)),ry:-1.1+a()*.5}),l(T,j,_t,D[j].y+.03,yt,D[j].ry,co),T.setColorAt(j,P[a()*5|0])}T.instanceMatrix.needsUpdate=!0;for(let j=0;j<40;j++)_.setColorAt(j,j<12?new It(16774886):P[a()*5|0]);let O=jn.bikes,G=[],k={};{let j=0,q=1e9;for(let ne=0;ne<=400;ne++){let xe=Li(ne/400,0),yn=Math.hypot(xe.x-O.x,xe.z-O.z);yn<q&&(q=yn,j=ne/400)}let z=ne=>{let xe=2.5;for(;xe>1.1;xe-=.1){let yn=Li(ne,xe+.45);if(ke(yn.x,yn.z)>.2)break}return xe},$=2.5;for(let ne=0;ne<16;ne++)$=Math.min($,z(j+(ne-7.5)*.5/or));let _t=Li(j,0),yt={x:_t.x,z:_t.z},Mt=Li(j,1),wt=Math.atan2(Mt.x-yt.x,Mt.z-yt.z);Object.assign(k,{ry:wt,off:$,bo:j});for(let ne=0;ne<16;ne++){let xe=Li(j+(ne-7.5)*.5/or,$);G.push({x:xe.x,y:Ci(xe.x,xe.z)+.02,z:xe.z,ry:wt+.12})}let Et=Li(j-1.4/or,$-1.5);k.desk={x:Et.x,y:Ci(Et.x,Et.z)+.02,z:Et.z};let Vt=Li(j+1.2/or,$-1.2);k.home={x:Vt.x,y:Ci(Vt.x,Vt.z)+.02,z:Vt.z}}let F=(j,q,z,$)=>{let _t=new Zs;_t.setAttribute("position",new Ge(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,1]),3)),_t.setIndex([0,2,1,0,3,2]);let yt=new Mi(new Float32Array(j*4),4),Mt=new Mi(new Float32Array(j*4),4);yt.setUsage(ri),Mt.setUsage(ri),_t.setAttribute("a",yt),_t.setAttribute("b",Mt),_t.instanceCount=0;let wt=new He(_t,new rn({uniforms:z,transparent:!0,depthWrite:!1,blending:$,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-40,vertexShader:"attribute vec4 a,b; varying vec2 u; varying float o; varying vec2 w; void main(){ u=position.xz; o=b.z; float c=cos(a.w),s=sin(a.w); vec2 q=position.xz*b.xy; vec3 p=vec3(a.x+q.x*c+q.y*s,a.y,a.z-q.x*s+q.y*c); w=p.xz; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:q}));return wt.frustumCulled=!1,n.add(wt),{m:wt,a:yt.array,b:Mt.array,n:0,put(Et,Vt,ne,xe,yn,sn,Ze){if(this.n>=j)return;let en=this.n++*4;this.a[en]=Et,this.a[en+1]=Vt,this.a[en+2]=ne,this.a[en+3]=xe,this.b[en]=yn,this.b[en+1]=sn,this.b[en+2]=Ze},done(){_t.instanceCount=this.n,yt.needsUpdate=Mt.needsUpdate=!0,this.n=0}}},Z=F(130,"varying vec2 u; varying float o; varying vec2 w; void main(){ float d=dot(u,u); gl_FragColor=vec4(0.,.012,.03,o*(1.-smoothstep(.15,1.,d))); }",{},ls),tt={t:{value:i.rip},T:{value:0},L:{value:1}},ht=F(34,`varying vec2 u; varying float o; varying vec2 w; uniform sampler2D t; uniform float T,L; void main(){ float k=1.-(u.y*.5+.5), x=abs(u.x); // k: 0 at the stern, 1 at the tail
    float n=texture2D(t,w*.11+T*.01).b*.6+texture2D(t,w*.37).b*.4, arm=1.-smoothstep(0.,.16+.1*k,abs(x-.10-k*.72)), core=1.-smoothstep(.05,.22+.1*k,x); float f=(arm*.7*(1.-k)+core*(1.-smoothstep(.1,.75,k)))*smoothstep(.34,.66,n+.12*(1.-k)); gl_FragColor=vec4(vec3(.85,.9,.93)*L,clamp(f*o,0.,.9));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`,tt,ls);Z.m.renderOrder=2,ht.m.renderOrder=3;let J=new Map,nt=Vp(n,t,e,i,s,{shade:Z,trail:(j,q,z,$,_t,yt)=>{let Mt=J.get(j);Mt||J.set(j,Mt={x:q,z,s:0,d:0});let wt=yt>0?Math.min(30,Math.hypot(q-Mt.x,z-Mt.z)/yt):0;if(Mt.s+=(Math.min(1,wt/6)-Mt.s)*Math.min(1,yt*2),wt>.2&&(Mt.d=Math.atan2(q-Mt.x,z-Mt.z)),Mt.x=q,Mt.z=z,Mt.s>.04){let Et=$*(1.1+Mt.s*1.3);ht.put(q-Math.sin(Mt.d)*(Et+$*.1),.1,z-Math.cos(Mt.d)*(Et+$*.1),Mt.d,_t*2.6,Et,Mt.s)}}},r),Ct={t:-1,c:-1},At=Array.from({length:241},(j,q)=>{let z=Li(q/240,1.2);return Ci(z.x,z.z)+.03}),Ft=j=>{let q=Math.max(0,Math.min(239.99,j*240)),z=q|0;return At[z]+(At[z+1]-At[z])*(q-z)},qt=(j,q,z,$,_t,yt)=>c.put("g"+$,j,Math.max(Ci(j,q),0)+.02+yt,q,z,$e.walk,_t*6.4+$*1.7,1,u[$*7%48]),Xt=(j,q,z)=>{let $=Y(q,0,z).applyMatrix4(j);return{x:$.x,y:Math.max($.y,Ci($.x,$.z))+.02,z:$.z}},it=S.d/2,ct=Xt(L,.3,it+.15),Rt=Xt(L,-4.4,it+1.5),Ot=-S.w/2-1,St=Xt(L,Ot,it+.5),Ht=Xt(L,Ot,it-.35),fe=[-1.35,-.45,.45,1.35].map(j=>Xt(L,Ot+j,it+.5)),Zt=new Re;{let j=pe(0,0,0,0,1);Zt.box(4,.72,.72,0,0,0,j,10129280),Zt.box(4.14,.08,.84,0,.72,0,j,14209218);for(let q=0;q<4;q++){let z=-1.35+q*.9;Zt.box(.74,.03,.62,z,.8,0,j,2827810),Zt.box(.62,.02,.5,z,.815,0,j,14835754);for(let $=-2;$<3;$++)Zt.box(.018,.03,.62,z+$*.13,.83,0,j,4867136)}Zt.box(.07,1.6,.07,-1.95,.8,-.3,j,7035464),Zt.box(.07,1.6,.07,1.95,.8,-.3,j,7035464),Zt.box(4.4,.05,1.3,0,2.4,0,j,11883823)}let ee=Zt.mesh(t);ee.matrix.copy(pe(St.x,St.y,St.z,S.ry,Ie)),ee.matrixWorldNeedsUpdate=!0,n.add(ee);let de=new Re;de.add(new mn(.2,8,5).scale(1.35,.28,.5),bt,16777215),de.add(new Ca(.1,.18,4).rotateZ(1.57).scale(1,1,.3),pe(.32,0,0),16777215);let Jt=o(de,4,!1),he=[new It(12109004),new It(13208140),new It(3811872)],Ee=new Re;Ee.add(new ln(.17,.12,.03,9),bt,16777215),Ee.add(new mn(.09,7,4).scale(1.2,.5,.8),pe(0,.03,0),14848074);let Fe=o(Ee,24,!1),Me=26,Ce=new we,K=new Ge(new Float32Array(Me*3),3);K.setUsage(ri),Ce.setAttribute("position",K);let Ve=new os(Ce,new Gi({map:e.map,color:15131356,size:1.15,transparent:!0,opacity:.17,depthWrite:!1}));Ve.frustumCulled=!1,Ve.renderOrder=4,n.add(Ve);let ce=k.desk,N=[2,4,6,8,10,12],h=N.map(j=>({x:G[j].x,y:G[j].y,z:G[j].z})),v=jn.workshop,M=pe(v.x,v.y,v.z,v.ry,Ie),I=Xt(M,1.4,v.d/2+1.1),W=Xt(M,1.4,v.d/2+.55),X=jn.bakery,B=pe(X.x,X.y,X.z,X.ry,Ie),V=Xt(B,.9,X.d/2+.7);{let j=new Re,q=pe(I.x,I.y,I.z,v.ry,Ie);j.box(1.7,.08,.7,0,.78,0,q,11107671);for(let _t of[-.75,.75])j.box(.08,.78,.6,_t,0,0,q,8215356);j.box(1.1,.07,.24,.1,.86,0,q,14267523),j.box(.12,.12,.2,-.6,.86,.1,q,3899041);let z=pe(V.x,V.y,V.z,X.ry,Ie);for(let[_t,yt,Mt]of[[-1.1,.2,14840411],[-.6,.25,9418099],[-1.1,.75,15774796],[-.6,.8,15261900]])j.box(.46,.3,.42,_t,0,yt,z,11107671),j.box(.4,.1,.36,_t,.28,yt,z,Mt);let $=pe(ce.x,ce.y,ce.z,k.ry,Ie);j.box(1.1,.8,.5,0,0,-.55,$,3899041),j.box(1.2,.06,.6,0,.8,-.55,$,16184040);for(let _t of[-.3,.05,.4])j.add(new mn(.14,7,5).scale(1,.8,1.2),new se().multiplyMatrices($,pe(_t,.92,-.55)),[14840411,16184040,15774796][Math.round(_t*3+1)]||16184040);n.add(j.mesh(t))}let ot=(j,q)=>Math.atan2(q.x-j.x,q.z-j.z),mt=S.ry,ft={waiter:{spots:[3,1,0,2,4,5].map((j,q)=>{let z=j*2+(q&1),$=y[z];return{x:$.x+Math.sin(S.ry)*.56,y:$.y,z:$.z+Math.cos(S.ry)*.56,t:z}}),via:ct,home:Rt,ry:S.ry,y:ct.y},cook:{spots:fe,via:Ht,home:Ht,ry:S.ry+Math.PI,y:Ht.y},bikes:{spots:h,via:ce,home:k.home,ry:k.ry,y:ce.y},shop:{spots:[],home:V,ry:X.ry,y:V.y}},R={waiter:Ii({top:16513781,low:2106924,hair:1,skin:2,apron:1}),waiter2:Ii({g:1,top:16513781,low:2106924,hair:0,skin:1,apron:1}),cook:Ii({top:16513781,low:3752522,hair:5,skin:1,apron:1,sleeves:1}),mech:Ii({g:1,top:15774796,low:3820643,hair:3,skin:1,bare:1}),smith:Ii({top:5994128,low:3817286,hair:4,skin:2}),clerk:Ii({g:1,top:8232042,low:14273714,hair:1,skin:0,apron:1}),old:Ii({top:9080726,low:4932152,hair:5,skin:2,hat:1})},lt=(j,q,z,$,_t,yt)=>{let Mt=z*yt+$*3.7,wt=Math.floor(Mt),Et=Mt-wt,Vt=y[(wt*5+$*3)%Math.max(1,_t)|0],ne=ct,xe=Vt.x+Math.cos(S.ry)*.3,yn=Vt.z-Math.sin(S.ry)*.3+.42,sn=Et<.34?Et/.34:Et<.56?1:Et<.9?1-(Et-.56)/.34:0,Ze=sn>0&&sn<1,en=ne.x+(xe-ne.x)*sn,$n=ne.z+(yn-ne.z)*sn;c.put(j,en,ne.y+(Vt.y-ne.y)*sn,$n,Ze?Math.atan2(xe-ne.x,yn-ne.z)+(Et>.5?Math.PI:0):sn?ot({x:xe,z:yn},Vt):S.ry,Ze||Et<.4?Ze?$e.walk:0:sn?$e.note:0,z*7,Ze?1:0,q,Et<.36&&wt%3?1:0)},dt=Array.from({length:24},()=>lo(a)),Pt=Array.from({length:28},()=>{let j=lo(a);return j.top=j.low,j.bare=1,j.bits=0,j.g||(j.top=new It(Z_[j.skin])),j}),U={x:0,y:0,z:0,ry:0,o:.42,st:0,act:0},vt=[{x:3.72,z:-35.15},{x:4.78,z:-35}].map(j=>({...j,y:Ci(j.x,j.z)+.02})),at=new He(new Ys(.34,.43,28).rotateX(-Math.PI/2),new Vi({color:16760418,transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));return at.visible=!1,at.renderOrder=3,n.add(at),{boats:nt,P:c,PLACES:ft,me:U,pier:vt,stage:{a:vt[0],b:vt[1]},overlays:[Z.m,ht.m,Ve,at,...nt.overlays],update(j,q,z,$,_t,yt){c.begin(yt);let Mt=q.me||{},wt=Mt.shift,Et=Mt.job,Vt=Mt.on,ne=Mt.g?Du[Mt.g]:null,xe=ne&&Et?Mt.cl===Et+Mt.g?Mt.lk:(Mt.cl=Et+Mt.g,Mt.lk=$p[Et](ne)):ne;if(q.stage)for(let[Lt,gt]of[[0,"f"],[1,"m"]]){let Tt=vt[Lt],oe=q.stage===gt;c.put("me"+gt,Tt.x,Tt.y,Tt.z,.1,oe?$e.wave:0,z*4+Lt*2,0,Du[gt]),oe&&(at.visible=!0,at.position.set(Tt.x,Tt.y+.02,Tt.z))}if(ne&&!q.stage){if(wt){U.x=wt.x,U.z=wt.z,U.y=ft[Et].y;let gt=wt.queue.length?wt.spots[wt.queue[0]]:null,Tt=wt.acting>0;U.ry=Tt&&gt?Et==="waiter"?S.ry+Math.PI:ot(U,gt.p):wt.moving?wt.dir:Et==="cook"?ft.cook.ry+Math.PI:ft[Et].ry,U.act=Tt?Et==="cook"?$e.grill:Et==="bikes"&&wt.step(gt)&&wt.step(gt).k==="check"?$e.pump:$e.note:wt.moving?$e.walk:Et==="cook"?$e.grill:0,c.put("me",U.x,U.y,U.z,U.ry,U.act,z*(wt.moving?9.5:5),wt.moving?1:.4,xe,Et==="waiter"&&wt.carry?1:0)}else if(Vt){let gt=ft[Et].home;if(Et==="waiter"?lt("me",xe,z,0,q.tables,.13):c.put("me",U.x=gt.x,U.y=ft[Et].y,U.z=gt.z,Et==="cook"?S.ry:ft[Et].ry,Et==="cook"?$e.grill:Et==="bikes"?$e.pump:$e.note,z*5,1,xe),Et==="waiter"){let Tt=c.count-1;U.x=c.pos[Tt*3],U.y=c.pos[Tt*3+1]-.5,U.z=c.pos[Tt*3+2]}}else if(!Mt.home)if((U.st-=j)<0&&(U.sit=!U.sit&&q.wx==="sunny",U.st=U.sit?14:18,U.v=(Math.random()<.5?-1:1)*.55/or),U.sit)U.x=5,U.z=-34.25,U.y=.5,c.put("me",U.x,U.y,U.z,.05,$e.edge,z*5,0,ne);else{U.o=Math.max(.3,Math.min(.62,U.o+U.v*j)),(U.o<=.3||U.o>=.62)&&(U.v*=-1);let gt=Li(U.o,1.5),Tt=Math.sign(U.v||1);U.x=gt.x,U.z=gt.z,U.y=Ft(U.o),c.put("me",U.x,U.y,U.z,Math.atan2(gt.tx*Tt,gt.tz*Tt),$e.walk,z*6,1,ne)}let Lt=!Mt.home;at.visible=Lt,Lt&&(at.position.set(U.x,U.y+(U.sit&&!Vt&&!wt?.03:.015),U.z),at.scale.setScalar(1+.05*Math.sin(z*4)))}else q.stage||(at.visible=!1);if(q.open){let Lt=q.tables>6?2:1;Et==="waiter"&&(wt||Vt)||lt("waiter",R.waiter,z,1,q.tables,.12),Lt>1&&(!wt||Et!=="waiter")&&lt("waiter2",R.waiter2,z,2,q.tables,.11),Et==="cook"&&(wt||Vt)||c.put("cook",Ht.x,Ht.y,Ht.z,S.ry,$e.grill,z*5,0,R.cook)}q.bikesOpen&&!(Et==="bikes"&&(wt||Vt))&&c.put("mech",G[14].x-Math.sin(k.ry)*.72,G[14].y,G[14].z-Math.cos(k.ry)*.72,k.ry,Math.sin(z*.2)>-.2?$e.pump:0,z*4.4,0,R.mech),q.smith&&c.put("smith",W.x,W.y,W.z,v.ry,$e.hammer,z*4.2,0,R.smith),q.shop&&!(Et==="shop"&&Vt)&&c.put("clerk",V.x,V.y,V.z,X.ry,Math.sin(z*.3)>.3?$e.note:0,z*4,0,R.clerk),q.oldman&&c.put("old",-11.5,Ci(-11.5,-36.4)+.02,-36.4,.5,0,z*3,0,R.old);let yn=Math.max(1,q.tables*2),sn=0;if(wt&&Et==="waiter")for(let Lt of wt.spots){let gt=wt.step(Lt);if(!gt)continue;let Tt=gt.k==="eating"||gt.k==="bill";for(let oe of[0,1]){let le=A[Lt.p.t*2+oe];if(c.put("s"+(Lt.p.t*2+oe),le.x,le.y,le.z,le.ry,Tt?$e.eat:$e.sit,z*4+oe*3+Lt.i,0,dt[(Lt.i*2+oe+wt.served)%24]),Tt){let nn=y[Lt.p.t];l(Fe,sn++,nn.x+(le.x-nn.x)*.42,nn.y+.75*Ie,nn.z+(le.z-nn.z)*.42,0,Ie)}}}else for(let Lt=0;Lt<q.diners&&Lt<yn;Lt++){let gt=Lt*5%yn,Tt=A[gt],oe=Math.sin(z*.12+gt*2.1)>-.35;if(c.put("s"+gt,Tt.x,Tt.y,Tt.z,Tt.ry,oe?$e.eat:$e.sit,z*4+gt*1.9,0,dt[gt]),oe&&sn<24){let le=y[gt>>1];l(Fe,sn++,le.x+(Tt.x-le.x)*.42,le.y+.75*Ie,le.z+(Tt.z-le.z)*.42,0,Ie)}}Fe.count=sn,Fe.visible=sn>0,sn&&(Fe.instanceMatrix.needsUpdate=!0);{let Lt=0;if(q.open)for(let gt=0;gt<4;gt++){let Tt=-1,oe=0;if(wt&&Et==="cook"){let nn=wt.step(wt.spots[gt]);nn&&(Tt=nn.k==="raw"?0:nn.k==="grill"?wt.spots[gt].t>wt.spots[gt].T*.6?1:0:wt.spots[gt].t>wt.spots[gt].T*.75?2:1,nn.k==="raw"&&(oe=1))}else Tt=Math.floor(z*.2+gt*.7)%3?1:0;if(Tt<0)continue;let le=fe[gt];l(Jt,Lt,le.x+Math.sin(S.ry)*oe*.42,le.y+.9*Ie,le.z+Math.cos(S.ry)*oe*.42,S.ry+.3,Ie*1.15),Jt.setColorAt(Lt++,he[Tt])}if(Jt.count=Lt,Jt.visible=Lt>0,Lt&&(Jt.instanceMatrix.needsUpdate=!0,Jt.instanceColor.needsUpdate=!0),Ve.visible=!!q.open,q.open){for(let gt=0;gt<Me;gt++){let Tt=(z*.16+gt/Me)%1,oe=fe[gt&3];K.setXYZ(gt,oe.x+Math.sin(gt*7.1+z*.6)*.18*(1+Tt*3)+$.x*Tt*Tt*2.4,oe.y+.7+Tt*4.2,oe.z+Math.cos(gt*5.3+z*.5)*.18*(1+Tt*3)+$.y*Tt*Tt*2.4)}K.needsUpdate=!0}}let Ze=0,en=Math.min(10,q.riders);for(let Lt=0;Lt<en;Lt++){let gt=Lt%2?1:-1,Tt=((z*2.1/or+Lt*.137)*gt%1+1)%1,oe=Li(Tt,Lt%2?.5:-.5),le=Ft(Tt),nn=Math.atan2(oe.tx*gt,oe.tz*gt);l(w,Ze++,oe.x,le,oe.z,nn,co),c.put("r"+Lt,oe.x-Math.sin(nn)*.06,le+.03,oe.z-Math.cos(nn)*.06,nn,$e.ride,z*7+Lt,1,u[Lt])}if(wt&&Et==="bikes"){for(let Lt of wt.spots){let gt=wt.step(Lt),Tt=G[N[Lt.i]];(!gt||gt.k!=="out")&&l(w,Ze++,Tt.x,Tt.y,Tt.z,Tt.ry,co),gt&&gt.k!=="out"&&c.put("s"+Lt.i,Tt.x-Math.sin(k.ry)*.8,Tt.y,Tt.z-Math.cos(k.ry)*.8,k.ry,0,z*4+Lt.i,0,dt[(Lt.i+wt.served*3)%24])}for(let Lt=0;Lt<16;Lt++){if(N.includes(Lt))continue;let gt=G[Lt];l(w,Ze++,gt.x,gt.y,gt.z,gt.ry,co)}}else{let Lt=Math.min(G.length,q.parked);for(let gt=0;gt<Lt&&Ze<Nu;gt++){let Tt=G[gt];l(w,Ze++,Tt.x,Tt.y,Tt.z,Tt.ry,co)}}w.count=Ze,w.instanceMatrix.needsUpdate=!0;let $n=Math.min(f,Math.round(q.crowd*f));for(let Lt=0;Lt<$n;Lt++){let gt=d[Lt];gt.stop>0?gt.stop-=j:(gt.o+=gt.v*j,Math.random()<j*.03&&(gt.stop=2+Math.random()*5,gt.act=Math.random()<.35?$e.photo:0)),gt.o>.98?gt.v=-Math.abs(gt.v):gt.o<.02&&(gt.v=Math.abs(gt.v));let Tt=Li(gt.o,gt.R),oe=gt.stop>0,le=Math.sign(gt.v),nn=oe?gt.ph:Math.atan2(Tt.tx*le,Tt.tz*le);c.put("w"+Lt,Tt.x,Ft(gt.o),Tt.z,nn,oe?gt.act:$e.walk,z*6.6+gt.ph*5,1,gt.l,0,gt.s)}{let Lt=Math.round(q.beach*28);for(let gt=0;gt<Lt;gt++){let Tt=D[gt];if(gt%4===3)continue;let oe=gt%5===1;c.put("b"+gt,Tt.x-Math.sin(Tt.ry)*(oe?0:.02),Tt.y+(oe?0:.03),Tt.z-Math.cos(Tt.ry)*(oe?0:.02),Tt.ry,oe?$e.edge:$e.lie,z*3+gt,0,Pt[gt])}}q.clear=wt&&Et==="bikes"?k.home:null,nt.update(j,q,z,$,qt,_t),Z.done(),ht.done(),tt.T.value=z,tt.L.value=q.light,c.end();let pi=Math.round(q.beach*28),Vs=!(wt&&Et==="waiter");if(_.visible=Vs,Ct.t!==q.tables||Ct.c!==pi){Ct={t:q.tables,c:pi},E.count=q.tables,T.count=pi;let Lt=0;for(let gt=0;gt<q.tables;gt+=2){let Tt=y[gt],oe=y[gt+1];l(_,Lt,(Tt.x+oe.x)/2,Tt.y,(Tt.z+oe.z)/2,S.ry,1.02*Ie),Lt++}for(let gt=0;gt<pi;gt++){let Tt=D[gt];gt%3!==2&&(l(_,Lt,Tt.x+.5,Tt.y-.05,Tt.z+.2,Tt.ry,.78,.6),Lt++)}_.count=Lt,_.instanceMatrix.needsUpdate=!0}}}}var je=n=>new It(n),na={sunny:{wave:.24,speed:1,foam:.05,sway:.5,rain:0,vel:[0,-30,-4],cover:0,cloud:.3,fog:5e-4,sun:1,top:je(4955100),hor:je(12772082),sh:je(3587508),dp:je(737401),dir:[-.7,-.7]},jugo:{wave:.85,speed:1.35,foam:.35,sway:1.7,rain:.1,vel:[14,-30,14],cover:.72,cloud:.85,fog:.00125,sun:.5,top:je(7637146),hor:je(10727866),sh:je(3907223),dp:je(1326940),dir:[.7,.7]},bura:{wave:1.35,speed:1.9,foam:.95,sway:3.6,rain:.16,vel:[46,-9,-46],cover:.42,cloud:.55,fog:.00115,sun:.86,top:je(6258588),hor:je(10335430),sh:je(3116955),dp:je(865104),dir:[.7,-.7]},storm:{wave:2.15,speed:2.3,foam:1.25,sway:5.4,rain:.42,vel:[-8,-46,-34],cover:.94,cloud:1,fog:.0026,sun:.24,top:je(2767436),hor:je(4873581),sh:je(2318443),dp:je(665142),dir:[-.25,-1]}},lr=[[4.6,10139876,.5,5665960,2897480,.95,1254986,3100020,.22,1.25],[6.2,16760720,.85,12892368,7891556,.95,6197188,16172964,.62,.55],[7.6,16768168,1.22,11129582,7232839,.62,4954072,14214888,.95,.03],[12,16773332,1.4,12375786,9075292,.62,4955100,12772082,1,0],[16,16771005,1.34,10933490,7890512,.6,5085654,13361900,1,0],[18.6,16763790,1.45,15254698,8414542,.8,6000582,16240540,.9,.3],[20,16754533,1.25,14465200,9071192,1.05,6258872,16758916,.75,.8],[21.2,13215388,.55,9410756,5787224,1.15,3428748,13802130,.45,1.1],[22.6,10139876,.5,5665960,2897480,.95,1254986,3100020,.22,1.3]].map(n=>({h:n[0],sc:je(n[1]),si:n[2],hs:je(n[3]),hg:je(n[4]),hi:n[5],top:je(n[6]),hor:je(n[7]),lum:n[8],lamp:n[9]})),Zp={high:{pr:2,sh:2048,every:1,seg:2.2,dens:1,post:1,mir:1},medium:{pr:1.5,sh:1024,every:2,seg:2.8,dens:.62},low:{pr:1,sh:0,every:9,seg:3.6,dens:.3}},ia=Ka.lerp,hn=new H;function Jp(){let n=matchMedia("(pointer:coarse)").matches,t=navigator.deviceMemory||6,e=navigator.hardwareConcurrency||4;return t<=3||e<=3?"low":n&&(t<6||e<8)?"medium":"high"}async function Kp(n,t,e,i){let s=await cp(e,t==="low",i);Ip();let r=Zp[t]||Zp.high,a=1,o=new bc({antialias:t==="medium",powerPreference:"high-performance",stencil:!1});o.toneMapping=Ga,o.toneMappingExposure=1,o.shadowMap.enabled=r.sh>0,o.shadowMap.type=Js,o.shadowMap.autoUpdate=!1,o.info.autoReset=!0,o.sortObjects=!0,n.appendChild(o.domElement);let l=new qs;l.fog=new ba(12377328,.0036);let c=new Mn(42,1,2,3200),f=new Ec(c,o.domElement);Object.assign(f,{enableDamping:!0,dampingFactor:.08,minDistance:14,maxDistance:620,maxPolarAngle:1.47,minPolarAngle:.12,rotateSpeed:.55,zoomSpeed:.8,panSpeed:.9,screenSpacePanning:!1});let d=new Fa(16777215,7829367,.8),u=new za(16777215,1.4);u.castShadow=r.sh>0,r.sh&&u.shadow.mapSize.set(r.sh,r.sh),Object.assign(u.shadow.camera,{near:20,far:760,left:-50,right:50,top:46,bottom:-46}),u.shadow.bias=-8e-4,u.shadow.normalBias=.18,u.target.position.set(0,0,-8),l.add(d,u,u.target);let p=gp(t==="low"),x=xp(t==="low"?420:900),w=Dp(l,s),g=hp(s,r.seg),m=mp(s,t);l.add(p.mesh,...g,m.mesh,x.mesh);let b=Up(l,r.dens),E=r.post?_p(o):null,_=r.mir?yp(o):null,T=!!E,S=!!_;_&&(m.U.tM.value=_.rt.texture);let L=Yp(l,w.mats.misc,w.mats.halo,m,w.sea,t==="low");{let z=new Re,$=kn(4);for(let[yt,Mt,wt]of[[-1500,900,420],[-700,1500,500],[200,1700,520],[1100,1500,480],[-2e3,200,380]])for(let Et=0;Et<4;Et++){let Vt=new Wi(1,2);Vt.scale(wt*(.5+$()*.6),26+$()*52,wt*.4),z.add(Vt,bt.clone().setPosition(yt+($()-.5)*wt*2.1,-8,Mt+($()-.5)*120),6256483)}let _t=z.mesh(new Zn({vertexColors:!0}),!1,!1);l.add(_t)}u.shadow.intensity=.94;let y={...na.sunny,top:na.sunny.top.clone(),hor:na.sunny.hor.clone(),sh:na.sunny.sh.clone(),dp:na.sunny.dp.clone(),vel:new H(0,-30,-4),dir:new Ut(.6,-.6)},A={sc:je(0),hs:je(0),hg:je(0),top:je(0),hor:je(0),si:1,hi:1,lum:1,lamp:0},P=je(16760426),D=je(3096652),O=je(0),G=new H,k=0,F=0,Z=0,tt=3,ht=0,J=null,et=1,nt=1,Ct=null,At=9;function Ft(){et=n.clientWidth||innerWidth,nt=n.clientHeight||innerHeight,o.setPixelRatio(Math.max(.7,Math.min(devicePixelRatio||1,r.pr)*a)),o.setSize(et,nt);{let z=o.getDrawingBufferSize(new Ut);T&&E.size(z.x,z.y),_&&_.size(z.x,z.y),m.U.uRes.value.copy(z)}c.aspect=et/nt,c.fov=et<nt?56:42,c.updateProjectionMatrix()}let qt=()=>et<nt?{p:[42,112,104],t:[26,0,-26]}:{p:[30,66,74],t:[10,0,-34]};function Xt(z){Ot=!1,fe=null,Ee(!1);let $=qt();it(new H(...$.p),new H(...$.t),z?0:1.1)}function it(z,$,_t){_t?J={p0:c.position.clone(),t0:f.target.clone(),p:z,t:$,k:0,d:_t}:(c.position.copy(z),f.target.copy($),f.update(),J=null)}let ct=[[[200,230,260],[40,60,90],[-40,0,-50]],[[70,26,40],[-70,22,30],[0,2,-30]],[[-8,9,-16],[-44,8,-4],[-20,2,-34]],[[60,40,70],[-20,26,50],[0,0,-30]],[[30,14,-26],[-20,12,-22],[-14,3,30]]];function Rt(z,$){let[_t,yt,Mt]=ct[z],wt=$*$*(3-2*$);J=null,c.position.set(ia(_t[0],yt[0],wt),ia(_t[1],yt[1],wt),ia(_t[2],yt[2],wt)),f.target.set(...Mt)}let Ot=!1;function St(){return Ot=!Ot,Ot?(it(new H(6,et<nt?62:50,-112),new H(-22,2,-4),1.5),Ot):(Xt(),Ot)}function Ht(z,$){let _t=jn[z];if(!_t)return;fe=null,Ee(!1);let yt=et<nt,Mt=_t.ry+.25,wt=yt?31:23,Et=new H(_t.x,_t.y+1.4,_t.z),Vt=new H(Math.sin(Mt),.72,Math.cos(Mt)).normalize(),ne=Et.clone().addScaledVector(Vt,wt);if($)if(yt)Et.y-=6.6,ne.y-=2;else{let xe=new H(Vt.z,0,-Vt.x).normalize().multiplyScalar(5);Et.add(xe),ne.add(xe)}it(ne,Et,.9)}f.addEventListener("start",()=>{J=null});let fe=null,Zt=!1,ee=0,de=null,Jt=new H,he=new H;function Ee(z){Zt=z,f.minDistance=z?3.4:14}function Fe(z){if(fe=z,!z){Ee(!1);return}Ee(!0);let $=L.P.find(z);if($<0)return;let _t=new H().fromArray(L.P.pos,$*3),yt=(z[0]==="b"?new H(-1,0,.6):c.position.clone().sub(f.target)).setY(0).normalize().multiplyScalar(et<nt?7.5:8.5);it(_t.clone().add(yt).add(new H(0,4.2,0)),_t.clone().setY(_t.y-(et<nt?.5:0)),.9)}function Me(z){if(!fe)return;let $=L.P.find(fe);if($<0){(ee+=z)>1.2&&(ee=0,de&&de());return}if(ee=0,Jt.fromArray(L.P.pos,$*3),et<nt&&(Jt.y-=.5),J){he.copy(Jt).sub(J.t),he.length()<12&&(J.t.add(he),J.p.add(he));return}if(he.copy(Jt).sub(f.target),he.length()>14){f.target.copy(Jt),c.position.add(he);return}he.multiplyScalar(1-Math.exp(-z*5)),f.target.add(he),c.position.add(he)}function Ce(z){fe=null,Ee(!0);let $=L.PLACES[z],_t=$.spots.reduce((ne,xe)=>(ne.x+=xe.x/$.spots.length,ne.z+=xe.z/$.spots.length,ne),{x:0,z:0}),yt=$.ry+(z==="cook"?Math.PI:0)+(z==="cook"?.1:z==="bikes"?.06:.25),Mt=et<nt,wt=z==="cook"?Mt?6.6:5.6:Mt?z==="waiter"?12:14.2:9.5,Et=z==="cook"?.62:z==="waiter"?1.05:.85,Vt=new H(_t.x,$.y+.5,_t.z);it(Vt.clone().add(new H(Math.sin(yt),Et,Math.cos(yt)).normalize().multiplyScalar(wt)),Vt,1.2)}function K(){fe=null,Ee(!0);let z=L.stage.a,$=L.stage.b,_t=et<nt,yt=new H((z.x+$.x)/2,z.y+(_t?-.02:.45),(z.z+$.z)/2),Mt=_t?3.7:3.6;_t||(yt.x-=0),it(new H(yt.x+.5,z.y+.95,yt.z+Mt),yt,1.6)}function Ve(z,$){let _t=null,yt=30,Mt=L.P;if(c.position.distanceTo(f.target)>95)return null;for(let Et=0;Et<Mt.count;Et++){if(hn.fromArray(Mt.pos,Et*3),hn.distanceToSquared(c.position)>9025||(hn.project(c),hn.z>1))continue;let Vt=Math.hypot((hn.x*.5+.5)*et-z,(.5-hn.y*.5)*nt-$);Vt<yt&&(yt=Vt,_t=Mt.keys[Et])}return _t}let ce=new Ba,N=new Ut,h=null,v=null,M=null;o.domElement.addEventListener("pointerdown",z=>{h=[z.clientX,z.clientY,performance.now()]}),o.domElement.addEventListener("pointerup",z=>{if(!h||Math.hypot(z.clientX-h[0],z.clientY-h[1])>8||performance.now()-h[2]>500)return;N.set(z.clientX/et*2-1,1-z.clientY/nt*2),ce.setFromCamera(N,c);let $=M&&Ve(z.clientX,z.clientY);if($){M($);return}let _t=ce.intersectObjects(w.hit,!1)[0];v&&v(_t?_t.object.userData.id:null)});let I=0,W=0,X=0,B=0,V=0,ot=!1;function mt(z){if(z>200||ot||(I+=z,++W<50))return;let $=I/W;if(I=W=0,B>=3&&$>V*.93){ot=!0,a=1,Ft();return}if($>21&&S){S=!1,m.U.uMir.value=0;return}if($>21&&T){T=!1,Ft();return}$>21&&a>.55?(B++||(V=$),a=Math.max(.55,a*.86),X=0,Ft()):$<17.6&&a<1&&++X>9&&(X=0,a=Math.min(1,a*1.08),Ft())}let ft=0,R=new H;function lt(){if(!r.sh)return;let z=c.position.distanceTo(f.target),$=z<16?22:z<50?48:z<95?85:z<190?140:215;if($!==ft){ft=$;let yt=u.shadow.camera;yt.left=-$,yt.right=$,yt.top=$,yt.bottom=-$,yt.updateProjectionMatrix()}R.copy(f.target).sub(c.position).setY(0).normalize().multiplyScalar(ft*.35).add(f.target);let _t=ft/16;u.target.position.set(Math.round(R.x/_t)*_t,0,Math.round(R.z/_t)*_t)}function dt(z,$,_t,yt){let Mt=na[$],wt=yt?1:1-Math.exp(-_t*1.5);for(let le of["wave","speed","foam","sway","rain","cover","cloud","fog","sun"])y[le]+=(Mt[le]-y[le])*wt;for(let le of["top","hor","sh","dp"])y[le].lerp(Mt[le],wt);y.vel.lerp(hn.set(...Mt.vel),wt),y.dir.x+=(Mt.dir[0]-y.dir.x)*wt,y.dir.y+=(Mt.dir[1]-y.dir.y)*wt;let Et=z>=24?z-24:z,Vt=0;for(Et<lr[0].h&&(Et+=24);Vt<lr.length-1&&lr[Vt+1].h<=Et;)Vt++;let ne=lr[Vt],xe=lr[(Vt+1)%lr.length],yn=Vt===lr.length-1?xe.h+24:xe.h,sn=Math.min(1,Math.max(0,(Et-ne.h)/(yn-ne.h)));for(let le of["sc","hs","hg","top","hor"])A[le].copy(ne[le]).lerp(xe[le],sn);for(let le of["si","hi","lum","lamp"])A[le]=ia(ne[le],xe[le],sn);O.setScalar(A.lum);let Ze=y.cover,en=p.U.uTop.value.copy(y.top).multiplyScalar(A.lum).lerp(A.top,1-Ze),$n=p.U.uHor.value.copy(y.hor).multiplyScalar(A.lum).lerp(A.hor,1-Ze),pi=z>5.6&&z<20.9;if(pi){let le=(z-5.6)/15.3,nn=Math.PI*le;G.set(Math.cos(nn)*.95,.16+Math.sin(nn)*.95,.42+Math.sin(nn)*.12)}else G.set(-.45,.75,.42);G.normalize();let Vs=Math.min(1,Math.min(Math.abs(z-5.6),Math.abs(z-20.9))/.45);lt(),u.position.copy(G).multiplyScalar(360).add(u.target.position),u.color.copy(A.sc),u.intensity=(A.si*y.sun*(.25+.75*Vs)+Z*1.4)*2.55,d.color.copy(A.hs).lerp($n,Ze*.6),d.groundColor.copy(A.hg),d.intensity=(A.hi*(.78+.22*y.sun)+Z*.5)*2.5,l.fog.color.copy($n).lerp(en,.12),l.fog.density=y.fog;let Lt=m.U;Lt.uTime.value=k,Lt.uSunDir.value.copy(G),Lt.uSun.value.copy(A.sc).multiplyScalar(u.intensity*.36),Lt.uAmb.value.copy(d.color).multiplyScalar(d.intensity*.3),Lt.uMurk.value+=(($==="storm"?.75:$==="jugo"?.45:$==="bura"?.12:0)-Lt.uMurk.value)*wt,Lt.uWind.value.copy(y.dir),Lt.uTop.value.copy(en),Lt.uHor.value.copy($n),Lt.uFogColor.value.copy(l.fog.color),Lt.uFogDensity.value=y.fog;let gt=Math.min(1.3,Math.max(A.lamp,Ze*.95-.35));Lt.uGlow.value=gt*(pi?.25:.7);let Tt=p.U;Tt.uSunDir.value.copy(G),Tt.uSunColor.value.copy(A.sc),Tt.uSun.value=y.sun*y.sun*(pi?Vs:.28),Tt.uCloud.value=y.cloud,Tt.uDark.value=Ze,Tt.uLit.value.copy($n).lerp(A.sc,.65*(1-Ze)).multiplyScalar(ia(1.15,.85,Ze)),Tt.uShade.value.copy(en).lerp($n,.55).multiplyScalar(ia(.82,.5,Ze)),Tt.uWind.value.set(-y.dir.x,-y.dir.y).multiplyScalar(y.speed),Tt.uStars.value=Math.max(0,1-A.lum*2.4)*(1-Ze),Tt.uTime.value=k,Tt.uFlash.value=Z,w.mats.glow.color.copy(D).multiplyScalar(.45+.55*A.lum).lerp(P,Math.min(1,gt)),w.mats.halo.opacity=Math.min(.85,gt*.7)*(Zt?.3:1),w.mats.disc.opacity=gt*(Zt?.22:.5),ro.uSwayT.value=F*1.15,ro.uSway.value=y.sway,ro.uDir.value.copy(y.dir);let oe=x.U;if(x.mesh.visible=y.rain>.015,x.mesh.visible){oe.uV.value.copy(y.vel),oe.uOff.value.addScaledVector(y.vel,_t);let le=oe.uOff.value;le.x%=70,le.y%=42,le.z%=70,oe.uO.value=y.rain,oe.uCam.value.copy(c.position),oe.uC.value.setRGB(.86,.92,1).multiplyScalar(.45+.55*A.lum)}}function Pt(z,$,_t){k+=z,F+=z*y.speed,ht++,$.wx==="storm"&&(tt-=z,tt<=0&&(Z=1,tt=4+Math.random()*7,Ct&&Ct())),Z=Z>.01?Z*Math.exp(-z*7)+(Z>.35&&Math.random()<.12?.25:0):0,m.step(z,$.wx,_t),dt($.hour,$.wx,z,_t),$.sx=G.x/Math.max(.35,G.y)*1.1,$.sz=G.z/Math.max(.35,G.y)*1.1,$.shadow=y.sun,$.light=Math.min(1,.12+A.lum*(.45+.55*y.sun)),L.update(z,$,k,y.dir,_t,c),Me(z),ht%12===1&&b.update(c);for(let yt of["konoba","bikes","workshop"]){let Mt=w.parts[yt],wt=$.biz[yt];if(Mt.annex.visible=wt.lvl>=3,Mt.tarp.visible=wt.cond<62,Mt.awning){Mt.awning.visible=wt.lvl>0&&!wt.stowed;let Et=(100-wt.cond)/100;Mt.awning.rotation.x=.26+Math.sin(k*9+Mt.group.position.x)*.012*y.sway,Mt.awning.rotation.z=Et*.2}Mt.poles&&(Mt.poles.visible=wt.lvl>0)}if(J){J.k=Math.min(1,J.k+z/J.d);let yt=1-Math.pow(1-J.k,3);c.position.lerpVectors(J.p0,J.p,yt),f.target.lerpVectors(J.t0,J.t,yt),J.k>=1&&(J=null)}if($.spin){let yt=z*.02,Mt=c.position.x-f.target.x,wt=c.position.z-f.target.z,Et=Math.atan2(Mt,wt),Vt=Et>1?-1:Et<.15?1:Pt.s||-1;Pt.s=Vt,c.position.x=f.target.x+Mt*Math.cos(yt*Vt)+wt*Math.sin(yt*Vt),c.position.z=f.target.z-Mt*Math.sin(yt*Vt)+wt*Math.cos(yt*Vt)}f.target.x=Math.max(-270,Math.min(140,f.target.x)),f.target.z=Math.max(-150,Math.min(110,f.target.z)),f.target.y=Math.max(-5,Math.min(12,f.target.y)),f.update();{let yt=Zt?Math.max(1.1,ke(c.position.x,c.position.z)+1.1):Math.max(2.5,ke(c.position.x,c.position.z)+4);c.position.y<yt&&(c.position.y=yt)}r.sh&&(ht%r.every===0||!u.shadow.map)&&(o.shadowMap.needsUpdate=!0)}let U=[m.mesh,p.mesh,x.mesh,...L.overlays,...w.overlays],vt=0;function at(){_&&(vt=S&&y.wave<.7&&c.position.y<130?Math.max(0,1-Math.max(0,c.position.y-90)/40):0,m.U.uMir.value=vt,vt>.02&&_.render(l,c,U)),T?E.render(l,c):o.render(l,c)}let xt=Object.fromEntries(Object.entries(jn).map(([z,$])=>[z,new H($.x,$.y+($.h+5)*Ie,$.z)]));function j(z,$){return hn.copy(xt[z]).project(c),$.x=(hn.x*.5+.5)*et,$.y=(.5-hn.y*.5)*nt,$.on=hn.z<1&&hn.x>-1.1&&hn.x<1.1&&hn.y>-1.1&&hn.y<1.15,$}function q(z,$,_t,yt){return hn.set(z,$,_t).project(c),yt.x=(hn.x*.5+.5)*et,yt.y=(.5-hn.y*.5)*nt,yt.on=hn.z<1&&Math.abs(hn.x)<1.05&&Math.abs(hn.y)<1.05,yt}return Ft(),addEventListener("resize",Ft),Xt(!0),r.sh&&(o.shadowMap.needsUpdate=!0),{life:L,followPerson:Fe,workView:Ce,stageView:K,projectAt:q,get following(){return fe},set onPerson(z){M=z},set onGone(z){de=z},fly:Rt,lookOut:St,gpu:()=>{try{let z=o.getContext(),$=z.getExtension("WEBGL_debug_renderer_info");return z.getParameter($?$.UNMASKED_RENDERER_WEBGL:z.RENDERER)}catch{return"unknown"}},update:Pt,render:at,resize:Ft,focus:Ht,home:Xt,project:j,adapt:mt,renderer:o,scene:l,cam:c,ctl:f,set onPick(z){v=z},set onBolt(z){Ct=z},get scale(){return a},get fx(){return[S&&"mirror",T&&"bloom",r.sh&&"shadows"].filter(Boolean).join(", ")||"basic"},calls:()=>{let z=o.info;z.autoReset=!1,z.reset(),o.shadowMap.needsUpdate=r.sh>0,at();let $=[z.render.calls,z.render.triangles];return z.autoReset=!0,$},cur:y}}var J_={waiter:{spots:6,every:3.4,steps:[{k:"order",icon:"note",tap:1,wait:13,act:.7,e:.7},{k:"cooking",icon:"pot",wait:5.5},{k:"serve",icon:"plate",tap:1,via:1,wait:13,act:.6,e:1.1},{k:"eating",wait:6},{k:"bill",icon:"euro",tap:1,wait:12,act:.6,e:.6,pay:1}]},cook:{spots:4,every:2.7,steps:[{k:"raw",icon:"fish",tap:1,wait:11,act:.6,e:1},{k:"grill",icon:"flame",wait:5.2,early:1},{k:"done",icon:"plate",tap:1,wait:4.6,act:.5,e:1,pay:1,sharp:1}]},bikes:{spots:6,every:3.4,steps:[{k:"rent",icon:"helmet",tap:1,via:1,wait:13,act:.7,e:.8},{k:"out",wait:9},{k:"check",icon:"pump",tap:1,wait:15,act:1.5,e:1.1,pay:1}]}},Lc=class{constructor(t,e,i={}){this.job=t,this.C=J_[t],this.place=e,this.o={level:1,energy:80,heat:1,busy:1,len:48,rnd:Math.random,...i},this.spots=e.spots.slice(0,this.C.spots).map((s,r)=>({i:r,p:s,s:-1,t:0,T:1})),this.t=0,this.next=.6,this.queue=[],this.x=e.home.x,this.z=e.home.z,this.dir=0,this.moving=!1,this.acting=0,this.carry=!1,this.served=0,this.lost=0,this.tips=0,this.used=0,this.good=0,this.events=[]}get left(){return Math.max(0,this.o.len-this.t)}get energy(){return Math.max(0,this.o.energy-this.used)}get tired(){return this.energy<25}get over(){return this.t>=this.o.len}step(t){return t.s>=0?this.C.steps[t.s]:null}tap(t){let e=this.spots[t],i=e&&this.step(e);return!i||!i.tap&&!i.early||this.queue.includes(t)?!1:i.early?(this.events.push({k:"early",i:t}),!1):this.queue.length>3?!1:(this.queue.push(t),!0)}to(t,e){t.s=e;let i=this.step(t);i&&(t.t=0,t.T=i.wait*(i.tap?.92+.05*this.o.level:.85+this.o.rnd()*.35))}lose(t){this.lost++,this.events.push({k:"lost",i:t.i}),t.s=-1;let e=this.queue.indexOf(t.i);e>=0&&(this.queue.splice(e,1),e||(this.acting=0,this.leg=0,this.carry=!1))}update(t){if(this.over)return;this.t+=t;let e=this.C,i=.75+.5*Math.sin(Math.min(1,this.t/this.o.len)*Math.PI);if(this.left>9&&(this.next-=t*this.o.busy*i)<0){let a=this.spots.filter(o=>o.s<0);a.length&&this.to(a[this.o.rnd()*a.length|0],0),this.next=e.every*(.7+this.o.rnd()*.6)}for(let a of this.spots){let o=this.step(a);o&&(this.queue[0]===a.i&&(this.acting||this.leg)||(a.t+=t,a.t>=a.T&&(o.tap?this.lose(a):this.to(a,a.s+1))))}if(this.moving=!1,!this.queue.length){let a=this.place.home;Math.hypot(a.x-this.x,a.z-this.z)>.1&&!this.spots.some(o=>{let l=this.step(o);return l&&l.tap})&&this.walk(a,t,.6);return}let s=this.spots[this.queue[0]],r=this.step(s);if(!r||!r.tap){this.queue.shift(),this.leg=0;return}if(this.acting>0){(this.acting-=t)<=0&&(this.acting=0,this.finish(s,r));return}if(r.via&&!this.leg){this.walk(this.place.via,t)&&(this.leg=1,this.carry=!0);return}this.walk(s.p,t,1,this.job==="waiter"?.12:.62)&&(this.acting=r.act*(this.tired?1.4:1))}walk(t,e,i=1,s=.1){let r=t.x-this.x,a=t.z-this.z,o=Math.hypot(r,a),l=(2.7+.22*this.o.level)*i*(this.tired?.7:1)*e;return o>.02&&(this.dir=Math.atan2(r,a)),o<=s+l?!0:(this.x+=r/o*l,this.z+=a/o*l,this.moving=!0,!1)}finish(t,e){this.queue.shift(),this.leg=0,this.carry=!1,this.used+=e.e*this.o.heat;let i=1-t.t/t.T;if(t.q=(t.q||0)+i,this.events.push({k:"tap",i:t.i}),this.tired&&this.o.rnd()<.14){this.events.push({k:"mistake",i:t.i}),this.lose(t);return}if(e.pay){let s=Math.min(1,t.q/this.C.steps.filter(a=>a.tap).length*1.35);this.served++,this.good+=s;let r=Math.round((this.o.tip||0)*(.4+s*1.2)*2)/2;this.tips+=r,this.events.push({k:"paid",i:t.i,v:r,q:s}),t.q=0,t.s=-1}else this.to(t,t.s+1)}result(){let t=this.served+this.lost;return{served:this.served,lost:this.lost,tips:Math.round(this.tips),quality:t?this.served/t*(.6+.4*(this.served?this.good/this.served:0)):.5,energy:this.used}}};var fr=["maj","junij","julij","avgust","september","oktober","november","december","januar","februar","marec","april"];var Dc=[.5,.72,.95,1,.72,.4,.07,.05,.04,.05,.09,.2],K_=[[.74,.2,.06,0],[.85,.12,.03,0],[.9,.08,.02,0],[.86,.09,.03,.02],[.74,.17,.06,.03],[.56,.25,.13,.06],[.4,.28,.22,.1],[.4,.23,.27,.1],[.38,.2,.31,.11],[.38,.2,.33,.09],[.5,.25,.19,.06],[.66,.23,.09,.02]],Qp=["sunny","jugo","bura","storm"],Ni={sunny:{name:"Maestral",kts:9,from:"SZ",deg:315,text:"Prijeten poletni veter. Najbolj\u0161i dnevi za posel."},jugo:{name:"Jugo",kts:24,from:"JV",deg:135,text:"Topel veter in visoki valovi. Manj gostov, trajekt zamuja en dan."},bura:{name:"Burja",kts:48,from:"SV",deg:45,text:"Siloviti suhi sunki. Trajekt ne vozi, nezavarovane stvari se po\u0161kodujejo."},storm:{name:"Huda nevihta",kts:76,from:"J",deg:180,text:"Morje z vso mo\u010Djo udari v zaliv. Zavaruj vse."}},Ke={workshop:{name:"Delavnica",price:0,upkeep:[22,32,46,66,94],upgrade:[900,2600,6200,14e3],speed:[1,1.4,1.9,2.5,3.3],partsOff:[0,.1,.2,.3,.4]},bikes:{name:"Izposoja koles",price:0,upkeep:[18,28,42,62,90],upgrade:[800,2200,5200,11500],fleet:[6,10,15,21,30],rate:[20,22,24,27,30]},konoba:{name:"Doma\u010Da konoba",price:2400,upkeep:[78,126,190,280,400],upgrade:[2600,6500,14500,3e4],seats:[16,24,34,48,66],spend:[20,22,24,27,31]}},De={waiter:{name:"Stre\u017Eba",at:"konoba",place:"Doma\u010Da konoba",from:17.5,to:23,pay:40,tip:32,e:33,text:"Naro\u010Dila, kro\u017Eniki, ra\u010Dun. Po\u0161teno pla\u010Dilo, napitnina je tvoja."},cook:{name:"\u017Dar",at:"konoba",place:"Doma\u010Da konoba",from:17.5,to:23,pay:56,tip:9,e:38,text:"Riba na \u017Ear in dol ob pravem trenutku. Najbolj\u0161a pla\u010Da in najbolj vro\u010De mesto."},bikes:{name:"Izposoja koles",at:"bikes",place:"Stojalo na rivi",from:8,to:17.5,pay:44,tip:14,e:29,text:"Izdaja koles in \u010Delad, pregled vrnjenih. Ve\u010Deri so prosti."},shop:{name:"Pomo\u010D v trgovini",at:"bakery",place:"Va\u0161ka trgovina",from:8,to:14,pay:34,tip:0,e:12,winter:1,text:"Police, blagajna in dostava. Nizka pla\u010Da, \u0161tiri dni na teden, a na toplem."}},ho=[0,14,40,85,150],cr=["Za\u010Detna stopnja","Spretna roka","Izku\u0161ena roka","Izvrstno znanje","Mojstrstvo"],sa={bikes:{price:4800,need:["bikes"],lvl:3},workshop:{price:3600,need:["bikes"],lvl:2},konoba:{price:12500,need:["waiter","cook"],lvl:4}},hr={summer:20,winter:24},Q_={67:["Zimski \u010Devlji in topel pla\u0161\u010D",65],78:["Bojler v sobi je odpovedal",90],89:["Veter je zlomil dve polkni",55],101:["Zobozdravnik na celini",110],112:["Vozovnica in papirji za sezono",40]},Kn=["workshop","bikes","konoba"],Bs={bakery:{name:"Pekarna in trgovina",text:"Sve\u017E kruh ob \u0161estih zjutraj za kampiste, goste in posadke jaht."},boats:{name:"\u010Colni in privezi",text:"Visok zaslu\u017Eek na uro in no\u010Dni privezi, a vedno na milost valov."},apartments:{name:"Kamniti apartmaji",text:"Sobe s teraso nad zalivom in reden poletni prihodek."}},zs={ferryFee:30,vanTrip:90,food:{ferry:6,van:4},parts:{ferry:15,van:10}},Nc=45,ur={bikes:{name:"Pospravi kolesa",cost:35,text:"Za\u0161\u010Diti izposojo in kolesa. Ta \u010Das ni najema."},konoba:{name:"Pospravi tende in teraso",cost:60,text:"Za\u0161\u010Diti konobo. Samo notranje mize, 40 % sede\u017Eev."},riva:{name:"Podvoji priveze, zapri polkna",cost:45,text:"Za\u0161\u010Diti rivo, pomole in delavnico."}},Di=(n,t,e)=>n<t?t:n>e?e:n,_n=Math.round,Uc=n=>n<.86?6+n/.86*17:23+(n-.86)/.14*7,ra=class n{constructor(t){this.listeners=[],this.s=t||n.fresh(),t&&!t.me&&(this.s.me=n.fresh(1).me,this.s.goal+=ty),t||(this.rollTo(0),this.startDay(!0))}static fresh(t=Math.random()*2**31|0){return{v:1,seed:t||1,tick:0,day:0,cash:280,rep:3,food:0,parts:4,me:{g:null,name:"",energy:90,will:80,job:null,xp:{waiter:0,cook:0,bikes:0,shop:0},off:!1,rest:!0,friends:!0,sick:0,shifts:0,played:0,best:0},biz:{workshop:{lvl:0,cond:90},bikes:{lvl:0,cond:92,fleet:82,price:1},konoba:{lvl:0,cond:70,price:1}},riva:88,wx:[],guess:[],prep:{bikes:!1,konoba:!1,riva:!1},jobs:[],orders:[],van:0,hand:!1,loan:0,loanUsed:!1,today:null,hist:[],months:[],goal:0,stats:{rentals:0,guests:0,repairs:0,ferries:0,vans:0,prepared:0,survived:0,best:0},over:!1,log:[]}}on(t){this.listeners.push(t)}emit(t,e){for(let i of this.listeners)i(t,e||{})}note(t,e="info"){this.s.log.unshift({d:this.s.day,text:t,tone:e}),this.s.log.length>40&&(this.s.log.length=40),this.emit("note",{text:t,tone:e})}rnd(){let t=this.s.seed=this.s.seed+1831565813|0;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}get limit(){return this.owner?-1500:-300}get owner(){return Kn.some(t=>this.s.biz[t].lvl>0)}skill(t){let e=this.s.me.xp[t]||0,i=1;for(;i<5&&e>=ho[i];)i++;return i}topSkill(){return Math.max(...Object.keys(De).map(t=>this.skill(t)))}living(){return this.summer?hr.summer:hr.winter}heat(){return(this.month===2||this.month===3)&&this.weather==="sunny"?1.2:1}shut(t,e=0){let i=this.shutFor(t,e);return i?{season:De[t].winter?"Te potrebuje od novembra":"Zaprto do maja",rota:"Danes ni na urniku",storm:"Zaprto zaradi nevihte",bura:"Ob burji ni najema"}[i]:""}shutFor(t,e=0){let i=De[t],s=this.s.day+e,r=Math.floor(s/10)%12,a=(this.s.wx[e]||this.s.wx[0]).k;return(i.winter?r<6:r>5)?"season":i.winter&&s%7>3?"rota":a==="storm"?"storm":t==="bikes"&&a==="bura"?"bura":""}wage(t){return _n(De[t].pay*(1+.12*(this.skill(t)-1)))}tipsOf(t){return De[t].tip*Dc[this.month]*{sunny:1,jugo:.75,bura:.4,storm:0}[this.weather]*(.85+.1*this.skill(t))}get working(){let t=this.s.me;return!!t.job&&!t.sick&&!t.off&&!this.s.today.worked&&!this.shut(t.job)}get onShift(){let t=De[this.s.me.job];return this.working&&this.hour>=t.from&&this.hour<t.to}takeJob(t){let e=this.s.me;return e.job===t?(e.job=null,this.done("tap","Brez slu\u017Ebe, proste roke")):this.shutFor(t)==="season"?this.no(this.shut(t)+"."):(e.job=t,e.off=!1,this.note(`Nova slu\u017Eba: ${De[t].name.toLowerCase()}, ${De[t].place.toLowerCase()}.`,"good"),this.done("build",`Se vidimo ob ${String(Math.floor(De[t].from)).padStart(2,"0")}:${De[t].from%1?"30":"00"}`))}dayOff(){let t=this.s.me;return this.s.today.worked?this.no("Dana\u0161nji dan je \u017Ee mimo."):(t.off=!t.off,this.done("tap",t.off?"Dan ob morju":"Nazaj na delo"))}toggle(t){return this.s.me[t]=!this.s.me[t],this.done("tap")}finishWork(t){let e=this.s,i=e.me,s=i.job,r=De[s];if(!s||e.today.worked)return null;let a=i.will<25?.8:1,o=this.skill(s),l=this.wage(s)*(this.weather==="bura"?.6:1),c=_n(l*a*(t?.75+.45*t.quality:1)),f=t?t.tips:_n(this.tipsOf(s)*.6*a),d=t?t.energy:r.e*this.heat();e.today.worked=1,i.shifts++,t&&i.played++,i.energy=Di(i.energy-d,0,100),t&&(i.will=Di(i.will+(t.quality>.7?3:0),0,100)),i.xp[s]+=t?1.2+t.quality*.8:1,i.best=Math.max(i.best,c+f),this.earn(c,"work"),f&&this.earn(f,"tips");let u=this.skill(s);return u>o&&this.note(`${r.name}: nova stopnja, ${cr[u-1].toLowerCase()}. Pla\u010Da je vi\u0161ja.`,"good"),this.checkGoal(),this.emit("paid",{job:s,wage:c,tips:f,res:t,energy:d,up:u>o?u:0}),{wage:c,tips:f,energy:d,up:u>o?u:0}}liveDay(){let t=this.s,e=t.me,i=t.today.worked,s=this.living()-(i&&De[e.job]&&De[e.job].at==="konoba"?6:0);this.pay(s,"living");let r=i?29:e.sick?34:46,a=this.summer?i?-1.6:7:i?-3.2:-2.4;this.wild&&(a-=1.5),e.friends&&e.will<45&&!e.sick&&this.weather!=="storm"&&t.cash>15&&(a+=this.summer?13:16,r-=5,this.pay(10,"friends"),t.today.said||this.note("Ve\u010Der s prijatelji. Prvi smeh po dolgih dneh.","good")),e.energy=Di(e.energy+r*(e.will<25?.8:1),0,100),e.will=Di(e.will+a,0,100),e.sick?--e.sick||this.note("Spet na nogah.","good"):i&&e.energy<34&&this.rnd()<.45&&(e.sick=3,this.pay(40,"doctor"),this.note("Preve\u010D dela, vro\u010Dina. Tri dni v postelji, 40 \u20AC za zdravnika.","bad"));let o=Q_[t.day%120];o&&!this.owner&&(this.pay(o[1],"home"),this.note(`${o[0]}: ${o[1]} \u20AC.`,"warn")),e.job&&!De[e.job].winter&&t.day%120===59&&(e.job=null),e.job==="shop"&&t.day%120===119&&(e.job=null)}get month(){return Math.floor(this.s.day/10)%12}get summer(){return this.month<6}get year(){return Math.floor(this.s.day/120)+1}get dom(){return this.s.day%10+1}get hour(){return Uc(this.s.tick/40)}get weather(){return this.s.wx[0].k}get wild(){let t=this.weather;return t==="bura"||t==="storm"}daysToSummer(){return this.summer?0:120-this.s.day%120}daysToWinter(){return this.summer?60-this.s.day%120:0}rollTo(){let t=this.s;for(;t.wx.length<3;){let e=t.wx.length,i=t.day+e,s=Math.floor(i/10)%12,r=e?t.wx[e-1].k:"sunny",a=K_[s].slice();i<5?(a[0]=1,a[1]=a[2]=a[3]=0):i===7?(a[0]=a[1]=a[3]=0,a[2]=1):i<24&&(a[3]=0,i<14&&(a[2]=0)),r==="storm"?(a[0]+=a[3]+a[2],a[3]=a[2]=0):r==="bura"&&(a[2]*=1.25,a[3]=0);let o=this.rnd()*(a[0]+a[1]+a[2]+a[3]),l=0;for(;l<3&&(o-=a[l])>=0;)l++;let c={k:Qp[l],p:i===7?.7:.8+this.rnd()*.45};c.sure=70+_n(this.rnd()*20),c.g=this.rnd()*100<c.sure?c.k:Qp[Di(l+(this.rnd()<.5&&l>0?-1:1),0,3)],t.wx.push(c)}}forecast(){let[t,e,i]=this.s.wx;return[{k:t.k,sure:100},{k:e.k,sure:100},{k:i.g,sure:i.sure}]}lvl(t){return this.s.biz[t].lvl}owned(t){return!!(this.s.biz[t]&&this.s.biz[t].lvl)}integrity(){let t=1,e=this.s.riva;for(let i of Kn)this.owned(i)&&(e+=this.s.biz[i].cond,t++);return e/t}cond(t){return t==="riva"?this.s.riva:t==="fleet"?this.s.biz.bikes.fleet:this.s.biz[t].cond}foodCap(){return 40+this.lvl("konoba")*60}partsCap(){return 15+this.lvl("workshop")*15}usableBikes(){let t=this.s.biz.bikes;return t.lvl?_n(Ke.bikes.fleet[t.lvl-1]*Di((t.fleet-8)/47,0,1)):0}seats(){let t=this.s.biz.konoba;return t.lvl?_n(Ke.konoba.seats[t.lvl-1]*(this.s.prep.konoba?.4:1)*(t.cond<35?0:t.cond<60?.6:1)):0}efficiency(){return this.s.van>0?this.s.hand?.85:.5:1}upkeepOf(t){let e=this.s.biz[t];return e.lvl?_n(Ke[t].upkeep[e.lvl-1]*(this.summer?1:.75)):0}upkeep(){return Kn.reduce((t,e)=>t+this.upkeepOf(e),0)+(this.s.hand?Nc:0)+(this.s.loan>0?this.s.loanDay||50:0)+this.living()}priceDemand(t){return t===0?1.25:t===1?1:.5+.1*this.s.rep}demand(t,e=this.weather,i=this.month){let s=this.s,r=s.biz[t];if(!r.lvl)return 0;let a=t==="bikes"?{sunny:1,jugo:.55,bura:.08,storm:0}[e]:{sunny:1,jugo:.8,bura:.4,storm:.06}[e],o=(t==="bikes"?27:78)*Dc[i];return t==="konoba"&&(o+=5),o*a*(.55+.15*s.rep)*(.6+.4*s.riva/100)*this.priceDemand(r.price)}ticket(t){let e=this.s.biz[t];return(t==="bikes"?Ke.bikes.rate:Ke.konoba.spend)[Math.max(0,e.lvl-1)]*[.8,1,1.3][e.price]}repParts(){let t=this.s,e=[["Urejen zaliv",Di((this.integrity()-30)/65,0,1)]];this.owned("bikes")&&e.push(["Brezhibna kolesa",Di((t.biz.bikes.fleet-20)/60,0,1)]),this.owned("konoba")&&e.push(["Zalo\u017Eena kuhinja",t.food>25?1:t.food/25]);let i=["bikes","konoba"].filter(s=>this.owned(s));return e.push(["Po\u0161tene cene",i.length?i.reduce((s,r)=>s+[1,.72,.25][t.biz[r].price],0)/i.length:.72]),e.push(["Kakovost vasi",Di(Kn.reduce((s,r)=>s+this.lvl(r),0)/12,.2,1)]),e}no(t){return{ok:!1,msg:t}}pay(t,e){this.s.cash-=t,this.s.today&&(this.s.today.out[e]=(this.s.today.out[e]||0)+t)}earn(t,e){this.s.cash+=t,this.s.today&&(this.s.today.in[e]=(this.s.today.in[e]||0)+t)}done(t,e){return this.checkGoal(),this.emit("change"),this.emit(t,{}),{ok:!0,msg:e}}terms(t){let e=sa[t],i=Math.max(...e.need.map(s=>this.skill(s)));return[["Dve celi poletji v zalivu",this.year>=3],[`${cr[e.lvl-1]}: ${e.need.map(s=>De[s].name.toLowerCase()).join(" ali ")}`,i>=e.lvl],[`${e.price.toLocaleString("de-DE")} \u20AC na ra\u010Dunu`,this.s.cash>=e.price]]}canBuy(t){return!this.owned(t)&&this.terms(t).every(e=>e[1])}buy(t){let e=this.s.biz[t];if(e.lvl)return this.no("To je \u017Ee tvoje.");let i=this.terms(t).find(s=>!s[1]);return i?this.no(`\u0160e manjka: ${i[0].toLowerCase()}.`):(this.pay(sa[t].price,"invest"),e.lvl=1,e.cond=Math.max(e.cond,88),this.note(`${Ke[t].name} je tvoje podjetje. Stari lastnik ti stisne roko in izro\u010Di klju\u010De.`,"good"),this.done("build",`${Ke[t].name}: kupljeno`))}upgradeCost(t){return Ke[t].upgrade[this.lvl(t)-1]||0}upgrade(t){let e=this.upgradeCost(t),i=this.s.biz[t];return e?this.s.cash<e?this.no(`Za nadgradnjo potrebuje\u0161 ${e} \u20AC.`):i.cond<60?this.no("Najprej popravi stavbo."):(this.pay(e,"invest"),i.lvl++,t==="bikes"&&(i.fleet=Math.min(100,i.fleet+15)),this.note(`${Ke[t].name}: stopnja ${i.lvl}.`,"good"),this.done("build",`Nadgrajeno na stopnjo ${i.lvl}`)):this.no("Najvi\u0161ja stopnja je \u017Ee dose\u017Eena.")}setPrice(t,e){return this.s.biz[t].price=e,this.done("tap")}jobSpec(t){let e=100-this.cond(t),i=Math.max(0,this.lvl("workshop")-1),s=1-Ke.workshop.partsOff[i];if(t==="fleet"){let r=Ke.bikes.fleet[this.lvl("bikes")-1];return{parts:Math.max(1,Math.ceil(r*e/100*.8*s)),cash:0,hours:1.5+r*e/100*.7}}return{parts:Math.max(1,Math.ceil(e/6*s)),cash:_n(e*7*s),hours:1+e*.32}}repair(t,e){let i=this.s;if(i.jobs.some(r=>r.t===t))return this.no("Je \u017Ee na seznamu delavnice.");if(this.cond(t)>98)return this.no("Tu ni kaj popravljati.");let s=this.jobSpec(t);return i.parts<s.parts?this.no(`Potrebni deli: ${s.parts}, na zalogi: ${i.parts}.`):s.cash&&i.cash<s.cash?this.no(`Za material potrebuje\u0161 ${s.cash} \u20AC.`):(i.parts-=s.parts,s.cash&&this.pay(s.cash,"repairs"),i.jobs.push({t,h:s.hours,left:s.hours}),e?{ok:!0}:this.done("hammer",i.jobs.length>1?"Dodano na seznam delavnice":"Ekipa \u017Ee dela"))}orderCost(t,e,i){return e*zs.food[t]+i*zs.parts[t]+(t==="ferry"?zs.ferryFee:zs.vanTrip)}incoming(t){return this.s.orders.reduce((e,i)=>e+i[t],0)}ferryEta(){return this.hour<14?1:2}order(t,e,i){let s=this.s;if(e=Math.max(0,e|0),i=Math.max(0,i|0),!e&&!i)return this.no("Najprej izberi, kaj naro\u010Di\u0161.");let r=this.orderCost(t,e,i);if(s.cash<r)return this.no(`Za naro\u010Dilo potrebuje\u0161 ${r} \u20AC.`);if(s.food+this.incoming("food")+e>this.foodCap())return this.no(`V shrambo gre ${this.foodCap()} enot hrane.`);if(s.parts+this.incoming("parts")+i>this.partsCap())return this.no(`V skladi\u0161\u010De gre ${this.partsCap()} delov.`);if(t==="van")return this.wild?this.no("Danes ni trajekta, kombi ne more z otoka."):s.van>0?this.no("Po zadnji vo\u017Enji \u0161e lovi\u0161 zaostanek."):(this.pay(r,"supplies"),s.food+=e,s.parts+=i,s.van=40,s.stats.vans++,this.note(`Vo\u017Enja s kombijem je mimo. En dan vse dela s ${s.hand?85:50} %.`),this.done("coin","Zaloga je v skladi\u0161\u010Du"));this.pay(r,"supplies");let a=this.ferryEta();return s.orders.push({food:e,parts:i,cost:r,day:s.day+a}),this.note(`Naro\u010Deno. Trajekt pride ${a===1?"jutri":"\u010Dez 2 dni"} ob 10:00.`),this.done("coin","Naro\u010Deno")}prepare(t,e=!0,i){let s=this.s;if(s.prep[t]===e)return this.no("");if(e){if(t==="konoba"&&!this.owned("konoba"))return this.no("Konoba \u0161e ni tvoja.");if(s.cash-ur[t].cost<this.limit)return this.no("Premalo denarja.");this.pay(ur[t].cost,"storm"),s.stats.prepared++}return s.prep[t]=e,i?{ok:!0}:this.done("tap",e?"Zavarovano":"Spet odprto")}prepIds(){return[...["bikes","konoba"].filter(t=>this.owned(t)),"riva"]}prepareAll(){let t=this.prepIds().filter(e=>!this.s.prep[e]);if(!t.length)return this.no("Vse je \u017Ee zavarovano.");for(let e of t){let i=this.prepare(e,!0,!0);if(!i.ok)return i}return this.done("build","Zaliv je zavarovan")}planNight(){return this.s.plan=!this.s.plan,this.done("tap",this.s.plan?"Ekipa zavaruje zaliv ob 23:00":"Na\u010Drt preklican")}toggleHand(){return this.s.hand=!this.s.hand,this.note(this.s.hand?"Pomo\u010Dnik najet.":"Pomo\u010Dnik odpu\u0161\u010Den."),this.done("tap")}takeLoan(){let t=this.s;if(t.loanUsed)return this.no("Drugega posojila ne bo.");let e=this.owner;return t.loanUsed=!0,t.loan=80,t.loanDay=e?50:9,t.over=!1,this.earn(e?3e3:600,"loan"),this.note(e?"Banka ti je posodila 3.000 \u20AC. Vra\u010Da se 50 \u20AC na dan, 80 dni.":"Prijatelji so ti posodili 600 \u20AC. Vra\u010Da se 9 \u20AC na dan, 80 dni."),this.done("coin",e?"Prejeto: 3.000 \u20AC":"Od prijateljev: 600 \u20AC")}startDay(t){let e=this.s,i=this.weather;e.today={d:e.day,in:{},out:{},bikes:0,guests:0,lost:0,acc:{bikes:this.rnd(),konoba:this.rnd()}},!t&&!this.wild&&(e.prep.bikes||e.prep.konoba||e.prep.riva)&&(e.prep.bikes=e.prep.konoba=e.prep.riva=!1,this.note("Veter je popustil. Kolesa in terasa so spet zunaj."));{let r=e.me;r.off=!!(r.rest&&r.job&&!r.sick&&r.energy<38&&!this.shut(r.job)),r.off&&this.note("Mo\u010Di je zmanjkalo. Danes po\u010Diva\u0161.")}if(!this.owner){(i==="bura"||i==="storm")&&this.note(i==="bura"?"Burja je tu. Trajekta ne bo.":"Huda nevihta nad zalivom. Ostani notri.","warn"),e.riva=Math.min(100,e.riva+7),this.emit("change");return}i==="bura"&&this.note(this.prepIds().every(r=>e.prep[r])?"Burja je tu, zaliv je zavarovan.":"Burja je tu. Trajekt ne vozi.","warn"),i==="storm"&&this.note("Huda nevihta nad zalivom. Dr\u017Ei se.","bad");let s=e.wx[1].k;if((s==="bura"||s==="storm")&&this.emit("warning",{k:s}),e.hand)for(let r of["fleet","riva",...Kn])Kn.includes(r)&&!this.owned(r)||this.cond(r)<(r==="fleet"?65:85)&&!this.wild&&this.repair(r,!0)}tickOnce(){let t=this.s;if(t.over)return;let e=this.hour,i=this.weather,s=t.wx[0],r=t.today,a=this.efficiency();if((i==="bura"||i==="storm")&&e>=9&&e<21){let o=(i==="bura"?15:40)*s.p/28,l=i==="bura"?.15:.3,c=(f,d,u)=>Math.max(0,f-o*d*(u?l:1)*(.6+this.rnd()*.8));t.riva=c(t.riva,1.1,t.prep.riva),this.owned("workshop")&&(t.biz.workshop.cond=c(t.biz.workshop.cond,.55,t.prep.riva)),this.owned("bikes")&&(t.biz.bikes.cond=c(t.biz.bikes.cond,.9,t.prep.bikes)),this.owned("bikes")&&(t.biz.bikes.fleet=c(t.biz.bikes.fleet,1,t.prep.bikes)),this.owned("konoba")&&(t.biz.konoba.cond=c(t.biz.konoba.cond,1.15,t.prep.konoba))}{let o=De[t.me.job];o&&this.working&&e>=o.to&&!this.live&&this.finishWork(null)}if(this.owned("bikes")&&e>=8&&e<18&&!t.prep.bikes&&t.biz.bikes.cond>25)for(r.acc.bikes+=this.demand("bikes")*a/23.5;r.acc.bikes>=1;)if(r.acc.bikes--,r.bikes<this.usableBikes()){r.bikes++,t.stats.rentals++;let o=Ke.bikes.fleet[this.lvl("bikes")-1];t.biz.bikes.fleet=Math.max(0,t.biz.bikes.fleet-5.2/o);let l=_n(this.ticket("bikes"));this.earn(l,"bikes"),this.emit("income",{id:"bikes",v:l})}else r.lost++;if(this.owned("konoba")&&(e>=12&&e<14.5||e>=18&&e<23)&&(r.acc.konoba+=this.demand("konoba")*a/17.6,r.acc.konoba>=2)){let o=Math.floor(r.acc.konoba),l=Math.floor(this.seats()*1.5)-r.guests;r.acc.konoba-=o;let c=Math.max(0,Math.min(o,l,t.food));if(c){t.food-=c,r.guests+=c,t.stats.guests+=c;let f=_n(c*this.ticket("konoba"));this.earn(f,"konoba"),this.emit("income",{id:"konoba",v:f})}r.lost+=o-c,t.food<=0&&!r.dry&&(r.dry=1,this.note("V konobi je zmanjkalo hrane. Gostje odhajajo la\u010Dni.","bad"))}if(t.jobs.length&&e>=6&&e<22){let o=t.jobs[0],l=i==="storm"?.25:i==="bura"?.5:1;o.left-=17/34.4*Ke.workshop.speed[Math.max(0,this.lvl("workshop")-1)]*a*l*(t.biz.workshop.cond<40?.6:1),o.left<=0&&(t.jobs.shift(),t.stats.repairs++,o.t==="riva"?t.riva=100:o.t==="fleet"?t.biz.bikes.fleet=100:t.biz[o.t].cond=100,this.note(`${Uu[o.t]}: popravljeno.`,"good"),this.checkGoal(),this.emit("repaired",{t:o.t}))}if(!r.ferry&&e>=10){r.ferry=1;let o=t.orders.filter(l=>l.day<=t.day);if(o.length)if(i==="jugo"&&!o[0].late)o.forEach(l=>{l.day=t.day+1,l.late=1}),this.note("Visoki valovi. Dostava pride dan pozneje.","warn");else if(this.wild){let l=o.reduce((c,f)=>c+f.cost,0);t.orders=t.orders.filter(c=>!o.includes(c)),this.earn(l,"refund"),this.note(`Trajekt je odpadel (${Ni[i].name.toLowerCase()}). Vrnjeno: ${l} \u20AC.`,"bad"),this.emit("cancelled")}else{t.orders=t.orders.filter(f=>!o.includes(f));let l=0,c=0;o.forEach(f=>{l+=f.food,c+=f.parts}),t.food+=l,t.parts+=c,t.stats.ferries++,this.note(`Trajekt je tu: ${[l&&"hrana "+l,c&&"deli "+c].filter(Boolean).join(", ")}.`,"good"),this.checkGoal(),this.emit("ferry")}}if(t.plan&&e>=23){t.plan=!1;let o=this.prepareAll();this.note(o.ok?"Ekipa je zavarovala zaliv za no\u010D.":o.msg,o.ok?"good":"warn")}t.van>0&&t.van--,++t.tick>=40&&(t.tick=0,this.endDay())}endDay(){let t=this.s,e=t.today,i=this.summer;for(let u of Kn)this.owned(u)&&this.pay(this.upkeepOf(u),"upkeep");t.hand&&this.pay(Nc,"wages"),t.me.job&&this.working&&!this.live&&this.finishWork(null),this.liveDay(),t.loan>0&&(t.loan--,this.pay(t.loanDay||50,"loan"));let s=this.repParts(),r=s.reduce((u,p)=>u+p[1],0)/s.length,a=Di(1+r*4-Math.min(.8,e.lost*.015),1,5);t.rep=Di(t.rep+(a-t.rep)*(i?.07:.025),1,5);let o=u=>Object.values(u).reduce((p,x)=>p+x,0),l=o(e.in),c=o(e.out);t.hist.push({d:t.day,i:_n(l),e:_n(c),c:_n(t.cash)}),t.hist.length>30&&t.hist.shift();let f=Math.floor(t.day/10),d=t.months[t.months.length-1];(!d||d.k!==f)&&(d={k:f,i:0,e:0,x:0},t.months.push(d),t.months.length>24&&t.months.shift()),d.i+=_n(l-(e.in.loan||0)),d.e+=_n(c-(e.out.invest||0)),d.x+=_n(e.out.invest||0),d.c=_n(t.cash),t.stats.best=Math.max(t.stats.best,_n(l-c+(e.out.invest||0))),this.wild&&t.stats.survived++,this.emit("dayend",{net:_n(l-c),day:t.day}),t.day++,t.wx.shift(),this.rollTo(),t.cash<this.limit&&(t.over=!0,this.emit("over")),this.startDay(),this.checkGoal(),t.day%120===60&&this.emit("winter"),t.day%120===0&&this.emit("year",{year:this.year-1}),this.emit("newday"),this.emit("change")}checkGoal(){let t=t0[this.s.goal];!t||this.s.over||t.test(this)&&(this.s.goal++,t.reward&&this.earn(t.reward,"goals"),this.emit("goal",{g:t}))}goal(){return t0[this.s.goal]}},Uu={fleet:"Servis koles",riva:"Riva in pomoli",workshop:"Delavnica",bikes:"Izposoja koles",konoba:"Doma\u010Da konoba"},ty=9,t0=[{t:"Poi\u0161\u010Di slu\u017Ebo",d:"Sezona se je za\u010Dela in vsi i\u0161\u010Dejo pomo\u010D. Izberi prvo slu\u017Ebo.",open:"work",reward:0,test:n=>!!n.s.me.job||n.s.me.shifts>0},{t:"Oddelaj izmeno",d:"Ko se izmena za\u010Dne, tapni Delam. Zaslu\u017Ei\u0161 ve\u010D kot na obi\u010Dajen dan.",open:"work",reward:30,test:n=>n.s.me.played>0},{t:"Prihrani 600 \u20AC",d:"Delo, hrana, spanje in znova. Pazi na energijo.",open:"me",reward:40,test:n=>n.s.cash>=600},{t:"Dosezi 2. stopnjo",d:"Druga stopnja znanja v katerikoli slu\u017Ebi.",open:"work",reward:50,test:n=>n.topSkill()>=2},{t:"Prihrani 1.500 \u20AC za zimo",d:"Od novembra dela skoraj ni. Stro\u0161ki \u017Eivljenja ostanejo.",open:"ledger",reward:60,test:n=>n.s.cash>=1500},{t:"Pre\u017Eivi zimo",d:"Delaj v trgovini, obi\u0161\u010Di prijatelje, po\u010Dakaj na maj.",open:"me",reward:150,test:n=>n.s.day>=120},{t:"Dosezi 3. stopnjo",d:"Tretja stopnja znanja. Lastniki te opazijo.",open:"work",reward:100,test:n=>n.topSkill()>=3},{t:"Ostani dve poletji",d:"Tujcu nih\u010De ne proda. Poka\u017Ei, da spada\u0161 sem.",open:"village",reward:200,test:n=>n.year>=3},{t:"Kupi prvi posel",d:"Delo pozna\u0161 in ljudje poznajo tebe. Poglej, kaj je naprodaj.",open:"village",reward:300,test:n=>n.owner},{t:"Naro\u010Di rezervne dele",d:"Na zalogi so 4 deli. S trajektom naro\u010Di vsaj 8 novih.",open:"supplies",reward:60,test:n=>n.s.stats.ferries+n.s.stats.vans>0||n.incoming("parts")>=8},{t:"Prvo popravilo",d:"Stvari se obrabijo. Dodaj delo na seznam delavnice.",open:"workshop",reward:60,test:n=>n.s.stats.repairs>0},{t:"Zavaruj zaliv",d:"Spremljaj napoved. Pred burjo zavaruj svoje.",open:"storm",reward:100,test:n=>n.s.stats.prepared>=2},{t:"Kupi konobo",d:"Srce rive. Potrebuje\u0161 odli\u010Dno znanje in polno denarnico.",open:"konoba",reward:400,test:n=>n.owned("konoba")},{t:"Postrezi 60 gostov",d:"Naro\u010Daj hrano in imej kuhinjo zalo\u017Eeno vsak ve\u010Der.",open:"supplies",reward:150,test:n=>n.s.stats.guests>=60},{t:"Nadgradi delavnico",d:"Stopnja 2 popravlja hitreje. Pozimi pride prav.",open:"workshop",reward:200,test:n=>n.lvl("workshop")>=2},{t:"Dosezi 3,8 zvezdice",d:"Poglej, kaj gostje mislijo o zalivu.",open:"rep",reward:300,test:n=>n.s.rep>=3.8},{t:"Imej vse tri",d:"Delavnica, kolesa in konoba pod enim imenom.",open:"village",reward:1e3,test:n=>Kn.every(t=>n.owned(t))},{t:"Konoba do stopnje 4",d:"Posadke jaht \u017Eelijo pravo teraso.",open:"konoba",reward:1500,test:n=>n.lvl("konoba")>=4},{t:"Dosezi 4,5 zvezdice",d:"Naredi najbolj\u0161i zaliv na obali.",open:"rep",reward:2500,test:n=>n.s.rep>=4.5}];var ey={note:'<path d="M6 3.500h12v17l-3-1.800-3 1.800-3-1.800-3 1.800zM9 8h6M9 11.500h6M9 15h3.500"/>',pot:'<path d="M5 10h14v6.500a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM3 10h18M9 6.500c0-1.500 1.200-1.500 1.200-3M13.500 6.500c0-1.500 1.200-1.500 1.200-3"/>',plate:'<path d="M4 16h16M6 16a6 6 0 0 1 12 0M12 10V8.500M3.500 19.500h17"/>',fish:'<path d="M3 12c3-5 9-6 13-1.500L21 7v10l-5-3.500C12 18 6 17 3 12z"/><circle cx="8" cy="11" r=".9" fill="currentColor"/>',flame:'<path d="M12 3c1 4 5 5.500 5 10.500a5 5 0 0 1-10 0c0-2 1-3 2-4.500.5 1.500 1.200 2 2 2.200C10.500 8 11 5.500 12 3z"/>',helmet:'<path d="M4 15a8 8 0 0 1 16 0v1.500H4zM12 7v5M7.500 8.500l1.500 4M16.500 8.500l-1.500 4M4 19.500h9"/>',pump:'<circle cx="12" cy="14" r="6"/><circle cx="12" cy="14" r="1.500"/><path d="M12 8V3.500M9.500 3.500h5"/>',heart:'<path d="M12 20s-7.500-4.500-7.500-10A4.300 4.300 0 0 1 12 7.200 4.300 4.300 0 0 1 19.500 10c0 5.500-7.500 10-7.500 10z"/>',me:'<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.8-4 3.700-6 7.500-6s6.700 2 7.500 6"/>',home:'<path d="M4 11.500L12 4.500l8 7M6 10v10h12V10M10 20v-5.500h4V20"/>',hands:'<path d="M4 8h16v11.500H4zM9 8V5h6v3M4 13h16"/>',moon:'<path d="M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z"/>',spark:'<path d="M13.500 3L5.500 13.500h5.500L10 21l8.500-11H13z" fill="currentColor" stroke-width="1"/>',euro:'<path d="M18 6.5A7.5 7.5 0 1 0 18 17.5"/><path d="M4 10.4h9M4 13.6h8"/>',star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9L3.500 9.700l5.900-.8z"/>',shield:'<path d="M12 3l7.500 2.800v5.400c0 4.600-3 8-7.500 9.800-4.500-1.800-7.500-5.200-7.500-9.800V5.800z"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',pause:'<path d="M8.500 5v14M15.500 5v14" stroke-width="3"/>',play:'<path d="M8 5l11 7-11 7z" fill="currentColor"/>',bike:'<circle cx="6" cy="16" r="3.700"/><circle cx="18" cy="16" r="3.700"/><path d="M6 16l3.800-7h5.400L18 16M9.800 9l3.400 7H6M8.300 7h2.500M15.200 9l-.7-2.500H17"/>',fork:'<path d="M7 3v7a2.500 2.500 0 0 0 5 0V3M9.500 3v18M17 21V3c-2 1-3 3.500-3 6.500V13h3"/>',wrench:'<path d="M14.700 6.300a4.600 4.600 0 0 1 5.600-1.500l-3 3 .4 2.500 2.500.4 1.400-1.400a4.600 4.600 0 0 1-6.300 4.700L8.500 20.800a2.200 2.200 0 0 1-3.200-3.200l6.800-6.800a4.600 4.600 0 0 1 2.600-4.500z"/>',bread:'<path d="M4 11c0-3 3.500-5 8-5s8 2 8 5c0 1.200-.8 2-2 2v5H6v-5c-1.200 0-2-.8-2-2zM9.500 9.500l1 2M14 9.500l1 2"/>',boat:'<path d="M3 15h18l-2.500 5h-13zM11 12V3l7 9zM8.500 12V7L5 12z"/>',bed:'<path d="M3 19V6M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-8v6M6.500 12.500a1.600 1.600 0 1 0 0-3.200 1.600 1.600 0 0 0 0 3.200z"/>',crate:'<path d="M4 8l8-4 8 4v8.500L12 21l-8-4.500zM4 8l8 4.300L20 8M12 12.300V21"/>',gear:'<circle cx="12" cy="12" r="3.200"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200"/>',ferry:'<path d="M3 14h18l-2 5H5zM6 14V9.500h12V14M9 9.500V6h5v3.500"/>',van:'<path d="M3 16V7h11v9M14 10h4l3 3v3h-2.500M9.500 16h5"/><circle cx="7" cy="16.800" r="2"/><circle cx="16.800" cy="16.800" r="2"/>',wind:'<path d="M3 9h11a2.700 2.700 0 1 0-2.600-3.500M3 13h15.500a2.700 2.700 0 1 1-2.600 3.500M3 17h7"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M18.400 5.600L17 7M7 17l-1.400 1.400"/>',cloud:'<path d="M7 18a4 4 0 0 1-.4-8 5.500 5.500 0 0 1 10.600 1.300A3.400 3.400 0 0 1 17 18z"/>',bolt:'<path d="M7 14a4 4 0 0 1 0-7.500 5.500 5.500 0 0 1 10.300 1.200A3.300 3.300 0 0 1 17 14M12.800 11l-2.600 4.500h3.600L11.500 20"/>',book:'<path d="M5 19V5.500A2 2 0 0 1 7 3.500h12v14H7a2 2 0 0 0-2 2 1.800 1.800 0 0 0 1.800 1.500H19M9 8h6M9 11.500h4"/>',lock:'<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>',check:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',warn:'<path d="M12 4l9 16H3zM12 10v4.500M12 17.300v.2"/>',up:'<path d="M12 19V6M6 11.500L12 5.500l6 6"/>',flag:'<path d="M6 21V4h11l-2.500 4L17 12H6"/>',sound:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',anchor:'<circle cx="12" cy="5.500" r="2"/><path d="M12 7.500V21M8 11h8M4.500 14a7.500 7.500 0 0 0 15 0"/>',horizon:'<path d="M3 13h18M6 17.500c1.500-1.300 2.500-1.300 4 0s2.500 1.300 4 0 2.500-1.300 4 0M7.500 13a4.500 4.500 0 0 1 9 0M12 4v1.500M5 7l1 1M19 7l-1 1"/>',needle:'<path d="M12 2.500l5 17-5-3.500-5 3.500z" fill="currentColor" stroke="none"/>',eye:'<path d="M4 12l8-7 8 7M6 10.500V20h12v-9.500"/>'},Ye=(n,t="")=>`<svg class="i ${t}" viewBox="0 0 24 24" aria-hidden="true">${ey[n]||""}</svg>`,e0={sunny:"sun",jugo:"cloud",bura:"wind",storm:"bolt"},ku=n=>n==="f"?'<svg class="face" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" fill="#7fc3cf"/><path d="M9 34c-1-12-1-25 11-25s12 13 11 25z" fill="#7a5230"/><circle cx="20" cy="7.500" r="4" fill="#7a5230"/><path d="M7 42c1-9 6-12 13-12s12 3 13 12z" fill="#f6f1e4"/><rect x="17" y="25" width="6" height="7" rx="3" fill="#d29f76"/><ellipse cx="20" cy="20" rx="7.200" ry="8.600" fill="#e2b48c"/><path d="M12.500 18c1-5 5-7 9-7 3.500 0 5.800 2.500 6 7-3-1-5-2.500-6.500-4.500-2 2.500-5 4-8.500 4.500z" fill="#7a5230"/><circle cx="17.200" cy="20.500" r="1" fill="#2a1d16"/><circle cx="22.800" cy="20.500" r="1" fill="#2a1d16"/><path d="M17.500 24.600c1.500 1.300 3.500 1.300 5 0" stroke="#a8584a" stroke-width="1.200" fill="none" stroke-linecap="round"/></svg>':'<svg class="face" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" fill="#f0c46f"/><path d="M6 42c1-9 6-12 14-12s13 3 14 12z" fill="#2f7f86"/><rect x="16.500" y="25" width="7" height="7.500" rx="3" fill="#d29f76"/><ellipse cx="20" cy="19.500" rx="7.800" ry="9" fill="#e2b48c"/><path d="M11.500 18c-.6-7 3-10 8.500-10s9.300 3 8.500 10c-1-3-2.200-4.300-3.500-5-3.500 1-7 .8-10 0-1.500 1-2.600 2.500-3.500 5z" fill="#4a3122"/><circle cx="17" cy="20" r="1" fill="#2a1d16"/><circle cx="23" cy="20" r="1" fill="#2a1d16"/><path d="M17 24.500c1.800 1.400 4.200 1.400 6 0" stroke="#a8584a" stroke-width="1.200" fill="none" stroke-linecap="round"/></svg>';var me,Hs,dr={},fo=!0,kc,n0=6,ny={sunny:[.1,.012,0],jugo:[.2,.06,.02],bura:[.22,.2,0],storm:[.3,.2,.16]};function Ou(n){fo=n,Hs&&Hs.gain.setTargetAtTime(n?.8:0,me.currentTime,.1)}function i0(){if(me){me.state!=="running"&&!document.hidden&&me.resume();return}try{me=new(window.AudioContext||window.webkitAudioContext)}catch{return}Hs=me.createGain(),Hs.gain.value=fo?.8:0,Hs.connect(me.destination),kc=me.createBuffer(1,me.sampleRate*3,me.sampleRate);let n=kc.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;let t=(e,i,s,r,a)=>{let o=me.createBufferSource();o.buffer=kc,o.loop=!0;let l=me.createBiquadFilter();l.type=e,l.frequency.value=i,l.Q.value=s;let c=me.createGain();c.gain.value=0;let f=me.createGain();f.gain.value=1-a;let d=me.createOscillator(),u=me.createGain();return d.frequency.value=r,u.gain.value=a,d.connect(u),u.connect(f.gain),d.start(),o.connect(l),l.connect(f),f.connect(c),c.connect(Hs),o.start(Math.random()),{g:c,b:l}};dr.sea=t("lowpass",520,.3,.13,.45),dr.wind=t("bandpass",430,2.2,.21,.4),dr.rain=t("highpass",2600,.2,.07,.1),re.g=me.createGain(),re.g.gain.value=0,re.g.connect(me.destination),document.addEventListener("visibilitychange",()=>{document.hidden?me.suspend():me.resume()}),Fc()}var zu={theme:"Slow Tide",ljeto:"Ljeto u uvali"},re={id:"theme",bufs:{},on:!0,vol:.62,src:null,g:null,buf:null,busy:!1};function Bu(n){if(re.on=n,!!me){if(re.g.gain.setTargetAtTime(n?re.vol:0,me.currentTime,.25),n)Fc();else if(re.src){let t=re.src;re.src=null,t.onended=null,t.stop(me.currentTime+1.2)}}}function Hu(n){if(!(!zu[n]||re.id===n)&&(re.id=n,!!me)){if(re.src){let t=re.src,e=me.createGain();re.src=null,t.onended=null,t.stop(me.currentTime+.05)}clearTimeout(re.w),re.n=(re.n||0)+1,re.busy=!1,Fc(.15)}}async function Fc(n=.6){if(!re.on||re.src||re.busy)return;re.busy=!0;let t=re.id,e=re.n||0;try{if(!re.bufs[t]){let i=await fetch(`map/music/${t}.mp3`);if(!i.ok)throw 0;let s=await i.arrayBuffer(),r=window.OfflineAudioContext||window.webkitOfflineAudioContext,a=new r(2,1,32e3);re.bufs={[t]:await new Promise((o,l)=>{let c=a.decodeAudioData(s,o,l);c&&c.catch&&c.catch(l)})}}if(e!==(re.n||0))return;if(re.on){let i=re.src=me.createBufferSource();i.buffer=re.bufs[t],i.connect(re.g),i.onended=()=>{re.src=null,Fc(14+Math.random()*14)},re.g.gain.setTargetAtTime(re.vol,me.currentTime,.3),i.start(me.currentTime+n)}}catch{}e===(re.n||0)&&(re.busy=!1)}function uo(n,t,e){if(!me||document.hidden)return;let i=ny[n],s=me.currentTime,r={sunny:.62,jugo:.46,bura:.36,storm:.2}[n];if(r!==re.vol&&(re.vol=r,re.on&&re.g.gain.setTargetAtTime(r,s,2.5)),!!fo&&((uo.a=(uo.a||0)+t)>.5&&(uo.a=0,dr.sea.g.gain.setTargetAtTime(i[0],s,1.2),dr.wind.g.gain.setTargetAtTime(i[1],s,1.2),dr.wind.b.frequency.setTargetAtTime(330+i[1]*1500+Math.random()*160,s,1),dr.rain.g.gain.setTargetAtTime(i[2],s,1.2)),n==="sunny"&&e<20&&(n0-=t)<0)){n0=9+Math.random()*16;for(let a=0;a<3;a++)ui(1250-a*60,.22,.014,"triangle",a*.27,820)}}function ui(n,t,e,i="sine",s=0,r){if(!me||!fo)return;let a=me.currentTime+s,o=me.createOscillator(),l=me.createGain();o.type=i,o.frequency.setValueAtTime(n,a),r&&o.frequency.exponentialRampToValueAtTime(r,a+t),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(e,a+.012),l.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(l),l.connect(Hs),o.start(a),o.stop(a+t+.03)}function Fu(n,t,e){if(!me||!fo)return;let i=me.currentTime,s=me.createBufferSource(),r=me.createBiquadFilter(),a=me.createGain();s.buffer=kc,r.type="lowpass",r.frequency.setValueAtTime(e,i),r.frequency.exponentialRampToValueAtTime(60,i+n),a.gain.setValueAtTime(t,i),a.gain.exponentialRampToValueAtTime(1e-4,i+n),s.connect(r),r.connect(a),a.connect(Hs),s.start(i,Math.random()),s.stop(i+n)}var Ne={tap:()=>ui(620,.07,.05,"triangle"),no:()=>ui(210,.16,.07,"triangle",0,150),coin:()=>{ui(990,.1,.05),ui(1480,.2,.05,"sine",.07)},income:()=>ui(1180,.09,.016),build:()=>{[392,523,659,784].forEach((n,t)=>ui(n,.3,.05,"triangle",t*.08))},hammer:()=>{Fu(.08,.35,1800),setTimeout(()=>Fu(.08,.3,1600),170)},goal:()=>{[523,659,784,1047].forEach((n,t)=>ui(n,.45,.055,"sine",t*.11))},horn:()=>{ui(155,1.1,.09,"sawtooth"),ui(196,1.1,.06,"sawtooth")},warn:()=>{ui(440,.22,.07,"triangle"),ui(349,.32,.07,"triangle",.24)},thunder:()=>setTimeout(()=>Fu(2.6,.7,420),350+Math.random()*900)},s0=()=>({ctx:me&&me.state,playing:!!re.src,id:re.id,len:re.bufs[re.id]&&re.bufs[re.id].duration,gain:re.g&&re.g.gain.value});var Yt=n=>document.getElementById(n),Kt=n=>(n<0?"\u2212":"")+Math.abs(Math.round(n)).toLocaleString("de-DE")+" \u20AC",fi=n=>Math.round(n)+" %",Ui=new Map,Cn=(n,t)=>{Ui.get(n)!==t&&(Ui.set(n,t),Yt(n).textContent=t)},di=(n,t)=>Ui.get(n)!==t?(Ui.set(n,t),Yt(n).innerHTML=t,!0):!1,aa={workshop:"wrench",bikes:"bike",konoba:"fork",bakery:"bread",boats:"boat",apartments:"bed"},Oc=n=>`<div class="meter"><i class="${n<40?"low":n<70?"mid":""}" style="width:${Math.max(2,n)}%"></i></div>`,ye=(n,t,e="")=>`<div class="kv"><span>${n}</span><b class="${e}">${t}</b></div>`,r0=(n,t)=>`<span class="dial">${t?Ye(e0[n]):`<svg class="i" viewBox="0 0 24 24" style="transform:rotate(${Ni[n].deg+180}deg)"><path d="M12 2.5l5 17-5-3.500-5 3.500z" fill="currentColor" stroke="none"/></svg>`}</span>`,po=n=>`${n%10+1}. ${fr[Math.floor(n/10)%12]}`;function a0(n){let t=null,e={food:0,parts:0,mode:"ferry"},i=!1,s=!1,r=()=>n.sim;di("h-star",Ye("star")),di("h-shield",Ye("shield")),di("h-menu",Ye("menu")),di("l-e",Ye("spark")),di("l-w",Ye("heart"));let a={work:["hands","Delo"],me:["me","Ti"],village:["home","Vas"],supplies:["crate","Zaloge"],storm:["wind","Nevihta"],ledger:["book","Denar"]},o="";function l(){let h=r().owner,v=h?"o":"w";if(o===v)return;o=v;let M=h?["work","village","supplies","storm","ledger"]:["work","me","village","ledger"];for(let I of[...Ui.keys()])I.startsWith("d-")&&Ui.delete(I);Yt("dock").style.gridTemplateColumns=`repeat(${M.length},1fr)`,Yt("dock").innerHTML=M.map(I=>`<button data-open="${I}">${Ye(a[I][0])}<span>${a[I][1]}</span><small id="d-${I}"></small><i class="dot" id="dot-${I}" hidden></i></button>`).join(""),document.body.classList.toggle("owner",h)}Yt("speed").innerHTML=`<button data-act="look" aria-label="Look out to sea">${Ye("horizon")}</button>`+[[0,Ye("pause")],[1,"1\xD7"],[2,"2\xD7"],[4,"4\xD7"]].map(([h,v])=>`<button data-speed="${h}" aria-label="${h?h+" times speed":"Pause"}">${v}</button>`).join("");let c=(h,v="")=>`<div class="sh"><h2>${h}${v?`<small>${v}</small>`:""}</h2><button class="ib" data-close aria-label="Zapri">${Ye("close")}</button></div>`,f=(h,v,M=!0,I="")=>`<button class="btn ${M?I:"off"}" data-act="${v}">${h}</button>`;function d(h,v){let M=r(),I=M.cond(h),W=M.s.jobs.findIndex(mt=>mt.t===h),X=M.jobSpec(h),B=h==="fleet"?"Servis":"Popravi",V=W>=0?M.s.jobs[W]:null,ot=V?W===0?`V delu, ${fi((1-V.left/V.h)*100)}`:`\u010Caka, ${W+1}. na vrsti`:I>98?"V odli\u010Dnem stanju":`Deli: ${X.parts}${X.cash?`, ${Kt(X.cash)}`:""}, pribli\u017Eno ${Math.max(1,Math.round(X.hours/Ke.workshop.speed[Math.max(0,M.lvl("workshop")-1)]))} h`;return`<div class="line"><div><b>${Uu[h]} <span style="font-weight:500;color:var(--mute)">${fi(I)}</span></b>${Oc(I)}<small>${v&&!V?v+" ":""}${ot}</small></div>${V||I>98?"":f(B,"repair:"+h,M.s.parts>=X.parts&&M.s.cash>=X.cash,"sm").replace("btn off","btn off sm")}</div>`}function u(h){let v=r(),M=v.lvl(h),I=Ke[h],W=v.upgradeCost(h);if(!W)return'<div class="sec"><h3>Najvi\u0161ja stopnja</h3><p>Tu ni ve\u010D kaj graditi.</p></div>';let X=(mt,ft,R)=>`<div>${mt}<b>${ft} <em>\u203A ${R}</em></b></div>`,B=M-1,V=X("Stro\u0161ki na dan",Kt(I.upkeep[B]),Kt(I.upkeep[M])),ot=h==="bikes"?X("Kolesa",I.fleet[B],I.fleet[M])+X("Cena",Kt(I.rate[B]),Kt(I.rate[M]))+V:h==="konoba"?X("Sede\u017Ei",I.seats[B],I.seats[M])+X("Na gosta",Kt(I.spend[B]),Kt(I.spend[M]))+V+X("Shramba",v.foodCap(),v.foodCap()+60):X("Hitrost popravil",I.speed[B]+"\xD7",I.speed[M]+"\xD7")+X("Prihranek delov",fi(I.partsOff[B]*100),fi(I.partsOff[M]*100))+V+X("Skladi\u0161\u010De delov",v.partsCap(),v.partsCap()+15);return`<div class="sec"><h3>Nadgradnja na stopnjo ${M+1}</h3><div class="up">${ot}</div>${f(`Nadgradi <small>${Kt(W)}</small>`,"upgrade:"+h,v.s.cash>=W)}</div>`}let p=h=>{let v=r(),M=v.s.biz[h].price;return`<div class="sec"><h3>Cene</h3><div class="seg">${["Nizke","Po\u0161tene","Visoke"].map((I,W)=>{let X=v.s.biz[h].price;v.s.biz[h].price=W;let B=v.ticket(h);return v.s.biz[h].price=X,`<button class="${W===M?"on":""}" data-act="price:${h}:${W}">${I}<small>${Kt(B)}</small></button>`}).join("")}</div><p style="margin:9px 0 0;font-size:14px">${["Ve\u010D gostov in bolj\u0161e ocene, manj od vsakega.","Zlata sredina.","Ve\u010D od vsakega gosta. Najbolje pri visoki oceni."][M]}</p></div>`},x=h=>{let v=r().s.me.xp[h],M=r().skill(h);return M>=5?100:(v-ho[M-1])/(ho[M]-ho[M-1])*100},w=h=>`${String(Math.floor(h%24)).padStart(2,"0")}:${h%1?"30":"00"}`;function g(h){let v=r(),M=De[h],I=v.s.me,W=I.job===h,X=v.shut(h),B=v.skill(h),V=Math.round(v.tipsOf(h)*.6),ot=v.shutFor(h)==="season";return`<div class="job ${W?"on":""}"><div class="line" style="padding:0"><div><b>${M.name}</b><small>${M.place}, ${w(M.from)} do ${w(M.to)}</small></div>${ot?`<small style="text-align:right">${X}</small>`:f(W?"Pusti":I.job?"Zamenjaj":"Sprejmi","job:"+h,!0,W?"alt sm":"sm")}</div>${ot?"":`<p>${M.text}</p>`}<div class="up" style="margin:0"><div>Pla\u010Da na dan<b>${Kt(v.wage(h))}${M.tip?` <em>+ ${ot?"napitnina":"~"+Kt(V)}</em>`:""}</b></div><div>Utrudi<b>\u2212${Math.round(M.e*v.heat())}</b></div></div><div class="kv" style="padding-bottom:0"><span>${cr[B-1]}</span><b>${B<5?`Stopnja ${B} od 5`:"Najvi\u0161ja stopnja"}</b></div><div class="meter"><i style="width:${Math.max(2,x(h))}%"></i></div></div>`}let m=h=>{let v=r(),M=v.canBuy(h);return`<div class="sec"><h3>${M?"Lahko je tvoje":"Novincu ne prodajo"}</h3>${v.terms(h).map(([I,W])=>`<div class="term ${W?"ok":""}">${Ye(W?"check":"lock")}<span>${I}</span></div>`).join("")}<div style="height:10px"></div>${f(`Kupi <small>${Kt(sa[h].price)}</small>`,"buy:"+h,M)}</div>`},b={konoba:"Kamnita gostilna na rivi. Riba z \u017Eara, mize ob vodi, avgusta pa do enajstih ni prostega stola.",bikes:"Kolesa za pot do jezer in gozdne steze. Gne\u010Da od zajtrka do son\u010Dnega zahoda.",workshop:"\u010Colni, polkna, okvirji koles: tu popravijo vse, kar polomita morje in veter."},E=h=>{let v=r(),M=Object.keys(De).filter(I=>De[I].at===h);return c(Ke[h].name,"V lasti doma\u010De dru\u017Eine")+`<p>${b[h]}</p>${M.length?`<div class="sec">${M.map(g).join("")}</div>`:""}${m(h)}`},_={work(){let h=r(),v=h.s.me,M=De[v.job],I=h.s.today,W=v.sick?`V postelji z vro\u010Dino, \u0161e dni: ${v.sick}`:M?I.worked?"Za danes opravljeno":v.off?"Prost dan":h.shut(v.job)||(h.onShift?"Izmena te\u010De":`Danes od ${w(M.from)}`):"Slu\u017Ebe \u0161e ni",X=h.summer?["waiter","cook","bikes","shop"]:["shop","waiter","cook","bikes"];return c("Delo",W)+(M&&!M.winter&&h.working&&h.hour<M.to-1.5&&h.hour>=M.from-.4?f("Delam to izmeno","shift")+'<div style="height:12px"></div>':"")+`<div class="sec">${X.map(g).join("")}</div>`+(M&&!M.winter?`<div class="sec"><button class="line hitrow" data-act="opt:ask"><div><b>Vpra\u0161aj pred vsako izmeno</b><small>Ura po\u010Daka nekaj sekund, da se odlo\u010Di\u0161. Pri 4\xD7 dnevi te\u010Dejo brez vpra\u0161anja.</small></div><span class="sw ${n.opts.ask?"on":""}"></span></button></div>`:"")},me(){let h=r(),v=h.s.me,M=h.s.today,I=De[v.job],W=v.energy,X=v.will;return c(v.name||"Ti",I?`${I.name}, ${cr[h.skill(v.job)-1].toLowerCase()}`:"I\u0161\u010De delo")+`<div class="sec"><div class="kv" style="padding-bottom:0"><span style="color:var(--txt)">Energija</span><b>${fi(W)}</b></div>${Oc(W)}<p style="font-size:14px">${v.sick?"Vro\u010Dina te dr\u017Ei v postelji.":W<34?"Mo\u010Di zmanjkuje. \u010Ce se ne ustavi\u0161, zboli\u0161.":W<60?"Utrujenost. Avgusta vro\u010Dina vzame \u0161e ve\u010D.":"Spo\u010Dito telo, hitre noge."}</p><div class="kv" style="padding-bottom:0"><span style="color:var(--txt)">Volja</span><b>${fi(X)}</b></div>${Oc(X)}<p style="font-size:14px;margin-bottom:0">${X<25?"Ni\u010D se ne zdi vredno. Zaslu\u017Eek je petino ni\u017Eji.":X<50?h.summer?"Delo, spanje, delo. Prost dan bi pomagal.":"Sivi dnevi, veter in ti\u0161ina. Obi\u0161\u010Di prijatelje.":"\u017Divljenje ob morju je lepo."}</p></div>
      <div class="sec">${I&&!M.worked&&!v.sick?f(v.off?"Danes vseeno delam":"Danes imam prosto","dayoff",!0,"alt")+'<div style="height:6px"></div>':""}<button class="line hitrow" data-act="tog:rest"><div><b>Po\u010Ditek ob iz\u010Drpanosti</b><small>Prost dan pride sam, ko energija pade pod 38 %.</small></div><span class="sw ${v.rest?"on":""}"></span></button><button class="line hitrow" data-act="tog:friends"><div><b>Prijatelji, ko pade volja</b><small>10 \u20AC za ve\u010Der zunaj, ko volja pade pod 45 %.</small></div><span class="sw ${v.friends?"on":""}"></span></button></div>
      <div class="sec">${ye("Soba in hrana na dan","\u2212"+Kt(h.living()))}${ye("Opravljene izmene",v.shifts)}${ye("Od tega odigrane",v.played)}${v.best?ye("Najbolj\u0161i dan",Kt(v.best)):""}</div>`},village(){let h=r(),v=M=>{let I=h.owned(M),W=Ke[M].name;return`<button class="line hitrow" data-open="${M}">${Ye(aa[M])}<div><b>${W}</b><small>${I?`Tvoje, stopnja ${h.lvl(M)}`:h.canBuy(M)?`Lahko kupi\u0161 za ${Kt(sa[M].price)}`:`Doma\u010Da dru\u017Eina. ${Kt(sa[M].price)}`}</small></div>${I?'<b class="tag">Tvoje</b>':Ye("eye")}</button>`};return c("Vas",`${po(h.s.day)}, ${h.year}. leto`)+`<div class="line"><div class="stars">${[1,2,3,4,5].map(M=>Ye("star",h.s.rep>=M-.25?"f":"")).join("")}</div><button class="btn alt sm" data-open="rep">Mnenja gostov</button></div><div class="sec">${Kn.map(v).join("")}</div><div class="sec">${Object.keys(Bs).map(M=>`<button class="line hitrow" data-open="${M}">${Ye(aa[M])}<div><b>${Bs[M].name}</b><small>Odpre se v poznej\u0161i razli\u010Dici</small></div>${Ye("lock")}</button>`).join("")}</div>`},bikes(){if(!r().owned("bikes"))return E("bikes");let h=r(),v=h.s.biz.bikes,M=h.s.today,I=h.usableBikes();return c(Ke.bikes.name,`Stopnja ${v.lvl}, kolesa: ${Ke.bikes.fleet[v.lvl-1]}`)+`<div class="sec">${h.s.prep.bikes?ye("Danes","Pospravljeno pred nevihto"):ye("Danes oddano",`${M.bikes} od ${I}`)}${ye("Zaslu\u017Eek danes",Kt(M.in.bikes||0))}${ye("Stro\u0161ki na dan",Kt(h.upkeepOf("bikes")))}</div><div class="sec">${d("fleet","Obrabljena kolesa ostanejo v stojalu.")}${d("bikes")}</div>${p("bikes")}${u("bikes")}`},konoba(){let h=r(),v=h.s.biz.konoba,M=h.s.today;return v.lvl?c(Ke.konoba.name,`Stopnja ${v.lvl}, odprti sede\u017Ei: ${h.seats()}`)+`<div class="sec">${ye("Gostje danes",`${M.guests} od ${Math.floor(h.seats()*1.5)}`)}${ye("Zaslu\u017Eek danes",Kt(M.in.konoba||0))}${ye("Hrana na zalogi",`${h.s.food} od ${h.foodCap()}`,h.s.food<20?"neg":"")}${ye("Stro\u0161ki na dan",Kt(h.upkeepOf("konoba")))}${h.s.food<25?f("Naro\u010Di hrano","open:supplies",!0,"alt"):""}</div><div class="sec">${d("konoba")}</div>${p("konoba")}${u("konoba")}`:E("konoba")},workshop(){let h=r(),v=h.s,M=h.owned("workshop");return!M&&!h.owner?E("workshop"):c(Ke.workshop.name,`${M?`Stopnja ${h.lvl("workshop")}`:"Delajo zate"}, ${v.jobs.length?"na seznamu: "+v.jobs.length:"ekipa je prosta"}`)+`<div class="sec">${ye("Rezervni deli",`${v.parts} od ${h.partsCap()}`,v.parts<5?"neg":"")}${v.parts<8?f("Naro\u010Di dele","open:supplies",!0,"alt"):""}</div><div class="sec">${["fleet","riva","workshop","bikes","konoba"].filter(I=>I==="riva"||h.owned(I==="fleet"?"bikes":I)).map(I=>d(I)).join("")}</div>
      <div class="sec"><button class="line hitrow" data-act="hand"><div><b>Pomo\u010Dnik</b><small>${Kt(Nc)} na dan. Vsako jutro sam za\u010Dne popravila in te nadome\u0161\u010Da, ko te ni.</small></div><span class="sw ${v.hand?"on":""}"></span></button></div>${M?u("workshop"):m("workshop")}`},supplies(){let h=r(),v=h.s,M=e,I=h.orderCost(M.mode,M.food,M.parts),W=M.food+M.parts>0,X=h.ferryEta(),B=h.forecast(),V=B[X],ot=V.k==="bura"||V.k==="storm",mt={food:h.foodCap()-v.food-h.incoming("food"),parts:h.partsCap()-v.parts-h.incoming("parts")},ft=(lt,dt,Pt,U)=>`<div class="line">${Ye(Pt)}<div><b>${dt}</b><small>Na zalogi ${v[lt]} od ${lt==="food"?h.foodCap():h.partsCap()}${h.incoming(lt)?`, na poti ${h.incoming(lt)}`:""}. ${Kt(zs[lt][M.mode])} na kos</small></div><div class="step" style="flex:none"><button data-act="cart:${lt}:${-U}" aria-label="Manj">\u2212</button><b>${M[lt]}</b><button data-act="cart:${lt}:${U}" aria-label="Ve\u010D">+</button></div></div>`;M.food=Math.max(0,Math.min(M.food,mt.food)),M.parts=Math.max(0,Math.min(M.parts,mt.parts));let R=M.mode==="ferry"?ot?`<p style="color:#ffc6b3">Za dan dostave je napovedano: ${Ni[V.k].name.toLowerCase()}${V.sure<100?` (${V.sure} %)`:""}. \u010Ce trajekt odpade, dobi\u0161 denar nazaj, blaga pa ne bo.</p>`:`<p>Prispe ${X===1?"jutri":"\u010Dez 2 dni"} ob 10:00. ${V.k==="jugo"?"Jugo ga lahko zadr\u017Ei za en dan.":"Ob burji trajekt ne vozi."}</p>`:`<p>${h.wild?"Danes ni trajekta, kombi ne more z otoka.":`Ni\u017Eje cene in zaloga takoj. En dan te ni: vse dela s ${v.hand?85:50} %.`}</p>`;return c("Zaloge","Vse sem pride \u010Dez morje")+`<div class="seg"><button class="${M.mode==="ferry"?"on":""}" data-act="mode:ferry">S trajektom<small>dostava ${Kt(zs.ferryFee)}</small></button><button class="${M.mode==="van"?"on":""}" data-act="mode:van">S kombijem<small>vo\u017Enja ${Kt(zs.vanTrip)}</small></button></div><div style="padding:8px 0">${ft("food","Hrana","fork",10)}${ft("parts","Rezervni deli","gear",4)}</div>${R}${f(W?`${M.mode==="ferry"?"Naro\u010Di":"Po\u0161lji kombi"} <small>${Kt(I)}</small>`:"Izberi hrano ali dele","order",W&&v.cash>=I&&!(M.mode==="van"&&(h.wild||v.van>0)))}${v.orders.length?`<div class="sec" style="margin-top:14px"><h3>Na poti</h3>${v.orders.map(lt=>ye([lt.food&&"hrana "+lt.food,lt.parts&&"deli "+lt.parts].filter(Boolean).join(", "),po(lt.day)+(lt.late?", zamuja":""))).join("")}</div>`:""}`},storm(){let h=r(),v=h.s,M=h.forecast(),I=h.prepIds(),W=I.every(V=>v.prep[V]),X=I.filter(V=>!v.prep[V]).reduce((V,ot)=>V+ur[ot].cost,0),B=M[1].k==="bura"||M[1].k==="storm";return c("Pred nevihto",`Stanje zaliva ${fi(h.integrity())}`)+`<div class="days">${M.map((V,ot)=>`<div class="w-${V.k}">${r0(V.k)}<b>${Ni[V.k].name}</b><small>${["Danes","Jutri",V.sure+" % verjetno"][ot]}</small><small>${Ni[V.k].kts} kn ${Ni[V.k].from}</small></div>`).join("")}</div><p style="margin:12px 0 4px">${Ni[B?M[1].k:M[0].k].text}</p>
      <div class="sec">${I.map(V=>`<button class="line hitrow" data-act="prep:${V}"><div><b>${ur[V].name}</b><small>${Kt(ur[V].cost)}. ${ur[V].text}</small></div><span class="sw ${v.prep[V]?"on":""}"></span></button>`).join("")}<p style="font-size:14px;margin:6px 0 12px">\u0160koda se za\u010Dne ob 9:00. Prvo mirno jutro ekipa vse spet odpre.</p>
      ${W?f("Vse je zavarovano","none",!1):(()=>{let V=ft=>f(`Zavaruj vse takoj <small>${Kt(X)}</small>`,"prepall",!0,ft),ot=ft=>f(v.plan?"Na\u010Drtovano za 23:00. Tapni za preklic":`Zavaruj danes ob 23:00 <small>${Kt(X)}</small>`,"plan",!0,ft),mt='<div style="height:8px"></div>';return h.wild?V("")+mt+ot("alt"):ot("")+mt+V("alt")})()}</div><div class="sec">${d("riva","Po\u0161kodovana riva odganja goste.")}</div>`},ledger(){let h=r(),v=h.s,M=v.today,I={bikes:"Najem koles",konoba:"Konoba",goals:"Nagrade",refund:"Vra\u010Dila",loan:"Posojilo",invest:"Nalo\u017Ebe",repairs:"Popravila",supplies:"Zaloge",storm:"Priprava na nevihto",upkeep:"Stro\u0161ki",wages:"Pla\u010De",work:"Tvoja pla\u010Da",tips:"Napitnina",living:"Soba in hrana",friends:"Ve\u010Der zunaj",doctor:"Zdravnik",home:"Nepri\u010Dakovano"},W=Object.entries(M.in).map(([B,V])=>ye(I[B],"+"+Kt(V))).join("")+Object.entries(M.out).map(([B,V])=>ye(I[B],"\u2212"+Kt(V),"neg")).join(""),X=h.summer?ye("Dni do zime",h.daysToWinter())+ye(h.owner?"Zimski stro\u0161ki, 60 dni":"\u017Divljenje \u010Dez zimo, 60 dni",Kt(h.owner?(h.upkeep()-hr.summer)*.76*60+hr.winter*60:hr.winter*60)):ye("Dni do 1. maja",h.daysToSummer())+ye("Denar zado\u0161\u010Da za",v.cash>0?Math.floor(v.cash/h.upkeep())+" dni":"V minusu",v.cash/h.upkeep()<h.daysToSummer()?"neg":"");return c("Denar",`${po(v.day)}, ${h.year}. leto`)+`<div class="sec">${ye("Na ra\u010Dunu",Kt(v.cash),v.cash<0?"neg":"")}${ye("Opolno\u010Di pla\u010Da\u0161","\u2212"+Kt(h.upkeep()))}${X}${v.loan?ye("Posojilo, \u0161e dni",v.loan):""}</div><div class="sec"><h3>Danes</h3>${W||"<p>\u0160e ni prometa.</p>"}</div>${v.months.length?`<div class="sec"><h3>Po mesecih</h3>${T(v.months.slice(-12))}</div>`:""}${!v.loanUsed&&v.cash<(h.owner?600:60)?`<div class="sec"><h3>${h.owner?"Posojilo banke":"Posojilo prijateljev"}</h3><p>${h.owner?"3.000 \u20AC zdaj, 50 \u20AC":"600 \u20AC zdaj, 9 \u20AC"} na dan, 80 dni. Samo enkrat.</p>${f("Vzemi posojilo","loan",!0,"alt")}</div>`:""}<div class="sec log"><h3>Dnevnik</h3>${v.log.slice(0,14).map(B=>`<div class="${B.tone}"><span>${B.d%10+1}. ${fr[Math.floor(B.d/10)%12].slice(0,3)}</span>${B.text}</div>`).join("")||"<p>Zaenkrat mirno.</p>"}</div>`},rep(){let h=r(),v=h.s.rep;return c("Ugled","Ve\u010D zvezdic, ve\u010D gostov")+`<div class="line"><div class="stars">${[1,2,3,4,5].map(M=>Ye("star",v>=M-.25?"f":"")).join("")}</div><b style="font-size:22px">${v.toFixed(1).replace(".",",")}</b></div><div class="sec">${h.repParts().map(([M,I])=>`<div class="kv" style="padding-bottom:0"><span style="color:var(--txt)">${M}</span><b>${fi(I*100)}</b></div>${Oc(I*100)}`).join("")}${h.s.today.lost?`<p>Danes zavrnjeni gostje: ${h.s.today.lost}.</p>`:""}</div>`},goal(){let h=r().goal();return h?c(h.t,h.reward?`Nagrada ${Kt(h.reward)}`:"")+`<p>${h.d}</p>${f({work:"Poglej slu\u017Ebe",me:"Poglej, kako si",village:"Odpri vas",supplies:"Odpri zaloge",bikes:"Odpri izposojo koles",storm:"Odpri pripravo na nevihto",konoba:"Pojdi v konobo",workshop:"Odpri delavnico",rep:"Kaj mislijo gostje",ledger:"Odpri denar"}[h.open],"open:"+h.open)}`:c("Vsi cilji dose\u017Eeni","Zaliv je tvoj")+"<p>Ve\u010D vasi se odpre v naslednji razli\u010Dici.</p>"},menu(){let h=n.opts;return c("Meni",`SeaPalace ${n.version}`)+`<div class="sec"><button class="line hitrow" data-act="opt:sound"><div><b>Zvok</b><small>Morje, veter in vreme</small></div><span class="sw ${h.sound?"on":""}"></span></button><button class="line hitrow" data-act="opt:music"><div><b>Glasba</b><small>Tapni skladbo, da se zaigra</small></div><span class="sw ${h.music?"on":""}"></span></button><div class="seg" style="margin:2px 0 8px">${Object.entries(zu).map(([v,M])=>`<button class="${h.song===v&&h.music?"on":""}" data-act="song:${v}">${M}</button>`).join("")}</div><button class="line hitrow" data-act="opt:hold"><div><b>Premor ob odprtem oknu</b><small>Na\u010Drtuj v miru. Izklopi za te\u017Ejo igro.</small></div><span class="sw ${h.hold?"on":""}"></span></button></div>
      <div class="sec"><h3>Grafika</h3><div class="seg">${["low","medium","high"].map(v=>`<button class="${h.q===v?"on":""}" data-act="q:${v}">${{low:"Nizka",medium:"Srednja",high:"Visoka"}[v]}</button>`).join("")}</div><p style="margin:9px 0 0;font-size:14px">Lo\u010Dljivost se prilagaja sama, da slika te\u010De gladko. Sprememba znova nalo\u017Ei igro, napredek ostane shranjen.</p><div style="height:10px"></div>${f("Test hitrosti <small>35 sekund</small>","bench",!0,"alt")}</div>
      <div class="sec"><h3>Jezik</h3><div class="seg">${[["en","English"],["sl","Sloven\u0161\u010Dina"]].map(([v,M])=>`<button class="${n.lang===v?"on":""}" data-act="lang:${v}">${M}</button>`).join("")}</div></div>
      <div class="sec"><h3>Kako deluje zaliv</h3><p>Za\u010Dne\u0161 s svojimi rokami. Od maja do oktobra je delo vsak dan: sprejmi slu\u017Ebo, oddelaj izmene, pazi na energijo in var\u010Duj. Od novembra do aprila je zaliv prazen in pomo\u010D potrebuje samo trgovina. Po dveh celih poletjih lahko z znanjem in prihranki kupi\u0161 posel in ga vodi\u0161 skozi nevihte in zime.</p></div>
      <div class="sec"><a class="rx" href="https://raxdev-apps.github.io/" target="_blank" rel="noopener"><strong>RX</strong><span><b>Ve\u010D od RAXDEV</b><br>Igre, aplikacije in orodja</span></a></div>${f("Za\u010Dni znova","restart",!0,"alt")}<p style="font-size:13px;margin:14px 0 0;color:var(--mute)">Podatki zemljevida \xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" style="color:inherit">OpenStreetMap contributors</a>. Vi\u0161ine: <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noopener" style="color:inherit">Terrain Tiles</a>. Materiali kamna in streh: <a href="https://polyhaven.com" target="_blank" rel="noopener" style="color:inherit">Poly Haven</a>.</p>`}};for(let h of Object.keys(Bs))_[h]=()=>c(Bs[h].name,"Zaenkrat zaprto")+`<p>${Bs[h].text}</p><p>Odpre se v naslednji razli\u010Dici vasi.</p>`;function T(h){let v=Math.max(1,...h.map(M=>Math.max(M.i,M.e)));return`<div class="bars">${h.map(M=>`<div title="${fr[M.k%12]}: prihodki ${Kt(M.i)}, stro\u0161ki ${Kt(M.e)}"><i style="height:${M.i/v*100}%"></i><i style="height:${M.e/v*100}%"></i></div>`).join("")}</div><div class="xl">${h.map(M=>`<span>${fr[M.k%12].slice(0,h.length>7?1:3)}</span>`).join("")}</div><div class="key"><span>Prihodki</span><span>Stro\u0161ki</span></div>`}function S(h){if(!_[h])return;let v=t===h;t=h,h==="supplies"&&!v&&y(),Ui.delete("sheet-in"),di("sheet-in",_[h]()),Yt("sheet-in").scrollTop=0,Yt("sheet").classList.add("open"),Yt("sheet").setAttribute("aria-hidden","false"),document.querySelectorAll("#dock button").forEach(M=>M.classList.toggle("on",M.dataset.open===h)),n.onPanel(h)}function L(){t&&(t=null,Yt("sheet").classList.remove("open"),Yt("sheet").setAttribute("aria-hidden","true"),document.querySelectorAll("#dock .on").forEach(h=>h.classList.remove("on")),n.onPanel(null))}function y(){let h=r(),v=h.s;e.mode="ferry";let M=h.owned("konoba")?Math.min(h.foodCap()-v.food-h.incoming("food"),Math.ceil(Math.min(h.demand("konoba","sunny"),Ke.konoba.seats[h.lvl("konoba")-1]*1.5)*2.5)-v.food-h.incoming("food")):0;for(e.food=Math.max(0,Math.round(M/10)*10),e.parts=Math.max(0,Math.min(h.partsCap()-v.parts-h.incoming("parts"),12-v.parts-h.incoming("parts"))),e.parts=Math.ceil(e.parts/4)*4;h.orderCost("ferry",e.food,e.parts)>v.cash&&e.food+e.parts>0;)e.food>=10?e.food-=10:(e.food=0,e.parts=Math.max(0,e.parts-4))}function A(){if(!t)return;if(i){s=!0;return}let h=Yt("sheet-in").scrollTop;di("sheet-in",_[t]())&&(Yt("sheet-in").scrollTop=h)}function P(h){let v=r(),[M,I,W]=h.split(":"),X={ok:!0};if(M==="open")return S(I);if(M==="job")X=v.takeJob(I);else if(M==="winterjob")X=v.takeJob("shop"),k();else if(M==="dayoff")X=v.dayOff();else if(M==="tog")X=v.toggle(I);else if(M==="song"){n.setOpt("song",I),Ne.tap();return}else if(M==="lang"){I!==n.lang&&n.setOpt("lang",I);return}else if(M==="shift"){n.startShift();return}else if(M==="skip"){n.ask=0,Ne.tap(),J();return}else if(M==="endshift"){n.endShift(!0);return}else if(M==="spot"){n.shift&&!n.shift.tap(+I)&&Ne.no();return}else if(M==="unwho"){Ne.tap(),n.leave();return}else if(M==="pick"){ee(I);return}else if(M==="choose"){let B=(Yt("p-name").value||"").trim().slice(0,14)||Ht[n.pick];Yt("pick").hidden=!0,Ne.build(),n.choose(n.pick,B);return}if(M==="cart"){let B=I==="food"?v.foodCap()-v.s.food-v.incoming("food"):v.partsCap()-v.s.parts-v.incoming("parts"),V=e[I];e[I]=Math.max(0,Math.min(B,e[I]+ +W)),V===e[I]&&+W>0?X={ok:!1,msg:"Skladi\u0161\u010De je polno."}:Ne.tap()}else if(M==="mode")e.mode=I,Ne.tap();else if(M==="order")X=v.order(e.mode,e.food,e.parts),X.ok&&(e.food=e.parts=0);else if(M==="repair")X=v.repair(I);else if(M==="upgrade")X=v.upgrade(I);else if(M==="buy")X=v.buy(I);else if(M==="price")X=v.setPrice(I,+W);else if(M==="prep")X=v.prepare(I,!v.s.prep[I]);else if(M==="prepall")X=v.prepareAll();else if(M==="plan")X=v.planNight();else if(M==="hand")X=v.toggleHand();else if(M==="bench"){n.startBench();return}else if(M==="copybench"){let B=Yt("bench-t");(navigator.clipboard?navigator.clipboard.writeText(B.textContent):Promise.reject()).then(()=>O("Rezultat kopiran"),()=>{let V=getSelection(),ot=document.createRange();B.style.userSelect="text",B.style.webkitUserSelect="text",ot.selectNodeContents(B),V.removeAllRanges(),V.addRange(ot),O("Ozna\u010Di in kopiraj besedilo")});return}else if(M==="look"){L(),n.look(),Ne.tap();return}else if(M==="loan")X=v.takeLoan(),X.ok&&k();else if(M==="opt"||M==="q")n.setOpt(M==="q"?"q":I,M==="q"?I:!n.opts[I]),Ne.tap();else if(M==="restart"){G('<h2>Za\u010Dnem znova?</h2><p>Tvoj zaliv se izbri\u0161e in igra se za\u010Dne 1. maja. Tega ni mogo\u010De razveljaviti.</p><button class="btn" data-act="closemodal">Obdr\u017Ei moj zaliv</button><button class="btn alt" data-act="wipe">Izbri\u0161i in za\u010Dni znova</button>');return}else if(M==="closemodal")k();else if(M==="wipe"){k(),L(),n.newGame();return}else if(M==="play"){n.play(I==="new");return}X.msg&&O(X.msg,X.ok?"":"bad"),!X.ok&&X.msg&&Ne.no(),A(),J()}addEventListener("pointerdown",()=>{i=!0,n.unlock()},!0),addEventListener("click",()=>n.unlock(),!0);let D=()=>{i=!1,s&&(s=!1,setTimeout(A,60))};addEventListener("pointerup",D,!0),addEventListener("pointercancel",D,!0),document.addEventListener("click",h=>{let v=h.target.closest("[data-act],[data-open],[data-close],[data-speed]");v&&(v.dataset.act?P(v.dataset.act):"close"in v.dataset?(Ne.tap(),L()):v.dataset.speed?(Ne.tap(),n.setSpeed(+v.dataset.speed)):(Ne.tap(),t===v.dataset.open?L():S(v.dataset.open)))}),addEventListener("keydown",h=>{if(h.target.tagName==="INPUT"){h.key==="Enter"&&P("choose");return}h.key==="Escape"?L():h.key===" "&&h.target===document.body?(h.preventDefault(),n.setSpeed(n.speed?0:n.last||1)):"124".includes(h.key)&&n.mode==="play"&&h.key.length===1&&n.setSpeed(+h.key)});function O(h,v=""){let M=document.createElement("div");M.className="toast "+v,M.textContent=h;let I=Yt("toasts");for(;I.children.length>1;)I.firstChild.remove();I.append(M),setTimeout(()=>M.remove(),2900)}function G(h){Yt("modal").innerHTML=`<div class="card" role="dialog" aria-modal="true">${h}</div>`,Yt("modal").hidden=!1,n.onModal(!0)}function k(){Yt("modal").hidden||(Yt("modal").hidden=!0,n.onModal(!1))}function F(){let h=r(),v=h.owner,M=v?h.upkeep()*60:hr.winter*60,I=h.s.cash;G(`<h2>Zima je tu</h2><p>${v?"Zadnji gostje so od\u0161li. Do 1. maja zaliv \u017Eivi od prihrankov, ve\u010Dina neviht pride zdaj.":"Zadnji trajekt z gosti je odplul in z njim tvoja slu\u017Eba. Do 1. maja \u017Eivi\u0161 od prihrankov."}</p><div class="sec">${ye("Na ra\u010Dunu",Kt(I))}${ye(v?"Stro\u0161ki, 60 dni":"Soba in hrana, 60 dni","\u2212"+Kt(M))}${ye("Ostane",Kt(I-M),I<M?"neg":"")}</div><p>${v?I<M?"Denarja je premalo. Banka posodi enkrat.":"Uspelo bo, \u010De zaliv zavaruje\u0161 pred vsako burjo.":"Va\u0161ka trgovina potrebuje pomo\u010D \u0161tiri dni na teden. Pla\u010Da je nizka, a dela\u0161 na toplem in med ljudmi."}</p>${v?"":'<button class="btn" data-act="winterjob">Grem v trgovino</button>'}<button class="btn ${v?"":"alt"}" data-act="closemodal">${v?"V zimo":"Zdr\u017Eim s prihranki"}</button>`)}function Z(h){let v=r(),M=v.s.months.slice(-12),I=W=>M.reduce((X,B)=>X+B[W],0);G(`<h2>${h}. leto je za tabo</h2><p>Prvi maj. Prvi trajekt z gosti je \u017Ee na poti.</p>${T(M)}<div class="sec" style="margin-top:14px">${ye("Prihodki",Kt(I("i")))}${ye("Stro\u0161ki","\u2212"+Kt(I("e")))}${I("x")?ye("Vlo\u017Eeno v vas","\u2212"+Kt(I("x"))):""}${ye("Na ra\u010Dunu",Kt(v.s.cash))}${ye("Opravljene izmene",v.s.me.shifts)}${ye("Najbolj\u0161e znanje",cr[v.topSkill()-1])}${ye("Viharni dnevi do zdaj",v.s.stats.survived)}</div><button class="btn" data-act="closemodal">Za\u010Dni ${h+1}. leto</button>`)}function tt(h,v){let M=Math.min(...h.map(W=>W.fps)),I=M>=55?"Povsod gladko":M>=40?"Dobro, lahko \u0161e bolje":M>=28?"Igralno, a ne gladko":"Prepo\u010Dasi na tej napravi";G(`<h2>${I}</h2><p>Povpre\u010Dne sli\u010Dice na sekundo in najpo\u010Dasnej\u0161i odstotek.</p><div class="sec">${h.map(W=>ye(W.n,`${Math.round(W.fps)} <span style="color:var(--mute);font-weight:500">/ ${Math.round(W.low)}</span>`,W.fps<40?"neg":"")).join("")}</div><pre id="bench-t"></pre><button class="btn" data-act="copybench">Kopiraj rezultat</button><button class="btn alt" data-act="closemodal">Nazaj v zaliv</button>`),Yt("bench-t").textContent=[`SeaPalace ${n.version} speed test`,...h.map(W=>`${W.n}: ${Math.round(W.fps)} fps, low ${Math.round(W.low)}`),`Graphics: ${v.q}, ${v.fx}`,`Picture: ${v.size}, scale ${v.scale}`,`Load: ${v.calls[0]} calls, ${Math.round(v.calls[1]/1e3)}k triangles`,`GPU: ${v.gpu}`,`Device: ${v.device}`].join(`
`)}function ht(){let h=r();G(`<h2>${h.owner?"Banka je zaprla ra\u010Dun":"Sobe ne more\u0161 ve\u010D pla\u010Dati"}</h2><p>Dolg: ${Kt(-h.s.cash)}, ${po(h.s.day)}, ${h.year}. leto. ${h.owner?`Meja je ${Kt(-h.limit)}.`:"Gospodinja je prijazna, a ne tako zelo."}</p>${h.s.loanUsed?"":`<button class="btn" data-act="loan">${h.owner?"Vzemi posojilo 3.000 \u20AC in nadaljuj":"Sposodi si 600 \u20AC od prijateljev"}</button>`}<button class="btn ${h.s.loanUsed?"":"alt"}" data-act="wipe">Za\u010Dni znova 1. maja</button>`)}function J(){let h=r(),v=h.s,M=v.today,I=h.hour,W=R=>Object.values(R).reduce((lt,dt)=>lt+dt,0),X=W(M.in)-(M.in.loan||0)-W(M.out)+(M.out.invest||0);Cn("h-cash",Kt(v.cash)),Cn("h-net",X?(X>0?"+":"")+Kt(X):"danes"),Yt("h-net").classList.toggle("neg",X<0),Yt("h-cash").classList.toggle("neg",v.cash<0),l();let B=v.me;di("h-ava",ku(B.g)),Yt("h-ava").hidden=!B.g;for(let[R,lt]of[["b-e",B.energy],["b-w",B.will]]){let dt=Math.round(lt);Ui.get(R)!==dt&&(Ui.set(R,dt),Yt(R).style.transform=`scaleX(${Math.max(.03,dt/100)})`,Yt(R).className=dt<34?"low":dt<60?"mid":"")}Cn("h-rep",v.rep.toFixed(1).replace(".",","));let V=h.integrity();Cn("h-int",fi(V)),Yt("h-int").parentNode.classList.toggle("bad",V<60),Cn("h-date",po(v.day)),Cn("h-time",`${String(Math.floor(I%24)).padStart(2,"0")}:00`),Cn("h-season",h.summer?`do zime: ${h.daysToWinter()} dni`:`do poletja: ${h.daysToSummer()} dni`);let ot=h.forecast();di("fc",ot.map((R,lt)=>`<span class="w-${R.k}">${r0(R.k)}<span><small>${lt===0?Ni[R.k].kts+" vozlov":lt===1?"Jutri":R.sure+" %"}</small><b>${R.k==="storm"?"Nevihta":Ni[R.k].name}</b></span></span>`).join(""));let mt=h.goal();di("goal",mt?`${Ye("flag")}<span><b>${mt.t}</b><small>${mt.reward?`Nagrada ${Kt(mt.reward)}`:"Tapni za za\u010Detek"}</small></span>`:`${Ye("check")}<span><b>Vsi cilji dose\u017Eeni</b></span>`);let ft=De[B.job];Cn("d-work",B.sick?"Bolezen":ft?B.off?"Prosto":v.today.worked?"Kon\u010Dano":h.shut(B.job)?"Zaprto":h.onShift?"V izmeni":w(ft.from):"Ni slu\u017Ebe"),Cn("d-village",h.owner?`${Kn.filter(R=>h.owned(R)).length} tvoje`:`${h.year}. leto`),Cn("d-ledger",Kt(-h.upkeep())+"/dan"),Yt("dot-work").hidden=!(!B.job&&!B.sick&&(h.summer||v.day%120<110)),Yt("dot-village").hidden=!Kn.some(R=>h.canBuy(R))&&!(h.owner&&["riva",...Kn.filter(R=>h.owned(R))].some(R=>h.cond(R)<60&&!v.jobs.some(lt=>lt.t===R))),h.owner?(Cn("d-supplies",h.owned("konoba")?`${v.food} / ${v.parts}`:`deli ${v.parts}`),Cn("d-storm",h.prepIds().every(R=>v.prep[R])?"Varno":v.plan?"23:00":"Odprto"),Yt("dot-supplies").hidden=!(h.owned("konoba")&&v.food+h.incoming("food")<20||v.parts+h.incoming("parts")<3),Yt("dot-storm").hidden=!(!h.prepIds().every(R=>v.prep[R])&&!v.plan&&ot.slice(0,2).some(R=>R.k==="bura"||R.k==="storm"))):Cn("d-me",fi(B.energy)),et(ot)}function et(h){let v=r(),M=v.s,I=Yt("alert");if(n.ask>0&&!t){let ot=De[M.me.job];I.hidden=!1,I.className="glass ask",di("alert",`${Ye(aa[ot.at])}<p><b>Izmena se za\u010Denja</b>${ot.name}, ${ot.place}</p><button class="btn alt sm" data-act="skip">Obi\u010Dajno</button><button class="btn sm" data-act="shift">Delam</button><i class="cd"></i>`);return}if(I.className!=="glass"&&(I.className="glass"),!v.owner){I.hidden=!0;return}let W=v.prepIds().every(ot=>M.prep[ot])||M.plan,X=h[0].k==="bura"||h[0].k==="storm"?0:h[1].k==="bura"||h[1].k==="storm"?1:-1,B=X>=0&&!W&&!(X===0&&v.hour>20)&&!t,V=Yt("alert");V.hidden===B&&(V.hidden=!B),B&&(V.classList.toggle("storm",h[X].k==="storm"),di("alert",`${Ye("warn")}<p><b>${Ni[h[X].k].name} ${X?"jutri":"je tu"}</b>${X?"Zavaruj zaliv \u0161e nocoj.":"\u0160koda raste iz ure v uro."}</p>${X?'<button class="btn sm" data-act="plan">Zavaruj nocoj</button>':'<button class="btn sm" data-act="prepall">Zavaruj zdaj</button>'}`))}function nt(){let h=r();Yt("needle").style.left=((h.s.day%120+h.s.tick/40)/120*100).toFixed(2)+"%"}function Ct(h){document.querySelectorAll("#speed button").forEach(v=>v.classList.toggle("on",+v.dataset.speed===h))}let At={},Ft={x:0,y:0,on:!1};for(let h of Object.keys(aa)){let v=document.createElement("button");v.className="pin",v.dataset.open=h,v.setAttribute("aria-label",(Ke[h]||Bs[h]).name),Yt("pins").append(v),At[h]={el:v,k:""}}function qt(){let h=r(),v=h.s;for(let M in At){let I="",W=aa[M],X=0,B=De[v.me.job];if(Bs[M]){let ot=B&&B.at===M;I=ot?"mine":"locked",W=ot?aa[M]:"lock"}else h.owned(M)?((v.biz[M].cond<60||M==="bikes"&&h.cond("fleet")<45||M==="konoba"&&v.food<10)&&(I="need"),M==="workshop"&&v.jobs.length&&(X=Math.round((1-v.jobs[0].left/v.jobs[0].h)*12)/12||.04)):I=B&&B.at===M?"mine":h.canBuy(M)?"sale":"other";let V=I+W+X;At[M].k!==V&&(At[M].k=V,At[M].el.className="pin "+I,At[M].el.innerHTML=`<span>${Ye(W)}</span>${X?`<i><svg viewBox="0 0 42 42"><circle cx="21" cy="21" r="19.500" pathLength="100" stroke-dasharray="${X*100} 100"/></svg></i>`:""}`)}}function Xt(h){for(let v in At){let M=At[v];h.project(v,Ft),Ft.on!==M.on&&(M.on=Ft.on,M.el.style.display=Ft.on?"":"none"),Ft.on&&(M.el.style.transform=`translate3d(${Ft.x.toFixed(1)}px,${Ft.y.toFixed(1)}px,0)`)}}let it=Array.from({length:6},()=>{let h=document.createElement("div");return h.className="pop",Yt("fx").append(h),h}),ct=0,Rt={};function Ot(h,v){Rt[h]=(Rt[h]||0)+v}function St(h){for(let v in Rt){if(h.project(v,Ft),Ft.on){let M=it[ct++%it.length];M.innerHTML=`<b>+${Kt(Rt[v])}</b>`,M.style.opacity=1,M.style.transform=`translate3d(${Ft.x+14}px,${Ft.y-34}px,0)`,Ne.income()}delete Rt[v]}}let Ht={f:"Mara",m:"Luka"};function fe(){Yt("title").classList.add("gone"),setTimeout(()=>{Yt("title").hidden=!0},520);for(let v of["hud","low","dock","pins","alert"])Yt(v).hidden=!0;Zt();let h=Yt("pick");h.hidden=!1,h.innerHTML=`<div class="p-top"><h2>Kdo si?</h2><p>Konec aprila stopi\u0161 z zadnjega trajekta. V \u017Eepu ima\u0161 ${Kt(r().s.me.g||n.pickNew?280:r().s.cash)}.</p></div><div class="p-card glass"><div class="p-two">${["f","m"].map(v=>`<button data-act="pick:${v}" id="p-${v}">${ku(v)}<b>${v==="f"?"\u017Denska":"Mo\u0161ki"}</b></button>`).join("")}</div><label>Ime<input id="p-name" maxlength="14" autocomplete="off" autocapitalize="words" spellcheck="false" value="${Ht.f}"></label><button class="btn" data-act="choose">Za\u010Dni sezono</button></div>`,ee(n.pick,1)}function Zt(){t&&(t=null,Yt("sheet").classList.remove("open"),Yt("sheet").setAttribute("aria-hidden","true"),n.held=!1)}function ee(h,v){let M=Yt("p-name"),I=M.value&&M.value!==Ht.f&&M.value!==Ht.m;n.pick=h,I||(M.value=Ht[h]);for(let W of["f","m"])Yt("p-"+W).classList.toggle("on",W===h);v||Ne.tap()}let de=Array.from({length:8},(h,v)=>{let M=document.createElement("button");return M.className="spot",M.dataset.act="spot:"+v,M.style.display="none",Yt("fx").append(M),{el:M,k:""}}),Jt={waiter:"Tapni mizo: vzemi naro\u010Dilo, prinesi hrano, zara\u010Dunaj.",cook:"Tapni, da da\u0161 ribo na \u017Ear. Vzemi jo dol, ko se znak obarva zlato.",bikes:"Tapni gosta in mu izro\u010Di kolo. Ko se vrne, kolo preglej."};function he(h){let v=De[h.job];Ui.delete("shift"),Yt("shift").hidden=!1,Yt("shift").innerHTML=`<div class="row"><div style="flex:1"><b>${v.name}</b><small id="sh-t"></small></div><div class="sc"><b id="sh-n">0</b><small>gotovo</small></div><div class="sc"><b id="sh-l">0</b><small>od\u0161li</small></div>${v.tip?'<div class="sc"><b id="sh-m">\u20AC0</b><small>napitnina</small></div>':""}<button class="ib" data-act="endshift" aria-label="Kon\u010Daj izmeno">${Ye("close")}</button></div><div class="sbar"><i id="sh-b"></i></div>`;for(let M of["sh-t","sh-n","sh-l","sh-m","b-se"])Ui.delete(M);O(Jt[h.job])}function Ee(h,v){Cn("sh-n",String(v.served)),Cn("sh-l",String(v.lost)),Yt("sh-m")&&Cn("sh-m",Kt(v.tips)),Cn("sh-t",`${r().hour<10?"0":""}${Math.floor(r().hour%24)}:00, energija ${fi(v.energy)}${v.tired?", iz\u010Drpano":""}`),Yt("sh-b").style.transform=`scaleX(${(v.left/v.o.len).toFixed(3)})`;for(let M=0;M<8;M++){let I=v.spots[M],W=de[M],X=I&&v.step(I),B=X&&X.icon;B&&h.projectAt(I.p.x,(I.p.y||.5)+(v.job==="cook"?1.15:1.25),I.p.z,Ft);let V=!!(B&&Ft.on);if(W.v!==V&&(W.v=V,W.el.style.display=V?"":"none"),!V)continue;let ot=I.t/I.T,mt=v.queue.indexOf(M),ft="spot "+(X.tap?ot>.65?"hot":"ask":"wait")+(X.sharp?" gold":"")+(mt>=0?" q":""),R=Math.round((X.tap?1-ot:ot)*40)/40,lt=ft+X.icon+mt+R;W.k!==lt&&(W.c!==ft+X.icon+mt&&(W.c=ft+X.icon+mt,W.el.className=ft,W.el.innerHTML=`<span>${Ye(X.icon)}</span><i><svg viewBox="0 0 54 54"><circle cx="27" cy="27" r="24.500" pathLength="100"/></svg></i>${mt>=0?`<em>${mt+1}</em>`:""}`),W.el.querySelector("circle").setAttribute("stroke-dasharray",`${R*100} 100`),W.k=lt),W.el.style.transform=`translate3d(${Ft.x.toFixed(1)}px,${Ft.y.toFixed(1)}px,0)`,W.x=Ft.x,W.y=Ft.y}}function Fe(h,v,M=""){let I=de[h],W=it[ct++%it.length];W.innerHTML=`<b class="${M}">${v}</b>`,W.style.opacity=1,W.style.transform=`translate3d(${(I.x||0)-18}px,${(I.y||0)-46}px,0)`}function Me(h,v,M){Yt("shift").hidden=!0;for(let B of de)B.v=!1,B.el.style.display="none";for(let B of it)B.style.opacity=0;if(!M)return;let I=r(),W=v.quality,X=De[h.job];G(`<h2>${W>.85?"Kak\u0161na izmena":W>.6?"Dobro opravljeno":"Naporna izmena"}</h2><p>${W>.85?"\u0160ef ti nato\u010Di kozarec in mol\u010Di. To je pohvala.":W>.6?"Bole\u010De noge, po\u0161ten denar.":v.lost>v.served?"Preve\u010D gostov je od\u0161lo. Za\u010Dni pri tistih z najkraj\u0161im obro\u010Dem.":"Za tabo je."}</p><div class="sec">${ye("Pla\u010Da",Kt(M.wage))}${X.tip?ye("Napitnina","+"+Kt(M.tips)):""}${ye(h.job==="cook"?"Pripravljeni kro\u017Eniki":h.job==="bikes"?"Zaklju\u010Deni najemi":"Postre\u017Eene mize",v.served)}${v.lost?ye("Od\u0161li",v.lost,"neg"):""}${ye("Porabljena energija","\u2212"+Math.round(M.energy),I.s.me.energy<34?"neg":"")}${ye("Preostala energija",fi(I.s.me.energy),I.s.me.energy<34?"neg":"")}</div>${M.up?`<p><b>${X.name}: ${cr[M.up-1].toLowerCase()}.</b> Vi\u0161ja pla\u010Da in bolj potrpe\u017Eljivi gostje.</p>`:""}<button class="btn" data-act="closemodal">Domov</button>`),W>.6&&Ne.goal()}function Ce(h){let v=De[h.job];n.speed<4&&O(`${v.name}: ${Kt(h.wage)}${h.tips?` in ${Kt(h.tips)} napitnine`:""}`,"good")}let K=["Anna","Jonas","Claire","Marco","Sofie","Erik","Nina","Tom","Giulia","Peter","Emma","Lukas","Zo\xE9","Ivan","Katja","Hugo","Maja","Oliver","Lea","Matej"],Ve=["Dunaj","M\xFCnchen","Ljubljana","Lyon","Milano","Zagreb","Praga","Bergen","Gent","Leeds","Krakov","Gradec"],ce={waiter:["Toni","Natakar. Dvanajst miz, dve roki."],waiter2:["Petra","Natakarica. Vsako naro\u010Dilo zna na pamet."],cook:["Ante","Mojster \u017Eara. Trideset poletij ob ognju."],mech:["Iva","Mehani\u010Darka. Vsako kolo odpelje z dobrimi zavorami."],smith:["Stipe","Mojster. Popravi, kar polomi morje."],clerk:["Marija","Vodi va\u0161ko trgovino."],old:["Nono Frane","Gleda morje in vedno ve, kak\u0161no bo vreme."]};function N(h){let v=Yt("who");if(!h){v.hidden=!0;return}let M,I;if(ce[h])[M,I]=ce[h];else{let W=h[0],X=+h.slice(1)||0;M=K[(X*7+W.charCodeAt(0))%K.length];let B=Ve[(X*5+3)%Ve.length];I={w:`Na dopustu. Doma: ${B}`,s:`Lakota po dnevu na morju. Doma: ${B}`,b:`Do son\u010Dnega zahoda se ne premakne. Doma: ${B}`,r:`S kolesom do jezer. Doma: ${B}`,g:`Pravkar na kopnem. Doma: ${B}`}[W]||"Danes v zalivu"}v.innerHTML=`<div><b>${M}</b><small>${I}</small></div><button class="ib" data-act="unwho" aria-label="Nazaj v zaliv">${Ye("close")}</button>`,v.hidden=!1}return{pickScreen:fe,pickSet:ee,shiftStart:he,shiftFrame:Ee,shiftDone:Me,spotPop:Fe,paid:Ce,who:N,benchResult:tt,show:S,hide:L,refresh:A,hud:J,toast:O,modal:G,closeModal:k,winter:F,year:Z,over:ht,needle:nt,speed:Ct,pinState:qt,placePins:Xt,income:Ot,flushPops:St,get open(){return t},get modalOpen(){return!Yt("modal").hidden},title(h){Yt("title").classList.remove("boot"),Yt("t-act").innerHTML=h?`<button class="btn" data-act="play">Nadaljuj <small>${h}</small></button><button class="btn alt" data-act="restart">Nova igra</button>`:'<button class="btn" data-act="play:new">Odpri zaliv</button>'},enter(){Yt("title").classList.add("gone"),setTimeout(()=>{Yt("title").hidden=!0},520);for(let h of["hud","low","dock","pins"])Yt(h).hidden=!1},bar(h){Yt("t-bar").style.transform=`scaleX(${h})`}}}var sy="sl",u0="seapalace.save.v1",f0="seapalace.settings",d0=n=>{try{return JSON.parse(localStorage.getItem(n))}catch{return null}},p0=(n,t)=>{try{localStorage.setItem(n,JSON.stringify(t))}catch{}},pt={version:"0.6.0",lang:sy,music:s0,mode:"title",speed:1,last:1,held:!1,modal:!1,opts:Object.assign({sound:!0,music:!0,song:"theme",hold:!0,q:Jp()},d0(f0)||{}),bench:null,startBench:uy,sim:null,look:()=>be.lookOut(),unlock:i0,setSpeed:vo,setOpt:m0,newGame:my,play:Xu,pickNew:!0,choose:(...n)=>ay(...n),startShift:()=>oy(),endShift:n=>x0(n),leave:()=>{te.who(null),be.home()},shift:null,ask:0,onPanel:ry,onModal:py},be,te,mo=0,Bc=0,o0=0,l0=0,c0=0;function ju(){pt.sim.on((n,t)=>{n==="income"?te.income(t.id,t.v):n==="note"?t.tone!=="info"&&te.toast(t.text,t.tone==="good"?"good":t.tone==="bad"?"bad":""):n==="goal"?(Ne.goal(),te.toast(`${t.g.t}: opravljeno.${t.g.reward?` +${t.g.reward} \u20AC`:""}`,"good")):n==="warning"?(Ne.warn(),pt.speed>1&&vo(1)):n==="ferry"?Ne.horn():n==="repaired"?Ne.hammer():Ne[n]&&Ne[n](),n==="paid"&&(t.res||te.paid(t)),n==="winter"&&te.winter(),n==="year"&&te.year(t.year),n==="over"&&te.over(),(n==="newday"||n==="build")&&Qi()})}function Qi(){pt.mode==="play"&&p0(u0,pt.sim.s)}function vo(n){pt.speed=n,n&&(pt.last=n),te.speed(n)}function m0(n,t){if(pt.opts[n]=t,p0(f0,pt.opts),n==="sound"&&Ou(t),n==="music"&&Bu(t),n==="song"&&(Hu(t),pt.opts.music||m0("music",!0)),n==="lang"){try{localStorage.setItem("seapalace.lang",t)}catch{}Qi(),location.reload()}n==="q"&&(Qi(),location.reload()),te.refresh()}function ry(n){pt.held=!!n&&pt.opts.hold,n?(te.who(null),n==="me"&&be.life.P.find("me")>=0?be.followPerson("me"):be.focus(n,!0)):pt.mode==="play"&&!pt.shift&&be.home()}function g0(n){pt.mode="pick",pt.pickNew=n,pt.pick="f",te.pickScreen(),be.stageView()}function ay(n,t){pt.pickNew&&(pt.sim=new ra,ju());let e=pt.sim.s.me;e.g=n,e.name=t,Xu(!1),pt.pickNew&&te.toast(`Dobrodo\u0161lica v zalivu, ${t}`,"good")}function oy(){let n=pt.sim,t=n.s.me.job;if(!n.working||pt.shift||!be.life.PLACES[t]||!be.life.PLACES[t].spots.length)return;pt.ask=0,te.hide(),te.who(null),pt.speed||vo(1),n.live=!0;let e=De[t],i=0;for(;i<40&&Uc(i/40)<e.to;)i++;let s=pt.shift=new Lc(t,be.life.PLACES[t],{level:n.skill(t),energy:n.s.me.energy,heat:n.heat(),busy:.7+n.tipsOf(t)/De[t].tip*.4,tip:n.tipsOf(t)*.085});s.a=n.s.tick,s.b=Math.max(i,s.a+1),s.day=n.s.day,document.body.classList.add("onshift"),be.workView(t),te.shiftStart(s),Ne.build()}function x0(n){let t=pt.shift,e=pt.sim;if(!t)return;let i=t.result();n&&(i.quality*=Math.min(1,t.t/t.o.len)),pt.shift=null,e.live=!1,document.body.classList.remove("onshift");let s=e.finishWork(i);be.home(),te.shiftDone(t,i,s),Qi()}function ly(n){let t=pt.shift,e=pt.sim;t.update(n);let i=Math.min(t.b,t.a+(t.b-t.a)*t.t/t.o.len);for(;e.s.tick<i&&e.s.day===t.day&&e.s.tick<39;)e.tickOnce();for(let s of t.events.splice(0))s.k==="paid"?(Ne.coin(),te.spotPop(s.i,s.v?"+"+cy(s.v):"Gotovo")):s.k==="tap"?Ne.tap():s.k==="lost"||s.k==="mistake"?(Ne.no(),te.spotPop(s.i,s.k==="mistake"?"Padlo je na tla":t.job==="cook"?"Za\u017Egano":"Od\u0161li","bad")):s.k==="early"&&te.spotPop(s.i,"\u0160e ne","bad");t.over&&x0()}var cy=n=>(n%1?n.toFixed(2).replace(".",","):n)+" \u20AC",hy=n=>{let t=n.s.me,e=De[t.job];return e&&!e.winter&&n.working&&n.hour>=e.from-.4&&n.hour<e.to-1.5},Hc=[["Ves zaliv, opoldne",12,"sunny"],["Riva, popoldne",15.5,"sunny"],["Ulica od blizu",11,"sunny"],["Huda nevihta",14,"storm"],["Son\u010Dni zahod nad morjem",19.6,"sunny"]];function uy(){te.closeModal(),te.hide(),pt.bench={i:0,t:-.7,ms:[],out:[]},document.body.classList.add("bench")}function fy(n){let t=pt.bench;if(t){if(t.t+=n/1e3,t.t>0&&t.ms.push(n),t.t>=6){let e=t.ms.slice().sort((s,r)=>s-r),i=e.reduce((s,r)=>s+r,0)/e.length;if(t.out.push({n:Hc[t.i][0],fps:1e3/i,low:1e3/e[Math.min(e.length-1,Math.floor(e.length*.99))]}),t.ms=[],t.t=-.7,++t.i>=Hc.length)return dy()}be.fly(t.i,Math.max(0,Math.min(1,t.t/6)))}}function dy(){let n=pt.bench.out;pt.bench=null,document.body.classList.remove("bench"),be.home(!0);let t=be.renderer.domElement;te.benchResult(n,{device:(navigator.userAgent.match(/\(([^)]+)\)/)||[])[1]||"",gpu:be.gpu(),size:`${t.width} \xD7 ${t.height}`,scale:Math.round(be.scale*100)+"%",q:pt.opts.q,fx:be.fx,calls:be.calls()})}function py(n){pt.modal=n}function my(){g0(!0)}function Xu(n){if(n||!pt.sim.s.me.g)return g0(!!n);pt.mode="play",te.enter(),te.hud(),te.pinState(),vo(1),be.home(),Qi(),pt.sim.s.over&&te.over()}var Vc={hour:9,wx:"sunny",crowd:0,riders:0,parked:0,tables:0,diners:0,beach:0,anchor:0,tours:0,pax:!1,fish:!0,ferry:!0,small:!0,pace:1,moored:0,spin:!1,me:{},stage:null,biz:{workshop:{},bikes:{},konoba:{}}},gy={sunny:1,jugo:.6,bura:.14,storm:.02},go=(n,t,e,i)=>Math.max(0,Math.min(1,(n-t)/i,(e-n)/i)),h0={konoba:n=>n<6?5:1,bikes:n=>n<6?3:1,workshop:()=>2};function xy(n,t){let e=pt.sim,i=e.s,s=pt.mode==="title"||pt.mode==="pick"||!!pt.bench,r=pt.bench?Hc[pt.bench.i][1]:pt.mode==="pick"?17.2:s?18.7:Uc(Math.min(.9999,(i.tick+n)/40)),a=pt.bench?Hc[pt.bench.i][2]:s?"sunny":e.weather,o=s?3:e.month,l=Vc,c=gy[a],f=Dc[o];l.hour=r,l.wx=a,l.spin=pt.mode==="title"&&!pt.bench,l.pace=s?4:Math.max(1,t),l.crowd=s?.8:(.05+f*.95)*c*go(r,6.5,24.5,2.5)*(.6+i.rep*.08);let d=i.biz.bikes.lvl,u=d||f>.15&&c>.5,p=d?i.today.bikes:Math.round(f*13*c*go(r,8,19,2)),x=Ke.bikes.fleet[(d||3)-1],w=s?5:r>8&&r<19&&!i.prep.bikes?Math.min(10,Math.ceil(p*.6)):0;l.riders=w,l.parked=i.prep.bikes||a==="storm"?0:!d&&!u&&!s?3:Math.max(0,x-(r<19?p:0));let g=i.biz.konoba.lvl,m=s?3:g||h0.konoba(o),b=m&&!i.prep.konoba&&(g||s||a!=="storm");l.tables=b?[0,4,6,8,10,12][m]:0,l.diners=s?12:b?Math.min(l.tables*2,Math.round((g?e.demand("konoba"):(78*f+6)*c)/4*(go(r,17.8,23.6,1)+.4*go(r,11.8,14.8,.6)))):0,g&&i.food<=0&&!s&&(l.diners=0),l.beach=f*(a==="sunny"?1:a==="jugo"?.2:0)*go(r,8.5,20,1.6),f<.3&&(l.beach=0);let E=a==="storm"?.2:a==="bura"?.45:a==="jugo"?.75:1;l.anchor=s?.85:(f*.98+.01)*E,l.moored=Math.min(1,f*1.1+.04)*(a==="storm"?.35:a==="bura"?.6:1),l.tours=s?.9:(a==="sunny"?f:a==="jugo"?f*.4:0)*(r>7.5&&r<21?1:.3),l.pax=s||f>.45&&(a==="sunny"||a==="jugo"),l.fish=a==="sunny"||a==="jugo",l.ferry=a==="sunny"||a==="jugo",l.small=s||!i.prep.riva,l.open=!!b&&(r>11&&r<23.6||s),l.bikesOpen=s||u&&r>7.5&&r<19&&!i.prep.bikes,l.smith=s||r>7.5&&r<18&&a!=="storm"&&a!=="bura",l.shop=r>7&&r<20&&a!=="storm",l.oldman=a==="sunny"&&r>7&&r<21,l.stage=pt.mode==="pick"?pt.pick:null;{let _=l.me,T=i.me;_.g=pt.mode==="play"?T.g:null,_.shift=pt.shift,_.job=T.job||pt.shift&&pt.shift.job,_.on=!pt.shift&&e.onShift,_.home=!pt.shift&&(r>23.4||r<7||T.sick>0||a==="storm")}for(let _ in l.biz){let T=l.biz[_];T.lvl=s?Math.max(1,i.biz[_].lvl):i.biz[_].lvl||h0[_](o),T.cond=s||!i.biz[_].lvl?100:i.biz[_].cond,T.stowed=_==="konoba"?i.prep.konoba:i.prep.bikes}return l}var Gu=24/40;function Wu(n,t){pt.shift&&!pt.modal&&!pt.held&&ly(n),pt.mode==="play"&&!pt.shift&&!pt.bench&&pt.speed>0&&pt.speed<4&&!pt.held&&!pt.modal&&pt.opts.ask&&pt.asked!==pt.sim.s.day&&hy(pt.sim)&&(pt.asked=pt.sim.s.day,pt.ask=8,Ne.goal()),pt.ask>0&&!pt.modal&&!pt.held&&(pt.ask-=n,pt.ask<=0&&(pt.ask=0));let e=pt.mode==="play"&&!pt.shift&&!pt.ask&&!pt.held&&!pt.modal&&!pt.bench&&pt.speed>0&&!pt.sim.s.over,i=e?pt.speed:0;if(e){mo+=n*i;let s=0;for(;mo>=Gu&&s++<8;)if(mo-=Gu,pt.sim.tickOnce(),pt.modal||pt.sim.s.over){mo=0;break}}be.update(n,xy(mo/Gu,i),t),uo(Vc.wx,n,Vc.hour),pt.shift&&te.shiftFrame(be,pt.shift),pt.mode==="play"&&(te.placePins(be),(o0+=n)>.25&&(o0=0,te.hud(),te.pinState(),te.needle(),te.refresh()),(l0+=n)>.45&&(l0=0,te.flushPops(be)),(c0+=n)>20&&(c0=0,Qi()))}function v0(n){if(requestAnimationFrame(v0),pt.frozen)return;let t=n-Bc;Bc=n,be.adapt(t),fy(t),Wu(Math.min(.05,t/1e3)),be.render()}document.addEventListener("visibilitychange",()=>{document.hidden&&Qi(),Bc=performance.now()});addEventListener("pagehide",Qi);async function vy(){let n=()=>new Promise(i=>{let s=setTimeout(i,60);requestAnimationFrame(()=>setTimeout(()=>{clearTimeout(s),i()},0))});document.getElementById("title").classList.add("boot"),document.documentElement.classList.toggle("hq",pt.opts.q==="high"&&!matchMedia("(pointer:coarse)").matches),Ou(pt.opts.sound),Bu(pt.opts.music),Hu(pt.opts.song);let t=d0(u0);pt.opts.ask=pt.opts.ask!==!1,pt.sim=new ra(t&&t.v===1?t:null),te=a0(pt),ju(),te.bar(.3),await n();try{be=await Kp(document.getElementById("world"),pt.opts.q,"map/",i=>te.bar(.3+i*.45))}catch(i){console.error(i),document.getElementById("t-line").textContent=/map|fetch|webp|png/i.test(i.message)?"Zemljevida ni bilo mogo\u010De nalo\u017Eiti. Preveri povezavo in znova nalo\u017Ei stran.":"Ta naprava ne prika\u017Ee 3D grafike. Poskusi drug brskalnik ali vklopi strojno pospe\u0161evanje.",document.getElementById("t-act").innerHTML="";return}be.onPick=i=>{pt.mode!=="play"||pt.shift||(i?(Ne.tap(),te.show(i)):(te.hide(),be.following&&(te.who(null),be.home())))},be.onBolt=Ne.thunder,be.onGone=()=>{pt.mode!=="play"||pt.shift||(te.open?be.focus(te.open,!0):(te.who(null),be.home()))},be.onPerson=i=>{if(pt.mode==="pick"){(i==="mef"||i==="mem")&&te.pickSet(i[2]);return}if(!(pt.mode!=="play"||pt.shift)){if(Ne.tap(),te.hide(),i==="me")return te.show("me");te.who(i),be.followPerson(i)}};let e=be.renderer.domElement;e.addEventListener("webglcontextlost",i=>{i.preventDefault(),Qi()}),e.addEventListener("webglcontextrestored",()=>location.reload()),te.bar(.8),await n(),Wu(.016,!0),be.render(),te.bar(1),await n(),te.title(t&&t.v===1?`${t.day%10+1}. ${fr[Math.floor(t.day/10)%12]}, ${Math.floor(t.day/120)+1}. leto`:""),Bc=performance.now(),location.hash==="#test"&&(pt.frozen=!0,window.SP={app:pt,get eng(){return be},ui:te,step:Wu,view:Vc}),requestAnimationFrame(v0)}vy();})();
