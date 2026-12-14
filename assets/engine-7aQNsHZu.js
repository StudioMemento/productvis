const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DRACOLoader-C_7S0_27.js","assets/index-mf6K_1Bf.js","assets/index-BRKGiPIB.css"])))=>i.map(i=>d[i]);
import{e as eu,v as yo,s as ma,h as ta,a as gl,n as tu,c as pc,C as vl,F as ld,b as cd,d as hd,E as Mn,D as mc,f as ud,g as dd,i as fd,r as pd,j as md,k as ys,l as gd,m as vd,_ as gc,o as Ms,p as vc,q as dr,t as _c,u as _d,w as xd,x as yd,y as Md,z as Sd,A as bd,B as wd}from"./index-mf6K_1Bf.js";function Td(s,e){let t=null,i=-1/0,n=null;function r(){clearTimeout(n),n=null,e.clear()}function a(f){r(),t=e.enabled()&&f.isPrimary!==!1&&f.button===0?{id:f.pointerId,x:f.clientX,y:f.clientY,tolerance:f.pointerType==="touch"?8:5}:null}const o=f=>t&&t.id===f.pointerId&&Math.hypot(f.clientX-t.x,f.clientY-t.y)<=t.tolerance;function l(f){const m=o(f)&&e.enabled()&&f.button===0;t=null,m&&e.pick(f,e.focusing()&&!e.simple()?"focus":"select")}function c(){t=null,r()}function h(f){if(t&&!o(f)&&(t=null),f.pointerType!=="mouse"||f.buttons||!e.enabled()||e.dragging()||e.focusing())return;e.move(f.clientX,f.clientY),clearTimeout(n);const m=()=>{n=null,e.enabled()&&!e.dragging()&&!e.focusing()&&(i=performance.now(),e.pick(f,"hover"))},x=90-(performance.now()-i);x<=0?m():n=setTimeout(m,x)}function u(f){!e.simple()&&e.enabled()&&f.button===0&&e.pick(f,"focus")}const d={pointerdown:a,pointermove:h,pointerup:l,pointercancel:c,pointerleave:c,lostpointercapture:c,dblclick:u};for(const[f,m]of Object.entries(d))s.addEventListener(f,m);return()=>{clearTimeout(n);for(const[f,m]of Object.entries(d))s.removeEventListener(f,m)}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _l="186",ts={ROTATE:0,DOLLY:1,PAN:2},jn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ed=0,xc=1,Ad=2,Hs=1,Rd=2,Os=3,Ri=0,wt=1,ft=2,vi=0,Vs=1,bn=2,yc=3,Mc=4,Cd=5,$n=100,Pd=101,Id=102,Dd=103,Ld=104,Ud=200,Nd=201,Fd=202,Od=203,iu=204,nu=205,Bd=206,zd=207,kd=208,Hd=209,Vd=210,Gd=211,Wd=212,Xd=213,qd=214,Mo=0,So=1,bo=2,Ys=3,wo=4,To=5,Eo=6,Ao=7,xl=0,Yd=1,Kd=2,Ei=0,yl=1,Ml=2,Sl=3,Ks=4,bl=5,ga=6,va=7,Sc="attached",Zd="detached",su=300,wn=301,rs=302,Pa=303,Ia=304,_a=306,Ci=1e3,gi=1001,ia=1002,bt=1003,ru=1004,Bs=1005,ot=1006,Xr=1007,li=1008,oi=1009,au=1010,ou=1011,Zs=1012,wl=1013,ki=1014,ni=1015,Lt=1016,Tl=1017,El=1018,$s=1020,lu=35902,cu=35899,hu=1021,uu=1022,ci=1023,en=1026,Sn=1027,xa=1028,Al=1029,Tn=1030,Rl=1031,Cl=1033,qr=33776,Yr=33777,Kr=33778,Zr=33779,Ro=35840,Co=35841,Po=35842,Io=35843,Do=36196,Lo=37492,Uo=37496,No=37488,Fo=37489,na=37490,Oo=37491,Bo=37808,zo=37809,ko=37810,Ho=37811,Vo=37812,Go=37813,Wo=37814,Xo=37815,qo=37816,Yo=37817,Ko=37818,Zo=37819,$o=37820,jo=37821,Jo=36492,Qo=36494,el=36495,tl=36283,il=36284,sa=36285,nl=36286,du=2200,$d=2201,jd=2202,js=2300,Js=2301,Da=2302,bc=2303,Jn=2400,Qn=2401,ra=2402,Pl=2500,Jd=2501,Qd=0,fu=1,sl=2,pu=3200,ef=3201,Qs=0,tf=1,$i="",Dt="srgb",si="srgb-linear",aa="linear",rt="srgb",La=7680,nf=519,sf=512,rf=513,af=514,Il=515,of=516,lf=517,Dl=518,cf=519,mu=35044,Gs=35048,rl="300 es",Bi=2e3,er=2001;function hf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function uf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function tr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function df(){const s=tr("canvas");return s.style.display="block",s}const wc={};function oa(...s){const e="THREE."+s.shift();console.log(e,...s)}function gu(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ie(...s){s=gu(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function ke(...s){s=gu(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function is(...s){const e=s.join(" ");e in wc||(wc[e]=!0,Ie(...s))}function ff(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const pf={[Mo]:So,[bo]:Eo,[wo]:Ao,[Ys]:To,[So]:Mo,[Eo]:bo,[Ao]:wo,[To]:Ys};class nn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const n=i[e];if(n!==void 0){const r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}}const Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Tc=1234567;const Ws=Math.PI/180,as=180/Math.PI;function Ai(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Gt[s&255]+Gt[s>>8&255]+Gt[s>>16&255]+Gt[s>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]).toLowerCase()}function qe(s,e,t){return Math.max(e,Math.min(t,s))}function Ll(s,e){return(s%e+e)%e}function mf(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)}function gf(s,e,t){return s!==e?(t-s)/(e-s):0}function Xs(s,e,t){return(1-t)*s+t*e}function vf(s,e,t,i){return Xs(s,e,1-Math.exp(-t*i))}function _f(s,e=1){return e-Math.abs(Ll(s,e*2)-e)}function xf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function yf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Mf(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Sf(s,e){return s+Math.random()*(e-s)}function bf(s){return s*(.5-Math.random())}function wf(s){s!==void 0&&(Tc=s);let e=Tc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tf(s){return s*Ws}function Ef(s){return s*as}function Af(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Rf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Cf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Pf(s,e,t,i,n){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),m=a((i-e)/2);switch(n){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*m,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*m,o*c);break;case"ZYZ":s.set(l*m,l*f,o*h,o*c);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function wi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:case Uint8ClampedArray:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ct(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Ti={DEG2RAD:Ws,RAD2DEG:as,generateUUID:Ai,clamp:qe,euclideanModulo:Ll,mapLinear:mf,inverseLerp:gf,lerp:Xs,damp:vf,pingpong:_f,smoothstep:xf,smootherstep:yf,randInt:Mf,randFloat:Sf,randFloatSpread:bf,seededRandom:wf,degToRad:Tf,radToDeg:Ef,isPowerOfTwo:Af,ceilPowerOfTwo:Rf,floorPowerOfTwo:Cf,setQuaternionFromProperEuler:Pf,normalize:ct,denormalize:wi},Ql=class Ql{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ql.prototype.isVector2=!0;let oe=Ql;class Yt{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==m){let g=l*d+c*f+h*m+u*x;g<0&&(d=-d,f=-f,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){const b=Math.acos(g),A=Math.sin(b);p=Math.sin(p*b)/A,o=Math.sin(o*b)/A,l=l*p+d*o,c=c*p+f*o,h=h*p+m*o,u=u*p+x*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+m*o,u=u*p+x*o;const b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,r,a){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ec=class ec{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ec.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ec.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-r*n),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ua.copy(this).projectOnVector(e),this.sub(Ua)}reflect(e){return this.sub(Ua.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ec.prototype.isVector3=!0;let I=ec;const Ua=new I,Ec=new Yt,tc=class tc{constructor(e,t,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c)}set(e,t,i,n,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],x=n[0],g=n[3],p=n[6],b=n[1],A=n[4],v=n[7],M=n[2],y=n[5],w=n[8];return r[0]=a*x+o*b+l*M,r[3]=a*g+o*A+l*y,r[6]=a*p+o*v+l*w,r[1]=c*x+h*b+u*M,r[4]=c*g+h*A+u*y,r[7]=c*p+h*v+u*w,r[2]=d*x+f*b+m*M,r[5]=d*g+f*A+m*y,r[8]=d*p+f*v+m*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=t*u+i*d+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=u*x,e[1]=(n*c-h*i)*x,e[2]=(o*i-n*a)*x,e[3]=d*x,e[4]=(h*t-n*l)*x,e[5]=(n*r-o*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Na.makeScale(e,t)),this}rotate(e){return is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Na.makeRotation(-e)),this}translate(e,t){return is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Na.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};tc.prototype.isMatrix3=!0;let Ge=tc;const Na=new Ge,Ac=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rc=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function If(){const s={enabled:!0,workingColorSpace:si,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===rt&&(n.r=Qi(n.r),n.g=Qi(n.g),n.b=Qi(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rt&&(n.r=ns(n.r),n.g=ns(n.g),n.b=ns(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===$i?aa:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return is("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return is("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[si]:{primaries:e,whitePoint:i,transfer:aa,toXYZ:Ac,fromXYZ:Rc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:i,transfer:rt,toXYZ:Ac,fromXYZ:Rc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),s}const Ze=If();function Qi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ns(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ln;class Df{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ln===void 0&&(Ln=tr("canvas")),Ln.width=e.width,Ln.height=e.height;const n=Ln.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Ln}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=tr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Qi(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Qi(t[i]/255)*255):t[i]=Qi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Lf=0;class Ul{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Fa(n[a].image)):r.push(Fa(n[a]))}else r=Fa(n);i.url=r}return t||(e.images[this.uuid]=i),i}}function Fa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Df.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}let Uf=0;const Oa=new I;class zt extends nn{constructor(e=zt.DEFAULT_IMAGE,t=zt.DEFAULT_MAPPING,i=gi,n=gi,r=ot,a=li,o=ci,l=oi,c=zt.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Ai(),this.name="",this.source=new Ul(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Oa).x}get height(){return this.source.getSize(Oa).y}get depth(){return this.source.getSize(Oa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==su)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ci:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ci:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=su;zt.DEFAULT_ANISOTROPY=1;const ic=class ic{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(c+1)/2,v=(f+1)/2,M=(p+1)/2,y=(h+d)/4,w=(u+x)/4,_=(m+g)/4;return A>v&&A>M?A<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(A),n=y/i,r=w/i):v>M?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=y/n,r=_/n):M<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(M),i=w/r,n=_/r),this.set(i,n,r,t),this}let b=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ic.prototype.isVector4=!0;let tt=ic;class Nf extends nn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t),this.textures=[];const n={width:e,height:t,depth:i.depth},r=new zt(n),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ul(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kt extends Nf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class vu extends zt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=bt,this.minFilter=bt,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _u extends zt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=bt,this.minFilter=bt,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const pa=class pa{constructor(e,t,i,n,r,a,o,l,c,h,u,d,f,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c,h,u,d,f,m,x,g)}set(e,t,i,n,r,a,o,l,c,h,u,d,f,m,x,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pa().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,n=1/Un.setFromMatrixColumn(e,0).length(),r=1/Un.setFromMatrixColumn(e,1).length(),a=1/Un.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,m=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,m=c*h,x=c*u;t[0]=d+x*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,m=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,m=o*h,x=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){const d=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ff,e,Of)}lookAt(e,t,i){const n=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),on.crossVectors(i,ri),on.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),on.crossVectors(i,ri)),on.normalize(),fr.crossVectors(ri,on),n[0]=on.x,n[4]=fr.x,n[8]=ri.x,n[1]=on.y,n[5]=fr.y,n[9]=ri.y,n[2]=on.z,n[6]=fr.z,n[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],b=i[3],A=i[7],v=i[11],M=i[15],y=n[0],w=n[4],_=n[8],T=n[12],R=n[1],L=n[5],D=n[9],U=n[13],C=n[2],N=n[6],z=n[10],X=n[14],Q=n[3],q=n[7],W=n[11],te=n[15];return r[0]=a*y+o*R+l*C+c*Q,r[4]=a*w+o*L+l*N+c*q,r[8]=a*_+o*D+l*z+c*W,r[12]=a*T+o*U+l*X+c*te,r[1]=h*y+u*R+d*C+f*Q,r[5]=h*w+u*L+d*N+f*q,r[9]=h*_+u*D+d*z+f*W,r[13]=h*T+u*U+d*X+f*te,r[2]=m*y+x*R+g*C+p*Q,r[6]=m*w+x*L+g*N+p*q,r[10]=m*_+x*D+g*z+p*W,r[14]=m*T+x*U+g*X+p*te,r[3]=b*y+A*R+v*C+M*Q,r[7]=b*w+A*L+v*N+M*q,r[11]=b*_+A*D+v*z+M*W,r[15]=b*T+A*U+v*X+M*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15],b=l*f-c*d,A=o*f-c*u,v=o*d-l*u,M=a*f-c*h,y=a*d-l*h,w=a*u-o*h;return t*(x*b-g*A+p*v)-i*(m*b-g*M+p*y)+n*(m*A-x*M+p*w)-r*(m*v-x*y+g*w)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],n=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],b=t*o-i*a,A=t*l-n*a,v=t*c-r*a,M=i*l-n*o,y=i*c-r*o,w=n*c-r*l,_=h*x-u*m,T=h*g-d*m,R=h*p-f*m,L=u*g-d*x,D=u*p-f*x,U=d*p-f*g,C=b*U-A*D+v*L+M*R-y*T+w*_;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/C;return e[0]=(o*U-l*D+c*L)*N,e[1]=(n*D-i*U-r*L)*N,e[2]=(x*w-g*y+p*M)*N,e[3]=(d*y-u*w-f*M)*N,e[4]=(l*R-a*U-c*T)*N,e[5]=(t*U-n*R+r*T)*N,e[6]=(g*v-m*w-p*A)*N,e[7]=(h*w-d*v+f*A)*N,e[8]=(a*D-o*R+c*_)*N,e[9]=(i*R-t*D-r*_)*N,e[10]=(m*y-x*v+p*b)*N,e[11]=(u*v-h*y-f*b)*N,e[12]=(o*T-a*L-l*_)*N,e[13]=(t*L-i*T+n*_)*N,e[14]=(x*A-m*M-g*b)*N,e[15]=(h*M-u*A+d*b)*N,this}scale(e){const t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,x=a*h,g=a*u,p=o*u,b=l*c,A=l*h,v=l*u,M=i.x,y=i.y,w=i.z;return n[0]=(1-(x+p))*M,n[1]=(f+v)*M,n[2]=(m-A)*M,n[3]=0,n[4]=(f-v)*y,n[5]=(1-(d+p))*y,n[6]=(g+b)*y,n[7]=0,n[8]=(m+A)*w,n[9]=(g-b)*w,n[10]=(1-(d+x))*w,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Un.set(n[0],n[1],n[2]).length();const o=Un.set(n[4],n[5],n[6]).length(),l=Un.set(n[8],n[9],n[10]).length();r<0&&(a=-a),yi.copy(this);const c=1/a,h=1/o,u=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,t.setFromRotationMatrix(yi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,n,r,a,o=Bi,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(i-n),d=(t+e)/(t-e),f=(i+n)/(i-n);let m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Bi)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===er)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=Bi,l=!1){const c=this.elements,h=2/(t-e),u=2/(i-n),d=-(t+e)/(t-e),f=-(i+n)/(i-n);let m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Bi)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===er)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};pa.prototype.isMatrix4=!0;let Ue=pa;const Un=new I,yi=new Ue,Ff=new I(0,0,0),Of=new I(1,1,1),on=new I,fr=new I,ri=new I,Cc=new Ue,Pc=new Yt;class Hi{constructor(e=0,t=0,i=0,n=Hi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Cc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hi.DEFAULT_ORDER="XYZ";class Nl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Bf=0;const Ic=new I,Nn=new Yt,Wi=new Ue,pr=new I,Ss=new I,zf=new I,kf=new Yt,Dc=new I(1,0,0),Lc=new I(0,1,0),Uc=new I(0,0,1),Nc={type:"added"},Hf={type:"removed"},Fn={type:"childadded",child:null},Ba={type:"childremoved",child:null};class _t extends nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_t.DEFAULT_UP.clone();const e=new I,t=new Hi,i=new Yt,n=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Ge}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=_t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Nn.setFromAxisAngle(e,t),this.quaternion.multiply(Nn),this}rotateOnWorldAxis(e,t){return Nn.setFromAxisAngle(e,t),this.quaternion.premultiply(Nn),this}rotateX(e){return this.rotateOnAxis(Dc,e)}rotateY(e){return this.rotateOnAxis(Lc,e)}rotateZ(e){return this.rotateOnAxis(Uc,e)}translateOnAxis(e,t){return Ic.copy(e).applyQuaternion(this.quaternion),this.position.add(Ic.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dc,e)}translateY(e){return this.translateOnAxis(Lc,e)}translateZ(e){return this.translateOnAxis(Uc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?pr.copy(e):pr.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Ss,pr,this.up):Wi.lookAt(pr,Ss,this.up),this.quaternion.setFromRotationMatrix(Wi),n&&(Wi.extractRotation(n.matrixWorld),Nn.setFromRotationMatrix(Wi),this.quaternion.premultiply(Nn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nc),Fn.child=e,this.dispatchEvent(Fn),Fn.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hf),Ba.child=e,this.dispatchEvent(Ba),Ba.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nc),Fn.child=e,this.dispatchEvent(Fn),Fn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,e,zf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,kf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*n,r[13]+=i-r[1]*t-r[5]*i-r[9]*n,r[14]+=n-r[2]*t-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}_t.DEFAULT_UP=new I(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ut extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vf={type:"move"};class za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ln={h:0,s:0,l:0},mr={h:0,s:0,l:0};function ka(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class re{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=Ze.workingColorSpace){if(e=Ll(e,1),t=qe(t,0,1),i=qe(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ka(a,r,e+1/3),this.g=ka(a,r,e),this.b=ka(a,r,e-1/3)}return Ze.colorSpaceToWorking(this,n),this}setStyle(e,t=Dt){function i(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){const i=xu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return Ze.workingToColorSpace(Wt.copy(this),e),Math.round(qe(Wt.r*255,0,255))*65536+Math.round(qe(Wt.g*255,0,255))*256+Math.round(qe(Wt.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Wt.copy(this),t);const i=Wt.r,n=Wt.g,r=Wt.b,a=Math.max(i,n,r),o=Math.min(i,n,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=Dt){Ze.workingToColorSpace(Wt.copy(this),e);const t=Wt.r,i=Wt.g,n=Wt.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(ln),this.setHSL(ln.h+e,ln.s+t,ln.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ln),e.getHSL(mr);const i=Xs(ln.h,mr.h,t),n=Xs(ln.s,mr.s,t),r=Xs(ln.l,mr.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wt=new re;re.NAMES=xu;class Fl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new re(e),this.density=t}clone(){return new Fl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class hs extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Mi=new I,Xi=new I,Ha=new I,qi=new I,On=new I,Bn=new I,Fc=new I,Va=new I,Ga=new I,Wa=new I,Xa=new tt,qa=new tt,Ya=new tt;class mi{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Mi.subVectors(e,t),n.cross(Mi);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){Mi.subVectors(n,t),Xi.subVectors(i,t),Ha.subVectors(e,t);const a=Mi.dot(Mi),o=Mi.dot(Xi),l=Mi.dot(Ha),c=Xi.dot(Xi),h=Xi.dot(Ha),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,i,n,r,a,o,l){return this.getBarycoord(e,t,i,n,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(a,qi.y),l.addScaledVector(o,qi.z),l)}static getInterpolatedAttribute(e,t,i,n,r,a){return Xa.setScalar(0),qa.setScalar(0),Ya.setScalar(0),Xa.fromBufferAttribute(e,t),qa.fromBufferAttribute(e,i),Ya.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Xa,r.x),a.addScaledVector(qa,r.y),a.addScaledVector(Ya,r.z),a}static isFrontFacing(e,t,i,n){return Mi.subVectors(i,t),Xi.subVectors(e,t),Mi.cross(Xi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),Mi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return mi.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,r=this.c;let a,o;On.subVectors(n,i),Bn.subVectors(r,i),Va.subVectors(e,i);const l=On.dot(Va),c=Bn.dot(Va);if(l<=0&&c<=0)return t.copy(i);Ga.subVectors(e,n);const h=On.dot(Ga),u=Bn.dot(Ga);if(h>=0&&u<=h)return t.copy(n);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(On,a);Wa.subVectors(e,r);const f=On.dot(Wa),m=Bn.dot(Wa);if(m>=0&&f<=m)return t.copy(r);const x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Bn,o);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Fc.subVectors(r,n),o=(u-h)/(u-h+(f-m)),t.copy(n).addScaledVector(Fc,o);const p=1/(g+x+d);return a=x*p,o=d*p,t.copy(i).addScaledVector(On,a).addScaledVector(Bn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class qt{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Si):Si.fromBufferAttribute(r,a),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),gr.copy(i.boundingBox)),gr.applyMatrix4(e.matrixWorld),this.union(gr)}const n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bs),vr.subVectors(this.max,bs),zn.subVectors(e.a,bs),kn.subVectors(e.b,bs),Hn.subVectors(e.c,bs),cn.subVectors(kn,zn),hn.subVectors(Hn,kn),mn.subVectors(zn,Hn);let t=[0,-cn.z,cn.y,0,-hn.z,hn.y,0,-mn.z,mn.y,cn.z,0,-cn.x,hn.z,0,-hn.x,mn.z,0,-mn.x,-cn.y,cn.x,0,-hn.y,hn.x,0,-mn.y,mn.x,0];return!Ka(t,zn,kn,Hn,vr)||(t=[1,0,0,0,1,0,0,0,1],!Ka(t,zn,kn,Hn,vr))?!1:(_r.crossVectors(cn,hn),t=[_r.x,_r.y,_r.z],Ka(t,zn,kn,Hn,vr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Yi=[new I,new I,new I,new I,new I,new I,new I,new I],Si=new I,gr=new qt,zn=new I,kn=new I,Hn=new I,cn=new I,hn=new I,mn=new I,bs=new I,vr=new I,_r=new I,gn=new I;function Ka(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){gn.fromArray(s,r);const o=n.x*Math.abs(gn.x)+n.y*Math.abs(gn.y)+n.z*Math.abs(gn.z),l=e.dot(gn),c=t.dot(gn),h=i.dot(gn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const ji=Gf();function Gf(){const s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}function Wf(s){Math.abs(s)>65504&&Ie("DataUtils.toHalfFloat(): Value out of range."),s=qe(s,-65504,65504),ji.floatView[0]=s;const e=ji.uint32View[0],t=e>>23&511;return ji.baseTable[t]+((e&8388607)>>ji.shiftTable[t])}function Xf(s){const e=s>>10;return ji.uint32View[0]=ji.mantissaTable[ji.offsetTable[e]+(s&1023)]+ji.exponentTable[e],ji.floatView[0]}class xr{static toHalfFloat(e){return Wf(e)}static fromHalfFloat(e){return Xf(e)}}const Ct=new I,yr=new oe;let qf=0;class mt extends nn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=mu,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)yr.fromBufferAttribute(this,t),yr.applyMatrix3(e),this.setXY(t,yr.x,yr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=wi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ct(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),n=ct(n,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class yu extends mt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Mu extends mt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ke extends mt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Yf=new qt,ws=new I,Za=new I;class Vi{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Yf.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ws.subVectors(e,this.center);const t=ws.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(ws,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Za.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ws.copy(e.center).add(Za)),this.expandByPoint(ws.copy(e.center).sub(Za))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Kf=0;const di=new Ue,$a=new _t,Vn=new I,ai=new qt,Ts=new qt,Bt=new I;class Qe extends nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hf(e)?Mu:yu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ge().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,i){return di.makeTranslation(e,t,i),this.applyMatrix4(di),this}scale(e,t,i){return di.makeScale(e,t,i),this.applyMatrix4(di),this}lookAt(e){return $a.lookAt(e),$a.updateMatrix(),this.applyMatrix4($a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vn).negate(),this.translate(Vn.x,Vn.y,Vn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,r=e.length;n<r;n++){const a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const r=t[i];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ts.setFromBufferAttribute(o),this.morphTargetsRelative?(Bt.addVectors(ai.min,Ts.min),ai.expandByPoint(Bt),Bt.addVectors(ai.max,Ts.max),ai.expandByPoint(Bt)):(ai.expandByPoint(Ts.min),ai.expandByPoint(Ts.max))}ai.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)Bt.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(Bt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Bt.fromBufferAttribute(o,c),l&&(Vn.fromBufferAttribute(e,c),Bt.add(Vn)),n=Math.max(n,i.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new mt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let _=0;_<i.count;_++)o[_]=new I,l[_]=new I;const c=new I,h=new I,u=new I,d=new oe,f=new oe,m=new oe,x=new I,g=new I;function p(_,T,R){c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,R),d.fromBufferAttribute(r,_),f.fromBufferAttribute(r,T),m.fromBufferAttribute(r,R),h.sub(c),u.sub(c),f.sub(d),m.sub(d);const L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(L),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(L),o[_].add(x),o[T].add(x),o[R].add(x),l[_].add(g),l[T].add(g),l[R].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let _=0,T=b.length;_<T;++_){const R=b[_],L=R.start,D=R.count;for(let U=L,C=L+D;U<C;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const A=new I,v=new I,M=new I,y=new I;function w(_){M.fromBufferAttribute(n,_),y.copy(M);const T=o[_];A.copy(T),A.sub(M.multiplyScalar(M.dot(T))).normalize(),v.crossVectors(y,T);const L=v.dot(l[_])<0?-1:1;a.setXYZW(_,A.x,A.y,A.z,L)}for(let _=0,T=b.length;_<T;++_){const R=b[_],L=R.start,D=R.count;for(let U=L,C=L+D;U<C;U+=3)w(e.getX(U+0)),w(e.getX(U+1)),w(e.getX(U+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const n=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);n.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)n.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new mt(d,h,u)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Qe,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const n={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(n[l]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const n=e.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=mu,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const Zt=new I;class Ol{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=wi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ct(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),n=ct(n,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ol(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const ja=new I,$f=new I,jf=new Ge;class ii{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=ja.subVectors(i,t).cross($f.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const n=e.delta(ja),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||jf.getNormalMatrix(e),n=this.coplanarPoint(ja).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Jf=0;class hi extends nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=Vs,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=iu,this.blendDst=nu,this.blendEquation=$n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=La,this.stencilZFail=La,this.stencilZPass=La,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ii().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new oe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ki=new I,Ja=new I,Mr=new I,Sr=new I;class us{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Ja.copy(e).add(t).multiplyScalar(.5),Mr.copy(t).sub(e).normalize(),Sr.copy(this.origin).sub(Ja);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Mr),o=Sr.dot(this.direction),l=-Sr.dot(Mr),c=Sr.lengthSq(),h=Math.abs(1-a*a);let u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){const x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Ja).addScaledVector(Mr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ki.subVectors(e.center,this.origin);const i=Ki.dot(this.direction),n=Ki.dot(Ki)-i*i,r=e.radius*e.radius;if(n>r)return null;const a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,i,n,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,x=t.y-a.y,g=t.z-a.z,p=i.x-a.x,b=i.y-a.y,A=i.z-a.z,v=Math.abs(l),M=Math.abs(c),y=Math.abs(h);let w,_,T,R,L,D,U,C,N,z,X,Q;if(v>=M&&v>=y?(T=l,D=u,N=m,Q=p,l>=0?(w=c,_=h,R=d,L=f,U=x,C=g,z=b,X=A):(w=h,_=c,R=f,L=d,U=g,C=x,z=A,X=b)):M>=y?(T=c,D=d,N=x,Q=b,c>=0?(w=h,_=l,R=f,L=u,U=g,C=m,z=A,X=p):(w=l,_=h,R=u,L=f,U=m,C=g,z=p,X=A)):(T=h,D=f,N=g,Q=A,h>=0?(w=l,_=c,R=u,L=d,U=m,C=x,z=p,X=b):(w=c,_=l,R=d,L=u,U=x,C=m,z=b,X=p)),T===0)return null;const q=w/T,W=_/T,te=1/T,ie=R-q*D,se=L-W*D,pe=U-q*N,Ne=C-W*N,Ve=z-q*Q,H=X-W*Q,j=Ve*Ne-H*pe,fe=ie*H-se*Ve,Be=pe*se-Ne*ie;if(n){if(j<0||fe<0||Be<0)return null}else if((j<0||fe<0||Be<0)&&(j>0||fe>0||Be>0))return null;const ve=j+fe+Be;if(ve===0)return null;const He=te*(j*D+fe*N+Be*Q);return(ve>0?He<0:He>0)?null:this.at(He/ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pt extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Oc=new Ue,vn=new us,br=new Vi,Bc=new I,wr=new I,Tr=new I,Er=new I,Qa=new I,Ar=new I,zc=new I,Rr=new I;class Pe extends _t{constructor(e=new Qe,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(r&&o){Ar.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Qa.fromBufferAttribute(u,e),a?Ar.addScaledVector(Qa,h):Ar.addScaledVector(Qa.sub(t),h))}t.add(Ar)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),br.copy(i.boundingSphere),br.applyMatrix4(r),vn.copy(e.ray).recast(e.near),!(br.containsPoint(vn.origin)===!1&&(vn.intersectSphere(br,Bc)===null||vn.origin.distanceToSquared(Bc)>(e.far-e.near)**2))&&(Oc.copy(r).invert(),vn.copy(e.ray).applyMatrix4(Oc),!(i.boundingBox!==null&&vn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vn)))}_computeIntersections(e,t,i){let n;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){const g=d[m],p=a[g.materialIndex],b=Math.max(g.start,f.start),A=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=b,M=A;v<M;v+=3){const y=o.getX(v),w=o.getX(v+1),_=o.getX(v+2);n=Cr(this,p,e,i,c,h,u,y,w,_),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{const m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const b=o.getX(g),A=o.getX(g+1),v=o.getX(g+2);n=Cr(this,a,e,i,c,h,u,b,A,v),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){const g=d[m],p=a[g.materialIndex],b=Math.max(g.start,f.start),A=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=b,M=A;v<M;v+=3){const y=v,w=v+1,_=v+2;n=Cr(this,p,e,i,c,h,u,y,w,_),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{const m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const b=g,A=g+1,v=g+2;n=Cr(this,a,e,i,c,h,u,b,A,v),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}}}function Qf(s,e,t,i,n,r,a,o){let l;if(e.side===wt?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,e.side===Ri,o),l===null)return null;Rr.copy(o),Rr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Rr);return c<t.near||c>t.far?null:{distance:c,point:Rr.clone(),object:s}}function Cr(s,e,t,i,n,r,a,o,l,c){s.getVertexPosition(o,wr),s.getVertexPosition(l,Tr),s.getVertexPosition(c,Er);const h=Qf(s,e,t,i,wr,Tr,Er,zc);if(h){const u=new I;mi.getBarycoord(zc,wr,Tr,Er,u),n&&(h.uv=mi.getInterpolatedAttribute(n,o,l,c,u,new oe)),r&&(h.uv1=mi.getInterpolatedAttribute(r,o,l,c,u,new oe)),a&&(h.normal=mi.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new I,materialIndex:0};mi.getNormal(wr,Tr,Er,d.normal),h.face=d,h.barycoord=u}return h}const Es=new tt,kc=new tt,Hc=new tt,ep=new tt,Vc=new Ue,Pr=new I,eo=new Vi,Gc=new Ue,to=new us;class Su extends Pe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Sc,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qt),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Pr),this.boundingBox.expandByPoint(Pr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Pr),this.boundingSphere.expandByPoint(Pr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(n),e.ray.intersectsSphere(eo)!==!1&&(Gc.copy(n).invert(),to.copy(e.ray).applyMatrix4(Gc),!(this.boundingBox!==null&&to.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,to)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new tt,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Sc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,n=this.geometry;kc.fromBufferAttribute(n.attributes.skinIndex,e),Hc.fromBufferAttribute(n.attributes.skinWeight,e),t.isVector4?(Es.copy(t),t.set(0,0,0,0)):(Es.set(...t,1),t.set(0,0,0)),Es.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=Hc.getComponent(r);if(a!==0){const o=kc.getComponent(r);Vc.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(ep.copy(Es).applyMatrix4(Vc),a)}}return t.isVector4&&(t.w=Es.w),t.applyMatrix4(this.bindMatrixInverse)}}class bu extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}}class En extends zt{constructor(e=null,t=1,i=1,n,r,a,o,l,c=bt,h=bt,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Wc=new Ue,tp=new Ue;class Bl{constructor(e=[],t=[]){this.uuid=Ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new Ue;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:tp;Wc.multiplyMatrices(o,t[r]),Wc.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new Bl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new En(t,e,e,ci,ni);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){const r=e.bones[i];let a=t[r];a===void 0&&(Ie("Skeleton: No bone found with UUID:",r),a=new bu),this.bones.push(a),this.boneInverses.push(new Ue().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let n=0,r=t.length;n<r;n++){const a=t[n];e.bones.push(a.uuid);const o=i[n];e.boneInverses.push(o.toArray())}return e}}class os extends mt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Gn=new Ue,Xc=new Ue,Ir=[],qc=new qt,ip=new Ue,As=new Pe,Rs=new Vi;class ds extends Pe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,ip)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gn),qc.copy(e.boundingBox).applyMatrix4(Gn),this.boundingBox.union(qc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gn),Rs.copy(e.boundingSphere).applyMatrix4(Gn),this.boundingSphere.union(Rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){const i=this.matrixWorld,n=this.count;if(As.geometry=this.geometry,As.material=this.material,As.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(i),e.ray.intersectsSphere(Rs)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Gn),Xc.multiplyMatrices(i,Gn),As.matrixWorld=Xc,As.raycast(e,Ir);for(let a=0,o=Ir.length;a<o;a++){const l=Ir[a];l.instanceId=r,l.object=this,t.push(l)}Ir.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new En(new Float32Array(n*this.count),n,this.count,xa,ni));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const _n=new Vi,np=new oe(.5,.5),Dr=new I;class zl{constructor(e=new ii,t=new ii,i=new ii,n=new ii,r=new ii,a=new ii){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bi,i=!1){const n=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],b=r[12],A=r[13],v=r[14],M=r[15];if(n[0].setComponents(c-a,f-h,p-m,M-b).normalize(),n[1].setComponents(c+a,f+h,p+m,M+b).normalize(),n[2].setComponents(c+o,f+u,p+x,M+A).normalize(),n[3].setComponents(c-o,f-u,p-x,M-A).normalize(),i)n[4].setComponents(l,d,g,v).normalize(),n[5].setComponents(c-l,f-d,p-g,M-v).normalize();else if(n[4].setComponents(c-l,f-d,p-g,M-v).normalize(),t===Bi)n[5].setComponents(c+l,f+d,p+g,M+v).normalize();else if(t===er)n[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_n.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_n.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_n)}intersectsSprite(e){_n.center.set(0,0,0);const t=np.distanceTo(e.center);return _n.radius=.7071067811865476+t,_n.applyMatrix4(e.matrixWorld),this.intersectsSphere(_n)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(Dr.x=n.normal.x>0?e.max.x:e.min.x,Dr.y=n.normal.y>0?e.max.y:e.min.y,Dr.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class kl extends hi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const la=new I,ca=new I,Yc=new Ue,Cs=new us,Lr=new Vi,io=new I,Kc=new I;class ya extends _t{constructor(e=new Qe,t=new kl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)la.fromBufferAttribute(t,n-1),ca.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=la.distanceTo(ca);e.setAttribute("lineDistance",new Ke(i,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lr.copy(i.boundingSphere),Lr.applyMatrix4(n),Lr.radius+=r,e.ray.intersectsSphere(Lr)===!1)return;Yc.copy(n).invert(),Cs.copy(e.ray).applyMatrix4(Yc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=c){const p=h.getX(x),b=h.getX(x+1),A=Ur(this,e,Cs,l,p,b,x);A&&t.push(A)}if(this.isLineLoop){const x=h.getX(m-1),g=h.getX(f),p=Ur(this,e,Cs,l,x,g,m-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=c){const p=Ur(this,e,Cs,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){const x=Ur(this,e,Cs,l,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ur(s,e,t,i,n,r,a){const o=s.geometry.attributes.position;if(la.fromBufferAttribute(o,n),ca.fromBufferAttribute(o,r),t.distanceSqToSegment(la,ca,io,Kc)>i)return;io.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(io);if(!(c<e.near||c>e.far))return{distance:c,point:Kc.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Zc=new I,$c=new I;class Ma extends ya{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,r=t.count;n<r;n+=2)Zc.fromBufferAttribute(t,n),$c.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Zc.distanceTo($c);e.setAttribute("lineDistance",new Ke(i,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class sp extends ya{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Sa extends hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const jc=new Ue,al=new us,Nr=new Vi,Fr=new I;class rr extends _t{constructor(e=new Qe,t=new Sa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Nr.copy(i.boundingSphere),Nr.applyMatrix4(n),Nr.radius+=r,e.ray.intersectsSphere(Nr)===!1)return;jc.copy(n).invert(),al.copy(e.ray).applyMatrix4(jc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,x=f;m<x;m++){const g=c.getX(m);Fr.fromBufferAttribute(u,g),Jc(Fr,g,l,n,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,x=f;m<x;m++)Fr.fromBufferAttribute(u,m),Jc(Fr,m,l,n,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Jc(s,e,t,i,n,r,a){const o=al.distanceSqToPoint(s);if(o<t){const l=new I;al.closestPointToPoint(s,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class wu extends zt{constructor(e=[],t=wn,i,n,r,a,o,l,c,h){super(e,t,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ir extends zt{constructor(e,t,i=ki,n,r,a,o=bt,l=bt,c,h=en,u=1){if(h!==en&&h!==Sn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ul(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class rp extends ir{constructor(e,t=ki,i=wn,n,r,a=bt,o=bt,l,c=en){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Tu extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Gi extends Qe{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};const o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,n,a,2),m("x","z","y",1,-1,e,i,-t,n,a,3),m("x","y","z",1,-1,e,t,i,n,r,4),m("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2));function m(x,g,p,b,A,v,M,y,w,_,T){const R=v/w,L=M/_,D=v/2,U=M/2,C=y/2,N=w+1,z=_+1;let X=0,Q=0;const q=new I;for(let W=0;W<z;W++){const te=W*L-U;for(let ie=0;ie<N;ie++){const se=ie*R-D;q[x]=se*b,q[g]=te*A,q[p]=C,c.push(q.x,q.y,q.z),q[x]=0,q[g]=0,q[p]=y>0?1:-1,h.push(q.x,q.y,q.z),u.push(ie/w),u.push(1-W/_),X+=1}}for(let W=0;W<_;W++)for(let te=0;te<w;te++){const ie=d+te+N*W,se=d+te+N*(W+1),pe=d+(te+1)+N*(W+1),Ne=d+(te+1)+N*W;l.push(ie,se,Ne),l.push(se,pe,Ne),Q+=6}o.addGroup(f,Q,T),f+=Q,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Hl extends Qe{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new I,h=new oe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=i+u/t*n;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class zi extends Qe{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const x=[],g=i/2;let p=0;b(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2));function b(){const v=new I,M=new I;let y=0;const w=(t-e)/i;for(let _=0;_<=r;_++){const T=[],R=_/r,L=R*(t-e)+e;for(let D=0;D<=n;D++){const U=D/n,C=U*l+o,N=Math.sin(C),z=Math.cos(C);M.x=L*N,M.y=-R*i+g,M.z=L*z,u.push(M.x,M.y,M.z),v.set(N,w,z).normalize(),d.push(v.x,v.y,v.z),f.push(U,1-R),T.push(m++)}x.push(T)}for(let _=0;_<n;_++)for(let T=0;T<r;T++){const R=x[T][_],L=x[T+1][_],D=x[T+1][_+1],U=x[T][_+1];(e>0||T!==0)&&(h.push(R,L,U),y+=3),(t>0||T!==r-1)&&(h.push(L,D,U),y+=3)}c.addGroup(p,y,0),p+=y}function A(v){const M=m,y=new oe,w=new I;let _=0;const T=v===!0?e:t,R=v===!0?1:-1;for(let D=1;D<=n;D++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),m++;const L=m;for(let D=0;D<=n;D++){const C=D/n*l+o,N=Math.cos(C),z=Math.sin(C);w.x=T*z,w.y=g*R,w.z=T*N,u.push(w.x,w.y,w.z),d.push(0,R,0),y.x=N*.5+.5,y.y=z*.5*R+.5,f.push(y.x,y.y),m++}for(let D=0;D<n;D++){const U=M+D,C=L+D;v===!0?h.push(C,C+1,U):h.push(C+1,C,U),_+=3}c.addGroup(p,_,v===!0?1:2),p+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vl extends Qe{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=qe(n,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,u=new I,d=new oe,f=new I,m=new I,x=new I;let g=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let b=0;b<=t;b++){const A=i+b*h*n,v=Math.sin(A),M=Math.cos(A);for(let y=0;y<=e.length-1;y++){u.x=e[y].x*v,u.y=e[y].y,u.z=e[y].x*M,a.push(u.x,u.y,u.z),d.x=b/t,d.y=y/(e.length-1),o.push(d.x,d.y);const w=l[3*y+0]*v,_=l[3*y+1],T=l[3*y+0]*M;c.push(w,_,T)}}for(let b=0;b<t;b++)for(let A=0;A<e.length-1;A++){const v=A+b*e.length,M=v,y=v+e.length,w=v+e.length+1,_=v+1;r.push(M,y,_),r.push(w,_,y)}this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("uv",new Ke(o,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vl(e.points,e.segments,e.phiStart,e.phiLength)}}class Tt extends Qe{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const b=p*d-a;for(let A=0;A<c;A++){const v=A*u-r;m.push(v,-b,0),x.push(0,0,1),g.push(A/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){const A=b+c*p,v=b+c*(p+1),M=b+1+c*(p+1),y=b+1+c*p;f.push(A,v,y),f.push(v,M,y)}this.setIndex(f),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Gl extends Qe{constructor(e=.5,t=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],c=[],h=[];let u=e;const d=(t-e)/n,f=new I,m=new oe;for(let x=0;x<=n;x++){for(let g=0;g<=i;g++){const p=r+g/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<n;x++){const g=x*(i+1);for(let p=0;p<i;p++){const b=p+g,A=b,v=b+i+1,M=b+i+2,y=b+1;o.push(A,v,y),o.push(v,M,y)}}this.setIndex(o),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ar extends Qe{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new I,d=new I,f=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){const b=[],A=p/i,v=a+A*o,M=e*Math.cos(v),y=Math.sqrt(e*e-M*M);let w=0;p===0&&a===0?w=.5/t:p===i&&l===Math.PI&&(w=-.5/t);for(let _=0;_<=t;_++){const T=_/t,R=n+T*r;u.x=-y*Math.cos(R),u.y=M,u.z=y*Math.sin(R),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(T+w,1-A),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){const A=h[p][b+1],v=h[p][b],M=h[p+1][b],y=h[p+1][b+1];(p!==0||a>0)&&f.push(A,v,y),(p!==i-1||l<Math.PI)&&f.push(v,M,y)}this.setIndex(f),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ar(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class An extends Qe{constructor(e=1,t=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);const l=[],c=[],h=[],u=[],d=new I,f=new I,m=new I;for(let x=0;x<=i;x++){const g=a+x/i*o;for(let p=0;p<=n;p++){const b=p/n*r;f.x=(e+t*Math.cos(g))*Math.cos(b),f.y=(e+t*Math.cos(g))*Math.sin(b),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(b),d.y=e*Math.sin(b),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(p/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=n;g++){const p=(n+1)*x+g-1,b=(n+1)*(x-1)+g-1,A=(n+1)*(x-1)+g,v=(n+1)*x+g;l.push(p,b,v),l.push(b,A,v)}this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class ap extends hi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new re(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}function ls(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const n=s[t][i];if(Qc(n))n.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(Qc(n[0])){const r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();e[t][i]=r}else e[t][i]=n.slice();else e[t][i]=n}}return e}function $t(s){const e={};for(let t=0;t<s.length;t++){const i=ls(s[t]);for(const n in i)e[n]=i[n]}return e}function Qc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function op(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Eu(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const tn={clone:ls,merge:$t};var lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Je extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lp,this.fragmentShader=cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=op(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new re().setHex(n.value);break;case"v2":this.uniforms[i].value=new oe().fromArray(n.value);break;case"v3":this.uniforms[i].value=new I().fromArray(n.value);break;case"v4":this.uniforms[i].value=new tt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Ue().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Au extends Je{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ut extends hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qs,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _i extends Ut{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class hp extends hi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qs,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class up extends hi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qs,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=xl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wl extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class dp extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function fn(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function $r(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function fp(s){function e(n,r){return s[n]-s[r]}const t=s.length,i=new Array(t);for(let n=0;n!==t;++n)i[n]=n;return i.sort(e),i}function eh(s,e,t){const i=s.length,n=new s.constructor(i);for(let r=0,a=0;a!==i;++r){const o=t[r]*e;for(let l=0;l!==e;++l)n[a++]=s[o+l]}return n}function pp(s,e,t,i){let n=1,r=s[0];for(;r!==void 0&&r[i]===void 0;)r=s[n++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[n++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[n++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=s[n++];while(r!==void 0)}class fs{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,n=t[i],r=t[i-1];e:{t:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break t}a=t.length;break i}if(!(e>=r)){const o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=t[--i-1],e>=r)break t}a=i,i=0;break i}break e}for(;i<a;){const o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class mp extends fs{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jn,endingEnd:Jn}}intervalChanged_(e,t,i){const n=this.parameterPositions;let r=e-2,a=e+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qn:r=e,o=2*t-i;break;case ra:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Qn:a=e,l=2*i-t;break;case ra:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}const c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,n){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(n-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,b=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,A=(-1-f)*g+(1.5+f)*x+.5*m,v=f*g-f*x;for(let M=0;M!==o;++M)r[M]=p*a[h+M]+b*a[c+M]+A*a[l+M]+v*a[u+M];return r}}class Ru extends fs{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}}class gp extends fs{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}}class vp extends fs{interpolate_(e,t,i,n){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){const m=(i-t)/(n-t),x=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*m;return r}const d=o*2,f=e-1;for(let m=0;m!==o;++m){const x=a[c+m],g=a[l+m],p=f*d+m*2,b=u[p],A=u[p+1],v=e*d+m*2,M=h[v],y=h[v+1],w=xp(i,t,b,M,n);r[m]=Cu(w,x,A,y,g)}return r}}function Cu(s,e,t,i,n){const r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*i+s*s*s*n}function _p(s,e,t,i,n){const r=1-s;return 3*r*r*(t-e)+6*r*s*(i-t)+3*s*s*(n-i)}function xp(s,e,t,i,n){let r=(s-e)/(n-e);for(let a=0;a<8;a++){const o=Cu(r,e,t,i,n)-s;if(Math.abs(o)<1e-10)break;const l=_p(r,e,t,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Pi{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fn(t,this.TimeBufferType),this.values=fn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:fn(e.times,Array),values:fn(e.values,Array)};const n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),$r(e.settings)&&(i.settings={inTangents:fn(e.settings.inTangents,Array),outTangents:fn(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new gp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ru(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new vp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case js:t=this.InterpolantFactoryMethodDiscrete;break;case Js:t=this.InterpolantFactoryMethodLinear;break;case Da:t=this.InterpolantFactoryMethodSmooth;break;case bc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ie("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return Js;case this.InterpolantFactoryMethodSmooth:return Da;case this.InterpolantFactoryMethodBezier:return bc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;$r(this.settings)&&(th(this.settings.inTangents,e),th(this.settings.outTangents,e))}return this}trim(e,t){const i=this.times,n=i.length;let r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,n=this.values,r=i.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=i[o];if(typeof l=="number"&&isNaN(l)){ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&uf(n))for(let o=0,l=n.length;o!==l;++o){const c=n[o];if(isNaN(c)){ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Da,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(n)l=!0;else{const u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){const x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,$r(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}}function th(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]*=e}Pi.prototype.ValueTypeName="";Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=Js;class ps extends Pi{constructor(e,t,i){super(e,t,i)}}ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=js;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;class Pu extends Pi{constructor(e,t,i,n){super(e,t,i,n)}}Pu.prototype.ValueTypeName="color";class nr extends Pi{constructor(e,t,i,n){super(e,t,i,n)}}nr.prototype.ValueTypeName="number";class yp extends fs{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t);let c=e*o;for(let h=c+o;c!==h;c+=4)Yt.slerpFlat(r,0,a,c-o,a,c,l);return r}}class sr extends Pi{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new yp(this.times,this.values,this.getValueSize(),e)}}sr.prototype.ValueTypeName="quaternion";sr.prototype.InterpolantFactoryMethodSmooth=void 0;class ms extends Pi{constructor(e,t,i){super(e,t,i)}}ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=js;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;class ha extends Pi{constructor(e,t,i,n){super(e,t,i,n)}}ha.prototype.ValueTypeName="vector";class ol{constructor(e="",t=-1,i=[],n=Pl){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=Ai(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Sp(i[a]).scale(n));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(Pi.toJSON(i[r]));return n}static CreateFromMorphTargetSequence(e,t,i,n){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=fp(l);l=eh(l,1,h),c=eh(c,1,h),!n&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new nr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const n={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=n[u];d||(n[u]=d=[]),d.push(c)}}const a=[];for(const o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}resetDuration(){const e=this.tracks;let t=0;for(let i=0,n=e.length;i!==n;++i){const r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Mp(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return nr;case"vector":case"vector2":case"vector3":case"vector4":return ha;case"color":return Pu;case"quaternion":return sr;case"bool":case"boolean":return ps;case"string":return ms}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Sp(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Mp(s.type);if(s.times===void 0){const i=[],n=[];pp(s.keys,i,n,"value"),s.times=i,s.values=n}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),$r(s.settings)&&(t.settings={inTangents:fn(s.settings.inTangents,Float32Array),outTangents:fn(s.settings.outTangents,Float32Array)}),t}const Ji={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(ih(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!ih(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function ih(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class bp{constructor(e,t,i){const n=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const wp=new bp;class Rn{constructor(e){this.manager=e!==void 0?e:wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Rn.DEFAULT_MATERIAL_NAME="__DEFAULT";const Zi={};class Tp extends Error{constructor(e,t){super(e),this.response=t}}class Xl extends Rn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ji.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Zi[e]!==void 0){Zi[e].push({onLoad:t,onProgress:i,onError:n});return}Zi[e]=[],Zi[e].push({onLoad:t,onProgress:i,onError:n});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Zi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0;let x=0;const g=new ReadableStream({start(p){b();function b(){u.read().then(({done:A,value:v})=>{if(A)p.close();else{x+=v.byteLength;const M=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let y=0,w=h.length;y<w;y++){const _=h[y];_.onProgress&&_.onProgress(M)}p.enqueue(v),b()}},A=>{p.error(A)})}}});return new Response(g)}else throw new Tp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Ji.add(`file:${e}`,c);const h=Zi[e];delete Zi[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Zi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Zi[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Wn=new WeakMap;class Ep extends Rn{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ji.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Wn.get(a);u===void 0&&(u=[],Wn.set(a,u)),u.push({onLoad:t,onError:n})}return a}const o=tr("img");function l(){h(),t&&t(this);const u=Wn.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Wn.delete(this),r.manager.itemEnd(e)}function c(u){h(),n&&n(u),Ji.remove(`image:${e}`);const d=Wn.get(this)||[];for(let f=0;f<d.length;f++){const m=d[f];m.onError&&m.onError(u)}Wn.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ji.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class Ap extends Rn{constructor(e){super(e)}load(e,t,i,n){const r=this,a=new En,o=new Xl(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){n!==void 0?n(h):ke(h);return}r._applyTexData(a,c),t&&t(a,c)},i,n),a}createDataTexture(e){const t=new En;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:gi,e.wrapT=t.wrapT!==void 0?t.wrapT:gi,e.magFilter=t.magFilter!==void 0?t.magFilter:ot,e.minFilter=t.minFilter!==void 0?t.minFilter:ot,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=li),t.mipmapCount===1&&(e.minFilter=ot),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}}class Iu extends Rn{constructor(e){super(e)}load(e,t,i,n){const r=new zt,a=new Ep(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,n),r}}class ba extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Rp extends ba{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const no=new Ue,nh=new I,sh=new I;class ql{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zl,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;nh.setFromMatrixPosition(e.matrixWorld),t.position.copy(nh),sh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){no.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(no,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;e.coordinateSystem===er||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(no)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Or=new I,Br=new Yt,Li=new I;class Du extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Or,Br,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Or,Br,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Or,Br,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Or,Br,Li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const un=new I,rh=new oe,ah=new oe;class jt extends Du{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=as*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ws*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return as*2*Math.atan(Math.tan(Ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(un.x,un.y).multiplyScalar(-e/un.z),un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(un.x,un.y).multiplyScalar(-e/un.z)}getViewSize(e,t){return this.getViewBounds(e,rh,ah),t.subVectors(ah,rh)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ws*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Cp extends ql{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=as*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||n!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=n,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Pp extends ba{constructor(e,t,i=0,n=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Cp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Ip extends ql{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0}}class wa extends ba{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Ip}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class gs extends Du{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Dp extends ql{constructor(){super(new gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jr extends ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new Dp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class qs{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Lp extends Qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const so=new WeakMap;class Up extends Rn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ie("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ie("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ji.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{so.has(a)===!0?(n&&n(so.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ji.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){n&&n(c),so.set(l,c),Ji.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ji.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Xn=-90,qn=1;class Np extends _t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new jt(Xn,qn,e,t);n.layers=this.layers,this.add(n);const r=new jt(Xn,qn,e,t);r.layers=this.layers,this.add(r);const a=new jt(Xn,qn,e,t);a.layers=this.layers,this.add(a);const o=new jt(Xn,qn,e,t);o.layers=this.layers,this.add(o);const l=new jt(Xn,qn,e,t);l.layers=this.layers,this.add(l);const c=new jt(Xn,qn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===er)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Fp extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Op{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Bp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Bp(){this._document.hidden===!1&&this.reset()}class zp{constructor(e,t,i){this.binding=e,this.valueSize=i;let n,r,a;switch(t){case"quaternion":n=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":n=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:n=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=n,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const i=this.buffer,n=this.valueSize,r=e*n+n;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==n;++o)i[r+o]=i[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(i,r,0,o,n)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,i=this.valueSize,n=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,n,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,i=this.buffer,n=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(i,n,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(i,n,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){o.setValue(i,n);break}}saveOriginalState(){const e=this.binding,t=this.buffer,i=this.valueSize,n=i*this._origIndex;e.getValue(t,n);for(let r=i,a=n;r!==a;++r)t[r]=t[n+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,n,r){if(n>=.5)for(let a=0;a!==r;++a)e[t+a]=e[i+a]}_slerp(e,t,i,n){Yt.slerpFlat(e,t,e,t,e,i,n)}_slerpAdditive(e,t,i,n,r){const a=this._workIndex*r;Yt.multiplyQuaternionsFlat(e,a,e,t,e,i),Yt.slerpFlat(e,t,e,t,e,a,n)}_lerp(e,t,i,n,r){const a=1-n;for(let o=0;o!==r;++o){const l=t+o;e[l]=e[l]*a+e[i+o]*n}}_lerpAdditive(e,t,i,n,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[i+a]*n}}}const Yl="\\[\\]\\.:\\/",kp=new RegExp("["+Yl+"]","g"),Kl="[^"+Yl+"]",Hp="[^"+Yl.replace("\\.","")+"]",Vp=/((?:WC+[\/:])*)/.source.replace("WC",Kl),Gp=/(WCOD+)?/.source.replace("WCOD",Hp),Wp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl),Xp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl),qp=new RegExp("^"+Vp+Gp+Wp+Xp+"$"),Yp=["material","materials","bones","map"];class Kp{constructor(e,t,i){const n=i||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class at{constructor(e,t,i){this.path=t,this.parsedPath=i||at.parseTrackName(t),this.node=at.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new at.Composite(e,t,i):new at(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kp,"")}static parseTrackName(e){const t=qp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){const r=i.nodeName.substring(n+1);Yp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,n=t.propertyName;let r=t.propertyIndex;if(e||(e=at.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[n];if(a===void 0){const c=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}at.Composite=Kp;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Zp{constructor(e,t,i=null,n=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=n;const r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Jn,endingEnd:Jn};for(let c=0;c!==a;++c){const h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=$d,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){const n=this._clip.duration,r=e._clip.duration,a=r/n,o=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){const n=this._mixer,r=n.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=n._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/a,c[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,n){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Jd:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Pl:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(n,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const i=this._weightInterpolant;if(i!==null){const n=i.evaluate(e)[0];t*=n,e>i.parameterPositions[1]&&(this.stopFading(),n===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const i=this._timeScaleInterpolant;if(i!==null){const n=i.evaluate(e)[0];t*=n,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,i=this.loop;let n=this.time+e,r=this._loopCount;const a=i===jd;if(e===0)return r===-1?n:a&&(r&1)===1?t-n:n;if(i===du){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(n>=t)n=t;else if(n<0)n=0;else{this.time=n;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),n>=t||n<0){const o=Math.floor(n/t);n-=t*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,n=e>0?t:0,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=n,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=n;if(a&&(r&1)===1)return t-n}return n}_setEndings(e,t,i){const n=this._interpolantSettings;i?(n.endingStart=Qn,n.endingEnd=Qn):(e?n.endingStart=this.zeroSlopeAtStart?Qn:Jn:n.endingStart=ra,t?n.endingEnd=this.zeroSlopeAtEnd?Qn:Jn:n.endingEnd=ra)}_scheduleFading(e,t,i){const n=this._mixer,r=n.time;let a=this._weightInterpolant;a===null&&(a=n._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=i,this}}const $p=new Float32Array(1);class jp extends nn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const i=e._localRoot||this._root,n=e._clip.tracks,r=n.length,a=e._propertyBindings,o=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){const d=n[u],f=d.name;let m=h[f];if(m!==void 0)++m.referenceCount,a[u]=m;else{if(m=a[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,f));continue}const x=t&&t._propertyBindings[u].binding.parsedPath;m=new zp(at.create(i,f,x),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,f),a[u]=m}o[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const i=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip[n];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,i)}const t=e._propertyBindings;for(let i=0,n=t.length;i!==n;++i){const r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let i=0,n=t.length;i!==n;++i){const r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){const n=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=n.length,n.push(e),a.actionByRoot[i]=e}_removeInactiveAction(e){const t=this._actions,i=t[t.length-1],n=e._cacheIndex;i._cacheIndex=n,t[n]=i,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let i=0,n=t.length;i!==n;++i){const r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,i=e._cacheIndex,n=this._nActiveActions++,r=t[n];e._cacheIndex=n,t[n]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){const t=this._actions,i=e._cacheIndex,n=--this._nActiveActions,r=t[n];e._cacheIndex=n,t[n]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){const n=this._bindingsByRootAndName,r=this._bindings;let a=n[t];a===void 0&&(a={},n[t]=a),a[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,i=e.binding,n=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a[n],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[n]}_lendBinding(e){const t=this._bindings,i=e._cacheIndex,n=this._nActiveBindings++,r=t[n];e._cacheIndex=n,t[n]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){const t=this._bindings,i=e._cacheIndex,n=--this._nActiveBindings,r=t[n];e._cacheIndex=n,t[n]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let i=e[t];return i===void 0&&(i=new Ru(new Float32Array(2),new Float32Array(2),1,$p),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){const t=this._controlInterpolants,i=e.__cacheIndex,n=--this._nActiveControlInterpolants,r=t[n];e.__cacheIndex=n,t[n]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){const n=t||this._root,r=n.uuid;let a=typeof e=="string"?ol.findByName(n,e):e;const o=a!==null?a.uuid:e,l=this._actionsByClip[o];let c=null;if(i===void 0&&(a!==null?i=a.blendMode:i=Pl),l!==void 0){const u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const h=new Zp(this,a,t,i);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){const i=t||this._root,n=i.uuid,r=typeof e=="string"?ol.findByName(i,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[n]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;const t=this._actions,i=this._nActiveActions,n=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(n,e,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,i=e.uuid,n=this._actionsByClip,r=n[i];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete n[i]}}uncacheRoot(e){const t=e.uuid,i=this._actionsByClip;for(const a in i){const o=i[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const n=this._bindingsByRootAndName,r=n[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}}const oh=new Ue;class Jp{constructor(e,t,i=0,n=1/0){this.ray=new us(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new Nl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return oh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(oh),this}intersectObject(e,t=!0,i=[]){return ll(e,this,i,t),i.sort(lh),i}intersectObjects(e,t=!0,i=[]){for(let n=0,r=e.length;n<r;n++)ll(e[n],this,i,t);return i.sort(lh),i}}function lh(s,e){return s.distance-e.distance}function ll(s,e,t,i){let n=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)ll(r[a],e,t,!0)}}class ua{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const nc=class nc{constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){const r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=n,this}};nc.prototype.isMatrix2=!0;let ch=nc;class Qp extends ya{constructor(e,t=1,i=16776960){const n=i,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new Qe;a.setAttribute("position",new Ke(r,3)),a.computeBoundingSphere(),super(a,new kl({color:n,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;const o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new Qe;l.setAttribute("position",new Ke(o,3)),l.computeBoundingSphere(),this.add(new Pe(l,new Pt({color:n,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}}class em extends nn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function hh(s,e,t,i){const n=tm(i);switch(t){case hu:return s*e;case xa:return s*e/n.components*n.byteLength;case Al:return s*e/n.components*n.byteLength;case Tn:return s*e*2/n.components*n.byteLength;case Rl:return s*e*2/n.components*n.byteLength;case uu:return s*e*3/n.components*n.byteLength;case ci:return s*e*4/n.components*n.byteLength;case Cl:return s*e*4/n.components*n.byteLength;case qr:case Yr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Kr:case Zr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Co:case Io:return Math.max(s,16)*Math.max(e,8)/4;case Ro:case Po:return Math.max(s,8)*Math.max(e,8)/2;case Do:case Lo:case No:case Fo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Uo:case na:case Oo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Bo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case zo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ko:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Go:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Xo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case qo:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ko:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case $o:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case jo:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Jo:case Qo:case el:return Math.ceil(s/4)*Math.ceil(e/4)*16;case tl:case il:return Math.ceil(s/4)*Math.ceil(e/4)*8;case sa:case nl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tm(s){switch(s){case oi:case au:return{byteLength:1,components:1};case Zs:case ou:case Lt:return{byteLength:2,components:1};case Tl:case El:return{byteLength:2,components:4};case ki:case wl:case ni:return{byteLength:4,components:1};case lu:case cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_l}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_l);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Lu(){let s=null,e=!1,t=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function im(s){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sm=`#ifdef USE_ALPHAHASH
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
#endif`,rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cm=`#ifdef USE_AOMAP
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
#endif`,hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,um=`#ifdef USE_BATCHING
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
#endif`,dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gm=`#ifdef USE_IRIDESCENCE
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
#endif`,vm=`#ifdef USE_BUMPMAP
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Em=`#define PI 3.141592653589793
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
} // validated`,Am=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rm=`vec3 transformedNormal = objectNormal;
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
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wm=`#ifdef USE_GRADIENTMAP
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
}`,Xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Km=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zm=`#ifdef USE_ENVMAP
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
#endif`,$m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eg=`PhysicalMaterial material;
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
#endif`,tg=`uniform sampler2D dfgLUT;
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
}`,ig=`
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,sg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fg=`#if defined( USE_POINTS_UV )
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
#endif`,pg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_g=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`#ifdef USE_MORPHTARGETS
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
#endif`,yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Eg=`#ifdef USE_NORMALMAP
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
#endif`,Ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vg=`float getShadowMask() {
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
}`,Gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wg=`#ifdef USE_SKINNING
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
#endif`,Xg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Yg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const n0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s0=`uniform sampler2D t2D;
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`#include <common>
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
}`,h0=`#if DEPTH_PACKING == 3200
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
}`,u0=`#define DISTANCE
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
}`,d0=`#define DISTANCE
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`uniform float scale;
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
}`,g0=`uniform vec3 diffuse;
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
}`,v0=`#include <common>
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
}`,_0=`uniform vec3 diffuse;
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
}`,x0=`#define LAMBERT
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
}`,y0=`#define LAMBERT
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
}`,M0=`#define MATCAP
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
}`,S0=`#define MATCAP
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
}`,b0=`#define NORMAL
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
}`,w0=`#define NORMAL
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
}`,T0=`#define PHONG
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
}`,E0=`#define PHONG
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
}`,A0=`#define STANDARD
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
}`,R0=`#define STANDARD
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
}`,C0=`#define TOON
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
}`,P0=`#define TOON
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
}`,I0=`uniform float size;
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
}`,D0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,U0=`uniform vec3 color;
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
}`,N0=`uniform float rotation;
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
}`,F0=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:nm,alphahash_pars_fragment:sm,alphamap_fragment:rm,alphamap_pars_fragment:am,alphatest_fragment:om,alphatest_pars_fragment:lm,aomap_fragment:cm,aomap_pars_fragment:hm,batching_pars_vertex:um,batching_vertex:dm,begin_vertex:fm,beginnormal_vertex:pm,bsdfs:mm,iridescence_fragment:gm,bumpmap_pars_fragment:vm,clipping_planes_fragment:_m,clipping_planes_pars_fragment:xm,clipping_planes_pars_vertex:ym,clipping_planes_vertex:Mm,color_fragment:Sm,color_pars_fragment:bm,color_pars_vertex:wm,color_vertex:Tm,common:Em,cube_uv_reflection_fragment:Am,defaultnormal_vertex:Rm,displacementmap_pars_vertex:Cm,displacementmap_vertex:Pm,emissivemap_fragment:Im,emissivemap_pars_fragment:Dm,colorspace_fragment:Lm,colorspace_pars_fragment:Um,envmap_fragment:Nm,envmap_common_pars_fragment:Fm,envmap_pars_fragment:Om,envmap_pars_vertex:Bm,envmap_physical_pars_fragment:Zm,envmap_vertex:zm,fog_vertex:km,fog_pars_vertex:Hm,fog_fragment:Vm,fog_pars_fragment:Gm,gradientmap_pars_fragment:Wm,lightmap_pars_fragment:Xm,lights_lambert_fragment:qm,lights_lambert_pars_fragment:Ym,lights_pars_begin:Km,lights_toon_fragment:$m,lights_toon_pars_fragment:jm,lights_phong_fragment:Jm,lights_phong_pars_fragment:Qm,lights_physical_fragment:eg,lights_physical_pars_fragment:tg,lights_fragment_begin:ig,lights_fragment_maps:ng,lights_fragment_end:sg,lightprobes_pars_fragment:rg,logdepthbuf_fragment:ag,logdepthbuf_pars_fragment:og,logdepthbuf_pars_vertex:lg,logdepthbuf_vertex:cg,map_fragment:hg,map_pars_fragment:ug,map_particle_fragment:dg,map_particle_pars_fragment:fg,metalnessmap_fragment:pg,metalnessmap_pars_fragment:mg,morphinstance_vertex:gg,morphcolor_vertex:vg,morphnormal_vertex:_g,morphtarget_pars_vertex:xg,morphtarget_vertex:yg,normal_fragment_begin:Mg,normal_fragment_maps:Sg,normal_pars_fragment:bg,normal_pars_vertex:wg,normal_vertex:Tg,normalmap_pars_fragment:Eg,clearcoat_normal_fragment_begin:Ag,clearcoat_normal_fragment_maps:Rg,clearcoat_pars_fragment:Cg,iridescence_pars_fragment:Pg,opaque_fragment:Ig,packing:Dg,premultiplied_alpha_fragment:Lg,project_vertex:Ug,dithering_fragment:Ng,dithering_pars_fragment:Fg,roughnessmap_fragment:Og,roughnessmap_pars_fragment:Bg,shadowmap_pars_fragment:zg,shadowmap_pars_vertex:kg,shadowmap_vertex:Hg,shadowmask_pars_fragment:Vg,skinbase_vertex:Gg,skinning_pars_vertex:Wg,skinning_vertex:Xg,skinnormal_vertex:qg,specularmap_fragment:Yg,specularmap_pars_fragment:Kg,tonemapping_fragment:Zg,tonemapping_pars_fragment:$g,transmission_fragment:jg,transmission_pars_fragment:Jg,uv_pars_fragment:Qg,uv_pars_vertex:e0,uv_vertex:t0,worldpos_vertex:i0,background_vert:n0,background_frag:s0,backgroundCube_vert:r0,backgroundCube_frag:a0,cube_vert:o0,cube_frag:l0,depth_vert:c0,depth_frag:h0,distance_vert:u0,distance_frag:d0,equirect_vert:f0,equirect_frag:p0,linedashed_vert:m0,linedashed_frag:g0,meshbasic_vert:v0,meshbasic_frag:_0,meshlambert_vert:x0,meshlambert_frag:y0,meshmatcap_vert:M0,meshmatcap_frag:S0,meshnormal_vert:b0,meshnormal_frag:w0,meshphong_vert:T0,meshphong_frag:E0,meshphysical_vert:A0,meshphysical_frag:R0,meshtoon_vert:C0,meshtoon_frag:P0,points_vert:I0,points_frag:D0,shadow_vert:L0,shadow_frag:U0,sprite_vert:N0,sprite_frag:F0},ge={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new I},probesMax:{value:new I},probesResolution:{value:new I}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Fi={basic:{uniforms:$t([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:$t([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:$t([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:$t([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:$t([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new re(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:$t([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:$t([ge.points,ge.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:$t([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:$t([ge.common,ge.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:$t([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:$t([ge.sprite,ge.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:$t([ge.common,ge.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:$t([ge.lights,ge.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Fi.physical={uniforms:$t([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const zr={r:0,b:0,g:0},O0=new Ue,Uu=new Ge;Uu.set(-1,0,0,0,1,0,0,0,1);function B0(s,e,t,i,n,r){const a=new re(0);let o=n===!0?0:1,l,c,h=null,u=0,d=null;function f(b){let A=b.isScene===!0?b.background:null;if(A&&A.isTexture){const v=b.backgroundBlurriness>0;A=e.get(A,v)}return A}function m(b){let A=!1;const v=f(b);v===null?g(a,o):v&&v.isColor&&(g(v,1),A=!0);const M=s.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(b,A){const v=f(A);v&&(v.isCubeTexture||v.mapping===_a)?(c===void 0&&(c=new Pe(new Gi(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:ls(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,y,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(O0.makeRotationFromEuler(A.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Uu),c.material.toneMapped=Ze.getTransfer(v.colorSpace)!==rt,(h!==v||u!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Pe(new Tt(2,2),new Je({name:"BackgroundMaterial",uniforms:ls(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(v.colorSpace)!==rt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function g(b,A){b.getRGB(zr,Eu(s)),t.buffers.color.setClear(zr.r,zr.g,zr.b,A,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,A=1){a.set(b),o=A,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,g(a,o)},render:m,addToRenderList:x,dispose:p}}function z0(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null);let r=n,a=!1;function o(L,D,U,C,N){let z=!1;const X=u(L,C,U,D);r!==X&&(r=X,c(r.object)),z=f(L,C,U,N),z&&m(L,C,U,N),N!==null&&e.update(N,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,v(L,D,U,C),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function u(L,D,U,C){const N=C.wireframe===!0;let z=i[D.id];z===void 0&&(z={},i[D.id]=z);const X=L.isInstancedMesh===!0?L.id:0;let Q=z[X];Q===void 0&&(Q={},z[X]=Q);let q=Q[U.id];q===void 0&&(q={},Q[U.id]=q);let W=q[N];return W===void 0&&(W=d(l()),q[N]=W),W}function d(L){const D=[],U=[],C=[];for(let N=0;N<t;N++)D[N]=0,U[N]=0,C[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:C,object:L,attributes:{},index:null}}function f(L,D,U,C){const N=r.attributes,z=D.attributes;let X=0;const Q=U.getAttributes();for(const q in Q)if(Q[q].location>=0){const te=N[q];let ie=z[q];if(ie===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(ie=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(ie=L.instanceColor)),te===void 0||te.attribute!==ie||ie&&te.data!==ie.data)return!0;X++}return r.attributesNum!==X||r.index!==C}function m(L,D,U,C){const N={},z=D.attributes;let X=0;const Q=U.getAttributes();for(const q in Q)if(Q[q].location>=0){let te=z[q];te===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(te=L.instanceColor));const ie={};ie.attribute=te,te&&te.data&&(ie.data=te.data),N[q]=ie,X++}r.attributes=N,r.attributesNum=X,r.index=C}function x(){const L=r.newAttributes;for(let D=0,U=L.length;D<U;D++)L[D]=0}function g(L){p(L,0)}function p(L,D){const U=r.newAttributes,C=r.enabledAttributes,N=r.attributeDivisors;U[L]=1,C[L]===0&&(s.enableVertexAttribArray(L),C[L]=1),N[L]!==D&&(s.vertexAttribDivisor(L,D),N[L]=D)}function b(){const L=r.newAttributes,D=r.enabledAttributes;for(let U=0,C=D.length;U<C;U++)D[U]!==L[U]&&(s.disableVertexAttribArray(U),D[U]=0)}function A(L,D,U,C,N,z,X){X===!0?s.vertexAttribIPointer(L,D,U,N,z):s.vertexAttribPointer(L,D,U,C,N,z)}function v(L,D,U,C){x();const N=C.attributes,z=U.getAttributes(),X=D.defaultAttributeValues;for(const Q in z){const q=z[Q];if(q.location>=0){let W=N[Q];if(W===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(W=L.instanceColor)),W!==void 0){const te=W.normalized,ie=W.itemSize,se=e.get(W);if(se===void 0)continue;const pe=se.buffer,Ne=se.type,Ve=se.bytesPerElement,H=Ne===s.INT||Ne===s.UNSIGNED_INT||W.gpuType===wl;if(W.isInterleavedBufferAttribute){const j=W.data,fe=j.stride,Be=W.offset;if(j.isInstancedInterleavedBuffer){for(let ve=0;ve<q.locationSize;ve++)p(q.location+ve,j.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ve=0;ve<q.locationSize;ve++)g(q.location+ve);s.bindBuffer(s.ARRAY_BUFFER,pe);for(let ve=0;ve<q.locationSize;ve++)A(q.location+ve,ie/q.locationSize,Ne,te,fe*Ve,(Be+ie/q.locationSize*ve)*Ve,H)}else{if(W.isInstancedBufferAttribute){for(let j=0;j<q.locationSize;j++)p(q.location+j,W.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let j=0;j<q.locationSize;j++)g(q.location+j);s.bindBuffer(s.ARRAY_BUFFER,pe);for(let j=0;j<q.locationSize;j++)A(q.location+j,ie/q.locationSize,Ne,te,ie*Ve,ie/q.locationSize*j*Ve,H)}}else if(X!==void 0){const te=X[Q];if(te!==void 0)switch(te.length){case 2:s.vertexAttrib2fv(q.location,te);break;case 3:s.vertexAttrib3fv(q.location,te);break;case 4:s.vertexAttrib4fv(q.location,te);break;default:s.vertexAttrib1fv(q.location,te)}}}}b()}function M(){T();for(const L in i){const D=i[L];for(const U in D){const C=D[U];for(const N in C){const z=C[N];for(const X in z)h(z[X].object),delete z[X];delete C[N]}}delete i[L]}}function y(L){if(i[L.id]===void 0)return;const D=i[L.id];for(const U in D){const C=D[U];for(const N in C){const z=C[N];for(const X in z)h(z[X].object),delete z[X];delete C[N]}}delete i[L.id]}function w(L){for(const D in i){const U=i[D];for(const C in U){const N=U[C];if(N[L.id]===void 0)continue;const z=N[L.id];for(const X in z)h(z[X].object),delete z[X];delete N[L.id]}}}function _(L){for(const D in i){const U=i[D],C=L.isInstancedMesh===!0?L.id:0,N=U[C];if(N!==void 0){for(const z in N){const X=N[z];for(const Q in X)h(X[Q].object),delete X[Q];delete N[z]}delete U[C],Object.keys(U).length===0&&delete i[D]}}}function T(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:T,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:y,releaseStatesOfObject:_,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function k0(s,e,t){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function H0(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(w){return!(w!==ci&&i.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const _=w===Lt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==oi&&w!==ni&&!_&&i.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),A=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=s.getParameter(s.MAX_SAMPLES),y=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:v,maxSamples:M,samples:y}}function V0(s){const e=this;let t=null,i=0,n=!1,r=!1;const a=new ii,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!n||m===null||m.length===0||r&&!g)r?h(null):c();else{const b=r?0:i,A=b*4;let v=p.clippingState||null;l.value=v,v=h(m,d,A,f);for(let M=0;M!==A;++M)v[M]=t[M];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const p=f+x*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let A=0,v=f;A!==x;++A,v+=4)a.copy(u[A]).applyMatrix4(b,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}const es=4,G0=6,W0=20,X0=256,Ps=new gs,uh=new re;let ro=null,ao=0,oo=0,lo=!1;const q0=new I,xn=new I;class da{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,n=100,r={}){const{size:a=256,position:o=q0}=r;ro=this._renderer.getRenderTarget(),ao=this._renderer.getActiveCubeFace(),oo=this._renderer.getActiveMipmapLevel(),lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,n,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ro,ao,oo),this._renderer.xr.enabled=lo,e.scissorTest=!1,Yn(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wn||e.mapping===rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ro=this._renderer.getRenderTarget(),ao=this._renderer.getActiveCubeFace(),oo=this._renderer.getActiveMipmapLevel(),lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ot,minFilter:ot,generateMipmaps:!1,type:Lt,format:ci,colorSpace:si,depthBuffer:!1},n=dh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dh(e,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Y0(r)),this._blurMaterial=Z0(r,e,t),this._ggxMaterial=K0(r,e,t)}return n}_compileMaterial(e){const t=new Pe(new Qe,e);this._renderer.compile(t,Ps)}_sceneToCubeUV(e,t,i,n,r){const l=new jt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(uh),u.toneMapping=Ei,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Pe(new Gi,new Pt({name:"PMREM.Background",side:wt,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,g=x.material;let p=!1;const b=e.background;b?b.isColor&&(g.color.copy(b),e.background=null,p=!0):(g.color.copy(uh),p=!0);for(let A=0;A<6;A++){const v=A%3;v===0?(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[A],r.y,r.z)):v===1?(l.up.set(0,0,c[A]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[A],r.z)):(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[A]));const M=this._cubeSize;Yn(n,v*M,A>2?M:0,M,M),u.setRenderTarget(n),p&&u.render(x,l),u.render(e,l)}u.toneMapping=f,u.autoClear=d,e.background=b}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===wn||e.mapping===rs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=ph()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fh());const r=n?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Yn(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Ps)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodMeshes.length;for(let r=1;r<n;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){const n=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;const l=a.uniforms,c=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=c*1.25,f=u*d,{_lodMax:m}=this,x=this._sizeLods[i],g=3*x*(i>m-es?i-m+es:0),p=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=m-t,Yn(r,g,p,3*x,2*x),n.setRenderTarget(r),n.render(o,Ps),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-i,Yn(e,g,p,3*x,2*x),n.setRenderTarget(e),n.render(o,Ps)}_blur(e,t,i,n){const r=this._pingPongRenderTarget,a=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,n,r){const a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[n];l.material=o;const c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;const h=this._sizeLods[n],u=3*h*(n>this._lodMax-es?n-this._lodMax+es:0),d=4*(this._cubeSize-h);Yn(t,u,d,3*h,2*h),a.setRenderTarget(t),a.render(l,Ps)}}function Y0(s){const e=[],t=[];let i=s;const n=s-es+1+G0;for(let r=0;r<n;r++){const a=Math.pow(2,i);e.push(a);const o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,d=6,f=3,m=new Float32Array(f*d*u),x=new Float32Array(f*d*u);for(let p=0;p<u;p++){const b=p%3*2/3-1,A=p>2?0:-1,v=[b,A,0,b+2/3,A,0,b+2/3,A+1,0,b,A,0,b+2/3,A+1,0,b,A+1,0];m.set(v,f*d*p);for(let M=0;M<d;M++){const y=h[M*2]*2-1,w=h[M*2+1]*2-1;p===0?xn.set(1,w,y):p===1?xn.set(-y,1,-w):p===2?xn.set(-y,w,1):p===3?xn.set(-1,w,-y):p===4?xn.set(-y,-1,w):xn.set(y,w,-1),xn.toArray(x,(p*d+M)*f)}}const g=new Qe;g.setAttribute("position",new mt(m,f)),g.setAttribute("outputDirection",new mt(x,f)),t.push(new Pe(g,null)),i>es&&i--}return{lodMeshes:t,sizeLods:e}}function dh(s,e,t){const i=new kt(s,e,t);return i.texture.mapping=_a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Yn(s,e,t,i,n){s.viewport.set(e,t,i,n),s.scissor.set(e,t,i,n)}function K0(s,e,t){return new Je({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:X0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ta(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Z0(s,e,t){return new Je({name:"SphericalGaussianBlur",defines:{SAMPLES:W0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ta(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function fh(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ta(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function ph(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ta(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Ta(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Nu extends kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new wu(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Gi(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wt,blending:vi});r.uniforms.tEquirect.value=t;const a=new Pe(n,r),o=t.minFilter;return t.minFilter===li&&(t.minFilter=ot),new Np(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}}function $0(s){let e=new WeakMap,t=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===Pa||f===Ia)if(e.has(d)){const m=e.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const x=new Nu(m.height);return x.fromEquirectangularTexture(s,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){const f=d.mapping,m=f===Pa||f===Ia,x=f===wn||f===rs;if(m||x){let g=t.get(d);const p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new da(s)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const b=d.image;return m&&b&&b.height>0||x&&b&&l(b)?(i===null&&(i=new da(s)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Pa?d.mapping=wn:f===Ia&&(d.mapping=rs),d}function l(d){let f=0;const m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function c(d){const f=d.target;f.removeEventListener("dispose",c);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function j0(s){const e={};function t(i){if(e[i]!==void 0)return e[i];const n=s.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&is("WebGLRenderer: "+i+" extension not supported."),n}}}function J0(s,e,t,i){const n={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete n[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",a),n[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,m=u.attributes.position;let x=0;if(m===void 0)return;if(f!==null){const b=f.array;x=f.version;for(let A=0,v=b.length;A<v;A+=3){const M=b[A+0],y=b[A+1],w=b[A+2];d.push(M,y,y,w,w,M)}}else{const b=m.array;x=m.version;for(let A=0,v=b.length/3-1;A<v;A+=3){const M=A+0,y=A+1,w=A+2;d.push(M,y,y,w,w,M)}}const g=new(m.count>=65535?Mu:yu)(d,1);g.version=x;const p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Q0(s,e,t){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ev(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:ke("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function tv(s,e,t){const i=new WeakMap,n=new tt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let T=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let A=0;f===!0&&(A=1),m===!0&&(A=2),x===!0&&(A=3);let v=o.attributes.position.count*A,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const y=new Float32Array(v*M*4*u),w=new vu(y,v,M,u);w.type=ni,w.needsUpdate=!0;const _=A*4;for(let R=0;R<u;R++){const L=g[R],D=p[R],U=b[R],C=v*M*4*R;for(let N=0;N<L.count;N++){const z=N*_;f===!0&&(n.fromBufferAttribute(L,N),y[C+z+0]=n.x,y[C+z+1]=n.y,y[C+z+2]=n.z,y[C+z+3]=0),m===!0&&(n.fromBufferAttribute(D,N),y[C+z+4]=n.x,y[C+z+5]=n.y,y[C+z+6]=n.z,y[C+z+7]=0),x===!0&&(n.fromBufferAttribute(U,N),y[C+z+8]=n.x,y[C+z+9]=n.y,y[C+z+10]=n.z,y[C+z+11]=U.itemSize===4?n.w:1)}}d={count:u,texture:w,size:new oe(v,M)},i.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function iv(s,e,t,i,n){let r=new WeakMap;function a(c){const h=n.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const nv={[yl]:"LINEAR_TONE_MAPPING",[Ml]:"REINHARD_TONE_MAPPING",[Sl]:"CINEON_TONE_MAPPING",[Ks]:"ACES_FILMIC_TONE_MAPPING",[ga]:"AGX_TONE_MAPPING",[va]:"NEUTRAL_TONE_MAPPING",[bl]:"CUSTOM_TONE_MAPPING"};function sv(s,e,t,i,n,r){const a=new kt(e,t,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new Qe;c.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ke([0,2,0,0,2,0],2));const h=new Au({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Pe(c,h),d=new gs(-1,1,1,-1,0,1);let f=null,m=null,x=!1,g,p=null,b=[],A=!1;this.setSize=function(v,M){a.setSize(v,M),o!==null&&o.setSize(v,M),l!==null&&l.setSize(v,M);for(let y=0;y<b.length;y++){const w=b[y];w.setSize&&w.setSize(v,M)}},this.setEffects=function(v){b=v,A=b.length>0&&b[0].isRenderPass===!0;const M=a.width,y=a.height;b.length>0&&o===null&&(o=new kt(M,y,{type:Lt,depthBuffer:!1,stencilBuffer:!1}),l=new kt(M,y,{type:Lt,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<b.length;w++){const _=b[w];_.setSize&&_.setSize(M,y)}},this.begin=function(v,M){if(x||v.toneMapping===Ei&&b.length===0)return!1;if(p=M,M!==null){const y=M.width,w=M.height;(a.width!==y||a.height!==w)&&this.setSize(y,w)}return A===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=Ei,!0},this.hasRenderPass=function(){return A},this.end=function(v,M){v.toneMapping=g,x=!0;let y=a,w=o;for(let _=0;_<b.length;_++){const T=b[_];T.enabled!==!1&&(T.render(v,w,y,M),T.needsSwap!==!1&&(y=w,w=w===o?l:o))}if(f!==v.outputColorSpace||m!==v.toneMapping){f=v.outputColorSpace,m=v.toneMapping,h.defines={},Ze.getTransfer(f)===rt&&(h.defines.SRGB_TRANSFER="");const _=nv[m];_&&(h.defines[_]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,v.setRenderTarget(p),v.render(u,d),p=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const Fu=new zt,cl=new ir(1,1),Ou=new vu,Bu=new _u,zu=new wu,mh=[],gh=[],vh=new Float32Array(16),_h=new Float32Array(9),xh=new Float32Array(4);function vs(s,e,t){const i=s[0];if(i<=0||i>0)return s;const n=e*t;let r=mh[n];if(r===void 0&&(r=new Float32Array(n),mh[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Nt(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function Ft(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Ea(s,e){let t=gh[e];t===void 0&&(t=new Int32Array(e),gh[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function rv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function av(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2fv(this.addr,e),Ft(t,e)}}function ov(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;s.uniform3fv(this.addr,e),Ft(t,e)}}function lv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4fv(this.addr,e),Ft(t,e)}}function cv(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;xh.set(i),s.uniformMatrix2fv(this.addr,!1,xh),Ft(t,i)}}function hv(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;_h.set(i),s.uniformMatrix3fv(this.addr,!1,_h),Ft(t,i)}}function uv(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;vh.set(i),s.uniformMatrix4fv(this.addr,!1,vh),Ft(t,i)}}function dv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function fv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2iv(this.addr,e),Ft(t,e)}}function pv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;s.uniform3iv(this.addr,e),Ft(t,e)}}function mv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4iv(this.addr,e),Ft(t,e)}}function gv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function vv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2uiv(this.addr,e),Ft(t,e)}}function _v(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;s.uniform3uiv(this.addr,e),Ft(t,e)}}function xv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4uiv(this.addr,e),Ft(t,e)}}function yv(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(cl.compareFunction=t.isReversedDepthBuffer()?Dl:Il,r=cl):r=Fu,t.setTexture2D(e||r,n)}function Mv(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Bu,n)}function Sv(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||zu,n)}function bv(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Ou,n)}function wv(s){switch(s){case 5126:return rv;case 35664:return av;case 35665:return ov;case 35666:return lv;case 35674:return cv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return dv;case 35667:case 35671:return fv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return vv;case 36295:return _v;case 36296:return xv;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return bv}}function Tv(s,e){s.uniform1fv(this.addr,e)}function Ev(s,e){const t=vs(e,this.size,2);s.uniform2fv(this.addr,t)}function Av(s,e){const t=vs(e,this.size,3);s.uniform3fv(this.addr,t)}function Rv(s,e){const t=vs(e,this.size,4);s.uniform4fv(this.addr,t)}function Cv(s,e){const t=vs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Pv(s,e){const t=vs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Iv(s,e){const t=vs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Dv(s,e){s.uniform1iv(this.addr,e)}function Lv(s,e){s.uniform2iv(this.addr,e)}function Uv(s,e){s.uniform3iv(this.addr,e)}function Nv(s,e){s.uniform4iv(this.addr,e)}function Fv(s,e){s.uniform1uiv(this.addr,e)}function Ov(s,e){s.uniform2uiv(this.addr,e)}function Bv(s,e){s.uniform3uiv(this.addr,e)}function zv(s,e){s.uniform4uiv(this.addr,e)}function kv(s,e,t){const i=this.cache,n=e.length,r=Ea(t,n);Nt(i,r)||(s.uniform1iv(this.addr,r),Ft(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=cl:a=Fu;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,r[o])}function Hv(s,e,t){const i=this.cache,n=e.length,r=Ea(t,n);Nt(i,r)||(s.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Bu,r[a])}function Vv(s,e,t){const i=this.cache,n=e.length,r=Ea(t,n);Nt(i,r)||(s.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||zu,r[a])}function Gv(s,e,t){const i=this.cache,n=e.length,r=Ea(t,n);Nt(i,r)||(s.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Ou,r[a])}function Wv(s){switch(s){case 5126:return Tv;case 35664:return Ev;case 35665:return Av;case 35666:return Rv;case 35674:return Cv;case 35675:return Pv;case 35676:return Iv;case 5124:case 35670:return Dv;case 35667:case 35671:return Lv;case 35668:case 35672:return Uv;case 35669:case 35673:return Nv;case 5125:return Fv;case 36294:return Ov;case 36295:return Bv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Gv}}class Xv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=wv(t.type)}}class qv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wv(t.type)}}class Yv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.setValue(e,t[o.id],i)}}}const co=/(\w+)(\])?(\[|\.)?/g;function yh(s,e){s.seq.push(e),s.map[e.id]=e}function Kv(s,e,t){const i=s.name,n=i.length;for(co.lastIndex=0;;){const r=co.exec(i),a=co.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){yh(t,c===void 0?new Xv(o,s,e):new qv(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Yv(o),yh(t,u)),t=u}}}class Jr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Kv(o,l,this)}const n=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(e,t,i,n){const r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,r=e.length;n!==r;++n){const a=e[n];a.id in t&&i.push(a)}return i}}function Mh(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const Zv=37297;let $v=0;function jv(s,e){const t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=n;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Sh=new Ge;function Jv(s){Ze._getMatrix(Sh,Ze.workingColorSpace,s);const e=`mat3( ${Sh.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(s)){case aa:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function bh(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+jv(s.getShaderSource(e),o)}else return r}function Qv(s,e){const t=Jv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const e_={[yl]:"Linear",[Ml]:"Reinhard",[Sl]:"Cineon",[Ks]:"ACESFilmic",[ga]:"AgX",[va]:"Neutral",[bl]:"Custom"};function t_(s,e){const t=e_[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const kr=new I;function i_(){Ze.getLuminanceCoefficients(kr);const s=kr.x.toFixed(4),e=kr.y.toFixed(4),t=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zs).join(`
`)}function s_(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function r_(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(e,n),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function zs(s){return s!==""}function wh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Th(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const a_=/^[ \t]*#include +<([\w\d./]+)>/gm;function hl(s){return s.replace(a_,l_)}const o_=new Map;function l_(s,e){let t=We[e];if(t===void 0){const i=o_.get(e);if(i!==void 0)t=We[i],Ie('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return hl(t)}const c_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eh(s){return s.replace(c_,h_)}function h_(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Ah(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const u_={[Hs]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function d_(s){return u_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const f_={[wn]:"ENVMAP_TYPE_CUBE",[rs]:"ENVMAP_TYPE_CUBE",[_a]:"ENVMAP_TYPE_CUBE_UV"};function p_(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":f_[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const m_={[rs]:"ENVMAP_MODE_REFRACTION"};function g_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":m_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const v_={[xl]:"ENVMAP_BLENDING_MULTIPLY",[Yd]:"ENVMAP_BLENDING_MIX",[Kd]:"ENVMAP_BLENDING_ADD"};function __(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":v_[s.combine]||"ENVMAP_BLENDING_NONE"}function x_(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function y_(s,e,t,i){const n=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=d_(t),c=p_(t),h=g_(t),u=__(t),d=x_(t),f=n_(t),m=s_(r),x=n.createProgram();let g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(zs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(zs).join(`
`),p.length>0&&(p+=`
`)):(g=[Ah(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),p=[Ah(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?We.tonemapping_pars_fragment:"",t.toneMapping!==Ei?t_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Qv("linearToOutputTexel",t.outputColorSpace),i_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zs).join(`
`)),a=hl(a),a=wh(a,t),a=Th(a,t),o=hl(o),o=wh(o,t),o=Th(o,t),a=Eh(a),o=Eh(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const A=b+g+a,v=b+p+o,M=Mh(n,n.VERTEX_SHADER,A),y=Mh(n,n.FRAGMENT_SHADER,v);n.attachShader(x,M),n.attachShader(x,y),t.index0AttributeName!==void 0?n.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function w(L){if(s.debug.checkShaderErrors){const D=n.getProgramInfoLog(x)||"",U=n.getShaderInfoLog(M)||"",C=n.getShaderInfoLog(y)||"",N=D.trim(),z=U.trim(),X=C.trim();let Q=!0,q=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,M,y);else{const W=bh(n,M,"vertex"),te=bh(n,y,"fragment");ke("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+W+`
`+te)}else N!==""?Ie("WebGLProgram: Program Info Log:",N):(z===""||X==="")&&(q=!1);q&&(L.diagnostics={runnable:Q,programLog:N,vertexShader:{log:z,prefix:g},fragmentShader:{log:X,prefix:p}})}n.deleteShader(M),n.deleteShader(y),_=new Jr(n,x),T=r_(n,x)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(x,Zv)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$v++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=y,this}let M_=0;class S_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new b_(e),t.set(e,i)),i}}class b_{constructor(e){this.id=M_++,this.code=e,this.usedTimes=0}}function w_(s){return s===Tn||s===na||s===sa}function T_(s,e,t,i,n,r){const a=new Nl,o=new S_,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer;let d=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,T,R,L,D,U){const C=L.fog,N=D.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Q=e.get(_.envMap||z,X),q=Q&&Q.mapping===_a?Q.image.height:null,W=f[_.type];_.precision!==null&&(d=i.getMaxPrecision(_.precision),d!==_.precision&&Ie("WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));const te=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ie=te!==void 0?te.length:0;let se=0;N.morphAttributes.position!==void 0&&(se=1),N.morphAttributes.normal!==void 0&&(se=2),N.morphAttributes.color!==void 0&&(se=3);let pe,Ne,Ve,H;if(W){const gt=Fi[W];pe=gt.vertexShader,Ne=gt.fragmentShader}else{pe=_.vertexShader,Ne=_.fragmentShader;const gt=o.getVertexShaderStage(_),nt=o.getFragmentShaderStage(_);o.update(_,gt,nt),Ve=gt.id,H=nt.id}const j=s.getRenderTarget(),fe=s.state.buffers.depth.getReversed(),Be=D.isInstancedMesh===!0,ve=D.isBatchedMesh===!0,He=!!_.map,xt=!!_.matcap,Se=!!Q,Ae=!!_.aoMap,Fe=!!_.lightMap,ye=!!_.bumpMap&&_.wireframe===!1,it=!!_.normalMap,Ot=!!_.displacementMap,Jt=!!_.emissiveMap,Mt=!!_.metalnessMap,At=!!_.roughnessMap,B=_.anisotropy>0,Ht=_.clearcoat>0,lt=_.dispersion>0,P=_.retroreflectivity>0,S=_.iridescence>0,k=_.sheen>0,Y=_.transmission>0,Z=B&&!!_.anisotropyMap,ae=Ht&&!!_.clearcoatMap,le=Ht&&!!_.clearcoatNormalMap,$=Ht&&!!_.clearcoatRoughnessMap,ee=S&&!!_.iridescenceMap,ce=S&&!!_.iridescenceThicknessMap,De=k&&!!_.sheenColorMap,me=k&&!!_.sheenRoughnessMap,he=!!_.specularMap,Le=!!_.specularColorMap,ze=!!_.specularIntensityMap,Xe=Y&&!!_.transmissionMap,O=Y&&!!_.thicknessMap,ue=!!_.gradientMap,J=!!_.alphaMap,de=_.alphaTest>0,Me=!!_.alphaHash,ne=!!_.extensions;let Oe=Ei;_.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Oe=s.toneMapping);const Re={shaderID:W,shaderType:_.type,shaderName:_.name,vertexShader:pe,fragmentShader:Ne,defines:_.defines,customVertexShaderID:Ve,customFragmentShaderID:H,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:ve,batchingColor:ve&&D._colorsTexture!==null,instancing:Be,instancingColor:Be&&D.instanceColor!==null,instancingMorph:Be&&D.morphTexture!==null,outputColorSpace:j===null?s.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:He,matcap:xt,envMap:Se,envMapMode:Se&&Q.mapping,envMapCubeUVHeight:q,aoMap:Ae,lightMap:Fe,bumpMap:ye,normalMap:it,displacementMap:Ot,emissiveMap:Jt,normalMapObjectSpace:it&&_.normalMapType===tf,normalMapTangentSpace:it&&_.normalMapType===Qs,packedNormalMap:it&&_.normalMapType===Qs&&w_(_.normalMap.format),metalnessMap:Mt,roughnessMap:At,anisotropy:B,anisotropyMap:Z,clearcoat:Ht,clearcoatMap:ae,clearcoatNormalMap:le,clearcoatRoughnessMap:$,dispersion:lt,retroreflection:P,iridescence:S,iridescenceMap:ee,iridescenceThicknessMap:ce,sheen:k,sheenColorMap:De,sheenRoughnessMap:me,specularMap:he,specularColorMap:Le,specularIntensityMap:ze,transmission:Y,transmissionMap:Xe,thicknessMap:O,gradientMap:ue,opaque:_.transparent===!1&&_.blending===Vs&&_.alphaToCoverage===!1,alphaMap:J,alphaTest:de,alphaHash:Me,combine:_.combine,mapUv:He&&m(_.map.channel),aoMapUv:Ae&&m(_.aoMap.channel),lightMapUv:Fe&&m(_.lightMap.channel),bumpMapUv:ye&&m(_.bumpMap.channel),normalMapUv:it&&m(_.normalMap.channel),displacementMapUv:Ot&&m(_.displacementMap.channel),emissiveMapUv:Jt&&m(_.emissiveMap.channel),metalnessMapUv:Mt&&m(_.metalnessMap.channel),roughnessMapUv:At&&m(_.roughnessMap.channel),anisotropyMapUv:Z&&m(_.anisotropyMap.channel),clearcoatMapUv:ae&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:le&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:De&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:me&&m(_.sheenRoughnessMap.channel),specularMapUv:he&&m(_.specularMap.channel),specularColorMapUv:Le&&m(_.specularColorMap.channel),specularIntensityMapUv:ze&&m(_.specularIntensityMap.channel),transmissionMapUv:Xe&&m(_.transmissionMap.channel),thicknessMapUv:O&&m(_.thicknessMap.channel),alphaMapUv:J&&m(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(it||B),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(He||J),fog:!!C,useFog:_.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&it===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:se,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:U.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Oe,decodeVideoTexture:He&&_.map.isVideoTexture===!0&&Ze.getTransfer(_.map.colorSpace)===rt,decodeVideoTextureEmissive:Jt&&_.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(_.emissiveMap.colorSpace)===rt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ft,flipSided:_.side===wt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ne&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&_.extensions.multiDraw===!0||ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function g(_){const T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)T.push(R),T.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(p(T,_),b(T,_),T.push(s.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function p(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapCubeUVHeight),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.morphAttributeCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function b(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function A(_){const T=f[_.type];let R;if(T){const L=Fi[T];R=tn.clone(L.uniforms)}else R=_.uniforms;return R}function v(_,T){let R=h.get(T);return R!==void 0?++R.usedTimes:(R=new y_(s,T,_,n),c.push(R),h.set(T,R)),R}function M(_){if(--_.usedTimes===0){const T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function y(_){o.remove(_)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:A,acquireProgram:v,releaseProgram:M,releaseShaderCache:y,programs:c,dispose:w}}function E_(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function A_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Rh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ch(){const s=[];let e=0;const t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,x,g,p){let b=s[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:p},s[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=m,b.materialVariant=a(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=g,b.group=p),e++,b}function l(d,f,m,x,g,p,b){b.reversedDepth===!0&&(g=-g);const A=o(d,f,m,x,g,p);m.transmission>0?i.push(A):m.transparent===!0?n.push(A):t.push(A)}function c(d,f,m,x,g,p){const b=o(d,f,m,x,g,p);m.transmission>0?i.unshift(b):m.transparent===!0?n.unshift(b):t.unshift(b)}function h(d,f){t.length>1&&t.sort(d||A_),i.length>1&&i.sort(f||Rh),n.length>1&&n.sort(f||Rh)}function u(){for(let d=e,f=s.length;d<f;d++){const m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function R_(){let s=new WeakMap;function e(i,n){const r=s.get(i);let a;return r===void 0?(a=new Ch,s.set(i,[a])):n>=r.length?(a=new Ch,r.push(a)):a=r[n],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function C_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new re};break;case"SpotLight":t={position:new I,direction:new I,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new re,groundColor:new re};break;case"RectAreaLight":t={color:new re,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function P_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let I_=0;function D_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function L_(s){const e=new C_,t=P_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);const n=new I,r=new Ue,a=new Ue;function o(c){let h=0,u=0,d=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,b=0,A=0,v=0,M=0,y=0,w=0,_=0,T=0,R=0;c.sort(D_);for(let D=0,U=c.length;D<U;D++){const C=c[D],N=C.color,z=C.intensity,X=C.distance;let Q=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Tn?Q=C.shadow.map.texture:Q=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=N.r*z,u+=N.g*z,d+=N.b*z;else if(C.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(C.sh.coefficients[q],z);R++}else if(C.isSunLight){const q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const W=C.shadow,te=t.get(C);te.shadowIntensity=W.intensity,te.shadowBias=W.bias,te.shadowNormalBias=W.normalBias,te.shadowRadius=W.radius,te.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[m]=te,i.sunShadowMap[m]=Q;const ie=W.getViewportCount();for(let se=0;se<ie;se++)i.sunShadowMatrix[x+se]=W.getMatrix(se),i.sunShadowCascade[x+se]=W._cascadeData[se];x+=ie,m++}i.sun[f]=q,f++}else if(C.isDirectionalLight){const q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const W=C.shadow,te=t.get(C);te.shadowIntensity=W.intensity,te.shadowBias=W.bias,te.shadowNormalBias=W.normalBias,te.shadowRadius=W.radius,te.shadowMapSize=W.mapSize,i.directionalShadow[g]=te,i.directionalShadowMap[g]=Q,i.directionalShadowMatrix[g]=C.shadow.matrix,M++}i.directional[g]=q,g++}else if(C.isSpotLight){const q=e.get(C);q.position.setFromMatrixPosition(C.matrixWorld),q.color.copy(N).multiplyScalar(z),q.distance=X,q.coneCos=Math.cos(C.angle),q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),q.decay=C.decay,i.spot[b]=q;const W=C.shadow;if(C.map&&(i.spotLightMap[_]=C.map,_++,W.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[b]=W.matrix,C.castShadow){const te=t.get(C);te.shadowIntensity=W.intensity,te.shadowBias=W.bias,te.shadowNormalBias=W.normalBias,te.shadowRadius=W.radius,te.shadowMapSize=W.mapSize,i.spotShadow[b]=te,i.spotShadowMap[b]=Q,w++}b++}else if(C.isRectAreaLight){const q=e.get(C);q.color.copy(N).multiplyScalar(z),q.halfWidth.set(C.width*.5,0,0),q.halfHeight.set(0,C.height*.5,0),i.rectArea[A]=q,A++}else if(C.isPointLight){const q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),q.distance=C.distance,q.decay=C.decay,C.castShadow){const W=C.shadow,te=t.get(C);te.shadowIntensity=W.intensity,te.shadowBias=W.bias,te.shadowNormalBias=W.normalBias,te.shadowRadius=W.radius,te.shadowMapSize=W.mapSize,te.shadowCameraNear=W.camera.near,te.shadowCameraFar=W.camera.far,i.pointShadow[p]=te,i.pointShadowMap[p]=Q,i.pointShadowMatrix[p]=C.shadow.matrix,y++}i.point[p]=q,p++}else if(C.isHemisphereLight){const q=e.get(C);q.skyColor.copy(C.color).multiplyScalar(z),q.groundColor.copy(C.groundColor).multiplyScalar(z),i.hemi[v]=q,v++}}A>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const L=i.hash;(L.sunLength!==f||L.directionalLength!==g||L.pointLength!==p||L.spotLength!==b||L.rectAreaLength!==A||L.hemiLength!==v||L.numSunShadows!==m||L.numDirectionalShadows!==M||L.numPointShadows!==y||L.numSpotShadows!==w||L.numSpotMaps!==_||L.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=g,i.spot.length=b,i.rectArea.length=A,i.point.length=p,i.hemi.length=v,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=w,i.spotShadowMap.length=w,i.spotLightMatrix.length=w+_-T,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=R,L.sunLength=f,L.directionalLength=g,L.pointLength=p,L.spotLength=b,L.rectAreaLength=A,L.hemiLength=v,L.numSunShadows=m,L.numDirectionalShadows=M,L.numPointShadows=y,L.numSpotShadows=w,L.numSpotMaps=_,L.numLightProbes=R,i.version=I_++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,g=0;const p=h.matrixWorldInverse;for(let b=0,A=c.length;b<A;b++){const v=c[b];if(v.isSunLight){const M=i.sun[u];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(p),u++}else if(v.isDirectionalLight){const M=i.directional[d];M.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(p),d++}else if(v.isSpotLight){const M=i.spot[m];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(p),m++}else if(v.isRectAreaLight){const M=i.rectArea[x];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){const M=i.point[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){const M=i.hemi[g];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function Ph(s){const e=new L_(s),t=[],i=[],n=[];function r(d){u.camera=d,t.length=0,i.length=0,n.length=0}function a(d){t.push(d)}function o(d){i.push(d)}function l(d){n.push(d)}function c(){e.setup(t)}function h(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function U_(s){let e=new WeakMap;function t(n,r=0){const a=e.get(n);let o;return a===void 0?(o=new Ph(s),e.set(n,[o])):r>=a.length?(o=new Ph(s),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const N_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F_=`uniform sampler2D shadow_pass;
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
}`,O_=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],B_=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Ih=new Ue,Is=new I,ho=new I;function z_(s,e,t){let i=new zl;const n=new oe,r=new oe,a=new tt,o=new Wl,l=new dp,c={},h=t.maxTextureSize,u={[Ri]:wt,[wt]:Ri,[ft]:ft},d=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:N_,fragmentShader:F_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new Qe;m.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Pe(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hs;let p=this.type;this.render=function(y,w,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===Rd&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hs);const T=s.getRenderTarget(),R=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),D=s.state;D.setBlending(vi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const U=p!==this.type;U&&w.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(N=>N.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,N=y.length;C<N;C++){const z=y[C],X=z.shadow;if(X===void 0){Ie("WebGLShadowMap:",z,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;n.copy(X.mapSize);const Q=X.getFrameExtents();n.multiply(Q),r.copy(X.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/Q.x),n.x=r.x*Q.x,X.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/Q.y),n.y=r.y*Q.y,X.mapSize.y=r.y));const q=s.state.buffers.depth.getReversed();if(X.camera._reversedDepth=q,X.map===null||U===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Os){if(z.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new kt(n.x,n.y,{format:Tn,type:Lt,minFilter:ot,magFilter:ot,generateMipmaps:!1}),X.map.texture.name=z.name+".shadowMap",X.map.depthTexture=new ir(n.x,n.y,ni),X.map.depthTexture.name=z.name+".shadowMapDepth",X.map.depthTexture.format=en,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=bt,X.map.depthTexture.magFilter=bt}else z.isPointLight?(X.map=new Nu(n.x),X.map.depthTexture=new rp(n.x,ki)):(X.map=new kt(n.x,n.y),X.map.depthTexture=new ir(n.x,n.y,ki)),X.map.depthTexture.name=z.name+".shadowMap",X.map.depthTexture.format=en,this.type===Hs?(X.map.depthTexture.compareFunction=q?Dl:Il,X.map.depthTexture.minFilter=ot,X.map.depthTexture.magFilter=ot):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=bt,X.map.depthTexture.magFilter=bt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==n.x||X.map.height!==n.y)&&X.map.setSize(n.x,n.y);const W=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();z.isPointLight!==!0&&X.updateMatrices(z,_);for(let te=0;te<W;te++){const ie=X.getCamera(te);if(z.isPointLight){const se=X.camera,pe=X.matrix,Ne=z.distance||se.far;Ne!==se.far&&(se.far=Ne,se.updateProjectionMatrix()),Is.setFromMatrixPosition(z.matrixWorld),se.position.copy(Is),ho.copy(se.position),ho.add(O_[te]),se.up.copy(B_[te]),se.lookAt(ho),se.updateMatrixWorld(),pe.makeTranslation(-Is.x,-Is.y,-Is.z),Ih.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Ih,se.coordinateSystem,se.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)s.setRenderTarget(X.map,te),s.clear();else{te===0&&(s.setRenderTarget(X.map),s.clear());const se=X.getViewport(te);a.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),D.viewport(a)}i=X.getFrustum(te),v(w,_,ie,z,this.type)}X.isPointLightShadow!==!0&&this.type===Os&&b(X,_),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(T,R,L)};function b(y,w){const _=e.update(x);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new kt(n.x,n.y,{format:Tn,type:Lt}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(w,null,_,d,x,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(w,null,_,f,x,null)}function A(y,w,_,T){let R=null;const L=_.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)R=L;else if(R=_.isPointLight===!0?l:o,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const D=R.uuid,U=w.uuid;let C=c[D];C===void 0&&(C={},c[D]=C);let N=C[U];N===void 0&&(N=R.clone(),C[U]=N,w.addEventListener("dispose",M)),R=N}if(R.visible=w.visible,R.wireframe=w.wireframe,T===Os?R.side=w.shadowSide!==null?w.shadowSide:w.side:R.side=w.shadowSide!==null?w.shadowSide:u[w.side],R.alphaMap=w.alphaMap,R.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,R.map=w.map,R.clipShadows=w.clipShadows,R.clippingPlanes=w.clippingPlanes,R.clipIntersection=w.clipIntersection,R.displacementMap=w.displacementMap,R.displacementScale=w.displacementScale,R.displacementBias=w.displacementBias,R.wireframeLinewidth=w.wireframeLinewidth,R.linewidth=w.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const D=s.properties.get(R);D.light=_}return R}function v(y,w,_,T,R){if(y.visible===!1)return;if(y.layers.test(w.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&R===Os)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,y.matrixWorld);const U=e.update(y),C=y.material;if(Array.isArray(C)){const N=U.groups;for(let z=0,X=N.length;z<X;z++){const Q=N[z],q=C[Q.materialIndex];if(q&&q.visible){const W=A(y,q,T,R);y.onBeforeShadow(s,y,w,_,U,W,Q),s.renderBufferDirect(_,null,U,W,y,Q),y.onAfterShadow(s,y,w,_,U,W,Q)}}}else if(C.visible){const N=A(y,C,T,R);y.onBeforeShadow(s,y,w,_,U,N,null),s.renderBufferDirect(_,null,U,N,y,null),y.onAfterShadow(s,y,w,_,U,N,null)}}const D=y.children;for(let U=0,C=D.length;U<C;U++)v(D[U],w,_,T,R)}function M(y){y.target.removeEventListener("dispose",M);for(const _ in c){const T=c[_],R=y.target.uuid;R in T&&(T[R].dispose(),delete T[R])}}}function k_(s,e){function t(){let O=!1;const ue=new tt;let J=null;const de=new tt(0,0,0,0);return{setMask:function(Me){J!==Me&&!O&&(s.colorMask(Me,Me,Me,Me),J=Me)},setLocked:function(Me){O=Me},setClear:function(Me,ne,Oe,Re,gt){gt===!0&&(Me*=Re,ne*=Re,Oe*=Re),ue.set(Me,ne,Oe,Re),de.equals(ue)===!1&&(s.clearColor(Me,ne,Oe,Re),de.copy(ue))},reset:function(){O=!1,J=null,de.set(-1,0,0,0)}}}function i(){let O=!1,ue=!1,J=null,de=null,Me=null;return{setReversed:function(ne){if(ue!==ne){const Oe=e.get("EXT_clip_control");ne?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),ue=ne;const Re=Me;Me=null,this.setClear(Re)}},getReversed:function(){return ue},setTest:function(ne){ne?j(s.DEPTH_TEST):fe(s.DEPTH_TEST)},setMask:function(ne){J!==ne&&!O&&(s.depthMask(ne),J=ne)},setFunc:function(ne){if(ue&&(ne=pf[ne]),de!==ne){switch(ne){case Mo:s.depthFunc(s.NEVER);break;case So:s.depthFunc(s.ALWAYS);break;case bo:s.depthFunc(s.LESS);break;case Ys:s.depthFunc(s.LEQUAL);break;case wo:s.depthFunc(s.EQUAL);break;case To:s.depthFunc(s.GEQUAL);break;case Eo:s.depthFunc(s.GREATER);break;case Ao:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}de=ne}},setLocked:function(ne){O=ne},setClear:function(ne){Me!==ne&&(Me=ne,ue&&(ne=1-ne),s.clearDepth(ne))},reset:function(){O=!1,J=null,de=null,Me=null,ue=!1}}}function n(){let O=!1,ue=null,J=null,de=null,Me=null,ne=null,Oe=null,Re=null,gt=null;return{setTest:function(nt){O||(nt?j(s.STENCIL_TEST):fe(s.STENCIL_TEST))},setMask:function(nt){ue!==nt&&!O&&(s.stencilMask(nt),ue=nt)},setFunc:function(nt,xi,Ii){(J!==nt||de!==xi||Me!==Ii)&&(s.stencilFunc(nt,xi,Ii),J=nt,de=xi,Me=Ii)},setOp:function(nt,xi,Ii){(ne!==nt||Oe!==xi||Re!==Ii)&&(s.stencilOp(nt,xi,Ii),ne=nt,Oe=xi,Re=Ii)},setLocked:function(nt){O=nt},setClear:function(nt){gt!==nt&&(s.clearStencil(nt),gt=nt)},reset:function(){O=!1,ue=null,J=null,de=null,Me=null,ne=null,Oe=null,Re=null,gt=null}}}const r=new t,a=new i,o=new n,l=new WeakMap,c=new WeakMap;let h={},u={},d={},f=new WeakMap,m=[],x=null,g=!1,p=null,b=null,A=null,v=null,M=null,y=null,w=null,_=new re(0,0,0),T=0,R=!1,L=null,D=null,U=null,C=null,N=null;const z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,Q=0;const q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=Q>=1):q.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=Q>=2);let W=null,te={};const ie=s.getParameter(s.SCISSOR_BOX),se=s.getParameter(s.VIEWPORT),pe=new tt().fromArray(ie),Ne=new tt().fromArray(se);function Ve(O,ue,J,de){const Me=new Uint8Array(4),ne=s.createTexture();s.bindTexture(O,ne),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Oe=0;Oe<J;Oe++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ue,0,s.RGBA,1,1,de,0,s.RGBA,s.UNSIGNED_BYTE,Me):s.texImage2D(ue+Oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Me);return ne}const H={};H[s.TEXTURE_2D]=Ve(s.TEXTURE_2D,s.TEXTURE_2D,1),H[s.TEXTURE_CUBE_MAP]=Ve(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[s.TEXTURE_2D_ARRAY]=Ve(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),H[s.TEXTURE_3D]=Ve(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(s.DEPTH_TEST),a.setFunc(Ys),ye(!1),it(xc),j(s.CULL_FACE),Ae(vi);function j(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function fe(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function Be(O,ue){return d[O]!==ue?(s.bindFramebuffer(O,ue),d[O]=ue,O===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ue),O===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ue),!0):!1}function ve(O,ue){let J=m,de=!1;if(O){J=f.get(ue),J===void 0&&(J=[],f.set(ue,J));const Me=O.textures;if(J.length!==Me.length||J[0]!==s.COLOR_ATTACHMENT0){for(let ne=0,Oe=Me.length;ne<Oe;ne++)J[ne]=s.COLOR_ATTACHMENT0+ne;J.length=Me.length,de=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,de=!0);de&&s.drawBuffers(J)}function He(O){return x!==O?(s.useProgram(O),x=O,!0):!1}const xt={[$n]:s.FUNC_ADD,[Pd]:s.FUNC_SUBTRACT,[Id]:s.FUNC_REVERSE_SUBTRACT};xt[Dd]=s.MIN,xt[Ld]=s.MAX;const Se={[Ud]:s.ZERO,[Nd]:s.ONE,[Fd]:s.SRC_COLOR,[iu]:s.SRC_ALPHA,[Vd]:s.SRC_ALPHA_SATURATE,[kd]:s.DST_COLOR,[Bd]:s.DST_ALPHA,[Od]:s.ONE_MINUS_SRC_COLOR,[nu]:s.ONE_MINUS_SRC_ALPHA,[Hd]:s.ONE_MINUS_DST_COLOR,[zd]:s.ONE_MINUS_DST_ALPHA,[Gd]:s.CONSTANT_COLOR,[Wd]:s.ONE_MINUS_CONSTANT_COLOR,[Xd]:s.CONSTANT_ALPHA,[qd]:s.ONE_MINUS_CONSTANT_ALPHA};function Ae(O,ue,J,de,Me,ne,Oe,Re,gt,nt){if(O===vi){g===!0&&(fe(s.BLEND),g=!1);return}if(g===!1&&(j(s.BLEND),g=!0),O!==Cd){if(O!==p||nt!==R){if((b!==$n||M!==$n)&&(s.blendEquation(s.FUNC_ADD),b=$n,M=$n),nt)switch(O){case Vs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bn:s.blendFunc(s.ONE,s.ONE);break;case yc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Mc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ke("WebGLState: Invalid blending: ",O);break}else switch(O){case Vs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case yc:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",O);break}A=null,v=null,y=null,w=null,_.set(0,0,0),T=0,p=O,R=nt}return}Me=Me||ue,ne=ne||J,Oe=Oe||de,(ue!==b||Me!==M)&&(s.blendEquationSeparate(xt[ue],xt[Me]),b=ue,M=Me),(J!==A||de!==v||ne!==y||Oe!==w)&&(s.blendFuncSeparate(Se[J],Se[de],Se[ne],Se[Oe]),A=J,v=de,y=ne,w=Oe),(Re.equals(_)===!1||gt!==T)&&(s.blendColor(Re.r,Re.g,Re.b,gt),_.copy(Re),T=gt),p=O,R=!1}function Fe(O,ue){O.side===ft?fe(s.CULL_FACE):j(s.CULL_FACE);let J=O.side===wt;ue&&(J=!J),ye(J),O.blending===Vs&&O.transparent===!1?Ae(vi):Ae(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const de=O.stencilWrite;o.setTest(de),de&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Jt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?j(s.SAMPLE_ALPHA_TO_COVERAGE):fe(s.SAMPLE_ALPHA_TO_COVERAGE)}function ye(O){L!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),L=O)}function it(O){O!==Ed?(j(s.CULL_FACE),O!==D&&(O===xc?s.cullFace(s.BACK):O===Ad?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):fe(s.CULL_FACE),D=O}function Ot(O){O!==U&&(X&&s.lineWidth(O),U=O)}function Jt(O,ue,J){O?(j(s.POLYGON_OFFSET_FILL),(C!==ue||N!==J)&&(C=ue,N=J,a.getReversed()&&(ue=-ue),s.polygonOffset(ue,J))):fe(s.POLYGON_OFFSET_FILL)}function Mt(O){O?j(s.SCISSOR_TEST):fe(s.SCISSOR_TEST)}function At(O){O===void 0&&(O=s.TEXTURE0+z-1),W!==O&&(s.activeTexture(O),W=O)}function B(O,ue,J){J===void 0&&(W===null?J=s.TEXTURE0+z-1:J=W);let de=te[J];de===void 0&&(de={type:void 0,texture:void 0},te[J]=de),(de.type!==O||de.texture!==ue)&&(W!==J&&(s.activeTexture(J),W=J),s.bindTexture(O,ue||H[O]),de.type=O,de.texture=ue)}function Ht(){const O=te[W];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function lt(){try{s.compressedTexImage2D(...arguments)}catch(O){ke("WebGLState:",O)}}function P(){try{s.compressedTexImage3D(...arguments)}catch(O){ke("WebGLState:",O)}}function S(){try{s.texSubImage2D(...arguments)}catch(O){ke("WebGLState:",O)}}function k(){try{s.texSubImage3D(...arguments)}catch(O){ke("WebGLState:",O)}}function Y(){try{s.compressedTexSubImage2D(...arguments)}catch(O){ke("WebGLState:",O)}}function Z(){try{s.compressedTexSubImage3D(...arguments)}catch(O){ke("WebGLState:",O)}}function ae(){try{s.texStorage2D(...arguments)}catch(O){ke("WebGLState:",O)}}function le(){try{s.texStorage3D(...arguments)}catch(O){ke("WebGLState:",O)}}function $(){try{s.texImage2D(...arguments)}catch(O){ke("WebGLState:",O)}}function ee(){try{s.texImage3D(...arguments)}catch(O){ke("WebGLState:",O)}}function ce(O){return u[O]!==void 0?u[O]:s.getParameter(O)}function De(O,ue){u[O]!==ue&&(s.pixelStorei(O,ue),u[O]=ue)}function me(O){pe.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),pe.copy(O))}function he(O){Ne.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),Ne.copy(O))}function Le(O,ue){let J=c.get(ue);J===void 0&&(J=new WeakMap,c.set(ue,J));let de=J.get(O);de===void 0&&(de=s.getUniformBlockIndex(ue,O.name),J.set(O,de))}function ze(O,ue){const de=c.get(ue).get(O);l.get(ue)!==de&&(s.uniformBlockBinding(ue,de,O.__bindingPointIndex),l.set(ue,de))}function Xe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,te={},d={},f=new WeakMap,m=[],x=null,g=!1,p=null,b=null,A=null,v=null,M=null,y=null,w=null,_=new re(0,0,0),T=0,R=!1,L=null,D=null,U=null,C=null,N=null,pe.set(0,0,s.canvas.width,s.canvas.height),Ne.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:fe,bindFramebuffer:Be,drawBuffers:ve,useProgram:He,setBlending:Ae,setMaterial:Fe,setFlipSided:ye,setCullFace:it,setLineWidth:Ot,setPolygonOffset:Jt,setScissorTest:Mt,activeTexture:At,bindTexture:B,unbindTexture:Ht,compressedTexImage2D:lt,compressedTexImage3D:P,texImage2D:$,texImage3D:ee,pixelStorei:De,getParameter:ce,updateUBOMapping:Le,uniformBlockBinding:ze,texStorage2D:ae,texStorage3D:le,texSubImage2D:S,texSubImage3D:k,compressedTexSubImage2D:Y,compressedTexSubImage3D:Z,scissor:me,viewport:he,reset:Xe}}function H_(s,e,t,i,n,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,h=new WeakMap,u=new Set;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,S){return m?new OffscreenCanvas(P,S):tr("canvas")}function g(P,S,k){let Y=1;const Z=lt(P);if((Z.width>k||Z.height>k)&&(Y=k/Math.max(Z.width,Z.height)),Y<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ae=Math.floor(Y*Z.width),le=Math.floor(Y*Z.height);d===void 0&&(d=x(ae,le));const $=S?x(ae,le):d;return $.width=ae,$.height=le,$.getContext("2d").drawImage(P,0,0,ae,le),Ie("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+ae+"x"+le+")."),$}else return"data"in P&&Ie("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),P;return P}function p(P){return P.generateMipmaps}function b(P){s.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(P,S,k,Y,Z,ae=!1){if(P!==null){if(s[P]!==void 0)return s[P];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let le;Y&&(le=e.get("EXT_texture_norm16"),le||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=S;if(S===s.RED&&(k===s.FLOAT&&($=s.R32F),k===s.HALF_FLOAT&&($=s.R16F),k===s.UNSIGNED_BYTE&&($=s.R8),k===s.UNSIGNED_SHORT&&le&&($=le.R16_EXT),k===s.SHORT&&le&&($=le.R16_SNORM_EXT)),S===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.R8UI),k===s.UNSIGNED_SHORT&&($=s.R16UI),k===s.UNSIGNED_INT&&($=s.R32UI),k===s.BYTE&&($=s.R8I),k===s.SHORT&&($=s.R16I),k===s.INT&&($=s.R32I)),S===s.RG&&(k===s.FLOAT&&($=s.RG32F),k===s.HALF_FLOAT&&($=s.RG16F),k===s.UNSIGNED_BYTE&&($=s.RG8),k===s.UNSIGNED_SHORT&&le&&($=le.RG16_EXT),k===s.SHORT&&le&&($=le.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RG8UI),k===s.UNSIGNED_SHORT&&($=s.RG16UI),k===s.UNSIGNED_INT&&($=s.RG32UI),k===s.BYTE&&($=s.RG8I),k===s.SHORT&&($=s.RG16I),k===s.INT&&($=s.RG32I)),S===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RGB8UI),k===s.UNSIGNED_SHORT&&($=s.RGB16UI),k===s.UNSIGNED_INT&&($=s.RGB32UI),k===s.BYTE&&($=s.RGB8I),k===s.SHORT&&($=s.RGB16I),k===s.INT&&($=s.RGB32I)),S===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RGBA8UI),k===s.UNSIGNED_SHORT&&($=s.RGBA16UI),k===s.UNSIGNED_INT&&($=s.RGBA32UI),k===s.BYTE&&($=s.RGBA8I),k===s.SHORT&&($=s.RGBA16I),k===s.INT&&($=s.RGBA32I)),S===s.RGB&&(k===s.UNSIGNED_SHORT&&le&&($=le.RGB16_EXT),k===s.SHORT&&le&&($=le.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),S===s.RGBA){const ee=ae?aa:Ze.getTransfer(Z);k===s.FLOAT&&($=s.RGBA32F),k===s.HALF_FLOAT&&($=s.RGBA16F),k===s.UNSIGNED_BYTE&&($=ee===rt?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&le&&($=le.RGBA16_EXT),k===s.SHORT&&le&&($=le.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function M(P,S){let k;return P?S===null||S===ki||S===$s?k=s.DEPTH24_STENCIL8:S===ni?k=s.DEPTH32F_STENCIL8:S===Zs&&(k=s.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ki||S===$s?k=s.DEPTH_COMPONENT24:S===ni?k=s.DEPTH_COMPONENT32F:S===Zs&&(k=s.DEPTH_COMPONENT16),k}function y(P,S){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==bt&&P.minFilter!==ot?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function w(P){const S=P.target;S.removeEventListener("dispose",w),T(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&u.delete(S)}function _(P){const S=P.target;S.removeEventListener("dispose",_),L(S)}function T(P){const S=i.get(P);if(S.__webglInit===void 0)return;const k=P.source,Y=f.get(k);if(Y){const Z=Y[S.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&R(P),Object.keys(Y).length===0&&f.delete(k)}i.remove(P)}function R(P){const S=i.get(P);s.deleteTexture(S.__webglTexture);const k=P.source,Y=f.get(k);delete Y[S.__cacheKey],a.memory.textures--}function L(P){const S=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let Z=0;Z<S.__webglFramebuffer[Y].length;Z++)s.deleteFramebuffer(S.__webglFramebuffer[Y][Z]);else s.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)s.deleteFramebuffer(S.__webglFramebuffer[Y]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const k=P.textures;for(let Y=0,Z=k.length;Y<Z;Y++){const ae=i.get(k[Y]);ae.__webglTexture&&(s.deleteTexture(ae.__webglTexture),a.memory.textures--),i.remove(k[Y])}i.remove(P)}let D=0;function U(){D=0}function C(){return D}function N(P){D=P}function z(){const P=D;return P>=n.maxTextures&&Ie("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),D+=1,P}function X(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function Q(P,S){const k=i.get(P);if(P.isVideoTexture&&B(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){const Y=P.image;if(Y===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(k,P,S);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+S)}function q(P,S){const k=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){fe(k,P,S);return}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+S)}function W(P,S){const k=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){fe(k,P,S);return}t.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+S)}function te(P,S){const k=i.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&k.__version!==P.version){Be(k,P,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+S)}const ie={[Ci]:s.REPEAT,[gi]:s.CLAMP_TO_EDGE,[ia]:s.MIRRORED_REPEAT},se={[bt]:s.NEAREST,[ru]:s.NEAREST_MIPMAP_NEAREST,[Bs]:s.NEAREST_MIPMAP_LINEAR,[ot]:s.LINEAR,[Xr]:s.LINEAR_MIPMAP_NEAREST,[li]:s.LINEAR_MIPMAP_LINEAR},pe={[sf]:s.NEVER,[cf]:s.ALWAYS,[rf]:s.LESS,[Il]:s.LEQUAL,[af]:s.EQUAL,[Dl]:s.GEQUAL,[of]:s.GREATER,[lf]:s.NOTEQUAL};function Ne(P,S){if(S.type===ni&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===ot||S.magFilter===Xr||S.magFilter===Bs||S.magFilter===li||S.minFilter===ot||S.minFilter===Xr||S.minFilter===Bs||S.minFilter===li)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,ie[S.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,ie[S.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,ie[S.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,se[S.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,se[S.minFilter]),S.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,pe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===bt||S.minFilter!==Bs&&S.minFilter!==li||S.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Ve(P,S){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",w));const Y=S.source;let Z=f.get(Y);Z===void 0&&(Z={},f.set(Y,Z));const ae=X(S);if(ae!==P.__cacheKey){Z[ae]===void 0&&(Z[ae]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Z[ae].usedTimes++;const le=Z[P.__cacheKey];le!==void 0&&(Z[P.__cacheKey].usedTimes--,le.usedTimes===0&&R(S)),P.__cacheKey=ae,P.__webglTexture=Z[ae].texture}return k}function H(P,S,k){return Math.floor(Math.floor(P/k)/S)}function j(P,S,k,Y){const ae=P.updateRanges;if(ae.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,k,Y,S.data);else{ae.sort((De,me)=>De.start-me.start);let le=0;for(let De=1;De<ae.length;De++){const me=ae[le],he=ae[De],Le=me.start+me.count,ze=H(he.start,S.width,4),Xe=H(me.start,S.width,4);he.start<=Le+1&&ze===Xe&&H(he.start+he.count-1,S.width,4)===ze?me.count=Math.max(me.count,he.start+he.count-me.start):(++le,ae[le]=he)}ae.length=le+1;const $=t.getParameter(s.UNPACK_ROW_LENGTH),ee=t.getParameter(s.UNPACK_SKIP_PIXELS),ce=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let De=0,me=ae.length;De<me;De++){const he=ae[De],Le=Math.floor(he.start/4),ze=Math.ceil(he.count/4),Xe=Le%S.width,O=Math.floor(Le/S.width),ue=ze,J=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Xe),t.pixelStorei(s.UNPACK_SKIP_ROWS,O),t.texSubImage2D(s.TEXTURE_2D,0,Xe,O,ue,J,k,Y,S.data)}P.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,$),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(s.UNPACK_SKIP_ROWS,ce)}}function fe(P,S,k){let Y=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=s.TEXTURE_3D);const Z=Ve(P,S),ae=S.source;t.bindTexture(Y,P.__webglTexture,s.TEXTURE0+k);const le=i.get(ae);if(ae.version!==le.__version||Z===!0){if(t.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const J=Ze.getPrimaries(Ze.workingColorSpace),de=S.colorSpace===$i?null:Ze.getPrimaries(S.colorSpace),Me=S.colorSpace===$i||J===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let ee=g(S.image,!1,n.maxTextureSize);ee=Ht(S,ee);const ce=r.convert(S.format,S.colorSpace),De=r.convert(S.type);let me=v(S.internalFormat,ce,De,S.normalized,S.colorSpace,S.isVideoTexture);Ne(Y,S);let he;const Le=S.mipmaps,ze=S.isVideoTexture!==!0,Xe=le.__version===void 0||Z===!0,O=ae.dataReady,ue=y(S,ee);if(S.isDepthTexture)me=M(S.format===Sn,S.type),Xe&&(ze?t.texStorage2D(s.TEXTURE_2D,1,me,ee.width,ee.height):t.texImage2D(s.TEXTURE_2D,0,me,ee.width,ee.height,0,ce,De,null));else if(S.isDataTexture)if(Le.length>0){ze&&Xe&&t.texStorage2D(s.TEXTURE_2D,ue,me,Le[0].width,Le[0].height);for(let J=0,de=Le.length;J<de;J++)he=Le[J],ze?O&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,he.width,he.height,ce,De,he.data):t.texImage2D(s.TEXTURE_2D,J,me,he.width,he.height,0,ce,De,he.data);S.generateMipmaps=!1}else ze?(Xe&&t.texStorage2D(s.TEXTURE_2D,ue,me,ee.width,ee.height),O&&j(S,ee,ce,De)):t.texImage2D(s.TEXTURE_2D,0,me,ee.width,ee.height,0,ce,De,ee.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ze&&Xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ue,me,Le[0].width,Le[0].height,ee.depth);for(let J=0,de=Le.length;J<de;J++)if(he=Le[J],S.format!==ci)if(ce!==null)if(ze){if(O)if(S.layerUpdates.size>0){const Me=hh(he.width,he.height,S.format,S.type);for(const ne of S.layerUpdates){const Oe=he.data.subarray(ne*Me/he.data.BYTES_PER_ELEMENT,(ne+1)*Me/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,ne,he.width,he.height,1,ce,Oe)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,he.width,he.height,ee.depth,ce,he.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,me,he.width,he.height,ee.depth,0,he.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?O&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,he.width,he.height,ee.depth,ce,De,he.data):t.texImage3D(s.TEXTURE_2D_ARRAY,J,me,he.width,he.height,ee.depth,0,ce,De,he.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ze&&Xe&&t.texStorage2D(s.TEXTURE_2D,ue,me,Le[0].width,Le[0].height);for(let J=0,de=Le.length;J<de;J++)he=Le[J],S.format!==ci?ce!==null?ze?O&&t.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,he.width,he.height,ce,he.data):t.compressedTexImage2D(s.TEXTURE_2D,J,me,he.width,he.height,0,he.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?O&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,he.width,he.height,ce,De,he.data):t.texImage2D(s.TEXTURE_2D,J,me,he.width,he.height,0,ce,De,he.data)}else if(S.isDataArrayTexture)if(ze){if(Xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ue,me,ee.width,ee.height,ee.depth),O)if(S.layerUpdates.size>0){const J=hh(ee.width,ee.height,S.format,S.type);for(const de of S.layerUpdates){const Me=ee.data.subarray(de*J/ee.data.BYTES_PER_ELEMENT,(de+1)*J/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,de,ee.width,ee.height,1,ce,De,Me)}S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ce,De,ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,me,ee.width,ee.height,ee.depth,0,ce,De,ee.data);else if(S.isData3DTexture)ze?(Xe&&t.texStorage3D(s.TEXTURE_3D,ue,me,ee.width,ee.height,ee.depth),O&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ce,De,ee.data)):t.texImage3D(s.TEXTURE_3D,0,me,ee.width,ee.height,ee.depth,0,ce,De,ee.data);else if(S.isFramebufferTexture){if(Xe)if(ze)t.texStorage2D(s.TEXTURE_2D,ue,me,ee.width,ee.height);else{let J=ee.width,de=ee.height;for(let Me=0;Me<ue;Me++)t.texImage2D(s.TEXTURE_2D,Me,me,J,de,0,ce,De,null),J>>=1,de>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in s){const J=s.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),ee.parentNode!==J){J.appendChild(ee),u.add(S),J.onpaint=de=>{const Me=de.changedElements;for(const ne of u)Me.includes(ne.image)&&(ne.needsUpdate=!0)},J.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ee);else{const Me=s.RGBA,ne=s.RGBA,Oe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Me,ne,Oe,ee)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Le.length>0){if(ze&&Xe){const J=lt(Le[0]);t.texStorage2D(s.TEXTURE_2D,ue,me,J.width,J.height)}for(let J=0,de=Le.length;J<de;J++)he=Le[J],ze?O&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,ce,De,he):t.texImage2D(s.TEXTURE_2D,J,me,ce,De,he);S.generateMipmaps=!1}else if(ze){if(Xe){const J=lt(ee);t.texStorage2D(s.TEXTURE_2D,ue,me,J.width,J.height)}O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ce,De,ee)}else t.texImage2D(s.TEXTURE_2D,0,me,ce,De,ee);p(S)&&b(Y),le.__version=ae.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Be(P,S,k){if(S.image.length!==6)return;const Y=Ve(P,S),Z=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+k);const ae=i.get(Z);if(Z.version!==ae.__version||Y===!0){t.activeTexture(s.TEXTURE0+k);const le=Ze.getPrimaries(Ze.workingColorSpace),$=S.colorSpace===$i?null:Ze.getPrimaries(S.colorSpace),ee=S.colorSpace===$i||le===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const ce=S.isCompressedTexture||S.image[0].isCompressedTexture,De=S.image[0]&&S.image[0].isDataTexture,me=[];for(let ne=0;ne<6;ne++)!ce&&!De?me[ne]=g(S.image[ne],!0,n.maxCubemapSize):me[ne]=De?S.image[ne].image:S.image[ne],me[ne]=Ht(S,me[ne]);const he=me[0],Le=r.convert(S.format,S.colorSpace),ze=r.convert(S.type),Xe=v(S.internalFormat,Le,ze,S.normalized,S.colorSpace),O=S.isVideoTexture!==!0,ue=ae.__version===void 0||Y===!0,J=Z.dataReady;let de=y(S,he);Ne(s.TEXTURE_CUBE_MAP,S);let Me;if(ce){O&&ue&&t.texStorage2D(s.TEXTURE_CUBE_MAP,de,Xe,he.width,he.height);for(let ne=0;ne<6;ne++){Me=me[ne].mipmaps;for(let Oe=0;Oe<Me.length;Oe++){const Re=Me[Oe];S.format!==ci?Le!==null?O?J&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Oe,0,0,Re.width,Re.height,Le,Re.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Oe,Xe,Re.width,Re.height,0,Re.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?J&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Oe,0,0,Re.width,Re.height,Le,ze,Re.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Oe,Xe,Re.width,Re.height,0,Le,ze,Re.data)}}}else{if(Me=S.mipmaps,O&&ue){Me.length>0&&de++;const ne=lt(me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,de,Xe,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(De){O?J&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,me[ne].width,me[ne].height,Le,ze,me[ne].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Xe,me[ne].width,me[ne].height,0,Le,ze,me[ne].data);for(let Oe=0;Oe<Me.length;Oe++){const gt=Me[Oe].image[ne].image;O?J&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Oe+1,0,0,gt.width,gt.height,Le,ze,gt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Oe+1,Xe,gt.width,gt.height,0,Le,ze,gt.data)}}else{O?J&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Le,ze,me[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Xe,Le,ze,me[ne]);for(let Oe=0;Oe<Me.length;Oe++){const Re=Me[Oe];O?J&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Oe+1,0,0,Le,ze,Re.image[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Oe+1,Xe,Le,ze,Re.image[ne])}}}p(S)&&b(s.TEXTURE_CUBE_MAP),ae.__version=Z.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function ve(P,S,k,Y,Z,ae){const le=r.convert(k.format,k.colorSpace),$=r.convert(k.type),ee=v(k.internalFormat,le,$,k.normalized,k.colorSpace),ce=i.get(S),De=i.get(k);if(De.__renderTarget=S,!ce.__hasExternalTextures){const me=Math.max(1,S.width>>ae),he=Math.max(1,S.height>>ae);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?t.texImage3D(Z,ae,ee,me,he,S.depth,0,le,$,null):t.texImage2D(Z,ae,ee,me,he,0,le,$,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),At(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,Z,De.__webglTexture,0,Mt(S)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,Z,De.__webglTexture,ae),t.bindFramebuffer(s.FRAMEBUFFER,null)}function He(P,S,k){if(s.bindRenderbuffer(s.RENDERBUFFER,P),S.depthBuffer){const Y=S.depthTexture,Z=Y&&Y.isDepthTexture?Y.type:null,ae=M(S.stencilBuffer,Z),le=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;At(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Mt(S),ae,S.width,S.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,Mt(S),ae,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ae,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,P)}else{const Y=S.textures;for(let Z=0;Z<Y.length;Z++){const ae=Y[Z],le=r.convert(ae.format,ae.colorSpace),$=r.convert(ae.type),ee=v(ae.internalFormat,le,$,ae.normalized,ae.colorSpace);At(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Mt(S),ee,S.width,S.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,Mt(S),ee,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ee,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function xt(P,S,k){const Y=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Z=i.get(S.depthTexture);if(Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Y){if(Z.__webglInit===void 0&&(Z.__webglInit=!0,S.depthTexture.addEventListener("dispose",w)),Z.__webglTexture===void 0){Z.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Ne(s.TEXTURE_CUBE_MAP,S.depthTexture);const ce=r.convert(S.depthTexture.format),De=r.convert(S.depthTexture.type);let me;S.depthTexture.format===en?me=s.DEPTH_COMPONENT24:S.depthTexture.format===Sn&&(me=s.DEPTH24_STENCIL8);for(let he=0;he<6;he++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,me,S.width,S.height,0,ce,De,null)}}else Q(S.depthTexture,0);const ae=Z.__webglTexture,le=Mt(S),$=Y?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,ee=S.depthTexture.format===Sn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===en)At(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,$,ae,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,ee,$,ae,0);else if(S.depthTexture.format===Sn)At(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,$,ae,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,ee,$,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Se(P){const S=i.get(P),k=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){const Y=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){const Z=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",Z)};Y.addEventListener("dispose",Z),S.__depthDisposeCallback=Z}S.__boundDepthTexture=Y}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(k)for(let Y=0;Y<6;Y++)xt(S.__webglFramebuffer[Y],P,Y);else{const Y=P.texture.mipmaps;Y&&Y.length>0?xt(S.__webglFramebuffer[0],P,0):xt(S.__webglFramebuffer,P,0)}else if(k){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=s.createRenderbuffer(),He(S.__webglDepthbuffer[Y],P,!1);else{const Z=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=S.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,ae)}}else{const Y=P.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),He(S.__webglDepthbuffer,P,!1);else{const Z=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,ae)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ae(P,S,k){const Y=i.get(P);S!==void 0&&ve(Y.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Se(P)}function Fe(P){const S=P.texture,k=i.get(P),Y=i.get(S);P.addEventListener("dispose",_);const Z=P.textures,ae=P.isWebGLCubeRenderTarget===!0,le=Z.length>1;if(le||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=S.version,a.memory.textures++),ae){k.__webglFramebuffer=[];for(let $=0;$<6;$++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[$]=[];for(let ee=0;ee<S.mipmaps.length;ee++)k.__webglFramebuffer[$][ee]=s.createFramebuffer()}else k.__webglFramebuffer[$]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let $=0;$<S.mipmaps.length;$++)k.__webglFramebuffer[$]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(le)for(let $=0,ee=Z.length;$<ee;$++){const ce=i.get(Z[$]);ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&At(P)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let $=0;$<Z.length;$++){const ee=Z[$];k.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[$]);const ce=r.convert(ee.format,ee.colorSpace),De=r.convert(ee.type),me=v(ee.internalFormat,ce,De,ee.normalized,ee.colorSpace,P.isXRRenderTarget===!0),he=Mt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,he,me,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,k.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),He(k.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ae){t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),Ne(s.TEXTURE_CUBE_MAP,S);for(let $=0;$<6;$++)if(S.mipmaps&&S.mipmaps.length>0)for(let ee=0;ee<S.mipmaps.length;ee++)ve(k.__webglFramebuffer[$][ee],P,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,ee);else ve(k.__webglFramebuffer[$],P,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);p(S)&&b(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(le){for(let $=0,ee=Z.length;$<ee;$++){const ce=Z[$],De=i.get(ce);let me=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(me=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,De.__webglTexture),Ne(me,ce),ve(k.__webglFramebuffer,P,ce,s.COLOR_ATTACHMENT0+$,me,0),p(ce)&&b(me)}t.unbindTexture()}else{let $=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&($=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture($,Y.__webglTexture),Ne($,S),S.mipmaps&&S.mipmaps.length>0)for(let ee=0;ee<S.mipmaps.length;ee++)ve(k.__webglFramebuffer[ee],P,S,s.COLOR_ATTACHMENT0,$,ee);else ve(k.__webglFramebuffer,P,S,s.COLOR_ATTACHMENT0,$,0);p(S)&&b($),t.unbindTexture()}P.depthBuffer&&Se(P)}function ye(P){const S=P.textures;for(let k=0,Y=S.length;k<Y;k++){const Z=S[k];if(p(Z)){const ae=A(P),le=i.get(Z).__webglTexture;t.bindTexture(ae,le),b(ae),t.unbindTexture()}}}const it=[],Ot=[];function Jt(P){if(P.samples>0){if(At(P)===!1){const S=P.textures,k=P.width,Y=P.height;let Z=s.COLOR_BUFFER_BIT;const ae=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=i.get(P),$=S.length>1;if($)for(let ce=0;ce<S.length;ce++)t.bindFramebuffer(s.FRAMEBUFFER,le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer);const ee=P.texture.mipmaps;ee&&ee.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ce=0;ce<S.length;ce++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,le.__webglColorRenderbuffer[ce]);const De=i.get(S[ce]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,De,0)}s.blitFramebuffer(0,0,k,Y,0,0,k,Y,Z,s.NEAREST),l===!0&&(it.length=0,Ot.length=0,it.push(s.COLOR_ATTACHMENT0+ce),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&(it.push(ae),Ot.push(ae),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ot)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,it))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let ce=0;ce<S.length;ce++){t.bindFramebuffer(s.FRAMEBUFFER,le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,le.__webglColorRenderbuffer[ce]);const De=i.get(S[ce]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,De,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const S=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Mt(P){return Math.min(n.maxSamples,P.samples)}function At(P){const S=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function B(P){const S=a.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function Ht(P,S){const k=P.colorSpace,Y=P.format,Z=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==si&&k!==$i&&(Ze.getTransfer(k)===rt?(Y!==ci||Z!==oi)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",k)),S}function lt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=U,this.getTextureUnits=C,this.setTextureUnits=N,this.setTexture2D=Q,this.setTexture2DArray=q,this.setTexture3D=W,this.setTextureCube=te,this.rebindTextures=Ae,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=At,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function V_(s,e){function t(i,n=$i){let r;const a=Ze.getTransfer(n);if(i===oi)return s.UNSIGNED_BYTE;if(i===Tl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===El)return s.UNSIGNED_SHORT_5_5_5_1;if(i===lu)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===cu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===au)return s.BYTE;if(i===ou)return s.SHORT;if(i===Zs)return s.UNSIGNED_SHORT;if(i===wl)return s.INT;if(i===ki)return s.UNSIGNED_INT;if(i===ni)return s.FLOAT;if(i===Lt)return s.HALF_FLOAT;if(i===hu)return s.ALPHA;if(i===uu)return s.RGB;if(i===ci)return s.RGBA;if(i===en)return s.DEPTH_COMPONENT;if(i===Sn)return s.DEPTH_STENCIL;if(i===xa)return s.RED;if(i===Al)return s.RED_INTEGER;if(i===Tn)return s.RG;if(i===Rl)return s.RG_INTEGER;if(i===Cl)return s.RGBA_INTEGER;if(i===qr||i===Yr||i===Kr||i===Zr)if(a===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ro||i===Co||i===Po||i===Io)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Do||i===Lo||i===Uo||i===No||i===Fo||i===na||i===Oo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Do||i===Lo)return a===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Uo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===No)return r.COMPRESSED_R11_EAC;if(i===Fo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===na)return r.COMPRESSED_RG11_EAC;if(i===Oo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Bo||i===zo||i===ko||i===Ho||i===Vo||i===Go||i===Wo||i===Xo||i===qo||i===Yo||i===Ko||i===Zo||i===$o||i===jo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Bo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ko)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ho)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Go)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ko)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$o)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jo||i===Qo||i===el)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Jo)return a===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tl||i===il||i===sa||i===nl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===tl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$s?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}const G_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W_=`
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

}`;class X_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Tu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Je({vertexShader:G_,fragmentShader:W_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pe(new Tt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class q_ extends nn{constructor(e,t){super();const i=this;let n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null;const x=typeof XRWebGLBinding<"u",g=new X_,p={},b=t.getContextAttributes();let A=null,v=null;const M=[],y=[],w=new oe;let _=null,T=null;const R=new jt;R.viewport=new tt;const L=new jt;L.viewport=new tt;const D=[R,L],U=new Fp;let C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let j=M[H];return j===void 0&&(j=new za,M[H]=j),j.getTargetRaySpace()},this.getControllerGrip=function(H){let j=M[H];return j===void 0&&(j=new za,M[H]=j),j.getGripSpace()},this.getHand=function(H){let j=M[H];return j===void 0&&(j=new za,M[H]=j),j.getHandSpace()};function z(H){const j=y.indexOf(H.inputSource);if(j===-1)return;const fe=M[j];fe!==void 0&&(fe.update(H.inputSource,H.frame,c||a),fe.dispatchEvent({type:H.type,data:H.inputSource}))}function X(){n.removeEventListener("select",z),n.removeEventListener("selectstart",z),n.removeEventListener("selectend",z),n.removeEventListener("squeeze",z),n.removeEventListener("squeezestart",z),n.removeEventListener("squeezeend",z),n.removeEventListener("end",X),n.removeEventListener("inputsourceschange",Q);for(let H=0;H<M.length;H++){const j=y[H];j!==null&&(y[H]=null,M[H].disconnect(j))}C=null,N=null,g.reset();for(const H in p)delete p[H];if(e.setRenderTarget(A),f=null,d=null,u=null,n=null,v=null,Ve.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(w.width,w.height,!1),T!==null){const H=T.camera;H.fov=T.fov,H.zoom=T.zoom,H.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(H){if(n=H,n!==null){if(A=e.getRenderTarget(),n.addEventListener("select",z),n.addEventListener("selectstart",z),n.addEventListener("selectend",z),n.addEventListener("squeeze",z),n.addEventListener("squeezestart",z),n.addEventListener("squeezeend",z),n.addEventListener("end",X),n.addEventListener("inputsourceschange",Q),b.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Be=null,ve=null;b.depth&&(ve=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=b.stencil?Sn:en,Be=b.stencil?$s:ki);const He={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(He),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new kt(d.textureWidth,d.textureHeight,{format:ci,type:oi,depthTexture:new ir(d.textureWidth,d.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const fe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,t,fe),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new kt(f.framebufferWidth,f.framebufferHeight,{format:ci,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Ve.setContext(n),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(H){for(let j=0;j<H.removed.length;j++){const fe=H.removed[j],Be=y.indexOf(fe);Be>=0&&(y[Be]=null,M[Be].disconnect(fe))}for(let j=0;j<H.added.length;j++){const fe=H.added[j];let Be=y.indexOf(fe);if(Be===-1){for(let He=0;He<M.length;He++)if(He>=y.length){y.push(fe),Be=He;break}else if(y[He]===null){y[He]=fe,Be=He;break}if(Be===-1)break}const ve=M[Be];ve&&ve.connect(fe)}}const q=new I,W=new I;function te(H,j,fe){q.setFromMatrixPosition(j.matrixWorld),W.setFromMatrixPosition(fe.matrixWorld);const Be=q.distanceTo(W),ve=j.projectionMatrix.elements,He=fe.projectionMatrix.elements,xt=ve[14]/(ve[10]-1),Se=ve[14]/(ve[10]+1),Ae=(ve[9]+1)/ve[5],Fe=(ve[9]-1)/ve[5],ye=(ve[8]-1)/ve[0],it=(He[8]+1)/He[0],Ot=xt*ye,Jt=xt*it,Mt=Be/(-ye+it),At=Mt*-ye;if(j.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(At),H.translateZ(Mt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),ve[10]===-1)H.projectionMatrix.copy(j.projectionMatrix),H.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const B=xt+Mt,Ht=Se+Mt,lt=Ot-At,P=Jt+(Be-At),S=Ae*Se/Ht*B,k=Fe*Se/Ht*B;H.projectionMatrix.makePerspective(lt,P,S,k,B,Ht),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function ie(H,j){j===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(j.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(n===null)return;let j=H.near,fe=H.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(fe=g.depthFar)),U.near=L.near=R.near=j,U.far=L.far=R.far=fe,(C!==U.near||N!==U.far)&&(n.updateRenderState({depthNear:U.near,depthFar:U.far}),C=U.near,N=U.far),U.layers.mask=H.layers.mask|6,R.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;const Be=H.parent,ve=U.cameras;ie(U,Be);for(let He=0;He<ve.length;He++)ie(ve[He],Be);ve.length===2?te(U,R,L):U.projectionMatrix.copy(R.projectionMatrix),T===null&&H.isPerspectiveCamera&&(T={camera:H,fov:H.fov,zoom:H.zoom}),se(H,U,Be)};function se(H,j,fe){fe===null?H.matrix.copy(j.matrixWorld):(H.matrix.copy(fe.matrixWorld),H.matrix.invert(),H.matrix.multiply(j.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(j.projectionMatrix),H.projectionMatrixInverse.copy(j.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=as*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(H){return p[H]};let pe=null;function Ne(H,j){if(h=j.getViewerPose(c||a),m=j,h!==null){const fe=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Be=!1;fe.length!==U.cameras.length&&(U.cameras.length=0,Be=!0);for(let Se=0;Se<fe.length;Se++){const Ae=fe[Se];let Fe=null;if(f!==null)Fe=f.getViewport(Ae);else{const it=u.getViewSubImage(d,Ae);Fe=it.viewport,Se===0&&(e.setRenderTargetTextures(v,it.colorTexture,it.depthStencilTexture),e.setRenderTarget(v))}let ye=D[Se];ye===void 0&&(ye=new jt,ye.layers.enable(Se),ye.viewport=new tt,D[Se]=ye),ye.matrix.fromArray(Ae.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(Ae.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),Se===0&&(U.matrix.copy(ye.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Be===!0&&U.cameras.push(ye)}const ve=n.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const Se=u.getDepthInformation(fe[0]);Se&&Se.isValid&&Se.texture&&g.init(Se,n.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let Se=0;Se<fe.length;Se++){const Ae=fe[Se].camera;if(Ae){let Fe=p[Ae];Fe||(Fe=new Tu,p[Ae]=Fe);const ye=u.getCameraImage(Ae);Fe.sourceTexture=ye}}}}for(let fe=0;fe<M.length;fe++){const Be=y[fe],ve=M[fe];Be!==null&&ve!==void 0&&ve.update(Be,j,c||a)}pe&&pe(H,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),m=null}const Ve=new Lu;Ve.setAnimationLoop(Ne),this.setAnimationLoop=function(H){pe=H},this.dispose=function(){}}}const Y_=new Ue,ku=new Ge;ku.set(-1,0,0,0,1,0,0,0,1);function K_(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Eu(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,b,A,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,b,A):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===wt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===wt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const b=e.get(p),A=b.envMap,v=b.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(Y_.makeRotationFromEuler(v)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ku),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,A){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=A*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Z_(s,e,t,i){let n={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){const y=M.program;i.uniformBlockBinding(v,y)}function c(v,M){let y=n[v.id];y===void 0&&(g(v),y=h(v),n[v.id]=y,v.addEventListener("dispose",b));const w=M.program;i.updateUBOMapping(v,w);const _=e.render.frame;r[v.id]!==_&&(d(v),r[v.id]=_)}function h(v){const M=u();v.__bindingPointIndex=M;const y=s.createBuffer(),w=v.__size,_=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,w,_),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,y),y}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return ke("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const M=n[v.id],y=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let _=0,T=y.length;_<T;_++){const R=y[_];if(Array.isArray(R))for(let L=0,D=R.length;L<D;L++)f(R[L],_,L,w);else f(R,_,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,M,y,w){if(x(v,M,y,w)===!0){const _=v.__offset,T=v.value;if(Array.isArray(T)){let R=0;for(let L=0;L<T.length;L++){const D=T[L],U=p(D);m(D,v.__data,R),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(R+=U.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(T,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,_,v.__data)}}function m(v,M,y){typeof v=="number"||typeof v=="boolean"?M[0]=v:v.isMatrix3?(M[0]=v.elements[0],M[1]=v.elements[1],M[2]=v.elements[2],M[3]=0,M[4]=v.elements[3],M[5]=v.elements[4],M[6]=v.elements[5],M[7]=0,M[8]=v.elements[6],M[9]=v.elements[7],M[10]=v.elements[8],M[11]=0):ArrayBuffer.isView(v)?M.set(new v.constructor(v.buffer,v.byteOffset,M.length)):v.toArray(M,y)}function x(v,M,y,w){const _=v.value,T=M+"_"+y;if(w[T]===void 0)return typeof _=="number"||typeof _=="boolean"?w[T]=_:ArrayBuffer.isView(_)?w[T]=_.slice():w[T]=_.clone(),!0;{const R=w[T];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return w[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function g(v){const M=v.uniforms;let y=0;const w=16;for(let T=0,R=M.length;T<R;T++){const L=Array.isArray(M[T])?M[T]:[M[T]];for(let D=0,U=L.length;D<U;D++){const C=L[D],N=Array.isArray(C.value)?C.value:[C.value];for(let z=0,X=N.length;z<X;z++){const Q=N[z],q=p(Q),W=y%w,te=W%q.boundary,ie=W+te;y+=te,ie!==0&&w-ie<q.storage&&(y+=w-ie),C.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=y,y+=q.storage}}}const _=y%w;return _>0&&(y+=w-_),v.__size=y,v.__cache={},this}function p(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",v),M}function b(v){const M=v.target;M.removeEventListener("dispose",b);const y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function A(){for(const v in n)s.deleteBuffer(n[v]);a=[],n={},r={}}return{bind:l,update:c,dispose:A}}const $_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ui=null;function j_(){return Ui===null&&(Ui=new En($_,16,16,Tn,Lt),Ui.name="DFG_LUT",Ui.minFilter=ot,Ui.magFilter=ot,Ui.wrapS=gi,Ui.wrapT=gi,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}class J_{constructor(e={}){const{canvas:t=df(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=oi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const x=f,g=new Set([Cl,Rl,Al]),p=new Set([oi,ki,Zs,$s,Tl,El]),b=new Uint32Array(4),A=new Int32Array(4),v=new I;let M=null,y=null;const w=[],_=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let L=!1,D=null,U=null,C=null,N=null;this._outputColorSpace=Dt;let z=0,X=0,Q=null,q=-1,W=null;const te=new tt,ie=new tt;let se=null;const pe=new re(0);let Ne=0,Ve=t.width,H=t.height,j=1,fe=null,Be=null;const ve=new tt(0,0,Ve,H),He=new tt(0,0,Ve,H);let xt=!1;const Se=new zl;let Ae=!1,Fe=!1;const ye=new Ue,it=new I,Ot=new tt,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mt=!1;function At(){return Q===null?j:1}let B=i;function Ht(E,F){return t.getContext(E,F)}let lt,P,S,k,Y,Z,ae,le,$,ee,ce,De,me,he,Le,ze,Xe,O,ue,J,de,Me,ne;try{const E={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_l}`),t.addEventListener("webglcontextlost",gt,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",xi,!1),B===null){const F="webgl2";if(B=Ht(F,E),B===null)throw Ht(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(E){throw t.removeEventListener("webglcontextlost",gt,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",xi,!1),ke("WebGLRenderer: "+E.message),E}function Oe(){lt=new j0(B),lt.init(),de=new V_(B,lt),P=new H0(B,lt,e,de),S=new k_(B,lt),P.reversedDepthBuffer&&d&&S.buffers.depth.setReversed(!0),U=B.createFramebuffer(),C=B.createFramebuffer(),N=B.createFramebuffer(),k=new ev(B),Y=new E_,Z=new H_(B,lt,S,Y,P,de,k),ae=new $0(R),le=new im(B),Me=new z0(B,le),$=new J0(B,le,k,Me),ee=new iv(B,$,le,Me,k),O=new tv(B,P,Z),Le=new V0(Y),ce=new T_(R,ae,lt,P,Me,Le),De=new K_(R,Y),me=new R_,he=new U_(lt),Xe=new B0(R,ae,S,ee,m,l),ze=new z_(R,ee,P),ne=new Z_(B,k,P,S),ue=new k0(B,lt,k),J=new Q0(B,lt,k),k.programs=ce.programs,R.capabilities=P,R.extensions=lt,R.properties=Y,R.renderLists=me,R.shadowMap=ze,R.state=S,R.info=k}x!==oi&&(T=new sv(x,t.width,t.height,o,n,r));const Re=new q_(R,B);this.xr=Re,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const E=lt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=lt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(E){E!==void 0&&(j=E,this.setSize(Ve,H,!1))},this.getSize=function(E){return E.set(Ve,H)},this.setSize=function(E,F,K=!0){if(Re.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}Ve=E,H=F,t.width=Math.floor(E*j),t.height=Math.floor(F*j),K===!0&&(t.style.width=E+"px",t.style.height=F+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(Ve*j,H*j).floor()},this.setDrawingBufferSize=function(E,F,K){Ve=E,H=F,j=K,t.width=Math.floor(E*K),t.height=Math.floor(F*K),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(x===oi){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(te)},this.getViewport=function(E){return E.copy(ve)},this.setViewport=function(E,F,K,V){E.isVector4?ve.set(E.x,E.y,E.z,E.w):ve.set(E,F,K,V),S.viewport(te.copy(ve).multiplyScalar(j).round())},this.getScissor=function(E){return E.copy(He)},this.setScissor=function(E,F,K,V){E.isVector4?He.set(E.x,E.y,E.z,E.w):He.set(E,F,K,V),S.scissor(ie.copy(He).multiplyScalar(j).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(E){S.setScissorTest(xt=E)},this.setOpaqueSort=function(E){fe=E},this.setTransparentSort=function(E){Be=E},this.getClearColor=function(E){return E.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,K=!0){let V=0;if(E){let G=!1;if(Q!==null){const xe=Q.texture.format;G=g.has(xe)}if(G){const xe=Q.texture.type,we=p.has(xe),_e=Xe.getClearColor(),Te=Xe.getClearAlpha(),Ce=_e.r,Ye=_e.g,je=_e.b;we?(b[0]=Ce,b[1]=Ye,b[2]=je,b[3]=Te,B.clearBufferuiv(B.COLOR,0,b)):(A[0]=Ce,A[1]=Ye,A[2]=je,A[3]=Te,B.clearBufferiv(B.COLOR,0,A))}else V|=B.COLOR_BUFFER_BIT}F&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){t.removeEventListener("webglcontextlost",gt,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",xi,!1),Xe.dispose(),me.dispose(),he.dispose(),Y.dispose(),ae.dispose(),ee.dispose(),Me.dispose(),ne.dispose(),ce.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",rc),Re.removeEventListener("sessionend",ac),pn.stop()};function gt(E){E.preventDefault(),oa("WebGLRenderer: Context Lost."),L=!0}function nt(){oa("WebGLRenderer: Context Restored."),L=!1;const E=k.autoReset,F=ze.enabled,K=ze.autoUpdate,V=ze.needsUpdate,G=ze.type;Oe(),k.autoReset=E,ze.enabled=F,ze.autoUpdate=K,ze.needsUpdate=V,ze.type=G}function xi(E){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ii(E){const F=E.target;F.removeEventListener("dispose",Ii),td(F)}function td(E){id(E),Y.remove(E)}function id(E){const F=Y.get(E).programs;F!==void 0&&(F.forEach(function(K){ce.releaseProgram(K)}),E.isShaderMaterial&&ce.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,K,V,G,xe){F===null&&(F=Jt);const we=G.isMesh&&G.matrixWorld.determinantAffine()<0,_e=rd(E,F,K,V,G);S.setMaterial(V,we);let Te=K.index,Ce=1;if(V.wireframe===!0){if(Te=$.getWireframeAttribute(K),Te===void 0)return;Ce=2}const Ye=K.drawRange,je=K.attributes.position;let Ee=Ye.start*Ce,st=(Ye.start+Ye.count)*Ce;xe!==null&&(Ee=Math.max(Ee,xe.start*Ce),st=Math.min(st,(xe.start+xe.count)*Ce)),Te!==null?(Ee=Math.max(Ee,0),st=Math.min(st,Te.count)):je!=null&&(Ee=Math.max(Ee,0),st=Math.min(st,je.count));const Rt=st-Ee;if(Rt<0||Rt===1/0)return;Me.setup(G,V,_e,K,Te);let yt,pt=ue;if(Te!==null&&(yt=le.get(Te),pt=J,pt.setIndex(yt)),G.isMesh)V.wireframe===!0?(S.setLineWidth(V.wireframeLinewidth*At()),pt.setMode(B.LINES)):pt.setMode(B.TRIANGLES);else if(G.isLine){let Vt=V.linewidth;Vt===void 0&&(Vt=1),S.setLineWidth(Vt*At()),G.isLineSegments?pt.setMode(B.LINES):G.isLineLoop?pt.setMode(B.LINE_LOOP):pt.setMode(B.LINE_STRIP)}else G.isPoints?pt.setMode(B.POINTS):G.isSprite&&pt.setMode(B.TRIANGLES);if(G.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))pt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Vt=G._multiDrawStarts,be=G._multiDrawCounts,Kt=G._multiDrawCount,et=Te?le.get(Te).bytesPerElement:1,ui=Y.get(V).currentProgram.getUniforms();for(let Di=0;Di<Kt;Di++)ui.setValue(B,"_gl_DrawID",Di),pt.render(Vt[Di]/et,be[Di])}else if(G.isInstancedMesh)pt.renderInstances(Ee,Rt,G.count);else if(K.isInstancedBufferGeometry){const Vt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,be=Math.min(K.instanceCount,Vt);pt.renderInstances(Ee,Rt,be)}else pt.render(Ee,Rt)};function sc(E,F,K,V){D!==null&&E.isNodeMaterial&&D.setObject(V,E),Ae===!0&&Le.setState(E,K,!1),E.transparent===!0&&E.side===ft&&E.forceSinglePass===!1?(E.side=wt,E.needsUpdate=!0,ur(E,F,V),E.side=Ri,E.needsUpdate=!0,ur(E,F,V),E.side=ft):ur(E,F,V)}this.compile=function(E,F,K=null){K===null&&(K=E),D!==null&&D.renderStart(E,F,K),y=he.get(K),y.init(F),_.push(y),K.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(y.pushLight(G),G.castShadow&&y.pushShadow(G))}),E!==K&&E.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(y.pushLight(G),G.castShadow&&y.pushShadow(G))}),y.setupLights(),D!==null&&D.updateLights(y.state.lightsArray),Fe=this.localClippingEnabled,Ae=Le.init(this.clippingPlanes,Fe),Ae===!0&&Le.setGlobalState(this.clippingPlanes,F),D!==null&&ze.render(y.state.shadowsArray,K,F);const V=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const xe=G.material;if(xe)if(Array.isArray(xe))for(let we=0;we<xe.length;we++){const _e=xe[we];sc(_e,K,F,G),V.add(_e)}else sc(xe,K,F,G),V.add(xe)}),y=_.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(E,F,K=null){const V=this.compile(E,F,K);return new Promise(G=>{function xe(){if(V.forEach(function(we){const Te=Y.get(we).currentProgram;(Te===void 0||Te.isReady())&&V.delete(we)}),V.size===0){G(E);return}setTimeout(xe,10)}lt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Ra=null;function nd(E){Ra&&Ra(E)}function rc(){pn.stop()}function ac(){pn.start()}const pn=new Lu;pn.setAnimationLoop(nd),typeof self<"u"&&pn.setContext(self),this.setAnimationLoop=function(E){Ra=E,Re.setAnimationLoop(E),E===null?pn.stop():pn.start()},Re.addEventListener("sessionstart",rc),Re.addEventListener("sessionend",ac),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(E,F);const K=Re.enabled===!0&&Re.isPresenting===!0,V=T!==null&&(Q===null||K)&&T.begin(R,Q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(F),F=Re.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,F,Q),y=he.get(E,_.length),y.init(F),y.state.textureUnits=Z.getTextureUnits(),_.push(y),ye.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Se.setFromProjectionMatrix(ye,Bi,F.reversedDepth),Fe=this.localClippingEnabled,Ae=Le.init(this.clippingPlanes,Fe),M=me.get(E,w.length),M.init(),w.push(M),Re.enabled===!0&&Re.isPresenting===!0){const we=R.xr.getDepthSensingMesh();we!==null&&Ca(we,F,-1/0,R.sortObjects)}Ca(E,F,0,R.sortObjects),M.finish(),D!==null&&D.updateLights(y.state.lightsArray),R.sortObjects===!0&&M.sort(fe,Be),Mt=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,Mt&&Xe.addToRenderList(M,E),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ae===!0&&Le.beginShadows();const G=y.state.shadowsArray;if(ze.render(G,E,F),Ae===!0&&Le.endShadows(),(V&&T.hasRenderPass())===!1){const we=M.opaque,_e=M.transmissive;if(y.setupLights(),F.isArrayCamera){const Te=F.cameras;if(_e.length>0)for(let Ce=0,Ye=Te.length;Ce<Ye;Ce++){const je=Te[Ce];lc(we,_e,E,je)}Mt&&Xe.render(E);for(let Ce=0,Ye=Te.length;Ce<Ye;Ce++){const je=Te[Ce];oc(M,E,je,je.viewport)}}else _e.length>0&&lc(we,_e,E,F),Mt&&Xe.render(E),oc(M,E,F)}Q!==null&&X===0&&(Z.updateMultisampleRenderTarget(Q),Z.updateRenderTargetMipmap(Q)),V&&T.end(R),E.isScene===!0&&E.onAfterRender(R,E,F),Me.resetDefaultState(),q=-1,W=null,_.pop(),_.length>0?(y=_[_.length-1],Z.setTextureUnits(y.state.textureUnits),Ae===!0&&Le.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,w.pop(),w.length>0?M=w[w.length-1]:M=null,D!==null&&D.renderEnd()};function Ca(E,F,K,V){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLightProbeGrid)y.pushLightProbeGrid(E);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||E.intersectsFrustum(Se)){V&&Ot.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ye);const we=ee.update(E),_e=E.material;_e.visible&&M.push(E,we,_e,K,Ot.z,null,F)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||E.intersectsFrustum(Se))){const we=ee.update(E),_e=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ot.copy(E.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ot.copy(we.boundingSphere.center)),Ot.applyMatrix4(E.matrixWorld).applyMatrix4(ye)),Array.isArray(_e)){const Te=we.groups;for(let Ce=0,Ye=Te.length;Ce<Ye;Ce++){const je=Te[Ce],Ee=_e[je.materialIndex];Ee&&Ee.visible&&M.push(E,we,Ee,K,Ot.z,je,F)}}else _e.visible&&M.push(E,we,_e,K,Ot.z,null,F)}}const xe=E.children;for(let we=0,_e=xe.length;we<_e;we++)Ca(xe[we],F,K,V)}function oc(E,F,K,V){const{opaque:G,transmissive:xe,transparent:we}=E;y.setupLightsView(K),Ae===!0&&Le.setGlobalState(R.clippingPlanes,K),V&&S.viewport(te.copy(V)),G.length>0&&hr(G,F,K),xe.length>0&&hr(xe,F,K),we.length>0&&hr(we,F,K),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function lc(E,F,K,V){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[V.id]===void 0){const Ee=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[V.id]=new kt(1,1,{generateMipmaps:!0,type:Ee?Lt:oi,minFilter:li,samples:Math.max(4,P.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}const xe=y.state.transmissionRenderTarget[V.id],we=V.viewport||te;xe.setSize(we.z*R.transmissionResolutionScale,we.w*R.transmissionResolutionScale);const _e=R.getRenderTarget(),Te=R.getActiveCubeFace(),Ce=R.getActiveMipmapLevel();R.setRenderTarget(xe),R.getClearColor(pe),Ne=R.getClearAlpha(),Ne<1&&R.setClearColor(16777215,.5),R.clear(),Mt&&Xe.render(K);const Ye=R.toneMapping;R.toneMapping=Ei;const je=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),y.setupLightsView(V),Ae===!0&&Le.setGlobalState(R.clippingPlanes,V),hr(E,K,V),Z.updateMultisampleRenderTarget(xe),Z.updateRenderTargetMipmap(xe),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let st=0,Rt=F.length;st<Rt;st++){const yt=F[st],{object:pt,geometry:Vt,material:be,group:Kt}=yt;if(be.side===ft&&pt.layers.test(V.layers)){const et=be.side;be.side=wt,be.needsUpdate=!0,cc(pt,K,V,Vt,be,Kt),be.side=et,be.needsUpdate=!0,Ee=!0}}Ee===!0&&(Z.updateMultisampleRenderTarget(xe),Z.updateRenderTargetMipmap(xe))}R.setRenderTarget(_e,Te,Ce),R.setClearColor(pe,Ne),je!==void 0&&(V.viewport=je),R.toneMapping=Ye}function hr(E,F,K){const V=F.isScene===!0?F.overrideMaterial:null;for(let G=0,xe=E.length;G<xe;G++){const we=E[G],{object:_e,geometry:Te,group:Ce}=we;let Ye=we.material;Ye.allowOverride===!0&&V!==null&&(Ye=V),_e.layers.test(K.layers)&&cc(_e,F,K,Te,Ye,Ce)}}function cc(E,F,K,V,G,xe){D!==null&&G.isNodeMaterial&&D.setObject(E,G),E.onBeforeRender(R,F,K,V,G,xe),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(R,F,K,V,E,xe),G.transparent===!0&&G.side===ft&&G.forceSinglePass===!1?(G.side=wt,G.needsUpdate=!0,R.renderBufferDirect(K,F,V,G,E,xe),G.side=Ri,G.needsUpdate=!0,R.renderBufferDirect(K,F,V,G,E,xe),G.side=ft):R.renderBufferDirect(K,F,V,G,E,xe),E.onAfterRender(R,F,K,V,G,xe)}function ur(E,F,K){F.isScene!==!0&&(F=Jt);const V=Y.get(E),G=y.state.lights,xe=y.state.shadowsArray,we=G.state.version,_e=ce.getParameters(E,G.state,xe,F,K,y.state.lightProbeGridArray),Te=ce.getProgramCacheKey(_e);let Ce=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;const Ye=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=ae.get(E.envMap||V.environment,Ye),V.envMapRotation=V.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ce===void 0&&(E.addEventListener("dispose",Ii),Ce=new Map,V.programs=Ce);let je=Ce.get(Te);if(je!==void 0){if(V.currentProgram===je&&V.lightsStateVersion===we)return uc(E,_e),je}else _e.uniforms=ce.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,K,_e),E.onBeforeCompile(_e,R),je=ce.acquireProgram(_e,Te),Ce.set(Te,je),V.uniforms=_e.uniforms;const Ee=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ee.clippingPlanes=Le.uniform),uc(E,_e),V.needsLights=od(E),V.lightsStateVersion=we,V.needsLights&&(Ee.ambientLightColor.value=G.state.ambient,Ee.lightProbe.value=G.state.probe,Ee.sunLights.value=G.state.sun,Ee.sunLightShadows.value=G.state.sunShadow,Ee.directionalLights.value=G.state.directional,Ee.directionalLightShadows.value=G.state.directionalShadow,Ee.spotLights.value=G.state.spot,Ee.spotLightShadows.value=G.state.spotShadow,Ee.rectAreaLights.value=G.state.rectArea,Ee.ltc_1.value=G.state.rectAreaLTC1,Ee.ltc_2.value=G.state.rectAreaLTC2,Ee.pointLights.value=G.state.point,Ee.pointLightShadows.value=G.state.pointShadow,Ee.hemisphereLights.value=G.state.hemi,Ee.sunShadowMatrix.value=G.state.sunShadowMatrix,Ee.sunShadowCascade.value=G.state.sunShadowCascade,Ee.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ee.spotLightMatrix.value=G.state.spotLightMatrix,Ee.spotLightMap.value=G.state.spotLightMap,Ee.pointShadowMatrix.value=G.state.pointShadowMatrix),V.lightProbeGrid=y.state.lightProbeGridArray.length>0,V.currentProgram=je,V.uniformsList=null,je}function hc(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=Jr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function uc(E,F){const K=Y.get(E);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function sd(E,F){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;v.setFromMatrixPosition(F.matrixWorld);for(let K=0,V=E.length;K<V;K++){const G=E[K];if(G.texture!==null&&G.boundingBox.containsPoint(v))return G}return null}function rd(E,F,K,V,G){F.isScene!==!0&&(F=Jt),Z.resetTextureUnits();const xe=F.fog,we=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,_e=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ze.workingColorSpace,Te=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ce=ae.get(V.envMap||we,Te),Ye=V.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,je=!!K.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ee=!!K.morphAttributes.position,st=!!K.morphAttributes.normal,Rt=!!K.morphAttributes.color;let yt=Ei;V.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(yt=R.toneMapping);const pt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Vt=pt!==void 0?pt.length:0,be=Y.get(V),Kt=y.state.lights;if(Ae===!0&&(Fe===!0||E!==W)){const vt=E===W&&V.id===q;Le.setState(V,E,vt)}let et=!1;V.version===be.__version?(be.needsLights&&be.lightsStateVersion!==Kt.state.version||be.outputColorSpace!==_e||G.isBatchedMesh&&be.batching===!1||!G.isBatchedMesh&&be.batching===!0||G.isBatchedMesh&&be.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&be.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&be.instancing===!1||!G.isInstancedMesh&&be.instancing===!0||G.isSkinnedMesh&&be.skinning===!1||!G.isSkinnedMesh&&be.skinning===!0||G.isInstancedMesh&&be.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&be.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&be.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&be.instancingMorph===!1&&G.morphTexture!==null||be.envMap!==Ce||V.fog===!0&&be.fog!==xe||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==Le.numPlanes||be.numIntersection!==Le.numIntersection)||be.vertexAlphas!==Ye||be.vertexTangents!==je||be.morphTargets!==Ee||be.morphNormals!==st||be.morphColors!==Rt||be.toneMapping!==yt||be.morphTargetsCount!==Vt||!!be.lightProbeGrid!=y.state.lightProbeGridArray.length>0)&&(et=!0):(et=!0,be.__version=V.version);let ui=be.currentProgram;et===!0&&(ui=ur(V,F,G),D&&V.isNodeMaterial&&D.onUpdateProgram(V,ui,be));let Di=!1,sn=!1,In=!1;const dt=ui.getUniforms(),St=be.uniforms;if(S.useProgram(ui.program)&&(Di=!0,sn=!0,In=!0),V.id!==q&&(q=V.id,sn=!0),be.needsLights){const vt=sd(y.state.lightProbeGridArray,G);be.lightProbeGrid!==vt&&(be.lightProbeGrid=vt,sn=!0)}if(Di||W!==E){S.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),dt.setValue(B,"projectionMatrix",E.projectionMatrix),dt.setValue(B,"viewMatrix",E.matrixWorldInverse);const an=dt.map.cameraPosition;an!==void 0&&an.setValue(B,it.setFromMatrixPosition(E.matrixWorld)),P.logarithmicDepthBuffer&&dt.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&dt.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),W!==E&&(W=E,sn=!0,In=!0)}if(be.needsLights&&(Kt.state.sunShadowMap.length>0&&dt.setValue(B,"sunShadowMap",Kt.state.sunShadowMap,Z),Kt.state.directionalShadowMap.length>0&&dt.setValue(B,"directionalShadowMap",Kt.state.directionalShadowMap,Z),Kt.state.spotShadowMap.length>0&&dt.setValue(B,"spotShadowMap",Kt.state.spotShadowMap,Z),Kt.state.pointShadowMap.length>0&&dt.setValue(B,"pointShadowMap",Kt.state.pointShadowMap,Z)),G.isSkinnedMesh){dt.setOptional(B,G,"bindMatrix"),dt.setOptional(B,G,"bindMatrixInverse");const vt=G.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),dt.setValue(B,"boneTexture",vt.boneTexture,Z))}G.isBatchedMesh&&(dt.setOptional(B,G,"batchingTexture"),dt.setValue(B,"batchingTexture",G._matricesTexture,Z),dt.setOptional(B,G,"batchingIdTexture"),dt.setValue(B,"batchingIdTexture",G._indirectTexture,Z),dt.setOptional(B,G,"batchingColorTexture"),G._colorsTexture!==null&&dt.setValue(B,"batchingColorTexture",G._colorsTexture,Z));const rn=K.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&O.update(G,K,ui),(sn||be.receiveShadow!==G.receiveShadow)&&(be.receiveShadow=G.receiveShadow,dt.setValue(B,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(St.envMapIntensity.value=F.environmentIntensity),St.dfgLUT!==void 0&&(St.dfgLUT.value=j_()),sn){if(dt.setValue(B,"toneMappingExposure",R.toneMappingExposure),be.needsLights&&ad(St,In),xe&&V.fog===!0&&De.refreshFogUniforms(St,xe),De.refreshMaterialUniforms(St,V,j,H,y.state.transmissionRenderTarget[E.id]),be.needsLights&&be.lightProbeGrid){const vt=be.lightProbeGrid;St.probesSH.value=vt.texture,St.probesMin.value.copy(vt.boundingBox.min),St.probesMax.value.copy(vt.boundingBox.max),St.probesResolution.value.copy(vt.resolution)}Jr.upload(B,hc(be),St,Z)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Jr.upload(B,hc(be),St,Z),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&dt.setValue(B,"center",G.center),dt.setValue(B,"modelViewMatrix",G.modelViewMatrix),dt.setValue(B,"normalMatrix",G.normalMatrix),dt.setValue(B,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){const vt=V.uniformsGroups;for(let an=0,Dn=vt.length;an<Dn;an++){const fc=vt[an];ne.update(fc,ui),ne.bind(fc,ui)}}return ui}function ad(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function od(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(E,F,K){const V=Y.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Y.get(E.texture).__webglTexture=F,Y.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:K,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){const K=Y.get(E);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,K=0){Q=E,z=F,X=K;let V=null,G=!1,xe=!1;if(E){const _e=Y.get(E);if(_e.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(B.FRAMEBUFFER,_e.__webglFramebuffer),te.copy(E.viewport),ie.copy(E.scissor),se=E.scissorTest,S.viewport(te),S.scissor(ie),S.setScissorTest(se),q=-1;return}else if(_e.__webglFramebuffer===void 0)Z.setupRenderTarget(E);else if(_e.__hasExternalTextures)Z.rebindTextures(E,Y.get(E.texture).__webglTexture,Y.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ye=E.depthTexture;if(_e.__boundDepthTexture!==Ye){if(Ye!==null&&Y.has(Ye)&&(E.width!==Ye.image.width||E.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(E)}}const Te=E.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(xe=!0);const Ce=Y.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ce[F])?V=Ce[F][K]:V=Ce[F],G=!0):E.samples>0&&Z.useMultisampledRTT(E)===!1?V=Y.get(E).__webglMultisampledFramebuffer:Array.isArray(Ce)?V=Ce[K]:V=Ce,te.copy(E.viewport),ie.copy(E.scissor),se=E.scissorTest}else te.copy(ve).multiplyScalar(j).floor(),ie.copy(He).multiplyScalar(j).floor(),se=xt;if(K!==0&&(V=U),S.bindFramebuffer(B.FRAMEBUFFER,V)&&S.drawBuffers(E,V),S.viewport(te),S.scissor(ie),S.setScissorTest(se),G){const _e=Y.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,_e.__webglTexture,K)}else if(xe){const _e=F;for(let Te=0;Te<E.textures.length;Te++){const Ce=Y.get(E.textures[Te]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Te,Ce.__webglTexture,K,_e)}}else if(E!==null&&K!==0){const _e=Y.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_e.__webglTexture,K)}q=-1};function dc(E){const F=Y.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=P.textureFormatReadable(E.format),F.__typeReadable=P.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,K,V,G,xe,we,_e=0){if(!(E&&E.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Y.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(Te=Te[we]),Te){S.bindFramebuffer(B.FRAMEBUFFER,Te);try{const Ce=E.textures[_e],Ye=Ce.format,je=Ce.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_e);const Ee=dc(Ce);if(Ee.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-V&&K>=0&&K<=E.height-G&&B.readPixels(F,K,V,G,de.convert(Ye),de.convert(je),xe)}finally{const Ce=Q!==null?Y.get(Q).__webglFramebuffer:null;S.bindFramebuffer(B.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(E,F,K,V,G,xe,we,_e=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Y.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(Te=Te[we]),Te)if(F>=0&&F<=E.width-V&&K>=0&&K<=E.height-G){S.bindFramebuffer(B.FRAMEBUFFER,Te);const Ce=E.textures[_e],Ye=Ce.format,je=Ce.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_e);const Ee=dc(Ce);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,st),B.bufferData(B.PIXEL_PACK_BUFFER,xe.byteLength,B.STREAM_READ),B.readPixels(F,K,V,G,de.convert(Ye),de.convert(je),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const Rt=Q!==null?Y.get(Q).__webglFramebuffer:null;S.bindFramebuffer(B.FRAMEBUFFER,Rt);const yt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await ff(B,yt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,st),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,xe),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(st),B.deleteSync(yt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,K=0){const V=Math.pow(2,-K),G=Math.floor(E.image.width*V),xe=Math.floor(E.image.height*V),we=F!==null?F.x:0,_e=F!==null?F.y:0;Z.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,we,_e,G,xe),S.unbindTexture()},this.copyTextureToTexture=function(E,F,K=null,V=null,G=0,xe=0){let we,_e,Te,Ce,Ye,je,Ee,st,Rt;const yt=E.isCompressedTexture?E.mipmaps[xe]:E.image;if(K!==null)we=K.max.x-K.min.x,_e=K.max.y-K.min.y,Te=K.isBox3?K.max.z-K.min.z:1,Ce=K.min.x,Ye=K.min.y,je=K.isBox3?K.min.z:0;else{const St=Math.pow(2,-G);we=Math.floor(yt.width*St),_e=Math.floor(yt.height*St),E.isDataArrayTexture?Te=yt.depth:E.isData3DTexture?Te=Math.floor(yt.depth*St):Te=1,Ce=0,Ye=0,je=0}V!==null?(Ee=V.x,st=V.y,Rt=V.z):(Ee=0,st=0,Rt=0);const pt=de.convert(F.format),Vt=de.convert(F.type);let be;F.isData3DTexture?(Z.setTexture3D(F,0),be=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Z.setTexture2DArray(F,0),be=B.TEXTURE_2D_ARRAY):(Z.setTexture2D(F,0),be=B.TEXTURE_2D),S.activeTexture(B.TEXTURE0),S.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),S.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),S.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);const Kt=S.getParameter(B.UNPACK_ROW_LENGTH),et=S.getParameter(B.UNPACK_IMAGE_HEIGHT),ui=S.getParameter(B.UNPACK_SKIP_PIXELS),Di=S.getParameter(B.UNPACK_SKIP_ROWS),sn=S.getParameter(B.UNPACK_SKIP_IMAGES);S.pixelStorei(B.UNPACK_ROW_LENGTH,yt.width),S.pixelStorei(B.UNPACK_IMAGE_HEIGHT,yt.height),S.pixelStorei(B.UNPACK_SKIP_PIXELS,Ce),S.pixelStorei(B.UNPACK_SKIP_ROWS,Ye),S.pixelStorei(B.UNPACK_SKIP_IMAGES,je);const In=E.isDataArrayTexture||E.isData3DTexture,dt=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){const St=Y.get(E),rn=Y.get(F),vt=Y.get(St.__renderTarget),an=Y.get(rn.__renderTarget);S.bindFramebuffer(B.READ_FRAMEBUFFER,vt.__webglFramebuffer),S.bindFramebuffer(B.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let Dn=0;Dn<Te;Dn++)In&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Y.get(E).__webglTexture,G,je+Dn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Y.get(F).__webglTexture,xe,Rt+Dn)),B.blitFramebuffer(Ce,Ye,we,_e,Ee,st,we,_e,B.DEPTH_BUFFER_BIT,B.NEAREST);S.bindFramebuffer(B.READ_FRAMEBUFFER,null),S.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||Y.has(E)){const St=Y.get(E),rn=Y.get(F);S.bindFramebuffer(B.READ_FRAMEBUFFER,C),S.bindFramebuffer(B.DRAW_FRAMEBUFFER,N);for(let vt=0;vt<Te;vt++)In?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,St.__webglTexture,G,je+vt):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,St.__webglTexture,G),dt?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,rn.__webglTexture,xe,Rt+vt):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,rn.__webglTexture,xe),G!==0?B.blitFramebuffer(Ce,Ye,we,_e,Ee,st,we,_e,B.COLOR_BUFFER_BIT,B.NEAREST):dt?B.copyTexSubImage3D(be,xe,Ee,st,Rt+vt,Ce,Ye,we,_e):B.copyTexSubImage2D(be,xe,Ee,st,Ce,Ye,we,_e);S.bindFramebuffer(B.READ_FRAMEBUFFER,null),S.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else dt?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(be,xe,Ee,st,Rt,we,_e,Te,pt,Vt,yt.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(be,xe,Ee,st,Rt,we,_e,Te,pt,yt.data):B.texSubImage3D(be,xe,Ee,st,Rt,we,_e,Te,pt,Vt,yt):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,xe,Ee,st,we,_e,pt,Vt,yt.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,xe,Ee,st,yt.width,yt.height,pt,yt.data):B.texSubImage2D(B.TEXTURE_2D,xe,Ee,st,we,_e,pt,Vt,yt);S.pixelStorei(B.UNPACK_ROW_LENGTH,Kt),S.pixelStorei(B.UNPACK_IMAGE_HEIGHT,et),S.pixelStorei(B.UNPACK_SKIP_PIXELS,ui),S.pixelStorei(B.UNPACK_SKIP_ROWS,Di),S.pixelStorei(B.UNPACK_SKIP_IMAGES,sn),xe===0&&F.generateMipmaps&&B.generateMipmap(be),S.unbindTexture()},this.initRenderTarget=function(E){Y.get(E).__webglFramebuffer===void 0&&Z.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Z.setTextureCube(E,0):E.isData3DTexture?Z.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Z.setTexture2DArray(E,0):Z.setTexture2D(E,0),S.unbindTexture()},this.resetState=function(){z=0,X=0,Q=null,S.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}function Dh(s,e){if(e===Qd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===sl||e===fu){let t=s.getIndex();if(t===null){const r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const i=t.count-2,n=[];if(e===sl)for(let r=1;r<=i;r++)n.push(t.getX(0)),n.push(t.getX(r)),n.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(n.push(t.getX(r)),n.push(t.getX(r+1)),n.push(t.getX(r+2))):(n.push(t.getX(r+2)),n.push(t.getX(r+1)),n.push(t.getX(r)));return n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(n),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Q_(s){const e=new Map,t=new Map,i=s.clone();return Hu(s,i,function(n,r){e.set(r,n),t.set(n,r)}),i.traverse(function(n){if(!n.isSkinnedMesh)return;const r=n,a=e.get(n),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Hu(s,e,t){t(s,e);for(let i=0;i<s.children.length;i++)Hu(s.children[i],e.children[i],t)}class ex extends Rn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new rx(t)}),this.register(function(t){return new ax(t)}),this.register(function(t){return new mx(t)}),this.register(function(t){return new gx(t)}),this.register(function(t){return new vx(t)}),this.register(function(t){return new lx(t)}),this.register(function(t){return new cx(t)}),this.register(function(t){return new hx(t)}),this.register(function(t){return new ux(t)}),this.register(function(t){return new sx(t)}),this.register(function(t){return new dx(t)}),this.register(function(t){return new ox(t)}),this.register(function(t){return new px(t)}),this.register(function(t){return new fx(t)}),this.register(function(t){return new ix(t)}),this.register(function(t){return new Lh(t,$e.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Lh(t,$e.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new _x(t)})}load(e,t,i,n){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=qs.extractUrlBase(e);a=qs.resolveURL(c,this.path)}else a=qs.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){n?n(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Xl(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,n){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Vu){try{a[$e.KHR_BINARY_GLTF]=new xx(e)}catch(u){n&&n(u);return}r=JSON.parse(a[$e.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Dx(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case $e.KHR_MATERIALS_UNLIT:a[u]=new nx;break;case $e.KHR_DRACO_MESH_COMPRESSION:a[u]=new yx(r,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:a[u]=new Mx;break;case $e.KHR_MESH_QUANTIZATION:a[u]=new Sx;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,n)}parseAsync(e,t){const i=this;return new Promise(function(n,r){i.parse(e,t,n,r)})}}function tx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Et(s,e,t){const i=s.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class ix{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,n=t.length;i<n;i++){const r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let n=t.cache.get(i);if(n)return n;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new re(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],si);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new jr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new wa(h),c.distance=u;break;case"spot":c=new Pp(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ni(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),n=Promise.resolve(c),t.cache.add(i,n),n}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}}class nx{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return Pt}extendParams(e,t,i){const n=[];e.color=new re(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],si),e.opacity=a[3]}r.baseColorTexture!==void 0&&n.push(i.assignTexture(e,"map",r.baseColorTexture,Dt))}return Promise.all(n)}}class sx{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=Et(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class rx{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Et(this.parser,e,this.name)!==null?_i:null}extendMaterialParams(e,t){const i=Et(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(n.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new oe(r,r)}return Promise.all(n)}}class ax{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Et(this.parser,e,this.name)!==null?_i:null}extendMaterialParams(e,t){const i=Et(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class ox{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Et(this.parser,e,this.name)!==null?_i:null}extendMaterialParams(e,t){const i=Et(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(n)}}class lx{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){return Et(this.parser,e,this.name)!==null?_i:null}extendMaterialParams(e,t){const i=Et(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];if(t.sheenColor=new re(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],si)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Dt)),i.sheenRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(n)}}class cx{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Et(this.parser,e,this.name)!==null?_i:null}extendMaterialParams(e,t){const i=Et(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&n.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(n)}}class hx{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){return Et(this.parser,e,this.name)!==null?_i:null}extendMaterialParams(e,t){const i=Et(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const r=i.attenuationColor||[1,1,1];return t.attenuationColor=new re().setRGB(r[0],r[1],r[2],si),Promise.all(n)}}class ux{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){return Et(this.parser,e,this.name)!==null?_i:null}extendMaterialParams(e,t){const i=Et(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class dx{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Et(this.parser,e,this.name)!==null?_i:null}extendMaterialParams(e,t){const i=Et(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const r=i.specularColorFactor||[1,1,1];return t.specularColor=new re().setRGB(r[0],r[1],r[2],si),i.specularColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Dt)),Promise.all(n)}}class fx{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){return Et(this.parser,e,this.name)!==null?_i:null}extendMaterialParams(e,t){const i=Et(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&n.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(n)}}class px{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Et(this.parser,e,this.name)!==null?_i:null}extendMaterialParams(e,t){const i=Et(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&n.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(n)}}class mx{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,n=i.textures[e];if(!n.extensions||!n.extensions[this.name])return null;const r=n.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class gx{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,n=i.json,r=n.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=n.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}}class vx{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,n=i.json,r=n.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=n.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}}class Lh{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const n=i.extensions[this.name],r=this.parser.getDependency("buffer",n.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=n.byteOffset||0,c=n.byteLength||0,h=n.count,u=n.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,n.mode,n.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,n.mode,n.filter),f})})}else return null}}class _x{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const n=t.meshes[i.mesh];for(const c of n.primitives)if(c.mode!==pi.TRIANGLES&&c.mode!==pi.TRIANGLE_STRIP&&c.mode!==pi.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=i.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const m of u){const x=new Ue,g=new I,p=new Yt,b=new I(1,1,1),A=new ds(m.geometry,m.material,d);for(let M=0;M<d;M++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&b.fromBufferAttribute(l.SCALE,M),A.setMatrixAt(M,x.compose(g,p,b));let v=null;for(const M in l)if(M==="_COLOR_0"){const y=l[M];A.instanceColor=new os(y.array,y.itemSize,y.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(v===null){const w=A.geometry;v=new Qe,v.name=w.name;for(const _ in w.attributes)v.setAttribute(_,w.attributes[_]);for(const _ in w.morphAttributes)v.morphAttributes[_]=w.morphAttributes[_];w.index!==null&&v.setIndex(w.index),v.morphTargetsRelative=w.morphTargetsRelative;for(const _ of w.groups)v.addGroup(_.start,_.count,_.materialIndex);w.boundingBox!==null&&(v.boundingBox=w.boundingBox.clone()),w.boundingSphere!==null&&(v.boundingSphere=w.boundingSphere.clone()),v.drawRange.start=w.drawRange.start,v.drawRange.count=w.drawRange.count,v.userData=Object.assign({},w.userData),A.geometry=v}const y=l[M];v.setAttribute(M,new os(y.array,y.itemSize,y.normalized))}_t.prototype.copy.call(A,m),this.parser.assignFinalMaterial(A),f.push(A)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Vu="glTF",Ds=12,Uh={JSON:1313821514,BIN:5130562};class xx{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ds),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Vu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const n=this.header.length-Ds,r=new DataView(e,Ds);let a=0;for(;a<n;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===Uh.JSON){const c=new Uint8Array(e,Ds+a,o);this.content=i.decode(c)}else if(l===Uh.BIN){const c=Ds+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class yx{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,n=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=ul[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=ul[h]||h.toLowerCase();if(a[h]!==void 0){const d=i.accessors[e.attributes[h]],f=ss[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){n.decodeDracoFile(h,function(f){for(const m in f.attributes){const x=f.attributes[m],g=l[m];g!==void 0&&(x.normalized=g)}u(f)},o,c,si,d)})})}}class Mx{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const i=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class Sx{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}}class Gu extends fs{constructor(e,t,i,n){super(e,t,i,n)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n*3+n;for(let a=0;a!==n;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,n){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=n-t,u=(i-t)/h,d=u*u,f=d*u,m=e*c,x=m-c,g=-2*f+3*d,p=f-d,b=1-g,A=p-d+u;for(let v=0;v!==o;v++){const M=a[x+v+o],y=a[x+v+l]*h,w=a[m+v+o],_=a[m+v]*h;r[v]=b*M+A*y+g*w+p*_}return r}}const bx=new Yt;class wx extends Gu{interpolate_(e,t,i,n){const r=super.interpolate_(e,t,i,n);return bx.fromArray(r).normalize().toArray(r),r}}const pi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ss={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Nh={9728:bt,9729:ot,9984:ru,9985:Xr,9986:Bs,9987:li},Fh={33071:gi,33648:ia,10497:Ci},uo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ul={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},dn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Tx={CUBICSPLINE:void 0,LINEAR:Js,STEP:js},fo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ex(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ut({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ri})),s.DefaultMaterial}function yn(s,e,t){for(const i in t.extensions)s[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Ni(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ax(s,e,t){let i=!1,n=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(n=!0),u.COLOR_0!==void 0&&(r=!0),i&&n&&r)break}if(!i&&!n&&!r)return Promise.resolve(s);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(i){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(n){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return i&&(s.morphAttributes.position=h),n&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Rx(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let i=0,n=t.length;i<n;i++)s.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Cx(s){let e;const t=s.extensions&&s.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+po(t.attributes):e=s.indices+":"+po(s.attributes)+":"+s.mode,s.targets!==void 0)for(let i=0,n=s.targets.length;i<n;i++)e+=":"+po(s.targets[i]);return e}function po(s){let e="";const t=Object.keys(s).sort();for(let i=0,n=t.length;i<n;i++)e+=t[i]+":"+s[t[i]]+";";return e}function dl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Px(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Ix=new Ue;class Dx{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new tx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);n=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&n<17||r&&a<98?this.textureLoader=new Iu(this.options.manager):this.textureLoader=new Up(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xl(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,n=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const o={scene:a[0][n.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:n.asset,parser:i,userData:{}};return yn(r,o,n),Ni(o,n),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){const a=t[n].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let n=0,r=e.length;n<r;n++){const a=e[n];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const n=i.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(i,n),n.name+="_instance_"+e.uses[t]++,n}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const n=e(t[i]);if(n)return n}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let n=0;n<t.length;n++){const r=e(t[n]);r&&i.push(r)}return i}getDependency(e,t){const i=e+":"+t;let n=this.cache.get(i);if(!n){switch(e){case"scene":n=this.loadScene(t);break;case"node":n=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":n=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":n=this.loadAccessor(t);break;case"bufferView":n=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":n=this.loadBuffer(t);break;case"material":n=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":n=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":n=this.loadSkin(t);break;case"animation":n=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":n=this.loadCamera(t);break;default:if(n=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!n)throw new Error("Unknown type: "+e);break}this.cache.add(i,n)}return n}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,n=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(n.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);const n=this.options;return new Promise(function(r,a){i.load(qs.resolveURL(t.uri,n.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const n=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+n)})}loadAccessor(e){const t=this,i=this.json,n=this.json.accessors[e];if(n.bufferView===void 0&&n.sparse===void 0){const a=uo[n.type],o=ss[n.componentType],l=n.normalized===!0,c=new o(n.count*a);return Promise.resolve(new mt(c,a,l))}const r=[];return n.bufferView!==void 0?r.push(this.getDependency("bufferView",n.bufferView)):r.push(null),n.sparse!==void 0&&(r.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=uo[n.type],c=ss[n.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=n.byteOffset||0,f=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,m=n.normalized===!0;let x,g;if(f&&f!==u){const p=Math.floor(d/f),b="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+p+":"+n.count;let A=t.cache.get(b);A||(x=new c(o,p*f,n.count*f/h),A=new Zf(x,f/h),t.cache.add(b,A)),g=new Ol(A,l,d%f/h,m)}else o===null?x=new c(n.count*l):x=new c(o,d,n.count*l),g=new mt(x,l,m);if(n.sparse!==void 0){const p=uo.SCALAR,b=ss[n.sparse.indices.componentType],A=n.sparse.indices.byteOffset||0,v=n.sparse.values.byteOffset||0,M=new b(a[1],A,n.sparse.count*p),y=new c(a[2],v,n.sparse.count*l);o!==null&&(g=new mt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let w=0,_=M.length;w<_;w++){const T=M[w];if(g.setX(T,y[w*l]),l>=2&&g.setY(T,y[w*l+1]),l>=3&&g.setZ(T,y[w*l+2]),l>=4&&g.setW(T,y[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){const n=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Nh[d.magFilter]||ot,h.minFilter=Nh[d.minFilter]||li,h.wrapS=Fh[d.wrapS]||Ci,h.wrapT=Fh[d.wrapT]||Ci,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==bt&&h.minFilter!==ot,n.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const i=this,n=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=n.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(x){const g=new zt(x);g.needsUpdate=!0,d(g)}),t.load(qs.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Ni(u,a),u.userData.mimeType=a.mimeType||Px(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,n){const r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[$e.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return n!==void 0&&(a.colorSpace=n),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const n=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new Sa,hi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new kl,hi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(n||r||a){let o="ClonedMaterial:"+i.uuid+":";n&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),n&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Ut}loadMaterial(e){const t=this,i=this.json,n=this.extensions,r=i.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[$e.KHR_MATERIALS_UNLIT]){const u=n[$e.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new re(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],si),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Dt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=ft);const h=r.alphaMode||fo.OPAQUE;if(h===fo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===fo.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Pt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new oe(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Pt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Pt){const u=r.emissiveFactor;o.emissive=new re().setRGB(u[0],u[1],u[2],si)}return r.emissiveTexture!==void 0&&a!==Pt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Dt)),Promise.all(c).then(function(){const u=new a(o);return r.name&&(u.name=r.name),Ni(u,r),t.associations.set(u,{materials:e}),r.extensions&&yn(n,u,r),u})}createUniqueName(e){const t=at.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,n=this.primitiveCache;function r(o){return i[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Oh(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=Cx(c),u=n[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Oh(new Qe,c,t),c.mode===pi.TRIANGLE_STRIP?d=d.then(f=>Dh(f,fu)):c.mode===pi.TRIANGLE_FAN&&(d=d.then(f=>Dh(f,sl))),n[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,i=this.json,n=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?Ex(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){const x=h[f],g=a[f];let p;const b=c[f];if(g.mode===pi.TRIANGLES||g.mode===pi.TRIANGLE_STRIP||g.mode===pi.TRIANGLE_FAN||g.mode===void 0){const A=r.isSkinnedMesh===!0,v=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");A&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=A&&v?new Su(x,b):new Pe(x,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===pi.LINES)p=new Ma(x,b);else if(g.mode===pi.LINE_STRIP)p=new ya(x,b);else if(g.mode===pi.LINE_LOOP)p=new sp(x,b);else if(g.mode===pi.POINTS)p=new rr(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Rx(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ni(p,r),g.extensions&&yn(n,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&yn(n,u[0],r),u[0];const d=new ut;r.extensions&&yn(n,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t;const i=this.json.cameras[e],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new jt(Ti.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(t=new gs(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ni(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let n=0,r=t.joints.length;n<r;n++)i.push(this._loadNodeShallow(t.joints[n]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){const r=n.pop(),a=n,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const d=new Ue;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Bl(o,l)})}loadAnimation(e){const t=this.json,i=this,n=t.animations[e],r=n.name?n.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=n.channels.length;u<d;u++){const f=n.channels[u],m=n.samplers[f.sampler],x=f.target,g=x.node,p=n.parameters!==void 0?n.parameters[m.input]:m.input,b=n.parameters!==void 0?n.parameters[m.output]:m.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",b)),c.push(m),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let A=0,v=d.length;A<v;A++){const M=d[A],y=f[A],w=m[A],_=x[A],T=g[A];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const R=i._createAnimationTracks(M,y,w,_,T);if(R)for(let L=0;L<R.length;L++)p.push(R[L])}const b=new ol(r,void 0,p);return Ni(b,n),b})}createNodeMesh(e){const t=this.json,i=this,n=t.nodes[e];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(r){const a=i._getNodeRef(i.meshCache,n.mesh,r);return n.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=n.weights.length;l<c;l++)o.morphTargetInfluences[l]=n.weights[l]}),a})}loadNode(e){const t=this.json,i=this,n=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=n.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));const l=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Ix)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){const f=h.userData.pivot,m=u[0];h.pivot=new I().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,i=this.extensions,n=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?n.createUniqueName(r.name):"",o=[],l=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(n.getDependency("camera",r.camera).then(function(c){return n._getNodeRef(n.cameraCache,r.camera,c)})),n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new bu:c.length>1?h=new ut:c.length===1?h=c[0]:h=new _t,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Ni(h,r),r.extensions&&yn(i,h,r),r.matrix!==void 0){const u=new Ue;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!n.associations.has(h))n.associations.set(h,{});else if(r.mesh!==void 0&&n.meshCache.refs[r.mesh]>1){const u=n.associations.get(h);n.associations.set(h,{...u})}return n.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],n=this,r=new ut;i.name&&(r.name=n.createUniqueName(i.name)),Ni(r,i),i.extensions&&yn(t,r,i);const a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(n.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){const d=l[h];d.parent!==null?r.add(Q_(d)):r.add(d)}const c=h=>{const u=new Map;for(const[d,f]of n.associations)(d instanceof hi||d instanceof zt)&&u.set(d,f);return h.traverse(d=>{const f=n.associations.get(d);f!=null&&u.set(d,f)}),u};return n.associations=c(r),r})}_createAnimationTracks(e,t,i,n,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}dn[r.path]===dn.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(dn[r.path]){case dn.weights:h=nr;break;case dn.rotation:h=sr;break;case dn.translation:case dn.scale:h=ha;break;default:switch(i.itemSize){case 1:h=nr;break;case 2:case 3:default:h=ha;break}break}const u=n.interpolation!==void 0?Tx[n.interpolation]:Js,d=this._getArrayFromAccessor(i);for(let f=0,m=l.length;f<m;f++){const x=new h(l[f]+"."+dn[r.path],t.array,d,u);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=dl(t.constructor),n=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)n[r]=t[r]*i;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const n=this instanceof sr?wx:Gu;return new n(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Lx(s,e,t){const i=e.attributes,n=new qt;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(n.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){const h=dl(ss[o.componentType]);n.min.multiplyScalar(h),n.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new I,l=new I;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){const x=dl(ss[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(o)}s.boundingBox=n;const a=new Vi;n.getCenter(a.center),a.radius=n.min.distanceTo(n.max)/2,s.boundingSphere=a}function Oh(s,e,t){const i=e.attributes,n=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(const a in i){const o=ul[a]||a.toLowerCase();o in s.attributes||n.push(r(i[a],o))}if(e.indices!==void 0&&!s.index){const a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});n.push(a)}return Ze.workingColorSpace!==si&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ze.workingColorSpace}" not supported.`),Ni(s,e),Lx(s,e,t),Promise.all(n).then(function(){return e.targets!==void 0?Ax(s,e.targets,t):s})}const Bh={type:"change"},Zl={type:"start"},Wu={type:"end"},Hr=new us,zh=new ii,Ux=Math.cos(70*Ti.DEG2RAD),It=new I,Qt=2*Math.PI,ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},mo=1e-6;class Nx extends em{constructor(e,t=null){super(e,t),this.state=ht.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ts.ROTATE,MIDDLE:ts.DOLLY,RIGHT:ts.PAN},this.touches={ONE:jn.ROTATE,TWO:jn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Yt,this._lastTargetPosition=new I,this._quat=new Yt().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ua,this._sphericalDelta=new ua,this._scale=1,this._panOffset=new I,this._rotateStart=new oe,this._rotateEnd=new oe,this._rotateDelta=new oe,this._panStart=new oe,this._panEnd=new oe,this._panDelta=new oe,this._dollyStart=new oe,this._dollyEnd=new oe,this._dollyDelta=new oe,this._dollyDirection=new I,this._mouse=new oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ox.bind(this),this._onPointerDown=Fx.bind(this),this._onPointerUp=Bx.bind(this),this._onContextMenu=Xx.bind(this),this._onMouseWheel=Hx.bind(this),this._onKeyDown=Vx.bind(this),this._onTouchStart=Gx.bind(this),this._onTouchMove=Wx.bind(this),this._onMouseDown=zx.bind(this),this._onMouseMove=kx.bind(this),this._interceptControlDown=qx.bind(this),this._interceptControlUp=Yx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ht.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();const e=this.domElement.getRootNode();e.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),e.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Bh),this.update(),this.state=ht.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;It.copy(t).sub(this.target),It.applyQuaternion(this._quat),this._spherical.setFromVector3(It),this.autoRotate&&this.state===ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=Qt:i>Math.PI&&(i-=Qt),n<-Math.PI?n+=Qt:n>Math.PI&&(n-=Qt),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(It.setFromSpherical(this._spherical),It.applyQuaternion(this._quatInverse),t.copy(this.target).add(It),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=It.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=It.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Hr.origin.copy(this.object.position),Hr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hr.direction))<Ux?this.object.lookAt(this.target):(zh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hr.intersectPlane(zh,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>mo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>mo||this._lastTargetPosition.distanceToSquared(this.target)>mo?(this.dispatchEvent(Bh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Qt/60*this.autoRotateSpeed*e:Qt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){It.setFromMatrixColumn(t,0),It.multiplyScalar(-e),this._panOffset.add(It)}_panUp(e,t){this.screenSpacePanning===!0?It.setFromMatrixColumn(t,1):(It.setFromMatrixColumn(t,0),It.crossVectors(this.object.up,It)),It.multiplyScalar(e),this._panOffset.add(It)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const n=this.object.position;It.copy(n).sub(this.target);let r=It.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),n=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=n/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panStart.set(i,n)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,r=Math.sqrt(i*i+n*n);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),n=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,r=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new oe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Fx(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ox(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Bx(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wu),this.state=ht.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function zx(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ts.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ht.DOLLY;break;case ts.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ht.ROTATE}break;case ts.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ht.PAN}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(Zl)}function kx(s){switch(this.state){case ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Hx(s){this.enabled===!1||this.enableZoom===!1||this.state!==ht.NONE||(s.preventDefault(),this.dispatchEvent(Zl),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Wu))}function Vx(s){this.enabled!==!1&&this._handleKeyDown(s)}function Gx(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case jn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ht.TOUCH_ROTATE;break;case jn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ht.TOUCH_PAN;break;default:this.state=ht.NONE}break;case 2:switch(this.touches.TWO){case jn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ht.TOUCH_DOLLY_PAN;break;case jn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ht.TOUCH_DOLLY_ROTATE;break;default:this.state=ht.NONE}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(Zl)}function Wx(s){switch(this._trackPointer(s),this.state){case ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ht.NONE}}function Xx(s){this.enabled!==!1&&s.preventDefault()}function qx(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Yx(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Kx extends hs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Gi;e.deleteAttribute("uv");const t=new Ut({side:wt}),i=new Ut,n=new wa(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);const r=new Pe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new ds(e,i,6),o=new _t;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const l=new Pe(e,Kn(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new Pe(e,Kn(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const h=new Pe(e,Kn(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const u=new Pe(e,Kn(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const d=new Pe(e,Kn(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const f=new Pe(e,Kn(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Kn(s){return new up({color:0,emissive:16777215,emissiveIntensity:s})}const Ls=new I;function fi(s,e,t,i,n,r){const a=2*Math.PI*n/4,o=Math.max(r-2*n,0),l=Math.PI/4;Ls.copy(e),Ls[i]=0,Ls.normalize();const c=.5*a/(a+o),h=1-Ls.angleTo(s)/l;return Math.sign(Ls[t])===1?h*c:o/(a+o)+c+c*(1-h)}class fa extends Gi{constructor(e=1,t=1,i=1,n=2,r=.1){const a=n*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:n,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new I,c=new I,h=new I(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,x=new I,g=.5/a;for(let p=0,b=0;p<u.length;p+=3,b+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[b+0]=fi(x,c,"z","y",r,i),f[b+1]=1-fi(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[b+0]=1-fi(x,c,"z","y",r,i),f[b+1]=1-fi(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[b+0]=1-fi(x,c,"x","z",r,e),f[b+1]=fi(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),f[b+0]=1-fi(x,c,"x","z",r,e),f[b+1]=1-fi(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),f[b+0]=1-fi(x,c,"x","y",r,e),f[b+1]=1-fi(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[b+0]=fi(x,c,"x","y",r,e),f[b+1]=1-fi(x,c,"y","x",r,t);break}}static fromJSON(e){return new fa(e.width,e.height,e.depth,e.segments,e.radius)}}const kh=[[2.4,1.9],[1.64,1.37],[2.05,1.87],[2.7,2.4],[1.12,1.52],[2.16,1.9],[1.52,1.37],[1.7,1.57],[2.45,2.2],[1,1],[2.08,1.96],[1.65,1.5],[2.32,2.85],[1.73,1.47],[1,1],[1.68,1.5],[1.11,1.12],[1.78,1.66],[1.72,1.86],[1.92,2.1],[1.98,1.78]];function Zx(s,e,t={}){const[i,n]=kh[s]||kh[0],r=Math.max(.65,(t.productHeight||1.35)/4.7,t.productScale||1),a=Math.max(s===4||s===16?1.03:1.28,i*(1+.66*(e.scale-1)),r*1.55),o=Math.max(1.13,n*(1+.41*(e.height-1)),(t.productHeight||1.35)*.5+.13);return s===4||s===16?{xz:Math.max(.96,i*(1+.37*(e.scale-1))),y:o}:s===9||s===14?{xz:1,y:1}:{xz:a,y:o}}const _s=`
float eyeClearance(vec3 p){
  vec3 eye=vec3(cameraPosition.x,abs(cameraPosition.y+.012)-.012,cameraPosition.z);
  float nearEye=smoothstep(.85,2.75,length(p-eye));
  vec3 v=normalize(eye+vec3(.00001,.001,0.));
  float lead=dot(p,v);
  float span=max(.45,length(p));
  float cone=smoothstep(.14,.57,lead/span);
  float lifted=smoothstep(.12,.43,p.y);
  float roof=smoothstep(.23,.71,v.y)*smoothstep(2.,3.3,p.y)*smoothstep(-2.2,1.4,lead);
  float front=max(lifted,smoothstep(3.84,4.24,length(p.xz))*step(.025,p.y));
  return nearEye*(1.-max(cone*front,roof));
}
void protectLens(vec3 p){
  float w=eyeClearance(p);
  if(w<=0.)discard;
  if(w<1.){
    float threshold=fract(52.982*.999*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
    if(w<threshold)discard;
  }
}
`,$x=`
  varying vec3 world,local;
  void main(){
    local=position;
    world=mat3(modelMatrix)*position;
    vec4 projected=projectionMatrix*vec4(mat3(viewMatrix)*world,1.);
    gl_Position=projected.xyww;
  }
`;function jx(s){return!s||s===2||s===9?null:[6,7,10,11,14,15,18,19,20].includes(s)?"metal_plate_02":"concrete_floor_02"}const Oi=6.8;function Jx(s,e,t=1){const i=[[[-6.2,-4.5,3.2,1.2],[0,-7.8,3.8,2.7],[5.8,-6.5,2.8,.1],[-7.5,2.3,2.3,-1.8],[7.9,1.5,2,-2.4]],[[-5.9,-5.8,3.5,2.2],[.6,-9.3,4.3,.8],[6.4,-4.9,2.8,1.3],[-7.6,.8,2.7,-1.2],[7.5,3.2,2.2,-2.5]],[[-7,-3.7,2.5,-.6],[-3.5,-8.4,3.2,1.2],[3.9,-8.1,4.1,3.1],[7.1,-1.9,2.7,-1],[-7.6,3.8,1.8,-2.6]]];let n=e|0;const r=()=>(n=Math.imul(n^n>>>15,1|n)+1831565813|0,(n>>>0)/4294967296);return i[Math.round(s)%3].map(([a,o,l,c],h)=>{const u=l*t*(.95+r()*.1);a+=(r()-.5)*.6,o+=(r()-.5)*.6;const d=Oi/2+u/2+.55;return Math.abs(a)<d&&Math.abs(o)<d&&(Math.abs(a)>Math.abs(o)?a=Math.sign(a||1)*d:o=Math.sign(o||-1)*d),{x:a,z:o,side:u,y:c-u/2,color:["#333a45","#252d38","#414750","#242c38","#303744"][h]}})}function Qx(s){const e=new ut;e.name="Architectural cubes";const t=new Ut({color:"#272e38",roughness:s.floorRoughness,metalness:.35}),i=new Pe(new fa(Oi,Oi,Oi,2,.045),t);i.name="Product plinth",i.position.y=-Oi/2,i.castShadow=!0,i.receiveShadow=!0,e.add(i);for(const n of Jx(s.composition,s.seed,s.scale)){const r=new Pe(new fa(n.side,n.side,n.side,2,.035),new Ut({color:n.color,roughness:.31,metalness:.54}));r.position.set(n.x*1.52,n.y*1.42,n.z*1.52),r.scale.setScalar(1.42),r.material.onBeforeCompile=a=>{a.vertexShader=`varying vec3 pvWorld;
`+a.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 pvWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),a.fragmentShader=`varying vec3 pvWorld;
`+_s+a.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
 protectLens(pvWorld);`),a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 pFace=abs(normal * mat3(viewMatrix));
        float edge=(1.-smoothstep(.12,.95,pFace.y));
        float stripe=fract(pvWorld.y*3.1);
        float reeding=.5+.5*cos(72.*(pvWorld.x+pvWorld.z));
        outgoingLight*=mix(1.,.65+.35*reeding,edge);
        float seam=1.-smoothstep(.0,.017+fwidth(stripe),abs(stripe-.5));
        float accent=1.-smoothstep(.0,.012+fwidth(pvWorld.y),abs(fract(pvWorld.y*.5)-.676));
        outgoingLight+=edge*(.011*seam+accent*vec3(1.41,.63,.17)*(.64+.36*reeding));
        #include <opaque_fragment>`)},r.castShadow=!0,r.receiveShadow=!0,e.add(r)}for(const n of[-1,1]){const r=new Pe(new Gi(.013,.014,1.15),new Pt({color:"#ffc16b",toneMapped:!1}));r.position.set(n*(Oi/2-.008),-.15,Oi/2-.8),e.add(r)}return{group:e,baseMaterial:t}}class Aa extends Pe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const i=this,n=t.color!==void 0?new re(t.color):new re(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||Aa.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new ii,u=new I,d=new I,f=new I,m=new Ue,x=new I(0,0,-1),g=new tt,p=new I,b=new I,A=new tt,v=new Ue,M=new kt(r,a,{samples:c,type:Lt}),y=new Je({name:l.name!==void 0?l.name:"unspecified",uniforms:tn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});y.uniforms.tDiffuse.value=M.texture,y.uniforms.color.value=n,y.uniforms.textureMatrix.value=v,this.material=y,this.onBeforeRender=function(w,_,T){const R=this.getReflectionCamera(T);if(d.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(T.matrixWorld),m.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),m.extractRotation(T.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(f),b.subVectors(d,x),b.reflect(u).negate(),b.add(d),R.position.copy(p),R.up.set(0,1,0),R.up.applyMatrix4(m),R.up.reflect(u),R.lookAt(b),R.far=T.far,R.updateMatrixWorld(),R.projectionMatrix.copy(T.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(R.projectionMatrix),v.multiply(R.matrixWorldInverse),v.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(R.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const D=R.projectionMatrix;R.isOrthographicCamera?(A.x=(Math.sign(g.x)+D.elements[8])/D.elements[0],A.y=(Math.sign(g.y)+D.elements[9])/D.elements[5],A.z=-T.far,A.w=1):(A.x=(Math.sign(g.x)+D.elements[8])/D.elements[0],A.y=(Math.sign(g.y)+D.elements[9])/D.elements[5],A.z=-1,A.w=(1+D.elements[10])/D.elements[14]),g.multiplyScalar(2/g.dot(A)),D.elements[2]=g.x,D.elements[6]=g.y,R.isOrthographicCamera?(D.elements[10]=g.z-o,D.elements[14]=g.w-1):(D.elements[10]=g.z+1-o,D.elements[14]=g.w),i.visible=!1;const U=w.getRenderTarget(),C=w.xr.enabled,N=w.shadowMap.autoUpdate;w.xr.enabled=!1,w.shadowMap.autoUpdate=!1,w.setRenderTarget(M),w.state.buffers.depth.setMask(!0),w.autoClear===!1&&w.clear(),w.render(_,R),w.xr.enabled=C,w.shadowMap.autoUpdate=N,w.setRenderTarget(U);const z=T.viewport;z!==void 0&&w.state.viewport(z),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),i.material.dispose()},this.getReflectionCamera=function(w){let _=this._reflectionCameras.get(w);return _===void 0&&(_=w.clone(),this._reflectionCameras.set(w,_)),_}}}Aa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const Qr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Cn{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ey=new gs(-1,1,1,-1,0,1);class ty extends Qe{constructor(){super(),this.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ke([0,2,0,0,2,0],2))}}const iy=new ty;class or{constructor(e){this._mesh=new Pe(iy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ey)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Xu extends Cn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Je?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=tn.clone(e.uniforms),this.material=new Je({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new or(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Hh extends Cn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const n=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}}class ny extends Cn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class sy{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new oe);this._width=i.width,this._height=i.height,t=new kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Lt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xu(Qr),this.copyPass.material.blending=vi,this.timer=new Op}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let n=0,r=this.passes.length;n<r;n++){const a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Hh!==void 0&&(a instanceof Hh?i=!0:a instanceof ny&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ry extends Cn{constructor(e,t,i=null,n=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new re}render(e,t,i){const n=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=n}}const Vr={defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		varying vec2 vUv;

		uniform sampler2D tColor;
		uniform sampler2D tDepth;

		uniform float maxblur; // max blur amount
		uniform float aperture; // aperture - bigger values for shallower depth of field

		uniform float nearClip;
		uniform float farClip;

		uniform float focus;
		uniform float aspect;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, nearClip, farClip );
			#else
			return orthographicDepthToViewZ( depth, nearClip, farClip );
			#endif
		}


		void main() {

			vec2 aspectcorrect = vec2( 1.0, aspect );

			float viewZ = getViewZ( getDepth( vUv ) );

			float factor = ( focus + viewZ ); // viewZ is <= 0, so this is a difference equation

			vec2 dofblur = vec2 ( clamp( factor * aperture, -maxblur, maxblur ) );

			vec2 dofblur9 = dofblur * 0.9;
			vec2 dofblur7 = dofblur * 0.7;
			vec2 dofblur4 = dofblur * 0.4;

			vec4 col = vec4( 0.0 );

			col += texture2D( tColor, vUv.xy );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur9 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur7 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur4 );

			gl_FragColor = col / 41.0;
			gl_FragColor.a = 1.0;

		}`};class ay extends Cn{constructor(e,t,i){super(),this.scene=e,this.camera=t;const n=i.focus!==void 0?i.focus:1,r=i.aperture!==void 0?i.aperture:.025,a=i.maxblur!==void 0?i.maxblur:1;this._renderTargetDepth=new kt(1,1,{minFilter:bt,magFilter:bt,type:Lt}),this._renderTargetDepth.texture.name="BokehPass.depth",this._materialDepth=new Wl,this._materialDepth.depthPacking=ef,this._materialDepth.blending=vi;const o=tn.clone(Vr.uniforms);o.tDepth.value=this._renderTargetDepth.texture,o.focus.value=n,o.aspect.value=t.aspect,o.aperture.value=r,o.maxblur.value=a,o.nearClip.value=t.near,o.farClip.value=t.far,this.materialBokeh=new Je({defines:Object.assign({},Vr.defines),uniforms:o,vertexShader:Vr.vertexShader,fragmentShader:Vr.fragmentShader}),this.uniforms=o,this._fsQuad=new or(this.materialBokeh),this._oldClearColor=new re}render(e,t,i){this.scene.overrideMaterial=this._materialDepth,e.getClearColor(this._oldClearColor);const n=e.getClearAlpha(),r=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this._renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=i.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),e.clear(),this._fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(n),e.autoClear=r}setSize(e,t){this.materialBokeh.uniforms.aspect.value=e/t,this._renderTargetDepth.setSize(e,t)}dispose(){this._renderTargetDepth.dispose(),this._materialDepth.dispose(),this.materialBokeh.dispose(),this._fsQuad.dispose()}}const oy={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new re(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class cs extends Cn{constructor(e,t=1,i,n){super(),this.strength=t,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new oe(e.x,e.y):new oe(256,256),this.clearColor=new re(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new kt(r,a,{type:Lt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new kt(r,a,{type:Lt,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new kt(r,a,{type:Lt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=oy;this.highPassUniforms=tn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Je({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new oe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=tn.clone(Qr.uniforms),this.blendMaterial=new Je({uniforms:this.copyUniforms,vertexShader:Qr.vertexShader,fragmentShader:Qr.fragmentShader,premultipliedAlpha:!0,blending:bn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new re,this._oldClearAlpha=1,this._basic=new Pt,this._fsQuad=new or(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new oe(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=cs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=cs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const n=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;n.push((a*o+(a+1)*l)/c),r.push(c)}return new Je({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new oe(.5,.5)},direction:{value:new oe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Je({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}cs.BlurDirectionX=new oe(1,0);cs.BlurDirectionY=new oe(0,1);const Gr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class ly extends Cn{constructor(){super(),this.isOutputPass=!0,this.uniforms=tn.clone(Gr.uniforms),this.material=new Au({name:Gr.name,uniforms:this.uniforms,vertexShader:Gr.vertexShader,fragmentShader:Gr.fragmentShader}),this._fsQuad=new or(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ze.getTransfer(this._outputColorSpace)===rt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===yl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ml?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Sl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ks?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ga?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===va?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===bl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function cy(s){const e=s.uniforms.pvPitch={value:new oe};return s.uniforms.pvSmooth={value:0},s.setSize=(t,i)=>e.value.set(1/t,1/i),s.material.fragmentShader=s.material.fragmentShader.replace("varying vec2 vUv;",`
    varying vec2 vUv;
    uniform vec2 pvPitch;
    uniform float pvSmooth;
    float pvPeak(vec3 c){return max(max(c.x,c.y),c.z);}
    vec3 pvBound(vec3 c){return c/(1.+pvPeak(c));}
    float pvLight(vec3 c){return sqrt(max(0.,dot(c,vec3(.23,.64,.13))));}
    vec3 pvResolve(vec3 source){
      vec3 c=pvBound(source);
      vec2 dx=vec2(pvPitch.x,0.),dy=vec2(0.,pvPitch.y);
      vec3 w=pvBound(texture2D(tDiffuse,vUv-dx).rgb);
      vec3 e=pvBound(texture2D(tDiffuse,vUv+dx).rgb);
      vec3 n=pvBound(texture2D(tDiffuse,vUv+dy).rgb);
      vec3 s=pvBound(texture2D(tDiffuse,vUv-dy).rgb);
      vec4 l=vec4(pvLight(w),pvLight(e),pvLight(n),pvLight(s));
      float m=pvLight(c);
      float hi=max(m,max(max(l.r,l.g),max(l.b,l.a)));
      float lo=min(m,min(min(l.r,l.g),min(l.b,l.a)));
      float strength=smoothstep(.072,.245,hi-lo)*pvSmooth;
      if(strength<.001)return source;
      vec2 tangent=vec2(l.z-l.w,l.x-l.y);
      tangent*=.88*pvPitch/max(.1,max(abs(tangent.x),abs(tangent.y)));
      vec3 along=.5*(pvBound(texture2D(tDiffuse,vUv-tangent).rgb)+pvBound(texture2D(tDiffuse,vUv+tangent).rgb));
      vec3 avg=.25*(n+s+w+e);
      float isolated=smoothstep(.1,.45,abs(m-.25*dot(l,vec4(1.))));
      vec3 blend=mix(c,along,.59*strength);
      blend=mix(blend,avg,(.11+.28*isolated)*strength);
      return blend/max(.0001,1.-pvPeak(blend));
    }`).replace("gl_FragColor = texture2D( tDiffuse, vUv );",`
      gl_FragColor = texture2D( tDiffuse, vUv );
      if(pvSmooth>.0)gl_FragColor.rgb=pvResolve(gl_FragColor.rgb);`),s}const hy={uniforms:{gate:{value:new tt(1,1,0,0)},tDiffuse:{value:null},contrast:{value:1},saturation:{value:1},vignette:{value:0},warmth:{value:0}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`uniform sampler2D tDiffuse; uniform vec4 gate; uniform float contrast,saturation,vignette,warmth; varying vec2 vUv;
    void main(){
      vec4 source=texture2D(tDiffuse,vUv);
      float luminance=dot(source.rgb,vec3(.2126,.7152,.0722));
      vec3 color=mix(vec3(luminance),source.rgb,saturation);
      // Preserve blacks when raising contrast. Split the grade at middle grey.
      color=max(color,vec3(0.));
      color*=pow(clamp((color+.025)/.205,vec3(.11),vec3(2.)),vec3(contrast-1.));
      float zone=smoothstep(.04,.44,luminance);
      color*=1.+warmth*(.68*zone-.21)*vec3(1.,.165,-1.);
      float edge=smoothstep(.22,.72,distance(vUv*gate.xy+gate.zw,vec2(.5)));
      color*=1.0-vignette*edge;
      gl_FragColor=vec4(max(color,vec3(0.0)),source.a);
    }`},Vh={name:"HorizontalBlurShader",uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float h;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

			gl_FragColor = sum;

		}`},Gh={name:"VerticalBlurShader",uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float v;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

			gl_FragColor = sum;

		}`},Wh=30,ea=s=>s==="void"?null:s==="ring"?-.01:s==="cubes"?0:-.012;function uy(s,e){const t=ea(s.scene.preset),i=t==null||!e?1/0:e.min.y-t,n=Oi/2,r=s.scene.preset!=="cubes"||e&&e.max.x>-n&&e.min.x<n&&e.max.z>-n&&e.min.z<n;return{ground:t,visible:t!=null&&!!e&&r&&i<.18&&i>-.08&&!s.render.alpha&&s.inspection.view==="pbr"&&!s.section.enabled&&!eu(s.effects),opacity:.82*Math.max(0,1-Math.max(0,i-.04)/.14)}}class dy{constructor(e,t=!1){this.scene=e,this.coarse=t,this.meshes=[],this.depthMaterials=new Map,this.bounds=new qt,this.camera=new gs(-3,3,3,-3,.01,1),this.camera.layers.set(Wh),this.camera.up.set(0,0,1),this.target=new kt(t?256:512,t?256:512,{minFilter:ot,magFilter:ot,generateMipmaps:!1}),this.blurTarget=this.target.clone(),this.blurTarget.depthBuffer=!1,this.horizontal=new Je({...Vh,uniforms:tn.clone(Vh.uniforms),depthTest:!1,depthWrite:!1}),this.vertical=new Je({...Gh,uniforms:tn.clone(Gh.uniforms),depthTest:!1,depthWrite:!1}),this.quad=new or(this.horizontal),this.plane=new Pe(new Tt(1,1),new Pt({map:this.target.texture,color:0,transparent:!0,opacity:.82,depthWrite:!1,toneMapped:!1,fog:!1})),this.plane.name="Contact shadow",this.plane.renderOrder=2,this.plane.rotation.x=-Math.PI/2,this.plane.visible=!1,this.plinthPlanes=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1)].map(i=>new ii(i,Oi/2-.02)),this.target.texture.repeat.y=-1,this.target.texture.offset.y=1,this.scene.add(this.plane),this.dirty=!0,this.lastRender=-1/0}setModel(e,t){this.depthMaterials.forEach(i=>i.dispose()),this.depthMaterials.clear(),this.model=e,this.meshes=t,t.forEach(i=>i.layers.enable(Wh)),this.dirty=!0}invalidate(){this.dirty=!0}depthMaterial(e){let t=this.depthMaterials.get(e);t||(t=new Wl({depthPacking:pu,side:ft,blending:vi}),t.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );","gl_FragColor = vec4( vec3( 0.0 ), pow( 1.0 - fragCoordZ, 2.0 ) * diffuseColor.a );")},t.customProgramCacheKey=()=>"pv-contact-height-v1",this.depthMaterials.set(e,t));const i=e.alphaTest>0||e.transparent,n=i?e.map:null,r=i?e.alphaMap:null,a=e.alphaTest||(e.transparent?.025:0);return(t.map!==n||t.alphaMap!==r||!!t.alphaTest!=!!a)&&(t.needsUpdate=!0),t.map=n,t.alphaMap=r,t.alphaTest=a,t.opacity=(e.transparent?e.opacity:1)*(1-(e.transmission||0)),t}update(e,t,i,n=!1,r=!1){if(!this.model||n&&!this.dirty&&!r&&i-this.lastRender<(this.coarse?80:50)||(n&&(this.dirty=!0),!this.dirty&&!r))return;this.model.updateWorldMatrix(!0,!0),this.bounds.setFromObject(this.model),Number.isFinite(this.supportY)&&(this.bounds.min.y=this.supportY);const a=uy(t,this.bounds);if(this.plane.visible=a.visible,this.plane.material.opacity=a.opacity,this.plane.material.clippingPlanes=t.scene.preset==="cubes"?this.plinthPlanes:null,!a.visible){this.dirty=!1;return}const o=this.bounds.getSize(new I),l=this.bounds.getCenter(new I),c=Math.max(.15,o.x)+.5,h=Math.max(.15,o.z)+.5;this.camera.left=-c/2,this.camera.right=c/2,this.camera.top=h/2,this.camera.bottom=-h/2,this.camera.far=Math.max(.35,Math.min(1.25,o.y*.6))+.04,this.camera.position.set(l.x,a.ground-.04,l.z),this.camera.lookAt(l.x,a.ground+1,l.z),this.camera.updateProjectionMatrix(),this.plane.position.set(l.x,a.ground+9e-4,l.z),this.plane.scale.set(c,h,1);const u=e.getRenderTarget(),d=e.getClearColor(new re),f=e.getClearAlpha(),m=this.scene.background,x=e.shadowMap.enabled,g=e.autoClear,p=this.meshes.map(b=>b.material);try{this.scene.background=null,e.shadowMap.enabled=!1,e.autoClear=!0,e.setClearColor(0,0),this.meshes.forEach(b=>{const A=b.userData.pvBaseMaterials||b.material;b.material=Array.isArray(A)?A.map(v=>this.depthMaterial(v)):this.depthMaterial(A)}),e.setRenderTarget(this.target),e.clear(),e.render(this.scene,this.camera),this.horizontal.uniforms.tDiffuse.value=this.target.texture,this.horizontal.uniforms.h.value=.01/c,this.quad.material=this.horizontal,e.setRenderTarget(this.blurTarget),this.quad.render(e),this.vertical.uniforms.tDiffuse.value=this.blurTarget.texture,this.vertical.uniforms.v.value=.01/h,this.quad.material=this.vertical,e.setRenderTarget(this.target),this.quad.render(e),this.dirty=!1,this.lastRender=i}finally{this.meshes.forEach((b,A)=>{b.material=p[A]}),this.scene.background=m,e.shadowMap.enabled=x,e.autoClear=g,e.setClearColor(d,f),e.setRenderTarget(u)}}dispose(){this.scene.remove(this.plane),this.plane.geometry.dispose(),this.plane.material.dispose(),this.depthMaterials.forEach(e=>e.dispose()),this.depthMaterials.clear(),this.target.dispose(),this.blurTarget.dispose(),this.horizontal.dispose(),this.vertical.dispose(),this.quad.dispose()}}function Xh(s,e){const t=yo(e);s.position.set(t.x,t.y,t.z),s.rotation.set(Ti.degToRad(t.rx),Ti.degToRad(t.ry),Ti.degToRad(t.rz)),s.scale.setScalar(t.scale),s.updateWorldMatrix(!0,!0)}function fl(s){return s.updateWorldMatrix(!0,!0),new qt().setFromObject(s)}function fy(s,e,t,i=0){const n=yo(s);if(!e||e.isEmpty())return n;if(t==="center"){const r=e.getCenter(new I);n.x-=r.x,n.z-=r.z}return t==="ground"&&(n.y+=i-e.min.y),yo(n)}function Zn(s,e,t){const i=t-qu(e);if(!Number.isFinite(i)||Math.abs(i)<1e-8)return;const n=s.parent?s.parent.matrixWorld.clone().invert():new Ue,r=new I().applyMatrix4(n);s.position.add(new I(0,i,0).applyMatrix4(n).sub(r)),s.updateWorldMatrix(!0,!0)}function qu(s){s.updateWorldMatrix(!0,!0);let e=1/0;const t=new Ue,i=new Ue,n=new I;return s.traverseVisible(r=>{var f,m,x;if(!r.isMesh||((f=r.material)==null?void 0:f.visible)===!1)return;const a=r.geometry,o=(m=a==null?void 0:a.attributes)==null?void 0:m.position;if(!o)return;const{index:l,drawRange:c}=a,h=c.start,u=Math.min(h+c.count,l?l.count:o.count),d=r.isSkinnedMesh||((x=r.morphTargetInfluences)==null?void 0:x.some(g=>g!==0));r.isSkinnedMesh&&r.skeleton.update();for(let g=0;g<(r.isInstancedMesh?r.count:1);g++){r.isInstancedMesh&&(r.getMatrixAt(g,t),i.multiplyMatrices(r.matrixWorld,t));const p=(r.isInstancedMesh?i:r.matrixWorld).elements,b=p[1],A=p[5],v=p[9],M=p[13];if(!d&&!o.normalized&&!o.isInterleavedBufferAttribute&&o.itemSize===3){const y=o.array,w=l==null?void 0:l.array;for(let _=h;_<u;_++){const T=3*(w?w[_]:_),R=b*y[T]+A*y[T+1]+v*y[T+2]+M;R<e&&(e=R)}}else for(let y=h;y<u;y++)r.getVertexPosition(l?l.getX(y):y,n),e=Math.min(e,n.x*b+n.y*A+n.z*v+M)}}),Number.isFinite(e)?e:fl(s).min.y}function Yu(s,e){let t;return s.isSkinnedMesh?(t=new Su(s.geometry,e),t.bindMode=s.bindMode,t.bind(s.skeleton,s.bindMatrix)):s.isInstancedMesh?(t=new ds(s.geometry,e,s.count),t.instanceMatrix=s.instanceMatrix,t.morphTexture=s.morphTexture):t=new Pe(s.geometry,e),s.morphTargetInfluences&&(t.morphTargetInfluences=s.morphTargetInfluences),t.raycast=()=>{},t.renderOrder=1,t}function py(s,e){if(!s.enabled)return[];const t=[];for(const i of["x","y","z"]){const n=s[i];if(!n.enabled)continue;const r=e.max[i]-e.min[i],a=e.min[i]+r*n.position,o=new I;if(o[i]=1,s.mode==="slab"){const l=r*s.thickness/2;t.push(new ii(o.clone(),-(a-l)),new ii(o.clone().negate(),a+l))}else{const l=n.flip?1:-1;t.push(new ii(o.multiplyScalar(l),-l*a))}}return t}function my(s,e,t=()=>!0){return s.find(i=>e.every(n=>n.distanceToPoint(i.point)>=-1e-5)&&t(i))}class gy{constructor(){this.reset(),this.scale=1,this.lastChange=-1/0}reset(){this.frames=[],this.last=null,this.lastReport=0}sample(e,t,i){const n=this.last==null?0:e-this.last;if(this.last=e,n>0&&n<1e3&&this.frames.push(n),this.frames.length>120&&this.frames.shift(),e-this.lastReport<1200||this.frames.length<20)return null;this.lastReport=e;const r=[...this.frames].sort((c,h)=>c-h),a=r[Math.floor(r.length/2)],o=r[Math.floor((r.length-1)*.95)],l=this.scale;return i&&e-this.lastChange>3e3&&a>1e3/t*1.3?this.scale=Math.max(.6,this.scale-.1):i&&e-this.lastChange>8e3&&a<1e3/t*1.1&&(this.scale=Math.min(1,this.scale+.05)),l!==this.scale&&(this.lastChange=e,this.frames=[]),{fps:Math.round(1e3/a),frameMs:o,scale:this.scale,changed:l!==this.scale}}}const go=new WeakMap;function vy(s){var t;if(!s||typeof s!="object")return null;if(go.has(s))return go.get(s);let e=null;try{const i=s.width,n=s.height;if(((t=s.data)==null?void 0:t.length)===i*n*4)e={width:i,height:n,data:s.data};else if(i&&n){const r=typeof OffscreenCanvas<"u"?new OffscreenCanvas(i,n):document.createElement("canvas");r.width=i,r.height=n;const a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(s,0,0);const o=a.getImageData(0,0,i,n).data,l=new Uint8Array(i*n);for(let c=0;c<l.length;c++)l[c]=o[c*4+3];e={width:i,height:n,alpha:l}}}catch{}return go.set(s,e),e}function Ku(s){const e=s.object.userData.pvBaseMaterials||s.object.material,t=Array.isArray(e)?e[s.face.materialIndex]:e;if(!t)return!1;const i=t.opacity??1;if(t.transparent&&i<.01)return!1;const n=t.map;if(!n||!t.transparent&&!t.alphaTest)return!0;const r=s.object.geometry.getAttribute(n.channel?`uv${n.channel}`:"uv");if(!r||!s.barycoord)return!0;const a=mi.getInterpolatedAttribute(r,s.face.a,s.face.b,s.face.c,s.barycoord,new oe);n.matrixAutoUpdate&&n.updateMatrix(),n.transformUv(a);const o=vy(n.image);if(!o)return!0;const l=Math.min(o.width-1,Math.max(0,Math.floor(a.x*o.width))),h=Math.min(o.height-1,Math.max(0,Math.floor(a.y*o.height)))*o.width+l;return(o.alpha?o.alpha[h]:o.data[h*4+3])/255*i>=Math.max(t.alphaTest||0,.01)}const _y=new Set([2,4,9,10,11,12,13,14,15,17,26,29]);function xy(s,e,t){!t||!_y.has(e)||s.opacity<.999||(s.transparent=!1,s.alphaTest=.08,s.depthWrite=!0)}function yy(s,e,t=0){const i=s.opacity??e.opacity??1,n=s.alphaMode||(i<1?"blend":e.alphaMode||"opaque"),r=s.sideMode||(s.doubleSide??e.doubleSide?"double":"front"),a=r==="source"?e.doubleSide?ft:Ri:r==="double"?ft:r==="back"?wt:Ri;return{opacity:i,side:a,transparent:n==="blend",depthWrite:n!=="blend",alphaTest:n==="mask"?s.alphaCutoff??e.alphaCutoff??.5:0,alphaToCoverage:n==="mask"&&t>0}}function qh(s,e,t,i){const n=yy(e,t,i);for(const r of["side","transparent","alphaTest","alphaToCoverage"])s[r]!==n[r]&&(s.needsUpdate=!0);Object.assign(s,n)}const pl=s=>[0,1,2,3].filter(e=>s.getAttribute(e?`uv${e}`:"uv")),My=(s,e)=>s.filter(t=>pl(e).includes(t));function vo(s,e){if(s.preset==="still")return{angle:0,dolly:1,ended:!1};if(Number.isFinite(s.duration)&&s.duration>0){const o=Math.max(0,e)/s.duration,l=s.loop?o%1:Math.min(1,o),c=l*Math.PI*2,h=s.amplitude*Math.PI/180;if(s.preset==="idle")return{angle:Math.sin(c)*Math.min(15,s.amplitude)*Math.PI/360*s.direction,dolly:1-(1-Math.cos(c))*.5*s.travel*.08*s.direction,ended:!s.loop&&o>=1};const u=s.loop?s.easing==="linear"?1-Math.abs(2*l-1):(1-Math.cos(c))*.5:s.easing==="linear"?l:(1-Math.cos(Math.PI*l))*.5;return{angle:s.loop&&s.amplitude===360?o*Math.PI*2*s.direction:u*h*s.direction,dolly:1-u*s.travel*s.direction,ended:!s.loop&&o>=1}}if(s.preset==="idle"){const l=(s.loop?e/12:Math.min(1,e/12))*Math.PI*2;return{angle:Math.sin(l)*Math.min(15,s.amplitude)*Math.PI/360*s.direction,dolly:1-(1-Math.cos(l))*.5*s.travel*.08*s.direction,ended:!s.loop&&e>=12}}const t=s.amplitude*Math.PI/180,i=(s.preset==="orbit"?12:20)*Math.PI/180,n=s.preset==="dolly"?e/6:e*i/t,r=s.loop?(1-Math.cos(Math.PI*n))/2:Math.min(1,n);return{angle:s.loop&&s.amplitude===360?e*i*s.direction:r*t*s.direction,dolly:1-r*s.travel*s.direction,ended:!s.loop&&n>=1}}function Sy({render:s,request:e=i=>requestAnimationFrame(i),cancel:t=i=>cancelAnimationFrame(i)}){let i=null,n=!1,r=!1;const a=()=>{!r&&!n&&i===null&&(i=e(o))},o=l=>{i=null,!r&&!n&&s(l)&&a()};return{invalidate:a,setPaused(l){n=l,n&&i!==null&&(t(i),i=null),n||a()},dispose(){r=!0,i!==null&&t(i),i=null}}}function by(s,e,t=1,i="auto"){const n=Math.max(1,s)*Math.max(1,e),r=i==="high"?4e6:i==="fluid"?1e6:2e6,a=i==="high"?2:i==="fluid"?1:s<700?1.3:1.5;return Math.min(Math.max(.1,t||1),a,Math.sqrt(r/n))}const Zu=.82;function wy(s,e){const t=Math.min(s*.25,Math.max(0,(e==null?void 0:e.top)||0)),i=Math.min(s*.55,Math.max(0,(e==null?void 0:e.bottom)||0));return{offsetY:(i-t)/2,heightFraction:Math.min(1,(s-t-i)/Math.max(1,s*Zu))}}function Ty(s,e,t,i,n,r=1,a=1){const o=new I().crossVectors(new I(0,1,0),t).normalize(),l=new I().crossVectors(t,o).normalize(),c=Math.tan(i/2)*n*Math.max(.1,r)*.84,h=Math.tan(i/2)*Math.max(.1,a)*Zu;let u=.2;for(const d of[s.min.x,s.max.x])for(const f of[s.min.y,s.max.y])for(const m of[s.min.z,s.max.z]){const x=new I(d,f,m).sub(e),g=x.dot(t);u=Math.max(u,Math.abs(x.dot(o))/c+g,Math.abs(x.dot(l))/h+g,g+.2)}return u}function Ey(s){const e=new ut;e.name="Ring · recessed light platform";const t=new Ut({color:s.groundColor,metalness:.25,roughness:s.floorRoughness,envMapIntensity:.35}),i=new Ut({color:"#0e131a",metalness:.7,roughness:.25}),n=new Pt({color:s.ringColor,toneMapped:!1}),r=new Pe(new zi(3.55,3.59,.12,96),t);r.position.y=-.07,r.receiveShadow=!0,e.add(r);const a=new Pe(new An(3.39,.043,8,128),i);a.rotation.x=-Math.PI/2,a.position.y=-.017,e.add(a);for(const o of[.13,Math.PI+.13]){const l=new Pe(new An(3.39,.027,6,96,Math.PI-.26),n);l.rotation.set(-Math.PI/2,0,o),l.position.y=.019,e.add(l)}return{group:e,floorVisible:!0,reflectionSpan:7.1,reflectionRadius:3.34,usesCachedReflection:!0,receiver:e,update(o){return t.color.set(o.groundColor),t.roughness=o.floorRoughness,n.color.set(o.ringColor).multiplyScalar(3.2),!1}}}function Ay(s,e=!1){const t=new ut;t.name="Rain · open atmosphere";const i=e?180:360,n=new Float32Array(i*6),r=new Float32Array(i*2);let a=73;const o=()=>(a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296);for(let m=0;m<i;m++){const x=[o(),o(),o()];n.set(x,m*6),n.set(x,m*6+3),r[m*2+1]=1}const l=new Qe;l.setAttribute("position",new mt(n,3)),l.setAttribute("dropTip",new mt(r,1));const c={flow:{value:0},amount:{value:s.weather},height:{value:s.height},spread:{value:s.spread},seed:{value:0},tint:{value:new re(s.ringColor)}},h=new Je({transparent:!0,depthWrite:!1,uniforms:c,vertexShader:`
      uniform float flow, height, spread, seed;
      attribute float dropTip;
      varying float rainFade;
      void main(){
        vec3 r=fract(position+vec3(seed,seed*.713,seed*.419));
        vec3 p=vec3((r.x-.5)*24.0*spread,mod(r.y*10.0*height-flow*4.0,10.0*height),(r.z-.5)*30.0*spread);
        if(abs(p.x)<3.4&&abs(p.z)<3.7)p.x=(p.x<0.0?-1.0:1.0)*3.8;
        // Both endpoints wrap together: no long streak across the whole volume.
        rainFade=smoothstep(1.,3.,length(p-cameraPosition))*smoothstep(0.0,.35,p.y)*(1.0-smoothstep(9.0*height,10.0*height,p.y));
        p+=dropTip*vec3(-.025,.18+r.x*.2,0.0);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);
      }`,fragmentShader:`
      uniform float amount;uniform vec3 tint;varying float rainFade;
      void main(){
        gl_FragColor=vec4(tint,amount*.61*rainFade);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),u=new Ma(l,h);u.name="Rain streaks",u.frustumCulled=!1,t.add(u);const d=ma(),f={group:t,atmosphere:u,update(m,x=0,g={}){var b;c.flow.value=d.update(x,m.speed,g),c.amount.value=m.weather,c.height.value=m.height,c.spread.value=m.spread,c.seed.value=m.seed%1e5*.61803398875,c.tint.value.set(m.ringColor);const p=Math.round(i*Math.max(0,Math.min(1,m.density))*(g.quality==="fluid"?.5:1));return l.setDrawRange(0,p*2),u.visible=p>0&&m.weather>.001&&((b=g.inspection)==null?void 0:b.view)!=="normals",u.visible&&m.speed>0&&!g.reducedMotion},get phase(){return d.phase},restorePhase(m,x){d.restore(m,x)}};return f.update(s),f}function Ry(s,e=!1){const t=new ut;t.name="Velocity Lines · clear product corridor";const i=Math.round((e?48:84)*(.45+s.density*.55)),n=[],r=[],a=[];let o=s.seed|0;const l=()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296);for(let d=0;d<i;d++){const f=(d%2?1:-1)*(4.1+l()*5*s.spread),m=.15+l()*3.4*s.height,x=l()*53,g=l(),p=2+l()*6;n.push(f,m,x,f,m,x),r.push(g,g),a.push(0,p)}const c=new Qe;c.setAttribute("position",new Ke(n,3)),c.setAttribute("phase",new Ke(r,1)),c.setAttribute("tail",new Ke(a,1));const h=new Je({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:{value:0},tint:{value:new re(s.ringColor)}},vertexShader:"attribute float phase;attribute float tail;uniform float time;varying float fade;void main(){vec3 p=position;float head=step(.1,tail);float travel=mod(p.z+time*(7.+phase*4.),54.);p.z=travel-32.+tail;fade=smoothstep(0.,6.,travel)*(1.-smoothstep(47.,54.,travel))*(.18+head*.74)*smoothstep(.75,2.,length(p-cameraPosition));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"uniform vec3 tint;varying float fade;void main(){gl_FragColor=vec4(mix(tint,vec3(1.),.14),fade);}"}),u=new Ma(c,h);return u.frustumCulled=!1,t.add(u),{group:t,update(d,f){return h.uniforms.time.value=f*d.speed,h.uniforms.tint.value.set(d.ringColor),d.speed>0}}}const Cy=`
  varying vec3 pvConcreteWorld;
  vec2 pvConcreteWarp;
  float pvConcreteBlend, pvConcreteMacro;
  float pvConcreteHash(vec2 p){
    vec3 q=fract(vec3(p.xyx)*.1031);
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float pvConcreteNoise(vec2 p){
    vec2 cell=floor(p),f=fract(p);
    vec2 u=f*f*f*(f*(f*6.0-15.0)+10.0);
    return mix(mix(pvConcreteHash(cell),pvConcreteHash(cell+vec2(1,0)),u.x),
      mix(pvConcreteHash(cell+vec2(0,1)),pvConcreteHash(cell+vec2(1,1)),u.x),u.y);
  }
  vec4 pvConcreteSample(sampler2D tex,vec2 uv){
    vec4 a=texture2D(tex,uv+pvConcreteWarp);
    vec4 b=texture2D(tex,uv*1.317+vec2(.371,.619)-pvConcreteWarp*.45);
    return mix(a,b,pvConcreteBlend);
  }
`,Py=`
  vec2 pvGround=pvConcreteWorld.xz;
  pvConcreteWarp=(vec2(pvConcreteNoise(pvGround*.23+vec2(17.3,4.1)),
    pvConcreteNoise(pvGround*.19+vec2(-8.7,23.6)))-.5)*.65;
  pvConcreteBlend=.175+.65*pvConcreteNoise(pvGround*.43+vec2(3.2,-13.1));
  pvConcreteMacro=.65*pvConcreteNoise(pvGround*.075)+.35*pvConcreteNoise(pvGround*.31+vec2(7.1,31.9));
`,Wr=s=>s.replace(/texture2D\(\s*(map|normalMap|roughnessMap)\s*,\s*(vMapUv|vNormalMapUv|vRoughnessMapUv)\s*\)/g,"pvConcreteSample($1, $2)");function $l(s){const e=s.onBeforeCompile,t=s.customProgramCacheKey();return s.onBeforeCompile=i=>{e.call(s,i),i.vertexShader=`varying vec3 pvConcreteWorld;
`+i.vertexShader,i.vertexShader=i.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
pvConcreteWorld=(modelMatrix*vec4(transformed,1.0)).xyz;`),i.fragmentShader=Cy+i.fragmentShader,i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",Py+Wr(We.map_fragment)+`
diffuseColor.rgb*=mix(.92,1.08,pvConcreteMacro);`),i.fragmentShader=i.fragmentShader.replace("#include <roughnessmap_fragment>",Wr(We.roughnessmap_fragment)+`
roughnessFactor=clamp(roughnessFactor*mix(.92,1.08,pvConcreteMacro),.05,1.0);`),i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",Wr(We.normal_fragment_maps)),i.fragmentShader=Wr(i.fragmentShader)},s.customProgramCacheKey=()=>t+":world-concrete-noise-v1",s}const _o=new Map,Yh=s=>s*s*(3-2*s),$u=(s,e)=>{let t=Math.imul(s+127,374761393)^Math.imul(e+911,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295};function Us(s,e,t){const i=Math.floor(s),n=Math.floor(e),r=Yh(s-i),a=Yh(e-n),o=(h,u)=>$u((h+t)%t,(u+t)%t),l=o(i,n)*(1-r)+o(i+1,n)*r,c=o(i,n+1)*(1-r)+o(i+1,n+1)*r;return l*(1-a)+c*a}function Iy(s=1024){if(_o.has(s))return _o.get(s);const e=new Float32Array(s*s),t=new Float32Array(s*s),i=new Uint8Array(s*s*4),n=new Uint8Array(i.length),r=new Uint8Array(i.length);for(let o=0;o<s;o++)for(let l=0;l<s;l++){const c=l/s,h=o/s,u=o*s+l,d=Us(c*4,h*4,4),f=Us(c*16,h*16,16),m=Us(c*64,h*64,64),x=Us(c*128,h*128,128),g=Us(c*256,h*256,256),p=Math.pow(Math.max(0,($u(l,o)-.91)/.09),3);t[u]=d,e[u]=d*.24+f*.24+m*.24+x*.15+g*.1-p*.025;const b=Math.round(170+(d-.5)*40+(f-.5)*22+(x-.5)*10+(g-.5)*8-p*10),A=Math.round(128+d*66+f*30+x*16);for(let v=0;v<3;v++)i[u*4+v]=b,r[u*4+v]=A;i[u*4+3]=r[u*4+3]=255}for(let o=0;o<s;o++)for(let l=0;l<s;l++){const c=o*s+l,h=(e[o*s+(l+1)%s]-e[o*s+(l+s-1)%s])*3.5,u=(e[(o+1)%s*s+l]-e[(o+s-1)%s*s+l])*3.5,d=Math.hypot(h,u,1);n.set([Math.round(127.5-h/d*127.5),Math.round(127.5-u/d*127.5),Math.round(127.5+127.5/d),Math.round(t[c]*255)],c*4)}const a={size:s,color:i,normal:n,roughness:r};return _o.set(s,a),a}function jl(s=!1){const e=Iy(s?512:1024),t=(i,n=$i)=>{const r=new En(i,e.size,e.size,ci);return r.name="ProductVis · fine procedural concrete",r.wrapS=r.wrapT=Ci,r.magFilter=ot,r.minFilter=li,r.generateMipmaps=!0,r.anisotropy=s?4:8,r.colorSpace=n,r.repeat.setScalar(40),r.needsUpdate=!0,r};return{map:t(e.color,Dt),normalMap:t(e.normal),roughnessMap:t(e.roughness)}}function Dy(s,e){const t=new Ut({...s,color:"#323840",metalness:.12,roughness:.4,normalScale:new oe(.75,.75),dithering:!0});return t.name="Amber Halo · honed concrete",t.onBeforeCompile=i=>{Object.assign(i.uniforms,e),i.vertexShader=`varying vec3 vHaloWorld;
`+i.vertexShader,i.vertexShader=i.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vHaloWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),i.fragmentShader=`varying vec3 vHaloWorld; uniform vec3 haloColor; uniform float haloRadius, haloPower, haloWetness;
`+i.fragmentShader,i.fragmentShader=i.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      float pool = smoothstep(.28, .7, texture2D(normalMap, vNormalMapUv).a);
      roughnessFactor = max(.075, roughnessFactor * (1.0 - pool * haloWetness * .65));`),i.fragmentShader=i.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      float ringDistance = abs(length(vHaloWorld.xz) - haloRadius);
      float spill = exp(-ringDistance * 7.0) * .12 + exp(-ringDistance * 1.9) * .022;
      totalEmissiveRadiance += haloColor * spill * haloPower * (.8 + .2 * pool);`)},t.customProgramCacheKey=()=>"amber-halo-concrete-v1",$l(t)}const ju=`
  uniform vec3 pvSkyBase, pvSkyHaze, pvSkyLamp;
  uniform float pvSkyWeather, pvSkyMode;
  uniform vec2 pvHorizonRange;
  float pvSmoother(float a, float b, float x) {
    float t = clamp((x-a)/(b-a), 0.0, 1.0);
    return t*t*t*(t*(t*6.0-15.0)+10.0);
  }
  float pvGlint(float height,float rate){
    return 1.0/(1.0+rate*rate*height*height);
  }
  vec3 pvAtmosphere(vec3 ray) {
    float band = exp(-pow(abs(ray.y) / .145, 2.0));
    float ceiling = pow(max(ray.y, 0.0), 5.0);
    vec3 hue=pvSkyBase+pvSkyHaze*band+vec3(.024,.033,.048)*ceiling;
    if(pvSkyWeather>.0){
      // Low sun scattered in mist. The two envelopes agree at the waterline.
      float angle=length(ray-vec3(-.26,.051,-.964));
      float shafts=.5+.5*cos(ray.x*35.+2.5*sin(18.*ray.x+ray.z*5.)+ray.y*6.);
      float slab=exp(-abs(ray.y)*10.);
      float light=.48*exp(-angle*3.1)+.72*exp(-angle*12.)+1.6*exp(-angle*60.);
      hue+=pvSkyLamp*pvSkyWeather*slab*(.066+(.81+.19*shafts)*light);
    }
    // Use direction instead of screen UVs so the light remains fixed during orbits.
    if(pvSkyMode>.5){
      float a=atan(ray.x,-ray.z+1.e-6);
      float y=ray.y;
      float air=exp(-abs(y)*8.);
      if(pvSkyMode<1.5){
        // A bank of storm glass with blurred harbour lights behind it.
        float phi=a*134.;
        float hash=fract(sin(floor(phi)*41.71)*839.923);
        float level=.008+.041*hash*hash;
        float bokeh=pvGlint(fract(phi)-.5,6.)*pvGlint(y-level,204.);
        vec3 light=mix(vec3(.24,.56,1.),vec3(1.,.32,.11),smoothstep(.72,.93,hash));
        hue+=air*(.034*light+vec3(.024,.037,.066)*smoothstep(.2,.8,sin(a*17.+y*4.)));
        hue+=bokeh*light*hash*hash*1.3;
      }else if(pvSkyMode<2.5){
        // Rim of a cylindrical gallery, with light diffusing through louvers.
        float ribs=pow(max(0.,cos(92.*a)),8.);
        float arc=.106+.014*sin(3.*a);
        float rim=pvGlint(y-arc,650.)+.22*pvGlint(y-arc,140.);
        float wash=pow(.5+.5*cos(a*6.),4.);
        hue+=pvSkyLamp*(rim*(.29+wash)*1.5+(.57+.43*ribs)*(.031+.23*wash)*pvGlint(y-arc*.55,15.));
        hue+=vec3(.067,.08,.134)*air*(1.-wash);
      }else if(pvSkyMode<3.5){
        // Long-exposure blue bands with a copper accent.
        float x=abs(sin(a+.32));
        float bend=.015+x*x*.124;
        hue+=pvSkyLamp*(.29*pvGlint(y-bend,134.)+.91*pvGlint(y-bend*.69,467.)+.28*pvGlint(y-bend*1.8,310.))*x;
        hue+=vec3(.45,.089,.03)*pvGlint(y-bend*.39,350.);
      }else if(pvSkyMode<4.5){
        // Layered dunes catch backlight at different heights.
        float ridge=.037+.023*sin(a*8.)+.009*cos(a*27.)+.005*sin(a*48.);
        float farBank=.084+.035*cos(7.*a+.4)+.007*cos(a*51.);
        float transmission=.32*smoothstep(ridge-.012,ridge+.015,y)+.45*smoothstep(farBank-.014,farBank+.02,y);
        hue*=.56+.44*transmission;
        hue+=vec3(.47,.153,.045)*(.18+transmission)*pvGlint(y-.065,16.);
        hue+=vec3(.21,.12,.08)*pvGlint(y-.017,77.);
      }else if(pvSkyMode<5.5){
        // Polar twilight. Distant undulations are softer than the curtains.
        float shelf=.017+.012*sin(13.*a)+.004*cos(42.*a);
        hue+=pvGlint(y-.016,10.)*mix(vec3(.028,.052,.082),vec3(.14,.08,.23),smoothstep(shelf-.01,shelf+.008,y));
        hue+=vec3(.02,.105,.122)*pvGlint(y-shelf,65.);
      }else if(pvSkyMode<6.5){
        // Scattered silver-blue light behind the tide.
        float ridge=.025+.016*sin(a*16.)+.006*sin(a*39.);
        hue+=vec3(.064,.102,.164)*pvGlint(y-.013,13.)*(.25+.75*smoothstep(ridge-.005,ridge+.004,y));
        hue+=vec3(.08,.15,.21)*pvGlint(y-.006,162.);
      }else if(pvSkyMode<7.5){
        // Light grazing a bank of cirrus.
        float cirrus=sin(77.*y+4.*sin(4.*a)+sin(18.*a));
        hue+=vec3(.235,.298,.42)*pvGlint(y-.06,6.)*(.92+.08*cirrus);
        hue+=vec3(.21,.111,.051)*pvGlint(y-.039,19.);
      }else if(pvSkyMode<8.5){
        // Pools of incandescent light shine between tall wall fins.
        float pool=pow(.5+.5*cos(7.*a),5.);
        float fin=pow(max(0.,sin(116.*a)),5.);
        hue+=pvSkyLamp*(.006+.11*pool)*(.58+.42*fin)*pvGlint(y-.103,7.);
        hue+=pvSkyLamp*(.11+.42*pool)*pvGlint(y-.015,177.);
      }else if(pvSkyMode<9.5){
        hue+=vec3(.034,.079,.159)*pvGlint(y-.036,5.);
        hue+=pvSkyLamp*pvGlint(y+.06,28.)*(.12+.1*sin(a*5.));
      }else{
        float roll=.07+.076*sin(a*2.);
        hue+=vec3(.09,.097,.124)*pvGlint(y-roll,6.)+.065*pvGlint(y-.022,16.);
      }
    }
    return hue;
  }
  float pvSurfaceFade(vec3 world) {
    return pvSmoother(pvHorizonRange.x, pvHorizonRange.y, length(world.xz));
  }
`;function lr(s){const e={pvSkyMode:{value:0},pvSkyLamp:{value:new re},pvSkyWeather:{value:0},pvSkyBase:{value:new re},pvSkyHaze:{value:new re},pvHorizonRange:{value:new oe(15,58)}},t=new Je({uniforms:e,side:wt,depthWrite:!1,depthTest:!1,vertexShader:`varying vec3 pvRay;
      void main(){
        pvRay=position;
        vec4 view=vec4(mat3(viewMatrix)*position,1.0);
        vec4 clip=projectionMatrix*view;
        gl_Position=clip.xyww;
      }`,fragmentShader:`${ju}
      #include <common>
      #include <dithering_pars_fragment>
      varying vec3 pvRay;
      void main(){
        gl_FragColor=vec4(pvAtmosphere(normalize(pvRay)),1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <dithering_fragment>
      }`,dithering:!0}),i=new Pe(new ar(80,16,8),t);i.name="Seamless horizon",i.frustumCulled=!1,i.renderOrder=-1e3,i.userData.isBackdrop=!0;const n=r=>{e.pvSkyMode.value={rain:1,ring:2,"velocity-lines":3,dust:4,aurora:5,water:6,cloud:7,"amber-halo":8,cubes:9,studio:10}[r.preset]||0,e.pvSkyBase.value.set(r.background||"#111722"),e.pvSkyLamp.value.set(r.ringColor||"#ffffff"),e.pvSkyWeather.value={dust:.62,"amber-halo":.28,water:.116,cloud:.51,rain:.35,ring:.26,"velocity-lines":.28}[r.preset]||0;const a=r.preset==="cloud",o=r.preset==="water";e.pvSkyHaze.value.set(a?"#a6aec4":o?"#a2b2c8":"#8494ac"),e.pvSkyHaze.value.multiplyScalar(a?.18:o?.095:.025+(r.fog||0)*.04),e.pvHorizonRange.value.set(a?18:15,58)};return n(s),{uniforms:e,sky:i,update:n}}function cr(s,e){const t=s.onBeforeCompile,i=s.customProgramCacheKey();return s.fog=!1,s.onBeforeCompile=n=>{t.call(s,n),Object.assign(n.uniforms,e.uniforms),n.vertexShader=`varying vec3 pvHorizonWorld;
`+n.vertexShader,n.vertexShader=n.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
pvHorizonWorld=(modelMatrix*vec4(transformed,1.0)).xyz;`),n.fragmentShader=ju+`
varying vec3 pvHorizonWorld;
`+n.fragmentShader,n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
      outgoingLight=mix(outgoingLight,pvAtmosphere(normalize(pvHorizonWorld-cameraPosition)),pvSurfaceFade(pvHorizonWorld));
      #include <opaque_fragment>`)},s.customProgramCacheKey=()=>i+":seamless-horizon-v1",s}const Ly=`
  varying vec2 vMistUv; varying vec3 vMistWorld;
  void main() {
    vMistUv = uv;
    vec4 world = modelMatrix * instanceMatrix * vec4(position, 1.0);
    vMistWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }`,Uy=`
  uniform sampler2D detail; uniform vec3 mistColor, accent;
  uniform float phase, density, haloRadius, haloPower;
  varying vec2 vMistUv; varying vec3 vMistWorld;
  void main() {
    vec2 p = vMistWorld.xz * .075 + vec2(phase * .018, -phase * .009);
    float a = texture2D(detail, p).a;
    float b = texture2D(detail, p * 2.31 + vec2(-phase * .012, phase * .006)).a;
    float billow = smoothstep(.18, .8, a * .65 + b * .35);
    vec2 q = vMistUv * 2.0 - 1.0;
    float edge = pow(max(0.0, 1.0 - q.x * q.x), 2.0) * pow(max(0.0, 1.0 - q.y * q.y), 2.0);
    float clearCentre = smoothstep(haloRadius + .55, haloRadius + 2.8, length(vMistWorld.xz));
    float opacity = edge * billow * density * clearCentre * .20;
    if(opacity < .002) discard;
    vec3 tint = mistColor + accent * haloPower * .035 * exp(-abs(length(vMistWorld.xz) - haloRadius) * .25);
    gl_FragColor = vec4(tint, opacity);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function Ny(s){const e=ta(s),t=new hs;t.background=new re("#080b10");function i(a,o,l,c,h,u=[0,1,0]){const d=new Pt({color:new re(c).multiplyScalar(h),side:ft}),f=new Pe(new Tt(a,o),d);f.position.fromArray(l),f.lookAt(...u),t.add(f)}i(7,4,[0,7,0],"#dce8ff",3.2),i(3,6,[-6,3,1],"#b6c9e5",2.2),i(2,5,[6,3,-3],"#e7edf6",1.3);const n=new Pt({color:new re(s.ringColor).multiplyScalar(e.haloIntensity*3.4),side:ft}),r=new Pe(new zi(e.haloRadius,e.haloRadius,.18,64,1,!0),n);return r.position.y=.07,t.add(r),t}function Fy(s,e=!1,t){const i=new ut;i.name="Amber Halo · realtime studio";const n=t||lr(s);t||i.add(n.sky);const r=jl(e),a={haloColor:{value:new re(s.ringColor)},haloRadius:{value:3.7},haloPower:{value:1},haloWetness:{value:.55}},o=cr(Dy(r,a),n),l=new Pe(new Tt(160,160),o);l.name="Amber Halo · concrete floor",l.rotation.x=-Math.PI/2,l.position.y=-.012,l.receiveShadow=!0,i.add(l);const c=new ut;i.add(c);const h=new Ut({color:"#050609",metalness:.6,roughness:.3}),u=new Pe(new Gl(.982,1.018,128),h);u.rotation.x=-Math.PI/2,u.position.y=-.007,c.add(u);const d=new Ut({color:"#33343a",metalness:.85,roughness:.28});for(const y of[.982,1.018]){const w=new Pe(new An(y,.0016,6,128),d);w.rotation.x=-Math.PI/2,w.position.y=-.001,c.add(w)}const f=new Pt({color:s.ringColor}),m=new Pe(new An(1,.0056,6,128),f);m.name="Amber Halo · recessed emitter",m.rotation.x=-Math.PI/2,m.position.y=.003,c.add(m);const x=[-1,1].map(y=>{const w=new wa(s.ringColor,1,8,2);return w.name="Amber Halo · low bounce",w.position.set(y*2.6,.22,.8),i.add(w),w}),g=new Je({uniforms:{detail:{value:r.normalMap},mistColor:{value:new re("#91a2bc")},accent:a.haloColor,phase:{value:0},density:{value:s.fog},haloRadius:a.haloRadius,haloPower:a.haloPower},vertexShader:Ly,fragmentShader:Uy,transparent:!0,depthWrite:!1,side:ft}),p=new ds(new Tt(1,1),g,20);p.name="Amber Halo · low drifting mist",p.frustumCulled=!1,p.renderOrder=2;const b=new _t;for(let y=0;y<20;y++){const w=y*2.399963,_=7.5+y%4*2.4;b.position.set(Math.sin(w)*_,.35+y%3*.16,Math.cos(w)*_),b.rotation.set(0,w,0),b.scale.set(7+y%3,1.1+y%4*.24,1),b.updateMatrix(),p.setMatrixAt(y,b.matrix)}i.add(p);let A=0,v=null;const M={group:i,atmosphere:p,floorVisible:!1,reflectionSpan:90,isAmberHalo:!0,usesCachedReflection:!0,maps:r,createProbe:Ny,probeSignature(y){const w=ta(y);return`halo:${y.ringColor}:${w.haloIntensity.toFixed(3)}:${w.haloRadius.toFixed(2)}`},update(y,w=0,_={}){var U,C;const T=ta(y),R=gl(_.quality,e),L=_.reducedMotion?0:Math.max(0,y.speed??.35);_.recording?A=w*L:v!==null&&(A+=Math.max(0,Math.min(w-v,.1))*L),v=w,c.scale.set(T.haloRadius,1,T.haloRadius);const D=T.haloIntensity*3.4;a.haloColor.value.set(y.ringColor),a.haloRadius.value=T.haloRadius,a.haloPower.value=D,a.haloWetness.value=T.wetness,f.color.set(y.ringColor).multiplyScalar(D),o.color.set(y.groundColor),o.roughness=Math.max(.09,y.floorRoughness*(1-T.wetness*.35)),o.normalScale.setScalar(.08+T.microDetail*.48),o.metalness=.08+T.wetness*.08,n.update(y);for(const[N,z]of x.entries())z.color.set(y.ringColor),z.intensity=D*(((U=_.lighting)==null?void 0:U.intensity)??1)*.85,z.position.x=(N?1:-1)*T.haloRadius*.72;return p.count=R.fogCount,p.visible=y.fog>.001&&((C=_.inspection)==null?void 0:C.view)!=="normals",g.uniforms.density.value=Math.min(1,y.fog*1.7),g.uniforms.phase.value=A,p.visible&&L>0},get phase(){return A},restorePhase(y,w){A=y,v=w}};return M.update(s),M}const ti=3.65,ml=-.012,Oy=-.29;function Ju(s,e=!1){const t=new ut,i=jl(e);for(const h of Object.values(i))h.repeat.set(6,6);const n=new Ut({...i,color:s.groundColor,roughness:s.floorRoughness,envMapIntensity:.59,metalness:.13,normalScale:new oe(.16,.16),dithering:!0});$l(n);const r=new Pe(new zi(ti,ti+.025,.3,96),n);r.name="Product island",r.position.y=ml-.15,r.receiveShadow=!0,t.add(r);const a=new Pt({color:s.ringColor}),o=new Pe(new zi(ti+.02,ti+.021,.012,96,1,!0),a);o.position.y=-.22,o.name="Island rim light",t.add(o);const l=new Pe(new An(ti-.018,.018,6,96),new Ut({color:"#8994a0",roughness:.31,metalness:.86}));l.rotation.x=-Math.PI*.5,l.position.y=ml-.018,t.add(l);const c=new Pe(new zi(ti+.018,ti+.021,.009,96,1,!0),a);return c.position.y=-.095,t.add(c),{group:t,maps:i,update(h){n.color.set(h.groundColor),n.roughness=Math.max(.12,h.floorRoughness),a.color.set(h.ringColor).multiplyScalar(h.preset==="water"?1.8:.4)}}}function Jl(s){const e=new hs;e.background=new re(s.background);for(const[t,i,n,r,a]of[[8,5,[0,8,0],"#e5edff",2.6],[4,6,[-6,3,-3],"#a7c3ef",2.2],[3,6,[6,3,-5],s.ringColor,2.5]]){const o=new Pt({color:new re(r).multiplyScalar(a),side:ft}),l=new Pe(new Tt(t,i),o);l.position.fromArray(n),l.lookAt(0,1,0),e.add(l)}return e}const Kh=`
  uniform float pvWaterTime,pvWaterWaves,pvWaterScale,pvWaterRipples;
  vec3 pvWave(vec2 p) {
    float f=mix(.45,1.4,pvWaterScale),t=pvWaterTime;
    vec2 a=vec2(.94,.34)*f,b=vec2(-.42,.91)*f*1.43,c=vec2(.19,-.98)*f*.72;
    float x=dot(p,a)-t*.8,y=dot(p,b)+t*.63,z=dot(p,c)-t*.43;
    float amplitude=pvWaterWaves*.1;
    float h=(sin(x)*.55+sin(y)*.28+sin(z)*.17)*amplitude;
    vec2 slope=(cos(x)*a*.55+cos(y)*b*.28+cos(z)*c*.17)*amplitude;
    return vec3(h,slope);
  }
  vec2 pvRipple(vec2 p) {
    float r=max(length(p),.001),edge=max(0.0,r-${ti.toFixed(2)});
    float envelope=exp(-edge*.19)*smoothstep(${ti.toFixed(2)},${(ti+.5).toFixed(2)},r);
    float rings=cos(edge*11.0-pvWaterTime*2.0)*envelope*.095;
    vec2 fine=vec2(cos(dot(p,vec2(7.0,3.0))+pvWaterTime),cos(dot(p,vec2(-4.0,8.0))-pvWaterTime*.7))*.025;
    return (p/r*rings+fine)*pvWaterRipples;
  }
`;function By(s=!1){const e=s?16:20,t=s?64:96,i=[],n=[],r=[];for(let l=0;l<=e;l++){const c=100*(l/e)**2;for(let h=0;h<=t;h++){const u=h/t*Math.PI*2,d=Math.sin(u)*c,f=Math.cos(u)*c;if(i.push(d,0,f),n.push(d/200+.5,f/200+.5),l<e&&h<t){const m=l*(t+1)+h,x=m+t+1;r.push(m,x,m+1,x,x+1,m+1)}}}const a=new Qe;a.setAttribute("position",new Ke(i,3)),a.setAttribute("uv",new Ke(n,2)),a.setIndex(r),a.computeVertexNormals();const o=a.attributes.normal;for(let l=0;l<o.count;l++)o.setXYZ(l,0,1,0);return a.computeBoundingSphere(),a}function zy(s,e){const t={pvWaterTime:{value:0},pvWaterWaves:{value:.35},pvWaterScale:{value:.55},pvWaterRipples:{value:.55},pvWaterReflection:{value:null},pvWaterMatrix:{value:new Ue},pvWaterPlanar:{value:0},pvWaterSoft:{value:.55},pvWaterFade:{value:.57},pvWaterStrength:{value:s.reflection}},i=new _i({color:"#0d1b29",metalness:0,roughness:.13,ior:1.333,clearcoat:0,envMapIntensity:1,dithering:!0});return i.name="Water · wave normals and planar reflection",i.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=Kh+`
varying vec3 pvWaterWorld;
`+n.vertexShader,n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=pvWave(position.xz).x;`),n.vertexShader=n.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
pvWaterWorld=(modelMatrix*vec4(transformed,1.0)).xyz;`),n.fragmentShader=Kh+`
      varying vec3 pvWaterWorld; uniform sampler2D pvWaterReflection;
      uniform mat4 pvWaterMatrix; uniform float pvWaterPlanar,pvWaterStrength,pvWaterSoft,pvWaterFade;
`+n.fragmentShader,n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      vec2 waterSlope=pvWave(pvWaterWorld.xz).yz+pvRipple(pvWaterWorld.xz);
      vec3 waterNormal=normalize(vec3(-waterSlope.x,1.0,-waterSlope.y));
      normal=normalize(mat3(viewMatrix)*waterNormal);`),n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
      if(pvWaterPlanar>.5){
        vec4 projected=pvWaterMatrix*vec4(pvWaterWorld,1.0);
        vec2 uv=projected.xy/max(projected.w,.001)+waterSlope*.032;
        float valid=step(0.0,uv.x)*step(uv.x,1.0)*step(0.0,uv.y)*step(uv.y,1.0)*step(.001,projected.w);
        float lod=max(1.,log2(float(textureSize(pvWaterReflection,0).x)/512.)+1.56+pvWaterSoft*3.6);
        vec2 stretch=vec2(.002,.004+.019*pvWaterSoft);
        vec3 reflected=.4*textureLod(pvWaterReflection,uv,lod).rgb;
        reflected+=.3*(textureLod(pvWaterReflection,uv+stretch,lod).rgb+textureLod(pvWaterReflection,uv-stretch,lod).rgb);
        valid*=exp(-pvWaterFade*smoothstep(3.64,13.,length(pvWaterWorld.xz)));
        valid*=smoothstep(0.,.04,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
        float fresnel=.04+.96*pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.0,1.0),5.0);
        outgoingLight=mix(outgoingLight,reflected,valid*pvWaterStrength*(.35+.65*fresnel));
      }
      #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"pv-water-v1",cr(i,e),{material:i,uniforms:t}}function ky(s){const e=new Je({transparent:!0,depthWrite:!1,side:ft,uniforms:{accent:{value:new re(s.ringColor)}},vertexShader:"varying vec2 vDisc;void main(){vDisc=uv*2.0-1.0;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*(modelMatrix*vec4(position,1.)).xyz,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec2 vDisc;uniform vec3 accent;
      void main(){
        float radius=length(vDisc),edge=abs(radius-.76);
        float line=exp(-edge*166.0),aura=exp(-edge*17.0)*.41;
        float disc=1.0-smoothstep(.754,.76,radius);
        float alpha=max(disc,(line+aura)*(1.0-smoothstep(.88,1.0,radius)));
        if(alpha<.001)discard;
        vec3 rim=mix(vec3(.52,.72,1.0),accent,smoothstep(-.6,.6,vDisc.x));
        vec3 radiance=vec3(.004,.007,.012)*disc+rim*(line*4.0+aura);
        gl_FragColor=vec4(radiance,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),t=new Pe(new Tt(6.7,6.7),e);return t.frustumCulled=!1,t.position.set(0,3.54,-35),t.name="Tidal eclipse",t}function Hy(s,e=!1,t){const i=new ut;i.name="Water · tidal eclipse";const n=t||lr(s);t||i.add(n.sky);const r=Ju(s,e);i.add(r.group);const{material:a,uniforms:o}=zy(s,n),l=new Pe(By(e),a);l.position.y=Oy,l.name="Water surface",l.frustumCulled=!1,i.add(l);const c=ky(s);i.add(c);const h=ma(),u={group:i,floorVisible:!1,reflectionSpan:ti*2,reflectionRadius:ti,reflectionY:ml+35e-5,skyDisc:c,platform:r.group,usesCachedReflection:!0,isWater:!0,reflectionActive:!1,createProbe:Jl,probeSignature:d=>`water:${d.background}:${d.ringColor}`,bindReflection(d){if(!d)return;o.pvWaterReflection.value=d.getRenderTarget().texture;const f=new Ue;l.onBeforeRender=(m,x,g)=>{if(!u.reflectionActive||x.overrideMaterial)return;const p=l.visible,b=d.visible;u.captureRequested=!0,l.visible=!1,d.visible=!1,d.updateMatrixWorld(!0);try{d.onBeforeRender(m,x,g),f.copy(d.matrixWorld).invert(),o.pvWaterMatrix.value.copy(d.material.uniforms.textureMatrix.value).multiply(f)}finally{u.captureRequested=!1,l.visible=p,d.visible=b}}},update(d,f=0,m={}){const x=tu(d);return n.update(d),r.update(d),o.pvWaterTime.value=h.update(f,d.speed,m),o.pvWaterWaves.value=x.waterWaves,o.pvWaterScale.value=x.waterScale,o.pvWaterRipples.value=x.waterRipples,a.color.set(d.groundColor).multiplyScalar(.45),a.roughness=Math.max(.065,d.floorRoughness*.42),o.pvWaterStrength.value=d.reflection*.64,o.pvWaterSoft.value=d.reflectionBlur??.55,o.pvWaterFade.value=d.reflectionFade??.57,u.reflectionActive=!m.alpha&&(!m.inspection||m.inspection.view==="pbr")&&d.reflection>.001,o.pvWaterPlanar.value=u.reflectionActive?1:0,c.material.uniforms.accent.value.set(d.ringColor),d.speed>0&&!m.reducedMotion&&(x.waterWaves>0||x.waterRipples>0)},get phase(){return h.phase},restorePhase(d,f){h.restore(d,f)}};return u.update(s),u}let Ns;function Vy(){if(!Ns){Ns=new Uint8Array(32**3);let t=918273;for(let i=0;i<Ns.length;i++)t=Math.imul(t,1664525)+1013904223>>>0,Ns[i]=t>>>24}const e=new _u(Ns,32,32,32);return e.name="Cloud · seamless density volume",e.format=xa,e.minFilter=e.magFilter=ot,e.wrapS=e.wrapT=e.wrapR=Ci,e.unpackAlignment=1,e.needsUpdate=!0,e}const Gy=`
  precision highp sampler3D;
  uniform sampler3D cloudNoise;
  uniform mat4 projectionMatrix;
  uniform vec3 cloudColor,cloudAccent,cloudMin,cloudMax;
  uniform float cloudTime,cloudCoverage,cloudFrequency,cloudLight;
  uniform int cloudSteps;
  varying vec3 vCloudWorld;
  out vec4 cloudOutput;
  #define gl_FragColor cloudOutput
  float field(vec3 p) {
    vec3 q=p*cloudFrequency+vec3(cloudTime*.004,0.0,-cloudTime*.0025);
    return texture(cloudNoise,q).r*.58+texture(cloudNoise,q*2.03+vec3(.17,.31,.13)).r*.28+texture(cloudNoise,q*4.07).r*.14;
  }
  float densityAt(vec3 p) {
    float h=clamp((p.y-cloudMin.y)/(cloudMax.y-cloudMin.y),0.0,1.0);
    float envelope=smoothstep(0.0,.2,h)*(1.0-smoothstep(.42,1.0,h));
    float shore=length(p.xz);
    float protectedCentre=smoothstep(3.72,5.28,shore);
    float slope=1.0-smoothstep(-.13,.14,p.y);
    protectedCentre*=mix(slope,1.,smoothstep(4.6,8.5,shore));
    float farFade=1.0-smoothstep(32.0,58.0,length(p.xz));
    float threshold=mix(.68,.31,cloudCoverage);
    return smoothstep(threshold,threshold+.17,field(p))*envelope*protectedCentre*farFade*cloudCoverage*2.6;
  }
  vec2 intersectVolume(vec3 ro,vec3 rd) {
    vec3 inv=1.0/(rd+step(abs(rd),vec3(.00001))*vec3(.00002));
    vec3 a=(cloudMin-ro)*inv,b=(cloudMax-ro)*inv;
    vec3 nearPlane=min(a,b),farPlane=max(a,b);
    return vec2(max(max(nearPlane.x,nearPlane.y),nearPlane.z),min(min(farPlane.x,farPlane.y),farPlane.z));
  }
  void main(){
    vec3 ray=normalize(vCloudWorld-cameraPosition);
    vec2 range=intersectVolume(cameraPosition,ray);
    float start=max(range.x,0.0),end=min(range.y,120.0);
    if(end<=start)discard;
    float transmission=1.0,firstHit=-1.0;
    vec3 sum=vec3(0.0);
    for(int i=0;i<20;i++){
      if(i>=cloudSteps)break;
      float a=float(i)/float(cloudSteps),b=float(i+1)/float(cloudSteps);
      float jitter=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
      float t=start+(end-start)*mix(a*a,b*b,.18+.64*jitter);
      float stepLength=(end-start)*(b*b-a*a);
      vec3 p=cameraPosition+ray*t;
      float density=densityAt(p);
      if(cameraPosition.y>-.011&&ray.y<-.00001){
        float atTop=(-.012-cameraPosition.y)/ray.y;
        float onIsland=1.-smoothstep(3.59,3.72,length((cameraPosition+ray*atTop).xz));
        density*=1.-onIsland;
      }
      if(density>.001){
        float alpha=1.0-exp(-density*stepLength);
        if(firstHit<0.0&&alpha>.008)firstHit=t;
        float topLight=clamp(.62+(field(p)-field(p+vec3(-.7,1.4,.5)))*1.8,.23,1.0);
        vec3 lit=cloudColor*(.32+topLight*.95)*cloudLight;
        lit+=cloudAccent*pow(topLight,3.0)*.025;
        sum+=lit*transmission*alpha;
        transmission*=1.0-alpha;
        if(transmission<.025)break;
      }
    }
    float alpha=1.0-transmission;
    if(alpha<.008||firstHit<0.0)discard;
    // Depth is the first participating cloud sample, not the far face of the box.
    // This lets opaque product/platform pixels naturally occlude the volume.
    vec4 clip=projectionMatrix*viewMatrix*vec4(cameraPosition+ray*firstHit,1.0);
    gl_FragDepth=clamp((clip.z/clip.w)*.5+.5,0.0,1.0);
    gl_FragColor=vec4(sum/max(alpha,.001),alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Wy(s,e=!1,t){const i=new ut;i.name="Cloud · mist island";const n=t||lr(s);t||i.add(n.sky);const r=Ju(s,e);i.add(r.group);const a=cr(new Ut({color:"#303b50",roughness:1,metalness:0}),n),o=new Pe(new Tt(160,160),a);o.rotation.x=-Math.PI/2,o.position.y=-2.5,o.name="Cloud underlay",i.add(o);const l=Vy(),c={cloudNoise:{value:l},cloudColor:{value:new re},cloudAccent:{value:new re(s.ringColor)},cloudTime:{value:0},cloudCoverage:{value:.6},cloudFrequency:{value:.025},cloudLight:{value:1},cloudSteps:{value:pc("auto",e)},cloudMin:{value:new I(-64,-2.5,-64)},cloudMax:{value:new I(64,.3,64)}},h=new Je({uniforms:c,glslVersion:rl,side:wt,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vCloudWorld;void main(){vec4 world=modelMatrix*vec4(position,1.0);vCloudWorld=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}",fragmentShader:Gy});h.userData.ownedTextures=[l];const u=new Pe(new Gi(128,1,128),h);u.name="Cloud · bounded volume",u.frustumCulled=!1,u.renderOrder=3,i.add(u);const d=ma(),f={group:i,atmosphere:u,platform:r.group,floorVisible:!1,reflectionSpan:ti*2,reflectionRadius:ti,usesCachedReflection:!0,isCloud:!0,createProbe:Jl,probeSignature:m=>`cloud:${m.background}:${m.ringColor}`,update(m,x=0,g={}){var v,M;const p=tu(m);n.update(m),r.update(m);const b=p.cloudLevel-p.cloudThickness*1.45,A=p.cloudLevel+p.cloudThickness*.55;return u.scale.y=A-b,u.position.y=(A+b)*.5,c.cloudMin.value.y=b,c.cloudMax.value.y=A,c.cloudCoverage.value=p.cloudDensity,c.cloudFrequency.value=.012+p.cloudScale*.024,c.cloudTime.value=d.update(x,m.speed,g),c.cloudSteps.value=pc(g.quality,e),c.cloudColor.value.set(m.groundColor).lerp(new re("#bcc6da"),.7),c.cloudAccent.value.set(m.ringColor),c.cloudLight.value=.4+Math.min(2,((v=g.lighting)==null?void 0:v.intensity)??1)*.6,a.color.copy(c.cloudColor.value).multiplyScalar(.28),u.visible=p.cloudDensity>.001&&((M=g.inspection)==null?void 0:M.view)!=="normals",u.visible&&m.speed>0&&!g.reducedMotion},get phase(){return d.phase},restorePhase(m,x){d.restore(m,x)}};return f.update(s),f}const Xy=`
  uniform float flow, height, spread, seed;
  varying vec2 ribbonUv; varying float ribbonDepth;
  void main(){
    ribbonUv=uv;
    vec3 p=position;
    float layer=instanceMatrix[3].z;
    float bend=sin(p.x*.095+flow*.21+layer*.2+seed)*2.3+sin(p.x*.23-flow*.12)*.7;
    p.z+=bend*(.2+uv.y*.8);
    p.y+=sin(p.x*.075+layer*.13+flow*.09)*1.7;
    // Curved layers with different phases meet around the camera.
    p.y=1.08+(p.y+7.8)*height*.7;
    float angle=(uv.x-.5)*6.283185+layer*.34;
    float radius=(-layer+bend*(.2+uv.y*.8))*spread;
    vec4 world=modelMatrix*vec4(sin(angle)*radius,p.y+instanceMatrix[3].y*.45,-cos(angle)*radius,1.);
    world.xz+=cameraPosition.xz;
    world.y+=abs(cameraPosition.y)*.45;
    ribbonDepth=layer;gl_Position=projectionMatrix*viewMatrix*world;
  }`,qy=`
  uniform float flow, amount, detail, seed;
  uniform vec3 tint;
  varying vec2 ribbonUv; varying float ribbonDepth;
  void main(){
    vec2 p=ribbonUv;
    float wave=sin(p.x*46.+flow*.16+ribbonDepth*.23+seed)+.35*sin(p.x*83.-flow*.07+ribbonDepth*.65);
    float k=1700.+detail*1450.;
    float skew=p.x+.0024*sin(p.x*161.)+.0023*sin(p.x*349.+ribbonDepth)+.0023*p.y;
    float threads=sin(skew*k+wave*5.0+flow*.3+p.y*1.6)+.42*sin(skew*718.+wave*3.-p.y*2.7);
    // Fade subpixel striations instead of sparkling at oblique angles.
    float resolved=1.0-smoothstep(.5,2.5,fwidth(p.x)*k);
    float rays=mix(.65,.66+.12*threads,resolved)*(.63+.27*sin(p.x*121.+wave+seed)+.10*sin(skew*676.));
    float edge=smoothstep(0.0,.07,p.x)*(1.0-smoothstep(.93,1.0,p.x));
    float lower=.15+wave*.087;
    float curtain=smoothstep(lower-.044,lower+.011,p.y)*exp(-max(0.0,p.y-lower)*8.3);
    float crown=1.0-smoothstep(.72,1.0,p.y);
    float alpha=edge*curtain*crown*rays*amount*.61;
    if(alpha<.002)discard;
    vec3 hue=mix(tint,vec3(.28,.11,.73),smoothstep(.04,.40,p.y-lower+.13*cos(p.x*51.+ribbonDepth)));
    gl_FragColor=vec4(hue*(.72+curtain*.8),alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,Yy=`
  uniform float flow, spread, height, amount, pixelScale, seed;
  attribute float dustSeed;
  varying float dustAlpha;
  void main(){
    float a=dustSeed*6.283185+flow*.035;
    float r=4.4+fract(dustSeed*37.7+seed*.01)*19.0*spread;
    vec3 p=vec3(cos(a)*r, .12+mod(position.y+flow*(.12+dustSeed*.2),5.0)*height, sin(a)*r);
    p.x+=sin(p.y*.6+flow*.12+dustSeed*19.0)*.55;
    vec4 view=modelViewMatrix*vec4(p,1.0);
    float radial=1.0-smoothstep(18.0,40.0,length(p.xz));
    float vertical=smoothstep(.1,.55,p.y)*(1.0-smoothstep(3.8*height,5.0*height,p.y));
    dustAlpha=amount*radial*vertical*(.37+.58*dustSeed)*smoothstep(.85,2.4,length(p-cameraPosition));
    gl_PointSize=clamp(pixelScale*(.038+.075*dustSeed)/max(1.0,-view.z),1.0,7.0);
    gl_Position=projectionMatrix*view;
  }`,Ky=`
  uniform vec3 tint; varying float dustAlpha;
  void main(){
    float r=length(gl_PointCoord-.5)*2.0;
    float a=(1.0-smoothstep(.05,1.0,r))*dustAlpha;
    if(a<.002)discard;
    gl_FragColor=vec4(tint*1.5,a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function Zh(s,e=!1,t){const i=s.preset==="aurora",n=new ut;n.name=i?"Aurora · light curtains":"Dust · suspended particles";const r=t||lr(s);t||n.add(r.sky);const a=jl(e),o=cr(new Ut({...a,color:s.groundColor,roughness:s.floorRoughness,metalness:.14,normalScale:new oe(.12,.12),dithering:!0}),r);$l(o);const l=new Pe(new Tt(160,160),o);l.rotation.x=-Math.PI/2,l.position.y=-.012,l.receiveShadow=!0,n.add(l);const c={flow:{value:0},height:{value:s.height},spread:{value:s.spread},seed:{value:0},amount:{value:s.weather},detail:{value:s.density},tint:{value:new re(s.ringColor)},pixelScale:{value:800}},h=new Je({uniforms:c,vertexShader:i?Xy:Yy,fragmentShader:i?qy:Ky,transparent:!0,depthWrite:!1,side:ft});let u;if(i){u=new ds(new Tt(70,16,e?48:80,8),h,3);const m=new Ue;for(let x=0;x<3;x++)m.makeTranslation((x-1)*5,x*1.8,-20-x*8),u.setMatrixAt(x,m)}else{const m=e?256:640,x=new Float32Array(m*3),g=new Float32Array(m);for(let A=0;A<m;A++)x[A*3+1]=A*.61803398875%1*5,g[A]=(A+.5)/m;const p=new Qe;p.setAttribute("position",new mt(x,3)),p.setAttribute("dustSeed",new mt(g,1)),u=new rr(p,h);const b=new oe;u.onBeforeRender=A=>{A.getDrawingBufferSize(b),c.pixelScale.value=b.y}}u.name=i?"Aurora curtains":"Dust motes",u.frustumCulled=!1,u.renderOrder=2,n.add(u);const d=ma(),f={group:n,atmosphere:u,maps:a,floorVisible:!1,reflectionSpan:90,usesCachedReflection:!0,createProbe:Jl,probeSignature:m=>`${m.preset}:${m.background}:${m.ringColor}`,update(m,x=0,g={}){var p;return r.update(m),o.color.set(m.groundColor),o.roughness=Math.max(.12,m.floorRoughness),c.flow.value=d.update(x,m.speed,g),c.amount.value=m.weather,c.height.value=m.height,c.spread.value=m.spread,c.detail.value=m.density,c.seed.value=m.seed%1e3*.017,c.tint.value.set(m.ringColor),u.visible=m.weather>.001&&((p=g.inspection)==null?void 0:p.view)!=="normals",i||u.geometry.setDrawRange(0,Math.round((e?256:640)*(g.quality==="fluid"?.5:1)*(.3+.7*m.density))),u.visible&&m.speed>0&&!g.reducedMotion},get phase(){return d.phase},restorePhase(m,x){d.restore(m,x)}};return f.update(s),f}const Zy="/assets/concrete_floor_02-DQLFrKo3.webp",$y="/assets/metal_plate_02-5WgH4xsq.webp",jy=`
varying vec3 world,local;
varying vec3 pvSetRay;
void main(){
  local=position;
  vec4 p=modelMatrix*vec4(position,1.);
  world=p.xyz;
  pvSetRay=(world-cameraPosition)*mat3(modelMatrix);
  gl_Position=projectionMatrix*viewMatrix*p;
}`,Pn=`
uniform vec3 sky,accent,secondary,stone;
uniform sampler2D grain,surfaceData;
uniform float surfacePower;
uniform float style,t,salt,mist,haze,reach,rise,roughness,variant,zoom;
varying vec3 world,local;
float field(vec2 p){return texture2D(grain,p).r;}
float band(float x,float w){return exp(-abs(x)/max(w,.0001));}
float hash21(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float clouds(vec2 x){
  return field(x+vec2(.012*t,0.))*.65+field(x*2.7-vec2(.018*t,.011*t))*.26+field(x*6.5+.015*t)*.09;
}
vec3 mixTone(float u){
  return style==4.?mix(accent,secondary,smoothstep(-.65,.65,u)):accent;
}
`,xs=`
  gl_FragColor=vec4(max(c,vec3(0.)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Qu=`
vec3 pvSkyColour(vec3 d){
  vec2 xz=normalize(d.xz+.000001);
  float h=d.y;
  float n=clouds(d.xz*.6+vec2(h*.77,h*2.)+.07*salt);
  float air=band(h,.074);
  float horizon=band(h,.022);
  float s=variant;
  vec3 c=sky*(.52+.8*n+.37*air);
  if(s==0.){
    vec3 col=mixTone(xz.x);
    c=sky*(.5+.58*air)+col*air*(style==1.?.036:.32);
    if(style==3.)c=sky*1.52;
    if(style==5.)c=sky*(.52+.46*air);
  }else if(s==2.||s==5.||s==9.||s==12.||s==13.||s==17.||s==20.){
    vec3 sun=normalize(vec3(-.18,.065,-1.));
    if(s==17.)sun=normalize(vec3(.26,.021,-1.));
    if(s==20.)sun=normalize(vec3(-.175,.032,-1.));
    vec3 a=s==20.?secondary:accent;
    float bright=s==2.?1.4:s==9.?.62:s==12.?.47:s==20.?.065:.33;
    float edge=length(d-sun);
    float veil=smoothstep(.15,.83,n);
    c+=mix(a,secondary,.36)*(air+.62*horizon)*bright;
    c+=a*(.11+1.4*veil)*(.64*band(edge,.18)+2.2*band(edge,.045)+2.*band(edge,.009));
    c*=.64+.57*n;
    if(s==20.)c+=a*3.2*(1.-smoothstep(.007,.009,edge));
  }else if(s==14.||s==16.){
    c+=secondary*(air*.082+horizon*.27);
    vec2 p=vec2(atan(d.x,-d.z),h)*270.;
    float star=hash21(floor(p));
    if(star>.984)c+=vec3(.76,.87,1.)*smoothstep(.006,.078,h)*pow(star,90.)*band(length(fract(p)-.5),.115);
    if(s==14.){
      float e=length(d-normalize(vec3(.015,.092,-1.)))-.081;
      vec3 corona=mix(secondary,accent,smoothstep(-.06,.08,d.x));
      c+=corona*(.27*band(e,.047)+.45*band(e,.012)+2.2*band(e,.0025)+4.*band(e,.0008))*(.4+n);
      c=mix(sky*.31+secondary*.034*band(e,.019),c,smoothstep(-.0012,.0002,e));
    }else{
      vec2 k=vec2(atan(xz.x,-xz.y),h);
      for(int j=0;j<4;j++){
        float i=float(j);
        float x=k.x+.044*i-.025*t+.15*k.y;
        float z=.057+.022*i+.042*cos(9.*x+i*1.76+t*.22)+.009*sin(25.*x+.25*i);
        float q=k.y-z;
        float ray=field(vec2(x*19.+k.y*.9,.05*t+i));
        float a=smoothstep(-.014,.002,q)*band(q,.026+.012*i);
        c+=mix(accent,secondary,.5+.48*sin(10.*x+1.5*i))*(.04+.44*ray)*a;
      }
    }
  }else{
    c+=mix(secondary,accent,.37)*(.022*air+.04*horizon);
  }
  if(s!=0.){
    // A wide, irregular falloff keeps the skyline continuous even when
    // the camera is high above the shoulders of the distant mountains.
    float valley=s==14.||s==16.||s==17.?1.:0.;
    float angle=atan(xz.x,-xz.y);
    float drift=(n-.5)*.043+.007*sin(angle*14.)+.003*sin(angle*38.);
    float altitude=h+drift*valley;
    float blend=1.-smoothstep(mix(-.021,-.085,valley),mix(.039,.081,valley),altitude);
    vec3 aerial=sky+mix(accent,secondary,.54)*(s==12.?.34:s==9.?.47:s==20.?.065:valley>.5?.092:.056);
    if(s==14.){
      float e=length(d-normalize(vec3(.015,.092,-1.)))-.081;
      blend*=smoothstep(-.002,.036,e);
    }
    c=mix(c,aerial,blend);
    c+=mix(accent,secondary,.57)*valley*band(altitude+.016,.044)*(.024+.041*n);
  }
  return c+vec3(hash21(d.xy*2071.)-.5)*.00095;
}
`,Jy=Pn+Qu+`
void main(){
  vec3 c=pvSkyColour(normalize(local));
`+xs,ed=Qu+`
varying vec3 pvSetRay;
vec3 pvFadeFar(vec3 surface,float radius){
  if(radius<=25.)return surface;
  return mix(surface,pvSkyColour(normalize(pvSetRay)),smoothstep(25.,65.,radius));
}
`;function Qy(){const s=[new oe(6,-.012)];for(let e=1;e<=20;e++){const t=e/20*Math.PI*.5;s.push(new oe(6+3*Math.sin(t),2.988-3*Math.cos(t)))}return s.push(new oe(9,24)),new Vl(s,76)}const eM=_s+Pn+`
void main(){
  vec3 d=normalize(world-cameraPosition);
  protectLens(world);
  float y=local.y;
  if(y<.003)discard;
  vec3 a=mixTone(local.x*.135);
  float width=style==1.?1.45:2.6;
  float wash=exp(-pow(abs(y-.55)/width,1.45));
  float s=style==1.?.084:style==2.?.47:style==4.?.31:.21;
  vec3 c=sky*(.78+.22*wash)+a*s*wash*(.31+.69*exp(-local.x*local.x*.009));
  if(style==3.)c=sky*(1.12+.32*wash);
  if(style==5.){
    float angle=local.x*.14;
    float broad=exp(-angle*angle*.82)*exp(-pow(abs(y-.72)/2.93,1.64));
    c=sky*(.38+.99*broad+.23*wash);
  }
  if(variant==1.)c=sky*.29+secondary*(.018+.12*wash*exp(-.054*local.x*local.x));
  vec3 toe=style==5.?stone*1.03:style==3.?stone*.85:stone*.57;
  c=mix(toe,c,smoothstep(-.02,style==5.?1.32:.78,y+.02));
  c+=(hash21(vec2(local.x+y,local.z-y)*160.)-.5)*.0015;
`+xs,tM=Pn+ed+`
void main(){
  vec2 p=local.xz;
  float r=length(p);
  float x=p.x,y=p.y;
  float s=variant;
  vec3 base=stone;
  vec3 a=mixTone(x*.28);
  vec3 light=mix(secondary,a,.46);
  vec2 q=vec2(x+y*.44,y-x*.44);
  vec3 fine=texture2D(grain,p*.38).rgb;
  float grit=field(q*.111)*.49+field(p*.68)*.22+field(q*1.33)*.15+.14*fine.g;
  float pool=exp(-.065*(x*x+(y+1.5)*(y+1.5)));
  vec3 c=base*(.56+.44*pool);
  float halo=band(r-3.52*zoom,.38);
  vec2 surf=p/max(1.,zoom);
  float sx=surf.x,sy=surf.y;
  float wear=.45;
  vec2 tilt=vec2(0.);
  if(surfacePower>.0){
    // Cross-fade two rotated projections with a slowly varying third field.
    vec3 first=texture2D(surfaceData,p*.257).rgb;
    vec3 second=texture2D(surfaceData,mat2(.8,.6,-.6,.8)*p*.166+vec2(.12,.22)).rgb;
    vec3 surface=mix(first,second,smoothstep(.15,.83,field(q*.066)));
    wear=surface.r;
    tilt=(surface.gb-.5)*surfacePower;
  }
  if(s==0.){
    c=base*(.52+.46*pool)+a*(style==1.?.005:.036)*pool;
    if(style==3.)c=base*(.94+.34*pool);
    if(style==5.)c=base*(1.04+.28*pool+.14*band(y+2.6,2.4));
    if(style==1.)c+=a*.006*band(y+3.,2.2);
  }else{
    float powder=field((q+fine.rr*.033)*vec2(.68,.53))*field(vec2(p.x-p.y,p.y+p.x)*vec2(.73,.41));
    c*=.43+.75*grit+.52*powder;
    c*=1.+surfacePower*(wear-.46)*.85+dot(tilt,vec2(.85,.51));
    vec3 V=normalize(cameraPosition-world);
    float Fres=pow(1.-abs(V.y),3.);
    float streak=band(sx-.6,.96)*band(sy+2.8,4.);
    c+=light*(.038+.13*streak)*max(0.,wear-.42)*(.55+Fres)*surfacePower;
    c+=light*.064*max(0.,powder-.18)*(.42+pool);
    c*=.967+.066*texture2D(grain,q*1.52).g;
    c+=light*.023*pool;
    if(s==1.)c+=a*.086*band(y+4.,1.95)*band(x,4.);
    if(s==2.)c+=a*.32*pool;
    if(s==3.)c+=a*.31*band(sy+6.6,1.35);
    if(s==4.)c+=a*(.18*halo+.43*band(r-3.52*zoom,.078));
    if(s==5.){
      float beam=sx-.62*sy+1.;
      c+=a*.44*smoothstep(-2.,-.75,beam)*(1.-smoothstep(.6,1.18,beam))*mix(.65,1.4,grit);
    }
    if(s==6.||s==7.||s==11.||s==15.||s==18.){
      float edge=abs(sx)-4.3;
      c+=mix(s==7.?secondary:a,a,smoothstep(-2.,2.,x))*.145*band(edge,.95)*(.3+.7*band(y+5.,3.));
    }
    if(s==8.||s==11.||s==16.||s==19.){
      c+=light*(.026+.074*grit)*smoothstep(2.,11.,r);
      if(s==8.||s==11.){
        vec2 st=p*2.2;
        float z=hash21(floor(st));
        float phase=fract(z+t*1.46);
        float rad=length(fract(st)-.5);
        c+=secondary*.082*band(rad-phase*.38,.027)*pow(1.-phase,2.)*haze;
      }
    }
    if(s==12.||s==13.)c+=secondary*(.068*pool+.038*halo);
    if(s==14.||s==9.)c+=secondary*.058*band(r-3.62,.21);
    if(s==17.){
      // Cooling flows follow the stone rather than repeating parallel lines.
      float outer=smoothstep(2.35,5.25,abs(x))*smoothstep(1.7,5.2,r);
      vec2 uv=q*.15+vec2(.14*powder,.035*wear);
      float vein=field(uv)*.64+field(uv*2.7)*.23+field(uv*8.4)*.13;
      float fissure=band(vein-.485,.008+.42*fwidth(vein));
      float fire=(.7+.3*sin(t*.4+7.*grit))*(.2+smoothstep(.17,.61,powder));
      c+=a*outer*(.12+fire*(2.3*fissure+.37*band(vein-.485,.074)))*band(r-5.,7.);
    }
    if(s==20.)c+=a*.19*band(sy+6.,.8);
    if(s!=8.&&s!=9.&&s!=14.&&s!=16.&&s!=17.){
      vec2 tile=abs(fract(p*.38+.5)-.5);
      vec2 width=max(fwidth(p*.38),vec2(.0002));
      vec2 seam=1.-smoothstep(vec2(.0001),width+.00065,abs(tile-.5));
      c*=1.-.065*max(seam.x,seam.y);
    }
    float etched=band(r-3.46*zoom,.008)+band(r-3.5*zoom,.008);
    if(s==4.||s==11.||s==13.||s==15.)c*=1.-.36*etched;
    c+=sky*(mist*.8)*smoothstep(3.,16.,r);
  }
  if(s!=0.){
    float fog=clouds(q*vec2(.101,.078)+.051*salt);
    vec3 aerosol=mix(accent,secondary,.6);
    float air=smoothstep(2.7,7.95,r);
    c+=aerosol*(.054+mist*.13)*air*smoothstep(.3,.82,fog)*(1.-smoothstep(8.,22.,r));
    float gloss=(1.-roughness)*(.3+.7*grit);
    c+=light*.012*gloss*band(y+2.35,1.8);
    if(s==8.||s==11.||s==6.||s==15.||s==20.)c+=light*.031*band(abs(sx)-3.72,.59)*gloss;
    if(s==16.||s==17.||s==14.)c+=light*.047*band(r-6.,1.4)*fog;
    if(s==12.||s==20.)c+=light*(s==12.?.23:.052)*smoothstep(5.,29.,r)*(.43+fog);
  }
  if(s==0.){
    vec3 foot=style==5.?stone*1.03:style==3.?stone*.85:stone*.57;
    c=mix(c,foot,smoothstep(4.,7.,r));
    c=mix(c,sky*.72,smoothstep(22.,88.,r));
  }
  else c=mix(c,sky+light*(s==9.?.47:s==12.?.34:s==20.?.065:s==16.||s==17.||s==14.?.092:.056),smoothstep(15.,52.,r));
  if(s!=0.)c=pvFadeFar(c,r);
`+xs,iM=Pn+ed+`
void main(){
  vec2 p=local.xz;
  float r=length(p),n=clouds(p*.083);
  vec2 ebb=vec2(p.x*.125,p.y*.84);
  float shear=field(ebb+vec2(.009*t,0.))-.5;
  float foam=field(ebb*2.36+vec2(.6*shear,t*.032));
  float wave=sin(7.5*r-t*1.2+20.*n+3.*shear+foam)*(1.-smoothstep(.08,.51,fwidth(r)));
  float chord=pow(.52+.20*wave+.26*foam,6.);
  float skim=band(p.x-.06+shear*.55,.65+abs(p.y)*.061);
  vec3 c=stone*.16+secondary*(.017+.018*shear+.035*foam*foam+.013*wave*band(r-3.72,.59));
  c+=mix(accent,secondary,.56)*skim*(.032+1.29*chord)*band(r-5.,8.);
  c+=accent*.11*chord*band(r-3.74,.17);
  c+=secondary*max(0.,shear)*.11*band(r-7.,3.);
  if(variant==9.){
    float roll=clouds(p*.162+n*.32);
    c=mix(sky*.41,accent*.74,smoothstep(.22,.82,.6*n+.4*roll));
    c*=.48+.52*smoothstep(3.,5.,r);
  }
  c=mix(c,sky+mix(accent,secondary,.54)*(variant==9.?.47:.092),smoothstep(6.,48.,r));
  c=pvFadeFar(c,r);
`+xs,nM=_s+Pn+`
void main(){
  float optics=eyeClearance(world);
  // A cylindrical layer has a finite silhouette when viewed from outside.
  // Feather the tangents in view space before compositing the mist.
  float cosine=dot(normalize(world.xz+.00001),normalize(world.xz-cameraPosition.xz+.00001));
  optics*=smoothstep(.11,.86,cosine);
  float y=local.y;
  vec2 uv=vec2(local.x+local.z*.54,y);
  y+=.12*(clouds(uv*.47)-.5);
  float n=clouds(uv*vec2(.108,.34)+salt*.13);
  float a=band(y-.16,.24+mist*.83)*smoothstep(.26,.755,n)*(.044*mist+.195*haze);
  vec3 glow=mix(accent,secondary,.66);
  if(variant==9.||variant==12.)a*=2.6;
  if(variant==4.||variant==13.||variant==5.){
    float width=variant==5.?1.:2.1;
    float u=local.x+y*(variant==5.?1.5:.28);
    a+=haze*(.13+.33*n)*band(u,width)*smoothstep(0.,2.8,y);
  }
  if(variant==8.)a+=.12*haze*band(y,.22);
  gl_FragColor=vec4(glow,optics*a*smoothstep(-.02,.24,y)*(1.-smoothstep(2.5,3.99,y)));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function sM(s,e,t,i){const n=t.variant,r=(x,g,p,b={})=>{const A=new Je({vertexShader:jy,fragmentShader:p,uniforms:e,side:ft,...b}),v=new Pe(g,A);return x.add(v),v},a=r(s,new ar(1,32,14),Jy,{side:wt,vertexShader:$x,depthWrite:!1,depthTest:!1});a.frustumCulled=!1,a.userData.isBackdrop=!0,a.renderOrder=-9999,a.material.userData.ownedTextures=[e.grain.value];const o=new ut;o.name="Floor & shadow catcher",s.add(o);const l=n===9||n===14,c=l?3.62:0;let h;(n===0||n===1)&&(h=r(s,Qy(),eM),h.userData.isBackdrop=!0);const u=()=>(l?new Hl(c,192):new Tt(180,180,10,10)).rotateX(-Math.PI/2),d=r(o,u(),tM,{side:Ri});d.position.y=-.012;const f=new Pe(u(),new ap({opacity:.34,depthWrite:!1,fog:!1}));if(f.position.y=-.01188,f.renderOrder=1,f.receiveShadow=!0,o.add(f),l){const x=new Pe(new zi(c,c-.026,.37,160,1,!0),new Ut({color:2631216,metalness:.65,roughness:.36}));x.position.y=-.197,o.add(x),r(o,new Tt(180,180).rotateX(-Math.PI/2),iM).position.y=-.36}const m=new ut;if(s.add(m),n)for(const x of i?[5.5]:[4.72,7.8]){const g=r(m,new zi(x,x,4.6,60,1,!0).translate(0,1.7,0),nM,{transparent:!0,side:wt,depthWrite:!1,blending:bn});g.renderOrder=3}return{backdrop:a,banks:m,receiver:o,reflectionRadius:c,cove:h}}const rM=`
varying vec3 world,local,N,ext,attr,cell;
attribute vec3 surface;
void main(){
  vec4 p=instanceMatrix*vec4(position,1.);
  local=p.xyz;
  world=(modelMatrix*p).xyz;
  ext=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
  N=normalize(mat3(instanceMatrix)*(normal/(ext*ext)));
  cell=position;
  attr=surface;
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,aM=_s+Pn+`
varying vec3 N,ext,attr,cell;
void main(){
  protectLens(world);
  float s=variant;
  vec3 p=local;
  vec3 key=mix(accent,secondary,attr.y);
  vec3 light=mix(accent,secondary,.55);
  float q=texture2D(grain,(p.xy+p.zy*vec2(.6,.4))*.24+salt*.17).r;
  float detail=texture2D(grain,(p.xy+p.zy*vec2(.4,.8))*.87).g;
  vec3 norm=normalize(N);
  vec3 E=normalize(-p+vec3(0.,2.,4.));
  float rim=pow(1.-abs(dot(E,norm)),3.);
  vec3 c;
  if(attr.x>0.){
    float pulse=s==19.?(.58+.42*sin(t*3.+p.x+sin(p.z))):1.;
    if(s==10.||s==15.)pulse*=.8+.2*sin(t*3.+p.x+p.z);
    c=key*attr.x*pulse;
    if(s==1.)c*=.6+.4*smoothstep(-7.,-4.,p.z);
  }else{
    float shading=.16+.55*max(0.,dot(norm,normalize(vec3(-.72,.59,.63))))+.21*max(0.,norm.y);
    float bounce=band(p.y,.62);
    float edge=pow(min(1.,max(max(abs(cell.x*cell.y),abs(cell.y*cell.z)),abs(cell.z*cell.x))*4.),13.);
    if(s==14.||s==16.||s==17.)edge=0.;
    float shine=pow(max(0.,dot(reflect(-E,norm),normalize(vec3(.16,.86,.54)))),10.);
    vec3 neutral=mix(vec3(.65),light,.32);
    c=neutral*attr.z*(shading*(.4+q+.25*detail)+.25*rim+.37*shine+.5*edge);
    c+=key*(.02*bounce+.034*rim+.018*edge);
    c*=.98+.24*(detail-.5)+.26*(q-.5);
    if(surfacePower>0.){
      // Object-aligned projection keeps horizontal surfaces and uprights equally detailed.
      vec2 uv=abs(norm.y)>.75?p.xz:(abs(norm.x)>.68?p.zy:p.xy);
      vec3 worn=texture2D(surfaceData,uv*.27).rgb;
      float pores=(worn.r-.45)*.55+dot(worn.gb-.5,vec2(.6,.25));
      c*=1.+pores*surfacePower;
      c+=light*.063*surfacePower*max(0.,worn.r-.42)*(bounce+rim+shine);
    }
    float seam=1.-smoothstep(.004,.015,abs(fract(p.y*.82+.41)-.5));
    if(s==5.||s==12.||s==20.)c*=1.-seam*.18;
    if(s==11.||s==13.||s==15.){
      float trace=pow(1.-clamp(abs(norm.y),0.,1.),2.)*pow(max(0.,rim),2.);
      c+=mix(accent,secondary,.55)*(.18*trace+.02*edge)*(.3+.7*detail);
    }
    if(s==2.)c+=sky*(.25+.46*shading);
    if(s==3.)c+=accent*(.42*band(p.y-.34,.17)+.073*band(p.y,.92))*(.5+q);
    if(s==5.){
      float a=p.x+1.79*p.y;
      float sun=smoothstep(.83,1.3,a)*(1.-smoothstep(3.,4.36,a));
      c*=.64+q*.5;
      c+=accent*(.59*sun+.21*band(p.x+2.42,.78))*(.43+.64*q+.27*detail);
    }
    if(s==11.||s==18.||s==7.||s==6.)c+=key*.052*(rim+.72*edge+.7*bounce);
    if(s==12.||s==13.)c+=accent*(.071*bounce+.1*edge+.086*max(0.,norm.x));
    if(s==17.)c+=accent*(1.12*max(0.,-norm.y)*bounce+.11*edge)*q;
  }
  float dist=length(p.xz);
  if(s==12.||s==20.){
    float moist=texture2D(grain,p.xy*.145+vec2(t*.012,p.z)).r;
    float damp=band(p.y,.62+moist*.54);
    c=mix(c,sky+light*(s==12.?.41:.096),damp*.65);
  }
  float f=1.-exp(-pow(max(0.,dist-4.)*mist*(s==12.?.41:.119),1.45));
  vec3 air=sky+light*band(p.y,.87)*(s==12.?.39:.085);
  c=mix(c,air,clamp(f,0.,.99));
`+xs,oM=`
attribute vec3 surface;
varying vec3 world,attr;
varying vec2 coord;
void main(){
  coord=uv*2.-1.;attr=surface;
  vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
  world=p.xyz;
  gl_Position=projectionMatrix*viewMatrix*p;
}`,lM=_s+`
varying vec2 coord;varying vec3 world,attr;
uniform vec3 accent,secondary;uniform float haze;
void main(){
  float clearance=eyeClearance(world);
  float a=abs(coord.y);
  float v=(exp(-a*5.2)*.8+exp(-a*13.)*.2)*(1.-smoothstep(.76,1.,abs(coord.x)));
  gl_FragColor=vec4(mix(accent,secondary,attr.y),attr.x*v*(.59+haze)*clearance);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Fs=Math.PI,ks=(s,e,t)=>new I(s,e,t),cM=ks(1,0,0);function hM(s,e,t,i){const n=new ut;n.name="Architecture",s.add(n);const r=[],a=[],o=[],l=[];let c=t*203+93;const h=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296;function u(v,M,y,w,_,T,R){const L=w!=null&&w.isQuaternion?w:new Yt().setFromEuler(new Hi(...w||[0,0,0],"YXZ"));v.push([new Ue().compose(ks(...M),L,ks(...y)),_,T,R])}function d(v,M,y,w,_,T,R=.08,L,D=.5){u(r,[v,M,y],[w,_,T],L,0,D,R)}function f(v,M,y,w,_,T,R=4,L=0,D){u(t===8||t===19||t===20&&w<.08?o:r,[v,M,y],[w,_,T],D,R,L,0)}function m(v,M,y,w=3,_=0,T=.22,R=y){const L=ks(...v),D=ks(...M),U=L.clone().lerp(D,.5).toArray(),C=L.distanceTo(D),N=new Yt().setFromUnitVectors(cM,D.sub(L).normalize());u(r,U,[C+y*.24,y,R],N,w,_,w<=0?.16:0),T&&u(a,[U[0],U[1],U[2]+R*.58],[C*1.16,T*4,.01],N,.25+T*.23,_,0)}function x(v,M,y,w,_=0,T=0,R=0,L=0,D=96,U=Fs){(t===2||t===13)&&(D=36),t===4&&M>2&&(D=46),t===10&&(D=31);const C=2*v*Math.tan(U/D)*1.006;for(let N=0;N<D;N++){const z=U*((N+.5)*2/D-1),X=v*Math.sin(z);u(r,[X,M+L*X,R-v*Math.cos(z)],[C,w,y],[0,-z,Math.atan(L*Math.cos(z))],_,T,.125)}}function g(v,M,y,w,_,T,R,L=!0,D=.15){for(const U of[-1,1]){const C=U*M,N=U*(M-w);m([C,-.15,v],[N,y,v],_,0,T,0,_*1.75),m([C-U*_*.36,.005,v+_*.9],[N-U*_*.36,y-.05,v+_*.9],R,4,T,D),_>.13&&(d(C,.15,v,_+.08,.3,_*2,.24),f(C,.068,v+_*1.02,_,.042,.024,4,1-T))}L&&(d(0,y,v,2*(M-w)+_,_,_*1.75,.12),m([-M+w,y-_*.39,v+_*.9],[M-w,y-_*.39,v+_*.9],R,3.8,T,D*.85))}function p(){const v=i?178:296,M=[],y=[];for(let T=0;T<2;T++){const R=T?31:16,L=M.length/3;for(let D=0;D<=v;D++){const U=2*Fs*(D%v)/v,C=Math.sin(U),N=-Math.cos(U),z=.83+.2*Math.sin(13*U+T*2)+.118*Math.cos(23*U-T)+.061*Math.sin(67*U+T)+.048*Math.cos(131*U),X=.06+Math.min(.94,Math.pow(Math.abs(C+.085*T),1.51)*3.3),Q=R*(T?.2:.13)*X*z,q=R*(1+.07*Math.sin(U*7+T)+.018*Math.cos(U*47));if(M.push(C*q,Q,N*q,C*q*.819,Q*(.48+.115*Math.sin(32*U))-.065,N*q*.819,C*q*.61,-.58,N*q*.61),D===v)continue;const W=L+3*D;y.push(W,W+1,W+3,W+3,W+1,W+4,W+1,W+2,W+4,W+4,W+2,W+5)}}const w=new Qe;w.setAttribute("position",new Ke(M,3)),w.setIndex(y),w.computeVertexNormals();const _=new Pe(w,new Je({uniforms:e,side:ft,vertexShader:`varying vec3 world,local,nrm;
        void main(){local=position;world=(modelMatrix*vec4(position,1.)).xyz;nrm=normal;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,fragmentShader:_s+Pn+`
      varying vec3 nrm;
      void main(){
        protectLens(world);
        float r=length(local.xz);
        vec2 st=(local.xz+local.y*vec2(.34,-.67));
        vec2 uv=st*.112;
        float strata=field(uv)*.6+field(st*.384)*.28+field(st*1.03)*.12;
        float fold=abs(2.*field(st*vec2(.65,.32)+strata*.61)-1.);
        float flakes=texture2D(surfaceData,uv*3.4).x;
        float crag=abs(dot(normalize(nrm),normalize(vec3(-.84,.13,.69))));
        float slope=1.-abs(nrm.y);
        float altitude=local.y/max(1.,r);
        float snow=smoothstep(.058,.136,altitude+.085*(strata-.51)-.053*slope-.028*fold);
        float slopes=smoothstep(.20,.84,crag+strata*.56-.17);
        float reflection=.065*(.3+1.5*fold)*slopes+.22*snow*(.3+slopes);
        float dim=.54+.68*(flakes-.46)+strata*.61;
        vec3 shale=mix(vec3(.39,.46,.68),secondary,.42);
        vec3 c=sky*.35+shale*dim*(.008+reflection);
        if(variant==17.){
          float fissure=band(strata+.15*fold-.49,.012);
          c=sky*.45+vec3(.11,.065,.064)*slopes*dim;
          c+=accent*(.057*slopes+.54*fissure*max(0.,1.1-local.y))*smoothstep(.15,.43,fold);
        }
        float atm=smoothstep(14.,29.,r);
        vec3 waterline=mix(sky,mix(secondary,accent,.37),variant==17.?.16:.13);
        c=mix(c,waterline,.42*atm+.43*band(local.y,.47+.51*strata));
        c+=mix(secondary,accent,.72)*band(local.y-.06,.24)*(.18+.21*mist)*(.31+strata);
      `+xs}));_.userData.isBackdrop=!0,_.name="Ridge line",n.add(_)}switch(t){case 1:d(0,2.48,-4.75,7.45,.115,4.35,.032),f(0,2.4,-4.75,7.2,.06,4.18,2.32,.08);for(const v of[-1,1])d(v*3.86,2.47,-4.75,.026,.13,4.9,.26);break;case 2:for(let v=0;v<3;v++)x(7.7+v*.5,2.42+v*.41,2.4,.385,0,.28,-1.7,-.105),x(6.6+v*.5,2.25+v*.41,.12,.038,2,.25,-1.7,-.105);for(const v of[-1,1])for(let M=0;M<30;M++){const y=M*.123,w=v*(5.2+.65*Math.sin(M*.155));d(w,y,-4,1.24,.125,6,.73,[0,.25*v,0])}break;case 3:for(let v=-13;v<=13;v++)d(v*1.47,3.25,-6.84,1.463,5.75,.34,.048+h()*.012),d(v*1.47,.112,-6.8,1.464,.29,.4,.04);m([-19,.32,-6.56],[19,.32,-6.56],.036,5,0,.64);for(let v=0;v<72;v++)f(h()*17-8.5,.32,-6.51,.018+h()*.14,.028,.011,4,.58);break;case 4:x(3.52,-.003,.039,.022,5,.05),x(3.57,-.006,.007,.012,2.7,.32);for(let v=0;v<70;v++){const M=v/70*2*Fs;f(3.47*Math.sin(M),-.004,3.47*Math.cos(M),.007,.01,v%5?.033:.071,2,.04,[0,M,0])}x(2.62,3.81,.8,.42,0,.86,-4),x(2.23,3.64,.034,.022,1.3,1,-4);break;case 5:for(let v=-6;v<=9;v++){const M=v*1.88-1.42+(v<0?-1.06:0);d(M,3.46,-6.33,1.865,7,.84,.151+h()*.087,[0,v<0?.08:0,0],.17);for(let y=0;y<4;y++)for(const w of[-1,1])d(M+w*.73,.43+y*1.46,-5.904,.034,.034,.016,.034)}m([-2.58,0,-6.64],[-2.58,6,-6.64],.47,5.4,.12,1.05),m([-2.38,0,-5.9],[-2.38,5.3,-5.9],.029,2.3,.15,.41);break;case 6:{const v=[[-3.86,0,-5.9],[-3.86,2.93,-5.9],[3.91,2.45,-4.9],[3.91,0,-4.9]];for(let M=0;M<3;M++)m(v[M],v[M+1],.122,0,.1,0),m(...v.slice(M,M+2).map(([y,w,_])=>[y,w,_+.077]),.047,5.9,.68,.39);for(const M of[-1,1])f(M*3.86,.006,-5,.04,.018,2.2,3,.02);break}case 7:for(const v of[-1,1]){const M=v*4.29,y=v<0?.98:.03;d(M,1.35,-5.15,.42,3.26,1.78,.061,[0,v*.49,-v*.058],y),m([M-v*.51,0,-4.52],[M-v*.34,2.87,-4.52],.115,4,y,.69),m([M-v*.56,0,-4.46],[M-v*.39,2.9,-4.46],.036,6,.45,.16),d(v*5,.24,-3,1.14,.47,7.6,.083),f(v*4.39,.47,-3,.024,.027,7.5,2,y)}break;case 8:m([-21,.073,-9.6],[21,.073,-9.6],.042,5,.37,.67),m([-21,.073,9.6],[21,.073,9.6],.042,5,.37,.67);for(let v=0;v<(i?164:360);v++){const M=v%3===0?-1:1,y=h()*25-12.5,w=.6+h()*5;f(y,w/2,M*(-6.5-h()*6),.002+h()*.008,w,.002,h()*.62,.84),f(y,.032,M*-8.7,.015+h()*.043,.061,.042,3.2,.3)}break;case 9:x(3.608,-.077,.039,.017,.97,.56);break;case 10:for(let v=0;v<10;v++){const M=v<5?1.27+.066*v:2.08+.034*v;x(8+.025*v,M,.092,v===5||v===0?.077:.018,v===5||v===0?6.7:1.22,v<5?.98:0,0,-.145,68,1.4)}x(8.63,1.66,.45,1.58,0,.62,0,-.145,72,1.4),x(7.92,.17,.052,.025,1.62,0,0,0,64,1.4);break;case 11:for(let v=0;v<9;v++)g(-3.59-v*3.7,3.92,3.01,.04,.47,.02,.035,!0,.22);for(const v of[-1,1])d(v*4.86,2.07,-13,.37,5.27,38,.065),f(v*3.92,.012,-13,.044,.022,38,2,.89);x(3.36,-.005,.014,.014,2,1);break;case 12:for(let v=0;v<(i?74:170);v++){const M=(h()-.5)*53,y=-(4.8+h()*31),w=.73+8*h()**2,_=.32+h()*.92;Math.abs(M)<2.57-y*.087||(d(M,w/2,y,_,w,_*.72,.042+h()*.15,[0,.37,0]),v%3===0&&f(M-_*.36,w/2,y+_*.56,.012,w,.016,1.4,.24))}break;case 13:for(let v=0;v<4;v++){const M=3.12+v*.72;x(M,3.16-v*.12,.69,.44,0,.3,-1.9,-.036),x(M-.32,2.93-v*.12,.066,.028,v%2?1.8:3.1,.14,-1.9,-.036)}for(let v=0;v<14;v++){const M=v/14*2*Fs;if(Math.abs(Math.sin(M))<.35)continue;const y=5.28*Math.sin(M),w=-5.28*Math.cos(M)-1.9;d(y,1.35,w,.51,3.08,.75,.17,[.32,-M,0],.15),f(y+.26*Math.cos(M),1.35,w+.26*Math.sin(M),.037,3.08,.091,2,.25,[.32,-M,0])}x(3.5,-.006,.024,.016,1.35,.48);break;case 14:case 16:p(),x(t===14?3.62:3.48,t===14?-.094:-.005,.024,.019,1.9,t===14?.093:.86);break;case 15:for(let v=0;v<10;v++)g(1.34-v*3.82,4.25,3.23,1.1,.52,v%3?.14:.94,.038,!0,.17);for(const v of[-1,1])for(let M=0;M<21;M++){const y=4.62-h()*.52;M<11?f(v*y,.14+M*.232,-14,.029,.012+.042*h(),38,1.8+h(),h()>.51?.95:0):f(v*(M-11)*.29,3.45,-14,.026,.035,38,1.98,M%3?.93:0)}x(3.43,-.006,.011,.014,1.64,.1);break;case 17:{p();for(let v=0;v<68;v++){const M=v%2===0?-1:1,y=h()*28-15,w=M*(4.4+h()*2.9+.3*Math.cos(2*y)),_=h(),T=.35+_*_*(.66+.77*Math.sin(.63*y)+1.2*h());u(l,[w,T*.12-.05,y],[.19+_*.67,T,.38+.29*h()],[.19*h(),.5*h(),M*(.22+.33*_)],0,.1,.071+h()*.05)}break}case 18:for(let v=0;v<11;v++){const M=1.4-v*3.2;for(const y of[-1,1]){const w=y*4.54;d(w,1.6,M,1.47,3.76,.32,.11,[0,0,-y*.344],.26),m([w-y*1.24,0,M+.19],[w-y*.09,3.25,M+.19],.047,4.7,v%2?.9:.02,.34),m([w-y*.09,3.25,M+.19],[w+y*1.33,2.73,M+.19],.032,2.8,v%2?.91:0,.14),f(w-y*.19,.13,M+.17,1.46,.036,.034,3,.96)}}break;case 19:for(const v of[-1,1])for(let M=0;M<(i?85:180);M++){const y=(M%3===0?1:-1)*(.5+h()*33),w=v*(4+h()*3+.54*Math.sin(y*.6)),_=.19+(1.84+.92*Math.cos(y*.54))*h();u(o,[w,_/2,y],[.049,_,.049],void 0,0,.4,.15),f(w,_+.048,y,.034,.13+h()*.37,.034,3,h()),M%7===0&&f(w,_/2,y,.052,_,.052,1.04,.83)}break;case 20:d(.35,2.66,-3.8,13.8,.37,8.75,.14,[0,0,-.069],.2);for(let v=0;v<17;v++)d(.35,2.476,-7.8+v*.51,13.8,.028,.012,.056,[0,0,-.069]);for(const v of[-1,1])d(v*4.4,1.35,-4.64,.57,3.45,1.3,.132,[0,.23,v*.28],.26),m([v*4.37,.03,-3.92],[v*3.66,2.57,-3.92],.035,3,0,.18);m([-9,.02,-6],[9,.02,-6],.05,3,.06,.22);for(let v=0;v<67;v++){const M=h()*38-19,y=.14+h()**2*1.25,w=-12-h()*15;d(M,y*.5,w,.44,y,.52,.034);for(let _=0;_<6;_++)f(M+h()*.33-.165,h()*y,w+.27,.04,.028,.018,h()*2.2,.15)}break}const b={1:10,5:14,6:14,7:12,11:24,12:19,15:12,18:28,20:25}[t];if(b){const v=new Ue().makeRotationY(Fs);(t===15||t===18)&&v.setPosition(0,0,2.6);for(const M of[r,a,o])for(const[y,w,_,T]of M.slice()){const R=y.elements[14];R>-.3||R<-b||(t===12||t===20)&&Math.abs(y.elements[12])>13||M.push([new Ue().multiplyMatrices(v,y),w,_,T])}}function A(v,M,y,w=!1){if(!v.length){M.dispose();return}const _=new Je(w?{uniforms:e,vertexShader:oM,fragmentShader:lM,side:ft,transparent:!0,blending:bn,forceSinglePass:!0,depthWrite:!1}:{uniforms:e,vertexShader:rM,fragmentShader:aM}),T=new ds(M,_,v.length),R=new Float32Array(v.length*3);v.forEach(([L,D,U,C],N)=>{T.setMatrixAt(N,L),R.set([D,U,C],3*N)}),M.setAttribute("surface",new os(R,3)),T.name=y,w&&(T.renderOrder=4),n.add(T)}if(l.length){const v=new zi(.56,.71,1,6,1),M=v.getAttribute("position");for(let y=0;y<M.count;y++)M.setY(y,M.getY(y)+.29*M.getX(y)-.23*M.getZ(y));v.computeVertexNormals(),A(l,v,"Basalt · fault line")}return A(r,new Gi,"Shell, strips & fixtures"),A(o,new Tt,"Luminous filaments"),A(a,new Tt,"Optical diffusion",!0),n}function uM(s){const e=vl[s.preset],t=new re(s.background),i=new re(s.ringColor),n=new hs,r=new re(e.fill),a=e.variant===0&&e.id==="duo-studio",o=e.id==="rosso-studio",l=new re(16120063);n.background=t.clone().multiplyScalar(.14).addScalar(.024);function c(u,d,f,m,x,g=.25,p=0){const b=new Pe(new Tt(d,f),new Je({uniforms:{radiance:{value:m.clone().multiplyScalar(x*e.power)},edge:{value:g}},side:ft,vertexShader:"varying vec2 p; void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform vec3 radiance;uniform float edge;
        void main(){
          float across=mix(1.,.04+.96*smoothstep(0.,.94,p.y),edge);
          float endCap=1.-.6*smoothstep(.33,.51,abs(p.x-.5));
          gl_FragColor=vec4(radiance*across*endCap,1.);
        }`}));b.position.set(...u),b.lookAt(0,1,0),b.rotateZ(p),n.add(b)}if(e.id==="hdri")return c([1.25,5.75,-1.52],5.5,6.6,l,1.25,.78),c([-4.4,2.38,1.1],1.28,5.2,l,2.27,.64),c([4.3,1.9,-2.05],1.36,5.55,l,1.89,.93),c([0,-3.3,.1],22,22,new re(s.groundColor),.48,.3),n;const h=a?new re(14136814):l;if(c([-.75,6,0],4.7,10,h,a?2.1:4.6,.87),c([3.8,5.5,-1],.46,8,a?r:l,7.5,.25),c([-5.8,3.8,0],12,1.95,a?i:l,a?8:5.7,.96,.035),c([-5.75,2.1,0],10,.17,i,8,.28,.04),c([6.7,2.55,-1],12,1.4,r,a?11:3.85,.95,-.07),c([6.6,1.48,-1],9,.16,r,7,.1,-.07),c([0,2.35,-7],14,.85,i,6.1,.76),c([-2,2.1,7],5.4,1.65,o?l:r,2.6,.9,-.08),c([4,1.9,6.9],.5,4,l,4,.65),c([0,-3.15,.2],25,25,new re(s.groundColor).addScalar(.048),.52,.3),c([-7,.41,-1.7],4.6,1.3,l,.34,.7),c([5.4,.42,3.8],1.3,2.1,r,.86,.92),c([6.7,.42,-2.5],4.8,1.75,l,.47,1),c([.6,.3,7.9],10,1.28,l,.15,.78),e.effect==="beam"&&c([-4,2.4,-5.2],1.2,6,i,12,.5),e.effect==="speed")for(let u=0;u<4;u++)c([0,3.65+u*.62,-6],15,.14,u%2?r:i,9,.1);return n}function dM(){let s=193;const e=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,t=new Uint8Array(256*256*4),i=[4,8,16,32,64,128].map(a=>({k:a,data:Float32Array.from({length:a*a},e)})),n=(a,o,l)=>a+(o-a)*l*l*(3-2*l);for(let a=0;a<65536;a++){let o=0,l=.52;for(const{k:c,data:h}of i){const u=a%256/256*c,d=(a>>8)/256*c,f=u|0,m=d|0,x=(f+1)%c,g=(m+1)%c;o+=l*n(n(h[m*c+f],h[m*c+x],u-f),n(h[g*c+f],h[g*c+x],u-f),d-m),l*=.5}t[4*a]=o*255,t[4*a+1]=e()*255,t[4*a+2]=e()*255,t[4*a+3]=255}const r=new En(t,256,256);return r.wrapS=r.wrapT=Ci,r.magFilter=ot,r.minFilter=li,r.generateMipmaps=!0,r.needsUpdate=!0,r}function fM(s,e){const t=new Lp;Qe.prototype.copy.call(t,new Tt(1,1));const i=e?540:1440;let n=8411;const r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;t.setAttribute("seed",new os(Float32Array.from({length:i*4},r),4)),t.instanceCount=i;const a=new Je({uniforms:s,depthWrite:!1,transparent:!0,blending:bn,side:ft,forceSinglePass:!0,vertexShader:`
    uniform float t, mode, amount, reach, rise, salt;
    uniform vec3 accent, secondary;
    attribute vec4 seed;
    varying vec2 coord;varying vec3 col;
    void main(){
      coord=uv*2.-1.;
      vec4 f=fract(seed+vec4(.345,.023,.953,.33)*salt);
      float az=f.x*6.2831853;
      float radius=(3.+pow(f.y,1.4)*7.5)*max(reach,.82);
      vec3 p=vec3(sin(az)*radius,0.,cos(az)*radius);
      float phase=t*(.125+.23*f.y)+f.z*100.;
      float amp=1.,size=.004+.012*f.w*f.w;
      vec3 velocity=vec3(.01,.02,0.);
      if(mode==1.) {
        float cycle=fract(f.z-t*(.8+f.w*.43));
        p.y=cycle*7.*rise;p.x+=.048*p.y;
        size=.0025+.0045*f.y;
        velocity=vec3(.012,.19+.42*f.w,0.);
        amp=.22+.65*f.w;
      } else if(mode==2.) {
        float cycle=fract(f.z+t*(.07+.14*f.w));
        p.y=cycle*cycle*4.5*rise+.045;
        p.x+=sin(phase*3.)*.28+cycle*.6;p.z+=cos(phase*6.)*.11;
        velocity=vec3(.015,.018+.058*f.w,0.);
        amp=sin(cycle*3.14159)*3.2;
      } else if(mode==3.) {
        p.y=.12+f.w*f.w*3.3*rise;
        p.x=mod(24.*f.x+t*(2.+f.z*5.),24.)-12.;p.z=sign(p.z)*(4.+f.y*6.);
        velocity=vec3(.4+f.y*1.35,.03,0.);
        size=.005+.005*f.w;amp=1.5;
      } else {
        p.y=(.08+f.z*f.z*5.)*rise+.16*sin(phase);
        p.xz+=vec2(cos(phase),sin(phase*1.25))*.45;
        velocity=vec3(0.);amp=.94;
      }
      vec4 mv=viewMatrix*vec4(p,1.);
      float z=length(cameraPosition)-length(cameraPosition-p);
      float fade=(1.-smoothstep(-2.,3.,z))*smoothstep(.0,.13,p.y);
      vec2 dir=(mat3(viewMatrix)*velocity).xy;
      vec2 along=normalize(dir+vec2(.00003,.00002));
      mv.xy+=vec2(along.y,-along.x)*position.x*size+along*(length(dir)+size)*position.y;
      gl_Position=projectionMatrix*mv;
      float shimmer=.58+.42*sin(phase*5.);
      vec3 ink=mode==2.?mix(accent,vec3(1.,.41,.03),.46):mix(accent,secondary,f.w);
      col=ink*(shimmer*amp*fade*min(1.,amount*5.));
    }`,fragmentShader:`
      varying vec2 coord; varying vec3 col;
      void main(){
        float q=dot(coord,coord);
        if(q>1.) discard;
        gl_FragColor=vec4(col,exp(-q*3.4));
      }`}),o=new Pe(t,a);return o.frustumCulled=!1,o.renderOrder=5,o.userData.maxCount=i,o}const pM=s=>new URL(Object.assign({"../surfaces/concrete_floor_02.webp":Zy,"../surfaces/metal_plate_02.webp":$y})[`../surfaces/${s}.webp`],import.meta.url).href,mM={rain:1,embers:2,speed:3,aurora:4,beam:5,tide:6,signal:7,mist:8},Xt=s=>({value:s}),gM={6:1.23,7:1.32,20:1.13};function vM(s,e=!1){const t=vl[s.preset],i=new ut,n=dM(),r=g=>Xt(new re(g)),a={variant:Xt(t.variant),grain:Xt(n),surfaceData:Xt(n),surfacePower:Xt(0),t:Xt(0),mode:Xt(mM[t.effect]||0),sky:r(s.background),stone:r(s.groundColor),accent:r(s.ringColor),secondary:r(t.fill),salt:Xt(0),haze:Xt(0),mist:Xt(0),roughness:Xt(.2),reach:Xt(1),rise:Xt(1),amount:Xt(0),zoom:Xt(1),style:Xt(["carbon-studio","rosso-studio","polar-studio","duo-studio","hdri"].indexOf(t.id)+1)},o=sM(i,a,t,e),l=hM(i,a,t.variant,e),c=jx(t.variant);let h=!0;const u=!c||typeof document>"u"?Promise.resolve():new Iu().loadAsync(pM(c)).then(g=>{if(!h){g.dispose();return}g.wrapT=g.wrapS=Ci,g.anisotropy=e?2:4,g.needsUpdate=!0,o.backdrop.material.userData.ownedTextures.push(g),a.surfaceData.value=g,a.surfacePower.value=c==="metal_plate_02"?.85:1}).catch(()=>{});o.backdrop.material.addEventListener("dispose",()=>{h=!1}),i.rotation.y=ld[t.camera].azimuth*Math.PI/180;const d=fM(a,e);i.add(d);let f=0,m;const x=["aurora","speed","tide","signal","embers"].includes(t.effect);return{group:i,rig:l,...o,ready:u,isCinema:!0,floorVisible:!1,usesCachedReflection:!0,maps:{normalMap:n},atmosphere:d,createProbe:uM,probeSignature:g=>[t.id,g.ringColor,g.background,g.groundColor].join("|"),get phase(){return f},restorePhase(g,p){m=p,f=g,a.t.value=g},update(g,p,b={}){const v=b.reducedMotion&&!b.recording?0:g.speed;b.recording?f=p*v:m!==void 0&&(f+=Math.max(0,Math.min(.1,p-m))*v),m=p,a.t.value=f,a.accent.value.set(g.ringColor),a.sky.value.set(g.background),a.stone.value.set(g.groundColor);const{xz:M,y}=Zx(t.variant,g,b),w=gM[t.variant]||1;l.scale.set(M,y,M*w),o.cove&&o.cove.scale.set(Math.max(1.38,M),Math.max(1.2,y),Math.max(1.38,M)),o.banks.scale.set(Math.min(1.5,M),Math.min(1.36,y),Math.min(1.5,M)),o.banks.visible=g.weather+g.fog>0,a.mist.value=g.fog,a.haze.value=g.weather,a.roughness.value=g.floorRoughness,a.salt.value=g.seed%197*.051,a.reach.value=g.spread,a.rise.value=g.height,a.amount.value=g.particles,a.zoom.value=l.scale.x;const _=b.quality==="fluid";return d.geometry.instanceCount=Math.round(d.userData.maxCount*g.particles*(_?.46:1)*(t.effect==="rain"?1:.58)),d.visible=d.geometry.instanceCount>0&&(!b.inspection||b.inspection.view==="pbr"),v>0&&(d.visible||g.weather>.001||x)}}}const xo={...Object.fromEntries(cd.map(s=>[s.id,vM])),ring:Ey,rain:Ay,"velocity-lines":Ry,"amber-halo":Fy,water:Hy,cloud:Wy,aurora:Zh,dust:Zh};function _M(s,e=!1,t){var i;return((i=xo[s.preset])==null?void 0:i.call(xo,s,e,t))||null}class xM{constructor(e,t=[]){this.root=e,this.clips=t.filter(i=>i.duration>0&&i.tracks.length),this.mixer=new jp(e),this.config=null,this.time=0,this.action=null,this.ended=!1,this.metadata=this.clips.map((i,n)=>({index:n,name:i.name||`Animazione ${n+1}`,duration:i.duration}))}get duration(){var e;return((e=this.clips[this.index])==null?void 0:e.duration)||0}get cursor(){return this.duration?this.time/this.duration:0}setState(e){const t=hd(e),i=this.config,n=Math.min(t.clip,Math.max(0,this.clips.length-1)),r=n!==this.index;return r&&(this.mixer.stopAllAction(),this.index=n,this.action=this.clips[n]?this.mixer.clipAction(this.clips[n]):null,this.action&&(this.action.reset().setLoop(du,1).play(),this.action.clampWhenFinished=!0,this.action.paused=!0)),this.config=t,r||!i||i.cursor!==t.cursor?this.seek(t.cursor*this.duration):t.playing&&!i.playing&&this.time>=this.duration&&this.seek(0),(!i||i.playing!==t.playing||i.loop!==t.loop)&&(this.ended=!1),r||!i||i.cursor!==t.cursor}seek(e){this.action&&(this.time=Math.min(this.duration,Math.max(0,Number.isFinite(e)?e:0)),this.action.enabled=!0,this.action.time=this.time,this.mixer.update(0),this.root.updateMatrixWorld(!0),this.ended=!1)}sample(e,t=(i=>(i=this.config)==null?void 0:i.loop)()){this.seek(t&&e>this.duration?e%this.duration:e)}update(e){var i;if(!this.action||!((i=this.config)!=null&&i.playing)||this.ended)return{moving:!1,ended:!1};const t=this.time+Math.max(0,e)*this.config.speed;return this.sample(t),this.ended=!this.config.loop&&t>=this.duration,{moving:!0,ended:this.ended}}dispose(){this.mixer.stopAllAction(),this.mixer.uncacheRoot(this.root),this.action=null}}const yM={none:0,rim:1,scan:2,spectral:3,hologram:4,contour:5,wire:6,glitch:7,dissolve:8};function MM(){return{pvFxEnabled:{value:0},pvFxMode:{value:0},pvFxTime:{value:0},pvFxIntensity:{value:.7},pvFxSolid:{value:1},pvFxDensity:{value:.5},pvFxColor:{value:new re("#e4eeff")},pvFxAxis:{value:new I(0,1,0)},pvFxCenter:{value:new I},pvFxSpan:{value:1},pvFxWorldToProduct:{value:new Ue}}}const $h=`
uniform float pvFxEnabled, pvFxMode, pvFxTime, pvFxIntensity, pvFxSolid, pvFxDensity, pvFxSpan;
uniform vec3 pvFxColor, pvFxAxis, pvFxCenter;
uniform mat4 pvFxWorldToProduct;
varying vec3 vFxPosition, vFxView, vFxNormal;
float fxHash(vec2 p) { return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
`;function SM(s,e){return Object.assign(s.uniforms,e),s.vertexShader=$h+s.vertexShader,s.vertexShader=s.vertexShader.replace("#include <project_vertex>",`
    #include <project_vertex>
    vec4 fxWorld = vec4(transformed,1.0);
    #ifdef USE_BATCHING
      fxWorld = batchingMatrix * fxWorld;
    #endif
    #ifdef USE_INSTANCING
      fxWorld = instanceMatrix * fxWorld;
    #endif
    fxWorld = modelMatrix * fxWorld;
    vFxPosition = ((pvFxWorldToProduct * fxWorld).xyz - pvFxCenter) / pvFxSpan;
    vFxView = mvPosition.xyz;
    #if defined(STANDARD) || defined(USE_ENVMAP) || defined(USE_SKINNING)
      vFxNormal = transformedNormal;
    #else
      vFxNormal = normalMatrix * normal;
    #endif
    if (pvFxEnabled > 0.5 && pvFxMode > 6.5 && pvFxMode < 7.5) {
      float stripe = floor(dot(vFxPosition,pvFxAxis)*26.0);
      float beat = floor(pvFxTime*9.0);
      float gate = step(.85,fxHash(vec2(stripe,beat)));
      gl_Position.x += gate * (fxHash(vec2(beat,stripe))-.5) * .07 * pvFxIntensity * gl_Position.w;
    }
  `),s.fragmentShader=$h+s.fragmentShader,s.fragmentShader=s.fragmentShader.replace("#include <alphahash_fragment>",`
    #include <alphahash_fragment>
    vec3 fxEmission = vec3(0.0);
    float fxShade = 1.0;
    if (pvFxEnabled > 0.5) {
      float power = pvFxIntensity;
      float facing = abs(dot(normalize(vFxNormal),normalize(-vFxView)));
      float edge = pow(1.0-clamp(facing,0.0,1.0),2.4);
      float q = dot(vFxPosition,pvFxAxis);
      float phase = pvFxTime / ${Mn.toFixed(1)};
      float coverage = pvFxSolid;
      vec3 emission = vec3(0.0);
      float shade = 1.0;
      if (pvFxMode > .5 && pvFxMode < 1.5) {
        emission = pvFxColor * edge * 2.6;
        shade = .55;
        coverage = max(coverage,edge);
      } else if (pvFxMode < 2.5 && pvFxMode > 1.5) {
        float band = 1.0-smoothstep(.008,.06,abs(fract(q*.7-phase)-.5));
        emission = pvFxColor * (band*2.8+edge*.12);
      } else if (pvFxMode < 3.5 && pvFxMode > 2.5) {
        vec3 spectrum = .5+.5*cos(6.28318*(facing*1.35+vec3(0.0,.33,.67)));
        emission = mix(spectrum,pvFxColor,.3)*(.15+edge*1.8);
        shade = .65;
      } else if (pvFxMode < 4.5 && pvFxMode > 3.5) {
        float lines = smoothstep(.2,.6,fract(q*(55.0+pvFxDensity*80.0)-phase*3.0));
        float sweep = pow(.5+.5*sin(q*12.0-phase*12.56636),18.0);
        emission = pvFxColor*(edge*1.8+lines*.35+sweep*.65);
        coverage *= mix(1.0,.3+lines*.4+edge*.3,power);
        shade = .18;
      } else if (pvFxMode < 5.5 && pvFxMode > 4.5) {
        float curve = q*(9.0+pvFxDensity*20.0)+sin(vFxPosition.x*6.0+phase*6.28318)*.45+sin(vFxPosition.z*8.0)*.2;
        float line = abs(fract(curve)-.5);
        float aa = max(fwidth(curve),.015);
        emission = pvFxColor*(1.0-smoothstep(.025,.025+aa,line))*1.9;
        shade = .45;
      } else if (pvFxMode < 6.5 && pvFxMode > 5.5) {
        shade = .32;
      } else if (pvFxMode < 7.5 && pvFxMode > 6.5) {
        float stripe = floor(q*26.0);
        float hit = step(.85,fxHash(vec2(stripe,floor(pvFxTime*9.0))));
        emission = pvFxColor*(hit*1.4+edge*.25);
        shade = 1.0-hit*.65;
      } else if (pvFxMode > 7.5) {
        float grain = .5+.25*sin(dot(vFxPosition,vec3(19.0,13.0,7.0)))+.25*sin(dot(vFxPosition,vec3(-7.0,29.0,17.0)));
        float threshold = (.5-.5*cos(phase*6.28318))*1.12-.06;
        float remaining = grain-threshold;
        if (remaining < 0.0 && power > .001) discard;
        emission = pvFxColor*(1.0-smoothstep(0.0,.07,remaining))*3.0;
      }
      // Ordered coverage gives an inexpensive see-through point sculpture while
      // retaining the original opaque / alpha-mask / blended material policies.
      float dither = mod(gl_FragCoord.x,4.0)*.25 + mod(gl_FragCoord.y,4.0)*.0625;
      if (coverage < 1.0 && coverage <= dither) discard;
      fxShade = mix(1.0,shade,power);
      fxEmission = emission*power;
    }
  `),s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = outgoingLight * fxShade + fxEmission;
#include <opaque_fragment>`),s}function bM(s,e){const t=s.onBeforeCompile,i=s.customProgramCacheKey;return s.onBeforeCompile=function(n,r){t.call(this,n,r),SM(n,e)},s.customProgramCacheKey=function(){return`${i.call(this)}|pv-object-fx-v1`},s.needsUpdate=!0,()=>{s.onBeforeCompile=t,s.customProgramCacheKey=i,s.needsUpdate=!0}}function wM(s){let e=s|0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}class TM{constructor(e,t,i,n=19){var m;this.product=t,this.entries=[],this.count=i,this.positions=new Float32Array(i*3),this.normals=new Float32Array(i*3),this.seeds=new Float32Array(i),this.visibility=new Float32Array(i),this.inverse=new Ue,this.instance=new Ue,this.matrix=new Ue,this.normalMatrix=new Ge,this.a=new I,this.b=new I,this.c=new I,this.p=new I,this.n=new I;const r=wM(n),a=[],o=new Map;let l=0;t.updateWorldMatrix(!0,!0),this.inverse.copy(t.matrixWorld).invert();for(const x of e){if(!((m=x.geometry)!=null&&m.attributes.position)||!x.visible)continue;const g=x.geometry;let p=o.get(g);if(!p){const M=g.attributes.position,y=g.index,w=Math.floor(((y==null?void 0:y.count)||M.count)/3),_=new Float64Array(w);let T=0;for(let R=0;R<w;R++)this.a.fromBufferAttribute(M,y?y.getX(R*3):R*3),this.b.fromBufferAttribute(M,y?y.getX(R*3+1):R*3+1),this.c.fromBufferAttribute(M,y?y.getX(R*3+2):R*3+2),T+=this.b.sub(this.a).cross(this.c.sub(this.a)).length()*.5,_[R]=T;p={cdf:_,area:T},o.set(g,p)}if(!(p.area>0))continue;const b=x.isInstancedMesh?x.count:1;this.matrix.multiplyMatrices(this.inverse,x.matrixWorld);const A=new I().setFromMatrixScale(this.matrix),v=p.area*(A.x*A.y+A.x*A.z+A.y*A.z)/3*b;a.push({mesh:x,data:p,instances:b,area:v}),l+=v}if(!a.length){this.count=0;return}const c=a.map(()=>0),h=Math.min(3,Math.floor(i/a.length));let u=i-h*a.length;for(let x=0;x<c.length;x++)c[x]=h;for(let x=0;x<u;x++){let g=r()*l,p=0;for(;p<a.length-1&&(g-=a[p].area)>0;)p++;c[p]++}const d=Array.from({length:i},(x,g)=>g);for(let x=i-1;x>0;x--){const g=Math.floor(r()*(x+1));[d[x],d[g]]=[d[g],d[x]]}let f=0;a.forEach((x,g)=>{var b,A;const p=new Map;for(let v=0;v<c[g];v++){const M=x.instances>1?Math.floor(r()*x.instances):-1;p.has(M)||p.set(M,[]),p.get(M).push(d[f++])}for(const[v,M]of p){const y=M.length,w=new Uint32Array(y*3),_=new Float32Array(y*2),T=new Uint16Array(y),R=x.mesh.geometry;for(let C=0;C<y;C++){const N=r()*x.data.area,z=x.data.cdf;let X=0,Q=z.length-1;for(;X<Q;){const W=X+Q>>>1;z[W]<N?X=W+1:Q=W}for(let W=0;W<3;W++)w[C*3+W]=R.index?R.index.getX(X*3+W):X*3+W;const q=Math.sqrt(r());_[C*2]=1-q,_[C*2+1]=r()*q,T[C]=((b=R.groups.find(W=>X*3>=W.start&&X*3<W.start+W.count))==null?void 0:b.materialIndex)||0,this.seeds[M[C]]=r()}const L=[...new Set(w)],D=new Map(L.map((C,N)=>[C,N])),U={mesh:x.mesh,instance:v,outputs:M,indices:w,weights:_,materialIndices:T,unique:L,remap:Array.from(w,C=>D.get(C)),vertices:L.map(()=>new I),local:new Float32Array(y*3),normals:new Float32Array(y*3),last:new Ue,initialized:!1,deforming:!!(x.mesh.isSkinnedMesh||(A=x.mesh.morphTargetInfluences)!=null&&A.length)};v>=0&&x.mesh.morphTexture&&(U.proxy=new Pe(R),U.deforming=!0),this.entries.push(U)}}),this.refresh(!0,!0),this.updateVisibility()}updateVisibility(){const e=new I,t={a:0,b:0,c:0,materialIndex:0};for(const i of this.entries)for(let n=0;n<i.outputs.length;n++){t.a=i.indices[n*3],t.b=i.indices[n*3+1],t.c=i.indices[n*3+2],t.materialIndex=i.materialIndices[n];const r=i.weights[n*2],a=i.weights[n*2+1];e.set(r,a,1-r-a),this.visibility[i.outputs[n]]=Ku({object:i.mesh,face:t,barycoord:e})?1:0}}refresh(e=!1,t=!1){this.product.updateWorldMatrix(!0,!0),this.inverse.copy(this.product.matrixWorld).invert();let i=!1;for(const n of this.entries){const r=n.mesh;this.matrix.multiplyMatrices(this.inverse,r.matrixWorld),n.instance>=0&&(r.getMatrixAt(n.instance,this.instance),this.matrix.multiply(this.instance));const a=e||!n.initialized||t&&n.deforming;if(!(!a&&this.matrix.equals(n.last))){if(a){let o=r;n.proxy&&(r.getMorphAt(n.instance,n.proxy),o=n.proxy),r.isSkinnedMesh&&r.skeleton.update();for(let c=0;c<n.unique.length;c++)o.getVertexPosition(n.unique[c],n.vertices[c]);const l=r.geometry.attributes.normal;for(let c=0;c<n.outputs.length;c++){const h=n.vertices[n.remap[c*3]],u=n.vertices[n.remap[c*3+1]],d=n.vertices[n.remap[c*3+2]],f=n.weights[c*2],m=n.weights[c*2+1],x=1-f-m;this.p.copy(h).multiplyScalar(f).addScaledVector(u,m).addScaledVector(d,x).toArray(n.local,c*3),l&&!n.deforming?(this.n.fromBufferAttribute(l,n.indices[c*3]).multiplyScalar(f),this.n.addScaledVector(this.a.fromBufferAttribute(l,n.indices[c*3+1]),m),this.n.addScaledVector(this.a.fromBufferAttribute(l,n.indices[c*3+2]),x)):this.n.subVectors(u,h).cross(this.a.subVectors(d,h)),this.n.normalize().toArray(n.normals,c*3)}}this.normalMatrix.getNormalMatrix(this.matrix);for(let o=0;o<n.outputs.length;o++){const l=n.outputs[o]*3;this.p.fromArray(n.local,o*3).applyMatrix4(this.matrix).toArray(this.positions,l),this.n.fromArray(n.normals,o*3).applyNormalMatrix(this.normalMatrix).toArray(this.normals,l)}n.last.copy(this.matrix),n.initialized=!0,i=!0}}return i}dispose(){var e;for(const t of this.entries)(e=t.proxy)==null||e.material.dispose();this.entries.length=0}}const jh=`
uniform float pvFxTime,pvFxSpan,pvFxIntensity,uSize,uSpread,uLength,uPixels,uMode,uReverse;
uniform vec3 pvFxColor,pvFxAxis,pvFxCenter,uCamera;
attribute float seed, sampleVisible;
varying float vAlpha;
#include <common>
#include <clipping_planes_pars_vertex>
#include <fog_pars_vertex>
`,Jh=`
  vec3 p=position;
  float phase=pvFxTime/${Mn.toFixed(1)};
  float cycle=.5-.5*cos(phase*6.28318);
  vec3 tangent=normalize(cross(normal,abs(normal.y)>.9?vec3(1.,0.,0.):vec3(0.,1.,0.)));
  if(uMode>.5 && uMode<1.5) {
    vec3 direction=normalize(normal*.65+vec3(sin(seed*43.),.35+seed,cos(seed*37.))*.6);
    p+=direction*cycle*uSpread*pvFxSpan*(.18+seed*.65);
  } else if(uMode>1.5 && uMode<2.5) {
    float orbit=(phase+seed)*6.28318;
    p+=normal*(.015+.5+.5*sin(orbit))*uSpread*pvFxSpan*.16;
    p+=tangent*sin(orbit*2.0)*uSpread*pvFxSpan*.12;
  }
  vAlpha=(.38+.62*pow(1.-abs(dot(normalize(normal),normalize(uCamera-p))),1.5))*pvFxIntensity*sampleVisible;
`,EM=`
uniform vec3 pvFxColor; varying float vAlpha;
#include <common>
#include <clipping_planes_pars_fragment>
#include <fog_pars_fragment>
void main(){
  #include <clipping_planes_fragment>
  float radius=length(gl_PointCoord-.5);
  float alpha=(1.-smoothstep(.25,.5,radius))*vAlpha;
  if(alpha<.01)discard;
  gl_FragColor=vec4(pvFxColor*1.7,alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;function AM(s,e,t){const i=new Qe,n=t==="streaks",r=s.count*(n?2:1);i.setAttribute("position",new mt(n?new Float32Array(r*3):s.positions,3).setUsage(Gs)),i.setAttribute("normal",new mt(n?new Float32Array(r*3):s.normals,3).setUsage(Gs)),i.setAttribute("seed",new mt(n?new Float32Array(r):s.seeds,1)),i.setAttribute("sampleVisible",new mt(n?new Float32Array(r):s.visibility,1)),n&&i.setAttribute("tail",new mt(Float32Array.from({length:r},(c,h)=>h%2),1));const a=new Je({uniforms:e,transparent:!0,depthWrite:!1,clipping:!0,vertexShader:n?`${jh}
      attribute float tail;varying float vTail;
      void main(){${Jh}
        float travel=fract(phase*3.0+seed);
        p+=pvFxAxis*uReverse*(travel*.8+tail*(.015+uLength*.18))*pvFxSpan;
        vTail=tail;vAlpha*=sin(travel*3.14159);
        vec4 mvPosition=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mvPosition;
        #include <clipping_planes_vertex>
        #include <fog_vertex>
      }`:`${jh}
      void main(){${Jh}
        vec4 mvPosition=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mvPosition;
        gl_PointSize=clamp(uSize*pvFxSpan*uPixels/max(.1,-mvPosition.z),1.,7.);
        #include <clipping_planes_vertex>
        #include <fog_vertex>
      }`,fragmentShader:n?`
      uniform vec3 pvFxColor;varying float vAlpha,vTail;
      #include <common>
      #include <clipping_planes_pars_fragment>
      #include <fog_pars_fragment>
      void main(){
        #include <clipping_planes_fragment>
        gl_FragColor=vec4(pvFxColor*2.,vAlpha*(1.-vTail*.95));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`:EM}),o=n?new Ma(i,a):new rr(i,a);o.name=`Product FX · ${t}`,o.frustumCulled=!1,o.raycast=()=>{},o.renderOrder=2;const l=()=>{if(n)for(let c=0;c<s.count;c++)for(let h=0;h<2;h++)i.attributes.position.array.set(s.positions.subarray(c*3,c*3+3),(c*2+h)*3),i.attributes.normal.array.set(s.normals.subarray(c*3,c*3+3),(c*2+h)*3),i.attributes.seed.array[c*2+h]=s.seeds[c],i.attributes.sampleVisible.array[c*2+h]=s.visibility[c];i.attributes.position.needsUpdate=!0,i.attributes.normal.needsUpdate=!0,i.attributes.sampleVisible.needsUpdate=!0};return l(),{object:o,geometry:i,material:a,sync:l,setCount(c){i.setDrawRange(0,c*(n?2:1))},dispose(){o.removeFromParent(),i.dispose(),a.dispose()}}}function RM(s,e,t=5,i=64){const n=new Qe,r=[],a=[];for(let c=0;c<t;c++){for(let h=0;h<=i;h++)for(const u of[-1,1])r.push(h/i,u,c/Math.max(1,t-1));for(let h=0;h<i;h++){const u=c*(i+1)*2+h*2;a.push(u,u+1,u+2,u+1,u+3,u+2)}}n.setAttribute("position",new Ke(r,3)),n.setIndex(a);const o=new Je({uniforms:{...s,uBounds:{value:e.clone()}},side:ft,forceSinglePass:!0,transparent:!0,depthWrite:!1,clipping:!0,vertexShader:`
      uniform float pvFxTime,pvFxSpan,uSize,uSpread,pvFxIntensity;
      uniform vec3 pvFxCenter,uBounds;
      varying float vAcross,vGlow;
      #include <common>
      #include <clipping_planes_pars_vertex>
      vec3 path(float t,float band){
        float angle=t*6.28318;
        float tilt=(band-.5)*2.5;
        vec3 radius=(uBounds+pvFxSpan*(.08+uSpread*.25))*.55;
        return pvFxCenter+vec3(cos(angle)*radius.x,sin(angle)*radius.y*sin(tilt),sin(angle)*radius.z*cos(tilt));
      }
      void main(){
        vec3 p=path(position.x,position.z),next=path(position.x+.002,position.z);
        vec4 mvPosition=modelViewMatrix*vec4(p,1.);
        vec3 tangent=(modelViewMatrix*vec4(next,1.)).xyz-mvPosition.xyz;
        vec2 side=normalize(vec2(-tangent.y,tangent.x)+vec2(.000001));
        mvPosition.xy+=side*position.y*uSize*pvFxSpan*.0018;
        gl_Position=projectionMatrix*mvPosition;
        vAcross=position.y;vGlow=(.12+.88*pow(.5+.5*sin(position.x*6.28318-pvFxTime/${Mn.toFixed(1)}*6.28318+position.z*3.),5.))*pvFxIntensity;
        #include <clipping_planes_vertex>
      }`,fragmentShader:`
      uniform vec3 pvFxColor;varying float vAcross,vGlow;
      #include <clipping_planes_pars_fragment>
      void main(){
        #include <clipping_planes_fragment>
        gl_FragColor=vec4(pvFxColor*2.,(1.-abs(vAcross))*vGlow);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),l=new Pe(n,o);return l.name="Product FX · filaments",l.frustumCulled=!1,l.raycast=()=>{},l.renderOrder=2,{object:l,geometry:n,material:o,setCount(c){n.setDrawRange(0,Math.max(1,Math.round(c))*i*6)},dispose(){l.removeFromParent(),n.dispose(),o.dispose()}}}class Qh{constructor(e,t,i,n,r,a){this.product=t,this.samples=i,this.kind=n,this.budget=r,this.span=a,this.group=new ut,this.group.name=`Product FX · ${n}`,e.add(this.group);const o=Array.from({length:i.count},(l,c)=>c).filter(l=>i.visibility[l]>.5);if(this.count=n==="ghost"?Math.min(o.length,r.ghostPoints):Math.min(o.length,r.ribbons),this.sampleIndices=Array.from({length:this.count},(l,c)=>o[Math.floor(c*o.length/this.count)]),this.current=new Float32Array(this.count*3),this.previous=new Float32Array(this.count*3),this.slots=Array.from({length:n==="ghost"?r.ghosts:r.segments},()=>({positions:new Float32Array(this.count*3),time:-1/0})),this.history=[],this.lastSample=-1/0,this.initialized=!1,this.p=new I,this.a=new I,this.b=new I,this.side=new I,this.eye=new I,this.materials=[],this.objects=[],n==="ghost")for(let l=0;l<r.ghosts;l++){const c=new Qe;c.setAttribute("position",new mt(new Float32Array(this.count*3),3).setUsage(Gs));const h=new Sa({color:"#e4eeff",size:.015*a,sizeAttenuation:!0,transparent:!0,opacity:.2,depthWrite:!1}),u=new rr(c,h);this.add(u,h)}else{const l=r.ribbons*(r.segments-1)*6,c=new Qe;c.setAttribute("position",new mt(new Float32Array(l*3),3).setUsage(Gs)),c.setAttribute("color",new mt(new Float32Array(l*4),4).setUsage(Gs)),c.setDrawRange(0,0);const h=new Pt({vertexColors:!0,transparent:!0,depthWrite:!1,side:ft,forceSinglePass:!0});this.add(new Pe(c,h),h)}}add(e,t){e.frustumCulled=!1,e.raycast=()=>{},e.visible=!1,e.renderOrder=2,this.materials.push(t),this.objects.push(e),this.group.add(e)}clear(){this.history.length=0,this.initialized=!1,this.lastSample=-1/0,this.objects.forEach(e=>{e.visible=!1})}snapshot(){return{history:this.history.map(e=>({time:e.time,positions:e.positions.slice()})),previous:this.previous.slice(),initialized:this.initialized,lastSample:this.lastSample}}restore(e){this.clear(),e&&(this.history=e.history.map((t,i)=>{const n=this.slots[i];return n.time=t.time,n.positions.set(t.positions),n}),this.previous.set(e.previous),this.initialized=e.initialized,this.lastSample=e.lastSample)}update(e,t,i,n=!0){if(!this.count)return!1;const r=.22+t.length*1.8,a=r/(this.kind==="ghost"?this.budget.ghosts+1:this.budget.segments-1);this.product.updateWorldMatrix(!0,!1);for(let c=0;c<this.count;c++){const h=this.sampleIndices[c];this.p.fromArray(this.samples.positions,h*3).applyMatrix4(this.product.matrixWorld).toArray(this.current,c*3)}let o=!1;if(this.initialized){for(let c=0;c<this.current.length;c++)if(Math.abs(this.current[c]-this.previous[c])>this.span*2e-4){o=!0;break}}if(n&&e-this.lastSample>=a&&(o||!this.initialized)){const c=this.slots.find(h=>!this.history.includes(h))||this.history.pop();c.positions.set(this.current),c.time=e,this.history.unshift(c),this.previous.set(this.current),this.lastSample=e,this.initialized=!0}this.history=this.history.filter(c=>e-c.time<=r);const l=this.history.length>1;for(const c of this.materials)c.color.set(t.color),c.opacity=t.intensity;if(this.kind==="ghost")this.objects.forEach((c,h)=>{const u=this.history[h];c.visible=l&&!!u&&e-u.time>.02,c.visible&&(c.geometry.attributes.position.array.set(u.positions),c.geometry.attributes.position.needsUpdate=!0,c.geometry.setDrawRange(0,Math.max(1,Math.round(this.count*t.density))),c.material.opacity=t.intensity*.42*Math.pow(Math.max(0,1-(e-u.time)/r),1.5),c.material.size=this.span*.0035*t.size)});else{const c=this.objects[0],h=c.geometry,u=h.attributes.position.array,d=h.attributes.color.array;let f=0;const m=Math.max(1,Math.round(this.count*t.density)),x=this.span*.0025*t.size*new I().setFromMatrixScale(this.product.matrixWorld).length()/Math.sqrt(3);for(let g=0;g<m;g++)for(let p=0;p<this.history.length-1;p++){const b=this.history[p],A=this.history[p+1];if(this.a.fromArray(b.positions,g*3),this.b.fromArray(A.positions,g*3),this.a.distanceToSquared(this.b)<1e-12)continue;this.side.subVectors(this.b,this.a).cross(this.eye.subVectors(i.position,this.a)).normalize().multiplyScalar(x);const v=Math.pow(Math.max(0,1-(e-b.time)/r),1.5),M=Math.pow(Math.max(0,1-(e-A.time)/r),1.5);for(const[y,w,_]of[[this.a,-1,v],[this.a,1,v],[this.b,-1,M],[this.a,1,v],[this.b,1,M],[this.b,-1,M]])this.p.copy(y).addScaledVector(this.side,w).toArray(u,f*3),d.set([1,1,1,_*.65],f*4),f++}h.setDrawRange(0,f),h.attributes.position.needsUpdate=!0,h.attributes.color.needsUpdate=!0,c.visible=l&&f>0}return this.history.length>0}dispose(){this.group.removeFromParent();for(const e of this.objects)e.geometry.dispose(),e.material.dispose();this.history.length=0}}class CM{constructor(e,t,i,n,{coarse:r=!1}={}){this.scene=e,this.product=t,this.meshes=i,this.coarse=r,this.size=n.getSize(new I),this.span=Math.max(this.size.x,this.size.y,this.size.z,.001),this.uniforms=MM(),this.uniforms.pvFxCenter.value.copy(n.getCenter(new I)),this.uniforms.pvFxSpan.value=this.span,Object.assign(this.uniforms,{uSize:{value:.7},uSpread:{value:.45},uLength:{value:.45},uPixels:{value:10},uMode:{value:0},uReverse:{value:1},uCamera:{value:new I}}),this.group=new ut,this.group.name="Product FX",t.add(this.group),this.restores=[],this.wires=[],this.originalShadows=i.map(o=>o.castShadow);const a=new Set;i.forEach(o=>{const l=o.userData.pvBaseMaterials||o.material;for(const c of Array.isArray(l)?l:[l])a.add(c)});for(const o of a)this.restores.push(bM(o,this.uniforms));this.time=0,this.poseClock=0,this.forcePose=!0,this.fx={...mc},this.enabled=!1}setState(e,t=[]){var o,l,c;this.planes=t;const i=this.fx,n=e.effects||mc;(i.phase!==n.phase||["surface","particles","trail","seed"].some(h=>i[h]!==n[h]))&&(this.time=n.phase*Mn,(o=this.trails)==null||o.clear()),this.fx=n,this.enabled=ud(n)&&e.inspection.view==="pbr",this.uniforms.pvFxEnabled.value=this.enabled?1:0,this.uniforms.pvFxMode.value=yM[n.surface],this.uniforms.pvFxIntensity.value=n.intensity,this.uniforms.pvFxSolid.value=n.solid,this.uniforms.pvFxDensity.value=n.density,this.uniforms.pvFxColor.value.set(n.color),this.uniforms.pvFxAxis.value.set(0,0,0),this.uniforms.pvFxAxis.value[n.axis]=1,this.uniforms.uSize.value=n.size,this.uniforms.uSpread.value=n.spread,this.uniforms.uLength.value=n.length,this.uniforms.uReverse.value=n.reverse?-1:1,this.uniforms.uMode.value={points:0,scatter:1,flow:2,streaks:3}[n.particles]||0,this.uniforms.pvFxTime.value=this.cursor*Mn,this.meshes.forEach((h,u)=>{h.castShadow=this.originalShadows[u]&&!(this.enabled&&eu(n))});const r=this.meshes.some(h=>{var u;return h.isSkinnedMesh||((u=h.morphTargetInfluences)==null?void 0:u.length)||h.morphTexture});this.budget=dd({coarse:this.coarse,quality:e.quality,deforming:r});const a=JSON.stringify([n.particles,n.trail,n.seed,this.budget]);if(a!==this.resourceKey){this.disposeParticles(),this.resourceKey=a;const h=!["none","filaments"].includes(n.particles),u=Math.max(h?n.particles==="streaks"?this.budget.streaks:this.budget.points:0,n.trail==="ghost"?this.budget.ghostPoints:n.trail==="ribbon"?192:0);u&&(this.samples=new TM(this.meshes,this.product,u,n.seed)),n.particles==="filaments"?this.particle=RM(this.uniforms,this.size,this.coarse?4:6):h&&this.samples.count&&(this.particle=AM(this.samples,this.uniforms,n.particles)),this.particle&&this.group.add(this.particle.object),n.trail!=="none"&&((l=this.samples)!=null&&l.count)&&(this.trails=new Qh(this.scene,this.product,this.samples,n.trail,this.budget,this.span)),this.forcePose=!0}if(n.surface==="wire"&&!this.wires.length)for(const h of this.meshes){const u=new Pt({color:n.color,wireframe:!0,transparent:!0,opacity:n.intensity,depthWrite:!1}),d=Yu(h,u);d.name="Product FX · wire",h.add(d),this.wires.push(d)}for(const h of this.wires)h.visible=this.enabled&&n.surface==="wire",h.material.color.set(n.color),h.material.opacity=n.intensity,h.material.clippingPlanes=t;if(this.particle&&(this.particle.material.clippingPlanes=t,this.particle.setCount(n.particles==="filaments"?(this.coarse?4:6)*n.density:Math.round(this.samples.count*n.density))),this.trails)for(const h of this.trails.materials)h.clippingPlanes=t;this.group.visible=this.enabled,this.trails&&(this.trails.group.visible=this.enabled),this.enabled||(c=this.trails)==null||c.clear()}get cursor(){return(this.time/Mn%1+1)%1}restart(){var e;this.time=0,this.uniforms.pvFxTime.value=0,(e=this.trails)==null||e.clear(),this.forcePose=!0}updateCoverage(){var e,t,i;if((e=this.samples)==null||e.updateVisibility(),(i=(t=this.particle)==null?void 0:t.sync)==null||i.call(t),this.trails){this.trails.dispose(),this.trails=new Qh(this.scene,this.product,this.samples,this.fx.trail,this.budget,this.span),this.trails.group.visible=this.enabled;for(const n of this.trails.materials)n.clippingPlanes=this.planes}}snapshot(){var e;return{time:this.time,trail:(e=this.trails)==null?void 0:e.snapshot()}}restore(e){var t;this.time=e.time,(t=this.trails)==null||t.restore(e.trail),this.forcePose=!0}update(e,{camera:t,height:i=800,deforming:n=!1,forcePose:r=!1,absoluteTime:a}={}){var h,u,d;if(!this.enabled)return!1;const o=this.fx,l=o.playing&&o.speed>0;Number.isFinite(a)?this.time=a:l&&(this.time+=Math.max(0,e)*o.speed),this.product.updateWorldMatrix(!0,!0),this.uniforms.pvFxWorldToProduct.value.copy(this.product.matrixWorld).invert(),this.uniforms.pvFxTime.value=this.cursor*Mn,this.uniforms.uPixels.value=i*.012,t.getWorldPosition(this.uniforms.uCamera.value).applyMatrix4(this.uniforms.pvFxWorldToProduct.value),this.poseClock+=Math.max(0,e),this.samples&&(r||this.forcePose||n&&this.poseClock>=1/this.budget.updateHz)&&(this.samples.refresh(r||this.forcePose,n)&&((u=(h=this.particle)==null?void 0:h.sync)==null||u.call(h)),this.forcePose=!1,this.poseClock=0);const c=(d=this.trails)==null?void 0:d.update(this.time,o,t,l);return fd(o)&&(["scan","hologram","contour","glitch","dissolve"].includes(o.surface)||!["none","points"].includes(o.particles))||!!(l&&c)}disposeParticles(){var e,t,i;(e=this.particle)==null||e.dispose(),(t=this.trails)==null||t.dispose(),(i=this.samples)==null||i.dispose(),this.particle=null,this.trails=null,this.samples=null}dispose(){this.disposeParticles(),this.group.removeFromParent();for(const e of this.wires)e.removeFromParent(),e.material.dispose();this.meshes.forEach((e,t)=>{e.castShadow=this.originalShadows[t]}),this.restores.forEach(e=>e()),this.wires=[],this.restores=[]}}const PM="/assets/blue_lagoon_night-BAU8NHNN.hdr",IM="/assets/hangar_interior-CeKMex4M.hdr",DM="/assets/industrial_sunset_02_puresky-CEqDufZ2.hdr",LM="/assets/kloofendal_overcast_puresky-Dy4tqTF0.hdr",UM="/assets/monochrome_studio_02-DpA5-ghN.hdr",NM="/assets/monochrome_studio_04-D_ntuWT-.hdr",FM="/assets/neon_photostudio-BqtTSPj9.hdr",OM="/assets/parking_garage-DezNtc96.hdr",BM="/assets/studio_small_03-DX30XeKg.hdr",zM="/assets/studio_small_05-C2ztj7rA.hdr",kM="/assets/studio_small_08-CEjzQ8cK.hdr",HM="/assets/venice_sunset-Cs7fEpa0.hdr",VM="/assets/white_studio_02-Bftbggwx.hdr",GM="/assets/white_studio_06-y0pB2DyG.hdr";class WM extends Ap{constructor(e){super(e),this.type=Lt}parse(e){const a=function(_,T){switch(_){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(T||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(T||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(T||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(T||""))}},u=function(_,T,R){T=T||1024;let D=_.pos,U=-1,C=0,N="",z=String.fromCharCode.apply(null,new Uint16Array(_.subarray(D,D+128)));for(;0>(U=z.indexOf(`
`))&&C<T&&D<_.byteLength;)N+=z,C+=z.length,D+=128,z=String.fromCharCode.apply(null,new Uint16Array(_.subarray(D,D+128)));return-1<U?(_.pos+=C+U+1,N+z.slice(0,U)):!1},d=function(_){const T=/^#\?(\S+)/,R=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*FORMAT=(\S+)\s*$/,U=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,C={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let N,z;for((_.pos>=_.byteLength||!(N=u(_)))&&a(1,"no header found"),(z=N.match(T))||a(3,"bad initial token"),C.valid|=1,C.programtype=z[1],C.string+=N+`
`;N=u(_),N!==!1;){if(C.string+=N+`
`,N.charAt(0)==="#"){C.comments+=N+`
`;continue}if((z=N.match(R))&&(C.gamma=parseFloat(z[1])),(z=N.match(L))&&(C.exposure=parseFloat(z[1])),(z=N.match(D))&&(C.valid|=2,C.format=z[1]),(z=N.match(U))&&(C.valid|=4,C.height=parseInt(z[1],10),C.width=parseInt(z[2],10)),C.valid&2&&C.valid&4)break}return C.valid&2||a(3,"missing format specifier"),C.valid&4||a(3,"missing image size specifier"),C},f=function(_,T,R){const L=T;if(L<8||L>32767||_[0]!==2||_[1]!==2||_[2]&128)return new Uint8Array(_);L!==(_[2]<<8|_[3])&&a(3,"wrong scanline width");const D=new Uint8Array(4*T*R);D.length||a(4,"unable to allocate buffer space");let U=0,C=0;const N=4*L,z=new Uint8Array(4),X=new Uint8Array(N);let Q=R;for(;Q>0&&C<_.byteLength;){C+4>_.byteLength&&a(1),z[0]=_[C++],z[1]=_[C++],z[2]=_[C++],z[3]=_[C++],(z[0]!=2||z[1]!=2||(z[2]<<8|z[3])!=L)&&a(3,"bad rgbe scanline format");let q=0,W;for(;q<N&&C<_.byteLength;){W=_[C++];const ie=W>128;if(ie&&(W-=128),(W===0||q+W>N)&&a(3,"bad scanline data"),ie){const se=_[C++];for(let pe=0;pe<W;pe++)X[q++]=se}else X.set(_.subarray(C,C+W),q),q+=W,C+=W}const te=L;for(let ie=0;ie<te;ie++){let se=0;D[U]=X[ie+se],se+=L,D[U+1]=X[ie+se],se+=L,D[U+2]=X[ie+se],se+=L,D[U+3]=X[ie+se],U+=4}Q--}return D},m=function(_,T,R,L){const D=_[T+3],U=Math.pow(2,D-128)/255;R[L+0]=_[T+0]*U,R[L+1]=_[T+1]*U,R[L+2]=_[T+2]*U,R[L+3]=1},x=function(_,T,R,L){const D=_[T+3],U=Math.pow(2,D-128)/255;R[L+0]=xr.toHalfFloat(Math.min(_[T+0]*U,65504)),R[L+1]=xr.toHalfFloat(Math.min(_[T+1]*U,65504)),R[L+2]=xr.toHalfFloat(Math.min(_[T+2]*U,65504)),R[L+3]=xr.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;const p=d(g),b=p.width,A=p.height,v=f(g.subarray(g.pos),b,A);let M,y,w;switch(this.type){case ni:w=v.length/4;const _=new Float32Array(w*4);for(let R=0;R<w;R++)m(v,R*4,_,R*4);M=_,y=ni;break;case Lt:w=v.length/4;const T=new Uint16Array(w*4);for(let R=0;R<w;R++)x(v,R*4,T,R*4);M=T,y=Lt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:b,height:A,data:M,header:p.string,gamma:p.gamma,exposure:p.exposure,type:y,colorSpace:si,minFilter:ot,magFilter:ot,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}}const XM=s=>new URL(Object.assign({"./ibl/blue_lagoon_night.hdr":PM,"./ibl/hangar_interior.hdr":IM,"./ibl/industrial_sunset_02_puresky.hdr":DM,"./ibl/kloofendal_overcast_puresky.hdr":LM,"./ibl/monochrome_studio_02.hdr":UM,"./ibl/monochrome_studio_04.hdr":NM,"./ibl/neon_photostudio.hdr":FM,"./ibl/parking_garage.hdr":OM,"./ibl/studio_small_03.hdr":BM,"./ibl/studio_small_05.hdr":zM,"./ibl/studio_small_08.hdr":kM,"./ibl/venice_sunset.hdr":HM,"./ibl/white_studio_02.hdr":VM,"./ibl/white_studio_06.hdr":GM})[`./ibl/${s}.hdr`],import.meta.url).href;function qM(s){return new WM().loadAsync(XM(s.id)).then(e=>(e.wrapS=Ci,e.minFilter=e.magFilter=ot,e))}function YM(s,e,t,i){const n=new Pe(new ar(58,32,16),new Je({uniforms:{hdr:{value:t},gain:{value:e.gain*i}},vertexShader:`varying vec3 dir;
      void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 dir;uniform sampler2D hdr;uniform float gain;
      void main(){
        vec3 n=normalize(dir);
        vec2 st=vec2(atan(n.z,n.x)*.15915494+.5,asin(clamp(n.y,-1.,1.))*.31830989+.5);
        vec3 light=texture2D(hdr,st).rgb*gain;
        gl_FragColor=vec4(light/(1.+max(light.r,max(light.g,light.b))*.027),1.);
      }`,side:wt,depthWrite:!1}));n.position.y=1,n.renderOrder=-50,n.name="IBL capture only",s.add(n)}const KM={createProbe:()=>new hs,probeSignature:()=>""};class ZM{constructor(e,t,i,n=!1,r=()=>new da(e)){this.scene=t,this.fallback=i,this.coarse=n,this.createGenerator=r,this.lastCapture=-1/0,this.signature="",this.stage=null,this.target=null}setStage(e,t,i={}){var r,a;const n=pd(t.preset,i.hdri);if(this.gain=i.hdrPower??.72,n!==this.asset){this.asset=n,(r=this.map)==null||r.dispose(),this.map=null;const o=this.ticket=Symbol();this.ready=!n||typeof document>"u"?Promise.resolve():qM(n).then(l=>{var c;if(this.ticket!==o){l.dispose();return}this.map=l,(c=this.onUpdate)==null||c.call(this)}).catch(()=>{var l;this.ticket===o&&((l=this.onUpdate)==null||l.call(this,"HDRI non disponibile. Luci dello studio attive."))})}this.stage=e!=null&&e.createProbe?e:n?KM:null,this.settings=t,this.stage||(this.scene.environment=this.fallback,(a=this.target)==null||a.dispose(),this.target=null,this.signature="")}update(e=0,t=!1){if(!this.stage)return!1;const i=this.stage.probeSignature(this.settings)+(this.map?"|"+this.asset.id+"|"+this.gain:"");if(i===this.signature)return!1;if(!t&&e-this.lastCapture<180)return!0;this.generator??(this.generator=this.createGenerator());const n=this.stage.createProbe(this.settings);this.map&&YM(n,this.asset,this.map,this.gain);let r;try{r=this.generator.fromScene(n,this.stage.isCinema?.008:.025,.1,90,{size:this.coarse?128:256,position:new I(0,1,0)})}finally{const o=new Set,l=new Set;n.traverse(c=>{c.geometry&&o.add(c.geometry),c.material&&l.add(c.material)}),o.forEach(c=>c.dispose()),l.forEach(c=>c.dispose())}const a=this.target;return this.target=r,this.scene.environment=r.texture,this.signature=i,this.lastCapture=e,a==null||a.dispose(),!1}dispose(){var e,t,i;this.ticket=null,(e=this.map)==null||e.dispose(),this.map=null,this.scene.environment=this.fallback,(t=this.target)==null||t.dispose(),(i=this.generator)==null||i.dispose(),this.target=null}}function $M(s,e){var a;const t=s.material;t.transparent=!0,t.depthWrite=!1,t.polygonOffset=!0,t.polygonOffsetFactor=-.65,t.polygonOffsetUnits=-6,Object.assign(t.uniforms,{pvSoftness:{value:.55},pvFade:{value:.58},pvReflection:{value:.27},pvHalo:{value:0},pvDetail:{value:null},pvRoughness:{value:.4},pvWetness:{value:.55},pvMicro:{value:.7},pvFog:{value:.015},pvIslandRadius:{value:0},pvCinema:{value:0}}),Object.assign(t.uniforms,((a=e.horizon)==null?void 0:a.uniforms)||{}),t.vertexShader=t.vertexShader.replace("varying vec4 vUv;","varying vec4 vUv; varying vec3 pvWorld; varying vec2 pvPlaneUv;"),t.vertexShader=t.vertexShader.replace("vUv = textureMatrix * vec4( position, 1.0 );","vUv = textureMatrix * vec4( position, 1.0 ); pvWorld = (modelMatrix * vec4(position, 1.0)).xyz; pvPlaneUv=uv;");const i=s.getRenderTarget().texture;i.generateMipmaps=!0,i.minFilter=li,t.fragmentShader=`
    uniform sampler2D tDiffuse,pvDetail;
    uniform float pvSoftness,pvFade,pvReflection,pvHalo,pvRoughness,pvWetness,pvMicro,pvFog,pvIslandRadius,pvCinema;
    varying vec4 vUv; varying vec3 pvWorld; varying vec2 pvPlaneUv;
    void main(){
      vec2 uv=vUv.xy/max(.0001,vUv.w);
      float r=length(pvWorld.xz);
      float edge=1.-smoothstep(.42,.5,max(abs(pvPlaneUv.x-.5),abs(pvPlaneUv.y-.5)));
      if(pvIslandRadius>0.)edge=1.-smoothstep(pvIslandRadius-.035,pvIslandRadius,r);
      if(edge<=.0001)discard;
      float grazing=1.-abs(normalize(cameraPosition-pvWorld).y);
      float rough=clamp(pvRoughness,0.,1.);
      float sheen=(.52+.36*grazing*grazing)*(.97-.52*rough);
      float range=smoothstep(.72,5.25,r);
      float falloff=(1.-smoothstep(8.,31.,r))*exp(-pvFade*pvFade*range*3.35);
      float blur = .0024*rough+.028*pvSoftness*pvSoftness;
      if(pvHalo>.5||pvCinema>.5){
        vec4 micro=texture2D(pvDetail,pvWorld.xz*.147);
        vec2 warp=texture2D(pvDetail,pvWorld.zx*.42).rg;
        uv+=vec2(micro.r-.5,warp.x-.5)*vec2(.0013,.0036)*rough;
        blur*=.92+micro.r*.18;
        if(pvHalo>.5){
          uv+=(micro.rg-.5)*.009*pvMicro;
          sheen*=mix(.32,1.,pvWetness)*mix(.5,1.,micro.a)*exp(-pow(length(cameraPosition-pvWorld)*pvFog,2.));
        }
      }
      float dist=smoothstep(.9,5.6,r);
      float resolution=float(textureSize(tDiffuse,0).x);
      float lod=clamp(log2(resolution/896.)+.29+.62*rough+pvSoftness*(3.25+dist*1.77),0.,6.4);
      // Anisotropic, trilinear footprint. Keep the point of contact distinct
      // and increase softness along the material as the reflection recedes.
      vec2 radius=vec2(.38,1.)*blur*(.62+dist*1.73);
      vec2 dir=vec2(0.,1.);
      mat2 spin=mat2(-.73737,.67549,-.67549,-.73737);
      vec3 mirror=textureLod(tDiffuse,uv,lod).rgb*2.;
      float sum=2.;
      for(int i=1;i<=10;i++){
        float k=float(i)*.1,w=exp(-k*1.7);
        vec2 q=dir*radius*sqrt(k)*2.;
        mirror+=w*textureLod(tDiffuse,uv+q,lod).rgb;
        sum+=w;
        dir=spin*dir;
      }
      mirror/=sum;
      mirror/=1.+mirror*.43;
      vec2 bounds=min(uv,1.-uv);
      edge*=smoothstep(.0,.038,min(bounds.x,bounds.y));
      gl_FragColor=vec4(mirror,pvReflection*sheen*falloff*edge);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;const n=s.onBeforeRender;function r(o){var h,u;if(e.stillLens){if(e.stillMirrorDone)return;o[2]=e.stillLens,n.apply(s,o),e.stillMirrorDone=!0;return}const l=(u=(h=o[2])==null?void 0:h.projectionMatrix)==null?void 0:u.elements;if(!(l!=null&&l[8]))return n.apply(s,o);const c=l[8];l[8]=-c;try{return n.apply(s,o)}finally{l[8]=c}}s.onBeforeRender=function(...o){var u,d,f;if(e.scene.overrideMaterial||(u=e.customStage)!=null&&u.isWater&&!e.customStage.captureRequested)return;if(!((d=e.customStage)!=null&&d.usesCachedReflection))return r(o);const l=performance.now(),c=gl(e.config.quality,e.coarse);if(!e.recording&&(!e.haloReflectionDirty||l-(e.haloReflectionTime??-1/0)<c.reflectionInterval))return;const h=[e.customStage.atmosphere,e.customStage.banks,e.customStage.receiver,e.customStage.platform,(f=e.contactShadow)==null?void 0:f.plane].filter(m=>m==null?void 0:m.visible);for(const m of h)m.visible=!1;try{r(o)}finally{for(const m of h)m.visible=!0}e.haloReflectionDirty=!1,e.haloReflectionTime=l}}function jM(s,e,t,i,n){if(!s)return;const r=!!(e!=null&&e.isAmberHalo),a=s.material.uniforms;if(a.pvHalo.value=r?1:0,a.pvCinema.value=e!=null&&e.isCinema?1:0,a.pvSoftness.value=t.scene.reflectionBlur??.52,a.pvFade.value=t.scene.reflectionFade??.57,a.pvRoughness.value=t.scene.floorRoughness,a.pvDetail.value=r||e!=null&&e.isCinema?e.maps.normalMap:null,a.pvIslandRadius.value=(e==null?void 0:e.reflectionRadius)||0,r){const c=ta(t.scene);a.pvRoughness.value=t.scene.floorRoughness,a.pvWetness.value=c.wetness,a.pvMicro.value=c.microDetail,a.pvFog.value=n}const o=t.quality==="fluid"?i?256:384:e!=null&&e.isCinema?t.quality==="high"?i?768:1536:i?512:896:e!=null&&e.usesCachedReflection?gl(t.quality,i).reflectionSize:512,l=s.getRenderTarget();l.width!==o&&l.setSize(o,o)}function JM(s,e,t=2048,i=80){const n=Math.ceil(s/t),r=Math.ceil(e/t);return Array.from({length:n*r},(a,o)=>{const l=o%n,c=Math.floor(o/n),h=Math.floor(l*s/n),u=Math.floor(c*e/r),d=Math.floor((l+1)*s/n)-h,f=Math.floor((c+1)*e/r)-u,m=l?i:0,x=c?i:0;return{x:h,y:u,w:d,h:f,dx:m,dy:x,left:h-m,top:u-x,tw:d+m+(l<n-1?i:0),th:f+x+(c<r-1?i:0)}})}function QM(s){return new Promise((e,t)=>s.toBlob(i=>i!=null&&i.size?e(i):t(Error("PNG non disponibile. Riprova in HD.")),"image/png"))}function eS(s,{width:e,height:t}){var c,h,u,d,f;const i=s,n=i.camera,r=i.canvas,a=document.createElement("canvas");a.width=e,a.height=t;const o=a.getContext("2d",{alpha:!0});if(!o)throw Error("Impossibile creare il frame PNG.");const l={size:i.size,presentation:i.presentation,dpr:i.renderer.getPixelRatio(),preview:i.exportPreview,lens:n.clone(),helpers:i.sectionHelpers.visible,target:i.desiredTarget.clone(),position:i.desiredPosition.clone(),motionPending:i.motionFramePending,maxDistance:i.controls.maxDistance,focus:i.bokeh.uniforms.focus.value,aperture:i.bokeh.uniforms.aperture.value,blur:i.bokeh.uniforms.maxblur.value,shift:i.grade.uniforms.gate.value.clone()};try{i.sectionHelpers.visible=!1,i.setSelected("",!1),i.size={width:e,height:t},i.presentation=!0,i.recording=!0,i.exportPreview=null,i.frameCamera(i.config.camera);const m=i.desiredTarget.clone();if(i.transition)n.position.copy(i.desiredPosition);else{const p=l.lens.position.clone().sub(i.controls.target),b=l.position.distanceTo(l.target),A=b>.001?i.desiredPosition.distanceTo(i.desiredTarget)/b:1;n.position.copy(m).addScaledVector(p,A)}n.lookAt(m),n.updateMatrixWorld(!0),i.stillLens=n.clone(),i.stillMirrorDone=!1;const x=(c=i.reflector)==null?void 0:c.getRenderTarget();if(l.mirrorWidth=x==null?void 0:x.width,x&&i.reflector.visible&&((h=i.customStage)!=null&&h.isCinema)){const p=i.coarse?1024:Math.min(2048,Math.max(e,t));x.setSize(p,p)}i.config.camera.autoFocus&&(i.bokeh.uniforms.focus.value=n.position.distanceTo(i.config.camera.focusPoint?new I().fromArray(i.config.camera.focusPoint):m)),(u=i.stageEnvironment)==null||u.update(performance.now(),!0),(d=i.contactShadow)==null||d.update(i.renderer,i.config,performance.now(),!1,!0),i.renderer.setPixelRatio(1),i.composer.setPixelRatio(1),(f=i.effects)==null||f.update(0,{camera:n,height:t,forcePose:!0});const g=JM(e,t,i.coarse?1152:2048);for(const{x:p,y:b,w:A,h:v,dx:M,dy:y,left:w,top:_,tw:T,th:R}of g){if(n.setViewOffset(e,t,w,_,T,R),i.renderer.setSize(T,R,!1),i.composer.setSize(T,R),r.width!==T||r.height!==R)throw Error("Risoluzione non supportata.");if(i.grade.uniforms.gate.value.set(T/e,R/t,w/e,1-(_+R)/t),i.bokeh.uniforms.aperture.value=l.aperture*e/T,i.bokeh.uniforms.maxblur.value=l.blur*e/T,i.haloReflectionDirty=!0,i.haloReflectionTime=-1/0,i.composer.render(0),i.renderer.getContext().isContextLost())throw Error("Memoria grafica insufficiente. Riprova in HD.");o.drawImage(r,M,y,A,v,p,b,A,v)}return QM(a)}finally{l.mirrorWidth&&i.reflector.getRenderTarget().setSize(l.mirrorWidth,l.mirrorWidth),i.stillLens=null,i.stillMirrorDone=!1,i.recording=!1,i.size=l.size,i.presentation=l.presentation,i.exportPreview=l.preview,n.copy(l.lens),i.controls.maxDistance=l.maxDistance,i.desiredPosition.copy(l.position),i.desiredTarget.copy(l.target),i.motionFramePending=l.motionPending,i.sectionHelpers.visible=l.helpers,i.renderer.setPixelRatio(l.dpr),i.renderer.setSize(l.size.width,l.size.height,!1),i.composer.setPixelRatio(l.dpr),i.composer.setSize(l.size.width,l.size.height),i.grade.uniforms.gate.value.copy(l.shift),i.bokeh.uniforms.focus.value=l.focus,i.bokeh.uniforms.aperture.value=l.aperture,i.bokeh.uniforms.maxblur.value=l.blur,i.haloReflectionDirty=!0,i.haloReflectionTime=-1/0,i.lastFrame=performance.now(),i.setSelected(i.config.selectedMaterial,i.activeTab==="product"&&!i.presentation),i.invalidate()}}const ei=Ti.degToRad,bi=(s,e,t)=>new I(s,e,t),tS=s=>{let e=s|0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}};class iS{constructor(e,t){var i,n;this.canvas=e,this.events=t,this.config=md(ys),this.scene=new hs,this.scene.background=new re("#11151b"),this.scene.fog=new Fl("#141820",.026),this.backgroundColor=this.scene.background,this.sceneFog=this.scene.fog,this.monitor=new gy,this.coarse=window.matchMedia("(pointer: coarse)").matches,this.motionPreference=window.matchMedia("(prefers-reduced-motion: reduce)"),this.motionPreferenceChanged=()=>this.invalidate(),(n=(i=this.motionPreference).addEventListener)==null||n.call(i,"change",this.motionPreferenceChanged),this.localPlanes=[],this.worldPlanes=[],this.sectionHelpers=new ut,this.scene.add(this.sectionHelpers),this.camera=new jt(35,1,.05,1600),this.camera.position.set(6,2.5,7),this.target=bi(0,.65,0),this.desiredPosition=this.camera.position.clone(),this.desiredTarget=this.target.clone(),this.placement=new ut,this.scene.add(this.placement),this.product=new ut,this.placement.add(this.product),this.stage=new ut,this.scene.add(this.stage),this.lights=new ut,this.scene.add(this.lights),this.model=null,this.materials=new Map,this.meshes=[],this.modelSize=bi(2,1.3,4.7),this.ready=!1,this.disposed=!1,this.loadToken=0,this.motionTime=0,this.transition=!0,this.manual=!1,this.focusMode=!1,this.size={width:1200,height:850},this.selectionColor=new re("#603000"),this.focusPoint=new I,this.lastFrame=performance.now(),this.detachSurfaceInput=Td(this.canvas,{enabled:()=>!!this.renderer&&this.ready&&!this.recording&&!this.contextUnavailable,dragging:()=>this.manual,focusing:()=>this.focusMode,simple:()=>this.presentation,clear:()=>{var r,a;return(a=(r=this.events).onHover)==null?void 0:a.call(r,null)},move:(r,a)=>{var o,l;return(l=(o=this.events).onPointerPosition)==null?void 0:l.call(o,r,a)},pick:(r,a)=>this.pick(r,a)}),this.contextLost=r=>{var a,o,l,c,h;r.preventDefault(),this.contextUnavailable=!0,(a=this.loop)==null||a.setPaused(!0),(l=(o=this.events).onStatus)==null||l.call(o,"fallback"),(h=(c=this.events).onError)==null||h.call(c,"Il contesto 3D è stato interrotto. Ricarica l’anteprima per riprovare.")},this.canvas.addEventListener("webglcontextlost",this.contextLost),this.setupRenderer(),this.setupLights(),this.setupFloor(),this.renderer&&(this.contactShadow=new dy(this.scene,this.coarse)),this.loader=new ex,this.loop=Sy({render:r=>this.tick(r)}),this.visibilityChanged=()=>{this.lastFrame=performance.now(),this.monitor.reset(),this.loop.setPaused(document.hidden||!!this.contextUnavailable||!!this.recording)},document.addEventListener("visibilitychange",this.visibilityChanged),this.visibilityChanged(),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e.parentElement),this.resize(),this.invalidate()}setupRenderer(){var a,o,l,c,h,u;const e=this.canvas.getContext("webgl2",{antialias:!1,alpha:!0,premultipliedAlpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!e){(o=(a=this.events).onStatus)==null||o.call(a,"fallback");return}this.renderer=new J_({canvas:this.canvas,context:e,antialias:!1,alpha:!0,premultipliedAlpha:!1,preserveDrawingBuffer:!1}),this.renderer.localClippingEnabled=!0,this.renderer.info.autoReset=!1;const t=e.getInternalformatParameter(e.RENDERBUFFER,e.RGBA16F,e.SAMPLES);this.supportedSamples=Array.from(t||[]).filter(d=>[2,4,8].includes(d)),(c=(l=this.events).onCapabilities)==null||c.call(l,{samples:this.supportedSamples,coarse:this.coarse,recording:gd()}),this.renderer.outputColorSpace=Dt,this.renderer.toneMapping=Ks,this.renderer.toneMappingExposure=1,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Hs;const i=new da(this.renderer),n=new Kx;this.environmentTarget=i.fromScene(n,.04),this.environment=this.environmentTarget.texture,this.scene.environment=this.environment,this.scene.environmentIntensity=.65,this.stageEnvironment=new ZM(this.renderer,this.scene,this.environment,this.coarse),this.stageEnvironment.onUpdate=d=>{var f,m;d&&((m=(f=this.events).onError)==null||m.call(f,d)),this.haloReflectionDirty=!0,this.invalidate()},n.dispose(),i.dispose(),this.controls=new Nx(this.camera,this.canvas),this.controls.target.copy(this.target),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.minDistance=1.1,this.controls.maxDistance=35,this.controls.maxPolarAngle=ei(88),this.controls.minPolarAngle=ei(3),this.controls.enablePan=!1,this.controls.rotateSpeed=.65,this.controls.addEventListener("start",()=>{this.interruptedTransition=this.transition,this.transition=!1,this.manual=!0,this.manualChanged=!1,this.settling=!1,this.clearOrbitInertia(),this.invalidate()}),this.controls.addEventListener("change",()=>{var d,f;this.manual&&!this.clearingInertia&&!this.manualChanged&&(this.manualChanged=!0,(f=(d=this.events).onManualMove)==null||f.call(d)),this.rendering||this.invalidate()}),this.controls.addEventListener("end",()=>{this.manual=!1,this.manualChanged?(this.settling=!0,this.settleStart=performance.now()):this.interruptedTransition&&(this.transition=!0),this.invalidate()}),this.composer=new sy(this.renderer),this.renderPass=new ry(this.scene,this.camera),this.bokeh=new ay(this.scene,this.camera,{focus:8,aperture:7e-5,maxblur:.005}),vd(this.bokeh,this.coarse);const r=this.bokeh.render.bind(this.bokeh);this.bokeh.render=(...d)=>{var x,g;const f=this.customStage,m=[(x=this.horizon)==null?void 0:x.sky,f==null?void 0:f.backdrop,f==null?void 0:f.atmosphere,f==null?void 0:f.banks,f==null?void 0:f.rig,f==null?void 0:f.cove,f==null?void 0:f.skyDisc,this.reflector,(g=this.contactShadow)==null?void 0:g.plane].filter(p=>p==null?void 0:p.visible);for(const p of m)p.visible=!1;try{return r(...d)}finally{for(const p of m)p.visible=!0}},this.bloom=new cs(new oe(800,600),.06,.3,1.6),this.grade=new Xu(hy),this.outputPass=cy(new ly),this.composer.addPass(this.renderPass),this.composer.addPass(this.bokeh),this.composer.addPass(this.bloom),this.composer.addPass(this.grade),this.composer.addPass(this.outputPass),(u=(h=this.events).onStatus)==null||u.call(h,"loading")}setupLights(){this.hemi=new Rp("#dfe8ff","#1b1510",.85),this.scene.add(this.hemi),this.key=new jr("#fff4e7",3.3),this.key.position.set(-4,7,5),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024),Object.assign(this.key.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.1,far:35}),this.key.shadow.bias=-15e-5,this.key.shadow.normalBias=.012,this.key.shadow.radius=4,this.fill=new jr("#dce6ff",1.4),this.fill.position.set(6,3,2),this.rim=new jr("#ffbb65",7),this.rim.position.set(-2,4,-5),this.lights.add(this.key,this.fill,this.rim),this.ringLamp=new wa("#ffb020",4,6,2),this.ringLamp.position.set(0,.3,0),this.scene.add(this.ringLamp)}setupFloor(){this.horizon=lr(this.config.scene),this.scene.add(this.horizon.sky),this.floorMaterial=cr(new Ut({color:"#202329",metalness:.4,roughness:.4}),this.horizon),this.floor=new Pe(new Tt(160,160),this.floorMaterial),this.floor.rotation.x=-Math.PI/2,this.floor.position.y=-.012,this.floor.receiveShadow=!0,this.scene.add(this.floor),this.renderer&&(this.reflector=new Aa(new Tt(90,90,16,16),{textureWidth:512,textureHeight:512,color:3553856,multisample:0,clipBias:.003}),this.reflector.renderOrder=1,this.reflector.rotation.x=-Math.PI/2,this.reflector.position.y=-.008,$M(this.reflector,this),this.scene.add(this.reflector))}async loadModel(e,t=!1){var M,y,w,_,T,R,L,D,U,C,N,z,X,Q,q,W,te;const i=++this.loadToken;(M=this.loadAbort)==null||M.abort(),this.loadAbort=new AbortController;const{signal:n}=this.loadAbort;(w=(y=this.events).onLoading)==null||w.call(y,0);let r;if(e instanceof ArrayBuffer)r=e;else{const ie=await fetch(e,{signal:n});if(!ie.ok)throw new Error("Impossibile caricare il modello demo. Riprova.");const se=Number(ie.headers.get("Content-Length"))||12340172;if(!ie.body)r=await ie.arrayBuffer();else{const pe=ie.body.getReader(),Ne=[];let Ve=0,H=-1;for(;;){const{done:Be,value:ve}=await pe.read();if(Be)break;Ne.push(ve),Ve+=ve.length;const He=Math.min(85,Math.round(Ve/se*85));He!==H&&(H=He,(T=(_=this.events).onLoading)==null||T.call(_,H))}const j=new Uint8Array(Ve);let fe=0;for(const Be of Ne)j.set(Be,fe),fe+=Be.length;r=j.buffer}}if(r.byteLength<20||new DataView(r).getUint32(0,!0)!==1179937895)throw new Error("Scegli un file GLB valido, con le texture incorporate.");const a=new DataView(r).getUint32(12,!0);let o;try{o=JSON.parse(new TextDecoder().decode(r.slice(20,20+a)))}catch{throw new Error("Il file GLB è danneggiato.")}if([...o.images||[],...o.buffers||[]].some(ie=>ie.uri&&!ie.uri.startsWith("data:")))throw new Error("Questo GLB usa file esterni. Esportalo con texture incorporate.");const l=o.extensionsUsed||[];if(l.includes("KHR_draco_mesh_compression")&&!this.draco){const{DRACOLoader:ie,DRACO_GLTF_CONFIG:se}=await gc(async()=>{const{DRACOLoader:pe,DRACO_GLTF_CONFIG:Ne}=await import("./DRACOLoader-C_7S0_27.js");return{DRACOLoader:pe,DRACO_GLTF_CONFIG:Ne}},__vite__mapDeps([0,1,2]));if(n.aborted||this.disposed)return null;this.draco=new ie().setDecoderPath(se).setWorkerLimit(2),this.loader.setDRACOLoader(this.draco)}if(l.includes("EXT_meshopt_compression")||l.includes("KHR_meshopt_compression")){const{MeshoptDecoder:ie}=await gc(async()=>{const{MeshoptDecoder:se}=await import("./meshopt_decoder.module-BvwdjiD3.js");return{MeshoptDecoder:se}},[]);if(n.aborted||this.disposed)return null;this.loader.setMeshoptDecoder(ie)}if(n.aborted||this.disposed)return null;const c=await this.loader.parseAsync(r,"");if(i!==this.loadToken||this.disposed)return this.disposeObject(c.scene),null;const h=c.scene;h.updateMatrixWorld(!0);let u=new qt().setFromObject(h),d=u.getSize(new I);const f=Math.max(d.x,d.y,d.z);if(!Number.isFinite(f)||f<=0)throw this.disposeObject(h),new Error("Il modello non contiene una geometria visibile.");const m=new ut;m.add(h),m.scale.setScalar(4.7/f),m.updateMatrixWorld(!0),u=new qt().setFromObject(h),d=u.getSize(new I),t&&d.x>d.z&&(m.rotation.y=Math.PI/2,m.updateMatrixWorld(!0)),u=new qt().setFromObject(m);const x=u.getCenter(new I);m.position.set(-x.x,-qu(m),-x.z),m.updateMatrixWorld(!0),(R=this.animations)==null||R.dispose(),this.model&&((L=this.effects)==null||L.dispose(),this.releaseInspection(),this.product.remove(this.model),this.disposeObject(this.model)),this.animations=new xM(h,c.animations),this.materials.clear(),this.meshes=[],this.sectionKey=null;let g=((D=o.materials)==null?void 0:D.length)||0;const p=new Map;this.selectedKey=null,m.traverse(ie=>{if(!ie.isMesh)return;this.meshes.push(ie),ie.castShadow=!0,ie.receiveShadow=!0;const se=pe=>{var He,xt,Se,Ae;if(p.has(pe.uuid)){const Fe=p.get(pe.uuid),ye=this.materials.get(Fe.userData.pv.id);return ye.uvChannels=My(ye.uvChannels,ie.geometry),Fe}const Ne=((He=c.parser.associations.get(pe))==null?void 0:He.materials)??g++,Ve=`mat-${Ne}`,H=pe.isMeshStandardMaterial&&!pe.isMeshPhysicalMaterial?Ut.prototype.copy.call(new _i,pe):pe.clone();xy(H,Ne,t);const j={color:"#"+H.color.getHexString(),overlay:0,roughness:H.roughness??.5,metalness:H.metalness??0,clearcoat:H.clearcoat??0,ior:H.ior??1.5,transmission:H.transmission??0,thickness:H.thickness??0,emissive:"#"+(((xt=H.emissive)==null?void 0:xt.getHexString())||"000000"),emissiveIntensity:H.emissiveIntensity??1,alphaMode:H.alphaTest>0?"mask":H.transparent?"blend":"opaque",alphaCutoff:H.alphaTest||.5,doubleSide:H.side===ft,opacity:H.opacity,normalScale:((Se=H.normalScale)==null?void 0:Se.x)??1,finish:"original",uvChannel:((Ae=H.map)==null?void 0:Ae.channel)??0},fe={color:new re(j.color),overlay:0};H.userData.pv={id:Ve,params:fe},H.onBeforeCompile=Fe=>{Fe.uniforms.pvColor={value:fe.color},Fe.uniforms.pvOverlay={get value(){return fe.overlay}},Fe.fragmentShader=`uniform vec3 pvColor; uniform float pvOverlay;
`+Fe.fragmentShader,Fe.fragmentShader=Fe.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float pvDetail = 1.0;
            #ifdef USE_MAP
              pvDetail = clamp(dot(sampledDiffuseColor.rgb, vec3(.2126,.7152,.0722)) * 1.5, .25, 1.4);
            #endif
            diffuseColor.rgb = mix(diffuseColor.rgb, pvColor * pvDetail, pvOverlay);`)},H.customProgramCacheKey=()=>"pv-overlay-v1";const Be=pl(ie.geometry),ve=t?bd(pe.name,Ne):pe.name||`Superficie ${Ne+1}`;return this.materials.set(Ve,{id:Ve,label:ve,rawName:pe.name,material:H,original:j,baseColor:H.color.clone(),uvChannels:Be,physical:!!H.isMeshPhysicalMaterial,lit:!!H.isMeshStandardMaterial,hasTexture:!!H.map,hasNormalMap:!!H.normalMap}),p.set(pe.uuid,H),pe.dispose(),H};ie.material=Array.isArray(ie.material)?ie.material.map(se):se(ie.material),ie.userData.pvBaseMaterials=ie.material}),Xh(this.placement,wd),this.model=m,this.product.rotation.set(0,0,0),this.product.position.set(0,0,0),this.product.add(m),this.product.updateMatrixWorld(!0),(U=this.contactShadow)==null||U.setModel(m,this.meshes),u=new qt().setFromObject(m),this.modelSize.copy(u.getSize(new I)),this.modelBounds=u.clone(),this.effects=new CM(this.scene,this.product,this.meshes,this.modelBounds,{coarse:this.coarse}),this.triangles=this.meshes.reduce((ie,se)=>{var pe;return ie+(((pe=se.geometry.index)==null?void 0:pe.count)||se.geometry.attributes.position.count)/3},0),this.target.set(0,this.modelSize.y*.5+.02,0),this.desiredTarget.copy(this.target),this.ready=!0;const b=[...this.materials.values()].map(({material:ie,baseColor:se,...pe})=>pe),A=t?(C=b.find(ie=>/PaintTNR/i.test(ie.rawName)))==null?void 0:C.id:(N=b[0])==null?void 0:N.id,v=Object.fromEntries(b.map(ie=>[ie.id,{...ie.original}]));if(t&&A&&(v[A]={...v[A],color:"#898e99",overlay:1,roughness:.225,metalness:.81,clearcoat:.62,finish:"satin"}),t){const ie=(se,pe)=>{const Ne="mat-"+se;v[Ne]&&Object.assign(v[Ne],pe)};ie(22,{opacity:.78,color:"#080b10",overlay:1,roughness:.093,metalness:.31,clearcoat:1,ior:1.66}),ie(6,{color:"#857769",overlay:1,roughness:.235,metalness:.85}),ie(5,{color:"#41434b",overlay:1,roughness:.26,metalness:.77}),ie(18,{color:"#1e1e21",overlay:1,roughness:.68}),ie(23,{opacity:.58,roughness:.12,clearcoat:1}),ie(24,{emissive:"#ff1209",emissiveIntensity:1.2,opacity:.61,roughness:.14,clearcoat:.76})}return(X=(z=this.events).onLoading)==null||X.call(z,100),(q=(Q=this.events).onStatus)==null||q.call(Q,this.renderer?"ready":"fallback"),{materials:b,selected:A,initial:v,buffer:r,animations:this.animations.metadata,triangles:this.meshes.reduce((ie,se)=>{var pe;return ie+(((pe=se.geometry.index)==null?void 0:pe.count)||se.geometry.attributes.position.count)/3},0),title:((te=(W=o.asset)==null?void 0:W.extras)==null?void 0:te.title)||""}}setState(e,{immediate:t=!1}={}){var f,m,x,g,p,b,A,v,M,y,w,_,T,R,L,D,U,C,N,z,X,Q,q,W,te,ie,se,pe,Ne,Ve,H,j,fe,Be,ve,He,xt;if((m=(f=e.axes)==null?void 0:f.fx)!=null&&m.locked&&(((x=e.effects)==null?void 0:x.surface)!=="none"||((g=e.effects)==null?void 0:g.particles)!=="none"||((p=e.effects)==null?void 0:p.trail)!=="none"||Object.keys(ys.post).some(Se=>{var Ae;return((Ae=e.post)==null?void 0:Ae[Se])!==ys.post[Se]}))){this.mutedEffects??(this.mutedEffects=Object.freeze({...ys.effects}));const Se=e.post;Se&&this.lastPost!==Se&&(this.lastPost=Se,this.basePost={...ys.post,dof:Se.dof,enabled:Se.enabled}),e={...e,effects:this.mutedEffects,post:this.basePost??Se}}const i=this.config;this.config=e;const n=t||!this.sceneKey;if(!n&&["scene","lighting","materials","camera","motion","animation","effects","quality","selectedMaterial","post","render","inspection","section","transform"].every(Se=>i[Se]===e[Se]))return;(n||i.animation!==e.animation)&&((b=this.animations)!=null&&b.setState(e.animation)&&((A=this.contactShadow)==null||A.invalidate()),this.effects&&(this.effects.forcePose=!0),(y=(v=this.events)==null?void 0:v.onAnimationTime)==null||y.call(v,((M=this.animations)==null?void 0:M.cursor)||0));const r=n||i.transform!==e.transform;r&&this.placement&&(Xh(this.placement,e.transform),(w=this.contactShadow)==null||w.invalidate());const a=vl[e.scene.preset]||["amber-halo","water","cloud","aurora","dust","rain"].includes(e.scene.preset)?e.scene.preset:JSON.stringify([e.scene.preset,e.scene.composition,e.scene.scale,e.scene.seed,e.scene.density,e.scene.height,e.scene.spread]);a!==this.sceneKey&&(this.buildStage(e.scene),this.sceneKey=a),(_=this.stageEnvironment)==null||_.setStage(this.customStage,e.scene,e.lighting),this.haloReflectionDirty=!0,this.scene.environmentRotation.y=(T=this.customStage)!=null&&T.isCinema||(R=this.stageEnvironment)!=null&&R.asset?ei(e.lighting.rotation):0,(n||i.lighting!==e.lighting)&&this.applyLights(e.lighting);const o=e.scene.preset==="cubes"?"#101722":e.scene.preset==="void"?"#07090c":e.scene.preset==="studio"?"#303741":"#131820";this.backgroundColor.set(e.scene.background||o),this.sceneFog.color.copy(this.backgroundColor),this.scene.background=e.render.alpha?null:this.backgroundColor,this.scene.fog=e.render.alpha?null:this.sceneFog,(L=this.renderer)==null||L.setClearColor(0,e.render.alpha?0:1),this.stage.visible=!e.render.alpha,this.horizon&&(this.horizon.update(e.scene),this.horizon.sky.visible=!((D=this.customStage)!=null&&D.isCinema)&&!e.render.alpha&&e.scene.preset!=="void"),this.sceneFog.density=(U=this.customStage)!=null&&U.isCinema?8e-4+e.scene.fog*.017:(C=this.customStage)!=null&&C.isAmberHalo?.007+e.scene.fog*.015:e.scene.preset==="void"?.002+e.scene.fog*.04:.012+e.scene.fog*.075,this.floorMaterial.roughness=e.scene.floorRoughness,this.floorMaterial.color.set(e.scene.groundColor||"#1b1f25");const l={ring:.12,"velocity-lines":.16,rain:.17,studio:.21}[e.scene.preset];if(l?(this.floorMaterial.color.multiplyScalar(.64),this.floorMaterial.metalness=l,this.floorMaterial.envMapIntensity=.31):(this.floorMaterial.envMapIntensity=1,this.floorMaterial.metalness=.4),this.floor.visible=!e.render.alpha&&((N=this.customStage)==null?void 0:N.floorVisible)!==!1&&!["void","cubes","road"].includes(e.scene.preset),this.cubeBaseMaterial&&(this.cubeBaseMaterial.roughness=e.scene.floorRoughness,this.cubeBaseMaterial.color.set(e.scene.groundColor)),(z=this.customStage)==null||z.update(e.scene,this.environmentTime||0,this.stageContext()),this.reflector){this.reflector.visible=!e.render.alpha&&e.inspection.view==="pbr"&&!["void","road"].includes(e.scene.preset)&&e.scene.reflection>.001;const Se=e.scene.preset==="cubes"?(Oi-.14)/90:(((X=this.customStage)==null?void 0:X.reflectionSpan)||90)/90;this.reflector.scale.set(Se,Se,1),this.reflector.position.y=((Q=this.customStage)==null?void 0:Q.reflectionY)??(ea(e.scene.preset)??0)+35e-5,this.reflector.material.uniforms.pvReflection.value=e.scene.reflection,jM(this.reflector,this.customStage,e,this.coarse,this.sceneFog.density)}this.particles&&(this.particles.visible=["cinema","particles","cubes"].includes(e.scene.preset)&&e.scene.particles>0,this.particles.material.opacity=e.scene.particles*(e.scene.preset==="particles"?.8:.18)),this.ring&&this.ring.material.color.set(e.scene.ringColor),this.outerRing&&this.outerRing.material.color.set(e.scene.ringColor),this.ringLamp.visible=!1,this.ringLamp.color.set(e.scene.ringColor);for(const[Se,Ae]of this.materials){if(!n&&i.materials[Se]===e.materials[Se])continue;const Fe=e.materials[Se]||Ae.original,ye=Ae.material;if(ye.userData.pv.params.color.set(Fe.color||Ae.original.color),ye.userData.pv.params.overlay=Fe.overlay??0,ye.roughness=Fe.roughness??Ae.original.roughness,ye.metalness=Fe.metalness??Ae.original.metalness,"clearcoat"in ye&&(ye.clearcoat=Fe.clearcoat??Ae.original.clearcoat),ye.normalScale&&ye.normalScale.setScalar(Fe.normalScale??Ae.original.normalScale),qh(ye,Fe,Ae.original,this.samples||0),"ior"in ye&&(ye.ior=Fe.ior??Ae.original.ior),"transmission"in ye){const it=Fe.transmission??Ae.original.transmission;!!ye.transmission!=!!it&&(ye.needsUpdate=!0),ye.transmission=it,ye.thickness=Fe.thickness??Ae.original.thickness}if(ye.emissive&&(ye.emissive.set(Fe.emissive||Ae.original.emissive),ye.emissiveIntensity=Fe.emissiveIntensity??Ae.original.emissiveIntensity,Ae.baseEmissive=ye.emissive.clone(),this.selectedKey=null),ye.map&&Fe.uvChannel!=null&&Ae.uvChannels.includes(Fe.uvChannel)&&ye.map.channel!==Fe.uvChannel){const it=ye.map;ye.map=ye.map.clone(),ye.map.channel=Fe.uvChannel,ye.map.needsUpdate=!0,ye.needsUpdate=!0,it.userData.pvCloned&&it.dispose(),ye.map.userData.pvCloned=!0}}if(this.renderer&&(this.renderer.toneMappingExposure=Math.pow(2,e.camera.exposure)*1.05),this.bokeh){const Se=Ms((16-e.camera.aperture)/14.6,0,1)*vc(e).softness;this.bokeh.uniforms.aperture.value=Se*(dr.includes(e.camera.preset)?.012:.0023)*(e.camera.bokeh??.5),this.bokeh.uniforms.maxblur.value=Se*(dr.includes(e.camera.preset)?.031:.022)*(e.camera.bokeh??.5),this.bokeh.enabled=_c(e).dof}this.applyPost(),(n||i.inspection!==e.inspection||i.section!==e.section||i.render.alpha!==e.render.alpha)&&this.applyInspection();const c=i.materials!==e.materials&&Object.entries(e.materials).some(([Se,Ae])=>["opacity","alphaMode","alphaCutoff","transmission","uvChannel"].some(Fe=>{var ye;return Ae[Fe]!==((ye=i.materials[Se])==null?void 0:ye[Fe])}));(n||i.effects!==e.effects||i.scene.preset!==e.scene.preset||c||i.inspection!==e.inspection||i.section!==e.section||i.render.alpha!==e.render.alpha||i.motion!==e.motion)&&((q=this.contactShadow)==null||q.invalidate()),(n||e.render!==i.render||e.quality!==i.quality)&&(this.monitor.reset(),this.monitor.scale=1,this.resize());const h=this.cameraSignature(e.camera),u=this.cameraKey!==h||t,d=n||e.motion.preset!==i.motion.preset||e.motion.axis!==i.motion.axis||u&&e.motion.playing;if(d&&(this.product.rotation.set(0,0,0),this.product.position.set(0,0,0)),this.model&&(r||d||i.scene.preset!==e.scene.preset||((W=i.animation)==null?void 0:W.cursor)!==((te=e.animation)==null?void 0:te.cursor))&&(this.motionGroundY=(ea(e.scene.preset)??0)+(((ie=e.transform)==null?void 0:ie.y)||0),Zn(this.product,this.model,this.motionGroundY),this.contactShadow&&(this.contactShadow.supportY=this.motionGroundY,this.contactShadow.invalidate())),u&&(this.frameCamera(e.camera),this.clearOrbitInertia(),this.settling=!1,this.transition=!0,this.cameraKey=h),t&&(this.camera.position.copy(this.desiredPosition),this.target.copy(this.desiredTarget),(se=this.controls)==null||se.target.copy(this.target),this.camera.lookAt(this.target),this.transition=!1),d)this.motionTime=(e.motion.cursor||0)*(e.motion.duration||12),this.motionBaseAngle=0,this.motionPosition=(u?this.desiredPosition:this.camera.position).clone(),this.motionTarget=(u?this.desiredTarget:((pe=this.controls)==null?void 0:pe.target)||this.target).clone(),(Ne=this.contactShadow)==null||Ne.invalidate();else if(e.motion.direction!==i.motion.direction||e.motion.amplitude!==i.motion.amplitude||e.motion.travel!==i.motion.travel||e.motion.loop!==i.motion.loop||e.motion.easing!==i.motion.easing||e.motion.duration!==i.motion.duration||e.motion.playing&&!i.motion.playing){e.motion.duration!==i.motion.duration&&(this.motionTime=this.motionTime/(i.motion.duration||12)*(e.motion.duration||12)),e.motion.playing&&vo(e.motion,this.motionTime).ended&&(this.motionTime=0);const Se=vo(e.motion,this.motionTime);this.motionBaseAngle=this.product.rotation[e.motion.axis]-Se.angle,this.motionTarget=(((Ve=this.controls)==null?void 0:Ve.target)||this.target).clone();const Ae=this.camera.position.clone().sub(this.motionTarget);["orbit","idle","arc"].includes(e.motion.preset)&&Ae.applyAxisAngle(bi(0,1,0),-Se.angle),["dolly","idle","arc"].includes(e.motion.preset)&&Ae.divideScalar(Se.dolly),this.motionPosition=this.motionTarget.clone().add(Ae)}e.motion.cursor!==i.motion.cursor&&(this.motionTime=e.motion.cursor*(e.motion.duration||12),this.scrubPending=!0),(H=this.effects)==null||H.setState(e,this.worldPlanes),(n||c)&&((j=this.effects)==null||j.updateCoverage()),(ve=(fe=this.events)==null?void 0:fe.onEffectsTime)==null||ve.call(fe,((Be=this.effects)==null?void 0:Be.cursor)||0),(d||r)&&((xt=(He=this.effects)==null?void 0:He.trails)==null||xt.clear()),this.setSelected(e.selectedMaterial,this.activeTab==="product"&&!this.presentation),this.invalidate()}updateSamples(){if(!this.composer)return;const e=_d(this.config.render.msaa,this.supportedSamples||[],{coarse:this.coarse,quality:this.config.quality});if(e!==this.samples){this.samples=e;for(const t of[this.composer.renderTarget1,this.composer.renderTarget2])t.samples=e,t.dispose();for(const[t,i]of this.materials)qh(i.material,this.config.materials[t]||i.original,i.original,e)}}applyPost(){if(!this.renderer)return;const e=this.config.post,t=_c(this.config),i=vc(this.config),n=this.config.render.msaa==="auto"&&!this.config.render.alpha&&this.config.quality!=="fluid"&&this.config.inspection.view==="pbr";this.outputPass.uniforms.pvSmooth.value=n?this.coarse?.88:.58:0,this.bloom.enabled=t.bloom,this.bloom.strength=Math.min(.14,i.glow),this.bloom.radius=i.radius,this.bloom.threshold=i.threshold,this.bokeh.enabled=t.dof,this.grade.enabled=t.grade&&(i.contrast!==1||i.saturation!==1||i.vignette!==0||i.warmth!==0);for(const r of["contrast","saturation","vignette","warmth"])this.grade.uniforms[r]&&(this.grade.uniforms[r].value=i[r]);this.renderer.toneMapping=this.config.inspection.view==="normals"?Ei:{aces:Ks,neutral:va,agx:ga}[e.tone]}applyInspection(){const{inspection:e,section:t,render:i}=this.config,n=JSON.stringify(t);if(this.modelBounds&&n!==this.sectionKey&&(this.localPlanes=py(t,this.modelBounds),this.worldPlanes=this.localPlanes.map(r=>r.clone()),this.sectionKey=n,this.disposeObject(this.sectionHelpers),this.sectionHelpers.clear(),t.helpers))for(const r of this.worldPlanes){const a=new Qp(r,Math.max(...this.modelSize.toArray())*1.15,16759627);a.traverse(o=>{o.material&&(o.material.depthWrite=!1,o.material.transparent=!0,o.material.opacity=o.isMesh?.045:.5)}),this.sectionHelpers.add(a)}this.sectionHelpers.visible=t.enabled&&t.helpers&&!i.alpha,this.updateSectionTransform();for(const r of this.meshes){const a=r.userData.pvBaseMaterials,o=Array.isArray(a)?a:[a];for(const l of o)l.wireframe=e.view==="wire",l.clipShadows=!0,l.clippingPlanes=this.worldPlanes;if(e.view==="normals"&&!r.userData.pvNormals&&(r.userData.pvNormals=o.map(()=>new hp({side:ft}))),r.userData.pvNormals)for(const l of r.userData.pvNormals)l.clippingPlanes=this.worldPlanes;if(r.material=e.view==="normals"?Array.isArray(a)?r.userData.pvNormals:r.userData.pvNormals[0]:a,e.view==="overlay"&&!r.userData.pvWire){const l=new Pt({color:16759627,wireframe:!0,transparent:!0,opacity:e.wireOpacity,depthWrite:!1,toneMapped:!1}),c=Yu(r,l);r.add(c),r.userData.pvWire=c}if(r.userData.pvWire){const l=r.userData.pvWire;l.visible=e.view==="overlay",l.material.opacity=e.wireOpacity,l.material.clippingPlanes=this.worldPlanes}}}updateSectionTransform(){this.product.updateMatrixWorld(!0),this.localPlanes.forEach((e,t)=>this.worldPlanes[t].copy(e).applyMatrix4(this.product.matrixWorld))}releaseInspection(){var e;for(const t of this.meshes){t.userData.pvBaseMaterials&&(t.material=t.userData.pvBaseMaterials),(e=t.userData.pvNormals)==null||e.forEach(n=>n.dispose());const i=t.userData.pvWire;i&&(t.remove(i),i.material.dispose()),delete t.userData.pvWire,delete t.userData.pvNormals}}reportStats(e={}){var t,i;this.renderer&&((i=(t=this.events).onStats)==null||i.call(t,{...e,samples:this.samples||0,width:Math.round(this.size.width*(this.effectiveDpr||1)),height:Math.round(this.size.height*(this.effectiveDpr||1)),triangles:this.triangles||0,calls:this.renderer.info.render.calls,scale:this.config.render.resolution*(this.config.render.adaptive?this.monitor.scale:1)}))}applyLights(e){const t=Ms((e.temperature-2e3)/7e3,0,1),i=new re("#ffbe7a").lerp(new re("#c3dcff"),t),n={warm:"#ffb84f",neutral:"#f2f0e7",cool:"#77aaff"}[e.tint];this.key.color.copy(i),e.keyColor&&this.key.color.set(e.keyColor),this.key.intensity=e.key*e.intensity,this.fill.color.set(e.fillColor||(e.preset==="bicolor"?"#65aaff":"#c9d7ef")),this.fill.intensity=e.fill*e.intensity,this.rim.color.set(e.rimColor||n),this.rim.intensity=e.rim*e.intensity;const r=ei(e.elevation??52),a=9;this.key.position.set((e.preset==="split"?-1:-.65)*a*Math.cos(r),a*Math.sin(r),a*.75*Math.cos(r)),this.lights.rotation.y=ei(e.rotation),this.key.shadow.radius=1+e.softness*.085,this.hemi.intensity=(e.ambient??.4)*e.intensity,this.scene.environmentIntensity=(e.environment??.65)*e.intensity}buildStage(e){var r,a,o;for(;this.stage.children.length;){const l=this.stage.children[0];this.stage.remove(l),this.disposeObject(l)}if(this.ring=null,this.outerRing=null,this.particles=null,this.cubeBaseMaterial=null,this.customStage=null,this.environmentTime=0,this.haloReflectionTime=-1/0,xd.includes(e.preset)){this.customStage=_M(e,this.coarse,this.horizon),this.stage.add(this.customStage.group),(a=(r=this.customStage).bindReflection)==null||a.call(r,this.reflector,this);const l=this.customStage;(o=l.ready)==null||o.then(()=>{!this.disposed&&l===this.customStage&&(this.haloReflectionDirty=!0,this.invalidate())})}if(e.preset==="cubes"){const{group:l,baseMaterial:c}=Qx(e);this.cubeBaseMaterial=c,this.stage.add(l)}if(!["cinema","particles","cubes"].includes(e.preset))return;const t=tS(e.seed+82),i=new Float32Array(480);for(let l=0;l<160;l++)i[l*3]=(t()-.5)*17,i[l*3+1]=t()*6+.5,i[l*3+2]=-3-t()*10;const n=new Qe;n.setAttribute("position",new mt(i,3)),this.particles=new rr(n,new Sa({color:"#ffc976",size:.022,transparent:!0,opacity:.3,depthWrite:!1,blending:bn})),this.stage.add(this.particles)}stageContext(){var e,t,i;return{productScale:((e=this.config.transform)==null?void 0:e.scale)||1,productHeight:this.modelSize.y*(((t=this.config.transform)==null?void 0:t.scale)||1),lighting:this.config.lighting,inspection:this.config.inspection,quality:this.config.quality,alpha:this.config.render.alpha,reducedMotion:(i=this.motionPreference)==null?void 0:i.matches,recording:!!this.recording}}frameCamera(e){var A,v;this.motionFramePending=!0;const t=this.size.width,i=this.size.height,n=this.exportPreview&&!this.recording?yd(t,i,this.workspaceInsets,this.exportPreview):null;this.camera.aspect=n?n.width/n.height:t/i,this.camera.setFocalLength(e.focal);const r=n||this.presentation?0:Math.min(t*.6,((A=this.workspaceInsets)==null?void 0:A.right)||0),a=n||this.presentation?0:Math.min(i*.65,((v=this.workspaceInsets)==null?void 0:v.bottom)||0),o=this.presentation&&!n&&!this.recording?wy(i,this.quickInsets):null;if(n?this.camera.setViewOffset(n.width,n.height,-n.x,-n.y,t,i):this.camera.setViewOffset(t,i,r/2,(o==null?void 0:o.offsetY)??a/2,t,i),this.camera.updateProjectionMatrix(),this.grade){const M=this.grade.uniforms.gate.value;n?M.set(t/n.width,i/n.height,-n.x/n.width,1+(n.y-i)/n.height):M.set(1,1,0,0)}const l=this.model?fl(this.model):null,c=l?l.getSize(bi()):this.modelSize,h=l?l.getCenter(bi()):bi(0,c.y*.5+.025,0),u=ei(this.camera.fov),d=h.clone();if(d.y+=.015,e.preset==="campaign"||e.preset==="runner"){const M=Math.max(c.x,c.z),y=Math.sin(2*ei(e.azimuth));d.addScaledVector(bi(Math.cos(ei(e.azimuth)),0,-Math.sin(ei(e.azimuth))),-.033*M*y),d.y-=Math.min(c.y*.115,M*.038)}if(["macro","detail"].includes(e.preset)&&d.copy(h).add(bi(c.x*.22,-c.y*.08,c.z*.36)),dr.includes(e.preset)){const[M,y,w]={signature:[-.29,.06,-.405],optic:[.295,-.055,.416],wheel:[.42,-.22,.303]}[e.preset];d.copy(h).add(bi(c.x*M,c.y*y,c.z*w))}e.targetPoint&&d.fromArray(e.targetPoint);const f=bi(Math.sin(ei(e.azimuth))*Math.cos(ei(e.elevation)),Math.sin(ei(e.elevation)),Math.cos(ei(e.azimuth))*Math.cos(ei(e.elevation))),m=(l==null?void 0:l.clone())||new qt().setFromCenterAndSize(h,c);let x=Ty(m,d,f,u,this.camera.aspect,(t-r)/t,(o==null?void 0:o.heightFraction)??(i-a)/i);(n||this.config.motion.playing)&&["turntable","orbit"].includes(this.config.motion.preset)&&(x=Math.max(x,Math.max(c.x,c.z)/(2*Math.tan(u/2)*this.camera.aspect*.8*(t-r)/t)));const p=["runner","campaign"].includes(e.preset)&&this.camera.aspect<1?Ti.lerp(.815,1,Ms((this.camera.aspect-.62)/.38,0,1)):1,b=e.orbitRadius||(dr.includes(e.preset)?Math.max(...c.toArray())*e.distance*e.focal/35*1.12/Math.min(1,this.camera.aspect):x*e.distance*p);this.desiredTarget.copy(d),this.desiredPosition.copy(f).multiplyScalar(b).add(d),this.controls&&(this.controls.maxDistance=Math.max(30,x*2.5))}cameraSignature(e){return JSON.stringify([e.preset,e.azimuth,e.elevation,e.distance,e.focal,e.targetPoint,e.orbitRadius])}clearOrbitInertia(){var n;if(!((n=this.controls)!=null&&n.update))return;const e=this.camera.position.clone(),t=this.controls.target.clone(),i=this.controls.enableDamping;this.clearingInertia=!0,this.controls.enableDamping=!1,this.controls.update(),this.camera.position.copy(e),this.controls.target.copy(t),this.controls.update(),this.controls.enableDamping=i,this.clearingInertia=!1}syncManualCamera(){var n,r;this.settling=!1,this.clearOrbitInertia();const e=this.camera.position.clone().sub(this.controls.target),t=e.length();if(!t)return;const i={...this.config.camera,targetPoint:this.controls.target.toArray(),azimuth:Ti.radToDeg(Math.atan2(e.x,e.z)),elevation:Ti.radToDeg(Math.asin(Ms(e.y/t,-1,1))),orbitRadius:t};this.desiredPosition.copy(this.camera.position),this.desiredTarget.copy(this.controls.target),this.cameraKey=this.cameraSignature(i),(r=(n=this.events).onCameraChange)==null||r.call(n,i)}modelPlacementAction(e){return this.model?e==="ground"?{...this.config.transform,y:0}:fy(this.config.transform,fl(this.model),e,ea(this.config.scene.preset)??0):null}resize(){if(this.recording)return;const e=this.canvas.parentElement.getBoundingClientRect(),t=Math.max(1,e.width),i=Math.max(1,e.height),n=!this.resolutionKey||t!==this.size.width||i!==this.size.height;if(this.size={width:t,height:i},this.renderer){const{width:r,height:a}=this.size,o=by(r,a,window.devicePixelRatio,this.config.quality)*this.config.render.resolution*(this.config.render.adaptive?this.monitor.scale:1),l=`${r}:${a}:${o}`;this.resolutionKey!==l&&(this.renderer.setPixelRatio(o),this.renderer.setSize(r,a,!1),this.composer.setPixelRatio(o),this.composer.setSize(r,a),this.resolutionKey=l),this.renderer.shadowMap.enabled=this.config.quality!=="fluid",this.effectiveDpr=o,this.updateSamples()}n&&(this.frameCamera(this.config.camera),this.transition=!0),this.invalidate(),this.reportStats()}invalidate(){var e;this.dirty=!0,this.renderer&&!this.contextUnavailable&&((e=this.loop)==null||e.invalidate())}setWorkspace(e){this.workspaceInsets&&Math.abs(this.workspaceInsets.right-e.right)<1&&Math.abs(this.workspaceInsets.bottom-e.bottom)<1||(this.workspaceInsets=e,!this.recording&&(!this.manual&&!this.settling&&(this.frameCamera(this.config.camera),this.clearOrbitInertia(),this.transition=!0),this.invalidate()))}setTab(e){this.activeTab=e,this.setSelected(this.config.selectedMaterial,e==="product")}setExportPreview(e){JSON.stringify(this.exportPreview||null)!==JSON.stringify(e||null)&&(this.exportPreview=e||null,!this.recording&&(this.frameCamera(this.config.camera),this.clearOrbitInertia(),this.transition=!0,this.invalidate()))}setPresentation(e,t=null){var i,n,r,a;this.presentation===e&&((i=this.quickInsets)==null?void 0:i.top)===(t==null?void 0:t.top)&&((n=this.quickInsets)==null?void 0:n.bottom)===(t==null?void 0:t.bottom)||(this.presentation=e,this.quickInsets=t,(a=(r=this.events).onHover)==null||a.call(r,null),!this.recording&&(this.frameCamera(this.config.camera),this.clearOrbitInertia(),this.transition=!0,this.invalidate()))}setFocusMode(e){this.focusMode=e,this.canvas.classList.toggle("is-focusing",e)}setSelected(e,t){const i=`${e}:${t}`;if(i!==this.selectedKey){this.selectedKey=i;for(const[n,r]of this.materials)r.material.emissive&&(r.baseEmissive||(r.baseEmissive=r.material.emissive.clone()),r.material.emissive.copy(r.baseEmissive),t&&n===e&&r.material.emissive.lerp(this.selectionColor,.025));this.invalidate()}}pick(e,t){var u,d,f,m,x,g,p,b,A,v,M,y;if(!this.renderer||!this.ready||this.contextUnavailable)return;const i=this.canvas.getBoundingClientRect(),n=new Jp;n.setFromCamera(new oe((e.clientX-i.left)/i.width*2-1,-(e.clientY-i.top)/i.height*2+1),this.camera);const r=my(n.intersectObjects(this.meshes,!1),this.worldPlanes,this.config.inspection.view==="normals"?void 0:Ku);if(!r){(t==="hover"||t==="select")&&((d=(u=this.events).onHover)==null||d.call(u,null)),t==="select"&&((m=(f=this.events).onEmpty)==null||m.call(f));return}if(t==="focus"){const w=this.camera.position.clone().sub(this.controls.target),_=w.length();(g=(x=this.events).onFocus)==null||g.call(x,r.point.toArray(),_*.85,{azimuth:Ti.radToDeg(Math.atan2(w.x,w.z)),elevation:Ti.radToDeg(Math.asin(Ms(w.y/_,-1,1)))}),this.setFocusMode(!1);return}const a=r.object.userData.pvBaseMaterials,o=Array.isArray(a)?a[r.face.materialIndex]:a,l=(p=o==null?void 0:o.userData.pv)==null?void 0:p.id,c=this.product.worldToLocal(r.point.clone()).toArray(),h={id:l,mesh:r.object.uuid,uvChannel:((b=o==null?void 0:o.map)==null?void 0:b.channel)??0,uvChannels:pl(r.object.geometry),x:e.clientX-i.left,y:e.clientY-i.top,point:c};t==="hover"?(v=(A=this.events).onHover)==null||v.call(A,h):(y=(M=this.events).onSelect)==null||y.call(M,l,h)}tick(e){var x,g,p,b,A,v,M,y,w,_,T,R,L,D,U,C,N,z,X,Q,q,W,te,ie;if(this.disposed||!this.renderer||this.contextUnavailable||document.hidden)return!1;const t=this.config.render.fps==="auto"?this.coarse?30:60:this.config.render.fps;if(!this.dirty&&e-this.lastFrame<1e3/t-1)return!0;this.dirty=!1,this.rendering=!0;const i=Math.min((e-this.lastFrame)/1e3,.05);if(this.lastFrame=e,this.transition){const se=(x=this.motionPreference)!=null&&x.matches?1:1-Math.exp(-i*8.6),pe=new ua().setFromVector3(this.camera.position.clone().sub(this.controls.target)),Ne=new ua().setFromVector3(this.desiredPosition.clone().sub(this.desiredTarget)),Ve=Ne.theta-pe.theta;pe.theta+=Math.atan2(Math.sin(Ve),Math.cos(Ve))*se,pe.phi+=(Ne.phi-pe.phi)*se,pe.radius+=(Ne.radius-pe.radius)*se,this.controls.target.lerp(this.desiredTarget,se),this.camera.position.setFromSpherical(pe).add(this.controls.target),this.camera.lookAt(this.controls.target),this.camera.position.distanceTo(this.desiredPosition)<.003&&this.controls.target.distanceTo(this.desiredTarget)<.003&&(this.transition=!1,this.motionFramePending&&["orbit","dolly","idle","arc"].includes(this.config.motion.preset)&&(this.motionTime=(this.config.motion.cursor||0)*(this.config.motion.duration||12),this.motionPosition=this.camera.position.clone(),this.motionTarget=this.controls.target.clone()),this.motionFramePending=!1)}const n=this.manual||this.settling?(g=this.controls)==null?void 0:g.update():!1;this.settling&&(!n||e-this.settleStart>1800)&&this.syncManualCamera();const r=this.config.motion,a=this.ready&&r.playing&&r.preset!=="still"&&!this.manual&&!this.settling&&!this.transition;if(a||this.scrubPending){a&&(this.motionTime+=i*r.speed),this.scrubPending=!1;const se=vo(r,this.motionTime);if(r.preset==="turntable"&&(this.product.rotation[r.axis]=(this.motionBaseAngle||0)+se.angle,this.model&&(r.axis!=="y"||(p=this.placement)!=null&&p.rotation.x||(b=this.placement)!=null&&b.rotation.z)&&Zn(this.product,this.model,this.motionGroundY??0)),["orbit","idle","arc"].includes(r.preset)){const pe=(this.motionPosition||this.desiredPosition).clone().sub(this.motionTarget||this.desiredTarget);pe.applyAxisAngle(bi(0,1,0),se.angle),r.preset!=="orbit"&&pe.multiplyScalar(se.dolly),this.camera.position.copy(this.motionTarget||this.desiredTarget).add(pe),this.camera.lookAt(this.controls.target)}if(r.preset==="dolly"){const pe=this.motionTarget||this.desiredTarget,Ne=(this.motionPosition||this.desiredPosition).clone().sub(pe).multiplyScalar(se.dolly);this.camera.position.copy(pe).add(Ne),this.camera.lookAt(pe)}se.ended&&!this.recording&&((v=(A=this.events).onMotionEnd)==null||v.call(A))}((M=this.camera)==null?void 0:M.position.y)<.095&&this.config.scene.preset!=="void"&&(this.camera.position.y=.095,this.camera.lookAt(this.controls.target));const o=(y=this.animations)==null?void 0:y.update(this.recording?0:i);o!=null&&o.moving&&this.model&&Zn(this.product,this.model,this.motionGroundY??0),o!=null&&o.ended&&!this.recording&&((_=(w=this.events)==null?void 0:w.onAnimationEnd)==null||_.call(w,this.animations.cursor)),o!=null&&o.moving&&!this.recording&&e-(this.lastAnimationReport||0)>100&&(this.lastAnimationReport=e,(R=(T=this.events)==null?void 0:T.onAnimationTime)==null||R.call(T,this.animations.cursor));const l=this.stage.visible&&((L=this.particles)==null?void 0:L.visible)&&this.particles.material.opacity>0;l&&(this.particles.rotation.y+=i*.007),this.environmentTime=(this.environmentTime||0)+i;const c=this.stage.visible&&((D=this.customStage)==null?void 0:D.update(this.config.scene,this.environmentTime,this.stageContext())),h=this.scene.environment,u=(U=this.stageEnvironment)==null?void 0:U.update(e,!!this.recording);if(h!==this.scene.environment&&(this.haloReflectionDirty=!0),(this.transition||this.manual||this.settling||n||a||o!=null&&o.moving)&&(this.haloReflectionDirty=!0),(C=this.bokeh)!=null&&C.enabled){const se=this.config.camera.focusPoint?this.focusPoint.fromArray(this.config.camera.focusPoint):this.controls.target;this.bokeh.uniforms.focus.value=this.config.camera.autoFocus?this.camera.position.distanceTo(se):this.config.camera.focus}this.worldPlanes.length&&this.updateSectionTransform();const d=(N=this.effects)==null?void 0:N.update(i,{camera:this.camera,height:this.size.height*this.renderer.getPixelRatio(),deforming:!!(o!=null&&o.moving),forcePose:!!this.recording,absoluteTime:this.recording?this.effectsVideoTime:void 0});d&&(this.haloReflectionDirty=!0),(z=this.effects)!=null&&z.enabled&&!this.recording&&e-(this.lastEffectsReport||0)>120&&(this.lastEffectsReport=e,(Q=(X=this.events).onEffectsTime)==null||Q.call(X,this.effects.cursor)),this.renderer.info.reset(),(W=this.contactShadow)==null||W.update(this.renderer,this.config,e,a&&r.preset==="turntable"||(o==null?void 0:o.moving),!!this.recording&&(r.preset==="turntable"||!!((q=this.config.animation)!=null&&q.playing))),this.composer.render(i),this.rendering=!1;const f=!!(this.transition||this.manual||this.settling||n||a||o!=null&&o.moving&&!o.ended||l||c||u||d||(te=this.customStage)!=null&&te.usesCachedReflection&&((ie=this.reflector)!=null&&ie.visible||this.customStage.reflectionActive)&&this.haloReflectionDirty),m=this.monitor.sample(e,t,this.config.render.adaptive);return m&&!this.recording&&(this.reportStats(m),m.changed&&this.resize()),f||(this.monitor.reset(),this.reportStats({idle:!0})),f}rewindMotion(){var e;this.motionTime=0,this.motionBaseAngle=0,this.product.rotation.set(0,0,0),this.product.position.set(0,0,0),this.model&&Zn(this.product,this.model,this.motionGroundY??0),["orbit","dolly","idle","arc"].includes(this.config.motion.preset)&&this.motionPosition&&(this.camera.position.copy(this.motionPosition),this.controls.target.copy(this.motionTarget),this.camera.lookAt(this.controls.target)),this.scrubPending=!0,this.transition=!1,this.clearOrbitInertia(),(e=this.contactShadow)==null||e.invalidate(),this.invalidate()}async captureVideo(e){var a,o,l,c,h,u,d,f,m,x,g,p,b,A,v,M,y;if(!this.renderer||!this.ready||this.contextUnavailable||this.recording)throw new Error("Il render 3D non è pronto.");if(this.config.render.alpha)throw new Error("Disattiva Alpha per il video; PNG conserva la trasparenza.");await Promise.all([(a=this.customStage)==null?void 0:a.ready,(o=this.stageEnvironment)==null?void 0:o.ready]);const{width:t,height:i,fps:n}=Md(e),r={config:this.config,camera:this.camera.clone(),target:this.controls.target.clone(),size:{...this.size},dpr:this.renderer.getPixelRatio(),presentation:this.presentation,position:this.product.position.clone(),quaternion:this.product.quaternion.clone(),desiredPosition:this.desiredPosition.clone(),desiredTarget:this.desiredTarget.clone(),motionPosition:(l=this.motionPosition)==null?void 0:l.clone(),motionTarget:(c=this.motionTarget)==null?void 0:c.clone(),motionTime:this.motionTime,motionBaseAngle:this.motionBaseAngle,animationTime:(h=this.animations)==null?void 0:h.time,transition:this.transition,motionFramePending:this.motionFramePending,helpers:this.sectionHelpers.visible,environmentTime:this.environmentTime,stagePhase:(u=this.customStage)==null?void 0:u.phase,gate:(d=this.grade)==null?void 0:d.uniforms.gate.value.clone(),enabled:this.controls.enabled,particleRotation:(f=this.particles)==null?void 0:f.rotation.y,effects:(m=this.effects)==null?void 0:m.snapshot()};this.recording=!0,this.loop.setPaused(!0),this.controls.enabled=!1;try{this.clearOrbitInertia(),this.manual=!1,this.settling=!1,this.presentation=!0,this.sectionHelpers.visible=!1,this.config={...r.config,motion:{...r.config.motion,playing:r.config.motion.preset!=="still",cursor:0},render:{...r.config.render,fps:n,adaptive:!1}},this.size={width:t,height:i},this.renderer.setPixelRatio(1),this.renderer.setSize(t,i,!1),this.composer.setPixelRatio(1),this.composer.setSize(t,i),this.product.rotation.set(0,0,0),this.product.position.set(0,0,0),this.model&&Zn(this.product,this.model,this.motionGroundY??0),this.frameCamera(this.config.camera),this.camera.position.copy(this.desiredPosition),this.controls.target.copy(this.desiredTarget),this.camera.lookAt(this.controls.target),this.motionPosition=this.camera.position.clone(),this.motionTarget=this.controls.target.clone(),this.motionTime=0,this.motionBaseAngle=0,this.product.rotation.set(0,0,0),this.product.position.set(0,0,0),this.model&&Zn(this.product,this.model,this.motionGroundY??0),this.transition=!1,this.motionFramePending=!1,this.environmentTime=0,this.setSelected("",!1),(x=this.contactShadow)==null||x.invalidate(),(p=(g=this.effects)==null?void 0:g.trails)==null||p.clear();const w=performance.now();return await Sd(this.canvas,_=>{var R,L,D,U;if(this.disposed||this.contextUnavailable)throw new Error("Il contesto 3D è stato interrotto.");this.motionTime=Math.max(0,_)*this.config.motion.speed,this.scrubPending=!0,(R=this.config.animation)!=null&&R.playing&&((L=this.animations)==null||L.sample((r.animationTime||0)+Math.max(0,_)*this.config.animation.speed));const T=this.config.motion.playing;this.config.motion.playing=!1,this.environmentTime=_,this.particles&&(this.particles.rotation.y=_*.007),this.effectsVideoTime=(((D=r.effects)==null?void 0:D.time)||0)+((U=this.config.effects)!=null&&U.playing?_*this.config.effects.speed:0),this.lastFrame=w+_*1e3,this.dirty=!0;try{this.tick(w+_*1e3)}finally{this.config.motion.playing=T}},e)}finally{this.config=r.config,this.presentation=r.presentation,this.size=r.size,this.product.position.copy(r.position),this.product.quaternion.copy(r.quaternion),this.camera.copy(r.camera),this.controls.target.copy(r.target),this.desiredPosition.copy(r.desiredPosition),this.desiredTarget.copy(r.desiredTarget),this.motionPosition=r.motionPosition,this.motionTarget=r.motionTarget,this.motionTime=r.motionTime,this.motionBaseAngle=r.motionBaseAngle,this.transition=r.transition,this.motionFramePending=r.motionFramePending,this.environmentTime=r.environmentTime,r.gate&&this.grade.uniforms.gate.value.copy(r.gate),this.sectionHelpers.visible=r.helpers,this.controls.enabled=r.enabled,this.scrubPending=!1,this.particles&&(this.particles.rotation.y=r.particleRotation),(b=this.animations)==null||b.seek(r.animationTime||0),Number.isFinite(r.stagePhase)&&((v=(A=this.customStage)==null?void 0:A.restorePhase)==null||v.call(A,r.stagePhase,r.environmentTime)),this.haloReflectionDirty=!0,this.haloReflectionTime=-1/0,r.effects&&((M=this.effects)==null||M.restore(r.effects)),this.effectsVideoTime=void 0,this.recording=!1,this.disposed||(this.renderer.setPixelRatio(r.dpr),this.renderer.setSize(r.size.width,r.size.height,!1),this.composer.setPixelRatio(r.dpr),this.composer.setSize(r.size.width,r.size.height),this.setSelected(this.config.selectedMaterial,this.activeTab==="product"&&!this.presentation),(y=this.contactShadow)==null||y.invalidate(),this.monitor.reset(),this.lastFrame=performance.now(),this.loop.setPaused(document.hidden||!!this.contextUnavailable),this.invalidate())}}async capture(e){var i,n,r,a,o;if(!this.renderer||!this.ready||this.contextUnavailable)throw new Error("L’esportazione richiede il render 3D attivo.");if(await Promise.all([(i=this.customStage)==null?void 0:i.ready,(n=this.stageEnvironment)==null?void 0:n.ready]),e!=null&&e.width&&(e!=null&&e.height)){if(this.recording||this.disposed)throw Error("È già in corso una registrazione.");return eS(this,e)}const t=this.sectionHelpers.visible;this.sectionHelpers.visible=!1;try{return(r=this.stageEnvironment)==null||r.update(performance.now(),!0),this.haloReflectionDirty=!0,this.haloReflectionTime=-1/0,(a=this.effects)==null||a.update(0,{camera:this.camera,height:this.size.height*this.renderer.getPixelRatio(),forcePose:!0}),(o=this.contactShadow)==null||o.update(this.renderer,this.config,performance.now(),!1,!0),this.composer.render(0),new Promise((l,c)=>this.canvas.toBlob(h=>h?l(h):c(new Error("Esportazione non riuscita.")),"image/png"))}finally{this.sectionHelpers.visible=t,this.invalidate()}}disposeObject(e){const t=new Set,i=new Set,n=new Set;e.traverse(r=>{var a;r.geometry&&t.add(r.geometry);for(const o of Array.isArray(r.material)?r.material:r.material?[r.material]:[]){i.add(o);for(const l of Object.values(o))l!=null&&l.isTexture&&l!==this.environment&&n.add(l);for(const l of((a=o.userData)==null?void 0:a.ownedTextures)||[])n.add(l)}}),t.forEach(r=>r.dispose()),i.forEach(r=>r.dispose()),n.forEach(r=>r.dispose())}dispose(){var e,t,i,n,r,a,o,l,c,h,u,d,f,m,x,g,p,b,A;this.disposed=!0,this.loadToken++,(e=this.loadAbort)==null||e.abort(),(t=this.loop)==null||t.dispose(),(i=this.detachSurfaceInput)==null||i.call(this),document.removeEventListener("visibilitychange",this.visibilityChanged),(r=(n=this.motionPreference).removeEventListener)==null||r.call(n,"change",this.motionPreferenceChanged),(a=this.stageEnvironment)==null||a.dispose(),(o=this.effects)==null||o.dispose(),this.releaseInspection(),(l=this.animations)==null||l.dispose(),(c=this.contactShadow)==null||c.dispose(),this.resizeObserver.disconnect(),(h=this.controls)==null||h.dispose(),(u=this.draco)==null||u.dispose(),this.canvas.removeEventListener("webglcontextlost",this.contextLost),this.disposeObject(this.scene),(d=this.reflector)==null||d.dispose(),(f=this.composer)==null||f.dispose(),(m=this.bokeh)==null||m.dispose(),(x=this.bloom)==null||x.dispose(),(g=this.grade)==null||g.dispose(),(p=this.outputPass)==null||p.dispose(),(b=this.environmentTarget)==null||b.dispose(),this.key.shadow.dispose(),(A=this.renderer)==null||A.dispose()}}const sS=Object.freeze(Object.defineProperty({__proto__:null,StudioEngine:iS},Symbol.toStringTag,{value:"Module"}));export{Qe as B,re as C,Xl as F,Zf as I,Rn as L,Dt as S,qs as a,si as b,mt as c,Ze as d,Ol as e,sS as f};
