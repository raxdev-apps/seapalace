(()=>{var ki={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},zi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Lu=0,Ac=1,Du=2;var os=1,Uu=2,Zs=3,Vi=0,Qe=1,ei=2,ni=0,gi=1,Js=2,Rc=3,Cc=4,Ro=5;var ls=100,Nu=101,Fu=102,Ou=103,Bu=104,ku=200,Co=201,zu=202,Vu=203,$r=204,Pc=205,Hu=206,Gu=207,Wu=208,Xu=209,qu=210,$u=211,Yu=212,Zu=213,Ju=214,Xa=0,qa=1,$a=2,ks=3,Ya=4,Za=5,Ja=6,Ka=7,Po=0,Ku=1,ju=2,Hn=0,Ic=1,Lc=2,Dc=3,Yr=4,Uc=5,Nc=6,Fc=7;var Oc=300,Hi=301,cs=302,Io=303,Lo=304,Zr=306,kn=1e3,Kn=1001,ja=1002,Ze=1003,Qu=1004;var Jr=1005;var Oe=1006,Do=1007;var ii=1008;var pn=1009,Bc=1010,kc=1011,Ks=1012,Uo=1013,Gn=1014,An=1015,fn=1016,No=1017,Fo=1018,js=1020,zc=35902,Vc=35899,Hc=1021,Gc=1022,mn=1023,Qn=1026,Gi=1027,Oo=1028,Bo=1029,Wi=1030,ko=1031;var zo=1033,Kr=33776,jr=33777,Qr=33778,ta=33779,Vo=35840,Ho=35841,Go=35842,Wo=35843,Xo=36196,qo=37492,$o=37496,Yo=37488,Zo=37489,ea=37490,Jo=37491,Ko=37808,jo=37809,Qo=37810,tl=37811,el=37812,nl=37813,il=37814,sl=37815,rl=37816,al=37817,ol=37818,ll=37819,cl=37820,hl=37821,ul=36492,fl=36494,dl=36495,pl=36283,ml=36284,na=36285,gl=36286;var Sr=2300,Qa=2301,Ga=2302,vc=2303,_c=2400,yc=2401,Mc=2402;var tf=3200;var xl=0,ef=1,xi="",rn="srgb",wr="srgb-linear",Er="linear",ge="srgb";var Wa=7680;var nf=519,sf=512,rf=513,af=514,vl=515,of=516,lf=517,_l=518,cf=519,hf=35044,ia=35048;var Wc="300 es",Bn=2e3,zs=2001;function vp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _p(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uf(){let i=Tr("canvas");return i.style.display="block",i}var jh={},Vs=null;function Xc(...i){let t="THREE."+i.shift();Vs?Vs("log",t,...i):console.log(t,...i)}function ff(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=ff(i);let t="THREE."+i.shift();if(Vs)Vs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=ff(i);let t="THREE."+i.shift();if(Vs)Vs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function is(...i){let t=i.join(" ");t in jh||(jh[t]=!0,qt(...i))}function df(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var pf={[Xa]:qa,[$a]:Ja,[Ya]:Ka,[ks]:Za,[qa]:Xa,[Ja]:$a,[Ka]:Ya,[Za]:ks},zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qh=1234567,Mr=Math.PI/180,Hs=180/Math.PI;function Qs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function qc(i,t){return(i%t+t)%t}function yp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Mp(i,t,e){return i!==t?(e-i)/(t-i):0}function br(i,t,e){return(1-e)*i+e*t}function bp(i,t,e,n){return br(i,t,1-Math.exp(-e*n))}function Sp(i,t=1){return t-Math.abs(qc(i,t*2)-t)}function wp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ep(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Tp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ap(i,t){return i+Math.random()*(t-i)}function Rp(i){return i*(.5-Math.random())}function Cp(i){i!==void 0&&(Qh=i);let t=Qh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Pp(i){return i*Mr}function Ip(i){return i*Hs}function Lp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Dp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Up(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Np(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),f=r((t-n)/2),h=a((t-n)/2),p=r((n-t)/2),x=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*f,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*x,l*p,o*c);break;case"YXY":i.set(l*p,o*u,l*x,o*c);break;case"ZYZ":i.set(l*x,l*p,o*u,o*c);break;default:qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Os(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function cn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var sa={DEG2RAD:Mr,RAD2DEG:Hs,generateUUID:Qs,clamp:ie,euclideanModulo:qc,mapLinear:yp,inverseLerp:Mp,lerp:br,damp:bp,pingpong:Sp,smoothstep:wp,smootherstep:Ep,randInt:Tp,randFloat:Ap,randFloatSpread:Rp,seededRandom:Cp,degToRad:Pp,radToDeg:Ip,isPowerOfTwo:Lp,ceilPowerOfTwo:Dp,floorPowerOfTwo:Up,setQuaternionFromProperEuler:Np,normalize:cn,denormalize:Os},jc=class jc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};jc.prototype.isVector2=!0;var Ft=jc,un=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],p=r[a+1],x=r[a+2],M=r[a+3];if(f!==M||l!==h||c!==p||u!==x){let m=l*h+c*p+u*x+f*M;m<0&&(h=-h,p=-p,x=-x,M=-M,m=-m);let d=1-o;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);d=Math.sin(d*y)/b,o=Math.sin(o*y)/b,l=l*d+h*o,c=c*d+p*o,u=u*d+x*o,f=f*d+M*o}else{l=l*d+h*o,c=c*d+p*o,u=u*d+x*o,f=f*d+M*o;let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+u*f+l*p-c*h,t[e+1]=l*x+u*h+c*f-o*p,t[e+2]=c*x+u*p+o*h-l*f,t[e+3]=u*x-o*f-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"YXZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"ZXY":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"ZYX":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"YZX":this._x=h*u*f+c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f-h*p*x;break;case"XZY":this._x=h*u*f-c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f+h*p*x;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+o+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Qc=class Qc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $l.copy(this).projectOnVector(t),this.sub($l)}reflect(t){return this.sub($l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Qc.prototype.isVector3=!0;var N=Qc,$l=new N,tu=new un,th=class th{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],p=n[5],x=n[8],M=s[0],m=s[3],d=s[6],y=s[1],b=s[4],_=s[7],S=s[2],w=s[5],I=s[8];return r[0]=a*M+o*y+l*S,r[3]=a*m+o*b+l*w,r[6]=a*d+o*_+l*I,r[1]=c*M+u*y+f*S,r[4]=c*m+u*b+f*w,r[7]=c*d+u*_+f*I,r[2]=h*M+p*y+x*S,r[5]=h*m+p*b+x*w,r[8]=h*d+p*_+x*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,p=c*r-a*l,x=e*f+n*h+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=f*M,t[1]=(s*c-u*n)*M,t[2]=(o*n-s*a)*M,t[3]=h*M,t[4]=(u*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=p*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yl.makeScale(t,e)),this}rotate(t){return is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yl.makeRotation(-t)),this}translate(t,e){return is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};th.prototype.isMatrix3=!0;var Jt=th,Yl=new Jt,eu=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nu=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fp(){let i={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?Er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return is("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return is("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wr]:{primaries:t,whitePoint:n,transfer:Er,toXYZ:eu,fromXYZ:nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:eu,fromXYZ:nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var oe=Fp();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ss,to=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ss===void 0&&(Ss=Tr("canvas")),Ss.width=t.width,Ss.height=t.height;let s=Ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Tr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Op=0,Gs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zl(s[a].image)):r.push(Zl(s[a]))}else r=Zl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Zl(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?to.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var Bp=0,Jl=new N,je=class i extends zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=Oe,a=ii,o=mn,l=pn,c=i.DEFAULT_ANISOTROPY,u=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Qs(),this.name="",this.source=new Gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kn:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kn:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Oc;je.DEFAULT_ANISOTROPY=1;var eh=class eh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],x=l[9],M=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-M)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+M)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,_=(p+1)/2,S=(d+1)/2,w=(u+h)/4,I=(f+M)/4,v=(x+m)/4;return b>_&&b>S?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=I/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=v/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=I/r,s=v/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-x)*(m-x)+(f-M)*(f-M)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(f-M)/y,this.z=(h-u)/y,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};eh.prototype.isVector4=!0;var xe=eh,eo=class extends zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new je(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Oe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends eo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ar=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var no=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ao=class Ao{constructor(t,e,n,s,r,a,o,l,c,u,f,h,p,x,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,h,p,x,M,m)}set(t,e,n,s,r,a,o,l,c,u,f,h,p,x,M,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=x,d[11]=M,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ao().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),a=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,p=a*f,x=o*u,M=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=p+x*c,e[5]=h-M*c,e[9]=-o*l,e[2]=M-h*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,p=l*f,x=c*u,M=c*f;e[0]=h+M*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=p*o-x,e[6]=M+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,p=l*f,x=c*u,M=c*f;e[0]=h-M*o,e[4]=-a*f,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*u,e[9]=M-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,p=a*f,x=o*u,M=o*f;e[0]=l*u,e[4]=x*c-p,e[8]=h*c+M,e[1]=l*f,e[5]=M*c+h,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,p=a*c,x=o*l,M=o*c;e[0]=l*u,e[4]=M-h*f,e[8]=x*f+p,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*f+x,e[10]=h-M*f}else if(t.order==="XZY"){let h=a*l,p=a*c,x=o*l,M=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+M,e[5]=a*u,e[9]=p*f-x,e[2]=x*f-p,e[6]=o*u,e[10]=M*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kp,t,zp)}lookAt(t,e,n){let s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Ei.crossVectors(n,vn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Ei.crossVectors(n,vn)),Ei.normalize(),_a.crossVectors(vn,Ei),s[0]=Ei.x,s[4]=_a.x,s[8]=vn.x,s[1]=Ei.y,s[5]=_a.y,s[9]=vn.y,s[2]=Ei.z,s[6]=_a.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],p=n[13],x=n[2],M=n[6],m=n[10],d=n[14],y=n[3],b=n[7],_=n[11],S=n[15],w=s[0],I=s[4],v=s[8],E=s[12],A=s[1],R=s[5],U=s[9],k=s[13],L=s[2],z=s[6],Y=s[10],J=s[14],rt=s[3],$=s[7],nt=s[11],st=s[15];return r[0]=a*w+o*A+l*L+c*rt,r[4]=a*I+o*R+l*z+c*$,r[8]=a*v+o*U+l*Y+c*nt,r[12]=a*E+o*k+l*J+c*st,r[1]=u*w+f*A+h*L+p*rt,r[5]=u*I+f*R+h*z+p*$,r[9]=u*v+f*U+h*Y+p*nt,r[13]=u*E+f*k+h*J+p*st,r[2]=x*w+M*A+m*L+d*rt,r[6]=x*I+M*R+m*z+d*$,r[10]=x*v+M*U+m*Y+d*nt,r[14]=x*E+M*k+m*J+d*st,r[3]=y*w+b*A+_*L+S*rt,r[7]=y*I+b*R+_*z+S*$,r[11]=y*v+b*U+_*Y+S*nt,r[15]=y*E+b*k+_*J+S*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],p=t[14],x=t[3],M=t[7],m=t[11],d=t[15],y=l*p-c*h,b=o*p-c*f,_=o*h-l*f,S=a*p-c*u,w=a*h-l*u,I=a*f-o*u;return e*(M*y-m*b+d*_)-n*(x*y-m*S+d*w)+s*(x*b-M*S+d*I)-r*(x*_-M*w+m*I)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],p=t[11],x=t[12],M=t[13],m=t[14],d=t[15],y=e*o-n*a,b=e*l-s*a,_=e*c-r*a,S=n*l-s*o,w=n*c-r*o,I=s*c-r*l,v=u*M-f*x,E=u*m-h*x,A=u*d-p*x,R=f*m-h*M,U=f*d-p*M,k=h*d-p*m,L=y*k-b*U+_*R+S*A-w*E+I*v;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/L;return t[0]=(o*k-l*U+c*R)*z,t[1]=(s*U-n*k-r*R)*z,t[2]=(M*I-m*w+d*S)*z,t[3]=(h*w-f*I-p*S)*z,t[4]=(l*A-a*k-c*E)*z,t[5]=(e*k-s*A+r*E)*z,t[6]=(m*_-x*I-d*b)*z,t[7]=(u*I-h*_+p*b)*z,t[8]=(a*U-o*A+c*v)*z,t[9]=(n*A-e*U-r*v)*z,t[10]=(x*w-M*_+d*y)*z,t[11]=(f*_-u*w-p*y)*z,t[12]=(o*E-a*R-l*v)*z,t[13]=(e*R-n*E+s*v)*z,t[14]=(M*b-x*S-m*y)*z,t[15]=(u*S-f*b+h*y)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,p=r*u,x=r*f,M=a*u,m=a*f,d=o*f,y=l*c,b=l*u,_=l*f,S=n.x,w=n.y,I=n.z;return s[0]=(1-(M+d))*S,s[1]=(p+_)*S,s[2]=(x-b)*S,s[3]=0,s[4]=(p-_)*w,s[5]=(1-(h+d))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(x+b)*I,s[9]=(m-y)*I,s[10]=(1-(h+M))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ws.set(s[0],s[1],s[2]).length(),o=ws.set(s[4],s[5],s[6]).length(),l=ws.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Nn.copy(this);let c=1/a,u=1/o,f=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=u,Nn.elements[5]*=u,Nn.elements[6]*=u,Nn.elements[8]*=f,Nn.elements[9]*=f,Nn.elements[10]*=f,e.setFromRotationMatrix(Nn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Bn,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),p=(n+s)/(n-s),x,M;if(l)x=r/(a-r),M=a*r/(a-r);else if(o===Bn)x=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===zs)x=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Bn,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),p=-(n+s)/(n-s),x,M;if(l)x=1/(a-r),M=a/(a-r);else if(o===Bn)x=-2/(a-r),M=-(a+r)/(a-r);else if(o===zs)x=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ao.prototype.isMatrix4=!0;var te=Ao,ws=new N,Nn=new te,kp=new N(0,0,0),zp=new N(1,1,1),Ei=new N,_a=new N,vn=new N,iu=new te,su=new un,di=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(iu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return su.setFromEuler(this),this.setFromQuaternion(su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var Ws=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vp=0,ru=new N,Es=new un,oi=new te,ya=new N,pr=new N,Hp=new N,Gp=new un,au=new N(1,0,0),ou=new N(0,1,0),lu=new N(0,0,1),cu={type:"added"},Wp={type:"removed"},Ts={type:"childadded",child:null},Kl={type:"childremoved",child:null},Ke=class i extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new di,n=new un,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new Jt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(au,t)}rotateY(t){return this.rotateOnAxis(ou,t)}rotateZ(t){return this.rotateOnAxis(lu,t)}translateOnAxis(t,e){return ru.copy(t).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(au,t)}translateY(t){return this.translateOnAxis(ou,t)}translateZ(t){return this.translateOnAxis(lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ya.copy(t):ya.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(pr,ya,this.up):oi.lookAt(ya,pr,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(oi),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cu),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wp),Kl.child=t,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cu),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,t,Hp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,Gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ke.DEFAULT_UP=new N(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xp={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),d=this._getHandJoint(c,M);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&h>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new jn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Ma={h:0,s:0,l:0};function jl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=qc(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=jl(a,r,t+1/3),this.g=jl(a,r,t),this.b=jl(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=mf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return oe.workingToColorSpace(sn.copy(this),t),Math.round(ie(sn.r*255,0,255))*65536+Math.round(ie(sn.g*255,0,255))*256+Math.round(ie(sn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(sn.copy(this),e);let n=sn.r,s=sn.g,r=sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=rn){oe.workingToColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,s=sn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(Ma);let n=br(Ti.h,Ma.h,e),s=br(Ti.s,Ma.s,e),r=br(Ti.l,Ma.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Lt;Lt.NAMES=mf;var Rr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ss=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fn=new N,li=new N,Ql=new N,ci=new N,As=new N,Rs=new N,hu=new N,tc=new N,ec=new N,nc=new N,ic=new xe,sc=new xe,rc=new xe,Pi=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fn.subVectors(s,e),li.subVectors(n,e),Ql.subVectors(t,e);let a=Fn.dot(Fn),o=Fn.dot(li),l=Fn.dot(Ql),c=li.dot(li),u=li.dot(Ql),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,p=(c*l-o*u)*h,x=(a*u-o*l)*h;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(a,ci.y),l.addScaledVector(o,ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ic.setScalar(0),sc.setScalar(0),rc.setScalar(0),ic.fromBufferAttribute(t,e),sc.fromBufferAttribute(t,n),rc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ic,r.x),a.addScaledVector(sc,r.y),a.addScaledVector(rc,r.z),a}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),li.subVectors(t,e),Fn.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Fn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;As.subVectors(s,n),Rs.subVectors(r,n),tc.subVectors(t,n);let l=As.dot(tc),c=Rs.dot(tc);if(l<=0&&c<=0)return e.copy(n);ec.subVectors(t,s);let u=As.dot(ec),f=Rs.dot(ec);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(As,a);nc.subVectors(t,r);let p=As.dot(nc),x=Rs.dot(nc);if(x>=0&&p<=x)return e.copy(r);let M=p*c-l*x;if(M<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Rs,o);let m=u*x-p*f;if(m<=0&&f-u>=0&&p-x>=0)return hu.subVectors(r,s),o=(f-u)/(f-u+(p-x)),e.copy(s).addScaledVector(hu,o);let d=1/(m+M+h);return a=M*d,o=h*d,e.copy(n).addScaledVector(As,a).addScaledVector(Rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ba.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ba.copy(n.boundingBox)),ba.applyMatrix4(t.matrixWorld),this.union(ba)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mr),Sa.subVectors(this.max,mr),Cs.subVectors(t.a,mr),Ps.subVectors(t.b,mr),Is.subVectors(t.c,mr),Ai.subVectors(Ps,Cs),Ri.subVectors(Is,Ps),Qi.subVectors(Cs,Is);let e=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Qi.z,Qi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Qi.z,0,-Qi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Qi.y,Qi.x,0];return!ac(e,Cs,Ps,Is,Sa)||(e=[1,0,0,0,1,0,0,0,1],!ac(e,Cs,Ps,Is,Sa))?!1:(wa.crossVectors(Ai,Ri),e=[wa.x,wa.y,wa.z],ac(e,Cs,Ps,Is,Sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hi=[new N,new N,new N,new N,new N,new N,new N,new N],On=new N,ba=new wn,Cs=new N,Ps=new N,Is=new N,Ai=new N,Ri=new N,Qi=new N,mr=new N,Sa=new N,wa=new N,ts=new N;function ac(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ts.fromArray(i,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),u=n.dot(ts);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ve=new N,Ea=new Ft,qp=0,Pe=class extends zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hf,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ea.fromBufferAttribute(this,e),Ea.applyMatrix3(t),this.setXY(e,Ea.x,Ea.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Os(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=cn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Os(e,this.array)),e}setX(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Os(e,this.array)),e}setY(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Os(e,this.array)),e}setZ(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Os(e,this.array)),e}setW(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array),s=cn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array),s=cn(s,this.array),r=cn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Cr=class extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Pr=class extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},$p=new wn,gr=new N,oc=new N,En=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$p.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gr.subVectors(t,this.center);let e=gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gr.copy(t.center).add(oc)),this.expandByPoint(gr.copy(t.center).sub(oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Yp=0,Sn=new te,lc=new Ke,Ls=new N,_n=new wn,xr=new wn,$e=new N,ve=class i extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vp(t)?Pr:Cr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return lc.lookAt(t),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xr.setFromBufferAttribute(o),this.morphTargetsRelative?($e.addVectors(_n.min,xr.min),_n.expandByPoint($e),$e.addVectors(_n.max,xr.max),_n.expandByPoint($e)):(_n.expandByPoint(xr.min),_n.expandByPoint(xr.max))}_n.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($e));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)$e.fromBufferAttribute(o,c),l&&(Ls.fromBufferAttribute(t,c),$e.add(Ls)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let v=0;v<n.count;v++)o[v]=new N,l[v]=new N;let c=new N,u=new N,f=new N,h=new Ft,p=new Ft,x=new Ft,M=new N,m=new N;function d(v,E,A){c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,A),h.fromBufferAttribute(r,v),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,A),u.sub(c),f.sub(c),p.sub(h),x.sub(h);let R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(M.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(R),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(R),o[v].add(M),o[E].add(M),o[A].add(M),l[v].add(m),l[E].add(m),l[A].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let v=0,E=y.length;v<E;++v){let A=y[v],R=A.start,U=A.count;for(let k=R,L=R+U;k<L;k+=3)d(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let b=new N,_=new N,S=new N,w=new N;function I(v){S.fromBufferAttribute(s,v),w.copy(S);let E=o[v];b.copy(E),b.sub(S.multiplyScalar(S.dot(E))).normalize(),_.crossVectors(w,E);let R=_.dot(l[v])<0?-1:1;a.setXYZW(v,b.x,b.y,b.z,R)}for(let v=0,E=y.length;v<E;++v){let A=y[v],R=A.start,U=A.count;for(let k=R,L=R+U;k<L;k+=3)I(t.getX(k+0)),I(t.getX(k+1)),I(t.getX(k+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,u=new N,f=new N;if(t)for(let h=0,p=t.count;h<p;h+=3){let x=t.getX(h+0),M=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),p=0,x=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*u;for(let d=0;d<u;d++)h[x++]=c[p++]}return new Pe(h,u,f)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=t(h,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var cc=new N,Zp=new N,Jp=new Jt,hn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=cc.subVectors(n,e).cross(Zp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(cc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Jp.getNormalMatrix(t),s=this.coplanarPoint(cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Kp=0,ti=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=gi,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$r,this.blendDst=Pc,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wa,this.stencilZFail=Wa,this.stencilZPass=Wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new hn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ui=new N,hc=new N,Ta=new N,Aa=new N,pi=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hc.copy(t).add(e).multiplyScalar(.5),Ta.copy(e).sub(t).normalize(),Aa.copy(this.origin).sub(hc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ta),o=Aa.dot(this.direction),l=-Aa.dot(Ta),c=Aa.lengthSq(),u=Math.abs(1-a*a),f,h,p,x;if(u>0)if(f=a*l-o,h=a*o-l,x=r*u,f>=0)if(h>=-x)if(h<=x){let M=1/u;f*=M,h*=M,p=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h<=-x?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c):h<=x?(f=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(hc).addScaledVector(Ta,h),p}intersectSphere(t,e){if(t.radius<0)return null;ui.subVectors(t.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,p=t.z-a.z,x=e.x-a.x,M=e.y-a.y,m=e.z-a.z,d=n.x-a.x,y=n.y-a.y,b=n.z-a.z,_=Math.abs(l),S=Math.abs(c),w=Math.abs(u),I,v,E,A,R,U,k,L,z,Y,J,rt;if(_>=S&&_>=w?(E=l,U=f,z=x,rt=d,l>=0?(I=c,v=u,A=h,R=p,k=M,L=m,Y=y,J=b):(I=u,v=c,A=p,R=h,k=m,L=M,Y=b,J=y)):S>=w?(E=c,U=h,z=M,rt=y,c>=0?(I=u,v=l,A=p,R=f,k=m,L=x,Y=b,J=d):(I=l,v=u,A=f,R=p,k=x,L=m,Y=d,J=b)):(E=u,U=p,z=m,rt=b,u>=0?(I=l,v=c,A=f,R=h,k=x,L=M,Y=d,J=y):(I=c,v=l,A=h,R=f,k=M,L=x,Y=y,J=d)),E===0)return null;let $=I/E,nt=v/E,st=1/E,bt=A-$*U,C=R-nt*U,F=k-$*z,H=L-nt*z,ot=Y-$*rt,X=J-nt*rt,q=ot*H-X*F,lt=bt*X-C*ot,ht=F*C-H*bt;if(s){if(q<0||lt<0||ht<0)return null}else if((q<0||lt<0||ht<0)&&(q>0||lt>0||ht>0))return null;let gt=q+lt+ht;if(gt===0)return null;let Tt=st*(q*U+lt*z+ht*rt);return(gt>0?Tt<0:Tt>0)?null:this.at(Tt/gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ii=class extends ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},uu=new te,es=new pi,Ra=new En,fu=new N,Ca=new N,Pa=new N,Ia=new N,uc=new N,La=new N,du=new N,Da=new N,Me=class extends Ke{constructor(t=new ve,e=new Ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){La.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(uc.fromBufferAttribute(f,t),a?La.addScaledVector(uc,u):La.addScaledVector(uc.sub(e),u))}e.add(La)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(Ra.containsPoint(es.origin)===!1&&(es.intersectSphere(Ra,fu)===null||es.origin.distanceToSquared(fu)>(t.far-t.near)**2))&&(uu.copy(r).invert(),es.copy(t.ray).applyMatrix4(uu),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,M=h.length;x<M;x++){let m=h[x],d=a[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,S=b;_<S;_+=3){let w=o.getX(_),I=o.getX(_+1),v=o.getX(_+2);s=Ua(this,d,t,n,c,u,f,w,I,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let m=x,d=M;m<d;m+=3){let y=o.getX(m),b=o.getX(m+1),_=o.getX(m+2);s=Ua(this,a,t,n,c,u,f,y,b,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,M=h.length;x<M;x++){let m=h[x],d=a[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,S=b;_<S;_+=3){let w=_,I=_+1,v=_+2;s=Ua(this,d,t,n,c,u,f,w,I,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let m=x,d=M;m<d;m+=3){let y=m,b=m+1,_=m+2;s=Ua(this,a,t,n,c,u,f,y,b,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function jp(i,t,e,n,s,r,a,o){let l;if(t.side===Qe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Vi,o),l===null)return null;Da.copy(o),Da.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Da);return c<e.near||c>e.far?null:{distance:c,point:Da.clone(),object:i}}function Ua(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ca),i.getVertexPosition(l,Pa),i.getVertexPosition(c,Ia);let u=jp(i,t,e,n,Ca,Pa,Ia,du);if(u){let f=new N;Pi.getBarycoord(du,Ca,Pa,Ia,f),s&&(u.uv=Pi.getInterpolatedAttribute(s,o,l,c,f,new Ft)),r&&(u.uv1=Pi.getInterpolatedAttribute(r,o,l,c,f,new Ft)),a&&(u.normal=Pi.getInterpolatedAttribute(a,o,l,c,f,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new N,materialIndex:0};Pi.getNormal(Ca,Pa,Ia,h.normal),u.face=h,u.barycoord=f}return u}var Li=class extends je{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ze,u=Ze,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mi=class extends Pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ds=new te,pu=new te,Na=[],mu=new wn,Qp=new te,vr=new Me,_r=new En,rs=class extends Me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),mu.copy(t.boundingBox).applyMatrix4(Ds),this.boundingBox.union(mu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),_r.copy(t.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(_r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(n),t.ray.intersectsSphere(_r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),pu.multiplyMatrices(n,Ds),vr.matrixWorld=pu,vr.raycast(t,Na);for(let a=0,o=Na.length;a<o;a++){let l=Na[a];l.instanceId=r,l.object=this,e.push(l)}Na.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Li(new Float32Array(s*this.count),s,this.count,Oo,An));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ns=new En,t0=new Ft(.5,.5),Fa=new N,qs=class{constructor(t=new hn,e=new hn,n=new hn,s=new hn,r=new hn,a=new hn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],p=r[7],x=r[8],M=r[9],m=r[10],d=r[11],y=r[12],b=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-a,p-u,d-x,S-y).normalize(),s[1].setComponents(c+a,p+u,d+x,S+y).normalize(),s[2].setComponents(c+o,p+f,d+M,S+b).normalize(),s[3].setComponents(c-o,p-f,d-M,S-b).normalize(),n)s[4].setComponents(l,h,m,_).normalize(),s[5].setComponents(c-l,p-h,d-m,S-_).normalize();else if(s[4].setComponents(c-l,p-h,d-m,S-_).normalize(),e===Bn)s[5].setComponents(c+l,p+h,d+m,S+_).normalize();else if(e===zs)s[5].setComponents(l,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=t0.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fa.x=s.normal.x>0?t.max.x:t.min.x,Fa.y=s.normal.y>0?t.max.y:t.min.y,Fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var io=class extends ti{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},so=new N,ro=new N,gu=new te,yr=new pi,Oa=new En,fc=new N,xu=new N,ao=class extends Ke{constructor(t=new ve,e=new io){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)so.fromBufferAttribute(e,s-1),ro.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=so.distanceTo(ro);t.setAttribute("lineDistance",new ue(n,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,t.ray.intersectsSphere(Oa)===!1)return;gu.copy(s).invert(),yr.copy(t.ray).applyMatrix4(gu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let M=p,m=x-1;M<m;M+=c){let d=u.getX(M),y=u.getX(M+1),b=Ba(this,t,yr,l,d,y,M);b&&e.push(b)}if(this.isLineLoop){let M=u.getX(x-1),m=u.getX(p),d=Ba(this,t,yr,l,M,m,x-1);d&&e.push(d)}}else{let p=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let M=p,m=x-1;M<m;M+=c){let d=Ba(this,t,yr,l,M,M+1,M);d&&e.push(d)}if(this.isLineLoop){let M=Ba(this,t,yr,l,x-1,p,x-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ba(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(so.fromBufferAttribute(o,s),ro.fromBufferAttribute(o,r),e.distanceSqToSegment(so,ro,fc,xu)>n)return;fc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(fc);if(!(c<t.near||c>t.far))return{distance:c,point:xu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var vu=new N,_u=new N,Ir=class extends ao{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)vu.fromBufferAttribute(e,s),_u.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+vu.distanceTo(_u);t.setAttribute("lineDistance",new ue(n,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var $s=class extends ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yu=new te,bc=new pi,ka=new En,za=new N,Lr=class extends Ke{constructor(t=new ve,e=new $s){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,t.ray.intersectsSphere(ka)===!1)return;yu.copy(s).invert(),bc.copy(t.ray).applyMatrix4(yu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let x=h,M=p;x<M;x++){let m=c.getX(x);za.fromBufferAttribute(f,m),Mu(za,m,l,s,t,e,this)}}else{let h=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=h,M=p;x<M;x++)za.fromBufferAttribute(f,x),Mu(za,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Mu(i,t,e,n,s,r,a){let o=bc.distanceSqToPoint(i);if(o<e){let l=new N;bc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Dr=class extends je{constructor(t=[],e=Hi,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ur=class extends je{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends je{constructor(t,e,n=Gn,s,r,a,o=Ze,l=Ze,c,u=Qn,f=1){if(u!==Qn&&u!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},oo=class extends Di{constructor(t,e=Gn,n=Hi,s,r,a=Ze,o=Ze,l,c=Qn){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Nr=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ui=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,p=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(f,2));function x(M,m,d,y,b,_,S,w,I,v,E){let A=_/I,R=S/v,U=_/2,k=S/2,L=w/2,z=I+1,Y=v+1,J=0,rt=0,$=new N;for(let nt=0;nt<Y;nt++){let st=nt*R-k;for(let bt=0;bt<z;bt++){let C=bt*A-U;$[M]=C*y,$[m]=st*b,$[d]=L,c.push($.x,$.y,$.z),$[M]=0,$[m]=0,$[d]=w>0?1:-1,u.push($.x,$.y,$.z),f.push(bt/I),f.push(1-nt/v),J+=1}}for(let nt=0;nt<v;nt++)for(let st=0;st<I;st++){let bt=h+st+z*nt,C=h+st+z*(nt+1),F=h+(st+1)+z*(nt+1),H=h+(st+1)+z*nt;l.push(bt,C,H),l.push(C,F,H),rt+=6}o.addGroup(p,rt,E),p+=rt,h+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var yn=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],p=[],x=0,M=[],m=n/2,d=0;y(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new ue(f,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(p,2));function y(){let _=new N,S=new N,w=0,I=(e-t)/n;for(let v=0;v<=r;v++){let E=[],A=v/r,R=A*(e-t)+t;for(let U=0;U<=s;U++){let k=U/s,L=k*l+o,z=Math.sin(L),Y=Math.cos(L);S.x=R*z,S.y=-A*n+m,S.z=R*Y,f.push(S.x,S.y,S.z),_.set(z,I,Y).normalize(),h.push(_.x,_.y,_.z),p.push(k,1-A),E.push(x++)}M.push(E)}for(let v=0;v<s;v++)for(let E=0;E<r;E++){let A=M[E][v],R=M[E+1][v],U=M[E+1][v+1],k=M[E][v+1];(t>0||E!==0)&&(u.push(A,R,k),w+=3),(e>0||E!==r-1)&&(u.push(R,U,k),w+=3)}c.addGroup(d,w,0),d+=w}function b(_){let S=x,w=new Ft,I=new N,v=0,E=_===!0?t:e,A=_===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,m*A,0),h.push(0,A,0),p.push(.5,.5),x++;let R=x;for(let U=0;U<=s;U++){let L=U/s*l+o,z=Math.cos(L),Y=Math.sin(L);I.x=E*Y,I.y=m*A,I.z=E*z,f.push(I.x,I.y,I.z),h.push(0,A,0),w.x=z*.5+.5,w.y=Y*.5*A+.5,p.push(w.x,w.y),x++}for(let U=0;U<s;U++){let k=S+U,L=R+U;_===!0?u.push(L,L+1,k):u.push(L+1,L,k),v+=3}c.addGroup(d,v,_===!0?1:2),d+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var lo=class i extends ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let b=new N,_=new N,S=new N;for(let w=0;w<e.length;w+=3)p(e[w+0],b),p(e[w+1],_),p(e[w+2],S),l(b,_,S,y)}function l(y,b,_,S){let w=S+1,I=[];for(let v=0;v<=w;v++){I[v]=[];let E=y.clone().lerp(_,v/w),A=b.clone().lerp(_,v/w),R=w-v;for(let U=0;U<=R;U++)U===0&&v===w?I[v][U]=E:I[v][U]=E.clone().lerp(A,U/R)}for(let v=0;v<w;v++)for(let E=0;E<2*(w-v)-1;E++){let A=Math.floor(E/2);E%2===0?(h(I[v][A+1]),h(I[v+1][A]),h(I[v][A])):(h(I[v][A+1]),h(I[v+1][A+1]),h(I[v+1][A]))}}function c(y){let b=new N;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(y),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function u(){let y=new N;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let _=m(y)/2/Math.PI+.5,S=d(y)/Math.PI+.5;a.push(_,1-S)}x(),f()}function f(){for(let y=0;y<a.length;y+=6){let b=a[y+0],_=a[y+2],S=a[y+4],w=Math.max(b,_,S),I=Math.min(b,_,S);w>.9&&I<.1&&(b<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function p(y,b){let _=y*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function x(){let y=new N,b=new N,_=new N,S=new N,w=new Ft,I=new Ft,v=new Ft;for(let E=0,A=0;E<r.length;E+=9,A+=6){y.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),_.set(r[E+6],r[E+7],r[E+8]),w.set(a[A+0],a[A+1]),I.set(a[A+2],a[A+3]),v.set(a[A+4],a[A+5]),S.copy(y).add(b).add(_).divideScalar(3);let R=m(S);M(w,A+0,y,R),M(I,A+2,b,R),M(v,A+4,_,R)}}function M(y,b,_,S){S<0&&y.x===1&&(a[b]=y.x-1),_.x===0&&_.z===0&&(a[b]=S/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var co=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,p=(a-u)/h;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ft:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new te;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(ie(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ie(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function $c(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,p*=u,s(a,o,h,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var bu=new N,Su=new N,dc=new $c,pc=new $c,mc=new $c,Fr=class extends co{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Su.subVectors(s[0],s[1]).add(s[0]),c=Su);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(bu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=bu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),p),M=Math.pow(f.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);M<1e-4&&(M=1),x<1e-4&&(x=M),m<1e-4&&(m=M),dc.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,x,M,m),pc.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,x,M,m),mc.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,x,M,m)}else this.curveType==="catmullrom"&&(dc.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),pc.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),mc.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(dc.calc(l),pc.calc(l),mc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Tn=class i extends lo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Or=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,p=[],x=[],M=[],m=[];for(let d=0;d<u;d++){let y=d*h-a;for(let b=0;b<c;b++){let _=b*f-r;x.push(_,-y,0),M.push(0,0,1),m.push(b/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){let b=y+c*d,_=y+c*(d+1),S=y+1+c*(d+1),w=y+1+c*d;p.push(b,_,w),p.push(_,S,w)}this.setIndex(p),this.setAttribute("position",new ue(x,3)),this.setAttribute("normal",new ue(M,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var as=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new N,h=new N,p=[],x=[],M=[],m=[];for(let d=0;d<=n;d++){let y=[],b=d/n,_=a+b*o,S=t*Math.cos(_),w=Math.sqrt(t*t-S*S),I=0;d===0&&a===0?I=.5/e:d===n&&l===Math.PI&&(I=-.5/e);for(let v=0;v<=e;v++){let E=v/e,A=s+E*r;f.x=-w*Math.cos(A),f.y=S,f.z=w*Math.sin(A),x.push(f.x,f.y,f.z),h.copy(f).normalize(),M.push(h.x,h.y,h.z),m.push(E+I,1-b),y.push(c++)}u.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){let b=u[d][y+1],_=u[d][y],S=u[d+1][y],w=u[d+1][y+1];(d!==0||a>0)&&p.push(b,_,w),(d!==n-1||l<Math.PI)&&p.push(_,S,w)}this.setIndex(p),this.setAttribute("position",new ue(x,3)),this.setAttribute("normal",new ue(M,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Br=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new N,p=new N,x=new N;for(let M=0;M<=n;M++){let m=a+M/n*o;for(let d=0;d<=s;d++){let y=d/s*r;p.x=(t+e*Math.cos(m))*Math.cos(y),p.y=(t+e*Math.cos(m))*Math.sin(y),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),x.subVectors(p,h).normalize(),u.push(x.x,x.y,x.z),f.push(d/s),f.push(M/n)}}for(let M=1;M<=n;M++)for(let m=1;m<=s;m++){let d=(s+1)*M+m-1,y=(s+1)*(M-1)+m-1,b=(s+1)*(M-1)+m,_=(s+1)*M+m;l.push(d,y,_),l.push(y,b,_)}this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(wu(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(wu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=hs(i[e]);for(let s in n)t[s]=n[s]}return t}function wu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function e0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var gf={clone:hs,merge:an},n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=e0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ho=class extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Vn=class extends ti{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Po,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},uo=class extends ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fo=class extends ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Us(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function gc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ni=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},po=class extends Ni{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_c,endingEnd:_c}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yc:r=t,o=2*e-n;break;case Mc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yc:a=t,l=2*n-e;break;case Mc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),M=x*x,m=M*x,d=-h*m+2*h*M-h*x,y=(1+h)*m+(-1.5-2*h)*M+(-.5+h)*x+1,b=(-1-p)*m+(1.5+p)*M+.5*x,_=p*m-p*M;for(let S=0;S!==o;++S)r[S]=d*a[u+S]+y*a[c+S]+b*a[l+S]+_*a[f+S];return r}},mo=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},go=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xo=class extends Ni{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let x=(n-e)/(s-e),M=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*M+a[l+m]*x;return r}let h=o*2,p=t-1;for(let x=0;x!==o;++x){let M=a[c+x],m=a[l+x],d=p*h+x*2,y=f[d],b=f[d+1],_=t*h+x*2,S=u[_],w=u[_+1],I=r0(n,e,y,S,s);r[x]=xf(I,M,b,w,m)}return r}};function xf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function s0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function r0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=xf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=s0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Us(e,this.TimeBufferType),this.values=Us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Us(t.times,Array),values:Us(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),gc(t.settings)&&(n.settings={inTangents:Us(t.settings.inTangents,Array),outTangents:Us(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Sr:e=this.InterpolantFactoryMethodDiscrete;break;case Qa:e=this.InterpolantFactoryMethodLinear;break;case Ga:e=this.InterpolantFactoryMethodSmooth;break;case vc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Ga;case this.InterpolantFactoryMethodBezier:return vc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;gc(this.settings)&&(Eu(this.settings.inTangents,t),Eu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&_p(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ga,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,h=f-n,p=f+n;for(let x=0;x!==n;++x){let M=e[f+x];if(M!==e[h+x]||M!==e[p+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,h=a*n;for(let p=0;p!==n;++p)e[h+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,gc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Eu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Qa;var Fi=class extends Mn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Sr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};vo.prototype.ValueTypeName="color";var _o=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};_o.prototype.ValueTypeName="number";var yo=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)un.slerpFlat(r,0,a,c-o,a,c,l);return r}},kr=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new yo(this.times,this.values,this.getValueSize(),t)}};kr.prototype.ValueTypeName="quaternion";kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Mn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Sr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};Mo.prototype.ValueTypeName="vector";var bo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vf=new bo,So=class{constructor(t){this.manager=t!==void 0?t:vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};So.DEFAULT_MATERIAL_NAME="__DEFAULT";var zr=class extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vr=class extends zr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},xc=new te,Tu=new N,Au=new N,wo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Tu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tu),Au.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Au),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(xc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===zs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(xc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Va=new N,Ha=new un,Jn=new N,Hr=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Va,Ha,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ha,Jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Va,Ha,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ha,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ci=new N,Ru=new Ft,Cu=new Ft,Ye=class extends Hr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,Ru,Cu),e.subVectors(Cu,Ru)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Bi=class extends Hr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sc=class extends wo{constructor(){super(new Bi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gr=class extends zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Sc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Wr=class extends ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ns=-90,Fs=1,Eo=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ye(Ns,Fs,t,e);s.layers=this.layers,this.add(s);let r=new Ye(Ns,Fs,t,e);r.layers=this.layers,this.add(r);let a=new Ye(Ns,Fs,t,e);a.layers=this.layers,this.add(a);let o=new Ye(Ns,Fs,t,e);o.layers=this.layers,this.add(o);let l=new Ye(Ns,Fs,t,e);l.layers=this.layers,this.add(l);let c=new Ye(Ns,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},To=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Zc="\\[\\]\\.:\\/",a0=new RegExp("["+Zc+"]","g"),Jc="[^"+Zc+"]",o0="[^"+Zc.replace("\\.","")+"]",l0=/((?:WC+[\/:])*)/.source.replace("WC",Jc),c0=/(WCOD+)?/.source.replace("WCOD",o0),h0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),u0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),f0=new RegExp("^"+l0+c0+h0+u0+"$"),d0=["material","materials","bones","map"],wc=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(a0,"")}static parseTrackName(t){let e=f0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);d0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=wc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e_=new Float32Array(1);var Pu=new te,Xr=class{constructor(t,e,n=0,s=1/0){this.ray=new pi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pu),this}intersectObject(t,e=!0,n=[]){return Ec(t,this,n,e),n.sort(Iu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ec(t[s],this,n,e);return n.sort(Iu),n}};function Iu(i,t){return i.distance-t.distance}function Ec(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ec(r[a],t,e,!0)}}var Ys=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ie(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var nh=class nh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};nh.prototype.isMatrix2=!0;var Tc=nh;var qr=class extends zn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Kc(i,t,e,n){let s=p0(n);switch(e){case Hc:return i*t;case Oo:return i*t/s.components*s.byteLength;case Bo:return i*t/s.components*s.byteLength;case Wi:return i*t*2/s.components*s.byteLength;case ko:return i*t*2/s.components*s.byteLength;case Gc:return i*t*3/s.components*s.byteLength;case mn:return i*t*4/s.components*s.byteLength;case zo:return i*t*4/s.components*s.byteLength;case Kr:case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qr:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ho:case Wo:return Math.max(i,16)*Math.max(t,8)/4;case Vo:case Go:return Math.max(i,8)*Math.max(t,8)/2;case Xo:case qo:case Yo:case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $o:case ea:case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ul:case fl:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pl:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*8;case na:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function p0(i){switch(i){case pn:case Bc:return{byteLength:1,components:1};case Ks:case kc:case fn:return{byteLength:2,components:1};case No:case Fo:return{byteLength:2,components:4};case Gn:case Uo:case An:return{byteLength:4,components:1};case zc:case Vc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window!="undefined"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function zf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function g0(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((p,x)=>p.start-x.start);let h=0;for(let p=1;p<f.length;p++){let x=f[h],M=f[p];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++h,f[h]=M)}f.length=h+1;for(let p=0,x=f.length;p<x;p++){let M=f[p];i.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var x0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v0=`#ifdef USE_ALPHAHASH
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
#endif`,_0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S0=`#ifdef USE_AOMAP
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
#endif`,w0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E0=`#ifdef USE_BATCHING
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
#endif`,T0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P0=`#ifdef USE_IRIDESCENCE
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
#endif`,I0=`#ifdef USE_BUMPMAP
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,z0=`#define PI 3.141592653589793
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
} // validated`,V0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,H0=`vec3 transformedNormal = objectNormal;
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
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sm=`#ifdef USE_GRADIENTMAP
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
}`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pm=`PhysicalMaterial material;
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
#endif`,mm=`uniform sampler2D dfgLUT;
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
}`,gm=`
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Im=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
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
#endif`,Um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zm=`#ifdef USE_NORMALMAP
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
#endif`,Vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ng=`float getShadowMask() {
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
}`,ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vg=`uniform sampler2D t2D;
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`#include <common>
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
}`,wg=`#if DEPTH_PACKING == 3200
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
}`,Eg=`#define DISTANCE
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
}`,Tg=`#define DISTANCE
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`uniform float scale;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Dg=`#define LAMBERT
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
}`,Ug=`#define LAMBERT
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
}`,Ng=`#define MATCAP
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
}`,Fg=`#define MATCAP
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
}`,Og=`#define NORMAL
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
}`,Bg=`#define NORMAL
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
}`,kg=`#define PHONG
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
}`,zg=`#define PHONG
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
}`,Vg=`#define STANDARD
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
}`,Hg=`#define STANDARD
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
}`,Gg=`#define TOON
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
}`,Wg=`#define TOON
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
}`,Xg=`uniform float size;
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
}`,qg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,Yg=`uniform vec3 color;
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
}`,Zg=`uniform float rotation;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:x0,alphahash_pars_fragment:v0,alphamap_fragment:_0,alphamap_pars_fragment:y0,alphatest_fragment:M0,alphatest_pars_fragment:b0,aomap_fragment:S0,aomap_pars_fragment:w0,batching_pars_vertex:E0,batching_vertex:T0,begin_vertex:A0,beginnormal_vertex:R0,bsdfs:C0,iridescence_fragment:P0,bumpmap_pars_fragment:I0,clipping_planes_fragment:L0,clipping_planes_pars_fragment:D0,clipping_planes_pars_vertex:U0,clipping_planes_vertex:N0,color_fragment:F0,color_pars_fragment:O0,color_pars_vertex:B0,color_vertex:k0,common:z0,cube_uv_reflection_fragment:V0,defaultnormal_vertex:H0,displacementmap_pars_vertex:G0,displacementmap_vertex:W0,emissivemap_fragment:X0,emissivemap_pars_fragment:q0,colorspace_fragment:$0,colorspace_pars_fragment:Y0,envmap_fragment:Z0,envmap_common_pars_fragment:J0,envmap_pars_fragment:K0,envmap_pars_vertex:j0,envmap_physical_pars_fragment:cm,envmap_vertex:Q0,fog_vertex:tm,fog_pars_vertex:em,fog_fragment:nm,fog_pars_fragment:im,gradientmap_pars_fragment:sm,lightmap_pars_fragment:rm,lights_lambert_fragment:am,lights_lambert_pars_fragment:om,lights_pars_begin:lm,lights_toon_fragment:hm,lights_toon_pars_fragment:um,lights_phong_fragment:fm,lights_phong_pars_fragment:dm,lights_physical_fragment:pm,lights_physical_pars_fragment:mm,lights_fragment_begin:gm,lights_fragment_maps:xm,lights_fragment_end:vm,lightprobes_pars_fragment:_m,logdepthbuf_fragment:ym,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:Sm,map_fragment:wm,map_pars_fragment:Em,map_particle_fragment:Tm,map_particle_pars_fragment:Am,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Cm,morphinstance_vertex:Pm,morphcolor_vertex:Im,morphnormal_vertex:Lm,morphtarget_pars_vertex:Dm,morphtarget_vertex:Um,normal_fragment_begin:Nm,normal_fragment_maps:Fm,normal_pars_fragment:Om,normal_pars_vertex:Bm,normal_vertex:km,normalmap_pars_fragment:zm,clearcoat_normal_fragment_begin:Vm,clearcoat_normal_fragment_maps:Hm,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Wm,opaque_fragment:Xm,packing:qm,premultiplied_alpha_fragment:$m,project_vertex:Ym,dithering_fragment:Zm,dithering_pars_fragment:Jm,roughnessmap_fragment:Km,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:Qm,shadowmap_pars_vertex:tg,shadowmap_vertex:eg,shadowmask_pars_fragment:ng,skinbase_vertex:ig,skinning_pars_vertex:sg,skinning_vertex:rg,skinnormal_vertex:ag,specularmap_fragment:og,specularmap_pars_fragment:lg,tonemapping_fragment:cg,tonemapping_pars_fragment:hg,transmission_fragment:ug,transmission_pars_fragment:fg,uv_pars_fragment:dg,uv_pars_vertex:pg,uv_vertex:mg,worldpos_vertex:gg,background_vert:xg,background_frag:vg,backgroundCube_vert:_g,backgroundCube_frag:yg,cube_vert:Mg,cube_frag:bg,depth_vert:Sg,depth_frag:wg,distance_vert:Eg,distance_frag:Tg,equirect_vert:Ag,equirect_frag:Rg,linedashed_vert:Cg,linedashed_frag:Pg,meshbasic_vert:Ig,meshbasic_frag:Lg,meshlambert_vert:Dg,meshlambert_frag:Ug,meshmatcap_vert:Ng,meshmatcap_frag:Fg,meshnormal_vert:Og,meshnormal_frag:Bg,meshphong_vert:kg,meshphong_frag:zg,meshphysical_vert:Vg,meshphysical_frag:Hg,meshtoon_vert:Gg,meshtoon_frag:Wg,points_vert:Xg,points_frag:qg,shadow_vert:$g,shadow_frag:Yg,sprite_vert:Zg,sprite_frag:Jg},At={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new N},probesMax:{value:new N},probesResolution:{value:new N}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},ri={basic:{uniforms:an([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:an([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:an([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:an([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:an([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Lt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:an([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:an([At.points,At.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:an([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:an([At.common,At.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:an([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:an([At.sprite,At.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:an([At.common,At.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:an([At.lights,At.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};ri.physical={uniforms:an([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var yl={r:0,b:0,g:0},Kg=new te,Vf=new Jt;Vf.set(-1,0,0,0,1,0,0,0,1);function jg(i,t,e,n,s,r){let a=new Lt(0),o=s===!0?0:1,l,c,u=null,f=0,h=null;function p(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let _=y.backgroundBlurriness>0;b=t.get(b,_)}return b}function x(y){let b=!1,_=p(y);_===null?m(a,o):_&&_.isColor&&(m(_,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(y,b){let _=p(b);_&&(_.isCubeTexture||_.mapping===Zr)?(c===void 0&&(c=new Me(new Ui(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:hs(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vf),c.material.toneMapped=oe.getTransfer(_.colorSpace)!==ge,(u!==_||f!==_.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,h=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Me(new Or(2,2),new Ne({name:"BackgroundMaterial",uniforms:hs(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=oe.getTransfer(_.colorSpace)!==ge,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,h=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,b){y.getRGB(yl,Yc(i)),e.buffers.color.setClear(yl.r,yl.g,yl.b,b,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:x,addToRenderList:M,dispose:d}}function Qg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(R,U,k,L,z){let Y=!1,J=f(R,L,k,U);r!==J&&(r=J,c(r.object)),Y=p(R,L,k,z),Y&&x(R,L,k,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,_(R,U,k,L),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function f(R,U,k,L){let z=L.wireframe===!0,Y=n[U.id];Y===void 0&&(Y={},n[U.id]=Y);let J=R.isInstancedMesh===!0?R.id:0,rt=Y[J];rt===void 0&&(rt={},Y[J]=rt);let $=rt[k.id];$===void 0&&($={},rt[k.id]=$);let nt=$[z];return nt===void 0&&(nt=h(l()),$[z]=nt),nt}function h(R){let U=[],k=[],L=[];for(let z=0;z<e;z++)U[z]=0,k[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:L,object:R,attributes:{},index:null}}function p(R,U,k,L){let z=r.attributes,Y=U.attributes,J=0,rt=k.getAttributes();for(let $ in rt)if(rt[$].location>=0){let st=z[$],bt=Y[$];if(bt===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(bt=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(bt=R.instanceColor)),st===void 0||st.attribute!==bt||bt&&st.data!==bt.data)return!0;J++}return r.attributesNum!==J||r.index!==L}function x(R,U,k,L){let z={},Y=U.attributes,J=0,rt=k.getAttributes();for(let $ in rt)if(rt[$].location>=0){let st=Y[$];st===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(st=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(st=R.instanceColor));let bt={};bt.attribute=st,st&&st.data&&(bt.data=st.data),z[$]=bt,J++}r.attributes=z,r.attributesNum=J,r.index=L}function M(){let R=r.newAttributes;for(let U=0,k=R.length;U<k;U++)R[U]=0}function m(R){d(R,0)}function d(R,U){let k=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;k[R]=1,L[R]===0&&(i.enableVertexAttribArray(R),L[R]=1),z[R]!==U&&(i.vertexAttribDivisor(R,U),z[R]=U)}function y(){let R=r.newAttributes,U=r.enabledAttributes;for(let k=0,L=U.length;k<L;k++)U[k]!==R[k]&&(i.disableVertexAttribArray(k),U[k]=0)}function b(R,U,k,L,z,Y,J){J===!0?i.vertexAttribIPointer(R,U,k,z,Y):i.vertexAttribPointer(R,U,k,L,z,Y)}function _(R,U,k,L){M();let z=L.attributes,Y=k.getAttributes(),J=U.defaultAttributeValues;for(let rt in Y){let $=Y[rt];if($.location>=0){let nt=z[rt];if(nt===void 0&&(rt==="instanceMatrix"&&R.instanceMatrix&&(nt=R.instanceMatrix),rt==="instanceColor"&&R.instanceColor&&(nt=R.instanceColor)),nt!==void 0){let st=nt.normalized,bt=nt.itemSize,C=t.get(nt);if(C===void 0)continue;let F=C.buffer,H=C.type,ot=C.bytesPerElement,X=H===i.INT||H===i.UNSIGNED_INT||nt.gpuType===Uo;if(nt.isInterleavedBufferAttribute){let q=nt.data,lt=q.stride,ht=nt.offset;if(q.isInstancedInterleavedBuffer){for(let gt=0;gt<$.locationSize;gt++)d($.location+gt,q.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let gt=0;gt<$.locationSize;gt++)m($.location+gt);i.bindBuffer(i.ARRAY_BUFFER,F);for(let gt=0;gt<$.locationSize;gt++)b($.location+gt,bt/$.locationSize,H,st,lt*ot,(ht+bt/$.locationSize*gt)*ot,X)}else{if(nt.isInstancedBufferAttribute){for(let q=0;q<$.locationSize;q++)d($.location+q,nt.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let q=0;q<$.locationSize;q++)m($.location+q);i.bindBuffer(i.ARRAY_BUFFER,F);for(let q=0;q<$.locationSize;q++)b($.location+q,bt/$.locationSize,H,st,bt*ot,bt/$.locationSize*q*ot,X)}}else if(J!==void 0){let st=J[rt];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv($.location,st);break;case 3:i.vertexAttrib3fv($.location,st);break;case 4:i.vertexAttrib4fv($.location,st);break;default:i.vertexAttrib1fv($.location,st)}}}}y()}function S(){E();for(let R in n){let U=n[R];for(let k in U){let L=U[k];for(let z in L){let Y=L[z];for(let J in Y)u(Y[J].object),delete Y[J];delete L[z]}}delete n[R]}}function w(R){if(n[R.id]===void 0)return;let U=n[R.id];for(let k in U){let L=U[k];for(let z in L){let Y=L[z];for(let J in Y)u(Y[J].object),delete Y[J];delete L[z]}}delete n[R.id]}function I(R){for(let U in n){let k=n[U];for(let L in k){let z=k[L];if(z[R.id]===void 0)continue;let Y=z[R.id];for(let J in Y)u(Y[J].object),delete Y[J];delete z[R.id]}}}function v(R){for(let U in n){let k=n[U],L=R.isInstancedMesh===!0?R.id:0,z=k[L];if(z!==void 0){for(let Y in z){let J=z[Y];for(let rt in J)u(J[rt].object),delete J[rt];delete z[Y]}delete k[L],Object.keys(k).length===0&&delete n[U]}}}function E(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:I,initAttributes:M,enableAttribute:m,disableUnusedAttributes:y}}function t1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function e1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==mn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let v=I===fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==pn&&I!==An&&!v&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(qt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,maxSamples:S,samples:w}}function n1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new hn,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||n!==0||s;return s=h,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,p){let x=f.clippingPlanes,M=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,b=y*4,_=d.clippingState||null;l.value=_,_=u(x,h,b,p);for(let S=0;S!==b;++S)_[S]=e[S];d.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,p,x){let M=f!==null?f.length:0,m=null;if(M!==0){if(m=l.value,x!==!0||m===null){let d=p+M*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,_=p;b!==M;++b,_+=4)a.copy(f[b]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var er=4,i1=6,s1=20,r1=256,ra=new Bi,_f=new Lt,ih=null,sh=0,rh=0,ah=!1,a1=new N,us=new N,bl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=a1}=r;ih=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(ih,sh,rh),this._renderer.xr.enabled=ah,t.scissorTest=!1,tr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hi||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ih=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Oe,minFilter:Oe,generateMipmaps:!1,type:fn,format:mn,colorSpace:wr,depthBuffer:!1},s=yf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yf(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=o1(r)),this._blurMaterial=c1(r,t,e),this._ggxMaterial=l1(r,t,e)}return s}_compileMaterial(t){let e=new Me(new ve,t);this._renderer.compile(e,ra)}_sceneToCubeUV(t,e,n,s,r){let l=new Ye(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(_f),f.toneMapping=Hn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Me(new Ui,new Ii({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1})));let M=this._backgroundBox,m=M.material,d=!1,y=t.background;y?y.isColor&&(m.color.copy(y),t.background=null,d=!0):(m.color.copy(_f),d=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));let S=this._cubeSize;tr(s,_*S,b>2?S:0,S,S),f.setRenderTarget(s),d&&f.render(M,l),f.render(t,l)}f.toneMapping=p,f.autoClear=h,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Hi||t.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;tr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ra)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-u*u),h=c*1.25,p=f*h,{_lodMax:x}=this,M=this._sizeLods[n],m=3*M*(n>x-er?n-x+er:0),d=4*(this._cubeSize-M);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=x-e,tr(r,m,d,3*M,2*M),s.setRenderTarget(r),s.render(o,ra),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-n,tr(t,m,d,3*M,2*M),s.setRenderTarget(t),s.render(o,ra)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,a),this._blurPass(r,t,n,n,a)}_blurPass(t,e,n,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let u=this._sizeLods[s],f=3*u*(s>this._lodMax-er?s-this._lodMax+er:0),h=4*(this._cubeSize-u);tr(e,f,h,3*u,2*u),a.setRenderTarget(e),a.render(l,ra)}};function o1(i){let t=[],e=[],n=i,s=i-er+1+i1;for(let r=0;r<s;r++){let a=Math.pow(2,n);t.push(a);let o=1/(a-2),l=-o,c=1+o,u=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,h=6,p=3,x=new Float32Array(p*h*f),M=new Float32Array(p*h*f);for(let d=0;d<f;d++){let y=d%3*2/3-1,b=d>2?0:-1,_=[y,b,0,y+2/3,b,0,y+2/3,b+1,0,y,b,0,y+2/3,b+1,0,y,b+1,0];x.set(_,p*h*d);for(let S=0;S<h;S++){let w=u[S*2]*2-1,I=u[S*2+1]*2-1;d===0?us.set(1,I,w):d===1?us.set(-w,1,-I):d===2?us.set(-w,I,1):d===3?us.set(-1,I,-w):d===4?us.set(-w,-1,I):us.set(w,I,-1),us.toArray(M,(d*h+S)*p)}}let m=new ve;m.setAttribute("position",new Pe(x,p)),m.setAttribute("outputDirection",new Pe(M,p)),e.push(new Me(m,null)),n>er&&n--}return{lodMeshes:e,sizeLods:t}}function yf(i,t,e){let n=new Je(i,t,e);return n.texture.mapping=Zr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function l1(i,t,e){return new Ne({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:r1,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:El(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function c1(i,t,e){return new Ne({name:"SphericalGaussianBlur",defines:{SAMPLES:s1,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:El(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Mf(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:El(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function bf(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:El(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function El(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Sl=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Dr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ui(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:ni});r.uniforms.tEquirect.value=e;let a=new Me(s,r),o=e.minFilter;return e.minFilter===ii&&(e.minFilter=Oe),new Eo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function h1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===Io||p===Lo)if(t.has(h)){let x=t.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let M=new Sl(x.height);return M.fromEquirectangularTexture(i,h),t.set(h,M),h.addEventListener("dispose",c),o(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let p=h.mapping,x=p===Io||p===Lo,M=p===Hi||p===cs;if(x||M){let m=e.get(h),d=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new bl(i)),m=x?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return x&&y&&y.height>0||M&&y&&l(y)?(n===null&&(n=new bl(i)),m=x?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,p){return p===Io?h.mapping=Hi:p===Lo&&(h.mapping=cs),h}function l(h){let p=0,x=6;for(let M=0;M<x;M++)h[M]!==void 0&&p++;return p===x}function c(h){let p=h.target;p.removeEventListener("dispose",c);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function u1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&is("WebGLRenderer: "+n+" extension not supported."),s}}}function f1(i,t,e,n){let s={},r=new WeakMap;function a(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let x in h.attributes)t.remove(h.attributes[x]);h.removeEventListener("dispose",a),delete s[h.id];let p=r.get(h);p&&(t.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function l(f){let h=f.attributes;for(let p in h)t.update(h[p],i.ARRAY_BUFFER)}function c(f){let h=[],p=f.index,x=f.attributes.position,M=0;if(x===void 0)return;if(p!==null){let y=p.array;M=p.version;for(let b=0,_=y.length;b<_;b+=3){let S=y[b+0],w=y[b+1],I=y[b+2];h.push(S,w,w,I,I,S)}}else{let y=x.array;M=x.version;for(let b=0,_=y.length/3-1;b<_;b+=3){let S=b+0,w=b+1,I=b+2;h.push(S,w,w,I,I,S)}}let m=new(x.count>=65535?Pr:Cr)(h,1);m.version=M;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function u(f){let h=r.get(f);if(h){let p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function d1(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),e.update(h,n,1)}function c(f,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,f*a,p),e.update(h,n,p))}function u(f,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,p);let M=0;for(let m=0;m<p;m++)M+=h[m];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function p1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function m1(i,t,e){let n=new WeakMap,s=new xe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let E=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;p===!0&&(b=1),x===!0&&(b=2),M===!0&&(b=3);let _=o.attributes.position.count*b,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*S*4*f),I=new Ar(w,_,S,f);I.type=An,I.needsUpdate=!0;let v=b*4;for(let A=0;A<f;A++){let R=m[A],U=d[A],k=y[A],L=_*S*4*A;for(let z=0;z<R.count;z++){let Y=z*v;p===!0&&(s.fromBufferAttribute(R,z),w[L+Y+0]=s.x,w[L+Y+1]=s.y,w[L+Y+2]=s.z,w[L+Y+3]=0),x===!0&&(s.fromBufferAttribute(U,z),w[L+Y+4]=s.x,w[L+Y+5]=s.y,w[L+Y+6]=s.z,w[L+Y+7]=0),M===!0&&(s.fromBufferAttribute(k,z),w[L+Y+8]=s.x,w[L+Y+9]=s.y,w[L+Y+10]=s.z,w[L+Y+11]=k.itemSize===4?s.w:1)}}h={count:f,texture:I,size:new Ft(_,S)},n.set(o,h),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function g1(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var x1={[Ic]:"LINEAR_TONE_MAPPING",[Lc]:"REINHARD_TONE_MAPPING",[Dc]:"CINEON_TONE_MAPPING",[Yr]:"ACES_FILMIC_TONE_MAPPING",[Nc]:"AGX_TONE_MAPPING",[Fc]:"NEUTRAL_TONE_MAPPING",[Uc]:"CUSTOM_TONE_MAPPING"};function v1(i,t,e,n,s,r){let a=new Je(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new ve;c.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ue([0,2,0,0,2,0],2));let u=new ho({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Me(c,u),h=new Bi(-1,1,1,-1,0,1),p=null,x=null,M=!1,m,d=null,y=[],b=!1;this.setSize=function(_,S){a.setSize(_,S),o!==null&&o.setSize(_,S),l!==null&&l.setSize(_,S);for(let w=0;w<y.length;w++){let I=y[w];I.setSize&&I.setSize(_,S)}},this.setEffects=function(_){y=_,b=y.length>0&&y[0].isRenderPass===!0;let S=a.width,w=a.height;y.length>0&&o===null&&(o=new Je(S,w,{type:fn,depthBuffer:!1,stencilBuffer:!1}),l=new Je(S,w,{type:fn,depthBuffer:!1,stencilBuffer:!1}));for(let I=0;I<y.length;I++){let v=y[I];v.setSize&&v.setSize(S,w)}},this.begin=function(_,S){if(M||_.toneMapping===Hn&&y.length===0)return!1;if(d=S,S!==null){let w=S.width,I=S.height;(a.width!==w||a.height!==I)&&this.setSize(w,I)}return b===!1&&_.setRenderTarget(a),m=_.toneMapping,_.toneMapping=Hn,!0},this.hasRenderPass=function(){return b},this.end=function(_,S){_.toneMapping=m,M=!0;let w=a,I=o;for(let v=0;v<y.length;v++){let E=y[v];E.enabled!==!1&&(E.render(_,I,w,S),E.needsSwap!==!1&&(w=I,I=I===o?l:o))}if(p!==_.outputColorSpace||x!==_.toneMapping){p=_.outputColorSpace,x=_.toneMapping,u.defines={},oe.getTransfer(p)===ge&&(u.defines.SRGB_TRANSFER="");let v=x1[x];v&&(u.defines[v]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=w.texture,_.setRenderTarget(d),_.render(f,h),d=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var Hf=new je,ch=new Di(1,1),Gf=new Ar,Wf=new no,Xf=new Dr,Sf=[],wf=[],Ef=new Float32Array(16),Tf=new Float32Array(9),Af=new Float32Array(4);function ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Sf[s];if(r===void 0&&(r=new Float32Array(s),Sf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Tl(i,t){let e=wf[t];e===void 0&&(e=new Int32Array(t),wf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function S1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;Af.set(n),i.uniformMatrix2fv(this.addr,!1,Af),Ge(e,n)}}function w1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;Tf.set(n),i.uniformMatrix3fv(this.addr,!1,Tf),Ge(e,n)}}function E1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;Ef.set(n),i.uniformMatrix4fv(this.addr,!1,Ef),Ge(e,n)}}function T1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function P1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function U1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ch.compareFunction=e.isReversedDepthBuffer()?_l:vl,r=ch):r=Hf,e.setTexture2D(t||r,s)}function N1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wf,s)}function F1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Xf,s)}function O1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gf,s)}function B1(i){switch(i){case 5126:return _1;case 35664:return y1;case 35665:return M1;case 35666:return b1;case 35674:return S1;case 35675:return w1;case 35676:return E1;case 5124:case 35670:return T1;case 35667:case 35671:return A1;case 35668:case 35672:return R1;case 35669:case 35673:return C1;case 5125:return P1;case 36294:return I1;case 36295:return L1;case 36296:return D1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return F1;case 36289:case 36303:case 36311:case 36292:return O1}}function k1(i,t){i.uniform1fv(this.addr,t)}function z1(i,t){let e=ir(t,this.size,2);i.uniform2fv(this.addr,e)}function V1(i,t){let e=ir(t,this.size,3);i.uniform3fv(this.addr,e)}function H1(i,t){let e=ir(t,this.size,4);i.uniform4fv(this.addr,e)}function G1(i,t){let e=ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function W1(i,t){let e=ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function X1(i,t){let e=ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q1(i,t){i.uniform1iv(this.addr,t)}function $1(i,t){i.uniform2iv(this.addr,t)}function Y1(i,t){i.uniform3iv(this.addr,t)}function Z1(i,t){i.uniform4iv(this.addr,t)}function J1(i,t){i.uniform1uiv(this.addr,t)}function K1(i,t){i.uniform2uiv(this.addr,t)}function j1(i,t){i.uniform3uiv(this.addr,t)}function Q1(i,t){i.uniform4uiv(this.addr,t)}function tx(i,t,e){let n=this.cache,s=t.length,r=Tl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ch:a=Hf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ex(i,t,e){let n=this.cache,s=t.length,r=Tl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Wf,r[a])}function nx(i,t,e){let n=this.cache,s=t.length,r=Tl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Xf,r[a])}function ix(i,t,e){let n=this.cache,s=t.length,r=Tl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Gf,r[a])}function sx(i){switch(i){case 5126:return k1;case 35664:return z1;case 35665:return V1;case 35666:return H1;case 35674:return G1;case 35675:return W1;case 35676:return X1;case 5124:case 35670:return q1;case 35667:case 35671:return $1;case 35668:case 35672:return Y1;case 35669:case 35673:return Z1;case 5125:return J1;case 36294:return K1;case 36295:return j1;case 36296:return Q1;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}var hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=B1(e.type)}},uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sx(e.type)}},fh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},oh=/(\w+)(\])?(\[|\.)?/g;function Rf(i,t){i.seq.push(t),i.map[t.id]=t}function rx(i,t,e){let n=i.name,s=n.length;for(oh.lastIndex=0;;){let r=oh.exec(n),a=oh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rf(e,c===void 0?new hh(o,i,t):new uh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new fh(o),Rf(e,f)),e=f}}}var nr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);rx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Cf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ax=37297,ox=0;function lx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Pf=new Jt;function cx(i){oe._getMatrix(Pf,oe.workingColorSpace,i);let t=`mat3( ${Pf.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case Er:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function If(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+lx(i.getShaderSource(t),o)}else return r}function hx(i,t){let e=cx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var ux={[Ic]:"Linear",[Lc]:"Reinhard",[Dc]:"Cineon",[Yr]:"ACESFilmic",[Nc]:"AgX",[Fc]:"Neutral",[Uc]:"Custom"};function fx(i,t){let e=ux[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ml=new N;function dx(){oe.getLuminanceCoefficients(Ml);let i=Ml.x.toFixed(4),t=Ml.y.toFixed(4),e=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function mx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function oa(i){return i!==""}function Lf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Df(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(i){return i.replace(xx,_x)}var vx=new Map;function _x(i,t){let e=se[t];if(e===void 0){let n=vx.get(t);if(n!==void 0)e=se[n],qt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return dh(e)}var yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uf(i){return i.replace(yx,Mx)}function Mx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var bx={[os]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};function Sx(i){return bx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wx={[Hi]:"ENVMAP_TYPE_CUBE",[cs]:"ENVMAP_TYPE_CUBE",[Zr]:"ENVMAP_TYPE_CUBE_UV"};function Ex(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":wx[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Tx={[cs]:"ENVMAP_MODE_REFRACTION"};function Ax(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Rx={[Po]:"ENVMAP_BLENDING_MULTIPLY",[Ku]:"ENVMAP_BLENDING_MIX",[ju]:"ENVMAP_BLENDING_ADD"};function Cx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Rx[i.combine]||"ENVMAP_BLENDING_NONE"}function Px(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ix(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Sx(e),c=Ex(e),u=Ax(e),f=Cx(e),h=Px(e),p=px(e),x=mx(r),M=s.createProgram(),m,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(oa).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(oa).join(`
`),d.length>0&&(d+=`
`)):(m=[Nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),d=[Nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hn?"#define TONE_MAPPING":"",e.toneMapping!==Hn?se.tonemapping_pars_fragment:"",e.toneMapping!==Hn?fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,hx("linearToOutputTexel",e.outputColorSpace),dx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oa).join(`
`)),a=dh(a),a=Lf(a,e),a=Df(a,e),o=dh(o),o=Lf(o,e),o=Df(o,e),a=Uf(a),o=Uf(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=y+m+a,_=y+d+o,S=Cf(s,s.VERTEX_SHADER,b),w=Cf(s,s.FRAGMENT_SHADER,_);s.attachShader(M,S),s.attachShader(M,w),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function I(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(M)||"",k=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(w)||"",z=U.trim(),Y=k.trim(),J=L.trim(),rt=!0,$=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(rt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,S,w);else{let nt=If(s,S,"vertex"),st=If(s,w,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+nt+`
`+st)}else z!==""?qt("WebGLProgram: Program Info Log:",z):(Y===""||J==="")&&($=!1);$&&(R.diagnostics={runnable:rt,programLog:z,vertexShader:{log:Y,prefix:m},fragmentShader:{log:J,prefix:d}})}s.deleteShader(S),s.deleteShader(w),v=new nr(s,M),E=gx(s,M)}let v;this.getUniforms=function(){return v===void 0&&I(this),v};let E;this.getAttributes=function(){return E===void 0&&I(this),E};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(M,ax)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ox++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=S,this.fragmentShader=w,this}var Lx=0,ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new mh(t),e.set(t,n)),n}},mh=class{constructor(t){this.id=Lx++,this.code=t,this.usedTimes=0}};function Dx(i){return i===Wi||i===ea||i===na}function Ux(i,t,e,n,s,r){let a=new Ws,o=new ph,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function M(v,E,A,R,U,k){let L=R.fog,z=U.geometry,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,J=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,rt=t.get(v.envMap||Y,J),$=rt&&rt.mapping===Zr?rt.image.height:null,nt=p[v.type];v.precision!==null&&(h=n.getMaxPrecision(v.precision),h!==v.precision&&qt("WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));let st=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,bt=st!==void 0?st.length:0,C=0;z.morphAttributes.position!==void 0&&(C=1),z.morphAttributes.normal!==void 0&&(C=2),z.morphAttributes.color!==void 0&&(C=3);let F,H,ot,X;if(nt){let ye=ri[nt];F=ye.vertexShader,H=ye.fragmentShader}else{F=v.vertexShader,H=v.fragmentShader;let ye=o.getVertexShaderStage(v),ee=o.getFragmentShaderStage(v);o.update(v,ye,ee),ot=ye.id,X=ee.id}let q=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),ht=U.isInstancedMesh===!0,gt=U.isBatchedMesh===!0,Tt=!!v.map,jt=!!v.matcap,$t=!!rt,Bt=!!v.aoMap,ae=!!v.lightMap,Qt=!!v.bumpMap&&v.wireframe===!1,it=!!v.normalMap,ut=!!v.displacementMap,vt=!!v.emissiveMap,wt=!!v.metalnessMap,Dt=!!v.roughnessMap,O=v.anisotropy>0,kt=v.clearcoat>0,Pt=v.dispersion>0,P=v.retroreflectivity>0,g=v.iridescence>0,D=v.sheen>0,B=v.transmission>0,Z=O&&!!v.anisotropyMap,mt=kt&&!!v.clearcoatMap,xt=kt&&!!v.clearcoatNormalMap,Q=kt&&!!v.clearcoatRoughnessMap,G=g&&!!v.iridescenceMap,tt=g&&!!v.iridescenceThicknessMap,Mt=D&&!!v.sheenColorMap,dt=D&&!!v.sheenRoughnessMap,pt=!!v.specularMap,_t=!!v.specularColorMap,It=!!v.specularIntensityMap,Vt=B&&!!v.transmissionMap,V=B&&!!v.thicknessMap,yt=!!v.gradientMap,at=!!v.alphaMap,Et=v.alphaTest>0,St=!!v.alphaHash,ft=!!v.extensions,Ht=Hn;v.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ht=i.toneMapping);let Ot={shaderID:nt,shaderType:v.type,shaderName:v.name,vertexShader:F,fragmentShader:H,defines:v.defines,customVertexShaderID:ot,customFragmentShaderID:X,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:gt,batchingColor:gt&&U._colorsTexture!==null,instancing:ht,instancingColor:ht&&U.instanceColor!==null,instancingMorph:ht&&U.morphTexture!==null,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Tt,matcap:jt,envMap:$t,envMapMode:$t&&rt.mapping,envMapCubeUVHeight:$,aoMap:Bt,lightMap:ae,bumpMap:Qt,normalMap:it,displacementMap:ut,emissiveMap:vt,normalMapObjectSpace:it&&v.normalMapType===ef,normalMapTangentSpace:it&&v.normalMapType===xl,packedNormalMap:it&&v.normalMapType===xl&&Dx(v.normalMap.format),metalnessMap:wt,roughnessMap:Dt,anisotropy:O,anisotropyMap:Z,clearcoat:kt,clearcoatMap:mt,clearcoatNormalMap:xt,clearcoatRoughnessMap:Q,dispersion:Pt,retroreflection:P,iridescence:g,iridescenceMap:G,iridescenceThicknessMap:tt,sheen:D,sheenColorMap:Mt,sheenRoughnessMap:dt,specularMap:pt,specularColorMap:_t,specularIntensityMap:It,transmission:B,transmissionMap:Vt,thicknessMap:V,gradientMap:yt,opaque:v.transparent===!1&&v.blending===gi&&v.alphaToCoverage===!1,alphaMap:at,alphaTest:Et,alphaHash:St,combine:v.combine,mapUv:Tt&&x(v.map.channel),aoMapUv:Bt&&x(v.aoMap.channel),lightMapUv:ae&&x(v.lightMap.channel),bumpMapUv:Qt&&x(v.bumpMap.channel),normalMapUv:it&&x(v.normalMap.channel),displacementMapUv:ut&&x(v.displacementMap.channel),emissiveMapUv:vt&&x(v.emissiveMap.channel),metalnessMapUv:wt&&x(v.metalnessMap.channel),roughnessMapUv:Dt&&x(v.roughnessMap.channel),anisotropyMapUv:Z&&x(v.anisotropyMap.channel),clearcoatMapUv:mt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:xt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:G&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:dt&&x(v.sheenRoughnessMap.channel),specularMapUv:pt&&x(v.specularMap.channel),specularColorMapUv:_t&&x(v.specularColorMap.channel),specularIntensityMapUv:It&&x(v.specularIntensityMap.channel),transmissionMapUv:Vt&&x(v.transmissionMap.channel),thicknessMapUv:V&&x(v.thicknessMap.channel),alphaMapUv:at&&x(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(it||O),vertexNormals:!!z.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(Tt||at),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||z.attributes.normal===void 0&&it===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:lt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:C,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:k.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ht,decodeVideoTexture:Tt&&v.map.isVideoTexture===!0&&oe.getTransfer(v.map.colorSpace)===ge,decodeVideoTextureEmissive:vt&&v.emissiveMap.isVideoTexture===!0&&oe.getTransfer(v.emissiveMap.colorSpace)===ge,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ei,flipSided:v.side===Qe,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ft&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&v.extensions.multiDraw===!0||gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function m(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)E.push(A),E.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(d(E,v),y(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function d(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapCubeUVHeight),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.morphAttributeCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function y(v,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){let E=p[v.type],A;if(E){let R=ri[E];A=gf.clone(R.uniforms)}else A=v.uniforms;return A}function _(v,E){let A=u.get(E);return A!==void 0?++A.usedTimes:(A=new Ix(i,E,v,s),c.push(A),u.set(E,A)),A}function S(v){if(--v.usedTimes===0){let E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function I(){o.dispose()}return{getParameters:M,getProgramCacheKey:m,getUniforms:b,acquireProgram:_,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:I}}function Nx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Fx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ff(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Of(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,x,M,m,d){let y=i[t];return y===void 0?(y={id:h.id,object:h,geometry:p,material:x,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:m,group:d},i[t]=y):(y.id=h.id,y.object=h,y.geometry=p,y.material=x,y.materialVariant=a(h),y.groupOrder=M,y.renderOrder=h.renderOrder,y.z=m,y.group=d),t++,y}function l(h,p,x,M,m,d,y){y.reversedDepth===!0&&(m=-m);let b=o(h,p,x,M,m,d);x.transmission>0?n.push(b):x.transparent===!0?s.push(b):e.push(b)}function c(h,p,x,M,m,d){let y=o(h,p,x,M,m,d);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):e.unshift(y)}function u(h,p){e.length>1&&e.sort(h||Fx),n.length>1&&n.sort(p||Ff),s.length>1&&s.sort(p||Ff)}function f(){for(let h=t,p=i.length;h<p;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Ox(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Of,i.set(n,[a])):s>=r.length?(a=new Of,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Bx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Lt};break;case"SpotLight":e={position:new N,direction:new N,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function kx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zx=0;function Vx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Hx(i){let t=new Bx,e=kx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new te,a=new te;function o(c){let u=0,f=0,h=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let p=0,x=0,M=0,m=0,d=0,y=0,b=0,_=0,S=0,w=0,I=0,v=0,E=0,A=0;c.sort(Vx);for(let U=0,k=c.length;U<k;U++){let L=c[U],z=L.color,Y=L.intensity,J=L.distance,rt=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Wi?rt=L.shadow.map.texture:rt=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=z.r*Y,f+=z.g*Y,h+=z.b*Y;else if(L.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(L.sh.coefficients[$],Y);A++}else if(L.isSunLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let nt=L.shadow,st=e.get(L);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),n.sunShadow[x]=st,n.sunShadowMap[x]=rt;let bt=nt.getViewportCount();for(let C=0;C<bt;C++)n.sunShadowMatrix[M+C]=nt.getMatrix(C),n.sunShadowCascade[M+C]=nt._cascadeData[C];M+=bt,x++}n.sun[p]=$,p++}else if(L.isDirectionalLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let nt=L.shadow,st=e.get(L);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,n.directionalShadow[m]=st,n.directionalShadowMap[m]=rt,n.directionalShadowMatrix[m]=L.shadow.matrix,S++}n.directional[m]=$,m++}else if(L.isSpotLight){let $=t.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(z).multiplyScalar(Y),$.distance=J,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,n.spot[y]=$;let nt=L.shadow;if(L.map&&(n.spotLightMap[v]=L.map,v++,nt.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[y]=nt.matrix,L.castShadow){let st=e.get(L);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,n.spotShadow[y]=st,n.spotShadowMap[y]=rt,I++}y++}else if(L.isRectAreaLight){let $=t.get(L);$.color.copy(z).multiplyScalar(Y),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=$,b++}else if(L.isPointLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){let nt=L.shadow,st=e.get(L);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,st.shadowCameraNear=nt.camera.near,st.shadowCameraFar=nt.camera.far,n.pointShadow[d]=st,n.pointShadowMap[d]=rt,n.pointShadowMatrix[d]=L.shadow.matrix,w++}n.point[d]=$,d++}else if(L.isHemisphereLight){let $=t.get(L);$.skyColor.copy(L.color).multiplyScalar(Y),$.groundColor.copy(L.groundColor).multiplyScalar(Y),n.hemi[_]=$,_++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let R=n.hash;(R.sunLength!==p||R.directionalLength!==m||R.pointLength!==d||R.spotLength!==y||R.rectAreaLength!==b||R.hemiLength!==_||R.numSunShadows!==x||R.numDirectionalShadows!==S||R.numPointShadows!==w||R.numSpotShadows!==I||R.numSpotMaps!==v||R.numLightProbes!==A)&&(n.sun.length=p,n.directional.length=m,n.spot.length=y,n.rectArea.length=b,n.point.length=d,n.hemi.length=_,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=I,n.spotShadowMap.length=I,n.spotLightMatrix.length=I+v-E,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,R.sunLength=p,R.directionalLength=m,R.pointLength=d,R.spotLength=y,R.rectAreaLength=b,R.hemiLength=_,R.numSunShadows=x,R.numDirectionalShadows=S,R.numPointShadows=w,R.numSpotShadows=I,R.numSpotMaps=v,R.numLightProbes=A,n.version=zx++)}function l(c,u){let f=0,h=0,p=0,x=0,M=0,m=0,d=u.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let _=c[y];if(_.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(d),f++}else if(_.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),h++}else if(_.isSpotLight){let S=n.spot[x];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),x++}else if(_.isRectAreaLight){let S=n.rectArea[M];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(d),a.identity(),r.copy(_.matrixWorld),r.premultiply(d),a.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),M++}else if(_.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(d),p++}else if(_.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(d),m++}}}return{setup:o,setupView:l,state:n}}function Bf(i){let t=new Hx(i),e=[],n=[],s=[];function r(h){f.camera=h,e.length=0,n.length=0,s.length=0}function a(h){e.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){t.setup(e)}function u(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function Gx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Bf(i),t.set(s,[o])):r>=a.length?(o=new Bf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xx=`uniform sampler2D shadow_pass;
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
}`,qx=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],$x=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],kf=new te,aa=new N,lh=new N;function Yx(i,t,e){let n=new qs,s=new Ft,r=new Ft,a=new xe,o=new uo,l=new fo,c={},u=e.maxTextureSize,f={[Vi]:Qe,[Qe]:Vi,[ei]:ei},h=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Wx,fragmentShader:Xx}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let x=new ve;x.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Me(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=os;let d=this.type;this.render=function(w,I,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Uu&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=os);let E=i.getRenderTarget(),A=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ni),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let k=d!==this.type;k&&I.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=w.length;L<z;L++){let Y=w[L],J=Y.shadow;if(J===void 0){qt("WebGLShadowMap:",Y,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let rt=J.getFrameExtents();s.multiply(rt),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/rt.x),s.x=r.x*rt.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/rt.y),s.y=r.y*rt.y,J.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=$,J.map===null||k===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Zs){if(Y.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new Je(s.x,s.y,{format:Wi,type:fn,minFilter:Oe,magFilter:Oe,generateMipmaps:!1}),J.map.texture.name=Y.name+".shadowMap",J.map.depthTexture=new Di(s.x,s.y,An),J.map.depthTexture.name=Y.name+".shadowMapDepth",J.map.depthTexture.format=Qn,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Ze,J.map.depthTexture.magFilter=Ze}else Y.isPointLight?(J.map=new Sl(s.x),J.map.depthTexture=new oo(s.x,Gn)):(J.map=new Je(s.x,s.y),J.map.depthTexture=new Di(s.x,s.y,Gn)),J.map.depthTexture.name=Y.name+".shadowMap",J.map.depthTexture.format=Qn,this.type===os?(J.map.depthTexture.compareFunction=$?_l:vl,J.map.depthTexture.minFilter=Oe,J.map.depthTexture.magFilter=Oe):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Ze,J.map.depthTexture.magFilter=Ze);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let nt=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();Y.isPointLight!==!0&&J.updateMatrices(Y,v);for(let st=0;st<nt;st++){let bt=J.getCamera(st);if(Y.isPointLight){let C=J.camera,F=J.matrix,H=Y.distance||C.far;H!==C.far&&(C.far=H,C.updateProjectionMatrix()),aa.setFromMatrixPosition(Y.matrixWorld),C.position.copy(aa),lh.copy(C.position),lh.add(qx[st]),C.up.copy($x[st]),C.lookAt(lh),C.updateMatrixWorld(),F.makeTranslation(-aa.x,-aa.y,-aa.z),kf.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),J._frustum.setFromProjectionMatrix(kf,C.coordinateSystem,C.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,st),i.clear();else{st===0&&(i.setRenderTarget(J.map),i.clear());let C=J.getViewport(st);a.set(r.x*C.x,r.y*C.y,r.x*C.z,r.y*C.w),U.viewport(a)}n=J.getFrustum(st),_(I,v,bt,Y,this.type)}J.isPointLightShadow!==!0&&this.type===Zs&&y(J,v),J.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(E,A,R)};function y(w,I){let v=t.update(M);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Je(s.x,s.y,{format:Wi,type:fn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(I,null,v,h,M,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(I,null,v,p,M,null)}function b(w,I,v,E){let A=null,R=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)A=R;else if(A=v.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let U=A.uuid,k=I.uuid,L=c[U];L===void 0&&(L={},c[U]=L);let z=L[k];z===void 0&&(z=A.clone(),L[k]=z,I.addEventListener("dispose",S)),A=z}if(A.visible=I.visible,A.wireframe=I.wireframe,E===Zs?A.side=I.shadowSide!==null?I.shadowSide:I.side:A.side=I.shadowSide!==null?I.shadowSide:f[I.side],A.alphaMap=I.alphaMap,A.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,A.map=I.map,A.clipShadows=I.clipShadows,A.clippingPlanes=I.clippingPlanes,A.clipIntersection=I.clipIntersection,A.displacementMap=I.displacementMap,A.displacementScale=I.displacementScale,A.displacementBias=I.displacementBias,A.wireframeLinewidth=I.wireframeLinewidth,A.linewidth=I.linewidth,v.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=i.properties.get(A);U.light=v}return A}function _(w,I,v,E,A){if(w.visible===!1)return;if(w.layers.test(I.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===Zs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let k=t.update(w),L=w.material;if(Array.isArray(L)){let z=k.groups;for(let Y=0,J=z.length;Y<J;Y++){let rt=z[Y],$=L[rt.materialIndex];if($&&$.visible){let nt=b(w,$,E,A);w.onBeforeShadow(i,w,I,v,k,nt,rt),i.renderBufferDirect(v,null,k,nt,w,rt),w.onAfterShadow(i,w,I,v,k,nt,rt)}}}else if(L.visible){let z=b(w,L,E,A);w.onBeforeShadow(i,w,I,v,k,z,null),i.renderBufferDirect(v,null,k,z,w,null),w.onAfterShadow(i,w,I,v,k,z,null)}}let U=w.children;for(let k=0,L=U.length;k<L;k++)_(U[k],I,v,E,A)}function S(w){w.target.removeEventListener("dispose",S);for(let v in c){let E=c[v],A=w.target.uuid;A in E&&(E[A].dispose(),delete E[A])}}}function Zx(i,t){function e(){let V=!1,yt=new xe,at=null,Et=new xe(0,0,0,0);return{setMask:function(St){at!==St&&!V&&(i.colorMask(St,St,St,St),at=St)},setLocked:function(St){V=St},setClear:function(St,ft,Ht,Ot,ye){ye===!0&&(St*=Ot,ft*=Ot,Ht*=Ot),yt.set(St,ft,Ht,Ot),Et.equals(yt)===!1&&(i.clearColor(St,ft,Ht,Ot),Et.copy(yt))},reset:function(){V=!1,at=null,Et.set(-1,0,0,0)}}}function n(){let V=!1,yt=!1,at=null,Et=null,St=null;return{setReversed:function(ft){if(yt!==ft){let Ht=t.get("EXT_clip_control");ft?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),yt=ft;let Ot=St;St=null,this.setClear(Ot)}},getReversed:function(){return yt},setTest:function(ft){ft?q(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(ft){at!==ft&&!V&&(i.depthMask(ft),at=ft)},setFunc:function(ft){if(yt&&(ft=pf[ft]),Et!==ft){switch(ft){case Xa:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case $a:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case Ya:i.depthFunc(i.EQUAL);break;case Za:i.depthFunc(i.GEQUAL);break;case Ja:i.depthFunc(i.GREATER);break;case Ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=ft}},setLocked:function(ft){V=ft},setClear:function(ft){St!==ft&&(St=ft,yt&&(ft=1-ft),i.clearDepth(ft))},reset:function(){V=!1,at=null,Et=null,St=null,yt=!1}}}function s(){let V=!1,yt=null,at=null,Et=null,St=null,ft=null,Ht=null,Ot=null,ye=null;return{setTest:function(ee){V||(ee?q(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(ee){yt!==ee&&!V&&(i.stencilMask(ee),yt=ee)},setFunc:function(ee,tn,De){(at!==ee||Et!==tn||St!==De)&&(i.stencilFunc(ee,tn,De),at=ee,Et=tn,St=De)},setOp:function(ee,tn,De){(ft!==ee||Ht!==tn||Ot!==De)&&(i.stencilOp(ee,tn,De),ft=ee,Ht=tn,Ot=De)},setLocked:function(ee){V=ee},setClear:function(ee){ye!==ee&&(i.clearStencil(ee),ye=ee)},reset:function(){V=!1,yt=null,at=null,Et=null,St=null,ft=null,Ht=null,Ot=null,ye=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},f={},h={},p=new WeakMap,x=[],M=null,m=!1,d=null,y=null,b=null,_=null,S=null,w=null,I=null,v=new Lt(0,0,0),E=0,A=!1,R=null,U=null,k=null,L=null,z=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,rt=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec($)[1]),J=rt>=1):$.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),J=rt>=2);let nt=null,st={},bt=i.getParameter(i.SCISSOR_BOX),C=i.getParameter(i.VIEWPORT),F=new xe().fromArray(bt),H=new xe().fromArray(C);function ot(V,yt,at,Et){let St=new Uint8Array(4),ft=i.createTexture();i.bindTexture(V,ft),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<at;Ht++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(yt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return ft}let X={};X[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(i.DEPTH_TEST),a.setFunc(ks),Qt(!1),it(Ac),q(i.CULL_FACE),Bt(ni);function q(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function lt(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function ht(V,yt){return h[V]!==yt?(i.bindFramebuffer(V,yt),h[V]=yt,V===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=yt),V===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function gt(V,yt){let at=x,Et=!1;if(V){at=p.get(yt),at===void 0&&(at=[],p.set(yt,at));let St=V.textures;if(at.length!==St.length||at[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Ht=St.length;ft<Ht;ft++)at[ft]=i.COLOR_ATTACHMENT0+ft;at.length=St.length,Et=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,Et=!0);Et&&i.drawBuffers(at)}function Tt(V){return M!==V?(i.useProgram(V),M=V,!0):!1}let jt={[ls]:i.FUNC_ADD,[Nu]:i.FUNC_SUBTRACT,[Fu]:i.FUNC_REVERSE_SUBTRACT};jt[Ou]=i.MIN,jt[Bu]=i.MAX;let $t={[ku]:i.ZERO,[Co]:i.ONE,[zu]:i.SRC_COLOR,[$r]:i.SRC_ALPHA,[qu]:i.SRC_ALPHA_SATURATE,[Wu]:i.DST_COLOR,[Hu]:i.DST_ALPHA,[Vu]:i.ONE_MINUS_SRC_COLOR,[Pc]:i.ONE_MINUS_SRC_ALPHA,[Xu]:i.ONE_MINUS_DST_COLOR,[Gu]:i.ONE_MINUS_DST_ALPHA,[$u]:i.CONSTANT_COLOR,[Yu]:i.ONE_MINUS_CONSTANT_COLOR,[Zu]:i.CONSTANT_ALPHA,[Ju]:i.ONE_MINUS_CONSTANT_ALPHA};function Bt(V,yt,at,Et,St,ft,Ht,Ot,ye,ee){if(V===ni){m===!0&&(lt(i.BLEND),m=!1);return}if(m===!1&&(q(i.BLEND),m=!0),V!==Ro){if(V!==d||ee!==A){if((y!==ls||S!==ls)&&(i.blendEquation(i.FUNC_ADD),y=ls,S=ls),ee)switch(V){case gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Js:i.blendFunc(i.ONE,i.ONE);break;case Rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",V);break}else switch(V){case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rc:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cc:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",V);break}b=null,_=null,w=null,I=null,v.set(0,0,0),E=0,d=V,A=ee}return}St=St||yt,ft=ft||at,Ht=Ht||Et,(yt!==y||St!==S)&&(i.blendEquationSeparate(jt[yt],jt[St]),y=yt,S=St),(at!==b||Et!==_||ft!==w||Ht!==I)&&(i.blendFuncSeparate($t[at],$t[Et],$t[ft],$t[Ht]),b=at,_=Et,w=ft,I=Ht),(Ot.equals(v)===!1||ye!==E)&&(i.blendColor(Ot.r,Ot.g,Ot.b,ye),v.copy(Ot),E=ye),d=V,A=!1}function ae(V,yt){V.side===ei?lt(i.CULL_FACE):q(i.CULL_FACE);let at=V.side===Qe;yt&&(at=!at),Qt(at),V.blending===gi&&V.transparent===!1?Bt(ni):Bt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Et=V.stencilWrite;o.setTest(Et),Et&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),vt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(V){R!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),R=V)}function it(V){V!==Lu?(q(i.CULL_FACE),V!==U&&(V===Ac?i.cullFace(i.BACK):V===Du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),U=V}function ut(V){V!==k&&(J&&i.lineWidth(V),k=V)}function vt(V,yt,at){V?(q(i.POLYGON_OFFSET_FILL),(L!==yt||z!==at)&&(L=yt,z=at,a.getReversed()&&(yt=-yt),i.polygonOffset(yt,at))):lt(i.POLYGON_OFFSET_FILL)}function wt(V){V?q(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function Dt(V){V===void 0&&(V=i.TEXTURE0+Y-1),nt!==V&&(i.activeTexture(V),nt=V)}function O(V,yt,at){at===void 0&&(nt===null?at=i.TEXTURE0+Y-1:at=nt);let Et=st[at];Et===void 0&&(Et={type:void 0,texture:void 0},st[at]=Et),(Et.type!==V||Et.texture!==yt)&&(nt!==at&&(i.activeTexture(at),nt=at),i.bindTexture(V,yt||X[V]),Et.type=V,Et.texture=yt)}function kt(){let V=st[nt];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Pt(){try{i.compressedTexImage2D(...arguments)}catch(V){Zt("WebGLState:",V)}}function P(){try{i.compressedTexImage3D(...arguments)}catch(V){Zt("WebGLState:",V)}}function g(){try{i.texSubImage2D(...arguments)}catch(V){Zt("WebGLState:",V)}}function D(){try{i.texSubImage3D(...arguments)}catch(V){Zt("WebGLState:",V)}}function B(){try{i.compressedTexSubImage2D(...arguments)}catch(V){Zt("WebGLState:",V)}}function Z(){try{i.compressedTexSubImage3D(...arguments)}catch(V){Zt("WebGLState:",V)}}function mt(){try{i.texStorage2D(...arguments)}catch(V){Zt("WebGLState:",V)}}function xt(){try{i.texStorage3D(...arguments)}catch(V){Zt("WebGLState:",V)}}function Q(){try{i.texImage2D(...arguments)}catch(V){Zt("WebGLState:",V)}}function G(){try{i.texImage3D(...arguments)}catch(V){Zt("WebGLState:",V)}}function tt(V){return f[V]!==void 0?f[V]:i.getParameter(V)}function Mt(V,yt){f[V]!==yt&&(i.pixelStorei(V,yt),f[V]=yt)}function dt(V){F.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),F.copy(V))}function pt(V){H.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),H.copy(V))}function _t(V,yt){let at=c.get(yt);at===void 0&&(at=new WeakMap,c.set(yt,at));let Et=at.get(V);Et===void 0&&(Et=i.getUniformBlockIndex(yt,V.name),at.set(V,Et))}function It(V,yt){let Et=c.get(yt).get(V);l.get(yt)!==Et&&(i.uniformBlockBinding(yt,Et,V.__bindingPointIndex),l.set(yt,Et))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},nt=null,st={},h={},p=new WeakMap,x=[],M=null,m=!1,d=null,y=null,b=null,_=null,S=null,w=null,I=null,v=new Lt(0,0,0),E=0,A=!1,R=null,U=null,k=null,L=null,z=null,F.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:q,disable:lt,bindFramebuffer:ht,drawBuffers:gt,useProgram:Tt,setBlending:Bt,setMaterial:ae,setFlipSided:Qt,setCullFace:it,setLineWidth:ut,setPolygonOffset:vt,setScissorTest:wt,activeTexture:Dt,bindTexture:O,unbindTexture:kt,compressedTexImage2D:Pt,compressedTexImage3D:P,texImage2D:Q,texImage3D:G,pixelStorei:Mt,getParameter:tt,updateUBOMapping:_t,uniformBlockBinding:It,texStorage2D:mt,texStorage3D:xt,texSubImage2D:g,texSubImage3D:D,compressedTexSubImage2D:B,compressedTexSubImage3D:Z,scissor:dt,viewport:pt,reset:Vt}}function Jx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,u=new WeakMap,f=new Set,h,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(P,g){return x?new OffscreenCanvas(P,g):Tr("canvas")}function m(P,g,D){let B=1,Z=Pt(P);if((Z.width>D||Z.height>D)&&(B=D/Math.max(Z.width,Z.height)),B<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let mt=Math.floor(B*Z.width),xt=Math.floor(B*Z.height);h===void 0&&(h=M(mt,xt));let Q=g?M(mt,xt):h;return Q.width=mt,Q.height=xt,Q.getContext("2d").drawImage(P,0,0,mt,xt),qt("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+mt+"x"+xt+")."),Q}else return"data"in P&&qt("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),P;return P}function d(P){return P.generateMipmaps}function y(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,g,D,B,Z,mt=!1){if(P!==null){if(i[P]!==void 0)return i[P];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let xt;B&&(xt=t.get("EXT_texture_norm16"),xt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=g;if(g===i.RED&&(D===i.FLOAT&&(Q=i.R32F),D===i.HALF_FLOAT&&(Q=i.R16F),D===i.UNSIGNED_BYTE&&(Q=i.R8),D===i.UNSIGNED_SHORT&&xt&&(Q=xt.R16_EXT),D===i.SHORT&&xt&&(Q=xt.R16_SNORM_EXT)),g===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(Q=i.R8UI),D===i.UNSIGNED_SHORT&&(Q=i.R16UI),D===i.UNSIGNED_INT&&(Q=i.R32UI),D===i.BYTE&&(Q=i.R8I),D===i.SHORT&&(Q=i.R16I),D===i.INT&&(Q=i.R32I)),g===i.RG&&(D===i.FLOAT&&(Q=i.RG32F),D===i.HALF_FLOAT&&(Q=i.RG16F),D===i.UNSIGNED_BYTE&&(Q=i.RG8),D===i.UNSIGNED_SHORT&&xt&&(Q=xt.RG16_EXT),D===i.SHORT&&xt&&(Q=xt.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(Q=i.RG8UI),D===i.UNSIGNED_SHORT&&(Q=i.RG16UI),D===i.UNSIGNED_INT&&(Q=i.RG32UI),D===i.BYTE&&(Q=i.RG8I),D===i.SHORT&&(Q=i.RG16I),D===i.INT&&(Q=i.RG32I)),g===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),D===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),D===i.UNSIGNED_INT&&(Q=i.RGB32UI),D===i.BYTE&&(Q=i.RGB8I),D===i.SHORT&&(Q=i.RGB16I),D===i.INT&&(Q=i.RGB32I)),g===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),D===i.UNSIGNED_INT&&(Q=i.RGBA32UI),D===i.BYTE&&(Q=i.RGBA8I),D===i.SHORT&&(Q=i.RGBA16I),D===i.INT&&(Q=i.RGBA32I)),g===i.RGB&&(D===i.UNSIGNED_SHORT&&xt&&(Q=xt.RGB16_EXT),D===i.SHORT&&xt&&(Q=xt.RGB16_SNORM_EXT),D===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),g===i.RGBA){let G=mt?Er:oe.getTransfer(Z);D===i.FLOAT&&(Q=i.RGBA32F),D===i.HALF_FLOAT&&(Q=i.RGBA16F),D===i.UNSIGNED_BYTE&&(Q=G===ge?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT&&xt&&(Q=xt.RGBA16_EXT),D===i.SHORT&&xt&&(Q=xt.RGBA16_SNORM_EXT),D===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function S(P,g){let D;return P?g===null||g===Gn||g===js?D=i.DEPTH24_STENCIL8:g===An?D=i.DEPTH32F_STENCIL8:g===Ks&&(D=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Gn||g===js?D=i.DEPTH_COMPONENT24:g===An?D=i.DEPTH_COMPONENT32F:g===Ks&&(D=i.DEPTH_COMPONENT16),D}function w(P,g){return d(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ze&&P.minFilter!==Oe?Math.log2(Math.max(g.width,g.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?g.mipmaps.length:1}function I(P){let g=P.target;g.removeEventListener("dispose",I),E(g),g.isVideoTexture&&u.delete(g),g.isHTMLTexture&&f.delete(g)}function v(P){let g=P.target;g.removeEventListener("dispose",v),R(g)}function E(P){let g=n.get(P);if(g.__webglInit===void 0)return;let D=P.source,B=p.get(D);if(B){let Z=B[g.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&A(P),Object.keys(B).length===0&&p.delete(D)}n.remove(P)}function A(P){let g=n.get(P);i.deleteTexture(g.__webglTexture);let D=P.source,B=p.get(D);delete B[g.__cacheKey],a.memory.textures--}function R(P){let g=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(g.__webglFramebuffer[B]))for(let Z=0;Z<g.__webglFramebuffer[B].length;Z++)i.deleteFramebuffer(g.__webglFramebuffer[B][Z]);else i.deleteFramebuffer(g.__webglFramebuffer[B]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[B])}else{if(Array.isArray(g.__webglFramebuffer))for(let B=0;B<g.__webglFramebuffer.length;B++)i.deleteFramebuffer(g.__webglFramebuffer[B]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let B=0;B<g.__webglColorRenderbuffer.length;B++)g.__webglColorRenderbuffer[B]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[B]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let D=P.textures;for(let B=0,Z=D.length;B<Z;B++){let mt=n.get(D[B]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),a.memory.textures--),n.remove(D[B])}n.remove(P)}let U=0;function k(){U=0}function L(){return U}function z(P){U=P}function Y(){let P=U;return P>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,P}function J(P){let g=[];return g.push(P.wrapS),g.push(P.wrapT),g.push(P.wrapR||0),g.push(P.magFilter),g.push(P.minFilter),g.push(P.anisotropy),g.push(P.internalFormat),g.push(P.format),g.push(P.type),g.push(P.generateMipmaps),g.push(P.premultiplyAlpha),g.push(P.flipY),g.push(P.unpackAlignment),g.push(P.colorSpace),g.join()}function rt(P,g){let D=n.get(P);if(P.isVideoTexture&&O(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&D.__version!==P.version){let B=P.image;if(B===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(D,P,g);return}}else P.isExternalTexture&&(D.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+g)}function $(P,g){let D=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&D.__version!==P.version){lt(D,P,g);return}else P.isExternalTexture&&(D.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+g)}function nt(P,g){let D=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&D.__version!==P.version){lt(D,P,g);return}e.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+g)}function st(P,g){let D=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&D.__version!==P.version){ht(D,P,g);return}e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+g)}let bt={[kn]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},C={[Ze]:i.NEAREST,[Qu]:i.NEAREST_MIPMAP_NEAREST,[Jr]:i.NEAREST_MIPMAP_LINEAR,[Oe]:i.LINEAR,[Do]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},F={[sf]:i.NEVER,[cf]:i.ALWAYS,[rf]:i.LESS,[vl]:i.LEQUAL,[af]:i.EQUAL,[_l]:i.GEQUAL,[of]:i.GREATER,[lf]:i.NOTEQUAL};function H(P,g){if(g.type===An&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===Oe||g.magFilter===Do||g.magFilter===Jr||g.magFilter===ii||g.minFilter===Oe||g.minFilter===Do||g.minFilter===Jr||g.minFilter===ii)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,bt[g.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,bt[g.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,bt[g.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,C[g.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,C[g.minFilter]),g.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,F[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Ze||g.minFilter!==Jr&&g.minFilter!==ii||g.type===An&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let D=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function ot(P,g){let D=!1;P.__webglInit===void 0&&(P.__webglInit=!0,g.addEventListener("dispose",I));let B=g.source,Z=p.get(B);Z===void 0&&(Z={},p.set(B,Z));let mt=J(g);if(mt!==P.__cacheKey){Z[mt]===void 0&&(Z[mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),Z[mt].usedTimes++;let xt=Z[P.__cacheKey];xt!==void 0&&(Z[P.__cacheKey].usedTimes--,xt.usedTimes===0&&A(g)),P.__cacheKey=mt,P.__webglTexture=Z[mt].texture}return D}function X(P,g,D){return Math.floor(Math.floor(P/D)/g)}function q(P,g,D,B){let mt=P.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,D,B,g.data);else{mt.sort((Mt,dt)=>Mt.start-dt.start);let xt=0;for(let Mt=1;Mt<mt.length;Mt++){let dt=mt[xt],pt=mt[Mt],_t=dt.start+dt.count,It=X(pt.start,g.width,4),Vt=X(dt.start,g.width,4);pt.start<=_t+1&&It===Vt&&X(pt.start+pt.count-1,g.width,4)===It?dt.count=Math.max(dt.count,pt.start+pt.count-dt.start):(++xt,mt[xt]=pt)}mt.length=xt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),G=e.getParameter(i.UNPACK_SKIP_PIXELS),tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let Mt=0,dt=mt.length;Mt<dt;Mt++){let pt=mt[Mt],_t=Math.floor(pt.start/4),It=Math.ceil(pt.count/4),Vt=_t%g.width,V=Math.floor(_t/g.width),yt=It,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,V),e.texSubImage2D(i.TEXTURE_2D,0,Vt,V,yt,at,D,B,g.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,G),e.pixelStorei(i.UNPACK_SKIP_ROWS,tt)}}function lt(P,g,D){let B=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(B=i.TEXTURE_3D);let Z=ot(P,g),mt=g.source;e.bindTexture(B,P.__webglTexture,i.TEXTURE0+D);let xt=n.get(mt);if(mt.version!==xt.__version||Z===!0){if(e.activeTexture(i.TEXTURE0+D),(typeof ImageBitmap!="undefined"&&g.image instanceof ImageBitmap)===!1){let at=oe.getPrimaries(oe.workingColorSpace),Et=g.colorSpace===xi?null:oe.getPrimaries(g.colorSpace),St=g.colorSpace===xi||at===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St)}e.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let G=m(g.image,!1,s.maxTextureSize);G=kt(g,G);let tt=r.convert(g.format,g.colorSpace),Mt=r.convert(g.type),dt=_(g.internalFormat,tt,Mt,g.normalized,g.colorSpace,g.isVideoTexture);H(B,g);let pt,_t=g.mipmaps,It=g.isVideoTexture!==!0,Vt=xt.__version===void 0||Z===!0,V=mt.dataReady,yt=w(g,G);if(g.isDepthTexture)dt=S(g.format===Gi,g.type),Vt&&(It?e.texStorage2D(i.TEXTURE_2D,1,dt,G.width,G.height):e.texImage2D(i.TEXTURE_2D,0,dt,G.width,G.height,0,tt,Mt,null));else if(g.isDataTexture)if(_t.length>0){It&&Vt&&e.texStorage2D(i.TEXTURE_2D,yt,dt,_t[0].width,_t[0].height);for(let at=0,Et=_t.length;at<Et;at++)pt=_t[at],It?V&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,pt.width,pt.height,tt,Mt,pt.data):e.texImage2D(i.TEXTURE_2D,at,dt,pt.width,pt.height,0,tt,Mt,pt.data);g.generateMipmaps=!1}else It?(Vt&&e.texStorage2D(i.TEXTURE_2D,yt,dt,G.width,G.height),V&&q(g,G,tt,Mt)):e.texImage2D(i.TEXTURE_2D,0,dt,G.width,G.height,0,tt,Mt,G.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){It&&Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,dt,_t[0].width,_t[0].height,G.depth);for(let at=0,Et=_t.length;at<Et;at++)if(pt=_t[at],g.format!==mn)if(tt!==null)if(It){if(V)if(g.layerUpdates.size>0){let St=Kc(pt.width,pt.height,g.format,g.type);for(let ft of g.layerUpdates){let Ht=pt.data.subarray(ft*St/pt.data.BYTES_PER_ELEMENT,(ft+1)*St/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,ft,pt.width,pt.height,1,tt,Ht)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,pt.width,pt.height,G.depth,tt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,dt,pt.width,pt.height,G.depth,0,pt.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,pt.width,pt.height,G.depth,tt,Mt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,dt,pt.width,pt.height,G.depth,0,tt,Mt,pt.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{It&&Vt&&e.texStorage2D(i.TEXTURE_2D,yt,dt,_t[0].width,_t[0].height);for(let at=0,Et=_t.length;at<Et;at++)pt=_t[at],g.format!==mn?tt!==null?It?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,pt.width,pt.height,tt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,at,dt,pt.width,pt.height,0,pt.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?V&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,pt.width,pt.height,tt,Mt,pt.data):e.texImage2D(i.TEXTURE_2D,at,dt,pt.width,pt.height,0,tt,Mt,pt.data)}else if(g.isDataArrayTexture)if(It){if(Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,dt,G.width,G.height,G.depth),V)if(g.layerUpdates.size>0){let at=Kc(G.width,G.height,g.format,g.type);for(let Et of g.layerUpdates){let St=G.data.subarray(Et*at/G.data.BYTES_PER_ELEMENT,(Et+1)*at/G.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Et,G.width,G.height,1,tt,Mt,St)}g.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,tt,Mt,G.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,dt,G.width,G.height,G.depth,0,tt,Mt,G.data);else if(g.isData3DTexture)It?(Vt&&e.texStorage3D(i.TEXTURE_3D,yt,dt,G.width,G.height,G.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,tt,Mt,G.data)):e.texImage3D(i.TEXTURE_3D,0,dt,G.width,G.height,G.depth,0,tt,Mt,G.data);else if(g.isFramebufferTexture){if(Vt)if(It)e.texStorage2D(i.TEXTURE_2D,yt,dt,G.width,G.height);else{let at=G.width,Et=G.height;for(let St=0;St<yt;St++)e.texImage2D(i.TEXTURE_2D,St,dt,at,Et,0,tt,Mt,null),at>>=1,Et>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){let at=i.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),G.parentNode!==at){at.appendChild(G),f.add(g),at.onpaint=Et=>{let St=Et.changedElements;for(let ft of f)St.includes(ft.image)&&(ft.needsUpdate=!0)},at.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,G);else{let St=i.RGBA,ft=i.RGBA,Ht=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,St,ft,Ht,G)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(It&&Vt){let at=Pt(_t[0]);e.texStorage2D(i.TEXTURE_2D,yt,dt,at.width,at.height)}for(let at=0,Et=_t.length;at<Et;at++)pt=_t[at],It?V&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,tt,Mt,pt):e.texImage2D(i.TEXTURE_2D,at,dt,tt,Mt,pt);g.generateMipmaps=!1}else if(It){if(Vt){let at=Pt(G);e.texStorage2D(i.TEXTURE_2D,yt,dt,at.width,at.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt,Mt,G)}else e.texImage2D(i.TEXTURE_2D,0,dt,tt,Mt,G);d(g)&&y(B),xt.__version=mt.version,g.onUpdate&&g.onUpdate(g)}P.__version=g.version}function ht(P,g,D){if(g.image.length!==6)return;let B=ot(P,g),Z=g.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+D);let mt=n.get(Z);if(Z.version!==mt.__version||B===!0){e.activeTexture(i.TEXTURE0+D);let xt=oe.getPrimaries(oe.workingColorSpace),Q=g.colorSpace===xi?null:oe.getPrimaries(g.colorSpace),G=g.colorSpace===xi||xt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let tt=g.isCompressedTexture||g.image[0].isCompressedTexture,Mt=g.image[0]&&g.image[0].isDataTexture,dt=[];for(let ft=0;ft<6;ft++)!tt&&!Mt?dt[ft]=m(g.image[ft],!0,s.maxCubemapSize):dt[ft]=Mt?g.image[ft].image:g.image[ft],dt[ft]=kt(g,dt[ft]);let pt=dt[0],_t=r.convert(g.format,g.colorSpace),It=r.convert(g.type),Vt=_(g.internalFormat,_t,It,g.normalized,g.colorSpace),V=g.isVideoTexture!==!0,yt=mt.__version===void 0||B===!0,at=Z.dataReady,Et=w(g,pt);H(i.TEXTURE_CUBE_MAP,g);let St;if(tt){V&&yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,Vt,pt.width,pt.height);for(let ft=0;ft<6;ft++){St=dt[ft].mipmaps;for(let Ht=0;Ht<St.length;Ht++){let Ot=St[Ht];g.format!==mn?_t!==null?V?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht,0,0,Ot.width,Ot.height,_t,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht,Vt,Ot.width,Ot.height,0,Ot.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht,0,0,Ot.width,Ot.height,_t,It,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht,Vt,Ot.width,Ot.height,0,_t,It,Ot.data)}}}else{if(St=g.mipmaps,V&&yt){St.length>0&&Et++;let ft=Pt(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,Vt,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(Mt){V?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,dt[ft].width,dt[ft].height,_t,It,dt[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Vt,dt[ft].width,dt[ft].height,0,_t,It,dt[ft].data);for(let Ht=0;Ht<St.length;Ht++){let ye=St[Ht].image[ft].image;V?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht+1,0,0,ye.width,ye.height,_t,It,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht+1,Vt,ye.width,ye.height,0,_t,It,ye.data)}}else{V?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,_t,It,dt[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Vt,_t,It,dt[ft]);for(let Ht=0;Ht<St.length;Ht++){let Ot=St[Ht];V?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht+1,0,0,_t,It,Ot.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht+1,Vt,_t,It,Ot.image[ft])}}}d(g)&&y(i.TEXTURE_CUBE_MAP),mt.__version=Z.version,g.onUpdate&&g.onUpdate(g)}P.__version=g.version}function gt(P,g,D,B,Z,mt){let xt=r.convert(D.format,D.colorSpace),Q=r.convert(D.type),G=_(D.internalFormat,xt,Q,D.normalized,D.colorSpace),tt=n.get(g),Mt=n.get(D);if(Mt.__renderTarget=g,!tt.__hasExternalTextures){let dt=Math.max(1,g.width>>mt),pt=Math.max(1,g.height>>mt);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,mt,G,dt,pt,g.depth,0,xt,Q,null):e.texImage2D(Z,mt,G,dt,pt,0,xt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Dt(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,Z,Mt.__webglTexture,0,wt(g)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,Z,Mt.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(P,g,D){if(i.bindRenderbuffer(i.RENDERBUFFER,P),g.depthBuffer){let B=g.depthTexture,Z=B&&B.isDepthTexture?B.type:null,mt=S(g.stencilBuffer,Z),xt=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Dt(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(g),mt,g.width,g.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(g),mt,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,mt,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,P)}else{let B=g.textures;for(let Z=0;Z<B.length;Z++){let mt=B[Z],xt=r.convert(mt.format,mt.colorSpace),Q=r.convert(mt.type),G=_(mt.internalFormat,xt,Q,mt.normalized,mt.colorSpace);Dt(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(g),G,g.width,g.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(g),G,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,G,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function jt(P,g,D){let B=g.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(g.depthTexture);if(Z.__renderTarget=g,(!Z.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),B){if(Z.__webglInit===void 0&&(Z.__webglInit=!0,g.depthTexture.addEventListener("dispose",I)),Z.__webglTexture===void 0){Z.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),H(i.TEXTURE_CUBE_MAP,g.depthTexture);let tt=r.convert(g.depthTexture.format),Mt=r.convert(g.depthTexture.type),dt;g.depthTexture.format===Qn?dt=i.DEPTH_COMPONENT24:g.depthTexture.format===Gi&&(dt=i.DEPTH24_STENCIL8);for(let pt=0;pt<6;pt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,dt,g.width,g.height,0,tt,Mt,null)}}else rt(g.depthTexture,0);let mt=Z.__webglTexture,xt=wt(g),Q=B?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,G=g.depthTexture.format===Gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===Qn)Dt(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,Q,mt,0,xt):i.framebufferTexture2D(i.FRAMEBUFFER,G,Q,mt,0);else if(g.depthTexture.format===Gi)Dt(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,Q,mt,0,xt):i.framebufferTexture2D(i.FRAMEBUFFER,G,Q,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(P){let g=n.get(P),D=P.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==P.depthTexture){let B=P.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),B){let Z=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,B.removeEventListener("dispose",Z)};B.addEventListener("dispose",Z),g.__depthDisposeCallback=Z}g.__boundDepthTexture=B}if(P.depthTexture&&!g.__autoAllocateDepthBuffer)if(D)for(let B=0;B<6;B++)jt(g.__webglFramebuffer[B],P,B);else{let B=P.texture.mipmaps;B&&B.length>0?jt(g.__webglFramebuffer[0],P,0):jt(g.__webglFramebuffer,P,0)}else if(D){g.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[B]),g.__webglDepthbuffer[B]===void 0)g.__webglDepthbuffer[B]=i.createRenderbuffer(),Tt(g.__webglDepthbuffer[B],P,!1);else{let Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=g.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,mt)}}else{let B=P.texture.mipmaps;if(B&&B.length>0?e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),Tt(g.__webglDepthbuffer,P,!1);else{let Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,mt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(P,g,D){let B=n.get(P);g!==void 0&&gt(B.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&$t(P)}function ae(P){let g=P.texture,D=n.get(P),B=n.get(g);P.addEventListener("dispose",v);let Z=P.textures,mt=P.isWebGLCubeRenderTarget===!0,xt=Z.length>1;if(xt||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=g.version,a.memory.textures++),mt){D.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(g.mipmaps&&g.mipmaps.length>0){D.__webglFramebuffer[Q]=[];for(let G=0;G<g.mipmaps.length;G++)D.__webglFramebuffer[Q][G]=i.createFramebuffer()}else D.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){D.__webglFramebuffer=[];for(let Q=0;Q<g.mipmaps.length;Q++)D.__webglFramebuffer[Q]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(xt)for(let Q=0,G=Z.length;Q<G;Q++){let tt=n.get(Z[Q]);tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Dt(P)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let Q=0;Q<Z.length;Q++){let G=Z[Q];D.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[Q]);let tt=r.convert(G.format,G.colorSpace),Mt=r.convert(G.type),dt=_(G.internalFormat,tt,Mt,G.normalized,G.colorSpace,P.isXRRenderTarget===!0),pt=wt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,dt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,D.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),Tt(D.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),H(i.TEXTURE_CUBE_MAP,g);for(let Q=0;Q<6;Q++)if(g.mipmaps&&g.mipmaps.length>0)for(let G=0;G<g.mipmaps.length;G++)gt(D.__webglFramebuffer[Q][G],P,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,G);else gt(D.__webglFramebuffer[Q],P,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);d(g)&&y(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let Q=0,G=Z.length;Q<G;Q++){let tt=Z[Q],Mt=n.get(tt),dt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,Mt.__webglTexture),H(dt,tt),gt(D.__webglFramebuffer,P,tt,i.COLOR_ATTACHMENT0+Q,dt,0),d(tt)&&y(dt)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,B.__webglTexture),H(Q,g),g.mipmaps&&g.mipmaps.length>0)for(let G=0;G<g.mipmaps.length;G++)gt(D.__webglFramebuffer[G],P,g,i.COLOR_ATTACHMENT0,Q,G);else gt(D.__webglFramebuffer,P,g,i.COLOR_ATTACHMENT0,Q,0);d(g)&&y(Q),e.unbindTexture()}P.depthBuffer&&$t(P)}function Qt(P){let g=P.textures;for(let D=0,B=g.length;D<B;D++){let Z=g[D];if(d(Z)){let mt=b(P),xt=n.get(Z).__webglTexture;e.bindTexture(mt,xt),y(mt),e.unbindTexture()}}}let it=[],ut=[];function vt(P){if(P.samples>0){if(Dt(P)===!1){let g=P.textures,D=P.width,B=P.height,Z=i.COLOR_BUFFER_BIT,mt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(P),Q=g.length>1;if(Q)for(let tt=0;tt<g.length;tt++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer);let G=P.texture.mipmaps;G&&G.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let tt=0;tt<g.length;tt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[tt]);let Mt=n.get(g[tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,D,B,0,0,D,B,Z,i.NEAREST),l===!0&&(it.length=0,ut.length=0,it.push(i.COLOR_ATTACHMENT0+tt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&(it.push(mt),ut.push(mt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ut)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let tt=0;tt<g.length;tt++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,xt.__webglColorRenderbuffer[tt]);let Mt=n.get(g[tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let g=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function wt(P){return Math.min(s.maxSamples,P.samples)}function Dt(P){let g=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function O(P){let g=a.render.frame;u.get(P)!==g&&(u.set(P,g),P.update())}function kt(P,g){let D=P.colorSpace,B=P.format,Z=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||D!==wr&&D!==xi&&(oe.getTransfer(D)===ge?(B!==mn||Z!==pn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",D)),g}function Pt(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=k,this.getTextureUnits=L,this.setTextureUnits=z,this.setTexture2D=rt,this.setTexture2DArray=$,this.setTexture3D=nt,this.setTextureCube=st,this.rebindTextures=Bt,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Dt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Kx(i,t){function e(n,s=xi){let r,a=oe.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===No)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bc)return i.BYTE;if(n===kc)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===Uo)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===fn)return i.HALF_FLOAT;if(n===Hc)return i.ALPHA;if(n===Gc)return i.RGB;if(n===mn)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===Gi)return i.DEPTH_STENCIL;if(n===Oo)return i.RED;if(n===Bo)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===ko)return i.RG_INTEGER;if(n===zo)return i.RGBA_INTEGER;if(n===Kr||n===jr||n===Qr||n===ta)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vo||n===Ho||n===Go||n===Wo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xo||n===qo||n===$o||n===Yo||n===Zo||n===ea||n===Jo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xo||n===qo)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$o)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yo)return r.COMPRESSED_R11_EAC;if(n===Zo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ea)return r.COMPRESSED_RG11_EAC;if(n===Jo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ko||n===jo||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ko)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===al)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ol)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ul||n===fl||n===dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ul)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pl||n===ml||n===na||n===gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qx=`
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

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Nr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:jx,fragmentShader:Qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new Or(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xh=class extends zn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,x=null,M=typeof XRWebGLBinding!="undefined",m=new gh,d={},y=e.getContextAttributes(),b=null,_=null,S=[],w=[],I=new Ft,v=null,E=null,A=new Ye;A.viewport=new xe;let R=new Ye;R.viewport=new xe;let U=[A,R],k=new To,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let q=S[X];return q===void 0&&(q=new Xs,S[X]=q),q.getTargetRaySpace()},this.getControllerGrip=function(X){let q=S[X];return q===void 0&&(q=new Xs,S[X]=q),q.getGripSpace()},this.getHand=function(X){let q=S[X];return q===void 0&&(q=new Xs,S[X]=q),q.getHandSpace()};function Y(X){let q=w.indexOf(X.inputSource);if(q===-1)return;let lt=S[q];lt!==void 0&&(lt.update(X.inputSource,X.frame,c||a),lt.dispatchEvent({type:X.type,data:X.inputSource}))}function J(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",rt);for(let X=0;X<S.length;X++){let q=w[X];q!==null&&(w[X]=null,S[X].disconnect(q))}L=null,z=null,m.reset();for(let X in d)delete d[X];if(t.setRenderTarget(b),p=null,h=null,f=null,s=null,_=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(I.width,I.height,!1),E!==null){let X=E.camera;X.fov=E.fov,X.zoom=E.zoom,X.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",J),s.addEventListener("inputsourceschange",rt),y.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(I),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,ht=null,gt=null;y.depth&&(gt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=y.stencil?Gi:Qn,ht=y.stencil?js:Gn);let Tt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Tt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new Je(h.textureWidth,h.textureHeight,{format:mn,type:pn,depthTexture:new Di(h.textureWidth,h.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let lt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Je(p.framebufferWidth,p.framebufferHeight,{format:mn,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function rt(X){for(let q=0;q<X.removed.length;q++){let lt=X.removed[q],ht=w.indexOf(lt);ht>=0&&(w[ht]=null,S[ht].disconnect(lt))}for(let q=0;q<X.added.length;q++){let lt=X.added[q],ht=w.indexOf(lt);if(ht===-1){for(let Tt=0;Tt<S.length;Tt++)if(Tt>=w.length){w.push(lt),ht=Tt;break}else if(w[Tt]===null){w[Tt]=lt,ht=Tt;break}if(ht===-1)break}let gt=S[ht];gt&&gt.connect(lt)}}let $=new N,nt=new N;function st(X,q,lt){$.setFromMatrixPosition(q.matrixWorld),nt.setFromMatrixPosition(lt.matrixWorld);let ht=$.distanceTo(nt),gt=q.projectionMatrix.elements,Tt=lt.projectionMatrix.elements,jt=gt[14]/(gt[10]-1),$t=gt[14]/(gt[10]+1),Bt=(gt[9]+1)/gt[5],ae=(gt[9]-1)/gt[5],Qt=(gt[8]-1)/gt[0],it=(Tt[8]+1)/Tt[0],ut=jt*Qt,vt=jt*it,wt=ht/(-Qt+it),Dt=wt*-Qt;if(q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Dt),X.translateZ(wt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),gt[10]===-1)X.projectionMatrix.copy(q.projectionMatrix),X.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let O=jt+wt,kt=$t+wt,Pt=ut-Dt,P=vt+(ht-Dt),g=Bt*$t/kt*O,D=ae*$t/kt*O;X.projectionMatrix.makePerspective(Pt,P,g,D,O,kt),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function bt(X,q){q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let q=X.near,lt=X.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(lt=m.depthFar)),k.near=R.near=A.near=q,k.far=R.far=A.far=lt,(L!==k.near||z!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),L=k.near,z=k.far),k.layers.mask=X.layers.mask|6,A.layers.mask=k.layers.mask&-5,R.layers.mask=k.layers.mask&-3;let ht=X.parent,gt=k.cameras;bt(k,ht);for(let Tt=0;Tt<gt.length;Tt++)bt(gt[Tt],ht);gt.length===2?st(k,A,R):k.projectionMatrix.copy(A.projectionMatrix),E===null&&X.isPerspectiveCamera&&(E={camera:X,fov:X.fov,zoom:X.zoom}),C(X,k,ht)};function C(X,q,lt){lt===null?X.matrix.copy(q.matrixWorld):(X.matrix.copy(lt.matrixWorld),X.matrix.invert(),X.matrix.multiply(q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(q.projectionMatrix),X.projectionMatrixInverse.copy(q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Hs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(X){l=X,h!==null&&(h.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(X){return d[X]};let F=null;function H(X,q){if(u=q.getViewerPose(c||a),x=q,u!==null){let lt=u.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let ht=!1;lt.length!==k.cameras.length&&(k.cameras.length=0,ht=!0);for(let $t=0;$t<lt.length;$t++){let Bt=lt[$t],ae=null;if(p!==null)ae=p.getViewport(Bt);else{let it=f.getViewSubImage(h,Bt);ae=it.viewport,$t===0&&(t.setRenderTargetTextures(_,it.colorTexture,it.depthStencilTexture),t.setRenderTarget(_))}let Qt=U[$t];Qt===void 0&&(Qt=new Ye,Qt.layers.enable($t),Qt.viewport=new xe,U[$t]=Qt),Qt.matrix.fromArray(Bt.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Bt.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(ae.x,ae.y,ae.width,ae.height),$t===0&&(k.matrix.copy(Qt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ht===!0&&k.cameras.push(Qt)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let $t=f.getDepthInformation(lt[0]);$t&&$t.isValid&&$t.texture&&m.init($t,s.renderState)}if(gt&&gt.includes("camera-access")&&M){t.state.unbindTexture(),f=n.getBinding();for(let $t=0;$t<lt.length;$t++){let Bt=lt[$t].camera;if(Bt){let ae=d[Bt];ae||(ae=new Nr,d[Bt]=ae);let Qt=f.getCameraImage(Bt);ae.sourceTexture=Qt}}}}for(let lt=0;lt<S.length;lt++){let ht=w[lt],gt=S[lt];ht!==null&&gt!==void 0&&gt.update(ht,q,c||a)}F&&F(X,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),x=null}let ot=new zf;ot.setAnimationLoop(H),this.setAnimationLoop=function(X){F=X},this.dispose=function(){}}},tv=new te,qf=new Jt;qf.set(-1,0,0,0,1,0,0,0,1);function ev(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Yc(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,b,_){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),M(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,y,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Qe&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Qe&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=t.get(d),b=y.envMap,_=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(tv.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(qf),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=b*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Qe&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function M(m,d){let y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nv(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,S){let w=S.program;n.uniformBlockBinding(_,w)}function c(_,S){let w=s[_.id];w===void 0&&(m(_),w=u(_),s[_.id]=w,_.addEventListener("dispose",y));let I=S.program;n.updateUBOMapping(_,I);let v=t.render.frame;r[_.id]!==v&&(h(_),r[_.id]=v)}function u(_){let S=f();_.__bindingPointIndex=S;let w=i.createBuffer(),I=_.__size,v=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,I,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,w),w}function f(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return Zt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let S=s[_.id],w=_.uniforms,I=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let v=0,E=w.length;v<E;v++){let A=w[v];if(Array.isArray(A))for(let R=0,U=A.length;R<U;R++)p(A[R],v,R,I);else p(A,v,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,S,w,I){if(M(_,S,w,I)===!0){let v=_.__offset,E=_.value;if(Array.isArray(E)){let A=0;for(let R=0;R<E.length;R++){let U=E[R],k=d(U);x(U,_.__data,A),typeof U!="number"&&typeof U!="boolean"&&!U.isMatrix3&&!ArrayBuffer.isView(U)&&(A+=k.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(E,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,_.__data)}}function x(_,S,w){typeof _=="number"||typeof _=="boolean"?S[0]=_:_.isMatrix3?(S[0]=_.elements[0],S[1]=_.elements[1],S[2]=_.elements[2],S[3]=0,S[4]=_.elements[3],S[5]=_.elements[4],S[6]=_.elements[5],S[7]=0,S[8]=_.elements[6],S[9]=_.elements[7],S[10]=_.elements[8],S[11]=0):ArrayBuffer.isView(_)?S.set(new _.constructor(_.buffer,_.byteOffset,S.length)):_.toArray(S,w)}function M(_,S,w,I){let v=_.value,E=S+"_"+w;if(I[E]===void 0)return typeof v=="number"||typeof v=="boolean"?I[E]=v:ArrayBuffer.isView(v)?I[E]=v.slice():I[E]=v.clone(),!0;{let A=I[E];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return I[E]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function m(_){let S=_.uniforms,w=0,I=16;for(let E=0,A=S.length;E<A;E++){let R=Array.isArray(S[E])?S[E]:[S[E]];for(let U=0,k=R.length;U<k;U++){let L=R[U],z=Array.isArray(L.value)?L.value:[L.value];for(let Y=0,J=z.length;Y<J;Y++){let rt=z[Y],$=d(rt),nt=w%I,st=nt%$.boundary,bt=nt+st;w+=st,bt!==0&&I-bt<$.storage&&(w+=I-bt),L.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=w,w+=$.storage}}}let v=w%I;return v>0&&(w+=I-v),_.__size=w,_.__cache={},this}function d(_){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=48,S.storage=48):_.isMatrix4?(S.boundary=64,S.storage=64):_.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",_),S}function y(_){let S=_.target;S.removeEventListener("dispose",y);let w=a.indexOf(S.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function b(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:b}}var iv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),si=null;function sv(){return si===null&&(si=new Li(iv,16,16,Wi,fn),si.name="DFG_LUT",si.minFilter=Oe,si.magFilter=Oe,si.wrapS=Kn,si.wrapT=Kn,si.generateMipmaps=!1,si.needsUpdate=!0),si}var wl=class{constructor(t={}){let{canvas:e=uf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=pn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let M=p,m=new Set([zo,ko,Bo]),d=new Set([pn,Gn,Ks,js,No,Fo]),y=new Uint32Array(4),b=new Int32Array(4),_=new N,S=null,w=null,I=[],v=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,R=!1,U=null,k=null,L=null,z=null;this._outputColorSpace=rn;let Y=0,J=0,rt=null,$=-1,nt=null,st=new xe,bt=new xe,C=null,F=new Lt(0),H=0,ot=e.width,X=e.height,q=1,lt=null,ht=null,gt=new xe(0,0,ot,X),Tt=new xe(0,0,ot,X),jt=!1,$t=new qs,Bt=!1,ae=!1,Qt=new te,it=new N,ut=new xe,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function Dt(){return rt===null?q:1}let O=n;function kt(T,W){return e.getContext(T,W)}let Pt,P,g,D,B,Z,mt,xt,Q,G,tt,Mt,dt,pt,_t,It,Vt,V,yt,at,Et,St,ft;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",ye,!1),e.addEventListener("webglcontextrestored",ee,!1),e.addEventListener("webglcontextcreationerror",tn,!1),O===null){let W="webgl2";if(O=kt(W,T),O===null)throw kt(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(T){throw e.removeEventListener("webglcontextlost",ye,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",tn,!1),Zt("WebGLRenderer: "+T.message),T}function Ht(){Pt=new u1(O),Pt.init(),Et=new Kx(O,Pt),P=new e1(O,Pt,t,Et),g=new Zx(O,Pt),P.reversedDepthBuffer&&h&&g.buffers.depth.setReversed(!0),k=O.createFramebuffer(),L=O.createFramebuffer(),z=O.createFramebuffer(),D=new p1(O),B=new Nx,Z=new Jx(O,Pt,g,B,P,Et,D),mt=new h1(A),xt=new g0(O),St=new Qg(O,xt),Q=new f1(O,xt,D,St),G=new g1(O,Q,xt,St,D),V=new m1(O,P,Z),_t=new n1(B),tt=new Ux(A,mt,Pt,P,St,_t),Mt=new ev(A,B),dt=new Ox,pt=new Gx(Pt),Vt=new jg(A,mt,g,G,x,l),It=new Yx(A,G,P),ft=new nv(O,D,P,g),yt=new t1(O,Pt,D),at=new d1(O,Pt,D),D.programs=tt.programs,A.capabilities=P,A.extensions=Pt,A.properties=B,A.renderLists=dt,A.shadowMap=It,A.state=g,A.info=D}M!==pn&&(E=new v1(M,e.width,e.height,o,s,r));let Ot=new xh(A,O);this.xr=Ot,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=Pt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Pt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(T){T!==void 0&&(q=T,this.setSize(ot,X,!1))},this.getSize=function(T){return T.set(ot,X)},this.setSize=function(T,W,et=!0){if(Ot.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=T,X=W,e.width=Math.floor(T*q),e.height=Math.floor(W*q),et===!0&&(e.style.width=T+"px",e.style.height=W+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(ot*q,X*q).floor()},this.setDrawingBufferSize=function(T,W,et){ot=T,X=W,q=et,e.width=Math.floor(T*et),e.height=Math.floor(W*et),this.setViewport(0,0,T,W)},this.setEffects=function(T){if(M===pn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let W=0;W<T.length;W++)if(T[W].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(st)},this.getViewport=function(T){return T.copy(gt)},this.setViewport=function(T,W,et,K){T.isVector4?gt.set(T.x,T.y,T.z,T.w):gt.set(T,W,et,K),g.viewport(st.copy(gt).multiplyScalar(q).round())},this.getScissor=function(T){return T.copy(Tt)},this.setScissor=function(T,W,et,K){T.isVector4?Tt.set(T.x,T.y,T.z,T.w):Tt.set(T,W,et,K),g.scissor(bt.copy(Tt).multiplyScalar(q).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(T){g.setScissorTest(jt=T)},this.setOpaqueSort=function(T){lt=T},this.setTransparentSort=function(T){ht=T},this.getClearColor=function(T){return T.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(T=!0,W=!0,et=!0){let K=0;if(T){let j=!1;if(rt!==null){let Ct=rt.texture.format;j=m.has(Ct)}if(j){let Ct=rt.texture.type,Nt=d.has(Ct),Rt=Vt.getClearColor(),Gt=Vt.getClearAlpha(),Xt=Rt.r,ne=Rt.g,re=Rt.b;Nt?(y[0]=Xt,y[1]=ne,y[2]=re,y[3]=Gt,O.clearBufferuiv(O.COLOR,0,y)):(b[0]=Xt,b[1]=ne,b[2]=re,b[3]=Gt,O.clearBufferiv(O.COLOR,0,b))}else K|=O.COLOR_BUFFER_BIT}W&&(K|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(K|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&O.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ye,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",tn,!1),Vt.dispose(),dt.dispose(),pt.dispose(),B.dispose(),mt.dispose(),G.dispose(),St.dispose(),ft.dispose(),tt.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",Gh),Ot.removeEventListener("sessionend",Wh),ji.stop()};function ye(T){T.preventDefault(),Xc("WebGLRenderer: Context Lost."),R=!0}function ee(){Xc("WebGLRenderer: Context Restored."),R=!1;let T=D.autoReset,W=It.enabled,et=It.autoUpdate,K=It.needsUpdate,j=It.type;Ht(),D.autoReset=T,It.enabled=W,It.autoUpdate=et,It.needsUpdate=K,It.type=j}function tn(T){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function De(T){let W=T.target;W.removeEventListener("dispose",De),Mi(W)}function Mi(T){Ue(T),B.remove(T)}function Ue(T){let W=B.get(T).programs;W!==void 0&&(W.forEach(function(et){tt.releaseProgram(et)}),T.isShaderMaterial&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,et,K,j,Ct){W===null&&(W=vt);let Nt=j.isMesh&&j.matrixWorld.determinantAffine()<0,Rt=mp(T,W,et,K,j);g.setMaterial(K,Nt);let Gt=et.index,Xt=1;if(K.wireframe===!0){if(Gt=Q.getWireframeAttribute(et),Gt===void 0)return;Xt=2}let ne=et.drawRange,re=et.attributes.position,Wt=ne.start*Xt,me=(ne.start+ne.count)*Xt;Ct!==null&&(Wt=Math.max(Wt,Ct.start*Xt),me=Math.min(me,(Ct.start+Ct.count)*Xt)),Gt!==null?(Wt=Math.max(Wt,0),me=Math.min(me,Gt.count)):re!=null&&(Wt=Math.max(Wt,0),me=Math.min(me,re.count));let ze=me-Wt;if(ze<0||ze===1/0)return;St.setup(j,K,Rt,et,Gt);let Re,Ee=yt;if(Gt!==null&&(Re=xt.get(Gt),Ee=at,Ee.setIndex(Re)),j.isMesh)K.wireframe===!0?(g.setLineWidth(K.wireframeLinewidth*Dt()),Ee.setMode(O.LINES)):Ee.setMode(O.TRIANGLES);else if(j.isLine){let en=K.linewidth;en===void 0&&(en=1),g.setLineWidth(en*Dt()),j.isLineSegments?Ee.setMode(O.LINES):j.isLineLoop?Ee.setMode(O.LINE_LOOP):Ee.setMode(O.LINE_STRIP)}else j.isPoints?Ee.setMode(O.POINTS):j.isSprite&&Ee.setMode(O.TRIANGLES);if(j.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let en=j._multiDrawStarts,Ut=j._multiDrawCounts,ln=j._multiDrawCount,he=Gt?xt.get(Gt).bytesPerElement:1,bn=B.get(K).currentProgram.getUniforms();for(let Zn=0;Zn<ln;Zn++)bn.setValue(O,"_gl_DrawID",Zn),Ee.render(en[Zn]/he,Ut[Zn])}else if(j.isInstancedMesh)Ee.renderInstances(Wt,ze,j.count);else if(et.isInstancedBufferGeometry){let en=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Ut=Math.min(et.instanceCount,en);Ee.renderInstances(Wt,ze,Ut)}else Ee.render(Wt,ze)};function ys(T,W,et,K){U!==null&&T.isNodeMaterial&&U.setObject(K,T),Bt===!0&&_t.setState(T,et,!1),T.transparent===!0&&T.side===ei&&T.forceSinglePass===!1?(T.side=Qe,T.needsUpdate=!0,va(T,W,K),T.side=Vi,T.needsUpdate=!0,va(T,W,K),T.side=ei):va(T,W,K)}this.compile=function(T,W,et=null){et===null&&(et=T),U!==null&&U.renderStart(T,W,et),w=pt.get(et),w.init(W),v.push(w),et.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),T!==et&&T.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),ae=this.localClippingEnabled,Bt=_t.init(this.clippingPlanes,ae),Bt===!0&&_t.setGlobalState(this.clippingPlanes,W),U!==null&&It.render(w.state.shadowsArray,et,W);let K=new Set;return T.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ct=j.material;if(Ct)if(Array.isArray(Ct))for(let Nt=0;Nt<Ct.length;Nt++){let Rt=Ct[Nt];ys(Rt,et,W,j),K.add(Rt)}else ys(Ct,et,W,j),K.add(Ct)}),w=v.pop(),U!==null&&U.renderEnd(),K},this.compileAsync=function(T,W,et=null){let K=this.compile(T,W,et);return new Promise(j=>{function Ct(){if(K.forEach(function(Nt){let Gt=B.get(Nt).currentProgram;(Gt===void 0||Gt.isReady())&&K.delete(Nt)}),K.size===0){j(T);return}setTimeout(Ct,10)}Pt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Xl=null;function dp(T){Xl&&Xl(T)}function Gh(){ji.stop()}function Wh(){ji.start()}let ji=new zf;ji.setAnimationLoop(dp),typeof self!="undefined"&&ji.setContext(self),this.setAnimationLoop=function(T){Xl=T,Ot.setAnimationLoop(T),T===null?ji.stop():ji.start()},Ot.addEventListener("sessionstart",Gh),Ot.addEventListener("sessionend",Wh),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;U!==null&&U.renderStart(T,W);let et=Ot.enabled===!0&&Ot.isPresenting===!0,K=E!==null&&(rt===null||et)&&E.begin(A,rt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(W),W=Ot.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,W,rt),w=pt.get(T,v.length),w.init(W),w.state.textureUnits=Z.getTextureUnits(),v.push(w),Qt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),$t.setFromProjectionMatrix(Qt,Bn,W.reversedDepth),ae=this.localClippingEnabled,Bt=_t.init(this.clippingPlanes,ae),S=dt.get(T,I.length),S.init(),I.push(S),Ot.enabled===!0&&Ot.isPresenting===!0){let Nt=A.xr.getDepthSensingMesh();Nt!==null&&ql(Nt,W,-1/0,A.sortObjects)}ql(T,W,0,A.sortObjects),S.finish(),U!==null&&U.updateLights(w.state.lightsArray),A.sortObjects===!0&&S.sort(lt,ht),wt=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,wt&&Vt.addToRenderList(S,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Bt===!0&&_t.beginShadows();let j=w.state.shadowsArray;if(It.render(j,T,W),Bt===!0&&_t.endShadows(),(K&&E.hasRenderPass())===!1){let Nt=S.opaque,Rt=S.transmissive;if(w.setupLights(),W.isArrayCamera){let Gt=W.cameras;if(Rt.length>0)for(let Xt=0,ne=Gt.length;Xt<ne;Xt++){let re=Gt[Xt];qh(Nt,Rt,T,re)}wt&&Vt.render(T);for(let Xt=0,ne=Gt.length;Xt<ne;Xt++){let re=Gt[Xt];Xh(S,T,re,re.viewport)}}else Rt.length>0&&qh(Nt,Rt,T,W),wt&&Vt.render(T),Xh(S,T,W)}rt!==null&&J===0&&(Z.updateMultisampleRenderTarget(rt),Z.updateRenderTargetMipmap(rt)),K&&E.end(A),T.isScene===!0&&T.onAfterRender(A,T,W),St.resetDefaultState(),$=-1,nt=null,v.pop(),v.length>0?(w=v[v.length-1],Z.setTextureUnits(w.state.textureUnits),Bt===!0&&_t.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,I.pop(),I.length>0?S=I[I.length-1]:S=null,U!==null&&U.renderEnd()};function ql(T,W,et,K){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)et=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLightProbeGrid)w.pushLightProbeGrid(T);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum($t)){K&&ut.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Qt);let Nt=G.update(T),Rt=T.material;Rt.visible&&S.push(T,Nt,Rt,et,ut.z,null,W)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum($t))){let Nt=G.update(T),Rt=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ut.copy(T.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),ut.copy(Nt.boundingSphere.center)),ut.applyMatrix4(T.matrixWorld).applyMatrix4(Qt)),Array.isArray(Rt)){let Gt=Nt.groups;for(let Xt=0,ne=Gt.length;Xt<ne;Xt++){let re=Gt[Xt],Wt=Rt[re.materialIndex];Wt&&Wt.visible&&S.push(T,Nt,Wt,et,ut.z,re,W)}}else Rt.visible&&S.push(T,Nt,Rt,et,ut.z,null,W)}}let Ct=T.children;for(let Nt=0,Rt=Ct.length;Nt<Rt;Nt++)ql(Ct[Nt],W,et,K)}function Xh(T,W,et,K){let{opaque:j,transmissive:Ct,transparent:Nt}=T;w.setupLightsView(et),Bt===!0&&_t.setGlobalState(A.clippingPlanes,et),K&&g.viewport(st.copy(K)),j.length>0&&xa(j,W,et),Ct.length>0&&xa(Ct,W,et),Nt.length>0&&xa(Nt,W,et),g.buffers.depth.setTest(!0),g.buffers.depth.setMask(!0),g.buffers.color.setMask(!0),g.setPolygonOffset(!1)}function qh(T,W,et,K){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[K.id]===void 0){let Wt=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[K.id]=new Je(1,1,{generateMipmaps:!0,type:Wt?fn:pn,minFilter:ii,samples:Math.max(4,P.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let Ct=w.state.transmissionRenderTarget[K.id],Nt=K.viewport||st;Ct.setSize(Nt.z*A.transmissionResolutionScale,Nt.w*A.transmissionResolutionScale);let Rt=A.getRenderTarget(),Gt=A.getActiveCubeFace(),Xt=A.getActiveMipmapLevel();A.setRenderTarget(Ct),A.getClearColor(F),H=A.getClearAlpha(),H<1&&A.setClearColor(16777215,.5),A.clear(),wt&&Vt.render(et);let ne=A.toneMapping;A.toneMapping=Hn;let re=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),w.setupLightsView(K),Bt===!0&&_t.setGlobalState(A.clippingPlanes,K),xa(T,et,K),Z.updateMultisampleRenderTarget(Ct),Z.updateRenderTargetMipmap(Ct),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let me=0,ze=W.length;me<ze;me++){let Re=W[me],{object:Ee,geometry:en,material:Ut,group:ln}=Re;if(Ut.side===ei&&Ee.layers.test(K.layers)){let he=Ut.side;Ut.side=Qe,Ut.needsUpdate=!0,$h(Ee,et,K,en,Ut,ln),Ut.side=he,Ut.needsUpdate=!0,Wt=!0}}Wt===!0&&(Z.updateMultisampleRenderTarget(Ct),Z.updateRenderTargetMipmap(Ct))}A.setRenderTarget(Rt,Gt,Xt),A.setClearColor(F,H),re!==void 0&&(K.viewport=re),A.toneMapping=ne}function xa(T,W,et){let K=W.isScene===!0?W.overrideMaterial:null;for(let j=0,Ct=T.length;j<Ct;j++){let Nt=T[j],{object:Rt,geometry:Gt,group:Xt}=Nt,ne=Nt.material;ne.allowOverride===!0&&K!==null&&(ne=K),Rt.layers.test(et.layers)&&$h(Rt,W,et,Gt,ne,Xt)}}function $h(T,W,et,K,j,Ct){U!==null&&j.isNodeMaterial&&U.setObject(T,j),T.onBeforeRender(A,W,et,K,j,Ct),T.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(A,W,et,K,T,Ct),j.transparent===!0&&j.side===ei&&j.forceSinglePass===!1?(j.side=Qe,j.needsUpdate=!0,A.renderBufferDirect(et,W,K,j,T,Ct),j.side=Vi,j.needsUpdate=!0,A.renderBufferDirect(et,W,K,j,T,Ct),j.side=ei):A.renderBufferDirect(et,W,K,j,T,Ct),T.onAfterRender(A,W,et,K,j,Ct)}function va(T,W,et){W.isScene!==!0&&(W=vt);let K=B.get(T),j=w.state.lights,Ct=w.state.shadowsArray,Nt=j.state.version,Rt=tt.getParameters(T,j.state,Ct,W,et,w.state.lightProbeGridArray),Gt=tt.getProgramCacheKey(Rt),Xt=K.programs;K.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?W.environment:null,K.fog=W.fog;let ne=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;K.envMap=mt.get(T.envMap||K.environment,ne),K.envMapRotation=K.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,Xt===void 0&&(T.addEventListener("dispose",De),Xt=new Map,K.programs=Xt);let re=Xt.get(Gt);if(re!==void 0){if(K.currentProgram===re&&K.lightsStateVersion===Nt)return Zh(T,Rt),re}else Rt.uniforms=tt.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,et,Rt),T.onBeforeCompile(Rt,A),re=tt.acquireProgram(Rt,Gt),Xt.set(Gt,re),K.uniforms=Rt.uniforms;let Wt=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Wt.clippingPlanes=_t.uniform),Zh(T,Rt),K.needsLights=xp(T),K.lightsStateVersion=Nt,K.needsLights&&(Wt.ambientLightColor.value=j.state.ambient,Wt.lightProbe.value=j.state.probe,Wt.sunLights.value=j.state.sun,Wt.sunLightShadows.value=j.state.sunShadow,Wt.directionalLights.value=j.state.directional,Wt.directionalLightShadows.value=j.state.directionalShadow,Wt.spotLights.value=j.state.spot,Wt.spotLightShadows.value=j.state.spotShadow,Wt.rectAreaLights.value=j.state.rectArea,Wt.ltc_1.value=j.state.rectAreaLTC1,Wt.ltc_2.value=j.state.rectAreaLTC2,Wt.pointLights.value=j.state.point,Wt.pointLightShadows.value=j.state.pointShadow,Wt.hemisphereLights.value=j.state.hemi,Wt.sunShadowMatrix.value=j.state.sunShadowMatrix,Wt.sunShadowCascade.value=j.state.sunShadowCascade,Wt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Wt.spotLightMatrix.value=j.state.spotLightMatrix,Wt.spotLightMap.value=j.state.spotLightMap,Wt.pointShadowMatrix.value=j.state.pointShadowMatrix),K.lightProbeGrid=w.state.lightProbeGridArray.length>0,K.currentProgram=re,K.uniformsList=null,re}function Yh(T){if(T.uniformsList===null){let W=T.currentProgram.getUniforms();T.uniformsList=nr.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function Zh(T,W){let et=B.get(T);et.outputColorSpace=W.outputColorSpace,et.batching=W.batching,et.batchingColor=W.batchingColor,et.instancing=W.instancing,et.instancingColor=W.instancingColor,et.instancingMorph=W.instancingMorph,et.skinning=W.skinning,et.morphTargets=W.morphTargets,et.morphNormals=W.morphNormals,et.morphColors=W.morphColors,et.morphTargetsCount=W.morphTargetsCount,et.numClippingPlanes=W.numClippingPlanes,et.numIntersection=W.numClipIntersection,et.vertexAlphas=W.vertexAlphas,et.vertexTangents=W.vertexTangents,et.toneMapping=W.toneMapping}function pp(T,W){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;_.setFromMatrixPosition(W.matrixWorld);for(let et=0,K=T.length;et<K;et++){let j=T[et];if(j.texture!==null&&j.boundingBox.containsPoint(_))return j}return null}function mp(T,W,et,K,j){W.isScene!==!0&&(W=vt),Z.resetTextureUnits();let Ct=W.fog,Nt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?W.environment:null,Rt=rt===null?A.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:oe.workingColorSpace,Gt=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Xt=mt.get(K.envMap||Nt,Gt),ne=K.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,re=!!et.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Wt=!!et.morphAttributes.position,me=!!et.morphAttributes.normal,ze=!!et.morphAttributes.color,Re=Hn;K.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Re=A.toneMapping);let Ee=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,en=Ee!==void 0?Ee.length:0,Ut=B.get(K),ln=w.state.lights;if(Bt===!0&&(ae===!0||T!==nt)){let Ae=T===nt&&K.id===$;_t.setState(K,T,Ae)}let he=!1;K.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==ln.state.version||Ut.outputColorSpace!==Rt||j.isBatchedMesh&&Ut.batching===!1||!j.isBatchedMesh&&Ut.batching===!0||j.isBatchedMesh&&Ut.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ut.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ut.instancing===!1||!j.isInstancedMesh&&Ut.instancing===!0||j.isSkinnedMesh&&Ut.skinning===!1||!j.isSkinnedMesh&&Ut.skinning===!0||j.isInstancedMesh&&Ut.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ut.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ut.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ut.instancingMorph===!1&&j.morphTexture!==null||Ut.envMap!==Xt||K.fog===!0&&Ut.fog!==Ct||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==_t.numPlanes||Ut.numIntersection!==_t.numIntersection)||Ut.vertexAlphas!==ne||Ut.vertexTangents!==re||Ut.morphTargets!==Wt||Ut.morphNormals!==me||Ut.morphColors!==ze||Ut.toneMapping!==Re||Ut.morphTargetsCount!==en||!!Ut.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(he=!0):(he=!0,Ut.__version=K.version);let bn=Ut.currentProgram;he===!0&&(bn=va(K,W,j),U&&K.isNodeMaterial&&U.onUpdateProgram(K,bn,Ut));let Zn=!1,bi=!1,Ms=!1,we=bn.getUniforms(),Fe=Ut.uniforms;if(g.useProgram(bn.program)&&(Zn=!0,bi=!0,Ms=!0),K.id!==$&&($=K.id,bi=!0),Ut.needsLights){let Ae=pp(w.state.lightProbeGridArray,j);Ut.lightProbeGrid!==Ae&&(Ut.lightProbeGrid=Ae,bi=!0)}if(Zn||nt!==T){g.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),we.setValue(O,"projectionMatrix",T.projectionMatrix),we.setValue(O,"viewMatrix",T.matrixWorldInverse);let wi=we.map.cameraPosition;wi!==void 0&&wi.setValue(O,it.setFromMatrixPosition(T.matrixWorld)),P.logarithmicDepthBuffer&&we.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&we.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),nt!==T&&(nt=T,bi=!0,Ms=!0)}if(Ut.needsLights&&(ln.state.sunShadowMap.length>0&&we.setValue(O,"sunShadowMap",ln.state.sunShadowMap,Z),ln.state.directionalShadowMap.length>0&&we.setValue(O,"directionalShadowMap",ln.state.directionalShadowMap,Z),ln.state.spotShadowMap.length>0&&we.setValue(O,"spotShadowMap",ln.state.spotShadowMap,Z),ln.state.pointShadowMap.length>0&&we.setValue(O,"pointShadowMap",ln.state.pointShadowMap,Z)),j.isSkinnedMesh){we.setOptional(O,j,"bindMatrix"),we.setOptional(O,j,"bindMatrixInverse");let Ae=j.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),we.setValue(O,"boneTexture",Ae.boneTexture,Z))}j.isBatchedMesh&&(we.setOptional(O,j,"batchingTexture"),we.setValue(O,"batchingTexture",j._matricesTexture,Z),we.setOptional(O,j,"batchingIdTexture"),we.setValue(O,"batchingIdTexture",j._indirectTexture,Z),we.setOptional(O,j,"batchingColorTexture"),j._colorsTexture!==null&&we.setValue(O,"batchingColorTexture",j._colorsTexture,Z));let Si=et.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&V.update(j,et,bn),(bi||Ut.receiveShadow!==j.receiveShadow)&&(Ut.receiveShadow=j.receiveShadow,we.setValue(O,"receiveShadow",j.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&W.environment!==null&&(Fe.envMapIntensity.value=W.environmentIntensity),Fe.dfgLUT!==void 0&&(Fe.dfgLUT.value=sv()),bi){if(we.setValue(O,"toneMappingExposure",A.toneMappingExposure),Ut.needsLights&&gp(Fe,Ms),Ct&&K.fog===!0&&Mt.refreshFogUniforms(Fe,Ct),Mt.refreshMaterialUniforms(Fe,K,q,X,w.state.transmissionRenderTarget[T.id]),Ut.needsLights&&Ut.lightProbeGrid){let Ae=Ut.lightProbeGrid;Fe.probesSH.value=Ae.texture,Fe.probesMin.value.copy(Ae.boundingBox.min),Fe.probesMax.value.copy(Ae.boundingBox.max),Fe.probesResolution.value.copy(Ae.resolution)}nr.upload(O,Yh(Ut),Fe,Z)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(nr.upload(O,Yh(Ut),Fe,Z),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&we.setValue(O,"center",j.center),we.setValue(O,"modelViewMatrix",j.modelViewMatrix),we.setValue(O,"normalMatrix",j.normalMatrix),we.setValue(O,"modelMatrix",j.matrixWorld),K.uniformsGroups!==void 0){let Ae=K.uniformsGroups;for(let wi=0,bs=Ae.length;wi<bs;wi++){let Kh=Ae[wi];ft.update(Kh,bn),ft.bind(Kh,bn)}}return bn}function gp(T,W){T.ambientLightColor.needsUpdate=W,T.lightProbe.needsUpdate=W,T.sunLights.needsUpdate=W,T.sunLightShadows.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function xp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(T,W,et){let K=B.get(T);K.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),B.get(T.texture).__webglTexture=W,B.get(T.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:et,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,W){let et=B.get(T);et.__webglFramebuffer=W,et.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(T,W=0,et=0){rt=T,Y=W,J=et;let K=null,j=!1,Ct=!1;if(T){let Rt=B.get(T);if(Rt.__useDefaultFramebuffer!==void 0){g.bindFramebuffer(O.FRAMEBUFFER,Rt.__webglFramebuffer),st.copy(T.viewport),bt.copy(T.scissor),C=T.scissorTest,g.viewport(st),g.scissor(bt),g.setScissorTest(C),$=-1;return}else if(Rt.__webglFramebuffer===void 0)Z.setupRenderTarget(T);else if(Rt.__hasExternalTextures)Z.rebindTextures(T,B.get(T.texture).__webglTexture,B.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ne=T.depthTexture;if(Rt.__boundDepthTexture!==ne){if(ne!==null&&B.has(ne)&&(T.width!==ne.image.width||T.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(T)}}let Gt=T.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Ct=!0);let Xt=B.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xt[W])?K=Xt[W][et]:K=Xt[W],j=!0):T.samples>0&&Z.useMultisampledRTT(T)===!1?K=B.get(T).__webglMultisampledFramebuffer:Array.isArray(Xt)?K=Xt[et]:K=Xt,st.copy(T.viewport),bt.copy(T.scissor),C=T.scissorTest}else st.copy(gt).multiplyScalar(q).floor(),bt.copy(Tt).multiplyScalar(q).floor(),C=jt;if(et!==0&&(K=k),g.bindFramebuffer(O.FRAMEBUFFER,K)&&g.drawBuffers(T,K),g.viewport(st),g.scissor(bt),g.setScissorTest(C),j){let Rt=B.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+W,Rt.__webglTexture,et)}else if(Ct){let Rt=W;for(let Gt=0;Gt<T.textures.length;Gt++){let Xt=B.get(T.textures[Gt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Gt,Xt.__webglTexture,et,Rt)}}else if(T!==null&&et!==0){let Rt=B.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Rt.__webglTexture,et)}$=-1};function Jh(T){let W=B.get(T);return(W.__readFormat!==T.format||W.__readType!==T.type)&&(W.__readFormat=T.format,W.__readType=T.type,W.__formatReadable=P.textureFormatReadable(T.format),W.__typeReadable=P.textureTypeReadable(T.type)),W}this.readRenderTargetPixels=function(T,W,et,K,j,Ct,Nt,Rt=0){if(!(T&&T.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=B.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0&&(Gt=Gt[Nt]),Gt){g.bindFramebuffer(O.FRAMEBUFFER,Gt);try{let Xt=T.textures[Rt],ne=Xt.format,re=Xt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Rt);let Wt=Jh(Xt);if(Wt.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-K&&et>=0&&et<=T.height-j&&O.readPixels(W,et,K,j,Et.convert(ne),Et.convert(re),Ct)}finally{let Xt=rt!==null?B.get(rt).__webglFramebuffer:null;g.bindFramebuffer(O.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(T,W,et,K,j,Ct,Nt,Rt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=B.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0&&(Gt=Gt[Nt]),Gt)if(W>=0&&W<=T.width-K&&et>=0&&et<=T.height-j){g.bindFramebuffer(O.FRAMEBUFFER,Gt);let Xt=T.textures[Rt],ne=Xt.format,re=Xt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Rt);let Wt=Jh(Xt);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,me),O.bufferData(O.PIXEL_PACK_BUFFER,Ct.byteLength,O.STREAM_READ),O.readPixels(W,et,K,j,Et.convert(ne),Et.convert(re),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let ze=rt!==null?B.get(rt).__webglFramebuffer:null;g.bindFramebuffer(O.FRAMEBUFFER,ze);let Re=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await df(O,Re,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,me),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ct),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(me),O.deleteSync(Re),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,W=null,et=0){let K=Math.pow(2,-et),j=Math.floor(T.image.width*K),Ct=Math.floor(T.image.height*K),Nt=W!==null?W.x:0,Rt=W!==null?W.y:0;Z.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,et,0,0,Nt,Rt,j,Ct),g.unbindTexture()},this.copyTextureToTexture=function(T,W,et=null,K=null,j=0,Ct=0){let Nt,Rt,Gt,Xt,ne,re,Wt,me,ze,Re=T.isCompressedTexture?T.mipmaps[Ct]:T.image;if(et!==null)Nt=et.max.x-et.min.x,Rt=et.max.y-et.min.y,Gt=et.isBox3?et.max.z-et.min.z:1,Xt=et.min.x,ne=et.min.y,re=et.isBox3?et.min.z:0;else{let Fe=Math.pow(2,-j);Nt=Math.floor(Re.width*Fe),Rt=Math.floor(Re.height*Fe),T.isDataArrayTexture?Gt=Re.depth:T.isData3DTexture?Gt=Math.floor(Re.depth*Fe):Gt=1,Xt=0,ne=0,re=0}K!==null?(Wt=K.x,me=K.y,ze=K.z):(Wt=0,me=0,ze=0);let Ee=Et.convert(W.format),en=Et.convert(W.type),Ut;W.isData3DTexture?(Z.setTexture3D(W,0),Ut=O.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Z.setTexture2DArray(W,0),Ut=O.TEXTURE_2D_ARRAY):(Z.setTexture2D(W,0),Ut=O.TEXTURE_2D),g.activeTexture(O.TEXTURE0),g.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,W.flipY),g.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),g.pixelStorei(O.UNPACK_ALIGNMENT,W.unpackAlignment);let ln=g.getParameter(O.UNPACK_ROW_LENGTH),he=g.getParameter(O.UNPACK_IMAGE_HEIGHT),bn=g.getParameter(O.UNPACK_SKIP_PIXELS),Zn=g.getParameter(O.UNPACK_SKIP_ROWS),bi=g.getParameter(O.UNPACK_SKIP_IMAGES);g.pixelStorei(O.UNPACK_ROW_LENGTH,Re.width),g.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Re.height),g.pixelStorei(O.UNPACK_SKIP_PIXELS,Xt),g.pixelStorei(O.UNPACK_SKIP_ROWS,ne),g.pixelStorei(O.UNPACK_SKIP_IMAGES,re);let Ms=T.isDataArrayTexture||T.isData3DTexture,we=W.isDataArrayTexture||W.isData3DTexture;if(T.isDepthTexture){let Fe=B.get(T),Si=B.get(W),Ae=B.get(Fe.__renderTarget),wi=B.get(Si.__renderTarget);g.bindFramebuffer(O.READ_FRAMEBUFFER,Ae.__webglFramebuffer),g.bindFramebuffer(O.DRAW_FRAMEBUFFER,wi.__webglFramebuffer);for(let bs=0;bs<Gt;bs++)Ms&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,B.get(T).__webglTexture,j,re+bs),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,B.get(W).__webglTexture,Ct,ze+bs)),O.blitFramebuffer(Xt,ne,Nt,Rt,Wt,me,Nt,Rt,O.DEPTH_BUFFER_BIT,O.NEAREST);g.bindFramebuffer(O.READ_FRAMEBUFFER,null),g.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(j!==0||T.isRenderTargetTexture||B.has(T)){let Fe=B.get(T),Si=B.get(W);g.bindFramebuffer(O.READ_FRAMEBUFFER,L),g.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let Ae=0;Ae<Gt;Ae++)Ms?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fe.__webglTexture,j,re+Ae):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Fe.__webglTexture,j),we?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Si.__webglTexture,Ct,ze+Ae):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Si.__webglTexture,Ct),j!==0?O.blitFramebuffer(Xt,ne,Nt,Rt,Wt,me,Nt,Rt,O.COLOR_BUFFER_BIT,O.NEAREST):we?O.copyTexSubImage3D(Ut,Ct,Wt,me,ze+Ae,Xt,ne,Nt,Rt):O.copyTexSubImage2D(Ut,Ct,Wt,me,Xt,ne,Nt,Rt);g.bindFramebuffer(O.READ_FRAMEBUFFER,null),g.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else we?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Ut,Ct,Wt,me,ze,Nt,Rt,Gt,Ee,en,Re.data):W.isCompressedArrayTexture?O.compressedTexSubImage3D(Ut,Ct,Wt,me,ze,Nt,Rt,Gt,Ee,Re.data):O.texSubImage3D(Ut,Ct,Wt,me,ze,Nt,Rt,Gt,Ee,en,Re):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ct,Wt,me,Nt,Rt,Ee,en,Re.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ct,Wt,me,Re.width,Re.height,Ee,Re.data):O.texSubImage2D(O.TEXTURE_2D,Ct,Wt,me,Nt,Rt,Ee,en,Re);g.pixelStorei(O.UNPACK_ROW_LENGTH,ln),g.pixelStorei(O.UNPACK_IMAGE_HEIGHT,he),g.pixelStorei(O.UNPACK_SKIP_PIXELS,bn),g.pixelStorei(O.UNPACK_SKIP_ROWS,Zn),g.pixelStorei(O.UNPACK_SKIP_IMAGES,bi),Ct===0&&W.generateMipmaps&&O.generateMipmap(Ut),g.unbindTexture()},this.initRenderTarget=function(T){B.get(T).__webglFramebuffer===void 0&&Z.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Z.setTextureCube(T,0):T.isData3DTexture?Z.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Z.setTexture2DArray(T,0):Z.setTexture2D(T,0),g.unbindTexture()},this.resetState=function(){Y=0,J=0,rt=null,g.reset(),St.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var $f={type:"change"},_h={type:"start"},Zf={type:"end"},Al=new pi,Yf=new hn,rv=Math.cos(70*sa.DEG2RAD),We=new N,gn=2*Math.PI,be={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vh=1e-6,Rl=class extends qr{constructor(t,e=null){super(t,e),this.state=be.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ki.ROTATE,MIDDLE:ki.DOLLY,RIGHT:ki.PAN},this.touches={ONE:zi.ROTATE,TWO:zi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new un,this._lastTargetPosition=new N,this._quat=new un().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ys,this._sphericalDelta=new Ys,this._scale=1,this._panOffset=new N,this._rotateStart=new Ft,this._rotateEnd=new Ft,this._rotateDelta=new Ft,this._panStart=new Ft,this._panEnd=new Ft,this._panDelta=new Ft,this._dollyStart=new Ft,this._dollyEnd=new Ft,this._dollyDelta=new Ft,this._dollyDirection=new N,this._mouse=new Ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ov.bind(this),this._onPointerDown=av.bind(this),this._onPointerUp=lv.bind(this),this._onContextMenu=mv.bind(this),this._onMouseWheel=uv.bind(this),this._onKeyDown=fv.bind(this),this._onTouchStart=dv.bind(this),this._onTouchMove=pv.bind(this),this._onMouseDown=cv.bind(this),this._onMouseMove=hv.bind(this),this._interceptControlDown=gv.bind(this),this._interceptControlUp=xv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=be.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($f),this.update(),this.state=be.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;We.copy(e).sub(this.target),We.applyQuaternion(this._quat),this._spherical.setFromVector3(We),this.autoRotate&&this.state===be.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=gn:n>Math.PI&&(n-=gn),s<-Math.PI?s+=gn:s>Math.PI&&(s-=gn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(We.setFromSpherical(this._spherical),We.applyQuaternion(this._quatInverse),e.copy(this.target).add(We),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=We.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=We.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Al.origin.copy(this.object.position),Al.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Al.direction))<rv?this.object.lookAt(this.target):(Yf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Al.intersectPlane(Yf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>vh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vh||this._lastTargetPosition.distanceToSquared(this.target)>vh?(this.dispatchEvent($f),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?gn/60*this.autoRotateSpeed*t:gn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){We.setFromMatrixColumn(e,0),We.multiplyScalar(-t),this._panOffset.add(We)}_panUp(t,e){this.screenSpacePanning===!0?We.setFromMatrixColumn(e,1):(We.setFromMatrixColumn(e,0),We.crossVectors(this.object.up,We)),We.multiplyScalar(t),this._panOffset.add(We)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;We.copy(s).sub(this.target);let r=We.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function av(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ov(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function lv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Zf),this.state=be.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function cv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ki.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=be.DOLLY;break;case ki.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=be.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=be.ROTATE}break;case ki.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=be.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=be.PAN}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(_h)}function hv(i){switch(this.state){case be.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case be.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case be.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function uv(i){this.enabled===!1||this.enableZoom===!1||this.state!==be.NONE||(i.preventDefault(),this.dispatchEvent(_h),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Zf))}function fv(i){this.enabled!==!1&&this._handleKeyDown(i)}function dv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case zi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=be.TOUCH_ROTATE;break;case zi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=be.TOUCH_PAN;break;default:this.state=be.NONE}break;case 2:switch(this.touches.TWO){case zi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=be.TOUCH_DOLLY_PAN;break;case zi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=be.TOUCH_DOLLY_ROTATE;break;default:this.state=be.NONE}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(_h)}function pv(i){switch(this._trackPointer(i),this.state){case be.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case be.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case be.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case be.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=be.NONE}}function mv(i){this.enabled!==!1&&i.preventDefault()}function gv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function xv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Rn=Uint8Array,sr=Uint16Array,vv=Int32Array,Jf=new Rn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Kf=new Rn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),_v=new Rn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),jf=function(i,t){for(var e=new sr(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new vv(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},Qf=jf(Jf,2),td=Qf.b,yv=Qf.r;td[28]=258,yv[258]=28;var ed=jf(Kf,0),Mv=ed.b,_b=ed.r,bh=new sr(32768);for(pe=0;pe<32768;++pe)_i=(pe&43690)>>1|(pe&21845)<<1,_i=(_i&52428)>>2|(_i&13107)<<2,_i=(_i&61680)>>4|(_i&3855)<<4,bh[pe]=((_i&65280)>>8|(_i&255)<<8)>>1;var _i,pe,la=(function(i,t,e){for(var n=i.length,s=0,r=new sr(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new sr(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new sr(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],u=t-i[s],f=a[i[s]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)o[bh[f]>>l]=c}else for(o=new sr(n),s=0;s<n;++s)i[s]&&(o[s]=bh[a[i[s]-1]++]>>15-i[s]);return o}),ca=new Rn(288);for(pe=0;pe<144;++pe)ca[pe]=8;var pe;for(pe=144;pe<256;++pe)ca[pe]=9;var pe;for(pe=256;pe<280;++pe)ca[pe]=7;var pe;for(pe=280;pe<288;++pe)ca[pe]=8;var pe,nd=new Rn(32);for(pe=0;pe<32;++pe)nd[pe]=5;var pe;var bv=la(ca,9,1);var Sv=la(nd,5,1),yh=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},Wn=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},Mh=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},wv=function(i){return(i+7)/8|0},Ev=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new Rn(i.subarray(t,e))};var Tv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Xn=function(i,t,e){var n=new Error(t||Tv[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Xn),!e)throw n;return n},Av=function(i,t,e,n){var s=i.length,r=n?n.length:0,a=s*8,o=!e,l=t.i,c=o||l!=2,u=t.f||0,f=t.p||0,h=t.b||0,p=t.l,x=t.d,M=t.m,m=t.n;if(!s||u&&!p)return o?new Rn(0):e.subarray(0,t.b||0);o&&(e=new Rn(s*3));var d=function(gt){var Tt=e.length;if(gt>Tt){var jt=new Rn(Math.max(Tt*2,gt));jt.set(e),e=jt}};do{if(!p){u=Wn(i,f,1);var y=Wn(i,f+1,3);if(f+=3,y)if(y==1)p=bv,x=Sv,M=9,m=5;else if(y==2){var w=Wn(i,f,31)+257,I=Wn(i,f+10,15)+4,v=w+Wn(i,f+5,31)+1;f+=14;for(var E=new Rn(v),A=new Rn(19),R=0;R<I;++R)A[_v[R]]=Wn(i,f+R*3,7);f+=I*3;for(var U=yh(A),k=(1<<U)-1,L=la(A,U,1),R=0;R<v;){var z=L[Wn(i,f,k)];f+=z&15;var b=z>>4;if(b<16)E[R++]=b;else{var Y=0,J=0;for(b==16?(J=3+Wn(i,f,3),f+=2,Y=E[R-1]):b==17?(J=3+Wn(i,f,7),f+=3):b==18&&(J=11+Wn(i,f,127),f+=7);J--;)E[R++]=Y}}var rt=E.subarray(0,w),$=E.subarray(w);M=yh(rt),m=yh($),p=la(rt,M,1),x=la($,m,1)}else Xn(1);else{var b=wv(f)+4,_=i[b-4]|i[b-3]<<8,S=b+_;if(S>s){l&&Xn(0);break}c&&d(h+_),e.set(i.subarray(b,Math.min(S,b+e.length-h)),h),t.b=h+=_,t.p=f=S*8,t.f=u;continue}if(f>a){l&&Xn(0);break}}c&&d(h+131072);for(var nt=(1<<M)-1,st=(1<<m)-1,bt=f;;bt=f){var Y=p[Mh(i,f)&nt],C=Y>>4;if(f+=Y&15,f>a){l&&Xn(0);break}if(Y||Xn(2),C<256)e[h++]=C;else if(C==256){bt=f,p=null;break}else{var F=C-254;if(C>264){var R=C-257,H=Jf[R];F=Wn(i,f,(1<<H)-1)+td[R],f+=H}var ot=x[Mh(i,f)&st],X=ot>>4;ot||Xn(3),f+=ot&15;var $=Mv[X];if(X>3){var H=Kf[X];$+=Mh(i,f)&(1<<H)-1,f+=H}if(f>a){l&&Xn(0);break}c&&d(h+131072);var q=h+F;if(h<$){var lt=r-$,ht=Math.min($,q);for(lt+h<0&&Xn(3);h<ht;++h)e[h]=n[lt+h]}for(;h<q;++h)e[h]=e[h-$]}}t.l=p,t.p=bt,t.b=h,t.f=u,p&&(u=1,t.m=M,t.d=x,t.n=m)}while(!u&&(c||h<e.length));return h!=e.length&&o?Ev(e,0,h):e.subarray(0,h)};var Rv=new Rn(0);var Cv=function(i,t){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&Xn(6,"invalid zlib data"),(i[1]>>5&1)==+!t&&Xn(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function id(i,t){return Av(i.subarray(Cv(i,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var Pv=typeof TextDecoder!="undefined"&&new TextDecoder,Iv=0;try{Pv.decode(Rv,{stream:!0}),Iv=1}catch{}var Ie={far:[-1300,-925,1800,1700],near:[-310,-125,460,230],shore:[-352,-111,512,256],quay:[-256,72.14,-256,75.5,-250.5,75.5,-249.5,71.5,-247.5,70.5,-247,69,-247,69,-244.5,69.5,-243.5,68.5,-238,61,-237,62.5,-233.5,60.5,-228.5,56,-231.5,60,-227.5,59,-228.5,56,-220.5,56,-220.5,53,-217,53,-218,56,-217,56,-207.8,41.87,-202,48.5,-202,47,-197.98,38.47,-196,46,-190.5,44,-186,43,-190,45.5,-185.5,45,-172.5,44,-183.5,45.5,-172.5,45.5,-152.5,39,-157.5,42.5,-152.5,40,-149,37,-148,38.5,-142.5,35.5,-143.83,27.87,-140.5,35.5,-137,32,-127.71,15.74,-134,29.5,-119.5,19.5,-113,14.5,-112.5,16,-109.5,15,-100,12.5,-109,17.5,-98.5,16,-87.07,3.02,-91,12.5,-61,2.5,-47.5,-4.5,-50.5,-.5,-46.5,-3,-47.5,-4.5,-43,-7.5,-43.5,-9,-43.5,-9,-42,-10,-43,-11,-41,-12.5,-39.5,-10,-34.5,-13,-37.05,-21.47,-31,-16,-29,-20.5,-23.5,-25.5,-24.5,-23,-22.5,-24.5,-18,-30,-21,-26,-17,-29,-18.27,-39.54,-15.5,-31.5,-6.5,-40,-6.5,-40,-5,-38,-1.5,-40.5,5.5,-35.5,3.5,-33,5,-33.5,5.5,-35.5,7.5,-35.5,7,-36.5,1,-42,5.5,-43.5,5.5,-45.5,10.5,-46,10.5,-43.5,15.5,-43.5,21,-44,20.5,-42,22.5,-41.5,46.98,-28.4,24,-38.5,47,-18,60.27,-23.14,55.5,-17,63,-12,63,-8.5,60.5,-10,60,-9,63,-8.5,64,-7.5,65,-8,68,12.5,65.5,6,65.5,9.5,65.5,6,68,12.5,71,14,68,.5,72,15.07,72,-12.46,63,-12,69.44,-16.31,67.91,-18,50.5,-21.5,53,-28.84,50.69,-29.25,50.5,-21.5,49.13,-29.13,46.98,-28.4,26,-41,33.61,-42.48,32.49,-45.24,24,-43.5,27.7,-50.31,25.53,-51.1,23,-43.5,21.77,-51.71,21,-44,3.24,-52.91,10.5,-46,11.25,-53.71,.02,-50.98,5.5,-45.5,1.19,-51.94,5.5,-45.5,.02,-50.98,-1.16,-49.45,1,-42,-2.83,-48.74,-4.17,-47.77,-6.5,-40,-6.99,-47.73,-8.5,-47.49,-6.5,-40,-11.24,-46.13,-18.27,-39.54,-16.5,-32,-19.73,-39.04,-21.66,-37.78,-23.5,-25.5,-26.92,-32.99,-30.08,-29.58,-29,-20.5,-34.49,-25.98,-35.76,-24.28,-41,-12.5,-42.17,-20.16,-45.02,-19.13,-43,-11,-49.28,-15.53,-50.35,-13.46,-43,-11,-50.35,-13.46,-50.78,-11.63,-51.5,-2.5,-64.05,-4.65,-61,2.5,-92,9,-89.05,1.83,-90.54,1.39,-92,9,-92.09,1.25,-94.38,1.62,-100,12.5,-105.03,6.6,-106.27,7.96,-113,14.5,-121.69,8.73,-119,16,-120,16.5,-124.13,9.94,-125.85,11.42,-120,16.5,-127.07,13.33,-127.71,15.74,-135,28.5,-137.84,21.29,-139.78,22.4,-135,28.5,-141.33,24.02,-143.21,27.25,-142.5,35.5,-147.5,29.4,-149,37,-149,37,-149.92,29.3,-152.15,29.92,-152.5,39,-156.97,32.67,-158.78,34.48,-172.5,44,-175.47,36.84,-177.07,37.75,-183.5,43,-179.85,36.17,-181.99,35.4,-186,43,-187.55,35.41,-189.86,36.29,-190.5,44,-192.41,36.49,-197.98,38.47,-202,47,-206.16,40.46,-207.8,41.87,-213,51,-215.61,43.7,-218.83,45.25,-220.5,53,-224.81,46.56,-226.61,48.25,-228.5,56,-231.51,48.86,-233.81,50.37,-234.5,58.5,-238.51,51.87,-240.57,53.69,-250.04,60.85,-243.5,65,-248.63,59.19,-243.5,65,-250.04,60.85,-250.73,62.21,-256,72.14,-256.18,67.57,-256.8,68.91,-256,72.14,-256.8,68.91,-257.99,73.51,-256,72.14,-250.5,75.5,-249.5,71.5,-247,69,-243.5,68.5,-243.5,65,-238,61,-233.5,60.5,-234.5,58.5,-231.5,60,-228.5,56,-232.5,58,-218,56,-217,53,-218.5,53,-190,45.5,-186,43,-190.5,44,-183.5,45.5,-172.5,44,-183.5,43,-158.78,34.48,-157.5,42.5,-152.5,39,-143.21,27.25,-137,32,-135,28.5,-127.71,15.74,-119.5,19.5,-120,16.5,-109,17.5,-100,12.5,-109.5,15,-52.81,-10.13,-51.5,-2.5,-47.5,-4.5,-50.5,-.5,-47.5,-4.5,-51.5,-2.5,-50.78,-11.63,-43.5,-9,-43,-11,-41,-12.5,-34.5,-13,-34.5,-14,-24.5,-23,-23.5,-25.5,-26,-23,-21,-26,-18,-30,-22,-27,7.5,-35.5,5.5,-35.5,5,-33.5,10.5,-46,15.5,-43.5,16,-44.5,21,-44,22.5,-41.5,23,-43.5,46.98,-28.4,47,-18,50.5,-21.5,60.5,-10,63,-8.5,63,-9.5,65.5,6,71,14,68,.5,66.5,-7,72,-12.46,70.58,-13.59,63,-12,67.91,-18,60.27,-23.14,49.13,-29.13,50.5,-21.5,50.69,-29.25,24,-43.5,32.49,-45.24,29.54,-48.92,16,-44.5,21.77,-51.71,15.14,-52.2,1.19,-51.94,5.5,-45.5,3.24,-52.91,-6.5,-40,-8.5,-47.49,-11.24,-46.13,-16.5,-32,-21.66,-37.78,-24.39,-34.36,-26,-23,-30.08,-29.58,-34.49,-25.98,-43,-11,-45.02,-19.13,-48.25,-16.7,-92,9,-90.54,1.39,-92.09,1.25,-105.03,6.6,-100,12.5,-103.78,5.74,-124.13,9.94,-119,16,-121.69,8.73,-120,16.5,-125.85,11.42,-127.07,13.33,-135,28.5,-139.78,22.4,-141.33,24.02,-149,37,-152.15,29.92,-156.97,32.67,-177.81,37.75,-172.5,44,-177.07,37.75,-186,43,-181.99,35.4,-187.55,35.41,-202,47,-204.03,39.52,-206.16,40.46,-224.81,46.56,-220.5,53,-222.75,45.58,-231.51,48.86,-228.5,56,-229.27,48.29,-238.51,51.87,-234.5,58.5,-237.12,51.21,-248.63,59.19,-243.5,65,-242.56,54.73,-256.18,67.57,-256,72.14,-249.5,71.5,-252.38,63.42,-249.5,71.5,-247,69,-233.81,50.37,-232.5,58,-228.5,56,-218.83,45.25,-217,53,-213,51,-156.97,32.67,-152.5,39,-149,37,-143.83,27.87,-137,32,-143.21,27.25,-106.27,7.96,-109.5,15,-100,12.5,-50.78,-11.63,-47.5,-4.5,-43.5,-9,-31,-16,-37.05,-21.47,-34.5,-14,-30.08,-29.58,-26,-23,-23.5,-25.5,-24.39,-34.36,-18,-30,-16.5,-32,3.5,-33,5.5,-35.5,-1.5,-40.5,21.77,-51.71,16,-44.5,21,-44,25.53,-51.1,23,-43.5,24,-43.5,24,-38.5,33.71,-40.23,26,-41,63,-9.5,63,-8.5,65,-8,72,15.07,68,.5,71,14,53,-28.84,50.5,-21.5,54.42,-28.19,24,-43.5,29.54,-48.92,27.7,-50.31,10.5,-46,3.24,-52.91,5.5,-45.5,-6.99,-47.73,-6.5,-40,-4.73,-47.54,-22,-27,-24.39,-34.36,-26.92,-32.99,-43,-11,-48.25,-16.7,-49.28,-15.53,-92,9,-94.38,1.62,-103.78,5.74,-121.69,8.73,-113,14.5,-113.35,6.76,-140.5,35.5,-143.83,27.87,-142.5,35.5,-157.5,42.5,-158.78,34.48,-159.69,34.93,-190.5,44,-189.86,36.29,-192.41,36.49,-222.75,45.58,-220.5,53,-218.83,45.25,-234.5,58.5,-233.81,50.37,-237.12,51.21,-256.18,67.57,-249.5,71.5,-252.38,63.42,-250.73,62.21,-247,69,-243.5,65,-217,53,-218.83,45.25,-218.5,53,-157.5,42.5,-159.69,34.93,-172.5,44,-145.51,28.36,-142.5,35.5,-143.83,27.87,-103.78,5.74,-100,12.5,-92,9,-64.05,-4.65,-51.5,-2.5,-55.11,-9.36,-34.49,-25.98,-29,-20.5,-26,-23,-1.5,-40.5,5.5,-35.5,1,-42,21.77,-51.71,23,-43.5,25.53,-51.1,55.5,-17,60.27,-23.14,50.5,-21.5,63,-12,63,-9.5,65,-8,68,.5,72,-12.46,66.5,-7,54.42,-28.19,50.5,-21.5,60.27,-23.14,32.49,-45.24,24,-43.5,26,-41,-2.83,-48.74,1,-42,-1.16,-49.45,-19.73,-39.04,-16.5,-32,-18.27,-39.54,-42.17,-20.16,-41,-12.5,-39.32,-20.06,-113.35,6.76,-113,14.5,-108.14,7.37,-137.84,21.29,-135,28.5,-134.97,20.75,-149.92,29.3,-149,37,-147.5,29.4,-202,47,-197.98,38.47,-204.03,39.52,-228.5,56,-226.61,48.25,-229.27,48.29,-247,69,-250.73,62.21,-252.38,63.42,-242.56,54.73,-238,61,-240.57,53.69,-202,48.5,-207.8,41.87,-213,51,-174.02,36.4,-172.5,44,-159.69,34.93,-87.07,3.02,-61,2.5,-64.05,-4.65,-45.02,-19.13,-43,-11,-41,-12.5,-26.92,-32.99,-23.5,-25.5,-22,-27,-4.17,-47.77,-1.5,-40.5,1,-42,70.58,-13.59,65,-8,66.5,-7,-1.5,-40.5,-4.73,-47.54,-6.5,-40,-47.5,-4.5,-50.78,-11.63,-52.81,-10.13,-189.86,36.29,-190.5,44,-186,43,-238,61,-242.56,54.73,-243.5,65,-175.47,36.84,-172.5,44,-174.02,36.4,-91,12.5,-87.07,3.02,-92,9,-24.39,-34.36,-22,-27,-18,-30,-1.16,-49.45,1,-42,5.5,-45.5,65,-8,70.58,-13.59,63,-12,-213,51,-207.8,41.87,-215.61,43.7,-240.57,53.69,-238,61,-234.5,58.5,-172.5,44,-177.81,37.75,-183.5,43,-15.5,-31.5,-18.27,-39.54,-16.5,-32,69.44,-16.31,63,-12,70.58,-13.59,-197.98,38.47,-202,47,-196,46,-233.81,50.37,-234.5,58.5,-232.5,58,24,-38.5,46.98,-28.4,33.71,-40.23,-226.61,48.25,-228.5,56,-220.5,53,33.61,-42.48,26,-41,33.71,-40.23,-218.83,45.25,-220.5,53,-218.5,53,16,-44.5,15.14,-52.2,10.5,-46,-181.99,35.4,-186,43,-183.5,43,13.46,-53.16,10.5,-46,15.14,-52.2,-179.85,36.17,-183.5,43,-177.81,37.75,11.25,-53.71,10.5,-46,13.46,-53.16,-147.5,29.4,-142.5,35.5,-145.51,28.36,-4.73,-47.54,-1.5,-40.5,-4.17,-47.77,-134,29.5,-134.97,20.75,-135,28.5,-29,-20.5,-35.76,-24.28,-37.05,-21.47,-134.97,20.75,-134,29.5,-127.71,15.74,-39.32,-20.06,-34.5,-14,-37.05,-21.47,-124.13,9.94,-120,16.5,-119,16,-34.5,-14,-39.32,-20.06,-41,-12.5,-109.5,15,-108.14,7.37,-113,14.5,-51.5,-2.5,-52.81,-10.13,-55.11,-9.36,-108.14,7.37,-109.5,15,-106.27,7.96,-89.05,1.83,-92,9,-87.07,3.02],wall:[-256,72.14,-256,75.5,-250.5,75.5,-249.5,71.5,-247.5,70.5,-247,69,-244.5,69.5,-243.5,68.5,-243.5,65,-238,61,-237,62.5,-233.5,60.5,-234.5,58.5,-232.5,58,-231.5,60,-227.5,59,-228.5,56,-220.5,56,-220.5,53,-218.5,53,-218,56,-217,56,-217,53,-213,51,-202,48.5,-202,47,-196,46,-190.5,44,-190,45.5,-185.5,45,-186,43,-183.5,43,-183.5,45.5,-172.5,45.5,-172.5,44,-157.5,42.5,-152.5,40,-152.5,39,-149,37,-148,38.5,-142.5,35.5,-140.5,35.5,-137,32,-135,28.5,-134,29.5,-119.5,19.5,-120,16.5,-119,16,-113,14.5,-112.5,16,-109.5,15,-109,17.5,-98.5,16,-100,12.5,-92,9,-91,12.5,-61,2.5,-51.5,-2.5,-50.5,-.5,-46.5,-3,-47.5,-4.5,-43,-7.5,-43.5,-9,-42,-10,-43,-11,-41,-12.5,-39.5,-10,-34.5,-13,-34.5,-14,-31,-16,-29,-20.5,-26,-23,-24.5,-23,-22.5,-24.5,-23.5,-25.5,-22,-27,-21,-26,-17,-29,-18,-30,-16.5,-32,-15.5,-31.5,-6.5,-40,-5,-38,-1.5,-40.5,3.5,-33,5,-33.5,7.5,-35.5,7,-36.5,5.5,-35.5,1,-42,5.5,-43.5,5.5,-45.5,10.5,-46,10.5,-43.5,15.5,-43.5,16,-44.5,21,-44,20.5,-42,22.5,-41.5,23,-43.5,24,-43.5,26,-41,24,-38.5,47,-18,50.5,-21.5,55.5,-17,63,-12,63,-9.5,60.5,-10,60,-9,63,-8.5,64,-7.5,65,-8,66.5,-7,68,.5,65.5,6,65.5,9.5,68,12.5,71,14,72,15.07,72,-12.46,70.58,-13.59,69.44,-16.31,67.91,-18,60.27,-23.14,54.42,-28.19,53,-28.84,50.69,-29.25,49.13,-29.13,46.98,-28.4,33.71,-40.23,33.61,-42.48,32.49,-45.24,29.54,-48.92,27.7,-50.31,25.53,-51.1,21.77,-51.71,15.14,-52.2,13.46,-53.16,11.25,-53.71,3.24,-52.91,1.19,-51.94,.02,-50.98,-1.16,-49.45,-2.83,-48.74,-4.17,-47.77,-4.73,-47.54,-6.99,-47.73,-8.5,-47.49,-11.24,-46.13,-18.27,-39.54,-19.73,-39.04,-21.66,-37.78,-24.39,-34.36,-26.92,-32.99,-30.08,-29.58,-34.49,-25.98,-35.76,-24.28,-37.05,-21.47,-39.32,-20.06,-42.17,-20.16,-45.02,-19.13,-48.25,-16.7,-49.28,-15.53,-50.35,-13.46,-50.78,-11.63,-52.81,-10.13,-55.11,-9.36,-64.05,-4.65,-87.07,3.02,-89.05,1.83,-90.54,1.39,-92.09,1.25,-94.38,1.62,-103.78,5.74,-105.03,6.6,-106.27,7.96,-108.14,7.37,-113.35,6.76,-121.69,8.73,-124.13,9.94,-125.85,11.42,-127.07,13.33,-127.71,15.74,-134.97,20.75,-137.84,21.29,-139.78,22.4,-141.33,24.02,-143.21,27.25,-143.83,27.87,-145.51,28.36,-147.5,29.4,-149.92,29.3,-152.15,29.92,-156.97,32.67,-158.78,34.48,-159.69,34.93,-174.02,36.4,-175.47,36.84,-177.07,37.75,-177.81,37.75,-179.85,36.17,-181.99,35.4,-187.55,35.41,-189.86,36.29,-192.41,36.49,-197.98,38.47,-204.03,39.52,-206.16,40.46,-207.8,41.87,-215.61,43.7,-218.83,45.25,-222.75,45.58,-224.81,46.56,-226.61,48.25,-229.27,48.29,-231.51,48.86,-233.81,50.37,-237.12,51.21,-238.51,51.87,-240.57,53.69,-242.56,54.73,-248.63,59.19,-250.04,60.85,-250.73,62.21,-252.38,63.42,-256.18,67.57,-256.8,68.91,-257.99,73.51,-256,72.14],houses:[[-17,-56.5,6.5,5,141,1.36,2.87,19.6,-6.5,-40],[-245,49,9.5,5.5,150,.74,1.35,13.9,-238,61],[-254.5,54,8.5,5.5,155,.75,1.06,15.6,-243.5,65],[-127,11,9,7,147,.45,.82,8.9,-120,16.5],[14,-83,3,3,48,7.43,7.9,37.2,10.5,-46],[20,-82,4,3,41,7.72,8.19,37.2,10.5,-46],[15,-61.5,7.5,2.5,20,1.53,2.58,16.1,10.5,-46],[13,-53,9,4.5,2,.45,.9,7.4,10.5,-46],[18,-64.5,8.5,4.5,23,2.04,4.28,20,10.5,-46],[52,-53.5,4.5,4,120,5.12,7.6,28.8,26,-41],[33.5,-50.5,6.5,4.5,34,.74,1.42,11.8,24.29,-43.13],[27,-55.5,8.5,5,23,.83,1.89,12.4,24,-43.5],[38.5,-46,4,6.5,122,.8,1.77,13.5,26,-41],[5.5,-49.5,3,4.5,74,.45,.45,4,5.9,-45.54],[-9,-43.5,4,3.5,54,.45,.54,4.3,-6.5,-40],[-3.5,-51,10.5,5,150,.52,1.01,10.1,1,-42],[34.5,-66.5,4.5,2.5,31,4.98,6.31,25.3,24,-43.5],[-10,-61,2.5,2.5,61,2.28,3.08,21.3,-6.5,-40],[46.5,-57,9,4,30,3.99,7.06,26,26,-41],[22,-72.5,7.5,3.5,27,5.37,7.08,28.5,19.17,-44.18],[-3,-45.5,6.5,2,148,.45,.41,5.2,-1.5,-40.5],[56,-49.5,6.5,3.5,42,5.29,7.16,28.5,50.5,-21.5],[-6,-57,4,4,148,1.17,1.97,16.3,5.5,-45.5],[64.5,-22,7.5,6,134,.68,1.31,9.2,59.42,-14.38],[45.5,-52.5,4.5,2.5,35,3.06,4.63,22.6,26,-41],[51.5,-47,3,8,133,3.46,4.82,24.6,35.1,-28.6],[36,-42,6,4,33,.5,1.01,10,26,-41],[-41.5,-19,5.5,5,153,.45,.7,6.5,-41,-12.5],[-98,-0,5,5,82,.57,.75,10.7,-93.73,9.76],[-160.5,27,4,3.5,163,.7,.79,14.4,-152.5,39],[123,60,9,3,55,1.64,3.26,14.8,117,73.5],[-86,9,10.5,3,161,.45,.39,1.7,-85.45,10.65],[-158,21,4.5,1.5,64,.79,1.16,18.4,-149,37],[-87.5,-3,7.5,5,159,.65,.77,12.8,-92,9],[57,-70.5,5.5,8,47,10.02,11.38,42.6,24,-43.5],[30,-46.5,6,4.5,30,.45,.77,6.6,24.88,-42.4],[-78,-6,6,5.5,159,.67,.89,13.4,-73.75,6.75],[-117,5.5,6.5,6,158,.46,.83,9.7,-114.65,14.91],[-150.5,25,7.5,6,147,.58,.79,12.1,-149,37],[-189,33,5.5,5,171,.64,.94,10.4,-186,43],[-167.5,42,9,1.5,174,.45,.36,1.5,-167.35,43.49],[41,-75,5.5,5,39,8.69,9.77,35.8,24,-43.5],[115.5,57.5,6.5,5.5,57,1.35,2.98,16,115.5,73.5],[-223,38,5,5,170,.79,1.53,15.2,-220.5,53],[-176,42,4,2.5,179,.45,.39,3.5,-176,45.5],[22,-51,4.5,3.5,110,.45,.82,7.1,21,-44],[25.5,-50,4,3,111,.45,.78,6.7,24,-43.5],[-108.5,2,6.5,6.5,70,.62,.9,13,-109.5,15],[-169.5,30.5,5.5,8,83,.65,.85,13.1,-168.19,43.57],[-36,-23,7,5.5,52,.45,.72,7.4,-29.23,-19.99],[-159,31.5,5,3,167,.51,.7,9.9,-152.5,39],[-179.5,30.5,7,6.5,174,.69,1.14,13.1,-183.5,43],[131,53.5,7.5,4,110,4.41,9.13,24.3,119.21,74.73],[-233,42,6,7,66,.8,1.6,14.7,-228.5,56],[100,-16,8,5,49,5.4,5.98,34.7,66.5,-7],[-71,-9,7,6,160,.69,1.04,14.1,-66.55,4.35],[-237.5,42,5,2.5,70,1.01,1.95,16.6,-228.5,56],[-209.5,37,6,5.5,170,.65,.96,12.5,-202,47],[-218,37.5,4.5,5,171,.74,1.19,14.4,-213,51],[-65.5,2,2.5,10.5,67,.45,.39,1.9,-64.9,3.8],[-54,-15.5,6.5,5,65,.55,.98,11.9,-43,-11],[-60.5,-11.5,8,5,158,.57,.88,12.2,-54.84,-.74],[-103.5,13.5,7.5,3,165,.45,.37,3.2,-103.05,16.65],[-30.5,-28.5,8,7.5,139,.45,.73,7.1,-26,-23],[130,30,10,9.5,124,7.61,10.21,40.9,92.68,46.79],[-135,16.5,7.5,6,145,.51,.8,11.3,-128.6,25.78],[-215,32,4.5,4,81,1.05,1.96,19,-210.8,50.5],[-193.5,34,2,2,80,.7,.79,10.4,-190.5,44],[-48,-16.5,5,3.5,155,.45,.72,7.4,-43,-11],[27.5,-39,2.5,2,41,.45,.42,2.4,25.61,-40.51],[40,-30.5,2.5,2,132,.45,.47,4.7,36.89,-27.01],[25.5,-78,3.5,3,50,7.54,8.2,34.3,21,-44],[51,-29.5,3,2,133,.56,.81,8,50.5,-21.5],[48.5,-33,4.5,3,46,.61,1.08,11.7,50.5,-21.5],[51.5,-35.5,4.5,3.5,45,.97,1.81,14,50.5,-21.5],[54.5,-38,5,3.5,44,1.47,2.84,17,50.5,-21.5],[57,-40.5,5,4,44,2.24,4.21,20.1,50.5,-21.5],[57,-35.5,2.5,3.5,44,1.33,2.31,15.4,50.5,-21.5]],street:[[-259,64],[-254.82,62.88],[-250.77,61.48],[-247.26,58.94],[-243.74,56.41],[-240.23,53.88],[-236.48,51.74],[-232.61,49.8],[-228.62,48.2],[-224.38,47.3],[-220.15,46.39],[-215.91,45.48],[-211.68,44.57],[-207.45,43.67],[-203.21,42.76],[-198.98,41.85],[-194.74,40.94],[-190.51,40.04],[-186.24,39.34],[-181.93,38.96],[-177.62,38.57],[-173.3,38.19],[-168.99,37.8],[-164.68,37.42],[-160.36,37.03],[-156.14,36.11],[-152.07,34.72],[-148.27,32.65],[-144.47,30.57],[-140.8,28.3],[-137.26,25.8],[-133.73,23.29],[-130.19,20.79],[-126.66,18.29],[-123.12,15.79],[-119.29,13.81],[-115.32,12.08],[-111.21,10.77],[-107.02,9.66],[-102.83,8.56],[-98.65,7.46],[-94.46,6.36],[-90.27,5.26],[-86.08,4.15],[-81.89,3.05],[-77.71,1.95],[-73.63,.52],[-69.62,-1.13],[-65.62,-2.77],[-61.62,-4.42],[-57.66,-6.18],[-53.81,-8.15],[-49.95,-10.12],[-46.09,-12.09],[-42.24,-14.06],[-38.38,-16.03],[-34.66,-18.2],[-31.33,-20.97],[-28,-23.75],[-24.68,-26.52],[-21.35,-29.29],[-18.02,-32.06],[-14.7,-34.84],[-11.37,-37.61],[-8,-40.32],[-4.37,-42.67],[-.73,-45.03],[3.39,-46.21],[7.62,-47.1],[11.91,-47.5],[16.24,-47.5],[20.53,-47.29],[24.55,-45.68],[28.26,-43.46],[31.93,-41.17],[35.38,-38.55],[38.73,-35.8],[42.07,-33.06],[45.42,-30.31],[48.77,-27.57],[52.12,-24.82],[55.47,-22.08],[58.87,-19.4],[62.44,-16.95],[66.01,-14.5],[70.26,-13.68],[74.51,-12.86],[78.77,-12.05],[82.92,-10.82],[86.5,-8.5]],coast:[[-256,75.5],[-253,75.5],[-250.38,75.01],[-249.65,72.1],[-247.46,70.37],[-245.47,69.31],[-243.5,67.9],[-243.42,64.94],[-241,63.18],[-238.57,61.41],[-236.57,62.26],[-233.97,60.77],[-234.28,58.45],[-231.98,59.04],[-229.63,59.53],[-227.75,58.24],[-227.86,56],[-224.86,56],[-221.86,56],[-220.5,54.36],[-218.86,53],[-218.07,55.61],[-217,54.4],[-215.57,52.28],[-212.87,50.97],[-209.95,50.31],[-207.02,49.64],[-204.1,48.98],[-202,47.65],[-199.68,46.61],[-196.72,46.12],[-193.87,45.23],[-191.05,44.2],[-189.17,45.41],[-186.19,45.08],[-185.76,43],[-183.5,43.74],[-182.26,45.5],[-179.26,45.5],[-176.26,45.5],[-173.26,45.5],[-171.76,43.93],[-168.78,43.63],[-165.79,43.33],[-162.81,43.03],[-159.82,42.73],[-156.9,42.2],[-154.22,40.86],[-152.43,38.96],[-149.83,37.47],[-147.79,38.38],[-145.15,36.95],[-142.52,35.51],[-139.81,34.81],[-137.69,32.69],[-135.99,30.24],[-134.29,29.21],[-131.87,28.03],[-129.4,26.33],[-126.93,24.63],[-124.46,22.92],[-121.99,21.22],[-119.52,19.52],[-119.99,16.57],[-117.24,15.56],[-114.33,14.83],[-112.46,15.99],[-109.61,15.04],[-108.67,17.45],[-105.7,17.03],[-102.73,16.6],[-99.76,16.18],[-99.18,14.41],[-99.16,12.13],[-96.41,10.93],[-93.66,9.73],[-91.67,10.14],[-90.48,12.33],[-87.64,11.38],[-84.79,10.43],[-81.94,9.48],[-79.1,8.53],[-76.25,7.58],[-73.41,6.64],[-70.56,5.69],[-67.71,4.74],[-64.87,3.79],[-62.02,2.84],[-59.3,1.6],[-56.64,.21],[-53.99,-1.19],[-51.42,-2.33],[-49.69,-1],[-47.15,-2.59],[-47.14,-4.74],[-44.64,-6.4],[-43.32,-8.47],[-42.45,-10.45],[-41.22,-12.34],[-39.6,-10.16],[-37.09,-11.45],[-34.52,-12.99],[-32.78,-14.98],[-30.61,-16.87],[-29.4,-19.61],[-27.45,-21.8],[-24.88,-23],[-22.58,-24.58],[-22.29,-26.71],[-20.06,-26.7],[-17.66,-28.5],[-17.55,-30.6],[-15.4,-31.59],[-13.22,-33.65],[-11.04,-35.71],[-8.86,-37.77],[-6.68,-39.83],[-4.79,-38.15],[-2.35,-39.89],[-.42,-38.87],[1.25,-36.38],[2.91,-33.88],[5.28,-33.73],[7.43,-35.64],[5.36,-35.7],[3.66,-38.16],[1.95,-40.63],[2.26,-42.42],[5.11,-43.37],[6.09,-45.56],[9.07,-45.86],[10.5,-44.44],[12.56,-43.5],[15.53,-43.56],[17.94,-44.31],[20.92,-44.01],[21.33,-41.79],[22.94,-43.24],[25.09,-42.14],[25.04,-39.8],[25,-37.61],[27.24,-35.62],[29.47,-33.62],[31.71,-31.62],[33.95,-29.63],[36.19,-27.63],[38.43,-25.64],[40.67,-23.64],[42.91,-21.64],[45.15,-19.65],[47.37,-18.37],[49.49,-20.49],[51.67,-20.45],[53.9,-18.44],[56.21,-16.53],[58.7,-14.87],[61.2,-13.2],[63,-11.17],[61.69,-9.76],[60.66,-8.89],[63.44,-8.06],[65.91,-7.39],[66.95,-4.75],[67.54,-1.81],[67.73,1.08],[66.49,3.81],[65.5,6.6],[65.56,9.58],[67.48,11.88],[69.96,13.48],[72.26,15.34],[74.31,17.53],[76.36,19.72],[78.41,21.91],[80.06,24.42],[81.68,26.94],[83.31,29.46],[84.94,31.98],[86.56,34.5],[88.19,37.02],[89.5,39.71],[90.73,42.45],[91.96,45.19],[93,47.96],[93,50.96],[91.36,53.47],[91,56.36],[92.58,58.88],[94.69,60.99],[96.94,62.97],[99.19,64.95],[101.45,66.93],[103.7,68.91],[105.31,71.07],[104.89,73.7],[107.58,75.04],[109.94,75.27],[111.93,73.5],[114.93,73.5],[117.82,73.95],[120.44,75.41],[122.3,77.6],[123.64,80.28],[124.98,82.96]]};var Eh=720,Th=680,Ah=460,Rh=230,cd,hd,Xi,[ha,Cl,Ch,ud]=Ie.far,[Sh,wh,sd,rd]=Ie.near;async function fd(i,t,e){let n=0,s=w=>(e&&e(++n/(t?12:18)),w),r=t?2048:4096,a=fetch(i+"world.json").then(w=>{if(!w.ok)throw new Error("map "+w.status);return w.json()}).then(w=>{let I=atob(w.data),v=new Uint8Array(I.length);for(let E=0;E<v.length;E++)v[E]=I.charCodeAt(E);return v}).then(s),o=w=>new Promise((I,v)=>{let E=new Image;E.onload=()=>(E.decode?E.decode().catch(()=>0):Promise.resolve()).then(()=>I(E)),E.onerror=()=>v(new Error(w)),E.src=i+w}).then(I=>{let v=I;I.width>r&&(v=document.createElement("canvas"),v.width=r,v.height=Math.round(I.height*r/I.width),v.getContext("2d").drawImage(I,0,0,v.width,v.height));let E=new je(v);return E.flipY=!1,E.needsUpdate=!0,E.anisotropy=t?2:8,s(E)}),l=w=>(w.colorSpace=rn,w),c={},u=["stone","ruin","plaster","brick","roof","quay"],f=Promise.all(u.flatMap(w=>t?[w]:[w,w+"_n"]).map(w=>o("mat/"+w+".webp").then(I=>{I.wrapS=I.wrapT=kn,I.flipY=!1,w.endsWith("_n")||(I.colorSpace=rn),c[w]=I}))),[h,p,x,M,m,d]=await Promise.all([a,o("far.webp").then(l),o("near.webp").then(l),o("leaf.webp"),o("depth.png"),o("depthfar.png")]);await f;let y=id(h),b=new Uint16Array(y.buffer,y.byteOffset,y.byteLength>>1),_=0,S=(w,I)=>{let v=new Float32Array(w*I);for(let E=0;E<I;E++){let A=0;for(let R=0;R<w;R++)A=A+b[_++]&65535,v[E*w+R]=(A/10-40)/2}return v};cd=S(Eh,Th),hd=S(Ah,Rh),Xi=b.slice(_),M.wrapS=M.wrapT=kn,m.anisotropy=d.anisotropy=1;for(let w of[m,d])w.generateMipmaps=!1,w.minFilter=Oe;return{far:p,near:x,leaf:M,depth:m,depthFar:d,mat:c}}function ad(i,t,e,n,s){n=Math.max(0,Math.min(t-1.001,n)),s=Math.max(0,Math.min(e-1.001,s));let r=n|0,a=s|0,o=n-r,l=s-a,c=a*t+r;return(i[c]*(1-o)+i[c+1]*o)*(1-l)+(i[c+t]*(1-o)+i[c+t+1]*o)*l}var od=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function Be(i,t){let e=ad(cd,Eh,Th,(i-ha)/Ch*Eh-.5,(t-Cl)/ud*Th-.5),n=Math.min(i-Sh,Sh+sd-i,t-wh,wh+rd-t),s=n<=0?e:e+(ad(hd,Ah,Rh,(i-Sh)/sd*Ah-.5,(t-wh)/rd*Rh-.5)-e)*od(0,10,n),r=Math.min(i-ha,ha+Ch-i,t-Cl);return r<70&&(s=-8+(s+8)*od(4,70,r)),s}function Lv(i){let t=new Vn({color:16777215});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,{tF:{value:i.far},tN:{value:i.near},tL:{value:i.leaf},rF:{value:new xe(...Ie.far)},rN:{value:new xe(...Ie.near)}}),e.vertexShader=`varying vec3 vW;
`+e.vertexShader.replace("#include <project_vertex>",`vW=(modelMatrix*vec4(transformed,1.)).xyz;
#include <project_vertex>`),e.fragmentShader=`varying vec3 vW; uniform sampler2D tF,tN,tL; uniform vec4 rF,rN;
`+e.fragmentShader.replace("#include <map_fragment>",`
      vec2 a=(vW.xz-rF.xy)/rF.zw, b=(vW.xz-rN.xy)/rN.zw; vec3 g=texture2D(tF,a).rgb;
      float fo=smoothstep(-.002,.022,g.g-g.r); float d=texture2D(tL,vW.xz*.033).r*1.42; g*=mix(1.,d*d,fo*.75);
      vec2 q=min(b,1.-b); float k=smoothstep(0.,.03,min(q.x*2.,q.y)); if(k>0.) g=mix(g,texture2D(tN,b).rgb,k);
      g=max(vec3(0.),mix(vec3(dot(g,vec3(.3,.59,.11))),g,1.12)); g*=mix(1.,.86,fo); diffuseColor.rgb*=g;`)},t}function ld(i,t,e,n,s){let r=[];for(let c=i;c<=t;c+=s)r.push(c);let a=r[r.length-1],o=s;for(;a<n;)o=Math.min(15,o*1.07),a=Math.min(n,a+o),r.push(a);let l=[];for(a=i,o=s;a>e;)o=Math.min(15,o*1.07),a=Math.max(e,a-o),l.unshift(a);return l.concat(r)}function dd(i,t){let e=ld(-262,96,ha,ha+Ch,t),n=ld(-108,48,Cl,Cl+ud,t),s=e.length,r=n.length,a=new Float32Array(s*r*3),o=[];for(let m=0;m<r;m++)for(let d=0;d<s;d++){let y=(m*s+d)*3;a[y]=e[d],a[y+1]=Be(e[d],n[m]),a[y+2]=n[m]}for(let m=0;m<r-1;m++)for(let d=0;d<s-1;d++){let y=m*s+d,b=y+1,_=y+s,S=_+1;Math.max(a[y*3+1],a[b*3+1],a[_*3+1],a[S*3+1])<-5||(d+m&1?o.push(y,_,b,b,_,S):o.push(y,_,S,y,S,b))}let l=new ve;l.setAttribute("position",new Pe(a,3)),l.setIndex(new Pe(new Uint32Array(o),1)),l.computeVertexNormals();let c=Lv(i),u=new Me(l,c);u.receiveShadow=!0,u.castShadow=!1,u.matrixAutoUpdate=!1;let f=Ie.quay,h=new Float32Array(f.length/2*3),p=new Float32Array(h.length);for(let m=0;m<f.length/2;m++)h[m*3]=f[m*2],h[m*3+1]=qn,h[m*3+2]=f[m*2+1],p[m*3+1]=1;for(let m=0;m<h.length;m+=9)if((h[m+5]-h[m+2])*(h[m+6]-h[m])-(h[m+3]-h[m])*(h[m+8]-h[m+2])<0)for(let y=0;y<3;y++){let b=h[m+3+y];h[m+3+y]=h[m+6+y],h[m+6+y]=b}let x=new ve;x.setAttribute("position",new Pe(h,3)),x.setAttribute("normal",new Pe(p,3));let M=new Me(x,c);return M.receiveShadow=!0,M.matrixAutoUpdate=!1,[u,M]}var qn=.46,Pl=(i,t)=>Math.max(qn,Be(i,t));var rr=new N,Cn=new N,pd=new Jt,Pn=new Lt,fe=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}add(t,e,n,s){let r=t.index?t.toNonIndexed():t,a=r.attributes.position,o=r.attributes.normal,l=r.attributes.uv;pd.getNormalMatrix(e),Pn.set(n);for(let c=0;c<a.count;c++){let u=s?s(a.getX(c),a.getY(c),a.getZ(c)):1;rr.fromBufferAttribute(a,c).applyMatrix4(e),Cn.fromBufferAttribute(o,c).applyMatrix3(pd).normalize(),this.p.push(rr.x,rr.y,rr.z),this.n.push(Cn.x,Cn.y,Cn.z),this.c.push(Pn.r*u,Pn.g*u,Pn.b*u),this.u.push(l?l.getX(c):0,l?l.getY(c):0)}return this}quad(t,e,n,s,r,a,o=2,l=1,c=1){Pn.set(a);let u=t.distanceTo(e)/o,f=t.distanceTo(s)/o,h=t.clone().applyMatrix4(r),p=e.clone().applyMatrix4(r),x=n.clone().applyMatrix4(r),M=s.clone().applyMatrix4(r);Cn.copy(p).sub(h).cross(rr.copy(M).sub(h)).normalize();for(let[m,d,y,b]of[[h,0,0,l],[p,u,0,l],[x,u,f,c],[h,0,0,l],[x,u,f,c],[M,0,f,c]])this.p.push(m.x,m.y,m.z),this.n.push(Cn.x,Cn.y,Cn.z),this.c.push(Pn.r*b,Pn.g*b,Pn.b*b),this.u.push(d,y);return this}tri(t,e,n,s,r,a=2,o=1){Pn.set(r);let l=t.clone().applyMatrix4(s),c=e.clone().applyMatrix4(s),u=n.clone().applyMatrix4(s);Cn.copy(c).sub(l).cross(rr.copy(u).sub(l)).normalize();for(let[f,h]of[[l,t],[c,e],[u,n]])this.p.push(f.x,f.y,f.z),this.n.push(Cn.x,Cn.y,Cn.z),this.c.push(Pn.r*o,Pn.g*o,Pn.b*o),this.u.push((h.x+h.z)/a,h.y/a);return this}box(t,e,n,s,r,a,o,l,c=1,u=2){let f=t/2,h=n/2,p=(x,M,m)=>ct(s+x*f,r+(M?e:0),a+m*h);return this.quad(p(-1,0,1),p(1,0,1),p(1,1,1),p(-1,1,1),o,l,u,c,1),this.quad(p(1,0,-1),p(-1,0,-1),p(-1,1,-1),p(1,1,-1),o,l,u,c,1),this.quad(p(1,0,1),p(1,0,-1),p(1,1,-1),p(1,1,1),o,l,u,c,1),this.quad(p(-1,0,-1),p(-1,0,1),p(-1,1,1),p(-1,1,-1),o,l,u,c,1),this.quad(p(-1,1,1),p(1,1,1),p(1,1,-1),p(-1,1,-1),o,l,u),this}geo(){let t=new ve,e=(n,s)=>new ue(n,s);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("color",e(this.c,3)),t.setAttribute("uv",e(this.u,2)),t}mesh(t,e=!0,n=!0){let s=new Me(this.geo(),t);return s.castShadow=e,s.receiveShadow=n,s.matrixAutoUpdate=!1,s}},ct=(i,t,e)=>new N(i,t,e),Xe=(i=0,t=0,e=0,n=0,s=1)=>new te().makeRotationY(n).scale(ct(s,s,s)).setPosition(i,t,e),zt=new te;function xn(i){return()=>(i=i*16807%2147483647,(i-1)/2147483646)}function Dv(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Ur(n);return s.wrapS=s.wrapT=kn,s.anisotropy=4,s}function md(){return Dv(64,64,i=>{let t=i.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)})}var Ll=i=>`vec4(${i.map(t=>t.toFixed(3)).join(",")})`,Il=[[52,-.1,-1],[33,.28,-.96],[20,-.38,-.92],[13,.62,-.78],[8,-.72,-.69],[5.2,.12,-.99]].map(([i,t,e])=>{let n=Math.hypot(t,e),s=2*Math.PI/i;return{kx:t/n*s,kz:e/n*s,w:Math.sqrt(9.81/2*s)}}),gd={sunny:{a:[.03,.04,.05,.05,.035,.022],foam:0,rip:.42},jugo:{a:[.62,.42,.18,.08,.05,.03],foam:.34,rip:.62},bura:{a:[.08,.16,.34,.3,.18,.09],foam:1,rip:1},storm:{a:[1.05,.78,.5,.28,.15,.08],foam:1.15,rip:.95}},xd=`
  uniform float uA[6], uP[6];
  const vec2 K[6]=vec2[6](${Il.map(i=>`vec2(${i.kx.toFixed(5)},${i.kz.toFixed(5)})`).join(",")});
  uniform sampler2D uDepth,uDepthF;
  float metres(vec2 p){ vec4 a=${Ll(Ie.shore)}, b=${Ll(Ie.far)}; vec2 u=(p-a.xy)/a.zw, f=(p-b.xy)/b.zw; vec2 e=min(u,1.-u), g=min(f,1.-f);
    float d=mix(20.,texture2D(uDepthF,f).r*20.,smoothstep(0.,.04,min(g.x,g.y))); return mix(d,texture2D(uDepth,u).r*20.,smoothstep(0.,.02,min(e.x,e.y))); }
  float open(vec2 p){ return .30+.70*smoothstep(-30.,170.,p.y-p.x*.25); }   // the inner bay is sheltered
  float shoal(float d){ return smoothstep(.1,4.5,d); }`;function Uv(i){let t=xn(91),e=new Float32Array(i*i),n=[];for(let x=0;x<46;x++){let M=t()*6.283,m=2+Math.pow(t(),1.5)*26,d=Math.round(Math.cos(M)*m),y=Math.round(Math.sin(M)*m);(d||y)&&n.push([d,y,t()*6.283,1/Math.pow(Math.hypot(d,y),1.15)])}let s=Float32Array.from({length:i},(x,M)=>Math.sin(M/i*6.283185)),r=x=>s[(x%i+i)%i];for(let[x,M,m,d]of n){let y=Math.round(m/6.283*i);for(let b=0;b<i;b++)for(let _=0;_<i;_++)e[b*i+_]+=r(_*x+b*M+y)*d}let a=Array.from({length:150},()=>[t()*i,t()*i]),o=16,l=i/o,c=Array.from({length:o*o},()=>[]);a.forEach(x=>c[(x[1]/l|0)*o+(x[0]/l|0)].push(x));let u=new Uint8Array(i*i*4),f=x=>(x+i)%i,h=0;for(let x of e)h=Math.max(h,Math.abs(x));for(let x=0;x<i;x++)for(let M=0;M<i;M++){let m=(x*i+M)*4,d=(e[x*i+f(M+1)]-e[x*i+f(M-1)])*i/256,y=(e[f(x+1)*i+M]-e[f(x-1)*i+M])*i/256,b=1e9,_=1e9,S=M/l|0,w=x/l|0;for(let I=-2;I<=2;I++)for(let v=-2;v<=2;v++)for(let E of c[(w+I+o)%o*o+(S+v+o)%o]){let A=Math.abs(E[0]-M),R=Math.abs(E[1]-x);A>i/2&&(A=i-A),R>i/2&&(R=i-R);let U=Math.hypot(A,R);U<b?(_=b,b=U):U<_&&(_=U)}u[m]=Math.max(0,Math.min(255,128-d*260)),u[m+1]=Math.max(0,Math.min(255,128-y*260)),u[m+2]=128+e[x*i+M]/h*127,u[m+3]=255*Math.max(0,1-Math.min(1,(Math.min(_,1e3)-b)/(i*.05)))}let p=new Li(u,i,i,mn);return p.wrapS=p.wrapT=kn,p.magFilter=Oe,p.minFilter=ii,p.generateMipmaps=!0,p.anisotropy=4,p.needsUpdate=!0,p}function vd(i,t){let e=gd.sunny.a.slice(),n=Il.map(()=>0),s=Uv(t==="low"?128:256),r=new Li(new Uint8Array(4),1,1);r.needsUpdate=!0;let a={uA:{value:e},uP:{value:n},uTime:{value:0},uFoam:{value:0},uRip:{value:.4},uWind:{value:new Ft(-.7,-.7)},uGlow:{value:0},uSunDir:{value:new N(.5,.7,.4)},uSun:{value:new Lt(1,1,1)},uAmb:{value:new Lt(1,1,1)},uMurk:{value:0},uTop:{value:new Lt},uHor:{value:new Lt},uFogColor:{value:new Lt},uFogDensity:{value:6e-4},uDepth:{value:i.depth},uDepthF:{value:i.depthFar},tN:{value:i.near},tF:{value:i.far},tR:{value:s},tM:{value:r},uMir:{value:0},uRes:{value:new Ft(1,1)}},o=new Ne({uniforms:a,transparent:!0,defines:t==="low"?{LOW:1}:{},vertexShader:`${xd} varying vec3 vP; varying float vC;
      void main(){ vec4 w=modelMatrix*vec4(position,1.); float d=metres(w.xz), s=open(w.xz)*shoal(d)*(1.-smoothstep(300.,800.,length(w.xz-cameraPosition.xz))), y=0., m=.0001;
        for(int i=0;i<4;i++){ float f=dot(K[i],w.xz)-uP[i], c=cos(f); y+=uA[i]*(c+uA[i]*length(K[i])*.5*cos(2.*f)); m+=uA[i]; }
        vC=y/m; w.y+=y*s; vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`${xd}
      uniform float uTime,uFoam,uRip,uGlow,uFogDensity,uMurk,uMir; uniform vec2 uWind,uRes; uniform vec3 uSunDir,uSun,uAmb,uTop,uHor,uFogColor; uniform sampler2D tN,tF,tR,tM;
      varying vec3 vP; varying float vC;
      vec3 bedAt(vec2 p){ vec4 a=${Ll(Ie.near)}, b=${Ll(Ie.far)}; vec2 u=(p-a.xy)/a.zw; vec2 e=min(u,1.-u); float k=smoothstep(0.,.03,min(e.x*2.,e.y));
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
      }`}),l=t==="low"?80:120,c=[0],u=0,f=t==="low"?3.6:2.5;for(;u<2400;)u+=f,c.push(u),u>130&&(f*=1.13);let h=[],p=[];for(let d of c)for(let y=0;y<=l;y++){let b=y/l*Math.PI*2;h.push(Math.cos(b)*d-60,0,Math.sin(b)*d+40)}for(let d=0;d<c.length-1;d++)for(let y=0;y<l;y++){let b=d*(l+1)+y,_=b+l+1;p.push(b,b+1,_,_,b+1,_+1)}let x=new ve;x.setAttribute("position",new ue(h,3)),x.setIndex(p);let M=new Me(x,o);M.frustumCulled=!1,M.matrixAutoUpdate=!1,M.renderOrder=1;let m=(d,y,b)=>{let _=Math.min(1,Math.max(0,(b-d)/(y-d)));return _*_*(3-2*_)};return{mesh:M,U:a,rip:s,step(d,y,b){let _=gd[y],S=b?1:1-Math.exp(-d*.9);for(let w=0;w<6;w++)e[w]+=(_.a[w]-e[w])*S,n[w]=(n[w]+Il[w].w*d)%6283.185307;a.uFoam.value+=(_.foam-a.uFoam.value)*S,a.uRip.value+=(_.rip-a.uRip.value)*S},at(d,y){let b=0;for(let _=0;_<4;_++){let S=Il[_],w=S.kx*d+S.kz*y-n[_];b+=e[_]*Math.cos(w)}return b*(.3+.7*m(-30,170,y-d*.25))*m(.1,4.5,-Be(d,y)*2)}}}function _d(i){let t={uTop:{value:new Lt(4165584)},uHor:{value:new Lt(12377328)},uSunDir:{value:new N(0,1,0)},uSunColor:{value:new Lt(16774364)},uSun:{value:1},uCloud:{value:.3},uDark:{value:0},uLit:{value:new Lt(16777215)},uShade:{value:new Lt(10135736)},uStars:{value:0},uTime:{value:0},uFlash:{value:0},uWind:{value:new Ft(.6,-.4)}},e=new Ne({uniforms:t,side:Qe,depthWrite:!1,depthTest:!0,defines:{OCT:i?3:5},vertexShader:"varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 d; uniform vec3 uTop,uHor,uSunDir,uSunColor,uLit,uShade; uniform float uSun,uCloud,uStars,uTime,uFlash,uDark; uniform vec2 uWind;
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
      }`}),n=new Me(new as(1,24,16),e);return n.frustumCulled=!1,n.renderOrder=-1,n.matrixAutoUpdate=!1,{mesh:n,U:t}}function yd(i=900){let t=new Float32Array(i*6),e=new Float32Array(i*2);for(let a=0;a<i;a++){let o=Math.random(),l=Math.random(),c=Math.random();t.set([o,l,c,o,l,c],a*6),e[a*2+1]=1}let n=new ve;n.setAttribute("position",new Pe(t,3)),n.setAttribute("e",new Pe(e,1));let s={uV:{value:new N(0,-30,-10)},uO:{value:0},uC:{value:new Lt(14412542)},uCam:{value:new N},uOff:{value:new N}},r=new Ir(n,new Ne({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`attribute float e; uniform vec3 uV,uCam,uOff; varying float a;
      void main(){ vec3 b=vec3(70.,42.,70.); vec3 w=mod(position*b+uOff-uCam,b)-b*.5+uCam; w+=uV*e*.032; a=(1.-e)*.8+.2; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`uniform float uO; uniform vec3 uC; varying float a; void main(){ gl_FragColor=vec4(uC,uO*a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}));return r.frustumCulled=!1,r.renderOrder=5,r.visible=!1,{mesh:r,U:s}}var Md=new ve;Md.setAttribute("position",new Pe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var Nv="varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Ph=new Bi(-1,1,1,-1,0,1),Ih=(i,t)=>{let e=new ss,n=new Me(Md,new Ne({uniforms:t,vertexShader:Nv,fragmentShader:i,depthTest:!1,depthWrite:!1}));return n.frustumCulled=!1,e.add(n),{s:e,U:t,m:n}};function bd(i){let t={type:fn,depthBuffer:!1},e=new Je(4,4,{type:fn,samples:4}),n=[0,1,2,3].map(()=>new Je(4,4,t)),s=Ih(`varying vec2 u; uniform sampler2D t; uniform vec2 px; uniform float first; void main(){ vec3 c=texture2D(t,u).rgb*.25; for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,(i&1)==0?-1.:1.); c+=texture2D(t,u+o*px*1.1).rgb*.1875; }
    if(first>.5){ c=min(c,vec3(12.)); float b=max(c.r,max(c.g,c.b)); c*=smoothstep(.95,2.2,b); } gl_FragColor=vec4(c,1.); }`,{t:{value:null},px:{value:new Ft},first:{value:0}}),r=Ih("varying vec2 u; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,(i&1)==0?-1.:1.); c+=texture2D(t,u+o*px).rgb*.25; } gl_FragColor=vec4(c,.7); }",{t:{value:null},px:{value:new Ft}});r.m.material.blending=Ro,r.m.material.blendSrc=$r,r.m.material.blendDst=Co,r.m.material.transparent=!0;let a=Ih(`varying vec2 u; uniform sampler2D t,b; void main(){ vec3 c=texture2D(t,u).rgb+texture2D(b,u).rgb*.20; vec2 q=u-.5; c*=1.-dot(q,q)*.34; gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`,{t:{value:e.texture},b:{value:n[0].texture}});return{size(o,l){e.setSize(o,l),n.forEach((c,u)=>c.setSize(Math.max(2,o>>u+2),Math.max(2,l>>u+2)))},render(o,l){i.setRenderTarget(e),i.render(o,l);let c=i.autoClear,u=e;for(let f=0;f<4;f++)s.U.t.value=u.texture,s.U.px.value.set(1/u.width,1/u.height),s.U.first.value=f?0:1,i.setRenderTarget(n[f]),i.render(s.s,Ph),u=n[f];i.autoClear=!1;for(let f=3;f>0;f--)r.U.t.value=n[f].texture,r.U.px.value.set(1/n[f].width,1/n[f].height),i.setRenderTarget(n[f-1]),i.render(r.s,Ph);i.autoClear=c,i.setRenderTarget(null),i.render(a.s,Ph)}}}function Sd(i){let t=new Je(4,4,{type:fn}),e=new Ye,n=new xe,s=new xe,r=new hn,a=new N(0,1,0),o=new N(0,.02,0),l=new N,c=new N,u=new Lt;return{rt:t,size(f,h){t.setSize(Math.max(2,f>>1),Math.max(2,h>>1))},render(f,h,p){e.position.copy(h.position),e.position.y=-h.position.y,h.getWorldDirection(l),c.copy(h.position).add(l),c.y=-c.y,e.up.set(0,1,0),e.near=h.near,e.far=h.far,e.fov=h.fov,e.aspect=h.aspect,e.lookAt(c),e.updateMatrixWorld(),e.projectionMatrix.copy(h.projectionMatrix),e.matrixWorldInverse.copy(e.matrixWorld).invert(),r.setFromNormalAndCoplanarPoint(a,o).applyMatrix4(e.matrixWorldInverse),n.set(r.normal.x,r.normal.y,r.normal.z,r.constant);let x=e.projectionMatrix.elements;s.set((Math.sign(n.x)+x[8])/x[0],(Math.sign(n.y)+x[9])/x[5],-1,(1+x[10])/x[14]),n.multiplyScalar(2/n.dot(s)),x[2]=n.x,x[6]=n.y,x[10]=n.z+1,x[14]=n.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert();let M=p.map(d=>d.visible);p.forEach(d=>{d.visible=!1}),i.getClearColor(u);let m=i.getClearAlpha();i.setClearColor(0,0),i.setRenderTarget(t),i.clear(),i.render(f,e),i.setRenderTarget(null),i.setClearColor(u,m),p.forEach((d,y)=>{d.visible=M[y]})}}}var ke=.64,Fv=(i,t)=>[-(i-700)/2,-(t-150)/2],wd={konoba:{at:[628,234],h:6.2,awning:[13129021,16050904],shutter:4160099,floors:2,stone:1},bikes:{at:[772,196],h:3.2,awning:[3112872,16050904],shutter:4158353,floors:1},bakery:{at:[821,173],h:6,shutter:10119746,floors:2},boats:{at:[896,150],h:3.1,shutter:3563418,floors:1},workshop:{at:[734,263],h:3.4,shutter:7033152,floors:1,stone:1},apartments:{at:[586,291],h:8.8,shutter:4160099,floors:3,stone:1}},Ed=[16183005,16643814,15785148,16049868,15317138,16314852],Td=[14077114,13352873,14537664],Ad=[13666915,13007445,14260856,12153690,13600096],Rd=[4160099,4158353,9264958,5996362,15262420,7031347],Dd=15327181;var Ln={},Dl=[],ds=-.57,Dn={x:64.5+Math.sin(ds)*6.6-Math.cos(ds)*.6,z:-22+Math.cos(ds)*6.6+Math.sin(ds)*.6,ry:ds},Ov=[[[628,234],{mat:"plain",wall:16180956,floors:2,gable:1,porch:1,hip:!1}],[[640,243],{mat:"stone",wall:13617338,floors:2,dorm:2,vine:1,hip:!1}],[[646,261],{mat:"stone",wall:14208957,floors:3,hip:!0,shutter:15789282}],[[633,251],{mat:"stone",wall:13617338,floors:2,hip:!1}],[[607,264],{mat:"plain",wall:15854560,floors:2,vine:1,roof:11823434,hip:!1}],[[588,249],{mat:"plain",wall:14654086,floors:2,hip:!1,shutter:15789282}],[[707,252],{mat:"plain",wall:16249060,floors:2,twin:1,hip:!1,shutter:15328472}],[[706,241],{open:1}],[[821,173],{mat:"brick",wall:12610128,floors:3,balc:2,hip:!1}],[[808,181],{mat:"stone",wall:14471096,floors:2,porch:1,hip:!1}],[[796,183],{mat:"plain",wall:16052198,floors:2,tent:15235118}],[[761,207],{mat:"plain",wall:16050650,floors:2,hip:!0,balc:1,shutter:3106899}],[[734,263],{mat:"plain",wall:15984328,floors:2,hip:!1}],[[500,182],{mat:"stone",wall:13813424,floors:1,h:4.2,hip:!1}],[[598,209],{front:1,mat:"stone",wall:12563100,floors:1,h:3.6}],[[603,216],{front:1,mat:"stone",wall:12168600,floors:2,h:5.2}],[[597,221],{front:1,mat:"stone",wall:12760738,floors:2,h:6.2}],[[591,226],{front:1,mat:"stone",wall:13154720,floors:2,h:6.6}],[[586,231],{front:1,mat:"stone",wall:13483942,floors:3,h:8}]];function Ud(){let i=xn(21),t=Ie.houses.map((s,r)=>{let[a,o,l,c,u,f,h,p,x,M]=s,m=-u*Math.PI/180;l<c&&([l,c]=[c,l],m+=Math.PI/2);let d=x-a,y=M-o;Math.sin(m)*d+Math.cos(m)*y<0&&(m+=Math.PI);let b=l*c*4,_=b<60,S=_&&p<7,w=_?1:b>170?3:i()<.75?2:3;return{i:r,x:a,z:o,w:l/ke,d:c/ke,ry:m,tx:d,tz:y,y:Math.max(qn,f+.1),drop:(h-f)/ke+3,shore:p,area:b,kiosk:S,floors:w,h:_?2.7:w*2.75+.3,mat:i()<.42?"stone":"plain",wall:0,roof:Ad[i()*Ad.length|0],shutter:Rd[i()*Rd.length|0],hip:!_&&i()<.5,k:i()}});for(let s of t)s.wall=s.mat==="stone"?Td[s.k*3|0]:Ed[s.k*Ed.length|0];let e=s=>{let[r,a]=Fv(...s);return t.reduce((o,l)=>Math.hypot(l.x-r,l.z-a)<Math.hypot(o.x-r,o.z-a)?l:o)},n=e([571,194]);t.splice(t.indexOf(n),1);for(let[s,r]of Ov){let a=e(s);if(Object.assign(a,r,{look:1}),r.open){a.kiosk=!0;continue}a.kiosk=!1,r.floors&&!r.h&&(a.h=r.floors*2.75+.3),r.front&&Math.abs(Math.cos(a.ry)*Math.sin(ds)-Math.sin(a.ry)*Math.cos(ds))<.7&&([a.w,a.d]=[a.d,a.w],a.ry+=Math.PI/2)}for(let s in wd){let r=wd[s],a=e(r.at),o=a.look;Object.assign(a,{id:s,awning:r.awning,kiosk:!1}),o||Object.assign(a,{h:r.h,floors:r.floors,shutter:r.shutter,hip:!1}),r.stone&&!o&&(a.mat="stone",a.wall=Td[2]),a.d=Math.max(a.d,4),a.w=Math.max(a.w,6),Ln[s]=a}return Dl=t,t}var Cd=()=>({stone:new fe,ruin:new fe,plain:new fe,brick:new fe,roof:new fe,quay:new fe,misc:new fe,glow:new fe}),In=4,Nd={stone:2.7,plain:4.5,brick:2.4};function or(i,t,e,n,s,r,a,o,l,c){let u=new te().multiplyMatrices(r,Xe(t,e,n,s)),f=l?.5:.74,h=l?.62:1.12,p=.5+o()*.65,x=!l&&o()<.3,M=c?15986402:Dd;i.misc.box(f+.3,.12,.17,0,-h/2-.12,.05,u,M),i.misc.box(f+.22,.13,.1,0,h/2,.03,u,M);for(let m of[-1,1])i.misc.box(.1,h,.1,m*(f/2+.05),-h/2,.03,u,M,.9);if(x){for(let m of[-1,1])for(let d=0;d<In;d++)i.misc.quad(ct(m*f/4-f/4+.015,-h/2+d*h/In,.06),ct(m*f/4+f/4-.015,-h/2+d*h/In,.06),ct(m*f/4+f/4-.015,-h/2+(d+1)*h/In,.045),ct(m*f/4-f/4+.015,-h/2+(d+1)*h/In,.045),u,a,2,1,.72);return}if(i.glow.quad(ct(-f/2,-h/2,.02),ct(f/2,-h/2,.02),ct(f/2,h/2,.02),ct(-f/2,h/2,.02),u,16777215,2,p,p*.8),!l){i.misc.box(.045,h,.03,0,-h/2,.03,u,16052196),i.misc.box(f,.04,.03,0,h*.12,.03,u,16052196);for(let m of[-1,1]){let d=m*(f/2+.29);for(let y=0;y<In;y++)i.misc.quad(ct(d-.18,-h/2+y*h/In,.09),ct(d+.18,-h/2+y*h/In,.09),ct(d+.18,-h/2+(y+1)*h/In,.07),ct(d-.18,-h/2+(y+1)*h/In,.07),u,a,2,1,.7)}}}function Bv(i,t,e,n,s){let a=t.w/2+.38,o=t.d/2+.38,l=Math.min(2.7,t.d*.27+.25),c=n-.1,u=t.hip?Math.max(.05,a-o*.95):a,f=i.roof,h=3.2,p=.9,x=1.04;f.quad(ct(-a,c,o),ct(a,c,o),ct(u,n+l,0),ct(-u,n+l,0),e,s,h,p,x),f.quad(ct(a,c,-o),ct(-a,c,-o),ct(-u,n+l,0),ct(u,n+l,0),e,s,h,p,x);let M=(m,d)=>{let y=d.clone().sub(m),b=y.length(),_=new te().lookAt(new N,y,ct(0,1,0)).setPosition(m);i.misc.box(.2,.12,b,0,-.03,-b/2,new te().multiplyMatrices(e,_),13208166,.8)};if(t.hip){f.quad(ct(a,c,o),ct(a,c,-o),ct(u,n+l,-.01),ct(u,n+l,.01),e,s,h,p,x),f.quad(ct(-a,c,-o),ct(-a,c,o),ct(-u,n+l,.01),ct(-u,n+l,-.01),e,s,h,p,x);for(let m of[-1,1])for(let d of[-1,1])M(ct(m*a,c,d*o),ct(m*u,n+l,0))}else for(let m of[1,-1])t.B.tri(ct(m*t.w/2,n,m*t.d/2),ct(m*t.w/2,n,-m*t.d/2),ct(m*t.w/2,n+l*.94,0),e,t.wall,Nd[t.mat],.98);u>.1&&M(ct(-u,n+l,0),ct(u,n+l,0));for(let m of[-1,1])i.misc.box(2*a,.13,.1,0,c-.13,m*(o-.05),e,11102282);if(!t.hip)for(let m of[-1,1])for(let d of[-1,1])M(ct(m*(a-.08),c,d*o),ct(m*(a-.08),n+l,0));return l}function Lh(i,t,e,n,s,r,a,o,l,c,u,f,h,p){let x=a*.32,M=.16;t.box(a,o,l,n,s,r-l/2,e,c,.9,f),t.tri(ct(n-a/2,s+o,r),ct(n+a/2,s+o,r),ct(n,s+o+x,r),e,c,f);for(let m of[-1,1]){let d=ct(n+m*(a/2+M),s+o-M*.64,r+M),y=ct(n+m*(a/2+M),s+o-M*.64,r-l),b=ct(n,s+o+x,r+M),_=ct(n,s+o+x,r-l);m>0?i.roof.quad(d,y,_,b,e,u,3.2,.92,1.03):i.roof.quad(y,d,b,_,e,u,3.2,.92,1.03)}p&&or(i,n,s+o*.52,r,0,e,7031347,h,!0)}function Pd(i,t,e){let n=Xe(t.x,t.y,t.z,t.ry,t.scale||ke),{w:s,h:r,d:a}=t,o=t.floors,l=r/o,c=t.B=i[t.mat]||i.plain,u=Nd[t.mat],f=a/2;if(t.open){i.roof.quad(ct(-s/2,2.3,f+.4),ct(s/2,2.3,f+.4),ct(s/2,3.2,-a/2),ct(-s/2,3.2,-a/2),n,t.roof,3.2);for(let b=0;b<=5;b++)i.stone.box(.32,2.35,.32,(b/5-.5)*(s-.4),0,f,n,15129800,.8);i.stone.box(s,.75,.2,0,0,f,n,15129800,.8);return}if(c.box(s,r,a,0,0,0,n,t.wall,.8,u),i.stone.box(s+.16,t.drop||3,a+.16,0,-(t.drop||3)+.12,0,n,12892320,.7,2.7),t.kiosk){i.roof.quad(ct(-s/2-.4,r,f+.5),ct(s/2+.4,r,f+.5),ct(s/2+.4,r+.7,-a/2-.3),ct(-s/2-.4,r+.7,-a/2-.3),n,t.roof,3.2);return}if(t.mat==="stone")for(let b of[-1,1])for(let _ of[-1,1])for(let S=0;In>1&&S<r/.55-.5;S++)i.misc.box(S%2?.34:.5,.5,S%2?.5:.34,b*(s/2-(S%2?.13:.21)),S*.55,_*(a/2-(S%2?.21:.13)),n,S%3?14866628:14076595,.9);if(t.mat==="brick"){for(let b=0;b<=o;b++)i.misc.box(s+.08,.28,a+.08,0,b*l-.1,0,n,11775652);for(let b of[-1,0,1])for(let _ of[-1,1])i.misc.box(.3,r,.12,b*(s/2-.12),0,_*(a/2+.02),n,11775652)}let h=Bv(i,t,n,r,t.roof),p=Math.max(1,Math.round(s/2.3)),x=t.mat!=="stone",M=p>>1;for(let b=0;b<o;b++)for(let _=0;_<p;_++){let S=(_-(p-1)/2)*(s/p),w=b*l+l*.55;b===0&&_===M?(i.misc.box(1.2,2.05,.12,S,0,f+.02,n,Dd),i.misc.box(.92,1.88,.16,S,0,f+.04,n,t.shutter,.7),i.misc.box(1.5,.16,.5,S,0,f+.25,n,14208180)):or(i,S,w,f,0,n,t.shutter,e,!1,x),e()<.8&&or(i,S,w,-f,Math.PI,n,t.shutter,e,!1,x)}let m=a>5?2:1;for(let b of[-1,1])for(let _=0;_<o;_++)for(let S=0;S<m;S++)or(i,b*s/2,_*l+l*.58,(S-(m-1)/2)*a*.5,b*Math.PI/2,n,t.shutter,e,!t.k||t.k<.6,x);c.box(.6,1.1,.6,s*.24,r+h*.5,-a*.12,n,t.wall,.9,u),i.misc.box(.8,.1,.8,s*.24,r+h*.5+1.1,-a*.12,n,12088666);for(let b of[-1,1])i.misc.box(.12,.24,.6,s*.24+b*.24,r+h*.5+1.2,-a*.12,n,12088666);if(t.dorm)for(let b=0;b<t.dorm;b++)Lh(i,c,n,(b-(t.dorm-1)/2)*s*.28+s*.06,r+h*.24,f*.72,1.05,.85,1.7,t.wall,t.roof,u,e,!0);if(t.gable&&(Lh(i,c,n,0,r-.2,f+.06,s*.34,1.05,f,t.wall,t.roof,u,e,!1),i.glow.quad(ct(-s*.13,r-1,f+.09),ct(s*.13,r-1,f+.09),ct(s*.13,r+.35,f+.09),ct(-s*.13,r+.35,f+.09),n,16777215,2,.6,.5)),t.twin)for(let b of[-1,1])Lh(i,c,n,b*s*.36,0,f+1.5,s*.25,r-.3,1.6+f,t.wall,t.roof,u,e,!1),or(i,b*s*.36-.6,l*1.5,f+1.5,0,n,t.shutter,e,!0,1),or(i,b*s*.36+.6,l*1.5,f+1.5,0,n,t.shutter,e,!0,1);let d=(b,_,S)=>{i.misc.box(_,.06,.07,0,b+.88,S,n,15328472);for(let w=0;w<=_/.34;w++)i.misc.box(.05,.88,.05,-_/2+w*.34,b,S,n,15328472)},y=t.balc||(!t.id&&!t.look&&o>1&&t.k>.5?1:0);for(let b=1;b<=y&&b<o;b++){let _=s*(y>1||t.k>.75?.94:.52),S=l*(o-b);if(i.misc.box(_,.16,1.2,0,S-.08,f+.6,n,14274751,.8),d(S+.08,_,f+1.15),e()<.6)for(let w=0;w<5;w++)e()<.6&&i.misc.box(.5,.75,.03,-_*.38+w*_*.18,S+.24,f+1.2,n,[16053488,7316424,14840411,15777888][e()*4|0])}if((t.porch||!t.id&&!t.look&&t.area>90&&t.k<.28)&&(i.roof.quad(ct(-s*.5,2.25,f+2.3+.3),ct(s*.5,2.25,f+2.3+.3),ct(s*.5,2.95,f),ct(-s*.5,2.95,f),n,t.roof,3.2,.9,1.02),i.misc.box(s,.14,.12,0,2.1,f+2.3+.2,n,11102282),t.id!=="konoba"))for(let _=0;_<=4;_++)i.stone.box(.26,2.2,.26,(_/4-.5)*(s-.5),0,f+2.3,n,15129800,.8);if(t.vine){for(let b=0;b<=4;b++)i.misc.box(.1,2.35,.1,(b/4-.5)*s*.9,0,f+2.2,n,7162931),i.misc.box(.08,.1,2.4,(b/4-.5)*s*.9,2.35,f+1.15,n,7162931);for(let b=0;b<9;b++)i.misc.add(new Tn(.62+e()*.3,1),new te().multiplyMatrices(n,Xe((e()-.5)*s*.9,2.5,f+.5+e()*1.7).scale(ct(1.3,.42,1))),e()<.5?6258490:8231754,(_,S)=>.7+S*.3)}if(t.tent&&(i.misc.quad(ct(-s*.46,2.1,f+1.5),ct(s*.46,2.1,f+1.5),ct(s*.46,2.7,f),ct(-s*.46,2.7,f),n,t.tent),i.misc.box(s*.92,.3,.05,0,1.85,f+1.5,n,t.tent)),x&&e()<.6&&i.misc.box(.62,.45,.24,s*.36,l*(o-1)+.35,f+.14,n,15527660,.85),e()<.7)for(let b of[-1,1]){let _=b*(s/2-.55);i.misc.add(new yn(.24,.17,.4,7).translate(0,.2,0),new te().multiplyMatrices(n,Xe(_,0,f+.6)),12083774),i.misc.add(new Tn(.4,1).translate(0,.72,0),new te().multiplyMatrices(n,Xe(_,0,f+.6)),e()<.5?13130374:6785087,(S,w)=>.62+w*.4)}}function Id(i,t,e,n,s,r,a,o,l){let c=i.u.length;i.quad(t,e,n,s,r,a,l,.7,1);let u=t.distanceTo(e);[[0,t.y],[u,e.y],[u,n.y],[0,t.y],[u,n.y],[0,s.y]].forEach(([f,h],p)=>{i.u[c+p*2]=(o+f)/l,i.u[c+p*2+1]=h/l})}function fs(i,t,e,n,s,r,a,o=12827304,l=1){let c=xn(r),u=0,f=[0];for(let y=1;y<t.length;y++)f.push(u+=Math.hypot(t[y][0]-t[y-1][0],t[y][1]-t[y-1][1]));let h=Math.ceil(u/.3),p=[],x=2.9,M=0;for(let y=0;y<=h;y++)M=M*.78+((c()-.5)*.36-(c()<.04?.5:0))*l,p.push(Math.max(.3,e(y/h)+M));let m=y=>{let b=t[Math.max(0,y-1)],_=t[Math.min(t.length-1,y+1)],S=Math.hypot(_[0]-b[0],_[1]-b[1])||1;return[-(_[1]-b[1])/S,(_[0]-b[0])/S]},d=y=>{let b=1;for(;b<f.length-1&&f[b]<y;)b++;let _=(y-f[b-1])/(f[b]-f[b-1]||1),S=t[b-1],w=t[b],I=m(b-1),v=m(b),E=I[0]+(v[0]-I[0])*_,A=I[1]+(v[1]-I[1])*_,R=Math.hypot(E,A)||1;return[S[0]+(w[0]-S[0])*_,S[1]+(w[1]-S[1])*_,E/R,A/R]};for(let y=0;y<h;y++){let b=d(y/h*u),_=d((y+1)/h*u),S=a&&a((y+.5)/h),w=(E,A,R)=>ct(E[0]+E[2]*A*n/2,R,E[1]+E[3]*A*n/2),I=y/h*u,v=(E,A,R,U)=>{Id(i.ruin,w(b,1,E),w(_,1,E),w(_,1,R),w(b,1,A),s,o,I,x),Id(i.ruin,w(_,-1,E),w(b,-1,E),w(b,-1,A),w(_,-1,R),s,o,u-I-u/h,x),i.ruin.quad(w(b,1,A),w(_,1,R),w(_,-1,R),w(b,-1,A),s,14209214,x),E>0&&i.ruin.quad(w(b,-1,E),w(_,-1,E),w(_,1,E),w(b,1,E),s,9274484,x),(U||y===0)&&i.ruin.quad(w(b,-1,E),w(b,1,E),w(b,1,A),w(b,-1,A),s,11774357,x),(U||y===h-1)&&i.ruin.quad(w(_,1,E),w(_,-1,E),w(_,-1,R),w(_,1,R),s,11774357,x)};S?(S[0]>-1&&v(-2,S[0],S[0]),p[y]>S[1]+.2&&v(S[1],p[y],p[y+1],!0)):v(-2,p[y],p[y+1],a&&(a((y-.5)/h)||a((y+1.5)/h)))}}var ar=(i,t,e,n)=>s=>{let r=Math.abs(s-i)/t;return r<1?[e,n-(1-Math.sqrt(1-r*r))*Math.min(1.1,n-e)]:null},Ld=(...i)=>t=>{for(let e of i){let n=e(t);if(n)return n}return null};function kv(i){let t=Math.max(qn,Be(Dn.x,Dn.z))-.1,e=Xe(Dn.x,t,Dn.z,Dn.ry,.92),n=(o,l,c,u,f,h)=>Array.from({length:h+1},(p,x)=>{let M=u+(f-u)*x/h;return[o+Math.cos(M)*c,l+Math.sin(M)*c]}),s=Math.PI,r=(o,l,c)=>{let u=Math.min(1,Math.max(0,(c-o)/(l-o)));return u*u*(3-2*u)};fs(i,[[-5.6,-.2],[-5.9,2.2],[-4.3,3.3],[-3.9,4.6],[-1.6,5.5],[1.4,5.8],[4.2,5.2],[6.3,3.4],[6.9,1]],o=>{let l=8.3-Math.abs(o-.36)*7,c=8.2-Math.abs(o-.76)*9,u=r(.4,.5,o)*(1-r(.6,.7,o));return Math.max(1.3,(o<.55?l:c)*(1-u)+1.5*u)},.95,e,51,null,10721928),fs(i,n(.9,-4.4,6.3,s*1.03,s*1.97,22),o=>10.6-r(.86,1,o)*3.2,.95,e,80,null,9800828,.45),fs(i,[[-9.2,-4.6],[-5.4,-4.6]],()=>10.1,.95,e,81,ar(.62,.17,1.8,7.6),9866621,.45),fs(i,[[-9.2,-4.6],[-9.4,-8.6]],o=>10-o*2,.9,e,82,null,9866621,.6),fs(i,[[-5.2,-9.4],[-2.2,-14.5],[1,-19.8]],o=>10.8+o*2.2-r(.93,1,o)*2,.85,e,83,ar(.72,.035,5.2,7.6),11247755,.5),fs(i,[[-6,2.6],[-11.4,2.2]],o=>4-o*.7+Math.sin(o*8)*.3,.7,e,90,Ld(ar(.2,.09,0,2.4),ar(.47,.1,0,2.3)),11116170),fs(i,[[-14,2.2],[-20.4,1.6],[-20.8,-1.6]],o=>4-o*.6+Math.sin(o*11)*.25,.7,e,91,Ld(ar(.3,.06,0,2.2),ar(.88,.05,1.5,2.7)),11313806);let a=xn(5);for(let o=0;o<26;o++){let l=(a()-.5)*12,c=-7+a()*11;i.ruin.box(.3+a()*.6,.2+a()*.35,.3+a()*.5,l,-.05,c,new te().multiplyMatrices(e,Xe(0,0,0,0)),12169116,.8,2.9)}}function Fd(i,t){In=t.mat.stone_n?4:1;let e=xn(9),n=Cd();Dl.forEach(A=>Pd(n,A,e)),kv(n);let s=Ie.wall;for(let A=0;A<s.length-2;A+=2){let R=ct(s[A],-2.4,s[A+1]),U=ct(s[A+2],-2.4,s[A+3]),k=U.clone().setY(qn),L=R.clone().setY(qn);Be((R.x+U.x)/2,(R.z+U.z)/2)>.62||(n.quay.quad(R,U,k,L,zt,14208180,1.8,.5,1),n.quay.quad(U,R,L,k,zt,14208180,1.8,.5,1))}let r=Ie.coast,a=A=>{let R=r[Math.max(0,A-1)],U=r[Math.min(r.length-1,A+1)],k=Math.hypot(U[0]-R[0],U[1]-R[1])||1,L=-(U[1]-R[1])/k,z=(U[0]-R[0])/k;return Be(r[A][0]+L*5,r[A][1]+z*5)>Be(r[A][0]-L*5,r[A][1]-z*5)&&(L=-L,z=-z),[L,z]},o=[13666915,13481610,13666915,15776060,14206880],l=-9,c=[];for(let A=6;A<r.length-4;A++){let[R,U]=r[A];if(A-l<5||e()<.45)continue;let[k,L]=a(A),z=R-k*2.6,Y=U-L*2.6;if(Be(z,Y)>.6||Math.hypot(z-5,Y+33)<11||Math.hypot(z-Dn.x,Y-Dn.z)<14||Dl.some(bt=>Math.hypot(bt.x-z,bt.z-Y)<Math.max(bt.w,bt.d)*ke*.62+2.2)||["konoba","bikes","boats"].some(bt=>Math.hypot(Ln[bt].x-z,Ln[bt].z-Y)<11))continue;l=A;let J=Math.atan2(k,L),rt=Xe(z,qn,Y,J),$=5+e()*3.5,nt=o[e()*5|0],st=nt===13666915?n.roof:n.misc;c.push([z,Y]),st.quad(ct(-$/2,1.35,1.9),ct($/2,1.35,1.9),ct($/2,1.85,-1.7),ct(-$/2,1.85,-1.7),rt,nt,2),n.misc.quad(ct($/2,1.34,1.9),ct(-$/2,1.34,1.9),ct(-$/2,1.84,-1.7),ct($/2,1.84,-1.7),rt,9402972);for(let bt of[-1,0,1])for(let C of[-1,1])n.misc.box(.1,C>0?1.36:1.8,.1,bt*($/2-.2),0,C*1.6,rt,8018492);for(let bt=0;bt<6;bt++)n.misc.box(.55,.4,.55,-$/2+.8+bt%3*($-1.6)/2,0,bt>2?.8:-.7,rt,bt%2?16183264:12159582)}let u=[16053490,16053490,3159612,9410204,3104655,11680300,14926394],f=Ie.street;for(let A=4;A<f.length-3;A+=1){if(e()<.62)continue;let R=f[A],U=f[A+1],k=Math.atan2(U[0]-R[0],U[1]-R[1]),L=R[0]+Math.cos(k)*1.75,z=R[1]-Math.sin(k)*1.75,Y=e()<.2;if(Dl.some($=>Math.hypot($.x-L,$.z-z)<Math.min($.w,$.d)*ke*.5+1.4))continue;let J=Xe(L,Pl(L,z),z,k),rt=Y?16053490:u[e()*u.length|0];n.misc.box(.86,Y?.78:.36,Y?2.3:2,0,.14,0,J,rt,.75),Y?n.misc.box(.88,.26,.5,0,.6,.75,J,2239024):n.misc.box(.74,.27,1.05,0,.5,-.1,J,2239024)}for(let A=0;A<16;A++){let R=10+(e()*(r.length-20)|0),[U,k]=a(R),L=r[R][0]-U*1.5,z=r[R][1]-k*1.5;if(!(Be(L,z)>.6||c.some(Y=>Math.hypot(Y[0]-L,Y[1]-z)<5)||Math.hypot(L-Dn.x,z-Dn.z)<13))for(let Y=0;Y<3;Y++){let J=Xe(L+k*Y*.62,qn+.12,z-U*Y*.62,Math.atan2(U,k)+.2);n.misc.add(new as(1,7,5).scale(.2,.12,1.05),J,[15250730,14172975,15235626,3903416][e()*4|0],(rt,$)=>.75+$*2)}}let h=[],p=new fe,x=(A,R,U,k=!0)=>{k&&(n.misc.box(.08,1.9,.08,A,R,U,zt,3488061),n.glow.box(.17,.26,.17,A,R+1.92,U,zt,16777215,1.3),p.quad(ct(A-3.4,R+.07,U+3.4),ct(A+3.4,R+.07,U+3.4),ct(A+3.4,R+.07,U-3.4),ct(A-3.4,R+.07,U-3.4),zt,16777215,6.8)),h.push(A,R+(k?2.05:0),U)};for(let A=5;A<r.length-3;A+=5){let[R,U]=a(A),k=r[A][0]-R*.7,L=r[A][1]-U*.7;Be(k,L)<.6&&x(k,qn,L)}let M={glow:md()},m=A=>{let R=new Vn({vertexColors:!0});return A&&(R.map=t.mat[A],R.color.setScalar(1.55),t.mat[A+"_n"]&&(R.normalMap=t.mat[A+"_n"],R.normalScale.set(1.1,1.1))),R},d={misc:m(),glow:new Ii({vertexColors:!0,color:3359309}),halo:new $s({map:M.glow,color:16757611,size:3,transparent:!0,opacity:0,depthWrite:!1,blending:Js}),disc:new Ii({map:M.glow,color:16754002,transparent:!0,opacity:0,depthWrite:!1,blending:Js,fog:!1})},y={stone:m("stone"),ruin:m("ruin"),plain:m("plaster"),brick:m("brick"),roof:m("roof"),quay:m("quay")},b={};for(let A of["konoba","bikes","workshop"]){let R=Ln[A],U=new jn;U.position.set(R.x,R.y,R.z),U.rotation.y=R.ry,U.scale.setScalar(ke),i.add(U);let k=b[A]={group:U};if(R.awning){let L=new fe,z=9,Y=R.w*.94;for(let J=0;J<z;J++){let rt=(J-(z-1)/2)*(Y/z);L.box(Y/z,.07,1.75,rt,0,.87,zt,R.awning[J%2]),L.box(Y/z,.26,.05,rt,-.2,1.73,zt,R.awning[J%2])}k.awning=L.mesh(d.misc),k.awning.matrixAutoUpdate=!0,k.awning.position.set(0,2.5,R.d/2+.04),k.awning.rotation.x=.26,U.add(k.awning)}{let L=Cd();Pd(L,{x:A==="workshop"?-R.w/2-1.6:R.w/2-1.5,y:A==="workshop"?0:R.h+.15,z:0,ry:0,scale:1,w:2.8,h:2.3,d:2.8,drop:A==="workshop"?3:.6,floors:1,mat:R.mat==="brick"?"plain":R.mat,wall:R.wall,look:1,area:50,hip:!1,roof:R.roof,shutter:R.shutter,id:1,k:.3},e),k.annex=new jn;for(let z of["stone","plain","roof"])L[z].p.length&&k.annex.add(L[z].mesh(y[z]));k.annex.add(L.misc.mesh(d.misc),L.glow.mesh(d.glow,!1,!1)),k.annex.visible=!1,U.add(k.annex)}{let L=new fe,z=R.d/2+.4,Y=Math.min(2.6,R.d*.27+.25),J=(rt,$)=>ct(rt,R.h+Y*$+.05,z*(1-$));L.quad(J(-1.7,.2),J(.5,.12),J(.7,.82),J(-1.5,.9),zt,4161456),L.quad(J(1,.3),J(2,.26),J(1.95,.7),J(1.05,.74),zt,4008994),k.tarp=L.mesh(d.misc),k.tarp.visible=!1,U.add(k.tarp)}}let _=Ln.konoba,S=Xe(_.x,_.y,_.z,_.ry,ke);for(let A=0;A<14;A++){let R=A/13,U=ct((R-.5)*8,2.9-Math.sin(R*Math.PI*2)**2*.35,_.d/2+3.4).applyMatrix4(S);x(U.x,U.y,U.z,!1)}{let A=new fe;for(let R of[-4,0,4])A.box(.08,2.95,.08,R,0,_.d/2+3.4,zt,7162931);b.konoba.poles=A.mesh(d.misc),b.konoba.group.add(b.konoba.poles)}for(let A in y)n[A].p.length&&i.add(n[A].mesh(y[A]));i.add(n.misc.mesh(d.misc),n.glow.mesh(d.glow,!1,!1));let w=p.mesh(d.disc,!1,!1);w.renderOrder=2,i.add(w);let I=new ve;I.setAttribute("position",new ue(h,3));let v=new Lr(I,d.halo);v.renderOrder=4,v.matrixAutoUpdate=!1,i.add(v);let E=Object.entries(Ln).map(([A,R])=>{let U=new Me(new Ui((R.w+1)*ke,(R.h+2.4)*ke,(R.d+3)*ke));return U.position.set(R.x,R.y+(R.h/2+1)*ke,R.z),U.rotation.y=R.ry,U.updateMatrixWorld(),U.userData.id=A,U});return{mats:d,parts:b,hit:E,tex:M,sea:a,overlays:[w,v]}}var ua={uSwayT:{value:0},uSway:{value:.03},uDir:{value:new Ft(0,-1)}};function Od(i){let t=new Vn({vertexColors:!0});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,ua),e.vertexShader=`varying vec3 vO; uniform float uSwayT,uSway; uniform vec2 uDir;
`+e.vertexShader.replace("#include <project_vertex>",`
      vec4 mvPosition=instanceMatrix*vec4(transformed,1.); vO=mvPosition.xyz; float ph=instanceMatrix[3].x*.31+instanceMatrix[3].z*.43;
      float hh=max(0.,transformed.y); float g=.6+.55*sin(uSwayT*1.7+ph)+.2*sin(uSwayT*4.3+ph*2.+transformed.x*2.);
      mvPosition.xz+=uDir*uSway*g*hh*hh*${i.toFixed(3)}; mvPosition=modelViewMatrix*mvPosition; gl_Position=projectionMatrix*mvPosition;`),e.fragmentShader=`varying vec3 vO; float w1,w2; float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
      float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float dl=length(vViewPosition0()); w1=1.-smoothstep(140.,330.,dl); w2=1.-smoothstep(55.,130.,dl);
      float c=1.; if(w1>0.) c*=mix(1.,.38+1.24*n3(vO*vec3(1.9,2.6,1.9)),w1); if(w2>0.) c*=mix(1.,.5+1.*n3(vO*6.5),w2)*mix(1.,.6+.8*n3(vO*19.),w2*w2); diffuseColor.rgb*=c;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      if(w2>0.){ vec3 q=vO*4.2; vec3 j=vec3(n3(q),n3(q+17.3),n3(q+41.7))-.5; float rim=abs(dot(normal,normalize(vViewPosition))); if(rim<.36&&n3(vO*13.)*.75+rim<.52*w2) discard; normal=normalize(normal+j*1.5*w2); }`).replace(/vViewPosition0\(\)/g,"vO-cameraPosition")},t}function lr(i,t,e,n,s,r,a,o,l,c){let u=new Tn(1,c),f=u.attributes.position,h={};for(let b=0;b<f.count;b++){let _=[f.getX(b),f.getY(b),f.getZ(b)].map(w=>w.toFixed(2)).join(),S=h[_]=h[_]||.74+a()*.46;f.setXYZ(b,f.getX(b)*S,f.getY(b)*S,f.getZ(b)*S)}let p=new Lt(o),x=new Lt(l),M=Xe(t,e,n).scale(ct(s,r,s)),m=i.c.length,d=i.u.length,y=i.p.length;i.add(u,M,16777215);for(let b=0;b<f.count;b++){let _=Math.min(1,Math.max(0,f.getY(b)*.6+.42)),S=p.clone().lerp(x,_);i.c[m+b*3]=S.r,i.c[m+b*3+1]=S.g,i.c[m+b*3+2]=S.b,i.u[d+b*2]=(i.p[y+b*3]+i.p[y+b*3+1]*.7)*.3,i.u[d+b*2+1]=(i.p[y+b*3+2]+i.p[y+b*3+1]*.5)*.3}}function Bd(i,t){let e=xn(42),n={p:[new fe,new fe],m:[new fe,new fe]},s=4018736,r=9674844,a=3622956,o=7373388,l=(_,S,w)=>{_.add(new yn(.035,.075,1.5,6,1,!0).translate(0,.62,0),zt,7296064);for(let I=0;I<4;I++){let v=I*1.57+.4;_.add(new yn(.014,.032,.75,4,1,!0).translate(0,.37,0).rotateZ(.85).rotateY(v),new te().makeTranslation(0,1.05,0),7296064)}for(let I=0;I<S;I++){let v=I*2.4,E=.78*Math.sqrt((I+.4)/S),A=w*(1.12-E*.35)*(.85+e()*.3);lr(_,Math.cos(v)*E,1.95-E*E*.75+(e()-.5)*.12,Math.sin(v)*E,A,A*.66,e,s,r,1)}};l(n.p[0],7,.5);let c=new fe;l(c,19,.34),lr(n.p[1],0,1.62,0,1.06,.72,e,s,r,0),lr(n.p[1],.3,1.95,.05,.6,.46,e,s,r,0),lr(n.m[0],0,.42,0,1,.82,e,a,o,1),lr(n.m[0],.45,.62,-.3,.55,.5,e,a,o,0),lr(n.m[1],0,.42,0,1.1,.92,e,a,o,0);let u={p:n.p.map(_=>_.geo()),m:n.m.map(_=>_.geo()),b:[c.geo(),n.p[1].geo()]},f={p:Od(.05),m:Od(.03)};f.b=f.p;let h=new Map,p=96,x=Xi.length/4*t|0;for(let _=0;_<x;_++){let S=_*4,w=Xi[S]/20-1e3,I=Xi[S+1]/20-1e3,v=Math.floor(w/p)+","+Math.floor(I/p);h.has(v)||h.set(v,{p:[],m:[],b:[]}),h.get(v)[Xi[S+3]>=1e3?"p":"m"].push([w,I,Xi[S+2]/200,Xi[S+3]%1e3/999])}for(let[_,S,w]of[[641,214,2.7],[633,209,2.4],[648,221,2.5],[624,203,2.2],[656,227,2],[549,178,2.7],[544,169,2.3],[557,184,1.9],[688,262,1.8],[779,206,1.7]]){let I=-(_-700)/2,v=-(S-150)/2,E=Math.floor(I/p)+","+Math.floor(v/p);h.has(E)||h.set(E,{p:[],m:[],b:[]}),h.get(E).b.push([I,v,w,_%10/10])}let M=new te,m=new un,d=ct(0,1,0),y=new Lt,b=[];for(let _ of h.values())for(let S of["p","m","b"]){let w=_[S];if(!w.length)continue;let I=new wn,v=new rs(u[S][0],f[S],w.length);w.forEach(([E,A,R,U],k)=>{let L=Be(E,A)-.15;M.compose(ct(E,L,A),m.setFromAxisAngle(d,U*40),ct(R*1.12,R*(.95+U*.4),R*1.12)),v.setMatrixAt(k,M),y.setRGB(.92+U*.34,.95+U*.26,.88+U*.2),v.setColorAt(k,y),I.expandByPoint(ct(E-3,L-1,A-3)),I.expandByPoint(ct(E+3,L+6,A+3))}),v.boundingSphere=I.getBoundingSphere(new En),v.castShadow=!0,v.matrixAutoUpdate=!1,i.add(v),b.push({im:v,lod:u[S],kind:S,s:v.boundingSphere})}return{update(_){for(let S of b){let w=_.position.distanceTo(S.s.center)-S.s.radius,I=w>(S.kind==="b"?130:48)?1:0;S.im.geometry!==S.lod[I]&&(S.im.geometry=S.lod[I]),S.im.castShadow=S.kind!=="m"?w<260:w<60}}}}var kd=(i,t)=>[-(i-700)/2,-(t-150)/2],$i=Ie.street,Nl=[0];for(let i=1;i<$i.length;i++)Nl.push(Nl[i-1]+Math.hypot($i[i][0]-$i[i-1][0],$i[i][1]-$i[i-1][1]));var zd=Nl[Nl.length-1],qi={x:0,z:0,tx:0,tz:0};function Dh(i,t){let e=Math.max(0,Math.min(.9999,i))*($i.length-1),n=e|0,s=e-n,r=$i[n],a=$i[n+1],o=Math.hypot(a[0]-r[0],a[1]-r[1])||1;qi.tx=(a[0]-r[0])/o,qi.tz=(a[1]-r[1])/o;let l=qi.tx>0?-1:1;return qi.x=r[0]+(a[0]-r[0])*s+qi.tz*t*l,qi.z=r[1]+(a[1]-r[1])*s-qi.tx*t*l,qi}var Vd=[14840411,15921126,3899041,15774796,5940620,14248586,5070735,16777215,10208472].map(i=>new Lt(i)),Hd=[13212530,15255968,12093023,15785906,14265219].map(i=>new Lt(i)),Ul=170,Uh=32,ai=.66;function fa(i,t,e,n,s,r,a=zt){let l=u=>e/2*(u<0?1-.16*u*u:1-Math.pow(u,2.3)),c=(u,f,h)=>{let p=-1+2*u/9;return h?ct(f*l(p),n*(1+.28*Math.max(0,p)**2),p*t/2):ct(f*l(p)*.55,-n*.45,p*t*.43)};for(let u=0;u<9;u++){i.quad(c(u+1,1,0),c(u,1,0),c(u,1,1),c(u+1,1,1),a,s,2,.7,1),i.quad(c(u,-1,0),c(u+1,-1,0),c(u+1,-1,1),c(u,-1,1),a,s,2,.7,1);let f=ct(0,-n*.14,0);i.quad(c(u,-1,1).add(f),c(u,1,1).add(f),c(u+1,1,1).add(f),c(u+1,-1,1).add(f),a,r),i.quad(c(u,1,1),c(u,1,1).multiply(ct(.88,1,1)),c(u+1,1,1).multiply(ct(.88,1,1)),c(u+1,1,1),a,16777215),i.quad(c(u,-1,1).multiply(ct(.88,1,1)),c(u,-1,1),c(u+1,-1,1),c(u+1,-1,1).multiply(ct(.88,1,1)),a,16777215)}i.quad(c(0,1,0),c(0,-1,0),c(0,-1,1),c(0,1,1),a,s,2,.7,1)}function Gd(i,t,e,n){var Qt;let s=xn(314),r=(it,ut,vt=!0)=>{let wt=new rs(it.geo(),t,ut);return wt.castShadow=vt,wt.frustumCulled=!1,wt.matrixAutoUpdate=!1,wt.count=0,wt.instanceColor=new mi(new Float32Array(ut*3).fill(1),3),wt.instanceMatrix.setUsage(ia),i.add(wt),wt},a=(it,ut,vt,wt,Dt,O,kt=1,Pt=kt)=>{let P=it.instanceMatrix.array,g=ut*16,D=Math.cos(O),B=Math.sin(O);P[g]=D*kt,P[g+1]=0,P[g+2]=-B*kt,P[g+3]=0,P[g+4]=0,P[g+5]=Pt,P[g+6]=0,P[g+7]=0,P[g+8]=B*kt,P[g+9]=0,P[g+10]=D*kt,P[g+11]=0,P[g+12]=vt,P[g+13]=wt,P[g+14]=Dt,P[g+15]=1},o=new fe;o.add(new yn(.13,.17,.52,6).translate(0,.42,0),zt,9076856),o.add(new yn(.15,.21,.5,6).translate(0,.86,0),zt,16777215);let l=new fe;l.add(new Tn(.16,1).translate(0,1.27,0),zt,16777215),l.add(new yn(.1,.22,.08,7).translate(0,1.38,0),zt,16773320);let c=r(o,Ul),u=r(l,Ul,!1),f=[];for(let it=0;it<Ul;it++)f.push({o:.03+Math.pow(s(),.8)*.94,R:1.1+s()*1.5,v:(.42+s()*.4)/zd*(s()<.5?-1:1),ph:s()*9,s:.92+s()*.2,stop:0}),c.setColorAt(it,Vd[s()*Vd.length|0]),u.setColorAt(it,Hd[s()*Hd.length|0]);let h=new fe,p=new Br(.25,.035,5,12).rotateY(Math.PI/2);h.add(p,Xe(0,.28,-.38),3159098),h.add(p,Xe(0,.28,.38),3159098),h.box(.05,.06,.62,0,.5,0,zt,16777215),h.box(.05,.42,.05,0,.3,-.12,zt,16777215),h.box(.05,.42,.05,0,.42,.34,zt,16777215),h.box(.42,.05,.05,0,.82,.34,zt,3159098),h.box(.14,.05,.24,0,.72,-.14,zt,3159098);let x=r(h,Uh),M=[3112872,14840411,15774796,5940620].map(it=>new Lt(it));for(let it=0;it<Uh;it++)x.setColorAt(it,M[it%4]);let m=new fe;m.add(new yn(.46,.46,.06,10).translate(0,.68,0),zt,16447212),m.box(.08,.68,.08,0,0,0,zt,5982778);for(let it of[-1,1])m.box(.34,.06,.34,it*.72,.4,0,zt,11107671),m.box(.06,.5,.34,it*.88,.4,0,zt,11107671),m.box(.28,.4,.28,it*.72,0,0,zt,9134659);let d=new fe;d.box(.06,2.1,.06,0,0,0,zt,9134659);for(let ut=0;ut<8;ut++){let vt=ut/8*6.283,wt=(ut+1)/8*6.283,Dt=ut%2?16777215:15915460;d.tri(ct(Math.cos(wt)*1.12,1.9,Math.sin(wt)*1.12),ct(Math.cos(vt)*1.12,1.9,Math.sin(vt)*1.12),ct(0,2.4,0),zt,Dt),d.tri(ct(Math.cos(vt)*1.12,1.9,Math.sin(vt)*1.12),ct(Math.cos(wt)*1.12,1.9,Math.sin(wt)*1.12),ct(0,2.38,0),zt,Dt,2,.7)}let y=r(m,12),b=r(d,40),_=(()=>{let it=new fe;return it.box(.62,.05,1.5,0,0,0,zt,16777215),r(it,28,!1)})(),S=Ln.konoba,w=Xe(S.x,S.y,S.z,S.ry,ke),I=[],v=[];for(let it=0;it<12;it++){let ut=(Qt=[2,1,3,0,4,5][it/2|0])!=null?Qt:0,vt=ct(-3.6+ut*1.45,0,S.d/2+.95+it%2*1.35).applyMatrix4(w);I.push(vt),a(y,it,vt.x,vt.y,vt.z,S.ry,ke);for(let wt of[-1,1])v.push({x:vt.x+Math.cos(S.ry)*.72*wt*ke,y:vt.y+.02,z:vt.z-Math.sin(S.ry)*.72*wt*ke,ry:S.ry-wt*Math.PI/2})}y.instanceMatrix.needsUpdate=!0;let E=[14840411,15774796,3906483,16777215,5940620].map(it=>new Lt(it)),A=[];for(let it=0;it<28;it++){let ut=s(),vt=512+ut*50-4-s()*11,wt=66+ut*92,[Dt,O]=kd(vt,wt);A.push({x:Dt,z:O,y:Math.max(.12,Be(Dt,O)),ry:-1.1+s()*.5}),a(_,it,Dt,A[it].y+.03,O,A[it].ry,ai),_.setColorAt(it,E[s()*5|0])}_.instanceMatrix.needsUpdate=!0;for(let it=0;it<40;it++)b.setColorAt(it,it<12?new Lt(16774886):E[s()*5|0]);let R=Ln.bikes,U=Xe(R.x,R.y,R.z,R.ry,ke),k=[];for(let it=0;it<16;it++){let ut=ct(-2.1+it%8*.6,0,R.d/2+.8+(it>>3)*1.15).applyMatrix4(U);k.push({x:ut.x,y:ut.y,z:ut.z,ry:R.ry+.25})}let L=it=>{let ut=new fe;it(ut);let vt=ut.mesh(t);return vt.matrixAutoUpdate=!0,vt.frustumCulled=!0,i.add(vt),vt},z=(it,ut)=>vt=>{fa(vt,6,1.9,.75,it,12159582),vt.box(1.05,.42,2,0,.62,-.1,zt,16315626),vt.box(.08,7,.08,0,.6,.6,zt,15262422),vt.box(.07,.07,2.7,0,1.45,-.75,zt,15262422);for(let wt of[0,1]){let Dt=(O,kt,Pt,P)=>wt?vt.tri(O,Pt,kt,zt,P):vt.tri(O,kt,Pt,zt,P);Dt(ct(0,1.6,.52),ct(0,7.3,.55),ct(.12,1.6,-2),ut),Dt(ct(0,1.3,2.7),ct(0,6.6,.68),ct(.18,1.4,.8),16775920)}},Y=[L(z(16184040,16775142)),L(z(2574182,16775920)),L(z(16184040,15911328))].map((it,ut)=>({mesh:it,at:[[14,20,.5],[-34,34,-.7],[-92,52,1.1]][ut],from:[[-760,120],[-820,60],[-700,160]][ut],p:0,L:6,side:1})),J=[...Array(18)].map((it,ut)=>{let vt=9+(ut*5.7|0),wt=Ie.coast[Math.min(Ie.coast.length-4,vt)],[Dt,O]=n(Math.min(Ie.coast.length-4,vt));return[wt[0]+Dt*1.9,wt[1]+O*1.9,Math.atan2(Dt,O)+Math.PI+(s()-.5)*.4,[16184040,16184040,3899041,13129021][s()*4|0]]}).filter(it=>Be(it[0],it[1])<-.4).map(([it,ut,vt,wt])=>({mesh:L(Dt=>{fa(Dt,2.9,1.1,.42,wt,12159582),Dt.box(.8,.07,.3,0,.36,-.3,zt,9134659),Dt.box(.8,.07,.3,0,.36,.55,zt,9134659),Dt.box(.24,.5,.2,0,.25,-1.5,zt,3488061)}),x:it,z:ut,ry:vt})),rt=L(it=>{fa(it,13,4.4,1.25,16184040,9411235),it.box(4.46,.24,11,0,.62,-1,zt,3112872),it.box(3.6,1.15,6.4,0,1.1,-1.5,zt,16777215,.9),it.box(3.66,.42,6,0,1.55,-1.5,zt,2900819),it.box(2.9,1,2.4,0,2.25,.1,zt,16777215),it.box(2.96,.42,2.2,0,2.62,.12,zt,2900819),it.box(.9,1.3,1,0,2.25,-3,zt,13129021),it.box(.92,.3,1.02,0,3.3,-3,zt,3488061),it.box(.06,1.4,.06,0,3.2,.3,zt,3488061)}),$=new Fr([[712,196],[730,172],[800,120],[960,40],[1300,-40],[1750,-80],[2300,-60]].map(it=>{let ut=kd(...it);return ct(ut[0],0,ut[1])})),nt=L(it=>{fa(it,19,5,1.7,16513782,12159582),it.box(3.7,1.2,10,0,1.5,-1.4,zt,16777215),it.box(3.76,.5,9.4,0,1.95,-1.4,zt,2372157),it.box(3,1.1,5.6,0,2.7,-1.4,zt,16777215),it.box(3.06,.45,5.2,0,3.1,-1.4,zt,2372157),it.box(1.6,.12,2.6,0,4,-1.6,zt,16777215),it.box(.08,1.3,.08,0,4,-1.6,zt,13685976)}),st={mesh:nt,at:[-150,74,.9],from:[-900,90],p:0},bt=(it,ut,vt,wt)=>{let Dt=new Wr;Dt.setAttribute("position",new Pe(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,1]),3)),Dt.setIndex([0,2,1,0,3,2]);let O=new mi(new Float32Array(it*4),4),kt=new mi(new Float32Array(it*4),4);O.setUsage(ia),kt.setUsage(ia),Dt.setAttribute("a",O),Dt.setAttribute("b",kt),Dt.instanceCount=0;let Pt=new Me(Dt,new Ne({uniforms:vt,transparent:!0,depthWrite:!1,blending:wt,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-40,vertexShader:"attribute vec4 a,b; varying vec2 u; varying float o; varying vec2 w; void main(){ u=position.xz; o=b.z; float c=cos(a.w),s=sin(a.w); vec2 q=position.xz*b.xy; vec3 p=vec3(a.x+q.x*c+q.y*s,a.y,a.z-q.x*s+q.y*c); w=p.xz; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:ut}));return Pt.frustumCulled=!1,i.add(Pt),{m:Pt,a:O.array,b:kt.array,n:0,put(P,g,D,B,Z,mt,xt){if(this.n>=it)return;let Q=this.n++*4;this.a[Q]=P,this.a[Q+1]=g,this.a[Q+2]=D,this.a[Q+3]=B,this.b[Q]=Z,this.b[Q+1]=mt,this.b[Q+2]=xt},done(){Dt.instanceCount=this.n,O.needsUpdate=kt.needsUpdate=!0,this.n=0}}},C=bt(70,"varying vec2 u; varying float o; varying vec2 w; void main(){ float d=dot(u,u); gl_FragColor=vec4(0.,.012,.03,o*(1.-smoothstep(.15,1.,d))); }",{},gi),F={t:{value:e.rip},T:{value:0},L:{value:1}},H=bt(8,`varying vec2 u; varying float o; varying vec2 w; uniform sampler2D t; uniform float T,L; void main(){ float k=1.-(u.y*.5+.5), x=abs(u.x); // k: 0 at the stern, 1 at the tail
    float n=texture2D(t,w*.11+T*.01).b*.6+texture2D(t,w*.37).b*.4, arm=1.-smoothstep(0.,.16+.1*k,abs(x-.10-k*.72)), core=1.-smoothstep(.05,.22+.1*k,x); float f=(arm*.7*(1.-k)+core*(1.-smoothstep(.1,.75,k)))*smoothstep(.34,.66,n+.12*(1.-k)); gl_FragColor=vec4(vec3(.85,.9,.93)*L,clamp(f*o,0.,.9));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`,F,gi);C.m.renderOrder=2,H.m.renderOrder=3;let ot=new Map,X=(it,ut,vt,wt,Dt,O=0)=>{let kt=ut.position,Pt=ot.get(it)||{x:kt.x,z:kt.z,s:0},P=Dt>0?Math.min(30,Math.hypot(kt.x-Pt.x,kt.z-Pt.z)/Dt):0;if(Pt.s+=(Math.min(1,P/5)-Pt.s)*Math.min(1,Dt*2),P>.2&&(Pt.d=Math.atan2(kt.x-Pt.x,kt.z-Pt.z)),Pt.x=kt.x,Pt.z=kt.z,ot.set(it,Pt),Pt.s>.04){let g=vt*1.9,D=Pt.d||0;H.put(kt.x-Math.sin(D)*(g+vt*.1),.1+O,kt.z-Math.cos(D)*(g+vt*.1),D,wt*2.6,g,Pt.s)}},q=(it,ut,vt,wt,Dt,O=1)=>{let kt=Math.cos(wt),Pt=Math.sin(wt),P=e.at(ut+Pt*Dt/2,vt+kt*Dt/2),g=e.at(ut-Pt*Dt/2,vt-kt*Dt/2),D=e.at(ut+kt,vt-Pt),B=e.at(ut-kt,vt+Pt);it.position.set(ut,(P+g)/2,vt),it.rotation.set(Math.atan2(g-P,Dt)*.9,wt,Math.atan2(D-B,2)*.55*O,"YXZ")},lt=it=>it*it*(3-2*it),ht={t:-1,c:-1},gt=Array.from({length:241},(it,ut)=>{let vt=Dh(ut/240,1.2);return Pl(vt.x,vt.z)+.03}),Tt=it=>{let ut=Math.max(0,Math.min(239.99,it*240)),vt=ut|0;return gt[vt]+(gt[vt+1]-gt[vt])*(ut-vt)},jt=34,$t=[],Bt=new fe;fa(Bt,6,1.9,.75,16315886,12159582),Bt.box(1.1,.4,2.2,0,.62,-.1,zt,16777215),Bt.box(1.14,.16,1.5,0,.74,-.1,zt,2899016),Bt.box(.07,7.4,.07,0,.6,.6,zt,15526628),Bt.box(.22,.2,2.6,0,1.35,-.75,zt,4022150),Bt.box(.9,.04,.03,0,4.6,.6,zt,15526628),Bt.box(1.3,.05,1.1,0,1.6,-2.1,zt,4022150);let ae=r(Bt,jt);{let it=xn(8),ut=[];for(let vt=6;vt<Ie.coast.length-5;vt++){let wt=Ie.coast[vt],[Dt,O]=n(vt),kt=wt[0]+Dt*4.1,Pt=wt[1]+O*4.1;Be(kt,Pt)>-.8||Be(kt+Dt*3,Pt+O*3)>-1||Math.hypot(kt-2,Pt+26)<13||Math.hypot(kt-Dn.x,Pt-Dn.z)<16||ut.some(P=>Math.hypot(P.x-kt,P.z-Pt)<2.7)||vt%17>10||ut.push({x:kt,z:Pt,ry:Math.atan2(Dt,O),s:.95+it()*.35,o:it()})}ut.sort((vt,wt)=>vt.o-wt.o),$t.push(...ut.slice(0,jt))}return{ferry:rt,overlays:[C.m,H.m],update(it,ut,vt){let wt=0,Dt=Math.min(118,Math.round(ut.crowd*118)),O=Math.min(8,ut.riders);for(let g=0;g<Dt;g++){let D=f[g];D.stop>0?D.stop-=it:(D.o+=D.v*it,Math.random()<it*.03&&(D.stop=1.5+Math.random()*4)),D.o>.98?D.v=-Math.abs(D.v):D.o<.02&&(D.v=Math.abs(D.v));let B=Dh(D.o,D.R),Z=B.x,mt=B.z,xt=D.stop>0,Q=Math.sign(D.v),G=Tt(D.o)+(xt?0:Math.abs(Math.sin(vt*7+D.ph))*.04),tt=xt?D.ph:Math.atan2(B.tx*Q,B.tz*Q);a(c,wt,Z,G,mt,tt,D.s*ai),a(u,wt,Z,G,mt,tt,D.s*ai),wt++}let kt=0;for(let g=0;g<O;g++){let D=g%2?1:-1,B=((vt*2.1/zd+g*.137)*D%1+1)%1,Z=Dh(B,g%2?.5:-.5),mt=Z.x,xt=Z.z,Q=Tt(B),G=Math.atan2(Z.tx*D,Z.tz*D);a(x,kt++,mt,Q,xt,G,ai),a(c,wt,mt,Q+.16,xt,G,.95*ai,.8*ai),a(u,wt,mt,Q+.13,xt,G,.95*ai),wt++}let Pt=Math.min(k.length,ut.parked);for(let g=0;g<Pt&&kt<Uh;g++){let D=k[g];a(x,kt++,D.x,D.y,D.z,D.ry,ai)}x.count=kt,x.instanceMatrix.needsUpdate=!0;for(let g=0;g<ut.diners&&g<ut.tables*2&&wt<Ul;g++){let D=v[g*5%Math.max(1,ut.tables*2)];a(c,wt,D.x,D.y,D.z,D.ry,.95*ai),a(u,wt,D.x,D.y,D.z,D.ry,.95*ai),wt++}c.count=u.count=wt,c.instanceMatrix.needsUpdate=u.instanceMatrix.needsUpdate=!0;let P=Math.round(ut.beach*28);if(ht.t!==ut.tables||ht.c!==P){ht={t:ut.tables,c:P},y.count=ut.tables,_.count=P;let g=0;for(let D=0;D<ut.tables;D+=2){let B=I[D],Z=I[D+1];a(b,g,(B.x+Z.x)/2,B.y,(B.z+Z.z)/2,S.ry,1.02*ke),g++}for(let D=0;D<P;D++){let B=A[D];D%3!==2&&(a(b,g,B.x+.5,B.y-.05,B.z+.2,B.ry,.78,.6),g++)}b.count=g,b.instanceMatrix.needsUpdate=!0}{let g=Math.min($t.length,Math.round(ut.moored*jt));for(let B=0;B<g;B++){let Z=$t[B];a(ae,B,Z.x,e.at(Z.x,Z.z)+Math.sin(vt*1.3+Z.o*9)*.03,Z.z,Z.ry+Math.sin(vt*.5+Z.o*20)*.03,Z.s)}ae.count=g,ae.instanceMatrix.needsUpdate=!0;let D=ut.shadow;for(let B=0;B<g;B++){let Z=$t[B];C.put(Z.x-ut.sx,.07,Z.z-ut.sz,Z.ry,1.5,3.7,.5*D)}for(let B of J)ut.small&&C.put(B.x-ut.sx*.5,.06,B.z-ut.sz*.5,B.ry,.85,1.8,.45*D);if(Y.forEach((B,Z)=>{if(!B.mesh.visible)return;let mt=B.mesh.position;C.put(mt.x-ut.sx,.07,mt.z-ut.sz,B.mesh.rotation.y,1.5,3.7,.5*D),X("s"+Z,B.mesh,6,1.5,it)}),rt.visible){let B=rt.position;C.put(B.x-ut.sx*1.5,.07,B.z-ut.sz*1.5,rt.rotation.y,3.4,8,.6*D),X("f",rt,13,3.4,it)}if(nt.visible){let B=nt.position;C.put(B.x-ut.sx*2,.07,B.z-ut.sz*2,nt.rotation.y,4,11,.6*D),X("y",nt,19,3.6,it)}C.done(),H.done(),F.T.value=vt,F.L.value=ut.light}for(let g of J){let D=ut.small;g.mesh.visible=D,D&&q(g.mesh,g.x,g.z,g.ry,2.9)}Y.forEach((g,D)=>{let B=D<ut.sails?1:0;if(g.p+=Math.sign(B-g.p)*Math.min(Math.abs(B-g.p),it*ut.pace*.03),g.mesh.visible=g.p>.002,!g.mesh.visible)return;let Z=lt(g.p),mt=g.from[0]+(g.at[0]-g.from[0])*Z,xt=g.from[1]+(g.at[1]-g.from[1])*Z,Q=Math.atan2(g.at[0]-g.from[0],g.at[1]-g.from[1])+(B?0:Math.PI),G=Math.max(0,1-(1-g.p)*30);q(g.mesh,mt,xt,Q+(g.at[2]+Math.PI-Q)*G*(B?1:0)+0,6)});{let g=ut.yacht?1:0;if(st.p+=Math.sign(g-st.p)*Math.min(Math.abs(g-st.p),it*ut.pace*.03),nt.visible=st.p>.002,nt.visible){let D=lt(st.p);q(nt,st.from[0]+(st.at[0]-st.from[0])*D,st.from[1]+(st.at[1]-st.from[1])*D,2.6,19,.3)}}{let g=ut.hour,D=ut.ferry?g<8?1:g<10?1-lt((g-8)/2):g<12?0:g<14?lt((g-12)/2):1:1;if(rt.visible=D<.995,rt.visible){let B=$.getPoint(D),Z=$.getTangent(Math.min(.99,Math.max(.01,D)));q(rt,B.x,B.z,Math.atan2(-Z.x,-Z.z),13,.35)}}}}}var Se=i=>new Lt(i),cr={sunny:{wave:.24,speed:1,foam:.05,sway:.5,rain:0,vel:[0,-30,-4],cover:0,cloud:.3,fog:5e-4,sun:1,top:Se(4955100),hor:Se(12772082),sh:Se(3587508),dp:Se(737401),dir:[-.7,-.7]},jugo:{wave:.85,speed:1.35,foam:.35,sway:1.7,rain:.1,vel:[14,-30,14],cover:.72,cloud:.85,fog:.00125,sun:.5,top:Se(7637146),hor:Se(10727866),sh:Se(3907223),dp:Se(1326940),dir:[.7,.7]},bura:{wave:1.35,speed:1.9,foam:.95,sway:3.6,rain:.16,vel:[46,-9,-46],cover:.42,cloud:.55,fog:.00115,sun:.86,top:Se(6258588),hor:Se(10335430),sh:Se(3116955),dp:Se(865104),dir:[.7,-.7]},storm:{wave:2.15,speed:2.3,foam:1.25,sway:5.4,rain:.42,vel:[-8,-46,-34],cover:.94,cloud:1,fog:.0026,sun:.24,top:Se(2767436),hor:Se(4873581),sh:Se(2318443),dp:Se(665142),dir:[-.25,-1]}},ps=[[4.6,10139876,.5,5665960,2897480,.95,1254986,3100020,.22,1.25],[6.2,16760720,.85,12892368,7891556,.95,6197188,16172964,.62,.55],[7.6,16768168,1.22,11129582,7232839,.62,4954072,14214888,.95,.03],[12,16773332,1.4,12375786,9075292,.62,4955100,12772082,1,0],[16,16771005,1.34,10933490,7890512,.6,5085654,13361900,1,0],[18.6,16763790,1.45,15254698,8414542,.8,6000582,16240540,.9,.3],[20,16754533,1.25,14465200,9071192,1.05,6258872,16758916,.75,.8],[21.2,13215388,.55,9410756,5787224,1.15,3428748,13802130,.45,1.1],[22.6,10139876,.5,5665960,2897480,.95,1254986,3100020,.22,1.3]].map(i=>({h:i[0],sc:Se(i[1]),si:i[2],hs:Se(i[3]),hg:Se(i[4]),hi:i[5],top:Se(i[6]),hor:Se(i[7]),lum:i[8],lamp:i[9]})),Wd={high:{pr:2,sh:2048,every:1,seg:2.2,dens:1,post:1,mir:1},medium:{pr:1.5,sh:1024,every:2,seg:2.8,dens:.62},low:{pr:1,sh:0,every:9,seg:3.6,dens:.3}},hr=sa.lerp,yi=new N;function Xd(){let i=matchMedia("(pointer:coarse)").matches,t=navigator.deviceMemory||6,e=navigator.hardwareConcurrency||4;return t<=3||e<=3?"low":i&&(t<6||e<8)?"medium":"high"}async function qd(i,t,e,n){let s=await fd(e,t==="low",n);Ud();let r=Wd[t]||Wd.high,a=1,o=new wl({antialias:t==="medium",powerPreference:"high-performance",stencil:!1});o.toneMapping=Yr,o.toneMappingExposure=1,o.shadowMap.enabled=r.sh>0,o.shadowMap.type=os,o.shadowMap.autoUpdate=!1,o.info.autoReset=!0,o.sortObjects=!0,i.appendChild(o.domElement);let l=new ss;l.fog=new Rr(12377328,.0036);let c=new Ye(42,1,2,3200),u=new Rl(c,o.domElement);Object.assign(u,{enableDamping:!0,dampingFactor:.08,minDistance:14,maxDistance:620,maxPolarAngle:1.47,minPolarAngle:.12,rotateSpeed:.55,zoomSpeed:.8,panSpeed:.9,screenSpacePanning:!1});let f=new Vr(16777215,7829367,.8),h=new Gr(16777215,1.4);h.castShadow=r.sh>0,r.sh&&h.shadow.mapSize.set(r.sh,r.sh),Object.assign(h.shadow.camera,{near:20,far:760,left:-50,right:50,top:46,bottom:-46}),h.shadow.bias=-8e-4,h.shadow.normalBias=.18,h.target.position.set(0,0,-8),l.add(f,h,h.target);let p=_d(t==="low"),x=yd(t==="low"?420:900),M=Fd(l,s),m=dd(s,r.seg),d=vd(s,t);l.add(p.mesh,...m,d.mesh,x.mesh);let y=Bd(l,r.dens),b=r.post?bd(o):null,_=r.mir?Sd(o):null,S=!!b,w=!!_;_&&(d.U.tM.value=_.rt.texture);let I=Gd(l,M.mats.misc,d,M.sea);{let G=new fe,tt=xn(4);for(let[dt,pt,_t]of[[-1500,900,420],[-700,1500,500],[200,1700,520],[1100,1500,480],[-2e3,200,380]])for(let It=0;It<4;It++){let Vt=new Tn(1,2);Vt.scale(_t*(.5+tt()*.6),26+tt()*52,_t*.4),G.add(Vt,zt.clone().setPosition(dt+(tt()-.5)*_t*2.1,-8,pt+(tt()-.5)*120),6256483)}let Mt=G.mesh(new Vn({vertexColors:!0}),!1,!1);l.add(Mt)}h.shadow.intensity=.94;let v={...cr.sunny,top:cr.sunny.top.clone(),hor:cr.sunny.hor.clone(),sh:cr.sunny.sh.clone(),dp:cr.sunny.dp.clone(),vel:new N(0,-30,-4),dir:new Ft(.6,-.6)},E={sc:Se(0),hs:Se(0),hg:Se(0),top:Se(0),hor:Se(0),si:1,hi:1,lum:1,lamp:0},A=Se(16760426),R=Se(3096652),U=Se(0),k=new N,L=0,z=0,Y=0,J=3,rt=0,$=null,nt=1,st=1,bt=null,C=9;function F(){nt=i.clientWidth||innerWidth,st=i.clientHeight||innerHeight,o.setPixelRatio(Math.max(.7,Math.min(devicePixelRatio||1,r.pr)*a)),o.setSize(nt,st);{let G=o.getDrawingBufferSize(new Ft);S&&b.size(G.x,G.y),_&&_.size(G.x,G.y),d.U.uRes.value.copy(G)}c.aspect=nt/st,c.fov=nt<st?56:42,c.updateProjectionMatrix()}let H=()=>nt<st?{p:[42,112,104],t:[26,0,-26]}:{p:[30,66,74],t:[10,0,-34]};function ot(G){ht=!1;let tt=H();X(new N(...tt.p),new N(...tt.t),G?0:1.1)}function X(G,tt,Mt){Mt?$={p0:c.position.clone(),t0:u.target.clone(),p:G,t:tt,k:0,d:Mt}:(c.position.copy(G),u.target.copy(tt),u.update(),$=null)}let q=[[[200,230,260],[40,60,90],[-40,0,-50]],[[70,26,40],[-70,22,30],[0,2,-30]],[[-8,9,-16],[-44,8,-4],[-20,2,-34]],[[60,40,70],[-20,26,50],[0,0,-30]],[[30,14,-26],[-20,12,-22],[-14,3,30]]];function lt(G,tt){let[Mt,dt,pt]=q[G],_t=tt*tt*(3-2*tt);$=null,c.position.set(hr(Mt[0],dt[0],_t),hr(Mt[1],dt[1],_t),hr(Mt[2],dt[2],_t)),u.target.set(...pt)}let ht=!1;function gt(){return ht=!ht,ht?(X(new N(6,nt<st?62:50,-112),new N(-22,2,-4),1.5),ht):(ot(),ht)}function Tt(G,tt){let Mt=Ln[G];if(!Mt)return;let dt=nt<st,pt=Mt.ry+.25,_t=dt?31:23,It=new N(Mt.x,Mt.y+1.4,Mt.z),Vt=new N(Math.sin(pt),.72,Math.cos(pt)).normalize(),V=It.clone().addScaledVector(Vt,_t);if(tt)if(dt)It.y-=6.6,V.y-=2;else{let yt=new N(Vt.z,0,-Vt.x).normalize().multiplyScalar(5);It.add(yt),V.add(yt)}X(V,It,.9)}u.addEventListener("start",()=>{$=null});let jt=new Xr,$t=new Ft,Bt=null,ae=null;o.domElement.addEventListener("pointerdown",G=>{Bt=[G.clientX,G.clientY,performance.now()]}),o.domElement.addEventListener("pointerup",G=>{if(!Bt||Math.hypot(G.clientX-Bt[0],G.clientY-Bt[1])>8||performance.now()-Bt[2]>500)return;$t.set(G.clientX/nt*2-1,1-G.clientY/st*2),jt.setFromCamera($t,c);let tt=jt.intersectObjects(M.hit,!1)[0];ae&&ae(tt?tt.object.userData.id:null)});let Qt=0,it=0,ut=0,vt=0,wt=0,Dt=!1;function O(G){if(G>200||Dt||(Qt+=G,++it<50))return;let tt=Qt/it;if(Qt=it=0,vt>=3&&tt>wt*.93){Dt=!0,a=1,F();return}if(tt>21&&w){w=!1,d.U.uMir.value=0;return}if(tt>21&&S){S=!1,F();return}tt>21&&a>.55?(vt++||(wt=tt),a=Math.max(.55,a*.86),ut=0,F()):tt<17.6&&a<1&&++ut>9&&(ut=0,a=Math.min(1,a*1.08),F())}let kt=0,Pt=new N;function P(){if(!r.sh)return;let G=c.position.distanceTo(u.target),tt=G<50?48:G<95?85:G<190?140:215;if(tt!==kt){kt=tt;let dt=h.shadow.camera;dt.left=-tt,dt.right=tt,dt.top=tt,dt.bottom=-tt,dt.updateProjectionMatrix()}Pt.copy(u.target).sub(c.position).setY(0).normalize().multiplyScalar(kt*.35).add(u.target);let Mt=kt/16;h.target.position.set(Math.round(Pt.x/Mt)*Mt,0,Math.round(Pt.z/Mt)*Mt)}function g(G,tt,Mt,dt){let pt=cr[tt],_t=dt?1:1-Math.exp(-Mt*1.5);for(let Ue of["wave","speed","foam","sway","rain","cover","cloud","fog","sun"])v[Ue]+=(pt[Ue]-v[Ue])*_t;for(let Ue of["top","hor","sh","dp"])v[Ue].lerp(pt[Ue],_t);v.vel.lerp(yi.set(...pt.vel),_t),v.dir.x+=(pt.dir[0]-v.dir.x)*_t,v.dir.y+=(pt.dir[1]-v.dir.y)*_t;let It=G>=24?G-24:G,Vt=0;for(It<ps[0].h&&(It+=24);Vt<ps.length-1&&ps[Vt+1].h<=It;)Vt++;let V=ps[Vt],yt=ps[(Vt+1)%ps.length],at=Vt===ps.length-1?yt.h+24:yt.h,Et=Math.min(1,Math.max(0,(It-V.h)/(at-V.h)));for(let Ue of["sc","hs","hg","top","hor"])E[Ue].copy(V[Ue]).lerp(yt[Ue],Et);for(let Ue of["si","hi","lum","lamp"])E[Ue]=hr(V[Ue],yt[Ue],Et);U.setScalar(E.lum);let St=v.cover,ft=p.U.uTop.value.copy(v.top).multiplyScalar(E.lum).lerp(E.top,1-St),Ht=p.U.uHor.value.copy(v.hor).multiplyScalar(E.lum).lerp(E.hor,1-St),Ot=G>5.6&&G<20.9;if(Ot){let Ue=(G-5.6)/15.3,ys=Math.PI*Ue;k.set(Math.cos(ys)*.95,.16+Math.sin(ys)*.95,.42+Math.sin(ys)*.12)}else k.set(-.45,.75,.42);k.normalize();let ye=Math.min(1,Math.min(Math.abs(G-5.6),Math.abs(G-20.9))/.45);P(),h.position.copy(k).multiplyScalar(360).add(h.target.position),h.color.copy(E.sc),h.intensity=(E.si*v.sun*(.25+.75*ye)+Y*1.4)*2.55,f.color.copy(E.hs).lerp(Ht,St*.6),f.groundColor.copy(E.hg),f.intensity=(E.hi*(.78+.22*v.sun)+Y*.5)*2.5,l.fog.color.copy(Ht).lerp(ft,.12),l.fog.density=v.fog;let ee=d.U;ee.uTime.value=L,ee.uSunDir.value.copy(k),ee.uSun.value.copy(E.sc).multiplyScalar(h.intensity*.36),ee.uAmb.value.copy(f.color).multiplyScalar(f.intensity*.3),ee.uMurk.value+=((tt==="storm"?.75:tt==="jugo"?.45:tt==="bura"?.12:0)-ee.uMurk.value)*_t,ee.uWind.value.copy(v.dir),ee.uTop.value.copy(ft),ee.uHor.value.copy(Ht),ee.uFogColor.value.copy(l.fog.color),ee.uFogDensity.value=v.fog;let tn=Math.min(1.3,Math.max(E.lamp,St*.95-.35));ee.uGlow.value=tn*(Ot?.25:.7);let De=p.U;De.uSunDir.value.copy(k),De.uSunColor.value.copy(E.sc),De.uSun.value=v.sun*v.sun*(Ot?ye:.28),De.uCloud.value=v.cloud,De.uDark.value=St,De.uLit.value.copy(Ht).lerp(E.sc,.65*(1-St)).multiplyScalar(hr(1.15,.85,St)),De.uShade.value.copy(ft).lerp(Ht,.55).multiplyScalar(hr(.82,.5,St)),De.uWind.value.set(-v.dir.x,-v.dir.y).multiplyScalar(v.speed),De.uStars.value=Math.max(0,1-E.lum*2.4)*(1-St),De.uTime.value=L,De.uFlash.value=Y,M.mats.glow.color.copy(R).multiplyScalar(.45+.55*E.lum).lerp(A,Math.min(1,tn)),M.mats.halo.opacity=Math.min(.85,tn*.7),M.mats.disc.opacity=tn*.5,ua.uSwayT.value=z*1.15,ua.uSway.value=v.sway,ua.uDir.value.copy(v.dir);let Mi=x.U;if(x.mesh.visible=v.rain>.015,x.mesh.visible){Mi.uV.value.copy(v.vel),Mi.uOff.value.addScaledVector(v.vel,Mt);let Ue=Mi.uOff.value;Ue.x%=70,Ue.y%=42,Ue.z%=70,Mi.uO.value=v.rain,Mi.uCam.value.copy(c.position),Mi.uC.value.setRGB(.86,.92,1).multiplyScalar(.45+.55*E.lum)}}function D(G,tt,Mt){L+=G,z+=G*v.speed,rt++,tt.wx==="storm"&&(J-=G,J<=0&&(Y=1,J=4+Math.random()*7,bt&&bt())),Y=Y>.01?Y*Math.exp(-G*7)+(Y>.35&&Math.random()<.12?.25:0):0,d.step(G,tt.wx,Mt),g(tt.hour,tt.wx,G,Mt),tt.sx=k.x/Math.max(.35,k.y)*1.1,tt.sz=k.z/Math.max(.35,k.y)*1.1,tt.shadow=v.sun,tt.light=Math.min(1,.12+E.lum*(.45+.55*v.sun)),I.update(G,tt,L),rt%12===1&&y.update(c);for(let dt of["konoba","bikes","workshop"]){let pt=M.parts[dt],_t=tt.biz[dt];if(pt.annex.visible=_t.lvl>=3,pt.tarp.visible=_t.cond<62,pt.awning){pt.awning.visible=_t.lvl>0&&!_t.stowed;let It=(100-_t.cond)/100;pt.awning.rotation.x=.26+Math.sin(L*9+pt.group.position.x)*.012*v.sway,pt.awning.rotation.z=It*.2}pt.poles&&(pt.poles.visible=_t.lvl>0)}if($){$.k=Math.min(1,$.k+G/$.d);let dt=1-Math.pow(1-$.k,3);c.position.lerpVectors($.p0,$.p,dt),u.target.lerpVectors($.t0,$.t,dt),$.k>=1&&($=null)}if(tt.spin){let dt=G*.02,pt=c.position.x-u.target.x,_t=c.position.z-u.target.z,It=Math.atan2(pt,_t),Vt=It>1?-1:It<.15?1:D.s||-1;D.s=Vt,c.position.x=u.target.x+pt*Math.cos(dt*Vt)+_t*Math.sin(dt*Vt),c.position.z=u.target.z-pt*Math.sin(dt*Vt)+_t*Math.cos(dt*Vt)}u.target.x=Math.max(-270,Math.min(140,u.target.x)),u.target.z=Math.max(-150,Math.min(110,u.target.z)),u.target.y=Math.max(-5,Math.min(12,u.target.y)),u.update();{let dt=Math.max(2.5,Be(c.position.x,c.position.z)+4);c.position.y<dt&&(c.position.y=dt)}r.sh&&(rt%r.every===0||!h.shadow.map)&&(o.shadowMap.needsUpdate=!0)}let B=[d.mesh,p.mesh,x.mesh,...I.overlays,...M.overlays],Z=0;function mt(){_&&(Z=w&&v.wave<.7&&c.position.y<130?Math.max(0,1-Math.max(0,c.position.y-90)/40):0,d.U.uMir.value=Z,Z>.02&&_.render(l,c,B)),S?b.render(l,c):o.render(l,c)}let xt=Object.fromEntries(Object.entries(Ln).map(([G,tt])=>[G,new N(tt.x,tt.y+(tt.h+5)*ke,tt.z)]));function Q(G,tt){return yi.copy(xt[G]).project(c),tt.x=(yi.x*.5+.5)*nt,tt.y=(.5-yi.y*.5)*st,tt.on=yi.z<1&&yi.x>-1.1&&yi.x<1.1&&yi.y>-1.1&&yi.y<1.15,tt}return F(),addEventListener("resize",F),ot(!0),r.sh&&(o.shadowMap.needsUpdate=!0),{fly:lt,lookOut:gt,gpu:()=>{try{let G=o.getContext(),tt=G.getExtension("WEBGL_debug_renderer_info");return G.getParameter(tt?tt.UNMASKED_RENDERER_WEBGL:G.RENDERER)}catch{return"unknown"}},update:D,render:mt,resize:F,focus:Tt,home:ot,project:Q,adapt:O,renderer:o,scene:l,cam:c,ctl:u,set onPick(G){ae=G},set onBolt(G){bt=G},get scale(){return a},get fx(){return[w&&"mirror",S&&"bloom",r.sh&&"shadows"].filter(Boolean).join(", ")||"basic"},calls:()=>{let G=o.info;G.autoReset=!1,G.reset(),o.shadowMap.needsUpdate=r.sh>0,mt();let tt=[G.render.calls,G.render.triangles];return G.autoReset=!0,tt},cur:v}}var xs=["May","June","July","August","September","October","November","December","January","February","March","April"];var Nh=[.5,.72,.95,1,.72,.4,.07,.05,.04,.05,.09,.2],zv=[[.74,.2,.06,0],[.85,.12,.03,0],[.9,.08,.02,0],[.86,.09,.03,.02],[.74,.17,.06,.03],[.56,.25,.13,.06],[.4,.28,.22,.1],[.4,.23,.27,.1],[.38,.2,.31,.11],[.38,.2,.33,.09],[.5,.25,.19,.06],[.66,.23,.09,.02]],$d=["sunny","jugo","bura","storm"],$n={sunny:{name:"Maestral",kts:9,from:"NW",deg:315,text:"Fair summer breeze. Best days for business."},jugo:{name:"Jugo",kts:24,from:"SE",deg:135,text:"Warm wind and heavy swell. Fewer guests, ferry runs a day late."},bura:{name:"Bura",kts:48,from:"NE",deg:45,text:"Violent dry gusts. Ferry cancelled, unsecured property gets damaged."},storm:{name:"Mega storm",kts:76,from:"S",deg:180,text:"The bay takes the full force of the sea. Secure everything."}},ce={workshop:{name:"The Workshop",price:0,upkeep:[22,32,46,66,94],upgrade:[900,2600,6200,14e3],speed:[1,1.4,1.9,2.5,3.3],partsOff:[0,.1,.2,.3,.4]},bikes:{name:"Rent-a-Bike",price:0,upkeep:[18,28,42,62,90],upgrade:[800,2200,5200,11500],fleet:[6,10,15,21,30],rate:[20,22,24,27,30]},konoba:{name:"Local Konoba",price:2400,upkeep:[78,126,190,280,400],upgrade:[2600,6500,14500,3e4],seats:[16,24,34,48,66],spend:[20,22,24,27,31]}},ur=["workshop","bikes","konoba"],dr={bakery:{name:"Bakery & Grocery",text:"Fresh bread at six in the morning for campers, apartment guests and yacht crews."},boats:{name:"Rent-a-Boat & Moorings",text:"High hourly profit and overnight berths, always one swell away from trouble."},apartments:{name:"Stone Apartments",text:"Terraced rooms above the bay with steady summer income."}},Yi={ferryFee:30,vanTrip:90,food:{ferry:6,van:4},parts:{ferry:15,van:10}},Fl=45,gs={bikes:{name:"Stow the bikes",cost:35,text:"Protects the bike shop and fleet. No rentals while stowed."},konoba:{name:"Take in awnings and terrace",cost:60,text:"Protects the Konoba. Indoor tables only, 40% of seats."},riva:{name:"Double the moorings, close shutters",cost:45,text:"Protects the Riva, piers and Workshop."}},ms=(i,t,e)=>i<t?t:i>e?e:i,on=Math.round,Fh=i=>i<.86?6+i/.86*17:23+(i-.86)/.14*7,fr=class i{constructor(t){this.listeners=[],this.s=t||i.fresh(),t||(this.rollTo(0),this.startDay(!0))}static fresh(t=Math.random()*2**31|0){return{v:1,seed:t||1,tick:0,day:0,cash:1500,rep:3,food:0,parts:4,biz:{workshop:{lvl:1,cond:100},bikes:{lvl:1,cond:100,fleet:82,price:1},konoba:{lvl:0,cond:70,price:1}},riva:88,wx:[],guess:[],prep:{bikes:!1,konoba:!1,riva:!1},jobs:[],orders:[],van:0,hand:!1,loan:0,loanUsed:!1,today:null,hist:[],months:[],goal:0,stats:{rentals:0,guests:0,repairs:0,ferries:0,vans:0,prepared:0,survived:0,best:0},over:!1,log:[]}}on(t){this.listeners.push(t)}emit(t,e){for(let n of this.listeners)n(t,e||{})}note(t,e="info"){this.s.log.unshift({d:this.s.day,text:t,tone:e}),this.s.log.length>40&&(this.s.log.length=40),this.emit("note",{text:t,tone:e})}rnd(){let t=this.s.seed=this.s.seed+1831565813|0;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}get month(){return Math.floor(this.s.day/10)%12}get summer(){return this.month<6}get year(){return Math.floor(this.s.day/120)+1}get dom(){return this.s.day%10+1}get hour(){return Fh(this.s.tick/40)}get weather(){return this.s.wx[0].k}get wild(){let t=this.weather;return t==="bura"||t==="storm"}daysToSummer(){return this.summer?0:120-this.s.day%120}daysToWinter(){return this.summer?60-this.s.day%120:0}rollTo(){let t=this.s;for(;t.wx.length<3;){let e=t.wx.length,n=t.day+e,s=Math.floor(n/10)%12,r=e?t.wx[e-1].k:"sunny",a=zv[s].slice();n<5?(a[0]=1,a[1]=a[2]=a[3]=0):n===7?(a[0]=a[1]=a[3]=0,a[2]=1):n<24&&(a[3]=0,n<14&&(a[2]=0)),r==="storm"?(a[0]+=a[3]+a[2],a[3]=a[2]=0):r==="bura"&&(a[2]*=1.25,a[3]=0);let o=this.rnd()*(a[0]+a[1]+a[2]+a[3]),l=0;for(;l<3&&(o-=a[l])>=0;)l++;let c={k:$d[l],p:n===7?.7:.8+this.rnd()*.45};c.sure=70+on(this.rnd()*20),c.g=this.rnd()*100<c.sure?c.k:$d[ms(l+(this.rnd()<.5&&l>0?-1:1),0,3)],t.wx.push(c)}}forecast(){let[t,e,n]=this.s.wx;return[{k:t.k,sure:100},{k:e.k,sure:100},{k:n.g,sure:n.sure}]}lvl(t){return this.s.biz[t].lvl}owned(t){return!!(this.s.biz[t]&&this.s.biz[t].lvl)}integrity(){let t=1,e=this.s.riva;for(let n of ur)this.owned(n)&&(e+=this.s.biz[n].cond,t++);return e/t}cond(t){return t==="riva"?this.s.riva:t==="fleet"?this.s.biz.bikes.fleet:this.s.biz[t].cond}foodCap(){return 40+this.lvl("konoba")*60}partsCap(){return 15+this.lvl("workshop")*15}usableBikes(){let t=this.s.biz.bikes;return t.lvl?on(ce.bikes.fleet[t.lvl-1]*ms((t.fleet-8)/47,0,1)):0}seats(){let t=this.s.biz.konoba;return t.lvl?on(ce.konoba.seats[t.lvl-1]*(this.s.prep.konoba?.4:1)*(t.cond<35?0:t.cond<60?.6:1)):0}efficiency(){return this.s.van>0?this.s.hand?.85:.5:1}upkeepOf(t){let e=this.s.biz[t];return e.lvl?on(ce[t].upkeep[e.lvl-1]*(this.summer?1:.75)):0}upkeep(){return ur.reduce((t,e)=>t+this.upkeepOf(e),0)+(this.s.hand?Fl:0)+(this.s.loan>0?50:0)}priceDemand(t){return t===0?1.25:t===1?1:.5+.1*this.s.rep}demand(t,e=this.weather,n=this.month){let s=this.s,r=s.biz[t];if(!r.lvl)return 0;let a=t==="bikes"?{sunny:1,jugo:.55,bura:.08,storm:0}[e]:{sunny:1,jugo:.8,bura:.4,storm:.06}[e],o=(t==="bikes"?27:78)*Nh[n];return t==="konoba"&&(o+=5),o*a*(.55+.15*s.rep)*(.6+.4*s.riva/100)*this.priceDemand(r.price)}ticket(t){let e=this.s.biz[t];return(t==="bikes"?ce.bikes.rate:ce.konoba.spend)[Math.max(0,e.lvl-1)]*[.8,1,1.3][e.price]}repParts(){let t=this.s,e=[["Bay in good repair",ms((this.integrity()-30)/65,0,1)]];e.push(["Bikes in good shape",ms((t.biz.bikes.fleet-20)/60,0,1)]),this.owned("konoba")&&e.push(["Kitchen stocked",t.food>25?1:t.food/25]);let n=["bikes","konoba"].filter(s=>this.owned(s));return e.push(["Fair prices",n.reduce((s,r)=>s+[1,.72,.25][t.biz[r].price],0)/n.length]),e.push(["Quality of the village",ms(ur.reduce((s,r)=>s+this.lvl(r),0)/12,.2,1)]),e}no(t){return{ok:!1,msg:t}}pay(t,e){this.s.cash-=t,this.s.today&&(this.s.today.out[e]=(this.s.today.out[e]||0)+t)}earn(t,e){this.s.cash+=t,this.s.today&&(this.s.today.in[e]=(this.s.today.in[e]||0)+t)}done(t,e){return this.checkGoal(),this.emit("change"),this.emit(t,{}),{ok:!0,msg:e}}buy(t){let e=this.s.biz[t],n=ce[t].price;return e.lvl?this.no("You already own it."):this.s.cash<n?this.no(`You need \u20AC${n} to buy it.`):(this.pay(n,"invest"),e.lvl=1,e.cond=Math.max(e.cond,88),this.note(`${ce[t].name} is yours. Stock up on food before the first evening.`,"good"),this.done("build",`${ce[t].name} bought`))}upgradeCost(t){return ce[t].upgrade[this.lvl(t)-1]||0}upgrade(t){let e=this.upgradeCost(t),n=this.s.biz[t];return e?this.s.cash<e?this.no(`You need \u20AC${e} for this upgrade.`):n.cond<60?this.no("Repair the building first."):(this.pay(e,"invest"),n.lvl++,t==="bikes"&&(n.fleet=Math.min(100,n.fleet+15)),this.note(`${ce[t].name} upgraded to level ${n.lvl}.`,"good"),this.done("build",`Upgraded to level ${n.lvl}`)):this.no("Already at the top level.")}setPrice(t,e){return this.s.biz[t].price=e,this.done("tap")}jobSpec(t){let e=100-this.cond(t),n=this.lvl("workshop")-1,s=1-ce.workshop.partsOff[n];if(t==="fleet"){let r=ce.bikes.fleet[this.lvl("bikes")-1];return{parts:Math.max(1,Math.ceil(r*e/100*.8*s)),cash:0,hours:1.5+r*e/100*.7}}return{parts:Math.max(1,Math.ceil(e/6*s)),cash:on(e*7*s),hours:1+e*.32}}repair(t,e){let n=this.s;if(n.jobs.some(r=>r.t===t))return this.no("Already on the Workshop list.");if(this.cond(t)>98)return this.no("Nothing to fix here.");let s=this.jobSpec(t);return n.parts<s.parts?this.no(`Needs ${s.parts} spare parts, you have ${n.parts}.`):s.cash&&n.cash<s.cash?this.no(`Needs \u20AC${s.cash} for materials.`):(n.parts-=s.parts,s.cash&&this.pay(s.cash,"repairs"),n.jobs.push({t,h:s.hours,left:s.hours}),e?{ok:!0}:this.done("hammer",n.jobs.length>1?"Added to the Workshop list":"The crew is on it"))}orderCost(t,e,n){return e*Yi.food[t]+n*Yi.parts[t]+(t==="ferry"?Yi.ferryFee:Yi.vanTrip)}incoming(t){return this.s.orders.reduce((e,n)=>e+n[t],0)}ferryEta(){return this.hour<14?1:2}order(t,e,n){let s=this.s;if(e=Math.max(0,e|0),n=Math.max(0,n|0),!e&&!n)return this.no("Choose what to order first.");let r=this.orderCost(t,e,n);if(s.cash<r)return this.no(`You need \u20AC${r} for this order.`);if(s.food+this.incoming("food")+e>this.foodCap())return this.no(`Food store holds ${this.foodCap()}.`);if(s.parts+this.incoming("parts")+n>this.partsCap())return this.no(`Parts store holds ${this.partsCap()}.`);if(t==="van")return this.wild?this.no("No ferry today, so the van cannot leave the island."):s.van>0?this.no("You are still catching up from the last van run."):(this.pay(r,"supplies"),s.food+=e,s.parts+=n,s.van=40,s.stats.vans++,this.note(`Van run done. The village runs at ${s.hand?85:50}% for a day.`),this.done("coin","Stock is in the store"));this.pay(r,"supplies");let a=this.ferryEta();return s.orders.push({food:e,parts:n,cost:r,day:s.day+a}),this.note(`Order placed. Ferry due ${a===1?"tomorrow":"in 2 days"} at 10:00.`),this.done("coin","Order placed")}prepare(t,e=!0,n){let s=this.s;if(s.prep[t]===e)return this.no("");if(e){if(t==="konoba"&&!this.owned("konoba"))return this.no("You do not own the Konoba yet.");if(s.cash-gs[t].cost<-1500)return this.no("Not enough cash.");this.pay(gs[t].cost,"storm"),s.stats.prepared++}return s.prep[t]=e,n?{ok:!0}:this.done("tap",e?"Secured":"Open again")}prepIds(){return this.owned("konoba")?["bikes","konoba","riva"]:["bikes","riva"]}prepareAll(){let t=this.prepIds().filter(e=>!this.s.prep[e]);if(!t.length)return this.no("Everything is already secured.");for(let e of t){let n=this.prepare(e,!0,!0);if(!n.ok)return n}return this.done("build","The bay is secured")}planNight(){return this.s.plan=!this.s.plan,this.done("tap",this.s.plan?"The crew will secure the bay at 23:00":"Plan cancelled")}toggleHand(){return this.s.hand=!this.s.hand,this.note(this.s.hand?"Island hand hired.":"Island hand let go."),this.done("tap")}takeLoan(){let t=this.s;return t.loanUsed?this.no("The bank will not lend again."):(t.loanUsed=!0,t.loan=80,t.over=!1,this.earn(3e3,"loan"),this.note("The bank lent you \u20AC3,000. It takes \u20AC50 a day for 80 days."),this.done("coin","\u20AC3,000 received"))}startDay(t){let e=this.s,n=this.weather;e.today={d:e.day,in:{},out:{},bikes:0,guests:0,lost:0,acc:{bikes:this.rnd(),konoba:this.rnd()}},!t&&!this.wild&&(e.prep.bikes||e.prep.konoba||e.prep.riva)&&(e.prep.bikes=e.prep.konoba=e.prep.riva=!1,this.note("The wind has dropped. Bikes and terrace are out again.")),n==="bura"&&this.note(this.prepIds().every(r=>e.prep[r])?"Bura is here and the bay is secured.":"Bura is here. Ferry cancelled.","warn"),n==="storm"&&this.note("Mega storm over the bay. Hold on.","bad");let s=e.wx[1].k;if((s==="bura"||s==="storm")&&this.emit("warning",{k:s}),e.hand)for(let r of["fleet","riva",...ur])ur.includes(r)&&!this.owned(r)||this.cond(r)<(r==="fleet"?65:85)&&!this.wild&&this.repair(r,!0)}tickOnce(){let t=this.s;if(t.over)return;let e=this.hour,n=this.weather,s=t.wx[0],r=t.today,a=this.efficiency();if((n==="bura"||n==="storm")&&e>=9&&e<21){let o=(n==="bura"?15:40)*s.p/28,l=n==="bura"?.15:.3,c=(u,f,h)=>Math.max(0,u-o*f*(h?l:1)*(.6+this.rnd()*.8));t.riva=c(t.riva,1.1,t.prep.riva),t.biz.workshop.cond=c(t.biz.workshop.cond,.55,t.prep.riva),t.biz.bikes.cond=c(t.biz.bikes.cond,.9,t.prep.bikes),t.biz.bikes.fleet=c(t.biz.bikes.fleet,1,t.prep.bikes),this.owned("konoba")&&(t.biz.konoba.cond=c(t.biz.konoba.cond,1.15,t.prep.konoba))}if(e>=8&&e<18&&!t.prep.bikes&&t.biz.bikes.cond>25)for(r.acc.bikes+=this.demand("bikes")*a/23.5;r.acc.bikes>=1;)if(r.acc.bikes--,r.bikes<this.usableBikes()){r.bikes++,t.stats.rentals++;let o=ce.bikes.fleet[this.lvl("bikes")-1];t.biz.bikes.fleet=Math.max(0,t.biz.bikes.fleet-5.2/o);let l=on(this.ticket("bikes"));this.earn(l,"bikes"),this.emit("income",{id:"bikes",v:l})}else r.lost++;if(this.owned("konoba")&&(e>=12&&e<14.5||e>=18&&e<23)&&(r.acc.konoba+=this.demand("konoba")*a/17.6,r.acc.konoba>=2)){let o=Math.floor(r.acc.konoba),l=Math.floor(this.seats()*1.5)-r.guests;r.acc.konoba-=o;let c=Math.max(0,Math.min(o,l,t.food));if(c){t.food-=c,r.guests+=c,t.stats.guests+=c;let u=on(c*this.ticket("konoba"));this.earn(u,"konoba"),this.emit("income",{id:"konoba",v:u})}r.lost+=o-c,t.food<=0&&!r.dry&&(r.dry=1,this.note("The Konoba is out of food. Guests are leaving hungry.","bad"))}if(t.jobs.length&&e>=6&&e<22){let o=t.jobs[0],l=n==="storm"?.25:n==="bura"?.5:1;o.left-=17/34.4*ce.workshop.speed[this.lvl("workshop")-1]*a*l*(t.biz.workshop.cond<40?.6:1),o.left<=0&&(t.jobs.shift(),t.stats.repairs++,o.t==="riva"?t.riva=100:o.t==="fleet"?t.biz.bikes.fleet=100:t.biz[o.t].cond=100,this.note(`${Oh[o.t]}: repaired.`,"good"),this.checkGoal(),this.emit("repaired",{t:o.t}))}if(!r.ferry&&e>=10){r.ferry=1;let o=t.orders.filter(l=>l.day<=t.day);if(o.length)if(n==="jugo"&&!o[0].late)o.forEach(l=>{l.day=t.day+1,l.late=1}),this.note("Heavy swell. Your delivery comes a day late.","warn");else if(this.wild){let l=o.reduce((c,u)=>c+u.cost,0);t.orders=t.orders.filter(c=>!o.includes(c)),this.earn(l,"refund"),this.note(`Ferry cancelled by ${$n[n].name}. Order refunded: \u20AC${l}.`,"bad"),this.emit("cancelled")}else{t.orders=t.orders.filter(u=>!o.includes(u));let l=0,c=0;o.forEach(u=>{l+=u.food,c+=u.parts}),t.food+=l,t.parts+=c,t.stats.ferries++,this.note(`Ferry is in: ${[l&&l+" food",c&&c+" parts"].filter(Boolean).join(" and ")}.`,"good"),this.checkGoal(),this.emit("ferry")}}if(t.plan&&e>=23){t.plan=!1;let o=this.prepareAll();this.note(o.ok?"The crew has secured the bay for the night.":o.msg,o.ok?"good":"warn")}t.van>0&&t.van--,++t.tick>=40&&(t.tick=0,this.endDay())}endDay(){let t=this.s,e=t.today,n=this.summer;for(let h of ur)this.owned(h)&&this.pay(this.upkeepOf(h),"upkeep");t.hand&&this.pay(Fl,"wages"),t.loan>0&&(t.loan--,this.pay(50,"loan"));let s=this.repParts(),r=s.reduce((h,p)=>h+p[1],0)/s.length,a=ms(1+r*4-Math.min(.8,e.lost*.015),1,5);t.rep=ms(t.rep+(a-t.rep)*(n?.07:.025),1,5);let o=h=>Object.values(h).reduce((p,x)=>p+x,0),l=o(e.in),c=o(e.out);t.hist.push({d:t.day,i:on(l),e:on(c),c:on(t.cash)}),t.hist.length>30&&t.hist.shift();let u=Math.floor(t.day/10),f=t.months[t.months.length-1];(!f||f.k!==u)&&(f={k:u,i:0,e:0,x:0},t.months.push(f),t.months.length>24&&t.months.shift()),f.i+=on(l-(e.in.loan||0)),f.e+=on(c-(e.out.invest||0)),f.x+=on(e.out.invest||0),f.c=on(t.cash),t.stats.best=Math.max(t.stats.best,on(l-c+(e.out.invest||0))),this.wild&&t.stats.survived++,this.emit("dayend",{net:on(l-c),day:t.day}),t.day++,t.wx.shift(),this.rollTo(),t.cash<-1500&&(t.over=!0,this.emit("over")),this.startDay(),this.checkGoal(),t.day%120===60&&this.emit("winter"),t.day%120===0&&this.emit("year",{year:this.year-1}),this.emit("newday"),this.emit("change")}checkGoal(){let t=Yd[this.s.goal];!t||this.s.over||t.test(this)&&(this.s.goal++,t.reward&&this.earn(t.reward,"goals"),this.emit("goal",{g:t}))}goal(){return Yd[this.s.goal]}},Oh={fleet:"Bike service",riva:"Riva and piers",workshop:"The Workshop",bikes:"Bike shop",konoba:"Local Konoba"},Yd=[{t:"Order spare parts",d:"You have 4 parts. Order at least 8 more by ferry.",open:"supplies",reward:60,test:i=>i.s.stats.ferries+i.s.stats.vans>0||i.incoming("parts")>=8},{t:"Service the bikes",d:"Worn bikes stand idle. Service the fleet in your Workshop.",open:"bikes",reward:60,test:i=>i.s.stats.repairs>0},{t:"Secure the bay",d:"Watch the forecast. Before Bura hits, secure bikes and moorings.",open:"storm",reward:100,test:i=>i.s.stats.prepared>=2},{t:"Buy the Konoba",d:"For sale at \u20AC2,400. Keep about \u20AC250 on the side for the first food order.",open:"konoba",reward:200,test:i=>i.owned("konoba")},{t:"Serve 60 guests",d:"Order food and keep the kitchen stocked every evening.",open:"supplies",reward:150,test:i=>i.s.stats.guests>=60},{t:"Upgrade the Workshop",d:"Level 2 repairs faster. You will need it in winter.",open:"workshop",reward:200,test:i=>i.lvl("workshop")>=2},{t:"Reach 3.8 stars",d:"Tap the stars to see what guests think of the bay.",open:"rep",reward:300,test:i=>i.s.rep>=3.8},{t:"Survive the winter",d:"Keep cash for upkeep and repairs until 1 May.",open:"ledger",reward:1e3,test:i=>i.s.day>=120},{t:"Grow the Konoba to level 4",d:"Yacht crews want a proper terrace.",open:"konoba",reward:1500,test:i=>i.lvl("konoba")>=4},{t:"Reach 4.5 stars",d:"Make this the best bay on the coast.",open:"rep",reward:2500,test:i=>i.s.rep>=4.5}];var Vv={euro:'<path d="M18 6.5A7.5 7.5 0 1 0 18 17.5"/><path d="M4 10.4h9M4 13.6h8"/>',star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9L3.500 9.700l5.900-.8z"/>',shield:'<path d="M12 3l7.500 2.800v5.400c0 4.600-3 8-7.500 9.800-4.500-1.800-7.500-5.200-7.500-9.800V5.800z"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',pause:'<path d="M8.500 5v14M15.500 5v14" stroke-width="3"/>',play:'<path d="M8 5l11 7-11 7z" fill="currentColor"/>',bike:'<circle cx="6" cy="16" r="3.700"/><circle cx="18" cy="16" r="3.700"/><path d="M6 16l3.800-7h5.400L18 16M9.800 9l3.400 7H6M8.300 7h2.500M15.200 9l-.7-2.500H17"/>',fork:'<path d="M7 3v7a2.500 2.500 0 0 0 5 0V3M9.500 3v18M17 21V3c-2 1-3 3.500-3 6.500V13h3"/>',wrench:'<path d="M14.700 6.300a4.600 4.600 0 0 1 5.600-1.500l-3 3 .4 2.500 2.500.4 1.400-1.400a4.600 4.600 0 0 1-6.300 4.700L8.500 20.800a2.200 2.200 0 0 1-3.200-3.200l6.800-6.800a4.600 4.600 0 0 1 2.600-4.500z"/>',bread:'<path d="M4 11c0-3 3.500-5 8-5s8 2 8 5c0 1.200-.8 2-2 2v5H6v-5c-1.200 0-2-.8-2-2zM9.500 9.500l1 2M14 9.500l1 2"/>',boat:'<path d="M3 15h18l-2.500 5h-13zM11 12V3l7 9zM8.500 12V7L5 12z"/>',bed:'<path d="M3 19V6M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-8v6M6.500 12.500a1.600 1.600 0 1 0 0-3.200 1.600 1.600 0 0 0 0 3.200z"/>',crate:'<path d="M4 8l8-4 8 4v8.500L12 21l-8-4.500zM4 8l8 4.300L20 8M12 12.300V21"/>',gear:'<circle cx="12" cy="12" r="3.200"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200"/>',ferry:'<path d="M3 14h18l-2 5H5zM6 14V9.500h12V14M9 9.500V6h5v3.500"/>',van:'<path d="M3 16V7h11v9M14 10h4l3 3v3h-2.500M9.500 16h5"/><circle cx="7" cy="16.800" r="2"/><circle cx="16.800" cy="16.800" r="2"/>',wind:'<path d="M3 9h11a2.700 2.700 0 1 0-2.600-3.500M3 13h15.500a2.700 2.700 0 1 1-2.600 3.500M3 17h7"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M18.400 5.600L17 7M7 17l-1.400 1.400"/>',cloud:'<path d="M7 18a4 4 0 0 1-.4-8 5.500 5.500 0 0 1 10.600 1.300A3.400 3.400 0 0 1 17 18z"/>',bolt:'<path d="M7 14a4 4 0 0 1 0-7.500 5.500 5.500 0 0 1 10.300 1.200A3.300 3.300 0 0 1 17 14M12.800 11l-2.600 4.500h3.600L11.500 20"/>',book:'<path d="M5 19V5.500A2 2 0 0 1 7 3.500h12v14H7a2 2 0 0 0-2 2 1.800 1.800 0 0 0 1.800 1.500H19M9 8h6M9 11.500h4"/>',lock:'<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>',check:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',warn:'<path d="M12 4l9 16H3zM12 10v4.500M12 17.300v.2"/>',up:'<path d="M12 19V6M6 11.500L12 5.500l6 6"/>',flag:'<path d="M6 21V4h11l-2.500 4L17 12H6"/>',sound:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',anchor:'<circle cx="12" cy="5.500" r="2"/><path d="M12 7.500V21M8 11h8M4.500 14a7.500 7.500 0 0 0 15 0"/>',horizon:'<path d="M3 13h18M6 17.500c1.500-1.300 2.500-1.300 4 0s2.500 1.300 4 0 2.500-1.300 4 0M7.500 13a4.500 4.500 0 0 1 9 0M12 4v1.500M5 7l1 1M19 7l-1 1"/>',needle:'<path d="M12 2.500l5 17-5-3.500-5 3.500z" fill="currentColor" stroke="none"/>',eye:'<path d="M4 12l8-7 8 7M6 10.500V20h12v-9.500"/>'},dn=(i,t="")=>`<svg class="i ${t}" viewBox="0 0 24 24" aria-hidden="true">${Vv[i]||""}</svg>`,Zd={sunny:"sun",jugo:"cloud",bura:"wind",storm:"bolt"};var Te,Zi,vs={},pa=!0,Ol,Jd=6,Hv={sunny:[.1,.012,0],jugo:[.2,.06,.02],bura:[.22,.2,0],storm:[.3,.2,.16]};function kh(i){pa=i,Zi&&Zi.gain.setTargetAtTime(i?.8:0,Te.currentTime,.1)}function Kd(){if(Te){Te.state==="suspended"&&Te.resume();return}try{Te=new(window.AudioContext||window.webkitAudioContext)}catch{return}Zi=Te.createGain(),Zi.gain.value=pa?.8:0,Zi.connect(Te.destination),Ol=Te.createBuffer(1,Te.sampleRate*3,Te.sampleRate);let i=Ol.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1;let t=(e,n,s,r,a)=>{let o=Te.createBufferSource();o.buffer=Ol,o.loop=!0;let l=Te.createBiquadFilter();l.type=e,l.frequency.value=n,l.Q.value=s;let c=Te.createGain();c.gain.value=0;let u=Te.createGain();u.gain.value=1-a;let f=Te.createOscillator(),h=Te.createGain();return f.frequency.value=r,h.gain.value=a,f.connect(h),h.connect(u.gain),f.start(),o.connect(l),l.connect(u),u.connect(c),c.connect(Zi),o.start(Math.random()),{g:c,b:l}};vs.sea=t("lowpass",520,.3,.13,.45),vs.wind=t("bandpass",430,2.2,.21,.4),vs.rain=t("highpass",2600,.2,.07,.1)}function da(i,t,e){if(!Te||!pa||document.hidden)return;let n=Hv[i],s=Te.currentTime;if((da.a=(da.a||0)+t)>.5&&(da.a=0,vs.sea.g.gain.setTargetAtTime(n[0],s,1.2),vs.wind.g.gain.setTargetAtTime(n[1],s,1.2),vs.wind.b.frequency.setTargetAtTime(330+n[1]*1500+Math.random()*160,s,1),vs.rain.g.gain.setTargetAtTime(n[2],s,1.2)),i==="sunny"&&e<20&&(Jd-=t)<0){Jd=9+Math.random()*16;for(let r=0;r<3;r++)Un(1250-r*60,.22,.014,"triangle",r*.27,820)}}function Un(i,t,e,n="sine",s=0,r){if(!Te||!pa)return;let a=Te.currentTime+s,o=Te.createOscillator(),l=Te.createGain();o.type=n,o.frequency.setValueAtTime(i,a),r&&o.frequency.exponentialRampToValueAtTime(r,a+t),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(e,a+.012),l.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(l),l.connect(Zi),o.start(a),o.stop(a+t+.03)}function Bh(i,t,e){if(!Te||!pa)return;let n=Te.currentTime,s=Te.createBufferSource(),r=Te.createBiquadFilter(),a=Te.createGain();s.buffer=Ol,r.type="lowpass",r.frequency.setValueAtTime(e,n),r.frequency.exponentialRampToValueAtTime(60,n+i),a.gain.setValueAtTime(t,n),a.gain.exponentialRampToValueAtTime(1e-4,n+i),s.connect(r),r.connect(a),a.connect(Zi),s.start(n,Math.random()),s.stop(n+i)}var qe={tap:()=>Un(620,.07,.05,"triangle"),no:()=>Un(210,.16,.07,"triangle",0,150),coin:()=>{Un(990,.1,.05),Un(1480,.2,.05,"sine",.07)},income:()=>Un(1180,.09,.016),build:()=>{[392,523,659,784].forEach((i,t)=>Un(i,.3,.05,"triangle",t*.08))},hammer:()=>{Bh(.08,.35,1800),setTimeout(()=>Bh(.08,.3,1600),170)},goal:()=>{[523,659,784,1047].forEach((i,t)=>Un(i,.45,.055,"sine",t*.11))},horn:()=>{Un(155,1.1,.09,"sawtooth"),Un(196,1.1,.06,"sawtooth")},warn:()=>{Un(440,.22,.07,"triangle"),Un(349,.32,.07,"triangle",.24)},thunder:()=>setTimeout(()=>Bh(2.6,.7,420),350+Math.random()*900)};var le=i=>document.getElementById(i),Kt=i=>(i<0?"\u2212\u20AC":"\u20AC")+Math.abs(Math.round(i)).toLocaleString("en-GB"),_s=i=>Math.round(i)+"%",ma=new Map,Yn=(i,t)=>{ma.get(i)!==t&&(ma.set(i,t),le(i).textContent=t)},Ji=(i,t)=>ma.get(i)!==t?(ma.set(i,t),le(i).innerHTML=t,!0):!1,Qd={workshop:"wrench",bikes:"bike",konoba:"fork",bakery:"bread",boats:"boat",apartments:"bed"},tp=i=>`<div class="meter"><i class="${i<40?"low":i<70?"mid":""}" style="width:${Math.max(2,i)}%"></i></div>`,_e=(i,t,e="")=>`<div class="kv"><span>${i}</span><b class="${e}">${t}</b></div>`,ep=(i,t)=>`<span class="dial">${t?dn(Zd[i]):`<svg class="i" viewBox="0 0 24 24" style="transform:rotate(${$n[i].deg+180}deg)"><path d="M12 2.5l5 17-5-3.500-5 3.500z" fill="currentColor" stroke="none"/></svg>`}</span>`,Bl=i=>`${i%10+1} ${xs[Math.floor(i/10)%12]}`;function np(i){let t=null,e={food:0,parts:0,mode:"ferry"},n=!1,s=!1,r=()=>i.sim;Ji("h-star",dn("star")),Ji("h-shield",dn("shield")),Ji("h-menu",dn("menu")),le("dock").innerHTML=[["workshop","wrench","Workshop"],["supplies","crate","Supplies"],["storm","wind","Storm"],["ledger","book","Ledger"]].map(([C,F,H])=>`<button data-open="${C}">${dn(F)}<span>${H}</span><small id="d-${C}"></small><i class="dot" id="dot-${C}" hidden></i></button>`).join(""),le("speed").innerHTML=`<button data-act="look" aria-label="Look out to sea">${dn("horizon")}</button>`+[[0,dn("pause")],[1,"1\xD7"],[2,"2\xD7"],[4,"4\xD7"]].map(([C,F])=>`<button data-speed="${C}" aria-label="${C?C+" times speed":"Pause"}">${F}</button>`).join("");let a=(C,F="")=>`<div class="sh"><h2>${C}${F?`<small>${F}</small>`:""}</h2><button class="ib" data-close aria-label="Close">${dn("close")}</button></div>`,o=(C,F,H=!0,ot="")=>`<button class="btn ${H?ot:"off"}" data-act="${F}">${C}</button>`;function l(C,F){let H=r(),ot=H.cond(C),X=H.s.jobs.findIndex(Tt=>Tt.t===C),q=H.jobSpec(C),lt=C==="fleet"?"Service":"Repair",ht=X>=0?H.s.jobs[X]:null,gt=ht?X===0?`In progress, ${_s((1-ht.left/ht.h)*100)}`:`Waiting, ${X+1} in line`:ot>98?"In top shape":`${q.parts} ${q.parts>1?"parts":"part"}${q.cash?`, ${Kt(q.cash)}`:""}, about ${Math.max(1,Math.round(q.hours/ce.workshop.speed[H.lvl("workshop")-1]))} h`;return`<div class="line"><div><b>${Oh[C]} <span style="font-weight:500;color:var(--mute)">${_s(ot)}</span></b>${tp(ot)}<small>${F&&!ht?F+" ":""}${gt}</small></div>${ht||ot>98?"":o(lt,"repair:"+C,H.s.parts>=q.parts&&H.s.cash>=q.cash,"sm").replace("btn off","btn off sm")}</div>`}function c(C){let F=r(),H=F.lvl(C),ot=ce[C],X=F.upgradeCost(C);if(!X)return'<div class="sec"><h3>Top level reached</h3><p>Nothing left to build here.</p></div>';let q=(Tt,jt,$t)=>`<div>${Tt}<b>${jt} <em>\u203A ${$t}</em></b></div>`,lt=H-1,ht=q("Upkeep a day",Kt(ot.upkeep[lt]),Kt(ot.upkeep[H])),gt=C==="bikes"?q("Bikes",ot.fleet[lt],ot.fleet[H])+q("Rate",Kt(ot.rate[lt]),Kt(ot.rate[H]))+ht:C==="konoba"?q("Seats",ot.seats[lt],ot.seats[H])+q("Per guest",Kt(ot.spend[lt]),Kt(ot.spend[H]))+ht+q("Food store",F.foodCap(),F.foodCap()+60):q("Repair speed",ot.speed[lt]+"\xD7",ot.speed[H]+"\xD7")+q("Parts saved",_s(ot.partsOff[lt]*100),_s(ot.partsOff[H]*100))+ht+q("Parts store",F.partsCap(),F.partsCap()+15);return`<div class="sec"><h3>Upgrade to level ${H+1}</h3><div class="up">${gt}</div>${o(`Upgrade <small>${Kt(X)}</small>`,"upgrade:"+C,F.s.cash>=X)}</div>`}let u=C=>{let F=r(),H=F.s.biz[C].price;return`<div class="sec"><h3>Prices</h3><div class="seg">${["Low","Fair","Premium"].map((ot,X)=>{let q=F.s.biz[C].price;F.s.biz[C].price=X;let lt=F.ticket(C);return F.s.biz[C].price=q,`<button class="${X===H?"on":""}" data-act="price:${C}:${X}">${ot}<small>${Kt(lt)}</small></button>`}).join("")}</div><p style="margin:9px 0 0;font-size:14px">${["More guests and happier reviews, less from each.","A steady balance.","More from each guest. Works best with a high star rating."][H]}</p></div>`},f={bikes(){let C=r(),F=C.s.biz.bikes,H=C.s.today,ot=C.usableBikes();return a(ce.bikes.name,`Level ${F.lvl}, ${ce.bikes.fleet[F.lvl-1]} bikes`)+`<div class="sec">${C.s.prep.bikes?_e("Today","Stowed for the storm"):_e("Rented today",`${H.bikes} of ${ot} ready`)}${_e("Earned today",Kt(H.in.bikes||0))}${_e("Upkeep a day",Kt(C.upkeepOf("bikes")))}</div><div class="sec">${l("fleet","Worn bikes stay in the rack.")}${l("bikes")}</div>${u("bikes")}${c("bikes")}`},konoba(){let C=r(),F=C.s.biz.konoba,H=C.s.today;return F.lvl?a(ce.konoba.name,`Level ${F.lvl}, ${C.seats()} seats open`)+`<div class="sec">${_e("Guests today",`${H.guests} of ${Math.floor(C.seats()*1.5)}`)}${_e("Earned today",Kt(H.in.konoba||0))}${_e("Food in store",`${C.s.food} of ${C.foodCap()}`,C.s.food<20?"neg":"")}${_e("Upkeep a day",Kt(C.upkeepOf("konoba")))}${C.s.food<25?o("Order food","open:supplies",!0,"alt"):""}</div><div class="sec">${l("konoba")}</div>${u("konoba")}${c("konoba")}`:a(ce.konoba.name,"For sale")+`<p>A stone tavern right on the Riva, closed since the old owner retired. It earns more than bikes, but every guest eats one unit of food and the kitchen is only as good as your deliveries.</p><div class="up"><div>Seats<b>${ce.konoba.seats[0]}</b></div><div>Per guest<b>${Kt(ce.konoba.spend[0])}</b></div><div>Upkeep a day<b>${Kt(ce.konoba.upkeep[0])}</b></div><div>Open<b>All year</b></div></div>${o(`Buy the Konoba <small>${Kt(ce.konoba.price)}</small>`,"buy:konoba",C.s.cash>=ce.konoba.price)}${C.s.cash<ce.konoba.price?`<p style="margin:10px 0 0">You need ${Kt(ce.konoba.price-C.s.cash)} more.</p>`:""}`},workshop(){let C=r(),F=C.s;return a(ce.workshop.name,`Level ${C.lvl("workshop")}, ${F.jobs.length?F.jobs.length+(F.jobs.length>1?" jobs":" job")+" on the list":"crew is free"}`)+`<div class="sec">${_e("Spare parts",`${F.parts} of ${C.partsCap()}`,F.parts<5?"neg":"")}${F.parts<8?o("Order parts","open:supplies",!0,"alt"):""}</div><div class="sec">${["fleet","riva","workshop","bikes",...C.owned("konoba")?["konoba"]:[]].map(H=>l(H)).join("")}</div>
      <div class="sec"><button class="line hitrow" data-act="hand"><div><b>Island hand</b><small>${Kt(Fl)} a day. Starts repairs by himself each morning and covers for you on van runs.</small></div><span class="sw ${F.hand?"on":""}"></span></button></div>${c("workshop")}`},supplies(){let C=r(),F=C.s,H=e,ot=C.orderCost(H.mode,H.food,H.parts),X=H.food+H.parts>0,q=C.ferryEta(),lt=C.forecast(),ht=lt[q],gt=ht.k==="bura"||ht.k==="storm",Tt={food:C.foodCap()-F.food-C.incoming("food"),parts:C.partsCap()-F.parts-C.incoming("parts")},jt=(Bt,ae,Qt,it)=>`<div class="line">${dn(Qt)}<div><b>${ae}</b><small>${F[Bt]} of ${Bt==="food"?C.foodCap():C.partsCap()} in store${C.incoming(Bt)?`, ${C.incoming(Bt)} on the way`:""}. ${Kt(Yi[Bt][H.mode])} each</small></div><div class="step" style="flex:none"><button data-act="cart:${Bt}:${-it}" aria-label="Less">\u2212</button><b>${H[Bt]}</b><button data-act="cart:${Bt}:${it}" aria-label="More">+</button></div></div>`;H.food=Math.max(0,Math.min(H.food,Tt.food)),H.parts=Math.max(0,Math.min(H.parts,Tt.parts));let $t=H.mode==="ferry"?gt?`<p style="color:#ffc6b3">${$n[ht.k].name} is forecast for the delivery day${ht.sure<100?` (${ht.sure}%)`:""}. A cancelled ferry is refunded, but the goods will not come.</p>`:`<p>Arrives ${q===1?"tomorrow":"in 2 days"} at 10:00. ${ht.k==="jugo"?"Jugo may delay it by a day.":"Bura cancels the ferry."}</p>`:`<p>${C.wild?"No ferry today, so the van cannot leave the island.":`Lower prices and stock right away. You are gone for a day: the village runs at ${F.hand?85:50}%.`}</p>`;return a("Supplies","Everything here comes across the sea")+`<div class="seg"><button class="${H.mode==="ferry"?"on":""}" data-act="mode:ferry">Ferry delivery<small>${Kt(Yi.ferryFee)} fee</small></button><button class="${H.mode==="van"?"on":""}" data-act="mode:van">Mainland van run<small>${Kt(Yi.vanTrip)} trip</small></button></div><div style="padding:8px 0">${jt("food","Food","fork",10)}${jt("parts","Spare parts","gear",4)}</div>${$t}${o(X?`${H.mode==="ferry"?"Place order":"Send the van"} <small>${Kt(ot)}</small>`:"Choose food or parts","order",X&&F.cash>=ot&&!(H.mode==="van"&&(C.wild||F.van>0)))}${F.orders.length?`<div class="sec" style="margin-top:14px"><h3>On the way</h3>${F.orders.map(Bt=>_e([Bt.food&&Bt.food+" food",Bt.parts&&Bt.parts+" parts"].filter(Boolean).join(", "),Bl(Bt.day)+(Bt.late?", late":""))).join("")}</div>`:""}`},storm(){let C=r(),F=C.s,H=C.forecast(),ot=C.prepIds(),X=ot.every(ht=>F.prep[ht]),q=ot.filter(ht=>!F.prep[ht]).reduce((ht,gt)=>ht+gs[gt].cost,0),lt=H[1].k==="bura"||H[1].k==="storm";return a("Storm watch",`Bay condition ${_s(C.integrity())}`)+`<div class="days">${H.map((ht,gt)=>`<div class="w-${ht.k}">${ep(ht.k)}<b>${$n[ht.k].name}</b><small>${["Today","Tomorrow",ht.sure+"% sure"][gt]}</small><small>${$n[ht.k].kts} kn ${$n[ht.k].from}</small></div>`).join("")}</div><p style="margin:12px 0 4px">${$n[lt?H[1].k:H[0].k].text}</p>
      <div class="sec">${ot.map(ht=>`<button class="line hitrow" data-act="prep:${ht}"><div><b>${gs[ht].name}</b><small>${Kt(gs[ht].cost)}. ${gs[ht].text}</small></div><span class="sw ${F.prep[ht]?"on":""}"></span></button>`).join("")}<p style="font-size:14px;margin:6px 0 12px">Damage starts at 9:00. The crew opens everything again on the first calm morning.</p>
      ${X?o("Everything is secured","none",!1):(()=>{let ht=jt=>o(`Secure everything now <small>${Kt(q)}</small>`,"prepall",!0,jt),gt=jt=>o(F.plan?"Planned for 23:00. Tap to cancel":`Secure tonight at 23:00 <small>${Kt(q)}</small>`,"plan",!0,jt),Tt='<div style="height:8px"></div>';return C.wild?ht("")+Tt+gt("alt"):gt("")+Tt+ht("alt")})()}</div><div class="sec">${l("riva","A damaged Riva keeps guests away.")}</div>`},ledger(){let C=r(),F=C.s,H=F.today,ot={bikes:"Bike rentals",konoba:"Konoba",goals:"Goal rewards",refund:"Refunds",loan:"Bank loan",invest:"Upgrades",repairs:"Repairs",supplies:"Supplies",storm:"Storm prep",upkeep:"Upkeep",wages:"Wages"},X=Object.entries(H.in).map(([lt,ht])=>_e(ot[lt],"+"+Kt(ht))).join("")+Object.entries(H.out).map(([lt,ht])=>_e(ot[lt],"\u2212"+Kt(ht),"neg")).join(""),q=C.summer?_e("Days until winter",C.daysToWinter())+_e("Winter upkeep, 60 days",Kt(C.upkeep()*.76*60)):_e("Days until 1 May",C.daysToSummer())+_e("Cash lasts at this upkeep",F.cash>0?Math.floor(F.cash/C.upkeep())+" days":"Overdrawn",F.cash/C.upkeep()<C.daysToSummer()?"neg":"");return a("Ledger",`${Bl(F.day)}, year ${C.year}`)+`<div class="sec">${_e("In the bank",Kt(F.cash),F.cash<0?"neg":"")}${_e("Due at midnight","\u2212"+Kt(C.upkeep()))}${q}${F.loan?_e("Loan, days left",F.loan):""}</div><div class="sec"><h3>Today</h3>${X||"<p>Nothing booked yet.</p>"}</div>${F.months.length?`<div class="sec"><h3>By month</h3>${h(F.months.slice(-12))}</div>`:""}${!F.loanUsed&&F.cash<600?`<div class="sec"><h3>Bank loan</h3><p>\u20AC3,000 now, \u20AC50 a day for 80 days. Only once.</p>${o("Take the loan","loan",!0,"alt")}</div>`:""}<div class="sec log"><h3>Harbour log</h3>${F.log.slice(0,14).map(lt=>`<div class="${lt.tone}"><span>${lt.d%10+1} ${xs[Math.floor(lt.d/10)%12].slice(0,3)}</span>${lt.text}</div>`).join("")||"<p>Quiet so far.</p>"}</div>`},rep(){let C=r(),F=C.s.rep;return a("Reputation","More stars bring more guests")+`<div class="line"><div class="stars">${[1,2,3,4,5].map(H=>dn("star",F>=H-.25?"f":"")).join("")}</div><b style="font-size:22px">${F.toFixed(1)}</b></div><div class="sec">${C.repParts().map(([H,ot])=>`<div class="kv" style="padding-bottom:0"><span style="color:var(--txt)">${H}</span><b>${_s(ot*100)}</b></div>${tp(ot*100)}`).join("")}${C.s.today.lost?`<p>${C.s.today.lost} guests turned away today.</p>`:""}</div>`},goal(){let C=r().goal();return C?a(C.t,`Reward ${Kt(C.reward)}`)+`<p>${C.d}</p>${o({supplies:"Open supplies",bikes:"Open the bike shop",storm:"Open storm watch",konoba:"Go to the Konoba",workshop:"Open the Workshop",rep:"See what guests think",ledger:"Open the ledger"}[C.open],"open:"+C.open)}`:a("All goals reached","The bay is yours")+"<p>More of the village opens in the next version.</p>"},menu(){let C=i.opts;return a("Menu",`SeaPalace ${i.version}`)+`<div class="sec"><button class="line hitrow" data-act="opt:sound"><div><b>Sound</b><small>Sea, wind and weather</small></div><span class="sw ${C.sound?"on":""}"></span></button><button class="line hitrow" data-act="opt:hold"><div><b>Pause while a panel is open</b><small>Plan in peace. Turn off for a harder game.</small></div><span class="sw ${C.hold?"on":""}"></span></button></div>
      <div class="sec"><h3>Graphics</h3><div class="seg">${["low","medium","high"].map(F=>`<button class="${C.q===F?"on":""}" data-act="q:${F}">${F[0].toUpperCase()+F.slice(1)}</button>`).join("")}</div><p style="margin:9px 0 0;font-size:14px">Resolution adapts by itself to keep the picture smooth. Changing this reloads the game, your progress is saved.</p><div style="height:10px"></div>${o("Run speed test <small>35 seconds</small>","bench",!0,"alt")}</div>
      <div class="sec"><h3>How the bay works</h3><p>From May to October guests come and money flows. From November to April the bay is empty, upkeep goes on and the storms arrive. Read the forecast, secure the bay before Bura, and keep enough cash and spare parts for the winter.</p></div>
      <div class="sec"><a class="rx" href="https://raxdev-apps.github.io/" target="_blank" rel="noopener"><strong>RX</strong><span><b>More from RAXDEV</b><br>Games, apps and tools</span></a></div>${o("Start over","restart",!0,"alt")}<p style="font-size:13px;margin:14px 0 0;color:var(--mute)">Map data \xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" style="color:inherit">OpenStreetMap contributors</a>. Heights from <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noopener" style="color:inherit">Terrain Tiles</a>. Stone and roof materials from <a href="https://polyhaven.com" target="_blank" rel="noopener" style="color:inherit">Poly Haven</a>.</p>`}};for(let C of Object.keys(dr))f[C]=()=>a(dr[C].name,"Boarded up for now")+`<p>${dr[C].text}</p><p>Opens in the next version of the village.</p>`;function h(C){let F=Math.max(1,...C.map(H=>Math.max(H.i,H.e)));return`<div class="bars">${C.map(H=>`<div title="${xs[H.k%12]}: in ${Kt(H.i)}, out ${Kt(H.e)}"><i style="height:${H.i/F*100}%"></i><i style="height:${H.e/F*100}%"></i></div>`).join("")}</div><div class="xl">${C.map(H=>`<span>${xs[H.k%12].slice(0,C.length>7?1:3)}</span>`).join("")}</div><div class="key"><span>Income</span><span>Running costs</span></div>`}function p(C){if(!f[C])return;let F=t===C;t=C,C==="supplies"&&!F&&M(),ma.delete("sheet-in"),Ji("sheet-in",f[C]()),le("sheet-in").scrollTop=0,le("sheet").classList.add("open"),le("sheet").setAttribute("aria-hidden","false"),document.querySelectorAll("#dock button").forEach(H=>H.classList.toggle("on",H.dataset.open===C)),i.onPanel(C)}function x(){t&&(t=null,le("sheet").classList.remove("open"),le("sheet").setAttribute("aria-hidden","true"),document.querySelectorAll("#dock .on").forEach(C=>C.classList.remove("on")),i.onPanel(null))}function M(){let C=r(),F=C.s;e.mode="ferry";let H=C.owned("konoba")?Math.min(C.foodCap()-F.food-C.incoming("food"),Math.ceil(Math.min(C.demand("konoba","sunny"),ce.konoba.seats[C.lvl("konoba")-1]*1.5)*2.5)-F.food-C.incoming("food")):0;for(e.food=Math.max(0,Math.round(H/10)*10),e.parts=Math.max(0,Math.min(C.partsCap()-F.parts-C.incoming("parts"),12-F.parts-C.incoming("parts"))),e.parts=Math.ceil(e.parts/4)*4;C.orderCost("ferry",e.food,e.parts)>F.cash&&e.food+e.parts>0;)e.food>=10?e.food-=10:(e.food=0,e.parts=Math.max(0,e.parts-4))}function m(){if(!t)return;if(n){s=!0;return}let C=le("sheet-in").scrollTop;Ji("sheet-in",f[t]())&&(le("sheet-in").scrollTop=C)}function d(C){let F=r(),[H,ot,X]=C.split(":"),q={ok:!0};if(H==="open")return p(ot);if(H==="cart"){let lt=ot==="food"?F.foodCap()-F.s.food-F.incoming("food"):F.partsCap()-F.s.parts-F.incoming("parts"),ht=e[ot];e[ot]=Math.max(0,Math.min(lt,e[ot]+ +X)),ht===e[ot]&&+X>0?q={ok:!1,msg:"The store has no more room."}:qe.tap()}else if(H==="mode")e.mode=ot,qe.tap();else if(H==="order")q=F.order(e.mode,e.food,e.parts),q.ok&&(e.food=e.parts=0);else if(H==="repair")q=F.repair(ot);else if(H==="upgrade")q=F.upgrade(ot);else if(H==="buy")q=F.buy(ot);else if(H==="price")q=F.setPrice(ot,+X);else if(H==="prep")q=F.prepare(ot,!F.s.prep[ot]);else if(H==="prepall")q=F.prepareAll();else if(H==="plan")q=F.planNight();else if(H==="hand")q=F.toggleHand();else if(H==="bench"){i.startBench();return}else if(H==="copybench"){let lt=le("bench-t");(navigator.clipboard?navigator.clipboard.writeText(lt.textContent):Promise.reject()).then(()=>b("Result copied"),()=>{let ht=getSelection(),gt=document.createRange();lt.style.userSelect="text",lt.style.webkitUserSelect="text",gt.selectNodeContents(lt),ht.removeAllRanges(),ht.addRange(gt),b("Select and copy the text")});return}else if(H==="look"){x(),i.look(),qe.tap();return}else if(H==="loan")q=F.takeLoan(),q.ok&&S();else if(H==="opt"||H==="q")i.setOpt(H==="q"?"q":ot,H==="q"?ot:!i.opts[ot]),qe.tap();else if(H==="restart"){_('<h2>Start over?</h2><p>This deletes your bay and begins again on 1 May. It cannot be undone.</p><button class="btn" data-act="closemodal">Keep my bay</button><button class="btn alt" data-act="wipe">Delete and start over</button>');return}else if(H==="closemodal")S();else if(H==="wipe"){S(),x(),i.newGame();return}else if(H==="play"){i.play(ot==="new");return}q.msg&&b(q.msg,q.ok?"":"bad"),!q.ok&&q.msg&&qe.no(),m(),A()}addEventListener("pointerdown",()=>{n=!0,i.unlock()},!0);let y=()=>{n=!1,s&&(s=!1,setTimeout(m,60))};addEventListener("pointerup",y,!0),addEventListener("pointercancel",y,!0),document.addEventListener("click",C=>{let F=C.target.closest("[data-act],[data-open],[data-close],[data-speed]");F&&(F.dataset.act?d(F.dataset.act):"close"in F.dataset?(qe.tap(),x()):F.dataset.speed?(qe.tap(),i.setSpeed(+F.dataset.speed)):(qe.tap(),t===F.dataset.open?x():p(F.dataset.open)))}),addEventListener("keydown",C=>{C.key==="Escape"?x():C.key===" "&&C.target===document.body?(C.preventDefault(),i.setSpeed(i.speed?0:i.last||1)):"124".includes(C.key)&&i.mode==="play"&&C.key.length===1&&i.setSpeed(+C.key)});function b(C,F=""){let H=document.createElement("div");H.className="toast "+F,H.textContent=C;let ot=le("toasts");for(;ot.children.length>1;)ot.firstChild.remove();ot.append(H),setTimeout(()=>H.remove(),2900)}function _(C){le("modal").innerHTML=`<div class="card" role="dialog" aria-modal="true">${C}</div>`,le("modal").hidden=!1,i.onModal(!0)}function S(){le("modal").hidden||(le("modal").hidden=!0,i.onModal(!1))}function w(){let C=r(),F=C.upkeep()*60,H=C.s.cash;_(`<h2>Winter is here</h2><p>The last guests are gone. Until 1 May the bay lives on savings, and most of the storms come now.</p><div class="sec">${_e("In the bank",Kt(H))}${_e("Upkeep, 60 days","\u2212"+Kt(F))}${_e("Left for repairs",Kt(H-F),H<F?"neg":"")}${_e("Spare parts",C.s.parts)}</div><p>${H<F?"You are short. The Konoba still feeds the locals, and the bank lends once.":"You can make it, if you secure the bay before each Bura."}</p><button class="btn" data-act="closemodal">Into the winter</button>`)}function I(C){let F=r(),H=F.s.months.slice(-12),ot=X=>H.reduce((q,lt)=>q+lt[X],0);_(`<h2>Year ${C} survived</h2><p>It is 1 May. The first ferry with guests is on its way.</p>${h(H)}<div class="sec" style="margin-top:14px">${_e("Income",Kt(ot("i")))}${_e("Running costs","\u2212"+Kt(ot("e")))}${_e("Invested in the village","\u2212"+Kt(ot("x")))}${_e("In the bank",Kt(F.s.cash))}${_e("Storm days so far",F.s.stats.survived)}${_e("Reputation",F.s.rep.toFixed(1)+" stars")}</div><button class="btn" data-act="closemodal">Start year ${C+1}</button>`)}function v(C,F){let H=Math.min(...C.map(X=>X.fps)),ot=H>=55?"Smooth everywhere":H>=40?"Good, with room to improve":H>=28?"Playable, but not smooth":"Too slow on this device";_(`<h2>${ot}</h2><p>Average frames per second, and the slowest one percent.</p><div class="sec">${C.map(X=>_e(X.n,`${Math.round(X.fps)} <span style="color:var(--mute);font-weight:500">/ ${Math.round(X.low)}</span>`,X.fps<40?"neg":"")).join("")}</div><pre id="bench-t"></pre><button class="btn" data-act="copybench">Copy result</button><button class="btn alt" data-act="closemodal">Back to the bay</button>`),le("bench-t").textContent=[`SeaPalace ${i.version} speed test`,...C.map(X=>`${X.n}: ${Math.round(X.fps)} fps, low ${Math.round(X.low)}`),`Graphics: ${F.q}, ${F.fx}`,`Picture: ${F.size}, scale ${F.scale}`,`Load: ${F.calls[0]} calls, ${Math.round(F.calls[1]/1e3)}k triangles`,`GPU: ${F.gpu}`,`Device: ${F.device}`].join(`
`)}function E(){let C=r();_(`<h2>The bank has closed the account</h2><p>You are ${Kt(-C.s.cash)} overdrawn on ${Bl(C.s.day)}, year ${C.year}. The limit is ${Kt(1500)}.</p>${C.s.loanUsed?"":'<button class="btn" data-act="loan">Take a \u20AC3,000 loan and go on</button>'}<button class="btn ${C.s.loanUsed?"":"alt"}" data-act="wipe">Start again on 1 May</button>`)}function A(){let C=r(),F=C.s,H=F.today,ot=C.hour,X=Tt=>Object.values(Tt).reduce((jt,$t)=>jt+$t,0),q=X(H.in)-(H.in.loan||0)-X(H.out)+(H.out.invest||0);Yn("h-cash",Kt(F.cash)),Yn("h-net",q?(q>0?"+":"")+Kt(q):"today"),le("h-net").classList.toggle("neg",q<0),le("h-cash").classList.toggle("neg",F.cash<0),Yn("h-rep",F.rep.toFixed(1));let lt=C.integrity();Yn("h-int",_s(lt)),le("h-int").parentNode.classList.toggle("bad",lt<60),Yn("h-date",Bl(F.day)),Yn("h-time",`${String(Math.floor(ot%24)).padStart(2,"0")}:00`),Yn("h-season",C.summer?`${C.daysToWinter()} days to winter`:`${C.daysToSummer()} days to summer`);let ht=C.forecast();Ji("fc",ht.map((Tt,jt)=>`<span class="w-${Tt.k}">${ep(Tt.k)}<span><small>${jt===0?$n[Tt.k].kts+" kn":jt===1?"Tomorrow":Tt.sure+"% likely"}</small><b>${Tt.k==="storm"?"Storm":$n[Tt.k].name}</b></span></span>`).join(""));let gt=C.goal();Ji("goal",gt?`${dn("flag")}<span><b>${gt.t}</b><small>Reward ${Kt(gt.reward)}</small></span>`:`${dn("check")}<span><b>All goals reached</b></span>`),Yn("d-workshop",F.jobs.length?`${F.jobs.length} ${F.jobs.length>1?"jobs":"job"}`:"Free"),Yn("d-supplies",C.owned("konoba")?`${F.food} / ${F.parts}`:`${F.parts} parts`),Yn("d-storm",C.prepIds().every(Tt=>F.prep[Tt])?"Secured":F.plan?"23:00":"Open"),Yn("d-ledger",Kt(-C.upkeep())+"/d"),le("dot-supplies").hidden=!(C.owned("konoba")&&F.food+C.incoming("food")<20||F.parts+C.incoming("parts")<3),le("dot-storm").hidden=!(!C.prepIds().every(Tt=>F.prep[Tt])&&!F.plan&&ht.slice(0,2).some(Tt=>Tt.k==="bura"||Tt.k==="storm")),le("dot-workshop").hidden=!["riva","workshop","bikes",...C.owned("konoba")?["konoba"]:[]].some(Tt=>C.cond(Tt)<60&&!F.jobs.some(jt=>jt.t===Tt)),R(ht)}function R(C){let F=r(),H=F.s,ot=F.prepIds().every(ht=>H.prep[ht])||H.plan,X=C[0].k==="bura"||C[0].k==="storm"?0:C[1].k==="bura"||C[1].k==="storm"?1:-1,q=X>=0&&!ot&&!(X===0&&F.hour>20)&&!t,lt=le("alert");lt.hidden===q&&(lt.hidden=!q),q&&(lt.classList.toggle("storm",C[X].k==="storm"),Ji("alert",`${dn("warn")}<p><b>${$n[C[X].k].name} ${X?"tomorrow":"is here"}</b>${X?"Secure the bay tonight.":"Damage grows by the hour."}</p>${X?'<button class="btn sm" data-act="plan">Secure tonight</button>':'<button class="btn sm" data-act="prepall">Secure now</button>'}`))}function U(){let C=r();le("needle").style.left=((C.s.day%120+C.s.tick/40)/120*100).toFixed(2)+"%"}function k(C){document.querySelectorAll("#speed button").forEach(F=>F.classList.toggle("on",+F.dataset.speed===C))}let L={},z={x:0,y:0,on:!1};for(let C of Object.keys(Qd)){let F=document.createElement("button");F.className="pin",F.dataset.open=C,F.setAttribute("aria-label",(ce[C]||dr[C]).name),le("pins").append(F),L[C]={el:F,k:""}}function Y(){let C=r(),F=C.s;for(let H in L){let ot="",X=Qd[H],q=0;dr[H]?(ot="locked",X="lock"):C.owned(H)?((F.biz[H].cond<60||H==="bikes"&&C.cond("fleet")<45||H==="konoba"&&F.food<10)&&(ot="need"),H==="workshop"&&F.jobs.length&&(q=Math.round((1-F.jobs[0].left/F.jobs[0].h)*12)/12||.04)):(ot=F.cash>=ce[H].price?"sale":"locked",X=ot==="sale"?"fork":"lock");let lt=ot+X+q;L[H].k!==lt&&(L[H].k=lt,L[H].el.className="pin "+ot,L[H].el.innerHTML=`<span>${dn(X)}</span>${q?`<i><svg viewBox="0 0 42 42"><circle cx="21" cy="21" r="19.500" pathLength="100" stroke-dasharray="${q*100} 100"/></svg></i>`:""}`)}}function J(C){for(let F in L){let H=L[F];C.project(F,z),z.on!==H.on&&(H.on=z.on,H.el.style.display=z.on?"":"none"),z.on&&(H.el.style.transform=`translate3d(${z.x.toFixed(1)}px,${z.y.toFixed(1)}px,0)`)}}let rt=Array.from({length:6},()=>{let C=document.createElement("div");return C.className="pop",le("fx").append(C),C}),$=0,nt={};function st(C,F){nt[C]=(nt[C]||0)+F}function bt(C){for(let F in nt){if(C.project(F,z),z.on){let H=rt[$++%rt.length];H.innerHTML=`<b>+${Kt(nt[F])}</b>`,H.style.opacity=1,H.style.transform=`translate3d(${z.x+14}px,${z.y-34}px,0)`,qe.income()}delete nt[F]}}return{benchResult:v,show:p,hide:x,refresh:m,hud:A,toast:b,modal:_,closeModal:S,winter:w,year:I,over:E,needle:U,speed:k,pinState:Y,placePins:J,income:st,flushPops:bt,get open(){return t},get modalOpen(){return!le("modal").hidden},title(C){le("title").classList.remove("boot"),le("t-act").innerHTML=C?`<button class="btn" data-act="play">Continue <small>${C}</small></button><button class="btn alt" data-act="restart">New game</button>`:'<button class="btn" data-act="play:new">Open the bay</button>'},enter(){le("title").classList.add("gone"),setTimeout(()=>{le("title").hidden=!0},520);for(let C of["hud","low","dock","pins"])le(C).hidden=!1},bar(C){le("t-bar").style.transform=`scaleX(${C})`}}}var op="seapalace.save.v1",lp="seapalace.settings",cp=i=>{try{return JSON.parse(localStorage.getItem(i))}catch{return null}},hp=(i,t)=>{try{localStorage.setItem(i,JSON.stringify(t))}catch{}},Yt={version:"0.4.0",mode:"title",speed:1,last:1,held:!1,modal:!1,opts:Object.assign({sound:!0,hold:!0,q:Xd()},cp(lp)||{}),bench:null,startBench:$v,sim:null,look:()=>Le.lookOut(),unlock:Kd,setSpeed:Wl,setOpt:Xv,newGame:Kv,play:up,onPanel:qv,onModal:Jv},Le,de,ga=0,Vl=0,ip=0,sp=0,rp=0;function Hh(){Yt.sim.on((i,t)=>{i==="income"?de.income(t.id,t.v):i==="note"?t.tone!=="info"&&de.toast(t.text,t.tone==="good"?"good":t.tone==="bad"?"bad":""):i==="goal"?(qe.goal(),de.toast(`${t.g.t}: done. +\u20AC${t.g.reward}`,"good")):i==="warning"?(qe.warn(),Yt.speed>1&&Wl(1)):i==="ferry"?qe.horn():i==="repaired"?qe.hammer():qe[i]&&qe[i](),i==="winter"&&de.winter(),i==="year"&&de.year(t.year),i==="over"&&de.over(),(i==="newday"||i==="build")&&Ki()})}function Ki(){Yt.mode==="play"&&hp(op,Yt.sim.s)}function Wl(i){Yt.speed=i,i&&(Yt.last=i),de.speed(i)}function Xv(i,t){Yt.opts[i]=t,hp(lp,Yt.opts),i==="sound"&&kh(t),i==="q"&&(Ki(),location.reload()),de.refresh()}function qv(i){Yt.held=!!i&&Yt.opts.hold,i?Le.focus({storm:"none",supplies:"none"}[i]||i,!0):Yt.mode==="play"&&Le.home()}var Hl=[["Whole bay, midday",12,"sunny"],["Waterfront, afternoon",15.5,"sunny"],["Street close up",11,"sunny"],["Mega storm",14,"storm"],["Sunset over the sea",19.6,"sunny"]];function $v(){de.closeModal(),de.hide(),Yt.bench={i:0,t:-.7,ms:[],out:[]},document.body.classList.add("bench")}function Yv(i){let t=Yt.bench;if(t){if(t.t+=i/1e3,t.t>0&&t.ms.push(i),t.t>=6){let e=t.ms.slice().sort((s,r)=>s-r),n=e.reduce((s,r)=>s+r,0)/e.length;if(t.out.push({n:Hl[t.i][0],fps:1e3/n,low:1e3/e[Math.min(e.length-1,Math.floor(e.length*.99))]}),t.ms=[],t.t=-.7,++t.i>=Hl.length)return Zv()}Le.fly(t.i,Math.max(0,Math.min(1,t.t/6)))}}function Zv(){let i=Yt.bench.out;Yt.bench=null,document.body.classList.remove("bench"),Le.home(!0);let t=Le.renderer.domElement;de.benchResult(i,{device:(navigator.userAgent.match(/\(([^)]+)\)/)||[])[1]||"",gpu:Le.gpu(),size:`${t.width} \xD7 ${t.height}`,scale:Math.round(Le.scale*100)+"%",q:Yt.opts.q,fx:Le.fx,calls:Le.calls()})}function Jv(i){Yt.modal=i}function Kv(){Yt.sim=new fr,Hh(),Yt.mode==="title"?up(!0):(Ki(),Wl(1),de.hud(),de.pinState(),Le.home())}function up(i){i&&(Yt.sim=new fr,Hh()),Yt.mode="play",de.enter(),de.hud(),de.pinState(),Wl(1),Le.home(),Ki(),Yt.sim.s.over&&de.over()}var Gl={hour:9,wx:"sunny",crowd:0,riders:0,parked:0,tables:0,diners:0,beach:0,sails:0,yacht:!1,ferry:!0,small:!0,pace:1,moored:0,spin:!1,biz:{workshop:{},bikes:{},konoba:{}}},jv={sunny:1,jugo:.6,bura:.14,storm:.02},zl=(i,t,e,n)=>Math.max(0,Math.min(1,(i-t)/n,(e-i)/n));function Qv(i,t){let e=Yt.sim,n=e.s,s=Yt.mode==="title"||!!Yt.bench,r=Yt.bench?Hl[Yt.bench.i][1]:s?18.7:Fh(Math.min(.9999,(n.tick+i)/40)),a=Yt.bench?Hl[Yt.bench.i][2]:s?"sunny":e.weather,o=s?3:e.month,l=Gl,c=jv[a],u=Nh[o];l.hour=r,l.wx=a,l.spin=s&&!Yt.bench,l.pace=s?4:Math.max(1,t),l.crowd=s?.8:(.05+u*.95)*c*zl(r,6.5,24.5,2.5)*(.6+n.rep*.08);let f=ce.bikes.fleet[n.biz.bikes.lvl-1],h=s?5:r>8&&r<19&&!n.prep.bikes?Math.min(8,Math.ceil(n.today.bikes*.6)):0;l.riders=h,l.parked=n.prep.bikes||a==="storm"?0:Math.max(0,f-(r<19?n.today.bikes:0));let p=s?3:n.biz.konoba.lvl,x=p&&!n.prep.konoba;l.tables=x?[0,4,6,8,10,12][p]:0,l.diners=s?12:x?Math.min(l.tables*2,Math.round(e.demand("konoba")/4*(zl(r,17.8,23.6,1)+.4*zl(r,11.8,14.8,.6)))):0,n.food<=0&&!s&&(l.diners=0),l.beach=u*(a==="sunny"?1:a==="jugo"?.2:0)*zl(r,8.5,20,1.6),u<.3&&(l.beach=0),l.sails=a==="sunny"?Math.round(u*3):a==="jugo"?Math.round(u*1.5):0,l.moored=Math.min(1,u*1.1+.04)*(a==="storm"?.35:a==="bura"?.6:1),l.yacht=s||u>.9&&a==="sunny"&&n.rep>3.4,l.ferry=a==="sunny"||a==="jugo",l.small=s||!n.prep.riva;for(let M in l.biz){let m=l.biz[M];m.lvl=s?Math.max(1,n.biz[M].lvl):n.biz[M].lvl,m.cond=s?100:n.biz[M].cond,m.stowed=M==="konoba"?n.prep.konoba:n.prep.bikes}return l}var zh=24/40;function Vh(i,t){let e=Yt.mode==="play"&&!Yt.held&&!Yt.modal&&!Yt.bench&&Yt.speed>0&&!Yt.sim.s.over,n=e?Yt.speed:0;if(e){ga+=i*n;let s=0;for(;ga>=zh&&s++<8;)if(ga-=zh,Yt.sim.tickOnce(),Yt.modal||Yt.sim.s.over){ga=0;break}}Le.update(i,Qv(ga/zh,n),t),da(Gl.wx,i,Gl.hour),Yt.mode==="play"&&(de.placePins(Le),(ip+=i)>.25&&(ip=0,de.hud(),de.pinState(),de.needle(),de.refresh()),(sp+=i)>.45&&(sp=0,de.flushPops(Le)),(rp+=i)>20&&(rp=0,Ki()))}function fp(i){if(requestAnimationFrame(fp),Yt.frozen)return;let t=i-Vl;Vl=i,Le.adapt(t),Yv(t),Vh(Math.min(.05,t/1e3)),Le.render()}document.addEventListener("visibilitychange",()=>{document.hidden&&Ki(),Vl=performance.now()});addEventListener("pagehide",Ki);async function t_(){let i=()=>new Promise(n=>{let s=setTimeout(n,60);requestAnimationFrame(()=>setTimeout(()=>{clearTimeout(s),n()},0))});document.getElementById("title").classList.add("boot"),document.documentElement.classList.toggle("hq",Yt.opts.q==="high"&&!matchMedia("(pointer:coarse)").matches),kh(Yt.opts.sound);let t=cp(op);Yt.sim=new fr(t&&t.v===1?t:null),de=np(Yt),Hh(),de.bar(.3),await i();try{Le=await qd(document.getElementById("world"),Yt.opts.q,"map/",n=>de.bar(.3+n*.45))}catch(n){console.error(n),document.getElementById("t-line").textContent=/map|fetch|webp|png/i.test(n.message)?"The map could not be loaded. Check the connection and reload.":"This device cannot show 3D graphics. Try another browser, or turn on hardware acceleration.",document.getElementById("t-act").innerHTML="";return}Le.onPick=n=>{Yt.mode==="play"&&(n?(qe.tap(),de.show(n)):de.hide())},Le.onBolt=qe.thunder;let e=Le.renderer.domElement;e.addEventListener("webglcontextlost",n=>{n.preventDefault(),Ki()}),e.addEventListener("webglcontextrestored",()=>location.reload()),de.bar(.8),await i(),Vh(.016,!0),Le.render(),de.bar(1),await i(),de.title(t&&t.v===1?`${t.day%10+1} ${xs[Math.floor(t.day/10)%12]}, year ${Math.floor(t.day/120)+1}`:""),Vl=performance.now(),location.hash==="#test"&&(Yt.frozen=!0,window.SP={app:Yt,get eng(){return Le},ui:de,step:Vh,view:Gl}),requestAnimationFrame(fp)}t_();})();
