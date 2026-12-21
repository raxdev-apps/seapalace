(()=>{var Vs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Gs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gf=0,Uh=1,Wf=2;var hr=1,Xf=2,Qr=3,Ws=0,Fn=1,bi=2,Mi=0,Xs=1,$s=2,Fh=3,kh=4,to=5;var bs=100,$f=101,qf=102,Yf=103,Zf=104,jf=200,Ms=201,Jf=202,Kf=203,Jo=204,Oh=205,Qf=206,td=207,ed=208,nd=209,id=210,sd=211,rd=212,od=213,ad=214,tl=0,el=1,nl=2,Gr=3,il=4,sl=5,rl=6,ol=7,Nl=0,ld=1,cd=2,Hi=0,Bh=1,zh=2,Hh=3,Ko=4,Vh=5,Gh=6,Wh=7;var Xh=300,qs=301,ur=302,Ul=303,Fl=304,Qo=306,Oi=1e3,Ji=1001,al=1002,In=1003,hd=1004;var ta=1005;var un=1006,kl=1007;var rs=1008;var ni=1009,$h=1010,qh=1011,eo=1012,Ol=1013,Vi=1014,wi=1015,kn=1016,Bl=1017,zl=1018,no=1020,Yh=35902,Zh=35899,jh=1021,Jh=1022,Wn=1023,Qi=1026,Ys=1027,Hl=1028,Vl=1029,Zs=1030,Gl=1031;var Wl=1033,ea=33776,na=33777,ia=33778,sa=33779,Xl=35840,$l=35841,ql=35842,Yl=35843,Zl=36196,jl=37492,Jl=37496,Kl=37488,Ql=37489,ra=37490,tc=37491,ec=37808,nc=37809,ic=37810,sc=37811,rc=37812,oc=37813,ac=37814,lc=37815,cc=37816,hc=37817,uc=37818,fc=37819,dc=37820,pc=37821,mc=36492,gc=36494,xc=36495,yc=36283,vc=36284,oa=36285,_c=36286;var Ro=2300,ll=2301,Ka=2302,Th=2303,Ah=2400,Rh=2401,Ch=2402;var ud=3200,Kh=3201;var bc=0,fd=1,ws="",Vn="srgb",Co="srgb-linear",Po="linear",Ze="srgb";var Qa=7680;var dd=519,pd=512,md=513,gd=514,Mc=515,xd=516,yd=517,wc=518,vd=519,_d=35044,Sn=35048;var Qh="300 es",ki=2e3,Wr=2001;function F0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function k0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Io(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bd(){let n=Io("canvas");return n.style.display="block",n}var cf={},Xr=null;function tu(...n){let t="THREE."+n.shift();Xr?Xr("log",t,...n):console.log(t,...n)}function Md(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function de(...n){n=Md(n);let t="THREE."+n.shift();if(Xr)Xr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ge(...n){n=Md(n);let t="THREE."+n.shift();if(Xr)Xr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function or(...n){let t=n.join(" ");t in cf||(cf[t]=!0,de(...n))}function wd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Sd={[tl]:el,[nl]:rl,[il]:ol,[Gr]:sl,[el]:tl,[rl]:nl,[ol]:il,[sl]:Gr},Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hf=1234567,To=Math.PI/180,$r=180/Math.PI;function io(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]+"-"+zn[t&255]+zn[t>>8&255]+"-"+zn[t>>16&15|64]+zn[t>>24&255]+"-"+zn[e&63|128]+zn[e>>8&255]+"-"+zn[e>>16&255]+zn[e>>24&255]+zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]).toLowerCase()}function Te(n,t,e){return Math.max(t,Math.min(e,n))}function eu(n,t){return(n%t+t)%t}function O0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function B0(n,t,e){return n!==t?(e-n)/(t-n):0}function Ao(n,t,e){return(1-e)*n+e*t}function z0(n,t,e,i){return Ao(n,t,1-Math.exp(-e*i))}function H0(n,t=1){return t-Math.abs(eu(n,t*2)-t)}function V0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function G0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function W0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function X0(n,t){return n+Math.random()*(t-n)}function $0(n){return n*(.5-Math.random())}function q0(n){n!==void 0&&(hf=n);let t=hf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Y0(n){return n*To}function Z0(n){return n*$r}function j0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function J0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function K0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Q0(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),u=o((t-i)/2),p=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*d,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*x,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*x,a*c);break;case"ZYZ":n.set(l*x,l*p,a*h,a*c);break;default:de("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Jn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var aa={DEG2RAD:To,RAD2DEG:$r,generateUUID:io,clamp:Te,euclideanModulo:eu,mapLinear:O0,inverseLerp:B0,lerp:Ao,damp:z0,pingpong:H0,smoothstep:V0,smootherstep:G0,randInt:W0,randFloat:X0,randFloatSpread:$0,seededRandom:q0,degToRad:Y0,radToDeg:Z0,isPowerOfTwo:j0,ceilPowerOfTwo:J0,floorPowerOfTwo:K0,setQuaternionFromProperEuler:Q0,normalize:Jn,denormalize:Hr},au=class au{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};au.prototype.isVector2=!0;var Vt=au,vn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],p=r[o+1],x=r[o+2],w=r[o+3];if(d!==w||l!==u||c!==p||h!==x){let g=l*u+c*p+h*x+d*w;g<0&&(u=-u,p=-p,x=-x,w=-w,g=-g);let m=1-a;if(g<.9995){let b=Math.acos(g),T=Math.sin(b);m=Math.sin(m*b)/T,a=Math.sin(a*b)/T,l=l*m+u*a,c=c*m+p*a,h=h*m+x*a,d=d*m+w*a}else{l=l*m+u*a,c=c*m+p*a,h=h*m+x*a,d=d*m+w*a;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],u=r[o+1],p=r[o+2],x=r[o+3];return t[e]=a*x+h*d+l*p-c*u,t[e+1]=l*x+h*u+c*d-a*p,t[e+2]=c*x+h*p+a*u-l*d,t[e+3]=h*x-a*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),u=l(i/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*p*x,this._y=c*p*d-u*h*x,this._z=c*h*x+u*p*d,this._w=c*h*d-u*p*x;break;case"YXZ":this._x=u*h*d+c*p*x,this._y=c*p*d-u*h*x,this._z=c*h*x-u*p*d,this._w=c*h*d+u*p*x;break;case"ZXY":this._x=u*h*d-c*p*x,this._y=c*p*d+u*h*x,this._z=c*h*x+u*p*d,this._w=c*h*d-u*p*x;break;case"ZYX":this._x=u*h*d-c*p*x,this._y=c*p*d+u*h*x,this._z=c*h*x-u*p*d,this._w=c*h*d+u*p*x;break;case"YZX":this._x=u*h*d+c*p*x,this._y=c*p*d+u*h*x,this._z=c*h*x-u*p*d,this._w=c*h*d-u*p*x;break;case"XZY":this._x=u*h*d-c*p*x,this._y=c*p*d-u*h*x,this._z=c*h*x+u*p*d,this._w=c*h*d+u*p*x;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>d){let p=2*Math.sqrt(1+i-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-i-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lu=class lu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return eh.copy(this).projectOnVector(t),this.sub(eh)}reflect(t){return this.sub(eh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lu.prototype.isVector3=!0;var V=lu,eh=new V,uf=new vn,cu=class cu{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],x=i[8],w=s[0],g=s[3],m=s[6],b=s[1],T=s[4],y=s[7],M=s[2],E=s[5],L=s[8];return r[0]=o*w+a*b+l*M,r[3]=o*g+a*T+l*E,r[6]=o*m+a*y+l*L,r[1]=c*w+h*b+d*M,r[4]=c*g+h*T+d*E,r[7]=c*m+h*y+d*L,r[2]=u*w+p*b+x*M,r[5]=u*g+p*T+x*E,r[8]=u*m+p*y+x*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,p=c*r-o*l,x=e*d+i*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/x;return t[0]=d*w,t[1]=(s*c-h*i)*w,t[2]=(a*i-s*o)*w,t[3]=u*w,t[4]=(h*e-s*l)*w,t[5]=(s*r-a*e)*w,t[6]=p*w,t[7]=(i*l-c*e)*w,t[8]=(o*e-i*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nh.makeScale(t,e)),this}rotate(t){return or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nh.makeRotation(-t)),this}translate(t,e){return or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};cu.prototype.isMatrix3=!0;var ve=cu,nh=new ve,ff=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tm(){let n={enabled:!0,workingColorSpace:Co,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ze&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ze&&(s.r=Vr(s.r),s.g=Vr(s.g),s.b=Vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ws?Po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return or("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return or("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Co]:{primaries:t,whitePoint:i,transfer:Po,toXYZ:ff,fromXYZ:df,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Vn},outputColorSpaceConfig:{drawingBufferColorSpace:Vn}},[Vn]:{primaries:t,whitePoint:i,transfer:Ze,toXYZ:ff,fromXYZ:df,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Vn}}}),n}var ke=tm();function ys(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ar,cl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ar===void 0&&(Ar=Io("canvas")),Ar.width=t.width,Ar.height=t.height;let s=Ar.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ar}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Io("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ys(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ys(e[i]/255)*255):e[i]=ys(e[i]);return{data:e,width:t.width,height:t.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},em=0,qr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=io(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ih(s[o].image)):r.push(ih(s[o]))}else r=ih(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ih(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?cl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}var nm=0,sh=new V,Un=class n extends Bi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ji,s=Ji,r=un,o=rs,a=Wn,l=ni,c=n.DEFAULT_ANISOTROPY,h=ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=io(),this.name="",this.source=new qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(sh).x}get height(){return this.source.getSize(sh).y}get depth(){return this.source.getSize(sh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){de(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oi:t.x=t.x-Math.floor(t.x);break;case Ji:t.x=t.x<0?0:1;break;case al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oi:t.y=t.y-Math.floor(t.y);break;case Ji:t.y=t.y<0?0:1;break;case al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Xh;Un.DEFAULT_ANISOTROPY=1;var hu=class hu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],x=l[9],w=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-w)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+w)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,y=(p+1)/2,M=(m+1)/2,E=(h+u)/4,L=(d+w)/4,_=(x+g)/4;return T>y&&T>M?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=E/i,r=L/i):y>M?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=_/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=L/r,s=_/r),this.set(i,s,r,e),this}let b=Math.sqrt((g-x)*(g-x)+(d-w)*(d-w)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-x)/b,this.y=(d-w)/b,this.z=(u-h)/b,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this.w=Te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this.w=Te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hu.prototype.isVector4=!0;var je=hu,hl=class extends Bi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new je(0,0,t,e),this.scissorTest=!1,this.viewport=new je(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new Un(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new qr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends hl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Lo=class extends Un{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ul=class extends Un{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Dl=class Dl{constructor(t,e,i,s,r,o,a,l,c,h,d,u,p,x,w,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,d,u,p,x,w,g)}set(t,e,i,s,r,o,a,l,c,h,d,u,p,x,w,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=x,m[11]=w,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Rr.setFromMatrixColumn(t,0).length(),r=1/Rr.setFromMatrixColumn(t,1).length(),o=1/Rr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*d,x=a*h,w=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+x*c,e[5]=u-w*c,e[9]=-a*l,e[2]=w-u*c,e[6]=x+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,x=c*h,w=c*d;e[0]=u+w*a,e[4]=x*a-p,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-x,e[6]=w+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,x=c*h,w=c*d;e[0]=u-w*a,e[4]=-o*d,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*h,e[9]=w-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*d,x=a*h,w=a*d;e[0]=l*h,e[4]=x*c-p,e[8]=u*c+w,e[1]=l*d,e[5]=w*c+u,e[9]=p*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,x=a*l,w=a*c;e[0]=l*h,e[4]=w-u*d,e[8]=x*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*d+x,e[10]=u-w*d}else if(t.order==="XZY"){let u=o*l,p=o*c,x=a*l,w=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+w,e[5]=o*h,e[9]=p*d-x,e[2]=x*d-p,e[6]=a*h,e[10]=w*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(im,t,sm)}lookAt(t,e,i){let s=this.elements;return oi.subVectors(t,e),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Cs.crossVectors(i,oi),Cs.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Cs.crossVectors(i,oi)),Cs.normalize(),Ra.crossVectors(oi,Cs),s[0]=Cs.x,s[4]=Ra.x,s[8]=oi.x,s[1]=Cs.y,s[5]=Ra.y,s[9]=oi.y,s[2]=Cs.z,s[6]=Ra.z,s[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],x=i[2],w=i[6],g=i[10],m=i[14],b=i[3],T=i[7],y=i[11],M=i[15],E=s[0],L=s[4],_=s[8],R=s[12],C=s[1],P=s[5],F=s[9],H=s[13],B=s[2],U=s[6],Z=s[10],q=s[14],st=s[3],tt=s[7],lt=s[11],at=s[15];return r[0]=o*E+a*C+l*B+c*st,r[4]=o*L+a*P+l*U+c*tt,r[8]=o*_+a*F+l*Z+c*lt,r[12]=o*R+a*H+l*q+c*at,r[1]=h*E+d*C+u*B+p*st,r[5]=h*L+d*P+u*U+p*tt,r[9]=h*_+d*F+u*Z+p*lt,r[13]=h*R+d*H+u*q+p*at,r[2]=x*E+w*C+g*B+m*st,r[6]=x*L+w*P+g*U+m*tt,r[10]=x*_+w*F+g*Z+m*lt,r[14]=x*R+w*H+g*q+m*at,r[3]=b*E+T*C+y*B+M*st,r[7]=b*L+T*P+y*U+M*tt,r[11]=b*_+T*F+y*Z+M*lt,r[15]=b*R+T*H+y*q+M*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],x=t[3],w=t[7],g=t[11],m=t[15],b=l*p-c*u,T=a*p-c*d,y=a*u-l*d,M=o*p-c*h,E=o*u-l*h,L=o*d-a*h;return e*(w*b-g*T+m*y)-i*(x*b-g*M+m*E)+s*(x*T-w*M+m*L)-r*(x*y-w*E+g*L)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],x=t[12],w=t[13],g=t[14],m=t[15],b=e*a-i*o,T=e*l-s*o,y=e*c-r*o,M=i*l-s*a,E=i*c-r*a,L=s*c-r*l,_=h*w-d*x,R=h*g-u*x,C=h*m-p*x,P=d*g-u*w,F=d*m-p*w,H=u*m-p*g,B=b*H-T*F+y*P+M*C-E*R+L*_;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/B;return t[0]=(a*H-l*F+c*P)*U,t[1]=(s*F-i*H-r*P)*U,t[2]=(w*L-g*E+m*M)*U,t[3]=(u*E-d*L-p*M)*U,t[4]=(l*C-o*H-c*R)*U,t[5]=(e*H-s*C+r*R)*U,t[6]=(g*y-x*L-m*T)*U,t[7]=(h*L-u*y+p*T)*U,t[8]=(o*F-a*C+c*_)*U,t[9]=(i*C-e*F-r*_)*U,t[10]=(x*E-w*y+m*b)*U,t[11]=(d*y-h*E-p*b)*U,t[12]=(a*R-o*P-l*_)*U,t[13]=(e*P-i*R+s*_)*U,t[14]=(w*T-x*M-g*b)*U,t[15]=(h*M-d*T+u*b)*U,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,p=r*h,x=r*d,w=o*h,g=o*d,m=a*d,b=l*c,T=l*h,y=l*d,M=i.x,E=i.y,L=i.z;return s[0]=(1-(w+m))*M,s[1]=(p+y)*M,s[2]=(x-T)*M,s[3]=0,s[4]=(p-y)*E,s[5]=(1-(u+m))*E,s[6]=(g+b)*E,s[7]=0,s[8]=(x+T)*L,s[9]=(g-b)*L,s[10]=(1-(u+w))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Rr.set(s[0],s[1],s[2]).length(),a=Rr.set(s[4],s[5],s[6]).length(),l=Rr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ni.copy(this);let c=1/o,h=1/a,d=1/l;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=h,Ni.elements[5]*=h,Ni.elements[6]*=h,Ni.elements[8]*=d,Ni.elements[9]*=d,Ni.elements[10]*=d,e.setFromRotationMatrix(Ni),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=ki,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s),x,w;if(l)x=r/(o-r),w=o*r/(o-r);else if(a===ki)x=-(o+r)/(o-r),w=-2*o*r/(o-r);else if(a===Wr)x=-o/(o-r),w=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ki,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),p=-(i+s)/(i-s),x,w;if(l)x=1/(o-r),w=o/(o-r);else if(a===ki)x=-2/(o-r),w=-(o+r)/(o-r);else if(a===Wr)x=-1/(o-r),w=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Dl.prototype.isMatrix4=!0;var pe=Dl,Rr=new V,Ni=new pe,im=new V(0,0,0),sm=new V(1,1,1),Cs=new V,Ra=new V,oi=new V,pf=new pe,mf=new vn,li=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return pf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mf.setFromEuler(this),this.setFromQuaternion(mf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rm=0,gf=new V,Cr=new vn,ds=new pe,Ca=new V,vo=new V,om=new V,am=new vn,xf=new V(1,0,0),yf=new V(0,1,0),vf=new V(0,0,1),_f={type:"added"},lm={type:"removed"},Pr={type:"childadded",child:null},rh={type:"childremoved",child:null},Ln=class n extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=io(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new li,i=new vn,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new ve}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.premultiply(Cr),this}rotateX(t){return this.rotateOnAxis(xf,t)}rotateY(t){return this.rotateOnAxis(yf,t)}rotateZ(t){return this.rotateOnAxis(vf,t)}translateOnAxis(t,e){return gf.copy(t).applyQuaternion(this.quaternion),this.position.add(gf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xf,t)}translateY(t){return this.translateOnAxis(yf,t)}translateZ(t){return this.translateOnAxis(vf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ca.copy(t):Ca.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(vo,Ca,this.up):ds.lookAt(Ca,vo,this.up),this.quaternion.setFromRotationMatrix(ds),s&&(ds.extractRotation(s.matrixWorld),Cr.setFromRotationMatrix(ds),this.quaternion.premultiply(Cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ge("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_f),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null):ge("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lm),rh.child=t,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(ds),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_f),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,t,om),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,am,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ln.DEFAULT_UP=new V(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ki=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},cm={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let w of t.hand.values()){let g=e.getJointPose(w,i),m=this._getHandJoint(c,w);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,x=.005;c.inputState.pinching&&u>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ki;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ps={h:0,s:0,l:0},Pa={h:0,s:0,l:0};function oh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ht=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ke.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ke.workingColorSpace){return this.r=t,this.g=e,this.b=i,ke.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ke.workingColorSpace){if(t=eu(t,1),e=Te(e,0,1),i=Te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=oh(o,r,t+1/3),this.g=oh(o,r,t),this.b=oh(o,r,t-1/3)}return ke.colorSpaceToWorking(this,s),this}setStyle(t,e=Vn){function i(r){r!==void 0&&parseFloat(r)<1&&de("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:de("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);de("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Vn){let i=Ed[t.toLowerCase()];return i!==void 0?this.setHex(i,e):de("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}copyLinearToSRGB(t){return this.r=Vr(t.r),this.g=Vr(t.g),this.b=Vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Vn){return ke.workingToColorSpace(Hn.copy(this),t),Math.round(Te(Hn.r*255,0,255))*65536+Math.round(Te(Hn.g*255,0,255))*256+Math.round(Te(Hn.b*255,0,255))}getHexString(t=Vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ke.workingColorSpace){ke.workingToColorSpace(Hn.copy(this),e);let i=Hn.r,s=Hn.g,r=Hn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ke.workingColorSpace){return ke.workingToColorSpace(Hn.copy(this),e),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=Vn){ke.workingToColorSpace(Hn.copy(this),t);let e=Hn.r,i=Hn.g,s=Hn.b;return t!==Vn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ps),this.setHSL(Ps.h+t,Ps.s+e,Ps.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ps),t.getHSL(Pa);let i=Ao(Ps.h,Pa.h,e),s=Ao(Ps.s,Pa.s,e),r=Ao(Ps.l,Pa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new Ht;Ht.NAMES=Ed;var Do=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ht(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ts=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ui=new V,ps=new V,ah=new V,ms=new V,Ir=new V,Lr=new V,bf=new V,lh=new V,ch=new V,hh=new V,uh=new je,fh=new je,dh=new je,Ns=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ui.subVectors(t,e),s.cross(Ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ui.subVectors(s,e),ps.subVectors(i,e),ah.subVectors(t,e);let o=Ui.dot(Ui),a=Ui.dot(ps),l=Ui.dot(ah),c=ps.dot(ps),h=ps.dot(ah),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-a*h)*u,x=(o*h-a*l)*u;return r.set(1-p-x,x,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ms)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ms.x),l.addScaledVector(o,ms.y),l.addScaledVector(a,ms.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return uh.setScalar(0),fh.setScalar(0),dh.setScalar(0),uh.fromBufferAttribute(t,e),fh.fromBufferAttribute(t,i),dh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(uh,r.x),o.addScaledVector(fh,r.y),o.addScaledVector(dh,r.z),o}static isFrontFacing(t,e,i,s){return Ui.subVectors(i,e),ps.subVectors(t,e),Ui.cross(ps).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Ui.cross(ps).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ir.subVectors(s,i),Lr.subVectors(r,i),lh.subVectors(t,i);let l=Ir.dot(lh),c=Lr.dot(lh);if(l<=0&&c<=0)return e.copy(i);ch.subVectors(t,s);let h=Ir.dot(ch),d=Lr.dot(ch);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Ir,o);hh.subVectors(t,r);let p=Ir.dot(hh),x=Lr.dot(hh);if(x>=0&&p<=x)return e.copy(r);let w=p*c-l*x;if(w<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(i).addScaledVector(Lr,a);let g=h*x-p*d;if(g<=0&&d-h>=0&&p-x>=0)return bf.subVectors(r,s),a=(d-h)/(d-h+(p-x)),e.copy(s).addScaledVector(bf,a);let m=1/(g+w+u);return o=w*m,a=u*m,e.copy(i).addScaledVector(Ir,o).addScaledVector(Lr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xi=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fi):Fi.fromBufferAttribute(r,o),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ia.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ia.copy(i.boundingBox)),Ia.applyMatrix4(t.matrixWorld),this.union(Ia)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_o),La.subVectors(this.max,_o),Dr.subVectors(t.a,_o),Nr.subVectors(t.b,_o),Ur.subVectors(t.c,_o),Is.subVectors(Nr,Dr),Ls.subVectors(Ur,Nr),nr.subVectors(Dr,Ur);let e=[0,-Is.z,Is.y,0,-Ls.z,Ls.y,0,-nr.z,nr.y,Is.z,0,-Is.x,Ls.z,0,-Ls.x,nr.z,0,-nr.x,-Is.y,Is.x,0,-Ls.y,Ls.x,0,-nr.y,nr.x,0];return!ph(e,Dr,Nr,Ur,La)||(e=[1,0,0,0,1,0,0,0,1],!ph(e,Dr,Nr,Ur,La))?!1:(Da.crossVectors(Is,Ls),e=[Da.x,Da.y,Da.z],ph(e,Dr,Nr,Ur,La))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gs=[new V,new V,new V,new V,new V,new V,new V,new V],Fi=new V,Ia=new xi,Dr=new V,Nr=new V,Ur=new V,Is=new V,Ls=new V,nr=new V,_o=new V,La=new V,Da=new V,ir=new V;function ph(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ir.fromArray(n,r);let a=s.x*Math.abs(ir.x)+s.y*Math.abs(ir.y)+s.z*Math.abs(ir.z),l=t.dot(ir),c=e.dot(ir),h=i.dot(ir);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var yn=new V,Na=new Vt,hm=0,He=class extends Bi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=_d,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Na.fromBufferAttribute(this,e),Na.applyMatrix3(t),this.setXY(e,Na.x,Na.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix3(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Hr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Jn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Jn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Jn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Jn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Jn(e,this.array),i=Jn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Jn(e,this.array),i=Jn(i,this.array),s=Jn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Jn(e,this.array),i=Jn(i,this.array),s=Jn(s,this.array),r=Jn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var No=class extends He{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Uo=class extends He{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var we=class extends He{constructor(t,e,i){super(new Float32Array(t),e,i)}},um=new xi,bo=new V,mh=new V,yi=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):um.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bo.subVectors(t,this.center);let e=bo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(bo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bo.copy(t.center).add(mh)),this.expandByPoint(bo.copy(t.center).sub(mh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fm=0,gi=new pe,gh=new Ln,Fr=new V,ai=new xi,Mo=new xi,Cn=new V,Ae=class n extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=io(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(F0(t)?Uo:No)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ve().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,i){return gi.makeTranslation(t,e,i),this.applyMatrix4(gi),this}scale(t,e,i){return gi.makeScale(t,e,i),this.applyMatrix4(gi),this}lookAt(t){return gh.lookAt(t),gh.updateMatrix(),this.applyMatrix4(gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new we(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Mo.setFromBufferAttribute(a),this.morphTargetsRelative?(Cn.addVectors(ai.min,Mo.min),ai.expandByPoint(Cn),Cn.addVectors(ai.max,Mo.max),ai.expandByPoint(Cn)):(ai.expandByPoint(Mo.min),ai.expandByPoint(Mo.max))}ai.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Cn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Cn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Cn.fromBufferAttribute(a,c),l&&(Fr.fromBufferAttribute(t,c),Cn.add(Fr)),s=Math.max(s,i.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new He(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let _=0;_<i.count;_++)a[_]=new V,l[_]=new V;let c=new V,h=new V,d=new V,u=new Vt,p=new Vt,x=new Vt,w=new V,g=new V;function m(_,R,C){c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,C),u.fromBufferAttribute(r,_),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,C),h.sub(c),d.sub(c),p.sub(u),x.sub(u);let P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(w.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(P),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(P),a[_].add(w),a[R].add(w),a[C].add(w),l[_].add(g),l[R].add(g),l[C].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let _=0,R=b.length;_<R;++_){let C=b[_],P=C.start,F=C.count;for(let H=P,B=P+F;H<B;H+=3)m(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let T=new V,y=new V,M=new V,E=new V;function L(_){M.fromBufferAttribute(s,_),E.copy(M);let R=a[_];T.copy(R),T.sub(M.multiplyScalar(M.dot(R))).normalize(),y.crossVectors(E,R);let P=y.dot(l[_])<0?-1:1;o.setXYZW(_,T.x,T.y,T.z,P)}for(let _=0,R=b.length;_<R;++_){let C=b[_],P=C.start,F=C.count;for(let H=P,B=P+F;H<B;H+=3)L(t.getX(H+0)),L(t.getX(H+1)),L(t.getX(H+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,d=new V;if(t)for(let u=0,p=t.count;u<p;u+=3){let x=t.getX(u+0),w=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,w),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,w),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(w,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Cn.fromBufferAttribute(t,e),Cn.normalize(),t.setXYZ(e,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),p=0,x=0;for(let w=0,g=l.length;w<g;w++){a.isInterleavedBufferAttribute?p=l[w]*a.data.stride+a.offset:p=l[w]*h;for(let m=0;m<h;m++)u[x++]=c[p++]}return new He(u,h,d)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xh=new V,dm=new V,pm=new ve,Kn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=xh.subVectors(i,e).cross(dm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(xh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||pm.getNormalMatrix(t),s=this.coplanarPoint(xh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},mm=0,es=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=io(),this.name="",this.type="Material",this.blending=Xs,this.side=Ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jo,this.blendDst=Oh,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qa,this.stencilZFail=Qa,this.stencilZPass=Qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){de(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Kn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Vt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xs=new V,yh=new V,Ua=new V,Fa=new V,vs=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xs.copy(this.origin).addScaledVector(this.direction,e),xs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){yh.copy(t).add(e).multiplyScalar(.5),Ua.copy(e).sub(t).normalize(),Fa.copy(this.origin).sub(yh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ua),a=Fa.dot(this.direction),l=-Fa.dot(Ua),c=Fa.lengthSq(),h=Math.abs(1-o*o),d,u,p,x;if(h>0)if(d=o*l-a,u=o*a-l,x=r*h,d>=0)if(u>=-x)if(u<=x){let w=1/h;d*=w,u*=w,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-x?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=x?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(yh).addScaledVector(Ua,u),p}intersectSphere(t,e){if(t.radius<0)return null;xs.subVectors(t.center,this.origin);let i=xs.dot(this.direction),s=xs.dot(xs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,xs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,p=t.z-o.z,x=e.x-o.x,w=e.y-o.y,g=e.z-o.z,m=i.x-o.x,b=i.y-o.y,T=i.z-o.z,y=Math.abs(l),M=Math.abs(c),E=Math.abs(h),L,_,R,C,P,F,H,B,U,Z,q,st;if(y>=M&&y>=E?(R=l,F=d,U=x,st=m,l>=0?(L=c,_=h,C=u,P=p,H=w,B=g,Z=b,q=T):(L=h,_=c,C=p,P=u,H=g,B=w,Z=T,q=b)):M>=E?(R=c,F=u,U=w,st=b,c>=0?(L=h,_=l,C=p,P=d,H=g,B=x,Z=T,q=m):(L=l,_=h,C=d,P=p,H=x,B=g,Z=m,q=T)):(R=h,F=p,U=g,st=T,h>=0?(L=l,_=c,C=d,P=u,H=x,B=w,Z=m,q=b):(L=c,_=l,C=u,P=d,H=w,B=x,Z=b,q=m)),R===0)return null;let tt=L/R,lt=_/R,at=1/R,At=C-tt*F,Ct=P-lt*F,bt=H-tt*U,Ft=B-lt*U,Nt=Z-tt*st,rt=q-lt*st,ot=Nt*Ft-rt*bt,Et=At*rt-Ct*Nt,Wt=bt*Ct-Ft*At;if(s){if(ot<0||Et<0||Wt<0)return null}else if((ot<0||Et<0||Wt<0)&&(ot>0||Et>0||Wt>0))return null;let Lt=ot+Et+Wt;if(Lt===0)return null;let Xt=at*(ot*F+Et*U+Wt*st);return(Lt>0?Xt<0:Xt>0)?null:this.at(Xt/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ns=class extends es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Mf=new pe,sr=new vs,ka=new yi,wf=new V,Oa=new V,Ba=new V,za=new V,vh=new V,Ha=new V,Sf=new V,Va=new V,Ge=class extends Ln{constructor(t=new Ae,e=new ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ha.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(vh.fromBufferAttribute(d,t),o?Ha.addScaledVector(vh,h):Ha.addScaledVector(vh.sub(e),h))}e.add(Ha)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ka.copy(i.boundingSphere),ka.applyMatrix4(r),sr.copy(t.ray).recast(t.near),!(ka.containsPoint(sr.origin)===!1&&(sr.intersectSphere(ka,wf)===null||sr.origin.distanceToSquared(wf)>(t.far-t.near)**2))&&(Mf.copy(r).invert(),sr.copy(t.ray).applyMatrix4(Mf),!(i.boundingBox!==null&&sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,sr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,w=u.length;x<w;x++){let g=u[x],m=o[g.materialIndex],b=Math.max(g.start,p.start),T=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let y=b,M=T;y<M;y+=3){let E=a.getX(y),L=a.getX(y+1),_=a.getX(y+2);s=Ga(this,m,t,i,c,h,d,E,L,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),w=Math.min(a.count,p.start+p.count);for(let g=x,m=w;g<m;g+=3){let b=a.getX(g),T=a.getX(g+1),y=a.getX(g+2);s=Ga(this,o,t,i,c,h,d,b,T,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,w=u.length;x<w;x++){let g=u[x],m=o[g.materialIndex],b=Math.max(g.start,p.start),T=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=b,M=T;y<M;y+=3){let E=y,L=y+1,_=y+2;s=Ga(this,m,t,i,c,h,d,E,L,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),w=Math.min(l.count,p.start+p.count);for(let g=x,m=w;g<m;g+=3){let b=g,T=g+1,y=g+2;s=Ga(this,o,t,i,c,h,d,b,T,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function gm(n,t,e,i,s,r,o,a){let l;if(t.side===Fn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ws,a),l===null)return null;Va.copy(a),Va.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Va);return c<e.near||c>e.far?null:{distance:c,point:Va.clone(),object:n}}function Ga(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Oa),n.getVertexPosition(l,Ba),n.getVertexPosition(c,za);let h=gm(n,t,e,i,Oa,Ba,za,Sf);if(h){let d=new V;Ns.getBarycoord(Sf,Oa,Ba,za,d),s&&(h.uv=Ns.getInterpolatedAttribute(s,a,l,c,d,new Vt)),r&&(h.uv1=Ns.getInterpolatedAttribute(r,a,l,c,d,new Vt)),o&&(h.normal=Ns.getInterpolatedAttribute(o,a,l,c,d,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new V,materialIndex:0};Ns.getNormal(Oa,Ba,za,u.normal),h.face=u,h.barycoord=d}return h}var Us=class extends Un{constructor(t=null,e=1,i=1,s,r,o,a,l,c=In,h=In,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class extends He{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},kr=new pe,Ef=new pe,Wa=[],Tf=new xi,xm=new pe,wo=new Ge,So=new yi,ci=class extends Ge{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,xm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,kr),Tf.copy(t.boundingBox).applyMatrix4(kr),this.boundingBox.union(Tf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,kr),So.copy(t.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(So)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(i),t.ray.intersectsSphere(So)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),Ef.multiplyMatrices(i,kr),wo.matrixWorld=Ef,wo.raycast(t,Wa);for(let o=0,a=Wa.length;o<a;o++){let l=Wa[o];l.instanceId=r,l.object=this,e.push(l)}Wa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Us(new Float32Array(s*this.count),s,this.count,Hl,wi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rr=new yi,ym=new Vt(.5,.5),Xa=new V,jr=class{constructor(t=new Kn,e=new Kn,i=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ki,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],x=r[8],w=r[9],g=r[10],m=r[11],b=r[12],T=r[13],y=r[14],M=r[15];if(s[0].setComponents(c-o,p-h,m-x,M-b).normalize(),s[1].setComponents(c+o,p+h,m+x,M+b).normalize(),s[2].setComponents(c+a,p+d,m+w,M+T).normalize(),s[3].setComponents(c-a,p-d,m-w,M-T).normalize(),i)s[4].setComponents(l,u,g,y).normalize(),s[5].setComponents(c-l,p-u,m-g,M-y).normalize();else if(s[4].setComponents(c-l,p-u,m-g,M-y).normalize(),e===ki)s[5].setComponents(c+l,p+u,m+g,M+y).normalize();else if(e===Wr)s[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rr)}intersectsSprite(t){rr.center.set(0,0,0);let e=ym.distanceTo(t.center);return rr.radius=.7071067811865476+e,rr.applyMatrix4(t.matrixWorld),this.intersectsSphere(rr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Xa.x=s.normal.x>0?t.max.x:t.min.x,Xa.y=s.normal.y>0?t.max.y:t.min.y,Xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fl=class extends es{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},dl=new V,pl=new V,Af=new pe,Eo=new vs,$a=new yi,_h=new V,Rf=new V,ml=class extends Ln{constructor(t=new Ae,e=new fl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)dl.fromBufferAttribute(e,s-1),pl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=dl.distanceTo(pl);t.setAttribute("lineDistance",new we(i,1))}else de("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(s),$a.radius+=r,t.ray.intersectsSphere($a)===!1)return;Af.copy(s).invert(),Eo.copy(t.ray).applyMatrix4(Af);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let w=p,g=x-1;w<g;w+=c){let m=h.getX(w),b=h.getX(w+1),T=qa(this,t,Eo,l,m,b,w);T&&e.push(T)}if(this.isLineLoop){let w=h.getX(x-1),g=h.getX(p),m=qa(this,t,Eo,l,w,g,x-1);m&&e.push(m)}}else{let p=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let w=p,g=x-1;w<g;w+=c){let m=qa(this,t,Eo,l,w,w+1,w);m&&e.push(m)}if(this.isLineLoop){let w=qa(this,t,Eo,l,x-1,p,x-1);w&&e.push(w)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qa(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(dl.fromBufferAttribute(a,s),pl.fromBufferAttribute(a,r),e.distanceSqToSegment(dl,pl,_h,Rf)>i)return;_h.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(_h);if(!(c<t.near||c>t.far))return{distance:c,point:Rf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Cf=new V,Pf=new V,Fo=class extends ml{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Cf.fromBufferAttribute(e,s),Pf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Cf.distanceTo(Pf);t.setAttribute("lineDistance",new we(i,1))}else de("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var vi=class extends es{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},If=new pe,Ph=new vs,Ya=new yi,Za=new V,zi=class extends Ln{constructor(t=new Ae,e=new vi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ya.copy(i.boundingSphere),Ya.applyMatrix4(s),Ya.radius+=r,t.ray.intersectsSphere(Ya)===!1)return;If.copy(s).invert(),Ph.copy(t.ray).applyMatrix4(If);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=u,w=p;x<w;x++){let g=c.getX(x);Za.fromBufferAttribute(d,g),Lf(Za,g,l,s,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=u,w=p;x<w;x++)Za.fromBufferAttribute(d,x),Lf(Za,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lf(n,t,e,i,s,r,o){let a=Ph.distanceSqToPoint(n);if(a<e){let l=new V;Ph.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ko=class extends Un{constructor(t=[],e=qs,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Oo=class extends Un{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fs=class extends Un{constructor(t,e,i=Vi,s,r,o,a=In,l=In,c,h=Qi,d=1){if(h!==Qi&&h!==Ys)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},gl=class extends Fs{constructor(t,e=Vi,i=qs,s,r,o=In,a=In,l,c=Qi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Bo=class extends Un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_i=class n extends Ae{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,p=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(d,2));function x(w,g,m,b,T,y,M,E,L,_,R){let C=y/L,P=M/_,F=y/2,H=M/2,B=E/2,U=L+1,Z=_+1,q=0,st=0,tt=new V;for(let lt=0;lt<Z;lt++){let at=lt*P-H;for(let At=0;At<U;At++){let Ct=At*C-F;tt[w]=Ct*b,tt[g]=at*T,tt[m]=B,c.push(tt.x,tt.y,tt.z),tt[w]=0,tt[g]=0,tt[m]=E>0?1:-1,h.push(tt.x,tt.y,tt.z),d.push(At/L),d.push(1-lt/_),q+=1}}for(let lt=0;lt<_;lt++)for(let at=0;at<L;at++){let At=u+at+U*lt,Ct=u+at+U*(lt+1),bt=u+(at+1)+U*(lt+1),Ft=u+(at+1)+U*lt;l.push(At,Ct,Ft),l.push(Ct,bt,Ft),st+=6}a.addGroup(p,st,R),p+=st,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var zo=class n extends Ae{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new V,h=new Vt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let p=i+d/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(a,3)),this.setAttribute("uv",new we(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},pn=class n extends Ae{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],x=0,w=[],g=i/2,m=0;b(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new we(d,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(p,2));function b(){let y=new V,M=new V,E=0,L=(e-t)/i;for(let _=0;_<=r;_++){let R=[],C=_/r,P=C*(e-t)+t;for(let F=0;F<=s;F++){let H=F/s,B=H*l+a,U=Math.sin(B),Z=Math.cos(B);M.x=P*U,M.y=-C*i+g,M.z=P*Z,d.push(M.x,M.y,M.z),y.set(U,L,Z).normalize(),u.push(y.x,y.y,y.z),p.push(H,1-C),R.push(x++)}w.push(R)}for(let _=0;_<s;_++)for(let R=0;R<r;R++){let C=w[R][_],P=w[R+1][_],F=w[R+1][_+1],H=w[R][_+1];(t>0||R!==0)&&(h.push(C,P,H),E+=3),(e>0||R!==r-1)&&(h.push(P,F,H),E+=3)}c.addGroup(m,E,0),m+=E}function T(y){let M=x,E=new Vt,L=new V,_=0,R=y===!0?t:e,C=y===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,g*C,0),u.push(0,C,0),p.push(.5,.5),x++;let P=x;for(let F=0;F<=s;F++){let B=F/s*l+a,U=Math.cos(B),Z=Math.sin(B);L.x=R*Z,L.y=g*C,L.z=R*U,d.push(L.x,L.y,L.z),u.push(0,C,0),E.x=U*.5+.5,E.y=Z*.5*C+.5,p.push(E.x,E.y),x++}for(let F=0;F<s;F++){let H=M+F,B=P+F;y===!0?h.push(B,B+1,H):h.push(B+1,B,H),_+=3}c.addGroup(m,_,y===!0?1:2),m+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ks=class n extends pn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ho=class n extends Ae{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(r.slice(),3)),this.setAttribute("uv",new we(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let T=new V,y=new V,M=new V;for(let E=0;E<e.length;E+=3)p(e[E+0],T),p(e[E+1],y),p(e[E+2],M),l(T,y,M,b)}function l(b,T,y,M){let E=M+1,L=[];for(let _=0;_<=E;_++){L[_]=[];let R=b.clone().lerp(y,_/E),C=T.clone().lerp(y,_/E),P=E-_;for(let F=0;F<=P;F++)F===0&&_===E?L[_][F]=R:L[_][F]=R.clone().lerp(C,F/P)}for(let _=0;_<E;_++)for(let R=0;R<2*(E-_)-1;R++){let C=Math.floor(R/2);R%2===0?(u(L[_][C+1]),u(L[_+1][C]),u(L[_][C])):(u(L[_][C+1]),u(L[_+1][C+1]),u(L[_+1][C]))}}function c(b){let T=new V;for(let y=0;y<r.length;y+=3)T.x=r[y+0],T.y=r[y+1],T.z=r[y+2],T.normalize().multiplyScalar(b),r[y+0]=T.x,r[y+1]=T.y,r[y+2]=T.z}function h(){let b=new V;for(let T=0;T<r.length;T+=3){b.x=r[T+0],b.y=r[T+1],b.z=r[T+2];let y=g(b)/2/Math.PI+.5,M=m(b)/Math.PI+.5;o.push(y,1-M)}x(),d()}function d(){for(let b=0;b<o.length;b+=6){let T=o[b+0],y=o[b+2],M=o[b+4],E=Math.max(T,y,M),L=Math.min(T,y,M);E>.9&&L<.1&&(T<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),M<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function p(b,T){let y=b*3;T.x=t[y+0],T.y=t[y+1],T.z=t[y+2]}function x(){let b=new V,T=new V,y=new V,M=new V,E=new Vt,L=new Vt,_=new Vt;for(let R=0,C=0;R<r.length;R+=9,C+=6){b.set(r[R+0],r[R+1],r[R+2]),T.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),E.set(o[C+0],o[C+1]),L.set(o[C+2],o[C+3]),_.set(o[C+4],o[C+5]),M.copy(b).add(T).add(y).divideScalar(3);let P=g(M);w(E,C+0,b,P),w(L,C+2,T,P),w(_,C+4,y,P)}}function w(b,T,y,M){M<0&&b.x===1&&(o[T]=b.x-1),y.x===0&&y.z===0&&(o[T]=M/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var xl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){de("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Vt:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new V,s=[],r=[],o=[],a=new V,l=new pe;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Te(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Te(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function nu(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Df=new V,Nf=new V,bh=new nu,Mh=new nu,wh=new nu,ar=class extends xl{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new V){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Nf.subVectors(s[0],s[1]).add(s[0]),c=Nf);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Df.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Df),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),p),w=Math.pow(d.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);w<1e-4&&(w=1),x<1e-4&&(x=w),g<1e-4&&(g=w),bh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,x,w,g),Mh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,x,w,g),wh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,x,w,g)}else this.curveType==="catmullrom"&&(bh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Mh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),wh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(bh.calc(l),Mh.calc(l),wh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var is=class n extends Ho{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},lr=class n extends Ae{constructor(t=[new Vt(0,-.5),new Vt(.5,0),new Vt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Te(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new V,u=new Vt,p=new V,x=new V,w=new V,g=0,m=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,m=t[b+1].y-t[b].y,p.x=m*1,p.y=-g,p.z=m*0,w.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(w.x,w.y,w.z);break;default:g=t[b+1].x-t[b].x,m=t[b+1].y-t[b].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.x+=w.x,p.y+=w.y,p.z+=w.z,p.normalize(),l.push(p.x,p.y,p.z),w.copy(x)}for(let b=0;b<=e;b++){let T=i+b*h*s,y=Math.sin(T),M=Math.cos(T);for(let E=0;E<=t.length-1;E++){d.x=t[E].x*y,d.y=t[E].y,d.z=t[E].x*M,o.push(d.x,d.y,d.z),u.x=b/e,u.y=E/(t.length-1),a.push(u.x,u.y);let L=l[3*E+0]*y,_=l[3*E+1],R=l[3*E+0]*M;c.push(L,_,R)}}for(let b=0;b<e;b++)for(let T=0;T<t.length-1;T++){let y=T+b*t.length,M=y,E=y+t.length,L=y+t.length+1,_=y+1;r.push(M,E,_),r.push(L,_,E)}this.setIndex(r),this.setAttribute("position",new we(o,3)),this.setAttribute("uv",new we(a,2)),this.setAttribute("normal",new we(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Vo=class n extends Ho{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Go=class n extends Ae{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,p=[],x=[],w=[],g=[];for(let m=0;m<h;m++){let b=m*u-o;for(let T=0;T<c;T++){let y=T*d-r;x.push(y,-b,0),w.push(0,0,1),g.push(T/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let T=b+c*m,y=b+c*(m+1),M=b+1+c*(m+1),E=b+1+c*m;p.push(T,y,E),p.push(y,M,E)}this.setIndex(p),this.setAttribute("position",new we(x,3)),this.setAttribute("normal",new we(w,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},cr=class n extends Ae{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/s,p=new V,x=new Vt;for(let w=0;w<=s;w++){for(let g=0;g<=i;g++){let m=r+g/i*o;p.x=d*Math.cos(m),p.y=d*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,h.push(x.x,x.y)}d+=u}for(let w=0;w<s;w++){let g=w*(i+1);for(let m=0;m<i;m++){let b=m+g,T=b,y=b+i+1,M=b+i+2,E=b+1;a.push(T,y,E),a.push(y,M,E)}}this.setIndex(a),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var fn=class n extends Ae{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new V,u=new V,p=[],x=[],w=[],g=[];for(let m=0;m<=i;m++){let b=[],T=m/i,y=o+T*a,M=t*Math.cos(y),E=Math.sqrt(t*t-M*M),L=0;m===0&&o===0?L=.5/e:m===i&&l===Math.PI&&(L=-.5/e);for(let _=0;_<=e;_++){let R=_/e,C=s+R*r;d.x=-E*Math.cos(C),d.y=M,d.z=E*Math.sin(C),x.push(d.x,d.y,d.z),u.copy(d).normalize(),w.push(u.x,u.y,u.z),g.push(R+L,1-T),b.push(c++)}h.push(b)}for(let m=0;m<i;m++)for(let b=0;b<e;b++){let T=h[m][b+1],y=h[m][b],M=h[m+1][b],E=h[m+1][b+1];(m!==0||o>0)&&p.push(T,y,E),(m!==i-1||l<Math.PI)&&p.push(y,M,E)}this.setIndex(p),this.setAttribute("position",new we(x,3)),this.setAttribute("normal",new we(w,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Os=class n extends Ae{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new V,p=new V,x=new V;for(let w=0;w<=i;w++){let g=o+w/i*a;for(let m=0;m<=s;m++){let b=m/s*r;p.x=(t+e*Math.cos(g))*Math.cos(b),p.y=(t+e*Math.cos(g))*Math.sin(b),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),x.subVectors(p,u).normalize(),h.push(x.x,x.y,x.z),d.push(m/s),d.push(w/i)}}for(let w=1;w<=i;w++)for(let g=1;g<=s;g++){let m=(s+1)*w+g-1,b=(s+1)*(w-1)+g-1,T=(s+1)*(w-1)+g,y=(s+1)*w+g;l.push(m,b,y),l.push(b,T,y)}this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function fr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Uf(s))s.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Uf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Xn(n){let t={};for(let e=0;e<n.length;e++){let i=fr(n[e]);for(let s in i)t[s]=i[s]}return t}function Uf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function vm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function iu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ke.workingColorSpace}var Td={clone:fr,merge:Xn},_m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_m,this.fragmentShader=bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fr(t.uniforms),this.uniformsGroups=vm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ht().setHex(s.value);break;case"v2":this.uniforms[i].value=new Vt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new je().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ve().fromArray(s.value);break;case"m4":this.uniforms[i].value=new pe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},yl=class extends cn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Qn=class extends es{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Nl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Jr=class extends es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vl=class extends es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Or(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Sh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Bs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_l=class extends Bs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ah,endingEnd:Ah}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rh:r=t,a=2*e-i;break;case Ch:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Rh:o=t,l=2*i-e;break;case Ch:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(i-e)/(s-e),w=x*x,g=w*x,m=-u*g+2*u*w-u*x,b=(1+u)*g+(-1.5-2*u)*w+(-.5+u)*x+1,T=(-1-p)*g+(1.5+p)*w+.5*x,y=p*g-p*w;for(let M=0;M!==a;++M)r[M]=m*o[h+M]+b*o[c+M]+T*o[l+M]+y*o[d+M];return r}},bl=class extends Bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Ml=class extends Bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wl=class extends Bs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(i-e)/(s-e),w=1-x;for(let g=0;g!==a;++g)r[g]=o[c+g]*w+o[l+g]*x;return r}let u=a*2,p=t-1;for(let x=0;x!==a;++x){let w=o[c+x],g=o[l+x],m=p*u+x*2,b=d[m],T=d[m+1],y=t*u+x*2,M=h[y],E=h[y+1],L=wm(i,e,b,M,s);r[x]=Ad(L,w,T,E,g)}return r}};function Ad(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Mm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function wm(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Ad(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Mm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var hi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Or(e,this.TimeBufferType),this.values=Or(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Or(t.times,Array),values:Or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Sh(t.settings)&&(i.settings={inTangents:Or(t.settings.inTangents,Array),outTangents:Or(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new wl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ro:e=this.InterpolantFactoryMethodDiscrete;break;case ll:e=this.InterpolantFactoryMethodLinear;break;case Ka:e=this.InterpolantFactoryMethodSmooth;break;case Th:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return de("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ro;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return Ka;case this.InterpolantFactoryMethodBezier:return Th}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Sh(this.settings)&&(Ff(this.settings.inTangents,t),Ff(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ge("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ge("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ge("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ge("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&k0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ge("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ka,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,u=d-i,p=d+i;for(let x=0;x!==i;++x){let w=e[d+x];if(w!==e[u+x]||w!==e[p+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let p=0;p!==i;++p)e[u+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Sh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ff(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=ll;var zs=class extends hi{constructor(t,e,i){super(t,e,i)}};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Ro;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}};Sl.prototype.ValueTypeName="color";var El=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}};El.prototype.ValueTypeName="number";var Tl=class extends Bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Wo=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Tl(this.times,this.values,this.getValueSize(),t)}};Wo.prototype.ValueTypeName="quaternion";Wo.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends hi{constructor(t,e,i){super(t,e,i)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Ro;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}};Al.prototype.ValueTypeName="vector";var Rl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],x=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rd=new Rl,Cl=class{constructor(t){this.manager=t!==void 0?t:Rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Cl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xo=class extends Ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},$o=class extends Xo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Eh=new pe,kf=new V,Of=new V,Pl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jr,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;kf.setFromMatrixPosition(t.matrixWorld),e.position.copy(kf),Of.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Of),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Eh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Wr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ja=new V,Ja=new vn,ji=new V,qo=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ja,Ja,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Ja,ji.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ja,Ja,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Ja,ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ds=new V,Bf=new Vt,zf=new Vt,Pn=class extends qo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z)}getViewSize(t,e){return this.getViewBounds(t,Bf,zf),e.subVectors(zf,Bf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(To*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ss=class extends qo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ih=class extends Pl{constructor(){super(new ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yo=class extends Xo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new Ih}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var _s=class extends Ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Br=-90,zr=1,Il=class extends Ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(Br,zr,t,e);s.layers=this.layers,this.add(s);let r=new Pn(Br,zr,t,e);r.layers=this.layers,this.add(r);let o=new Pn(Br,zr,t,e);o.layers=this.layers,this.add(o);let a=new Pn(Br,zr,t,e);a.layers=this.layers,this.add(a);let l=new Pn(Br,zr,t,e);l.layers=this.layers,this.add(l);let c=new Pn(Br,zr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let w=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=w,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Ll=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var su="\\[\\]\\.:\\/",Sm=new RegExp("["+su+"]","g"),ru="[^"+su+"]",Em="[^"+su.replace("\\.","")+"]",Tm=/((?:WC+[\/:])*)/.source.replace("WC",ru),Am=/(WCOD+)?/.source.replace("WCOD",Em),Rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),Cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),Pm=new RegExp("^"+Tm+Am+Rm+Cm+"$"),Im=["material","materials","bones","map"],Lh=class{constructor(t,e,i){let s=i||ln.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ln=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sm,"")}static parseTrackName(t){let e=Pm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Im.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){de("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ge("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=Lh;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V_=new Float32Array(1);var Hf=new pe,Zo=class{constructor(t,e,i=0,s=1/0){this.ray=new vs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ge("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hf),this}intersectObject(t,e=!0,i=[]){return Dh(t,this,i,e),i.sort(Vf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Dh(t[s],this,i,e);return i.sort(Vf),i}};function Vf(n,t){return n.distance-t.distance}function Dh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Dh(r[o],t,e,!0)}}var Kr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Te(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Te(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var uu=class uu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};uu.prototype.isMatrix2=!0;var Nh=uu;var jo=class extends Bi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function ou(n,t,e,i){let s=Lm(i);switch(e){case jh:return n*t;case Hl:return n*t/s.components*s.byteLength;case Vl:return n*t/s.components*s.byteLength;case Zs:return n*t*2/s.components*s.byteLength;case Gl:return n*t*2/s.components*s.byteLength;case Jh:return n*t*3/s.components*s.byteLength;case Wn:return n*t*4/s.components*s.byteLength;case Wl:return n*t*4/s.components*s.byteLength;case ea:case na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ia:case sa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $l:case Yl:return Math.max(n,16)*Math.max(t,8)/4;case Xl:case ql:return Math.max(n,8)*Math.max(t,8)/2;case Zl:case jl:case Kl:case Ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Jl:case ra:case tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ic:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case sc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case rc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case oc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ac:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case lc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case cc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case hc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case uc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case pc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case mc:case gc:case xc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case yc:case vc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case oa:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lm(n){switch(n){case ni:case $h:return{byteLength:1,components:1};case eo:case qh:case kn:return{byteLength:2,components:1};case Bl:case zl:return{byteLength:2,components:4};case Vi:case Ol:case wi:return{byteLength:4,components:1};case Yh:case Zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window!="undefined"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function jd(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Nm(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((p,x)=>p.start-x.start);let u=0;for(let p=1;p<d.length;p++){let x=d[u],w=d[p];w.start<=x.start+x.count+1?x.count=Math.max(x.count,w.start+w.count-x.start):(++u,d[u]=w)}d.length=u+1;for(let p=0,x=d.length;p<x;p++){let w=d[p];n.bufferSubData(c,w.start*h.BYTES_PER_ELEMENT,h,w.start,w.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fm=`#ifdef USE_ALPHAHASH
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
#endif`,km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hm=`#ifdef USE_AOMAP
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
#endif`,Vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gm=`#ifdef USE_BATCHING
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
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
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
#endif`,Zm=`#ifdef USE_BUMPMAP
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sg=`#define PI 3.141592653589793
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
} // validated`,rg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,og=`vec3 transformedNormal = objectNormal;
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
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mg=`#ifdef USE_GRADIENTMAP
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
}`,wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lg=`PhysicalMaterial material;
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
#endif`,Dg=`uniform sampler2D dfgLUT;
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
}`,Ng=`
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xg=`#if defined( USE_POINTS_UV )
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
#endif`,$g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,s1=`#ifdef USE_NORMALMAP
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
#endif`,r1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_1=`float getShadowMask() {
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
}`,b1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M1=`#ifdef USE_SKINNING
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
#endif`,w1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S1=`#ifdef USE_SKINNING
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
#endif`,E1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C1=`#ifdef USE_TRANSMISSION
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
#endif`,P1=`#ifdef USE_TRANSMISSION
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F1=`uniform sampler2D t2D;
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`#include <common>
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
}`,V1=`#if DEPTH_PACKING == 3200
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
}`,G1=`#define DISTANCE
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
}`,W1=`#define DISTANCE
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q1=`uniform float scale;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,Z1=`#include <common>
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
}`,j1=`uniform vec3 diffuse;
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
}`,J1=`#define LAMBERT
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
}`,K1=`#define LAMBERT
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
}`,Q1=`#define MATCAP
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
}`,tx=`#define MATCAP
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
}`,ex=`#define NORMAL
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
}`,nx=`#define NORMAL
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
}`,ix=`#define PHONG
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
}`,sx=`#define PHONG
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
}`,rx=`#define STANDARD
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
}`,ox=`#define STANDARD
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
}`,ax=`#define TOON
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
}`,lx=`#define TOON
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
}`,cx=`uniform float size;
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
}`,hx=`uniform vec3 diffuse;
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
}`,ux=`#include <common>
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
}`,fx=`uniform vec3 color;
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
}`,dx=`uniform float rotation;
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
}`,px=`uniform vec3 diffuse;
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
}`,Pe={alphahash_fragment:Um,alphahash_pars_fragment:Fm,alphamap_fragment:km,alphamap_pars_fragment:Om,alphatest_fragment:Bm,alphatest_pars_fragment:zm,aomap_fragment:Hm,aomap_pars_fragment:Vm,batching_pars_vertex:Gm,batching_vertex:Wm,begin_vertex:Xm,beginnormal_vertex:$m,bsdfs:qm,iridescence_fragment:Ym,bumpmap_pars_fragment:Zm,clipping_planes_fragment:jm,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:Km,clipping_planes_vertex:Qm,color_fragment:tg,color_pars_fragment:eg,color_pars_vertex:ng,color_vertex:ig,common:sg,cube_uv_reflection_fragment:rg,defaultnormal_vertex:og,displacementmap_pars_vertex:ag,displacementmap_vertex:lg,emissivemap_fragment:cg,emissivemap_pars_fragment:hg,colorspace_fragment:ug,colorspace_pars_fragment:fg,envmap_fragment:dg,envmap_common_pars_fragment:pg,envmap_pars_fragment:mg,envmap_pars_vertex:gg,envmap_physical_pars_fragment:Ag,envmap_vertex:xg,fog_vertex:yg,fog_pars_vertex:vg,fog_fragment:_g,fog_pars_fragment:bg,gradientmap_pars_fragment:Mg,lightmap_pars_fragment:wg,lights_lambert_fragment:Sg,lights_lambert_pars_fragment:Eg,lights_pars_begin:Tg,lights_toon_fragment:Rg,lights_toon_pars_fragment:Cg,lights_phong_fragment:Pg,lights_phong_pars_fragment:Ig,lights_physical_fragment:Lg,lights_physical_pars_fragment:Dg,lights_fragment_begin:Ng,lights_fragment_maps:Ug,lights_fragment_end:Fg,lightprobes_pars_fragment:kg,logdepthbuf_fragment:Og,logdepthbuf_pars_fragment:Bg,logdepthbuf_pars_vertex:zg,logdepthbuf_vertex:Hg,map_fragment:Vg,map_pars_fragment:Gg,map_particle_fragment:Wg,map_particle_pars_fragment:Xg,metalnessmap_fragment:$g,metalnessmap_pars_fragment:qg,morphinstance_vertex:Yg,morphcolor_vertex:Zg,morphnormal_vertex:jg,morphtarget_pars_vertex:Jg,morphtarget_vertex:Kg,normal_fragment_begin:Qg,normal_fragment_maps:t1,normal_pars_fragment:e1,normal_pars_vertex:n1,normal_vertex:i1,normalmap_pars_fragment:s1,clearcoat_normal_fragment_begin:r1,clearcoat_normal_fragment_maps:o1,clearcoat_pars_fragment:a1,iridescence_pars_fragment:l1,opaque_fragment:c1,packing:h1,premultiplied_alpha_fragment:u1,project_vertex:f1,dithering_fragment:d1,dithering_pars_fragment:p1,roughnessmap_fragment:m1,roughnessmap_pars_fragment:g1,shadowmap_pars_fragment:x1,shadowmap_pars_vertex:y1,shadowmap_vertex:v1,shadowmask_pars_fragment:_1,skinbase_vertex:b1,skinning_pars_vertex:M1,skinning_vertex:w1,skinnormal_vertex:S1,specularmap_fragment:E1,specularmap_pars_fragment:T1,tonemapping_fragment:A1,tonemapping_pars_fragment:R1,transmission_fragment:C1,transmission_pars_fragment:P1,uv_pars_fragment:I1,uv_pars_vertex:L1,uv_vertex:D1,worldpos_vertex:N1,background_vert:U1,background_frag:F1,backgroundCube_vert:k1,backgroundCube_frag:O1,cube_vert:B1,cube_frag:z1,depth_vert:H1,depth_frag:V1,distance_vert:G1,distance_frag:W1,equirect_vert:X1,equirect_frag:$1,linedashed_vert:q1,linedashed_frag:Y1,meshbasic_vert:Z1,meshbasic_frag:j1,meshlambert_vert:J1,meshlambert_frag:K1,meshmatcap_vert:Q1,meshmatcap_frag:tx,meshnormal_vert:ex,meshnormal_frag:nx,meshphong_vert:ix,meshphong_frag:sx,meshphysical_vert:rx,meshphysical_frag:ox,meshtoon_vert:ax,meshtoon_frag:lx,points_vert:cx,points_frag:hx,shadow_vert:ux,shadow_frag:fx,sprite_vert:dx,sprite_frag:px},Gt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new V},probesMax:{value:new V},probesResolution:{value:new V}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},as={basic:{uniforms:Xn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:Xn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:Xn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:Xn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:Xn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:Xn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:Xn([Gt.points,Gt.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:Xn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:Xn([Gt.common,Gt.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:Xn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.meshnormal_vert,fragmentShader:Pe.meshnormal_frag},sprite:{uniforms:Xn([Gt.sprite,Gt.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:Pe.backgroundCube_vert,fragmentShader:Pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distance:{uniforms:Xn([Gt.common,Gt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distance_vert,fragmentShader:Pe.distance_frag},shadow:{uniforms:Xn([Gt.lights,Gt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};as.physical={uniforms:Xn([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};var Sc={r:0,b:0,g:0},mx=new pe,Jd=new ve;Jd.set(-1,0,0,0,1,0,0,0,1);function gx(n,t,e,i,s,r){let o=new Ht(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function p(b){let T=b.isScene===!0?b.background:null;if(T&&T.isTexture){let y=b.backgroundBlurriness>0;T=t.get(T,y)}return T}function x(b){let T=!1,y=p(b);y===null?g(o,a):y&&y.isColor&&(g(y,1),T=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function w(b,T){let y=p(T);y&&(y.isCubeTexture||y.mapping===Qo)?(c===void 0&&(c=new Ge(new _i(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:fr(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,E,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mx.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jd),c.material.toneMapped=ke.getTransfer(y.colorSpace)!==Ze,(h!==y||d!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ge(new Go(2,2),new cn({name:"BackgroundMaterial",uniforms:fr(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:Ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ke.getTransfer(y.colorSpace)!==Ze,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function g(b,T){b.getRGB(Sc,iu(n)),e.buffers.color.setClear(Sc.r,Sc.g,Sc.b,T,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,T=1){o.set(b),a=T,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,g(o,a)},render:x,addToRenderList:w,dispose:m}}function xx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(P,F,H,B,U){let Z=!1,q=d(P,B,H,F);r!==q&&(r=q,c(r.object)),Z=p(P,B,H,U),Z&&x(P,B,H,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(P,F,H,B),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function d(P,F,H,B){let U=B.wireframe===!0,Z=i[F.id];Z===void 0&&(Z={},i[F.id]=Z);let q=P.isInstancedMesh===!0?P.id:0,st=Z[q];st===void 0&&(st={},Z[q]=st);let tt=st[H.id];tt===void 0&&(tt={},st[H.id]=tt);let lt=tt[U];return lt===void 0&&(lt=u(l()),tt[U]=lt),lt}function u(P){let F=[],H=[],B=[];for(let U=0;U<e;U++)F[U]=0,H[U]=0,B[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:B,object:P,attributes:{},index:null}}function p(P,F,H,B){let U=r.attributes,Z=F.attributes,q=0,st=H.getAttributes();for(let tt in st)if(st[tt].location>=0){let at=U[tt],At=Z[tt];if(At===void 0&&(tt==="instanceMatrix"&&P.instanceMatrix&&(At=P.instanceMatrix),tt==="instanceColor"&&P.instanceColor&&(At=P.instanceColor)),at===void 0||at.attribute!==At||At&&at.data!==At.data)return!0;q++}return r.attributesNum!==q||r.index!==B}function x(P,F,H,B){let U={},Z=F.attributes,q=0,st=H.getAttributes();for(let tt in st)if(st[tt].location>=0){let at=Z[tt];at===void 0&&(tt==="instanceMatrix"&&P.instanceMatrix&&(at=P.instanceMatrix),tt==="instanceColor"&&P.instanceColor&&(at=P.instanceColor));let At={};At.attribute=at,at&&at.data&&(At.data=at.data),U[tt]=At,q++}r.attributes=U,r.attributesNum=q,r.index=B}function w(){let P=r.newAttributes;for(let F=0,H=P.length;F<H;F++)P[F]=0}function g(P){m(P,0)}function m(P,F){let H=r.newAttributes,B=r.enabledAttributes,U=r.attributeDivisors;H[P]=1,B[P]===0&&(n.enableVertexAttribArray(P),B[P]=1),U[P]!==F&&(n.vertexAttribDivisor(P,F),U[P]=F)}function b(){let P=r.newAttributes,F=r.enabledAttributes;for(let H=0,B=F.length;H<B;H++)F[H]!==P[H]&&(n.disableVertexAttribArray(H),F[H]=0)}function T(P,F,H,B,U,Z,q){q===!0?n.vertexAttribIPointer(P,F,H,U,Z):n.vertexAttribPointer(P,F,H,B,U,Z)}function y(P,F,H,B){w();let U=B.attributes,Z=H.getAttributes(),q=F.defaultAttributeValues;for(let st in Z){let tt=Z[st];if(tt.location>=0){let lt=U[st];if(lt===void 0&&(st==="instanceMatrix"&&P.instanceMatrix&&(lt=P.instanceMatrix),st==="instanceColor"&&P.instanceColor&&(lt=P.instanceColor)),lt!==void 0){let at=lt.normalized,At=lt.itemSize,Ct=t.get(lt);if(Ct===void 0)continue;let bt=Ct.buffer,Ft=Ct.type,Nt=Ct.bytesPerElement,rt=Ft===n.INT||Ft===n.UNSIGNED_INT||lt.gpuType===Ol;if(lt.isInterleavedBufferAttribute){let ot=lt.data,Et=ot.stride,Wt=lt.offset;if(ot.isInstancedInterleavedBuffer){for(let Lt=0;Lt<tt.locationSize;Lt++)m(tt.location+Lt,ot.meshPerAttribute);P.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Lt=0;Lt<tt.locationSize;Lt++)g(tt.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,bt);for(let Lt=0;Lt<tt.locationSize;Lt++)T(tt.location+Lt,At/tt.locationSize,Ft,at,Et*Nt,(Wt+At/tt.locationSize*Lt)*Nt,rt)}else{if(lt.isInstancedBufferAttribute){for(let ot=0;ot<tt.locationSize;ot++)m(tt.location+ot,lt.meshPerAttribute);P.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let ot=0;ot<tt.locationSize;ot++)g(tt.location+ot);n.bindBuffer(n.ARRAY_BUFFER,bt);for(let ot=0;ot<tt.locationSize;ot++)T(tt.location+ot,At/tt.locationSize,Ft,at,At*Nt,At/tt.locationSize*ot*Nt,rt)}}else if(q!==void 0){let at=q[st];if(at!==void 0)switch(at.length){case 2:n.vertexAttrib2fv(tt.location,at);break;case 3:n.vertexAttrib3fv(tt.location,at);break;case 4:n.vertexAttrib4fv(tt.location,at);break;default:n.vertexAttrib1fv(tt.location,at)}}}}b()}function M(){R();for(let P in i){let F=i[P];for(let H in F){let B=F[H];for(let U in B){let Z=B[U];for(let q in Z)h(Z[q].object),delete Z[q];delete B[U]}}delete i[P]}}function E(P){if(i[P.id]===void 0)return;let F=i[P.id];for(let H in F){let B=F[H];for(let U in B){let Z=B[U];for(let q in Z)h(Z[q].object),delete Z[q];delete B[U]}}delete i[P.id]}function L(P){for(let F in i){let H=i[F];for(let B in H){let U=H[B];if(U[P.id]===void 0)continue;let Z=U[P.id];for(let q in Z)h(Z[q].object),delete Z[q];delete U[P.id]}}}function _(P){for(let F in i){let H=i[F],B=P.isInstancedMesh===!0?P.id:0,U=H[B];if(U!==void 0){for(let Z in U){let q=U[Z];for(let st in q)h(q[st].object),delete q[st];delete U[Z]}delete H[B],Object.keys(H).length===0&&delete i[F]}}}function R(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfObject:_,releaseStatesOfProgram:L,initAttributes:w,enableAttribute:g,disableUnusedAttributes:b}}function yx(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function vx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==Wn&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let _=L===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==ni&&L!==wi&&!_&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(de("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&de("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:x,maxTextureSize:w,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:y,maxSamples:M,samples:E}}function _x(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Kn,a=new ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let x=d.clippingPlanes,w=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!s||x===null||x.length===0||r&&!g)r?h(null):c();else{let b=r?0:i,T=b*4,y=m.clippingState||null;l.value=y,y=h(x,u,T,p);for(let M=0;M!==T;++M)y[M]=e[M];m.clippingState=y,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,p,x){let w=d!==null?d.length:0,g=null;if(w!==0){if(g=l.value,x!==!0||g===null){let m=p+w*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,y=p;T!==w;++T,y+=4)o.copy(d[T]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,g}}var ro=4,bx=6,Mx=20,wx=256,la=new ss,Cd=new Ht,fu=null,du=0,pu=0,mu=!1,Sx=new V,dr=new V,Tc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Sx}=r;fu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),pu=this._renderer.getActiveMipmapLevel(),mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(fu,du,pu),this._renderer.xr.enabled=mu,t.scissorTest=!1,so(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qs||t.mapping===ur?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),pu=this._renderer.getActiveMipmapLevel(),mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:un,minFilter:un,generateMipmaps:!1,type:kn,format:Wn,colorSpace:Co,depthBuffer:!1},s=Pd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pd(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Ex(r)),this._blurMaterial=Ax(r,t,e),this._ggxMaterial=Tx(r,t,e)}return s}_compileMaterial(t){let e=new Ge(new Ae,t);this._renderer.compile(e,la)}_sceneToCubeUV(t,e,i,s,r){let l=new Pn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(Cd),d.toneMapping=Hi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ge(new _i,new ns({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1})));let w=this._backgroundBox,g=w.material,m=!1,b=t.background;b?b.isColor&&(g.color.copy(b),t.background=null,m=!0):(g.color.copy(Cd),m=!0);for(let T=0;T<6;T++){let y=T%3;y===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):y===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let M=this._cubeSize;so(s,y*M,T>2?M:0,M,M),d.setRenderTarget(s),m&&d.render(w,l),d.render(t,l)}d.toneMapping=p,d.autoClear=u,t.background=b}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===qs||t.mapping===ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Id());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;so(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,la)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,p=d*u,{_lodMax:x}=this,w=this._sizeLods[i],g=3*w*(i>x-ro?i-x+ro:0),m=4*(this._cubeSize-w);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=x-e,so(r,g,m,3*w,2*w),s.setRenderTarget(r),s.render(a,la),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-i,so(t,g,m,3*w,2*w),s.setRenderTarget(t),s.render(a,la)}_blur(t,e,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,o),this._blurPass(r,t,i,i,o)}_blurPass(t,e,i,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[s],d=3*h*(s>this._lodMax-ro?s-this._lodMax+ro:0),u=4*(this._cubeSize-h);so(e,d,u,3*h,2*h),o.setRenderTarget(e),o.render(l,la)}};function Ex(n){let t=[],e=[],i=n,s=n-ro+1+bx;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let a=1/(o-2),l=-a,c=1+a,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,p=3,x=new Float32Array(p*u*d),w=new Float32Array(p*u*d);for(let m=0;m<d;m++){let b=m%3*2/3-1,T=m>2?0:-1,y=[b,T,0,b+2/3,T,0,b+2/3,T+1,0,b,T,0,b+2/3,T+1,0,b,T+1,0];x.set(y,p*u*m);for(let M=0;M<u;M++){let E=h[M*2]*2-1,L=h[M*2+1]*2-1;m===0?dr.set(1,L,E):m===1?dr.set(-E,1,-L):m===2?dr.set(-E,L,1):m===3?dr.set(-1,L,-E):m===4?dr.set(-E,-1,L):dr.set(E,L,-1),dr.toArray(w,(m*u+M)*p)}}let g=new Ae;g.setAttribute("position",new He(x,p)),g.setAttribute("outputDirection",new He(w,p)),e.push(new Ge(g,null)),i>ro&&i--}return{lodMeshes:e,sizeLods:t}}function Pd(n,t,e){let i=new _n(n,t,e);return i.texture.mapping=Qo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function so(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Tx(n,t,e){return new cn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:wx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Ax(n,t,e){return new cn({name:"SphericalGaussianBlur",defines:{SAMPLES:Mx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Id(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Ld(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Cc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Ac=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ko(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _i(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:Mi});r.uniforms.tEquirect.value=e;let o=new Ge(s,r),a=e.minFilter;return e.minFilter===rs&&(e.minFilter=un),new Il(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function Rx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Ul||p===Fl)if(t.has(u)){let x=t.get(u).texture;return a(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let w=new Ac(x.height);return w.fromEquirectangularTexture(n,u),t.set(u,w),u.addEventListener("dispose",c),a(w.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let p=u.mapping,x=p===Ul||p===Fl,w=p===qs||p===ur;if(x||w){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Tc(n)),g=x?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let b=u.image;return x&&b&&b.height>0||w&&b&&l(b)?(i===null&&(i=new Tc(n)),g=x?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,p){return p===Ul?u.mapping=qs:p===Fl&&(u.mapping=ur),u}function l(u){let p=0,x=6;for(let w=0;w<x;w++)u[w]!==void 0&&p++;return p===x}function c(u){let p=u.target;p.removeEventListener("dispose",c);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Cx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&or("WebGLRenderer: "+i+" extension not supported."),s}}}function Px(n,t,e,i){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);u.removeEventListener("dispose",o),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)t.update(u[p],n.ARRAY_BUFFER)}function c(d){let u=[],p=d.index,x=d.attributes.position,w=0;if(x===void 0)return;if(p!==null){let b=p.array;w=p.version;for(let T=0,y=b.length;T<y;T+=3){let M=b[T+0],E=b[T+1],L=b[T+2];u.push(M,E,E,L,L,M)}}else{let b=x.array;w=x.version;for(let T=0,y=b.length/3-1;T<y;T+=3){let M=T+0,E=T+1,L=T+2;u.push(M,E,E,L,L,M)}}let g=new(x.count>=65535?Uo:No)(u,1);g.version=w;let m=r.get(d);m&&t.remove(m),r.set(d,g)}function h(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Ix(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*o),e.update(u,i,1)}function c(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*o,p),e.update(u,i,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let w=0;for(let g=0;g<p;g++)w+=u[g];e.update(w,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Lx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ge("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Dx(n,t,e){let i=new WeakMap,s=new je;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let R=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],T=0;p===!0&&(T=1),x===!0&&(T=2),w===!0&&(T=3);let y=a.attributes.position.count*T,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*M*4*d),L=new Lo(E,y,M,d);L.type=wi,L.needsUpdate=!0;let _=T*4;for(let C=0;C<d;C++){let P=g[C],F=m[C],H=b[C],B=y*M*4*C;for(let U=0;U<P.count;U++){let Z=U*_;p===!0&&(s.fromBufferAttribute(P,U),E[B+Z+0]=s.x,E[B+Z+1]=s.y,E[B+Z+2]=s.z,E[B+Z+3]=0),x===!0&&(s.fromBufferAttribute(F,U),E[B+Z+4]=s.x,E[B+Z+5]=s.y,E[B+Z+6]=s.z,E[B+Z+7]=0),w===!0&&(s.fromBufferAttribute(H,U),E[B+Z+8]=s.x,E[B+Z+9]=s.y,E[B+Z+10]=s.z,E[B+Z+11]=H.itemSize===4?s.w:1)}}u={count:d,texture:L,size:new Vt(y,M)},i.set(a,u),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let w=0;w<c.length;w++)p+=c[w];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Nx(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Ux={[Bh]:"LINEAR_TONE_MAPPING",[zh]:"REINHARD_TONE_MAPPING",[Hh]:"CINEON_TONE_MAPPING",[Ko]:"ACES_FILMIC_TONE_MAPPING",[Gh]:"AGX_TONE_MAPPING",[Wh]:"NEUTRAL_TONE_MAPPING",[Vh]:"CUSTOM_TONE_MAPPING"};function Fx(n,t,e,i,s,r){let o=new _n(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new Ae;c.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new we([0,2,0,0,2,0],2));let h=new yl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ge(c,h),u=new ss(-1,1,1,-1,0,1),p=null,x=null,w=!1,g,m=null,b=[],T=!1;this.setSize=function(y,M){o.setSize(y,M),a!==null&&a.setSize(y,M),l!==null&&l.setSize(y,M);for(let E=0;E<b.length;E++){let L=b[E];L.setSize&&L.setSize(y,M)}},this.setEffects=function(y){b=y,T=b.length>0&&b[0].isRenderPass===!0;let M=o.width,E=o.height;b.length>0&&a===null&&(a=new _n(M,E,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(M,E,{type:kn,depthBuffer:!1,stencilBuffer:!1}));for(let L=0;L<b.length;L++){let _=b[L];_.setSize&&_.setSize(M,E)}},this.begin=function(y,M){if(w||y.toneMapping===Hi&&b.length===0)return!1;if(m=M,M!==null){let E=M.width,L=M.height;(o.width!==E||o.height!==L)&&this.setSize(E,L)}return T===!1&&y.setRenderTarget(o),g=y.toneMapping,y.toneMapping=Hi,!0},this.hasRenderPass=function(){return T},this.end=function(y,M){y.toneMapping=g,w=!0;let E=o,L=a;for(let _=0;_<b.length;_++){let R=b[_];R.enabled!==!1&&(R.render(y,L,E,M),R.needsSwap!==!1&&(E=L,L=L===a?l:a))}if(p!==y.outputColorSpace||x!==y.toneMapping){p=y.outputColorSpace,x=y.toneMapping,h.defines={},ke.getTransfer(p)===Ze&&(h.defines.SRGB_TRANSFER="");let _=Ux[x];_&&(h.defines[_]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=E.texture,y.setRenderTarget(m),y.render(d,u),m=null,w=!1},this.isCompositing=function(){return w},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Kd=new Un,yu=new Fs(1,1),Qd=new Lo,tp=new ul,ep=new ko,Dd=[],Nd=[],Ud=new Float32Array(16),Fd=new Float32Array(9),kd=new Float32Array(4);function ao(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Dd[s];if(r===void 0&&(r=new Float32Array(s),Dd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function En(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Pc(n,t){let e=Nd[t];e===void 0&&(e=new Int32Array(t),Nd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function kx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;n.uniform2fv(this.addr,t),Tn(e,t)}}function Bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(En(e,t))return;n.uniform3fv(this.addr,t),Tn(e,t)}}function zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;n.uniform4fv(this.addr,t),Tn(e,t)}}function Hx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(En(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Tn(e,t)}else{if(En(e,i))return;kd.set(i),n.uniformMatrix2fv(this.addr,!1,kd),Tn(e,i)}}function Vx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(En(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Tn(e,t)}else{if(En(e,i))return;Fd.set(i),n.uniformMatrix3fv(this.addr,!1,Fd),Tn(e,i)}}function Gx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(En(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Tn(e,t)}else{if(En(e,i))return;Ud.set(i),n.uniformMatrix4fv(this.addr,!1,Ud),Tn(e,i)}}function Wx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;n.uniform2iv(this.addr,t),Tn(e,t)}}function $x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;n.uniform3iv(this.addr,t),Tn(e,t)}}function qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;n.uniform4iv(this.addr,t),Tn(e,t)}}function Yx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;n.uniform2uiv(this.addr,t),Tn(e,t)}}function jx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;n.uniform3uiv(this.addr,t),Tn(e,t)}}function Jx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;n.uniform4uiv(this.addr,t),Tn(e,t)}}function Kx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(yu.compareFunction=e.isReversedDepthBuffer()?wc:Mc,r=yu):r=Kd,e.setTexture2D(t||r,s)}function Qx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||tp,s)}function ty(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||ep,s)}function ey(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Qd,s)}function ny(n){switch(n){case 5126:return kx;case 35664:return Ox;case 35665:return Bx;case 35666:return zx;case 35674:return Hx;case 35675:return Vx;case 35676:return Gx;case 5124:case 35670:return Wx;case 35667:case 35671:return Xx;case 35668:case 35672:return $x;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return Zx;case 36295:return jx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ey}}function iy(n,t){n.uniform1fv(this.addr,t)}function sy(n,t){let e=ao(t,this.size,2);n.uniform2fv(this.addr,e)}function ry(n,t){let e=ao(t,this.size,3);n.uniform3fv(this.addr,e)}function oy(n,t){let e=ao(t,this.size,4);n.uniform4fv(this.addr,e)}function ay(n,t){let e=ao(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ly(n,t){let e=ao(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function cy(n,t){let e=ao(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function hy(n,t){n.uniform1iv(this.addr,t)}function uy(n,t){n.uniform2iv(this.addr,t)}function fy(n,t){n.uniform3iv(this.addr,t)}function dy(n,t){n.uniform4iv(this.addr,t)}function py(n,t){n.uniform1uiv(this.addr,t)}function my(n,t){n.uniform2uiv(this.addr,t)}function gy(n,t){n.uniform3uiv(this.addr,t)}function xy(n,t){n.uniform4uiv(this.addr,t)}function yy(n,t,e){let i=this.cache,s=t.length,r=Pc(e,s);En(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=yu:o=Kd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function vy(n,t,e){let i=this.cache,s=t.length,r=Pc(e,s);En(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||tp,r[o])}function _y(n,t,e){let i=this.cache,s=t.length,r=Pc(e,s);En(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ep,r[o])}function by(n,t,e){let i=this.cache,s=t.length,r=Pc(e,s);En(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Qd,r[o])}function My(n){switch(n){case 5126:return iy;case 35664:return sy;case 35665:return ry;case 35666:return oy;case 35674:return ay;case 35675:return ly;case 35676:return cy;case 5124:case 35670:return hy;case 35667:case 35671:return uy;case 35668:case 35672:return fy;case 35669:case 35673:return dy;case 5125:return py;case 36294:return my;case 36295:return gy;case 36296:return xy;case 35678:case 36198:case 36298:case 36306:case 35682:return yy;case 35679:case 36299:case 36307:return vy;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return by}}var vu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ny(e.type)}},_u=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=My(e.type)}},bu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},gu=/(\w+)(\])?(\[|\.)?/g;function Od(n,t){n.seq.push(t),n.map[t.id]=t}function wy(n,t,e){let i=n.name,s=i.length;for(gu.lastIndex=0;;){let r=gu.exec(i),o=gu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Od(e,c===void 0?new vu(a,n,t):new _u(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new bu(a),Od(e,d)),e=d}}}var oo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);wy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Bd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Sy=37297,Ey=0;function Ty(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var zd=new ve;function Ay(n){ke._getMatrix(zd,ke.workingColorSpace,n);let t=`mat3( ${zd.elements.map(e=>e.toFixed(4))} )`;switch(ke.getTransfer(n)){case Po:return[t,"LinearTransferOETF"];case Ze:return[t,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Hd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ty(n.getShaderSource(t),a)}else return r}function Ry(n,t){let e=Ay(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Cy={[Bh]:"Linear",[zh]:"Reinhard",[Hh]:"Cineon",[Ko]:"ACESFilmic",[Gh]:"AgX",[Wh]:"Neutral",[Vh]:"Custom"};function Py(n,t){let e=Cy[t];return e===void 0?(de("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ec=new V;function Iy(){ke.getLuminanceCoefficients(Ec);let n=Ec.x.toFixed(4),t=Ec.y.toFixed(4),e=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ly(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function Dy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ny(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ha(n){return n!==""}function Vd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mu(n){return n.replace(Uy,ky)}var Fy=new Map;function ky(n,t){let e=Pe[t];if(e===void 0){let i=Fy.get(t);if(i!==void 0)e=Pe[i],de('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Mu(e)}var Oy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wd(n){return n.replace(Oy,By)}function By(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var zy={[hr]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};function Hy(n){return zy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vy={[qs]:"ENVMAP_TYPE_CUBE",[ur]:"ENVMAP_TYPE_CUBE",[Qo]:"ENVMAP_TYPE_CUBE_UV"};function Gy(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Vy[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Wy={[ur]:"ENVMAP_MODE_REFRACTION"};function Xy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Wy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $y={[Nl]:"ENVMAP_BLENDING_MULTIPLY",[ld]:"ENVMAP_BLENDING_MIX",[cd]:"ENVMAP_BLENDING_ADD"};function qy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":$y[n.combine]||"ENVMAP_BLENDING_NONE"}function Yy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Zy(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Hy(e),c=Gy(e),h=Xy(e),d=qy(e),u=Yy(e),p=Ly(e),x=Dy(r),w=s.createProgram(),g,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ha).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ha).join(`
`),m.length>0&&(m+=`
`)):(g=[Xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),m=[Xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?Pe.tonemapping_pars_fragment:"",e.toneMapping!==Hi?Py("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Pe.colorspace_pars_fragment,Ry("linearToOutputTexel",e.outputColorSpace),Iy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ha).join(`
`)),o=Mu(o),o=Vd(o,e),o=Gd(o,e),a=Mu(a),a=Vd(a,e),a=Gd(a,e),o=Wd(o),a=Wd(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=b+g+o,y=b+m+a,M=Bd(s,s.VERTEX_SHADER,T),E=Bd(s,s.FRAGMENT_SHADER,y);s.attachShader(w,M),s.attachShader(w,E),e.index0AttributeName!==void 0?s.bindAttribLocation(w,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function L(P){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(w)||"",H=s.getShaderInfoLog(M)||"",B=s.getShaderInfoLog(E)||"",U=F.trim(),Z=H.trim(),q=B.trim(),st=!0,tt=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(st=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,w,M,E);else{let lt=Hd(s,M,"vertex"),at=Hd(s,E,"fragment");ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+lt+`
`+at)}else U!==""?de("WebGLProgram: Program Info Log:",U):(Z===""||q==="")&&(tt=!1);tt&&(P.diagnostics={runnable:st,programLog:U,vertexShader:{log:Z,prefix:g},fragmentShader:{log:q,prefix:m}})}s.deleteShader(M),s.deleteShader(E),_=new oo(s,w),R=Ny(s,w)}let _;this.getUniforms=function(){return _===void 0&&L(this),_};let R;this.getAttributes=function(){return R===void 0&&L(this),R};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(w,Sy)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ey++,this.cacheKey=t,this.usedTimes=1,this.program=w,this.vertexShader=M,this.fragmentShader=E,this}var jy=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Su(t),e.set(t,i)),i}},Su=class{constructor(t){this.id=jy++,this.code=t,this.usedTimes=0}};function Jy(n){return n===Zs||n===ra||n===oa}function Ky(n,t,e,i,s,r){let o=new Yr,a=new wu,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function w(_,R,C,P,F,H){let B=P.fog,U=F.geometry,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,st=t.get(_.envMap||Z,q),tt=st&&st.mapping===Qo?st.image.height:null,lt=p[_.type];_.precision!==null&&(u=i.getMaxPrecision(_.precision),u!==_.precision&&de("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let at=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,At=at!==void 0?at.length:0,Ct=0;U.morphAttributes.position!==void 0&&(Ct=1),U.morphAttributes.normal!==void 0&&(Ct=2),U.morphAttributes.color!==void 0&&(Ct=3);let bt,Ft,Nt,rt;if(lt){let dt=as[lt];bt=dt.vertexShader,Ft=dt.fragmentShader}else{bt=_.vertexShader,Ft=_.fragmentShader;let dt=a.getVertexShaderStage(_),z=a.getFragmentShaderStage(_);a.update(_,dt,z),Nt=dt.id,rt=z.id}let ot=n.getRenderTarget(),Et=n.state.buffers.depth.getReversed(),Wt=F.isInstancedMesh===!0,Lt=F.isBatchedMesh===!0,Xt=!!_.map,Ee=!!_.matcap,fe=!!st,kt=!!_.aoMap,Ot=!!_.lightMap,gt=!!_.bumpMap&&_.wireframe===!1,qt=!!_.normalMap,he=!!_.displacementMap,Kt=!!_.emissiveMap,te=!!_.metalnessMap,ee=!!_.roughnessMap,X=_.anisotropy>0,Me=_.clearcoat>0,xe=_.dispersion>0,D=_.retroreflectivity>0,f=_.iridescence>0,S=_.sheen>0,A=_.transmission>0,k=X&&!!_.anisotropyMap,K=Me&&!!_.clearcoatMap,et=Me&&!!_.clearcoatNormalMap,$=Me&&!!_.clearcoatRoughnessMap,j=f&&!!_.iridescenceMap,vt=f&&!!_.iridescenceThicknessMap,Bt=S&&!!_.sheenColorMap,Pt=S&&!!_.sheenRoughnessMap,Mt=!!_.specularMap,Ut=!!_.specularColorMap,O=!!_.specularIntensityMap,ct=A&&!!_.transmissionMap,N=A&&!!_.thicknessMap,it=!!_.gradientMap,Y=!!_.alphaMap,Q=_.alphaTest>0,pt=!!_.alphaHash,nt=!!_.extensions,It=Hi;_.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(It=n.toneMapping);let W={shaderID:lt,shaderType:_.type,shaderName:_.name,vertexShader:bt,fragmentShader:Ft,defines:_.defines,customVertexShaderID:Nt,customFragmentShaderID:rt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:Lt,batchingColor:Lt&&F._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&F.instanceColor!==null,instancingMorph:Wt&&F.morphTexture!==null,outputColorSpace:ot===null?n.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:ke.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Xt,matcap:Ee,envMap:fe,envMapMode:fe&&st.mapping,envMapCubeUVHeight:tt,aoMap:kt,lightMap:Ot,bumpMap:gt,normalMap:qt,displacementMap:he,emissiveMap:Kt,normalMapObjectSpace:qt&&_.normalMapType===fd,normalMapTangentSpace:qt&&_.normalMapType===bc,packedNormalMap:qt&&_.normalMapType===bc&&Jy(_.normalMap.format),metalnessMap:te,roughnessMap:ee,anisotropy:X,anisotropyMap:k,clearcoat:Me,clearcoatMap:K,clearcoatNormalMap:et,clearcoatRoughnessMap:$,dispersion:xe,retroreflection:D,iridescence:f,iridescenceMap:j,iridescenceThicknessMap:vt,sheen:S,sheenColorMap:Bt,sheenRoughnessMap:Pt,specularMap:Mt,specularColorMap:Ut,specularIntensityMap:O,transmission:A,transmissionMap:ct,thicknessMap:N,gradientMap:it,opaque:_.transparent===!1&&_.blending===Xs&&_.alphaToCoverage===!1,alphaMap:Y,alphaTest:Q,alphaHash:pt,combine:_.combine,mapUv:Xt&&x(_.map.channel),aoMapUv:kt&&x(_.aoMap.channel),lightMapUv:Ot&&x(_.lightMap.channel),bumpMapUv:gt&&x(_.bumpMap.channel),normalMapUv:qt&&x(_.normalMap.channel),displacementMapUv:he&&x(_.displacementMap.channel),emissiveMapUv:Kt&&x(_.emissiveMap.channel),metalnessMapUv:te&&x(_.metalnessMap.channel),roughnessMapUv:ee&&x(_.roughnessMap.channel),anisotropyMapUv:k&&x(_.anisotropyMap.channel),clearcoatMapUv:K&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:et&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&x(_.sheenRoughnessMap.channel),specularMapUv:Mt&&x(_.specularMap.channel),specularColorMapUv:Ut&&x(_.specularColorMap.channel),specularIntensityMapUv:O&&x(_.specularIntensityMap.channel),transmissionMapUv:ct&&x(_.transmissionMap.channel),thicknessMapUv:N&&x(_.thicknessMap.channel),alphaMapUv:Y&&x(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(qt||X),vertexNormals:!!U.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!U.attributes.uv&&(Xt||Y),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||U.attributes.normal===void 0&&qt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Et,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Ct,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:H.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:It,decodeVideoTexture:Xt&&_.map.isVideoTexture===!0&&ke.getTransfer(_.map.colorSpace)===Ze,decodeVideoTextureEmissive:Kt&&_.emissiveMap.isVideoTexture===!0&&ke.getTransfer(_.emissiveMap.colorSpace)===Ze,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===bi,flipSided:_.side===Fn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:nt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&_.extensions.multiDraw===!0||Lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return W.vertexUv1s=l.has(1),W.vertexUv2s=l.has(2),W.vertexUv3s=l.has(3),l.clear(),W}function g(_){let R=[];if(_.shaderID?R.push(_.shaderID):(R.push(_.customVertexShaderID),R.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)R.push(C),R.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(m(R,_),b(R,_),R.push(n.outputColorSpace)),R.push(_.customProgramCacheKey),R.join()}function m(_,R){_.push(R.precision),_.push(R.outputColorSpace),_.push(R.envMapMode),_.push(R.envMapCubeUVHeight),_.push(R.mapUv),_.push(R.alphaMapUv),_.push(R.lightMapUv),_.push(R.aoMapUv),_.push(R.bumpMapUv),_.push(R.normalMapUv),_.push(R.displacementMapUv),_.push(R.emissiveMapUv),_.push(R.metalnessMapUv),_.push(R.roughnessMapUv),_.push(R.anisotropyMapUv),_.push(R.clearcoatMapUv),_.push(R.clearcoatNormalMapUv),_.push(R.clearcoatRoughnessMapUv),_.push(R.iridescenceMapUv),_.push(R.iridescenceThicknessMapUv),_.push(R.sheenColorMapUv),_.push(R.sheenRoughnessMapUv),_.push(R.specularMapUv),_.push(R.specularColorMapUv),_.push(R.specularIntensityMapUv),_.push(R.transmissionMapUv),_.push(R.thicknessMapUv),_.push(R.combine),_.push(R.fogExp2),_.push(R.sizeAttenuation),_.push(R.morphTargetsCount),_.push(R.morphAttributeCount),_.push(R.numSunLights),_.push(R.numDirLights),_.push(R.numPointLights),_.push(R.numSpotLights),_.push(R.numSpotLightMaps),_.push(R.numHemiLights),_.push(R.numRectAreaLights),_.push(R.numSunLightShadows),_.push(R.numDirLightShadows),_.push(R.numPointLightShadows),_.push(R.numSpotLightShadows),_.push(R.numSpotLightShadowsWithMaps),_.push(R.numLightProbes),_.push(R.shadowMapType),_.push(R.toneMapping),_.push(R.numClippingPlanes),_.push(R.numClipIntersection),_.push(R.depthPacking)}function b(_,R){o.disableAll(),R.instancing&&o.enable(0),R.instancingColor&&o.enable(1),R.instancingMorph&&o.enable(2),R.matcap&&o.enable(3),R.envMap&&o.enable(4),R.normalMapObjectSpace&&o.enable(5),R.normalMapTangentSpace&&o.enable(6),R.clearcoat&&o.enable(7),R.iridescence&&o.enable(8),R.alphaTest&&o.enable(9),R.vertexColors&&o.enable(10),R.vertexAlphas&&o.enable(11),R.vertexUv1s&&o.enable(12),R.vertexUv2s&&o.enable(13),R.vertexUv3s&&o.enable(14),R.vertexTangents&&o.enable(15),R.anisotropy&&o.enable(16),R.alphaHash&&o.enable(17),R.batching&&o.enable(18),R.dispersion&&o.enable(19),R.retroreflection&&o.enable(24),R.batchingColor&&o.enable(20),R.gradientMap&&o.enable(21),R.packedNormalMap&&o.enable(22),R.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),R.numLightProbeGrids>0&&o.enable(22),R.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function T(_){let R=p[_.type],C;if(R){let P=as[R];C=Td.clone(P.uniforms)}else C=_.uniforms;return C}function y(_,R){let C=h.get(R);return C!==void 0?++C.usedTimes:(C=new Zy(n,R,_,s),c.push(C),h.set(R,C)),C}function M(_){if(--_.usedTimes===0){let R=c.indexOf(_);c[R]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function L(){a.dispose()}return{getParameters:w,getProgramCacheKey:g,getUniforms:T,acquireProgram:y,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:L}}function Qy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function tv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function $d(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function qd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,x,w,g,m){let b=n[t];return b===void 0?(b={id:u.id,object:u,geometry:p,material:x,materialVariant:o(u),groupOrder:w,renderOrder:u.renderOrder,z:g,group:m},n[t]=b):(b.id=u.id,b.object=u,b.geometry=p,b.material=x,b.materialVariant=o(u),b.groupOrder=w,b.renderOrder=u.renderOrder,b.z=g,b.group=m),t++,b}function l(u,p,x,w,g,m,b){b.reversedDepth===!0&&(g=-g);let T=a(u,p,x,w,g,m);x.transmission>0?i.push(T):x.transparent===!0?s.push(T):e.push(T)}function c(u,p,x,w,g,m){let b=a(u,p,x,w,g,m);x.transmission>0?i.unshift(b):x.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,p){e.length>1&&e.sort(u||tv),i.length>1&&i.sort(p||$d),s.length>1&&s.sort(p||$d)}function d(){for(let u=t,p=n.length;u<p;u++){let x=n[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function ev(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new qd,n.set(i,[o])):s>=r.length?(o=new qd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function nv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Ht};break;case"SpotLight":e={position:new V,direction:new V,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function iv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var sv=0;function rv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ov(n){let t=new nv,e=iv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let s=new V,r=new pe,o=new pe;function a(c){let h=0,d=0,u=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let p=0,x=0,w=0,g=0,m=0,b=0,T=0,y=0,M=0,E=0,L=0,_=0,R=0,C=0;c.sort(rv);for(let F=0,H=c.length;F<H;F++){let B=c[F],U=B.color,Z=B.intensity,q=B.distance,st=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Zs?st=B.shadow.map.texture:st=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=U.r*Z,d+=U.g*Z,u+=U.b*Z;else if(B.isLightProbe){for(let tt=0;tt<9;tt++)i.probe[tt].addScaledVector(B.sh.coefficients[tt],Z);C++}else if(B.isSunLight){let tt=t.get(B);if(tt.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let lt=B.shadow,at=e.get(B);at.shadowIntensity=lt.intensity,at.shadowBias=lt.bias,at.shadowNormalBias=lt.normalBias,at.shadowRadius=lt.radius,at.shadowMapSize.copy(lt.mapSize).multiply(lt.getFrameExtents()),i.sunShadow[x]=at,i.sunShadowMap[x]=st;let At=lt.getViewportCount();for(let Ct=0;Ct<At;Ct++)i.sunShadowMatrix[w+Ct]=lt.getMatrix(Ct),i.sunShadowCascade[w+Ct]=lt._cascadeData[Ct];w+=At,x++}i.sun[p]=tt,p++}else if(B.isDirectionalLight){let tt=t.get(B);if(tt.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let lt=B.shadow,at=e.get(B);at.shadowIntensity=lt.intensity,at.shadowBias=lt.bias,at.shadowNormalBias=lt.normalBias,at.shadowRadius=lt.radius,at.shadowMapSize=lt.mapSize,i.directionalShadow[g]=at,i.directionalShadowMap[g]=st,i.directionalShadowMatrix[g]=B.shadow.matrix,M++}i.directional[g]=tt,g++}else if(B.isSpotLight){let tt=t.get(B);tt.position.setFromMatrixPosition(B.matrixWorld),tt.color.copy(U).multiplyScalar(Z),tt.distance=q,tt.coneCos=Math.cos(B.angle),tt.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),tt.decay=B.decay,i.spot[b]=tt;let lt=B.shadow;if(B.map&&(i.spotLightMap[_]=B.map,_++,lt.updateMatrices(B),B.castShadow&&R++),i.spotLightMatrix[b]=lt.matrix,B.castShadow){let at=e.get(B);at.shadowIntensity=lt.intensity,at.shadowBias=lt.bias,at.shadowNormalBias=lt.normalBias,at.shadowRadius=lt.radius,at.shadowMapSize=lt.mapSize,i.spotShadow[b]=at,i.spotShadowMap[b]=st,L++}b++}else if(B.isRectAreaLight){let tt=t.get(B);tt.color.copy(U).multiplyScalar(Z),tt.halfWidth.set(B.width*.5,0,0),tt.halfHeight.set(0,B.height*.5,0),i.rectArea[T]=tt,T++}else if(B.isPointLight){let tt=t.get(B);if(tt.color.copy(B.color).multiplyScalar(B.intensity),tt.distance=B.distance,tt.decay=B.decay,B.castShadow){let lt=B.shadow,at=e.get(B);at.shadowIntensity=lt.intensity,at.shadowBias=lt.bias,at.shadowNormalBias=lt.normalBias,at.shadowRadius=lt.radius,at.shadowMapSize=lt.mapSize,at.shadowCameraNear=lt.camera.near,at.shadowCameraFar=lt.camera.far,i.pointShadow[m]=at,i.pointShadowMap[m]=st,i.pointShadowMatrix[m]=B.shadow.matrix,E++}i.point[m]=tt,m++}else if(B.isHemisphereLight){let tt=t.get(B);tt.skyColor.copy(B.color).multiplyScalar(Z),tt.groundColor.copy(B.groundColor).multiplyScalar(Z),i.hemi[y]=tt,y++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Gt.LTC_FLOAT_1,i.rectAreaLTC2=Gt.LTC_FLOAT_2):(i.rectAreaLTC1=Gt.LTC_HALF_1,i.rectAreaLTC2=Gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let P=i.hash;(P.sunLength!==p||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==b||P.rectAreaLength!==T||P.hemiLength!==y||P.numSunShadows!==x||P.numDirectionalShadows!==M||P.numPointShadows!==E||P.numSpotShadows!==L||P.numSpotMaps!==_||P.numLightProbes!==C)&&(i.sun.length=p,i.directional.length=g,i.spot.length=b,i.rectArea.length=T,i.point.length=m,i.hemi.length=y,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=L,i.spotShadowMap.length=L,i.spotLightMatrix.length=L+_-R,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=C,P.sunLength=p,P.directionalLength=g,P.pointLength=m,P.spotLength=b,P.rectAreaLength=T,P.hemiLength=y,P.numSunShadows=x,P.numDirectionalShadows=M,P.numPointShadows=E,P.numSpotShadows=L,P.numSpotMaps=_,P.numLightProbes=C,i.version=sv++)}function l(c,h){let d=0,u=0,p=0,x=0,w=0,g=0,m=h.matrixWorldInverse;for(let b=0,T=c.length;b<T;b++){let y=c[b];if(y.isSunLight){let M=i.sun[d];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(y.isSpotLight){let M=i.spot[x];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),x++}else if(y.isRectAreaLight){let M=i.rectArea[w];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),w++}else if(y.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function Yd(n){let t=new ov(n),e=[],i=[],s=[];function r(u){d.camera=u,e.length=0,i.length=0,s.length=0}function o(u){e.push(u)}function a(u){i.push(u)}function l(u){s.push(u)}function c(){t.setup(e)}function h(u){t.setupView(e,u)}let d={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function av(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Yd(n),t.set(s,[a])):r>=o.length?(a=new Yd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cv=`uniform sampler2D shadow_pass;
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
}`,hv=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],uv=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Zd=new pe,ca=new V,xu=new V;function fv(n,t,e){let i=new jr,s=new Vt,r=new Vt,o=new je,a=new Jr,l=new vl,c={},h=e.maxTextureSize,d={[Ws]:Fn,[Fn]:Ws,[bi]:bi},u=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:lv,fragmentShader:cv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ae;x.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Ge(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hr;let m=this.type;this.render=function(E,L,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Xf&&(de("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hr);let R=n.getRenderTarget(),C=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Mi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=m!==this.type;H&&L.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(U=>U.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,U=E.length;B<U;B++){let Z=E[B],q=Z.shadow;if(q===void 0){de("WebGLShadowMap:",Z,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let st=q.getFrameExtents();s.multiply(st),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,q.mapSize.y=r.y));let tt=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=tt,q.map===null||H===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Qr){if(Z.isPointLight){de("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new _n(s.x,s.y,{format:Zs,type:kn,minFilter:un,magFilter:un,generateMipmaps:!1}),q.map.texture.name=Z.name+".shadowMap",q.map.depthTexture=new Fs(s.x,s.y,wi),q.map.depthTexture.name=Z.name+".shadowMapDepth",q.map.depthTexture.format=Qi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=In,q.map.depthTexture.magFilter=In}else Z.isPointLight?(q.map=new Ac(s.x),q.map.depthTexture=new gl(s.x,Vi)):(q.map=new _n(s.x,s.y),q.map.depthTexture=new Fs(s.x,s.y,Vi)),q.map.depthTexture.name=Z.name+".shadowMap",q.map.depthTexture.format=Qi,this.type===hr?(q.map.depthTexture.compareFunction=tt?wc:Mc,q.map.depthTexture.minFilter=un,q.map.depthTexture.magFilter=un):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=In,q.map.depthTexture.magFilter=In);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let lt=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();Z.isPointLight!==!0&&q.updateMatrices(Z,_);for(let at=0;at<lt;at++){let At=q.getCamera(at);if(Z.isPointLight){let Ct=q.camera,bt=q.matrix,Ft=Z.distance||Ct.far;Ft!==Ct.far&&(Ct.far=Ft,Ct.updateProjectionMatrix()),ca.setFromMatrixPosition(Z.matrixWorld),Ct.position.copy(ca),xu.copy(Ct.position),xu.add(hv[at]),Ct.up.copy(uv[at]),Ct.lookAt(xu),Ct.updateMatrixWorld(),bt.makeTranslation(-ca.x,-ca.y,-ca.z),Zd.multiplyMatrices(Ct.projectionMatrix,Ct.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Zd,Ct.coordinateSystem,Ct.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,at),n.clear();else{at===0&&(n.setRenderTarget(q.map),n.clear());let Ct=q.getViewport(at);o.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),F.viewport(o)}i=q.getFrustum(at),y(L,_,At,Z,this.type)}q.isPointLightShadow!==!0&&this.type===Qr&&b(q,_),q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(R,C,P)};function b(E,L){let _=t.update(w);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new _n(s.x,s.y,{format:Zs,type:kn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(L,null,_,u,w,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(L,null,_,p,w,null)}function T(E,L,_,R){let C=null,P=_.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)C=P;else if(C=_.isPointLight===!0?l:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let F=C.uuid,H=L.uuid,B=c[F];B===void 0&&(B={},c[F]=B);let U=B[H];U===void 0&&(U=C.clone(),B[H]=U,L.addEventListener("dispose",M)),C=U}if(C.visible=L.visible,C.wireframe=L.wireframe,R===Qr?C.side=L.shadowSide!==null?L.shadowSide:L.side:C.side=L.shadowSide!==null?L.shadowSide:d[L.side],C.alphaMap=L.alphaMap,C.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,C.map=L.map,C.clipShadows=L.clipShadows,C.clippingPlanes=L.clippingPlanes,C.clipIntersection=L.clipIntersection,C.displacementMap=L.displacementMap,C.displacementScale=L.displacementScale,C.displacementBias=L.displacementBias,C.wireframeLinewidth=L.wireframeLinewidth,C.linewidth=L.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=n.properties.get(C);F.light=_}return C}function y(E,L,_,R,C){if(E.visible===!1)return;if(E.layers.test(L.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===Qr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,E.matrixWorld);let H=t.update(E),B=E.material;if(Array.isArray(B)){let U=H.groups;for(let Z=0,q=U.length;Z<q;Z++){let st=U[Z],tt=B[st.materialIndex];if(tt&&tt.visible){let lt=T(E,tt,R,C);E.onBeforeShadow(n,E,L,_,H,lt,st),n.renderBufferDirect(_,null,H,lt,E,st),E.onAfterShadow(n,E,L,_,H,lt,st)}}}else if(B.visible){let U=T(E,B,R,C);E.onBeforeShadow(n,E,L,_,H,U,null),n.renderBufferDirect(_,null,H,U,E,null),E.onAfterShadow(n,E,L,_,H,U,null)}}let F=E.children;for(let H=0,B=F.length;H<B;H++)y(F[H],L,_,R,C)}function M(E){E.target.removeEventListener("dispose",M);for(let _ in c){let R=c[_],C=E.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function dv(n,t){function e(){let N=!1,it=new je,Y=null,Q=new je(0,0,0,0);return{setMask:function(pt){Y!==pt&&!N&&(n.colorMask(pt,pt,pt,pt),Y=pt)},setLocked:function(pt){N=pt},setClear:function(pt,nt,It,W,dt){dt===!0&&(pt*=W,nt*=W,It*=W),it.set(pt,nt,It,W),Q.equals(it)===!1&&(n.clearColor(pt,nt,It,W),Q.copy(it))},reset:function(){N=!1,Y=null,Q.set(-1,0,0,0)}}}function i(){let N=!1,it=!1,Y=null,Q=null,pt=null;return{setReversed:function(nt){if(it!==nt){let It=t.get("EXT_clip_control");nt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),it=nt;let W=pt;pt=null,this.setClear(W)}},getReversed:function(){return it},setTest:function(nt){nt?ot(n.DEPTH_TEST):Et(n.DEPTH_TEST)},setMask:function(nt){Y!==nt&&!N&&(n.depthMask(nt),Y=nt)},setFunc:function(nt){if(it&&(nt=Sd[nt]),Q!==nt){switch(nt){case tl:n.depthFunc(n.NEVER);break;case el:n.depthFunc(n.ALWAYS);break;case nl:n.depthFunc(n.LESS);break;case Gr:n.depthFunc(n.LEQUAL);break;case il:n.depthFunc(n.EQUAL);break;case sl:n.depthFunc(n.GEQUAL);break;case rl:n.depthFunc(n.GREATER);break;case ol:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=nt}},setLocked:function(nt){N=nt},setClear:function(nt){pt!==nt&&(pt=nt,it&&(nt=1-nt),n.clearDepth(nt))},reset:function(){N=!1,Y=null,Q=null,pt=null,it=!1}}}function s(){let N=!1,it=null,Y=null,Q=null,pt=null,nt=null,It=null,W=null,dt=null;return{setTest:function(z){N||(z?ot(n.STENCIL_TEST):Et(n.STENCIL_TEST))},setMask:function(z){it!==z&&!N&&(n.stencilMask(z),it=z)},setFunc:function(z,v,ft){(Y!==z||Q!==v||pt!==ft)&&(n.stencilFunc(z,v,ft),Y=z,Q=v,pt=ft)},setOp:function(z,v,ft){(nt!==z||It!==v||W!==ft)&&(n.stencilOp(z,v,ft),nt=z,It=v,W=ft)},setLocked:function(z){N=z},setClear:function(z){dt!==z&&(n.clearStencil(z),dt=z)},reset:function(){N=!1,it=null,Y=null,Q=null,pt=null,nt=null,It=null,W=null,dt=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u={},p=new WeakMap,x=[],w=null,g=!1,m=null,b=null,T=null,y=null,M=null,E=null,L=null,_=new Ht(0,0,0),R=0,C=!1,P=null,F=null,H=null,B=null,U=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,st=0,tt=n.getParameter(n.VERSION);tt.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(tt)[1]),q=st>=1):tt.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),q=st>=2);let lt=null,at={},At=n.getParameter(n.SCISSOR_BOX),Ct=n.getParameter(n.VIEWPORT),bt=new je().fromArray(At),Ft=new je().fromArray(Ct);function Nt(N,it,Y,Q){let pt=new Uint8Array(4),nt=n.createTexture();n.bindTexture(N,nt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let It=0;It<Y;It++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(it+It,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return nt}let rt={};rt[n.TEXTURE_2D]=Nt(n.TEXTURE_2D,n.TEXTURE_2D,1),rt[n.TEXTURE_CUBE_MAP]=Nt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[n.TEXTURE_2D_ARRAY]=Nt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),rt[n.TEXTURE_3D]=Nt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(n.DEPTH_TEST),o.setFunc(Gr),gt(!1),qt(Uh),ot(n.CULL_FACE),kt(Mi);function ot(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Et(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Wt(N,it){return u[N]!==it?(n.bindFramebuffer(N,it),u[N]=it,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=it),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=it),!0):!1}function Lt(N,it){let Y=x,Q=!1;if(N){Y=p.get(it),Y===void 0&&(Y=[],p.set(it,Y));let pt=N.textures;if(Y.length!==pt.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let nt=0,It=pt.length;nt<It;nt++)Y[nt]=n.COLOR_ATTACHMENT0+nt;Y.length=pt.length,Q=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,Q=!0);Q&&n.drawBuffers(Y)}function Xt(N){return w!==N?(n.useProgram(N),w=N,!0):!1}let Ee={[bs]:n.FUNC_ADD,[$f]:n.FUNC_SUBTRACT,[qf]:n.FUNC_REVERSE_SUBTRACT};Ee[Yf]=n.MIN,Ee[Zf]=n.MAX;let fe={[jf]:n.ZERO,[Ms]:n.ONE,[Jf]:n.SRC_COLOR,[Jo]:n.SRC_ALPHA,[id]:n.SRC_ALPHA_SATURATE,[ed]:n.DST_COLOR,[Qf]:n.DST_ALPHA,[Kf]:n.ONE_MINUS_SRC_COLOR,[Oh]:n.ONE_MINUS_SRC_ALPHA,[nd]:n.ONE_MINUS_DST_COLOR,[td]:n.ONE_MINUS_DST_ALPHA,[sd]:n.CONSTANT_COLOR,[rd]:n.ONE_MINUS_CONSTANT_COLOR,[od]:n.CONSTANT_ALPHA,[ad]:n.ONE_MINUS_CONSTANT_ALPHA};function kt(N,it,Y,Q,pt,nt,It,W,dt,z){if(N===Mi){g===!0&&(Et(n.BLEND),g=!1);return}if(g===!1&&(ot(n.BLEND),g=!0),N!==to){if(N!==m||z!==C){if((b!==bs||M!==bs)&&(n.blendEquation(n.FUNC_ADD),b=bs,M=bs),z)switch(N){case Xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $s:n.blendFunc(n.ONE,n.ONE);break;case Fh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case kh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ge("WebGLState: Invalid blending: ",N);break}else switch(N){case Xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $s:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fh:ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kh:ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ge("WebGLState: Invalid blending: ",N);break}T=null,y=null,E=null,L=null,_.set(0,0,0),R=0,m=N,C=z}return}pt=pt||it,nt=nt||Y,It=It||Q,(it!==b||pt!==M)&&(n.blendEquationSeparate(Ee[it],Ee[pt]),b=it,M=pt),(Y!==T||Q!==y||nt!==E||It!==L)&&(n.blendFuncSeparate(fe[Y],fe[Q],fe[nt],fe[It]),T=Y,y=Q,E=nt,L=It),(W.equals(_)===!1||dt!==R)&&(n.blendColor(W.r,W.g,W.b,dt),_.copy(W),R=dt),m=N,C=!1}function Ot(N,it){N.side===bi?Et(n.CULL_FACE):ot(n.CULL_FACE);let Y=N.side===Fn;it&&(Y=!Y),gt(Y),N.blending===Xs&&N.transparent===!1?kt(Mi):kt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Q=N.stencilWrite;a.setTest(Q),Q&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Kt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ot(n.SAMPLE_ALPHA_TO_COVERAGE):Et(n.SAMPLE_ALPHA_TO_COVERAGE)}function gt(N){P!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),P=N)}function qt(N){N!==Gf?(ot(n.CULL_FACE),N!==F&&(N===Uh?n.cullFace(n.BACK):N===Wf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Et(n.CULL_FACE),F=N}function he(N){N!==H&&(q&&n.lineWidth(N),H=N)}function Kt(N,it,Y){N?(ot(n.POLYGON_OFFSET_FILL),(B!==it||U!==Y)&&(B=it,U=Y,o.getReversed()&&(it=-it),n.polygonOffset(it,Y))):Et(n.POLYGON_OFFSET_FILL)}function te(N){N?ot(n.SCISSOR_TEST):Et(n.SCISSOR_TEST)}function ee(N){N===void 0&&(N=n.TEXTURE0+Z-1),lt!==N&&(n.activeTexture(N),lt=N)}function X(N,it,Y){Y===void 0&&(lt===null?Y=n.TEXTURE0+Z-1:Y=lt);let Q=at[Y];Q===void 0&&(Q={type:void 0,texture:void 0},at[Y]=Q),(Q.type!==N||Q.texture!==it)&&(lt!==Y&&(n.activeTexture(Y),lt=Y),n.bindTexture(N,it||rt[N]),Q.type=N,Q.texture=it)}function Me(){let N=at[lt];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function xe(){try{n.compressedTexImage2D(...arguments)}catch(N){ge("WebGLState:",N)}}function D(){try{n.compressedTexImage3D(...arguments)}catch(N){ge("WebGLState:",N)}}function f(){try{n.texSubImage2D(...arguments)}catch(N){ge("WebGLState:",N)}}function S(){try{n.texSubImage3D(...arguments)}catch(N){ge("WebGLState:",N)}}function A(){try{n.compressedTexSubImage2D(...arguments)}catch(N){ge("WebGLState:",N)}}function k(){try{n.compressedTexSubImage3D(...arguments)}catch(N){ge("WebGLState:",N)}}function K(){try{n.texStorage2D(...arguments)}catch(N){ge("WebGLState:",N)}}function et(){try{n.texStorage3D(...arguments)}catch(N){ge("WebGLState:",N)}}function $(){try{n.texImage2D(...arguments)}catch(N){ge("WebGLState:",N)}}function j(){try{n.texImage3D(...arguments)}catch(N){ge("WebGLState:",N)}}function vt(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function Bt(N,it){d[N]!==it&&(n.pixelStorei(N,it),d[N]=it)}function Pt(N){bt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),bt.copy(N))}function Mt(N){Ft.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Ft.copy(N))}function Ut(N,it){let Y=c.get(it);Y===void 0&&(Y=new WeakMap,c.set(it,Y));let Q=Y.get(N);Q===void 0&&(Q=n.getUniformBlockIndex(it,N.name),Y.set(N,Q))}function O(N,it){let Q=c.get(it).get(N);l.get(it)!==Q&&(n.uniformBlockBinding(it,Q,N.__bindingPointIndex),l.set(it,Q))}function ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},lt=null,at={},u={},p=new WeakMap,x=[],w=null,g=!1,m=null,b=null,T=null,y=null,M=null,E=null,L=null,_=new Ht(0,0,0),R=0,C=!1,P=null,F=null,H=null,B=null,U=null,bt.set(0,0,n.canvas.width,n.canvas.height),Ft.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Et,bindFramebuffer:Wt,drawBuffers:Lt,useProgram:Xt,setBlending:kt,setMaterial:Ot,setFlipSided:gt,setCullFace:qt,setLineWidth:he,setPolygonOffset:Kt,setScissorTest:te,activeTexture:ee,bindTexture:X,unbindTexture:Me,compressedTexImage2D:xe,compressedTexImage3D:D,texImage2D:$,texImage3D:j,pixelStorei:Bt,getParameter:vt,updateUBOMapping:Ut,uniformBlockBinding:O,texStorage2D:K,texStorage3D:et,texSubImage2D:f,texSubImage3D:S,compressedTexSubImage2D:A,compressedTexSubImage3D:k,scissor:Pt,viewport:Mt,reset:ct}}function pv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,h=new WeakMap,d=new Set,u,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(D,f){return x?new OffscreenCanvas(D,f):Io("canvas")}function g(D,f,S){let A=1,k=xe(D);if((k.width>S||k.height>S)&&(A=S/Math.max(k.width,k.height)),A<1)if(typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&D instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&D instanceof ImageBitmap||typeof VideoFrame!="undefined"&&D instanceof VideoFrame){let K=Math.floor(A*k.width),et=Math.floor(A*k.height);u===void 0&&(u=w(K,et));let $=f?w(K,et):u;return $.width=K,$.height=et,$.getContext("2d").drawImage(D,0,0,K,et),de("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+K+"x"+et+")."),$}else return"data"in D&&de("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),D;return D}function m(D){return D.generateMipmaps}function b(D){n.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(D,f,S,A,k,K=!1){if(D!==null){if(n[D]!==void 0)return n[D];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let et;A&&(et=t.get("EXT_texture_norm16"),et||de("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=f;if(f===n.RED&&(S===n.FLOAT&&($=n.R32F),S===n.HALF_FLOAT&&($=n.R16F),S===n.UNSIGNED_BYTE&&($=n.R8),S===n.UNSIGNED_SHORT&&et&&($=et.R16_EXT),S===n.SHORT&&et&&($=et.R16_SNORM_EXT)),f===n.RED_INTEGER&&(S===n.UNSIGNED_BYTE&&($=n.R8UI),S===n.UNSIGNED_SHORT&&($=n.R16UI),S===n.UNSIGNED_INT&&($=n.R32UI),S===n.BYTE&&($=n.R8I),S===n.SHORT&&($=n.R16I),S===n.INT&&($=n.R32I)),f===n.RG&&(S===n.FLOAT&&($=n.RG32F),S===n.HALF_FLOAT&&($=n.RG16F),S===n.UNSIGNED_BYTE&&($=n.RG8),S===n.UNSIGNED_SHORT&&et&&($=et.RG16_EXT),S===n.SHORT&&et&&($=et.RG16_SNORM_EXT)),f===n.RG_INTEGER&&(S===n.UNSIGNED_BYTE&&($=n.RG8UI),S===n.UNSIGNED_SHORT&&($=n.RG16UI),S===n.UNSIGNED_INT&&($=n.RG32UI),S===n.BYTE&&($=n.RG8I),S===n.SHORT&&($=n.RG16I),S===n.INT&&($=n.RG32I)),f===n.RGB_INTEGER&&(S===n.UNSIGNED_BYTE&&($=n.RGB8UI),S===n.UNSIGNED_SHORT&&($=n.RGB16UI),S===n.UNSIGNED_INT&&($=n.RGB32UI),S===n.BYTE&&($=n.RGB8I),S===n.SHORT&&($=n.RGB16I),S===n.INT&&($=n.RGB32I)),f===n.RGBA_INTEGER&&(S===n.UNSIGNED_BYTE&&($=n.RGBA8UI),S===n.UNSIGNED_SHORT&&($=n.RGBA16UI),S===n.UNSIGNED_INT&&($=n.RGBA32UI),S===n.BYTE&&($=n.RGBA8I),S===n.SHORT&&($=n.RGBA16I),S===n.INT&&($=n.RGBA32I)),f===n.RGB&&(S===n.UNSIGNED_SHORT&&et&&($=et.RGB16_EXT),S===n.SHORT&&et&&($=et.RGB16_SNORM_EXT),S===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),S===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),f===n.RGBA){let j=K?Po:ke.getTransfer(k);S===n.FLOAT&&($=n.RGBA32F),S===n.HALF_FLOAT&&($=n.RGBA16F),S===n.UNSIGNED_BYTE&&($=j===Ze?n.SRGB8_ALPHA8:n.RGBA8),S===n.UNSIGNED_SHORT&&et&&($=et.RGBA16_EXT),S===n.SHORT&&et&&($=et.RGBA16_SNORM_EXT),S===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),S===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function M(D,f){let S;return D?f===null||f===Vi||f===no?S=n.DEPTH24_STENCIL8:f===wi?S=n.DEPTH32F_STENCIL8:f===eo&&(S=n.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):f===null||f===Vi||f===no?S=n.DEPTH_COMPONENT24:f===wi?S=n.DEPTH_COMPONENT32F:f===eo&&(S=n.DEPTH_COMPONENT16),S}function E(D,f){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==In&&D.minFilter!==un?Math.log2(Math.max(f.width,f.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?f.mipmaps.length:1}function L(D){let f=D.target;f.removeEventListener("dispose",L),R(f),f.isVideoTexture&&h.delete(f),f.isHTMLTexture&&d.delete(f)}function _(D){let f=D.target;f.removeEventListener("dispose",_),P(f)}function R(D){let f=i.get(D);if(f.__webglInit===void 0)return;let S=D.source,A=p.get(S);if(A){let k=A[f.__cacheKey];k.usedTimes--,k.usedTimes===0&&C(D),Object.keys(A).length===0&&p.delete(S)}i.remove(D)}function C(D){let f=i.get(D);n.deleteTexture(f.__webglTexture);let S=D.source,A=p.get(S);delete A[f.__cacheKey],o.memory.textures--}function P(D){let f=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let A=0;A<6;A++){if(Array.isArray(f.__webglFramebuffer[A]))for(let k=0;k<f.__webglFramebuffer[A].length;k++)n.deleteFramebuffer(f.__webglFramebuffer[A][k]);else n.deleteFramebuffer(f.__webglFramebuffer[A]);f.__webglDepthbuffer&&n.deleteRenderbuffer(f.__webglDepthbuffer[A])}else{if(Array.isArray(f.__webglFramebuffer))for(let A=0;A<f.__webglFramebuffer.length;A++)n.deleteFramebuffer(f.__webglFramebuffer[A]);else n.deleteFramebuffer(f.__webglFramebuffer);if(f.__webglDepthbuffer&&n.deleteRenderbuffer(f.__webglDepthbuffer),f.__webglMultisampledFramebuffer&&n.deleteFramebuffer(f.__webglMultisampledFramebuffer),f.__webglColorRenderbuffer)for(let A=0;A<f.__webglColorRenderbuffer.length;A++)f.__webglColorRenderbuffer[A]&&n.deleteRenderbuffer(f.__webglColorRenderbuffer[A]);f.__webglDepthRenderbuffer&&n.deleteRenderbuffer(f.__webglDepthRenderbuffer)}let S=D.textures;for(let A=0,k=S.length;A<k;A++){let K=i.get(S[A]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(S[A])}i.remove(D)}let F=0;function H(){F=0}function B(){return F}function U(D){F=D}function Z(){let D=F;return D>=s.maxTextures&&de("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,D}function q(D){let f=[];return f.push(D.wrapS),f.push(D.wrapT),f.push(D.wrapR||0),f.push(D.magFilter),f.push(D.minFilter),f.push(D.anisotropy),f.push(D.internalFormat),f.push(D.format),f.push(D.type),f.push(D.generateMipmaps),f.push(D.premultiplyAlpha),f.push(D.flipY),f.push(D.unpackAlignment),f.push(D.colorSpace),f.join()}function st(D,f){let S=i.get(D);if(D.isVideoTexture&&X(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&S.__version!==D.version){let A=D.image;if(A===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(A.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(S,D,f);return}}else D.isExternalTexture&&(S.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,S.__webglTexture,n.TEXTURE0+f)}function tt(D,f){let S=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&S.__version!==D.version){Et(S,D,f);return}else D.isExternalTexture&&(S.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,S.__webglTexture,n.TEXTURE0+f)}function lt(D,f){let S=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&S.__version!==D.version){Et(S,D,f);return}e.bindTexture(n.TEXTURE_3D,S.__webglTexture,n.TEXTURE0+f)}function at(D,f){let S=i.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&S.__version!==D.version){Wt(S,D,f);return}e.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+f)}let At={[Oi]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[al]:n.MIRRORED_REPEAT},Ct={[In]:n.NEAREST,[hd]:n.NEAREST_MIPMAP_NEAREST,[ta]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[kl]:n.LINEAR_MIPMAP_NEAREST,[rs]:n.LINEAR_MIPMAP_LINEAR},bt={[pd]:n.NEVER,[vd]:n.ALWAYS,[md]:n.LESS,[Mc]:n.LEQUAL,[gd]:n.EQUAL,[wc]:n.GEQUAL,[xd]:n.GREATER,[yd]:n.NOTEQUAL};function Ft(D,f){if(f.type===wi&&t.has("OES_texture_float_linear")===!1&&(f.magFilter===un||f.magFilter===kl||f.magFilter===ta||f.magFilter===rs||f.minFilter===un||f.minFilter===kl||f.minFilter===ta||f.minFilter===rs)&&de("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,At[f.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,At[f.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,At[f.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Ct[f.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Ct[f.minFilter]),f.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,bt[f.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(f.magFilter===In||f.minFilter!==ta&&f.minFilter!==rs||f.type===wi&&t.has("OES_texture_float_linear")===!1)return;if(f.anisotropy>1||i.get(f).__currentAnisotropy){let S=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,S.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(f.anisotropy,s.getMaxAnisotropy())),i.get(f).__currentAnisotropy=f.anisotropy}}}function Nt(D,f){let S=!1;D.__webglInit===void 0&&(D.__webglInit=!0,f.addEventListener("dispose",L));let A=f.source,k=p.get(A);k===void 0&&(k={},p.set(A,k));let K=q(f);if(K!==D.__cacheKey){k[K]===void 0&&(k[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,S=!0),k[K].usedTimes++;let et=k[D.__cacheKey];et!==void 0&&(k[D.__cacheKey].usedTimes--,et.usedTimes===0&&C(f)),D.__cacheKey=K,D.__webglTexture=k[K].texture}return S}function rt(D,f,S){return Math.floor(Math.floor(D/S)/f)}function ot(D,f,S,A){let K=D.updateRanges;if(K.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,f.width,f.height,S,A,f.data);else{K.sort((Bt,Pt)=>Bt.start-Pt.start);let et=0;for(let Bt=1;Bt<K.length;Bt++){let Pt=K[et],Mt=K[Bt],Ut=Pt.start+Pt.count,O=rt(Mt.start,f.width,4),ct=rt(Pt.start,f.width,4);Mt.start<=Ut+1&&O===ct&&rt(Mt.start+Mt.count-1,f.width,4)===O?Pt.count=Math.max(Pt.count,Mt.start+Mt.count-Pt.start):(++et,K[et]=Mt)}K.length=et+1;let $=e.getParameter(n.UNPACK_ROW_LENGTH),j=e.getParameter(n.UNPACK_SKIP_PIXELS),vt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,f.width);for(let Bt=0,Pt=K.length;Bt<Pt;Bt++){let Mt=K[Bt],Ut=Math.floor(Mt.start/4),O=Math.ceil(Mt.count/4),ct=Ut%f.width,N=Math.floor(Ut/f.width),it=O,Y=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,ct,N,it,Y,S,A,f.data)}D.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,$),e.pixelStorei(n.UNPACK_SKIP_PIXELS,j),e.pixelStorei(n.UNPACK_SKIP_ROWS,vt)}}function Et(D,f,S){let A=n.TEXTURE_2D;(f.isDataArrayTexture||f.isCompressedArrayTexture)&&(A=n.TEXTURE_2D_ARRAY),f.isData3DTexture&&(A=n.TEXTURE_3D);let k=Nt(D,f),K=f.source;e.bindTexture(A,D.__webglTexture,n.TEXTURE0+S);let et=i.get(K);if(K.version!==et.__version||k===!0){if(e.activeTexture(n.TEXTURE0+S),(typeof ImageBitmap!="undefined"&&f.image instanceof ImageBitmap)===!1){let Y=ke.getPrimaries(ke.workingColorSpace),Q=f.colorSpace===ws?null:ke.getPrimaries(f.colorSpace),pt=f.colorSpace===ws||Y===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,f.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt)}e.pixelStorei(n.UNPACK_ALIGNMENT,f.unpackAlignment);let j=g(f.image,!1,s.maxTextureSize);j=Me(f,j);let vt=r.convert(f.format,f.colorSpace),Bt=r.convert(f.type),Pt=y(f.internalFormat,vt,Bt,f.normalized,f.colorSpace,f.isVideoTexture);Ft(A,f);let Mt,Ut=f.mipmaps,O=f.isVideoTexture!==!0,ct=et.__version===void 0||k===!0,N=K.dataReady,it=E(f,j);if(f.isDepthTexture)Pt=M(f.format===Ys,f.type),ct&&(O?e.texStorage2D(n.TEXTURE_2D,1,Pt,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,Pt,j.width,j.height,0,vt,Bt,null));else if(f.isDataTexture)if(Ut.length>0){O&&ct&&e.texStorage2D(n.TEXTURE_2D,it,Pt,Ut[0].width,Ut[0].height);for(let Y=0,Q=Ut.length;Y<Q;Y++)Mt=Ut[Y],O?N&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,Mt.width,Mt.height,vt,Bt,Mt.data):e.texImage2D(n.TEXTURE_2D,Y,Pt,Mt.width,Mt.height,0,vt,Bt,Mt.data);f.generateMipmaps=!1}else O?(ct&&e.texStorage2D(n.TEXTURE_2D,it,Pt,j.width,j.height),N&&ot(f,j,vt,Bt)):e.texImage2D(n.TEXTURE_2D,0,Pt,j.width,j.height,0,vt,Bt,j.data);else if(f.isCompressedTexture)if(f.isCompressedArrayTexture){O&&ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,it,Pt,Ut[0].width,Ut[0].height,j.depth);for(let Y=0,Q=Ut.length;Y<Q;Y++)if(Mt=Ut[Y],f.format!==Wn)if(vt!==null)if(O){if(N)if(f.layerUpdates.size>0){let pt=ou(Mt.width,Mt.height,f.format,f.type);for(let nt of f.layerUpdates){let It=Mt.data.subarray(nt*pt/Mt.data.BYTES_PER_ELEMENT,(nt+1)*pt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,nt,Mt.width,Mt.height,1,vt,It)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Mt.width,Mt.height,j.depth,vt,Mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,Pt,Mt.width,Mt.height,j.depth,0,Mt.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?N&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Mt.width,Mt.height,j.depth,vt,Bt,Mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Y,Pt,Mt.width,Mt.height,j.depth,0,vt,Bt,Mt.data);f.layerUpdates.size>0&&f.clearLayerUpdates()}else{O&&ct&&e.texStorage2D(n.TEXTURE_2D,it,Pt,Ut[0].width,Ut[0].height);for(let Y=0,Q=Ut.length;Y<Q;Y++)Mt=Ut[Y],f.format!==Wn?vt!==null?O?N&&e.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,Mt.width,Mt.height,vt,Mt.data):e.compressedTexImage2D(n.TEXTURE_2D,Y,Pt,Mt.width,Mt.height,0,Mt.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?N&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,Mt.width,Mt.height,vt,Bt,Mt.data):e.texImage2D(n.TEXTURE_2D,Y,Pt,Mt.width,Mt.height,0,vt,Bt,Mt.data)}else if(f.isDataArrayTexture)if(O){if(ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,it,Pt,j.width,j.height,j.depth),N)if(f.layerUpdates.size>0){let Y=ou(j.width,j.height,f.format,f.type);for(let Q of f.layerUpdates){let pt=j.data.subarray(Q*Y/j.data.BYTES_PER_ELEMENT,(Q+1)*Y/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,j.width,j.height,1,vt,Bt,pt)}f.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,vt,Bt,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,j.width,j.height,j.depth,0,vt,Bt,j.data);else if(f.isData3DTexture)O?(ct&&e.texStorage3D(n.TEXTURE_3D,it,Pt,j.width,j.height,j.depth),N&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,vt,Bt,j.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,j.width,j.height,j.depth,0,vt,Bt,j.data);else if(f.isFramebufferTexture){if(ct)if(O)e.texStorage2D(n.TEXTURE_2D,it,Pt,j.width,j.height);else{let Y=j.width,Q=j.height;for(let pt=0;pt<it;pt++)e.texImage2D(n.TEXTURE_2D,pt,Pt,Y,Q,0,vt,Bt,null),Y>>=1,Q>>=1}}else if(f.isHTMLTexture){if("texElementImage2D"in n){let Y=n.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),j.parentNode!==Y){Y.appendChild(j),d.add(f),Y.onpaint=Q=>{let pt=Q.changedElements;for(let nt of d)pt.includes(nt.image)&&(nt.needsUpdate=!0)},Y.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{let pt=n.RGBA,nt=n.RGBA,It=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,pt,nt,It,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ut.length>0){if(O&&ct){let Y=xe(Ut[0]);e.texStorage2D(n.TEXTURE_2D,it,Pt,Y.width,Y.height)}for(let Y=0,Q=Ut.length;Y<Q;Y++)Mt=Ut[Y],O?N&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,vt,Bt,Mt):e.texImage2D(n.TEXTURE_2D,Y,Pt,vt,Bt,Mt);f.generateMipmaps=!1}else if(O){if(ct){let Y=xe(j);e.texStorage2D(n.TEXTURE_2D,it,Pt,Y.width,Y.height)}N&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,Bt,j)}else e.texImage2D(n.TEXTURE_2D,0,Pt,vt,Bt,j);m(f)&&b(A),et.__version=K.version,f.onUpdate&&f.onUpdate(f)}D.__version=f.version}function Wt(D,f,S){if(f.image.length!==6)return;let A=Nt(D,f),k=f.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+S);let K=i.get(k);if(k.version!==K.__version||A===!0){e.activeTexture(n.TEXTURE0+S);let et=ke.getPrimaries(ke.workingColorSpace),$=f.colorSpace===ws?null:ke.getPrimaries(f.colorSpace),j=f.colorSpace===ws||et===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,f.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,f.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let vt=f.isCompressedTexture||f.image[0].isCompressedTexture,Bt=f.image[0]&&f.image[0].isDataTexture,Pt=[];for(let nt=0;nt<6;nt++)!vt&&!Bt?Pt[nt]=g(f.image[nt],!0,s.maxCubemapSize):Pt[nt]=Bt?f.image[nt].image:f.image[nt],Pt[nt]=Me(f,Pt[nt]);let Mt=Pt[0],Ut=r.convert(f.format,f.colorSpace),O=r.convert(f.type),ct=y(f.internalFormat,Ut,O,f.normalized,f.colorSpace),N=f.isVideoTexture!==!0,it=K.__version===void 0||A===!0,Y=k.dataReady,Q=E(f,Mt);Ft(n.TEXTURE_CUBE_MAP,f);let pt;if(vt){N&&it&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Q,ct,Mt.width,Mt.height);for(let nt=0;nt<6;nt++){pt=Pt[nt].mipmaps;for(let It=0;It<pt.length;It++){let W=pt[It];f.format!==Wn?Ut!==null?N?Y&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It,0,0,W.width,W.height,Ut,W.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It,ct,W.width,W.height,0,W.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It,0,0,W.width,W.height,Ut,O,W.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It,ct,W.width,W.height,0,Ut,O,W.data)}}}else{if(pt=f.mipmaps,N&&it){pt.length>0&&Q++;let nt=xe(Pt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Q,ct,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(Bt){N?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Pt[nt].width,Pt[nt].height,Ut,O,Pt[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ct,Pt[nt].width,Pt[nt].height,0,Ut,O,Pt[nt].data);for(let It=0;It<pt.length;It++){let dt=pt[It].image[nt].image;N?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It+1,0,0,dt.width,dt.height,Ut,O,dt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It+1,ct,dt.width,dt.height,0,Ut,O,dt.data)}}else{N?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ut,O,Pt[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ct,Ut,O,Pt[nt]);for(let It=0;It<pt.length;It++){let W=pt[It];N?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It+1,0,0,Ut,O,W.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It+1,ct,Ut,O,W.image[nt])}}}m(f)&&b(n.TEXTURE_CUBE_MAP),K.__version=k.version,f.onUpdate&&f.onUpdate(f)}D.__version=f.version}function Lt(D,f,S,A,k,K){let et=r.convert(S.format,S.colorSpace),$=r.convert(S.type),j=y(S.internalFormat,et,$,S.normalized,S.colorSpace),vt=i.get(f),Bt=i.get(S);if(Bt.__renderTarget=f,!vt.__hasExternalTextures){let Pt=Math.max(1,f.width>>K),Mt=Math.max(1,f.height>>K);k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?e.texImage3D(k,K,j,Pt,Mt,f.depth,0,et,$,null):e.texImage2D(k,K,j,Pt,Mt,0,et,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),ee(f)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,A,k,Bt.__webglTexture,0,te(f)):(k===n.TEXTURE_2D||k>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,A,k,Bt.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Xt(D,f,S){if(n.bindRenderbuffer(n.RENDERBUFFER,D),f.depthBuffer){let A=f.depthTexture,k=A&&A.isDepthTexture?A.type:null,K=M(f.stencilBuffer,k),et=f.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ee(f)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te(f),K,f.width,f.height):S?n.renderbufferStorageMultisample(n.RENDERBUFFER,te(f),K,f.width,f.height):n.renderbufferStorage(n.RENDERBUFFER,K,f.width,f.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,D)}else{let A=f.textures;for(let k=0;k<A.length;k++){let K=A[k],et=r.convert(K.format,K.colorSpace),$=r.convert(K.type),j=y(K.internalFormat,et,$,K.normalized,K.colorSpace);ee(f)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te(f),j,f.width,f.height):S?n.renderbufferStorageMultisample(n.RENDERBUFFER,te(f),j,f.width,f.height):n.renderbufferStorage(n.RENDERBUFFER,j,f.width,f.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ee(D,f,S){let A=f.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(f.depthTexture&&f.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let k=i.get(f.depthTexture);if(k.__renderTarget=f,(!k.__webglTexture||f.depthTexture.image.width!==f.width||f.depthTexture.image.height!==f.height)&&(f.depthTexture.image.width=f.width,f.depthTexture.image.height=f.height,f.depthTexture.needsUpdate=!0),A){if(k.__webglInit===void 0&&(k.__webglInit=!0,f.depthTexture.addEventListener("dispose",L)),k.__webglTexture===void 0){k.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture),Ft(n.TEXTURE_CUBE_MAP,f.depthTexture);let vt=r.convert(f.depthTexture.format),Bt=r.convert(f.depthTexture.type),Pt;f.depthTexture.format===Qi?Pt=n.DEPTH_COMPONENT24:f.depthTexture.format===Ys&&(Pt=n.DEPTH24_STENCIL8);for(let Mt=0;Mt<6;Mt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,Pt,f.width,f.height,0,vt,Bt,null)}}else st(f.depthTexture,0);let K=k.__webglTexture,et=te(f),$=A?n.TEXTURE_CUBE_MAP_POSITIVE_X+S:n.TEXTURE_2D,j=f.depthTexture.format===Ys?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(f.depthTexture.format===Qi)ee(f)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,$,K,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,j,$,K,0);else if(f.depthTexture.format===Ys)ee(f)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,$,K,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,j,$,K,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(D){let f=i.get(D),S=D.isWebGLCubeRenderTarget===!0;if(f.__boundDepthTexture!==D.depthTexture){let A=D.depthTexture;if(f.__depthDisposeCallback&&f.__depthDisposeCallback(),A){let k=()=>{delete f.__boundDepthTexture,delete f.__depthDisposeCallback,A.removeEventListener("dispose",k)};A.addEventListener("dispose",k),f.__depthDisposeCallback=k}f.__boundDepthTexture=A}if(D.depthTexture&&!f.__autoAllocateDepthBuffer)if(S)for(let A=0;A<6;A++)Ee(f.__webglFramebuffer[A],D,A);else{let A=D.texture.mipmaps;A&&A.length>0?Ee(f.__webglFramebuffer[0],D,0):Ee(f.__webglFramebuffer,D,0)}else if(S){f.__webglDepthbuffer=[];for(let A=0;A<6;A++)if(e.bindFramebuffer(n.FRAMEBUFFER,f.__webglFramebuffer[A]),f.__webglDepthbuffer[A]===void 0)f.__webglDepthbuffer[A]=n.createRenderbuffer(),Xt(f.__webglDepthbuffer[A],D,!1);else{let k=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=f.__webglDepthbuffer[A];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,K)}}else{let A=D.texture.mipmaps;if(A&&A.length>0?e.bindFramebuffer(n.FRAMEBUFFER,f.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,f.__webglFramebuffer),f.__webglDepthbuffer===void 0)f.__webglDepthbuffer=n.createRenderbuffer(),Xt(f.__webglDepthbuffer,D,!1);else{let k=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=f.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,K)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(D,f,S){let A=i.get(D);f!==void 0&&Lt(A.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),S!==void 0&&fe(D)}function Ot(D){let f=D.texture,S=i.get(D),A=i.get(f);D.addEventListener("dispose",_);let k=D.textures,K=D.isWebGLCubeRenderTarget===!0,et=k.length>1;if(et||(A.__webglTexture===void 0&&(A.__webglTexture=n.createTexture()),A.__version=f.version,o.memory.textures++),K){S.__webglFramebuffer=[];for(let $=0;$<6;$++)if(f.mipmaps&&f.mipmaps.length>0){S.__webglFramebuffer[$]=[];for(let j=0;j<f.mipmaps.length;j++)S.__webglFramebuffer[$][j]=n.createFramebuffer()}else S.__webglFramebuffer[$]=n.createFramebuffer()}else{if(f.mipmaps&&f.mipmaps.length>0){S.__webglFramebuffer=[];for(let $=0;$<f.mipmaps.length;$++)S.__webglFramebuffer[$]=n.createFramebuffer()}else S.__webglFramebuffer=n.createFramebuffer();if(et)for(let $=0,j=k.length;$<j;$++){let vt=i.get(k[$]);vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&ee(D)===!1){S.__webglMultisampledFramebuffer=n.createFramebuffer(),S.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,S.__webglMultisampledFramebuffer);for(let $=0;$<k.length;$++){let j=k[$];S.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,S.__webglColorRenderbuffer[$]);let vt=r.convert(j.format,j.colorSpace),Bt=r.convert(j.type),Pt=y(j.internalFormat,vt,Bt,j.normalized,j.colorSpace,D.isXRRenderTarget===!0),Mt=te(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,Pt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,S.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(S.__webglDepthRenderbuffer=n.createRenderbuffer(),Xt(S.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture),Ft(n.TEXTURE_CUBE_MAP,f);for(let $=0;$<6;$++)if(f.mipmaps&&f.mipmaps.length>0)for(let j=0;j<f.mipmaps.length;j++)Lt(S.__webglFramebuffer[$][j],D,f,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,j);else Lt(S.__webglFramebuffer[$],D,f,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);m(f)&&b(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(et){for(let $=0,j=k.length;$<j;$++){let vt=k[$],Bt=i.get(vt),Pt=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Pt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Pt,Bt.__webglTexture),Ft(Pt,vt),Lt(S.__webglFramebuffer,D,vt,n.COLOR_ATTACHMENT0+$,Pt,0),m(vt)&&b(Pt)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&($=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,A.__webglTexture),Ft($,f),f.mipmaps&&f.mipmaps.length>0)for(let j=0;j<f.mipmaps.length;j++)Lt(S.__webglFramebuffer[j],D,f,n.COLOR_ATTACHMENT0,$,j);else Lt(S.__webglFramebuffer,D,f,n.COLOR_ATTACHMENT0,$,0);m(f)&&b($),e.unbindTexture()}D.depthBuffer&&fe(D)}function gt(D){let f=D.textures;for(let S=0,A=f.length;S<A;S++){let k=f[S];if(m(k)){let K=T(D),et=i.get(k).__webglTexture;e.bindTexture(K,et),b(K),e.unbindTexture()}}}let qt=[],he=[];function Kt(D){if(D.samples>0){if(ee(D)===!1){let f=D.textures,S=D.width,A=D.height,k=n.COLOR_BUFFER_BIT,K=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=i.get(D),$=f.length>1;if($)for(let vt=0;vt<f.length;vt++)e.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,et.__webglMultisampledFramebuffer);let j=D.texture.mipmaps;j&&j.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,et.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let vt=0;vt<f.length;vt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(k|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(k|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,et.__webglColorRenderbuffer[vt]);let Bt=i.get(f[vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Bt,0)}n.blitFramebuffer(0,0,S,A,0,0,S,A,k,n.NEAREST),l===!0&&(qt.length=0,he.length=0,qt.push(n.COLOR_ATTACHMENT0+vt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&(qt.push(K),he.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,he)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let vt=0;vt<f.length;vt++){e.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,et.__webglColorRenderbuffer[vt]);let Bt=i.get(f[vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,Bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,et.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let f=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[f])}}}function te(D){return Math.min(s.maxSamples,D.samples)}function ee(D){let f=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&f.__useRenderToTexture!==!1}function X(D){let f=o.render.frame;h.get(D)!==f&&(h.set(D,f),D.update())}function Me(D,f){let S=D.colorSpace,A=D.format,k=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||S!==Co&&S!==ws&&(ke.getTransfer(S)===Ze?(A!==Wn||k!==ni)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ge("WebGLTextures: Unsupported texture color space:",S)),f}function xe(D){return typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame!="undefined"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=H,this.getTextureUnits=B,this.setTextureUnits=U,this.setTexture2D=st,this.setTexture2DArray=tt,this.setTexture3D=lt,this.setTextureCube=at,this.rebindTextures=kt,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=ee,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function mv(n,t){function e(i,s=ws){let r,o=ke.getTransfer(s);if(i===ni)return n.UNSIGNED_BYTE;if(i===Bl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$h)return n.BYTE;if(i===qh)return n.SHORT;if(i===eo)return n.UNSIGNED_SHORT;if(i===Ol)return n.INT;if(i===Vi)return n.UNSIGNED_INT;if(i===wi)return n.FLOAT;if(i===kn)return n.HALF_FLOAT;if(i===jh)return n.ALPHA;if(i===Jh)return n.RGB;if(i===Wn)return n.RGBA;if(i===Qi)return n.DEPTH_COMPONENT;if(i===Ys)return n.DEPTH_STENCIL;if(i===Hl)return n.RED;if(i===Vl)return n.RED_INTEGER;if(i===Zs)return n.RG;if(i===Gl)return n.RG_INTEGER;if(i===Wl)return n.RGBA_INTEGER;if(i===ea||i===na||i===ia||i===sa)if(o===Ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xl||i===$l||i===ql||i===Yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zl||i===jl||i===Jl||i===Kl||i===Ql||i===ra||i===tc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Zl||i===jl)return o===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Kl)return r.COMPRESSED_R11_EAC;if(i===Ql)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ra)return r.COMPRESSED_RG11_EAC;if(i===tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ec||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===fc||i===dc||i===pc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ec)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ic)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ac)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pc)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mc||i===gc||i===xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===mc)return o===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yc||i===vc||i===oa||i===_c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===yc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===no?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xv=`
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

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Bo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new cn({vertexShader:gv,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ge(new Go(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tu=class extends Bi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,x=null,w=typeof XRWebGLBinding!="undefined",g=new Eu,m={},b=e.getContextAttributes(),T=null,y=null,M=[],E=[],L=new Vt,_=null,R=null,C=new Pn;C.viewport=new je;let P=new Pn;P.viewport=new je;let F=[C,P],H=new Ll,B=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let ot=M[rt];return ot===void 0&&(ot=new Zr,M[rt]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(rt){let ot=M[rt];return ot===void 0&&(ot=new Zr,M[rt]=ot),ot.getGripSpace()},this.getHand=function(rt){let ot=M[rt];return ot===void 0&&(ot=new Zr,M[rt]=ot),ot.getHandSpace()};function Z(rt){let ot=E.indexOf(rt.inputSource);if(ot===-1)return;let Et=M[ot];Et!==void 0&&(Et.update(rt.inputSource,rt.frame,c||o),Et.dispatchEvent({type:rt.type,data:rt.inputSource}))}function q(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",st);for(let rt=0;rt<M.length;rt++){let ot=E[rt];ot!==null&&(E[rt]=null,M[rt].disconnect(ot))}B=null,U=null,g.reset();for(let rt in m)delete m[rt];if(t.setRenderTarget(T),p=null,u=null,d=null,s=null,y=null,Nt.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(L.width,L.height,!1),R!==null){let rt=R.camera;rt.fov=R.fov,rt.zoom=R.zoom,rt.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){r=rt,i.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){a=rt,i.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(rt){c=rt},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&w&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",q),s.addEventListener("inputsourceschange",st),b.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(L),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Wt=null,Lt=null;b.depth&&(Lt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=b.stencil?Ys:Qi,Wt=b.stencil?no:Vi);let Xt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Xt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new _n(u.textureWidth,u.textureHeight,{format:Wn,type:ni,depthTexture:new Fs(u.textureWidth,u.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Et={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new _n(p.framebufferWidth,p.framebufferHeight,{format:Wn,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Nt.setContext(s),Nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function st(rt){for(let ot=0;ot<rt.removed.length;ot++){let Et=rt.removed[ot],Wt=E.indexOf(Et);Wt>=0&&(E[Wt]=null,M[Wt].disconnect(Et))}for(let ot=0;ot<rt.added.length;ot++){let Et=rt.added[ot],Wt=E.indexOf(Et);if(Wt===-1){for(let Xt=0;Xt<M.length;Xt++)if(Xt>=E.length){E.push(Et),Wt=Xt;break}else if(E[Xt]===null){E[Xt]=Et,Wt=Xt;break}if(Wt===-1)break}let Lt=M[Wt];Lt&&Lt.connect(Et)}}let tt=new V,lt=new V;function at(rt,ot,Et){tt.setFromMatrixPosition(ot.matrixWorld),lt.setFromMatrixPosition(Et.matrixWorld);let Wt=tt.distanceTo(lt),Lt=ot.projectionMatrix.elements,Xt=Et.projectionMatrix.elements,Ee=Lt[14]/(Lt[10]-1),fe=Lt[14]/(Lt[10]+1),kt=(Lt[9]+1)/Lt[5],Ot=(Lt[9]-1)/Lt[5],gt=(Lt[8]-1)/Lt[0],qt=(Xt[8]+1)/Xt[0],he=Ee*gt,Kt=Ee*qt,te=Wt/(-gt+qt),ee=te*-gt;if(ot.matrixWorld.decompose(rt.position,rt.quaternion,rt.scale),rt.translateX(ee),rt.translateZ(te),rt.matrixWorld.compose(rt.position,rt.quaternion,rt.scale),rt.matrixWorldInverse.copy(rt.matrixWorld).invert(),Lt[10]===-1)rt.projectionMatrix.copy(ot.projectionMatrix),rt.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let X=Ee+te,Me=fe+te,xe=he-ee,D=Kt+(Wt-ee),f=kt*fe/Me*X,S=Ot*fe/Me*X;rt.projectionMatrix.makePerspective(xe,D,f,S,X,Me),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert()}}function At(rt,ot){ot===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(ot.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let ot=rt.near,Et=rt.far;g.texture!==null&&(g.depthNear>0&&(ot=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),H.near=P.near=C.near=ot,H.far=P.far=C.far=Et,(B!==H.near||U!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),B=H.near,U=H.far),H.layers.mask=rt.layers.mask|6,C.layers.mask=H.layers.mask&-5,P.layers.mask=H.layers.mask&-3;let Wt=rt.parent,Lt=H.cameras;At(H,Wt);for(let Xt=0;Xt<Lt.length;Xt++)At(Lt[Xt],Wt);Lt.length===2?at(H,C,P):H.projectionMatrix.copy(C.projectionMatrix),R===null&&rt.isPerspectiveCamera&&(R={camera:rt,fov:rt.fov,zoom:rt.zoom}),Ct(rt,H,Wt)};function Ct(rt,ot,Et){Et===null?rt.matrix.copy(ot.matrixWorld):(rt.matrix.copy(Et.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(ot.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(ot.projectionMatrix),rt.projectionMatrixInverse.copy(ot.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=$r*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(rt){l=rt,u!==null&&(u.fixedFoveation=rt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=rt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)},this.getCameraTexture=function(rt){return m[rt]};let bt=null;function Ft(rt,ot){if(h=ot.getViewerPose(c||o),x=ot,h!==null){let Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Wt=!1;Et.length!==H.cameras.length&&(H.cameras.length=0,Wt=!0);for(let fe=0;fe<Et.length;fe++){let kt=Et[fe],Ot=null;if(p!==null)Ot=p.getViewport(kt);else{let qt=d.getViewSubImage(u,kt);Ot=qt.viewport,fe===0&&(t.setRenderTargetTextures(y,qt.colorTexture,qt.depthStencilTexture),t.setRenderTarget(y))}let gt=F[fe];gt===void 0&&(gt=new Pn,gt.layers.enable(fe),gt.viewport=new je,F[fe]=gt),gt.matrix.fromArray(kt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(kt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),fe===0&&(H.matrix.copy(gt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Wt===!0&&H.cameras.push(gt)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){d=i.getBinding();let fe=d.getDepthInformation(Et[0]);fe&&fe.isValid&&fe.texture&&g.init(fe,s.renderState)}if(Lt&&Lt.includes("camera-access")&&w){t.state.unbindTexture(),d=i.getBinding();for(let fe=0;fe<Et.length;fe++){let kt=Et[fe].camera;if(kt){let Ot=m[kt];Ot||(Ot=new Bo,m[kt]=Ot);let gt=d.getCameraImage(kt);Ot.sourceTexture=gt}}}}for(let Et=0;Et<M.length;Et++){let Wt=E[Et],Lt=M[Et];Wt!==null&&Lt!==void 0&&Lt.update(Wt,ot,c||o)}bt&&bt(rt,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),x=null}let Nt=new jd;Nt.setAnimationLoop(Ft),this.setAnimationLoop=function(rt){bt=rt},this.dispose=function(){}}},yv=new pe,np=new ve;np.set(-1,0,0,0,1,0,0,0,1);function vv(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,iu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,T,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),w(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,b,T):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Fn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Fn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),T=b.envMap,y=b.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(yv.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(np),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=T*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,b){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Fn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function w(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function _v(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){let E=M.program;i.uniformBlockBinding(y,E)}function c(y,M){let E=s[y.id];E===void 0&&(g(y),E=h(y),s[y.id]=E,y.addEventListener("dispose",b));let L=M.program;i.updateUBOMapping(y,L);let _=t.render.frame;r[y.id]!==_&&(u(y),r[y.id]=_)}function h(y){let M=d();y.__bindingPointIndex=M;let E=n.createBuffer(),L=y.__size,_=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,L,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,E),E}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return ge("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let M=s[y.id],E=y.uniforms,L=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let _=0,R=E.length;_<R;_++){let C=E[_];if(Array.isArray(C))for(let P=0,F=C.length;P<F;P++)p(C[P],_,P,L);else p(C,_,0,L)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,M,E,L){if(w(y,M,E,L)===!0){let _=y.__offset,R=y.value;if(Array.isArray(R)){let C=0;for(let P=0;P<R.length;P++){let F=R[P],H=m(F);x(F,y.__data,C),typeof F!="number"&&typeof F!="boolean"&&!F.isMatrix3&&!ArrayBuffer.isView(F)&&(C+=H.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(R,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,y.__data)}}function x(y,M,E){typeof y=="number"||typeof y=="boolean"?M[0]=y:y.isMatrix3?(M[0]=y.elements[0],M[1]=y.elements[1],M[2]=y.elements[2],M[3]=0,M[4]=y.elements[3],M[5]=y.elements[4],M[6]=y.elements[5],M[7]=0,M[8]=y.elements[6],M[9]=y.elements[7],M[10]=y.elements[8],M[11]=0):ArrayBuffer.isView(y)?M.set(new y.constructor(y.buffer,y.byteOffset,M.length)):y.toArray(M,E)}function w(y,M,E,L){let _=y.value,R=M+"_"+E;if(L[R]===void 0)return typeof _=="number"||typeof _=="boolean"?L[R]=_:ArrayBuffer.isView(_)?L[R]=_.slice():L[R]=_.clone(),!0;{let C=L[R];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return L[R]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function g(y){let M=y.uniforms,E=0,L=16;for(let R=0,C=M.length;R<C;R++){let P=Array.isArray(M[R])?M[R]:[M[R]];for(let F=0,H=P.length;F<H;F++){let B=P[F],U=Array.isArray(B.value)?B.value:[B.value];for(let Z=0,q=U.length;Z<q;Z++){let st=U[Z],tt=m(st),lt=E%L,at=lt%tt.boundary,At=lt+at;E+=at,At!==0&&L-At<tt.storage&&(E+=L-At),B.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=E,E+=tt.storage}}}let _=E%L;return _>0&&(E+=L-_),y.__size=E,y.__cache={},this}function m(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):de("WebGLRenderer: Unsupported uniform value type.",y),M}function b(y){let M=y.target;M.removeEventListener("dispose",b);let E=o.indexOf(M.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function T(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:T}}var bv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),os=null;function Mv(){return os===null&&(os=new Us(bv,16,16,Zs,kn),os.name="DFG_LUT",os.minFilter=un,os.magFilter=un,os.wrapS=Ji,os.wrapT=Ji,os.generateMipmaps=!1,os.needsUpdate=!0),os}var Rc=class{constructor(t={}){let{canvas:e=bd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=ni}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;let w=p,g=new Set([Wl,Gl,Vl]),m=new Set([ni,Vi,eo,no,Bl,zl]),b=new Uint32Array(4),T=new Int32Array(4),y=new V,M=null,E=null,L=[],_=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,F=null,H=null,B=null,U=null;this._outputColorSpace=Vn;let Z=0,q=0,st=null,tt=-1,lt=null,at=new je,At=new je,Ct=null,bt=new Ht(0),Ft=0,Nt=e.width,rt=e.height,ot=1,Et=null,Wt=null,Lt=new je(0,0,Nt,rt),Xt=new je(0,0,Nt,rt),Ee=!1,fe=new jr,kt=!1,Ot=!1,gt=new pe,qt=new V,he=new je,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function ee(){return st===null?ot:1}let X=i;function Me(I,J){return e.getContext(I,J)}let xe,D,f,S,A,k,K,et,$,j,vt,Bt,Pt,Mt,Ut,O,ct,N,it,Y,Q,pt,nt;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",z,!1),e.addEventListener("webglcontextcreationerror",v,!1),X===null){let J="webgl2";if(X=Me(J,I),X===null)throw Me(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}It()}catch(I){throw e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",z,!1),e.removeEventListener("webglcontextcreationerror",v,!1),ge("WebGLRenderer: "+I.message),I}function It(){xe=new Cx(X),xe.init(),Q=new mv(X,xe),D=new vx(X,xe,t,Q),f=new dv(X,xe),D.reversedDepthBuffer&&u&&f.buffers.depth.setReversed(!0),H=X.createFramebuffer(),B=X.createFramebuffer(),U=X.createFramebuffer(),S=new Lx(X),A=new Qy,k=new pv(X,xe,f,A,D,Q,S),K=new Rx(C),et=new Nm(X),pt=new xx(X,et),$=new Px(X,et,S,pt),j=new Nx(X,$,et,pt,S),N=new Dx(X,D,k),Ut=new _x(A),vt=new Ky(C,K,xe,D,pt,Ut),Bt=new vv(C,A),Pt=new ev,Mt=new av(xe),ct=new gx(C,K,f,j,x,l),O=new fv(C,j,D),nt=new _v(X,S,D,f),it=new yx(X,xe,S),Y=new Ix(X,xe,S),S.programs=vt.programs,C.capabilities=D,C.extensions=xe,C.properties=A,C.renderLists=Pt,C.shadowMap=O,C.state=f,C.info=S}w!==ni&&(R=new Fx(w,e.width,e.height,a,s,r));let W=new Tu(C,X);this.xr=W,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let I=xe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=xe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(I){I!==void 0&&(ot=I,this.setSize(Nt,rt,!1))},this.getSize=function(I){return I.set(Nt,rt)},this.setSize=function(I,J,mt=!0){if(W.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}Nt=I,rt=J,e.width=Math.floor(I*ot),e.height=Math.floor(J*ot),mt===!0&&(e.style.width=I+"px",e.style.height=J+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,I,J)},this.getDrawingBufferSize=function(I){return I.set(Nt*ot,rt*ot).floor()},this.setDrawingBufferSize=function(I,J,mt){Nt=I,rt=J,ot=mt,e.width=Math.floor(I*mt),e.height=Math.floor(J*mt),this.setViewport(0,0,I,J)},this.setEffects=function(I){if(w===ni){ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let J=0;J<I.length;J++)if(I[J].isOutputPass===!0){de("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(at)},this.getViewport=function(I){return I.copy(Lt)},this.setViewport=function(I,J,mt,ht){I.isVector4?Lt.set(I.x,I.y,I.z,I.w):Lt.set(I,J,mt,ht),f.viewport(at.copy(Lt).multiplyScalar(ot).round())},this.getScissor=function(I){return I.copy(Xt)},this.setScissor=function(I,J,mt,ht){I.isVector4?Xt.set(I.x,I.y,I.z,I.w):Xt.set(I,J,mt,ht),f.scissor(At.copy(Xt).multiplyScalar(ot).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(I){f.setScissorTest(Ee=I)},this.setOpaqueSort=function(I){Et=I},this.setTransparentSort=function(I){Wt=I},this.getClearColor=function(I){return I.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(I=!0,J=!0,mt=!0){let ht=0;if(I){let ut=!1;if(st!==null){let Yt=st.texture.format;ut=g.has(Yt)}if(ut){let Yt=st.texture.type,Qt=m.has(Yt),$t=ct.getClearColor(),ne=ct.getClearAlpha(),ae=$t.r,Ce=$t.g,Ue=$t.b;Qt?(b[0]=ae,b[1]=Ce,b[2]=Ue,b[3]=ne,X.clearBufferuiv(X.COLOR,0,b)):(T[0]=ae,T[1]=Ce,T[2]=Ue,T[3]=ne,X.clearBufferiv(X.COLOR,0,T))}else ht|=X.COLOR_BUFFER_BIT}J&&(ht|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),mt&&(ht|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ht!==0&&X.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),F=I},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",z,!1),e.removeEventListener("webglcontextcreationerror",v,!1),ct.dispose(),Pt.dispose(),Mt.dispose(),A.dispose(),K.dispose(),j.dispose(),pt.dispose(),nt.dispose(),vt.dispose(),W.dispose(),W.removeEventListener("sessionstart",Zt),W.removeEventListener("sessionend",re),me.stop()};function dt(I){I.preventDefault(),tu("WebGLRenderer: Context Lost."),P=!0}function z(){tu("WebGLRenderer: Context Restored."),P=!1;let I=S.autoReset,J=O.enabled,mt=O.autoUpdate,ht=O.needsUpdate,ut=O.type;It(),S.autoReset=I,O.enabled=J,O.autoUpdate=mt,O.needsUpdate=ht,O.type=ut}function v(I){ge("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ft(I){let J=I.target;J.removeEventListener("dispose",ft),yt(J)}function yt(I){wt(I),A.remove(I)}function wt(I){let J=A.get(I).programs;J!==void 0&&(J.forEach(function(mt){vt.releaseProgram(mt)}),I.isShaderMaterial&&vt.releaseShaderCache(I))}this.renderBufferDirect=function(I,J,mt,ht,ut,Yt){J===null&&(J=Kt);let Qt=ut.isMesh&&ut.matrixWorld.determinantAffine()<0,$t=zt(I,J,mt,ht,ut);f.setMaterial(ht,Qt);let ne=mt.index,ae=1;if(ht.wireframe===!0){if(ne=$.getWireframeAttribute(mt),ne===void 0)return;ae=2}let Ce=mt.drawRange,Ue=mt.attributes.position,ie=Ce.start*ae,Ye=(Ce.start+Ce.count)*ae;Yt!==null&&(ie=Math.max(ie,Yt.start*ae),Ye=Math.min(Ye,(Yt.start+Yt.count)*ae)),ne!==null?(ie=Math.max(ie,0),Ye=Math.min(Ye,ne.count)):Ue!=null&&(ie=Math.max(ie,0),Ye=Math.min(Ye,Ue.count));let xn=Ye-ie;if(xn<0||xn===1/0)return;pt.setup(ut,ht,$t,mt,ne);let an,nn=it;if(ne!==null&&(an=et.get(ne),nn=Y,nn.setIndex(an)),ut.isMesh)ht.wireframe===!0?(f.setLineWidth(ht.wireframeLinewidth*ee()),nn.setMode(X.LINES)):nn.setMode(X.TRIANGLES);else if(ut.isLine){let Bn=ht.linewidth;Bn===void 0&&(Bn=1),f.setLineWidth(Bn*ee()),ut.isLineSegments?nn.setMode(X.LINES):ut.isLineLoop?nn.setMode(X.LINE_LOOP):nn.setMode(X.LINE_STRIP)}else ut.isPoints?nn.setMode(X.POINTS):ut.isSprite&&nn.setMode(X.TRIANGLES);if(ut.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))nn.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{let Bn=ut._multiDrawStarts,Jt=ut._multiDrawCounts,jn=ut._multiDrawCount,Ve=ne?et.get(ne).bytesPerElement:1,mi=A.get(ht).currentProgram.getUniforms();for(let Zi=0;Zi<jn;Zi++)mi.setValue(X,"_gl_DrawID",Zi),nn.render(Bn[Zi]/Ve,Jt[Zi])}else if(ut.isInstancedMesh)nn.renderInstances(ie,xn,ut.count);else if(mt.isInstancedBufferGeometry){let Bn=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,Jt=Math.min(mt.instanceCount,Bn);nn.renderInstances(ie,xn,Jt)}else nn.render(ie,xn)};function Dt(I,J,mt,ht){F!==null&&I.isNodeMaterial&&F.setObject(ht,I),kt===!0&&Ut.setState(I,mt,!1),I.transparent===!0&&I.side===bi&&I.forceSinglePass===!1?(I.side=Fn,I.needsUpdate=!0,Zn(I,J,ht),I.side=Ws,I.needsUpdate=!0,Zn(I,J,ht),I.side=bi):Zn(I,J,ht)}this.compile=function(I,J,mt=null){mt===null&&(mt=I),F!==null&&F.renderStart(I,J,mt),E=Mt.get(mt),E.init(J),_.push(E),mt.traverseVisible(function(ut){ut.isLight&&ut.layers.test(J.layers)&&(E.pushLight(ut),ut.castShadow&&E.pushShadow(ut))}),I!==mt&&I.traverseVisible(function(ut){ut.isLight&&ut.layers.test(J.layers)&&(E.pushLight(ut),ut.castShadow&&E.pushShadow(ut))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),Ot=this.localClippingEnabled,kt=Ut.init(this.clippingPlanes,Ot),kt===!0&&Ut.setGlobalState(this.clippingPlanes,J),F!==null&&O.render(E.state.shadowsArray,mt,J);let ht=new Set;return I.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;let Yt=ut.material;if(Yt)if(Array.isArray(Yt))for(let Qt=0;Qt<Yt.length;Qt++){let $t=Yt[Qt];Dt($t,mt,J,ut),ht.add($t)}else Dt(Yt,mt,J,ut),ht.add(Yt)}),E=_.pop(),F!==null&&F.renderEnd(),ht},this.compileAsync=function(I,J,mt=null){let ht=this.compile(I,J,mt);return new Promise(ut=>{function Yt(){if(ht.forEach(function(Qt){let ne=A.get(Qt).currentProgram;(ne===void 0||ne.isReady())&&ht.delete(Qt)}),ht.size===0){ut(I);return}setTimeout(Yt,10)}xe.get("KHR_parallel_shader_compile")!==null?Yt():setTimeout(Yt,10)})};let xt=null;function Rt(I){xt&&xt(I)}function Zt(){me.stop()}function re(){me.start()}let me=new jd;me.setAnimationLoop(Rt),typeof self!="undefined"&&me.setContext(self),this.setAnimationLoop=function(I){xt=I,W.setAnimationLoop(I),I===null?me.stop():me.start()},W.addEventListener("sessionstart",Zt),W.addEventListener("sessionend",re),this.render=function(I,J){if(J!==void 0&&J.isCamera!==!0){ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(I,J);let mt=W.enabled===!0&&W.isPresenting===!0,ht=R!==null&&(st===null||mt)&&R.begin(C,st);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(W.cameraAutoUpdate===!0&&W.updateCamera(J),J=W.getCamera()),I.isScene===!0&&I.onBeforeRender(C,I,J,st),E=Mt.get(I,_.length),E.init(J),E.state.textureUnits=k.getTextureUnits(),_.push(E),gt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),fe.setFromProjectionMatrix(gt,ki,J.reversedDepth),Ot=this.localClippingEnabled,kt=Ut.init(this.clippingPlanes,Ot),M=Pt.get(I,L.length),M.init(),L.push(M),W.enabled===!0&&W.isPresenting===!0){let Qt=C.xr.getDepthSensingMesh();Qt!==null&&Re(Qt,J,-1/0,C.sortObjects)}Re(I,J,0,C.sortObjects),M.finish(),F!==null&&F.updateLights(E.state.lightsArray),C.sortObjects===!0&&M.sort(Et,Wt),te=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,te&&ct.addToRenderList(M,I),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),kt===!0&&Ut.beginShadows();let ut=E.state.shadowsArray;if(O.render(ut,I,J),kt===!0&&Ut.endShadows(),(ht&&R.hasRenderPass())===!1){let Qt=M.opaque,$t=M.transmissive;if(E.setupLights(),J.isArrayCamera){let ne=J.cameras;if($t.length>0)for(let ae=0,Ce=ne.length;ae<Ce;ae++){let Ue=ne[ae];Oe(Qt,$t,I,Ue)}te&&ct.render(I);for(let ae=0,Ce=ne.length;ae<Ce;ae++){let Ue=ne[ae];Ne(M,I,Ue,Ue.viewport)}}else $t.length>0&&Oe(Qt,$t,I,J),te&&ct.render(I),Ne(M,I,J)}st!==null&&q===0&&(k.updateMultisampleRenderTarget(st),k.updateRenderTargetMipmap(st)),ht&&R.end(C),I.isScene===!0&&I.onAfterRender(C,I,J),pt.resetDefaultState(),tt=-1,lt=null,_.pop(),_.length>0?(E=_[_.length-1],k.setTextureUnits(E.state.textureUnits),kt===!0&&Ut.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,L.pop(),L.length>0?M=L[L.length-1]:M=null,F!==null&&F.renderEnd()};function Re(I,J,mt,ht){if(I.visible===!1)return;if(I.layers.test(J.layers)){if(I.isGroup)mt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(J);else if(I.isLightProbeGrid)E.pushLightProbeGrid(I);else if(I.isLight)E.pushLight(I),I.castShadow&&E.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||I.intersectsFrustum(fe)){ht&&he.setFromMatrixPosition(I.matrixWorld).applyMatrix4(gt);let Qt=j.update(I),$t=I.material;$t.visible&&M.push(I,Qt,$t,mt,he.z,null,J)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||I.intersectsFrustum(fe))){let Qt=j.update(I),$t=I.material;if(ht&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),he.copy(I.boundingSphere.center)):(Qt.boundingSphere===null&&Qt.computeBoundingSphere(),he.copy(Qt.boundingSphere.center)),he.applyMatrix4(I.matrixWorld).applyMatrix4(gt)),Array.isArray($t)){let ne=Qt.groups;for(let ae=0,Ce=ne.length;ae<Ce;ae++){let Ue=ne[ae],ie=$t[Ue.materialIndex];ie&&ie.visible&&M.push(I,Qt,ie,mt,he.z,Ue,J)}}else $t.visible&&M.push(I,Qt,$t,mt,he.z,null,J)}}let Yt=I.children;for(let Qt=0,$t=Yt.length;Qt<$t;Qt++)Re(Yt[Qt],J,mt,ht)}function Ne(I,J,mt,ht){let{opaque:ut,transmissive:Yt,transparent:Qt}=I;E.setupLightsView(mt),kt===!0&&Ut.setGlobalState(C.clippingPlanes,mt),ht&&f.viewport(at.copy(ht)),ut.length>0&&wn(ut,J,mt),Yt.length>0&&wn(Yt,J,mt),Qt.length>0&&wn(Qt,J,mt),f.buffers.depth.setTest(!0),f.buffers.depth.setMask(!0),f.buffers.color.setMask(!0),f.setPolygonOffset(!1)}function Oe(I,J,mt,ht){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ht.id]===void 0){let ie=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ht.id]=new _n(1,1,{generateMipmaps:!0,type:ie?kn:ni,minFilter:rs,samples:Math.max(4,D.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ke.workingColorSpace})}let Yt=E.state.transmissionRenderTarget[ht.id],Qt=ht.viewport||at;Yt.setSize(Qt.z*C.transmissionResolutionScale,Qt.w*C.transmissionResolutionScale);let $t=C.getRenderTarget(),ne=C.getActiveCubeFace(),ae=C.getActiveMipmapLevel();C.setRenderTarget(Yt),C.getClearColor(bt),Ft=C.getClearAlpha(),Ft<1&&C.setClearColor(16777215,.5),C.clear(),te&&ct.render(mt);let Ce=C.toneMapping;C.toneMapping=Hi;let Ue=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),E.setupLightsView(ht),kt===!0&&Ut.setGlobalState(C.clippingPlanes,ht),wn(I,mt,ht),k.updateMultisampleRenderTarget(Yt),k.updateRenderTargetMipmap(Yt),xe.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Ye=0,xn=J.length;Ye<xn;Ye++){let an=J[Ye],{object:nn,geometry:Bn,material:Jt,group:jn}=an;if(Jt.side===bi&&nn.layers.test(ht.layers)){let Ve=Jt.side;Jt.side=Fn,Jt.needsUpdate=!0,Di(nn,mt,ht,Bn,Jt,jn),Jt.side=Ve,Jt.needsUpdate=!0,ie=!0}}ie===!0&&(k.updateMultisampleRenderTarget(Yt),k.updateRenderTargetMipmap(Yt))}C.setRenderTarget($t,ne,ae),C.setClearColor(bt,Ft),Ue!==void 0&&(ht.viewport=Ue),C.toneMapping=Ce}function wn(I,J,mt){let ht=J.isScene===!0?J.overrideMaterial:null;for(let ut=0,Yt=I.length;ut<Yt;ut++){let Qt=I[ut],{object:$t,geometry:ne,group:ae}=Qt,Ce=Qt.material;Ce.allowOverride===!0&&ht!==null&&(Ce=ht),$t.layers.test(mt.layers)&&Di($t,J,mt,ne,Ce,ae)}}function Di(I,J,mt,ht,ut,Yt){F!==null&&ut.isNodeMaterial&&F.setObject(I,ut),I.onBeforeRender(C,J,mt,ht,ut,Yt),I.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ut.onBeforeRender(C,J,mt,ht,I,Yt),ut.transparent===!0&&ut.side===bi&&ut.forceSinglePass===!1?(ut.side=Fn,ut.needsUpdate=!0,C.renderBufferDirect(mt,J,ht,ut,I,Yt),ut.side=Ws,ut.needsUpdate=!0,C.renderBufferDirect(mt,J,ht,ut,I,Yt),ut.side=bi):C.renderBufferDirect(mt,J,ht,ut,I,Yt),I.onAfterRender(C,J,mt,ht,ut,Yt)}function Zn(I,J,mt){J.isScene!==!0&&(J=Kt);let ht=A.get(I),ut=E.state.lights,Yt=E.state.shadowsArray,Qt=ut.state.version,$t=vt.getParameters(I,ut.state,Yt,J,mt,E.state.lightProbeGridArray),ne=vt.getProgramCacheKey($t),ae=ht.programs;ht.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?J.environment:null,ht.fog=J.fog;let Ce=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;ht.envMap=K.get(I.envMap||ht.environment,Ce),ht.envMapRotation=ht.environment!==null&&I.envMap===null?J.environmentRotation:I.envMapRotation,ae===void 0&&(I.addEventListener("dispose",ft),ae=new Map,ht.programs=ae);let Ue=ae.get(ne);if(Ue!==void 0){if(ht.currentProgram===Ue&&ht.lightsStateVersion===Qt)return jt(I,$t),Ue}else $t.uniforms=vt.getUniforms(I),F!==null&&I.isNodeMaterial&&F.build(I,mt,$t),I.onBeforeCompile($t,C),Ue=vt.acquireProgram($t,ne),ae.set(ne,Ue),ht.uniforms=$t.uniforms;let ie=ht.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(ie.clippingPlanes=Ut.uniform),jt(I,$t),ht.needsLights=Qe(I),ht.lightsStateVersion=Qt,ht.needsLights&&(ie.ambientLightColor.value=ut.state.ambient,ie.lightProbe.value=ut.state.probe,ie.sunLights.value=ut.state.sun,ie.sunLightShadows.value=ut.state.sunShadow,ie.directionalLights.value=ut.state.directional,ie.directionalLightShadows.value=ut.state.directionalShadow,ie.spotLights.value=ut.state.spot,ie.spotLightShadows.value=ut.state.spotShadow,ie.rectAreaLights.value=ut.state.rectArea,ie.ltc_1.value=ut.state.rectAreaLTC1,ie.ltc_2.value=ut.state.rectAreaLTC2,ie.pointLights.value=ut.state.point,ie.pointLightShadows.value=ut.state.pointShadow,ie.hemisphereLights.value=ut.state.hemi,ie.sunShadowMatrix.value=ut.state.sunShadowMatrix,ie.sunShadowCascade.value=ut.state.sunShadowCascade,ie.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,ie.spotLightMatrix.value=ut.state.spotLightMatrix,ie.spotLightMap.value=ut.state.spotLightMap,ie.pointShadowMatrix.value=ut.state.pointShadowMatrix),ht.lightProbeGrid=E.state.lightProbeGridArray.length>0,ht.currentProgram=Ue,ht.uniformsList=null,Ue}function hn(I){if(I.uniformsList===null){let J=I.currentProgram.getUniforms();I.uniformsList=oo.seqWithValue(J.seq,I.uniforms)}return I.uniformsList}function jt(I,J){let mt=A.get(I);mt.outputColorSpace=J.outputColorSpace,mt.batching=J.batching,mt.batchingColor=J.batchingColor,mt.instancing=J.instancing,mt.instancingColor=J.instancingColor,mt.instancingMorph=J.instancingMorph,mt.skinning=J.skinning,mt.morphTargets=J.morphTargets,mt.morphNormals=J.morphNormals,mt.morphColors=J.morphColors,mt.morphTargetsCount=J.morphTargetsCount,mt.numClippingPlanes=J.numClippingPlanes,mt.numIntersection=J.numClipIntersection,mt.vertexAlphas=J.vertexAlphas,mt.vertexTangents=J.vertexTangents,mt.toneMapping=J.toneMapping}function _t(I,J){if(I.length===0)return null;if(I.length===1)return I[0].texture!==null?I[0]:null;y.setFromMatrixPosition(J.matrixWorld);for(let mt=0,ht=I.length;mt<ht;mt++){let ut=I[mt];if(ut.texture!==null&&ut.boundingBox.containsPoint(y))return ut}return null}function zt(I,J,mt,ht,ut){J.isScene!==!0&&(J=Kt),k.resetTextureUnits();let Yt=J.fog,Qt=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial?J.environment:null,$t=st===null?C.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ke.workingColorSpace,ne=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial&&!ht.envMap||ht.isMeshPhongMaterial&&!ht.envMap,ae=K.get(ht.envMap||Qt,ne),Ce=ht.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,Ue=!!mt.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),ie=!!mt.morphAttributes.position,Ye=!!mt.morphAttributes.normal,xn=!!mt.morphAttributes.color,an=Hi;ht.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(an=C.toneMapping);let nn=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,Bn=nn!==void 0?nn.length:0,Jt=A.get(ht),jn=E.state.lights;if(kt===!0&&(Ot===!0||I!==lt)){let sn=I===lt&&ht.id===tt;Ut.setState(ht,I,sn)}let Ve=!1;ht.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==jn.state.version||Jt.outputColorSpace!==$t||ut.isBatchedMesh&&Jt.batching===!1||!ut.isBatchedMesh&&Jt.batching===!0||ut.isBatchedMesh&&Jt.batchingColor===!0&&ut._colorsTexture===null||ut.isBatchedMesh&&Jt.batchingColor===!1&&ut._colorsTexture!==null||ut.isInstancedMesh&&Jt.instancing===!1||!ut.isInstancedMesh&&Jt.instancing===!0||ut.isSkinnedMesh&&Jt.skinning===!1||!ut.isSkinnedMesh&&Jt.skinning===!0||ut.isInstancedMesh&&Jt.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&Jt.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&Jt.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&Jt.instancingMorph===!1&&ut.morphTexture!==null||Jt.envMap!==ae||ht.fog===!0&&Jt.fog!==Yt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==Ut.numPlanes||Jt.numIntersection!==Ut.numIntersection)||Jt.vertexAlphas!==Ce||Jt.vertexTangents!==Ue||Jt.morphTargets!==ie||Jt.morphNormals!==Ye||Jt.morphColors!==xn||Jt.toneMapping!==an||Jt.morphTargetsCount!==Bn||!!Jt.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(Ve=!0):(Ve=!0,Jt.__version=ht.version);let mi=Jt.currentProgram;Ve===!0&&(mi=Zn(ht,J,ut),F&&ht.isNodeMaterial&&F.onUpdateProgram(ht,mi,Jt));let Zi=!1,Ts=!1,Er=!1,tn=mi.getUniforms(),dn=Jt.uniforms;if(f.useProgram(mi.program)&&(Zi=!0,Ts=!0,Er=!0),ht.id!==tt&&(tt=ht.id,Ts=!0),Jt.needsLights){let sn=_t(E.state.lightProbeGridArray,ut);Jt.lightProbeGrid!==sn&&(Jt.lightProbeGrid=sn,Ts=!0)}if(Zi||lt!==I){f.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),tn.setValue(X,"projectionMatrix",I.projectionMatrix),tn.setValue(X,"viewMatrix",I.matrixWorldInverse);let Rs=tn.map.cameraPosition;Rs!==void 0&&Rs.setValue(X,qt.setFromMatrixPosition(I.matrixWorld)),D.logarithmicDepthBuffer&&tn.setValue(X,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&tn.setValue(X,"isOrthographic",I.isOrthographicCamera===!0),lt!==I&&(lt=I,Ts=!0,Er=!0)}if(Jt.needsLights&&(jn.state.sunShadowMap.length>0&&tn.setValue(X,"sunShadowMap",jn.state.sunShadowMap,k),jn.state.directionalShadowMap.length>0&&tn.setValue(X,"directionalShadowMap",jn.state.directionalShadowMap,k),jn.state.spotShadowMap.length>0&&tn.setValue(X,"spotShadowMap",jn.state.spotShadowMap,k),jn.state.pointShadowMap.length>0&&tn.setValue(X,"pointShadowMap",jn.state.pointShadowMap,k)),ut.isSkinnedMesh){tn.setOptional(X,ut,"bindMatrix"),tn.setOptional(X,ut,"bindMatrixInverse");let sn=ut.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),tn.setValue(X,"boneTexture",sn.boneTexture,k))}ut.isBatchedMesh&&(tn.setOptional(X,ut,"batchingTexture"),tn.setValue(X,"batchingTexture",ut._matricesTexture,k),tn.setOptional(X,ut,"batchingIdTexture"),tn.setValue(X,"batchingIdTexture",ut._indirectTexture,k),tn.setOptional(X,ut,"batchingColorTexture"),ut._colorsTexture!==null&&tn.setValue(X,"batchingColorTexture",ut._colorsTexture,k));let As=mt.morphAttributes;if((As.position!==void 0||As.normal!==void 0||As.color!==void 0)&&N.update(ut,mt,mi),(Ts||Jt.receiveShadow!==ut.receiveShadow)&&(Jt.receiveShadow=ut.receiveShadow,tn.setValue(X,"receiveShadow",ut.receiveShadow)),(ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial)&&ht.envMap===null&&J.environment!==null&&(dn.envMapIntensity.value=J.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=Mv()),Ts){if(tn.setValue(X,"toneMappingExposure",C.toneMappingExposure),Jt.needsLights&&oe(dn,Er),Yt&&ht.fog===!0&&Bt.refreshFogUniforms(dn,Yt),Bt.refreshMaterialUniforms(dn,ht,ot,rt,E.state.transmissionRenderTarget[I.id]),Jt.needsLights&&Jt.lightProbeGrid){let sn=Jt.lightProbeGrid;dn.probesSH.value=sn.texture,dn.probesMin.value.copy(sn.boundingBox.min),dn.probesMax.value.copy(sn.boundingBox.max),dn.probesResolution.value.copy(sn.resolution)}oo.upload(X,hn(Jt),dn,k)}if(ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(oo.upload(X,hn(Jt),dn,k),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&tn.setValue(X,"center",ut.center),tn.setValue(X,"modelViewMatrix",ut.modelViewMatrix),tn.setValue(X,"normalMatrix",ut.normalMatrix),tn.setValue(X,"modelMatrix",ut.matrixWorld),ht.uniformsGroups!==void 0){let sn=ht.uniformsGroups;for(let Rs=0,Tr=sn.length;Rs<Tr;Rs++){let lf=sn[Rs];nt.update(lf,mi),nt.bind(lf,mi)}}return mi}function oe(I,J){I.ambientLightColor.needsUpdate=J,I.lightProbe.needsUpdate=J,I.sunLights.needsUpdate=J,I.sunLightShadows.needsUpdate=J,I.directionalLights.needsUpdate=J,I.directionalLightShadows.needsUpdate=J,I.pointLights.needsUpdate=J,I.pointLightShadows.needsUpdate=J,I.spotLights.needsUpdate=J,I.spotLightShadows.needsUpdate=J,I.rectAreaLights.needsUpdate=J,I.hemisphereLights.needsUpdate=J}function Qe(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(I,J,mt){let ht=A.get(I);ht.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),A.get(I.texture).__webglTexture=J,A.get(I.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:mt,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,J){let mt=A.get(I);mt.__webglFramebuffer=J,mt.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(I,J=0,mt=0){st=I,Z=J,q=mt;let ht=null,ut=!1,Yt=!1;if(I){let $t=A.get(I);if($t.__useDefaultFramebuffer!==void 0){f.bindFramebuffer(X.FRAMEBUFFER,$t.__webglFramebuffer),at.copy(I.viewport),At.copy(I.scissor),Ct=I.scissorTest,f.viewport(at),f.scissor(At),f.setScissorTest(Ct),tt=-1;return}else if($t.__webglFramebuffer===void 0)k.setupRenderTarget(I);else if($t.__hasExternalTextures)k.rebindTextures(I,A.get(I.texture).__webglTexture,A.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ce=I.depthTexture;if($t.__boundDepthTexture!==Ce){if(Ce!==null&&A.has(Ce)&&(I.width!==Ce.image.width||I.height!==Ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(I)}}let ne=I.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Yt=!0);let ae=A.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ae[J])?ht=ae[J][mt]:ht=ae[J],ut=!0):I.samples>0&&k.useMultisampledRTT(I)===!1?ht=A.get(I).__webglMultisampledFramebuffer:Array.isArray(ae)?ht=ae[mt]:ht=ae,at.copy(I.viewport),At.copy(I.scissor),Ct=I.scissorTest}else at.copy(Lt).multiplyScalar(ot).floor(),At.copy(Xt).multiplyScalar(ot).floor(),Ct=Ee;if(mt!==0&&(ht=H),f.bindFramebuffer(X.FRAMEBUFFER,ht)&&f.drawBuffers(I,ht),f.viewport(at),f.scissor(At),f.setScissorTest(Ct),ut){let $t=A.get(I.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+J,$t.__webglTexture,mt)}else if(Yt){let $t=J;for(let ne=0;ne<I.textures.length;ne++){let ae=A.get(I.textures[ne]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+ne,ae.__webglTexture,mt,$t)}}else if(I!==null&&mt!==0){let $t=A.get(I.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,$t.__webglTexture,mt)}tt=-1};function gn(I){let J=A.get(I);return(J.__readFormat!==I.format||J.__readType!==I.type)&&(J.__readFormat=I.format,J.__readType=I.type,J.__formatReadable=D.textureFormatReadable(I.format),J.__typeReadable=D.textureTypeReadable(I.type)),J}this.readRenderTargetPixels=function(I,J,mt,ht,ut,Yt,Qt,$t=0){if(!(I&&I.isWebGLRenderTarget)){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ne=A.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Qt!==void 0&&(ne=ne[Qt]),ne){f.bindFramebuffer(X.FRAMEBUFFER,ne);try{let ae=I.textures[$t],Ce=ae.format,Ue=ae.type;I.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+$t);let ie=gn(ae);if(ie.__formatReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=I.width-ht&&mt>=0&&mt<=I.height-ut&&X.readPixels(J,mt,ht,ut,Q.convert(Ce),Q.convert(Ue),Yt)}finally{let ae=st!==null?A.get(st).__webglFramebuffer:null;f.bindFramebuffer(X.FRAMEBUFFER,ae)}}},this.readRenderTargetPixelsAsync=async function(I,J,mt,ht,ut,Yt,Qt,$t=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ne=A.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Qt!==void 0&&(ne=ne[Qt]),ne)if(J>=0&&J<=I.width-ht&&mt>=0&&mt<=I.height-ut){f.bindFramebuffer(X.FRAMEBUFFER,ne);let ae=I.textures[$t],Ce=ae.format,Ue=ae.type;I.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+$t);let ie=gn(ae);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Ye),X.bufferData(X.PIXEL_PACK_BUFFER,Yt.byteLength,X.STREAM_READ),X.readPixels(J,mt,ht,ut,Q.convert(Ce),Q.convert(Ue),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let xn=st!==null?A.get(st).__webglFramebuffer:null;f.bindFramebuffer(X.FRAMEBUFFER,xn);let an=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await wd(X,an,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Ye),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Yt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Ye),X.deleteSync(an),Yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,J=null,mt=0){let ht=Math.pow(2,-mt),ut=Math.floor(I.image.width*ht),Yt=Math.floor(I.image.height*ht),Qt=J!==null?J.x:0,$t=J!==null?J.y:0;k.setTexture2D(I,0),X.copyTexSubImage2D(X.TEXTURE_2D,mt,0,0,Qt,$t,ut,Yt),f.unbindTexture()},this.copyTextureToTexture=function(I,J,mt=null,ht=null,ut=0,Yt=0){let Qt,$t,ne,ae,Ce,Ue,ie,Ye,xn,an=I.isCompressedTexture?I.mipmaps[Yt]:I.image;if(mt!==null)Qt=mt.max.x-mt.min.x,$t=mt.max.y-mt.min.y,ne=mt.isBox3?mt.max.z-mt.min.z:1,ae=mt.min.x,Ce=mt.min.y,Ue=mt.isBox3?mt.min.z:0;else{let dn=Math.pow(2,-ut);Qt=Math.floor(an.width*dn),$t=Math.floor(an.height*dn),I.isDataArrayTexture?ne=an.depth:I.isData3DTexture?ne=Math.floor(an.depth*dn):ne=1,ae=0,Ce=0,Ue=0}ht!==null?(ie=ht.x,Ye=ht.y,xn=ht.z):(ie=0,Ye=0,xn=0);let nn=Q.convert(J.format),Bn=Q.convert(J.type),Jt;J.isData3DTexture?(k.setTexture3D(J,0),Jt=X.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(k.setTexture2DArray(J,0),Jt=X.TEXTURE_2D_ARRAY):(k.setTexture2D(J,0),Jt=X.TEXTURE_2D),f.activeTexture(X.TEXTURE0),f.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,J.flipY),f.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),f.pixelStorei(X.UNPACK_ALIGNMENT,J.unpackAlignment);let jn=f.getParameter(X.UNPACK_ROW_LENGTH),Ve=f.getParameter(X.UNPACK_IMAGE_HEIGHT),mi=f.getParameter(X.UNPACK_SKIP_PIXELS),Zi=f.getParameter(X.UNPACK_SKIP_ROWS),Ts=f.getParameter(X.UNPACK_SKIP_IMAGES);f.pixelStorei(X.UNPACK_ROW_LENGTH,an.width),f.pixelStorei(X.UNPACK_IMAGE_HEIGHT,an.height),f.pixelStorei(X.UNPACK_SKIP_PIXELS,ae),f.pixelStorei(X.UNPACK_SKIP_ROWS,Ce),f.pixelStorei(X.UNPACK_SKIP_IMAGES,Ue);let Er=I.isDataArrayTexture||I.isData3DTexture,tn=J.isDataArrayTexture||J.isData3DTexture;if(I.isDepthTexture){let dn=A.get(I),As=A.get(J),sn=A.get(dn.__renderTarget),Rs=A.get(As.__renderTarget);f.bindFramebuffer(X.READ_FRAMEBUFFER,sn.__webglFramebuffer),f.bindFramebuffer(X.DRAW_FRAMEBUFFER,Rs.__webglFramebuffer);for(let Tr=0;Tr<ne;Tr++)Er&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,A.get(I).__webglTexture,ut,Ue+Tr),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,A.get(J).__webglTexture,Yt,xn+Tr)),X.blitFramebuffer(ae,Ce,Qt,$t,ie,Ye,Qt,$t,X.DEPTH_BUFFER_BIT,X.NEAREST);f.bindFramebuffer(X.READ_FRAMEBUFFER,null),f.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(ut!==0||I.isRenderTargetTexture||A.has(I)){let dn=A.get(I),As=A.get(J);f.bindFramebuffer(X.READ_FRAMEBUFFER,B),f.bindFramebuffer(X.DRAW_FRAMEBUFFER,U);for(let sn=0;sn<ne;sn++)Er?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,dn.__webglTexture,ut,Ue+sn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,dn.__webglTexture,ut),tn?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,As.__webglTexture,Yt,xn+sn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,As.__webglTexture,Yt),ut!==0?X.blitFramebuffer(ae,Ce,Qt,$t,ie,Ye,Qt,$t,X.COLOR_BUFFER_BIT,X.NEAREST):tn?X.copyTexSubImage3D(Jt,Yt,ie,Ye,xn+sn,ae,Ce,Qt,$t):X.copyTexSubImage2D(Jt,Yt,ie,Ye,ae,Ce,Qt,$t);f.bindFramebuffer(X.READ_FRAMEBUFFER,null),f.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else tn?I.isDataTexture||I.isData3DTexture?X.texSubImage3D(Jt,Yt,ie,Ye,xn,Qt,$t,ne,nn,Bn,an.data):J.isCompressedArrayTexture?X.compressedTexSubImage3D(Jt,Yt,ie,Ye,xn,Qt,$t,ne,nn,an.data):X.texSubImage3D(Jt,Yt,ie,Ye,xn,Qt,$t,ne,nn,Bn,an):I.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Yt,ie,Ye,Qt,$t,nn,Bn,an.data):I.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Yt,ie,Ye,an.width,an.height,nn,an.data):X.texSubImage2D(X.TEXTURE_2D,Yt,ie,Ye,Qt,$t,nn,Bn,an);f.pixelStorei(X.UNPACK_ROW_LENGTH,jn),f.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ve),f.pixelStorei(X.UNPACK_SKIP_PIXELS,mi),f.pixelStorei(X.UNPACK_SKIP_ROWS,Zi),f.pixelStorei(X.UNPACK_SKIP_IMAGES,Ts),Yt===0&&J.generateMipmaps&&X.generateMipmap(Jt),f.unbindTexture()},this.initRenderTarget=function(I){A.get(I).__webglFramebuffer===void 0&&k.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?k.setTextureCube(I,0):I.isData3DTexture?k.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?k.setTexture2DArray(I,0):k.setTexture2D(I,0),f.unbindTexture()},this.resetState=function(){Z=0,q=0,st=null,f.reset(),pt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(t),e.unpackColorSpace=ke._getUnpackColorSpace()}};var ip={type:"change"},Ru={type:"start"},rp={type:"end"},Ic=new vs,sp=new Kn,wv=Math.cos(70*aa.DEG2RAD),An=new V,ii=2*Math.PI,Je={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Au=1e-6,Lc=class extends jo{constructor(t,e=null){super(t,e),this.state=Je.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vs.ROTATE,MIDDLE:Vs.DOLLY,RIGHT:Vs.PAN},this.touches={ONE:Gs.ROTATE,TWO:Gs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new vn,this._lastTargetPosition=new V,this._quat=new vn().setFromUnitVectors(t.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Kr,this._sphericalDelta=new Kr,this._scale=1,this._panOffset=new V,this._rotateStart=new Vt,this._rotateEnd=new Vt,this._rotateDelta=new Vt,this._panStart=new Vt,this._panEnd=new Vt,this._panDelta=new Vt,this._dollyStart=new Vt,this._dollyEnd=new Vt,this._dollyDelta=new Vt,this._dollyDirection=new V,this._mouse=new Vt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ev.bind(this),this._onPointerDown=Sv.bind(this),this._onPointerUp=Tv.bind(this),this._onContextMenu=Dv.bind(this),this._onMouseWheel=Cv.bind(this),this._onKeyDown=Pv.bind(this),this._onTouchStart=Iv.bind(this),this._onTouchMove=Lv.bind(this),this._onMouseDown=Av.bind(this),this._onMouseMove=Rv.bind(this),this._interceptControlDown=Nv.bind(this),this._interceptControlUp=Uv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Je.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ip),this.update(),this.state=Je.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;An.copy(e).sub(this.target),An.applyQuaternion(this._quat),this._spherical.setFromVector3(An),this.autoRotate&&this.state===Je.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ii:i>Math.PI&&(i-=ii),s<-Math.PI?s+=ii:s>Math.PI&&(s-=ii),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(An.setFromSpherical(this._spherical),An.applyQuaternion(this._quatInverse),e.copy(this.target).add(An),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=An.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new V(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new V(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=An.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ic.origin.copy(this.object.position),Ic.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ic.direction))<wv?this.object.lookAt(this.target):(sp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ic.intersectPlane(sp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Au||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Au||this._lastTargetPosition.distanceToSquared(this.target)>Au?(this.dispatchEvent(ip),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ii/60*this.autoRotateSpeed*t:ii/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){An.setFromMatrixColumn(e,0),An.multiplyScalar(-t),this._panOffset.add(An)}_panUp(t,e){this.screenSpacePanning===!0?An.setFromMatrixColumn(e,1):(An.setFromMatrixColumn(e,0),An.crossVectors(this.object.up,An)),An.multiplyScalar(t),this._panOffset.add(An)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;An.copy(s).sub(this.target);let r=An.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ii*this._rotateDelta.x/e.clientHeight),this._rotateUp(ii*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ii*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ii*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ii*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ii*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ii*this._rotateDelta.x/e.clientHeight),this._rotateUp(ii*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Vt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Sv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ev(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Tv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(rp),this.state=Je.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Av(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Vs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Je.DOLLY;break;case Vs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Je.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Je.ROTATE}break;case Vs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Je.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Je.PAN}break;default:this.state=Je.NONE}this.state!==Je.NONE&&this.dispatchEvent(Ru)}function Rv(n){switch(this.state){case Je.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Je.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Je.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Cv(n){this.enabled===!1||this.enableZoom===!1||this.state!==Je.NONE||(n.preventDefault(),this.dispatchEvent(Ru),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(rp))}function Pv(n){this.enabled!==!1&&this._handleKeyDown(n)}function Iv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Gs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Je.TOUCH_ROTATE;break;case Gs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Je.TOUCH_PAN;break;default:this.state=Je.NONE}break;case 2:switch(this.touches.TWO){case Gs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Je.TOUCH_DOLLY_PAN;break;case Gs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Je.TOUCH_DOLLY_ROTATE;break;default:this.state=Je.NONE}break;default:this.state=Je.NONE}this.state!==Je.NONE&&this.dispatchEvent(Ru)}function Lv(n){switch(this._trackPointer(n),this.state){case Je.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Je.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Je.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Je.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Je.NONE}}function Dv(n){this.enabled!==!1&&n.preventDefault()}function Nv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Uv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Si=Uint8Array,lo=Uint16Array,Fv=Int32Array,op=new Si([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ap=new Si([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),kv=new Si([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),lp=function(n,t){for(var e=new lo(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new Fv(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},cp=lp(op,2),hp=cp.b,Ov=cp.r;hp[28]=258,Ov[258]=28;var up=lp(ap,0),Bv=up.b,t3=up.r,Iu=new lo(32768);for(qe=0;qe<32768;++qe)Ss=(qe&43690)>>1|(qe&21845)<<1,Ss=(Ss&52428)>>2|(Ss&13107)<<2,Ss=(Ss&61680)>>4|(Ss&3855)<<4,Iu[qe]=((Ss&65280)>>8|(Ss&255)<<8)>>1;var Ss,qe,ua=(function(n,t,e){for(var i=n.length,s=0,r=new lo(t);s<i;++s)n[s]&&++r[n[s]-1];var o=new lo(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new lo(1<<t);var l=15-t;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],h=t-n[s],d=o[n[s]-1]++<<h,u=d|(1<<h)-1;d<=u;++d)a[Iu[d]>>l]=c}else for(a=new lo(i),s=0;s<i;++s)n[s]&&(a[s]=Iu[o[n[s]-1]++]>>15-n[s]);return a}),fa=new Si(288);for(qe=0;qe<144;++qe)fa[qe]=8;var qe;for(qe=144;qe<256;++qe)fa[qe]=9;var qe;for(qe=256;qe<280;++qe)fa[qe]=7;var qe;for(qe=280;qe<288;++qe)fa[qe]=8;var qe,fp=new Si(32);for(qe=0;qe<32;++qe)fp[qe]=5;var qe;var zv=ua(fa,9,1);var Hv=ua(fp,5,1),Cu=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},Gi=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},Pu=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},Vv=function(n){return(n+7)/8|0},Gv=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new Si(n.subarray(t,e))};var Wv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Wi=function(n,t,e){var i=new Error(t||Wv[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Wi),!e)throw i;return i},Xv=function(n,t,e,i){var s=n.length,r=i?i.length:0,o=s*8,a=!e,l=t.i,c=a||l!=2,h=t.f||0,d=t.p||0,u=t.b||0,p=t.l,x=t.d,w=t.m,g=t.n;if(!s||h&&!p)return a?new Si(0):e.subarray(0,t.b||0);a&&(e=new Si(s*3));var m=function(Lt){var Xt=e.length;if(Lt>Xt){var Ee=new Si(Math.max(Xt*2,Lt));Ee.set(e),e=Ee}};do{if(!p){h=Gi(n,d,1);var b=Gi(n,d+1,3);if(d+=3,b)if(b==1)p=zv,x=Hv,w=9,g=5;else if(b==2){var E=Gi(n,d,31)+257,L=Gi(n,d+10,15)+4,_=E+Gi(n,d+5,31)+1;d+=14;for(var R=new Si(_),C=new Si(19),P=0;P<L;++P)C[kv[P]]=Gi(n,d+P*3,7);d+=L*3;for(var F=Cu(C),H=(1<<F)-1,B=ua(C,F,1),P=0;P<_;){var U=B[Gi(n,d,H)];d+=U&15;var T=U>>4;if(T<16)R[P++]=T;else{var Z=0,q=0;for(T==16?(q=3+Gi(n,d,3),d+=2,Z=R[P-1]):T==17?(q=3+Gi(n,d,7),d+=3):T==18&&(q=11+Gi(n,d,127),d+=7);q--;)R[P++]=Z}}var st=R.subarray(0,E),tt=R.subarray(E);w=Cu(st),g=Cu(tt),p=ua(st,w,1),x=ua(tt,g,1)}else Wi(1);else{var T=Vv(d)+4,y=n[T-4]|n[T-3]<<8,M=T+y;if(M>s){l&&Wi(0);break}c&&m(u+y),e.set(n.subarray(T,Math.min(M,T+e.length-u)),u),t.b=u+=y,t.p=d=M*8,t.f=h;continue}if(d>o){l&&Wi(0);break}}c&&m(u+131072);for(var lt=(1<<w)-1,at=(1<<g)-1,At=d;;At=d){var Z=p[Pu(n,d)&lt],Ct=Z>>4;if(d+=Z&15,d>o){l&&Wi(0);break}if(Z||Wi(2),Ct<256)e[u++]=Ct;else if(Ct==256){At=d,p=null;break}else{var bt=Ct-254;if(Ct>264){var P=Ct-257,Ft=op[P];bt=Gi(n,d,(1<<Ft)-1)+hp[P],d+=Ft}var Nt=x[Pu(n,d)&at],rt=Nt>>4;Nt||Wi(3),d+=Nt&15;var tt=Bv[rt];if(rt>3){var Ft=ap[rt];tt+=Pu(n,d)&(1<<Ft)-1,d+=Ft}if(d>o){l&&Wi(0);break}c&&m(u+131072);var ot=u+bt;if(u<tt){var Et=r-tt,Wt=Math.min(tt,ot);for(Et+u<0&&Wi(3);u<Wt;++u)e[u]=i[Et+u]}for(;u<ot;++u)e[u]=e[u-tt]}}t.l=p,t.p=At,t.b=u,t.f=h,p&&(h=1,t.m=w,t.d=x,t.n=g)}while(!h&&(c||u<e.length));return u!=e.length&&a?Gv(e,0,u):e.subarray(0,u)};var $v=new Si(0);var qv=function(n,t){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&Wi(6,"invalid zlib data"),(n[1]>>5&1)==+!t&&Wi(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function dp(n,t){return Xv(n.subarray(qv(n,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var Yv=typeof TextDecoder!="undefined"&&new TextDecoder,Zv=0;try{Yv.decode($v,{stream:!0}),Zv=1}catch{}var rn={far:[-1300,-925,1800,1700],near:[-310,-125,460,230],shore:[-352,-111,512,256],quay:[-256,72.14,-256,75.5,-250.5,75.5,-249.5,71.5,-247.5,70.5,-247,69,-247,69,-244.5,69.5,-243.5,68.5,-238,61,-237,62.5,-233.5,60.5,-228.5,56,-231.5,60,-227.5,59,-228.5,56,-220.5,56,-220.5,53,-217,53,-218,56,-217,56,-207.8,41.87,-202,48.5,-202,47,-197.98,38.47,-196,46,-190.5,44,-186,43,-190,45.5,-185.5,45,-172.5,44,-183.5,45.5,-172.5,45.5,-152.5,39,-157.5,42.5,-152.5,40,-149,37,-148,38.5,-142.5,35.5,-143.83,27.87,-140.5,35.5,-137,32,-127.71,15.74,-134,29.5,-119.5,19.5,-113,14.5,-112.5,16,-109.5,15,-100,12.5,-109,17.5,-98.5,16,-87.07,3.02,-91,12.5,-61,2.5,-47.5,-4.5,-50.5,-.5,-46.5,-3,-47.5,-4.5,-43,-7.5,-43.5,-9,-43.5,-9,-42,-10,-43,-11,-41,-12.5,-39.5,-10,-34.5,-13,-37.05,-21.47,-31,-16,-29,-20.5,-23.5,-25.5,-24.5,-23,-22.5,-24.5,-18,-30,-21,-26,-17,-29,-18.27,-39.54,-15.5,-31.5,-6.5,-40,-6.5,-40,-5,-38,-1.5,-40.5,5.5,-35.5,3.5,-33,5,-33.5,5.5,-35.5,7.5,-35.5,7,-36.5,1,-42,5.5,-43.5,5.5,-45.5,10.5,-46,10.5,-43.5,15.5,-43.5,21,-44,20.5,-42,22.5,-41.5,46.98,-28.4,24,-38.5,47,-18,60.27,-23.14,55.5,-17,63,-12,63,-8.5,60.5,-10,60,-9,63,-8.5,64,-7.5,65,-8,68,12.5,65.5,6,65.5,9.5,65.5,6,68,12.5,71,14,68,.5,72,15.07,72,-12.46,63,-12,69.44,-16.31,67.91,-18,50.5,-21.5,53,-28.84,50.69,-29.25,50.5,-21.5,49.13,-29.13,46.98,-28.4,26,-41,33.61,-42.48,32.49,-45.24,24,-43.5,27.7,-50.31,25.53,-51.1,23,-43.5,21.77,-51.71,21,-44,3.24,-52.91,10.5,-46,11.25,-53.71,.02,-50.98,5.5,-45.5,1.19,-51.94,5.5,-45.5,.02,-50.98,-1.16,-49.45,1,-42,-2.83,-48.74,-4.17,-47.77,-6.5,-40,-6.99,-47.73,-8.5,-47.49,-6.5,-40,-11.24,-46.13,-18.27,-39.54,-16.5,-32,-19.73,-39.04,-21.66,-37.78,-23.5,-25.5,-26.92,-32.99,-30.08,-29.58,-29,-20.5,-34.49,-25.98,-35.76,-24.28,-41,-12.5,-42.17,-20.16,-45.02,-19.13,-43,-11,-49.28,-15.53,-50.35,-13.46,-43,-11,-50.35,-13.46,-50.78,-11.63,-51.5,-2.5,-64.05,-4.65,-61,2.5,-92,9,-89.05,1.83,-90.54,1.39,-92,9,-92.09,1.25,-94.38,1.62,-100,12.5,-105.03,6.6,-106.27,7.96,-113,14.5,-121.69,8.73,-119,16,-120,16.5,-124.13,9.94,-125.85,11.42,-120,16.5,-127.07,13.33,-127.71,15.74,-135,28.5,-137.84,21.29,-139.78,22.4,-135,28.5,-141.33,24.02,-143.21,27.25,-142.5,35.5,-147.5,29.4,-149,37,-149,37,-149.92,29.3,-152.15,29.92,-152.5,39,-156.97,32.67,-158.78,34.48,-172.5,44,-175.47,36.84,-177.07,37.75,-183.5,43,-179.85,36.17,-181.99,35.4,-186,43,-187.55,35.41,-189.86,36.29,-190.5,44,-192.41,36.49,-197.98,38.47,-202,47,-206.16,40.46,-207.8,41.87,-213,51,-215.61,43.7,-218.83,45.25,-220.5,53,-224.81,46.56,-226.61,48.25,-228.5,56,-231.51,48.86,-233.81,50.37,-234.5,58.5,-238.51,51.87,-240.57,53.69,-250.04,60.85,-243.5,65,-248.63,59.19,-243.5,65,-250.04,60.85,-250.73,62.21,-256,72.14,-256.18,67.57,-256.8,68.91,-256,72.14,-256.8,68.91,-257.99,73.51,-256,72.14,-250.5,75.5,-249.5,71.5,-247,69,-243.5,68.5,-243.5,65,-238,61,-233.5,60.5,-234.5,58.5,-231.5,60,-228.5,56,-232.5,58,-218,56,-217,53,-218.5,53,-190,45.5,-186,43,-190.5,44,-183.5,45.5,-172.5,44,-183.5,43,-158.78,34.48,-157.5,42.5,-152.5,39,-143.21,27.25,-137,32,-135,28.5,-127.71,15.74,-119.5,19.5,-120,16.5,-109,17.5,-100,12.5,-109.5,15,-52.81,-10.13,-51.5,-2.5,-47.5,-4.5,-50.5,-.5,-47.5,-4.5,-51.5,-2.5,-50.78,-11.63,-43.5,-9,-43,-11,-41,-12.5,-34.5,-13,-34.5,-14,-24.5,-23,-23.5,-25.5,-26,-23,-21,-26,-18,-30,-22,-27,7.5,-35.5,5.5,-35.5,5,-33.5,10.5,-46,15.5,-43.5,16,-44.5,21,-44,22.5,-41.5,23,-43.5,46.98,-28.4,47,-18,50.5,-21.5,60.5,-10,63,-8.5,63,-9.5,65.5,6,71,14,68,.5,66.5,-7,72,-12.46,70.58,-13.59,63,-12,67.91,-18,60.27,-23.14,49.13,-29.13,50.5,-21.5,50.69,-29.25,24,-43.5,32.49,-45.24,29.54,-48.92,16,-44.5,21.77,-51.71,15.14,-52.2,1.19,-51.94,5.5,-45.5,3.24,-52.91,-6.5,-40,-8.5,-47.49,-11.24,-46.13,-16.5,-32,-21.66,-37.78,-24.39,-34.36,-26,-23,-30.08,-29.58,-34.49,-25.98,-43,-11,-45.02,-19.13,-48.25,-16.7,-92,9,-90.54,1.39,-92.09,1.25,-105.03,6.6,-100,12.5,-103.78,5.74,-124.13,9.94,-119,16,-121.69,8.73,-120,16.5,-125.85,11.42,-127.07,13.33,-135,28.5,-139.78,22.4,-141.33,24.02,-149,37,-152.15,29.92,-156.97,32.67,-177.81,37.75,-172.5,44,-177.07,37.75,-186,43,-181.99,35.4,-187.55,35.41,-202,47,-204.03,39.52,-206.16,40.46,-224.81,46.56,-220.5,53,-222.75,45.58,-231.51,48.86,-228.5,56,-229.27,48.29,-238.51,51.87,-234.5,58.5,-237.12,51.21,-248.63,59.19,-243.5,65,-242.56,54.73,-256.18,67.57,-256,72.14,-249.5,71.5,-252.38,63.42,-249.5,71.5,-247,69,-233.81,50.37,-232.5,58,-228.5,56,-218.83,45.25,-217,53,-213,51,-156.97,32.67,-152.5,39,-149,37,-143.83,27.87,-137,32,-143.21,27.25,-106.27,7.96,-109.5,15,-100,12.5,-50.78,-11.63,-47.5,-4.5,-43.5,-9,-31,-16,-37.05,-21.47,-34.5,-14,-30.08,-29.58,-26,-23,-23.5,-25.5,-24.39,-34.36,-18,-30,-16.5,-32,3.5,-33,5.5,-35.5,-1.5,-40.5,21.77,-51.71,16,-44.5,21,-44,25.53,-51.1,23,-43.5,24,-43.5,24,-38.5,33.71,-40.23,26,-41,63,-9.5,63,-8.5,65,-8,72,15.07,68,.5,71,14,53,-28.84,50.5,-21.5,54.42,-28.19,24,-43.5,29.54,-48.92,27.7,-50.31,10.5,-46,3.24,-52.91,5.5,-45.5,-6.99,-47.73,-6.5,-40,-4.73,-47.54,-22,-27,-24.39,-34.36,-26.92,-32.99,-43,-11,-48.25,-16.7,-49.28,-15.53,-92,9,-94.38,1.62,-103.78,5.74,-121.69,8.73,-113,14.5,-113.35,6.76,-140.5,35.5,-143.83,27.87,-142.5,35.5,-157.5,42.5,-158.78,34.48,-159.69,34.93,-190.5,44,-189.86,36.29,-192.41,36.49,-222.75,45.58,-220.5,53,-218.83,45.25,-234.5,58.5,-233.81,50.37,-237.12,51.21,-256.18,67.57,-249.5,71.5,-252.38,63.42,-250.73,62.21,-247,69,-243.5,65,-217,53,-218.83,45.25,-218.5,53,-157.5,42.5,-159.69,34.93,-172.5,44,-145.51,28.36,-142.5,35.5,-143.83,27.87,-103.78,5.74,-100,12.5,-92,9,-64.05,-4.65,-51.5,-2.5,-55.11,-9.36,-34.49,-25.98,-29,-20.5,-26,-23,-1.5,-40.5,5.5,-35.5,1,-42,21.77,-51.71,23,-43.5,25.53,-51.1,55.5,-17,60.27,-23.14,50.5,-21.5,63,-12,63,-9.5,65,-8,68,.5,72,-12.46,66.5,-7,54.42,-28.19,50.5,-21.5,60.27,-23.14,32.49,-45.24,24,-43.5,26,-41,-2.83,-48.74,1,-42,-1.16,-49.45,-19.73,-39.04,-16.5,-32,-18.27,-39.54,-42.17,-20.16,-41,-12.5,-39.32,-20.06,-113.35,6.76,-113,14.5,-108.14,7.37,-137.84,21.29,-135,28.5,-134.97,20.75,-149.92,29.3,-149,37,-147.5,29.4,-202,47,-197.98,38.47,-204.03,39.52,-228.5,56,-226.61,48.25,-229.27,48.29,-247,69,-250.73,62.21,-252.38,63.42,-242.56,54.73,-238,61,-240.57,53.69,-202,48.5,-207.8,41.87,-213,51,-174.02,36.4,-172.5,44,-159.69,34.93,-87.07,3.02,-61,2.5,-64.05,-4.65,-45.02,-19.13,-43,-11,-41,-12.5,-26.92,-32.99,-23.5,-25.5,-22,-27,-4.17,-47.77,-1.5,-40.5,1,-42,70.58,-13.59,65,-8,66.5,-7,-1.5,-40.5,-4.73,-47.54,-6.5,-40,-47.5,-4.5,-50.78,-11.63,-52.81,-10.13,-189.86,36.29,-190.5,44,-186,43,-238,61,-242.56,54.73,-243.5,65,-175.47,36.84,-172.5,44,-174.02,36.4,-91,12.5,-87.07,3.02,-92,9,-24.39,-34.36,-22,-27,-18,-30,-1.16,-49.45,1,-42,5.5,-45.5,65,-8,70.58,-13.59,63,-12,-213,51,-207.8,41.87,-215.61,43.7,-240.57,53.69,-238,61,-234.5,58.5,-172.5,44,-177.81,37.75,-183.5,43,-15.5,-31.5,-18.27,-39.54,-16.5,-32,69.44,-16.31,63,-12,70.58,-13.59,-197.98,38.47,-202,47,-196,46,-233.81,50.37,-234.5,58.5,-232.5,58,24,-38.5,46.98,-28.4,33.71,-40.23,-226.61,48.25,-228.5,56,-220.5,53,33.61,-42.48,26,-41,33.71,-40.23,-218.83,45.25,-220.5,53,-218.5,53,16,-44.5,15.14,-52.2,10.5,-46,-181.99,35.4,-186,43,-183.5,43,13.46,-53.16,10.5,-46,15.14,-52.2,-179.85,36.17,-183.5,43,-177.81,37.75,11.25,-53.71,10.5,-46,13.46,-53.16,-147.5,29.4,-142.5,35.5,-145.51,28.36,-4.73,-47.54,-1.5,-40.5,-4.17,-47.77,-134,29.5,-134.97,20.75,-135,28.5,-29,-20.5,-35.76,-24.28,-37.05,-21.47,-134.97,20.75,-134,29.5,-127.71,15.74,-39.32,-20.06,-34.5,-14,-37.05,-21.47,-124.13,9.94,-120,16.5,-119,16,-34.5,-14,-39.32,-20.06,-41,-12.5,-109.5,15,-108.14,7.37,-113,14.5,-51.5,-2.5,-52.81,-10.13,-55.11,-9.36,-108.14,7.37,-109.5,15,-106.27,7.96,-89.05,1.83,-92,9,-87.07,3.02],wall:[-256,72.14,-256,75.5,-250.5,75.5,-249.5,71.5,-247.5,70.5,-247,69,-244.5,69.5,-243.5,68.5,-243.5,65,-238,61,-237,62.5,-233.5,60.5,-234.5,58.5,-232.5,58,-231.5,60,-227.5,59,-228.5,56,-220.5,56,-220.5,53,-218.5,53,-218,56,-217,56,-217,53,-213,51,-202,48.5,-202,47,-196,46,-190.5,44,-190,45.5,-185.5,45,-186,43,-183.5,43,-183.5,45.5,-172.5,45.5,-172.5,44,-157.5,42.5,-152.5,40,-152.5,39,-149,37,-148,38.5,-142.5,35.5,-140.5,35.5,-137,32,-135,28.5,-134,29.5,-119.5,19.5,-120,16.5,-119,16,-113,14.5,-112.5,16,-109.5,15,-109,17.5,-98.5,16,-100,12.5,-92,9,-91,12.5,-61,2.5,-51.5,-2.5,-50.5,-.5,-46.5,-3,-47.5,-4.5,-43,-7.5,-43.5,-9,-42,-10,-43,-11,-41,-12.5,-39.5,-10,-34.5,-13,-34.5,-14,-31,-16,-29,-20.5,-26,-23,-24.5,-23,-22.5,-24.5,-23.5,-25.5,-22,-27,-21,-26,-17,-29,-18,-30,-16.5,-32,-15.5,-31.5,-6.5,-40,-5,-38,-1.5,-40.5,3.5,-33,5,-33.5,7.5,-35.5,7,-36.5,5.5,-35.5,1,-42,5.5,-43.5,5.5,-45.5,10.5,-46,10.5,-43.5,15.5,-43.5,16,-44.5,21,-44,20.5,-42,22.5,-41.5,23,-43.5,24,-43.5,26,-41,24,-38.5,47,-18,50.5,-21.5,55.5,-17,63,-12,63,-9.5,60.5,-10,60,-9,63,-8.5,64,-7.5,65,-8,66.5,-7,68,.5,65.5,6,65.5,9.5,68,12.5,71,14,72,15.07,72,-12.46,70.58,-13.59,69.44,-16.31,67.91,-18,60.27,-23.14,54.42,-28.19,53,-28.84,50.69,-29.25,49.13,-29.13,46.98,-28.4,33.71,-40.23,33.61,-42.48,32.49,-45.24,29.54,-48.92,27.7,-50.31,25.53,-51.1,21.77,-51.71,15.14,-52.2,13.46,-53.16,11.25,-53.71,3.24,-52.91,1.19,-51.94,.02,-50.98,-1.16,-49.45,-2.83,-48.74,-4.17,-47.77,-4.73,-47.54,-6.99,-47.73,-8.5,-47.49,-11.24,-46.13,-18.27,-39.54,-19.73,-39.04,-21.66,-37.78,-24.39,-34.36,-26.92,-32.99,-30.08,-29.58,-34.49,-25.98,-35.76,-24.28,-37.05,-21.47,-39.32,-20.06,-42.17,-20.16,-45.02,-19.13,-48.25,-16.7,-49.28,-15.53,-50.35,-13.46,-50.78,-11.63,-52.81,-10.13,-55.11,-9.36,-64.05,-4.65,-87.07,3.02,-89.05,1.83,-90.54,1.39,-92.09,1.25,-94.38,1.62,-103.78,5.74,-105.03,6.6,-106.27,7.96,-108.14,7.37,-113.35,6.76,-121.69,8.73,-124.13,9.94,-125.85,11.42,-127.07,13.33,-127.71,15.74,-134.97,20.75,-137.84,21.29,-139.78,22.4,-141.33,24.02,-143.21,27.25,-143.83,27.87,-145.51,28.36,-147.5,29.4,-149.92,29.3,-152.15,29.92,-156.97,32.67,-158.78,34.48,-159.69,34.93,-174.02,36.4,-175.47,36.84,-177.07,37.75,-177.81,37.75,-179.85,36.17,-181.99,35.4,-187.55,35.41,-189.86,36.29,-192.41,36.49,-197.98,38.47,-204.03,39.52,-206.16,40.46,-207.8,41.87,-215.61,43.7,-218.83,45.25,-222.75,45.58,-224.81,46.56,-226.61,48.25,-229.27,48.29,-231.51,48.86,-233.81,50.37,-237.12,51.21,-238.51,51.87,-240.57,53.69,-242.56,54.73,-248.63,59.19,-250.04,60.85,-250.73,62.21,-252.38,63.42,-256.18,67.57,-256.8,68.91,-257.99,73.51,-256,72.14],houses:[[-17,-56.5,6.5,5,141,1.36,2.87,19.6,-6.5,-40],[-245,49,9.5,5.5,150,.74,1.35,13.9,-238,61],[-254.5,54,8.5,5.5,155,.75,1.06,15.6,-243.5,65],[-127,11,9,7,147,.45,.82,8.9,-120,16.5],[14,-83,3,3,48,7.43,7.9,37.2,10.5,-46],[20,-82,4,3,41,7.72,8.19,37.2,10.5,-46],[15,-61.5,7.5,2.5,20,1.53,2.58,16.1,10.5,-46],[13,-53,9,4.5,2,.45,.9,7.4,10.5,-46],[18,-64.5,8.5,4.5,23,2.04,4.28,20,10.5,-46],[52,-53.5,4.5,4,120,5.12,7.6,28.8,26,-41],[33.5,-50.5,6.5,4.5,34,.74,1.42,11.8,24.29,-43.13],[27,-55.5,8.5,5,23,.83,1.89,12.4,24,-43.5],[38.5,-46,4,6.5,122,.8,1.77,13.5,26,-41],[5.5,-49.5,3,4.5,74,.45,.45,4,5.9,-45.54],[-9,-43.5,4,3.5,54,.45,.54,4.3,-6.5,-40],[-3.5,-51,10.5,5,150,.52,1.01,10.1,1,-42],[34.5,-66.5,4.5,2.5,31,4.98,6.31,25.3,24,-43.5],[-10,-61,2.5,2.5,61,2.28,3.08,21.3,-6.5,-40],[46.5,-57,9,4,30,3.99,7.06,26,26,-41],[22,-72.5,7.5,3.5,27,5.37,7.08,28.5,19.17,-44.18],[-3,-45.5,6.5,2,148,.45,.41,5.2,-1.5,-40.5],[56,-49.5,6.5,3.5,42,5.29,7.16,28.5,50.5,-21.5],[-6,-57,4,4,148,1.17,1.97,16.3,5.5,-45.5],[64.5,-22,7.5,6,134,.68,1.31,9.2,59.42,-14.38],[45.5,-52.5,4.5,2.5,35,3.06,4.63,22.6,26,-41],[51.5,-47,3,8,133,3.46,4.82,24.6,35.1,-28.6],[36,-42,6,4,33,.5,1.01,10,26,-41],[-41.5,-19,5.5,5,153,.45,.7,6.5,-41,-12.5],[-98,-0,5,5,82,.57,.75,10.7,-93.73,9.76],[-160.5,27,4,3.5,163,.7,.79,14.4,-152.5,39],[123,60,9,3,55,1.64,3.26,14.8,117,73.5],[-86,9,10.5,3,161,.45,.39,1.7,-85.45,10.65],[-158,21,4.5,1.5,64,.79,1.16,18.4,-149,37],[-87.5,-3,7.5,5,159,.65,.77,12.8,-92,9],[57,-70.5,5.5,8,47,10.02,11.38,42.6,24,-43.5],[30,-46.5,6,4.5,30,.45,.77,6.6,24.88,-42.4],[-78,-6,6,5.5,159,.67,.89,13.4,-73.75,6.75],[-117,5.5,6.5,6,158,.46,.83,9.7,-114.65,14.91],[-150.5,25,7.5,6,147,.58,.79,12.1,-149,37],[-189,33,5.5,5,171,.64,.94,10.4,-186,43],[-167.5,42,9,1.5,174,.45,.36,1.5,-167.35,43.49],[41,-75,5.5,5,39,8.69,9.77,35.8,24,-43.5],[115.5,57.5,6.5,5.5,57,1.35,2.98,16,115.5,73.5],[-223,38,5,5,170,.79,1.53,15.2,-220.5,53],[-176,42,4,2.5,179,.45,.39,3.5,-176,45.5],[22,-51,4.5,3.5,110,.45,.82,7.1,21,-44],[25.5,-50,4,3,111,.45,.78,6.7,24,-43.5],[-108.5,2,6.5,6.5,70,.62,.9,13,-109.5,15],[-169.5,30.5,5.5,8,83,.65,.85,13.1,-168.19,43.57],[-36,-23,7,5.5,52,.45,.72,7.4,-29.23,-19.99],[-159,31.5,5,3,167,.51,.7,9.9,-152.5,39],[-179.5,30.5,7,6.5,174,.69,1.14,13.1,-183.5,43],[131,53.5,7.5,4,110,4.41,9.13,24.3,119.21,74.73],[-233,42,6,7,66,.8,1.6,14.7,-228.5,56],[100,-16,8,5,49,5.4,5.98,34.7,66.5,-7],[-71,-9,7,6,160,.69,1.04,14.1,-66.55,4.35],[-237.5,42,5,2.5,70,1.01,1.95,16.6,-228.5,56],[-209.5,37,6,5.5,170,.65,.96,12.5,-202,47],[-218,37.5,4.5,5,171,.74,1.19,14.4,-213,51],[-65.5,2,2.5,10.5,67,.45,.39,1.9,-64.9,3.8],[-54,-15.5,6.5,5,65,.55,.98,11.9,-43,-11],[-60.5,-11.5,8,5,158,.57,.88,12.2,-54.84,-.74],[-103.5,13.5,7.5,3,165,.45,.37,3.2,-103.05,16.65],[-30.5,-28.5,8,7.5,139,.45,.73,7.1,-26,-23],[130,30,10,9.5,124,7.61,10.21,40.9,92.68,46.79],[-135,16.5,7.5,6,145,.51,.8,11.3,-128.6,25.78],[-215,32,4.5,4,81,1.05,1.96,19,-210.8,50.5],[-193.5,34,2,2,80,.7,.79,10.4,-190.5,44],[-48,-16.5,5,3.5,155,.45,.72,7.4,-43,-11],[27.5,-39,2.5,2,41,.45,.42,2.4,25.61,-40.51],[40,-30.5,2.5,2,132,.45,.47,4.7,36.89,-27.01],[25.5,-78,3.5,3,50,7.54,8.2,34.3,21,-44],[51,-29.5,3,2,133,.56,.81,8,50.5,-21.5],[48.5,-33,4.5,3,46,.61,1.08,11.7,50.5,-21.5],[51.5,-35.5,4.5,3.5,45,.97,1.81,14,50.5,-21.5],[54.5,-38,5,3.5,44,1.47,2.84,17,50.5,-21.5],[57,-40.5,5,4,44,2.24,4.21,20.1,50.5,-21.5],[57,-35.5,2.5,3.5,44,1.33,2.31,15.4,50.5,-21.5]],street:[[-259,64],[-254.82,62.88],[-250.77,61.48],[-247.26,58.94],[-243.74,56.41],[-240.23,53.88],[-236.48,51.74],[-232.61,49.8],[-228.62,48.2],[-224.38,47.3],[-220.15,46.39],[-215.91,45.48],[-211.68,44.57],[-207.45,43.67],[-203.21,42.76],[-198.98,41.85],[-194.74,40.94],[-190.51,40.04],[-186.24,39.34],[-181.93,38.96],[-177.62,38.57],[-173.3,38.19],[-168.99,37.8],[-164.68,37.42],[-160.36,37.03],[-156.14,36.11],[-152.07,34.72],[-148.27,32.65],[-144.47,30.57],[-140.8,28.3],[-137.26,25.8],[-133.73,23.29],[-130.19,20.79],[-126.66,18.29],[-123.12,15.79],[-119.29,13.81],[-115.32,12.08],[-111.21,10.77],[-107.02,9.66],[-102.83,8.56],[-98.65,7.46],[-94.46,6.36],[-90.27,5.26],[-86.08,4.15],[-81.89,3.05],[-77.71,1.95],[-73.63,.52],[-69.62,-1.13],[-65.62,-2.77],[-61.62,-4.42],[-57.66,-6.18],[-53.81,-8.15],[-49.95,-10.12],[-46.09,-12.09],[-42.24,-14.06],[-38.38,-16.03],[-34.66,-18.2],[-31.33,-20.97],[-28,-23.75],[-24.68,-26.52],[-21.35,-29.29],[-18.02,-32.06],[-14.7,-34.84],[-11.37,-37.61],[-8,-40.32],[-4.37,-42.67],[-.73,-45.03],[3.39,-46.21],[7.62,-47.1],[11.91,-47.5],[16.24,-47.5],[20.53,-47.29],[24.55,-45.68],[28.26,-43.46],[31.93,-41.17],[35.38,-38.55],[38.73,-35.8],[42.07,-33.06],[45.42,-30.31],[48.77,-27.57],[52.12,-24.82],[55.47,-22.08],[58.87,-19.4],[62.44,-16.95],[66.01,-14.5],[70.26,-13.68],[74.51,-12.86],[78.77,-12.05],[82.92,-10.82],[86.5,-8.5]],coast:[[-256,75.5],[-253,75.5],[-250.38,75.01],[-249.65,72.1],[-247.46,70.37],[-245.47,69.31],[-243.5,67.9],[-243.42,64.94],[-241,63.18],[-238.57,61.41],[-236.57,62.26],[-233.97,60.77],[-234.28,58.45],[-231.98,59.04],[-229.63,59.53],[-227.75,58.24],[-227.86,56],[-224.86,56],[-221.86,56],[-220.5,54.36],[-218.86,53],[-218.07,55.61],[-217,54.4],[-215.57,52.28],[-212.87,50.97],[-209.95,50.31],[-207.02,49.64],[-204.1,48.98],[-202,47.65],[-199.68,46.61],[-196.72,46.12],[-193.87,45.23],[-191.05,44.2],[-189.17,45.41],[-186.19,45.08],[-185.76,43],[-183.5,43.74],[-182.26,45.5],[-179.26,45.5],[-176.26,45.5],[-173.26,45.5],[-171.76,43.93],[-168.78,43.63],[-165.79,43.33],[-162.81,43.03],[-159.82,42.73],[-156.9,42.2],[-154.22,40.86],[-152.43,38.96],[-149.83,37.47],[-147.79,38.38],[-145.15,36.95],[-142.52,35.51],[-139.81,34.81],[-137.69,32.69],[-135.99,30.24],[-134.29,29.21],[-131.87,28.03],[-129.4,26.33],[-126.93,24.63],[-124.46,22.92],[-121.99,21.22],[-119.52,19.52],[-119.99,16.57],[-117.24,15.56],[-114.33,14.83],[-112.46,15.99],[-109.61,15.04],[-108.67,17.45],[-105.7,17.03],[-102.73,16.6],[-99.76,16.18],[-99.18,14.41],[-99.16,12.13],[-96.41,10.93],[-93.66,9.73],[-91.67,10.14],[-90.48,12.33],[-87.64,11.38],[-84.79,10.43],[-81.94,9.48],[-79.1,8.53],[-76.25,7.58],[-73.41,6.64],[-70.56,5.69],[-67.71,4.74],[-64.87,3.79],[-62.02,2.84],[-59.3,1.6],[-56.64,.21],[-53.99,-1.19],[-51.42,-2.33],[-49.69,-1],[-47.15,-2.59],[-47.14,-4.74],[-44.64,-6.4],[-43.32,-8.47],[-42.45,-10.45],[-41.22,-12.34],[-39.6,-10.16],[-37.09,-11.45],[-34.52,-12.99],[-32.78,-14.98],[-30.61,-16.87],[-29.4,-19.61],[-27.45,-21.8],[-24.88,-23],[-22.58,-24.58],[-22.29,-26.71],[-20.06,-26.7],[-17.66,-28.5],[-17.55,-30.6],[-15.4,-31.59],[-13.22,-33.65],[-11.04,-35.71],[-8.86,-37.77],[-6.68,-39.83],[-4.79,-38.15],[-2.35,-39.89],[-.42,-38.87],[1.25,-36.38],[2.91,-33.88],[5.28,-33.73],[7.43,-35.64],[5.36,-35.7],[3.66,-38.16],[1.95,-40.63],[2.26,-42.42],[5.11,-43.37],[6.09,-45.56],[9.07,-45.86],[10.5,-44.44],[12.56,-43.5],[15.53,-43.56],[17.94,-44.31],[20.92,-44.01],[21.33,-41.79],[22.94,-43.24],[25.09,-42.14],[25.04,-39.8],[25,-37.61],[27.24,-35.62],[29.47,-33.62],[31.71,-31.62],[33.95,-29.63],[36.19,-27.63],[38.43,-25.64],[40.67,-23.64],[42.91,-21.64],[45.15,-19.65],[47.37,-18.37],[49.49,-20.49],[51.67,-20.45],[53.9,-18.44],[56.21,-16.53],[58.7,-14.87],[61.2,-13.2],[63,-11.17],[61.69,-9.76],[60.66,-8.89],[63.44,-8.06],[65.91,-7.39],[66.95,-4.75],[67.54,-1.81],[67.73,1.08],[66.49,3.81],[65.5,6.6],[65.56,9.58],[67.48,11.88],[69.96,13.48],[72.26,15.34],[74.31,17.53],[76.36,19.72],[78.41,21.91],[80.06,24.42],[81.68,26.94],[83.31,29.46],[84.94,31.98],[86.56,34.5],[88.19,37.02],[89.5,39.71],[90.73,42.45],[91.96,45.19],[93,47.96],[93,50.96],[91.36,53.47],[91,56.36],[92.58,58.88],[94.69,60.99],[96.94,62.97],[99.19,64.95],[101.45,66.93],[103.7,68.91],[105.31,71.07],[104.89,73.7],[107.58,75.04],[109.94,75.27],[111.93,73.5],[114.93,73.5],[117.82,73.95],[120.44,75.41],[122.3,77.6],[123.64,80.28],[124.98,82.96]]};var Nu=720,Uu=680,Fu=460,ku=230,vp,_p,js,[da,Dc,Ou,bp]=rn.far,[Lu,Du,pp,mp]=rn.near;async function Mp(n,t,e){let i=0,s=E=>(e&&e(++i/(t?12:18)),E),r=t?2048:4096,o=fetch(n+"world.json").then(E=>{if(!E.ok)throw new Error("map "+E.status);return E.json()}).then(E=>{let L=atob(E.data),_=new Uint8Array(L.length);for(let R=0;R<_.length;R++)_[R]=L.charCodeAt(R);return _}).then(s),a=E=>new Promise((L,_)=>{let R=new Image;R.onload=()=>(R.decode?R.decode().catch(()=>0):Promise.resolve()).then(()=>L(R)),R.onerror=()=>_(new Error(E)),R.src=n+E}).then(L=>{let _=L;L.width>r&&(_=document.createElement("canvas"),_.width=r,_.height=Math.round(L.height*r/L.width),_.getContext("2d").drawImage(L,0,0,_.width,_.height));let R=new Un(_);return R.flipY=!1,R.needsUpdate=!0,R.anisotropy=t?2:8,s(R)}),l=E=>(E.colorSpace=Vn,E),c={},h=["stone","ruin","plaster","brick","roof","quay"],d=Promise.all(h.flatMap(E=>t?[E]:[E,E+"_n"]).map(E=>a("mat/"+E+".webp").then(L=>{L.wrapS=L.wrapT=Oi,L.flipY=!1,E.endsWith("_n")||(L.colorSpace=Vn),c[E]=L}))),[u,p,x,w,g,m]=await Promise.all([o,a("far.webp").then(l),a("near.webp").then(l),a("leaf.webp"),a("depth.png"),a("depthfar.png")]);await d;let b=dp(u),T=new Uint16Array(b.buffer,b.byteOffset,b.byteLength>>1),y=0,M=(E,L)=>{let _=new Float32Array(E*L);for(let R=0;R<L;R++){let C=0;for(let P=0;P<E;P++)C=C+T[y++]&65535,_[R*E+P]=(C/10-40)/2}return _};vp=M(Nu,Uu),_p=M(Fu,ku),js=T.slice(y),w.wrapS=w.wrapT=Oi,g.anisotropy=m.anisotropy=1;for(let E of[g,m])E.generateMipmaps=!1,E.minFilter=un;return{far:p,near:x,leaf:w,depth:g,depthFar:m,mat:c}}function gp(n,t,e,i,s){i=Math.max(0,Math.min(t-1.001,i)),s=Math.max(0,Math.min(e-1.001,s));let r=i|0,o=s|0,a=i-r,l=s-o,c=o*t+r;return(n[c]*(1-a)+n[c+1]*a)*(1-l)+(n[c+t]*(1-a)+n[c+t+1]*a)*l}var xp=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function Le(n,t){let e=gp(vp,Nu,Uu,(n-da)/Ou*Nu-.5,(t-Dc)/bp*Uu-.5),i=Math.min(n-Lu,Lu+pp-n,t-Du,Du+mp-t),s=i<=0?e:e+(gp(_p,Fu,ku,(n-Lu)/pp*Fu-.5,(t-Du)/mp*ku-.5)-e)*xp(0,10,i),r=Math.min(n-da,da+Ou-n,t-Dc);return r<70&&(s=-8+(s+8)*xp(4,70,r)),s}function jv(n){let t=new Qn({color:16777215});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,{tF:{value:n.far},tN:{value:n.near},tL:{value:n.leaf},rF:{value:new je(...rn.far)},rN:{value:new je(...rn.near)}}),e.vertexShader=`varying vec3 vW;
`+e.vertexShader.replace("#include <project_vertex>",`vW=(modelMatrix*vec4(transformed,1.)).xyz;
#include <project_vertex>`),e.fragmentShader=`varying vec3 vW; uniform sampler2D tF,tN,tL; uniform vec4 rF,rN;
`+e.fragmentShader.replace("#include <map_fragment>",`
      vec2 a=(vW.xz-rF.xy)/rF.zw, b=(vW.xz-rN.xy)/rN.zw; vec3 g=texture2D(tF,a).rgb;
      float fo=smoothstep(-.002,.022,g.g-g.r); float d=texture2D(tL,vW.xz*.033).r*1.42; g*=mix(1.,d*d,fo*.75);
      vec2 q=min(b,1.-b); float k=smoothstep(0.,.03,min(q.x*2.,q.y)); if(k>0.) g=mix(g,texture2D(tN,b).rgb,k);
      g=max(vec3(0.),mix(vec3(dot(g,vec3(.3,.59,.11))),g,1.12)); g*=mix(1.,.86,fo); diffuseColor.rgb*=g;`)},t}function yp(n,t,e,i,s){let r=[];for(let c=n;c<=t;c+=s)r.push(c);let o=r[r.length-1],a=s;for(;o<i;)a=Math.min(15,a*1.07),o=Math.min(i,o+a),r.push(o);let l=[];for(o=n,a=s;o>e;)a=Math.min(15,a*1.07),o=Math.max(e,o-a),l.unshift(o);return l.concat(r)}function wp(n,t){let e=yp(-262,96,da,da+Ou,t),i=yp(-108,48,Dc,Dc+bp,t),s=e.length,r=i.length,o=new Float32Array(s*r*3),a=[];for(let g=0;g<r;g++)for(let m=0;m<s;m++){let b=(g*s+m)*3;o[b]=e[m],o[b+1]=Le(e[m],i[g]),o[b+2]=i[g]}for(let g=0;g<r-1;g++)for(let m=0;m<s-1;m++){let b=g*s+m,T=b+1,y=b+s,M=y+1;Math.max(o[b*3+1],o[T*3+1],o[y*3+1],o[M*3+1])<-5||(m+g&1?a.push(b,y,T,T,y,M):a.push(b,y,M,b,M,T))}let l=new Ae;l.setAttribute("position",new He(o,3)),l.setIndex(new He(new Uint32Array(a),1)),l.computeVertexNormals();let c=jv(n),h=new Ge(l,c);h.receiveShadow=!0,h.castShadow=!1,h.matrixAutoUpdate=!1;let d=rn.quay,u=new Float32Array(d.length/2*3),p=new Float32Array(u.length);for(let g=0;g<d.length/2;g++)u[g*3]=d[g*2],u[g*3+1]=ls,u[g*3+2]=d[g*2+1],p[g*3+1]=1;for(let g=0;g<u.length;g+=9)if((u[g+5]-u[g+2])*(u[g+6]-u[g])-(u[g+3]-u[g])*(u[g+8]-u[g+2])<0)for(let b=0;b<3;b++){let T=u[g+3+b];u[g+3+b]=u[g+6+b],u[g+6+b]=T}let x=new Ae;x.setAttribute("position",new He(u,3)),x.setAttribute("normal",new He(p,3));let w=new Ge(x,c);return w.receiveShadow=!0,w.matrixAutoUpdate=!1,[h,w]}var ls=.46,si=(n,t)=>Math.max(ls,Le(n,t));var pr=new V,$n=new V,Sp=new ve,Ei=new Ht,De=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}add(t,e,i,s){let r=t.index?t.toNonIndexed():t,o=r.attributes.position,a=r.attributes.normal,l=r.attributes.uv;Sp.getNormalMatrix(e),Ei.set(i);for(let c=0;c<o.count;c++){let h=s?s(o.getX(c),o.getY(c),o.getZ(c)):1;pr.fromBufferAttribute(o,c).applyMatrix4(e),$n.fromBufferAttribute(a,c).applyMatrix3(Sp).normalize(),this.p.push(pr.x,pr.y,pr.z),this.n.push($n.x,$n.y,$n.z),this.c.push(Ei.r*h,Ei.g*h,Ei.b*h),this.u.push(l?l.getX(c):0,l?l.getY(c):0)}return this}quad(t,e,i,s,r,o,a=2,l=1,c=1){Ei.set(o);let h=t.distanceTo(e)/a,d=t.distanceTo(s)/a,u=t.clone().applyMatrix4(r),p=e.clone().applyMatrix4(r),x=i.clone().applyMatrix4(r),w=s.clone().applyMatrix4(r);if($n.copy(p).sub(u).cross(pr.copy(w).sub(u)),$n.lengthSq()<1e-14&&($n.copy(x).sub(p).cross(pr.copy(w).sub(p)),$n.lengthSq()<1e-14))return this;$n.normalize();for(let[g,m,b,T]of[[u,0,0,l],[p,h,0,l],[x,h,d,c],[u,0,0,l],[x,h,d,c],[w,0,d,c]])this.p.push(g.x,g.y,g.z),this.n.push($n.x,$n.y,$n.z),this.c.push(Ei.r*T,Ei.g*T,Ei.b*T),this.u.push(m,b);return this}tri(t,e,i,s,r,o=2,a=1){Ei.set(r);let l=t.clone().applyMatrix4(s),c=e.clone().applyMatrix4(s),h=i.clone().applyMatrix4(s);$n.copy(c).sub(l).cross(pr.copy(h).sub(l)).normalize();for(let[d,u]of[[l,t],[c,e],[h,i]])this.p.push(d.x,d.y,d.z),this.n.push($n.x,$n.y,$n.z),this.c.push(Ei.r*a,Ei.g*a,Ei.b*a),this.u.push((u.x+u.z)/o,u.y/o);return this}box(t,e,i,s,r,o,a,l,c=1,h=2){let d=t/2,u=i/2,p=(x,w,g)=>G(s+x*d,r+(w?e:0),o+g*u);return this.quad(p(-1,0,1),p(1,0,1),p(1,1,1),p(-1,1,1),a,l,h,c,1),this.quad(p(1,0,-1),p(-1,0,-1),p(-1,1,-1),p(1,1,-1),a,l,h,c,1),this.quad(p(1,0,1),p(1,0,-1),p(1,1,-1),p(1,1,1),a,l,h,c,1),this.quad(p(-1,0,-1),p(-1,0,1),p(-1,1,1),p(-1,1,-1),a,l,h,c,1),this.quad(p(-1,1,1),p(1,1,1),p(1,1,-1),p(-1,1,-1),a,l,h),this}geo(){let t=new Ae,e=(i,s)=>new we(i,s);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("color",e(this.c,3)),t.setAttribute("uv",e(this.u,2)),t}mesh(t,e=!0,i=!0){let s=new Ge(this.geo(),t);return s.castShadow=e,s.receiveShadow=i,s.matrixAutoUpdate=!1,s}},G=(n,t,e)=>new V(n,t,e),_e=(n=0,t=0,e=0,i=0,s=1)=>new pe().makeRotationY(i).scale(G(s,s,s)).setPosition(n,t,e),Tt=new pe;function Dn(n){return()=>(n=n*16807%2147483647,(n-1)/2147483646)}function Jv(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Oo(i);return s.wrapS=s.wrapT=Oi,s.anisotropy=4,s}function Ep(){return Jv(64,64,n=>{let t=n.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,64,64)})}var Nc=n=>`vec4(${n.map(t=>t.toFixed(3)).join(",")})`,Nn=[-440,-50,580,240],Bu=96;function Tp(n,t,e){let i=n.getContext(),s=!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float")),r=e==="high"?1160:e==="medium"?870:580,o=Math.round(r*Nn[3]/Nn[2]),a=Nn[2]/r,l=()=>new _n(r,o,{type:kn,format:Wn,minFilter:un,magFilter:un,depthBuffer:!1,generateMipmaps:!1}),c=l(),h=l(),d=new ss(-1,1,1,-1,0,1),u=new Ae;u.setAttribute("position",new He(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let p={t:{value:null},D:{value:t.depth},F:{value:t.depthFar},px:{value:new Vt(1/r,1/o)},k:{value:(2.7/60/a)**2}},x=new ts,w=new Ge(u,new cn({uniforms:p,depthTest:!1,depthWrite:!1,blending:Mi,vertexShader:"varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`precision highp float; varying vec2 u; uniform sampler2D t,D,F; uniform vec2 px; uniform float k;
      float deep(vec2 q){ vec4 A=${Nc(Nn)}, a=${Nc(rn.shore)}, b=${Nc(rn.far)}; vec2 p=A.xy+q*A.zw, s=(p-a.xy)/a.zw, f=(p-b.xy)/b.zw; vec2 e=min(s,1.-s); float w=smoothstep(0.,.02,min(e.x,e.y)); return mix(texture2D(F,f).r,texture2D(D,s).r,w)*20.; }
      void main(){ vec4 c=texture2D(t,u); float d=deep(u); if(d<.12){ gl_FragColor=vec4(0.); return; }
        vec2 o[4]; o[0]=vec2(px.x,0.); o[1]=vec2(-px.x,0.); o[2]=vec2(0.,px.y); o[3]=vec2(0.,-px.y); float s=0.; vec2 fo=vec2(0.);
        for(int i=0;i<4;i++){ vec4 n=texture2D(t,u+o[i]); bool wall=deep(u+o[i])<.12; s+=wall?c.r:n.r; fo+=wall?c.ba:n.ba; }
        float c2=k*(.35+.65*smoothstep(.2,3.,d)), v=(c.g+(s-4.*c.r)*c2)*.9958, h=c.r+v; h=mix(h,s*.25,.012)*.9992;
        vec2 e=min(u,1.-u); float edge=smoothstep(0.,.03,min(e.x,e.y*1.5)); h*=mix(.9,1.,edge); v*=mix(.9,1.,edge);
        fo*=.25; float foam=mix(c.b,fo.x,.06)*.9962-.00026, fresh=mix(c.a,fo.y,.03)*.986;
        if(!(h>-9.&&h<9.&&v>-9.&&v<9.&&foam>-9.&&foam<9.&&fresh<9.)){ gl_FragColor=vec4(0.); return; }   // one bad value must never spread
        gl_FragColor=vec4(clamp(h,-1.5,1.5),clamp(v,-1.,1.),clamp(foam,0.,1.6),clamp(fresh,0.,1.5)); }`}));w.frustumCulled=!1,x.add(w);let g=new _s;g.setAttribute("position",new He(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),g.setIndex([0,1,2,0,2,3]);let m=new Gn(new Float32Array(Bu*4),4),b=new Gn(new Float32Array(Bu*4),4);m.setUsage(Sn),b.setUsage(Sn),g.setAttribute("a",m),g.setAttribute("b",b),g.instanceCount=0;let T=new ts,y=new Ge(g,new cn({depthTest:!1,depthWrite:!1,transparent:!0,side:bi,blending:to,blendEquation:bs,blendSrc:Ms,blendDst:Ms,blendSrcAlpha:Ms,blendDstAlpha:Ms,vertexShader:`attribute vec4 a,b; varying vec2 q; varying vec4 k; void main(){ q=position.xy*1.6; k=vec4(a.w,b.z,b.w,b.y/max(b.x,.01)); float c=cos(a.z),s=sin(a.z); vec2 l=q*b.xy, p=a.xy+vec2(l.x*c+l.y*s,-l.x*s+l.y*c); vec4 A=${Nc(Nn)}; vec2 u=(p-A.xy)/A.zw; gl_Position=vec4(u*2.-1.,0.,1.); }`,fragmentShader:`precision highp float; varying vec2 q; varying vec4 k; float sq(float v){ return v*v; } void main(){ float x=q.x,y=q.y,v=0.,f=0.,r=0.;
      if(k.x<.5){ float w=exp(-x*x*2.6); v=w*(exp(-sq((y-.82)*3.4))-.92*exp(-sq((y+.72)*2.9))); f=exp(-sq(x*1.9))*exp(-sq((y+1.12)*4.2))+.42*exp(-pow((abs(x)-.92*(1.-max(0.,y)*.8))*4.2,2.))*smoothstep(-.6,.5,y)*(1.-smoothstep(.75,1.15,y)); r=f; }
      else if(k.x<1.5){ float d=length(q); v=exp(-sq((d-.95)*3.4))-1.35*exp(-d*d*4.5); f=exp(-d*d*2.2); r=f; }
      else { float d=length(q); v=exp(-d*d*4.)-.55*exp(-d*d*1.3); f=exp(-d*d*3.); r=f*.5; }
      gl_FragColor=vec4(0.,v*k.y,f*k.z,r*k.z); }`}));y.frustumCulled=!1,T.add(y);let M=0,E=0,L=!1,_=(C,P,F,H,B,U,Z,q)=>{if(!(C+P+F+B+U+Z+q<1e9)){R.bad=(R.bad||0)+1,R.last=[C,P,F,H,B,U,Z,q];return}if(M>=Bu||C<Nn[0]||C>Nn[0]+Nn[2]||P<Nn[1]||P>Nn[1]+Nn[3])return;let st=M++*4;m.array[st]=C,m.array[st+1]=P,m.array[st+2]=F,m.array[st+3]=H,b.array[st]=B,b.array[st+1]=U,b.array[st+2]=Z,b.array[st+3]=q},R={ok:s,uniform:{value:c.texture},size:[r,o],hull(C,P,F,H,B,U,Z){if(!s||U<.25)return;let q=Math.min(1,U/11),st=Math.min(1.5,.5+H*.32);_(C,P,F,0,Math.max(H,a*1.5),B,Z*60*.0105*Math.min(1,U/5)*(.55+q)*st,Z*(.9+2.2*q*q+2.6*q)*Math.min(1.15,.75+st*.3)*(H<1.4?2.2:1))},splash(C,P,F=.8,H=1){s&&_(C,P,0,1,Math.max(F,a*2.4),Math.max(F,a*2.4),.1*H,.85*H)},paddle(C,P,F,H,B){s&&_(C,P,0,2,Math.max(F,a*1.7),Math.max(F,a*1.7),.006*H*B*60,.5*H*B)},step(C){if(!s){M=0;return}E=Math.min(E+C,.05);let P=n.getRenderTarget(),F=n.autoClear;n.autoClear=!1;let H=n.shadowMap.needsUpdate;for(n.shadowMap.needsUpdate=!1,L||(L=!0,n.setRenderTarget(c),n.clear(),n.setRenderTarget(h),n.clear()),M&&(g.instanceCount=M,m.needsUpdate=b.needsUpdate=!0,n.setRenderTarget(c),n.render(T,d),M=0);E>=1/60;){E-=1/60,p.t.value=c.texture,n.setRenderTarget(h),n.render(x,d);let B=c;c=h,h=B}this.uniform.value=c.texture,n.setRenderTarget(P),n.autoClear=F,n.shadowMap.needsUpdate=H}};return R}var Fc=n=>`vec4(${n.map(t=>t.toFixed(3)).join(",")})`,Uc=[[52,-.1,-1],[33,.28,-.96],[20,-.38,-.92],[13,.62,-.78],[8,-.72,-.69],[5.2,.12,-.99]].map(([n,t,e])=>{let i=Math.hypot(t,e),s=2*Math.PI/n;return{kx:t/i*s,kz:e/i*s,w:Math.sqrt(9.81/2*s)}}),Ap={sunny:{a:[.03,.04,.05,.05,.035,.022],foam:0,rip:.42},jugo:{a:[.62,.42,.18,.08,.05,.03],foam:.34,rip:.62},bura:{a:[.08,.16,.34,.3,.18,.09],foam:1,rip:1},storm:{a:[1.05,.78,.5,.28,.15,.08],foam:1.15,rip:.95}},Rp=`
  uniform float uA[6], uP[6];
  const vec2 K[6]=vec2[6](${Uc.map(n=>`vec2(${n.kx.toFixed(5)},${n.kz.toFixed(5)})`).join(",")});
  uniform sampler2D uDepth,uDepthF;
  float metres(vec2 p){ vec4 a=${Fc(rn.shore)}, b=${Fc(rn.far)}; vec2 u=(p-a.xy)/a.zw, f=(p-b.xy)/b.zw; vec2 e=min(u,1.-u), g=min(f,1.-f);
    float d=mix(20.,texture2D(uDepthF,f).r*20.,smoothstep(0.,.04,min(g.x,g.y))); return mix(d,texture2D(uDepth,u).r*20.,smoothstep(0.,.02,min(e.x,e.y))); }
  float open(vec2 p){ return .30+.70*smoothstep(-30.,170.,p.y-p.x*.25); }   // the inner bay is sheltered
  float shoal(float d){ return smoothstep(.1,4.5,d); }`;function Kv(n,t){let e=Dn(91),i=new Float32Array(n*n),s=[];for(let w=0;w<46;w++){let g=e()*6.283,m=2+Math.pow(e(),1.5)*26,b=Math.round(Math.cos(g)*m),T=Math.round(Math.sin(g)*m);(b||T)&&s.push([b,T,e()*6.283,1/Math.pow(Math.hypot(b,T),1.15)])}let r=Float32Array.from({length:n},(w,g)=>Math.sin(g/n*6.283185)),o=w=>r[(w%n+n)%n];for(let[w,g,m,b]of s){let T=Math.round(m/6.283*n);for(let y=0;y<n;y++)for(let M=0;M<n;M++)i[y*n+M]+=o(M*w+y*g+T)*b}let a=Array.from({length:150},()=>[e()*n,e()*n]),l=16,c=n/l,h=Array.from({length:l*l},()=>[]);a.forEach(w=>h[(w[1]/c|0)*l+(w[0]/c|0)].push(w));let d=new Uint8Array(n*n*4),u=w=>(w+n)%n,p=0;for(let w of i)p=Math.max(p,Math.abs(w));for(let w=0;w<n;w++)for(let g=0;g<n;g++){let m=(w*n+g)*4,b=(i[w*n+u(g+1)]-i[w*n+u(g-1)])*n/256,T=(i[u(w+1)*n+g]-i[u(w-1)*n+g])*n/256,y=1e9,M=1e9,E=g/c|0,L=w/c|0;for(let _=-2;_<=2;_++)for(let R=-2;R<=2;R++)for(let C of h[(L+_+l)%l*l+(E+R+l)%l]){let P=Math.abs(C[0]-g),F=Math.abs(C[1]-w);P>n/2&&(P=n-P),F>n/2&&(F=n-F);let H=Math.hypot(P,F);H<y?(M=y,y=H):H<M&&(M=H)}d[m]=Math.max(0,Math.min(255,128-b*260)),d[m+1]=Math.max(0,Math.min(255,128-T*260)),d[m+2]=128+i[w*n+g]/p*127,d[m+3]=255*Math.max(0,1-Math.min(1,(Math.min(M,1e3)-y)/(n*.05)))}let x=new Us(d,n,n,Wn);return x.wrapS=x.wrapT=Oi,x.magFilter=un,x.minFilter=rs,x.generateMipmaps=!0,x.anisotropy=t?4:12,x.needsUpdate=!0,x}function Cp(n,t){let e=Ap.sunny.a.slice(),i=Uc.map(()=>0),s=Kv(t==="low"?128:384,t==="low"),r=new Us(new Uint8Array(4),1,1);r.needsUpdate=!0;let o={uA:{value:e},uP:{value:i},uTime:{value:0},uFoam:{value:0},uRip:{value:.4},uWind:{value:new Vt(-.7,-.7)},uGlow:{value:0},uSunDir:{value:new V(.5,.7,.4)},uSun:{value:new Ht(1,1,1)},uAmb:{value:new Ht(1,1,1)},uMurk:{value:0},uTop:{value:new Ht},uHor:{value:new Ht},uFogColor:{value:new Ht},uFogDensity:{value:6e-4},uDepth:{value:n.depth},uDepthF:{value:n.depthFar},tN:{value:n.near},tF:{value:n.far},tR:{value:s},tM:{value:r},uMir:{value:0},tW:{value:r},uWk:{value:0},uRes:{value:new Vt(1,1)}},a=new cn({uniforms:o,transparent:!0,defines:t==="low"?{LOW:1}:{},vertexShader:`${Rp} varying vec3 vP; varying float vC;
      void main(){ vec4 w=modelMatrix*vec4(position,1.); float d=metres(w.xz), s=open(w.xz)*shoal(d)*(1.-smoothstep(300.,800.,length(w.xz-cameraPosition.xz))), y=0., m=.0001;
        for(int i=0;i<4;i++){ float f=dot(K[i],w.xz)-uP[i], c=cos(f); y+=uA[i]*(c+uA[i]*length(K[i])*.5*cos(2.*f)); m+=uA[i]; }
        vC=y/m; w.y+=y*s; vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`${Rp}
      uniform float uTime,uFoam,uRip,uGlow,uFogDensity,uMurk,uMir; uniform vec2 uWind,uRes; uniform vec3 uSunDir,uSun,uAmb,uTop,uHor,uFogColor; uniform sampler2D tN,tF,tR,tM,tW; uniform float uWk;
      varying vec3 vP; varying float vC;
      vec3 bedAt(vec2 p){ vec4 a=${Fc(rn.near)}, b=${Fc(rn.far)}; vec2 u=(p-a.xy)/a.zw; vec2 e=min(u,1.-u); float k=smoothstep(0.,.03,min(e.x*2.,e.y));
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
        // up close the surface breaks into small, round wavelets
        float cl=1.-smoothstep(10.,58.,dist); if(cl>0.){ vec4 r4=texture2D(tR,mat2(.6,.8,-.8,.6)*p*.263+w*.034), r5=texture2D(tR,p*.41-w*.027); vec4 r6=texture2D(tR,mat2(.28,.96,-.96,.28)*p*.93+w*.06); float c2=1.-smoothstep(6.,34.,dist); rp+=((r4.xy-.502)*.72+(r5.xy-.502)*.60+(r6.xy-.502)*.55*c2)*uRip*cl*(.65+.35*open(p)); }
        // waves made by boats, swimmers and splashes
        vec4 wk=vec4(0.); vec2 wu=(p-vec2(${Nn[0].toFixed(1)},${Nn[1].toFixed(1)}))/vec2(${Nn[2].toFixed(1)},${Nn[3].toFixed(1)}); if(uWk>0.&&wu.x>0.&&wu.x<1.&&wu.y>0.&&wu.y<1.){ wk=texture2D(tW,wu); vec2 wo=vec2(uWk,uWk*${(Nn[2]/Nn[3]).toFixed(4)}); float gx=texture2D(tW,wu+vec2(wo.x,0.)).r-texture2D(tW,wu-vec2(wo.x,0.)).r, gz=texture2D(tW,wu+vec2(0.,wo.y)).r-texture2D(tW,wu-vec2(0.,wo.y)).r; vec2 wg=vec2(gx,gz)*.86; g+=wg/(1.+length(wg)*1.6); }
        vec3 n=normalize(vec3(-g.x-rp.x,1.,-g.y-rp.y));
        float nv=max(dot(n,V),.02), F=.02+.98*pow(1.-nv,5.), Fm=.02+.98*pow(1.-max(V.y,.02),5.); F=min(mix(F,Fm*.8,.38),.66);   // many tiny facets blur the mirror: softer light and dark

        // light through the water: the bed fades to blue with depth
        vec2 q=p-V.xz/max(V.y,.25)*min(depth,8.)*.18+n.xz*min(depth,4.)*.55;
        vec3 bed=bedAt(q); bed=mix(bed,vec3(.46,.44,.33),.42); float path=depth*(1.+.55/max(V.y,.35));
        vec3 sig=mix(vec3(.33,.082,.050),vec3(.36,.13,.15),uMurk);
        #ifndef LOW
        float ca=min(texture2D(tR,q*.092+uTime*vec2(.012,.009)).b,texture2D(tR,q*.079-uTime*vec2(.010,.013)).b); ca=pow(smoothstep(.30,.62,ca),2.)*exp(-depth*.24)*smoothstep(.15,1.,depth);
        bed*=1.+ca*1.7*uSunDir.y*min(1.,uSun.g);
        #endif
        vec3 light=uSun*max(uSunDir.y,.05)*.62+uAmb;
        vec3 scat=mix(vec3(.006,.060,.108),vec3(.020,.052,.060),uMurk);
        vec3 col=bed*light*exp(-sig*path)*.78+scat*light*(1.-exp(-(sig+vec3(.02,.035,.03))*path*.85));
        // sun glowing through thin crests
        col+=vec3(.01,.11,.095)*uSun*pow(max(dot(V,-uSunDir),0.)*.5+.5,3.)*max(0.,vC)*min(1.,uA[1]*3.+uA[2])*s*.6;

        // sky, mirrored village, sun path
        vec3 R=reflect(-V,n); R.y=abs(R.y); vec3 refl=skyAt(R);
        if(uMir>0.){ vec2 uv=gl_FragCoord.xy/uRes; uv.y=1.-uv.y; vec4 m=texture2D(tM,uv+n.xz*vec2(.055,.13)*(1.+25./(dist+12.))); refl=mix(refl,m.rgb,m.a*uMir); }
        col=mix(col,refl,F);
        vec3 H=normalize(uSunDir+V); float nh=max(dot(n,H),0.), a=mix(.0016,.010,smoothstep(40.,700.,dist))+uRip*.0022, dn=nh*nh*(a-1.)+1.;
        col+=uSun*min(26.,a/(3.1416*dn*dn))*(.02+.98*pow(1.-max(dot(H,V),0.),5.))*step(0.,uSunDir.y)*.9;

        // air in the wake turns the water turquoise before the foam is gone
        float air=smoothstep(.02,.7,wk.b); col=mix(col,vec3(.075,.33,.36)*light,air*.42);
        // foam: broken crests, wind streaks, wash along rocks and quay
        float fo=0., cell=texture2D(tR,p*.055+w*.006+n.xz*.05).a, fine=texture2D(tR,p*.21-w*.01).b;
        if(uFoam>.01){ float patchy=smoothstep(.42,.72,gust*.6+r1.b*.4); float cr=smoothstep(.45,1.05,vC+(r1.b-.5)*1.1+uFoam*.12); fo=cr*patchy*smoothstep(.25,.85,cell*.55+fine*.65)*uFoam*open(p)*shoal(depth)*1.5;
          vec2 sd=normalize(uWind), st=vec2(dot(p,sd)*.012,dot(p,vec2(-sd.y,sd.x))*.17); float sk=texture2D(tR,st*vec2(.55,.62)+vec2(uTime*.013,0.)).b*.6+texture2D(tR,st*vec2(1.3,1.7)+vec2(uTime*.03,.3)).b*.4; fo+=smoothstep(.54,.80,sk)*(.35+.65*patchy)*(.5+.5*fine)*smoothstep(.55,1.,uFoam)*.34*open(p); }
        // the sea breathing on the shore: a run-up line and one or two soft folds behind it
        float sway=texture2D(tR,p*.012).b*7., run=.09+(.11+.16*uA[0]+.25*uA[1]+.3*uA[2])*(.5+.5*sin(uTime*.62+sway)), lace=smoothstep(.20,.72,cell*.55+fine*.55);
        float edge=(1.-smoothstep(run*.55,run+.10,depth))*(.55+.45*lace), fold=fract(depth*.62+uTime*.085+sway*.12), ridge=smoothstep(.36,.5,fold)*(1.-smoothstep(.5,.62,fold))*smoothstep(.12,.4,depth)*(1.-smoothstep(.9+uFoam,2.1+uFoam*2.5,depth));
        fo+=edge*(.80+uFoam*.5)+ridge*lace*(.16+uA[1]*.9+uFoam*.6);
        // wake: churned and bright when fresh, then lace, then thin threads
        float wn=texture2D(tR,p*.083+n.xz*.02).a*.42+texture2D(tR,mat2(.8,.6,-.6,.8)*p*.21).a*.33+texture2D(tR,p*.37).b*.34, wf=clamp(wk.b,0.,1.);
        float lc=smoothstep(.98-wf*.62,1.34-wf*.40,wn+wf*.18)*smoothstep(0.,.22,wf); fo+=lc*(.30+.55*wf)+smoothstep(.25,1.3,wk.a)*(.32+.42*fine);
        fo+=smoothstep(.035,.16,wk.r)*(1.-smoothstep(.3,1.6,depth))*lace*.7;
        col=mix(col,vec3(.86,.90,.92)*light*.95,clamp(fo,0.,.94));

        col+=vec3(1.,.36,.09)*uGlow*exp(-depth*.5)*(1.-smoothstep(.4,7.,depth))*(.02+.20*pow(r1.b,2.))*(1.-smoothstep(48.,62.,p.x))*(1.-smoothstep(120.,260.,length(p-vec2(-20.,-20.))));
        float f=1.-exp(-pow(dist*uFogDensity,2.)); f=max(f,smoothstep(1100.,2100.,dist));
        gl_FragColor=vec4(mix(col,uFogColor,f),smoothstep(.0,.28,depth+fo*.1));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),l=t==="low"?80:120,c=[0],h=0,d=t==="low"?3.6:2.5;for(;h<2400;)h+=d,c.push(h),h>130&&(d*=1.13);let u=[],p=[];for(let m of c)for(let b=0;b<=l;b++){let T=b/l*Math.PI*2;u.push(Math.cos(T)*m-60,0,Math.sin(T)*m+40)}for(let m=0;m<c.length-1;m++)for(let b=0;b<l;b++){let T=m*(l+1)+b,y=T+l+1;p.push(T,T+1,y,y,T+1,y+1)}let x=new Ae;x.setAttribute("position",new we(u,3)),x.setIndex(p);let w=new Ge(x,a);w.frustumCulled=!1,w.matrixAutoUpdate=!1,w.renderOrder=1;let g=(m,b,T)=>{let y=Math.min(1,Math.max(0,(T-m)/(b-m)));return y*y*(3-2*y)};return{mesh:w,U:o,rip:s,step(m,b,T){let y=Ap[b],M=T?1:1-Math.exp(-m*.9);for(let E=0;E<6;E++)e[E]+=(y.a[E]-e[E])*M,i[E]=(i[E]+Uc[E].w*m)%6283.185307;o.uFoam.value+=(y.foam-o.uFoam.value)*M,o.uRip.value+=(y.rip-o.uRip.value)*M},at(m,b){let T=0;for(let y=0;y<4;y++){let M=Uc[y],E=M.kx*m+M.kz*b-i[y];T+=e[y]*Math.cos(E)}return T*(.3+.7*g(-30,170,b-m*.25))*g(.1,4.5,-Le(m,b)*2)}}}function Pp(n){let t={uTop:{value:new Ht(4165584)},uHor:{value:new Ht(12377328)},uSunDir:{value:new V(0,1,0)},uSunColor:{value:new Ht(16774364)},uSun:{value:1},uCloud:{value:.3},uDark:{value:0},uLit:{value:new Ht(16777215)},uShade:{value:new Ht(10135736)},uStars:{value:0},uTime:{value:0},uFlash:{value:0},uWind:{value:new Vt(.6,-.4)}},e=new cn({uniforms:t,side:Fn,depthWrite:!1,depthTest:!0,defines:{OCT:n?3:5},vertexShader:"varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 d; uniform vec3 uTop,uHor,uSunDir,uSunColor,uLit,uShade; uniform float uSun,uCloud,uStars,uTime,uFlash,uDark; uniform vec2 uWind;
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
      }`}),i=new Ge(new fn(1,24,16),e);return i.frustumCulled=!1,i.renderOrder=-1,i.matrixAutoUpdate=!1,{mesh:i,U:t}}function Ip(n=900){let t=new Float32Array(n*6),e=new Float32Array(n*2);for(let o=0;o<n;o++){let a=Math.random(),l=Math.random(),c=Math.random();t.set([a,l,c,a,l,c],o*6),e[o*2+1]=1}let i=new Ae;i.setAttribute("position",new He(t,3)),i.setAttribute("e",new He(e,1));let s={uV:{value:new V(0,-30,-10)},uO:{value:0},uC:{value:new Ht(14412542)},uCam:{value:new V},uOff:{value:new V}},r=new Fo(i,new cn({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`attribute float e; uniform vec3 uV,uCam,uOff; varying float a;
      void main(){ vec3 b=vec3(70.,42.,70.); vec3 w=mod(position*b+uOff-uCam,b)-b*.5+uCam; w+=uV*e*.032; a=(1.-e)*.8+.2; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`uniform float uO; uniform vec3 uC; varying float a; void main(){ gl_FragColor=vec4(uC,uO*a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}));return r.frustumCulled=!1,r.renderOrder=5,r.visible=!1,{mesh:r,U:s}}var Fe={idle:0,walk:1,sit:2,eat:3,grill:4,pump:5,ride:6,lie:7,photo:8,hammer:9,wave:10,edge:11,note:12,swim:13,jump:14},Qv=[15780004,14857356,13209446,16176824,10250308,7292720],t_=[2759958,4862242,8016432,13081178,1776156,10197656],e_=.54,Hu=class{constructor(){this.p=[],this.n=[],this.c=[],this.b=[]}add(t,e,i,s=0,r=16777215){t=t.index?t.toNonIndexed():t;let o=t.attributes.position,a=t.attributes.normal,l=new Ht(r);for(let c=0;c<o.count;c++)this.p.push(o.getX(c),o.getY(c),o.getZ(c)),this.n.push(a.getX(c),a.getY(c),a.getZ(c)),this.c.push(l.r,l.g,l.b),this.b.push(e,i,s);return this}geo(t){let e=new _s,i=(s,r)=>new we(s,r);e.setAttribute("position",i(this.p,3)),e.setAttribute("normal",i(this.n,3)),e.setAttribute("color",i(this.c,3)),e.setAttribute("bone",i(this.b,3));for(let s of["aPose","aTop","aLow","aLook"]){let r=new Gn(new Float32Array(t*4),4);r.setUsage(Sn),e.setAttribute(s,r)}return e}},Ti=(n,t,e,i,s,r,o,a)=>new pn(n,t,e-i,o,1,!!a).translate(s,(i+e)/2,r),Xi=(n,t,e,i,s,r,o,a=8,l=6)=>new fn(n,a,l).scale(s,r,o).translate(t,e,i),zu=(n,t,e)=>new lr(n.map(([i,s])=>new Vt(i,s)),t).scale(1,1,e);function Lp(n){let t=new Hu,e=n?10:6,i=n?7:4;if(t.add(zu([[.12,.94],[.166,1],[.158,1.1],[.178,1.25],[.186,1.36],[.15,1.45],[.055,1.49]],e,.62),0,1),t.add(zu([[.02,.8],[.13,.82],[.17,.9],[.166,1.01]],e,.66),0,2),n&&t.add(Ti(.05,.055,1.55,1.44,0,0,7,1),0,3),t.add(Xi(.104,0,1.625,.004,.92,1.2,1,n?12:6,n?9:5),1,3),n){for(let r of[-1,1])t.add(Xi(.0125,r*.036,1.638,.097,1,1.25,.6,5,4),1,0,0,2365974),t.add(new _i(.034,.007,.01).rotateZ(-r*.1).translate(r*.037,1.664,.099),1,4),t.add(Xi(.02,r*.097,1.62,0,.5,1.2,.9,5,4),1,3);t.add(Xi(.014,0,1.612,.108,.8,1.5,1,5,4),1,3),t.add(new _i(.044,.008,.008).translate(0,1.572,.098),1,0,0,11032650)}let s=(r,o)=>new fn(r,n?11:6,n?6:3,0,6.2832,0,o);t.add(s(.113,1.45).scale(.95,1.15,1.04).rotateX(-.38).translate(0,1.638,-.008),1,4,2),t.add(s(.117,1.62).scale(.97,1.17,1.05).rotateX(-.52).translate(0,1.637,-.01),1,4,1),t.add(Xi(.09,0,1.55,-.062,1.08,1.5,.62,n?9:5,n?7:4),1,4,1),n&&t.add(Xi(.045,0,1.76,-.075,1.1,.9,1,7,5),1,4,1),t.add(Ti(.215,.225,1.7,1.685,0,0,n?14:7),1,0,3,15325356),t.add(Ti(.085,.115,1.8,1.69,0,0,n?10:6),1,0,3,15325356),n&&t.add(Ti(.117,.119,1.725,1.695,0,0,10,1),1,0,3,9132602);for(let r of[1,-1]){let o=r>0?2:4,a=r>0?6:8,l=r*.205,c=r*.088;n&&t.add(Xi(.062,l-r*.012,1.405,0,1,1,.95,7,6),o,1),t.add(Ti(.056,.05,1.41,1.25,l,0,i,1),o,1),t.add(Ti(.042,.038,1.27,1.13,l,0,i,1),o,6),t.add(Ti(.039,.03,1.15,.9,l,0,i,1),o+1,6),t.add(Xi(.037,l,.865,.008,.7,1.35,1,n?7:4,n?6:3),o+1,3),t.add(Ti(.092,.066,.92,.48,c,0,i,1),a,2),n&&t.add(Xi(.064,c,.485,0,1,1,1,7,5),a,5),t.add(Ti(.062,.042,.5,.1,c,0,i,1),a+1,5),t.add(n?Xi(.055,c,.045,.045,.85,.75,2.2,8,5):new _i(.09,.08,.24).translate(c,.04,.045),a+1,0,0,15855074)}return t.add(new pn(.187,.2,.62,n?9:5,1,!0,-1.15,2.3).scale(1,1,.78).translate(0,.93,.012),0,0,4,2375770),t.add(zu([[.17,.99],[.2,.8],[.255,.56]],e,.8),0,2,6),t.add(Ti(.2,.18,1.325,1.31,-.3,.3,n?14:7),10,0,5,12172994),t.add(Ti(.085,.06,1.345,1.325,-.36,.33,n?10:5),10,0,5,16777215),n&&(t.add(Xi(.045,-.36,1.35,.33,1.3,.5,.8,7,5),10,0,5,14848074),t.add(Ti(.028,.022,1.42,1.325,-.23,.24,7),10,0,5,15319903)),t}var Dp=n=>n.map(t=>{let e=new Ht(t);return`vec3(${e.r.toFixed(4)},${e.g.toFixed(4)},${e.b.toFixed(4)})`}).join(","),n_=`attribute vec3 bone; attribute vec4 aPose,aTop,aLow,aLook; vec3 pP,pN;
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
  const vec3 SK[6]=vec3[6](${Dp(Qv)}); const vec3 HR[6]=vec3[6](${Dp(t_)});
  vec3 tint(vec3 c){ float S=bone.y; vec3 k=SK[int(aTop.w+.5)]; return S<.5?c:S<1.5?aTop.rgb:S<2.5?aLow.rgb:S<3.5?k:S<4.5?HR[int(aLow.w+.5)]:S<5.5?(aLook.w>.5?k:aLow.rgb):(has(8.)?aTop.rgb:k); }`,fi=(n={})=>{var i,s,r,o;let t=new Ht((i=n.top)!=null?i:15921126),e=new Ht((s=n.low)!=null?s:3819092);return{g:n.g?1:0,top:t,low:e,skin:(r=n.skin)!=null?r:1,hair:(o=n.hair)!=null?o:1,bits:(n.apron?1:0)+(n.hat?2:0)+(n.skirt?4:0)+(n.sleeves?8:0),bare:n.bare?1:0,tray:0}},Np=[14840411,15921126,3899041,15774796,5940620,14248586,5070735,16777215,10208472,13193039,9418099,16046534],Up=[3820643,14273714,7043718,15921126,3095108,12160874,8165032];function pa(n){let t=n()<.5;return fi({g:t,top:Np[n()*Np.length|0],low:Up[n()*Up.length|0],skin:[0,0,1,1,1,2,3,3,4,5][n()*10|0],hair:n()*6|0,hat:n()<.3,bare:n()<.78,skirt:t&&n()<.42})}var Vu={f:fi({g:1,top:16183780,low:3104637,skin:1,hair:2,bare:1}),m:fi({top:3112838,low:14207400,skin:1,hair:1,bare:1})},Fp={waiter:n=>({...n,top:new Ht(16513781),low:new Ht(2106924),bare:0,bits:1}),cook:n=>({...n,top:new Ht(16513781),low:new Ht(3752522),bare:0,bits:9}),bikes:n=>({...n,top:new Ht(15774796),bits:0}),shop:n=>({...n,top:new Ht(8232042),bare:0,bits:9})};function kp(n,t){let e=t?20:56,i=t?150:380,s=[[Lp(!0),e],[Lp(!1),i]].map(([p,x])=>{let w=(b,T)=>(b.onBeforeCompile=y=>{y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
`+n_).replace("#include <begin_vertex>",(T?"pose();":"")+"vec3 transformed=pP;"),T||(y.vertexShader=y.vertexShader.replace("#include <color_vertex>","vColor=vec4(tint(color.rgb),1.);").replace("#include <beginnormal_vertex>","pose(); vec3 objectNormal=pN;"))},b.customProgramCacheKey=()=>"people"+(T?"d":""),b),g=p.geo(x),m=new ci(g,w(new Qn({vertexColors:!0})),x);return m.customDepthMaterial=w(new Jr({depthPacking:Kh}),1),m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1,m.matrixAutoUpdate=!1,m.count=0,m.instanceMatrix.setUsage(Sn),n.add(m),{m,n:x,k:0,M:m.instanceMatrix.array,a:["aPose","aTop","aLow","aLook"].map(b=>g.attributes[b])}}),r=e+i,o=new Array(r).fill(null),a=new Float32Array(r*3),l=0,c=0,h=0,d=0,u=0;return{pos:a,keys:o,get count(){return l},near2:()=>u,begin(p){l=0;for(let x of s)x.k=0;c=p.position.x,h=p.position.y,d=p.position.z,u=t?196:576},put(p,x,w,g,m,b,T,y,M,E=0,L=1){let R=(x-c)**2+(w-h)**2+(g-d)**2<u&&s[0].k<s[0].n?s[0]:s[1];if(R.k>=R.n)return!1;let C=R.k++,P=C*16,F=e_*L*(M.g?.945:1),H=Math.cos(m)*F,B=Math.sin(m)*F,U=R.M,[Z,q,st,tt]=R.a,lt=C*4;U[P]=H,U[P+1]=0,U[P+2]=-B,U[P+3]=0,U[P+4]=0,U[P+5]=F,U[P+6]=0,U[P+7]=0,U[P+8]=B,U[P+9]=0,U[P+10]=H,U[P+11]=0,U[P+12]=x,U[P+13]=w,U[P+14]=g,U[P+15]=1;let at=Z.array;return at[lt]=b,at[lt+1]=T%6283.18,at[lt+2]=y,at=q.array,at[lt]=M.top.r,at[lt+1]=M.top.g,at[lt+2]=M.top.b,at[lt+3]=M.skin,at=st.array,at[lt]=M.low.r,at[lt+1]=M.low.g,at[lt+2]=M.low.b,at[lt+3]=M.hair,at=tt.array,at[lt]=M.g,at[lt+1]=M.bits,at[lt+2]=E,at[lt+3]=M.bare,l<r&&(o[l]=p,a[l*3]=x,a[l*3+1]=w+.5,a[l*3+2]=g,l++),!0},end(){for(let p of s)if(p.m.count=p.k,p.m.visible=p.k>0,p.k){p.m.instanceMatrix.needsUpdate=!0;for(let x of p.a)x.needsUpdate=!0}},note(p,x,w,g){l<r&&(o[l]=p,a[l*3]=x,a[l*3+1]=w,a[l*3+2]=g,l++)},find(p){for(let x=0;x<l;x++)if(o[x]===p)return x;return-1},tris:()=>s.map(p=>p.m.geometry.attributes.position.count/3)}}var di=(n,t,e)=>n+(t-n)*e,Op=[14840411,3112838,15774796,3899041,14248586,5940620],i_=[15780004,14857356,13209446,16176824,10250308,7292720];function s_(){let n=new De;n.add(new fn(.075,7,5).scale(1,.9,2.5),Tt,16777215),n.add(new fn(.052,6,5),_e(0,.035,.19),16777215),n.add(new ks(.018,.08,4).rotateX(1.57),_e(0,.03,.27),15771706),n.tri(G(-.06,.01,-.16),G(.06,.01,-.16),G(0,.01,-.3),Tt,16777215),n.tri(G(.06,.012,-.16),G(-.06,.012,-.16),G(0,.012,-.3),Tt,16777215);for(let t of[-1,1]){let e=(i,s,r,o,a)=>{n.quad(i,s,r,o,Tt,a),n.quad(s,i,o,r,Tt,a)};e(G(t*.04,.03,.1),G(t*.04,.03,-.08),G(t*.34,.03,-.06),G(t*.34,.03,.12),13226198),e(G(t*.34,.03,.12),G(t*.34,.03,-.06),G(t*.58,.03,-.09),G(t*.6,.03,0),11450303),e(G(t*.6,.03,0),G(t*.58,.03,-.09),G(t*.7,.03,-.13),G(t*.7,.03,-.12),2830131)}return n.geo()}function r_(){let n=new De,t=[[.005,-1],[.05,-.85],[.12,-.55],[.2,-.15],[.22,.15],[.18,.5],[.125,.72],[.05,.84],[.035,1],[.004,1.04]];n.add(new lr(t.map(([i,s])=>new Vt(i,s)),12).rotateX(Math.PI/2),Tt,7308694,(i,s)=>s<-.04?1.75:1);let e=(i,s,r)=>{n.tri(i,s,r,Tt,6124162),n.tri(s,i,r,Tt,6124162)};e(G(0,.18,.12),G(0,.42,-.16),G(0,.18,-.2));for(let i of[-1,1])e(G(0,0,-.88),G(i*.3,.01,-1.14),G(0,0,-1.02)),e(G(i*.15,-.08,.42),G(i*.38,-.22,.12),G(i*.16,-.1,.2));return n.geo()}function o_(n,t){let e=new De,i=(s,r,o,a,l,c,h,d=n)=>e.add(new fn(s,9,7).scale(l,c,h),_e(r,o,a),d);i(.1,0,.11,-.03,.85,1.15,1),i(.075,0,.2,.03,.85,1.25,.85),i(.072,0,.325,.07,1.05,.95,.95);for(let s of[-1,1])e.add(new ks(.03,.06,4),_e(s*.042,.395,.06),t),i(.022,s*.035,.07,.09,.9,3.2,1),i(.028,s*.035,.018,.11,.9,.7,1.4,15985888),i(.011,s*.028,.335,.134,1,1.2,.5,10207034);i(.024,0,.305,.133,1.1,.8,.7,15985888),i(.009,0,.314,.152,1.2,.8,.8,14257035);for(let s=0;s<6;s++){let r=s/5;i(.026-r*.008,.07+Math.sin(r*2.2)*.1,.025+r*.012,-.1+r*.17,1,1,1.5,s>4?t:n)}return e.geo()}function Bp(n,t,e,i,s,r){let o=Dn(77),a=(bt,Ft,Nt=t)=>{let rt=new ci(bt,Nt,Ft);return rt.castShadow=!0,rt.receiveShadow=!0,rt.frustumCulled=!1,rt.matrixAutoUpdate=!1,rt.count=0,rt.instanceMatrix.setUsage(Sn),n.add(rt),rt},l=new pe,c=new vn,h=new li(0,0,0,"YXZ"),d=G(0,0,0),u=G(1,1,1),p=(bt,Ft,Nt,rt,ot,Et,Wt=0,Lt=0,Xt=1)=>{h.set(Wt,Et,Lt,"YXZ"),u.setScalar(Xt),l.compose(d.set(Nt,rt,ot),c.setFromEuler(h),u),l.toArray(bt.instanceMatrix.array,Ft*16)},x=r?8:20,w=s_(),g=new Gn(new Float32Array(x),1);g.setUsage(Sn),w.setAttribute("aF",g);let m=new Qn({vertexColors:!0});m.onBeforeCompile=bt=>{bt.vertexShader=`attribute float aF;
`+bt.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position; { float w=abs(position.x)-.04; if(w>0.){ float k=clamp(w/.3,0.,1.), o=max(0.,w-.3); transformed.y+=w*sin(aF)*.75+o*sin(aF-.9)*.8; transformed.x*=1.-.12*abs(sin(aF))*k; } }")};let b=a(w,x,m),T=Array.from({length:x},(bt,Ft)=>({cx:di(-120,50,o()),cz:di(-30,60,o()),R:7+o()*16,h:5+o()*13,w:(.16+o()*.16)*(o()<.5?-1:1),p:o()*6.28,f:o()*6,i:Ft})),y=a(r_(),3),M={on:!1,t:26,s:0,r:null,q:[{o:0,u:0},{o:-3.2,u:1.7},{o:-5.6,u:3.3}],up:[0,0,0]};{let bt=new ar([[-330,118],[-210,104],[-130,92],[-74,62],[-40,40],[8,44],[30,70],[-20,104],[-160,128],[-340,146]].map(([Ft,Nt])=>G(Ft,0,Nt)),!1,"centripetal");M.len=bt.getLength(),M.r=bt}let E=[[14256709,11559980],[3815477,2302239],[15327956,12946005],[9407104,6249042]].map(([bt,Ft])=>a(o_(bt,Ft),1)),L=[];{let bt=rn.coast;for(let Ft of[[-41,0],[-14,0],[10,0],[26,0]]){let Nt=null,rt=1e9;for(let kt=6;kt<bt.length-5;kt++){let Ot=Math.abs(bt[kt][0]-Ft[0]);Ot<rt&&(rt=Ot,Nt=kt)}let ot=bt[Nt],Et=bt[Nt+1],Wt=Math.hypot(Et[0]-ot[0],Et[1]-ot[1])||1,Lt=-(Et[1]-ot[1])/Wt,Xt=(Et[0]-ot[0])/Wt;Le(ot[0]+Lt*3,ot[1]+Xt*3)>Le(ot[0]-Lt*3,ot[1]-Xt*3)&&(Lt=-Lt,Xt=-Xt);let Ee=ot[0]-Lt*.55,fe=ot[1]-Xt*.55;L.push({x:Ee,z:fe,y:si(Ee,fe)+.02,ry:Math.atan2(Lt,Xt)+(o()-.5)*1.6,p:o()*9,happy:0})}}let _=bt=>{let Ft=o()*6|0,Nt=fi({g:bt,top:bt?Op[o()*6|0]:i_[Ft],low:Op[o()*6|0],skin:Ft,hair:o()*6|0,bare:1});return bt&&(Nt.low=Nt.top),Nt},R=[];for(let bt=0;bt<400&&R.length<(r?8:22);bt++){let Ft=di(52,92,o()),Nt=di(-14,44,o()),rt=Le(Ft,Nt);rt<-.55&&rt>-1.9&&!R.some(ot=>Math.hypot(ot.x-Ft,ot.z-Nt)<1.6)&&R.push({x:Ft,z:Nt,R:.8+o()*2.4,w:(.12+o()*.16)*(o()<.5?-1:1),p:o()*6.28,up:o()<.4,l:_(o()<.5)})}let C=s.boats.list.slice(0,r?4:12).map((bt,Ft)=>({b:bt,a:o()*6.28,d:1.6+o()*1.6,p:o()*6,w:.1+o()*.1,l:_(Ft%2)})),P={x:5.6,z:-35.6},F={x:7.15,z:-34.9},H={x:9.3,z:-33.7},B={x:7.9,z:-34.2},U=[0,1,2].map(bt=>({t:bt*3.1,l:_(bt===1),hit:!1,spin:0})),Z=90,q=new He(new Float32Array(Z*3).fill(-50),3),st=new Float32Array(Z*3),tt=new Ae;q.setUsage(Sn),tt.setAttribute("position",q);let lt=new zi(tt,new vi({color:16055295,size:.11,transparent:!0,opacity:.85,depthWrite:!1}));lt.frustumCulled=!1,lt.renderOrder=4,n.add(lt);let at=0;function At(bt,Ft,Nt=1){i.splash(bt,Ft,.7*Nt,Nt);let rt=Math.round(16*Nt);for(let ot=0;ot<rt;ot++){let Et=at++%Z,Wt=Math.random()*6.28,Lt=(.5+Math.random()*1.3)*Nt;q.setXYZ(Et,bt+Math.cos(Wt)*.15,.08,Ft+Math.sin(Wt)*.15),st[Et*3]=Math.cos(Wt)*Lt,st[Et*3+1]=(1.6+Math.random()*2.4)*Math.sqrt(Nt),st[Et*3+2]=Math.sin(Wt)*Lt}}let Ct=null;return{overlays:[lt],splash:At,set onSight(bt){Ct=bt},dolphins:M,cats:L,plop(bt,Ft){At(bt,Ft,.7)},pet(bt){L[bt].happy=3},update(bt,Ft,Nt,rt,ot,Et,Wt){let Lt=Ft.wx==="sunny",Xt=Lt||Ft.wx==="jugo",Ee=Ft.hour>6&&Ft.hour<20.5,fe=Ft.beach>.05&&Lt;{let kt=Ft.wx==="storm"||!Ee?0:Ft.wx==="bura"?x>>1:x;for(let Ot=0;Ot<kt;Ot++){let gt=T[Ot],qt=gt.p+Nt*gt.w,he=gt.cx+Math.cos(qt)*gt.R,Kt=gt.cz+Math.sin(qt)*gt.R*.7,te=Math.sin(Nt*.35+gt.f)>.1,ee=gt.h+Math.sin(Nt*.4+gt.f)*1.6,X=Math.atan2(-Math.sin(qt)*gt.w,Math.cos(qt)*.7*gt.w);g.array[Ot]=te?.18+Math.sin(Nt*1.3+gt.f)*.08:Math.sin(Nt*8.5+gt.f)*.95,p(b,Ot,he,ee,Kt,X,0,-Math.sign(gt.w)*.32,1.25)}b.count=kt,b.visible=kt>0,kt&&(b.instanceMatrix.needsUpdate=!0,g.needsUpdate=!0)}if(M.on?(M.s+=bt*5.2,M.s>90&&!M.told&&(M.told=!0,Ct&&Ct("dolphins")),M.s>M.len+8&&(M.on=!1,M.t=75+Math.random()*80)):Xt&&Ee&&!Ft.stage&&(M.t-=bt)<0&&(M.on=!0,M.s=0,M.told=!1),M.on){let kt=0;M.q.forEach((Ot,gt)=>{let qt=M.s+Ot.o;if(qt<0||qt>M.len)return;let he=qt/M.len,Kt=M.r.getPointAt(he),te=M.r.getTangentAt(he),ee=(qt*.52+Ot.u)%6.283,X=Math.sin(ee),Me=(gt-1)*1.5,xe=Kt.x+te.z*Me,D=Kt.z-te.x*Me,f=s.boats.close(xe,D),S=f?-1.4:X*.95-.38,A=S>-.05?1:0;A!==M.up[gt]&&(M.up[gt]=A,At(xe,D,A?.45:.8)),p(y,kt++,xe,S+e.at(xe,D),D,Math.atan2(te.x,te.z),-Math.cos(ee)*.8,0,1.15)}),y.count=kt,y.visible=kt>0,y.instanceMatrix.needsUpdate=!0}else y.visible=!1;if(E.forEach((kt,Ot)=>{let gt=L[Ot];if(kt.visible=Ft.wx!=="storm",!kt.visible)return;gt.happy=Math.max(0,gt.happy-bt);let qt=gt.happy>0?Math.abs(Math.sin(gt.happy*7))*.09:0;p(kt,0,gt.x,gt.y+qt,gt.z,gt.ry+Math.sin(Nt*.21+gt.p)*.35+(gt.happy?Math.sin(gt.happy*5)*.4:0),0,0,1.15*(1+.012*Math.sin(Nt*2+gt.p))),kt.count=1,kt.instanceMatrix.needsUpdate=!0,ot.note("c"+Ot,gt.x,gt.y+.25,gt.z)}),fe){let kt=Math.round(R.length*Ft.beach);for(let Ot=0;Ot<kt;Ot++){let gt=R[Ot],qt=gt.p+Nt*gt.w,he=gt.x+Math.cos(qt)*gt.R,Kt=gt.z+Math.sin(qt)*gt.R,te=e.at(he,Kt);gt.up?(ot.put("q"+Ot,gt.x,te-.66+Math.sin(Nt*1.7+gt.p)*.03,gt.z,gt.p+Math.sin(Nt*.3+gt.p),Math.sin(Nt*.25+gt.p)>.4?Fe.wave:0,Nt*4+Ot,0,gt.l),Math.sin(Nt*2.2+gt.p)>.8&&i.paddle(gt.x,gt.z,.45,.8,bt)):(ot.put("q"+Ot,he,te,Kt,Math.atan2(-Math.sin(qt)*gt.w,Math.cos(qt)*gt.w),Fe.swim,Nt*5+Ot,1,gt.l),i.paddle(he,Kt,.4,1,bt))}for(let Ot=0;Ot<C.length;Ot++){let gt=C[Ot],qt=gt.b;if(!qt.want||qt.r.len-qt.d>.5)continue;let he=2.5+gt.d+(qt.gap||5)*.35,Kt=gt.a+Nt*gt.w*.5,te=qt.x+Math.cos(Kt)*he,ee=qt.z+Math.sin(Kt)*he;Le(te,ee)>-.6||s.boats.tenders.some(X=>{for(let Me=0;Me<=X.r.n;Me++)if(Math.hypot(X.r.x[Me]-te,X.r.z[Me]-ee)<2.4)return!0;return!1})||(ot.put("q"+(40+Ot),te,e.at(te,ee),ee,Math.atan2(-Math.sin(Kt),Math.cos(Kt)),Fe.swim,Nt*4.6+Ot,1,gt.l),i.paddle(te,ee,.4,1,bt))}}fe&&Ft.hour>9&&Ft.hour<19.5&&!Ft.stage&&U.forEach((kt,Ot)=>{kt.t+=bt;let gt=kt.t%9.6,qt=si(P.x,P.z)+.02,he=(Ot-1)*.35,Kt,te,ee,X=Math.atan2(H.x-F.x,H.z-F.z),Me=0,xe=1;if(gt<1.6)Kt=P.x,ee=P.z+he,te=qt,Me=gt>.5&&gt<1.3?Fe.wave:0,X=Math.atan2(F.x-Kt,F.z-ee),kt.hit=!1;else if(gt<2.4){let D=(gt-1.6)/.8;Kt=di(P.x,F.x,D),ee=di(P.z+he,F.z,D),te=qt,Me=Fe.walk}else if(gt<3.35){let D=(gt-2.4)/.95;Kt=di(F.x,H.x,D),ee=di(F.z,H.z+he,D),te=qt+1.15*Math.sin(D*2.25)-D*D*1.35,Me=Fe.jump,xe=Math.sin(D*3.1),X+=kt.t%19.2>9.6?D*6.28:0}else if(gt<4.1){kt.hit||(kt.hit=!0,At(H.x,H.z+he,1.25));return}else if(gt<8.2){let D=(gt-4.1)/4.1;Kt=di(H.x,B.x,D),ee=di(H.z+he,B.z,D),te=e.at(Kt,ee),Me=Fe.swim,X=Math.atan2(B.x-H.x,B.z-H.z-he),i.paddle(Kt,ee,.4,1.2,bt)}else{let D=(gt-8.2)/1.4;Kt=di(B.x,P.x,D),ee=di(B.z,P.z+he,D),te=Math.min(qt,di(-.5,qt+.5,D*1.6)),Me=Fe.walk,X=Math.atan2(P.x-B.x,P.z-B.z)}ot.put("k"+Ot,Kt,te,ee,X,Me,kt.t*9,xe,kt.l,0,.8)});for(let kt=0;kt<Z;kt++){let Ot=kt*3,gt=q.array;gt[Ot+1]<-10||(st[Ot+1]-=7.5*bt,gt[Ot]+=st[Ot]*bt,gt[Ot+1]+=st[Ot+1]*bt,gt[Ot+2]+=st[Ot+2]*bt,gt[Ot+1]<0&&(gt[Ot+1]=-50))}q.needsUpdate=!0}}}var zp=new Ae;zp.setAttribute("position",new He(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var a_="varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Gu=new ss(-1,1,1,-1,0,1),Wu=(n,t)=>{let e=new ts,i=new Ge(zp,new cn({uniforms:t,vertexShader:a_,fragmentShader:n,depthTest:!1,depthWrite:!1}));return i.frustumCulled=!1,e.add(i),{s:e,U:t,m:i}};function Hp(n){let t={type:kn,depthBuffer:!1},e=new _n(4,4,{type:kn,samples:4}),i=[0,1,2,3].map(()=>new _n(4,4,t)),s=Wu(`varying vec2 u; uniform sampler2D t; uniform vec2 px; uniform float first; void main(){ vec3 c=texture2D(t,u).rgb*.25; for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,(i&1)==0?-1.:1.); c+=texture2D(t,u+o*px*1.1).rgb*.1875; }
    if(first>.5){ c=min(c,vec3(12.)); float b=max(c.r,max(c.g,c.b)); c*=smoothstep(.95,2.2,b); } gl_FragColor=vec4(c,1.); }`,{t:{value:null},px:{value:new Vt},first:{value:0}}),r=Wu("varying vec2 u; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,(i&1)==0?-1.:1.); c+=texture2D(t,u+o*px).rgb*.25; } gl_FragColor=vec4(c,.7); }",{t:{value:null},px:{value:new Vt}});r.m.material.blending=to,r.m.material.blendSrc=Jo,r.m.material.blendDst=Ms,r.m.material.transparent=!0;let o=Wu(`varying vec2 u; uniform sampler2D t,b; void main(){ vec3 c=texture2D(t,u).rgb+texture2D(b,u).rgb*.20; vec2 q=u-.5; c*=1.-dot(q,q)*.34; gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`,{t:{value:e.texture},b:{value:i[0].texture}});return{size(a,l){e.setSize(a,l),i.forEach((c,h)=>c.setSize(Math.max(2,a>>h+2),Math.max(2,l>>h+2)))},render(a,l){n.setRenderTarget(e),n.render(a,l);let c=n.autoClear,h=e;for(let d=0;d<4;d++)s.U.t.value=h.texture,s.U.px.value.set(1/h.width,1/h.height),s.U.first.value=d?0:1,n.setRenderTarget(i[d]),n.render(s.s,Gu),h=i[d];n.autoClear=!1;for(let d=3;d>0;d--)r.U.t.value=i[d].texture,r.U.px.value.set(1/i[d].width,1/i[d].height),n.setRenderTarget(i[d-1]),n.render(r.s,Gu);n.autoClear=c,n.setRenderTarget(null),n.render(o.s,Gu)}}}function Vp(n){let t=new _n(4,4,{type:kn}),e=new Pn,i=new je,s=new je,r=new Kn,o=new V(0,1,0),a=new V(0,.02,0),l=new V,c=new V,h=new Ht;return{rt:t,size(d,u){t.setSize(Math.max(2,d>>1),Math.max(2,u>>1))},render(d,u,p){e.position.copy(u.position),e.position.y=-u.position.y,u.getWorldDirection(l),c.copy(u.position).add(l),c.y=-c.y,e.up.set(0,1,0),e.near=u.near,e.far=u.far,e.fov=u.fov,e.aspect=u.aspect,e.lookAt(c),e.updateMatrixWorld(),e.projectionMatrix.copy(u.projectionMatrix),e.matrixWorldInverse.copy(e.matrixWorld).invert(),r.setFromNormalAndCoplanarPoint(o,a).applyMatrix4(e.matrixWorldInverse),i.set(r.normal.x,r.normal.y,r.normal.z,r.constant);let x=e.projectionMatrix.elements;s.set((Math.sign(i.x)+x[8])/x[0],(Math.sign(i.y)+x[9])/x[5],-1,(1+x[10])/x[14]),i.multiplyScalar(2/i.dot(s)),x[2]=i.x,x[6]=i.y,x[10]=i.z+1,x[14]=i.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert();let w=p.map(m=>m.visible);p.forEach(m=>{m.visible=!1}),n.getClearColor(h);let g=n.getClearAlpha();n.setClearColor(0,0),n.setRenderTarget(t),n.clear(),n.render(d,e),n.setRenderTarget(null),n.setClearColor(h,g),p.forEach((m,b)=>{m.visible=w[b]})}}}var We=.64,l_=(n,t)=>[-(n-700)/2,-(t-150)/2],Gp={konoba:{at:[628,234],h:6.2,awning:[13129021,16050904],shutter:4160099,floors:2,stone:1},bikes:{at:[772,196],h:3.2,awning:[3112872,16050904],shutter:4158353,floors:1},bakery:{at:[821,173],h:6,shutter:10119746,floors:2},boats:{at:[896,150],h:3.1,shutter:3563418,floors:1},workshop:{at:[734,263],h:3.4,shutter:7033152,floors:1,stone:1},apartments:{at:[586,291],h:8.8,shutter:4160099,floors:3,stone:1}},Wp=[16183005,16643814,15785148,16049868,15317138,16314852],Xp=[14077114,13352873,14537664],$p=[13666915,13007445,14260856,12153690,13600096],qp=[4160099,4158353,9264958,5996362,15262420,7031347],Kp=15327181;var ri={},kc=[],gr=-.57,Ri={x:64.5+Math.sin(gr)*6.6-Math.cos(gr)*.6,z:-22+Math.cos(gr)*6.6+Math.sin(gr)*.6,ry:gr},c_=[[[628,234],{mat:"plain",wall:16180956,floors:2,gable:1,porch:1,hip:!1}],[[640,243],{mat:"stone",wall:13617338,floors:2,dorm:2,vine:1,hip:!1}],[[646,261],{mat:"stone",wall:14208957,floors:3,hip:!0,shutter:15789282}],[[633,251],{mat:"stone",wall:13617338,floors:2,hip:!1}],[[607,264],{mat:"plain",wall:15854560,floors:2,vine:1,roof:11823434,hip:!1}],[[588,249],{mat:"plain",wall:14654086,floors:2,hip:!1,shutter:15789282}],[[707,252],{mat:"plain",wall:16249060,floors:2,twin:1,hip:!1,shutter:15328472}],[[706,241],{open:1}],[[821,173],{mat:"brick",wall:12610128,floors:3,balc:2,hip:!1}],[[808,181],{mat:"stone",wall:14471096,floors:2,porch:1,hip:!1}],[[796,183],{mat:"plain",wall:16052198,floors:2,tent:15235118}],[[761,207],{mat:"plain",wall:16050650,floors:2,hip:!0,balc:1,shutter:3106899}],[[734,263],{mat:"plain",wall:15984328,floors:2,hip:!1}],[[500,182],{mat:"stone",wall:13813424,floors:1,h:4.2,hip:!1}],[[598,209],{front:1,mat:"stone",wall:12563100,floors:1,h:3.6}],[[603,216],{front:1,mat:"stone",wall:12168600,floors:2,h:5.2}],[[597,221],{front:1,mat:"stone",wall:12760738,floors:2,h:6.2}],[[591,226],{front:1,mat:"stone",wall:13154720,floors:2,h:6.6}],[[586,231],{front:1,mat:"stone",wall:13483942,floors:3,h:8}]];function Qp(){let n=Dn(21),t=rn.houses.map((s,r)=>{let[o,a,l,c,h,d,u,p,x,w]=s,g=-h*Math.PI/180;l<c&&([l,c]=[c,l],g+=Math.PI/2);let m=x-o,b=w-a;Math.sin(g)*m+Math.cos(g)*b<0&&(g+=Math.PI);let T=l*c*4,y=T<60,M=y&&p<7,E=y?1:T>170?3:n()<.75?2:3;return{i:r,x:o,z:a,w:l/We,d:c/We,ry:g,tx:m,tz:b,y:Math.max(ls,d+.1),drop:(u-d)/We+3,shore:p,area:T,kiosk:M,floors:E,h:y?2.7:E*2.75+.3,mat:n()<.42?"stone":"plain",wall:0,roof:$p[n()*$p.length|0],shutter:qp[n()*qp.length|0],hip:!y&&n()<.5,k:n()}});for(let s of t)s.wall=s.mat==="stone"?Xp[s.k*3|0]:Wp[s.k*Wp.length|0];let e=s=>{let[r,o]=l_(...s);return t.reduce((a,l)=>Math.hypot(l.x-r,l.z-o)<Math.hypot(a.x-r,a.z-o)?l:a)},i=e([571,194]);t.splice(t.indexOf(i),1);for(let[s,r]of c_){let o=e(s);if(Object.assign(o,r,{look:1}),r.open){o.kiosk=!0;continue}o.kiosk=!1,r.floors&&!r.h&&(o.h=r.floors*2.75+.3),r.front&&Math.abs(Math.cos(o.ry)*Math.sin(gr)-Math.sin(o.ry)*Math.cos(gr))<.7&&([o.w,o.d]=[o.d,o.w],o.ry+=Math.PI/2)}for(let s in Gp){let r=Gp[s],o=e(r.at),a=o.look;Object.assign(o,{id:s,awning:r.awning,kiosk:!1}),a||Object.assign(o,{h:r.h,floors:r.floors,shutter:r.shutter,hip:!1}),r.stone&&!a&&(o.mat="stone",o.wall=Xp[2]),o.d=Math.max(o.d,4),o.w=Math.max(o.w,6),ri[s]=o}return kc=t,t}var Yp=()=>({stone:new De,ruin:new De,plain:new De,brick:new De,roof:new De,quay:new De,misc:new De,glow:new De}),Ai=4,t0={stone:2.7,plain:4.5,brick:2.4};function ho(n,t,e,i,s,r,o,a,l,c){let h=new pe().multiplyMatrices(r,_e(t,e,i,s)),d=l?.5:.74,u=l?.62:1.12,p=.5+a()*.65,x=!l&&a()<.3,w=c?15986402:Kp;n.misc.box(d+.3,.12,.17,0,-u/2-.12,.05,h,w),n.misc.box(d+.22,.13,.1,0,u/2,.03,h,w);for(let g of[-1,1])n.misc.box(.1,u,.1,g*(d/2+.05),-u/2,.03,h,w,.9);if(x){for(let g of[-1,1])for(let m=0;m<Ai;m++)n.misc.quad(G(g*d/4-d/4+.015,-u/2+m*u/Ai,.06),G(g*d/4+d/4-.015,-u/2+m*u/Ai,.06),G(g*d/4+d/4-.015,-u/2+(m+1)*u/Ai,.045),G(g*d/4-d/4+.015,-u/2+(m+1)*u/Ai,.045),h,o,2,1,.72);return}if(n.glow.quad(G(-d/2,-u/2,.02),G(d/2,-u/2,.02),G(d/2,u/2,.02),G(-d/2,u/2,.02),h,16777215,2,p,p*.8),!l){n.misc.box(.045,u,.03,0,-u/2,.03,h,16052196),n.misc.box(d,.04,.03,0,u*.12,.03,h,16052196);for(let g of[-1,1]){let m=g*(d/2+.29);for(let b=0;b<Ai;b++)n.misc.quad(G(m-.18,-u/2+b*u/Ai,.09),G(m+.18,-u/2+b*u/Ai,.09),G(m+.18,-u/2+(b+1)*u/Ai,.07),G(m-.18,-u/2+(b+1)*u/Ai,.07),h,o,2,1,.7)}}}function h_(n,t,e,i,s){let o=t.w/2+.38,a=t.d/2+.38,l=Math.min(2.7,t.d*.27+.25),c=i-.1,h=t.hip?Math.max(.05,o-a*.95):o,d=n.roof,u=3.2,p=.9,x=1.04;d.quad(G(-o,c,a),G(o,c,a),G(h,i+l,0),G(-h,i+l,0),e,s,u,p,x),d.quad(G(o,c,-a),G(-o,c,-a),G(-h,i+l,0),G(h,i+l,0),e,s,u,p,x);let w=(g,m)=>{let b=m.clone().sub(g),T=b.length(),y=new pe().lookAt(new V,b,G(0,1,0)).setPosition(g);n.misc.box(.2,.12,T,0,-.03,-T/2,new pe().multiplyMatrices(e,y),13208166,.8)};if(t.hip){d.quad(G(o,c,a),G(o,c,-a),G(h,i+l,-.01),G(h,i+l,.01),e,s,u,p,x),d.quad(G(-o,c,-a),G(-o,c,a),G(-h,i+l,.01),G(-h,i+l,-.01),e,s,u,p,x);for(let g of[-1,1])for(let m of[-1,1])w(G(g*o,c,m*a),G(g*h,i+l,0))}else for(let g of[1,-1])t.B.tri(G(g*t.w/2,i,g*t.d/2),G(g*t.w/2,i,-g*t.d/2),G(g*t.w/2,i+l*.94,0),e,t.wall,t0[t.mat],.98);h>.1&&w(G(-h,i+l,0),G(h,i+l,0));for(let g of[-1,1])n.misc.box(2*o,.13,.1,0,c-.13,g*(a-.05),e,11102282);if(!t.hip)for(let g of[-1,1])for(let m of[-1,1])w(G(g*(o-.08),c,m*a),G(g*(o-.08),i+l,0));return l}function Xu(n,t,e,i,s,r,o,a,l,c,h,d,u,p){let x=o*.32,w=.16;t.box(o,a,l,i,s,r-l/2,e,c,.9,d),t.tri(G(i-o/2,s+a,r),G(i+o/2,s+a,r),G(i,s+a+x,r),e,c,d);for(let g of[-1,1]){let m=G(i+g*(o/2+w),s+a-w*.64,r+w),b=G(i+g*(o/2+w),s+a-w*.64,r-l),T=G(i,s+a+x,r+w),y=G(i,s+a+x,r-l);g>0?n.roof.quad(m,b,y,T,e,h,3.2,.92,1.03):n.roof.quad(b,m,T,y,e,h,3.2,.92,1.03)}p&&ho(n,i,s+a*.52,r,0,e,7031347,u,!0)}function Zp(n,t,e){let i=_e(t.x,t.y,t.z,t.ry,t.scale||We),{w:s,h:r,d:o}=t,a=t.floors,l=r/a,c=t.B=n[t.mat]||n.plain,h=t0[t.mat],d=o/2;if(t.open){n.roof.quad(G(-s/2,2.3,d+.4),G(s/2,2.3,d+.4),G(s/2,3.2,-o/2),G(-s/2,3.2,-o/2),i,t.roof,3.2);for(let T=0;T<=5;T++)n.stone.box(.32,2.35,.32,(T/5-.5)*(s-.4),0,d,i,15129800,.8);n.stone.box(s,.75,.2,0,0,d,i,15129800,.8);return}if(c.box(s,r,o,0,0,0,i,t.wall,.8,h),n.stone.box(s+.16,t.drop||3,o+.16,0,-(t.drop||3)+.12,0,i,12892320,.7,2.7),t.kiosk){n.roof.quad(G(-s/2-.4,r,d+.5),G(s/2+.4,r,d+.5),G(s/2+.4,r+.7,-o/2-.3),G(-s/2-.4,r+.7,-o/2-.3),i,t.roof,3.2);return}if(t.mat==="stone")for(let T of[-1,1])for(let y of[-1,1])for(let M=0;Ai>1&&M<r/.55-.5;M++)n.misc.box(M%2?.34:.5,.5,M%2?.5:.34,T*(s/2-(M%2?.13:.21)),M*.55,y*(o/2-(M%2?.21:.13)),i,M%3?14866628:14076595,.9);if(t.mat==="brick"){for(let T=0;T<=a;T++)n.misc.box(s+.08,.28,o+.08,0,T*l-.1,0,i,11775652);for(let T of[-1,0,1])for(let y of[-1,1])n.misc.box(.3,r,.12,T*(s/2-.12),0,y*(o/2+.02),i,11775652)}let u=h_(n,t,i,r,t.roof),p=Math.max(1,Math.round(s/2.3)),x=t.mat!=="stone",w=p>>1;for(let T=0;T<a;T++)for(let y=0;y<p;y++){let M=(y-(p-1)/2)*(s/p),E=T*l+l*.55;T===0&&y===w?(n.misc.box(1.2,2.05,.12,M,0,d+.02,i,Kp),n.misc.box(.92,1.88,.16,M,0,d+.04,i,t.shutter,.7),n.misc.box(1.5,.16,.5,M,0,d+.25,i,14208180)):ho(n,M,E,d,0,i,t.shutter,e,!1,x),e()<.8&&ho(n,M,E,-d,Math.PI,i,t.shutter,e,!1,x)}let g=o>5?2:1;for(let T of[-1,1])for(let y=0;y<a;y++)for(let M=0;M<g;M++)ho(n,T*s/2,y*l+l*.58,(M-(g-1)/2)*o*.5,T*Math.PI/2,i,t.shutter,e,!t.k||t.k<.6,x);c.box(.6,1.1,.6,s*.24,r+u*.5,-o*.12,i,t.wall,.9,h),n.misc.box(.8,.1,.8,s*.24,r+u*.5+1.1,-o*.12,i,12088666);for(let T of[-1,1])n.misc.box(.12,.24,.6,s*.24+T*.24,r+u*.5+1.2,-o*.12,i,12088666);if(t.dorm)for(let T=0;T<t.dorm;T++)Xu(n,c,i,(T-(t.dorm-1)/2)*s*.28+s*.06,r+u*.24,d*.72,1.05,.85,1.7,t.wall,t.roof,h,e,!0);if(t.gable&&(Xu(n,c,i,0,r-.2,d+.06,s*.34,1.05,d,t.wall,t.roof,h,e,!1),n.glow.quad(G(-s*.13,r-1,d+.09),G(s*.13,r-1,d+.09),G(s*.13,r+.35,d+.09),G(-s*.13,r+.35,d+.09),i,16777215,2,.6,.5)),t.twin)for(let T of[-1,1])Xu(n,c,i,T*s*.36,0,d+1.5,s*.25,r-.3,1.6+d,t.wall,t.roof,h,e,!1),ho(n,T*s*.36-.6,l*1.5,d+1.5,0,i,t.shutter,e,!0,1),ho(n,T*s*.36+.6,l*1.5,d+1.5,0,i,t.shutter,e,!0,1);let m=(T,y,M)=>{n.misc.box(y,.06,.07,0,T+.88,M,i,15328472);for(let E=0;E<=y/.34;E++)n.misc.box(.05,.88,.05,-y/2+E*.34,T,M,i,15328472)},b=t.balc||(!t.id&&!t.look&&a>1&&t.k>.5?1:0);for(let T=1;T<=b&&T<a;T++){let y=s*(b>1||t.k>.75?.94:.52),M=l*(a-T);if(n.misc.box(y,.16,1.2,0,M-.08,d+.6,i,14274751,.8),m(M+.08,y,d+1.15),e()<.6)for(let E=0;E<5;E++)e()<.6&&n.misc.box(.5,.75,.03,-y*.38+E*y*.18,M+.24,d+1.2,i,[16053488,7316424,14840411,15777888][e()*4|0])}if((t.porch||!t.id&&!t.look&&t.area>90&&t.k<.28)&&(n.roof.quad(G(-s*.5,2.25,d+2.3+.3),G(s*.5,2.25,d+2.3+.3),G(s*.5,2.95,d),G(-s*.5,2.95,d),i,t.roof,3.2,.9,1.02),n.misc.box(s,.14,.12,0,2.1,d+2.3+.2,i,11102282),t.id!=="konoba"))for(let y=0;y<=4;y++)n.stone.box(.26,2.2,.26,(y/4-.5)*(s-.5),0,d+2.3,i,15129800,.8);if(t.vine){for(let T=0;T<=4;T++)n.misc.box(.1,2.35,.1,(T/4-.5)*s*.9,0,d+2.2,i,7162931),n.misc.box(.08,.1,2.4,(T/4-.5)*s*.9,2.35,d+1.15,i,7162931);for(let T=0;T<9;T++)n.misc.add(new is(.62+e()*.3,1),new pe().multiplyMatrices(i,_e((e()-.5)*s*.9,2.5,d+.5+e()*1.7).scale(G(1.3,.42,1))),e()<.5?6258490:8231754,(y,M)=>.7+M*.3)}if(t.tent&&(n.misc.quad(G(-s*.46,2.1,d+1.5),G(s*.46,2.1,d+1.5),G(s*.46,2.7,d),G(-s*.46,2.7,d),i,t.tent),n.misc.box(s*.92,.3,.05,0,1.85,d+1.5,i,t.tent)),x&&e()<.6&&n.misc.box(.62,.45,.24,s*.36,l*(a-1)+.35,d+.14,i,15527660,.85),e()<.7)for(let T of[-1,1]){let y=T*(s/2-.55);n.misc.add(new pn(.24,.17,.4,7).translate(0,.2,0),new pe().multiplyMatrices(i,_e(y,0,d+.6)),12083774),n.misc.add(new is(.4,1).translate(0,.72,0),new pe().multiplyMatrices(i,_e(y,0,d+.6)),e()<.5?13130374:6785087,(M,E)=>.62+E*.4)}}function jp(n,t,e,i,s,r,o,a,l){let c=n.u.length;n.quad(t,e,i,s,r,o,l,.7,1);let h=t.distanceTo(e);[[0,t.y],[h,e.y],[h,i.y],[0,t.y],[h,i.y],[0,s.y]].forEach(([d,u],p)=>{n.u[c+p*2]=(a+d)/l,n.u[c+p*2+1]=u/l})}function mr(n,t,e,i,s,r,o,a=12827304,l=1){let c=Dn(r),h=0,d=[0];for(let b=1;b<t.length;b++)d.push(h+=Math.hypot(t[b][0]-t[b-1][0],t[b][1]-t[b-1][1]));let u=Math.ceil(h/.3),p=[],x=2.9,w=0;for(let b=0;b<=u;b++)w=w*.78+((c()-.5)*.36-(c()<.04?.5:0))*l,p.push(Math.max(.3,e(b/u)+w));let g=b=>{let T=t[Math.max(0,b-1)],y=t[Math.min(t.length-1,b+1)],M=Math.hypot(y[0]-T[0],y[1]-T[1])||1;return[-(y[1]-T[1])/M,(y[0]-T[0])/M]},m=b=>{let T=1;for(;T<d.length-1&&d[T]<b;)T++;let y=(b-d[T-1])/(d[T]-d[T-1]||1),M=t[T-1],E=t[T],L=g(T-1),_=g(T),R=L[0]+(_[0]-L[0])*y,C=L[1]+(_[1]-L[1])*y,P=Math.hypot(R,C)||1;return[M[0]+(E[0]-M[0])*y,M[1]+(E[1]-M[1])*y,R/P,C/P]};for(let b=0;b<u;b++){let T=m(b/u*h),y=m((b+1)/u*h),M=o&&o((b+.5)/u),E=(R,C,P)=>G(R[0]+R[2]*C*i/2,P,R[1]+R[3]*C*i/2),L=b/u*h,_=(R,C,P,F)=>{jp(n.ruin,E(T,1,R),E(y,1,R),E(y,1,P),E(T,1,C),s,a,L,x),jp(n.ruin,E(y,-1,R),E(T,-1,R),E(T,-1,C),E(y,-1,P),s,a,h-L-h/u,x),n.ruin.quad(E(T,1,C),E(y,1,P),E(y,-1,P),E(T,-1,C),s,14209214,x),R>0&&n.ruin.quad(E(T,-1,R),E(y,-1,R),E(y,1,R),E(T,1,R),s,9274484,x),(F||b===0)&&n.ruin.quad(E(T,-1,R),E(T,1,R),E(T,1,C),E(T,-1,C),s,11774357,x),(F||b===u-1)&&n.ruin.quad(E(y,1,R),E(y,-1,R),E(y,-1,P),E(y,1,P),s,11774357,x)};M?(M[0]>-1&&_(-2,M[0],M[0]),p[b]>M[1]+.2&&_(M[1],p[b],p[b+1],!0)):_(-2,p[b],p[b+1],o&&(o((b-.5)/u)||o((b+1.5)/u)))}}var co=(n,t,e,i)=>s=>{let r=Math.abs(s-n)/t;return r<1?[e,i-(1-Math.sqrt(1-r*r))*Math.min(1.1,i-e)]:null},Jp=(...n)=>t=>{for(let e of n){let i=e(t);if(i)return i}return null};function u_(n){let t=Math.max(ls,Le(Ri.x,Ri.z))-.1,e=_e(Ri.x,t,Ri.z,Ri.ry,.92),i=(a,l,c,h,d,u)=>Array.from({length:u+1},(p,x)=>{let w=h+(d-h)*x/u;return[a+Math.cos(w)*c,l+Math.sin(w)*c]}),s=Math.PI,r=(a,l,c)=>{let h=Math.min(1,Math.max(0,(c-a)/(l-a)));return h*h*(3-2*h)};mr(n,[[-5.6,-.2],[-5.9,2.2],[-4.3,3.3],[-3.9,4.6],[-1.6,5.5],[1.4,5.8],[4.2,5.2],[6.3,3.4],[6.9,1]],a=>{let l=8.3-Math.abs(a-.36)*7,c=8.2-Math.abs(a-.76)*9,h=r(.4,.5,a)*(1-r(.6,.7,a));return Math.max(1.3,(a<.55?l:c)*(1-h)+1.5*h)},.95,e,51,null,10721928),mr(n,i(.9,-4.4,6.3,s*1.03,s*1.97,22),a=>10.6-r(.86,1,a)*3.2,.95,e,80,null,9800828,.45),mr(n,[[-9.2,-4.6],[-5.4,-4.6]],()=>10.1,.95,e,81,co(.62,.17,1.8,7.6),9866621,.45),mr(n,[[-9.2,-4.6],[-9.4,-8.6]],a=>10-a*2,.9,e,82,null,9866621,.6),mr(n,[[-5.2,-9.4],[-2.2,-14.5],[1,-19.8]],a=>10.8+a*2.2-r(.93,1,a)*2,.85,e,83,co(.72,.035,5.2,7.6),11247755,.5),mr(n,[[-6,2.6],[-11.4,2.2]],a=>4-a*.7+Math.sin(a*8)*.3,.7,e,90,Jp(co(.2,.09,0,2.4),co(.47,.1,0,2.3)),11116170),mr(n,[[-14,2.2],[-20.4,1.6],[-20.8,-1.6]],a=>4-a*.6+Math.sin(a*11)*.25,.7,e,91,Jp(co(.3,.06,0,2.2),co(.88,.05,1.5,2.7)),11313806);let o=Dn(5);for(let a=0;a<26;a++){let l=(o()-.5)*12,c=-7+o()*11;n.ruin.box(.3+o()*.6,.2+o()*.35,.3+o()*.5,l,-.05,c,new pe().multiplyMatrices(e,_e(0,0,0,0)),12169116,.8,2.9)}}function e0(n,t){Ai=t.mat.stone_n?4:1;let e=Dn(9),i=Yp();kc.forEach(C=>Zp(i,C,e)),u_(i);let s=rn.wall;for(let C=0;C<s.length-2;C+=2){let P=G(s[C],-2.4,s[C+1]),F=G(s[C+2],-2.4,s[C+3]),H=F.clone().setY(ls),B=P.clone().setY(ls);Le((P.x+F.x)/2,(P.z+F.z)/2)>.62||(i.quay.quad(P,F,H,B,Tt,14208180,1.8,.5,1),i.quay.quad(F,P,B,H,Tt,14208180,1.8,.5,1))}let r=rn.coast,o=C=>{let P=r[Math.max(0,C-1)],F=r[Math.min(r.length-1,C+1)],H=Math.hypot(F[0]-P[0],F[1]-P[1])||1,B=-(F[1]-P[1])/H,U=(F[0]-P[0])/H;return Le(r[C][0]+B*5,r[C][1]+U*5)>Le(r[C][0]-B*5,r[C][1]-U*5)&&(B=-B,U=-U),[B,U]},a=[13666915,13481610,13666915,15776060,14206880],l=-9,c=[];for(let C=6;C<r.length-4;C++){let[P,F]=r[C];if(C-l<5||e()<.45)continue;let[H,B]=o(C),U=P-H*2.6,Z=F-B*2.6;if(Le(U,Z)>.6||Math.hypot(U-5,Z+33)<11||Math.hypot(U-Ri.x,Z-Ri.z)<14||kc.some(At=>Math.hypot(At.x-U,At.z-Z)<Math.max(At.w,At.d)*We*.62+2.2)||["konoba","bikes","boats"].some(At=>Math.hypot(ri[At].x-U,ri[At].z-Z)<11))continue;l=C;let q=Math.atan2(H,B),st=_e(U,ls,Z,q),tt=5+e()*3.5,lt=a[e()*5|0],at=lt===13666915?i.roof:i.misc;c.push([U,Z]),at.quad(G(-tt/2,1.35,1.9),G(tt/2,1.35,1.9),G(tt/2,1.85,-1.7),G(-tt/2,1.85,-1.7),st,lt,2),i.misc.quad(G(tt/2,1.34,1.9),G(-tt/2,1.34,1.9),G(-tt/2,1.84,-1.7),G(tt/2,1.84,-1.7),st,9402972);for(let At of[-1,0,1])for(let Ct of[-1,1])i.misc.box(.1,Ct>0?1.36:1.8,.1,At*(tt/2-.2),0,Ct*1.6,st,8018492);for(let At=0;At<6;At++)i.misc.box(.55,.4,.55,-tt/2+.8+At%3*(tt-1.6)/2,0,At>2?.8:-.7,st,At%2?16183264:12159582)}let h=[16053490,16053490,3159612,9410204,3104655,11680300,14926394],d=rn.street;for(let C=4;C<d.length-3;C+=1){if(e()<.62)continue;let P=d[C],F=d[C+1],H=Math.atan2(F[0]-P[0],F[1]-P[1]),B=P[0]+Math.cos(H)*1.75,U=P[1]-Math.sin(H)*1.75,Z=e()<.2;if(kc.some(tt=>Math.hypot(tt.x-B,tt.z-U)<Math.min(tt.w,tt.d)*We*.5+1.4))continue;let q=_e(B,si(B,U),U,H),st=Z?16053490:h[e()*h.length|0];i.misc.box(.86,Z?.78:.36,Z?2.3:2,0,.14,0,q,st,.75),Z?i.misc.box(.88,.26,.5,0,.6,.75,q,2239024):i.misc.box(.74,.27,1.05,0,.5,-.1,q,2239024)}for(let C=0;C<16;C++){let P=10+(e()*(r.length-20)|0),[F,H]=o(P),B=r[P][0]-F*1.5,U=r[P][1]-H*1.5;if(!(Le(B,U)>.6||c.some(Z=>Math.hypot(Z[0]-B,Z[1]-U)<5)||Math.hypot(B-Ri.x,U-Ri.z)<13))for(let Z=0;Z<3;Z++){let q=_e(B+H*Z*.62,ls+.12,U-F*Z*.62,Math.atan2(F,H)+.2);i.misc.add(new fn(1,7,5).scale(.2,.12,1.05),q,[15250730,14172975,15235626,3903416][e()*4|0],(st,tt)=>.75+tt*2)}}let u=[],p=new De,x=(C,P,F,H=!0)=>{H&&(i.misc.box(.08,1.9,.08,C,P,F,Tt,3488061),i.glow.box(.17,.26,.17,C,P+1.92,F,Tt,16777215,1.3),p.quad(G(C-3.4,P+.07,F+3.4),G(C+3.4,P+.07,F+3.4),G(C+3.4,P+.07,F-3.4),G(C-3.4,P+.07,F-3.4),Tt,16777215,6.8)),u.push(C,P+(H?2.05:0),F)};for(let C=5;C<r.length-3;C+=5){let[P,F]=o(C),H=r[C][0]-P*.7,B=r[C][1]-F*.7;Le(H,B)<.6&&x(H,ls,B)}let w={glow:Ep()},g=C=>{let P=new Qn({vertexColors:!0});return C&&(P.map=t.mat[C],P.color.setScalar(1.55),t.mat[C+"_n"]&&(P.normalMap=t.mat[C+"_n"],P.normalScale.set(1.1,1.1))),P},m={misc:g(),glow:new ns({vertexColors:!0,color:3359309}),halo:new vi({map:w.glow,color:16757611,size:3,transparent:!0,opacity:0,depthWrite:!1,blending:$s}),disc:new ns({map:w.glow,color:16754002,transparent:!0,opacity:0,depthWrite:!1,blending:$s,fog:!1})},b={stone:g("stone"),ruin:g("ruin"),plain:g("plaster"),brick:g("brick"),roof:g("roof"),quay:g("quay")},T={};for(let C of["konoba","bikes","workshop"]){let P=ri[C],F=new Ki;F.position.set(P.x,P.y,P.z),F.rotation.y=P.ry,F.scale.setScalar(We),n.add(F);let H=T[C]={group:F};if(P.awning){let B=new De,U=9,Z=P.w*.94;for(let q=0;q<U;q++){let st=(q-(U-1)/2)*(Z/U);B.box(Z/U,.07,1.75,st,0,.87,Tt,P.awning[q%2]),B.box(Z/U,.26,.05,st,-.2,1.73,Tt,P.awning[q%2])}H.awning=B.mesh(m.misc),H.awning.matrixAutoUpdate=!0,H.awning.position.set(0,2.5,P.d/2+.04),H.awning.rotation.x=.26,F.add(H.awning)}{let B=Yp();Zp(B,{x:C==="workshop"?-P.w/2-1.6:P.w/2-1.5,y:C==="workshop"?0:P.h+.15,z:0,ry:0,scale:1,w:2.8,h:2.3,d:2.8,drop:C==="workshop"?3:.6,floors:1,mat:P.mat==="brick"?"plain":P.mat,wall:P.wall,look:1,area:50,hip:!1,roof:P.roof,shutter:P.shutter,id:1,k:.3},e),H.annex=new Ki;for(let U of["stone","plain","roof"])B[U].p.length&&H.annex.add(B[U].mesh(b[U]));H.annex.add(B.misc.mesh(m.misc),B.glow.mesh(m.glow,!1,!1)),H.annex.visible=!1,F.add(H.annex)}{let B=new De,U=P.d/2+.4,Z=Math.min(2.6,P.d*.27+.25),q=(st,tt)=>G(st,P.h+Z*tt+.05,U*(1-tt));B.quad(q(-1.7,.2),q(.5,.12),q(.7,.82),q(-1.5,.9),Tt,4161456),B.quad(q(1,.3),q(2,.26),q(1.95,.7),q(1.05,.74),Tt,4008994),H.tarp=B.mesh(m.misc),H.tarp.visible=!1,F.add(H.tarp)}}let y=ri.konoba,M=_e(y.x,y.y,y.z,y.ry,We);for(let C=0;C<14;C++){let P=C/13,F=G((P-.5)*8,2.9-Math.sin(P*Math.PI*2)**2*.35,y.d/2+3.4).applyMatrix4(M);x(F.x,F.y,F.z,!1)}{let C=new De;for(let P of[-4,0,4])C.box(.08,2.95,.08,P,0,y.d/2+3.4,Tt,7162931);T.konoba.poles=C.mesh(m.misc),T.konoba.group.add(T.konoba.poles)}for(let C in b)i[C].p.length&&n.add(i[C].mesh(b[C]));n.add(i.misc.mesh(m.misc),i.glow.mesh(m.glow,!1,!1));let E=p.mesh(m.disc,!1,!1);E.renderOrder=2,n.add(E);let L=new Ae;L.setAttribute("position",new we(u,3));let _=new zi(L,m.halo);_.renderOrder=4,_.matrixAutoUpdate=!1,n.add(_);let R=Object.entries(ri).map(([C,P])=>{let F=new Ge(new _i((P.w+1)*We,(P.h+2.4)*We,(P.d+3)*We));return F.position.set(P.x,P.y+(P.h/2+1)*We,P.z),F.rotation.y=P.ry,F.updateMatrixWorld(),F.userData.id=C,F});return{mats:m,parts:T,hit:R,tex:w,sea:o,overlays:[E,_]}}var ma={uSwayT:{value:0},uSway:{value:.03},uDir:{value:new Vt(0,-1)}};function n0(n){let t=new Qn({vertexColors:!0});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,ma),e.vertexShader=`varying vec3 vO; uniform float uSwayT,uSway; uniform vec2 uDir;
`+e.vertexShader.replace("#include <project_vertex>",`
      vec4 mvPosition=instanceMatrix*vec4(transformed,1.); vO=mvPosition.xyz; float ph=instanceMatrix[3].x*.31+instanceMatrix[3].z*.43;
      float hh=max(0.,transformed.y); float g=.6+.55*sin(uSwayT*1.7+ph)+.2*sin(uSwayT*4.3+ph*2.+transformed.x*2.);
      mvPosition.xz+=uDir*uSway*g*hh*hh*${n.toFixed(3)}; mvPosition=modelViewMatrix*mvPosition; gl_Position=projectionMatrix*mvPosition;`),e.fragmentShader=`varying vec3 vO; float w1,w2; float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
      float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float dl=length(vViewPosition0()); w1=1.-smoothstep(140.,330.,dl); w2=1.-smoothstep(55.,130.,dl);
      float c=1.; if(w1>0.) c*=mix(1.,.38+1.24*n3(vO*vec3(1.9,2.6,1.9)),w1); if(w2>0.) c*=mix(1.,.5+1.*n3(vO*6.5),w2)*mix(1.,.6+.8*n3(vO*19.),w2*w2); diffuseColor.rgb*=c;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      if(w2>0.){ vec3 q=vO*4.2; vec3 j=vec3(n3(q),n3(q+17.3),n3(q+41.7))-.5; float rim=abs(dot(normal,normalize(vViewPosition))); if(rim<.36&&n3(vO*13.)*.75+rim<.52*w2) discard; normal=normalize(normal+j*1.5*w2); }`).replace(/vViewPosition0\(\)/g,"vO-cameraPosition")},t}function uo(n,t,e,i,s,r,o,a,l,c){let h=new is(1,c),d=h.attributes.position,u={};for(let T=0;T<d.count;T++){let y=[d.getX(T),d.getY(T),d.getZ(T)].map(E=>E.toFixed(2)).join(),M=u[y]=u[y]||.74+o()*.46;d.setXYZ(T,d.getX(T)*M,d.getY(T)*M,d.getZ(T)*M)}let p=new Ht(a),x=new Ht(l),w=_e(t,e,i).scale(G(s,r,s)),g=n.c.length,m=n.u.length,b=n.p.length;n.add(h,w,16777215);for(let T=0;T<d.count;T++){let y=Math.min(1,Math.max(0,d.getY(T)*.6+.42)),M=p.clone().lerp(x,y);n.c[g+T*3]=M.r,n.c[g+T*3+1]=M.g,n.c[g+T*3+2]=M.b,n.u[m+T*2]=(n.p[b+T*3]+n.p[b+T*3+1]*.7)*.3,n.u[m+T*2+1]=(n.p[b+T*3+2]+n.p[b+T*3+1]*.5)*.3}}function i0(n,t){let e=Dn(42),i={p:[new De,new De],m:[new De,new De]},s=4018736,r=9674844,o=3622956,a=7373388,l=(y,M,E)=>{y.add(new pn(.035,.075,1.5,6,1,!0).translate(0,.62,0),Tt,7296064);for(let L=0;L<4;L++){let _=L*1.57+.4;y.add(new pn(.014,.032,.75,4,1,!0).translate(0,.37,0).rotateZ(.85).rotateY(_),new pe().makeTranslation(0,1.05,0),7296064)}for(let L=0;L<M;L++){let _=L*2.4,R=.78*Math.sqrt((L+.4)/M),C=E*(1.12-R*.35)*(.85+e()*.3);uo(y,Math.cos(_)*R,1.95-R*R*.75+(e()-.5)*.12,Math.sin(_)*R,C,C*.66,e,s,r,1)}};l(i.p[0],7,.5);let c=new De;l(c,19,.34),uo(i.p[1],0,1.62,0,1.06,.72,e,s,r,0),uo(i.p[1],.3,1.95,.05,.6,.46,e,s,r,0),uo(i.m[0],0,.42,0,1,.82,e,o,a,1),uo(i.m[0],.45,.62,-.3,.55,.5,e,o,a,0),uo(i.m[1],0,.42,0,1.1,.92,e,o,a,0);let h={p:i.p.map(y=>y.geo()),m:i.m.map(y=>y.geo()),b:[c.geo(),i.p[1].geo()]},d={p:n0(.05),m:n0(.03)};d.b=d.p;let u=new Map,p=96,x=js.length/4*t|0;for(let y=0;y<x;y++){let M=y*4,E=js[M]/20-1e3,L=js[M+1]/20-1e3,_=Math.floor(E/p)+","+Math.floor(L/p);u.has(_)||u.set(_,{p:[],m:[],b:[]}),u.get(_)[js[M+3]>=1e3?"p":"m"].push([E,L,js[M+2]/200,js[M+3]%1e3/999])}for(let[y,M,E]of[[641,214,2.7],[633,209,2.4],[648,221,2.5],[624,203,2.2],[656,227,2],[549,178,2.7],[544,169,2.3],[557,184,1.9],[688,262,1.8],[779,206,1.7]]){let L=-(y-700)/2,_=-(M-150)/2,R=Math.floor(L/p)+","+Math.floor(_/p);u.has(R)||u.set(R,{p:[],m:[],b:[]}),u.get(R).b.push([L,_,E,y%10/10])}let w=new pe,g=new vn,m=G(0,1,0),b=new Ht,T=[];for(let y of u.values())for(let M of["p","m","b"]){let E=y[M];if(!E.length)continue;let L=new xi,_=new ci(h[M][0],d[M],E.length);E.forEach(([R,C,P,F],H)=>{let B=Le(R,C)-.15;w.compose(G(R,B,C),g.setFromAxisAngle(m,F*40),G(P*1.12,P*(.95+F*.4),P*1.12)),_.setMatrixAt(H,w),b.setRGB(.92+F*.34,.95+F*.26,.88+F*.2),_.setColorAt(H,b),L.expandByPoint(G(R-3,B-1,C-3)),L.expandByPoint(G(R+3,B+6,C+3))}),_.boundingSphere=L.getBoundingSphere(new yi),_.castShadow=!0,_.matrixAutoUpdate=!1,n.add(_),T.push({im:_,lod:h[M],kind:M,s:_.boundingSphere})}return{update(y){for(let M of T){let E=y.position.distanceTo(M.s.center)-M.s.radius,L=E>(M.kind==="b"?130:48)?1:0;M.im.geometry!==M.lod[L]&&(M.im.geometry=M.lod[L]),M.im.castShadow=M.kind!=="m"?E<260:E<60}}}}var se=16250351,Mn=11567957,xr=1450540,l0=2046550,us=13225424,ya=2830390,qn=(n,t,e)=>n+(t-n)*e,ei=(n,t=0,e=1)=>Math.max(t,Math.min(e,n));function cs(n,t){let{L:e,W:i,H:s,D:r=.35,tr:o=.8,sheer:a=.35,rake:l=.5,full:c=2.3,x:h=0,y:d=0,z:u=0,top:p=se,band:x=l0,boot:w=8007466,deck:g=Mn,n:m=12,rail:b=16777215,line:T=.8,open:y=0}=t,M=U=>i/2*(U<.42?qn(o,1,Math.sin(U/.42*Math.PI/2)):Math.pow(Math.max(0,1-Math.pow((U-.42)/.58,c)),.85)),E=U=>s*(1+a*Math.pow(Math.max(0,U-.3)/.7,2)+.08*Math.pow(Math.max(0,.3-U)/.3,2)),L=U=>r*Math.pow(Math.max(0,Math.sin(Math.PI*ei(.12+U*.88))),.5),_=(U,Z,q)=>{let st=E(U),tt=L(U),lt=ei((st-Z)/(st+tt));return G(h+q*M(U)*Math.pow(Math.max(0,1-Math.pow(lt,3.2)),.6)*(1-.1*lt),d+Z,u+(U-.5)*e+l*Math.pow(U,5)*(1-lt)*.55)},R=U=>{let Z=E(U);return[Z,Z*T,s*.26,s*.14,-L(U)*.45,-L(U)]},C=[p,p,x,w,w];t.stripe&&(C[0]=t.stripe);let P=(U,Z,q)=>{let tt=_(ei(U+.02),Z,q).sub(_(ei(U-.02),Z,q)),lt=_(U,Z+.03,q).sub(_(U,Z-.03,q)),at=tt.cross(lt);return at.x*q<0&&at.negate(),U>.985&&at.set(q*.5,.05,.9),at.normalize()},F=new Ht,H=(U,Z)=>{n.p.push(U.x,U.y,U.z),n.n.push(Z.x,Z.y,Z.z),n.c.push(F.r,F.g,F.b),n.u.push(0,0)};for(let U of[1,-1])for(let Z=0;Z<m;Z++){let q=Z/m,st=(Z+1)/m,tt=R(q),lt=R(st);for(let ot=0;ot<5;ot++){F.set(C[ot]);let Et=[_(q,tt[ot],U),P(q,tt[ot],U)],Wt=[_(st,lt[ot],U),P(st,lt[ot],U)],Lt=[_(st,lt[ot+1],U),P(st,lt[ot+1],U)],Xt=[_(q,tt[ot+1],U),P(q,tt[ot+1],U)];for(let Ee of U>0?[Et,Lt,Xt,Et,Wt,Lt]:[Et,Xt,Lt,Et,Lt,Wt])H(...Ee)}let at=_(q,tt[0],U),At=_(st,lt[0],U),Ct=at.clone(),bt=At.clone();Ct.x=h+(at.x-h)*.9,bt.x=h+(At.x-h)*.9,U<0?n.quad(at,At,bt,Ct,Tt,b):n.quad(At,at,Ct,bt,Tt,b);let Ft=-s*(y||.1),Nt=Ct.clone().setY(Ct.y+Ft),rt=bt.clone().setY(bt.y+Ft);if(U<0?n.quad(Ct,bt,rt,Nt,Tt,y?b:14605007,2,1,.7):n.quad(bt,Ct,Nt,rt,Tt,y?b:14605007,2,1,.7),U>0){let ot=Et=>G(2*h-Et.x,Et.y,Et.z);n.quad(Nt,ot(Nt),ot(rt),rt,Tt,g)}}let B=R(0);for(let U=0;U<5;U++){F.set(C[U]).multiplyScalar(.88);let Z=[_(0,B[U+1],1),_(0,B[U+1],-1),_(0,B[U],-1),_(0,B[U],1)],q=G(0,0,-1);for(let st of[0,1,2,0,2,3])H(Z[st],q)}return E}function Xe(n,t,e,i,s,r,o,a={}){let{tw:l=.84,f:c=.5,a:h=.12,win:d,x:u=0,roof:p=o}=a,x=(b,T=0)=>{let y=t/2*qn(1,l,b)+T,M=r-e/2+h*b*i-T,E=r+e/2-c*b*i+T,L=s+i*b;return[G(u-y,L,M),G(u+y,L,M),G(u+y,L,E),G(u-y,L,E)]},w=(b,T,y)=>{for(let M=0;M<4;M++){let E=(M+1)%4;n.quad(b[E],b[M],T[M],T[E],Tt,y,2,.94,1)}},g=x(0),m=x(1);w(g,m,o),n.quad(m[0],m[3],m[2],m[1],Tt,p),d&&w(x(d[0],.012),x(d[1],.012),xr)}function Be(n,t,e,i,s,r=i,o=5){let a=e.clone().sub(t),l=a.length();n.add(new pn(r,i,l,o,1,!0).translate(0,l/2,0),new pe().makeRotationFromQuaternion(new vn().setFromUnitVectors(G(0,1,0),a.normalize())).setPosition(t),s)}var f_=[14840411,15921126,3899041,15774796,5940620,14248586];function bn(n,t,e,i,s,r){let o=f_[s%6],a=r?.42:.62;n.add(new pn(.09,.13,a,5,1,!0).translate(0,a/2,0),_e(t,e,i),o),n.add(new Vo(.115,1).translate(0,a+.1,0),_e(t,e,i),13212276)}function Es(n,t,e,i,s,r=.42){for(let o of[-1,1]){Be(n,G(o*t,s+r,e),G(o*t,s+r,i),.018,us,.018,4);for(let a=e;a<=i+.01;a+=(i-e)/Math.max(1,Math.round((i-e)/1.1)))Be(n,G(o*t,s,a),G(o*t,s+r,a),.014,us,.014,3)}}function s0(n,t,e,i,s,r){let l=(c,h)=>{let d=c/7,u=h/4,p=t.clone().lerp(e,d),x=i.clone().lerp(e,d),w=p.lerp(x,u);return w.x+=s*Math.sin(Math.PI*Math.pow(u,.75))*Math.sin(Math.PI*Math.min(1,.18+d*.8)),w};for(let c=0;c<7;c++)for(let h=0;h<4;h++){let d=[l(c,h),l(c,h+1),l(c+1,h+1),l(c+1,h)],u=c%2?.965:1;n.quad(d[0],d[1],d[2],d[3],Tt,r,2,u,u),n.quad(d[1],d[0],d[3],d[2],Tt,r,2,u,u);for(let p=n.n.length-36;p<n.n.length;p+=3)n.n[p]*=.45,n.n[p+1]=.8,n.n[p+2]*=.45}}var r0=(n,t,e,i,s,r,o,a=2.4)=>{Be(n,G(0,e,t),G(0,i,t),.045,15329249,.03,6);for(let l of[.45,.72])Be(n,G(-.5,i*l,t-.05),G(.5,i*l,t-.05),.02,15329249,.02,4);Be(n,G(0,i,t),s,.012,us,.012,3),Be(n,G(0,i,t),r,.012,us,.012,3);for(let l of[-1,1])Be(n,G(0,i*.97,t),G(l*.5,i*.72,t-.05),.01,us,.01,3),Be(n,G(l*.5,i*.72,t-.05),G(l*.82,.6,t-.1),.01,us,.01,3);Be(n,G(0,e+.95,t-.05),G(0,e+1,t-a),.045,15329249),o&&Be(n,G(0,e+1.08,t-.1),G(0,e+1.1,t-a+.1),.13,o,.08,6)},o0=(n,t,e,i,s=.2)=>{n.add(new Os(s,.018,4,10),_e(t,e,i),ya),n.box(.05,s,.05,t,e-s,i,Tt,se)},a0=(n,t,e)=>{n.box(.18,.3,.22,t,.32,e,Tt,ya),n.box(.08,.5,.1,t,-.15,e,Tt,4870232)},ti={sloop:n=>t=>{let e=n?15327954:3102336;cs(t,{L:6,W:1.95,H:.56,D:.3,tr:.82,rake:.5,sheer:.3,top:n?l0:se,band:n?14275782:3102336,deck:15328472}),Xe(t,1.12,2.5,.27,.54,.55,se,{f:2.4,tw:.78,win:[.3,.78]}),t.box(1.3,.03,1.75,0,.51,-1.75,Tt,Mn);for(let i of[-1,1])t.box(.3,.16,1.5,i*.52,.53,-1.6,Tt,15854816);for(let i of[-1,1])o0(t,i*.33,.86,-2.25,.17);t.box(.3,.2,.42,0,.53,-1.7,Tt,Mn),Xe(t,1.15,.5,.36,.8,-.72,e,{f:.9,tw:.8}),t.box(1.35,.04,1.2,0,1.5,-1.9,Tt,e);for(let i of[-1,1])for(let s of[-2.4,-1.4])Be(t,G(i*.62,.56,s),G(i*.62,1.5,s),.016,us,.016,3);r0(t,.75,.8,8.6,G(0,.8,3.3),G(0,.62,-2.95),e),Be(t,G(0,1,3.15),G(0,8,.95),.045,se,.02,5),Es(t,.86,-2.6,1.4,.56,.32),t.box(.5,.05,.3,0,.72,2.5,Tt,ya)},sails:n=>{s0(n,G(0,1.85,.68),G(0,8.4,.72),G(.42,1.85,-1.75),.34,16776436),s0(n,G(0,.95,3.2),G(0,7.9,.95),G(.62,1.1,.15),.42,16512746),bn(n,.32,.62,-2.45,2),bn(n,-.5,.62,-1.5,0,1),bn(n,.5,.62,-1.3,3,1)},cat:n=>{for(let t of[-1,1])cs(n,{L:6.8,W:.78,H:.72,D:.25,tr:.7,rake:.1,sheer:.12,full:2.8,x:t*1.45,band:10335426,deck:15526109,n:10});n.box(2.5,.34,4.2,0,.36,-.9,Tt,se,.6),n.box(3,.03,1.7,0,.71,-2.1,Tt,Mn),n.quad(G(-1.15,.6,2.5),G(1.15,.6,2.5),G(1.1,.62,1.25),G(-1.1,.62,1.25),Tt,5858155),Be(n,G(-1.45,.66,2.55),G(1.45,.66,2.55),.05,us),Xe(n,3,2.9,.78,.7,.1,se,{f:1.5,tw:.84,win:[.28,.82]}),n.box(2.9,.07,1.9,0,1.5,-1.9,Tt,se);for(let t of[-1,1])Be(n,G(t*1.3,.72,-2.7),G(t*1.3,1.5,-2.7),.035,se);n.box(1.5,.2,.5,0,.72,-2.6,Tt,15854816),n.box(.8,.26,.5,-.5,.72,-1.9,Tt,Mn),r0(n,.55,1.45,9.8,G(0,.7,2.5),G(0,1.55,-2.75),3950672,2.9),Be(n,G(0,.9,2.45),G(0,9.2,.75),.07,se,.03,5),o0(n,.95,1.85,-1,.17),bn(n,.6,.74,-2.2,1),bn(n,-1,.74,-2.5,4,1)},cruiser:n=>{cs(n,{L:5.6,W:1.95,H:.66,D:.25,tr:.92,rake:.8,sheer:.35,band:2830390,deck:15526109,line:.62}),Xe(n,1.45,2.6,.55,.66,.35,se,{f:2.3,tw:.8,win:[.35,.9]}),n.box(1.5,.03,1.6,0,.62,-1.8,Tt,Mn),Xe(n,1.2,1.3,.1,1.22,-.2,se,{}),Xe(n,1.1,.12,.28,1.3,.35,xr,{f:.7}),n.box(.95,.18,.34,0,1.3,-.55,Tt,15854816),n.box(1.3,.2,.42,0,.64,-2.35,Tt,15854816),n.box(1.2,.09,1,0,.98,1.3,Tt,15194559),n.box(1.7,.05,.42,0,.14,-2.95,Tt,Mn);for(let t of[-1,1])Be(n,G(t*.72,.7,-1.1),G(t*.5,1.9,-.8),.04,se);Be(n,G(-.5,1.9,-.8),G(.5,1.9,-.8),.04,se),Es(n,.72,.6,1.9,.8,.22)},rib:n=>{for(let t of[-1,1])Be(n,G(t*.42,.22,-1.1),G(t*.42,.24,.55),.15,14211542,.15,7),Be(n,G(t*.42,.24,.5),G(0,.36,1.25),.15,14211542,.12,7);n.box(.62,.05,1.8,0,.1,-.2,Tt,9410460),n.box(.28,.42,.24,0,.12,-.1,Tt,se),n.box(.5,.2,.22,0,.12,-.62,Tt,ya),a0(n,0,-1.2),bn(n,0,.16,-.42,1),bn(n,.12,.16,.4,3,1)},pasara:(n,t)=>e=>{cs(e,{L:2.7,W:1.08,H:.36,D:.16,tr:.34,rake:.18,sheer:.5,top:n,stripe:t,band:t,boot:6237994,deck:10252358,rail:8213554,n:9,open:.45,line:.72});for(let i of[-.75,.1,.7])e.box(i>.5?.6:.88,.05,.2,0,.3,i,Tt,9134659);e.box(.32,.26,.42,0,.2,-.32,Tt,12093530),a0(e,0,-1.38),e.add(new Os(.16,.05,5,9).rotateX(Math.PI/2),_e(.12,.27,.42),4165498);for(let i of[-1,1])e.add(new fn(.08,6,4),_e(i*.56,.24,-.1),15235119)},fisher:n=>{cs(n,{L:5.2,W:1.75,H:.68,D:.35,tr:.7,rake:.4,sheer:.55,top:3108751,stripe:se,band:se,deck:10252358,rail:8213554,open:.3}),Xe(n,1.05,1.15,.95,.5,.55,se,{f:.12,tw:.92,win:[.52,.85],roof:3108751}),n.box(1.15,.05,1.3,0,1.45,.5,Tt,3108751),Be(n,G(0,1.5,.35),G(0,2.7,.3),.03,14272932);for(let t of[-1,1])Be(n,G(t*.62,.5,-2),G(t*.45,1.6,-2.15),.035,15235119);Be(n,G(-.45,1.6,-2.15),G(.45,1.6,-2.15),.035,15235119),n.add(new pn(.24,.24,.8,9).rotateZ(Math.PI/2),_e(0,.76,-1.45),4165498);for(let[t,e,i]of[[-.45,-.55,15235119],[.42,-.6,3899041],[.4,-.95,15921126]])n.box(.36,.2,.28,t,.5,e,Tt,i);bn(n,-.3,.5,-.95,5)},yacht:n=>{let t=cs(n,{L:19,W:4.3,H:1.55,D:.7,tr:.88,rake:2.2,sheer:.4,top:2242123,stripe:se,band:14275782,deck:Mn,n:18,line:.72});for(let e of[-1,1])for(let i=0;i<7;i++)n.box(.03,.2,.75,e*(2.1-Math.max(0,i-4)*.13),.72,-4.2+i*1.35,Tt,xr);Xe(n,3.7,10,1.1,1.45,0,se,{f:1.6,tw:.95,win:[.3,.82]}),Xe(n,3.9,11.6,.12,2.55,-.9,se,{roof:Mn}),Xe(n,3.1,6.6,1,2.67,0,se,{f:1.7,tw:.93,win:[.28,.82]}),Xe(n,3.2,7.6,.1,3.67,-.5,se,{roof:14999249}),Xe(n,1.9,1.5,.35,3.77,1.1,xr,{f:1.2});for(let e of[-1,1])Be(n,G(e*1.3,3.77,-2.2),G(e*.9,5,-1.5),.12,se);Xe(n,2.4,1.6,.14,4.95,-1.4,se),n.add(new fn(.34,8,6),_e(.6,5.35,-1.4),se),Be(n,G(0,5.05,-1.4),G(0,6.4,-1.5),.04,se),n.add(new pn(.72,.72,.28,12),_e(0,3.9,-2.9),se),n.add(new zo(.6,12).rotateX(-Math.PI/2),_e(0,4.05,-2.9),5227478),n.box(3.7,.12,1.5,0,.32,-10,Tt,Mn);for(let e of[-1,0,1])n.box(.62,.16,1.5,e,1.5,-7.1,Tt,15854816);n.box(1.6,.3,.8,0,2.7,-4.6,Tt,Mn),Es(n,1.85,-6.6,-3.4,2.67),Es(n,1.55,5.4,7.4,t(.86)-.1),bn(n,.9,2.7,-4.4,1),bn(n,-.8,1.5,-6.2,3),bn(n,.3,4,-2.8,5,1)},my:n=>{let t=cs(n,{L:11,W:2.9,H:1,D:.45,tr:.92,rake:1.6,sheer:.42,band:2830390,deck:15526109,n:14,line:.6});for(let e of[-1,1])for(let i of[-1.6,-.1,1.3])n.box(.03,.2,.95,e*(i>1?1.43:1.44),.5,i,Tt,xr);n.box(2.3,.03,2.6,0,.95,-4,Tt,Mn),Xe(n,2.35,5.6,.85,.96,0,se,{f:2.6,tw:.86,win:[.26,.86]}),Xe(n,2.6,6.4,.1,1.81,-1.4,se,{roof:Mn}),Xe(n,1.9,.14,.4,1.9,1.55,xr,{f:.8}),n.box(1.7,.3,.45,0,1.91,.75,Tt,15854816),n.box(1.9,.24,.5,0,1.91,-3.9,Tt,15854816),n.box(.9,.3,.5,0,1.91,-2.9,Tt,Mn);for(let e of[-1,1])Be(n,G(e*1.15,1.9,-2.6),G(e*.95,3.05,-1.9),.08,se),Be(n,G(e*1.05,1.9,.9),G(e*.9,3.05,.4),.045,se),Be(n,G(e*1.05,.95,-4.4),G(e*1.15,1.8,-4.3),.05,se);Xe(n,2.2,3.2,.12,3.05,-.8,se),Be(n,G(0,3.15,-1.3),G(0,3.9,-1.5),.04,se),n.add(new fn(.2,7,5),_e(.5,3.3,-1.2),se),n.box(2.5,.08,1,0,.2,-5.95,Tt,Mn),n.box(1.6,.12,1.5,0,t(.78)-.12,2.9,Tt,15194559),Es(n,1.1,1.8,4,t(.75)-.08,.3),n.box(1.3,.22,.45,0,.96,-5,Tt,15854816),bn(n,.5,.97,-3.6,1),bn(n,-.5,1.92,-3.4,0,1)},mega:n=>{let t=cs(n,{L:25,W:5,H:1.9,D:.8,tr:.9,rake:1.4,sheer:.3,full:2.7,band:2111052,deck:Mn,n:20,line:.7});for(let e of[-1,1])for(let i=0;i<9;i++)n.box(.03,.24,.9,e*(2.46-Math.max(0,i-5)*.09),.85,-7+i*1.6,Tt,xr);Xe(n,4.4,14.5,1.15,1.8,-1.5,se,{f:1.2,tw:.96,win:[.28,.82]}),Xe(n,4.6,16.5,.12,2.95,-2.6,se,{roof:Mn}),Xe(n,3.8,10.5,1.05,3.07,-1.6,se,{f:1.4,tw:.95,win:[.26,.84]}),Xe(n,4,12,.12,4.12,-2.6,se,{roof:Mn}),Xe(n,3,6,.95,4.24,-1.4,se,{f:1.8,tw:.92,win:[.26,.84]}),Xe(n,3.1,6.8,.1,5.19,-1.8,se);for(let e of[-1,1])Be(n,G(e*1.2,5.2,-2.6),G(e*.6,6.5,-2),.12,se);Xe(n,1.8,1.4,.14,6.45,-1.9,se);for(let e of[-1,1])n.add(new fn(.36,8,6),_e(e*.6,6.85,-1.9),se);Be(n,G(0,6.5,-1.9),G(0,8,-2),.05,se),n.add(new pn(1.75,1.75,.08,20),_e(0,t(.8)+.02,7.7),7174272),n.add(new cr(1.25,1.4,20).rotateX(-Math.PI/2),_e(0,t(.8)+.075,7.7),15921126);for(let e of[-1,1])n.box(.14,.02,1.2,e*.35,t(.8)+.065,7.7,Tt,15921126);n.box(.6,.02,.14,0,t(.8)+.066,7.7,Tt,15921126),n.box(4.2,.12,1.8,0,.36,-13.2,Tt,Mn),n.box(2.2,.1,1.3,0,1.82,-10.6,Tt,se),n.box(1.9,.02,1,0,1.92,-10.6,Tt,5227478);for(let e of[-1.5,0,1.5])n.box(.62,.16,1.4,e,3.08,-9.6,Tt,15854816);Es(n,2.15,-10.4,-7,3.08),Es(n,1.85,-8.2,-5,4.24),bn(n,1,3.08,-8.4,1),bn(n,-.9,1.82,-9.3,3),bn(n,.4,4.24,-6.4,5),bn(n,-.6,4.24,-6.2,2,1)},plank:n=>{n.box(1.1,.07,5,0,.75,0,Tt,9410460);for(let t of[-.55,.55]){Be(n,G(t,1.25,-2.4),G(t,1.25,2.4),.02,us,.02,4);for(let e of[-2.4,0,2.4])Be(n,G(t,.8,e),G(t,1.25,e),.02,us,.02,3)}},ferry:n=>{cs(n,{L:19,W:5.2,H:1.5,D:.6,tr:.96,rake:.6,sheer:.16,full:4.2,top:se,stripe:2779804,band:2779804,boot:5909288,deck:7305856,n:14,open:.35,line:.62});for(let t of[-1,1]){n.box(.42,1.3,12.5,t*2.2,1.2,-1.4,Tt,se,.9);for(let e=0;e<9;e++)n.box(.46,.42,.7,t*2.2,1.7,-6.8+e*1.3,Tt,3228495)}n.box(4.9,.14,11,0,2.5,-1.6,Tt,se),Xe(n,4.3,6.6,1.05,2.64,-1.4,se,{f:.3,tw:.97,win:[.35,.78]}),n.box(4.7,.1,8.4,0,3.69,-1.9,Tt,15001316),Xe(n,5,1.5,.9,3.79,1.2,se,{f:-.25,tw:.98,win:[.4,.86]}),n.box(5.1,.07,1.7,0,4.69,1.2,Tt,se);for(let t of[-1,1])Xe(n,.55,1.1,1.25,3.79,-4.6,2779804,{x:t*1.5,a:.3,tw:.9,roof:ya}),n.box(.5,.36,1.7,t*2.35,3.85,-2.4,Tt,15235119);Be(n,G(0,4.7,1),G(0,6.4,.8),.06,se),n.box(1.2,.07,.12,0,5.6,.85,Tt,se),n.quad(G(-1.5,1.35,8.9),G(1.5,1.35,8.9),G(1.4,2.9,9.3),G(-1.4,2.9,9.3),Tt,9411235),n.quad(G(1.5,1.35,8.88),G(-1.5,1.35,8.88),G(-1.4,2.9,9.28),G(1.4,2.9,9.28),Tt,9411235);for(let[t,e,i]of[[-.9,6.4,13129021],[.7,5.6,15921126],[.8,3.4,3899041]])Xe(n,.85,1.9,.34,1.12,e,i,{x:t}),Xe(n,.75,1.1,.28,1.46,e-.1,i,{x:t,f:.7,a:.4,win:[.1,.9]});Es(n,2.3,-6,1.9,3.79);for(let t=0;t<14;t++)bn(n,-1.8+t*1.37%3.6,3.79,-4+t*2.3%3.8,t,t%3===0)},pax:n=>{for(let e of[-1,1])cs(n,{L:17.5,W:1.45,H:1.2,D:.45,tr:.92,rake:.7,sheer:.18,full:3,x:e*2,band:14721338,boot:2306364,deck:14672608,n:13});n.box(3.4,.6,13,0,.65,-1.6,Tt,se,.6),n.box(5.3,.1,15,0,1.22,-1.2,Tt,14672608),Xe(n,5.1,12.4,1.15,1.32,0,se,{f:2.2,tw:.94,win:[.3,.8]}),Xe(n,5.14,12.2,.12,1.36,0,14721338,{f:0}),n.box(4.9,.1,11.4,0,2.47,-1.2,Tt,15001316),Xe(n,3.4,2.4,.9,2.57,2.7,se,{f:1.4,tw:.9,win:[.3,.88]}),Es(n,2.35,-6.6,1.4,2.57),n.box(4.6,.06,5.4,0,3.85,-2.4,Tt,16447728);for(let e of[-1,1])for(let i of[-4.9,-2.4,.1])Be(n,G(e*2.1,2.57,i),G(e*2.1,3.85,i),.035,se);let t=0;for(let e=-6.2;e<1.2;e+=.85){for(let i of[-1,1])n.box(1.6,.18,.26,i*1.1,2.57,e,Tt,2779804);for(let i of[-1.7,-1.2,-.65,.6,1.1,1.65])t++*7%11<7&&bn(n,i,2.62,e+.03,t,1)}Be(n,G(0,3.47,2.2),G(0,5,1.8),.06,se),n.box(1,.06,.12,0,4.4,1.95,Tt,se);for(let e of[-1,1])n.box(.8,.06,.8,e*2,1.25,-8.3,Tt,Mn);for(let e=0;e<5;e++)bn(n,-1.8+e*.9,1.32,-7.3+e%2*.5,e+2)}},d_=5,ga=[[-640,104],[-470,108],[-300,106],[-190,90],[-110,66],[-52,38]],Vc=-1.1;function Oc(n,t){let e=new ar(n.map(([o,a])=>G(o,0,a)),!!t,"centripetal"),i=e.getLength(),s=Math.max(12,Math.round(i/5)),r=e.getSpacedPoints(s);return{x:r.map(o=>o.x),z:r.map(o=>o.z),n:s,len:i,closed:t}}var $u=(n,t=0)=>{for(let e=t;e<=n.n;e++)if(Le(n.x[e],n.z[e])>Vc)return!1;return!0},hs={x:0,z:0,d:0};function xa(n,t){let e=t/n.len;e=n.closed?(e%1+1)%1:ei(e);let i=Math.min(n.n-1e-4,e*n.n),s=i|0,r=i-s,o=n.closed?(s+2)%n.n:Math.min(n.n,s+2),a=Math.max(0,s-(n.closed?0:1));return hs.x=n.x[s]+(n.x[s+1]-n.x[s])*r,hs.z=n.z[s]+(n.z[s+1]-n.z[s])*r,hs.d=Math.atan2(n.x[o]-n.x[a],n.z[o]-n.z[a]),hs}var Bc=(n,t,e)=>{let i=(t-n)%6.28318;return i>Math.PI&&(i-=6.28318),i<-Math.PI&&(i+=6.28318),n+i*e},p_={ferry:5,pax:5,fisher:4,sloopA:2,sloopB:2,cat:2,my:2,yacht:2,mega:2,cruiser:2,rib:1},$i={x:0,z:0,d:0},zc={x:0,z:0,d:0},c0=n=>.5+.2*Math.max(n.vn||0,1.5);function Hc(n,t,e,i,s){if(!n.rt||!n.going)return s.x=n.X,s.z=n.Z,s.d=n.D,s;let r=c0(n)*t,o=i-n.S,a=n.S+(Math.abs(o)<r?o:Math.sign(o)*r),l=n.pr+n.sg*n.vn*e*t;n.rt.closed||(l=ei(l,0,n.rt.len));let c=xa(n.rt,l),h=n.rt.closed?1:ei(Math.min(l,n.rt.len-l)/9),d=a*n.sg*h;return s.x=c.x-Math.cos(c.d)*d,s.z=c.z+Math.sin(c.d)*d,s.d=c.d,s}function Yu(n,t,e,i,s,r,o,a,l,c){let h=Math.max(0,i/2-s*.5),d=Math.max(0,l/2-c*.5),u=Math.sin(e),p=Math.cos(e),x=Math.sin(a),w=Math.cos(a),g=r-n,m=o-t,b=1e9;for(let T=-1;T<2;T+=.5){let y=g+x*d*T,M=m+w*d*T,E=ei(y*u+M*p,-h,h);b=Math.min(b,Math.hypot(y-u*E,M-p*E));let L=u*h*T-g,_=p*h*T-m,R=ei(L*x+_*w,-d,d);b=Math.min(b,Math.hypot(L-x*R,_-w*R))}return b-(s+c)*.5}var h0=(n,t)=>Yu(n.X,n.Z,n.D,n.L,n.W,t.X,t.Z,t.D,t.L,t.W);function m_(n,t){if(!t.going||n.R<t.R)return 2;if(n.R>t.R)return 1;let e=Math.sin(n.D),i=Math.cos(n.D),s=t.X-n.X,r=t.Z-n.Z,o=e*Math.sin(t.D)+i*Math.cos(t.D),a=s*e+r*i,l=-s*i+r*e;return o<-.8?2:o>.6?a>0?2:1:l>0?2:1}var qu=[];function g_(n,t){qu.length=0;for(let l of t)l===n||!l.live||n.near&&(l===n.mate||!l.going&&!n.main)||Math.hypot(l.X-n.X,l.Z-n.Z)<(n.L+l.L)/2+(n.vn+(l.going?l.vn:0))*9+3&&(l.du=m_(n,l),qu.push(l));let e=1e9,i=0,s=1,r=n.S,o=n.base||0,a=n.main?[0]:[o,r,r+2.4,r+5,r-2.4,r-5];for(let l of a){let c=ei(l,-11,11),h=!0;if(c){for(let d of[1.5,4,7])if(Hc(n,d,1,c,$i),Le($i.x,$i.z)>Vc+.2){h=!1;break}}if(h)for(let d of[1,.6,.3,0]){let u=(1-d)*7+Math.abs(c-o)*.45+(c<r-.1&&c<o?1.8:0)+Math.abs(c-(n.want||0))*.25+(n.stuck>8&&d===0?40:0);if(!(u>=e)){for(let p of qu){let x=p.du===2?9:2.6;for(let w=.4;w<=x;w+=w<2?.4:.9){Hc(n,w,d,c,$i),Hc(p,w,p.going?Math.max(.15,p.br):0,p.want||0,zc);let g=Yu($i.x,$i.z,$i.d,n.L,n.W,zc.x,zc.z,zc.d,p.L,p.W);if(g<.5){u+=220*(1.15-w/10)+(.5-g)*25;break}}if(u>=e)break}u<e&&(e=u,i=c,s=d)}}}n.want=i,n.tb=s}function x_(n,t,e){for(let i of n){if(!i.live)continue;i.going?(i.next=(i.next||0)-e)<=0&&(i.next=.4+i.n%9*.02,g_(i,t)):(i.want=0,i.tb=1,i.br=1,i.stuck=0),i.stuck=i.tb===0?(i.stuck||0)+e:Math.max(0,(i.stuck||0)-e*.5),i.br+=(i.tb-i.br)*Math.min(1,e*(i.tb<i.br?6:1.6)),i.br<.03&&(i.br=0);let s=!1;if(i.going)for(let l of t){if(l===i||!l.live||i.near&&(l===i.mate||!l.going&&!i.main)||Math.hypot(l.X-i.X,l.Z-i.Z)>(i.L+l.L)/2+2)continue;let c=h0(i,l);if(!(c>.7)&&(Hc(i,.35,1,i.S,$i),Yu($i.x,$i.z,$i.d,i.L,i.W,l.X,l.Z,l.D,l.L,l.W)<Math.min(.3,c-.01))){s=!0;break}}s&&(i.stuck+=e*.5)<16&&(i.br=0);let r=i.want||0,o=c0(i)*e*Math.max(.25,i.br),a=i.S;i.S=Math.abs(r-a)<o?r:a+Math.sign(r-a)*o,i.yaw=(i.yaw||0)+(Math.atan2((i.S-a)/Math.max(e,.001),Math.max(1.5,i.vn||0))-(i.yaw||0))*Math.min(1,e*1.8)}}function u0(n,t,e,i,s,r,o){let a=Dn(2207),l={},c=new vn,h=new li(0,0,0,"YXZ"),d=G(0,0,0),u=G(1,1,1),p=new pe,x=(O,ct,N,it,Y)=>{let Q=new De;ct(Q);let pt=new ci(Q.geo(),t,N);pt.castShadow=pt.receiveShadow=!0,pt.frustumCulled=!1,pt.matrixAutoUpdate=!1,pt.count=0,pt.instanceMatrix.setUsage(Sn),n.add(pt),l[O]={m:pt,L:it,W:Y,max:N,n:0}};x("sloopA",ti.sloop(!1),24,6,1.9),x("sloopB",ti.sloop(!0),14,6,1.9),x("sails",ti.sails,10,6,1.9),x("cat",ti.cat,24,6.8,3.7),x("my",ti.my,24,11,2.9),x("cruiser",ti.cruiser,4,5.6,1.9),x("rib",ti.rib,12,2.6,1),x("plank",ti.plank,1,4,1),x("pasA",ti.pasara(16184040,3108751),12,2.7,1.1),x("pasB",ti.pasara(3899041,16184040),12,2.7,1.1),x("fisher",ti.fisher,5,5.2,1.7),x("yacht",ti.yacht,14,19,4.3),x("mega",ti.mega,4,25,5),x("ferry",ti.ferry,1,19,5.2),x("pax",ti.pax,1,17.5,5.4);let w=0,g=0,m=1;function b(O,ct,N,it,Y=1,Q=0,pt=1){let nt=l[O];if(nt.n>=nt.max)return;let It=Math.cos(it),W=Math.sin(it),dt=nt.L*Y*.42,z=Math.max(.8,nt.W*Y*.5),v=i.at(ct+W*dt,N+It*dt),ft=i.at(ct-W*dt,N-It*dt),yt=i.at(ct+It*z,N-W*z),wt=i.at(ct-It*z,N+W*z);return d.set(ct,(v+ft)*.5,N),h.set(Math.atan2(ft-v,2*dt)*.9,it,Math.atan2(yt-wt,2*z)*.5*pt+Q,"YXZ"),u.setScalar(Y),p.compose(d,c.setFromEuler(h),u),p.toArray(nt.m.instanceMatrix.array,nt.n++*16),O!=="sails"&&O!=="plank"&&r.shade.put(ct-w*nt.L*.09,.07,N-g*nt.L*.09,it,nt.W*Y*.72,nt.L*Y*.6,.55*m),d.y}let T=[],y=[],M=0,E=(O,ct,N,it)=>{O.n=M++,O.L=l[ct].L*N,O.W=l[ct].W*N,O.R=O.sail?3:p_[ct]||2,O.V=0,O.S=0,O.br=1,O.tb=1,O.want=0,O.vn=0,O.going=!1,O.X=O.x||0,O.Z=O.z||0,O.D=O.ry||0,T.push(O),it&&y.push(O)},L=(O,ct,N,it,Y,Q,pt,nt,It)=>{O.rt=Q,O.pr=pt,O.sg=nt,O.vn=It||0,O.going=!!(Q&&It>.05),O.X=ct,O.Z=N,O.D=it,O.V=Y,O.live=!0},_={x:0,z:0,d:0},R=(O,ct,N,it=1)=>{let Y=xa(ct,N),Q=ct.closed?1:ei(Math.min(N,ct.len-N)/9),pt=(O.S||0)*it*Q,nt=Math.cos(Y.d),It=Math.sin(Y.d);return _.x=Y.x-nt*pt,_.z=Y.z+It*pt,_.d=Y.d+(it<0?Math.PI:0)-(O.yaw||0)*Q,O.near=!ct.closed&&Math.min(N,ct.len-N)<8,_},C=(O,ct,N)=>{let it=O.k||0;for(let Y of r.movers){let Q=Math.hypot(Y[0]-O.x,Y[1]-O.z);Q<20&&Q>1&&(it+=ct*(1-Q/20)*Y[2]*.75)}return O.k=it=Math.min(1,it*Math.exp(-ct/3.5)),Math.sin(N*2.3+O.x)*it*.13},P=[],F=[];{let O=[],ct=[],N=Dn(8),it=rn.coast,Y=(nt,It)=>Math.hypot(nt,It+25)<16||Math.hypot(nt-Ri.x,It-Ri.z)<16,Q=["my","sloopA","cat","sloopB","my","cat","sloopA"],pt=0;for(let nt=6;nt<it.length-5;nt++){if(nt%19>12)continue;let It=Q[pt%7],W=It==="my"?.8+N()*.18:.9+N()*.22,dt=l[It].L*W,z=l[It].W*W,v=it[nt],[ft,yt]=s(nt),wt=dt/2+1.1,Dt=v[0]+ft*wt,xt=v[1]+yt*wt;Le(v[0]+ft*2.4,v[1]+yt*2.4)>-.5||Le(Dt,xt)>-1||Le(Dt+ft*dt*.5,xt+yt*dt*.5)>-1.3||Y(Dt,xt)||O.some(Rt=>{let Zt=Rt.x-Dt,re=Rt.z-xt;return Math.abs(Zt*yt-re*ft)<(Rt.w+z)/2+.45&&Math.hypot(Zt,re)<(Rt.l+dt)/2})||(O.push({x:Dt,z:xt,ry:Math.atan2(ft,yt),s:W,w:z,l:dt,o:N(),id:It}),pt++)}for(let nt=9;nt<it.length-4;nt+=4+(N()*5|0)){let It=it[nt],[W,dt]=s(nt),z=It[0]+W*2,v=It[1]+dt*2;Le(z,v)>-.35||Math.hypot(z-1,v+28)<8.5||O.some(ft=>Math.abs((ft.x-z)*dt-(ft.z-v)*W)<ft.w/2+.8&&Math.hypot(ft.x-z,ft.z-v)<ft.l)||ct.push({x:z,z:v,ry:Math.atan2(W,dt)+Math.PI+(N()-.5)*.35,id:N()<.55?"pasA":"pasB",o:N()*9,s:.95+N()*.2})}O.sort((nt,It)=>nt.o-It.o),P.push(...O.slice(0,o?14:30)),F.push(...ct.slice(0,20))}let H=Oc([[-120,78],[-250,98],[-430,108],[-540,128],[-520,156],[-380,164],[-200,152],[-60,122],[-34,92]],!0),B=Oc([[-20,66],[-140,88],[-330,122],[-400,146],[-250,150],[-90,132],[30,108],[40,84]],!0),U=$u(H),Z=$u(B),q=Oc([...ga,[-27,10],[-8,-7],[.4,-23.6]]),st=[],tt=(O,ct,N)=>{for(let[it,Y]of[[q,0],[H,-4],[B,-4]])for(let Q=0;Q<=it.n;Q++)if(Math.hypot(it.x[Q]-O,it.z[Q]-ct)<N+Y)return!0;return!1},lt=[],at=(O,ct,N,it)=>{let Y=9;for(let Q=0;Q<=O.n;Q++){let pt=Q/O.n*O.len;if(!(pt<it[0]||O.len-pt<it[1])){if(Le(O.x[Q],O.z[Q])>Vc+.3)return-1;for(let nt of lt)if(nt!==ct){let It=O.x[Q]-nt.x,W=O.z[Q]-nt.z,dt=nt.h;if(nt.free)Y=Math.min(Y,Math.hypot(It,W)-dt-N);else{let z=It*Math.sin(nt.ry)+W*Math.cos(nt.ry),v=It*Math.cos(nt.ry)-W*Math.sin(nt.ry);Y=Math.min(Y,Math.hypot(Math.max(0,Math.abs(z)-dt),Math.max(0,Math.abs(v)-nt.w))-N)}if(Y<0)return Y}}}return Y},At=(O,ct,N,it,Y=26,Q=70,pt=2.2)=>{let nt=null,It=0;for(let W=0;W<Q;W++){let dt=O.map((ft,yt)=>W&&yt>0&&yt<O.length-1&&!ft.fix?[ft[0]+(a()-.5)*Y*(.4+W/Q),ft[1]+(a()-.5)*Y*(.4+W/Q)]:ft),z=Oc(dt),v=at(z,ct,N,it);if(v>It&&(It=v,nt=z,v>pt))break}return nt};for(let O of P)lt.push({x:O.x,z:O.z,ry:O.ry,h:O.l/2,w:O.w/2});for(let O of F)lt.push({x:O.x,z:O.z,ry:O.ry,h:1.4,w:.6});xa(q,q.len),lt.push({x:hs.x,z:hs.z,ry:hs.d,h:9.5,w:2.8});let Ct=(O,ct,N)=>{if(tt(O,ct,Math.max(10,N+4))||P.some(it=>Math.hypot(it.x-O,it.z-ct)<N+it.l*.6+2)||st.some(it=>Math.hypot(it.x-O,it.z-ct)<N+it.gap))return null;for(let it=0;it<6.28;it+=.79)if(Le(O+Math.cos(it)*N,ct+Math.sin(it)*N)>Vc-.3)return null;for(let it of st)for(let Y=0;Y<=it.r.n;Y++)if(Math.hypot(it.r.x[Y]-O,it.r.z[Y]-ct)<N*.62+2.2)return null;for(let it of[6,5,4,3,2,1]){if(ga[it-1][0]>O-14)continue;let Y=[...ga.slice(0,it).map(([pt,nt],It)=>[pt,nt+(It>0?d_:0)]),[qn(ga[it-1][0],O,.5),qn(ga[it-1][1],ct,.5)],[O,ct]],Q=At(Y,null,N*.3+1,[0,1],22,24,1.2);if(Q)return Q}return null},bt=(O,ct,N,it,Y=1)=>{for(let Q=0;Q<110;Q++){let pt=qn(it[0],it[1],a()),nt=qn(it[2],it[3],a()),It=Ct(pt,nt,ct);if(It)return st.push({id:O,gap:ct,o:N,x:pt,z:nt,r:It,s:Y,d:It.len,want:!0,wait:0,ry:a()*6,ph:a()*9,v:0}),lt.push({x:pt,z:nt,h:l[O].L*Y*.5,free:1,b:st[st.length-1]}),st[st.length-1]}return null},Ft=[-24,52,-8,40],Nt=[-85,62,-12,80],rt=[-210,60,30,125],ot=[-300,10,70,135],Et=[-460,-90,66,175],Wt=P.length+(o?12:27),Lt={s:0,cat:0,my:0},Xt=[];for(let O of P)Lt[O.id[0]==="s"?"s":O.id]++;let Ee=Math.max(2,Math.round(Wt*.1));for(let O=0;O<Ee;O++)Xt.push(bt(O%2?"yacht":"mega",O%2?13:14.5,.4+O/Ee*.5,O?Et:[-230,-100,74,130],O%2?1.15+a()*.15:.95+a()*.2));let fe=Math.max(0,Math.round(Wt*.3)-Lt.my),kt=Math.ceil(fe*.7);for(let O=0;O<kt;O++)Xt.push(bt("yacht",10,.3+O/kt*.6,ot,.74+a()*.12)||bt("yacht",10,.3+O/kt*.6,Et,.76));let Ot=Array(fe-kt).fill("my");for(let O of["cat","s"])for(let ct=Math.round(Wt*.3)-Lt[O];ct>0;ct--)Ot.push(O);for(let O=Ot.length-1;O>0;O--){let ct=a()*(O+1)|0;[Ot[O],Ot[ct]]=[Ot[ct],Ot[O]]}Ot.forEach((O,ct)=>{let N=O==="s"?a()<.35?"sloopB":"sloopA":O,it=(ct+.5)/Ot.length,Y=.92+a()*.2,Q=O==="my"?7.5:O==="cat"?6:5;bt(N,Q,it,O!=="my"&&ct%3<2?Ft:ct%3?Nt:rt,Y)||bt(N,Q,it,rt,Y)||bt(N,Q,it,Et,Y)});let gt=[];for(let O=0;O<5;O++)gt.push({id:O%2?"sloopB":"sloopA",r:H,s:H.len*O/5,v:2.4+a()*.7,sail:1,o:(O+.5)/5,k:0});for(let O=0;O<3;O++)gt.push({id:O===1?"rib":"cruiser",r:B,s:B.len*O/3,v:5.2+O*.7,o:.35+O*.25,k:0});let qt=[];for(let O of[...F].sort((ct,N)=>ct.x-N.x)){if(qt.length>=3)break;if(qt.some(pt=>Math.hypot(pt.x-O.x,pt.z-O.z)<18))continue;let ct=-Math.sin(O.ry),N=-Math.cos(O.ry),it=O.x+ct*4.4,Y=O.z+N*4.4,Q=At([[it,Y],[it+ct*13,Y+N*13],[qn(it,-110,.5),qn(Y,60,.7)],[-170,80],[-300,112+qt.length*14]],null,1.3,[7,0],40,240,.9);Le(it,Y)>-.7||!Q||F.some(pt=>pt!==O&&Math.hypot(pt.x-it,pt.z-Y)<4.6)||P.some(pt=>Math.hypot(pt.x-it,pt.z-Y)<4)||qt.push({id:"fisher",x:it,z:Y,r:Q,d:0,st:0,t:4+qt.length*11,ry:O.ry})}let he=[];{let O=rn.coast;for(let ct of[[-58,0],[-34,0],[14,0],[34,0],[-86,0],[-46,0],[-72,0],[24,0],[44,0],[-104,0]]){let N=null,it=1e9;for(let Y=6;Y<O.length-5;Y++){let[Q,pt]=s(Y),nt=O[Y][0]+Q*1.7,It=O[Y][1]+pt*1.7,W=Math.abs(O[Y][0]-ct[0]);W<it&&Le(nt,It)<-.35&&Le(nt+Q*3,It+pt*3)<-.8&&Math.hypot(nt-1,It+26)>11&&!P.some(dt=>Math.hypot(dt.x-nt,dt.z-It)<dt.l/2+1.6)&&!F.some(dt=>Math.hypot(dt.x-nt,dt.z-It)<2.4)&&(it=W,N={x:nt,z:It,nx:Q,nz:pt,cx:O[Y][0]-Q*.8,cz:O[Y][1]-pt*.8})}N&&it<22&&!he.some(Y=>Math.hypot(Y.x-N.x,Y.z-N.z)<5)&&he.push(N)}}let Kt=[];Xt.filter(Boolean).forEach((O,ct)=>{if(!he.length||Kt.length>=(o?4:10))return;let N=he[Kt.length];if(!N)return;let it=[O.x+4.5*O.s,O.z-5*O.s],Y=[[N.x+N.nx*6,N.z+N.nz*6],[N.x,N.z]],Q=lt.find(nt=>nt.b===O),pt=At([it,[qn(O.x,N.x,.35),qn(O.z,N.z,.35)],[qn(O.x,N.x,.7),qn(O.z,N.z,.7)],Object.assign(Y[0],{fix:1}),Y[1]],Q,.8,[3,3],60,90,1.8);pt&&Kt.push({id:"rib",b:O,l:N,r:pt,d:0,dir:1,t:2+a()*26,ry:0,w:[99,99,99,99],k:[a(),a(),a(),a()]})});let te={id:"ferry",st:"gone",d:0,t:1,ry:0,back:!1},ee={x:0,z:0,d:0};xa(q,q.len),Object.assign(ee,{x:hs.x,z:hs.z,d:hs.d});let X=Array.from({length:44},()=>({t:-1,k:a()})),Me={x:ee.x+Math.sin(ee.d)*8.7,z:ee.z+Math.cos(ee.d)*8.7},xe=[[ee.x+Math.sin(ee.d)*6.6,ee.z+Math.cos(ee.d)*6.6],[4.3,-34.4],[1,-39.8]],D=0,f=170,S=new Ae,A=new He(new Float32Array(f*3),3);A.setUsage(Sn),S.setAttribute("position",A),S.setAttribute("color",new He(new Float32Array(f*3).fill(1),3));let k=new vi({map:e.map,color:16766880,size:2.4,transparent:!0,opacity:0,depthWrite:!1,blending:$s,fog:!1}),K=new zi(S,k);K.renderOrder=5,K.frustumCulled=!1,n.add(K);let et=0,$=(O,ct,N)=>{et<f&&A.setXYZ(et++,O,ct,N)},j={sloopA:8.7,sloopB:8.7,cat:9.9,cruiser:2,my:4,yacht:6.5,mega:8.1},vt={cat:[[1.4,-2]],my:[[1.7,-3.6],[2.7,-1.5]],yacht:[[2.4,-5.6],[3.4,-3.6],[1.9,5]],mega:[[2.8,-9],[4,-7],[5,-4.6],[2.6,7]]},Bt={yacht:5.5,mega:5},Pt=!1,Mt=!1,Ut=0;return{overlays:[K],kinds:l,list:st,line:te,tenders:Kt,update(O,ct,N,it,Y,Q){let pt=1+Math.max(0,ct.pace-1)*.3,nt=Math.atan2(-it.x,-it.y),It=ct.wx==="storm"?1:ct.wx==="bura"?.7:ct.wx==="jugo"?.35:0;w=ct.sx,g=ct.sz,m=ct.shadow,et=0;for(let v in l)l[v].n=0;let W=!Pt||ct.snap;if(Pt=!0,!Mt){Mt=!0;for(let v of P)E(v,v.id,v.s);for(let v of F)E(v,v.id,v.s);for(let v of st)E(v,v.id,v.s,!0);for(let v of gt)E(v,v.id,1,!0);for(let v of qt)E(v,"fisher",.92,!0);for(let v of Kt)E(v,"rib",1,!0),v.mate=v.b,v.b.tq=v;E(te,"pax",1,!0),te.main=!0}O>0&&!W&&x_(y,T,Math.min(O,.1)*pt);for(let v of T)v.live=!1;let dt=Math.min(P.length,Math.round(ct.moored*P.length));for(let v=0;v<dt;v++){let ft=P[v];ct.clear&&Math.hypot(ft.x-ct.clear.x,ft.z-ct.clear.z)<15||(ft.live=!0,ft.V=0,b(ft.id,ft.x,ft.z,ft.ry+Math.sin(N*.5+ft.o*20)*.025,ft.s,Math.sin(N*1.1+ft.o*30)*(.012+It*.05)+C(ft,O,N)))}if(ct.small)for(let v of F)v.live=!0,v.V=0,b(v.id,v.x,v.z,v.ry+Math.sin(N*.6+v.o)*.05,v.s,Math.sin(N*1.4+v.o)*.03+C(v,O,N)*1.5);let z=0;for(let v of st)v.go&&z++;Ut-=O*pt;for(let v of st){let ft=v.o<ct.anchor;if(ft!==v.want&&(v.want=ft,v.wait=a()*9),W&&(v.d=ft?v.r.len:0),(v.wait-=O*pt)>0&&!W&&v.d<=0)continue;let yt=v.want?v.r.len-v.d:v.d,wt=v.wait<=0&&(v.want?yt>.05:v.d>0)&&!(!v.want&&v.tq&&v.tq.d>.02);if(wt&&!v.go?z<4&&Ut<=0&&!(v.want&&v.d<1&&st.some(hn=>hn!==v&&hn.d>.01&&Math.hypot(hn.X-v.r.x[0],hn.Z-v.r.z[0])<42))?(v.go=!0,z++,Ut=7):wt=!1:wt||(v.go=!1),!wt&&v.want&&v.d<=0||v.d<=0&&!v.want)continue;let Dt=wt?Math.min(Bt[v.id]||7,.5+.24*Math.min(yt+(v.want?0:60),v.want?1e9:v.r.len-v.d+3)):0;v.v+=(Dt-v.v)*Math.min(1,O*.8);let xt=wt?v.v*v.br:0;wt&&(v.d=ei(v.d+(v.want?1:-1)*xt*pt*O,0,v.r.len));let Rt=R(v,v.r,v.d,v.want?1:-1),Zt=Rt.x,re=Rt.z,me=Rt.d,Re=v.want&&yt<4,Ne=nt+Math.sin(N*.11+v.ph)*.3+Math.sin(N*.27+v.ph*2)*.08;v.ry=W&&Re?Ne:Bc(v.ry,Re||!wt?Ne:me,Math.min(1,O*(Re?.35:1.4))),L(v,Zt,re,wt&&!Re?me:v.ry,xt,v.r,v.d,v.want?1:-1,wt?Math.max(v.v,.6):0),v.live=v.d>14,v.base=v.want?0:9.5;let Oe=Zt,wn=re,Di=b(v.id,Oe,wn,v.ry,v.s,wt?0:C(v,O,N)*(Bt[v.id]?.3:1),Bt[v.id]?.4:1);r.trail("a"+v.ph,Oe,wn,l[v.id].L*v.s,l[v.id].W*.7,O),$(Oe,Di+j[v.id]*v.s,wn);let Zn=vt[v.id];if(Zn)for(let[hn,jt]of Zn)$(Oe+Math.sin(v.ry)*jt*v.s,Di+hn*v.s,wn+Math.cos(v.ry)*jt*v.s)}for(let v of gt){let ft=v.o<ct.tours&&(v.r===H?U:Z)?1:0;if(v.k=W?ft:ei(v.k+(ft?O:-O)*.25),v.k<=.01)continue;v.s+=v.v*v.br*pt*O;let yt=R(v,v.r,v.s),wt=yt.x,Dt=yt.z,xt=yt.d;L(v,wt,Dt,xt,v.v*v.br,v.r,v.s,1,v.v);let Rt=Math.hypot(it.x,it.y)||1,Zt=Math.sin(xt)*it.y-Math.cos(xt)*it.x,re=v.sail?ei(Zt/Rt,-1,1)*.13:0;b(v.id,wt,Dt,xt,v.k,re),v.sail&&b("sails",wt,Dt,xt,v.k,re),r.trail("t"+v.v+v.o,wt,Dt,l[v.id].L,l[v.id].W*(v.sail?.55:.8),O)}for(let v of qt){v.t-=O*pt,v.st===0&&v.t<0&&ct.fish?v.st=1:v.st===1?(v.d=Math.min(v.r.len,v.d+4.2*v.br*pt*O),(v.d>=v.r.len||!ct.fish)&&(v.st=2,v.t=ct.fish?24:0)):v.st===2&&v.t<0?v.st=3:v.st===3&&(v.d-=Math.min(4.2,.8+v.d*.25)*v.br*pt*O,v.d<=.05&&(v.d=0,v.st=0,v.t=18));let ft=v.st===3,yt=R(v,v.r,v.d,ft?-1:1),wt=yt.x,Dt=yt.z,xt=yt.d;L(v,wt,Dt,v.st===1||ft?xt:v.ry,v.st===1||ft?4*v.br:0,v.r,v.d,ft?-1:1,v.st===1?4.2:ft?Math.min(4.2,.8+v.d*.25):0),v.ry=Bc(v.ry,v.st===1?xt:ft?v.d<5?xt+Math.PI:xt:v.st===2?nt:xt,Math.min(1,O*1.1)),b("fisher",wt,Dt,v.ry,.92),r.trail("f"+v.x,wt,Dt,4.6,1.3,O),v.st&&$(wt,2.7,Dt)}for(let v of Kt){for(let me=0;me<4;me++)if(v.w[me]<7){v.w[me]+=O*pt;let Re=v.w[me]/7,Ne=v.k[me]<.5?-1:1,Oe=Math.max(0,Re-.3);Re>0&&Y(qn(v.l.x,v.l.cx,Math.min(1,Re/.3))-v.l.nx*Oe*3.6+v.l.nz*Ne*Oe*9,qn(v.l.z,v.l.cz,Math.min(1,Re/.3))-v.l.nz*Oe*3.6-v.l.nx*Ne*Oe*9,Math.atan2(-v.l.nx+(Oe?v.l.nz*Ne*2.5:0),-v.l.nz-(Oe?v.l.nx*Ne*2.5:0)),me,N,Re<.12?.2:0)}if(!(v.b.want&&v.b.r.len-v.b.d<1)&&v.d<=.01)continue;let yt=v.r.len,wt=ct.wx==="sunny"||ct.wx==="jugo";if((v.t-=O*pt)<0&&(wt||v.d>.01)){let me=v.dir>0?yt-v.d:v.d;if(v.d=ei(v.d+v.dir*Math.min(6.5,.6+me*.45,1+(yt-me)*.7)*v.br*pt*O,0,yt),me<.1){if(v.dir>0)for(let Re=0;Re<4;Re++)v.w[Re]=-.6-Re*.7,v.k[Re]=a();v.dir*=-1,v.t=v.dir<0?7:12+a()*16}}let Dt=v.dir<0&&yt-v.d>1.5?-1:1,xt=R(v,v.r,v.d,Dt),Rt=xt.x,Zt=xt.z,re=xt.d;{let me=v.dir>0?yt-v.d:v.d;L(v,Rt,Zt,re,v.t<0?6*v.br:0,v.r,v.d,v.dir,v.t<0?Math.min(6.5,.6+me*.45,1+(yt-me)*.7):0)}v.ry=Bc(v.ry,re,Math.min(1,O*2.5)),b("rib",Rt,Zt,v.ry),r.trail(v,Rt,Zt,2.6,.8,O),v.d>1&&$(Rt,1.1,Zt)}{let v=te,ft=q.len;if(v.t-=O*pt,W&&(v.id=ct.pax?"pax":"ferry",v.st=ct.ferry||ct.pax?"dock":"gone",v.d=ct.ferry||ct.pax?ft:0,v.t=14,v.ry=ee.d,D=0),v.st==="gone"&&v.t<0){let yt=v.id==="ferry"&&ct.pax?"pax":ct.ferry?"ferry":ct.pax?"pax":null;yt?(v.id=yt,v.st="in",v.d=160,v.L=l[yt].L,v.W=l[yt].W,v.v=0):v.t=3}else v.st==="in"?(v.d=Math.min(ft,v.d+Math.min(v.id==="pax"?13:9,.5+.2*(ft-v.d))*v.br*pt*O),ft-v.d<.15&&(v.d=ft,v.st="dock",v.t=v.id==="pax"?26:16,D=v.id==="pax"?X.length:10,X.forEach((yt,wt)=>{yt.t=wt<D?-wt*.38-.6:99,yt.k=a()}))):v.st==="dock"&&v.t<0?(v.st="out",v.back=!0,v.v=0):v.st==="out"&&(v.v=Math.min(v.back?2.2:v.id==="pax"?13:9,(v.v||0)+O*(v.back?.7:1.6)),v.d-=v.v*v.br*pt*O,v.back&&ft-v.d>15&&(v.back=!1),v.d<160&&(v.st="gone",v.t=ct.pax?5:28));if(v.st!=="gone"&&!ct.stage){let yt=xa(q,v.d),wt=yt.x,Dt=yt.z,xt=v.st==="out"&&!v.back?yt.d+Math.PI:yt.d;L(v,wt,Dt,v.st==="dock"?v.ry:v.st==="out"?yt.d+Math.PI:yt.d,v.st==="dock"?0:v.st==="in"?Math.min(v.id==="pax"?13:9,.5+.2*(ft-v.d))*v.br:v.v*v.br,q,v.d,v.st==="in"?1:-1,v.st==="dock"?0:v.st==="in"?Math.min(v.id==="pax"?13:9,.5+.2*(ft-v.d)):Math.max(v.v,.5)),v.S=0,v.yaw=0,v.ry=W?xt:Bc(v.ry,xt,Math.min(1,O*(v.back?.4:.5))),b(v.id,wt,Dt,v.ry,1,0,.35),r.trail("l"+v.id,wt,Dt,17,v.id==="pax"?4:3.4,O),$(wt,v.id==="pax"?5.1:6.5,Dt),v.st==="dock"&&b("plank",Me.x,Me.z,ee.d,1,0,0)}if(D&&Y&&!ct.stage){let yt=0;for(let wt=0;wt<D;wt++){let Dt=X[wt];if((Dt.t+=O*pt)>13||(yt++,Dt.t<0))continue;let xt=Dt.k<.5?-1:1,Rt=Dt.t/13*24,Zt=Rt<7.5?0:Rt<14?1:2,re=xe[Zt],me=Zt<2?xe[Zt+1]:[1+xt*17,-39.8-(xt>0?6:1.5)-Dt.k*1.5],Re=Zt===0?Rt/7.5:Zt===1?(Rt-7.5)/6.5:(Rt-14)/10,Ne=(Dt.k*7%1-.5)*(Zt?1.1:.7);Y(qn(re[0],me[0],Re)+Ne,qn(re[1],me[1],Re)+Ne*.3,Math.atan2(me[0]-re[0],me[1]-re[1]),wt,N,Zt?0:.42*(1-Math.max(0,Re-.75)*4))}yt||(D=0)}}for(let v in l){let ft=l[v];ft.m.count=ft.n,ft.m.visible=ft.n>0,ft.n&&(ft.m.instanceMatrix.needsUpdate=!0)}S.setDrawRange(0,et),k.opacity=Math.min(1,e.opacity*1.3),K.visible=k.opacity>.02,A.needsUpdate=!0},close:(O,ct)=>T.some(N=>N.live&&Math.hypot(N.X-O,N.Z-ct)<N.L*.55+2.5),audit:()=>{let O=[];for(let ct=0;ct<T.length;ct++)for(let N=ct+1;N<T.length;N++){let it=T[ct],Y=T[N];if(!it.live||!Y.live||it.V<.05&&Y.V<.05||Math.hypot(it.X-Y.X,it.Z-Y.Z)>(it.L+Y.L)/2+1)continue;let Q=h0(it,Y);Q<0&&O.push([it.id,Y.id,+Q.toFixed(2),Math.round(it.X),Math.round(it.Z),it.V<.1||Y.V<.1?"still":"moving",ct+":"+N])}return O},stuck:()=>y.filter(O=>O.live&&O.stuck>4).length,debug:()=>({li:et,op:k.opacity,mix:[...P,...st].reduce((O,ct)=>(O[ct.id]=(O[ct.id]||0)+1,O),{}),tris:Object.fromEntries(Object.entries(l).map(([O,ct])=>[O,ct.m.geometry.attributes.position.count/3])),berth:P.length,pas:F.length,anchored:st.length,tenders:Kt.length,lands:he.length,far:st.filter(O=>Bt[O.id]).map(O=>[O.id,+O.s.toFixed(2),Math.round(Math.hypot(O.x,O.z+20))*2]),okA:U,okB:Z,fish:qt.length,main:$u(q),dock:ee,line:te.st+te.id})}}var y_=(n,t)=>[-(n-700)/2,-(t-150)/2],Ks=rn.street,Gc=[0];for(let n=1;n<Ks.length;n++)Gc.push(Gc[n-1]+Math.hypot(Ks[n][0]-Ks[n-1][0],Ks[n][1]-Ks[n-1][1]));var yr=Gc[Gc.length-1],Js={x:0,z:0,tx:0,tz:0};function Ci(n,t){let e=Math.max(0,Math.min(.9999,n))*(Ks.length-1),i=e|0,s=e-i,r=Ks[i],o=Ks[i+1],a=Math.hypot(o[0]-r[0],o[1]-r[1])||1;Js.tx=(o[0]-r[0])/a,Js.tz=(o[1]-r[1])/a;let l=Js.tx>0?-1:1;return Js.x=r[0]+(o[0]-r[0])*s+Js.tz*t*l,Js.z=r[1]+(o[1]-r[1])*s-Js.tx*t*l,Js}var Zu=40,va=.66,v_=[15780004,14857356,13209446,16176824,10250308,7292720];function f0(n,t,e,i,s,r,o){var It;let a=Dn(314),l=(W,dt,z=!0)=>{let v=new ci(W.geo(),t,dt);return v.castShadow=z,v.frustumCulled=!1,v.matrixAutoUpdate=!1,v.count=0,v.instanceColor=new Gn(new Float32Array(dt*3).fill(1),3),v.instanceMatrix.setUsage(Sn),n.add(v),v},c=(W,dt,z,v,ft,yt,wt=1,Dt=wt)=>{let xt=W.instanceMatrix.array,Rt=dt*16,Zt=Math.cos(yt),re=Math.sin(yt);xt[Rt]=Zt*wt,xt[Rt+1]=0,xt[Rt+2]=-re*wt,xt[Rt+3]=0,xt[Rt+4]=0,xt[Rt+5]=Dt,xt[Rt+6]=0,xt[Rt+7]=0,xt[Rt+8]=re*wt,xt[Rt+9]=0,xt[Rt+10]=Zt*wt,xt[Rt+11]=0,xt[Rt+12]=z,xt[Rt+13]=v,xt[Rt+14]=ft,xt[Rt+15]=1},h=kp(n,r),d=r?70:210,u=[],p=Array.from({length:48},()=>pa(a));for(let W=0;W<d;W++)u.push({o:.03+Math.pow(a(),.8)*.94,R:.95+a()*1.75,v:(.42+a()*.36)/yr*(a()<.5?-1:1),ph:a()*9,s:.93+a()*.13,stop:0,act:0,l:pa(a)});let x=new De,w=new Os(.25,.035,5,12).rotateY(Math.PI/2);x.add(w,_e(0,.28,-.38),3159098),x.add(w,_e(0,.28,.38),3159098),x.box(.05,.06,.62,0,.5,0,Tt,16777215),x.box(.05,.42,.05,0,.3,-.12,Tt,16777215),x.box(.05,.42,.05,0,.42,.34,Tt,16777215),x.box(.42,.05,.05,0,.82,.34,Tt,3159098),x.box(.14,.05,.24,0,.72,-.14,Tt,3159098);let g=l(x,Zu),m=[3112872,14840411,15774796,5940620].map(W=>new Ht(W));for(let W=0;W<Zu;W++)g.setColorAt(W,m[W%4]);let b=new De;b.add(new pn(.46,.46,.06,10).translate(0,.68,0),Tt,16447212),b.box(.08,.68,.08,0,0,0,Tt,5982778);for(let W of[-1,1])b.box(.34,.06,.34,W*.72,.4,0,Tt,11107671),b.box(.06,.5,.34,W*.88,.4,0,Tt,11107671),b.box(.28,.4,.28,W*.72,0,0,Tt,9134659);let T=new De;T.box(.06,2.1,.06,0,0,0,Tt,9134659);for(let dt=0;dt<8;dt++){let z=dt/8*6.283,v=(dt+1)/8*6.283,ft=dt%2?16777215:15915460;T.tri(G(Math.cos(v)*1.12,1.9,Math.sin(v)*1.12),G(Math.cos(z)*1.12,1.9,Math.sin(z)*1.12),G(0,2.4,0),Tt,ft),T.tri(G(Math.cos(z)*1.12,1.9,Math.sin(z)*1.12),G(Math.cos(v)*1.12,1.9,Math.sin(v)*1.12),G(0,2.38,0),Tt,ft,2,.7)}let y=l(b,12),M=l(T,40),E=(()=>{let W=new De;return W.box(.62,.05,1.5,0,0,0,Tt,16777215),l(W,28,!1)})(),L=ri.konoba,_=_e(L.x,L.y,L.z,L.ry,We),R=[],C=[];for(let W=0;W<12;W++){let dt=(It=[2,1,3,0,4,5][W/2|0])!=null?It:0,z=G(-3.6+dt*1.45,0,L.d/2+.95+W%2*1.35).applyMatrix4(_);R.push(z),c(y,W,z.x,z.y,z.z,L.ry,We);for(let v of[-1,1])C.push({x:z.x+Math.cos(L.ry)*.72*v*We,y:z.y+.02,z:z.z-Math.sin(L.ry)*.72*v*We,ry:L.ry-v*Math.PI/2})}y.instanceMatrix.needsUpdate=!0;let P=[14840411,15774796,3906483,16777215,5940620].map(W=>new Ht(W)),F=[];for(let W=0;W<28;W++){let dt=a(),z=512+dt*50-4-a()*11,v=66+dt*92,[ft,yt]=y_(z,v);F.push({x:ft,z:yt,y:Math.max(.12,Le(ft,yt)),ry:-1.1+a()*.5}),c(E,W,ft,F[W].y+.03,yt,F[W].ry,va),E.setColorAt(W,P[a()*5|0])}E.instanceMatrix.needsUpdate=!0;for(let W=0;W<40;W++)M.setColorAt(W,W<12?new Ht(16774886):P[a()*5|0]);let H=ri.bikes,B=[],U={};{let W=0,dt=1e9;for(let Zt=0;Zt<=400;Zt++){let re=Ci(Zt/400,0),me=Math.hypot(re.x-H.x,re.z-H.z);me<dt&&(dt=me,W=Zt/400)}let z=Zt=>{let re=2.5;for(;re>1.1;re-=.1){let me=Ci(Zt,re+.45);if(Le(me.x,me.z)>.2)break}return re},v=2.5;for(let Zt=0;Zt<16;Zt++)v=Math.min(v,z(W+(Zt-7.5)*.5/yr));let ft=Ci(W,0),yt={x:ft.x,z:ft.z},wt=Ci(W,1),Dt=Math.atan2(wt.x-yt.x,wt.z-yt.z);Object.assign(U,{ry:Dt,off:v,bo:W});for(let Zt=0;Zt<16;Zt++){let re=Ci(W+(Zt-7.5)*.5/yr,v);B.push({x:re.x,y:si(re.x,re.z)+.02,z:re.z,ry:Dt+.12})}let xt=Ci(W-1.4/yr,v-1.5);U.desk={x:xt.x,y:si(xt.x,xt.z)+.02,z:xt.z};let Rt=Ci(W+1.2/yr,v-1.2);U.home={x:Rt.x,y:si(Rt.x,Rt.z)+.02,z:Rt.z}}let q=((W,dt,z,v)=>{let ft=new _s;ft.setAttribute("position",new He(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,1]),3)),ft.setIndex([0,2,1,0,3,2]);let yt=new Gn(new Float32Array(W*4),4),wt=new Gn(new Float32Array(W*4),4);yt.setUsage(Sn),wt.setUsage(Sn),ft.setAttribute("a",yt),ft.setAttribute("b",wt),ft.instanceCount=0;let Dt=new Ge(ft,new cn({uniforms:z,transparent:!0,depthWrite:!1,blending:v,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-40,vertexShader:"attribute vec4 a,b; varying vec2 u; varying float o; varying vec2 w; void main(){ u=position.xz; o=b.z; float c=cos(a.w),s=sin(a.w); vec2 q=position.xz*b.xy; vec3 p=vec3(a.x+q.x*c+q.y*s,a.y,a.z-q.x*s+q.y*c); w=p.xz; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:dt}));return Dt.frustumCulled=!1,n.add(Dt),{m:Dt,a:yt.array,b:wt.array,n:0,put(xt,Rt,Zt,re,me,Re,Ne){if(this.n>=W)return;let Oe=this.n++*4;this.a[Oe]=xt,this.a[Oe+1]=Rt,this.a[Oe+2]=Zt,this.a[Oe+3]=re,this.b[Oe]=me,this.b[Oe+1]=Re,this.b[Oe+2]=Ne},done(){ft.instanceCount=this.n,yt.needsUpdate=wt.needsUpdate=!0,this.n=0}}})(130,"varying vec2 u; varying float o; varying vec2 w; void main(){ float d=dot(u,u); gl_FragColor=vec4(0.,.012,.03,o*(1.-smoothstep(.15,1.,d))); }",{},Xs);q.m.renderOrder=2;let st=new Map,tt=[],lt=(W,dt,z,v,ft,yt)=>{let wt=st.get(W);wt||st.set(W,wt={x:dt,z,s:0,d:0});let Dt=Math.hypot(dt-wt.x,z-wt.z),xt=yt>0&&Dt<3?Math.min(30,Dt/yt):0;wt.s+=(xt-wt.s)*Math.min(1,yt*3),xt>.25&&(wt.d=Math.atan2(dt-wt.x,z-wt.z)),wt.x=dt,wt.z=z,wt.s>.3&&(o.hull(dt,z,wt.d,ft*.62,v*.5,wt.s,yt),wt.s>3&&tt.length<24&&tt.push([dt,z,Math.min(1,wt.s/9)*Math.min(1.6,v/7)]))},at=Float32Array.from({length:121},(W,dt)=>{let z=2.7;for(;z>.5;z-=.12){let v=Ci(dt/120,z+.35);if(Le(v.x,v.z)>.16)break}return z}),At=(W,dt)=>Math.min(dt,at[Math.round(Math.max(0,Math.min(1,W))*120)]),Ct=performance.now(),bt=u0(n,t,e,i,s,{shade:q,trail:lt,movers:tt},r);bt.ms=Math.round(performance.now()-Ct);let Ft={t:-1,c:-1},Nt=Array.from({length:241},(W,dt)=>{let z=Ci(dt/240,1.2);return si(z.x,z.z)+.03}),rt=W=>{let dt=Math.max(0,Math.min(239.99,W*240)),z=dt|0;return Nt[z]+(Nt[z+1]-Nt[z])*(dt-z)},ot=(W,dt,z,v,ft,yt)=>h.put("g"+v,W,Math.max(si(W,dt),0)+.02+yt,dt,z,Fe.walk,ft*6.4+v*1.7,1,p[v*7%48]),Et=(W,dt,z)=>{let v=G(dt,0,z).applyMatrix4(W);return{x:v.x,y:Math.max(v.y,si(v.x,v.z))+.02,z:v.z}},Wt=L.d/2,Lt=Et(_,.3,Wt+.15),Xt=Et(_,-4.4,Wt+1.5),Ee=-L.w/2-1,fe=Et(_,Ee,Wt+.5),kt=Et(_,Ee,Wt-.35),Ot=[-1.35,-.45,.45,1.35].map(W=>Et(_,Ee+W,Wt+.5)),gt=new De;{let W=_e(0,0,0,0,1);gt.box(4,.72,.72,0,0,0,W,10129280),gt.box(4.14,.08,.84,0,.72,0,W,14209218);for(let dt=0;dt<4;dt++){let z=-1.35+dt*.9;gt.box(.74,.03,.62,z,.8,0,W,2827810),gt.box(.62,.02,.5,z,.815,0,W,14835754);for(let v=-2;v<3;v++)gt.box(.018,.03,.62,z+v*.13,.83,0,W,4867136)}gt.box(.07,1.6,.07,-1.95,.8,-.3,W,7035464),gt.box(.07,1.6,.07,1.95,.8,-.3,W,7035464),gt.box(4.4,.05,1.3,0,2.4,0,W,11883823)}let qt=gt.mesh(t);qt.matrix.copy(_e(fe.x,fe.y,fe.z,L.ry,We)),qt.matrixWorldNeedsUpdate=!0,n.add(qt);let he=new De;he.add(new fn(.2,8,5).scale(1.35,.28,.5),Tt,16777215),he.add(new ks(.1,.18,4).rotateZ(1.57).scale(1,1,.3),_e(.32,0,0),16777215);let Kt=l(he,4,!1),te=[new Ht(12109004),new Ht(13208140),new Ht(3811872)],ee=new De;ee.add(new pn(.17,.12,.03,9),Tt,16777215),ee.add(new fn(.09,7,4).scale(1.2,.5,.8),_e(0,.03,0),14848074);let X=l(ee,24,!1),Me=26,xe=new Ae,D=new He(new Float32Array(Me*3),3);D.setUsage(Sn),xe.setAttribute("position",D);let f=new zi(xe,new vi({map:e.map,color:15131356,size:1.15,transparent:!0,opacity:.17,depthWrite:!1}));f.frustumCulled=!1,f.renderOrder=4,n.add(f);let S=U.desk,A=[2,4,6,8,10,12],k=A.map(W=>({x:B[W].x,y:B[W].y,z:B[W].z})),K=ri.workshop,et=_e(K.x,K.y,K.z,K.ry,We),$=Et(et,1.4,K.d/2+1.1),j=Et(et,1.4,K.d/2+.55),vt=ri.bakery,Bt=_e(vt.x,vt.y,vt.z,vt.ry,We),Pt=Et(Bt,.9,vt.d/2+.7);{let W=new De,dt=_e($.x,$.y,$.z,K.ry,We);W.box(1.7,.08,.7,0,.78,0,dt,11107671);for(let ft of[-.75,.75])W.box(.08,.78,.6,ft,0,0,dt,8215356);W.box(1.1,.07,.24,.1,.86,0,dt,14267523),W.box(.12,.12,.2,-.6,.86,.1,dt,3899041);let z=_e(Pt.x,Pt.y,Pt.z,vt.ry,We);for(let[ft,yt,wt]of[[-1.1,.2,14840411],[-.6,.25,9418099],[-1.1,.75,15774796],[-.6,.8,15261900]])W.box(.46,.3,.42,ft,0,yt,z,11107671),W.box(.4,.1,.36,ft,.28,yt,z,wt);let v=_e(S.x,S.y,S.z,U.ry,We);W.box(1.1,.8,.5,0,0,-.55,v,3899041),W.box(1.2,.06,.6,0,.8,-.55,v,16184040);for(let ft of[-.3,.05,.4])W.add(new fn(.14,7,5).scale(1,.8,1.2),new pe().multiplyMatrices(v,_e(ft,.92,-.55)),[14840411,16184040,15774796][Math.round(ft*3+1)]||16184040);n.add(W.mesh(t))}let Mt=(W,dt)=>Math.atan2(dt.x-W.x,dt.z-W.z),Ut=L.ry,O={waiter:{spots:[3,1,0,2,4,5].map((W,dt)=>{let z=W*2+(dt&1),v=R[z];return{x:v.x+Math.sin(L.ry)*.56,y:v.y,z:v.z+Math.cos(L.ry)*.56,t:z}}),via:Lt,home:Xt,ry:L.ry,y:Lt.y},cook:{spots:Ot,via:kt,home:kt,ry:L.ry+Math.PI,y:kt.y},bikes:{spots:k,via:S,home:U.home,ry:U.ry,y:S.y},shop:{spots:[],home:Pt,ry:vt.ry,y:Pt.y}},ct={waiter:fi({top:16513781,low:2106924,hair:1,skin:2,apron:1}),waiter2:fi({g:1,top:16513781,low:2106924,hair:0,skin:1,apron:1}),cook:fi({top:16513781,low:3752522,hair:5,skin:1,apron:1,sleeves:1}),mech:fi({g:1,top:15774796,low:3820643,hair:3,skin:1,bare:1}),smith:fi({top:5994128,low:3817286,hair:4,skin:2}),clerk:fi({g:1,top:8232042,low:14273714,hair:1,skin:0,apron:1}),old:fi({top:9080726,low:4932152,hair:5,skin:2,hat:1})},N=(W,dt,z,v,ft,yt)=>{let wt=z*yt+v*3.7,Dt=Math.floor(wt),xt=wt-Dt,Rt=R[(Dt*5+v*3)%Math.max(1,ft)|0],Zt=Lt,re=Rt.x+Math.cos(L.ry)*.3,me=Rt.z-Math.sin(L.ry)*.3+.42,Re=xt<.34?xt/.34:xt<.56?1:xt<.9?1-(xt-.56)/.34:0,Ne=Re>0&&Re<1,Oe=Zt.x+(re-Zt.x)*Re,wn=Zt.z+(me-Zt.z)*Re;h.put(W,Oe,Zt.y+(Rt.y-Zt.y)*Re,wn,Ne?Math.atan2(re-Zt.x,me-Zt.z)+(xt>.5?Math.PI:0):Re?Mt({x:re,z:me},Rt):L.ry,Ne||xt<.4?Ne?Fe.walk:0:Re?Fe.note:0,z*7,Ne?1:0,dt,xt<.36&&Dt%3?1:0)},it=Array.from({length:24},()=>pa(a)),Y=Array.from({length:28},()=>{let W=pa(a);return W.top=W.low,W.bare=1,W.bits=0,W.g||(W.top=new Ht(v_[W.skin])),W}),Q={x:0,y:0,z:0,ry:0,o:.42,st:0,act:0},pt=[{x:3.72,z:-35.15},{x:4.78,z:-35}].map(W=>({...W,y:si(W.x,W.z)+.02})),nt=new Ge(new cr(.34,.43,28).rotateX(-Math.PI/2),new ns({color:16760418,transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));return nt.visible=!1,nt.renderOrder=3,n.add(nt),{boats:bt,P:h,PLACES:O,me:Q,pier:pt,stage:{a:pt[0],b:pt[1]},overlays:[q.m,f,nt,...bt.overlays],update(W,dt,z,v,ft,yt,wt){h.begin(yt);let Dt=dt.me||{},xt=Dt.shift,Rt=Dt.job,Zt=Dt.on,re=Dt.g?Vu[Dt.g]:null,me=re&&Rt?Dt.cl===Rt+Dt.g?Dt.lk:(Dt.cl=Rt+Dt.g,Dt.lk=Fp[Rt](re)):re;if(dt.stage)for(let[jt,_t]of[[0,"f"],[1,"m"]]){let zt=pt[jt],oe=dt.stage===_t;h.put("me"+_t,zt.x,zt.y,zt.z,.1,oe?Fe.wave:0,z*4+jt*2,0,Vu[_t]),oe&&(nt.visible=!0,nt.position.set(zt.x,zt.y+.02,zt.z))}if(re&&!dt.stage){if(xt){Q.x=xt.x,Q.z=xt.z,Q.y=O[Rt].y;let _t=xt.queue.length?xt.spots[xt.queue[0]]:null,zt=xt.acting>0;Q.ry=zt&&_t?Rt==="waiter"?L.ry+Math.PI:Mt(Q,_t.p):xt.moving?xt.dir:Rt==="cook"?O.cook.ry+Math.PI:O[Rt].ry,Q.act=zt?Rt==="cook"?Fe.grill:Rt==="bikes"&&xt.step(_t)&&xt.step(_t).k==="check"?Fe.pump:Fe.note:xt.moving?Fe.walk:Rt==="cook"?Fe.grill:0,h.put("me",Q.x,Q.y,Q.z,Q.ry,Q.act,z*(xt.moving?9.5:5),xt.moving?1:.4,me,Rt==="waiter"&&xt.carry?1:0)}else if(Zt){let _t=O[Rt].home;if(Rt==="waiter"?N("me",me,z,0,dt.tables,.13):h.put("me",Q.x=_t.x,Q.y=O[Rt].y,Q.z=_t.z,Rt==="cook"?L.ry:O[Rt].ry,Rt==="cook"?Fe.grill:Rt==="bikes"?Fe.pump:Fe.note,z*5,1,me),Rt==="waiter"){let zt=h.count-1;Q.x=h.pos[zt*3],Q.y=h.pos[zt*3+1]-.5,Q.z=h.pos[zt*3+2]}}else if(!Dt.home)if((Q.st-=W)<0&&(Q.sit=!Q.sit&&dt.wx==="sunny",Q.st=Q.sit?14:18,Q.v=(Math.random()<.5?-1:1)*.55/yr),Q.sit)Q.x=5,Q.z=-34.25,Q.y=.5,h.put("me",Q.x,Q.y,Q.z,.05,Fe.edge,z*5,0,re);else{Q.o=Math.max(.3,Math.min(.62,Q.o+Q.v*W)),(Q.o<=.3||Q.o>=.62)&&(Q.v*=-1);let _t=Ci(Q.o,1.5),zt=Math.sign(Q.v||1);Q.x=_t.x,Q.z=_t.z,Q.y=rt(Q.o),h.put("me",Q.x,Q.y,Q.z,Math.atan2(_t.tx*zt,_t.tz*zt),Fe.walk,z*6,1,re)}let jt=!Dt.home;nt.visible=jt,jt&&(nt.position.set(Q.x,Q.y+(Q.sit&&!Zt&&!xt?.03:.015),Q.z),nt.scale.setScalar(1+.05*Math.sin(z*4)))}else dt.stage||(nt.visible=!1);if(dt.open){let jt=dt.tables>6?2:1;Rt==="waiter"&&(xt||Zt)||N("waiter",ct.waiter,z,1,dt.tables,.12),jt>1&&(!xt||Rt!=="waiter")&&N("waiter2",ct.waiter2,z,2,dt.tables,.11),Rt==="cook"&&(xt||Zt)||h.put("cook",kt.x,kt.y,kt.z,L.ry,Fe.grill,z*5,0,ct.cook)}dt.bikesOpen&&!(Rt==="bikes"&&(xt||Zt))&&h.put("mech",B[14].x-Math.sin(U.ry)*.72,B[14].y,B[14].z-Math.cos(U.ry)*.72,U.ry,Math.sin(z*.2)>-.2?Fe.pump:0,z*4.4,0,ct.mech),dt.smith&&h.put("smith",j.x,j.y,j.z,K.ry,Fe.hammer,z*4.2,0,ct.smith),dt.shop&&!(Rt==="shop"&&Zt)&&h.put("clerk",Pt.x,Pt.y,Pt.z,vt.ry,Math.sin(z*.3)>.3?Fe.note:0,z*4,0,ct.clerk),dt.oldman&&h.put("old",-11.5,si(-11.5,-36.4)+.02,-36.4,.5,0,z*3,0,ct.old);let Re=Math.max(1,dt.tables*2),Ne=0;if(xt&&Rt==="waiter")for(let jt of xt.spots){let _t=xt.step(jt);if(!_t)continue;let zt=_t.k==="eating"||_t.k==="bill";for(let oe of[0,1]){let Qe=C[jt.p.t*2+oe];if(h.put("s"+(jt.p.t*2+oe),Qe.x,Qe.y,Qe.z,Qe.ry,zt?Fe.eat:Fe.sit,z*4+oe*3+jt.i,0,it[(jt.i*2+oe+xt.served)%24]),zt){let gn=R[jt.p.t];c(X,Ne++,gn.x+(Qe.x-gn.x)*.42,gn.y+.75*We,gn.z+(Qe.z-gn.z)*.42,0,We)}}}else for(let jt=0;jt<dt.diners&&jt<Re;jt++){let _t=jt*5%Re,zt=C[_t],oe=Math.sin(z*.12+_t*2.1)>-.35;if(h.put("s"+_t,zt.x,zt.y,zt.z,zt.ry,oe?Fe.eat:Fe.sit,z*4+_t*1.9,0,it[_t]),oe&&Ne<24){let Qe=R[_t>>1];c(X,Ne++,Qe.x+(zt.x-Qe.x)*.42,Qe.y+.75*We,Qe.z+(zt.z-Qe.z)*.42,0,We)}}X.count=Ne,X.visible=Ne>0,Ne&&(X.instanceMatrix.needsUpdate=!0);{let jt=0;if(dt.open)for(let _t=0;_t<4;_t++){let zt=-1,oe=0;if(xt&&Rt==="cook"){let gn=xt.step(xt.spots[_t]);gn&&(zt=gn.k==="raw"?0:gn.k==="grill"?xt.spots[_t].t>xt.spots[_t].T*.6?1:0:xt.spots[_t].t>xt.spots[_t].T*.75?2:1,gn.k==="raw"&&(oe=1))}else zt=Math.floor(z*.2+_t*.7)%3?1:0;if(zt<0)continue;let Qe=Ot[_t];c(Kt,jt,Qe.x+Math.sin(L.ry)*oe*.42,Qe.y+.9*We,Qe.z+Math.cos(L.ry)*oe*.42,L.ry+.3,We*1.15),Kt.setColorAt(jt++,te[zt])}if(Kt.count=jt,Kt.visible=jt>0,jt&&(Kt.instanceMatrix.needsUpdate=!0,Kt.instanceColor.needsUpdate=!0),f.visible=!!dt.open,dt.open){for(let _t=0;_t<Me;_t++){let zt=(z*.16+_t/Me)%1,oe=Ot[_t&3];D.setXYZ(_t,oe.x+Math.sin(_t*7.1+z*.6)*.18*(1+zt*3)+v.x*zt*zt*2.4,oe.y+.7+zt*4.2,oe.z+Math.cos(_t*5.3+z*.5)*.18*(1+zt*3)+v.y*zt*zt*2.4)}D.needsUpdate=!0}}let Oe=0,wn=Math.min(10,dt.riders);for(let jt=0;jt<wn;jt++){let _t=jt%2?1:-1,zt=((z*2.1/yr+jt*.137)*_t%1+1)%1,oe=Ci(zt,jt%2?.5:-.5),Qe=rt(zt),gn=Math.atan2(oe.tx*_t,oe.tz*_t);c(g,Oe++,oe.x,Qe,oe.z,gn,va),h.put("r"+jt,oe.x-Math.sin(gn)*.06,Qe+.03,oe.z-Math.cos(gn)*.06,gn,Fe.ride,z*7+jt,1,p[jt])}if(xt&&Rt==="bikes"){for(let jt of xt.spots){let _t=xt.step(jt),zt=B[A[jt.i]];(!_t||_t.k!=="out")&&c(g,Oe++,zt.x,zt.y,zt.z,zt.ry,va),_t&&_t.k!=="out"&&h.put("s"+jt.i,zt.x-Math.sin(U.ry)*.8,zt.y,zt.z-Math.cos(U.ry)*.8,U.ry,0,z*4+jt.i,0,it[(jt.i+xt.served*3)%24])}for(let jt=0;jt<16;jt++){if(A.includes(jt))continue;let _t=B[jt];c(g,Oe++,_t.x,_t.y,_t.z,_t.ry,va)}}else{let jt=Math.min(B.length,dt.parked);for(let _t=0;_t<jt&&Oe<Zu;_t++){let zt=B[_t];c(g,Oe++,zt.x,zt.y,zt.z,zt.ry,va)}}g.count=Oe,g.instanceMatrix.needsUpdate=!0;let Di=Math.min(d,Math.round(dt.crowd*d));for(let jt=0;jt<Di;jt++){let _t=u[jt];_t.stop>0?_t.stop-=W:(_t.o+=_t.v*W,Math.random()<W*.03&&(_t.stop=2+Math.random()*5,_t.act=Math.random()<.35?Fe.photo:0)),_t.o>.98?_t.v=-Math.abs(_t.v):_t.o<.02&&(_t.v=Math.abs(_t.v));let zt=Ci(_t.o,_t.q=_t.q===void 0?At(_t.o,_t.R):_t.q+(At(_t.o,_t.R)-_t.q)*Math.min(1,W*2)),oe=_t.stop>0,Qe=Math.sign(_t.v),gn=oe?_t.ph:Math.atan2(zt.tx*Qe,zt.tz*Qe);h.put("w"+jt,zt.x,rt(_t.o),zt.z,gn,oe?_t.act:Fe.walk,z*6.6+_t.ph*5,1,_t.l,0,_t.s)}{let jt=Math.round(dt.beach*28);for(let _t=0;_t<jt;_t++){let zt=F[_t];if(_t%4===3)continue;let oe=_t%5===1;h.put("b"+_t,zt.x-Math.sin(zt.ry)*(oe?0:.02),zt.y+(oe?0:.03),zt.z-Math.cos(zt.ry)*(oe?0:.02),zt.ry,oe?Fe.edge:Fe.lie,z*3+_t,0,Y[_t])}}dt.clear=xt&&Rt==="bikes"?U.home:null,bt.update(W,dt,z,v,ot,ft),wt.update(W,dt,z,v,h,p,q),q.done(),h.end(),tt.length=0;let Zn=Math.round(dt.beach*28),hn=!(xt&&Rt==="waiter");if(M.visible=hn,Ft.t!==dt.tables||Ft.c!==Zn){Ft={t:dt.tables,c:Zn},y.count=dt.tables,E.count=Zn;let jt=0;for(let _t=0;_t<dt.tables;_t+=2){let zt=R[_t],oe=R[_t+1];c(M,jt,(zt.x+oe.x)/2,zt.y,(zt.z+oe.z)/2,L.ry,1.02*We),jt++}for(let _t=0;_t<Zn;_t++){let zt=F[_t];_t%3!==2&&(c(M,jt,zt.x+.5,zt.y-.05,zt.z+.2,zt.ry,.78,.6),jt++)}M.count=jt,M.instanceMatrix.needsUpdate=!0}}}}var Ke=n=>new Ht(n),fo={sunny:{wave:.24,speed:1,foam:.05,sway:.5,rain:0,vel:[0,-30,-4],cover:0,cloud:.3,fog:5e-4,sun:1,top:Ke(4955100),hor:Ke(12772082),sh:Ke(3587508),dp:Ke(737401),dir:[-.7,-.7]},jugo:{wave:.85,speed:1.35,foam:.35,sway:1.7,rain:.1,vel:[14,-30,14],cover:.72,cloud:.85,fog:.00125,sun:.5,top:Ke(7637146),hor:Ke(10727866),sh:Ke(3907223),dp:Ke(1326940),dir:[.7,.7]},bura:{wave:1.35,speed:1.9,foam:.95,sway:3.6,rain:.16,vel:[46,-9,-46],cover:.42,cloud:.55,fog:.00115,sun:.86,top:Ke(6258588),hor:Ke(10335430),sh:Ke(3116955),dp:Ke(865104),dir:[.7,-.7]},storm:{wave:2.15,speed:2.3,foam:1.25,sway:5.4,rain:.42,vel:[-8,-46,-34],cover:.94,cloud:1,fog:.0026,sun:.24,top:Ke(2767436),hor:Ke(4873581),sh:Ke(2318443),dp:Ke(665142),dir:[-.25,-1]}},vr=[[4.6,10139876,.5,5665960,2897480,.95,1254986,3100020,.22,1.25],[6.2,16760720,.85,12892368,7891556,.95,6197188,16172964,.62,.55],[7.6,16768168,1.22,11129582,7232839,.62,4954072,14214888,.95,.03],[12,16773332,1.4,12375786,9075292,.62,4955100,12772082,1,0],[16,16771005,1.34,10933490,7890512,.6,5085654,13361900,1,0],[18.6,16763790,1.45,15254698,8414542,.8,6000582,16240540,.9,.3],[20,16754533,1.25,14465200,9071192,1.05,6258872,16758916,.75,.8],[21.2,13215388,.55,9410756,5787224,1.15,3428748,13802130,.45,1.1],[22.6,10139876,.5,5665960,2897480,.95,1254986,3100020,.22,1.3]].map(n=>({h:n[0],sc:Ke(n[1]),si:n[2],hs:Ke(n[3]),hg:Ke(n[4]),hi:n[5],top:Ke(n[6]),hor:Ke(n[7]),lum:n[8],lamp:n[9]})),d0={high:{pr:2,sh:2048,every:1,seg:2.2,dens:1,post:1,mir:1},medium:{pr:1.5,sh:1024,every:2,seg:2.8,dens:.62},low:{pr:1,sh:0,every:9,seg:3.6,dens:.3}},po=aa.lerp,mn=new V;function p0(){let n=matchMedia("(pointer:coarse)").matches,t=navigator.deviceMemory||6,e=navigator.hardwareConcurrency||4;return t<=3||e<=3?"low":n&&(t<6||e<8)?"medium":"high"}async function m0(n,t,e,i){let s=await Mp(e,t==="low",i);Qp();let r=d0[t]||d0.high,o=1,a=new Rc({antialias:t==="medium",powerPreference:"high-performance",stencil:!1});a.toneMapping=Ko,a.toneMappingExposure=1,a.shadowMap.enabled=r.sh>0,a.shadowMap.type=hr,a.shadowMap.autoUpdate=!1,a.info.autoReset=!0,a.sortObjects=!0,n.appendChild(a.domElement);let l=new ts;l.fog=new Do(12377328,.0036);let c=new Pn(42,1,2,3200),h=new Lc(c,a.domElement);Object.assign(h,{enableDamping:!0,dampingFactor:.08,minDistance:14,maxDistance:620,maxPolarAngle:1.47,minPolarAngle:.12,rotateSpeed:.55,zoomSpeed:.8,panSpeed:.9,screenSpacePanning:!1});let d=new $o(16777215,7829367,.8),u=new Yo(16777215,1.4);u.castShadow=r.sh>0,r.sh&&u.shadow.mapSize.set(r.sh,r.sh),Object.assign(u.shadow.camera,{near:20,far:760,left:-50,right:50,top:46,bottom:-46}),u.shadow.bias=-8e-4,u.shadow.normalBias=.18,u.target.position.set(0,0,-8),l.add(d,u,u.target);let p=Pp(t==="low"),x=Ip(t==="low"?420:900),w=e0(l,s),g=wp(s,r.seg),m=Cp(s,t);l.add(p.mesh,...g,m.mesh,x.mesh);let b=i0(l,r.dens),T=r.post?Hp(a):null,y=r.mir?Vp(a):null,M=!!T,E=!!y;y&&(m.U.tM.value=y.rt.texture);let L=Tp(a,s,t);L.ok&&(m.U.tW=L.uniform,m.mesh.material.uniforms.tW=L.uniform,m.U.uWk.value=1.15/L.size[0]);let _=f0(l,w.mats.misc,w.mats.halo,m,w.sea,t==="low",L),R=Bp(l,w.mats.misc,m,L,_,t==="low");{let z=new De,v=Dn(4);for(let[yt,wt,Dt]of[[-1500,900,420],[-700,1500,500],[200,1700,520],[1100,1500,480],[-2e3,200,380]])for(let xt=0;xt<4;xt++){let Rt=new is(1,2);Rt.scale(Dt*(.5+v()*.6),26+v()*52,Dt*.4),z.add(Rt,Tt.clone().setPosition(yt+(v()-.5)*Dt*2.1,-8,wt+(v()-.5)*120),6256483)}let ft=z.mesh(new Qn({vertexColors:!0}),!1,!1);l.add(ft)}u.shadow.intensity=.94;let C={...fo.sunny,top:fo.sunny.top.clone(),hor:fo.sunny.hor.clone(),sh:fo.sunny.sh.clone(),dp:fo.sunny.dp.clone(),vel:new V(0,-30,-4),dir:new Vt(.6,-.6)},P={sc:Ke(0),hs:Ke(0),hg:Ke(0),top:Ke(0),hor:Ke(0),si:1,hi:1,lum:1,lamp:0},F=Ke(16760426),H=Ke(3096652),B=Ke(0),U=new V,Z=0,q=0,st=0,tt=3,lt=0,at=null,At=1,Ct=1,bt=null,Ft=9;function Nt(){At=n.clientWidth||innerWidth,Ct=n.clientHeight||innerHeight,a.setPixelRatio(Math.max(.7,Math.min(devicePixelRatio||1,r.pr)*o)),a.setSize(At,Ct);{let z=a.getDrawingBufferSize(new Vt);M&&T.size(z.x,z.y),y&&y.size(z.x,z.y),m.U.uRes.value.copy(z)}c.aspect=At/Ct,c.fov=At<Ct?56:42,c.updateProjectionMatrix()}let rt=()=>At<Ct?{p:[42,112,104],t:[26,0,-26]}:{p:[30,66,74],t:[10,0,-34]};function ot(z){Xt=!1,kt=null,te(!1);let v=rt();Et(new V(...v.p),new V(...v.t),z?0:1.1)}function Et(z,v,ft){ft?at={p0:c.position.clone(),t0:h.target.clone(),p:z,t:v,k:0,d:ft}:(c.position.copy(z),h.target.copy(v),h.update(),at=null)}let Wt=[[[200,230,260],[40,60,90],[-40,0,-50]],[[70,26,40],[-70,22,30],[0,2,-30]],[[-8,9,-16],[-44,8,-4],[-20,2,-34]],[[60,40,70],[-20,26,50],[0,0,-30]],[[30,14,-26],[-20,12,-22],[-14,3,30]]];function Lt(z,v){let[ft,yt,wt]=Wt[z],Dt=v*v*(3-2*v);at=null,c.position.set(po(ft[0],yt[0],Dt),po(ft[1],yt[1],Dt),po(ft[2],yt[2],Dt)),h.target.set(...wt)}let Xt=!1;function Ee(){return Xt=!Xt,Xt?(Et(new V(6,At<Ct?62:50,-112),new V(-22,2,-4),1.5),Xt):(ot(),Xt)}function fe(z,v){let ft=ri[z];if(!ft)return;kt=null,te(!1);let yt=At<Ct,wt=ft.ry+.25,Dt=yt?31:23,xt=new V(ft.x,ft.y+1.4,ft.z),Rt=new V(Math.sin(wt),.72,Math.cos(wt)).normalize(),Zt=xt.clone().addScaledVector(Rt,Dt);if(v)if(yt)xt.y-=6.6,Zt.y-=2;else{let re=new V(Rt.z,0,-Rt.x).normalize().multiplyScalar(5);xt.add(re),Zt.add(re)}Et(Zt,xt,.9)}h.addEventListener("start",()=>{at=null});let kt=null,Ot=!1,gt=0,qt=null,he=new V,Kt=new V;function te(z){Ot=z,h.minDistance=z?3.4:14}function ee(z){if(kt=z,!z){te(!1);return}te(!0);let v=_.P.find(z);if(v<0)return;let ft=new V().fromArray(_.P.pos,v*3),yt=(z[0]==="b"?new V(-1,0,.6):c.position.clone().sub(h.target)).setY(0).normalize().multiplyScalar(At<Ct?7.5:8.5);Et(ft.clone().add(yt).add(new V(0,4.2,0)),ft.clone().setY(ft.y-(At<Ct?.5:0)),.9)}function X(z){if(!kt)return;let v=_.P.find(kt);if(v<0){(gt+=z)>1.2&&(gt=0,qt&&qt());return}if(gt=0,he.fromArray(_.P.pos,v*3),At<Ct&&(he.y-=.5),at){Kt.copy(he).sub(at.t),Kt.length()<12&&(at.t.add(Kt),at.p.add(Kt));return}if(Kt.copy(he).sub(h.target),Kt.length()>14){h.target.copy(he),c.position.add(Kt);return}Kt.multiplyScalar(1-Math.exp(-z*5)),h.target.add(Kt),c.position.add(Kt)}function Me(z){kt=null,te(!0);let v=_.PLACES[z],ft=v.spots.reduce((Zt,re)=>(Zt.x+=re.x/v.spots.length,Zt.z+=re.z/v.spots.length,Zt),{x:0,z:0}),yt=v.ry+(z==="cook"?Math.PI:0)+(z==="cook"?.1:z==="bikes"?.06:.25),wt=At<Ct,Dt=z==="cook"?wt?6.6:5.6:wt?z==="waiter"?12:14.2:9.5,xt=z==="cook"?.62:z==="waiter"?1.05:.85,Rt=new V(ft.x,v.y+.5,ft.z);Et(Rt.clone().add(new V(Math.sin(yt),xt,Math.cos(yt)).normalize().multiplyScalar(Dt)),Rt,1.2)}function xe(){kt=null,te(!0);let z=_.stage.a,v=_.stage.b,ft=At<Ct,yt=new V((z.x+v.x)/2,z.y+(ft?-.02:.45),(z.z+v.z)/2),wt=ft?3.7:3.6;ft||(yt.x-=0),Et(new V(yt.x+.5,z.y+.95,yt.z+wt),yt,1.6)}function D(z,v){let ft=null,yt=30,wt=_.P;if(c.position.distanceTo(h.target)>95)return null;for(let xt=0;xt<wt.count;xt++){if(mn.fromArray(wt.pos,xt*3),mn.distanceToSquared(c.position)>9025||(mn.project(c),mn.z>1))continue;let Rt=Math.hypot((mn.x*.5+.5)*At-z,(.5-mn.y*.5)*Ct-v);Rt<yt&&(yt=Rt,ft=wt.keys[xt])}return ft}let f=new Zo,S=new Vt,A=null,k=null,K=null;a.domElement.addEventListener("pointerdown",z=>{A=[z.clientX,z.clientY,performance.now()]}),a.domElement.addEventListener("pointerup",z=>{if(!A||Math.hypot(z.clientX-A[0],z.clientY-A[1])>8||performance.now()-A[2]>500)return;S.set(z.clientX/At*2-1,1-z.clientY/Ct*2),f.setFromCamera(S,c);let v=K&&D(z.clientX,z.clientY);if(v){K(v);return}let ft=f.intersectObjects(w.hit,!1)[0];if(!ft){let yt=f.ray,wt=-yt.origin.y/yt.direction.y;if(wt>0&&wt<260){let Dt=yt.origin.x+yt.direction.x*wt,xt=yt.origin.z+yt.direction.z*wt;if(Le(Dt,xt)<-.35){R.plop(Dt,xt),k&&k("sea");return}}}k&&k(ft?ft.object.userData.id:null)});let et=0,$=0,j=0,vt=0,Bt=0,Pt=!1;function Mt(z){if(z>200||Pt||(et+=z,++$<50))return;let v=et/$;if(et=$=0,vt>=3&&v>Bt*.93){Pt=!0,o=1,Nt();return}if(v>21&&E){E=!1,m.U.uMir.value=0;return}if(v>21&&M){M=!1,Nt();return}v>21&&o>.55?(vt++||(Bt=v),o=Math.max(.55,o*.86),j=0,Nt()):v<17.6&&o<1&&++j>9&&(j=0,o=Math.min(1,o*1.08),Nt())}let Ut=0,O=new V;function ct(){if(!r.sh)return;let z=c.position.distanceTo(h.target),v=z<16?22:z<50?48:z<95?85:z<190?140:215;if(v!==Ut){Ut=v;let yt=u.shadow.camera;yt.left=-v,yt.right=v,yt.top=v,yt.bottom=-v,yt.updateProjectionMatrix()}O.copy(h.target).sub(c.position).setY(0).normalize().multiplyScalar(Ut*.35).add(h.target);let ft=Ut/16;u.target.position.set(Math.round(O.x/ft)*ft,0,Math.round(O.z/ft)*ft)}function N(z,v,ft,yt){let wt=fo[v],Dt=yt?1:1-Math.exp(-ft*1.5);for(let oe of["wave","speed","foam","sway","rain","cover","cloud","fog","sun"])C[oe]+=(wt[oe]-C[oe])*Dt;for(let oe of["top","hor","sh","dp"])C[oe].lerp(wt[oe],Dt);C.vel.lerp(mn.set(...wt.vel),Dt),C.dir.x+=(wt.dir[0]-C.dir.x)*Dt,C.dir.y+=(wt.dir[1]-C.dir.y)*Dt;let xt=z>=24?z-24:z,Rt=0;for(xt<vr[0].h&&(xt+=24);Rt<vr.length-1&&vr[Rt+1].h<=xt;)Rt++;let Zt=vr[Rt],re=vr[(Rt+1)%vr.length],me=Rt===vr.length-1?re.h+24:re.h,Re=Math.min(1,Math.max(0,(xt-Zt.h)/(me-Zt.h)));for(let oe of["sc","hs","hg","top","hor"])P[oe].copy(Zt[oe]).lerp(re[oe],Re);for(let oe of["si","hi","lum","lamp"])P[oe]=po(Zt[oe],re[oe],Re);B.setScalar(P.lum);let Ne=C.cover,Oe=p.U.uTop.value.copy(C.top).multiplyScalar(P.lum).lerp(P.top,1-Ne),wn=p.U.uHor.value.copy(C.hor).multiplyScalar(P.lum).lerp(P.hor,1-Ne),Di=z>5.6&&z<20.9;if(Di){let oe=(z-5.6)/15.3,Qe=Math.PI*oe;U.set(Math.cos(Qe)*.95,.16+Math.sin(Qe)*.95,.42+Math.sin(Qe)*.12)}else U.set(-.45,.75,.42);U.normalize();let Zn=Math.min(1,Math.min(Math.abs(z-5.6),Math.abs(z-20.9))/.45);ct(),u.position.copy(U).multiplyScalar(360).add(u.target.position),u.color.copy(P.sc),u.intensity=(P.si*C.sun*(.25+.75*Zn)+st*1.4)*2.55,d.color.copy(P.hs).lerp(wn,Ne*.6),d.groundColor.copy(P.hg),d.intensity=(P.hi*(.78+.22*C.sun)+st*.5)*2.5,l.fog.color.copy(wn).lerp(Oe,.12),l.fog.density=C.fog;let hn=m.U;hn.uTime.value=Z,hn.uSunDir.value.copy(U),hn.uSun.value.copy(P.sc).multiplyScalar(u.intensity*.36),hn.uAmb.value.copy(d.color).multiplyScalar(d.intensity*.3),hn.uMurk.value+=((v==="storm"?.75:v==="jugo"?.45:v==="bura"?.12:0)-hn.uMurk.value)*Dt,hn.uWind.value.copy(C.dir),hn.uTop.value.copy(Oe),hn.uHor.value.copy(wn),hn.uFogColor.value.copy(l.fog.color),hn.uFogDensity.value=C.fog;let jt=Math.min(1.3,Math.max(P.lamp,Ne*.95-.35));hn.uGlow.value=jt*(Di?.25:.7);let _t=p.U;_t.uSunDir.value.copy(U),_t.uSunColor.value.copy(P.sc),_t.uSun.value=C.sun*C.sun*(Di?Zn:.28),_t.uCloud.value=C.cloud,_t.uDark.value=Ne,_t.uLit.value.copy(wn).lerp(P.sc,.65*(1-Ne)).multiplyScalar(po(1.15,.85,Ne)),_t.uShade.value.copy(Oe).lerp(wn,.55).multiplyScalar(po(.82,.5,Ne)),_t.uWind.value.set(-C.dir.x,-C.dir.y).multiplyScalar(C.speed),_t.uStars.value=Math.max(0,1-P.lum*2.4)*(1-Ne),_t.uTime.value=Z,_t.uFlash.value=st,w.mats.glow.color.copy(H).multiplyScalar(.45+.55*P.lum).lerp(F,Math.min(1,jt)),w.mats.halo.opacity=Math.min(.85,jt*.7)*(Ot?.3:1),w.mats.disc.opacity=jt*(Ot?.22:.5),ma.uSwayT.value=q*1.15,ma.uSway.value=C.sway,ma.uDir.value.copy(C.dir);let zt=x.U;if(x.mesh.visible=C.rain>.015,x.mesh.visible){zt.uV.value.copy(C.vel),zt.uOff.value.addScaledVector(C.vel,ft);let oe=zt.uOff.value;oe.x%=70,oe.y%=42,oe.z%=70,zt.uO.value=C.rain,zt.uCam.value.copy(c.position),zt.uC.value.setRGB(.86,.92,1).multiplyScalar(.45+.55*P.lum)}}function it(z,v,ft){Z+=z,q+=z*C.speed,lt++,pt=Math.min(.05,pt+z),v.wx==="storm"&&(tt-=z,tt<=0&&(st=1,tt=4+Math.random()*7,bt&&bt())),st=st>.01?st*Math.exp(-z*7)+(st>.35&&Math.random()<.12?.25:0):0,m.step(z,v.wx,ft),N(v.hour,v.wx,z,ft),v.sx=U.x/Math.max(.35,U.y)*1.1,v.sz=U.z/Math.max(.35,U.y)*1.1,v.shadow=C.sun,v.light=Math.min(1,.12+P.lum*(.45+.55*C.sun)),_.update(z,v,Z,C.dir,ft,c,R),X(z),lt%12===1&&b.update(c);for(let yt of["konoba","bikes","workshop"]){let wt=w.parts[yt],Dt=v.biz[yt];if(wt.annex.visible=Dt.lvl>=3,wt.tarp.visible=Dt.cond<62,wt.awning){wt.awning.visible=Dt.lvl>0&&!Dt.stowed;let xt=(100-Dt.cond)/100;wt.awning.rotation.x=.26+Math.sin(Z*9+wt.group.position.x)*.012*C.sway,wt.awning.rotation.z=xt*.2}wt.poles&&(wt.poles.visible=Dt.lvl>0)}if(at){at.k=Math.min(1,at.k+z/at.d);let yt=1-Math.pow(1-at.k,3);c.position.lerpVectors(at.p0,at.p,yt),h.target.lerpVectors(at.t0,at.t,yt),at.k>=1&&(at=null)}if(v.spin){let yt=z*.02,wt=c.position.x-h.target.x,Dt=c.position.z-h.target.z,xt=Math.atan2(wt,Dt),Rt=xt>1?-1:xt<.15?1:it.s||-1;it.s=Rt,c.position.x=h.target.x+wt*Math.cos(yt*Rt)+Dt*Math.sin(yt*Rt),c.position.z=h.target.z-wt*Math.sin(yt*Rt)+Dt*Math.cos(yt*Rt)}h.target.x=Math.max(-270,Math.min(140,h.target.x)),h.target.z=Math.max(-150,Math.min(110,h.target.z)),h.target.y=Math.max(-5,Math.min(12,h.target.y)),h.update();{let yt=Ot?Math.max(1.1,Le(c.position.x,c.position.z)+1.1):Math.max(2.5,Le(c.position.x,c.position.z)+4);c.position.y<yt&&(c.position.y=yt)}r.sh&&(lt%r.every===0||!u.shadow.map)&&(a.shadowMap.needsUpdate=!0)}let Y=[m.mesh,p.mesh,x.mesh,..._.overlays,...R.overlays,...w.overlays],Q=0,pt=0;function nt(){L.step(pt),pt=0,y&&(Q=E&&C.wave<.7&&c.position.y<130?Math.max(0,1-Math.max(0,c.position.y-90)/40):0,m.U.uMir.value=Q,Q>.02&&y.render(l,c,Y)),M?T.render(l,c):a.render(l,c)}let It=Object.fromEntries(Object.entries(ri).map(([z,v])=>[z,new V(v.x,v.y+(v.h+5)*We,v.z)]));function W(z,v){return mn.copy(It[z]).project(c),v.x=(mn.x*.5+.5)*At,v.y=(.5-mn.y*.5)*Ct,v.on=mn.z<1&&mn.x>-1.1&&mn.x<1.1&&mn.y>-1.1&&mn.y<1.15,v}function dt(z,v,ft,yt){return mn.set(z,v,ft).project(c),yt.x=(mn.x*.5+.5)*At,yt.y=(.5-mn.y*.5)*Ct,yt.on=mn.z<1&&Math.abs(mn.x)<1.05&&Math.abs(mn.y)<1.05,yt}return Nt(),addEventListener("resize",Nt),ot(!0),r.sh&&(a.shadowMap.needsUpdate=!0),{life:_,rip:L,fauna:R,followPerson:ee,workView:Me,stageView:xe,projectAt:dt,get following(){return kt},set onPerson(z){K=z},set onGone(z){qt=z},fly:Lt,lookOut:Ee,gpu:()=>{try{let z=a.getContext(),v=z.getExtension("WEBGL_debug_renderer_info");return z.getParameter(v?v.UNMASKED_RENDERER_WEBGL:z.RENDERER)}catch{return"unknown"}},update:it,render:nt,resize:Nt,focus:fe,home:ot,project:W,adapt:Mt,renderer:a,scene:l,cam:c,ctl:h,set onPick(z){k=z},set onBolt(z){bt=z},get scale(){return o},get fx(){return[E&&"mirror",M&&"bloom",r.sh&&"shadows"].filter(Boolean).join(", ")||"basic"},calls:()=>{let z=a.info;z.autoReset=!1,z.reset(),a.shadowMap.needsUpdate=r.sh>0,nt();let v=[z.render.calls,z.render.triangles];return z.autoReset=!0,v},cur:C}}var __={waiter:{spots:6,every:3.4,steps:[{k:"order",icon:"note",tap:1,wait:13,act:.7,e:.7},{k:"cooking",icon:"pot",wait:5.5},{k:"serve",icon:"plate",tap:1,via:1,wait:13,act:.6,e:1.1},{k:"eating",wait:6},{k:"bill",icon:"euro",tap:1,wait:12,act:.6,e:.6,pay:1}]},cook:{spots:4,every:2.7,steps:[{k:"raw",icon:"fish",tap:1,wait:11,act:.6,e:1},{k:"grill",icon:"flame",wait:5.2,early:1},{k:"done",icon:"plate",tap:1,wait:4.6,act:.5,e:1,pay:1,sharp:1}]},bikes:{spots:6,every:3.4,steps:[{k:"rent",icon:"helmet",tap:1,via:1,wait:13,act:.7,e:.8},{k:"out",wait:9},{k:"check",icon:"pump",tap:1,wait:15,act:1.5,e:1.1,pay:1}]}},Wc=class{constructor(t,e,i={}){this.job=t,this.C=__[t],this.place=e,this.o={level:1,energy:80,heat:1,busy:1,len:48,rnd:Math.random,...i},this.spots=e.spots.slice(0,this.C.spots).map((s,r)=>({i:r,p:s,s:-1,t:0,T:1})),this.t=0,this.next=.6,this.queue=[],this.x=e.home.x,this.z=e.home.z,this.dir=0,this.moving=!1,this.acting=0,this.carry=!1,this.served=0,this.lost=0,this.tips=0,this.used=0,this.good=0,this.events=[]}get left(){return Math.max(0,this.o.len-this.t)}get energy(){return Math.max(0,this.o.energy-this.used)}get tired(){return this.energy<25}get over(){return this.t>=this.o.len}step(t){return t.s>=0?this.C.steps[t.s]:null}tap(t){let e=this.spots[t],i=e&&this.step(e);return!i||!i.tap&&!i.early||this.queue.includes(t)?!1:i.early?(this.events.push({k:"early",i:t}),!1):this.queue.length>3?!1:(this.queue.push(t),!0)}to(t,e){t.s=e;let i=this.step(t);i&&(t.t=0,t.T=i.wait*(i.tap?.92+.05*this.o.level:.85+this.o.rnd()*.35))}lose(t){this.lost++,this.events.push({k:"lost",i:t.i}),t.s=-1;let e=this.queue.indexOf(t.i);e>=0&&(this.queue.splice(e,1),e||(this.acting=0,this.leg=0,this.carry=!1))}update(t){if(this.over)return;this.t+=t;let e=this.C,i=.75+.5*Math.sin(Math.min(1,this.t/this.o.len)*Math.PI);if(this.left>9&&(this.next-=t*this.o.busy*i)<0){let o=this.spots.filter(a=>a.s<0);o.length&&this.to(o[this.o.rnd()*o.length|0],0),this.next=e.every*(.7+this.o.rnd()*.6)}for(let o of this.spots){let a=this.step(o);a&&(this.queue[0]===o.i&&(this.acting||this.leg)||(o.t+=t,o.t>=o.T&&(a.tap?this.lose(o):this.to(o,o.s+1))))}if(this.moving=!1,!this.queue.length){let o=this.place.home;Math.hypot(o.x-this.x,o.z-this.z)>.1&&!this.spots.some(a=>{let l=this.step(a);return l&&l.tap})&&this.walk(o,t,.6);return}let s=this.spots[this.queue[0]],r=this.step(s);if(!r||!r.tap){this.queue.shift(),this.leg=0;return}if(this.acting>0){(this.acting-=t)<=0&&(this.acting=0,this.finish(s,r));return}if(r.via&&!this.leg){this.walk(this.place.via,t)&&(this.leg=1,this.carry=!0);return}this.walk(s.p,t,1,this.job==="waiter"?.12:.62)&&(this.acting=r.act*(this.tired?1.4:1))}walk(t,e,i=1,s=.1){let r=t.x-this.x,o=t.z-this.z,a=Math.hypot(r,o),l=(2.7+.22*this.o.level)*i*(this.tired?.7:1)*e;return a>.02&&(this.dir=Math.atan2(r,o)),a<=s+l?!0:(this.x+=r/a*l,this.z+=o/a*l,this.moving=!0,!1)}finish(t,e){this.queue.shift(),this.leg=0,this.carry=!1,this.used+=e.e*this.o.heat;let i=1-t.t/t.T;if(t.q=(t.q||0)+i,this.events.push({k:"tap",i:t.i}),this.tired&&this.o.rnd()<.14){this.events.push({k:"mistake",i:t.i}),this.lose(t);return}if(e.pay){let s=Math.min(1,t.q/this.C.steps.filter(o=>o.tap).length*1.35);this.served++,this.good+=s;let r=Math.round((this.o.tip||0)*(.4+s*1.2)*2)/2;this.tips+=r,this.events.push({k:"paid",i:t.i,v:r,q:s}),t.q=0,t.s=-1}else this.to(t,t.s+1)}result(){let t=this.served+this.lost;return{served:this.served,lost:this.lost,tips:Math.round(this.tips),quality:t?this.served/t*(.6+.4*(this.served?this.good/this.served:0)):.5,energy:this.used}}};var wr=["May","June","July","August","September","October","November","December","January","February","March","April"];var Xc=[.5,.72,.95,1,.72,.4,.07,.05,.04,.05,.09,.2],b_=[[.74,.2,.06,0],[.85,.12,.03,0],[.9,.08,.02,0],[.86,.09,.03,.02],[.74,.17,.06,.03],[.56,.25,.13,.06],[.4,.28,.22,.1],[.4,.23,.27,.1],[.38,.2,.31,.11],[.38,.2,.33,.09],[.5,.25,.19,.06],[.66,.23,.09,.02]],g0=["sunny","jugo","bura","storm"],qi={sunny:{name:"Maestral",kts:9,from:"NW",deg:315,text:"Fair summer breeze. Best days for business."},jugo:{name:"Jugo",kts:24,from:"SE",deg:135,text:"Warm wind and heavy swell. Fewer guests, ferry runs a day late."},bura:{name:"Bura",kts:48,from:"NE",deg:45,text:"Violent dry gusts. Ferry cancelled, unsecured property gets damaged."},storm:{name:"Mega storm",kts:76,from:"S",deg:180,text:"The bay takes the full force of the sea. Secure everything."}},on={workshop:{name:"The Workshop",price:0,upkeep:[22,32,46,66,94],upgrade:[900,2600,6200,14e3],speed:[1,1.4,1.9,2.5,3.3],partsOff:[0,.1,.2,.3,.4]},bikes:{name:"Rent-a-Bike",price:0,upkeep:[18,28,42,62,90],upgrade:[800,2200,5200,11500],fleet:[6,10,15,21,30],rate:[20,22,24,27,30]},konoba:{name:"Local Konoba",price:2400,upkeep:[78,126,190,280,400],upgrade:[2600,6500,14500,3e4],seats:[16,24,34,48,66],spend:[20,22,24,27,31]}},$e={waiter:{name:"Waiter",at:"konoba",place:"Local Konoba",from:17.5,to:23,pay:40,tip:32,e:33,text:"Take orders, carry plates, bring the bill. Fair pay, and the tips are yours."},cook:{name:"Grill cook",at:"konoba",place:"Local Konoba",from:17.5,to:23,pay:56,tip:9,e:38,text:"Fish on the grill, off at the right moment. The best wage and the hottest place."},bikes:{name:"Bike hand",at:"bikes",place:"Rent-a-Bike",from:8,to:17.5,pay:44,tip:14,e:29,text:"Hand out bikes and helmets, check what comes back. Evenings are free."},shop:{name:"Shop assistant",at:"bakery",place:"Village shop",from:8,to:14,pay:34,tip:0,e:12,winter:1,text:"Shelves, till and deliveries. Low pay, four days in seven, but it is warm."}},_a=[0,14,40,85,150],_r=["Beginner","Handy","Skilled","Expert","Master"],mo={bikes:{price:4800,need:["bikes"],lvl:3},workshop:{price:3600,need:["bikes"],lvl:2},konoba:{price:12500,need:["waiter","cook"],lvl:4}},br={summer:20,winter:24},M_={67:["Winter boots and a decent coat",65],78:["The boiler in your room gave up",90],89:["Two broken shutters after the wind",55],101:["Dentist on the mainland",110],112:["Bus pass and paperwork for the season",40]},pi=["workshop","bikes","konoba"],tr={bakery:{name:"Bakery & Grocery",text:"Fresh bread at six in the morning for campers, apartment guests and yacht crews."},boats:{name:"Rent-a-Boat & Moorings",text:"High hourly profit and overnight berths, always one swell away from trouble."},apartments:{name:"Stone Apartments",text:"Terraced rooms above the bay with steady summer income."}},Qs={ferryFee:30,vanTrip:90,food:{ferry:6,van:4},parts:{ferry:15,van:10}},$c=45,Mr={bikes:{name:"Stow the bikes",cost:35,text:"Protects the bike shop and fleet. No rentals while stowed."},konoba:{name:"Take in awnings and terrace",cost:60,text:"Protects the Konoba. Indoor tables only, 40% of seats."},riva:{name:"Double the moorings, close shutters",cost:45,text:"Protects the Riva, piers and Workshop."}},Pi=(n,t,e)=>n<t?t:n>e?e:n,Rn=Math.round,qc=n=>n<.86?6+n/.86*17:23+(n-.86)/.14*7,go=class n{constructor(t){this.listeners=[],this.s=t||n.fresh(),t&&!t.me&&(this.s.me=n.fresh(1).me,this.s.goal+=w_),t||(this.rollTo(0),this.startDay(!0))}static fresh(t=Math.random()*2**31|0){return{v:1,seed:t||1,tick:0,day:0,cash:280,rep:3,food:0,parts:4,me:{g:null,name:"",energy:90,will:80,job:null,xp:{waiter:0,cook:0,bikes:0,shop:0},off:!1,rest:!0,friends:!0,sick:0,shifts:0,played:0,best:0},biz:{workshop:{lvl:0,cond:90},bikes:{lvl:0,cond:92,fleet:82,price:1},konoba:{lvl:0,cond:70,price:1}},riva:88,wx:[],guess:[],prep:{bikes:!1,konoba:!1,riva:!1},jobs:[],orders:[],van:0,hand:!1,loan:0,loanUsed:!1,today:null,hist:[],months:[],goal:0,stats:{rentals:0,guests:0,repairs:0,ferries:0,vans:0,prepared:0,survived:0,best:0},over:!1,log:[]}}on(t){this.listeners.push(t)}emit(t,e){for(let i of this.listeners)i(t,e||{})}note(t,e="info"){this.s.log.unshift({d:this.s.day,text:t,tone:e}),this.s.log.length>40&&(this.s.log.length=40),this.emit("note",{text:t,tone:e})}rnd(){let t=this.s.seed=this.s.seed+1831565813|0;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}get limit(){return this.owner?-1500:-300}get owner(){return pi.some(t=>this.s.biz[t].lvl>0)}skill(t){let e=this.s.me.xp[t]||0,i=1;for(;i<5&&e>=_a[i];)i++;return i}topSkill(){return Math.max(...Object.keys($e).map(t=>this.skill(t)))}living(){return this.summer?br.summer:br.winter}heat(){return(this.month===2||this.month===3)&&this.weather==="sunny"?1.2:1}shut(t,e=0){let i=this.shutFor(t,e);return i?{season:$e[t].winter?"Needs you from November":"Closed until May",rota:"Not on the rota today",storm:"Closed in the storm",bura:"No rentals in Bura"}[i]:""}shutFor(t,e=0){let i=$e[t],s=this.s.day+e,r=Math.floor(s/10)%12,o=(this.s.wx[e]||this.s.wx[0]).k;return(i.winter?r<6:r>5)?"season":i.winter&&s%7>3?"rota":o==="storm"?"storm":t==="bikes"&&o==="bura"?"bura":""}wage(t){return Rn($e[t].pay*(1+.12*(this.skill(t)-1)))}tipsOf(t){return $e[t].tip*Xc[this.month]*{sunny:1,jugo:.75,bura:.4,storm:0}[this.weather]*(.85+.1*this.skill(t))}get working(){let t=this.s.me;return!!t.job&&!t.sick&&!t.off&&!this.s.today.worked&&!this.shut(t.job)}get onShift(){let t=$e[this.s.me.job];return this.working&&this.hour>=t.from&&this.hour<t.to}takeJob(t){let e=this.s.me;return e.job===t?(e.job=null,this.done("tap","You are free again")):this.shutFor(t)==="season"?this.no(this.shut(t)+"."):(e.job=t,e.off=!1,this.note(`New job: ${$e[t].name.toLowerCase()} at the ${$e[t].place.replace("Local ","")}.`,"good"),this.done("build",`See you at ${String(Math.floor($e[t].from)).padStart(2,"0")}:${$e[t].from%1?"30":"00"}`))}dayOff(){let t=this.s.me;return this.s.today.worked?this.no("Today is already behind you."):(t.off=!t.off,this.done("tap",t.off?"A day by the sea":"Back to work"))}cheer(t,e){let i=this.s.today;if(i.joy=i.joy||{},i.joy[e])return!1;i.joy[e]=1;let s=this.s.me;return s.will=Pi(s.will+t,0,100),this.emit("change"),!0}toggle(t){return this.s.me[t]=!this.s.me[t],this.done("tap")}finishWork(t){let e=this.s,i=e.me,s=i.job,r=$e[s];if(!s||e.today.worked)return null;let o=i.will<25?.8:1,a=this.skill(s),l=this.wage(s)*(this.weather==="bura"?.6:1),c=Rn(l*o*(t?.75+.45*t.quality:1)),h=t?t.tips:Rn(this.tipsOf(s)*.6*o),d=t?t.energy:r.e*this.heat();e.today.worked=1,i.shifts++,t&&i.played++,i.energy=Pi(i.energy-d,0,100),t&&(i.will=Pi(i.will+(t.quality>.7?3:0),0,100)),i.xp[s]+=t?1.2+t.quality*.8:1,i.best=Math.max(i.best,c+h),this.earn(c,"work"),h&&this.earn(h,"tips");let u=this.skill(s);return u>a&&this.note(`${r.name}: you are now ${_r[u-1].toLowerCase()}. The pay goes up.`,"good"),this.checkGoal(),this.emit("paid",{job:s,wage:c,tips:h,res:t,energy:d,up:u>a?u:0}),{wage:c,tips:h,energy:d,up:u>a?u:0}}liveDay(){let t=this.s,e=t.me,i=t.today.worked,s=this.living()-(i&&$e[e.job]&&$e[e.job].at==="konoba"?6:0);this.pay(s,"living");let r=i?29:e.sick?34:46,o=this.summer?i?-1.6:7:i?-3.2:-2.4;this.wild&&(o-=1.5),e.friends&&e.will<45&&!e.sick&&this.weather!=="storm"&&t.cash>15&&(o+=this.summer?13:16,r-=5,this.pay(10,"friends"),t.today.said||this.note("An evening with friends. You laugh for the first time in days.","good")),e.energy=Pi(e.energy+r*(e.will<25?.8:1),0,100),e.will=Pi(e.will+o,0,100),e.sick?--e.sick||this.note("You are back on your feet.","good"):i&&e.energy<34&&this.rnd()<.45&&(e.sick=3,this.pay(40,"doctor"),this.note("You worked yourself into a fever. Three days in bed, \u20AC40 for the doctor.","bad"));let a=M_[t.day%120];a&&!this.owner&&(this.pay(a[1],"home"),this.note(`${a[0]}: \u20AC${a[1]}.`,"warn")),e.job&&!$e[e.job].winter&&t.day%120===59&&(e.job=null),e.job==="shop"&&t.day%120===119&&(e.job=null)}get month(){return Math.floor(this.s.day/10)%12}get summer(){return this.month<6}get year(){return Math.floor(this.s.day/120)+1}get dom(){return this.s.day%10+1}get hour(){return qc(this.s.tick/40)}get weather(){return this.s.wx[0].k}get wild(){let t=this.weather;return t==="bura"||t==="storm"}daysToSummer(){return this.summer?0:120-this.s.day%120}daysToWinter(){return this.summer?60-this.s.day%120:0}rollTo(){let t=this.s;for(;t.wx.length<3;){let e=t.wx.length,i=t.day+e,s=Math.floor(i/10)%12,r=e?t.wx[e-1].k:"sunny",o=b_[s].slice();i<5?(o[0]=1,o[1]=o[2]=o[3]=0):i===7?(o[0]=o[1]=o[3]=0,o[2]=1):i<24&&(o[3]=0,i<14&&(o[2]=0)),r==="storm"?(o[0]+=o[3]+o[2],o[3]=o[2]=0):r==="bura"&&(o[2]*=1.25,o[3]=0);let a=this.rnd()*(o[0]+o[1]+o[2]+o[3]),l=0;for(;l<3&&(a-=o[l])>=0;)l++;let c={k:g0[l],p:i===7?.7:.8+this.rnd()*.45};c.sure=70+Rn(this.rnd()*20),c.g=this.rnd()*100<c.sure?c.k:g0[Pi(l+(this.rnd()<.5&&l>0?-1:1),0,3)],t.wx.push(c)}}forecast(){let[t,e,i]=this.s.wx;return[{k:t.k,sure:100},{k:e.k,sure:100},{k:i.g,sure:i.sure}]}lvl(t){return this.s.biz[t].lvl}owned(t){return!!(this.s.biz[t]&&this.s.biz[t].lvl)}integrity(){let t=1,e=this.s.riva;for(let i of pi)this.owned(i)&&(e+=this.s.biz[i].cond,t++);return e/t}cond(t){return t==="riva"?this.s.riva:t==="fleet"?this.s.biz.bikes.fleet:this.s.biz[t].cond}foodCap(){return 40+this.lvl("konoba")*60}partsCap(){return 15+this.lvl("workshop")*15}usableBikes(){let t=this.s.biz.bikes;return t.lvl?Rn(on.bikes.fleet[t.lvl-1]*Pi((t.fleet-8)/47,0,1)):0}seats(){let t=this.s.biz.konoba;return t.lvl?Rn(on.konoba.seats[t.lvl-1]*(this.s.prep.konoba?.4:1)*(t.cond<35?0:t.cond<60?.6:1)):0}efficiency(){return this.s.van>0?this.s.hand?.85:.5:1}upkeepOf(t){let e=this.s.biz[t];return e.lvl?Rn(on[t].upkeep[e.lvl-1]*(this.summer?1:.75)):0}upkeep(){return pi.reduce((t,e)=>t+this.upkeepOf(e),0)+(this.s.hand?$c:0)+(this.s.loan>0?this.s.loanDay||50:0)+this.living()}priceDemand(t){return t===0?1.25:t===1?1:.5+.1*this.s.rep}demand(t,e=this.weather,i=this.month){let s=this.s,r=s.biz[t];if(!r.lvl)return 0;let o=t==="bikes"?{sunny:1,jugo:.55,bura:.08,storm:0}[e]:{sunny:1,jugo:.8,bura:.4,storm:.06}[e],a=(t==="bikes"?27:78)*Xc[i];return t==="konoba"&&(a+=5),a*o*(.55+.15*s.rep)*(.6+.4*s.riva/100)*this.priceDemand(r.price)}ticket(t){let e=this.s.biz[t];return(t==="bikes"?on.bikes.rate:on.konoba.spend)[Math.max(0,e.lvl-1)]*[.8,1,1.3][e.price]}repParts(){let t=this.s,e=[["Bay in good repair",Pi((this.integrity()-30)/65,0,1)]];this.owned("bikes")&&e.push(["Bikes in good shape",Pi((t.biz.bikes.fleet-20)/60,0,1)]),this.owned("konoba")&&e.push(["Kitchen stocked",t.food>25?1:t.food/25]);let i=["bikes","konoba"].filter(s=>this.owned(s));return e.push(["Fair prices",i.length?i.reduce((s,r)=>s+[1,.72,.25][t.biz[r].price],0)/i.length:.72]),e.push(["Quality of the village",Pi(pi.reduce((s,r)=>s+this.lvl(r),0)/12,.2,1)]),e}no(t){return{ok:!1,msg:t}}pay(t,e){this.s.cash-=t,this.s.today&&(this.s.today.out[e]=(this.s.today.out[e]||0)+t)}earn(t,e){this.s.cash+=t,this.s.today&&(this.s.today.in[e]=(this.s.today.in[e]||0)+t)}done(t,e){return this.checkGoal(),this.emit("change"),this.emit(t,{}),{ok:!0,msg:e}}terms(t){let e=mo[t],i=Math.max(...e.need.map(s=>this.skill(s)));return[["Two full summers in the bay",this.year>=3],[`${_r[e.lvl-1]} ${e.need.map(s=>$e[s].name.toLowerCase()).join(" or ")}`,i>=e.lvl],[`\u20AC${e.price.toLocaleString("en-GB")} in the bank`,this.s.cash>=e.price]]}canBuy(t){return!this.owned(t)&&this.terms(t).every(e=>e[1])}buy(t){let e=this.s.biz[t];if(e.lvl)return this.no("You already own it.");let i=this.terms(t).find(s=>!s[1]);return i?this.no(`Still missing: ${i[0].toLowerCase()}.`):(this.pay(mo[t].price,"invest"),e.lvl=1,e.cond=Math.max(e.cond,88),this.note(`${on[t].name} is yours. The old owner shook your hand and gave you the keys.`,"good"),this.done("build",`${on[t].name} bought`))}upgradeCost(t){return on[t].upgrade[this.lvl(t)-1]||0}upgrade(t){let e=this.upgradeCost(t),i=this.s.biz[t];return e?this.s.cash<e?this.no(`You need \u20AC${e} for this upgrade.`):i.cond<60?this.no("Repair the building first."):(this.pay(e,"invest"),i.lvl++,t==="bikes"&&(i.fleet=Math.min(100,i.fleet+15)),this.note(`${on[t].name} upgraded to level ${i.lvl}.`,"good"),this.done("build",`Upgraded to level ${i.lvl}`)):this.no("Already at the top level.")}setPrice(t,e){return this.s.biz[t].price=e,this.done("tap")}jobSpec(t){let e=100-this.cond(t),i=Math.max(0,this.lvl("workshop")-1),s=1-on.workshop.partsOff[i];if(t==="fleet"){let r=on.bikes.fleet[this.lvl("bikes")-1];return{parts:Math.max(1,Math.ceil(r*e/100*.8*s)),cash:0,hours:1.5+r*e/100*.7}}return{parts:Math.max(1,Math.ceil(e/6*s)),cash:Rn(e*7*s),hours:1+e*.32}}repair(t,e){let i=this.s;if(i.jobs.some(r=>r.t===t))return this.no("Already on the Workshop list.");if(this.cond(t)>98)return this.no("Nothing to fix here.");let s=this.jobSpec(t);return i.parts<s.parts?this.no(`Needs ${s.parts} spare parts, you have ${i.parts}.`):s.cash&&i.cash<s.cash?this.no(`Needs \u20AC${s.cash} for materials.`):(i.parts-=s.parts,s.cash&&this.pay(s.cash,"repairs"),i.jobs.push({t,h:s.hours,left:s.hours}),e?{ok:!0}:this.done("hammer",i.jobs.length>1?"Added to the Workshop list":"The crew is on it"))}orderCost(t,e,i){return e*Qs.food[t]+i*Qs.parts[t]+(t==="ferry"?Qs.ferryFee:Qs.vanTrip)}incoming(t){return this.s.orders.reduce((e,i)=>e+i[t],0)}ferryEta(){return this.hour<14?1:2}order(t,e,i){let s=this.s;if(e=Math.max(0,e|0),i=Math.max(0,i|0),!e&&!i)return this.no("Choose what to order first.");let r=this.orderCost(t,e,i);if(s.cash<r)return this.no(`You need \u20AC${r} for this order.`);if(s.food+this.incoming("food")+e>this.foodCap())return this.no(`Food store holds ${this.foodCap()}.`);if(s.parts+this.incoming("parts")+i>this.partsCap())return this.no(`Parts store holds ${this.partsCap()}.`);if(t==="van")return this.wild?this.no("No ferry today, so the van cannot leave the island."):s.van>0?this.no("You are still catching up from the last van run."):(this.pay(r,"supplies"),s.food+=e,s.parts+=i,s.van=40,s.stats.vans++,this.note(`Van run done. The village runs at ${s.hand?85:50}% for a day.`),this.done("coin","Stock is in the store"));this.pay(r,"supplies");let o=this.ferryEta();return s.orders.push({food:e,parts:i,cost:r,day:s.day+o}),this.note(`Order placed. Ferry due ${o===1?"tomorrow":"in 2 days"} at 10:00.`),this.done("coin","Order placed")}prepare(t,e=!0,i){let s=this.s;if(s.prep[t]===e)return this.no("");if(e){if(t==="konoba"&&!this.owned("konoba"))return this.no("You do not own the Konoba yet.");if(s.cash-Mr[t].cost<this.limit)return this.no("Not enough cash.");this.pay(Mr[t].cost,"storm"),s.stats.prepared++}return s.prep[t]=e,i?{ok:!0}:this.done("tap",e?"Secured":"Open again")}prepIds(){return[...["bikes","konoba"].filter(t=>this.owned(t)),"riva"]}prepareAll(){let t=this.prepIds().filter(e=>!this.s.prep[e]);if(!t.length)return this.no("Everything is already secured.");for(let e of t){let i=this.prepare(e,!0,!0);if(!i.ok)return i}return this.done("build","The bay is secured")}planNight(){return this.s.plan=!this.s.plan,this.done("tap",this.s.plan?"The crew will secure the bay at 23:00":"Plan cancelled")}toggleHand(){return this.s.hand=!this.s.hand,this.note(this.s.hand?"Island hand hired.":"Island hand let go."),this.done("tap")}takeLoan(){let t=this.s;if(t.loanUsed)return this.no("The bank will not lend again.");let e=this.owner;return t.loanUsed=!0,t.loan=80,t.loanDay=e?50:9,t.over=!1,this.earn(e?3e3:600,"loan"),this.note(e?"The bank lent you \u20AC3,000. It takes \u20AC50 a day for 80 days.":"Friends lent you \u20AC600. You give back \u20AC9 a day for 80 days."),this.done("coin",e?"\u20AC3,000 received":"\u20AC600 from friends")}startDay(t){let e=this.s,i=this.weather;e.today={d:e.day,in:{},out:{},bikes:0,guests:0,lost:0,acc:{bikes:this.rnd(),konoba:this.rnd()}},!t&&!this.wild&&(e.prep.bikes||e.prep.konoba||e.prep.riva)&&(e.prep.bikes=e.prep.konoba=e.prep.riva=!1,this.note("The wind has dropped. Bikes and terrace are out again."));{let r=e.me;r.off=!!(r.rest&&r.job&&!r.sick&&r.energy<38&&!this.shut(r.job)),r.off&&this.note("You are worn out. Today you rest.")}if(!this.owner){(i==="bura"||i==="storm")&&this.note(i==="bura"?"Bura is here. The ferry stays away.":"Mega storm over the bay. Stay inside.","warn"),e.riva=Math.min(100,e.riva+7),this.emit("change");return}i==="bura"&&this.note(this.prepIds().every(r=>e.prep[r])?"Bura is here and the bay is secured.":"Bura is here. Ferry cancelled.","warn"),i==="storm"&&this.note("Mega storm over the bay. Hold on.","bad");let s=e.wx[1].k;if((s==="bura"||s==="storm")&&this.emit("warning",{k:s}),e.hand)for(let r of["fleet","riva",...pi])pi.includes(r)&&!this.owned(r)||this.cond(r)<(r==="fleet"?65:85)&&!this.wild&&this.repair(r,!0)}tickOnce(){let t=this.s;if(t.over)return;let e=this.hour,i=this.weather,s=t.wx[0],r=t.today,o=this.efficiency();if((i==="bura"||i==="storm")&&e>=9&&e<21){let a=(i==="bura"?15:40)*s.p/28,l=i==="bura"?.15:.3,c=(h,d,u)=>Math.max(0,h-a*d*(u?l:1)*(.6+this.rnd()*.8));t.riva=c(t.riva,1.1,t.prep.riva),this.owned("workshop")&&(t.biz.workshop.cond=c(t.biz.workshop.cond,.55,t.prep.riva)),this.owned("bikes")&&(t.biz.bikes.cond=c(t.biz.bikes.cond,.9,t.prep.bikes)),this.owned("bikes")&&(t.biz.bikes.fleet=c(t.biz.bikes.fleet,1,t.prep.bikes)),this.owned("konoba")&&(t.biz.konoba.cond=c(t.biz.konoba.cond,1.15,t.prep.konoba))}{let a=$e[t.me.job];a&&this.working&&e>=a.to&&!this.live&&this.finishWork(null)}if(this.owned("bikes")&&e>=8&&e<18&&!t.prep.bikes&&t.biz.bikes.cond>25)for(r.acc.bikes+=this.demand("bikes")*o/23.5;r.acc.bikes>=1;)if(r.acc.bikes--,r.bikes<this.usableBikes()){r.bikes++,t.stats.rentals++;let a=on.bikes.fleet[this.lvl("bikes")-1];t.biz.bikes.fleet=Math.max(0,t.biz.bikes.fleet-5.2/a);let l=Rn(this.ticket("bikes"));this.earn(l,"bikes"),this.emit("income",{id:"bikes",v:l})}else r.lost++;if(this.owned("konoba")&&(e>=12&&e<14.5||e>=18&&e<23)&&(r.acc.konoba+=this.demand("konoba")*o/17.6,r.acc.konoba>=2)){let a=Math.floor(r.acc.konoba),l=Math.floor(this.seats()*1.5)-r.guests;r.acc.konoba-=a;let c=Math.max(0,Math.min(a,l,t.food));if(c){t.food-=c,r.guests+=c,t.stats.guests+=c;let h=Rn(c*this.ticket("konoba"));this.earn(h,"konoba"),this.emit("income",{id:"konoba",v:h})}r.lost+=a-c,t.food<=0&&!r.dry&&(r.dry=1,this.note("The Konoba is out of food. Guests are leaving hungry.","bad"))}if(t.jobs.length&&e>=6&&e<22){let a=t.jobs[0],l=i==="storm"?.25:i==="bura"?.5:1;a.left-=17/34.4*on.workshop.speed[Math.max(0,this.lvl("workshop")-1)]*o*l*(t.biz.workshop.cond<40?.6:1),a.left<=0&&(t.jobs.shift(),t.stats.repairs++,a.t==="riva"?t.riva=100:a.t==="fleet"?t.biz.bikes.fleet=100:t.biz[a.t].cond=100,this.note(`${ju[a.t]}: repaired.`,"good"),this.checkGoal(),this.emit("repaired",{t:a.t}))}if(!r.ferry&&e>=10){r.ferry=1;let a=t.orders.filter(l=>l.day<=t.day);if(a.length)if(i==="jugo"&&!a[0].late)a.forEach(l=>{l.day=t.day+1,l.late=1}),this.note("Heavy swell. Your delivery comes a day late.","warn");else if(this.wild){let l=a.reduce((c,h)=>c+h.cost,0);t.orders=t.orders.filter(c=>!a.includes(c)),this.earn(l,"refund"),this.note(`Ferry cancelled by ${qi[i].name}. Order refunded: \u20AC${l}.`,"bad"),this.emit("cancelled")}else{t.orders=t.orders.filter(h=>!a.includes(h));let l=0,c=0;a.forEach(h=>{l+=h.food,c+=h.parts}),t.food+=l,t.parts+=c,t.stats.ferries++,this.note(`Ferry is in: ${[l&&l+" food",c&&c+" parts"].filter(Boolean).join(" and ")}.`,"good"),this.checkGoal(),this.emit("ferry")}}if(t.plan&&e>=23){t.plan=!1;let a=this.prepareAll();this.note(a.ok?"The crew has secured the bay for the night.":a.msg,a.ok?"good":"warn")}t.van>0&&t.van--,++t.tick>=40&&(t.tick=0,this.endDay())}endDay(){let t=this.s,e=t.today,i=this.summer;for(let u of pi)this.owned(u)&&this.pay(this.upkeepOf(u),"upkeep");t.hand&&this.pay($c,"wages"),t.me.job&&this.working&&!this.live&&this.finishWork(null),this.liveDay(),t.loan>0&&(t.loan--,this.pay(t.loanDay||50,"loan"));let s=this.repParts(),r=s.reduce((u,p)=>u+p[1],0)/s.length,o=Pi(1+r*4-Math.min(.8,e.lost*.015),1,5);t.rep=Pi(t.rep+(o-t.rep)*(i?.07:.025),1,5);let a=u=>Object.values(u).reduce((p,x)=>p+x,0),l=a(e.in),c=a(e.out);t.hist.push({d:t.day,i:Rn(l),e:Rn(c),c:Rn(t.cash)}),t.hist.length>30&&t.hist.shift();let h=Math.floor(t.day/10),d=t.months[t.months.length-1];(!d||d.k!==h)&&(d={k:h,i:0,e:0,x:0},t.months.push(d),t.months.length>24&&t.months.shift()),d.i+=Rn(l-(e.in.loan||0)),d.e+=Rn(c-(e.out.invest||0)),d.x+=Rn(e.out.invest||0),d.c=Rn(t.cash),t.stats.best=Math.max(t.stats.best,Rn(l-c+(e.out.invest||0))),this.wild&&t.stats.survived++,this.emit("dayend",{net:Rn(l-c),day:t.day}),t.day++,t.wx.shift(),this.rollTo(),t.cash<this.limit&&(t.over=!0,this.emit("over")),this.startDay(),this.checkGoal(),t.day%120===60&&this.emit("winter"),t.day%120===0&&this.emit("year",{year:this.year-1}),this.emit("newday"),this.emit("change")}checkGoal(){let t=x0[this.s.goal];!t||this.s.over||t.test(this)&&(this.s.goal++,t.reward&&this.earn(t.reward,"goals"),this.emit("goal",{g:t}))}goal(){return x0[this.s.goal]}},ju={fleet:"Bike service",riva:"Riva and piers",workshop:"The Workshop",bikes:"Bike shop",konoba:"Local Konoba"},w_=9,x0=[{t:"Find a job",d:"The season has started and everyone needs hands. Pick your first job.",open:"work",reward:0,test:n=>!!n.s.me.job||n.s.me.shifts>0},{t:"Work a shift yourself",d:"When your shift begins, tap Step in. You earn more than on a routine day.",open:"work",reward:30,test:n=>n.s.me.played>0},{t:"Put \u20AC600 aside",d:"Work, eat, sleep, repeat. Watch your energy.",open:"me",reward:40,test:n=>n.s.cash>=600},{t:"Become handy",d:"Reach the second skill level in any job.",open:"work",reward:50,test:n=>n.topSkill()>=2},{t:"Save \u20AC1,500 for winter",d:"From November there is almost no work. Living costs go on.",open:"ledger",reward:60,test:n=>n.s.cash>=1500},{t:"Get through the winter",d:"Take shifts in the shop, see friends, wait for May.",open:"me",reward:150,test:n=>n.s.day>=120},{t:"Become skilled",d:"Third skill level. Owners start to notice you.",open:"work",reward:100,test:n=>n.topSkill()>=3},{t:"Stay for two summers",d:"Nobody sells to a stranger. Show that you belong here.",open:"village",reward:200,test:n=>n.year>=3},{t:"Buy your first business",d:"You know the work and the people know you. See what is for sale.",open:"village",reward:300,test:n=>n.owner},{t:"Order spare parts",d:"You have 4 parts. Order at least 8 more by ferry.",open:"supplies",reward:60,test:n=>n.s.stats.ferries+n.s.stats.vans>0||n.incoming("parts")>=8},{t:"Make your first repair",d:"Things wear out. Put a job on the Workshop list.",open:"workshop",reward:60,test:n=>n.s.stats.repairs>0},{t:"Secure the bay",d:"Watch the forecast. Before Bura hits, secure what is yours.",open:"storm",reward:100,test:n=>n.s.stats.prepared>=2},{t:"Buy the Konoba",d:"The heart of the Riva. It takes an expert and a full purse.",open:"konoba",reward:400,test:n=>n.owned("konoba")},{t:"Serve 60 guests",d:"Order food and keep the kitchen stocked every evening.",open:"supplies",reward:150,test:n=>n.s.stats.guests>=60},{t:"Upgrade the Workshop",d:"Level 2 repairs faster. You will need it in winter.",open:"workshop",reward:200,test:n=>n.lvl("workshop")>=2},{t:"Reach 3.8 stars",d:"See what guests think of the bay.",open:"rep",reward:300,test:n=>n.s.rep>=3.8},{t:"Own all three",d:"Workshop, bikes and Konoba under one name.",open:"village",reward:1e3,test:n=>pi.every(t=>n.owned(t))},{t:"Grow the Konoba to level 4",d:"Yacht crews want a proper terrace.",open:"konoba",reward:1500,test:n=>n.lvl("konoba")>=4},{t:"Reach 4.5 stars",d:"Make this the best bay on the coast.",open:"rep",reward:2500,test:n=>n.s.rep>=4.5}];var S_={note:'<path d="M6 3.500h12v17l-3-1.800-3 1.800-3-1.800-3 1.800zM9 8h6M9 11.500h6M9 15h3.500"/>',pot:'<path d="M5 10h14v6.500a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM3 10h18M9 6.500c0-1.500 1.200-1.500 1.200-3M13.500 6.500c0-1.500 1.200-1.500 1.200-3"/>',plate:'<path d="M4 16h16M6 16a6 6 0 0 1 12 0M12 10V8.500M3.500 19.500h17"/>',fish:'<path d="M3 12c3-5 9-6 13-1.500L21 7v10l-5-3.500C12 18 6 17 3 12z"/><circle cx="8" cy="11" r=".9" fill="currentColor"/>',flame:'<path d="M12 3c1 4 5 5.500 5 10.500a5 5 0 0 1-10 0c0-2 1-3 2-4.500.5 1.500 1.200 2 2 2.200C10.500 8 11 5.500 12 3z"/>',helmet:'<path d="M4 15a8 8 0 0 1 16 0v1.500H4zM12 7v5M7.500 8.500l1.500 4M16.500 8.500l-1.500 4M4 19.500h9"/>',pump:'<circle cx="12" cy="14" r="6"/><circle cx="12" cy="14" r="1.500"/><path d="M12 8V3.500M9.500 3.500h5"/>',heart:'<path d="M12 20s-7.500-4.500-7.500-10A4.300 4.300 0 0 1 12 7.200 4.300 4.300 0 0 1 19.500 10c0 5.500-7.500 10-7.500 10z"/>',me:'<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.8-4 3.700-6 7.500-6s6.700 2 7.500 6"/>',home:'<path d="M4 11.500L12 4.500l8 7M6 10v10h12V10M10 20v-5.500h4V20"/>',hands:'<path d="M4 8h16v11.500H4zM9 8V5h6v3M4 13h16"/>',moon:'<path d="M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z"/>',spark:'<path d="M13.500 3L5.500 13.500h5.500L10 21l8.500-11H13z" fill="currentColor" stroke-width="1"/>',euro:'<path d="M18 6.5A7.5 7.5 0 1 0 18 17.5"/><path d="M4 10.4h9M4 13.6h8"/>',star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9L3.500 9.700l5.900-.8z"/>',shield:'<path d="M12 3l7.500 2.800v5.400c0 4.600-3 8-7.500 9.800-4.500-1.800-7.500-5.200-7.500-9.800V5.800z"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',pause:'<path d="M8.500 5v14M15.500 5v14" stroke-width="3"/>',play:'<path d="M8 5l11 7-11 7z" fill="currentColor"/>',bike:'<circle cx="6" cy="16" r="3.700"/><circle cx="18" cy="16" r="3.700"/><path d="M6 16l3.800-7h5.400L18 16M9.800 9l3.400 7H6M8.300 7h2.500M15.200 9l-.7-2.500H17"/>',fork:'<path d="M7 3v7a2.500 2.500 0 0 0 5 0V3M9.500 3v18M17 21V3c-2 1-3 3.500-3 6.500V13h3"/>',wrench:'<path d="M14.700 6.300a4.600 4.600 0 0 1 5.600-1.500l-3 3 .4 2.500 2.500.4 1.400-1.400a4.600 4.600 0 0 1-6.300 4.700L8.500 20.800a2.200 2.200 0 0 1-3.200-3.200l6.800-6.800a4.600 4.600 0 0 1 2.600-4.500z"/>',bread:'<path d="M4 11c0-3 3.500-5 8-5s8 2 8 5c0 1.200-.8 2-2 2v5H6v-5c-1.200 0-2-.8-2-2zM9.500 9.500l1 2M14 9.500l1 2"/>',boat:'<path d="M3 15h18l-2.500 5h-13zM11 12V3l7 9zM8.500 12V7L5 12z"/>',bed:'<path d="M3 19V6M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-8v6M6.500 12.500a1.600 1.600 0 1 0 0-3.200 1.600 1.600 0 0 0 0 3.200z"/>',crate:'<path d="M4 8l8-4 8 4v8.500L12 21l-8-4.500zM4 8l8 4.300L20 8M12 12.300V21"/>',gear:'<circle cx="12" cy="12" r="3.200"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200"/>',ferry:'<path d="M3 14h18l-2 5H5zM6 14V9.500h12V14M9 9.500V6h5v3.500"/>',van:'<path d="M3 16V7h11v9M14 10h4l3 3v3h-2.500M9.500 16h5"/><circle cx="7" cy="16.800" r="2"/><circle cx="16.800" cy="16.800" r="2"/>',wind:'<path d="M3 9h11a2.700 2.700 0 1 0-2.600-3.500M3 13h15.500a2.700 2.700 0 1 1-2.600 3.500M3 17h7"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M18.400 5.600L17 7M7 17l-1.400 1.400"/>',cloud:'<path d="M7 18a4 4 0 0 1-.4-8 5.500 5.500 0 0 1 10.600 1.300A3.400 3.400 0 0 1 17 18z"/>',bolt:'<path d="M7 14a4 4 0 0 1 0-7.500 5.500 5.500 0 0 1 10.300 1.200A3.300 3.300 0 0 1 17 14M12.800 11l-2.600 4.500h3.600L11.500 20"/>',book:'<path d="M5 19V5.500A2 2 0 0 1 7 3.500h12v14H7a2 2 0 0 0-2 2 1.800 1.800 0 0 0 1.800 1.500H19M9 8h6M9 11.500h4"/>',lock:'<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>',check:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',warn:'<path d="M12 4l9 16H3zM12 10v4.500M12 17.300v.2"/>',up:'<path d="M12 19V6M6 11.500L12 5.500l6 6"/>',flag:'<path d="M6 21V4h11l-2.500 4L17 12H6"/>',sound:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',anchor:'<circle cx="12" cy="5.500" r="2"/><path d="M12 7.500V21M8 11h8M4.500 14a7.500 7.500 0 0 0 15 0"/>',horizon:'<path d="M3 13h18M6 17.500c1.500-1.300 2.500-1.300 4 0s2.500 1.300 4 0 2.500-1.300 4 0M7.500 13a4.500 4.500 0 0 1 9 0M12 4v1.500M5 7l1 1M19 7l-1 1"/>',needle:'<path d="M12 2.500l5 17-5-3.500-5 3.500z" fill="currentColor" stroke="none"/>',eye:'<path d="M4 12l8-7 8 7M6 10.500V20h12v-9.500"/>'},en=(n,t="")=>`<svg class="i ${t}" viewBox="0 0 24 24" aria-hidden="true">${S_[n]||""}</svg>`,y0={sunny:"sun",jugo:"cloud",bura:"wind",storm:"bolt"},Ju=n=>n==="f"?'<svg class="face" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" fill="#7fc3cf"/><path d="M9 34c-1-12-1-25 11-25s12 13 11 25z" fill="#7a5230"/><circle cx="20" cy="7.500" r="4" fill="#7a5230"/><path d="M7 42c1-9 6-12 13-12s12 3 13 12z" fill="#f6f1e4"/><rect x="17" y="25" width="6" height="7" rx="3" fill="#d29f76"/><ellipse cx="20" cy="20" rx="7.200" ry="8.600" fill="#e2b48c"/><path d="M12.500 18c1-5 5-7 9-7 3.500 0 5.800 2.500 6 7-3-1-5-2.500-6.500-4.500-2 2.500-5 4-8.500 4.500z" fill="#7a5230"/><circle cx="17.200" cy="20.500" r="1" fill="#2a1d16"/><circle cx="22.800" cy="20.500" r="1" fill="#2a1d16"/><path d="M17.500 24.600c1.500 1.300 3.500 1.300 5 0" stroke="#a8584a" stroke-width="1.200" fill="none" stroke-linecap="round"/></svg>':'<svg class="face" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" fill="#f0c46f"/><path d="M6 42c1-9 6-12 14-12s13 3 14 12z" fill="#2f7f86"/><rect x="16.500" y="25" width="7" height="7.500" rx="3" fill="#d29f76"/><ellipse cx="20" cy="19.500" rx="7.800" ry="9" fill="#e2b48c"/><path d="M11.500 18c-.6-7 3-10 8.500-10s9.300 3 8.500 10c-1-3-2.200-4.300-3.500-5-3.500 1-7 .8-10 0-1.500 1-2.600 2.500-3.500 5z" fill="#4a3122"/><circle cx="17" cy="20" r="1" fill="#2a1d16"/><circle cx="23" cy="20" r="1" fill="#2a1d16"/><path d="M17 24.500c1.800 1.400 4.200 1.400 6 0" stroke="#a8584a" stroke-width="1.200" fill="none" stroke-linecap="round"/></svg>';var Se,er,Sr={},Ma=!0,Zc,v0=6,E_={sunny:[.1,.012,0],jugo:[.2,.06,.02],bura:[.22,.2,0],storm:[.3,.2,.16]};function Ku(n){Ma=n,er&&er.gain.setTargetAtTime(n?.8:0,Se.currentTime,.1)}function _0(){if(Se){Se.state!=="running"&&!document.hidden&&Se.resume();return}try{Se=new(window.AudioContext||window.webkitAudioContext)}catch{return}er=Se.createGain(),er.gain.value=Ma?.8:0,er.connect(Se.destination),Zc=Se.createBuffer(1,Se.sampleRate*3,Se.sampleRate);let n=Zc.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;let t=(e,i,s,r,o)=>{let a=Se.createBufferSource();a.buffer=Zc,a.loop=!0;let l=Se.createBiquadFilter();l.type=e,l.frequency.value=i,l.Q.value=s;let c=Se.createGain();c.gain.value=0;let h=Se.createGain();h.gain.value=1-o;let d=Se.createOscillator(),u=Se.createGain();return d.frequency.value=r,u.gain.value=o,d.connect(u),u.connect(h.gain),d.start(),a.connect(l),l.connect(h),h.connect(c),c.connect(er),a.start(Math.random()),{g:c,b:l}};Sr.sea=t("lowpass",520,.3,.13,.45),Sr.wind=t("bandpass",430,2.2,.21,.4),Sr.rain=t("highpass",2600,.2,.07,.1),ye.g=Se.createGain(),ye.g.gain.value=0,ye.g.connect(Se.destination),document.addEventListener("visibilitychange",()=>{document.hidden?Se.suspend():Se.resume()}),jc()}var Qu={theme:"Slow Tide",ljeto:"Ljeto u uvali"},ye={id:"theme",bufs:{},on:!0,vol:.62,src:null,g:null,buf:null,busy:!1};function tf(n){if(ye.on=n,!!Se){if(ye.g.gain.setTargetAtTime(n?ye.vol:0,Se.currentTime,.25),n)jc();else if(ye.src){let t=ye.src;ye.src=null,t.onended=null,t.stop(Se.currentTime+1.2)}}}function ef(n){if(!(!Qu[n]||ye.id===n)&&(ye.id=n,!!Se)){if(ye.src){let t=ye.src,e=Se.createGain();ye.src=null,t.onended=null,t.stop(Se.currentTime+.05)}clearTimeout(ye.w),ye.n=(ye.n||0)+1,ye.busy=!1,jc(.15)}}async function jc(n=.6){if(!ye.on||ye.src||ye.busy)return;ye.busy=!0;let t=ye.id,e=ye.n||0;try{if(!ye.bufs[t]){let i=await fetch(`map/music/${t}.mp3`);if(!i.ok)throw 0;let s=await i.arrayBuffer(),r=window.OfflineAudioContext||window.webkitOfflineAudioContext,o=new r(2,1,32e3);ye.bufs={[t]:await new Promise((a,l)=>{let c=o.decodeAudioData(s,a,l);c&&c.catch&&c.catch(l)})}}if(e!==(ye.n||0))return;if(ye.on){let i=ye.src=Se.createBufferSource();i.buffer=ye.bufs[t],i.connect(ye.g),i.onended=()=>{ye.src=null,jc(14+Math.random()*14)},ye.g.gain.setTargetAtTime(ye.vol,Se.currentTime,.3),i.start(Se.currentTime+n)}}catch{}e===(ye.n||0)&&(ye.busy=!1)}function ba(n,t,e){if(!Se||document.hidden)return;let i=E_[n],s=Se.currentTime,r={sunny:.62,jugo:.46,bura:.36,storm:.2}[n];if(r!==ye.vol&&(ye.vol=r,ye.on&&ye.g.gain.setTargetAtTime(r,s,2.5)),!!Ma&&((ba.a=(ba.a||0)+t)>.5&&(ba.a=0,Sr.sea.g.gain.setTargetAtTime(i[0],s,1.2),Sr.wind.g.gain.setTargetAtTime(i[1],s,1.2),Sr.wind.b.frequency.setTargetAtTime(330+i[1]*1500+Math.random()*160,s,1),Sr.rain.g.gain.setTargetAtTime(i[2],s,1.2)),n==="sunny"&&e<20&&(v0-=t)<0)){v0=9+Math.random()*16;for(let o=0;o<3;o++)Yn(1250-o*60,.22,.014,"triangle",o*.27,820)}}function Yn(n,t,e,i="sine",s=0,r){if(!Se||!Ma)return;let o=Se.currentTime+s,a=Se.createOscillator(),l=Se.createGain();a.type=i,a.frequency.setValueAtTime(n,o),r&&a.frequency.exponentialRampToValueAtTime(r,o+t),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(e,o+.012),l.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(l),l.connect(er),a.start(o),a.stop(o+t+.03)}function Yc(n,t,e){if(!Se||!Ma)return;let i=Se.currentTime,s=Se.createBufferSource(),r=Se.createBiquadFilter(),o=Se.createGain();s.buffer=Zc,r.type="lowpass",r.frequency.setValueAtTime(e,i),r.frequency.exponentialRampToValueAtTime(60,i+n),o.gain.setValueAtTime(t,i),o.gain.exponentialRampToValueAtTime(1e-4,i+n),s.connect(r),r.connect(o),o.connect(er),s.start(i,Math.random()),s.stop(i+n)}var ze={plop:()=>{Yn(330,.16,.05,"sine",0,720),Yc(.22,.12,1400)},meow:()=>{Yn(620,.34,.05,"triangle",0,880),Yn(880,.3,.045,"triangle",.2,520)},dolphin:()=>{for(let n=0;n<4;n++)Yn(1900+n*260,.09,.025,"sine",n*.1,2900)},tap:()=>Yn(620,.07,.05,"triangle"),no:()=>Yn(210,.16,.07,"triangle",0,150),coin:()=>{Yn(990,.1,.05),Yn(1480,.2,.05,"sine",.07)},income:()=>Yn(1180,.09,.016),build:()=>{[392,523,659,784].forEach((n,t)=>Yn(n,.3,.05,"triangle",t*.08))},hammer:()=>{Yc(.08,.35,1800),setTimeout(()=>Yc(.08,.3,1600),170)},goal:()=>{[523,659,784,1047].forEach((n,t)=>Yn(n,.45,.055,"sine",t*.11))},horn:()=>{Yn(155,1.1,.09,"sawtooth"),Yn(196,1.1,.06,"sawtooth")},warn:()=>{Yn(440,.22,.07,"triangle"),Yn(349,.32,.07,"triangle",.24)},thunder:()=>setTimeout(()=>Yc(2.6,.7,420),350+Math.random()*900)},b0=()=>({ctx:Se&&Se.state,playing:!!ye.src,id:ye.id,len:ye.bufs[ye.id]&&ye.bufs[ye.id].duration,gain:ye.g&&ye.g.gain.value});var le=n=>document.getElementById(n),ue=n=>(n<0?"\u2212\u20AC":"\u20AC")+Math.abs(Math.round(n)).toLocaleString("en-GB"),Ii=n=>Math.round(n)+"%",Yi=new Map,On=(n,t)=>{Yi.get(n)!==t&&(Yi.set(n,t),le(n).textContent=t)},Li=(n,t)=>Yi.get(n)!==t?(Yi.set(n,t),le(n).innerHTML=t,!0):!1,xo={workshop:"wrench",bikes:"bike",konoba:"fork",bakery:"bread",boats:"boat",apartments:"bed"},Jc=n=>`<div class="meter"><i class="${n<40?"low":n<70?"mid":""}" style="width:${Math.max(2,n)}%"></i></div>`,Ie=(n,t,e="")=>`<div class="kv"><span>${n}</span><b class="${e}">${t}</b></div>`,M0=(n,t)=>`<span class="dial">${t?en(y0[n]):`<svg class="i" viewBox="0 0 24 24" style="transform:rotate(${qi[n].deg+180}deg)"><path d="M12 2.5l5 17-5-3.500-5 3.500z" fill="currentColor" stroke="none"/></svg>`}</span>`,wa=n=>`${n%10+1} ${wr[Math.floor(n/10)%12]}`;function w0(n){let t=null,e={food:0,parts:0,mode:"ferry"},i=!1,s=!1,r=()=>n.sim;Li("h-star",en("star")),Li("h-shield",en("shield")),Li("h-menu",en("menu")),Li("l-e",en("spark")),Li("l-w",en("heart"));let o={work:["hands","Work"],me:["me","You"],village:["home","Village"],supplies:["crate","Supplies"],storm:["wind","Storm"],ledger:["book","Ledger"]},a="";function l(){let f=r().owner,S=f?"o":"w";if(a===S)return;a=S;let A=f?["work","village","supplies","storm","ledger"]:["work","me","village","ledger"];for(let k of[...Yi.keys()])k.startsWith("d-")&&Yi.delete(k);le("dock").style.gridTemplateColumns=`repeat(${A.length},1fr)`,le("dock").innerHTML=A.map(k=>`<button data-open="${k}">${en(o[k][0])}<span>${o[k][1]}</span><small id="d-${k}"></small><i class="dot" id="dot-${k}" hidden></i></button>`).join(""),document.body.classList.toggle("owner",f)}le("speed").innerHTML=`<button data-act="look" aria-label="Look out to sea">${en("horizon")}</button>`+[[0,en("pause")],[1,"1\xD7"],[2,"2\xD7"],[4,"4\xD7"]].map(([f,S])=>`<button data-speed="${f}" aria-label="${f?f+" times speed":"Pause"}">${S}</button>`).join("");let c=(f,S="")=>`<div class="sh"><h2>${f}${S?`<small>${S}</small>`:""}</h2><button class="ib" data-close aria-label="Close">${en("close")}</button></div>`,h=(f,S,A=!0,k="")=>`<button class="btn ${A?k:"off"}" data-act="${S}">${f}</button>`;function d(f,S){let A=r(),k=A.cond(f),K=A.s.jobs.findIndex(Bt=>Bt.t===f),et=A.jobSpec(f),$=f==="fleet"?"Service":"Repair",j=K>=0?A.s.jobs[K]:null,vt=j?K===0?`In progress, ${Ii((1-j.left/j.h)*100)}`:`Waiting, ${K+1} in line`:k>98?"In top shape":`${et.parts} ${et.parts>1?"parts":"part"}${et.cash?`, ${ue(et.cash)}`:""}, about ${Math.max(1,Math.round(et.hours/on.workshop.speed[Math.max(0,A.lvl("workshop")-1)]))} h`;return`<div class="line"><div><b>${ju[f]} <span style="font-weight:500;color:var(--mute)">${Ii(k)}</span></b>${Jc(k)}<small>${S&&!j?S+" ":""}${vt}</small></div>${j||k>98?"":h($,"repair:"+f,A.s.parts>=et.parts&&A.s.cash>=et.cash,"sm").replace("btn off","btn off sm")}</div>`}function u(f){let S=r(),A=S.lvl(f),k=on[f],K=S.upgradeCost(f);if(!K)return'<div class="sec"><h3>Top level reached</h3><p>Nothing left to build here.</p></div>';let et=(Bt,Pt,Mt)=>`<div>${Bt}<b>${Pt} <em>\u203A ${Mt}</em></b></div>`,$=A-1,j=et("Upkeep a day",ue(k.upkeep[$]),ue(k.upkeep[A])),vt=f==="bikes"?et("Bikes",k.fleet[$],k.fleet[A])+et("Rate",ue(k.rate[$]),ue(k.rate[A]))+j:f==="konoba"?et("Seats",k.seats[$],k.seats[A])+et("Per guest",ue(k.spend[$]),ue(k.spend[A]))+j+et("Food store",S.foodCap(),S.foodCap()+60):et("Repair speed",k.speed[$]+"\xD7",k.speed[A]+"\xD7")+et("Parts saved",Ii(k.partsOff[$]*100),Ii(k.partsOff[A]*100))+j+et("Parts store",S.partsCap(),S.partsCap()+15);return`<div class="sec"><h3>Upgrade to level ${A+1}</h3><div class="up">${vt}</div>${h(`Upgrade <small>${ue(K)}</small>`,"upgrade:"+f,S.s.cash>=K)}</div>`}let p=f=>{let S=r(),A=S.s.biz[f].price;return`<div class="sec"><h3>Prices</h3><div class="seg">${["Low","Fair","Premium"].map((k,K)=>{let et=S.s.biz[f].price;S.s.biz[f].price=K;let $=S.ticket(f);return S.s.biz[f].price=et,`<button class="${K===A?"on":""}" data-act="price:${f}:${K}">${k}<small>${ue($)}</small></button>`}).join("")}</div><p style="margin:9px 0 0;font-size:14px">${["More guests and happier reviews, less from each.","A steady balance.","More from each guest. Works best with a high star rating."][A]}</p></div>`},x=f=>{let S=r().s.me.xp[f],A=r().skill(f);return A>=5?100:(S-_a[A-1])/(_a[A]-_a[A-1])*100},w=f=>`${String(Math.floor(f%24)).padStart(2,"0")}:${f%1?"30":"00"}`;function g(f){let S=r(),A=$e[f],k=S.s.me,K=k.job===f,et=S.shut(f),$=S.skill(f),j=Math.round(S.tipsOf(f)*.6),vt=S.shutFor(f)==="season";return`<div class="job ${K?"on":""}"><div class="line" style="padding:0"><div><b>${A.name}</b><small>${A.place}, ${w(A.from)} to ${w(A.to)}</small></div>${vt?`<small style="text-align:right">${et}</small>`:h(K?"Leave":k.job?"Switch":"Take it","job:"+f,!0,K?"alt sm":"sm")}</div>${vt?"":`<p>${A.text}</p>`}<div class="up" style="margin:0"><div>Pay a day<b>${ue(S.wage(f))}${A.tip?` <em>+ ${vt?"tips":"~"+ue(j)}</em>`:""}</b></div><div>Tires you<b>\u2212${Math.round(A.e*S.heat())}</b></div></div><div class="kv" style="padding-bottom:0"><span>${_r[$-1]}</span><b>${$<5?`Level ${$} of 5`:"Top level"}</b></div><div class="meter"><i style="width:${Math.max(2,x(f))}%"></i></div></div>`}let m=f=>{let S=r(),A=S.canBuy(f);return`<div class="sec"><h3>${A?"It can be yours":"Not for sale to a newcomer"}</h3>${S.terms(f).map(([k,K])=>`<div class="term ${K?"ok":""}">${en(K?"check":"lock")}<span>${k}</span></div>`).join("")}<div style="height:10px"></div>${h(`Buy it <small>${ue(mo[f].price)}</small>`,"buy:"+f,A)}</div>`},b={konoba:"A stone tavern on the Riva. Fish from the grill, tables by the water, and in August not a free chair until eleven.",bikes:"Bikes for the road to the lakes and the forest paths. Busy from breakfast to sunset.",workshop:"Boats, shutters, bike frames: whatever the sea and the wind break is mended here."},T=f=>{let S=r(),A=Object.keys($e).filter(k=>$e[k].at===f);return c(on[f].name,"Owned by a village family")+`<p>${b[f]}</p>${A.length?`<div class="sec">${A.map(g).join("")}</div>`:""}${m(f)}`},y={work(){let f=r(),S=f.s.me,A=$e[S.job],k=f.s.today,K=S.sick?`In bed with a fever, ${S.sick} more ${S.sick>1?"days":"day"}`:A?k.worked?"Done for today":S.off?"Day off":f.shut(S.job)||(f.onShift?"Your shift is on":`Today from ${w(A.from)}`):"You have no job yet",et=f.summer?["waiter","cook","bikes","shop"]:["shop","waiter","cook","bikes"];return c("Work",K)+(A&&!A.winter&&f.working&&f.hour<A.to-1.5&&f.hour>=A.from-.4?h("Step in and work this shift","shift")+'<div style="height:12px"></div>':"")+`<div class="sec">${et.map(g).join("")}</div>`+(A&&!A.winter?`<div class="sec"><button class="line hitrow" data-act="opt:ask"><div><b>Ask me before each shift</b><small>The clock waits a few seconds so you can step in. At 4\xD7 the days run without asking.</small></div><span class="sw ${n.opts.ask?"on":""}"></span></button></div>`:"")},me(){let f=r(),S=f.s.me,A=f.s.today,k=$e[S.job],K=S.energy,et=S.will;return c(S.name||"You",k?`${_r[f.skill(S.job)-1]} ${k.name.toLowerCase()}`:"Looking for work")+`<div class="sec"><div class="kv" style="padding-bottom:0"><span style="color:var(--txt)">Energy</span><b>${Ii(K)}</b></div>${Jc(K)}<p style="font-size:14px">${S.sick?"A fever keeps you in bed.":K<34?"You are running on empty. Keep going like this and you will fall ill.":K<60?"Tired. In August the heat takes even more.":"Rested and quick on your feet."}</p><div class="kv" style="padding-bottom:0"><span style="color:var(--txt)">Spirits</span><b>${Ii(et)}</b></div>${Jc(et)}<p style="font-size:14px;margin-bottom:0">${et<25?"Nothing feels worth it. You earn a fifth less.":et<50?f.summer?"Work, sleep, work. A free day would help.":"Grey days, wind and silence. Go and see friends.":"Life by the sea is good."}</p></div>
      <div class="sec">${k&&!A.worked&&!S.sick?h(S.off?"I will work after all":"Take today off","dayoff",!0,"alt")+'<div style="height:6px"></div>':""}<button class="line hitrow" data-act="tog:rest"><div><b>Rest when worn out</b><small>Takes a day off by itself when energy drops below 38%.</small></div><span class="sw ${S.rest?"on":""}"></span></button><button class="line hitrow" data-act="tog:friends"><div><b>See friends when low</b><small>\u20AC10 for an evening out when spirits drop below 45%.</small></div><span class="sw ${S.friends?"on":""}"></span></button></div>
      <div class="sec">${Ie("Room and food, a day","\u2212"+ue(f.living()))}${Ie("Shifts worked",S.shifts)}${Ie("Worked by hand",S.played)}${S.best?Ie("Best day",ue(S.best)):""}</div>`},village(){let f=r(),S=A=>{let k=f.owned(A),K=on[A].name;return`<button class="line hitrow" data-open="${A}">${en(xo[A])}<div><b>${K}</b><small>${k?`Yours, level ${f.lvl(A)}`:f.canBuy(A)?`You can buy it for ${ue(mo[A].price)}`:`Village family. ${ue(mo[A].price)}`}</small></div>${k?'<b class="tag">Yours</b>':en("eye")}</button>`};return c("Village",`${wa(f.s.day)}, year ${f.year}`)+`<div class="line"><div class="stars">${[1,2,3,4,5].map(A=>en("star",f.s.rep>=A-.25?"f":"")).join("")}</div><button class="btn alt sm" data-open="rep">Guests say</button></div><div class="sec">${pi.map(S).join("")}</div><div class="sec">${Object.keys(tr).map(A=>`<button class="line hitrow" data-open="${A}">${en(xo[A])}<div><b>${tr[A].name}</b><small>Opens in a later version</small></div>${en("lock")}</button>`).join("")}</div>`},bikes(){if(!r().owned("bikes"))return T("bikes");let f=r(),S=f.s.biz.bikes,A=f.s.today,k=f.usableBikes();return c(on.bikes.name,`Level ${S.lvl}, ${on.bikes.fleet[S.lvl-1]} bikes`)+`<div class="sec">${f.s.prep.bikes?Ie("Today","Stowed for the storm"):Ie("Rented today",`${A.bikes} of ${k} ready`)}${Ie("Earned today",ue(A.in.bikes||0))}${Ie("Upkeep a day",ue(f.upkeepOf("bikes")))}</div><div class="sec">${d("fleet","Worn bikes stay in the rack.")}${d("bikes")}</div>${p("bikes")}${u("bikes")}`},konoba(){let f=r(),S=f.s.biz.konoba,A=f.s.today;return S.lvl?c(on.konoba.name,`Level ${S.lvl}, ${f.seats()} seats open`)+`<div class="sec">${Ie("Guests today",`${A.guests} of ${Math.floor(f.seats()*1.5)}`)}${Ie("Earned today",ue(A.in.konoba||0))}${Ie("Food in store",`${f.s.food} of ${f.foodCap()}`,f.s.food<20?"neg":"")}${Ie("Upkeep a day",ue(f.upkeepOf("konoba")))}${f.s.food<25?h("Order food","open:supplies",!0,"alt"):""}</div><div class="sec">${d("konoba")}</div>${p("konoba")}${u("konoba")}`:T("konoba")},workshop(){let f=r(),S=f.s,A=f.owned("workshop");return!A&&!f.owner?T("workshop"):c(on.workshop.name,`${A?`Level ${f.lvl("workshop")}`:"They work for you"}, ${S.jobs.length?S.jobs.length+(S.jobs.length>1?" jobs":" job")+" on the list":"crew is free"}`)+`<div class="sec">${Ie("Spare parts",`${S.parts} of ${f.partsCap()}`,S.parts<5?"neg":"")}${S.parts<8?h("Order parts","open:supplies",!0,"alt"):""}</div><div class="sec">${["fleet","riva","workshop","bikes","konoba"].filter(k=>k==="riva"||f.owned(k==="fleet"?"bikes":k)).map(k=>d(k)).join("")}</div>
      <div class="sec"><button class="line hitrow" data-act="hand"><div><b>Island hand</b><small>${ue($c)} a day. Starts repairs by himself each morning and covers for you on van runs.</small></div><span class="sw ${S.hand?"on":""}"></span></button></div>${A?u("workshop"):m("workshop")}`},supplies(){let f=r(),S=f.s,A=e,k=f.orderCost(A.mode,A.food,A.parts),K=A.food+A.parts>0,et=f.ferryEta(),$=f.forecast(),j=$[et],vt=j.k==="bura"||j.k==="storm",Bt={food:f.foodCap()-S.food-f.incoming("food"),parts:f.partsCap()-S.parts-f.incoming("parts")},Pt=(Ut,O,ct,N)=>`<div class="line">${en(ct)}<div><b>${O}</b><small>${S[Ut]} of ${Ut==="food"?f.foodCap():f.partsCap()} in store${f.incoming(Ut)?`, ${f.incoming(Ut)} on the way`:""}. ${ue(Qs[Ut][A.mode])} each</small></div><div class="step" style="flex:none"><button data-act="cart:${Ut}:${-N}" aria-label="Less">\u2212</button><b>${A[Ut]}</b><button data-act="cart:${Ut}:${N}" aria-label="More">+</button></div></div>`;A.food=Math.max(0,Math.min(A.food,Bt.food)),A.parts=Math.max(0,Math.min(A.parts,Bt.parts));let Mt=A.mode==="ferry"?vt?`<p style="color:#ffc6b3">${qi[j.k].name} is forecast for the delivery day${j.sure<100?` (${j.sure}%)`:""}. A cancelled ferry is refunded, but the goods will not come.</p>`:`<p>Arrives ${et===1?"tomorrow":"in 2 days"} at 10:00. ${j.k==="jugo"?"Jugo may delay it by a day.":"Bura cancels the ferry."}</p>`:`<p>${f.wild?"No ferry today, so the van cannot leave the island.":`Lower prices and stock right away. You are gone for a day: the village runs at ${S.hand?85:50}%.`}</p>`;return c("Supplies","Everything here comes across the sea")+`<div class="seg"><button class="${A.mode==="ferry"?"on":""}" data-act="mode:ferry">Ferry delivery<small>${ue(Qs.ferryFee)} fee</small></button><button class="${A.mode==="van"?"on":""}" data-act="mode:van">Mainland van run<small>${ue(Qs.vanTrip)} trip</small></button></div><div style="padding:8px 0">${Pt("food","Food","fork",10)}${Pt("parts","Spare parts","gear",4)}</div>${Mt}${h(K?`${A.mode==="ferry"?"Place order":"Send the van"} <small>${ue(k)}</small>`:"Choose food or parts","order",K&&S.cash>=k&&!(A.mode==="van"&&(f.wild||S.van>0)))}${S.orders.length?`<div class="sec" style="margin-top:14px"><h3>On the way</h3>${S.orders.map(Ut=>Ie([Ut.food&&Ut.food+" food",Ut.parts&&Ut.parts+" parts"].filter(Boolean).join(", "),wa(Ut.day)+(Ut.late?", late":""))).join("")}</div>`:""}`},storm(){let f=r(),S=f.s,A=f.forecast(),k=f.prepIds(),K=k.every(j=>S.prep[j]),et=k.filter(j=>!S.prep[j]).reduce((j,vt)=>j+Mr[vt].cost,0),$=A[1].k==="bura"||A[1].k==="storm";return c("Storm watch",`Bay condition ${Ii(f.integrity())}`)+`<div class="days">${A.map((j,vt)=>`<div class="w-${j.k}">${M0(j.k)}<b>${qi[j.k].name}</b><small>${["Today","Tomorrow",j.sure+"% sure"][vt]}</small><small>${qi[j.k].kts} kn ${qi[j.k].from}</small></div>`).join("")}</div><p style="margin:12px 0 4px">${qi[$?A[1].k:A[0].k].text}</p>
      <div class="sec">${k.map(j=>`<button class="line hitrow" data-act="prep:${j}"><div><b>${Mr[j].name}</b><small>${ue(Mr[j].cost)}. ${Mr[j].text}</small></div><span class="sw ${S.prep[j]?"on":""}"></span></button>`).join("")}<p style="font-size:14px;margin:6px 0 12px">Damage starts at 9:00. The crew opens everything again on the first calm morning.</p>
      ${K?h("Everything is secured","none",!1):(()=>{let j=Pt=>h(`Secure everything now <small>${ue(et)}</small>`,"prepall",!0,Pt),vt=Pt=>h(S.plan?"Planned for 23:00. Tap to cancel":`Secure tonight at 23:00 <small>${ue(et)}</small>`,"plan",!0,Pt),Bt='<div style="height:8px"></div>';return f.wild?j("")+Bt+vt("alt"):vt("")+Bt+j("alt")})()}</div><div class="sec">${d("riva","A damaged Riva keeps guests away.")}</div>`},ledger(){let f=r(),S=f.s,A=S.today,k={bikes:"Bike rentals",konoba:"Konoba",goals:"Goal rewards",refund:"Refunds",loan:"Bank loan",invest:"Upgrades",repairs:"Repairs",supplies:"Supplies",storm:"Storm prep",upkeep:"Upkeep",wages:"Wages",work:"Your pay",tips:"Tips",living:"Room and food",friends:"Evening out",doctor:"Doctor",home:"Unplanned"},K=Object.entries(A.in).map(([$,j])=>Ie(k[$],"+"+ue(j))).join("")+Object.entries(A.out).map(([$,j])=>Ie(k[$],"\u2212"+ue(j),"neg")).join(""),et=f.summer?Ie("Days until winter",f.daysToWinter())+Ie(f.owner?"Winter upkeep, 60 days":"Living through winter, 60 days",ue(f.owner?(f.upkeep()-br.summer)*.76*60+br.winter*60:br.winter*60)):Ie("Days until 1 May",f.daysToSummer())+Ie("Cash lasts",S.cash>0?Math.floor(S.cash/f.upkeep())+" days":"Overdrawn",S.cash/f.upkeep()<f.daysToSummer()?"neg":"");return c("Ledger",`${wa(S.day)}, year ${f.year}`)+`<div class="sec">${Ie("In the bank",ue(S.cash),S.cash<0?"neg":"")}${Ie("Due at midnight","\u2212"+ue(f.upkeep()))}${et}${S.loan?Ie("Loan, days left",S.loan):""}</div><div class="sec"><h3>Today</h3>${K||"<p>Nothing booked yet.</p>"}</div>${S.months.length?`<div class="sec"><h3>By month</h3>${M(S.months.slice(-12))}</div>`:""}${!S.loanUsed&&S.cash<(f.owner?600:60)?`<div class="sec"><h3>${f.owner?"Bank loan":"Borrow from friends"}</h3><p>${f.owner?"\u20AC3,000 now, \u20AC50":"\u20AC600 now, \u20AC9"} a day for 80 days. Only once.</p>${h("Take the loan","loan",!0,"alt")}</div>`:""}<div class="sec log"><h3>Harbour log</h3>${S.log.slice(0,14).map($=>`<div class="${$.tone}"><span>${$.d%10+1} ${wr[Math.floor($.d/10)%12].slice(0,3)}</span>${$.text}</div>`).join("")||"<p>Quiet so far.</p>"}</div>`},rep(){let f=r(),S=f.s.rep;return c("Reputation","More stars bring more guests")+`<div class="line"><div class="stars">${[1,2,3,4,5].map(A=>en("star",S>=A-.25?"f":"")).join("")}</div><b style="font-size:22px">${S.toFixed(1)}</b></div><div class="sec">${f.repParts().map(([A,k])=>`<div class="kv" style="padding-bottom:0"><span style="color:var(--txt)">${A}</span><b>${Ii(k*100)}</b></div>${Jc(k*100)}`).join("")}${f.s.today.lost?`<p>${f.s.today.lost} guests turned away today.</p>`:""}</div>`},goal(){let f=r().goal();return f?c(f.t,f.reward?`Reward ${ue(f.reward)}`:"")+`<p>${f.d}</p>${h({work:"See the jobs",me:"See how you are",village:"Open the village",supplies:"Open supplies",bikes:"Open the bike shop",storm:"Open storm watch",konoba:"Go to the Konoba",workshop:"Open the Workshop",rep:"See what guests think",ledger:"Open the ledger"}[f.open],"open:"+f.open)}`:c("All goals reached","The bay is yours")+"<p>More of the village opens in the next version.</p>"},menu(){let f=n.opts;return c("Menu",`SeaPalace ${n.version}`)+`<div class="sec"><button class="line hitrow" data-act="opt:sound"><div><b>Sound</b><small>Sea, wind and weather</small></div><span class="sw ${f.sound?"on":""}"></span></button><button class="line hitrow" data-act="opt:music"><div><b>Music</b><small>Tap a tune to play it</small></div><span class="sw ${f.music?"on":""}"></span></button><div class="seg" style="margin:2px 0 8px">${Object.entries(Qu).map(([S,A])=>`<button class="${f.song===S&&f.music?"on":""}" data-act="song:${S}">${A}</button>`).join("")}</div><button class="line hitrow" data-act="opt:hold"><div><b>Pause while a panel is open</b><small>Plan in peace. Turn off for a harder game.</small></div><span class="sw ${f.hold?"on":""}"></span></button></div>
      <div class="sec"><h3>Graphics</h3><div class="seg">${["low","medium","high"].map(S=>`<button class="${f.q===S?"on":""}" data-act="q:${S}">${S[0].toUpperCase()+S.slice(1)}</button>`).join("")}</div><p style="margin:9px 0 0;font-size:14px">Resolution adapts by itself to keep the picture smooth. Changing this reloads the game, your progress is saved.</p><div style="height:10px"></div>${h("Run speed test <small>35 seconds</small>","bench",!0,"alt")}</div>
      <div class="sec"><h3>Language</h3><div class="seg">${[["en","English"],["sl","Sloven\u0161\u010Dina"]].map(([S,A])=>`<button class="${n.lang===S?"on":""}" data-act="lang:${S}">${A}</button>`).join("")}</div></div>
      <div class="sec"><h3>How the bay works</h3><p>You start as a pair of hands. From May to October there is work every day: take a job, step into your shifts, mind your energy and save. From November to April the bay is empty and only the shop needs help. After two full summers, with skill and savings, you can buy a business and run it through storms and winters.</p></div>
      <div class="sec"><a class="rx" href="https://raxdev-apps.github.io/" target="_blank" rel="noopener"><strong>RX</strong><span><b>More from RAXDEV</b><br>Games, apps and tools</span></a></div>${h("Start over","restart",!0,"alt")}<p style="font-size:13px;margin:14px 0 0;color:var(--mute)">Map data \xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" style="color:inherit">OpenStreetMap contributors</a>. Heights from <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noopener" style="color:inherit">Terrain Tiles</a>. Stone and roof materials from <a href="https://polyhaven.com" target="_blank" rel="noopener" style="color:inherit">Poly Haven</a>.</p>`}};for(let f of Object.keys(tr))y[f]=()=>c(tr[f].name,"Boarded up for now")+`<p>${tr[f].text}</p><p>Opens in the next version of the village.</p>`;function M(f){let S=Math.max(1,...f.map(A=>Math.max(A.i,A.e)));return`<div class="bars">${f.map(A=>`<div title="${wr[A.k%12]}: in ${ue(A.i)}, out ${ue(A.e)}"><i style="height:${A.i/S*100}%"></i><i style="height:${A.e/S*100}%"></i></div>`).join("")}</div><div class="xl">${f.map(A=>`<span>${wr[A.k%12].slice(0,f.length>7?1:3)}</span>`).join("")}</div><div class="key"><span>Income</span><span>Running costs</span></div>`}function E(f){if(!y[f])return;let S=t===f;t=f,f==="supplies"&&!S&&_(),Yi.delete("sheet-in"),Li("sheet-in",y[f]()),le("sheet-in").scrollTop=0,le("sheet").classList.add("open"),le("sheet").setAttribute("aria-hidden","false"),document.querySelectorAll("#dock button").forEach(A=>A.classList.toggle("on",A.dataset.open===f)),n.onPanel(f)}function L(){t&&(t=null,le("sheet").classList.remove("open"),le("sheet").setAttribute("aria-hidden","true"),document.querySelectorAll("#dock .on").forEach(f=>f.classList.remove("on")),n.onPanel(null))}function _(){let f=r(),S=f.s;e.mode="ferry";let A=f.owned("konoba")?Math.min(f.foodCap()-S.food-f.incoming("food"),Math.ceil(Math.min(f.demand("konoba","sunny"),on.konoba.seats[f.lvl("konoba")-1]*1.5)*2.5)-S.food-f.incoming("food")):0;for(e.food=Math.max(0,Math.round(A/10)*10),e.parts=Math.max(0,Math.min(f.partsCap()-S.parts-f.incoming("parts"),12-S.parts-f.incoming("parts"))),e.parts=Math.ceil(e.parts/4)*4;f.orderCost("ferry",e.food,e.parts)>S.cash&&e.food+e.parts>0;)e.food>=10?e.food-=10:(e.food=0,e.parts=Math.max(0,e.parts-4))}function R(){if(!t)return;if(i){s=!0;return}let f=le("sheet-in").scrollTop;Li("sheet-in",y[t]())&&(le("sheet-in").scrollTop=f)}function C(f){let S=r(),[A,k,K]=f.split(":"),et={ok:!0};if(A==="open")return E(k);if(A==="job")et=S.takeJob(k);else if(A==="winterjob")et=S.takeJob("shop"),B();else if(A==="dayoff")et=S.dayOff();else if(A==="tog")et=S.toggle(k);else if(A==="song"){n.setOpt("song",k),ze.tap();return}else if(A==="lang"){k!==n.lang&&n.setOpt("lang",k);return}else if(A==="shift"){n.startShift();return}else if(A==="skip"){n.ask=0,ze.tap(),tt();return}else if(A==="endshift"){n.endShift(!0);return}else if(A==="spot"){n.shift&&!n.shift.tap(+k)&&ze.no();return}else if(A==="unwho"){ze.tap(),n.leave();return}else if(A==="pick"){kt(k);return}else if(A==="choose"){let $=(le("p-name").value||"").trim().slice(0,14)||Xt[n.pick];le("pick").hidden=!0,ze.build(),n.choose(n.pick,$);return}if(A==="cart"){let $=k==="food"?S.foodCap()-S.s.food-S.incoming("food"):S.partsCap()-S.s.parts-S.incoming("parts"),j=e[k];e[k]=Math.max(0,Math.min($,e[k]+ +K)),j===e[k]&&+K>0?et={ok:!1,msg:"The store has no more room."}:ze.tap()}else if(A==="mode")e.mode=k,ze.tap();else if(A==="order")et=S.order(e.mode,e.food,e.parts),et.ok&&(e.food=e.parts=0);else if(A==="repair")et=S.repair(k);else if(A==="upgrade")et=S.upgrade(k);else if(A==="buy")et=S.buy(k);else if(A==="price")et=S.setPrice(k,+K);else if(A==="prep")et=S.prepare(k,!S.s.prep[k]);else if(A==="prepall")et=S.prepareAll();else if(A==="plan")et=S.planNight();else if(A==="hand")et=S.toggleHand();else if(A==="bench"){n.startBench();return}else if(A==="copybench"){let $=le("bench-t");(navigator.clipboard?navigator.clipboard.writeText($.textContent):Promise.reject()).then(()=>F("Result copied"),()=>{let j=getSelection(),vt=document.createRange();$.style.userSelect="text",$.style.webkitUserSelect="text",vt.selectNodeContents($),j.removeAllRanges(),j.addRange(vt),F("Select and copy the text")});return}else if(A==="look"){L(),n.look(),ze.tap();return}else if(A==="loan")et=S.takeLoan(),et.ok&&B();else if(A==="opt"||A==="q")n.setOpt(A==="q"?"q":k,A==="q"?k:!n.opts[k]),ze.tap();else if(A==="restart"){H('<h2>Start over?</h2><p>This deletes your bay and begins again on 1 May. It cannot be undone.</p><button class="btn" data-act="closemodal">Keep my bay</button><button class="btn alt" data-act="wipe">Delete and start over</button>');return}else if(A==="closemodal")B();else if(A==="wipe"){B(),L(),n.newGame();return}else if(A==="play"){n.play(k==="new");return}et.msg&&F(et.msg,et.ok?"":"bad"),!et.ok&&et.msg&&ze.no(),R(),tt()}addEventListener("pointerdown",()=>{i=!0,n.unlock()},!0),addEventListener("click",()=>n.unlock(),!0);let P=()=>{i=!1,s&&(s=!1,setTimeout(R,60))};addEventListener("pointerup",P,!0),addEventListener("pointercancel",P,!0),document.addEventListener("click",f=>{let S=f.target.closest("[data-act],[data-open],[data-close],[data-speed]");S&&(S.dataset.act?C(S.dataset.act):"close"in S.dataset?(ze.tap(),L()):S.dataset.speed?(ze.tap(),n.setSpeed(+S.dataset.speed)):(ze.tap(),t===S.dataset.open?L():E(S.dataset.open)))}),addEventListener("keydown",f=>{if(f.target.tagName==="INPUT"){f.key==="Enter"&&C("choose");return}f.key==="Escape"?L():f.key===" "&&f.target===document.body?(f.preventDefault(),n.setSpeed(n.speed?0:n.last||1)):"124".includes(f.key)&&n.mode==="play"&&f.key.length===1&&n.setSpeed(+f.key)});function F(f,S=""){let A=document.createElement("div");A.className="toast "+S,A.textContent=f;let k=le("toasts");for(;k.children.length>1;)k.firstChild.remove();k.append(A),setTimeout(()=>A.remove(),2900)}function H(f){le("modal").innerHTML=`<div class="card" role="dialog" aria-modal="true">${f}</div>`,le("modal").hidden=!1,n.onModal(!0)}function B(){le("modal").hidden||(le("modal").hidden=!0,n.onModal(!1))}function U(){let f=r(),S=f.owner,A=S?f.upkeep()*60:br.winter*60,k=f.s.cash;H(`<h2>Winter is here</h2><p>${S?"The last guests are gone. Until 1 May the bay lives on savings, and most of the storms come now.":"The last ferry with guests has left and your job left with it. Until 1 May you live on what you saved."}</p><div class="sec">${Ie("In the bank",ue(k))}${Ie(S?"Upkeep, 60 days":"Room and food, 60 days","\u2212"+ue(A))}${Ie("Left over",ue(k-A),k<A?"neg":"")}</div><p>${S?k<A?"You are short. The bank lends once.":"You can make it, if you secure the bay before each Bura.":"The village shop needs a hand four days a week. It pays little, but it keeps you warm and among people."}</p>${S?"":'<button class="btn" data-act="winterjob">Take the shop job</button>'}<button class="btn ${S?"":"alt"}" data-act="closemodal">${S?"Into the winter":"I will manage on savings"}</button>`)}function Z(f){let S=r(),A=S.s.months.slice(-12),k=K=>A.reduce((et,$)=>et+$[K],0);H(`<h2>Year ${f} survived</h2><p>It is 1 May. The first ferry with guests is on its way.</p>${M(A)}<div class="sec" style="margin-top:14px">${Ie("Income",ue(k("i")))}${Ie("Running costs","\u2212"+ue(k("e")))}${k("x")?Ie("Invested in the village","\u2212"+ue(k("x"))):""}${Ie("In the bank",ue(S.s.cash))}${Ie("Shifts worked",S.s.me.shifts)}${Ie("Best skill",_r[S.topSkill()-1])}${Ie("Storm days so far",S.s.stats.survived)}</div><button class="btn" data-act="closemodal">Start year ${f+1}</button>`)}function q(f,S){let A=Math.min(...f.map(K=>K.fps)),k=A>=55?"Smooth everywhere":A>=40?"Good, with room to improve":A>=28?"Playable, but not smooth":"Too slow on this device";H(`<h2>${k}</h2><p>Average frames per second, and the slowest one percent.</p><div class="sec">${f.map(K=>Ie(K.n,`${Math.round(K.fps)} <span style="color:var(--mute);font-weight:500">/ ${Math.round(K.low)}</span>`,K.fps<40?"neg":"")).join("")}</div><pre id="bench-t"></pre><button class="btn" data-act="copybench">Copy result</button><button class="btn alt" data-act="closemodal">Back to the bay</button>`),le("bench-t").textContent=[`SeaPalace ${n.version} speed test`,...f.map(K=>`${K.n}: ${Math.round(K.fps)} fps, low ${Math.round(K.low)}`),`Graphics: ${S.q}, ${S.fx}`,`Picture: ${S.size}, scale ${S.scale}`,`Load: ${S.calls[0]} calls, ${Math.round(S.calls[1]/1e3)}k triangles`,`GPU: ${S.gpu}`,`Device: ${S.device}`].join(`
`)}function st(){let f=r();H(`<h2>${f.owner?"The bank has closed the account":"You cannot pay the room"}</h2><p>You are ${ue(-f.s.cash)} in debt on ${wa(f.s.day)}, year ${f.year}. ${f.owner?`The limit is ${ue(-f.limit)}.`:"The landlady is kind, but not that kind."}</p>${f.s.loanUsed?"":`<button class="btn" data-act="loan">${f.owner?"Take a \u20AC3,000 loan and go on":"Borrow \u20AC600 from friends"}</button>`}<button class="btn ${f.s.loanUsed?"":"alt"}" data-act="wipe">Start again on 1 May</button>`)}function tt(){let f=r(),S=f.s,A=S.today,k=f.hour,K=Mt=>Object.values(Mt).reduce((Ut,O)=>Ut+O,0),et=K(A.in)-(A.in.loan||0)-K(A.out)+(A.out.invest||0);On("h-cash",ue(S.cash)),On("h-net",et?(et>0?"+":"")+ue(et):"today"),le("h-net").classList.toggle("neg",et<0),le("h-cash").classList.toggle("neg",S.cash<0),l();let $=S.me;Li("h-ava",Ju($.g)),le("h-ava").hidden=!$.g;for(let[Mt,Ut]of[["b-e",$.energy],["b-w",$.will]]){let O=Math.round(Ut);Yi.get(Mt)!==O&&(Yi.set(Mt,O),le(Mt).style.transform=`scaleX(${Math.max(.03,O/100)})`,le(Mt).className=O<34?"low":O<60?"mid":"")}On("h-rep",S.rep.toFixed(1));let j=f.integrity();On("h-int",Ii(j)),le("h-int").parentNode.classList.toggle("bad",j<60),On("h-date",wa(S.day)),On("h-time",`${String(Math.floor(k%24)).padStart(2,"0")}:00`),On("h-season",f.summer?`${f.daysToWinter()} days to winter`:`${f.daysToSummer()} days to summer`);let vt=f.forecast();Li("fc",vt.map((Mt,Ut)=>`<span class="w-${Mt.k}">${M0(Mt.k)}<span><small>${Ut===0?qi[Mt.k].kts+" kn":Ut===1?"Tomorrow":Mt.sure+"% likely"}</small><b>${Mt.k==="storm"?"Storm":qi[Mt.k].name}</b></span></span>`).join(""));let Bt=f.goal();Li("goal",Bt?`${en("flag")}<span><b>${Bt.t}</b><small>${Bt.reward?`Reward ${ue(Bt.reward)}`:"Tap to begin"}</small></span>`:`${en("check")}<span><b>All goals reached</b></span>`);let Pt=$e[$.job];On("d-work",$.sick?"Ill":Pt?$.off?"Day off":S.today.worked?"Done":f.shut($.job)?"Closed":f.onShift?"On shift":w(Pt.from):"No job"),On("d-village",f.owner?`${pi.filter(Mt=>f.owned(Mt)).length} yours`:`Year ${f.year}`),On("d-ledger",ue(-f.upkeep())+"/d"),le("dot-work").hidden=!(!$.job&&!$.sick&&(f.summer||S.day%120<110)),le("dot-village").hidden=!pi.some(Mt=>f.canBuy(Mt))&&!(f.owner&&["riva",...pi.filter(Mt=>f.owned(Mt))].some(Mt=>f.cond(Mt)<60&&!S.jobs.some(Ut=>Ut.t===Mt))),f.owner?(On("d-supplies",f.owned("konoba")?`${S.food} / ${S.parts}`:`${S.parts} parts`),On("d-storm",f.prepIds().every(Mt=>S.prep[Mt])?"Secured":S.plan?"23:00":"Open"),le("dot-supplies").hidden=!(f.owned("konoba")&&S.food+f.incoming("food")<20||S.parts+f.incoming("parts")<3),le("dot-storm").hidden=!(!f.prepIds().every(Mt=>S.prep[Mt])&&!S.plan&&vt.slice(0,2).some(Mt=>Mt.k==="bura"||Mt.k==="storm"))):On("d-me",Ii($.energy)),lt(vt)}function lt(f){let S=r(),A=S.s,k=le("alert");if(n.ask>0&&!t){let vt=$e[A.me.job];k.hidden=!1,k.className="glass ask",Li("alert",`${en(xo[vt.at])}<p><b>Your shift is starting</b>${vt.name}, ${vt.place}</p><button class="btn alt sm" data-act="skip">Routine</button><button class="btn sm" data-act="shift">Step in</button><i class="cd"></i>`);return}if(k.className!=="glass"&&(k.className="glass"),!S.owner){k.hidden=!0;return}let K=S.prepIds().every(vt=>A.prep[vt])||A.plan,et=f[0].k==="bura"||f[0].k==="storm"?0:f[1].k==="bura"||f[1].k==="storm"?1:-1,$=et>=0&&!K&&!(et===0&&S.hour>20)&&!t,j=le("alert");j.hidden===$&&(j.hidden=!$),$&&(j.classList.toggle("storm",f[et].k==="storm"),Li("alert",`${en("warn")}<p><b>${qi[f[et].k].name} ${et?"tomorrow":"is here"}</b>${et?"Secure the bay tonight.":"Damage grows by the hour."}</p>${et?'<button class="btn sm" data-act="plan">Secure tonight</button>':'<button class="btn sm" data-act="prepall">Secure now</button>'}`))}function at(){let f=r();le("needle").style.left=((f.s.day%120+f.s.tick/40)/120*100).toFixed(2)+"%"}function At(f){document.querySelectorAll("#speed button").forEach(S=>S.classList.toggle("on",+S.dataset.speed===f))}let Ct={},bt={x:0,y:0,on:!1};for(let f of Object.keys(xo)){let S=document.createElement("button");S.className="pin",S.dataset.open=f,S.setAttribute("aria-label",(on[f]||tr[f]).name),le("pins").append(S),Ct[f]={el:S,k:""}}function Ft(){let f=r(),S=f.s;for(let A in Ct){let k="",K=xo[A],et=0,$=$e[S.me.job];if(tr[A]){let vt=$&&$.at===A;k=vt?"mine":"locked",K=vt?xo[A]:"lock"}else f.owned(A)?((S.biz[A].cond<60||A==="bikes"&&f.cond("fleet")<45||A==="konoba"&&S.food<10)&&(k="need"),A==="workshop"&&S.jobs.length&&(et=Math.round((1-S.jobs[0].left/S.jobs[0].h)*12)/12||.04)):k=$&&$.at===A?"mine":f.canBuy(A)?"sale":"other";let j=k+K+et;Ct[A].k!==j&&(Ct[A].k=j,Ct[A].el.className="pin "+k,Ct[A].el.innerHTML=`<span>${en(K)}</span>${et?`<i><svg viewBox="0 0 42 42"><circle cx="21" cy="21" r="19.500" pathLength="100" stroke-dasharray="${et*100} 100"/></svg></i>`:""}`)}}function Nt(f){for(let S in Ct){let A=Ct[S];f.project(S,bt),bt.on!==A.on&&(A.on=bt.on,A.el.style.display=bt.on?"":"none"),bt.on&&(A.el.style.transform=`translate3d(${bt.x.toFixed(1)}px,${bt.y.toFixed(1)}px,0)`)}}let rt=Array.from({length:6},()=>{let f=document.createElement("div");return f.className="pop",le("fx").append(f),f}),ot=0,Et={};function Wt(f,S){Et[f]=(Et[f]||0)+S}function Lt(f){for(let S in Et){if(f.project(S,bt),bt.on){let A=rt[ot++%rt.length];A.innerHTML=`<b>+${ue(Et[S])}</b>`,A.style.opacity=1,A.style.transform=`translate3d(${bt.x+14}px,${bt.y-34}px,0)`,ze.income()}delete Et[S]}}let Xt={f:"Mara",m:"Luka"};function Ee(){le("title").classList.add("gone"),setTimeout(()=>{le("title").hidden=!0},520);for(let S of["hud","low","dock","pins","alert"])le(S).hidden=!0;fe();let f=le("pick");f.hidden=!1,f.innerHTML=`<div class="p-top"><h2>Who are you?</h2><p>You step off the last ferry in April with one bag and ${ue(r().s.me.g||n.pickNew?280:r().s.cash)}.</p></div><div class="p-card glass"><div class="p-two">${["f","m"].map(S=>`<button data-act="pick:${S}" id="p-${S}">${Ju(S)}<b>${S==="f"?"Woman":"Man"}</b></button>`).join("")}</div><label>Name<input id="p-name" maxlength="14" autocomplete="off" autocapitalize="words" spellcheck="false" value="${Xt.f}"></label><button class="btn" data-act="choose">Start the season</button></div>`,kt(n.pick,1)}function fe(){t&&(t=null,le("sheet").classList.remove("open"),le("sheet").setAttribute("aria-hidden","true"),n.held=!1)}function kt(f,S){let A=le("p-name"),k=A.value&&A.value!==Xt.f&&A.value!==Xt.m;n.pick=f,k||(A.value=Xt[f]);for(let K of["f","m"])le("p-"+K).classList.toggle("on",K===f);S||ze.tap()}let Ot=Array.from({length:8},(f,S)=>{let A=document.createElement("button");return A.className="spot",A.dataset.act="spot:"+S,A.style.display="none",le("fx").append(A),{el:A,k:""}}),gt={waiter:"Tap a table: take the order, bring the food, collect the bill.",cook:"Tap to put fish on. Take it off when the ring turns gold.",bikes:"Tap a guest to hand out a bike, then check it when it comes back."};function qt(f){let S=$e[f.job];Yi.delete("shift"),le("shift").hidden=!1,le("shift").innerHTML=`<div class="row"><div style="flex:1"><b>${S.name}</b><small id="sh-t"></small></div><div class="sc"><b id="sh-n">0</b><small>served</small></div><div class="sc"><b id="sh-l">0</b><small>lost</small></div>${S.tip?'<div class="sc"><b id="sh-m">\u20AC0</b><small>tips</small></div>':""}<button class="ib" data-act="endshift" aria-label="Leave the shift">${en("close")}</button></div><div class="sbar"><i id="sh-b"></i></div>`;for(let A of["sh-t","sh-n","sh-l","sh-m","b-se"])Yi.delete(A);F(gt[f.job])}function he(f,S){On("sh-n",String(S.served)),On("sh-l",String(S.lost)),le("sh-m")&&On("sh-m",ue(S.tips)),On("sh-t",`${r().hour<10?"0":""}${Math.floor(r().hour%24)}:00, energy ${Ii(S.energy)}${S.tired?", exhausted":""}`),le("sh-b").style.transform=`scaleX(${(S.left/S.o.len).toFixed(3)})`;for(let A=0;A<8;A++){let k=S.spots[A],K=Ot[A],et=k&&S.step(k),$=et&&et.icon;$&&f.projectAt(k.p.x,(k.p.y||.5)+(S.job==="cook"?1.15:1.25),k.p.z,bt);let j=!!($&&bt.on);if(K.v!==j&&(K.v=j,K.el.style.display=j?"":"none"),!j)continue;let vt=k.t/k.T,Bt=S.queue.indexOf(A),Pt="spot "+(et.tap?vt>.65?"hot":"ask":"wait")+(et.sharp?" gold":"")+(Bt>=0?" q":""),Mt=Math.round((et.tap?1-vt:vt)*40)/40,Ut=Pt+et.icon+Bt+Mt;K.k!==Ut&&(K.c!==Pt+et.icon+Bt&&(K.c=Pt+et.icon+Bt,K.el.className=Pt,K.el.innerHTML=`<span>${en(et.icon)}</span><i><svg viewBox="0 0 54 54"><circle cx="27" cy="27" r="24.500" pathLength="100"/></svg></i>${Bt>=0?`<em>${Bt+1}</em>`:""}`),K.el.querySelector("circle").setAttribute("stroke-dasharray",`${Mt*100} 100`),K.k=Ut),K.el.style.transform=`translate3d(${bt.x.toFixed(1)}px,${bt.y.toFixed(1)}px,0)`,K.x=bt.x,K.y=bt.y}}function Kt(f,S,A=""){let k=Ot[f],K=rt[ot++%rt.length];K.innerHTML=`<b class="${A}">${S}</b>`,K.style.opacity=1,K.style.transform=`translate3d(${(k.x||0)-18}px,${(k.y||0)-46}px,0)`}function te(f,S,A){le("shift").hidden=!0;for(let $ of Ot)$.v=!1,$.el.style.display="none";for(let $ of rt)$.style.opacity=0;if(!A)return;let k=r(),K=S.quality,et=$e[f.job];H(`<h2>${K>.85?"What a shift":K>.6?"Good work":"A rough one"}</h2><p>${K>.85?"The boss pours you a glass and says nothing. That is praise.":K>.6?"Sore feet, honest money.":S.lost>S.served?"Too many guests left. Start with those whose ring is shortest.":"You got through it."}</p><div class="sec">${Ie("Pay",ue(A.wage))}${et.tip?Ie("Tips","+"+ue(A.tips)):""}${Ie(f.job==="cook"?"Plates out":f.job==="bikes"?"Rentals finished":"Tables served",S.served)}${S.lost?Ie("Lost",S.lost,"neg"):""}${Ie("Energy spent","\u2212"+Math.round(A.energy),k.s.me.energy<34?"neg":"")}${Ie("Energy left",Ii(k.s.me.energy),k.s.me.energy<34?"neg":"")}</div>${A.up?`<p><b>${et.name}: ${_r[A.up-1].toLowerCase()}.</b> Better pay and more patience from guests.</p>`:""}<button class="btn" data-act="closemodal">Go home</button>`),K>.6&&ze.goal()}function ee(f){let S=$e[f.job];n.speed<4&&F(`${S.name}: ${ue(f.wage)}${f.tips?` and ${ue(f.tips)} tips`:""}`,"good")}let X=["Anna","Jonas","Claire","Marco","Sofie","Erik","Nina","Tom","Giulia","Peter","Emma","Lukas","Zo\xE9","Ivan","Katja","Hugo","Maja","Oliver","Lea","Matej"],Me=["Vienna","Munich","Ljubljana","Lyon","Milan","Zagreb","Prague","Bergen","Ghent","Leeds","Krak\xF3w","Graz"],xe={waiter:["Toni","Waiter. Twelve tables, two hands."],waiter2:["Petra","Waitress. Knows every order by heart."],cook:["Ante","Grill cook. Thirty summers by the fire."],mech:["Iva","Mechanic. Every bike leaves with good brakes."],smith:["Stipe","Craftsman. Mends what the sea breaks."],clerk:["Marija","Runs the village shop."],old:["Nono Frane","Watches the sea and always knows the weather."]};function D(f){let S=le("who");if(!f){S.hidden=!0;return}let A,k;if(xe[f])[A,k]=xe[f];else{let K=f[0],et=+f.slice(1)||0,$=[["Mica","Harbour cat. Knows when the fish comes in."],["Bepo","Harbour cat. Sleeps through every storm."],["Luce","Harbour cat. Owns three houses, pays for none."],["\u0160ime","Harbour cat. Friends with the cook."]];if(K==="c"){[A,k]=$[et%4],S.innerHTML=`<div><b>${A}</b><small>${k}</small></div><button class="ib" data-act="unwho" aria-label="Back to the bay">${en("close")}</button>`,S.hidden=!1;return}A=X[(et*7+K.charCodeAt(0))%X.length];let j=Me[(et*5+3)%Me.length];k={w:`On holiday from ${j}`,s:`From ${j}. Hungry after a day at sea`,b:`From ${j}. Not moving until sunset`,r:`From ${j}. Off to the lakes by bike`,g:`Just stepped ashore, from ${j}`,q:`From ${j}. The water is perfect`,k:"Local kid. Jumps until dark"}[K]||"In the bay today"}S.innerHTML=`<div><b>${A}</b><small>${k}</small></div><button class="ib" data-act="unwho" aria-label="Back to the bay">${en("close")}</button>`,S.hidden=!1}return{pickScreen:Ee,pickSet:kt,shiftStart:qt,shiftFrame:he,shiftDone:te,spotPop:Kt,paid:ee,who:D,benchResult:q,show:E,hide:L,refresh:R,hud:tt,toast:F,modal:H,closeModal:B,winter:U,year:Z,over:st,needle:at,speed:At,pinState:Ft,placePins:Nt,income:Wt,flushPops:Lt,get open(){return t},get modalOpen(){return!le("modal").hidden},title(f){le("title").classList.remove("boot"),le("t-act").innerHTML=f?`<button class="btn" data-act="play">Continue <small>${f}</small></button><button class="btn alt" data-act="restart">New game</button>`:'<button class="btn" data-act="play:new">Open the bay</button>'},enter(){le("title").classList.add("gone"),setTimeout(()=>{le("title").hidden=!0},520);for(let f of["hud","low","dock","pins"])le(f).hidden=!1},bar(f){le("t-bar").style.transform=`scaleX(${f})`}}}var A_="en",R0="seapalace.save.v1",C0="seapalace.settings",P0=n=>{try{return JSON.parse(localStorage.getItem(n))}catch{return null}},I0=(n,t)=>{try{localStorage.setItem(n,JSON.stringify(t))}catch{}},St={version:"0.6.5",lang:A_,music:b0,mode:"title",speed:1,last:1,held:!1,modal:!1,opts:Object.assign({sound:!0,music:!0,song:"theme",hold:!0,q:p0()},P0(C0)||{}),bench:null,startBench:N_,sim:null,look:()=>be.lookOut(),unlock:_0,setSpeed:Aa,setOpt:L0,newGame:O_,play:af,pickNew:!0,choose:(...n)=>C_(...n),startShift:()=>P_(),endShift:n=>N0(n),leave:()=>{ce.who(null),be.home()},shift:null,ask:0,onPanel:R_,onModal:k_},be,ce,Sa=0,Qc=0,S0=0,E0=0,T0=0;function of(){St.sim.on((n,t)=>{n==="income"?ce.income(t.id,t.v):n==="note"?t.tone!=="info"&&ce.toast(t.text,t.tone==="good"?"good":t.tone==="bad"?"bad":""):n==="goal"?(ze.goal(),ce.toast(`${t.g.t}: done.${t.g.reward?` +\u20AC${t.g.reward}`:""}`,"good")):n==="warning"?(ze.warn(),St.speed>1&&Aa(1)):n==="ferry"?ze.horn():n==="repaired"?ze.hammer():ze[n]&&ze[n](),n==="paid"&&(t.res||ce.paid(t)),n==="winter"&&ce.winter(),n==="year"&&ce.year(t.year),n==="over"&&ce.over(),(n==="newday"||n==="build")&&fs()})}function fs(){St.mode==="play"&&I0(R0,St.sim.s)}function Aa(n){St.speed=n,n&&(St.last=n),ce.speed(n)}function L0(n,t){if(St.opts[n]=t,I0(C0,St.opts),n==="sound"&&Ku(t),n==="music"&&tf(t),n==="song"&&(ef(t),St.opts.music||L0("music",!0)),n==="lang"){try{localStorage.setItem("seapalace.lang",t)}catch{}fs(),location.reload()}n==="q"&&(fs(),location.reload()),ce.refresh()}function R_(n){St.held=!!n&&St.opts.hold,n?(ce.who(null),n==="me"&&be.life.P.find("me")>=0?be.followPerson("me"):be.focus(n,!0)):St.mode==="play"&&!St.shift&&be.home()}function D0(n){St.mode="pick",St.pickNew=n,St.pick="f",ce.pickScreen(),be.stageView()}function C_(n,t){St.pickNew&&(St.sim=new go,of());let e=St.sim.s.me;e.g=n,e.name=t,af(!1),St.pickNew&&ce.toast(`Welcome to the bay, ${t}`,"good")}function P_(){let n=St.sim,t=n.s.me.job;if(!n.working||St.shift||!be.life.PLACES[t]||!be.life.PLACES[t].spots.length)return;St.ask=0,ce.hide(),ce.who(null),St.speed||Aa(1),n.live=!0;let e=$e[t],i=0;for(;i<40&&qc(i/40)<e.to;)i++;let s=St.shift=new Wc(t,be.life.PLACES[t],{level:n.skill(t),energy:n.s.me.energy,heat:n.heat(),busy:.7+n.tipsOf(t)/$e[t].tip*.4,tip:n.tipsOf(t)*.085});s.a=n.s.tick,s.b=Math.max(i,s.a+1),s.day=n.s.day,document.body.classList.add("onshift"),be.workView(t),ce.shiftStart(s),ze.build()}function N0(n){let t=St.shift,e=St.sim;if(!t)return;let i=t.result();n&&(i.quality*=Math.min(1,t.t/t.o.len)),St.shift=null,e.live=!1,document.body.classList.remove("onshift");let s=e.finishWork(i);be.home(),ce.shiftDone(t,i,s),fs()}function I_(n){let t=St.shift,e=St.sim;t.update(n);let i=Math.min(t.b,t.a+(t.b-t.a)*t.t/t.o.len);for(;e.s.tick<i&&e.s.day===t.day&&e.s.tick<39;)e.tickOnce();for(let s of t.events.splice(0))s.k==="paid"?(ze.coin(),ce.spotPop(s.i,s.v?"+"+L_(s.v):"Done")):s.k==="tap"?ze.tap():s.k==="lost"||s.k==="mistake"?(ze.no(),ce.spotPop(s.i,s.k==="mistake"?"Dropped it":t.job==="cook"?"Burnt":"Left","bad")):s.k==="early"&&ce.spotPop(s.i,"Not yet","bad");t.over&&N0()}var L_=n=>"\u20AC"+(n%1?n.toFixed(2):n),D_=n=>{let t=n.s.me,e=$e[t.job];return e&&!e.winter&&n.working&&n.hour>=e.from-.4&&n.hour<e.to-1.5},th=[["Whole bay, midday",12,"sunny"],["Waterfront, afternoon",15.5,"sunny"],["Street close up",11,"sunny"],["Mega storm",14,"storm"],["Sunset over the sea",19.6,"sunny"]];function N_(){ce.closeModal(),ce.hide(),St.bench={i:0,t:-.7,ms:[],out:[]},document.body.classList.add("bench")}function U_(n){let t=St.bench;if(t){if(t.t+=n/1e3,t.t>0&&t.ms.push(n),t.t>=6){let e=t.ms.slice().sort((s,r)=>s-r),i=e.reduce((s,r)=>s+r,0)/e.length;if(t.out.push({n:th[t.i][0],fps:1e3/i,low:1e3/e[Math.min(e.length-1,Math.floor(e.length*.99))]}),t.ms=[],t.t=-.7,++t.i>=th.length)return F_()}be.fly(t.i,Math.max(0,Math.min(1,t.t/6)))}}function F_(){let n=St.bench.out;St.bench=null,document.body.classList.remove("bench"),be.home(!0);let t=be.renderer.domElement;ce.benchResult(n,{device:(navigator.userAgent.match(/\(([^)]+)\)/)||[])[1]||"",gpu:be.gpu(),size:`${t.width} \xD7 ${t.height}`,scale:Math.round(be.scale*100)+"%",q:St.opts.q,fx:be.fx,calls:be.calls()})}function k_(n){St.modal=n}function O_(){D0(!0)}function af(n){if(n||!St.sim.s.me.g)return D0(!!n);St.mode="play",yo.snap=!0,ce.enter(),ce.hud(),ce.pinState(),Aa(1),be.home(),fs(),St.sim.s.over&&ce.over()}var yo={hour:9,wx:"sunny",crowd:0,riders:0,parked:0,tables:0,diners:0,beach:0,anchor:0,tours:0,pax:!1,fish:!0,ferry:!0,small:!0,pace:1,moored:0,spin:!1,me:{},stage:null,biz:{workshop:{},bikes:{},konoba:{}}},B_={sunny:1,jugo:.6,bura:.14,storm:.02},Ea=(n,t,e,i)=>Math.max(0,Math.min(1,(n-t)/i,(e-n)/i)),A0={konoba:n=>n<6?5:1,bikes:n=>n<6?3:1,workshop:()=>2};function z_(n,t){let e=St.sim,i=e.s,s=St.mode==="title"||St.mode==="pick"||!!St.bench,r=St.bench?th[St.bench.i][1]:St.mode==="pick"?17.2:s?18.7:qc(Math.min(.9999,(i.tick+n)/40)),o=St.bench?th[St.bench.i][2]:s?"sunny":e.weather,a=s?3:e.month,l=yo,c=B_[o],h=Xc[a];l.hour=r,l.wx=o,l.spin=St.mode==="title"&&!St.bench,l.pace=s?4:Math.max(1,t),l.crowd=s?.8:(.05+h*.95)*c*Ea(r,6.5,24.5,2.5)*(.6+i.rep*.08);let d=i.biz.bikes.lvl,u=d||h>.15&&c>.5,p=d?i.today.bikes:Math.round(h*13*c*Ea(r,8,19,2)),x=on.bikes.fleet[(d||3)-1],w=s?5:r>8&&r<19&&!i.prep.bikes?Math.min(10,Math.ceil(p*.6)):0;l.riders=w,l.parked=i.prep.bikes||o==="storm"?0:!d&&!u&&!s?3:Math.max(0,x-(r<19?p:0));let g=i.biz.konoba.lvl,m=s?3:g||A0.konoba(a),b=m&&!i.prep.konoba&&(g||s||o!=="storm");l.tables=b?[0,4,6,8,10,12][m]:0,l.diners=s?12:b?Math.min(l.tables*2,Math.round((g?e.demand("konoba"):(78*h+6)*c)/4*(Ea(r,17.8,23.6,1)+.4*Ea(r,11.8,14.8,.6)))):0,g&&i.food<=0&&!s&&(l.diners=0),l.beach=h*(o==="sunny"?1:o==="jugo"?.2:0)*Ea(r,8.5,20,1.6),h<.3&&(l.beach=0);let T=o==="storm"?.2:o==="bura"?.45:o==="jugo"?.75:1;l.anchor=s?.85:(h*.98+.01)*T,l.moored=Math.min(1,h*1.1+.04)*(o==="storm"?.35:o==="bura"?.6:1),l.tours=s?.9:(o==="sunny"?h:o==="jugo"?h*.4:0)*(r>7.5&&r<21?1:.3),l.pax=s||h>.45&&(o==="sunny"||o==="jugo"),l.fish=o==="sunny"||o==="jugo",l.ferry=o==="sunny"||o==="jugo",l.small=s||!i.prep.riva,l.open=!!b&&(r>11&&r<23.6||s),l.bikesOpen=s||u&&r>7.5&&r<19&&!i.prep.bikes,l.smith=s||r>7.5&&r<18&&o!=="storm"&&o!=="bura",l.shop=r>7&&r<20&&o!=="storm",l.oldman=o==="sunny"&&r>7&&r<21,l.stage=St.mode==="pick"?St.pick:null;{let y=l.me,M=i.me;y.g=St.mode==="play"?M.g:null,y.shift=St.shift,y.job=M.job||St.shift&&St.shift.job,y.on=!St.shift&&e.onShift,y.home=!St.shift&&(r>23.4||r<7||M.sick>0||o==="storm")}for(let y in l.biz){let M=l.biz[y];M.lvl=s?Math.max(1,i.biz[y].lvl):i.biz[y].lvl||A0[y](a),M.cond=s||!i.biz[y].lvl?100:i.biz[y].cond,M.stowed=y==="konoba"?i.prep.konoba:i.prep.bikes}return l}var sf=24/40;function rf(n,t){St.shift&&!St.modal&&!St.held&&I_(n),St.mode==="play"&&!St.shift&&!St.bench&&St.speed>0&&St.speed<4&&!St.held&&!St.modal&&St.opts.ask&&St.asked!==St.sim.s.day&&D_(St.sim)&&(St.asked=St.sim.s.day,St.ask=8,ze.goal()),St.ask>0&&!St.modal&&!St.held&&(St.ask-=n,St.ask<=0&&(St.ask=0));let e=St.mode==="play"&&!St.shift&&!St.ask&&!St.held&&!St.modal&&!St.bench&&St.speed>0&&!St.sim.s.over,i=e?St.speed:0;if(e){Sa+=n*i;let s=0;for(;Sa>=sf&&s++<8;)if(Sa-=sf,St.sim.tickOnce(),St.modal||St.sim.s.over){Sa=0;break}}be.update(n,z_(Sa/sf,i),t),yo.snap=!1,ba(yo.wx,n,yo.hour),St.shift&&ce.shiftFrame(be,St.shift),St.mode==="play"&&(ce.placePins(be),(S0+=n)>.25&&(S0=0,ce.hud(),ce.pinState(),ce.needle(),ce.refresh()),(E0+=n)>.45&&(E0=0,ce.flushPops(be)),(T0+=n)>20&&(T0=0,fs()))}function U0(n){if(requestAnimationFrame(U0),St.frozen)return;let t=n-Qc;Qc=n,be.adapt(t),U_(t),rf(Math.min(.05,t/1e3)),be.render()}document.addEventListener("visibilitychange",()=>{document.hidden&&fs(),Qc=performance.now()});addEventListener("pagehide",fs);async function H_(){let n=()=>new Promise(i=>{let s=setTimeout(i,60);requestAnimationFrame(()=>setTimeout(()=>{clearTimeout(s),i()},0))});document.getElementById("title").classList.add("boot"),document.documentElement.classList.toggle("hq",St.opts.q==="high"&&!matchMedia("(pointer:coarse)").matches),Ku(St.opts.sound),tf(St.opts.music),ef(St.opts.song);let t=P0(R0);St.opts.ask=St.opts.ask!==!1,St.sim=new go(t&&t.v===1?t:null),ce=w0(St),of(),ce.bar(.3),await n();try{be=await m0(document.getElementById("world"),St.opts.q,"map/",i=>ce.bar(.3+i*.45))}catch(i){console.error(i),document.getElementById("t-line").textContent=/map|fetch|webp|png/i.test(i.message)?"The map could not be loaded. Check the connection and reload.":"This device cannot show 3D graphics. Try another browser, or turn on hardware acceleration.",document.getElementById("t-act").innerHTML="";return}be.onPick=i=>{if(!(St.mode!=="play"||St.shift)){if(i==="sea"){if(ze.plop(),!ce.open&&!be.following)return;i=null}i?(ze.tap(),ce.show(i)):(ce.hide(),be.following&&(ce.who(null),be.home()))}},be.onBolt=ze.thunder,be.fauna.onSight=()=>{if(St.mode!=="play"||St.shift||St.bench)return;ze.dolphin();let i=St.sim.cheer(4,"dolphins");ce.toast("Dolphins in the bay!"+(i?" Spirits +4":""),"good")},be.onGone=()=>{St.mode!=="play"||St.shift||(ce.open?be.focus(ce.open,!0):(ce.who(null),be.home()))},be.onPerson=i=>{if(St.mode==="pick"){(i==="mef"||i==="mem")&&ce.pickSet(i[2]);return}if(!(St.mode!=="play"||St.shift)){if(i[0]==="c"&&+i[1]>=0){ze.meow(),be.fauna.pet(+i[1]),St.sim.cheer(2,"cat")&&ce.toast("Spirits +2","good"),ce.hide(),ce.who(i),be.followPerson(i);return}if(ze.tap(),ce.hide(),i==="me")return ce.show("me");ce.who(i),be.followPerson(i)}};let e=be.renderer.domElement;e.addEventListener("webglcontextlost",i=>{i.preventDefault(),fs()}),e.addEventListener("webglcontextrestored",()=>location.reload()),ce.bar(.8),await n(),rf(.016,!0),be.render(),ce.bar(1),await n(),ce.title(t&&t.v===1?`${t.day%10+1} ${wr[Math.floor(t.day/10)%12]}, year ${Math.floor(t.day/120)+1}`:""),Qc=performance.now(),location.hash==="#test"&&(St.frozen=!0,window.SP={app:St,get eng(){return be},ui:ce,step:rf,view:yo}),requestAnimationFrame(U0)}H_();})();
