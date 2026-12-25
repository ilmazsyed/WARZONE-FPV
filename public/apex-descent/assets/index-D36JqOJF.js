(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const ac="187",Zh=0,Vc=1,$h=2,Rr=1,Jh=2,Mr=3,ys=0,zn=1,Zt=2,vs=0,ui=1,Zo=2,Wc=3,Xc=4,Qh=5,Ys=100,jh=101,ed=102,td=103,nd=104,id=200,sd=201,rd=202,od=203,wf=204,Ef=205,ad=206,ld=207,cd=208,ud=209,fd=210,hd=211,dd=212,pd=213,md=214,hl=0,dl=1,pl=2,Ur=3,ml=4,gl=5,xl=6,_l=7,Tf=0,gd=1,xd=2,Bi=0,lc=1,cc=2,uc=3,ha=4,fc=5,hc=6,dc=7,Af=300,Qs=301,Fr=302,ya=303,ba=304,js=1e3,Oi=1001,vl=1002,An=1003,_d=1004,no=1005,hn=1006,wa=1007,Ji=1008,Yn=1009,Rf=1010,Cf=1011,Or=1012,pc=1013,Ei=1014,fi=1015,Hn=1016,mc=1017,gc=1018,er=1020,Pf=35902,Lf=35899,Df=1021,If=1022,yi=1023,is=1026,Qi=1027,xc=1028,_c=1029,bs=1030,vc=1031,Mc=1033,Go=33776,Ho=33777,Vo=33778,Wo=33779,Ml=35840,Sl=35841,yl=35842,bl=35843,wl=36196,El=37492,Tl=37496,Al=37488,Rl=37489,$o=37490,Cl=37491,Pl=37808,Ll=37809,Dl=37810,Il=37811,Nl=37812,Ul=37813,Fl=37814,Ol=37815,Bl=37816,zl=37817,kl=37818,Gl=37819,Hl=37820,Vl=37821,Wl=36492,Xl=36494,ql=36495,Yl=36283,Kl=36284,Jo=36285,Zl=36286,vd=3200,$l=0,Md=1,$i="",an="srgb",Qo="srgb-linear",jo="linear",Gt="srgb",Ea=7680,Sd=519,yd=512,bd=513,wd=514,Nf=515,Ed=516,Td=517,Uf=518,Ff=519,Of=35044,Sn=35048,qc="300 es",hi=2e3,Br=2001;function Ad(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Rd(){const n=ea("canvas");return n.style.display="block",n}const Yc={};function ta(...n){const e="THREE."+n.shift();console.log(e,...n)}function Bf(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ht(...n){n=Bf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Dt(...n){n=Bf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Xo(...n){const e=n.join(" ");e in Yc||(Yc[e]=!0,ht(...n))}function Cd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Pd={[hl]:hl,[pl]:xl,[ml]:ml,[Ur]:gl,[dl]:dl,[xl]:pl,[_l]:_l,[gl]:Ur};class Ts{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ta=Math.PI/180,Jl=180/Math.PI;function rs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]).toLowerCase()}function Tt(n,e,t){return Math.max(e,Math.min(t,n))}function Ld(n,e){return(n%e+e)%e}function Aa(n,e,t){return(1-t)*n+t*e}function Dd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function da(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zf(n,e){if(e.constructor===Float32Array)return n;const t=da(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function kf(n,e){if(e.constructor===Float32Array)return n;const t=da(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}class Re{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class bi{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],h=r[o+0],p=r[o+1],g=r[o+2],S=r[o+3];if(f!==S||l!==h||c!==p||u!==g){let m=l*h+c*p+u*g+f*S;m<0&&(h=-h,p=-p,g=-g,S=-S,m=-m);let d=1-a;if(m<.9995){const v=Math.acos(m),b=Math.sin(v);d=Math.sin(d*v)/b,a=Math.sin(a*v)/b,l=l*d+h*a,c=c*d+p*a,u=u*d+g*a,f=f*d+S*a}else{l=l*d+h*a,c=c*d+p*a,u=u*d+g*a,f=f*d+S*a;const v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[o],h=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*f+l*p-c*h,e[t+1]=l*g+u*h+c*f-a*p,e[t+2]=c*g+u*p+a*h-l*f,e[t+3]=u*g-a*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),f=a(r/2),h=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f-h*p*g;break;case"YXZ":this._x=h*u*f+c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f+h*p*g;break;case"ZXY":this._x=h*u*f-c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f-h*p*g;break;case"ZYX":this._x=h*u*f-c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f+h*p*g;break;case"YZX":this._x=h*u*f+c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f-h*p*g;break;case"XZY":this._x=h*u*f-c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f+h*p*g;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+a+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ra.copy(this).projectOnVector(e),this.sub(Ra)}reflect(e){return this.sub(Ra.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ra=new z,Kc=new bi;class _t{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],p=i[5],g=i[8],S=s[0],m=s[3],d=s[6],v=s[1],b=s[4],M=s[7],T=s[2],A=s[5],x=s[8];return r[0]=o*S+a*v+l*T,r[3]=o*m+a*b+l*A,r[6]=o*d+a*M+l*x,r[1]=c*S+u*v+f*T,r[4]=c*m+u*b+f*A,r[7]=c*d+u*M+f*x,r[2]=h*S+p*v+g*T,r[5]=h*m+p*b+g*A,r[8]=h*d+p*M+g*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,p=c*r-o*l,g=t*f+i*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/g;return e[0]=f*S,e[1]=(s*c-u*i)*S,e[2]=(a*i-s*o)*S,e[3]=h*S,e[4]=(u*t-s*l)*S,e[5]=(s*r-a*t)*S,e[6]=p*S,e[7]=(i*l-c*t)*S,e[8]=(o*t-i*r)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Xo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ca.makeScale(e,t)),this}rotate(e){return Xo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ca.makeRotation(-e)),this}translate(e,t){return Xo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ca=new _t,Zc=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$c=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Id(){const n={enabled:!0,workingColorSpace:Qo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Gt&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Gt&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?jo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qo]:{primaries:e,whitePoint:i,transfer:jo,toXYZ:Zc,fromXYZ:$c,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:i,transfer:Gt,toXYZ:Zc,fromXYZ:$c,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),n}const At=Id();function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Js(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ps;class Nd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ps===void 0&&(Ps=ea("canvas")),Ps.width=e.width,Ps.height=e.height;const s=Ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ps}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ea("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zi(t[i]/255)*255):t[i]=zi(t[i]);return{data:t,width:e.width,height:e.height}}else return ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ud=0;class Sc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Pa(s[o].image)):r.push(Pa(s[o]))}else r=Pa(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Pa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ht("Texture: Unable to serialize Texture."),{})}let Fd=0;const La=new z;class In extends Ts{constructor(e=In.DEFAULT_IMAGE,t=In.DEFAULT_MAPPING,i=Oi,s=Oi,r=hn,o=Ji,a=yi,l=Yn,c=In.DEFAULT_ANISOTROPY,u=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=rs(),this.name="",this.source=new Sc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(La).x}get height(){return this.source.getSize(La).y}get depth(){return this.source.getSize(La).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){ht(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ht(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case js:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case vl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case js:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case vl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Af;In.DEFAULT_ANISOTROPY=1;class cn{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],g=l[9],S=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+S)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,M=(p+1)/2,T=(d+1)/2,A=(u+h)/4,x=(f+S)/4,y=(g+m)/4;return b>M&&b>T?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=A/i,r=x/i):M>T?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=A/s,r=y/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=x/r,s=y/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(f-S)*(f-S)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-S)/v,this.z=(h-u)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Od extends Ts{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new cn(0,0,e,t),this.scissorTest=!1,this.viewport=new cn(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Sc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vn extends Od{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Gf extends In{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bd extends In{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Pt{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,u,f,h,p,g,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,f,h,p,g,S,m)}set(e,t,i,s,r,o,a,l,c,u,f,h,p,g,S,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=g,d[11]=S,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=o*u,p=o*f,g=a*u,S=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+g*c,t[5]=h-S*c,t[9]=-a*l,t[2]=S-h*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*u,p=l*f,g=c*u,S=c*f;t[0]=h+S*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=S+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*u,p=l*f,g=c*u,S=c*f;t[0]=h-S*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=S-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*u,p=o*f,g=a*u,S=a*f;t[0]=l*u,t[4]=g*c-p,t[8]=h*c+S,t[1]=l*f,t[5]=S*c+h,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,p=o*c,g=a*l,S=a*c;t[0]=l*u,t[4]=S-h*f,t[8]=g*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*f+g,t[10]=h-S*f}else if(e.order==="XZY"){const h=o*l,p=o*c,g=a*l,S=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+S,t[5]=o*u,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*u,t[10]=S*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zd,e,kd)}lookAt(e,t,i){const s=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Hi.crossVectors(i,Wn),Hi.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Hi.crossVectors(i,Wn)),Hi.normalize(),io.crossVectors(Wn,Hi),s[0]=Hi.x,s[4]=io.x,s[8]=Wn.x,s[1]=Hi.y,s[5]=io.y,s[9]=Wn.y,s[2]=Hi.z,s[6]=io.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],p=i[13],g=i[2],S=i[6],m=i[10],d=i[14],v=i[3],b=i[7],M=i[11],T=i[15],A=s[0],x=s[4],y=s[8],F=s[12],C=s[1],U=s[5],P=s[9],O=s[13],I=s[2],L=s[6],R=s[10],B=s[14],W=s[3],k=s[7],V=s[11],K=s[15];return r[0]=o*A+a*C+l*I+c*W,r[4]=o*x+a*U+l*L+c*k,r[8]=o*y+a*P+l*R+c*V,r[12]=o*F+a*O+l*B+c*K,r[1]=u*A+f*C+h*I+p*W,r[5]=u*x+f*U+h*L+p*k,r[9]=u*y+f*P+h*R+p*V,r[13]=u*F+f*O+h*B+p*K,r[2]=g*A+S*C+m*I+d*W,r[6]=g*x+S*U+m*L+d*k,r[10]=g*y+S*P+m*R+d*V,r[14]=g*F+S*O+m*B+d*K,r[3]=v*A+b*C+M*I+T*W,r[7]=v*x+b*U+M*L+T*k,r[11]=v*y+b*P+M*R+T*V,r[15]=v*F+b*O+M*B+T*K,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],g=e[3],S=e[7],m=e[11],d=e[15],v=l*p-c*h,b=a*p-c*f,M=a*h-l*f,T=o*p-c*u,A=o*h-l*u,x=o*f-a*u;return t*(S*v-m*b+d*M)-i*(g*v-m*T+d*A)+s*(g*b-S*T+d*x)-r*(g*M-S*A+m*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],g=e[12],S=e[13],m=e[14],d=e[15],v=t*a-i*o,b=t*l-s*o,M=t*c-r*o,T=i*l-s*a,A=i*c-r*a,x=s*c-r*l,y=u*S-f*g,F=u*m-h*g,C=u*d-p*g,U=f*m-h*S,P=f*d-p*S,O=h*d-p*m,I=v*O-b*P+M*U+T*C-A*F+x*y;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/I;return e[0]=(a*O-l*P+c*U)*L,e[1]=(s*P-i*O-r*U)*L,e[2]=(S*x-m*A+d*T)*L,e[3]=(h*A-f*x-p*T)*L,e[4]=(l*C-o*O-c*F)*L,e[5]=(t*O-s*C+r*F)*L,e[6]=(m*M-g*x-d*b)*L,e[7]=(u*x-h*M+p*b)*L,e[8]=(o*P-a*C+c*y)*L,e[9]=(i*C-t*P-r*y)*L,e[10]=(g*A-S*M+d*v)*L,e[11]=(f*M-u*A-p*v)*L,e[12]=(a*F-o*U-l*y)*L,e[13]=(t*U-i*F+s*y)*L,e[14]=(S*b-g*T-m*v)*L,e[15]=(u*T-f*b+h*v)*L,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,p=r*u,g=r*f,S=o*u,m=o*f,d=a*f,v=l*c,b=l*u,M=l*f,T=i.x,A=i.y,x=i.z;return s[0]=(1-(S+d))*T,s[1]=(p+M)*T,s[2]=(g-b)*T,s[3]=0,s[4]=(p-M)*A,s[5]=(1-(h+d))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(g+b)*x,s[9]=(m-v)*x,s[10]=(1-(h+S))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Ls.set(s[0],s[1],s[2]).length();const a=Ls.set(s[4],s[5],s[6]).length(),l=Ls.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ri.copy(this);const c=1/o,u=1/a,f=1/l;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=u,ri.elements[5]*=u,ri.elements[6]*=u,ri.elements[8]*=f,ri.elements[9]*=f,ri.elements[10]*=f,t.setFromRotationMatrix(ri),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=hi,l=!1){const c=this.elements,u=2*r/(t-e),f=2*r/(i-s),h=(t+e)/(t-e),p=(i+s)/(i-s);let g,S;if(l)g=r/(o-r),S=o*r/(o-r);else if(a===hi)g=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===Br)g=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=hi,l=!1){const c=this.elements,u=2/(t-e),f=2/(i-s),h=-(t+e)/(t-e),p=-(i+s)/(i-s);let g,S;if(l)g=1/(o-r),S=o/(o-r);else if(a===hi)g=-2/(o-r),S=-(o+r)/(o-r);else if(a===Br)g=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ls=new z,ri=new Pt,zd=new z(0,0,0),kd=new z(1,1,1),Hi=new z,io=new z,Wn=new z,Jc=new Pt,Qc=new bi;class ss{constructor(e=0,t=0,i=0,s=ss.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Tt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Jc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qc.setFromEuler(this),this.setFromQuaternion(Qc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ss.DEFAULT_ORDER="XYZ";class Hf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Gd=0;const jc=new z,Ds=new bi,Ri=new Pt,so=new z,cr=new z,Hd=new z,Vd=new bi,eu=new z(1,0,0),tu=new z(0,1,0),nu=new z(0,0,1),iu={type:"added"},Wd={type:"removed"},Is={type:"childadded",child:null},Da={type:"childremoved",child:null};class tn extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const e=new z,t=new ss,i=new bi,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new _t}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(eu,e)}rotateY(e){return this.rotateOnAxis(tu,e)}rotateZ(e){return this.rotateOnAxis(nu,e)}translateOnAxis(e,t){return jc.copy(e).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eu,e)}translateY(e){return this.translateOnAxis(tu,e)}translateZ(e){return this.translateOnAxis(nu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?so.copy(e):so.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(cr,so,this.up):Ri.lookAt(so,cr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(Ri),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(iu),Is.child=e,this.dispatchEvent(Is),Is.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wd),Da.child=e,this.dispatchEvent(Da),Da.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(iu),Is.child=e,this.dispatchEvent(Is),Is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,e,Hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,Vd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}tn.DEFAULT_UP=new z(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Wt extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xd={type:"move"};class Ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const S of e.hand.values()){const m=t.getJointPose(S,i),d=this._getHandJoint(c,S);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Wt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},ro={h:0,s:0,l:0};function Na(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ye{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=i,At.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=At.workingColorSpace){if(e=Ld(e,1),t=Tt(t,0,1),i=Tt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Na(o,r,e+1/3),this.g=Na(o,r,e),this.b=Na(o,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=an){function i(r){r!==void 0&&parseFloat(r)<1&&ht("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ht("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ht("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){const i=Vf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ht("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return At.workingToColorSpace(Ln.copy(this),e),Math.round(Tt(Ln.r*255,0,255))*65536+Math.round(Tt(Ln.g*255,0,255))*256+Math.round(Tt(Ln.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Ln.copy(this),t);const i=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=an){At.workingToColorSpace(Ln.copy(this),e);const t=Ln.r,i=Ln.g,s=Ln.b;return e!==an?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(ro);const i=Aa(Vi.h,ro.h,t),s=Aa(Vi.s,ro.s,t),r=Aa(Vi.l,ro.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new Ye;Ye.NAMES=Vf;class yc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new yc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class qd extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const oi=new z,Ci=new z,Ua=new z,Pi=new z,Ns=new z,Us=new z,su=new z,Fa=new z,Oa=new z,Ba=new z,za=new cn,ka=new cn,Ga=new cn;class ei{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),oi.subVectors(e,t),s.cross(oi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){oi.subVectors(s,t),Ci.subVectors(i,t),Ua.subVectors(e,t);const o=oi.dot(oi),a=oi.dot(Ci),l=oi.dot(Ua),c=Ci.dot(Ci),u=Ci.dot(Ua),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const h=1/f,p=(c*l-a*u)*h,g=(o*u-a*l)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return za.setScalar(0),ka.setScalar(0),Ga.setScalar(0),za.fromBufferAttribute(e,t),ka.fromBufferAttribute(e,i),Ga.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(za,r.x),o.addScaledVector(ka,r.y),o.addScaledVector(Ga,r.z),o}static isFrontFacing(e,t,i,s){return oi.subVectors(i,t),Ci.subVectors(e,t),oi.cross(Ci).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),oi.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ei.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return ei.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Ns.subVectors(s,i),Us.subVectors(r,i),Fa.subVectors(e,i);const l=Ns.dot(Fa),c=Us.dot(Fa);if(l<=0&&c<=0)return t.copy(i);Oa.subVectors(e,s);const u=Ns.dot(Oa),f=Us.dot(Oa);if(u>=0&&f<=u)return t.copy(s);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Ns,o);Ba.subVectors(e,r);const p=Ns.dot(Ba),g=Us.dot(Ba);if(g>=0&&p<=g)return t.copy(r);const S=p*c-l*g;if(S<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Us,a);const m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return su.subVectors(r,s),a=(f-u)/(f-u+(p-g)),t.copy(s).addScaledVector(su,a);const d=1/(m+S+h);return o=S*d,a=h*d,t.copy(i).addScaledVector(Ns,o).addScaledVector(Us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class As{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oo.copy(i.boundingBox)),oo.applyMatrix4(e.matrixWorld),this.union(oo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ur),ao.subVectors(this.max,ur),Fs.subVectors(e.a,ur),Os.subVectors(e.b,ur),Bs.subVectors(e.c,ur),Wi.subVectors(Os,Fs),Xi.subVectors(Bs,Os),cs.subVectors(Fs,Bs);let t=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-cs.z,cs.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,cs.z,0,-cs.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-cs.y,cs.x,0];return!Ha(t,Fs,Os,Bs,ao)||(t=[1,0,0,0,1,0,0,0,1],!Ha(t,Fs,Os,Bs,ao))?!1:(lo.crossVectors(Wi,Xi),t=[lo.x,lo.y,lo.z],Ha(t,Fs,Os,Bs,ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Li=[new z,new z,new z,new z,new z,new z,new z,new z],ai=new z,oo=new As,Fs=new z,Os=new z,Bs=new z,Wi=new z,Xi=new z,cs=new z,ur=new z,ao=new z,lo=new z,us=new z;function Ha(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){us.fromArray(n,r);const a=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=e.dot(us),c=t.dot(us),u=i.dot(us);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const fn=new z,co=new Re;let Yd=0;class mt extends Ts{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Of,this.updateRanges=[],this.gpuType=fi,this.version=0,this._normalizationScale=e!==void 0?da(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zf(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):kf(e,this.array)}}class Wf extends mt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Xf extends mt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Et extends mt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Kd=new As,fr=new z,Va=new z;class Kn{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Kd.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);const t=fr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(fr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Va.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(Va)),this.expandByPoint(fr.copy(e.center).sub(Va))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Zd=0;const Jn=new Pt,Wa=new tn,zs=new z,Xn=new As,hr=new As,Mn=new z;class Ut extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ad(e)?Xf:Wf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new _t().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,i){return Jn.makeTranslation(e,t,i),this.applyMatrix4(Jn),this}scale(e,t,i){return Jn.makeScale(e,t,i),this.applyMatrix4(Jn),this}lookAt(e){return Wa.lookAt(e),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Et(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new As);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];hr.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(Xn.min,hr.min),Xn.expandByPoint(Mn),Mn.addVectors(Xn.max,hr.max),Xn.expandByPoint(Mn)):(Xn.expandByPoint(hr.min),Xn.expandByPoint(hr.max))}Xn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Mn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Mn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Mn.fromBufferAttribute(a,c),l&&(zs.fromBufferAttribute(e,c),Mn.add(zs)),s=Math.max(s,i.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new mt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)a[F]=new z,l[F]=new z;const u=new z,f=new z,h=new z,p=new Re,g=new Re,S=new Re,m=new z,d=new z;function v(F,C,U){c[F]=c[C]=c[U]=1,u.fromBufferAttribute(i,F),f.fromBufferAttribute(i,C),h.fromBufferAttribute(i,U),p.fromBufferAttribute(r,F),g.fromBufferAttribute(r,C),S.fromBufferAttribute(r,U),f.sub(u),h.sub(u),g.sub(p),S.sub(p);const P=1/(g.x*S.y-S.x*g.y);isFinite(P)&&(m.copy(f).multiplyScalar(S.y).addScaledVector(h,-g.y).multiplyScalar(P),d.copy(h).multiplyScalar(g.x).addScaledVector(f,-S.x).multiplyScalar(P),a[F].add(m),a[C].add(m),a[U].add(m),l[F].add(d),l[C].add(d),l[U].add(d))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let F=0,C=b.length;F<C;++F){const U=b[F],P=U.start,O=U.count;for(let I=P,L=P+O;I<L;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const M=new z,T=new z,A=new z,x=new z;function y(F){A.fromBufferAttribute(s,F),x.copy(A);const C=a[F];M.copy(C),M.sub(A.multiplyScalar(A.dot(C))).normalize(),T.crossVectors(x,C);const P=T.dot(l[F])<0?-1:1;o.setXYZW(F,M.x,M.y,M.z,P)}for(let F=0,C=i.count;F<C;++F)c[F]&&y(F);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,u=new z,f=new z;if(e)for(let h=0,p=e.count;h<p;h+=3){const g=e.getX(h+0),S=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,S),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u);let p=0,g=0;for(let S=0,m=l.length;S<m;S++){a.isInterleavedBufferAttribute?p=l[S]*a.data.stride+a.offset:p=l[S]*u;for(let d=0;d<u;d++)h[g++]=c[p++]}return new mt(h,u,f)}if(this.index===null)return ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ut,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){const h=c[u],p=e(h,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],f=r[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $d{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Of,this.updateRanges=[],this.version=0,this.uuid=rs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ru(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ru(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function ru(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=rs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Fn=new z;class na{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?da(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new na(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zf(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):kf(e,this.data.array)}}const Xa=new z,Jd=new z,Qd=new _t;class Zi{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Xa.subVectors(i,t).cross(Jd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Xa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Qd.getNormalMatrix(e),s=this.coplanarPoint(Xa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let jd=0;class os extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=ui,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wf,this.blendDst=Ef,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){ht(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ht(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Zi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class qf extends os{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ks;const dr=new z,Gs=new z,Hs=new z,Vs=new Re,pr=new Re,Yf=new Pt,uo=new z,mr=new z,fo=new z,ou=new Re,qa=new Re,au=new Re;class ep extends tn{constructor(e=new qf){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new Ut;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new $d(t,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new na(i,3,0,!1)),ks.setAttribute("uv",new na(i,2,3,!1))}this.geometry=ks,this.material=e,this.center=new Re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Dt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),Yf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Hs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;ho(uo.set(-.5,-.5,0),Hs,o,Gs,s,r),ho(mr.set(.5,-.5,0),Hs,o,Gs,s,r),ho(fo.set(.5,.5,0),Hs,o,Gs,s,r),ou.set(0,0),qa.set(1,0),au.set(1,1);let a=e.ray.intersectTriangle(uo,mr,fo,!1,dr);if(a===null&&(ho(mr.set(-.5,.5,0),Hs,o,Gs,s,r),qa.set(0,1),a=e.ray.intersectTriangle(uo,fo,mr,!1,dr),a===null))return;const l=e.ray.origin.distanceTo(dr);l<e.near||l>e.far||t.push({distance:l,point:dr.clone(),uv:ei.getInterpolation(dr,uo,mr,fo,ou,qa,au,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function ho(n,e,t,i,s,r){Vs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(pr.x=r*Vs.x-s*Vs.y,pr.y=s*Vs.x+r*Vs.y):pr.copy(Vs),n.copy(e),n.x+=pr.x,n.y+=pr.y,n.applyMatrix4(Yf)}const Di=new z,Ya=new z,po=new z,mo=new z;class bc{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ya.copy(e).add(t).multiplyScalar(.5),po.copy(t).sub(e).normalize(),mo.copy(this.origin).sub(Ya);const r=e.distanceTo(t)*.5,o=-this.direction.dot(po),a=mo.dot(this.direction),l=-mo.dot(po),c=mo.lengthSq(),u=Math.abs(1-o*o);let f,h,p,g;if(u>0)if(f=o*l-a,h=o*a-l,g=r*u,f>=0)if(h>=-g)if(h<=g){const S=1/u;f*=S,h*=S,p=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ya).addScaledVector(po,h),p}intersectSphere(e,t){if(e.radius<0)return null;Di.subVectors(e.center,this.origin);const i=Di.dot(this.direction),s=Di.dot(Di)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,i,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,p=e.z-o.z,g=t.x-o.x,S=t.y-o.y,m=t.z-o.z,d=i.x-o.x,v=i.y-o.y,b=i.z-o.z,M=Math.abs(l),T=Math.abs(c),A=Math.abs(u);let x,y,F,C,U,P,O,I,L,R,B,W;if(M>=T&&M>=A?(F=l,P=f,L=g,W=d,l>=0?(x=c,y=u,C=h,U=p,O=S,I=m,R=v,B=b):(x=u,y=c,C=p,U=h,O=m,I=S,R=b,B=v)):T>=A?(F=c,P=h,L=S,W=v,c>=0?(x=u,y=l,C=p,U=f,O=m,I=g,R=b,B=d):(x=l,y=u,C=f,U=p,O=g,I=m,R=d,B=b)):(F=u,P=p,L=m,W=b,u>=0?(x=l,y=c,C=f,U=h,O=g,I=S,R=d,B=v):(x=c,y=l,C=h,U=f,O=S,I=g,R=v,B=d)),F===0)return null;const k=x/F,V=y/F,K=1/F,se=C-k*P,xe=U-V*P,Z=O-k*L,be=I-V*L,Ae=R-k*W,he=B-V*W,ve=Ae*be-he*Z,Ie=se*he-xe*Ae,at=Z*xe-be*se;if(s){if(ve<0||Ie<0||at<0)return null}else if((ve<0||Ie<0||at<0)&&(ve>0||Ie>0||at>0))return null;const We=ve+Ie+at;if(We===0)return null;const lt=K*(ve*P+Ie*L+at*W);return(We>0?lt<0:lt>0)?null:this.at(lt/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Rs extends os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=Tf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const lu=new Pt,fs=new bc,go=new Kn,cu=new z,xo=new z,_o=new z,vo=new z,Ka=new z,Mo=new z,uu=new z,So=new z;class ne extends tn{constructor(e=new Ut,t=new Rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Mo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],f=r[l];u!==0&&(Ka.fromBufferAttribute(f,e),o?Mo.addScaledVector(Ka,u):Mo.addScaledVector(Ka.sub(t),u))}t.add(Mo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),go.copy(i.boundingSphere),go.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(go.containsPoint(fs.origin)===!1&&(fs.intersectSphere(go,cu)===null||fs.origin.distanceToSquared(cu)>(e.far-e.near)**2))&&(lu.copy(r).invert(),fs.copy(e.ray).applyMatrix4(lu),!(i.boundingBox!==null&&fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,S=h.length;g<S;g++){const m=h[g],d=o[m.materialIndex],v=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,T=b;M<T;M+=3){const A=a.getX(M),x=a.getX(M+1),y=a.getX(M+2);s=yo(this,d,e,i,c,u,f,A,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),S=Math.min(a.count,p.start+p.count);for(let m=g,d=S;m<d;m+=3){const v=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);s=yo(this,o,e,i,c,u,f,v,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,S=h.length;g<S;g++){const m=h[g],d=o[m.materialIndex],v=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,T=b;M<T;M+=3){const A=M,x=M+1,y=M+2;s=yo(this,d,e,i,c,u,f,A,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let m=g,d=S;m<d;m+=3){const v=m,b=m+1,M=m+2;s=yo(this,o,e,i,c,u,f,v,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function tp(n,e,t,i,s,r,o,a){let l;if(e.side===zn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ys,a),l===null)return null;So.copy(a),So.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(So);return c<t.near||c>t.far?null:{distance:c,point:So.clone(),object:n}}function yo(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,xo),n.getVertexPosition(l,_o),n.getVertexPosition(c,vo);const u=tp(n,e,t,i,xo,_o,vo,uu);if(u){const f=new z;ei.getBarycoord(uu,xo,_o,vo,f),s&&(u.uv=ei.getInterpolatedAttribute(s,a,l,c,f,new Re)),r&&(u.uv1=ei.getInterpolatedAttribute(r,a,l,c,f,new Re)),o&&(u.normal=ei.getInterpolatedAttribute(o,a,l,c,f,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new z,materialIndex:0};ei.getNormal(xo,_o,vo,h.normal),u.face=h,u.barycoord=f}return u}class Kf extends In{constructor(e=null,t=1,i=1,s,r,o,a,l,c=An,u=An,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fu extends mt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ws=new Pt,hu=new Pt,bo=[],du=new As,np=new Pt,gr=new ne,xr=new Kn;class ci extends ne{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,np)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new As),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ws),du.copy(e.boundingBox).applyMatrix4(Ws),this.boundingBox.union(du)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ws),xr.copy(e.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(i),e.ray.intersectsSphere(xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ws),hu.multiplyMatrices(i,Ws),gr.matrixWorld=hu,gr.raycast(e,bo);for(let o=0,a=bo.length;o<a;o++){const l=bo[o];l.instanceId=r,l.object=this,t.push(l)}bo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Kf(new Float32Array(s*this.count),s,this.count,xc,fi));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const hs=new Kn,ip=new Re(.5,.5),wo=new z;class zr{constructor(e=new Zi,t=new Zi,i=new Zi,s=new Zi,r=new Zi,o=new Zi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=hi,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],p=r[7],g=r[8],S=r[9],m=r[10],d=r[11],v=r[12],b=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-o,p-u,d-g,T-v).normalize(),s[1].setComponents(c+o,p+u,d+g,T+v).normalize(),s[2].setComponents(c+a,p+f,d+S,T+b).normalize(),s[3].setComponents(c-a,p-f,d-S,T-b).normalize(),i)s[4].setComponents(l,h,m,M).normalize(),s[5].setComponents(c-l,p-h,d-m,T-M).normalize();else if(s[4].setComponents(c-l,p-h,d-m,T-M).normalize(),t===hi)s[5].setComponents(c+l,p+h,d+m,T+M).normalize();else if(t===Br)s[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(e){hs.center.set(0,0,0);const t=ip.distanceTo(e.center);return hs.radius=.7071067811865476+t,hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(wo.x=s.normal.x>0?e.max.x:e.min.x,wo.y=s.normal.y>0?e.max.y:e.min.y,wo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const pu=new Pt;class wc{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new zr),i[s].setFromProjectionMatrix(pu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new wc().copy(this)}}class sp extends os{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ia=new z,sa=new z,mu=new Pt,_r=new bc,Eo=new Kn,Za=new z,gu=new z;class rp extends tn{constructor(e=new Ut,t=new sp){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ia.fromBufferAttribute(t,s-1),sa.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ia.distanceTo(sa);e.setAttribute("lineDistance",new Et(i,1))}else ht("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=r,e.ray.intersectsSphere(Eo)===!1)return;mu.copy(s).invert(),_r.copy(e.ray).applyMatrix4(mu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let S=p,m=g-1;S<m;S+=c){const d=u.getX(S),v=u.getX(S+1),b=To(this,e,_r,l,d,v,S);b&&t.push(b)}if(this.isLineLoop){const S=u.getX(g-1),m=u.getX(p),d=To(this,e,_r,l,S,m,g-1);d&&t.push(d)}}else{const p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let S=p,m=g-1;S<m;S+=c){const d=To(this,e,_r,l,S,S+1,S);d&&t.push(d)}if(this.isLineLoop){const S=To(this,e,_r,l,g-1,p,g-1);S&&t.push(S)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function To(n,e,t,i,s,r,o){const a=n.geometry.attributes.position;if(ia.fromBufferAttribute(a,s),sa.fromBufferAttribute(a,r),t.distanceSqToSegment(ia,sa,Za,gu)>i)return;Za.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Za);if(!(c<e.near||c>e.far))return{distance:c,point:gu.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const xu=new z,_u=new z;class vu extends rp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)xu.fromBufferAttribute(t,s),_u.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+xu.distanceTo(_u);e.setAttribute("lineDistance",new Et(i,1))}else ht("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class op extends os{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Mu=new Pt,Ql=new bc,Ao=new Kn,Ro=new z;class $a extends tn{constructor(e=new Ut,t=new op){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ao.copy(i.boundingSphere),Ao.applyMatrix4(s),Ao.radius+=r,e.ray.intersectsSphere(Ao)===!1)return;Mu.copy(s).invert(),Ql.copy(e.ray).applyMatrix4(Mu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=h,S=p;g<S;g++){const m=c.getX(g);Ro.fromBufferAttribute(f,m),Su(Ro,m,l,s,e,t,this)}}else{const h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=h,S=p;g<S;g++)Ro.fromBufferAttribute(f,g),Su(Ro,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Su(n,e,t,i,s,r,o){const a=Ql.distanceSqToPoint(n);if(a<t){const l=new z;Ql.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Zf extends In{constructor(e=[],t=Qs,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class mi extends In{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class tr extends In{constructor(e,t,i=Ei,s,r,o,a=An,l=An,c,u=is,f=1){if(u!==is&&u!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class $f extends tr{constructor(e,t=Ei,i=Qs,s,r,o=An,a=An,l,c=is){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Jf extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ot extends Ut{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],f=[];let h=0,p=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(f,2));function g(S,m,d,v,b,M,T,A,x,y,F){const C=M/x,U=T/y,P=M/2,O=T/2,I=A/2,L=x+1,R=y+1;let B=0,W=0;const k=new z;for(let V=0;V<R;V++){const K=V*U-O;for(let se=0;se<L;se++){const xe=se*C-P;k[S]=xe*v,k[m]=K*b,k[d]=I,c.push(k.x,k.y,k.z),k[S]=0,k[m]=0,k[d]=A>0?1:-1,u.push(k.x,k.y,k.z),f.push(se/x),f.push(1-V/y),B+=1}}for(let V=0;V<y;V++)for(let K=0;K<x;K++){const se=h+K+L*V,xe=h+K+L*(V+1),Z=h+(K+1)+L*(V+1),be=h+(K+1)+L*V;l.push(se,xe,be),l.push(xe,Z,be),W+=6}a.addGroup(p,W,F),p+=W,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ot(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ts extends Ut{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],u=t/2,f=Math.PI/2*e,h=t,p=2*f+h,g=i*2+r,S=s+1,m=new z,d=new z;for(let v=0;v<=g;v++){let b=0,M=0,T=0,A=0;if(v<=i){const F=v/i,C=F*Math.PI/2;M=-u-e*Math.cos(C),T=e*Math.sin(C),A=-e*Math.cos(C),b=F*f}else if(v<=i+r){const F=(v-i)/r;M=-u+F*t,T=e,A=0,b=f+F*h}else{const F=(v-i-r)/i,C=F*Math.PI/2;M=u+e*Math.sin(C),T=e*Math.cos(C),A=e*Math.sin(C),b=f+h+F*f}const x=Math.max(0,Math.min(1,b/p));let y=0;v===0?y=.5/s:v===g&&(y=-.5/s);for(let F=0;F<=s;F++){const C=F/s,U=C*Math.PI*2,P=Math.sin(U),O=Math.cos(U);d.x=-T*O,d.y=M,d.z=T*P,a.push(d.x,d.y,d.z),m.set(-T*O,A,T*P),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+y,x)}if(v>0){const F=(v-1)*S;for(let C=0;C<s;C++){const U=F+C,P=F+C+1,O=v*S+C,I=v*S+C+1;o.push(U,P,O),o.push(P,I,O)}}}this.setIndex(o),this.setAttribute("position",new Et(a,3)),this.setAttribute("normal",new Et(l,3)),this.setAttribute("uv",new Et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ts(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Xt extends Ut{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],h=[],p=[];let g=0;const S=[],m=i/2;let d=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Et(f,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(p,2));function v(){const M=new z,T=new z;let A=0;const x=(t-e)/i;for(let y=0;y<=r;y++){const F=[],C=y/r,U=C*(t-e)+e;for(let P=0;P<=s;P++){const O=P/s,I=O*l+a,L=Math.sin(I),R=Math.cos(I);T.x=U*L,T.y=-C*i+m,T.z=U*R,f.push(T.x,T.y,T.z),M.set(L,x,R).normalize(),h.push(M.x,M.y,M.z),p.push(O,1-C),F.push(g++)}S.push(F)}for(let y=0;y<s;y++)for(let F=0;F<r;F++){const C=S[F][y],U=S[F+1][y],P=S[F+1][y+1],O=S[F][y+1];(e>0||F!==0)&&(u.push(C,U,O),A+=3),(t>0||F!==r-1)&&(u.push(U,P,O),A+=3)}c.addGroup(d,A,0),d+=A}function b(M){const T=g,A=new Re,x=new z;let y=0;const F=M===!0?e:t,C=M===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,m*C,0),h.push(0,C,0),p.push(.5,.5),g++;const U=g;for(let P=0;P<=s;P++){const I=P/s*l+a,L=Math.cos(I),R=Math.sin(I);x.x=F*R,x.y=m*C,x.z=F*L,f.push(x.x,x.y,x.z),h.push(0,C,0),A.x=L*.5+.5,A.y=R*.5*C+.5,p.push(A.x,A.y),g++}for(let P=0;P<s;P++){const O=T+P,I=U+P;M===!0?u.push(I,I+1,O):u.push(I+1,I,O),y+=3}c.addGroup(d,y,M===!0?1:2),d+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xs extends Xt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new xs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ec extends Ut{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new Et(r,3)),this.setAttribute("normal",new Et(r.slice(),3)),this.setAttribute("uv",new Et(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const b=new z,M=new z,T=new z;for(let A=0;A<t.length;A+=3)p(t[A+0],b),p(t[A+1],M),p(t[A+2],T),l(b,M,T,v)}function l(v,b,M,T){const A=T+1,x=[];for(let y=0;y<=A;y++){x[y]=[];const F=v.clone().lerp(M,y/A),C=b.clone().lerp(M,y/A),U=A-y;for(let P=0;P<=U;P++)P===0&&y===A?x[y][P]=F:x[y][P]=F.clone().lerp(C,P/U)}for(let y=0;y<A;y++)for(let F=0;F<2*(A-y)-1;F++){const C=Math.floor(F/2);F%2===0?(h(x[y][C+1]),h(x[y+1][C]),h(x[y][C])):(h(x[y][C+1]),h(x[y+1][C+1]),h(x[y+1][C]))}}function c(v){const b=new z;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(v),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function u(){const v=new z;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];const M=m(v)/2/Math.PI+.5,T=d(v)/Math.PI+.5;o.push(M,1-T)}g(),f()}function f(){for(let v=0;v<o.length;v+=6){const b=o[v+0],M=o[v+2],T=o[v+4],A=Math.max(b,M,T),x=Math.min(b,M,T);A>.9&&x<.1&&(b<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function p(v,b){const M=v*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function g(){const v=new z,b=new z,M=new z,T=new z,A=new Re,x=new Re,y=new Re;for(let F=0,C=0;F<r.length;F+=9,C+=6){v.set(r[F+0],r[F+1],r[F+2]),b.set(r[F+3],r[F+4],r[F+5]),M.set(r[F+6],r[F+7],r[F+8]),A.set(o[C+0],o[C+1]),x.set(o[C+2],o[C+3]),y.set(o[C+4],o[C+5]),T.copy(v).add(b).add(M).divideScalar(3);const U=m(T);S(A,C+0,v,U),S(x,C+2,b,U),S(y,C+4,M,U)}}function S(v,b,M,T){T<0&&v.x===1&&(o[b]=v.x-1),M.x===0&&M.z===0&&(o[b]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ec(e.vertices,e.indices,e.radius,e.detail)}}class Ti{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ht("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const u=i[s],h=i[s+1]-u,p=(o-u)/h;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Re:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new z,s=[],r=[],o=[],a=new z,l=new Pt;for(let p=0;p<=e;p++){const g=p/e;s[p]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Tt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Tt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Tc extends Ti{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Re){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*f+this.aX,c=h*f+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ap extends Tc{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ac(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,p*=u,s(o,a,h,p)},calc:function(r){const o=r*r,a=o*r;return n+e*r+t*o+i*a}}}const yu=new z,bu=new z,Ja=new Ac,Qa=new Ac,ja=new Ac;class ra extends Ti{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new z){const i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(bu.subVectors(s[0],s[1]).add(s[0]),c=bu);const f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(yu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=yu),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),p),S=Math.pow(f.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);S<1e-4&&(S=1),g<1e-4&&(g=S),m<1e-4&&(m=S),Ja.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,g,S,m),Qa.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,g,S,m),ja.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,g,S,m)}else this.curveType==="catmullrom"&&(Ja.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Qa.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),ja.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(Ja.calc(l),Qa.calc(l),ja.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function wu(n,e,t,i,s){const r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function lp(n,e){const t=1-n;return t*t*e}function cp(n,e){return 2*(1-n)*n*e}function up(n,e){return n*n*e}function Cr(n,e,t,i){return lp(n,e)+cp(n,t)+up(n,i)}function fp(n,e){const t=1-n;return t*t*t*e}function hp(n,e){const t=1-n;return 3*t*t*n*e}function dp(n,e){return 3*(1-n)*n*n*e}function pp(n,e){return n*n*n*e}function Pr(n,e,t,i,s){return fp(n,e)+hp(n,t)+dp(n,i)+pp(n,s)}class Qf extends Ti{constructor(e=new Re,t=new Re,i=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Re){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Pr(e,s.x,r.x,o.x,a.x),Pr(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class mp extends Ti{constructor(e=new z,t=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new z){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Pr(e,s.x,r.x,o.x,a.x),Pr(e,s.y,r.y,o.y,a.y),Pr(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class jf extends Ti{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gp extends Ti{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class eh extends Ti{constructor(e=new Re,t=new Re,i=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Re){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Cr(e,s.x,r.x,o.x),Cr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class th extends Ti{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Cr(e,s.x,r.x,o.x),Cr(e,s.y,r.y,o.y),Cr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nh extends Ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){const i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(wu(a,l.x,c.x,u.x,f.x),wu(a,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new Re().fromArray(s))}return this}}var oa=Object.freeze({__proto__:null,ArcCurve:ap,CatmullRomCurve3:ra,CubicBezierCurve:Qf,CubicBezierCurve3:mp,EllipseCurve:Tc,LineCurve:jf,LineCurve3:gp,QuadraticBezierCurve:eh,QuadraticBezierCurve3:th,SplineCurve:nh});class xp extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oa[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new oa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Eu extends xp{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new jf(this.currentPoint.clone(),new Re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new eh(this.currentPoint.clone(),new Re(e,t),new Re(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){const a=new Qf(this.currentPoint.clone(),new Re(e,t),new Re(i,s),new Re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new nh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){const c=new Tc(e,t,i,s,r,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class aa extends Eu{constructor(e){super(e),this.uuid=rs(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new Eu().fromJSON(s))}return this}}function _p(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=ih(n,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=bp(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let u=a,f=l;for(let h=t;h<s;h+=t){const p=n[h],g=n[h+1];p<a&&(a=p),g<l&&(l=g),p>u&&(u=p),g>f&&(f=g)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return kr(r,o,t,a,l,c,0),o}function ih(n,e,t,i,s){let r;if(s===Np(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Tu(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Tu(o/i|0,n[o],n[o+1],r);return r&&nr(r,r.next)&&(Hr(r),r=r.next),r}function ws(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(nr(t,t.next)||rn(t.prev,t,t.next)===0)){if(Hr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function kr(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Rp(n,i,s,r);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?Mp(n,i,s,r):vp(n)){e.push(l.i,n.i,c.i),Hr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Sp(ws(n),e),kr(n,e,t,i,s,r,2)):o===2&&yp(n,e,t,i,s,r):kr(ws(n),e,t,i,s,r,1);break}}}function vp(n){const e=n.prev,t=n,i=n.next;if(rn(e,t,i)>=0)return!1;const s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(s,r,o),f=Math.min(a,l,c),h=Math.max(s,r,o),p=Math.max(a,l,c);let g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=p&&Sr(s,a,r,l,o,c,g.x,g.y)&&rn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Mp(n,e,t,i){const s=n.prev,r=n,o=n.next;if(rn(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,h=o.y,p=Math.min(a,l,c),g=Math.min(u,f,h),S=Math.max(a,l,c),m=Math.max(u,f,h),d=jl(p,g,e,t,i),v=jl(S,m,e,t,i);let b=n.prevZ,M=n.nextZ;for(;b&&b.z>=d&&M&&M.z<=v;){if(b.x>=p&&b.x<=S&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Sr(a,u,l,f,c,h,b.x,b.y)&&rn(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=p&&M.x<=S&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Sr(a,u,l,f,c,h,M.x,M.y)&&rn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=d;){if(b.x>=p&&b.x<=S&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Sr(a,u,l,f,c,h,b.x,b.y)&&rn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=S&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Sr(a,u,l,f,c,h,M.x,M.y)&&rn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Sp(n,e){let t=n;do{const i=t.prev,s=t.next.next;!nr(i,s)&&rh(i,t,t.next,s)&&Gr(i,s)&&Gr(s,i)&&(e.push(i.i,t.i,s.i),Hr(t),Hr(t.next),t=n=s),t=t.next}while(t!==n);return ws(t)}function yp(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Lp(o,a)){let l=oh(o,a);o=ws(o,o.next),l=ws(l,l.next),kr(o,e,t,i,s,r,0),kr(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function bp(n,e,t,i){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=ih(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Pp(c))}s.sort(wp);for(let r=0;r<s.length;r++)t=Ep(s[r],t);return t}function wp(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Ep(n,e){const t=Tp(n,e);if(!t)return e;const i=oh(t,n);return ws(i,i.next),ws(t,t.next)}function Tp(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,o;if(nr(n,t))return t;do{if(nr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&sh(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){const f=Math.abs(s-t.y)/(i-t.x);Gr(t,n)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&Ap(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function Ap(n,e){return rn(n.prev,n,e.prev)<0&&rn(e.next,n,n.next)<0}function Rp(n,e,t,i){let s=n;do s.z===0&&(s.z=jl(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Cp(s)}function Cp(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function jl(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Pp(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function sh(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Sr(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&sh(n,e,t,i,s,r,o,a)}function Lp(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Dp(n,e)&&(Gr(n,e)&&Gr(e,n)&&Ip(n,e)&&(rn(n.prev,n,e.prev)||rn(n,e.prev,e))||nr(n,e)&&rn(n.prev,n,n.next)>0&&rn(e.prev,e,e.next)>0)}function rn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function nr(n,e){return n.x===e.x&&n.y===e.y}function rh(n,e,t,i){const s=Po(rn(n,e,t)),r=Po(rn(n,e,i)),o=Po(rn(t,i,n)),a=Po(rn(t,i,e));return!!(s!==r&&o!==a||s===0&&Co(n,t,e)||r===0&&Co(n,i,e)||o===0&&Co(t,n,i)||a===0&&Co(t,e,i))}function Co(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Po(n){return n>0?1:n<0?-1:0}function Dp(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&rh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Gr(n,e){return rn(n.prev,n,n.next)<0?rn(n,e,n.next)>=0&&rn(n,n.prev,e)>=0:rn(n,e,n.prev)<0||rn(n,n.next,e)<0}function Ip(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function oh(n,e){const t=ec(n.i,n.x,n.y),i=ec(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Tu(n,e,t,i){const s=ec(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Hr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ec(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Np(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class Up{static triangulate(e,t,i=2){return _p(e,t,i)}}class Ks{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return Ks.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];Au(e),Ru(i,e);let o=e.length;t.forEach(Au);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Ru(i,t[l]);const a=Up.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Au(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ru(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Vr extends Ut{constructor(e=new aa([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new Et(s,3)),this.setAttribute("uv",new Et(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Fp;let b,M=!1,T,A,x,y;if(d){b=d.getSpacedPoints(u),M=!0,h=!1;const de=d.isCatmullRomCurve3?d.closed:!1;T=d.computeFrenetFrames(u,de),A=new z,x=new z,y=new z}h||(m=0,p=0,g=0,S=0);const F=a.extractPoints(c);let C=F.shape;const U=F.holes;if(!Ks.isClockWise(C)){C=C.reverse();for(let de=0,Ce=U.length;de<Ce;de++){const Te=U[de];Ks.isClockWise(Te)&&(U[de]=Te.reverse())}}function O(de){const Te=10000000000000001e-36;let Oe=de[0];for(let Ne=1;Ne<=de.length;Ne++){const je=Ne%de.length,He=de[je],j=He.x-Oe.x,X=He.y-Oe.y,te=j*j+X*X,D=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(Oe.x),Math.abs(Oe.y)),pe=Te*D*D;if(te<=pe){de.splice(je,1),Ne--;continue}Oe=He}}O(C),U.forEach(O);const I=U.length,L=C;for(let de=0;de<I;de++){const Ce=U[de];C=C.concat(Ce)}function R(de,Ce,Te){return Ce||Dt("ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(Ce,Te)}const B=C.length;function W(de,Ce,Te){let Oe,Ne,je;const He=de.x-Ce.x,j=de.y-Ce.y,X=Te.x-de.x,te=Te.y-de.y,D=He*He+j*j,pe=He*te-j*X;if(Math.abs(pe)>Number.EPSILON){const le=Math.sqrt(D),Ee=Math.sqrt(X*X+te*te),ie=Ce.x-j/le,Ve=Ce.y+He/le,ze=Te.x-te/Ee,ke=Te.y+X/Ee,N=((ze-ie)*te-(ke-Ve)*X)/(He*te-j*X);Oe=ie+He*N-de.x,Ne=Ve+j*N-de.y;const w=Oe*Oe+Ne*Ne;if(w<=2)return new Re(Oe,Ne);je=Math.sqrt(w/2)}else{let le=!1;He>Number.EPSILON?X>Number.EPSILON&&(le=!0):He<-Number.EPSILON?X<-Number.EPSILON&&(le=!0):Math.sign(j)===Math.sign(te)&&(le=!0),le?(Oe=-j,Ne=He,je=Math.sqrt(D)):(Oe=He,Ne=j,je=Math.sqrt(D/2))}return new Re(Oe/je,Ne/je)}const k=[];for(let de=0,Ce=L.length,Te=Ce-1,Oe=de+1;de<Ce;de++,Te++,Oe++)Te===Ce&&(Te=0),Oe===Ce&&(Oe=0),k[de]=W(L[de],L[Te],L[Oe]);const V=[];let K,se=k.concat();for(let de=0,Ce=I;de<Ce;de++){const Te=U[de];K=[];for(let Oe=0,Ne=Te.length,je=Ne-1,He=Oe+1;Oe<Ne;Oe++,je++,He++)je===Ne&&(je=0),He===Ne&&(He=0),K[Oe]=W(Te[Oe],Te[je],Te[He]);V.push(K),se=se.concat(K)}let xe;if(m===0)xe=Ks.triangulateShape(L,U);else{const de=[],Ce=[];for(let Te=0;Te<m;Te++){const Oe=Te/m,Ne=p*Math.cos(Oe*Math.PI/2),je=g*Math.sin(Oe*Math.PI/2)+S;for(let He=0,j=L.length;He<j;He++){const X=R(L[He],k[He],je);Ie(X.x,X.y,-Ne),Oe===0&&de.push(X)}for(let He=0,j=I;He<j;He++){const X=U[He];K=V[He];const te=[];for(let D=0,pe=X.length;D<pe;D++){const le=R(X[D],K[D],je);Ie(le.x,le.y,-Ne),Oe===0&&te.push(le)}Oe===0&&Ce.push(te)}}xe=Ks.triangulateShape(de,Ce)}const Z=xe.length,be=g+S;for(let de=0;de<B;de++){const Ce=h?R(C[de],se[de],be):C[de];M?(x.copy(T.normals[0]).multiplyScalar(Ce.x),A.copy(T.binormals[0]).multiplyScalar(Ce.y),y.copy(b[0]).add(x).add(A),Ie(y.x,y.y,y.z)):Ie(Ce.x,Ce.y,0)}for(let de=1;de<=u;de++)for(let Ce=0;Ce<B;Ce++){const Te=h?R(C[Ce],se[Ce],be):C[Ce];M?(x.copy(T.normals[de]).multiplyScalar(Te.x),A.copy(T.binormals[de]).multiplyScalar(Te.y),y.copy(b[de]).add(x).add(A),Ie(y.x,y.y,y.z)):Ie(Te.x,Te.y,f/u*de)}for(let de=m-1;de>=0;de--){const Ce=de/m,Te=p*Math.cos(Ce*Math.PI/2),Oe=g*Math.sin(Ce*Math.PI/2)+S;for(let Ne=0,je=L.length;Ne<je;Ne++){const He=R(L[Ne],k[Ne],Oe);Ie(He.x,He.y,f+Te)}for(let Ne=0,je=U.length;Ne<je;Ne++){const He=U[Ne];K=V[Ne];for(let j=0,X=He.length;j<X;j++){const te=R(He[j],K[j],Oe);M?Ie(te.x,te.y+b[u-1].y,b[u-1].x+Te):Ie(te.x,te.y,f+Te)}}}Ae(),he();function Ae(){const de=s.length/3;if(h){let Ce=0,Te=B*Ce;for(let Oe=0;Oe<Z;Oe++){const Ne=xe[Oe];at(Ne[2]+Te,Ne[1]+Te,Ne[0]+Te)}Ce=u+m*2,Te=B*Ce;for(let Oe=0;Oe<Z;Oe++){const Ne=xe[Oe];at(Ne[0]+Te,Ne[1]+Te,Ne[2]+Te)}}else{for(let Ce=0;Ce<Z;Ce++){const Te=xe[Ce];at(Te[2],Te[1],Te[0])}for(let Ce=0;Ce<Z;Ce++){const Te=xe[Ce];at(Te[0]+B*u,Te[1]+B*u,Te[2]+B*u)}}i.addGroup(de,s.length/3-de,0)}function he(){const de=s.length/3;let Ce=0;ve(L,Ce),Ce+=L.length;for(let Te=0,Oe=U.length;Te<Oe;Te++){const Ne=U[Te];ve(Ne,Ce),Ce+=Ne.length}i.addGroup(de,s.length/3-de,1)}function ve(de,Ce){let Te=de.length;for(;--Te>=0;){const Oe=Te;let Ne=Te-1;Ne<0&&(Ne=de.length-1);for(let je=0,He=u+m*2;je<He;je++){const j=B*je,X=B*(je+1),te=Ce+Oe+j,D=Ce+Ne+j,pe=Ce+Ne+X,le=Ce+Oe+X;We(te,D,pe,le)}}}function Ie(de,Ce,Te){l.push(de),l.push(Ce),l.push(Te)}function at(de,Ce,Te){lt(de),lt(Ce),lt(Te);const Oe=s.length/3,Ne=v.generateTopUV(i,s,Oe-3,Oe-2,Oe-1);it(Ne[0]),it(Ne[1]),it(Ne[2])}function We(de,Ce,Te,Oe){lt(de),lt(Ce),lt(Oe),lt(Ce),lt(Te),lt(Oe);const Ne=s.length/3,je=v.generateSideWallUV(i,s,Ne-6,Ne-3,Ne-2,Ne-1);it(je[0]),it(je[1]),it(je[3]),it(je[1]),it(je[2]),it(je[3])}function lt(de){s.push(l[de*3+0]),s.push(l[de*3+1]),s.push(l[de*3+2])}function it(de){r.push(de.x),r.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Op(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];i.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new oa[s.type]().fromJSON(s)),new Vr(i,e.options)}}const Fp={generateTopUV:function(n,e,t,i,s){const r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new Re(r,o),new Re(a,l),new Re(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],f=e[i*3+2],h=e[s*3],p=e[s*3+1],g=e[s*3+2],S=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Re(o,1-l),new Re(c,1-f),new Re(h,1-g),new Re(S,1-d)]:[new Re(a,1-l),new Re(u,1-f),new Re(p,1-g),new Re(m,1-d)]}};function Op(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Zr extends Ec{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Zr(e.radius,e.detail)}}class dn extends Ut{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,f=e/a,h=t/l,p=[],g=[],S=[],m=[];for(let d=0;d<u;d++){const v=d*h-o;for(let b=0;b<c;b++){const M=b*f-r;g.push(M,-v,0),S.push(0,0,1),m.push(b/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){const b=v+c*d,M=v+c*(d+1),T=v+1+c*(d+1),A=v+1+c*d;p.push(b,M,A),p.push(M,T,A)}this.setIndex(p),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(S,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Tn extends Ut{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new z,h=new z,p=[],g=[],S=[],m=[];for(let d=0;d<=i;d++){const v=[],b=d/i,M=o+b*a,T=e*Math.cos(M),A=Math.sqrt(e*e-T*T);let x=0;d===0&&o===0?x=.5/t:d===i&&l===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){const F=y/t,C=s+F*r;f.x=-A*Math.cos(C),f.y=T,f.z=A*Math.sin(C),g.push(f.x,f.y,f.z),h.copy(f).normalize(),S.push(h.x,h.y,h.z),m.push(F+x,1-b),v.push(c++)}u.push(v)}for(let d=0;d<i;d++)for(let v=0;v<t;v++){const b=u[d][v+1],M=u[d][v],T=u[d+1][v],A=u[d+1][v+1];(d!==0||o>0)&&p.push(b,M,A),(d!==i-1||l<Math.PI)&&p.push(M,T,A)}this.setIndex(p),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(S,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class di extends Ut{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],u=[],f=[],h=new z,p=new z,g=new z;for(let S=0;S<=i;S++){const m=o+S/i*a;for(let d=0;d<=s;d++){const v=d/s*r;p.x=(e+t*Math.cos(m))*Math.cos(v),p.y=(e+t*Math.cos(m))*Math.sin(v),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),g.subVectors(p,h).normalize(),u.push(g.x,g.y,g.z),f.push(d/s),f.push(S/i)}}for(let S=1;S<=i;S++)for(let m=1;m<=s;m++){const d=(s+1)*S+m-1,v=(s+1)*(S-1)+m-1,b=(s+1)*(S-1)+m,M=(s+1)*S+m;l.push(d,v,M),l.push(v,b,M)}this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new di(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Wr extends Ut{constructor(e=new th(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new z,l=new z,c=new Re;let u=new z;const f=[],h=[],p=[],g=[];S(),this.setIndex(g),this.setAttribute("position",new Et(f,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(p,2));function S(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),v(),d()}function m(b){u=e.getPointAt(b/t,u);const M=o.normals[b],T=o.binormals[b];for(let A=0;A<=s;A++){const x=A/s*Math.PI*2,y=Math.sin(x),F=-Math.cos(x);l.x=F*M.x+y*T.x,l.y=F*M.y+y*T.y,l.z=F*M.z+y*T.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,f.push(a.x,a.y,a.z)}}function d(){for(let b=1;b<=t;b++)for(let M=1;M<=s;M++){const T=(s+1)*(b-1)+(M-1),A=(s+1)*b+(M-1),x=(s+1)*b+M,y=(s+1)*(b-1)+M;g.push(T,A,y),g.push(A,x,y)}}function v(){for(let b=0;b<=t;b++)for(let M=0;M<=s;M++)c.x=b/t,c.y=M/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Wr(new oa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function ir(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Cu(s))s.isRenderTargetTexture?(ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Cu(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Bn(n){const e={};for(let t=0;t<n.length;t++){const i=ir(n[t]);for(const s in i)e[s]=i[s]}return e}function Cu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Bp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ah(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const Xr={clone:ir,merge:Bn};var zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yn extends os{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zp,this.fragmentShader=kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=Bp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[i].value=new Re().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new cn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new _t().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Pt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class lh extends yn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ge extends os{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gp extends os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hp extends os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Rc extends tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Vp extends Rc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const el=new Pt,Pu=new z,Lu=new z;class ch{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Pu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pu),Lu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){el.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(el,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Br||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(el)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Lo=new z,Do=new bi,xi=new z;class uh extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lo,Do,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Do,xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Lo,Do,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Do,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const qi=new z,Du=new Re,Iu=new Re;class jn extends uh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Jl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ta*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jl*2*Math.atan(Math.tan(Ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,Du,Iu),t.subVectors(Iu,Du)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ta*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Wp extends ch{constructor(){super(new jn(90,1,.5,500)),this.isPointLightShadow=!0}}class Xp extends Rc{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Wp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Cc extends uh{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class qp extends ch{constructor(){super(new Cc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Nu extends Rc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new qp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Xs=-90,qs=1;class tc extends tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new jn(Xs,qs,e,t);s.layers=this.layers,this.add(s);const r=new jn(Xs,qs,e,t);r.layers=this.layers,this.add(r);const o=new jn(Xs,qs,e,t);o.layers=this.layers,this.add(o);const a=new jn(Xs,qs,e,t);a.layers=this.layers,this.add(a);const l=new jn(Xs,qs,e,t);l.layers=this.layers,this.add(l);const c=new jn(Xs,qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Br)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Yp extends jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Kp{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Zp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Zp(){this._document.hidden===!1&&this.reset()}function Uu(n,e,t,i){const s=$p(i);switch(t){case Df:return n*e;case xc:return n*e/s.components*s.byteLength;case _c:return n*e/s.components*s.byteLength;case bs:return n*e*2/s.components*s.byteLength;case vc:return n*e*2/s.components*s.byteLength;case If:return n*e*3/s.components*s.byteLength;case yi:return n*e*4/s.components*s.byteLength;case Mc:return n*e*4/s.components*s.byteLength;case Go:case Ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vo:case Wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sl:case bl:return Math.max(n,16)*Math.max(e,8)/4;case Ml:case yl:return Math.max(n,8)*Math.max(e,8)/2;case wl:case El:case Al:case Rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tl:case $o:case Cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Il:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case zl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case kl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Wl:case Xl:case ql:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Yl:case Kl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Jo:case Zl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $p(n){switch(n){case Yn:case Rf:return{byteLength:1,components:1};case Or:case Cf:case Hn:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case Ei:case pc:case fi:return{byteLength:4,components:1};case Pf:case Lf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ac}}));typeof window<"u"&&(window.__THREE__?ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ac);function fh(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Jp(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<f.length;p++){const g=f[h],S=f[p];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++h,f[h]=S)}f.length=h+1;for(let p=0,g=f.length;p<g;p++){const S=f[p];n.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jp=`#ifdef USE_ALPHAHASH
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
#endif`,e0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s0=`#ifdef USE_AOMAP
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
#endif`,r0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o0=`#ifdef USE_BATCHING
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
#endif`,a0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,l0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f0=`#ifdef USE_IRIDESCENCE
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
#endif`,h0=`#ifdef USE_BUMPMAP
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,S0=`#define PI 3.141592653589793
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
} // validated`,y0=`vec3 transformedNormal = objectNormal;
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
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A0="gl_FragColor = linearToOutputTexel( gl_FragColor );",R0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B0=`#ifdef USE_GRADIENTMAP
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
}`,z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,V0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,W0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,K0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,Z0=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,$0=`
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,J0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,am=`#if defined( USE_POINTS_UV )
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
#endif`,lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`#ifdef USE_MORPHTARGETS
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
#endif`,pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mm=`#ifdef USE_NORMALMAP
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
#endif`,Sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fm=`float getShadowMask() {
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
}`,Om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,Gm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#ifdef USE_TRANSMISSION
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,$m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qm=`uniform sampler2D t2D;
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`#include <common>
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
}`,sg=`#if DEPTH_PACKING == 3200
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
}`,rg=`#define DISTANCE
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
}`,og=`#define DISTANCE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`uniform float scale;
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
}`,ug=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,hg=`uniform vec3 diffuse;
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
}`,dg=`#define LAMBERT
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define MATCAP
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
}`,gg=`#define MATCAP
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
}`,xg=`#define NORMAL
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
}`,_g=`#define NORMAL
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
}`,vg=`#define PHONG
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
}`,Mg=`#define PHONG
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
}`,Sg=`#define STANDARD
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
}`,yg=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,bg=`#define TOON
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
}`,wg=`#define TOON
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
}`,Eg=`uniform float size;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Rg=`uniform vec3 color;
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
}`,Cg=`uniform float rotation;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:Qp,alphahash_pars_fragment:jp,alphamap_fragment:e0,alphamap_pars_fragment:t0,alphatest_fragment:n0,alphatest_pars_fragment:i0,aomap_fragment:s0,aomap_pars_fragment:r0,batching_pars_vertex:o0,batching_vertex:a0,begin_vertex:l0,beginnormal_vertex:c0,bsdfs:u0,iridescence_fragment:f0,bumpmap_pars_fragment:h0,clipping_planes_fragment:d0,clipping_planes_pars_fragment:p0,clipping_planes_pars_vertex:m0,clipping_planes_vertex:g0,color_fragment:x0,color_pars_fragment:_0,color_pars_vertex:v0,color_vertex:M0,common:S0,defaultnormal_vertex:y0,displacementmap_pars_vertex:b0,displacementmap_vertex:w0,emissivemap_fragment:E0,emissivemap_pars_fragment:T0,colorspace_fragment:A0,colorspace_pars_fragment:R0,envmap_fragment:C0,envmap_common_pars_fragment:P0,envmap_pars_fragment:L0,envmap_pars_vertex:D0,envmap_physical_pars_fragment:V0,envmap_vertex:I0,fog_vertex:N0,fog_pars_vertex:U0,fog_fragment:F0,fog_pars_fragment:O0,gradientmap_pars_fragment:B0,lightmap_pars_fragment:z0,lights_lambert_fragment:k0,lights_lambert_pars_fragment:G0,lights_pars_begin:H0,lights_toon_fragment:W0,lights_toon_pars_fragment:X0,lights_phong_fragment:q0,lights_phong_pars_fragment:Y0,lights_physical_fragment:K0,lights_physical_pars_fragment:Z0,lights_fragment_begin:$0,lights_fragment_maps:J0,lights_fragment_end:Q0,lightprobes_pars_fragment:j0,logdepthbuf_fragment:em,logdepthbuf_pars_fragment:tm,logdepthbuf_pars_vertex:nm,logdepthbuf_vertex:im,map_fragment:sm,map_pars_fragment:rm,map_particle_fragment:om,map_particle_pars_fragment:am,metalnessmap_fragment:lm,metalnessmap_pars_fragment:cm,morphinstance_vertex:um,morphcolor_vertex:fm,morphnormal_vertex:hm,morphtarget_pars_vertex:dm,morphtarget_vertex:pm,normal_fragment_begin:mm,normal_fragment_maps:gm,normal_pars_fragment:xm,normal_pars_vertex:_m,normal_vertex:vm,normalmap_pars_fragment:Mm,clearcoat_normal_fragment_begin:Sm,clearcoat_normal_fragment_maps:ym,clearcoat_pars_fragment:bm,iridescence_pars_fragment:wm,opaque_fragment:Em,packing:Tm,premultiplied_alpha_fragment:Am,project_vertex:Rm,dithering_fragment:Cm,dithering_pars_fragment:Pm,roughnessmap_fragment:Lm,roughnessmap_pars_fragment:Dm,shadowmap_pars_fragment:Im,shadowmap_pars_vertex:Nm,shadowmap_vertex:Um,shadowmask_pars_fragment:Fm,skinbase_vertex:Om,skinning_pars_vertex:Bm,skinning_vertex:zm,skinnormal_vertex:km,specularmap_fragment:Gm,specularmap_pars_fragment:Hm,tonemapping_fragment:Vm,tonemapping_pars_fragment:Wm,transmission_fragment:Xm,transmission_pars_fragment:qm,uv_pars_fragment:Ym,uv_pars_vertex:Km,uv_vertex:Zm,worldpos_vertex:$m,background_vert:Jm,background_frag:Qm,backgroundCube_vert:jm,backgroundCube_frag:eg,cube_vert:tg,cube_frag:ng,depth_vert:ig,depth_frag:sg,distance_vert:rg,distance_frag:og,equirect_vert:ag,equirect_frag:lg,linedashed_vert:cg,linedashed_frag:ug,meshbasic_vert:fg,meshbasic_frag:hg,meshlambert_vert:dg,meshlambert_frag:pg,meshmatcap_vert:mg,meshmatcap_frag:gg,meshnormal_vert:xg,meshnormal_frag:_g,meshphong_vert:vg,meshphong_frag:Mg,meshphysical_vert:Sg,meshphysical_frag:yg,meshtoon_vert:bg,meshtoon_frag:wg,points_vert:Eg,points_frag:Tg,shadow_vert:Ag,shadow_frag:Rg,sprite_vert:Cg,sprite_frag:Pg},$e={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},Si={basic:{uniforms:Bn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:Bn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:Bn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:Bn([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:Bn([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:Bn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:Bn([$e.points,$e.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:Bn([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:Bn([$e.common,$e.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:Bn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:Bn([$e.sprite,$e.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:Bn([$e.common,$e.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:Bn([$e.lights,$e.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};Si.physical={uniforms:Bn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};const Io={r:0,b:0,g:0},Lg=new Pt,hh=new _t;hh.set(-1,0,0,0,1,0,0,0,1);function Dg(n,e,t,i,s,r){const o=new Ye(0);let a=s===!0?0:1,l,c,u=null,f=0,h=null;function p(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){const M=v.backgroundBlurriness>0;b=e.get(b,M)}return b}function g(v){let b=!1;const M=p(v);M===null?m(o,a):M&&M.isColor&&(m(M,1),b=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(v,b){const M=p(b);M&&M.isCubeTexture?(c===void 0&&(c=new ne(new ot(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:ir(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hh),c.material.toneMapped=At.getTransfer(M.colorSpace)!==Gt,(u!==M||f!==M.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,h=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ne(new dn(2,2),new yn({name:"BackgroundMaterial",uniforms:ir(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=At.getTransfer(M.colorSpace)!==Gt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,h=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,b){v.getRGB(Io,ah(n)),t.buffers.color.setClear(Io.r,Io.g,Io.b,b,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,b=1){o.set(v),a=b,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:g,addToRenderList:S,dispose:d}}function Ig(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,o=!1;function a(U,P,O,I,L){let R=!1;const B=f(U,I,O,P);r!==B&&(r=B,c(r.object)),R=p(U,I,O,L),R&&g(U,I,O,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(R||o)&&(o=!1,M(U,P,O,I),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function f(U,P,O,I){const L=I.wireframe===!0;let R=i[P.id];R===void 0&&(R={},i[P.id]=R);const B=U.isInstancedMesh===!0?U.id:0;let W=R[B];W===void 0&&(W={},R[B]=W);let k=W[O.id];k===void 0&&(k={},W[O.id]=k);let V=k[L];return V===void 0&&(V=h(l()),k[L]=V),V}function h(U){const P=[],O=[],I=[];for(let L=0;L<t;L++)P[L]=0,O[L]=0,I[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:I,object:U,attributes:{},index:null}}function p(U,P,O,I){const L=r.attributes,R=P.attributes;let B=0;const W=O.getAttributes();for(const k in W)if(W[k].location>=0){const K=L[k];let se=R[k];if(se===void 0&&(k==="instanceMatrix"&&U.instanceMatrix&&(se=U.instanceMatrix),k==="instanceColor"&&U.instanceColor&&(se=U.instanceColor)),K===void 0||K.attribute!==se||se&&K.data!==se.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function g(U,P,O,I){const L={},R=P.attributes;let B=0;const W=O.getAttributes();for(const k in W)if(W[k].location>=0){let K=R[k];K===void 0&&(k==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),k==="instanceColor"&&U.instanceColor&&(K=U.instanceColor));const se={};se.attribute=K,K&&K.data&&(se.data=K.data),L[k]=se,B++}r.attributes=L,r.attributesNum=B,r.index=I}function S(){const U=r.newAttributes;for(let P=0,O=U.length;P<O;P++)U[P]=0}function m(U){d(U,0)}function d(U,P){const O=r.newAttributes,I=r.enabledAttributes,L=r.attributeDivisors;O[U]=1,I[U]===0&&(n.enableVertexAttribArray(U),I[U]=1),L[U]!==P&&(n.vertexAttribDivisor(U,P),L[U]=P)}function v(){const U=r.newAttributes,P=r.enabledAttributes;for(let O=0,I=P.length;O<I;O++)P[O]!==U[O]&&(n.disableVertexAttribArray(O),P[O]=0)}function b(U,P,O,I,L,R,B){B===!0?n.vertexAttribIPointer(U,P,O,L,R):n.vertexAttribPointer(U,P,O,I,L,R)}function M(U,P,O,I){S();const L=I.attributes,R=O.getAttributes(),B=P.defaultAttributeValues;for(const W in R){const k=R[W];if(k.location>=0){let V=L[W];if(V===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(V=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(V=U.instanceColor)),V!==void 0){const K=V.normalized,se=V.itemSize,xe=e.get(V);if(xe===void 0)continue;const Z=xe.buffer,be=xe.type,Ae=xe.bytesPerElement,he=be===n.INT||be===n.UNSIGNED_INT||V.gpuType===pc;if(V.isInterleavedBufferAttribute){const ve=V.data,Ie=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,at=V.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let We=0;We<k.locationSize;We++)d(k.location+We,ve.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let We=0;We<k.locationSize;We++)m(k.location+We);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let We=0;We<k.locationSize;We++)b(k.location+We,se/k.locationSize,be,K,Ie*Ae,(at+se/k.locationSize*We)*Ae,he)}else{if(V.isInstancedBufferAttribute){for(let ve=0;ve<k.locationSize;ve++)d(k.location+ve,V.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ve=0;ve<k.locationSize;ve++)m(k.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ve=0;ve<k.locationSize;ve++)b(k.location+ve,se/k.locationSize,be,K,se*Ae,se/k.locationSize*ve*Ae,he)}}else if(B!==void 0){const K=B[W];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(k.location,K);break;case 3:n.vertexAttrib3fv(k.location,K);break;case 4:n.vertexAttrib4fv(k.location,K);break;default:n.vertexAttrib1fv(k.location,K)}}}}v()}function T(){F();for(const U in i){const P=i[U];for(const O in P){const I=P[O];for(const L in I){const R=I[L];for(const B in R)u(R[B].object),delete R[B];delete I[L]}}delete i[U]}}function A(U){if(i[U.id]===void 0)return;const P=i[U.id];for(const O in P){const I=P[O];for(const L in I){const R=I[L];for(const B in R)u(R[B].object),delete R[B];delete I[L]}}delete i[U.id]}function x(U){for(const P in i){const O=i[P];for(const I in O){const L=O[I];if(L[U.id]===void 0)continue;const R=L[U.id];for(const B in R)u(R[B].object),delete R[B];delete L[U.id]}}}function y(U){for(const P in i){const O=i[P],I=U.isInstancedMesh===!0?U.id:0,L=O[I];if(L!==void 0){for(const R in L){const B=L[R];for(const W in B)u(B[W].object),delete B[W];delete L[R]}delete O[I],Object.keys(O).length===0&&delete i[P]}}}function F(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:S,enableAttribute:m,disableUnusedAttributes:v}}function Ng(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ug(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==yi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const y=x===Hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Yn&&x!==fi&&!y&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(ht("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:M,maxSamples:T,samples:A}}function Fg(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Zi,a=new _t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||i!==0||s;return s=h,i=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){const g=f.clippingPlanes,S=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const v=r?0:i,b=v*4;let M=d.clippingState||null;l.value=M,M=u(g,h,b,p);for(let T=0;T!==b;++T)M[T]=t[T];d.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,p,g){const S=f!==null?f.length:0;let m=null;if(S!==0){if(m=l.value,g!==!0||m===null){const d=p+S*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,M=p;b!==S;++b,M+=4)o.copy(f[b]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}class Pc extends Vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Zf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ot(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zn,blending:vs});r.uniforms.tEquirect.value=t;const o=new ne(s,r),a=t.minFilter;return t.minFilter===Ji&&(t.minFilter=hn),new tc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}const Fu=256,Og=3,Bg=20,dh=256,ph=16,zg=3,kg=new z,Gg=new Ye;class la{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new tc(1,10,null),this._boxMesh=new ne(new ot(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=kg}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(Gg));const m=new tc(i,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=g,e.background=S,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Fu,Dd(e))}_fromTexture(e,t){e.mapping===Qs||e.mapping===Fr?this._setSize(e.image.length===0?Fu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Ou(e,!1,!1),i=Math.log2(e)-Og;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ou(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Qs||e.mapping===Fr?(this._cubemapMaterial===null&&(this._cubemapMaterial=zu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Hg(),this._integrationMaterial=Vg());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ph);for(let o=0;o<=i;o++){const a=la.lodToRoughness(o,i);if(o>i-zg)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(dh*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wg());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function Ou(n,e,t){return new Pc(n,{minFilter:Ji,generateMipmaps:e,type:Hn,colorSpace:Qo,depthBuffer:t})}function $r(n,e,t){return new yn({name:n,uniforms:e,vertexShader:Mt.cube_vert,fragmentShader:t,side:zn,blending:vs,depthTest:!1,depthWrite:!1})}function Hg(){return $r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Vg(){return $r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ph}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Wg(){return $r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Bu(){return $r("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function zu(){return $r("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Xg(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,p=!1){return h==null?null:p?o(h):r(h)}function r(h){if(h&&h.isTexture){const p=h.mapping;if(p===ya||p===ba)if(e.has(h)){const g=e.get(h).texture;return a(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const S=new Pc(g.height);return S.fromEquirectangularTexture(n,h),e.set(h,S),h.addEventListener("dispose",c),a(S.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,g=p===ya||p===ba,S=p===Qs||p===Fr;if(g||S){let m=t.get(h);const d=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new la(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const v=h.image;return g&&v&&v.height>0||S&&v&&l(v)?(i===null&&(i=new la(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,p){return p===ya?h.mapping=Qs:p===ba&&(h.mapping=Fr),h}function l(h){let p=0;const g=6;for(let S=0;S<g;S++)h[S]!==void 0&&p++;return p===g}function c(h){const p=h.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(h){const p=h.target;p.removeEventListener("dispose",u);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function qg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Xo("WebGLRenderer: "+i+" extension not supported."),s}}}function Yg(n,e,t,i){const s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);const S=r.get(g);S&&(e.remove(S),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),t.memory.geometries++),S}function u(g){const S=g.attributes;for(const m in S)e.update(S[m],n.ARRAY_BUFFER)}function f(g){const S=g.index,m=g.attributes.position;let d=0;if(m===void 0)return;const v=S!==null?S.array.length:m.array.length/3-1,b=m.count>=65535?Xf:Wf,M=new b(Math.ceil(v/3)*6,1),T=M.array;if(S!==null){const x=S.array;d=S.version;for(let y=0,F=0;y<v;y+=3){const C=x[y+0],U=x[y+1],P=x[y+2];T[F++]=C,T[F++]=U,T[F++]=U,T[F++]=P,T[F++]=P,T[F++]=C}}else{d=m.version;for(let x=0,y=0;x<v;x+=3){const F=x+0,C=x+1,U=x+2;T[y++]=F,T[y++]=C,T[y++]=C,T[y++]=U,T[y++]=U,T[y++]=F}}M.version=d;const A=r.get(g);A&&e.remove(A),r.set(g,M)}function h(g){const S=r.get(g);if(S){const m=g.index;m!==null&&S.version<m.version&&f(g)}else f(g);return r.get(g)}function p(){for(const g in s){const S=s[g].deref();S!==void 0&&l(S)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function Kg(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){n.drawElements(i,h,r,f*o),t.update(h,i,1)}function c(f,h,p){p!==0&&(n.drawElementsInstanced(i,h,r,f*o,p),t.update(h,i,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,p);let S=0;for(let m=0;m<p;m++)S+=h[m];t.update(S,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Zg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Dt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function $g(n,e,t){const i=new WeakMap,s=new cn;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let C=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",C)};var p=C;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,S=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),S===!0&&(M=2),m===!0&&(M=3);let T=a.attributes.position.count*M,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const x=new Float32Array(T*A*4*f),y=new Gf(x,T,A,f);y.type=fi,y.needsUpdate=!0;const F=M*4;for(let U=0;U<f;U++){const P=d[U],O=v[U],I=b[U],L=T*A*4*U;for(let R=0;R<P.count;R++){const B=R*F;g===!0&&(s.fromBufferAttribute(P,R),x[L+B+0]=s.x,x[L+B+1]=s.y,x[L+B+2]=s.z,x[L+B+3]=0),S===!0&&(s.fromBufferAttribute(O,R),x[L+B+4]=s.x,x[L+B+5]=s.y,x[L+B+6]=s.z,x[L+B+7]=0),m===!0&&(s.fromBufferAttribute(I,R),x[L+B+8]=s.x,x[L+B+9]=s.y,x[L+B+10]=s.z,x[L+B+11]=I.itemSize===4?s.w:1)}}h={count:f,texture:y,size:new Re(T,A)},i.set(a,h),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const S=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",S),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Jg(n,e,t,i,s){let r=new WeakMap;function o(c){const u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function a(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const Qg={[lc]:"LINEAR_TONE_MAPPING",[cc]:"REINHARD_TONE_MAPPING",[uc]:"CINEON_TONE_MAPPING",[ha]:"ACES_FILMIC_TONE_MAPPING",[hc]:"AGX_TONE_MAPPING",[dc]:"NEUTRAL_TONE_MAPPING",[fc]:"CUSTOM_TONE_MAPPING"};function jg(n,e,t,i,s,r){const o=new Vn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Ut;u.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Et([0,2,0,0,2,0],2));const f=new lh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ne(u,f),p=new Cc(-1,1,1,-1,0,1);let g=null,S=null,m=!1,d,v=null,b=[],M=!1;this.setSize=function(T,A){o.setSize(T,A),a!==null&&a.setSize(T,A),l!==null&&l.setSize(T,A);for(let x=0;x<b.length;x++){const y=b[x];y.setSize&&y.setSize(T,A)}},this.setEffects=function(T){b=T,M=b.length>0&&b[0].isRenderPass===!0;const A=o.width,x=o.height;b.length>0&&a===null&&(a=new Vn(A,x,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new Vn(A,x,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));const y=s===!0&&b.some(F=>F.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new tr(A,x),r===!0&&(c.format=Qi,c.type=er)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let F=0;F<b.length;F++){const C=b[F];C.setSize&&C.setSize(A,x),y&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,A){if(m||T.toneMapping===Bi&&b.length===0)return!1;if(v=A,A!==null){const x=A.width,y=A.height;(o.width!==x||o.height!==y)&&this.setSize(x,y)}return M===!1&&T.setRenderTarget(o),d=T.toneMapping,T.toneMapping=Bi,!0},this.hasRenderPass=function(){return M},this.end=function(T,A){T.toneMapping=d,m=!0;let x=o,y=a;for(let F=0;F<b.length;F++){const C=b[F];C.enabled!==!1&&(C.render(T,y,x,A),C.needsSwap!==!1&&(x=y,y=y===a?l:a))}if(g!==T.outputColorSpace||S!==T.toneMapping){g=T.outputColorSpace,S=T.toneMapping,f.defines={},At.getTransfer(g)===Gt&&(f.defines.SRGB_TRANSFER="");const F=Qg[S];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(v),T.render(h,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}const mh=new In,gh=new tr(1,1),xh=new $f(1),_h=new Gf,vh=new Bd,Mh=new Zf,ku=[],Gu=[],Hu=new Float32Array(16),Vu=new Float32Array(9),Wu=new Float32Array(4);function ar(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=ku[s];if(r===void 0&&(r=new Float32Array(s),ku[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function xn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function _n(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pa(n,e){let t=Gu[e];t===void 0&&(t=new Int32Array(e),Gu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ex(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function tx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2fv(this.addr,e),_n(t,e)}}function nx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;n.uniform3fv(this.addr,e),_n(t,e)}}function ix(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4fv(this.addr,e),_n(t,e)}}function sx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,i))return;Wu.set(i),n.uniformMatrix2fv(this.addr,!1,Wu),_n(t,i)}}function rx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,i))return;Vu.set(i),n.uniformMatrix3fv(this.addr,!1,Vu),_n(t,i)}}function ox(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,i))return;Hu.set(i),n.uniformMatrix4fv(this.addr,!1,Hu),_n(t,i)}}function ax(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function lx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2iv(this.addr,e),_n(t,e)}}function cx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;n.uniform3iv(this.addr,e),_n(t,e)}}function ux(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4iv(this.addr,e),_n(t,e)}}function fx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function hx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2uiv(this.addr,e),_n(t,e)}}function dx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;n.uniform3uiv(this.addr,e),_n(t,e)}}function px(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4uiv(this.addr,e),_n(t,e)}}function ma(n){return n.version===0&&(n.compareFunction=Ff,n.needsUpdate=!0),n}function mx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ma(gh):r=mh,t.setTexture2D(e||r,s)}function gx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||vh,s)}function xx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ma(xh):r=Mh,t.setTextureCube(e||r,s)}function _x(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||_h,s)}function vx(n){switch(n){case 5126:return ex;case 35664:return tx;case 35665:return nx;case 35666:return ix;case 35674:return sx;case 35675:return rx;case 35676:return ox;case 5124:case 35670:return ax;case 35667:case 35671:return lx;case 35668:case 35672:return cx;case 35669:case 35673:return ux;case 5125:return fx;case 36294:return hx;case 36295:return dx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return _x}}function Mx(n,e){n.uniform1fv(this.addr,e)}function Sx(n,e){const t=ar(e,this.size,2);n.uniform2fv(this.addr,t)}function yx(n,e){const t=ar(e,this.size,3);n.uniform3fv(this.addr,t)}function bx(n,e){const t=ar(e,this.size,4);n.uniform4fv(this.addr,t)}function wx(n,e){const t=ar(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ex(n,e){const t=ar(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Tx(n,e){const t=ar(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ax(n,e){n.uniform1iv(this.addr,e)}function Rx(n,e){n.uniform2iv(this.addr,e)}function Cx(n,e){n.uniform3iv(this.addr,e)}function Px(n,e){n.uniform4iv(this.addr,e)}function Lx(n,e){n.uniform1uiv(this.addr,e)}function Dx(n,e){n.uniform2uiv(this.addr,e)}function Ix(n,e){n.uniform3uiv(this.addr,e)}function Nx(n,e){n.uniform4uiv(this.addr,e)}function Ux(n,e,t){const i=this.cache,s=e.length,r=pa(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=ma(gh):o=mh;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Fx(n,e,t){const i=this.cache,s=e.length,r=pa(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||vh,r[o])}function Ox(n,e,t){const i=this.cache,s=e.length,r=pa(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ma(xh):o=Mh;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Bx(n,e,t){const i=this.cache,s=e.length,r=pa(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||_h,r[o])}function zx(n){switch(n){case 5126:return Mx;case 35664:return Sx;case 35665:return yx;case 35666:return bx;case 35674:return wx;case 35675:return Ex;case 35676:return Tx;case 5124:case 35670:return Ax;case 35667:case 35671:return Rx;case 35668:case 35672:return Cx;case 35669:case 35673:return Px;case 5125:return Lx;case 36294:return Dx;case 36295:return Ix;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return Bx}}class kx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vx(t.type)}}class Gx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zx(t.type)}}class Hx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const tl=/(\w+)(\])?(\[|\.)?/g;function Xu(n,e){n.seq.push(e),n.map[e.id]=e}function Vx(n,e,t){const i=n.name,s=i.length;for(tl.lastIndex=0;;){const r=tl.exec(i),o=tl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Xu(t,c===void 0?new kx(a,n,e):new Gx(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Hx(a),Xu(t,f)),t=f}}}class qo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Vx(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function qu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Wx=37297;let Xx=0;function qx(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Yu=new _t;function Yx(n){At._getMatrix(Yu,At.workingColorSpace,n);const e=`mat3( ${Yu.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(n)){case jo:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return ht("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ku(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+qx(n.getShaderSource(e),a)}else return r}function Kx(n,e){const t=Yx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Zx={[lc]:"Linear",[cc]:"Reinhard",[uc]:"Cineon",[ha]:"ACESFilmic",[hc]:"AgX",[dc]:"Neutral",[fc]:"Custom"};function $x(n,e){const t=Zx[e];return t===void 0?(ht("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const No=new z;function Jx(){At.getLuminanceCoefficients(No);const n=No.x.toFixed(4),e=No.y.toFixed(4),t=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function jx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function e_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function yr(n){return n!==""}function Zu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $u(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const t_=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(n){return n.replace(t_,n_)}function n_(n,e){const t=Mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nc(t)}const i_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ju(n){return n.replace(i_,s_)}function s_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qu(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const r_={[Rr]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function o_(n){return r_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const a_={[Fr]:"ENVMAP_MODE_REFRACTION"};function l_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":a_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const c_={[Tf]:"ENVMAP_BLENDING_MULTIPLY",[gd]:"ENVMAP_BLENDING_MIX",[xd]:"ENVMAP_BLENDING_ADD"};function u_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":c_[n.combine]||"ENVMAP_BLENDING_NONE"}function f_(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=o_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=l_(t),f=u_(t),h=Qx(t),p=jx(r),g=s.createProgram();let S,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(yr).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(yr).join(`
`),m.length>0&&(m+=`
`)):(S=[Qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),m=[Qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?Mt.tonemapping_pars_fragment:"",t.toneMapping!==Bi?$x("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,Kx("linearToOutputTexel",t.outputColorSpace),Jx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yr).join(`
`)),o=nc(o),o=Zu(o,t),o=$u(o,t),a=nc(a),a=Zu(a,t),a=$u(a,t),o=Ju(o),a=Ju(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",t.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=d+S+o,b=d+m+a,M=qu(s,s.VERTEX_SHADER,v),T=qu(s,s.FRAGMENT_SHADER,b);s.attachShader(g,M),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(C){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(g)||"",P=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(T)||"",I=U.trim(),L=P.trim(),R=O.trim();let B=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,T);else{const k=Ku(s,M,"vertex"),V=Ku(s,T,"fragment");Dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+k+`
`+V)}else I!==""?ht("WebGLProgram: Program Info Log:",I):(L===""||R==="")&&(W=!1);W&&(C.diagnostics={runnable:B,programLog:I,vertexShader:{log:L,prefix:S},fragmentShader:{log:R,prefix:m}})}s.deleteShader(M),s.deleteShader(T),x=new qo(s,g),y=e_(s,g)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(g,Wx)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}let h_=0;class d_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new p_(e),t.set(e,i)),i}}class p_{constructor(e){this.id=h_++,this.code=e,this.usedTimes=0}}function m_(n){return n===bs||n===$o||n===Jo}function g_(n,e,t,i,s,r){const o=new Hf,a=new d_,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,y,F,C,U,P){const O=C.fog,I=U.geometry,L=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,R=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||L,R),W=h[x.type];let k=i.precision;x.precision!==null&&(k=i.getMaxPrecision(x.precision),k!==x.precision&&ht("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));const V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,K=V!==void 0?V.length:0;let se=0;I.morphAttributes.position!==void 0&&(se=1),I.morphAttributes.normal!==void 0&&(se=2),I.morphAttributes.color!==void 0&&(se=3);let xe,Z,be,Ae;if(W){const ae=Si[W];xe=ae.vertexShader,Z=ae.fragmentShader}else{xe=x.vertexShader,Z=x.fragmentShader;const ae=a.getVertexShaderStage(x),Je=a.getFragmentShaderStage(x);a.update(x,ae,Je),be=ae.id,Ae=Je.id}const he=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),Ie=U.isInstancedMesh===!0,at=U.isBatchedMesh===!0,We=!!x.map,lt=!!x.matcap,it=!!B,de=it&&B.isPMREMTexture===!0,Ce=!!x.aoMap,Te=!!x.lightMap,Oe=!!x.bumpMap&&x.wireframe===!1,Ne=!!x.normalMap,je=!!x.displacementMap,He=!!x.emissiveMap,j=!!x.metalnessMap,X=!!x.roughnessMap,te=x.anisotropy>0,D=x.clearcoat>0,pe=x.diffuseRoughness>0,le=x.dispersion>0,Ee=x.retroreflectivity>0,ie=x.iridescence>0,Ve=x.sheen>0,ze=x.transmission>0,ke=te&&!!x.anisotropyMap,N=D&&!!x.clearcoatMap,w=D&&!!x.clearcoatNormalMap,Y=D&&!!x.clearcoatRoughnessMap,ye=pe&&!!x.diffuseRoughnessMap,me=ie&&!!x.iridescenceMap,Le=ie&&!!x.iridescenceThicknessMap,re=Ve&&!!x.sheenColorMap,oe=Ve&&!!x.sheenRoughnessMap,ce=!!x.specularMap,Ue=!!x.specularColorMap,G=!!x.specularIntensityMap,ge=ze&&!!x.transmissionMap,Q=ze&&!!x.thicknessMap,fe=!!x.gradientMap,_e=!!x.alphaMap,Se=x.alphaTest>0,Xe=!!x.alphaHash,Qe=!!x.extensions;let ue=Bi;x.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(ue=n.toneMapping);const ee=de?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,we={shaderID:W,shaderType:x.type,shaderName:x.name,vertexShader:xe,fragmentShader:Z,defines:x.defines,customVertexShaderID:be,customFragmentShaderID:Ae,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:at,batchingColor:at&&U._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&U.instanceColor!==null,instancingMorph:Ie&&U.morphTexture!==null,outputColorSpace:he===null?n.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:We,matcap:lt,envMap:it,envMapMode:it&&B.mapping,envMapPMREM:de,envMapMaxLod:de?ee.length-1:null,envMapSize:de?ee[0].width:null,aoMap:Ce,lightMap:Te,bumpMap:Oe,normalMap:Ne,displacementMap:je,emissiveMap:He,normalMapObjectSpace:Ne&&x.normalMapType===Md,normalMapTangentSpace:Ne&&x.normalMapType===$l,packedNormalMap:Ne&&x.normalMapType===$l&&m_(x.normalMap.format),metalnessMap:j,roughnessMap:X,anisotropy:te,anisotropyMap:ke,clearcoat:D,clearcoatMap:N,clearcoatNormalMap:w,clearcoatRoughnessMap:Y,diffuseRoughness:pe,diffuseRoughnessMap:ye,dispersion:le,retroreflection:Ee,iridescence:ie,iridescenceMap:me,iridescenceThicknessMap:Le,sheen:Ve,sheenColorMap:re,sheenRoughnessMap:oe,specularMap:ce,specularColorMap:Ue,specularIntensityMap:G,transmission:ze,transmissionMap:ge,thicknessMap:Q,gradientMap:fe,opaque:x.transparent===!1&&x.blending===ui&&x.alphaToCoverage===!1,alphaMap:_e,alphaTest:Se,alphaHash:Xe,combine:x.combine,mapUv:We&&p(x.map.channel),aoMapUv:Ce&&p(x.aoMap.channel),lightMapUv:Te&&p(x.lightMap.channel),bumpMapUv:Oe&&p(x.bumpMap.channel),normalMapUv:Ne&&p(x.normalMap.channel),displacementMapUv:je&&p(x.displacementMap.channel),emissiveMapUv:He&&p(x.emissiveMap.channel),metalnessMapUv:j&&p(x.metalnessMap.channel),roughnessMapUv:X&&p(x.roughnessMap.channel),anisotropyMapUv:ke&&p(x.anisotropyMap.channel),clearcoatMapUv:N&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:me&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:re&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:oe&&p(x.sheenRoughnessMap.channel),specularMapUv:ce&&p(x.specularMap.channel),specularColorMapUv:Ue&&p(x.specularColorMap.channel),specularIntensityMapUv:G&&p(x.specularIntensityMap.channel),transmissionMapUv:ge&&p(x.transmissionMap.channel),thicknessMapUv:Q&&p(x.thicknessMap.channel),alphaMapUv:_e&&p(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ne||te),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!I.attributes.uv&&(We||_e),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&Ne===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:se,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:P.filter(ae=>ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:We&&x.map.isVideoTexture===!0&&At.getTransfer(x.map.colorSpace)===Gt,decodeVideoTextureEmissive:He&&x.emissiveMap.isVideoTexture===!0&&At.getTransfer(x.emissiveMap.colorSpace)===Gt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Zt,flipSided:x.side===zn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Qe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&x.extensions.multiDraw===!0||at)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return we.vertexUv1s=l.has(1),we.vertexUv2s=l.has(2),we.vertexUv3s=l.has(3),l.clear(),we}function S(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const F in x.defines)y.push(F),y.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(m(y,x),d(y,x),y.push(n.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function m(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function d(x,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){const y=h[x.type];let F;if(y){const C=Si[y];F=Xr.clone(C.uniforms)}else F=x.uniforms;return F}function b(x,y){let F=u.get(y);return F!==void 0?++F.usedTimes:(F=new f_(n,y,x,s),c.push(F),u.set(y,F)),F}function M(x){if(--x.usedTimes===0){const y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function A(){a.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:A}}function x_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function __(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ju(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ef(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,g,S,m,d){let v=n[e];return v===void 0?(v={id:h.id,object:h,geometry:p,material:g,materialVariant:o(h),groupOrder:S,renderOrder:h.renderOrder,z:m,group:d},n[e]=v):(v.id=h.id,v.object=h,v.geometry=p,v.material=g,v.materialVariant=o(h),v.groupOrder=S,v.renderOrder=h.renderOrder,v.z=m,v.group=d),e++,v}function l(h,p,g,S,m,d,v){v.reversedDepth===!0&&(m=-m);const b=a(h,p,g,S,m,d);g.transmission>0?i.push(b):g.transparent===!0?s.push(b):t.push(b)}function c(h,p,g,S,m,d){const v=a(h,p,g,S,m,d);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,p){t.length>1&&t.sort(h||__),i.length>1&&i.sort(p||ju),s.length>1&&s.sort(p||ju)}function f(){for(let h=e,p=n.length;h<p;h++){const g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function v_(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new ef,n.set(i,[o])):s>=r.length?(o=new ef,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function M_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Ye};break;case"SpotLight":t={position:new z,direction:new z,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function S_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let y_=0;function b_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function w_(n){const e=new M_,t=S_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);const s=new z,r=new Pt,o=new Pt;function a(c){let u=0,f=0,h=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let p=0,g=0,S=0,m=0,d=0,v=0,b=0,M=0,T=0,A=0,x=0,y=0,F=0,C=0;c.sort(b_);for(let P=0,O=c.length;P<O;P++){const I=c[P],L=I.color,R=I.intensity,B=I.distance;let W=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===bs?W=I.shadow.map.texture:W=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=L.r*R,f+=L.g*R,h+=L.b*R;else if(I.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(I.sh.coefficients[k],R);C++}else if(I.isSunLight){const k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const V=I.shadow,K=t.get(I);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[g]=K,i.sunShadowMap[g]=W;const se=V.getViewportCount();for(let xe=0;xe<se;xe++)i.sunShadowMatrix[S+xe]=V.getMatrix(xe),i.sunShadowCascade[S+xe]=V._cascadeData[xe];S+=se,g++}i.sun[p]=k,p++}else if(I.isDirectionalLight){const k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const V=I.shadow,K=t.get(I);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,i.directionalShadow[m]=K,i.directionalShadowMap[m]=W,i.directionalShadowMatrix[m]=I.shadow.matrix,T++}i.directional[m]=k,m++}else if(I.isSpotLight){const k=e.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(L).multiplyScalar(R),k.distance=B,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,i.spot[v]=k;const V=I.shadow;if(I.map&&(i.spotLightMap[y]=I.map,y++,V.updateMatrices(I),I.castShadow&&F++),i.spotLightMatrix[v]=V.matrix,I.castShadow){const K=t.get(I);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,i.spotShadow[v]=K,i.spotShadowMap[v]=W,x++}v++}else if(I.isRectAreaLight){const k=e.get(I);k.color.copy(L).multiplyScalar(R),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),i.rectArea[b]=k,b++}else if(I.isPointLight){const k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){const V=I.shadow,K=t.get(I);K.shadowIntensity=V.intensity,K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,K.shadowCameraNear=V.camera.near,K.shadowCameraFar=V.camera.far,i.pointShadow[d]=K,i.pointShadowMap[d]=W,i.pointShadowMatrix[d]=I.shadow.matrix,A++}i.point[d]=k,d++}else if(I.isHemisphereLight){const k=e.get(I);k.skyColor.copy(I.color).multiplyScalar(R),k.groundColor.copy(I.groundColor).multiplyScalar(R),i.hemi[M]=k,M++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=$e.LTC_FLOAT_1,i.rectAreaLTC2=$e.LTC_FLOAT_2):(i.rectAreaLTC1=$e.LTC_HALF_1,i.rectAreaLTC2=$e.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const U=i.hash;(U.sunLength!==p||U.directionalLength!==m||U.pointLength!==d||U.spotLength!==v||U.rectAreaLength!==b||U.hemiLength!==M||U.numSunShadows!==g||U.numDirectionalShadows!==T||U.numPointShadows!==A||U.numSpotShadows!==x||U.numSpotMaps!==y||U.numLightProbes!==C)&&(i.sun.length=p,i.directional.length=m,i.spot.length=v,i.rectArea.length=b,i.point.length=d,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+y-F,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=C,U.sunLength=p,U.directionalLength=m,U.pointLength=d,U.spotLength=v,U.rectAreaLength=b,U.hemiLength=M,U.numSunShadows=g,U.numDirectionalShadows=T,U.numPointShadows=A,U.numSpotShadows=x,U.numSpotMaps=y,U.numLightProbes=C,i.version=y_++)}function l(c,u){let f=0,h=0,p=0,g=0,S=0,m=0;const d=u.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){const M=c[v];if(M.isSunLight){const T=i.sun[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(d),f++}else if(M.isDirectionalLight){const T=i.directional[h];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),h++}else if(M.isSpotLight){const T=i.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),g++}else if(M.isRectAreaLight){const T=i.rectArea[S];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(d),o.identity(),r.copy(M.matrixWorld),r.premultiply(d),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),S++}else if(M.isPointLight){const T=i.point[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(d),p++}else if(M.isHemisphereLight){const T=i.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(d),m++}}}return{setup:a,setupView:l,state:i}}function tf(n){const e=new w_(n),t=[],i=[],s=[];function r(f){u.camera=f,t.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function E_(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new tf(n),e.set(s,[a])):r>=o.length?(a=new tf(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const T_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A_=`uniform sampler2D shadow_pass;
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
}`,R_=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],C_=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],nf=new Pt,vr=new z,nl=new z;function P_(n,e,t){let i=new zr;const s=new Re,r=new Re,o=new cn,a=new Gp,l=new Hp,c={},u=t.maxTextureSize,f={[ys]:zn,[zn]:ys,[Zt]:Zt},h=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:T_,fragmentShader:A_}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ut;g.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new ne(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rr;let d=this.type;this.render=function(A,x,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===Jh&&(ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rr);const F=n.getRenderTarget(),C=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),P=n.state;P.setBlending(vs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const O=d!==this.type;O&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(L=>L.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,L=A.length;I<L;I++){const R=A[I],B=R.shadow;if(B===void 0){ht("WebGLShadowMap:",R,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const W=B.getFrameExtents();s.multiply(W),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,B.mapSize.y=r.y));const k=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=k,B.map===null||O===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Mr){if(R.isPointLight){ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Vn(s.x,s.y,{format:bs,type:Hn,minFilter:hn,magFilter:hn,generateMipmaps:!1}),B.map.texture.name=R.name+".shadowMap",B.map.depthTexture=new tr(s.x,s.y,fi),B.map.depthTexture.name=R.name+".shadowMapDepth",B.map.depthTexture.format=is,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=An,B.map.depthTexture.magFilter=An}else R.isPointLight?(B.map=new Pc(s.x),B.map.depthTexture=new $f(s.x,Ei)):(B.map=new Vn(s.x,s.y),B.map.depthTexture=new tr(s.x,s.y,Ei)),B.map.depthTexture.name=R.name+".shadowMap",B.map.depthTexture.format=is,this.type===Rr?(B.map.depthTexture.compareFunction=k?Uf:Nf,B.map.depthTexture.minFilter=hn,B.map.depthTexture.magFilter=hn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=An,B.map.depthTexture.magFilter=An);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const V=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();R.isPointLight!==!0&&B.updateMatrices(R,y);const K=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:y.layers;for(let se=0;se<V;se++){const xe=B.getCamera(se);if(R.isPointLight){const Z=B.camera,be=B.matrix,Ae=R.distance||Z.far;Ae!==Z.far&&(Z.far=Ae,Z.updateProjectionMatrix()),vr.setFromMatrixPosition(R.matrixWorld),Z.position.copy(vr),nl.copy(Z.position),nl.add(R_[se]),Z.up.copy(C_[se]),Z.lookAt(nl),Z.updateMatrixWorld(),be.makeTranslation(-vr.x,-vr.y,-vr.z),nf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(nf,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,se),n.clear();else{se===0&&(n.setRenderTarget(B.map),n.clear());const Z=B.getViewport(se);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),P.viewport(o)}i=B.getFrustum(se),M(x,y,xe,R,K,this.type)}B.isPointLightShadow!==!0&&this.type===Mr&&v(B,y),B.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(F,C,U)};function v(A,x){const y=e.update(S);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Vn(s.x,s.y,{format:bs,type:Hn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(x,null,y,h,S,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(x,null,y,p,S,null)}function b(A,x,y,F){let C=null;const U=y.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)C=U;else if(C=y.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const P=C.uuid,O=x.uuid;let I=c[P];I===void 0&&(I={},c[P]=I);let L=I[O];L===void 0&&(L=C.clone(),I[O]=L,x.addEventListener("dispose",T)),C=L}if(C.visible=x.visible,C.wireframe=x.wireframe,F===Mr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const P=n.properties.get(C);P.light=y}return C}function M(A,x,y,F,C,U){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&U===Mr)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,A.matrixWorld);const I=e.update(A),L=A.material;if(Array.isArray(L)){const R=I.groups;for(let B=0,W=R.length;B<W;B++){const k=R[B],V=L[k.materialIndex];if(V&&V.visible){const K=b(A,V,F,U);A.onBeforeShadow(n,A,x,y,I,K,k),n.renderBufferDirect(y,null,I,K,A,k),A.onAfterShadow(n,A,x,y,I,K,k)}}}else if(L.visible){const R=b(A,L,F,U);A.onBeforeShadow(n,A,x,y,I,R,null),n.renderBufferDirect(y,null,I,R,A,null),A.onAfterShadow(n,A,x,y,I,R,null)}}const O=A.children;for(let I=0,L=O.length;I<L;I++)M(O[I],x,y,F,C,U)}function T(A){A.target.removeEventListener("dispose",T);for(const y in c){const F=c[y],C=A.target.uuid;C in F&&(F[C].dispose(),delete F[C])}}}function L_(n,e){function t(){let G=!1;const ge=new cn;let Q=null;const fe=new cn(0,0,0,0);return{setMask:function(_e){Q!==_e&&!G&&(n.colorMask(_e,_e,_e,_e),Q=_e)},setLocked:function(_e){G=_e},setClear:function(_e,Se,Xe,Qe,ue){ue===!0&&(_e*=Qe,Se*=Qe,Xe*=Qe),ge.set(_e,Se,Xe,Qe),fe.equals(ge)===!1&&(n.clearColor(_e,Se,Xe,Qe),fe.copy(ge))},reset:function(){G=!1,Q=null,fe.set(-1,0,0,0)}}}function i(){let G=!1,ge=!1,Q=null,fe=null,_e=null;return{setReversed:function(Se){if(ge!==Se){const Xe=e.get("EXT_clip_control");Se?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),ge=Se;const Qe=_e;_e=null,this.setClear(Qe)}},getReversed:function(){return ge},setTest:function(Se){Se?ve(n.DEPTH_TEST):Ie(n.DEPTH_TEST)},setMask:function(Se){Q!==Se&&!G&&(n.depthMask(Se),Q=Se)},setFunc:function(Se){if(ge&&(Se=Pd[Se]),fe!==Se){switch(Se){case hl:n.depthFunc(n.NEVER);break;case dl:n.depthFunc(n.ALWAYS);break;case pl:n.depthFunc(n.LESS);break;case Ur:n.depthFunc(n.LEQUAL);break;case ml:n.depthFunc(n.EQUAL);break;case gl:n.depthFunc(n.GEQUAL);break;case xl:n.depthFunc(n.GREATER);break;case _l:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=Se}},setLocked:function(Se){G=Se},setClear:function(Se){_e!==Se&&(_e=Se,ge&&(Se=1-Se),n.clearDepth(Se))},reset:function(){G=!1,Q=null,fe=null,_e=null,ge=!1}}}function s(){let G=!1,ge=null,Q=null,fe=null,_e=null,Se=null,Xe=null,Qe=null,ue=null;return{setTest:function(ee){G||(ee?ve(n.STENCIL_TEST):Ie(n.STENCIL_TEST))},setMask:function(ee){ge!==ee&&!G&&(n.stencilMask(ee),ge=ee)},setFunc:function(ee,we,ae){(Q!==ee||fe!==we||_e!==ae)&&(n.stencilFunc(ee,we,ae),Q=ee,fe=we,_e=ae)},setOp:function(ee,we,ae){(Se!==ee||Xe!==we||Qe!==ae)&&(n.stencilOp(ee,we,ae),Se=ee,Xe=we,Qe=ae)},setLocked:function(ee){G=ee},setClear:function(ee){ue!==ee&&(n.clearStencil(ee),ue=ee)},reset:function(){G=!1,ge=null,Q=null,fe=null,_e=null,Se=null,Xe=null,Qe=null,ue=null}}}const r=new t,o=new i,a=new s;let l={};const c=new WeakMap;let u={},f={},h={},p=new WeakMap,g=[],S=null,m=!1,d=null,v=null,b=null,M=null,T=null,A=null,x=null,y=new Ye(0,0,0),F=0,C=!1,U=null,P=null,O=null,I=null,L=null;const R=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,W=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=W>=2);let V=null,K={};const se=n.getParameter(n.SCISSOR_BOX),xe=n.getParameter(n.VIEWPORT),Z=new cn().fromArray(se),be=new cn().fromArray(xe);function Ae(G,ge,Q,fe){const _e=new Uint8Array(4),Se=n.createTexture();n.bindTexture(G,Se),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<Q;Xe++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(ge+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return Se}const he={};he[n.TEXTURE_2D]=Ae(n.TEXTURE_2D,n.TEXTURE_2D,1),he[n.TEXTURE_CUBE_MAP]=Ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[n.TEXTURE_2D_ARRAY]=Ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),he[n.TEXTURE_3D]=Ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(n.DEPTH_TEST),o.setFunc(Ur),Oe(!1),Ne(Vc),ve(n.CULL_FACE),Ce(vs);function ve(G){u[G]!==!0&&(n.enable(G),u[G]=!0)}function Ie(G){u[G]!==!1&&(n.disable(G),u[G]=!1)}function at(G,ge){return h[G]!==ge?(n.bindFramebuffer(G,ge),h[G]=ge,G===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ge),G===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ge),!0):!1}function We(G,ge){let Q=g,fe=!1;if(G){Q=p.get(ge),Q===void 0&&(Q=[],p.set(ge,Q));const _e=G.textures;if(Q.length!==_e.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,Xe=_e.length;Se<Xe;Se++)Q[Se]=n.COLOR_ATTACHMENT0+Se;Q.length=_e.length,fe=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,fe=!0);fe&&n.drawBuffers(Q)}function lt(G){return S!==G?(n.useProgram(G),S=G,!0):!1}const it={[Ys]:n.FUNC_ADD,[jh]:n.FUNC_SUBTRACT,[ed]:n.FUNC_REVERSE_SUBTRACT};it[td]=n.MIN,it[nd]=n.MAX;const de={[id]:n.ZERO,[sd]:n.ONE,[rd]:n.SRC_COLOR,[wf]:n.SRC_ALPHA,[fd]:n.SRC_ALPHA_SATURATE,[cd]:n.DST_COLOR,[ad]:n.DST_ALPHA,[od]:n.ONE_MINUS_SRC_COLOR,[Ef]:n.ONE_MINUS_SRC_ALPHA,[ud]:n.ONE_MINUS_DST_COLOR,[ld]:n.ONE_MINUS_DST_ALPHA,[hd]:n.CONSTANT_COLOR,[dd]:n.ONE_MINUS_CONSTANT_COLOR,[pd]:n.CONSTANT_ALPHA,[md]:n.ONE_MINUS_CONSTANT_ALPHA};function Ce(G,ge,Q,fe,_e,Se,Xe,Qe,ue,ee){if(G===vs){m===!0&&(Ie(n.BLEND),m=!1);return}if(m===!1&&(ve(n.BLEND),m=!0),G!==Qh){if(G!==d||ee!==C){if((v!==Ys||T!==Ys)&&(n.blendEquation(n.FUNC_ADD),v=Ys,T=Ys),ee)switch(G){case ui:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zo:n.blendFunc(n.ONE,n.ONE);break;case Wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Dt("WebGLState: Invalid blending: ",G);break}else switch(G){case ui:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wc:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xc:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",G);break}b=null,M=null,A=null,x=null,y.set(0,0,0),F=0,d=G,C=ee}return}_e=_e||ge,Se=Se||Q,Xe=Xe||fe,(ge!==v||_e!==T)&&(n.blendEquationSeparate(it[ge],it[_e]),v=ge,T=_e),(Q!==b||fe!==M||Se!==A||Xe!==x)&&(n.blendFuncSeparate(de[Q],de[fe],de[Se],de[Xe]),b=Q,M=fe,A=Se,x=Xe),(Qe.equals(y)===!1||ue!==F)&&(n.blendColor(Qe.r,Qe.g,Qe.b,ue),y.copy(Qe),F=ue),d=G,C=!1}function Te(G,ge){G.side===Zt?Ie(n.CULL_FACE):ve(n.CULL_FACE);let Q=G.side===zn;ge&&(Q=!Q),Oe(Q),G.blending===ui&&G.transparent===!1?Ce(vs):Ce(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);const fe=G.stencilWrite;a.setTest(fe),fe&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),He(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):Ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(G){U!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),U=G)}function Ne(G){G!==Zh?(ve(n.CULL_FACE),G!==P&&(G===Vc?n.cullFace(n.BACK):G===$h?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ie(n.CULL_FACE),P=G}function je(G){G!==O&&(B&&n.lineWidth(G),O=G)}function He(G,ge,Q){G?(ve(n.POLYGON_OFFSET_FILL),(I!==ge||L!==Q)&&(I=ge,L=Q,o.getReversed()&&(ge=-ge,Q=-Q),n.polygonOffset(ge,Q))):Ie(n.POLYGON_OFFSET_FILL)}function j(G){G?ve(n.SCISSOR_TEST):Ie(n.SCISSOR_TEST)}function X(G){G===void 0&&(G=n.TEXTURE0+R-1),V!==G&&(n.activeTexture(G),V=G)}function te(G,ge,Q){Q===void 0&&(V===null?Q=n.TEXTURE0+R-1:Q=V);let fe=K[Q];fe===void 0&&(fe={type:void 0,texture:void 0},K[Q]=fe),(fe.type!==G||fe.texture!==ge)&&(V!==Q&&(n.activeTexture(Q),V=Q),n.bindTexture(G,ge||he[G]),fe.type=G,fe.texture=ge)}function D(){const G=K[V];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function pe(){try{n.compressedTexImage2D(...arguments)}catch(G){Dt("WebGLState:",G)}}function le(){try{n.compressedTexImage3D(...arguments)}catch(G){Dt("WebGLState:",G)}}function Ee(){try{n.texSubImage2D(...arguments)}catch(G){Dt("WebGLState:",G)}}function ie(){try{n.texSubImage3D(...arguments)}catch(G){Dt("WebGLState:",G)}}function Ve(){try{n.compressedTexSubImage2D(...arguments)}catch(G){Dt("WebGLState:",G)}}function ze(){try{n.compressedTexSubImage3D(...arguments)}catch(G){Dt("WebGLState:",G)}}function ke(){try{n.texStorage2D(...arguments)}catch(G){Dt("WebGLState:",G)}}function N(){try{n.texStorage3D(...arguments)}catch(G){Dt("WebGLState:",G)}}function w(){try{n.texImage2D(...arguments)}catch(G){Dt("WebGLState:",G)}}function Y(){try{n.texImage3D(...arguments)}catch(G){Dt("WebGLState:",G)}}function ye(G){return f[G]!==void 0?f[G]:n.getParameter(G)}function me(G,ge){f[G]!==ge&&(n.pixelStorei(G,ge),f[G]=ge)}function Le(G){Z.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),Z.copy(G))}function re(G){be.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),be.copy(G))}function oe(G,ge){let Q=c.get(ge);Q===void 0&&(Q=new WeakMap,c.set(ge,Q));let fe=Q.get(G);fe===void 0&&(fe=n.getUniformBlockIndex(ge,G.name),n.uniformBlockBinding(ge,fe,fe),Q.set(G,fe))}function ce(G,ge,Q){const _e=c.get(ge).get(G);l[_e]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,_e,Q),l[_e]=Q)}function Ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},V=null,K={},h={},l={},p=new WeakMap,g=[],S=null,m=!1,d=null,v=null,b=null,M=null,T=null,A=null,x=null,y=new Ye(0,0,0),F=0,C=!1,U=null,P=null,O=null,I=null,L=null,Z.set(0,0,n.canvas.width,n.canvas.height),be.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ve,disable:Ie,bindFramebuffer:at,drawBuffers:We,useProgram:lt,setBlending:Ce,setMaterial:Te,setFlipSided:Oe,setCullFace:Ne,setLineWidth:je,setPolygonOffset:He,setScissorTest:j,activeTexture:X,bindTexture:te,unbindTexture:D,compressedTexImage2D:pe,compressedTexImage3D:le,texImage2D:w,texImage3D:Y,pixelStorei:me,getParameter:ye,updateUBOMapping:oe,uniformBlockBinding:ce,texStorage2D:ke,texStorage3D:N,texSubImage2D:Ee,texSubImage3D:ie,compressedTexSubImage2D:Ve,compressedTexSubImage3D:ze,scissor:Le,viewport:re,reset:Ue}}function D_(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,u=new WeakMap,f=new Set;let h;const p=new WeakMap,g=new Set,S=new FinalizationRegistry(N=>g.delete(N));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(N,w){return m?new OffscreenCanvas(N,w):ea("canvas")}function v(N,w,Y){let ye=1;const me=ke(N);if((me.width>Y||me.height>Y)&&(ye=Y/Math.max(me.width,me.height)),ye<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const Le=Math.floor(ye*me.width),re=Math.floor(ye*me.height);h===void 0&&(h=d(Le,re));const oe=w?d(Le,re):h;return oe.width=Le,oe.height=re,oe.getContext("2d").drawImage(N,0,0,Le,re),ht("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Le+"x"+re+")."),oe}else return"data"in N&&ht("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),N;return N}function b(N){return N.generateMipmaps}function M(N){n.generateMipmap(N)}function T(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(N,w,Y,ye,me,Le=!1){if(N!==null){if(n[N]!==void 0)return n[N];ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let re;ye&&(re=e.get("EXT_texture_norm16"),re||ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=w;if(w===n.RED&&(Y===n.FLOAT&&(oe=n.R32F),Y===n.HALF_FLOAT&&(oe=n.R16F),Y===n.UNSIGNED_BYTE&&(oe=n.R8),Y===n.UNSIGNED_SHORT&&re&&(oe=re.R16_EXT),Y===n.SHORT&&re&&(oe=re.R16_SNORM_EXT)),w===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(oe=n.R8UI),Y===n.UNSIGNED_SHORT&&(oe=n.R16UI),Y===n.UNSIGNED_INT&&(oe=n.R32UI),Y===n.BYTE&&(oe=n.R8I),Y===n.SHORT&&(oe=n.R16I),Y===n.INT&&(oe=n.R32I)),w===n.RG&&(Y===n.FLOAT&&(oe=n.RG32F),Y===n.HALF_FLOAT&&(oe=n.RG16F),Y===n.UNSIGNED_BYTE&&(oe=n.RG8),Y===n.UNSIGNED_SHORT&&re&&(oe=re.RG16_EXT),Y===n.SHORT&&re&&(oe=re.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(oe=n.RG8UI),Y===n.UNSIGNED_SHORT&&(oe=n.RG16UI),Y===n.UNSIGNED_INT&&(oe=n.RG32UI),Y===n.BYTE&&(oe=n.RG8I),Y===n.SHORT&&(oe=n.RG16I),Y===n.INT&&(oe=n.RG32I)),w===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),Y===n.UNSIGNED_INT&&(oe=n.RGB32UI),Y===n.BYTE&&(oe=n.RGB8I),Y===n.SHORT&&(oe=n.RGB16I),Y===n.INT&&(oe=n.RGB32I)),w===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),Y===n.UNSIGNED_INT&&(oe=n.RGBA32UI),Y===n.BYTE&&(oe=n.RGBA8I),Y===n.SHORT&&(oe=n.RGBA16I),Y===n.INT&&(oe=n.RGBA32I)),w===n.RGB&&(Y===n.UNSIGNED_SHORT&&re&&(oe=re.RGB16_EXT),Y===n.SHORT&&re&&(oe=re.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(oe=n.R11F_G11F_B10F)),w===n.RGBA){const ce=Le?jo:At.getTransfer(me);Y===n.FLOAT&&(oe=n.RGBA32F),Y===n.HALF_FLOAT&&(oe=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(oe=ce===Gt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&re&&(oe=re.RGBA16_EXT),Y===n.SHORT&&re&&(oe=re.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function x(N,w){let Y;return N?w===null||w===Ei||w===er?Y=n.DEPTH24_STENCIL8:w===fi?Y=n.DEPTH32F_STENCIL8:w===Or&&(Y=n.DEPTH24_STENCIL8,ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ei||w===er?Y=n.DEPTH_COMPONENT24:w===fi?Y=n.DEPTH_COMPONENT32F:w===Or&&(Y=n.DEPTH_COMPONENT16),Y}function y(N,w){return b(N)===!0||N.isFramebufferTexture&&N.minFilter!==An&&N.minFilter!==hn?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function F(N){const w=new WeakRef(N);i.get(N).__ref=w,g.add(w),S.register(N,w,w)}function C(N){const w=i.get(N).__ref;w!==void 0&&(g.delete(w),S.unregister(w))}function U(N){O(N.target)}function P(N){I(N.target)}function O(N){N.removeEventListener("dispose",U),C(N),R(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&f.delete(N)}function I(N){N.removeEventListener("dispose",P),C(N),W(N)}function L(){for(const N of g){const w=N.deref();w!==void 0&&(w.isRenderTarget===!0?I(w):O(w))}g.clear(),f.clear()}function R(N){const w=i.get(N);if(w.__webglInit===void 0)return;const Y=N.source,ye=p.get(Y);if(ye){const me=ye[w.__cacheKey];me.usedTimes--,me.usedTimes===0&&B(N),Object.keys(ye).length===0&&p.delete(Y)}i.remove(N)}function B(N){const w=i.get(N);n.deleteTexture(w.__webglTexture);const Y=N.source,ye=p.get(Y);delete ye[w.__cacheKey],o.memory.textures--}function W(N){const w=i.get(N);w.__depthDisposeCallback&&w.__depthDisposeCallback();const Y=N.depthTexture;if(Y&&Y.renderTarget===N&&O(Y),N.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(w.__webglFramebuffer[me]))for(let Le=0;Le<w.__webglFramebuffer[me].length;Le++)n.deleteFramebuffer(w.__webglFramebuffer[me][Le]);else n.deleteFramebuffer(w.__webglFramebuffer[me]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[me])}else{if(Array.isArray(w.__webglFramebuffer))for(let me=0;me<w.__webglFramebuffer.length;me++)n.deleteFramebuffer(w.__webglFramebuffer[me]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let me=0;me<w.__webglColorRenderbuffer.length;me++)w.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[me]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ye=N.textures;for(let me=0,Le=ye.length;me<Le;me++){const re=i.get(ye[me]);re.__webglTexture&&(n.deleteTexture(re.__webglTexture),o.memory.textures--),i.remove(ye[me])}i.remove(N)}let k=0;function V(){k=0}function K(){return k}function se(N){k=N}function xe(){const N=k;return N>=s.maxTextures&&ht("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,N}function Z(N){const w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.mipmapsAutoUpdate),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function be(N,w){const Y=i.get(N);if(N.isVideoTexture&&Ve(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Y.__version!==N.version){const ye=N.image;if(ye===null)ht("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)ht("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(Y,N,w);return}}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+w)}function Ae(N,w){const Y=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){Te(Y,N,w);return}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+w)}function he(N,w){const Y=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){Te(Y,N,w);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+w)}function ve(N,w){const Y=i.get(N);if(N.version>0&&Y.__version!==N.version){Oe(Y,N,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+w)}const Ie={[js]:n.REPEAT,[Oi]:n.CLAMP_TO_EDGE,[vl]:n.MIRRORED_REPEAT},at={[An]:n.NEAREST,[_d]:n.NEAREST_MIPMAP_NEAREST,[no]:n.NEAREST_MIPMAP_LINEAR,[hn]:n.LINEAR,[wa]:n.LINEAR_MIPMAP_NEAREST,[Ji]:n.LINEAR_MIPMAP_LINEAR},We={[yd]:n.NEVER,[Ff]:n.ALWAYS,[bd]:n.LESS,[Nf]:n.LEQUAL,[wd]:n.EQUAL,[Uf]:n.GEQUAL,[Ed]:n.GREATER,[Td]:n.NOTEQUAL};function lt(N,w){if(w.type===fi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===hn||w.magFilter===wa||w.magFilter===no||w.magFilter===Ji||w.minFilter===hn||w.minFilter===wa||w.minFilter===no||w.minFilter===Ji)&&ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,Ie[w.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Ie[w.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Ie[w.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,at[w.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,at[w.minFilter]),w.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,We[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===An||w.minFilter!==no&&w.minFilter!==Ji||w.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function it(N,w){let Y=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",U),F(w));const ye=w.source;let me=p.get(ye);me===void 0&&(me={},p.set(ye,me));const Le=Z(w);if(Le!==N.__cacheKey){me[Le]===void 0&&(me[Le]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),me[Le].usedTimes++;const re=me[N.__cacheKey];re!==void 0&&(me[N.__cacheKey].usedTimes--,re.usedTimes===0&&B(w)),N.__cacheKey=Le,N.__webglTexture=me[Le].texture}return Y}function de(N,w,Y){return Math.floor(Math.floor(N/Y)/w)}function Ce(N,w,Y,ye){const Le=N.updateRanges;if(Le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,Y,ye,w.data);else{Le.sort((G,ge)=>G.start-ge.start);let re=0;for(let G=1;G<Le.length;G++){const ge=Le[re],Q=Le[G],fe=ge.start+ge.count,_e=de(Q.start,w.width,4),Se=de(ge.start,w.width,4);Q.start<=fe+1&&_e===Se&&de(Q.start+Q.count-1,w.width,4)===_e?ge.count=Math.max(ge.count,Q.start+Q.count-ge.start):(++re,Le[re]=Q)}Le.length=re+1;const oe=t.getParameter(n.UNPACK_ROW_LENGTH),ce=t.getParameter(n.UNPACK_SKIP_PIXELS),Ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let G=0,ge=Le.length;G<ge;G++){const Q=Le[G],fe=Math.floor(Q.start/4),_e=Math.ceil(Q.count/4),Se=fe%w.width,Xe=Math.floor(fe/w.width),Qe=_e,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Xe),t.texSubImage2D(n.TEXTURE_2D,0,Se,Xe,Qe,ue,Y,ye,w.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,oe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ue)}}function Te(N,w,Y){let ye=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ye=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ye=n.TEXTURE_3D);const me=it(N,w),Le=w.source;t.bindTexture(ye,N.__webglTexture,n.TEXTURE0+Y);const re=i.get(Le);if(Le.version!==re.__version||me===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const ue=At.getPrimaries(At.workingColorSpace),ee=w.colorSpace===$i?null:At.getPrimaries(w.colorSpace),we=w.colorSpace===$i||ue===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let ce=v(w.image,!1,s.maxTextureSize);ce=ze(w,ce);const Ue=r.convert(w.format,w.colorSpace),G=r.convert(w.type);let ge=A(w.internalFormat,Ue,G,w.normalized,w.colorSpace,w.isVideoTexture);lt(ye,w);let Q;const fe=w.mipmaps,_e=w.isVideoTexture!==!0,Se=re.__version===void 0||me===!0,Xe=Le.dataReady,Qe=y(w,ce);if(w.isDepthTexture)ge=x(w.format===Qi,w.type),Se&&(_e?t.texStorage2D(n.TEXTURE_2D,1,ge,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,ge,ce.width,ce.height,0,Ue,G,null));else if(w.isDataTexture)if(fe.length>0){_e&&Se&&t.texStorage2D(n.TEXTURE_2D,Qe,ge,fe[0].width,fe[0].height);for(let ue=0,ee=fe.length;ue<ee;ue++)Q=fe[ue],_e?Xe&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Q.width,Q.height,Ue,G,Q.data):t.texImage2D(n.TEXTURE_2D,ue,ge,Q.width,Q.height,0,Ue,G,Q.data);w.generateMipmaps=!1}else _e?(Se&&t.texStorage2D(n.TEXTURE_2D,Qe,ge,ce.width,ce.height),Xe&&Ce(w,ce,Ue,G)):t.texImage2D(n.TEXTURE_2D,0,ge,ce.width,ce.height,0,Ue,G,ce.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){_e&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,ge,fe[0].width,fe[0].height,ce.depth);for(let ue=0,ee=fe.length;ue<ee;ue++)if(Q=fe[ue],w.format!==yi)if(Ue!==null)if(_e){if(Xe)if(w.layerUpdates.size>0){const we=Uu(Q.width,Q.height,w.format,w.type);for(const ae of w.layerUpdates){const Je=Q.data.subarray(ae*we/Q.data.BYTES_PER_ELEMENT,(ae+1)*we/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,ae,Q.width,Q.height,1,Ue,Je)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Q.width,Q.height,ce.depth,Ue,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,ge,Q.width,Q.height,ce.depth,0,Q.data,0,0);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?Xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Q.width,Q.height,ce.depth,Ue,G,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,ge,Q.width,Q.height,ce.depth,0,Ue,G,Q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{_e&&Se&&t.texStorage2D(n.TEXTURE_2D,Qe,ge,fe[0].width,fe[0].height);for(let ue=0,ee=fe.length;ue<ee;ue++)Q=fe[ue],w.format!==yi?Ue!==null?_e?Xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,Q.width,Q.height,Ue,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,ge,Q.width,Q.height,0,Q.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?Xe&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Q.width,Q.height,Ue,G,Q.data):t.texImage2D(n.TEXTURE_2D,ue,ge,Q.width,Q.height,0,Ue,G,Q.data)}else if(w.isDataArrayTexture)if(_e){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,ge,ce.width,ce.height,ce.depth),Xe)if(w.layerUpdates.size>0){const ue=Uu(ce.width,ce.height,w.format,w.type);for(const ee of w.layerUpdates){const we=ce.data.subarray(ee*ue/ce.data.BYTES_PER_ELEMENT,(ee+1)*ue/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,ce.width,ce.height,1,Ue,G,we)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ue,G,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ge,ce.width,ce.height,ce.depth,0,Ue,G,ce.data);else if(w.isData3DTexture)_e?(Se&&t.texStorage3D(n.TEXTURE_3D,Qe,ge,ce.width,ce.height,ce.depth),Xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ue,G,ce.data)):t.texImage3D(n.TEXTURE_3D,0,ge,ce.width,ce.height,ce.depth,0,Ue,G,ce.data);else if(w.isFramebufferTexture){if(Se)if(_e)t.texStorage2D(n.TEXTURE_2D,Qe,ge,ce.width,ce.height);else{let ue=ce.width,ee=ce.height;for(let we=0;we<Qe;we++)t.texImage2D(n.TEXTURE_2D,we,ge,ue,ee,0,Ue,G,null),ue>>=1,ee>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){const ue=n.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),ce.parentNode!==ue){ue.appendChild(ce),f.add(w),ue.onpaint=ee=>{const we=ee.changedElements;for(const ae of f)we.includes(ae.image)&&(ae.needsUpdate=!0)},ue.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ce);else{const we=n.RGBA,ae=n.RGBA,Je=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,we,ae,Je,ce)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(fe.length>0){if(_e&&Se){const ue=ke(fe[0]);t.texStorage2D(n.TEXTURE_2D,Qe,ge,ue.width,ue.height)}for(let ue=0,ee=fe.length;ue<ee;ue++)Q=fe[ue],_e?Xe&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Ue,G,Q):t.texImage2D(n.TEXTURE_2D,ue,ge,Ue,G,Q);w.generateMipmaps=!1}else if(_e){if(Se){const ue=ke(ce);t.texStorage2D(n.TEXTURE_2D,Qe,ge,ue.width,ue.height)}Xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ue,G,ce)}else t.texImage2D(n.TEXTURE_2D,0,ge,Ue,G,ce);b(w)&&w.mipmapsAutoUpdate===!0&&M(ye),re.__version=Le.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Oe(N,w,Y){if(w.image.length!==6)return;const ye=it(N,w),me=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+Y);const Le=i.get(me);if(me.version!==Le.__version||ye===!0){t.activeTexture(n.TEXTURE0+Y);const re=At.getPrimaries(At.workingColorSpace),oe=w.colorSpace===$i?null:At.getPrimaries(w.colorSpace),ce=w.colorSpace===$i||re===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);const Ue=w.isCompressedTexture||w.image[0].isCompressedTexture,G=w.image[0]&&w.image[0].isDataTexture,ge=[];for(let ae=0;ae<6;ae++)!Ue&&!G?ge[ae]=v(w.image[ae],!0,s.maxCubemapSize):ge[ae]=G?w.image[ae].image:w.image[ae],ge[ae]=ze(w,ge[ae]);const Q=ge[0],fe=r.convert(w.format,w.colorSpace),_e=r.convert(w.type);let Se=A(w.internalFormat,fe,_e,w.normalized,w.colorSpace);const Xe=w.isVideoTexture!==!0,Qe=Le.__version===void 0||ye===!0,ue=me.dataReady;let ee=y(w,Q);lt(n.TEXTURE_CUBE_MAP,w);let we;if(w.isDepthTexture){if(Se=x(w.format===Qi,w.type),Qe)if(Xe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Se,Q.width,Q.height);else for(let ae=0;ae<6;ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Se,Q.width,Q.height,0,fe,_e,null)}else if(Ue){Xe&&Qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ee,Se,Q.width,Q.height);for(let ae=0;ae<6;ae++){we=ge[ae].mipmaps;for(let Je=0;Je<we.length;Je++){const ft=we[Je];w.format!==yi?fe!==null?Xe?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Je,0,0,ft.width,ft.height,fe,ft.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Je,Se,ft.width,ft.height,0,ft.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Je,0,0,ft.width,ft.height,fe,_e,ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Je,Se,ft.width,ft.height,0,fe,_e,ft.data)}}}else{if(we=w.mipmaps,Xe&&Qe){we.length>0&&ee++;const ae=ke(ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ee,Se,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(G){Xe?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ge[ae].width,ge[ae].height,fe,_e,ge[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Se,ge[ae].width,ge[ae].height,0,fe,_e,ge[ae].data);for(let Je=0;Je<we.length;Je++){const St=we[Je].image[ae].image;Xe?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Je+1,0,0,St.width,St.height,fe,_e,St.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Je+1,Se,St.width,St.height,0,fe,_e,St.data)}}else{Xe?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,fe,_e,ge[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Se,fe,_e,ge[ae]);for(let Je=0;Je<we.length;Je++){const ft=we[Je];Xe?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Je+1,0,0,fe,_e,ft.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Je+1,Se,fe,_e,ft.image[ae])}}}b(w)&&w.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Le.__version=me.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Ne(N,w,Y,ye,me,Le){const re=r.convert(Y.format,Y.colorSpace),oe=r.convert(Y.type),ce=A(Y.internalFormat,re,oe,Y.normalized,Y.colorSpace),Ue=i.get(w),G=i.get(Y);if(G.__renderTarget=w,!Ue.__hasExternalTextures){const ge=Math.max(1,w.width>>Le),Q=Math.max(1,w.height>>Le);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,Le,ce,ge,Q,w.depth,0,re,oe,null):t.texImage2D(me,Le,ce,ge,Q,0,re,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),ie(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,me,G.__webglTexture,0,Ee(w)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ye,me,G.__webglTexture,Le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function je(N,w,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,N),w.depthBuffer){const ye=w.depthTexture,me=ye&&ye.isDepthTexture?ye.type:null,Le=x(w.stencilBuffer,me),re=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ie(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee(w),Le,w.width,w.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee(w),Le,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Le,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,N)}else{const ye=w.textures;for(let me=0;me<ye.length;me++){const Le=ye[me],re=r.convert(Le.format,Le.colorSpace),oe=r.convert(Le.type),ce=A(Le.internalFormat,re,oe,Le.normalized,Le.colorSpace);ie(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee(w),ce,w.width,w.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee(w),ce,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ce,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function He(N,w,Y){const ye=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const me=i.get(w.depthTexture);me.__renderTarget=w;const Le=ye?w.depthTexture.image[0]:w.depthTexture.image;(!me.__webglTexture||Le.width!==w.width||Le.height!==w.height)&&(Le.width=w.width,Le.height=w.height,w.depthTexture.needsUpdate=!0),ye?ve(w.depthTexture,0):be(w.depthTexture,0);const re=me.__webglTexture,oe=Ee(w),ce=ye?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,Ue=w.depthTexture.format===Qi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===is)ie(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ue,ce,re,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,Ue,ce,re,0);else if(w.depthTexture.format===Qi)ie(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ue,ce,re,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,Ue,ce,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function j(N){const w=i.get(N),Y=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){const ye=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ye){const me=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ye.removeEventListener("dispose",me)};ye.addEventListener("dispose",me),w.__depthDisposeCallback=me}w.__boundDepthTexture=ye}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let ye=0;ye<6;ye++)He(w.__webglFramebuffer[ye],N,ye);else N.texture.mipmaps.length>0?He(w.__webglFramebuffer[0],N,0):He(w.__webglFramebuffer,N,0);else if(Y){w.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ye]),w.__webglDepthbuffer[ye]===void 0)w.__webglDepthbuffer[ye]=n.createRenderbuffer(),je(w.__webglDepthbuffer[ye],N,!1);else{const me=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=w.__webglDepthbuffer[ye];n.bindRenderbuffer(n.RENDERBUFFER,Le),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Le)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),je(w.__webglDepthbuffer,N,!1);else{const me=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Le),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function X(N,w,Y){const ye=i.get(N);w!==void 0&&Ne(ye.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&j(N)}function te(N){const w=N.texture,Y=i.get(N),ye=i.get(w);N.addEventListener("dispose",P),F(N);const me=N.textures,Le=N.isWebGLCubeRenderTarget===!0,re=me.length>1;if(re||(ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture()),ye.__version=w.version,o.memory.textures++),Le){Y.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(w.mipmaps.length>0){Y.__webglFramebuffer[oe]=[];for(let ce=0;ce<w.mipmaps.length;ce++)Y.__webglFramebuffer[oe][ce]=n.createFramebuffer()}else Y.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let oe=0;oe<w.mipmaps.length;oe++)Y.__webglFramebuffer[oe]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(re)for(let oe=0,ce=me.length;oe<ce;oe++){const Ue=i.get(me[oe]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&ie(N)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let oe=0;oe<me.length;oe++){const ce=me[oe];Y.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[oe]);const Ue=r.convert(ce.format,ce.colorSpace),G=r.convert(ce.type),ge=A(ce.internalFormat,Ue,G,ce.normalized,ce.colorSpace,N.isXRRenderTarget===!0),Q=Ee(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,ge,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,Y.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),je(Y.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Le){t.bindTexture(n.TEXTURE_CUBE_MAP,ye.__webglTexture),lt(n.TEXTURE_CUBE_MAP,w);for(let oe=0;oe<6;oe++)if(w.mipmaps.length>0)for(let ce=0;ce<w.mipmaps.length;ce++)Ne(Y.__webglFramebuffer[oe][ce],N,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ce);else Ne(Y.__webglFramebuffer[oe],N,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);b(w)?M(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(re){for(let oe=0,ce=me.length;oe<ce;oe++){const Ue=me[oe],G=i.get(Ue);let ge=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ge=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,G.__webglTexture),lt(ge,Ue),Ne(Y.__webglFramebuffer,N,Ue,n.COLOR_ATTACHMENT0+oe,ge,0),b(Ue)&&M(ge)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(oe=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,ye.__webglTexture),lt(oe,w),w.mipmaps.length>0)for(let ce=0;ce<w.mipmaps.length;ce++)Ne(Y.__webglFramebuffer[ce],N,w,n.COLOR_ATTACHMENT0,oe,ce);else Ne(Y.__webglFramebuffer,N,w,n.COLOR_ATTACHMENT0,oe,0);b(w)?M(oe):w.mipmaps.length>0&&n.texParameteri(oe,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&j(N)}function D(N){const w=N.textures;for(let Y=0,ye=w.length;Y<ye;Y++){const me=w[Y];if(b(me)&&me.mipmapsAutoUpdate===!0){const Le=T(N),re=i.get(me).__webglTexture;t.bindTexture(Le,re),M(Le),t.unbindTexture()}}}const pe=[];function le(N){if(N.samples>0){if(ie(N)===!1){const w=N.textures,Y=N.width,ye=N.height;let me=n.COLOR_BUFFER_BIT;const Le=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=i.get(N),oe=w.length>1;if(oe)for(let Ue=0;Ue<w.length;Ue++)t.bindFramebuffer(n.FRAMEBUFFER,re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let Ue=0;Ue<w.length;Ue++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,re.__webglColorRenderbuffer[Ue]);const G=i.get(w[Ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,G,0)}n.blitFramebuffer(0,0,Y,ye,0,0,Y,ye,me,n.NEAREST),l===!0&&(pe.length=0,pe.push(n.COLOR_ATTACHMENT0+Ue),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&pe.push(Le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let Ue=0;Ue<w.length;Ue++){t.bindFramebuffer(n.FRAMEBUFFER,re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,re.__webglColorRenderbuffer[Ue]);const G=i.get(w[Ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,G,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){const w=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Ee(N){return Math.min(s.maxSamples,N.samples)}function ie(N){const w=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ve(N){const w=o.render.frame;u.get(N)!==w&&(u.set(N,w),N.update())}function ze(N,w){const Y=N.colorSpace,ye=N.format,me=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Y!==Qo&&Y!==$i&&(At.getTransfer(Y)===Gt?(ye!==yi||me!==Yn)&&ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",Y)),w}function ke(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=xe,this.resetTextureUnits=V,this.getTextureUnits=K,this.setTextureUnits=se,this.setTexture2D=be,this.setTexture2DArray=Ae,this.setTexture3D=he,this.setTextureCube=ve,this.rebindTextures=X,this.setupRenderTarget=te,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=ie,this.dispose=L}function I_(n,e){function t(i,s=$i){let r;const o=At.getTransfer(s);if(i===Yn)return n.UNSIGNED_BYTE;if(i===mc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Lf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rf)return n.BYTE;if(i===Cf)return n.SHORT;if(i===Or)return n.UNSIGNED_SHORT;if(i===pc)return n.INT;if(i===Ei)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===Hn)return n.HALF_FLOAT;if(i===Df)return n.ALPHA;if(i===If)return n.RGB;if(i===yi)return n.RGBA;if(i===is)return n.DEPTH_COMPONENT;if(i===Qi)return n.DEPTH_STENCIL;if(i===xc)return n.RED;if(i===_c)return n.RED_INTEGER;if(i===bs)return n.RG;if(i===vc)return n.RG_INTEGER;if(i===Mc)return n.RGBA_INTEGER;if(i===Go||i===Ho||i===Vo||i===Wo)if(o===Gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ml||i===Sl||i===yl||i===bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wl||i===El||i===Tl||i===Al||i===Rl||i===$o||i===Cl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wl||i===El)return o===Gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Tl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Al)return r.COMPRESSED_R11_EAC;if(i===Rl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$o)return r.COMPRESSED_RG11_EAC;if(i===Cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pl||i===Ll||i===Dl||i===Il||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===zl||i===kl||i===Gl||i===Hl||i===Vl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ll)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Il)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ul)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ol)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vl)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wl||i===Xl||i===ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Wl)return o===Gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yl||i===Kl||i===Jo||i===Zl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===er?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const N_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U_=`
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

}`;class F_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Jf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new yn({vertexShader:N_,fragmentShader:U_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ne(new dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class O_ extends Ts{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,g=null;const S=typeof XRWebGLBinding<"u",m=new F_,d={},v=t.getContextAttributes();let b=null,M=null;const T=[],A=[],x=new Re;let y=null,F=null;const C=new jn;C.viewport=new cn;const U=new jn;U.viewport=new cn;const P=[C,U],O=new Yp;let I=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let be=T[Z];return be===void 0&&(be=new Ia,T[Z]=be),be.getTargetRaySpace()},this.getControllerGrip=function(Z){let be=T[Z];return be===void 0&&(be=new Ia,T[Z]=be),be.getGripSpace()},this.getHand=function(Z){let be=T[Z];return be===void 0&&(be=new Ia,T[Z]=be),be.getHandSpace()};function R(Z){const be=A.indexOf(Z.inputSource);if(be===-1)return;const Ae=T[be];Ae!==void 0&&(Ae.update(Z.inputSource,Z.frame,c||o),Ae.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",W);for(let Z=0;Z<T.length;Z++){const be=A[Z];be!==null&&(A[Z]=null,T[Z].disconnect(be))}I=null,L=null,m.reset();for(const Z in d)delete d[Z];if(e.setRenderTarget(b),p=null,h=null,f=null,s=null,M=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),F!==null){const Z=F.camera;Z.fov=F.fov,Z.zoom=F.zoom,Z.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",B),s.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,he=null,ve=null;v.depth&&(ve=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=v.stencil?Qi:is,he=v.stencil?er:Ei);const Ie={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Ie),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Vn(h.textureWidth,h.textureHeight,{format:yi,type:Yn,depthTexture:new tr(h.textureWidth,h.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Vn(p.framebufferWidth,p.framebufferHeight,{format:yi,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),xe.setContext(s),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(Z){for(let be=0;be<Z.removed.length;be++){const Ae=Z.removed[be],he=A.indexOf(Ae);he>=0&&(A[he]=null,T[he].disconnect(Ae))}for(let be=0;be<Z.added.length;be++){const Ae=Z.added[be];let he=A.indexOf(Ae);if(he===-1){for(let Ie=0;Ie<T.length;Ie++)if(Ie>=A.length){A.push(Ae),he=Ie;break}else if(A[Ie]===null){A[Ie]=Ae,he=Ie;break}if(he===-1)break}const ve=T[he];ve&&ve.connect(Ae)}}function k(Z,be){be===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(be.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let be=Z.near,Ae=Z.far;m.texture!==null&&(m.depthNear>0&&(be=m.depthNear),m.depthFar>0&&(Ae=m.depthFar)),O.near=U.near=C.near=be,O.far=U.far=C.far=Ae,(I!==O.near||L!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),I=O.near,L=O.far),O.layers.mask=Z.layers.mask|6,C.layers.mask=O.layers.mask&-5,U.layers.mask=O.layers.mask&-3;const he=Z.parent,ve=O.cameras;k(O,he);for(let Ie=0;Ie<ve.length;Ie++)k(ve[Ie],he);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),F===null&&Z.isPerspectiveCamera&&(F={camera:Z,fov:Z.fov,zoom:Z.zoom}),V(Z,O,he)};function V(Z,be,Ae){Ae===null?Z.matrix.copy(be.matrixWorld):(Z.matrix.copy(Ae.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(be.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(be.projectionMatrix),Z.projectionMatrixInverse.copy(be.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Jl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Z){return d[Z]};let K=null;function se(Z,be){if(u=be.getViewerPose(c||o),g=be,u!==null){const Ae=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let he=!1;Ae.length!==O.cameras.length&&(O.cameras.length=0,he=!0);for(let We=0;We<Ae.length;We++){const lt=Ae[We];let it=null;if(p!==null)it=p.getViewport(lt);else{const Ce=f.getViewSubImage(h,lt);it=Ce.viewport,We===0&&(e.setRenderTargetTextures(M,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(M))}let de=P[We];de===void 0&&(de=new jn,de.layers.enable(We),de.viewport=new cn,P[We]=de),de.matrix.fromArray(lt.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(lt.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(it.x,it.y,it.width,it.height),We===0&&(O.matrix.copy(de.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),he===!0&&O.cameras.push(de)}const ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=i.getBinding();const We=f.getDepthInformation(Ae[0]);We&&We.isValid&&We.texture&&m.init(We,s.renderState)}if(ve&&ve.includes("camera-access")&&S){e.state.unbindTexture(),f=i.getBinding();for(let We=0;We<Ae.length;We++){const lt=Ae[We].camera;if(lt){let it=d[lt];it||(it=new Jf,d[lt]=it);const de=f.getCameraImage(lt);it.sourceTexture=de}}}}for(let Ae=0;Ae<T.length;Ae++){const he=A[Ae],ve=T[Ae];he!==null&&ve!==void 0&&ve.update(he,be,c||o)}K&&K(Z,be),be.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:be}),g=null}const xe=new fh;xe.setAnimationLoop(se),this.setAnimationLoop=function(Z){K=Z},this.dispose=function(){}}}const B_=new Pt,Sh=new _t;Sh.set(-1,0,0,0,1,0,0,0,1);function z_(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,ah(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,v,b,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),S(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,v,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===zn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===zn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const v=e.get(d),b=v.envMap,M=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(B_.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Sh),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=b*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===zn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function S(m,d){const v=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function k_(n,e,t,i){let s={},r={};function o(v,b){const M=b.program;i.uniformBlockBinding(v,M,s[v.id])}function a(v,b){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));const T=b.program;i.updateUBOMapping(v,T);const A=e.render.frame;r[v.id]!==A&&(c(v),r[v.id]=A)}function l(v){const b=n.createBuffer(),M=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(v){const b=s[v.id],M=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let A=0,x=M.length;A<x;A++){const y=M[A];if(Array.isArray(y))for(let F=0,C=y.length;F<C;F++)u(y[F],A,F,T);else u(y,A,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,b,M,T){if(h(v,b,M,T)===!0){const A=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let F=0;F<x.length;F++){const C=x[F],U=S(C,!0);f(C,v.__data,y),y+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,v.__data)}}function f(v,b,M){typeof v=="number"||typeof v=="boolean"?b[M]=v:v.isMatrix3?(b[M]=v.elements[0],b[M+1]=v.elements[1],b[M+2]=v.elements[2],b[M+3]=0,b[M+4]=v.elements[3],b[M+5]=v.elements[4],b[M+6]=v.elements[5],b[M+7]=0,b[M+8]=v.elements[6],b[M+9]=v.elements[7],b[M+10]=v.elements[8],b[M+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-M),M):v.toArray(b,M)}function h(v,b,M,T){const A=v.value,x=b+"_"+M;if(Array.isArray(A)){T[x]===void 0&&(T[x]=[]);const y=T[x];let F=!1;for(let C=0;C<A.length;C++)p(A[C],y,C)===!0&&(F=!0);return F}return p(A,T,x)}function p(v,b,M){if(b[M]===void 0)return typeof v=="number"||typeof v=="boolean"?b[M]=v:ArrayBuffer.isView(v)?b[M]=v.slice():b[M]=v.clone(),!0;{const T=b[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return b[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function g(v){const b=v.uniforms;let M=0;const T=16;for(let x=0,y=b.length;x<y;x++){const F=Array.isArray(b[x])?b[x]:[b[x]];for(let C=0,U=F.length;C<U;C++){const P=F[C],O=Array.isArray(P.value)?P.value:[P.value],I=Array.isArray(b[x])||Array.isArray(P.value);let L=M;for(let B=0,W=O.length;B<W;B++){const k=O[B],V=S(k,I),K=M%T,se=K%V.boundary,xe=K+se;M+=se,xe!==0&&T-xe<V.storage&&(M+=T-xe),B===0&&(L=M),M+=V.storage}const R=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new R((M-L)/Float32Array.BYTES_PER_ELEMENT),P.__offset=L}}const A=M%T;return A>0&&(M+=T-A),v.__size=M,v.__cache={},this}function S(v,b){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):ht("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){const b=v.target;b.removeEventListener("dispose",m),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(const v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:d}}const G_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let _i=null;function H_(){return _i===null&&(_i=new Kf(G_,16,16,bs,Hn),_i.name="DFG_LUT",_i.minFilter=hn,_i.magFilter=hn,_i.wrapS=Oi,_i.wrapT=Oi,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}class V_{constructor(e={}){const{canvas:t=Rd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Yn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const S=p,m=new Set([Mc,vc,_c]),d=new Set([Yn,Ei,Or,er,mc,gc]),v=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let T=null,A=null;const x=[],y=[];let F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let U=!1,P=null,O=null,I=null,L=null;this._outputColorSpace=an;let R=0,B=0,W=null,k=-1,V=null;const K=new cn,se=new cn;let xe=null;const Z=new Ye(0);let be=0,Ae=t.width,he=t.height,ve=1,Ie=null,at=null;const We=new cn(0,0,Ae,he),lt=new cn(0,0,Ae,he);let it=!1;const de=new zr,Ce=new wc;let Te=!1,Oe=!1;const Ne=new Pt,je=new z,He=new cn,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let X=!1;function te(){return W===null?ve:1}let D=i;function pe(E,H){return t.getContext(E,H)}let le,Ee,ie,Ve,ze,ke,N,w,Y,ye,me,Le,re,oe,ce,Ue,G,ge,Q,fe,_e,Se,Xe;try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ac}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",ae,!1),D===null){const H="webgl2";if(D=pe(H,E),D===null)throw pe(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(E){throw t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Dt("WebGLRenderer: "+E.message),E}function Qe(){le=new qg(D),le.init(),_e=new I_(D,le),Ee=new Ug(D,le,e,_e),ie=new L_(D,le),Ee.reversedDepthBuffer&&h&&ie.buffers.depth.setReversed(!0),O=D.createFramebuffer(),I=D.createFramebuffer(),L=D.createFramebuffer(),Ve=new Zg(D),ze=new x_,ke=new D_(D,le,ie,ze,Ee,_e,Ve),N=new Xg(C),w=new Jp(D),Se=new Ig(D,w),Y=new Yg(D,w,Ve,Se),ye=new Jg(D,Y,w,Se,Ve),ge=new $g(D,Ee,ke),ce=new Fg(ze),me=new g_(C,N,le,Ee,Se,ce),Le=new z_(C,ze),re=new v_,oe=new E_(le),G=new Dg(C,N,ie,ye,g,l),Ue=new P_(C,ye,Ee),Xe=new k_(D,Ve,Ee,ie),Q=new Ng(D,le,Ve),fe=new Kg(D,le,Ve),Ve.programs=me.programs,C.capabilities=Ee,C.extensions=le,C.properties=ze,C.renderLists=re,C.shadowMap=Ue,C.state=ie,C.info=Ve}S!==Yn&&(F=new jg(S,t.width,t.height,a,s,r));const ue=new O_(C,D);this.xr=ue,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const E=le.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=le.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(E){E!==void 0&&(ve=E,this.setSize(Ae,he,!1))},this.getSize=function(E){return E.set(Ae,he)},this.setSize=function(E,H,q=!0){if(ue.isPresenting){ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=E,he=H,t.width=Math.floor(E*ve),t.height=Math.floor(H*ve),q===!0&&(t.style.width=E+"px",t.style.height=H+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(Ae*ve,he*ve).floor()},this.setDrawingBufferSize=function(E,H,q){Ae=E,he=H,ve=q,t.width=Math.floor(E*q),t.height=Math.floor(H*q),this.setViewport(0,0,E,H)},this.setEffects=function(E){if(S===Yn){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let H=0;H<E.length;H++)if(E[H].isOutputPass===!0){ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(K)},this.getViewport=function(E){return E.copy(We)},this.setViewport=function(E,H,q,$){E.isVector4?We.set(E.x,E.y,E.z,E.w):We.set(E,H,q,$),ie.viewport(K.copy(We).multiplyScalar(te()).round())},this.getScissor=function(E){return E.copy(lt)},this.setScissor=function(E,H,q,$){E.isVector4?lt.set(E.x,E.y,E.z,E.w):lt.set(E,H,q,$),ie.scissor(se.copy(lt).multiplyScalar(te()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(E){ie.setScissorTest(it=E)},this.setOpaqueSort=function(E){Ie=E},this.setTransparentSort=function(E){at=E},this.getClearColor=function(E){return E.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(E=!0,H=!0,q=!0){let $=0;if(E){let J=!1;if(W!==null){const Pe=W.texture.format;J=m.has(Pe)}if(J){const Pe=W.texture.type,Ze=d.has(Pe),De=G.getClearColor(),Fe=G.getClearAlpha(),et=De.r,dt=De.g,bt=De.b;Ze?(v[0]=et,v[1]=dt,v[2]=bt,v[3]=Fe,D.clearBufferuiv(D.COLOR,0,v)):(b[0]=et,b[1]=dt,b[2]=bt,b[3]=Fe,D.clearBufferiv(D.COLOR,0,b))}else $|=D.COLOR_BUFFER_BIT}H&&($|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&($|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&D.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),P=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),G.dispose(),re.dispose(),oe.dispose(),ke.dispose(),ze.dispose(),N.dispose(),ye.dispose(),Y.dispose(),Se.dispose(),Xe.dispose(),me.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",bn),ue.removeEventListener("sessionend",Qt),Nt.stop()};function ee(E){E.preventDefault(),ta("WebGLRenderer: Context Lost."),U=!0}function we(){ta("WebGLRenderer: Context Restored."),U=!1;const E=Ve.autoReset,H=Ue.enabled,q=Ue.autoUpdate,$=Ue.needsUpdate,J=Ue.type;Qe(),Ve.autoReset=E,Ue.enabled=H,Ue.autoUpdate=q,Ue.needsUpdate=$,Ue.type=J}function ae(E){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Je(E){const H=E.target;H.removeEventListener("dispose",Je),ft(H)}function ft(E){St(E),ze.remove(E)}function St(E){const H=ze.get(E).programs;H!==void 0&&(H.forEach(function(q){me.releaseProgram(q)}),E.isShaderMaterial&&me.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,q,$,J,Pe){H===null&&(H=j);const Ze=J.isMesh&&J.matrixWorld.determinantAffine()<0,De=st(E,H,q,$,J);ie.setMaterial($,Ze);let Fe=q.index,et=1;if($.wireframe===!0){if(Fe=Y.getWireframeAttribute(q),Fe===void 0)return;et=2}const dt=q.drawRange,bt=q.attributes.position;let tt=dt.start*et,wt=(dt.start+dt.count)*et;Pe!==null&&(tt=Math.max(tt,Pe.start*et),wt=Math.min(wt,(Pe.start+Pe.count)*et)),Fe!==null?(tt=Math.max(tt,0),wt=Math.min(wt,Fe.count)):bt!=null&&(tt=Math.max(tt,0),wt=Math.min(wt,bt.count));const on=wt-tt;if(on<0||on===1/0)return;Se.setup(J,$,De,q,Fe);let qt,Vt=Q;if(Fe!==null&&(qt=w.get(Fe),Vt=fe,Vt.setIndex(qt)),J.isMesh)$.wireframe===!0?(ie.setLineWidth($.wireframeLinewidth*te()),Vt.setMode(D.LINES)):Vt.setMode(D.TRIANGLES);else if(J.isLine){let mn=$.linewidth;mn===void 0&&(mn=1),ie.setLineWidth(mn*te()),J.isLineSegments?Vt.setMode(D.LINES):J.isLineLoop?Vt.setMode(D.LINE_LOOP):Vt.setMode(D.LINE_STRIP)}else J.isPoints?Vt.setMode(D.POINTS):J.isSprite&&Vt.setMode(D.TRIANGLES);if(J.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Vt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const mn=J._multiDrawStarts,nt=J._multiDrawCounts,Un=J._multiDrawCount,Bt=Fe?w.get(Fe).bytesPerElement:1,as=ze.get($).currentProgram.getUniforms();for(let Cn=0;Cn<Un;Cn++)as.setValue(D,"_gl_DrawID",Cn),Vt.render(mn[Cn]/Bt,nt[Cn])}else if(J.isInstancedMesh)Vt.renderInstances(tt,on,J.count);else if(q.isInstancedBufferGeometry){const mn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,nt=Math.min(q.instanceCount,mn);Vt.renderInstances(tt,on,nt)}else Vt.render(tt,on)};function Ft(E,H,q,$){P!==null&&E.isNodeMaterial&&P.setObject($,E),Te===!0&&ce.setState(E,q,!1),E.transparent===!0&&E.side===Zt&&E.forceSinglePass===!1?(E.side=zn,E.needsUpdate=!0,wn(E,H,$),E.side=ys,E.needsUpdate=!0,wn(E,H,$),E.side=Zt):wn(E,H,$)}this.compile=function(E,H,q=null){q===null&&(q=E),P!==null&&P.renderStart(E,H,q),A=oe.get(q),A.init(H),y.push(A),q.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(A.pushLight(J),J.castShadow&&A.pushShadow(J))}),E!==q&&E.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(A.pushLight(J),J.castShadow&&A.pushShadow(J))}),A.setupLights(),P!==null&&P.updateLights(A.state.lightsArray),Oe=this.localClippingEnabled,Te=ce.init(this.clippingPlanes,Oe),Te===!0&&ce.setGlobalState(this.clippingPlanes,H),P!==null&&Ue.render(A.state.shadowsArray,q,H);const $=new Set;return E.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Pe=J.material;if(Pe)if(Array.isArray(Pe))for(let Ze=0;Ze<Pe.length;Ze++){const De=Pe[Ze];Ft(De,q,H,J),$.add(De)}else Ft(Pe,q,H,J),$.add(Pe)}),A=y.pop(),P!==null&&P.renderEnd(),$},this.compileAsync=function(E,H,q=null){const $=this.compile(E,H,q);return new Promise(J=>{function Pe(){if($.forEach(function(Ze){const Fe=ze.get(Ze).currentProgram;(Fe===void 0||Fe.isReady())&&$.delete(Ze)}),$.size===0){J(E);return}setTimeout(Pe,10)}le.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let zt=null;function nn(E){zt&&zt(E)}function bn(){Nt.stop()}function Qt(){Nt.start()}const Nt=new fh;Nt.setAnimationLoop(nn),typeof self<"u"&&Nt.setContext(self),this.setAnimationLoop=function(E){zt=E,ue.setAnimationLoop(E),E===null?Nt.stop():Nt.start()},ue.addEventListener("sessionstart",bn),ue.addEventListener("sessionend",Qt),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;P!==null&&P.renderStart(E,H);const q=ue.enabled===!0&&ue.isPresenting===!0,$=F!==null&&(W===null||q)&&F.begin(C,W);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(H),H=ue.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,H,W),A=oe.get(E,y.length),A.init(H),A.state.textureUnits=ke.getTextureUnits(),y.push(A),Ne.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Ce.setFromArrayCamera(H):de.setFromProjectionMatrix(Ne,hi,H.reversedDepth),Oe=this.localClippingEnabled,Te=ce.init(this.clippingPlanes,Oe),T=re.get(E,x.length),T.init(),x.push(T),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){const Ze=C.xr.getDepthSensingMesh();Ze!==null&&Ot(Ze,H,-1/0,C.sortObjects)}Ot(E,H,0,C.sortObjects),T.finish(),P!==null&&P.updateLights(A.state.lightsArray),C.sortObjects===!0&&T.sort(Ie,at),X=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,X&&G.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),Te===!0&&ce.beginShadows();const J=A.state.shadowsArray;if(Ue.render(J,E,H),Te===!0&&ce.endShadows(),($&&F.hasRenderPass())===!1){const Ze=T.opaque,De=T.transmissive;if(A.setupLights(),H.isArrayCamera){const Fe=H.cameras;if(De.length>0)for(let et=0,dt=Fe.length;et<dt;et++){const bt=Fe[et];vt(Ze,De,E,bt)}X&&G.render(E);for(let et=0,dt=Fe.length;et<dt;et++){const bt=Fe[et];Rt(T,E,bt,bt.viewport)}}else De.length>0&&vt(Ze,De,E,H),X&&G.render(E),Rt(T,E,H)}W!==null&&B===0&&(ke.updateMultisampleRenderTarget(W),ke.updateRenderTargetMipmap(W)),$&&F.end(C),E.isScene===!0&&E.onAfterRender(C,E,H),Se.resetDefaultState(),k=-1,V=null,y.pop(),y.length>0?(A=y[y.length-1],ke.setTextureUnits(A.state.textureUnits),Te===!0&&ce.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,P!==null&&P.renderEnd()};function Ot(E,H,q,$){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){const Ze=H.isArrayCamera?Ce:de;if(!E.frustumCulled||E.intersectsFrustum(Ze)){$&&He.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ne);const De=ye.update(E),Fe=E.material;Fe.visible&&T.push(E,De,Fe,q,He.z,null,H)}}else if(E.isMesh||E.isLine||E.isPoints){const Ze=H.isArrayCamera?Ce:de;if(!E.frustumCulled||E.intersectsFrustum(Ze)){const De=ye.update(E),Fe=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),He.copy(E.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),He.copy(De.boundingSphere.center)),He.applyMatrix4(E.matrixWorld).applyMatrix4(Ne)),Array.isArray(Fe)){const et=De.groups;for(let dt=0,bt=et.length;dt<bt;dt++){const tt=et[dt],wt=Fe[tt.materialIndex];wt&&wt.visible&&T.push(E,De,wt,q,He.z,tt,H)}}else Fe.visible&&T.push(E,De,Fe,q,He.z,null,H)}}}const Pe=E.children;for(let Ze=0,De=Pe.length;Ze<De;Ze++)Ot(Pe[Ze],H,q,$)}function Rt(E,H,q,$){const{opaque:J,transmissive:Pe,transparent:Ze}=E;A.setupLightsView(q),Te===!0&&ce.setGlobalState(C.clippingPlanes,q),$&&ie.viewport(K.copy($)),J.length>0&&Ht(J,H,q),Pe.length>0&&Ht(Pe,H,q),Ze.length>0&&Ht(Ze,H,q),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function vt(E,H,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[$.id]===void 0){const tt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[$.id]=new Vn(1,1,{generateMipmaps:!0,type:tt?Hn:Yn,minFilter:Ji,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}const Pe=A.state.transmissionRenderTarget[$.id],Ze=$.viewport||K;Pe.setSize(Ze.z*C.transmissionResolutionScale,Ze.w*C.transmissionResolutionScale);const De=C.getRenderTarget(),Fe=C.getActiveCubeFace(),et=C.getActiveMipmapLevel();C.setRenderTarget(Pe),C.getClearColor(Z),be=C.getClearAlpha(),be<1&&C.setClearColor(16777215,.5),C.clear(),X&&G.render(q);const dt=C.toneMapping;C.toneMapping=Bi;const bt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),A.setupLightsView($),Te===!0&&ce.setGlobalState(C.clippingPlanes,$),Ht(E,q,$),ke.updateMultisampleRenderTarget(Pe),ke.updateRenderTargetMipmap(Pe),le.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let wt=0,on=H.length;wt<on;wt++){const qt=H[wt],{object:Vt,geometry:mn,material:nt,group:Un}=qt;if(nt.side===Zt&&Vt.layers.test($.layers)){const Bt=nt.side;nt.side=zn,nt.needsUpdate=!0,pn(Vt,q,$,mn,nt,Un),nt.side=Bt,nt.needsUpdate=!0,tt=!0}}tt===!0&&(ke.updateMultisampleRenderTarget(Pe),ke.updateRenderTargetMipmap(Pe))}C.setRenderTarget(De,Fe,et),C.setClearColor(Z,be),bt!==void 0&&($.viewport=bt),C.toneMapping=dt}function Ht(E,H,q){const $=H.isScene===!0?H.overrideMaterial:null;for(let J=0,Pe=E.length;J<Pe;J++){const Ze=E[J],{object:De,geometry:Fe,group:et}=Ze;let dt=Ze.material;dt.allowOverride===!0&&$!==null&&(dt=$),De.layers.test(q.layers)&&pn(De,H,q,Fe,dt,et)}}function pn(E,H,q,$,J,Pe){P!==null&&J.isNodeMaterial&&P.setObject(E,J),E.onBeforeRender(C,H,q,$,J,Pe),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),J.onBeforeRender(C,H,q,$,E,Pe),J.transparent===!0&&J.side===Zt&&J.forceSinglePass===!1?(J.side=zn,J.needsUpdate=!0,C.renderBufferDirect(q,H,$,J,E,Pe),J.side=ys,J.needsUpdate=!0,C.renderBufferDirect(q,H,$,J,E,Pe),J.side=Zt):C.renderBufferDirect(q,H,$,J,E,Pe),E.onAfterRender(C,H,q,$,J,Pe)}function Nn(E){let H=0;for(const q of E)q.texture!==null&&H++;return H}function wn(E,H,q){H.isScene!==!0&&(H=j);const $=ze.get(E),J=A.state.lights,Pe=A.state.shadowsArray,Ze=J.state.version,De=me.getParameters(E,J.state,Pe,H,q,A.state.lightProbeGridArray),Fe=me.getProgramCacheKey(De);let et=$.programs;$.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?H.environment:null,$.fog=H.fog;const dt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;$.envMap=N.get(E.envMap||$.environment,dt),$.envMapRotation=$.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,et===void 0&&(E.addEventListener("dispose",Je),et=new Map,$.programs=et,$.programVariants=new Map);let bt=et.get(Fe);if(bt!==void 0){if($.currentProgram===bt&&$.lightsStateVersion===Ze)return Be(E,De),bt}else De.uniforms=me.getUniforms(E),P!==null&&E.isNodeMaterial&&P.build(E,q,De),E.onBeforeCompile(De,C),bt=me.acquireProgram(De,Fe),et.set(Fe,bt),$.uniforms=De.uniforms;const tt=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(tt.clippingPlanes=ce.uniform),Be(E,De),$.needsLights=xt(E),$.lightsStateVersion=Ze,$.needsLights&&(tt.ambientLightColor.value=J.state.ambient,tt.lightProbe.value=J.state.probe,tt.sunLights.value=J.state.sun,tt.sunLightShadows.value=J.state.sunShadow,tt.directionalLights.value=J.state.directional,tt.directionalLightShadows.value=J.state.directionalShadow,tt.spotLights.value=J.state.spot,tt.spotLightShadows.value=J.state.spotShadow,tt.rectAreaLights.value=J.state.rectArea,tt.ltc_1.value=J.state.rectAreaLTC1,tt.ltc_2.value=J.state.rectAreaLTC2,tt.pointLights.value=J.state.point,tt.pointLightShadows.value=J.state.pointShadow,tt.hemisphereLights.value=J.state.hemi,tt.sunShadowMatrix.value=J.state.sunShadowMatrix,tt.sunShadowCascade.value=J.state.sunShadowCascade,tt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,tt.spotLightMatrix.value=J.state.spotLightMatrix,tt.spotLightMap.value=J.state.spotLightMap,tt.pointShadowMatrix.value=J.state.pointShadowMatrix),$.numLightProbeGrids=Nn(A.state.lightProbeGridArray),$.currentProgram=bt,$.uniformsList=null,bt}function Yt(E,H,q,$,J){const Pe=ze.get(E),Ze=Pe.currentProgram.id+","+$+","+J;let De=Pe.programVariants.get(Ze);return De===void 0?(De=wn(E,H,q),Pe.programVariants.set(Ze,De)):(Pe.currentProgram=De,Pe.uniformsList=null,Pe.outputColorSpace=$,Pe.toneMapping=J),De}function kt(E){if(E.uniformsList===null){const H=E.currentProgram.getUniforms();E.uniformsList=qo.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function Be(E,H){const q=ze.get(E);q.outputColorSpace=H.outputColorSpace,q.batching=H.batching,q.batchingColor=H.batchingColor,q.instancing=H.instancing,q.instancingColor=H.instancingColor,q.instancingMorph=H.instancingMorph,q.skinning=H.skinning,q.morphTargets=H.morphTargets,q.morphNormals=H.morphNormals,q.morphColors=H.morphColors,q.morphTargetsCount=H.morphTargetsCount,q.numClippingPlanes=H.numClippingPlanes,q.numIntersection=H.numClipIntersection,q.vertexAlphas=H.vertexAlphas,q.vertexTangents=H.vertexTangents,q.toneMapping=H.toneMapping}function st(E,H,q,$,J){H.isScene!==!0&&(H=j),ke.resetTextureUnits();const Pe=H.fog,Ze=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?H.environment:null,De=W===null?C.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:At.workingColorSpace,Fe=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,et=N.get($.envMap||Ze,Fe),dt=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,bt=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),tt=!!q.morphAttributes.position,wt=!!q.morphAttributes.normal,on=!!q.morphAttributes.color;let qt=Bi;$.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(qt=C.toneMapping);const Vt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,mn=Vt!==void 0?Vt.length:0,nt=ze.get($),Un=A.state.lights;if(Te===!0&&(Oe===!0||E!==V)){const sn=E===V&&$.id===k;ce.setState($,E,sn)}let Bt=!1,as=!1;$.version===nt.__version?nt.needsLights&&nt.lightsStateVersion!==Un.state.version||J.isBatchedMesh&&nt.batching===!1||!J.isBatchedMesh&&nt.batching===!0||J.isBatchedMesh&&nt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&nt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&nt.instancing===!1||!J.isInstancedMesh&&nt.instancing===!0||J.isSkinnedMesh&&nt.skinning===!1||!J.isSkinnedMesh&&nt.skinning===!0||J.isInstancedMesh&&nt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&nt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&nt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&nt.instancingMorph===!1&&J.morphTexture!==null||nt.envMap!==et||$.fog===!0&&nt.fog!==Pe||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==ce.numPlanes||nt.numIntersection!==ce.numIntersection)||nt.vertexAlphas!==dt||nt.vertexTangents!==bt||nt.morphTargets!==tt||nt.morphNormals!==wt||nt.morphColors!==on||nt.morphTargetsCount!==mn||nt.numLightProbeGrids!==Nn(A.state.lightProbeGridArray)?Bt=!0:(nt.outputColorSpace!==De||nt.toneMapping!==qt)&&(as=!0):(Bt=!0,nt.__version=$.version);let Cn=nt.currentProgram;(Bt===!0||as===!0)&&(Cn=as===!0?Yt($,H,J,De,qt):wn($,H,J),P&&$.isNodeMaterial&&P.onUpdateProgram($,Cn,nt));let to=!1,Gi=!1,ls=!1;const Lt=Cn.getUniforms(),En=nt.uniforms;if(ie.useProgram(Cn.program)&&(to=!0,Gi=!0,ls=!0),$.id!==k&&(k=$.id,Gi=!0),to||V!==E){ie.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Lt.setValue(D,"projectionMatrix",E.projectionMatrix),Lt.setValue(D,"viewMatrix",E.matrixWorldInverse);const vn=Lt.map.cameraPosition;vn!==void 0&&vn.setValue(D,je.setFromMatrixPosition(E.matrixWorld)),Ee.logarithmicDepthBuffer&&Lt.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Lt.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),V!==E&&(V=E,Gi=!0,ls=!0)}if(nt.needsLights&&(Un.state.sunShadowMap.length>0&&Lt.setValue(D,"sunShadowMap",Un.state.sunShadowMap,ke),Un.state.directionalShadowMap.length>0&&Lt.setValue(D,"directionalShadowMap",Un.state.directionalShadowMap,ke),Un.state.spotShadowMap.length>0&&Lt.setValue(D,"spotShadowMap",Un.state.spotShadowMap,ke),Un.state.pointShadowMap.length>0&&Lt.setValue(D,"pointShadowMap",Un.state.pointShadowMap,ke)),J.isSkinnedMesh){Lt.setOptional(D,J,"bindMatrix"),Lt.setOptional(D,J,"bindMatrixInverse");const sn=J.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Lt.setValue(D,"boneTexture",sn.boneTexture,ke))}J.isBatchedMesh&&(Lt.setOptional(D,J,"batchingTexture"),Lt.setValue(D,"batchingTexture",J._matricesTexture,ke),Lt.setOptional(D,J,"batchingIdTexture"),Lt.setValue(D,"batchingIdTexture",J._indirectTexture,ke),Lt.setOptional(D,J,"batchingColorTexture"),J._colorsTexture!==null&&Lt.setValue(D,"batchingColorTexture",J._colorsTexture,ke));const si=q.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&ge.update(J,q,Cn),(Gi||nt.receiveShadow!==J.receiveShadow)&&(nt.receiveShadow=J.receiveShadow,Lt.setValue(D,"receiveShadow",J.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&H.environment!==null&&(En.envMapIntensity.value=H.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=H_()),Gi){if(Lt.setValue(D,"toneMappingExposure",C.toneMappingExposure),nt.needsLights&&ct(En,ls),Pe&&$.fog===!0&&Le.refreshFogUniforms(En,Pe),Le.refreshMaterialUniforms(En,$,ve,he,A.state.transmissionRenderTarget[E.id]),nt.needsLights&&nt.numLightProbeGrids>0){const sn=M;let vn=0;for(const Ai of A.state.lightProbeGridArray)Ai.texture!==null&&(sn.textures[vn]=Ai.texture,sn.min[vn]=Ai.boundingBox.min,sn.max[vn]=Ai.boundingBox.max,sn.resolution[vn]=Ai.resolution,vn++);for(const Ai in sn)sn[Ai].length=vn;En.probesSH.value=sn.textures,En.probesMin.value=sn.min,En.probesMax.value=sn.max,En.probesResolution.value=sn.resolution}qo.upload(D,kt(nt),En,ke)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(qo.upload(D,kt(nt),En,ke),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Lt.setValue(D,"center",J.center),Lt.setValue(D,"modelViewMatrix",J.modelViewMatrix),Lt.setValue(D,"normalMatrix",J.normalMatrix),Lt.setValue(D,"modelMatrix",J.matrixWorld),$.uniformsGroups!==void 0){const sn=$.uniformsGroups;for(let vn=0,Ai=sn.length;vn<Ai;vn++){const Hc=sn[vn];Xe.update(Hc,Cn),Xe.bind(Hc,Cn)}}return Cn}function ct(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.sunLights.needsUpdate=H,E.sunLightShadows.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function xt(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(E,H,q){const $=ze.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ze.get(E.texture).__webglTexture=H,ze.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,H){const q=ze.get(E);q.__webglFramebuffer=H,q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(E,H=0,q=0){W=E,R=H,B=q;let $=null,J=!1,Pe=!1;if(E){const De=ze.get(E);if(De.__useDefaultFramebuffer!==void 0){ie.bindFramebuffer(D.FRAMEBUFFER,De.__webglFramebuffer),K.copy(E.viewport),se.copy(E.scissor),xe=E.scissorTest,ie.viewport(K),ie.scissor(se),ie.setScissorTest(xe),k=-1;return}else if(De.__webglFramebuffer===void 0)ke.setupRenderTarget(E);else if(De.__hasExternalTextures)ke.rebindTextures(E,ze.get(E.texture).__webglTexture,ze.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const dt=E.depthTexture;if(De.__boundDepthTexture!==dt){if(dt!==null&&ze.has(dt)&&(E.width!==dt.image.width||E.height!==dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(E)}}const Fe=E.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Pe=!0);const et=ze.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(et[H])?$=et[H][q]:$=et[H],J=!0):E.samples>0&&ke.useMultisampledRTT(E)===!1?$=ze.get(E).__webglMultisampledFramebuffer:Array.isArray(et)?$=et[q]:$=et,K.copy(E.viewport),se.copy(E.scissor),xe=E.scissorTest}else K.copy(We).multiplyScalar(ve).floor(),se.copy(lt).multiplyScalar(ve).floor(),xe=it;if(q!==0&&($=O),ie.bindFramebuffer(D.FRAMEBUFFER,$)&&ie.drawBuffers(E,$),ie.viewport(K),ie.scissor(se),ie.setScissorTest(xe),J){const De=ze.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,De.__webglTexture,q)}else if(Pe){const De=H;for(let Fe=0;Fe<E.textures.length;Fe++){const et=ze.get(E.textures[Fe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Fe,et.__webglTexture,q,De)}}else if(E!==null&&q!==0){const De=ze.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,De.__webglTexture,q)}k=-1};function yt(E){const H=ze.get(E);return(H.__readFormat!==E.format||H.__readType!==E.type)&&(H.__readFormat=E.format,H.__readType=E.type,H.__formatReadable=Ee.textureFormatReadable(E.format),H.__typeReadable=Ee.textureTypeReadable(E.type)),H}this.readRenderTargetPixels=function(E,H,q,$,J,Pe,Ze,De=0){if(!(E&&E.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ze!==void 0&&(Fe=Fe[Ze],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){ie.bindFramebuffer(D.FRAMEBUFFER,Fe);try{const et=E.textures[De],dt=et.format,bt=et.type;E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+De);const tt=yt(et);if(tt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-$&&q>=0&&q<=E.height-J&&D.readPixels(H,q,$,J,_e.convert(dt),_e.convert(bt),Pe)}finally{const et=W!==null?ze.get(W).__webglFramebuffer:null;ie.bindFramebuffer(D.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(E,H,q,$,J,Pe,Ze,De=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ze!==void 0&&(Fe=Fe[Ze],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(H>=0&&H<=E.width-$&&q>=0&&q<=E.height-J){ie.bindFramebuffer(D.FRAMEBUFFER,Fe);const et=E.textures[De],dt=et.format,bt=et.type;E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+De);const tt=yt(et);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const wt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,wt),D.bufferData(D.PIXEL_PACK_BUFFER,Pe.byteLength,D.STREAM_READ),D.readPixels(H,q,$,J,_e.convert(dt),_e.convert(bt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);const on=W!==null?ze.get(W).__webglFramebuffer:null;ie.bindFramebuffer(D.FRAMEBUFFER,on);const qt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Cd(D,qt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,wt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Pe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(wt),D.deleteSync(qt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,H=null,q=0){const $=Math.pow(2,-q),J=Math.floor(E.image.width*$),Pe=Math.floor(E.image.height*$),Ze=H!==null?H.x:0,De=H!==null?H.y:0;ke.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,Ze,De,J,Pe),ie.unbindTexture()},this.copyTextureToTexture=function(E,H,q=null,$=null,J=0,Pe=0){let Ze,De,Fe,et,dt,bt,tt,wt,on;const qt=E.isCompressedTexture?E.mipmaps[Pe]:E.image;if(q!==null)Ze=q.max.x-q.min.x,De=q.max.y-q.min.y,Fe=q.isBox3?q.max.z-q.min.z:1,et=q.min.x,dt=q.min.y,bt=q.isBox3?q.min.z:0;else{const Lt=Math.pow(2,-J);Ze=Math.floor(qt.width*Lt),De=Math.floor(qt.height*Lt),E.isDataArrayTexture?Fe=qt.depth:E.isData3DTexture?Fe=Math.floor(qt.depth*Lt):Fe=1,et=0,dt=0,bt=0}$!==null?(tt=$.x,wt=$.y,on=$.z):(tt=0,wt=0,on=0);const Vt=_e.convert(H.format),mn=_e.convert(H.type);let nt;H.isData3DTexture?(ke.setTexture3D(H,0),nt=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ke.setTexture2DArray(H,0),nt=D.TEXTURE_2D_ARRAY):(ke.setTexture2D(H,0),nt=D.TEXTURE_2D),ie.activeTexture(D.TEXTURE0),ie.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),ie.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ie.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);const Un=ie.getParameter(D.UNPACK_ROW_LENGTH),Bt=ie.getParameter(D.UNPACK_IMAGE_HEIGHT),as=ie.getParameter(D.UNPACK_SKIP_PIXELS),Cn=ie.getParameter(D.UNPACK_SKIP_ROWS),to=ie.getParameter(D.UNPACK_SKIP_IMAGES);ie.pixelStorei(D.UNPACK_ROW_LENGTH,qt.width),ie.pixelStorei(D.UNPACK_IMAGE_HEIGHT,qt.height),ie.pixelStorei(D.UNPACK_SKIP_PIXELS,et),ie.pixelStorei(D.UNPACK_SKIP_ROWS,dt),ie.pixelStorei(D.UNPACK_SKIP_IMAGES,bt);const Gi=E.isDataArrayTexture||E.isData3DTexture,ls=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){const Lt=ze.get(E),En=ze.get(H),si=ze.get(Lt.__renderTarget),sn=ze.get(En.__renderTarget);ie.bindFramebuffer(D.READ_FRAMEBUFFER,si.__webglFramebuffer),ie.bindFramebuffer(D.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let vn=0;vn<Fe;vn++)Gi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ze.get(E).__webglTexture,J,bt+vn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ze.get(H).__webglTexture,Pe,on+vn)),D.blitFramebuffer(et,dt,et+Ze,dt+De,tt,wt,tt+Ze,wt+De,D.DEPTH_BUFFER_BIT,D.NEAREST);ie.bindFramebuffer(D.READ_FRAMEBUFFER,null),ie.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(J!==0||E.isRenderTargetTexture||ze.has(E)){const Lt=ze.get(E),En=ze.get(H);ie.bindFramebuffer(D.READ_FRAMEBUFFER,I),ie.bindFramebuffer(D.DRAW_FRAMEBUFFER,L);for(let si=0;si<Fe;si++)Gi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.__webglTexture,J,bt+si):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Lt.__webglTexture,J),ls?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,En.__webglTexture,Pe,on+si):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,En.__webglTexture,Pe),J!==0?D.blitFramebuffer(et,dt,et+Ze,dt+De,tt,wt,tt+Ze,wt+De,D.COLOR_BUFFER_BIT,D.NEAREST):ls?D.copyTexSubImage3D(nt,Pe,tt,wt,on+si,et,dt,Ze,De):D.copyTexSubImage2D(nt,Pe,tt,wt,et,dt,Ze,De);ie.bindFramebuffer(D.READ_FRAMEBUFFER,null),ie.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ls?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(nt,Pe,tt,wt,on,Ze,De,Fe,Vt,mn,qt.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(nt,Pe,tt,wt,on,Ze,De,Fe,Vt,qt.data):D.texSubImage3D(nt,Pe,tt,wt,on,Ze,De,Fe,Vt,mn,qt):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Pe,tt,wt,Ze,De,Vt,mn,qt.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Pe,tt,wt,qt.width,qt.height,Vt,qt.data):D.texSubImage2D(D.TEXTURE_2D,Pe,tt,wt,Ze,De,Vt,mn,qt);ie.pixelStorei(D.UNPACK_ROW_LENGTH,Un),ie.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Bt),ie.pixelStorei(D.UNPACK_SKIP_PIXELS,as),ie.pixelStorei(D.UNPACK_SKIP_ROWS,Cn),ie.pixelStorei(D.UNPACK_SKIP_IMAGES,to),Pe===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&D.generateMipmap(nt),ie.unbindTexture()},this.initRenderTarget=function(E){ze.get(E).__webglFramebuffer===void 0&&ke.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ke.setTextureCube(E,0):E.isData3DTexture?ke.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ke.setTexture2DArray(E,0):ke.setTexture2D(E,0),ie.unbindTexture()},this.resetState=function(){R=0,B=0,W=null,ie.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}const Yo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class lr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const W_=new Cc(-1,1,1,-1,0,1);class X_ extends Ut{constructor(){super(),this.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Et([0,2,0,0,2,0],2))}}const q_=new X_;class Lc{constructor(e){this._mesh=new ne(q_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,W_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class yh extends lr{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof yn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Xr.clone(e.uniforms),this.material=new yn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Lc(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class sf extends lr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Y_ extends lr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class K_{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Re);this._width=i.width,this._height=i.height,t=new Vn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Hn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new yh(Yo),this.copyPass.material.blending=vs,this.timer=new Kp}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}sf!==void 0&&(o instanceof sf?i=!0:o instanceof Y_&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Z_ extends lr{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ye}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const $_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ye(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class sr extends lr{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Re(e.x,e.y):new Re(256,256),this.clearColor=new Ye(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Vn(r,o,{type:Hn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Vn(r,o,{type:Hn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new Vn(r,o,{type:Hn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),o=Math.round(o/2)}const a=$_;this.highPassUniforms=Xr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new yn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Re(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Xr.clone(Yo.uniforms),this.blendMaterial=new yn({uniforms:this.copyUniforms,vertexShader:Yo.vertexShader,fragmentShader:Yo.fragmentShader,premultipliedAlpha:!0,blending:Zo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ye,this._oldClearAlpha=1,this._basic=new Rs,this._fsQuad=new Lc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Re(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=sr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=sr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const s=[],r=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new yn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Re(.5,.5)},direction:{value:new Re(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new yn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}sr.BlurDirectionX=new Re(1,0);sr.BlurDirectionY=new Re(0,1);const Uo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class J_ extends lr{constructor(){super(),this.isOutputPass=!0,this.uniforms=Xr.clone(Uo.uniforms),this.material=new lh({name:Uo.name,uniforms:this.uniforms,vertexShader:Uo.vertexShader,fragmentShader:Uo.fragmentShader}),this._fsQuad=new Lc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},At.getTransfer(this._outputColorSpace)===Gt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===lc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===cc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===uc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ha?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===hc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===dc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===fc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const ic=Math.PI*2,Ke=(n,e,t)=>Math.max(e,Math.min(t,n)),qe=(n,e,t)=>n+(e-n)*t,ni=(n,e,t)=>{const i=Ke((t-n)/(e-n),0,1);return i*i*(3-2*i)},ut=(n,e,t,i)=>qe(n,e,1-Math.exp(-t*i)),qr=n=>(n=(n+Math.PI)%ic,n<0&&(n+=ic),n-Math.PI);function Cs(n){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Fo(n,e){let t=Math.imul(n,374761393)+Math.imul(e,668265263);return t=(t^t>>>13)>>>0,t=Math.imul(t,1274126177)>>>0,((t^t>>>16)>>>0)/4294967295}function Yr(n,e){const t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,o=s*s*(3-2*s),a=r*r*(3-2*r),l=Fo(t,i),c=Fo(t+1,i),u=Fo(t,i+1),f=Fo(t+1,i+1);return qe(qe(l,c,o),qe(u,f,o),a)}function ns(n,e,t=4,i=.5,s=2){let r=.5,o=1,a=0,l=0;for(let c=0;c<t;c++)a+=r*Yr(n*o,e*o),l+=r,r*=i,o*=s;return a/l}function _s(n,e,t=4){let i=.5,s=1,r=0,o=0;for(let a=0;a<t;a++){const l=1-Math.abs(Yr(n*s,e*s)*2-1);r+=i*l*l,o+=i,i*=.5,s*=2.05}return r/o}function Mi(n){return Math.round(n).toLocaleString("en-US")}const Lr=2280,It=2210,Q_=-250,j_=250,ev=110,tv=-3380,nv=(()=>{if(typeof location>"u")return 1;const n=new URLSearchParams(location.search),e=n.get("course")||n.get("level");return String(e)==="2"?2:1})(),un=nv,kn=un===2?{id:2,slug:"avalanche-face",name:"AVALANCHE FACE",resultsTitle:"AVALANCHE FACE",kicker:"EXPERT DESCENT · NARROW · 45% FACE",tagline:"2.2 KILOMETRES. HALF-WIDTH PISTE. TIGHT TURNS. 45% WALL AT HALFWAY. NO KICKERS. FLAT RUNOUT.",startSub:"EXPERT DESCENT • 45% AVALANCHE FACE",footer:"EXPERT DESCENT · SINGLE RUN · 120 SECONDS",bestKey:"apex-descent-best-expert"}:{id:1,slug:"alpine-freeride",name:"ALPINE FREERIDE",resultsTitle:"APEX DESCENT",kicker:"ALPINE FREERIDE",tagline:"2.2 KILOMETRES OF PRISTINE POWDER. ONE LINE. NO MERCY.",startSub:"DROP IN  •  ALPINE FREERIDE",footer:"ALPINE FREERIDE · SINGLE RUN · 120 SECONDS",bestKey:"apex-descent-best"},ga=It*.5,Dc=200,Ic=ga+Dc,iv=.45,ca=800,sv=36,rv=1.25,br=18,ov=1970,rf=70,av=.035;function Jt(n){return un===2?44*Math.sin(n*.0052)+22*Math.sin(n*.0115+.8)+8*Math.sin(n*.023+2)+3.5*Math.sin(n*.041+.3):26*Math.sin(n*.0031)+13*Math.sin(n*.0077+.8)+4.5*Math.sin(n*.016+2)}function $t(n){return un===2?11+2.75*Math.sin(n*.0043+1.2)+1.25*Math.sin(n*.012+.4):22+5.5*Math.sin(n*.0043+1.2)+2.5*Math.sin(n*.012+.4)}function sc(n){return 300-.108*n-10*Math.sin(n*.0038)-4*Math.sin(n*.0105+.5)}function rc(n){return n<=0?0:n>=1?n-.5:n*n*n-.5*n*n*n*n}const lv=sc(ga)-sc(Ic),cv=iv*Dc-lv,uv=cv/(Dc-br);function fv(n){const e=(n-ga)/br,t=(n-(Ic-br))/br;return uv*br*(rc(e)-rc(t))}function hv(n){const e=(n-ov)/rf;return e<=0?0:av*rf*rc(e)}function dv(n){let e=sc(n);return un===2&&(e-=fv(n),e+=hv(n)),e}function pv(n,e,t){if(un!==2)return 0;const i=(n-ca)/(sv*.5);if(i<-2.8||i>2.8)return 0;const s=1-ni(t*.72,t*1.08,Math.abs(e));return s<=0?0:rv*Math.exp(-i*i)*s}function gt(n,e){const t=-e,i=Jt(t),s=$t(t),r=n-i,o=Math.abs(r),a=.38*Math.sin(t*.041+Math.sin(r*.09)*1.1)+.14*Math.sin(t*.11)*Math.cos(r*.17),l=Math.pow(Ke(o/s,0,1.4),2.2)*2.1,c=a+l+pv(t,r,s),u=ns(n*.019+7.3,e*.019-1.1,4),f=ns(n*.065-2,e*.065+4.4,3),h=Math.pow(Math.max(0,o-s*1.05),1.22)*.082,p=(ns(n*.007+2.1,e*.007+9.7,3)-.5)*24*ni(s*1.5,120,o),g=.8+(u-.5)*9+(f-.5)*2.4+h+p,S=ni(s*.8,s*1.55,o);return dv(t)+qe(c,g,S)}const bh=Math.round(gt(Jt(0),0)-gt(Jt(It),-It));function Nc(n,e){const t=-e,i=Math.abs(n-Jt(t));return 1-ni($t(t)*.8,$t(t)*1.55,i)}function wi(n,e=0){const t=Jt(n)+e;return{x:t,y:gt(t,-n),z:-n}}function wh(){const t=(g,S,m)=>{g=(g%m+m)%m,S=(S%m+m)%m;let d=Math.imul(g+17,374761393)+Math.imul(S+31,668265263);return d=Math.imul(d^d>>>13,1274126177),((d^d>>>16)>>>0)/4294967295},i=(g,S,m)=>{const d=Math.floor(g),v=Math.floor(S);let b=g-d,M=S-v;b=b*b*(3-2*b),M=M*M*(3-2*M);const T=t(d,v,m),A=t(d+1,v,m),x=t(d,v+1,m),y=t(d+1,v+1,m);return qe(qe(T,A,b),qe(x,y,b),M)},s=(g,S,m,d)=>{let v=0,b=.5,M=0,T=m;for(let A=0;A<d;A++)v+=b*i(g*T,S*T,T),M+=b,b*=.5,T*=2;return v/M},r=new Float32Array(262144),o=document.createElement("canvas");o.width=o.height=512;const a=o.getContext("2d"),l=a.createImageData(512,512);for(let g=0;g<512;g++)for(let S=0;S<512;S++){const m=S/512,d=g/512,v=s(m,d,6,4),b=s(m,d,22,3),M=i(m*96,d*96,96),T=i(m*160+.5,d*160+.5,160),A=v*.4+b*.28+M*.2+T*.12;r[g*512+S]=A;const x=232+(A-.5)*36,y=(M-.5)*16,F=(g*512+S)*4;l.data[F]=Ke(x+5+y*.4,0,255),l.data[F+1]=Ke(x+2+y*.7,0,255),l.data[F+2]=Ke(x-1-y*.3,0,255),l.data[F+3]=255}a.putImageData(l,0,0);const c=new mi(o);c.wrapS=c.wrapT=js,c.colorSpace=an,c.anisotropy=8;const u=document.createElement("canvas");u.width=u.height=512;const f=u.getContext("2d"),h=f.createImageData(512,512);for(let g=0;g<512;g++)for(let S=0;S<512;S++){const m=r[g*512+(S-1+512)%512],d=r[g*512+(S+1)%512],v=r[(g-1+512)%512*512+S],b=r[(g+1)%512*512+S],M=(m-d)*7.5,T=(v-b)*7.5,A=1,x=Math.hypot(M,T,A),y=(g*512+S)*4;h.data[y]=(M/x*.5+.5)*255,h.data[y+1]=(T/x*.5+.5)*255,h.data[y+2]=(A/x*.5+.5)*255,h.data[y+3]=255}f.putImageData(h,0,0);const p=new mi(u);return p.wrapS=p.wrapT=js,p.anisotropy=8,{map:c,normalMap:p}}const mv=un===2?"44.0 * sin(t * 0.0052) + 22.0 * sin(t * 0.0115 + 0.8) + 8.0 * sin(t * 0.023 + 2.0) + 3.5 * sin(t * 0.041 + 0.3)":"26.0 * sin(t * 0.0031) + 13.0 * sin(t * 0.0077 + 0.8) + 4.5 * sin(t * 0.016 + 2.0)",gv=un===2?"11.0 + 2.75 * sin(t * 0.0043 + 1.2) + 1.25 * sin(t * 0.012 + 0.4)":"22.0 + 5.5 * sin(t * 0.0043 + 1.2) + 2.5 * sin(t * 0.012 + 0.4)";function xv(n={}){const{map:e,normalMap:t}=n.textures||wh(),i=new Ge({color:16777215,map:e,normalMap:t,normalScale:new Re(.9,.9),roughness:.74,metalness:0,vertexColors:!0,envMapIntensity:.5});return i.userData.time={value:0},i.onBeforeCompile=s=>{s.uniforms.uTime=i.userData.time,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
         attribute float aPiste;
         attribute float aRock;
         varying float vPiste;
         varying float vRock;
         varying vec3 vSnowWorld;`).replace("#include <begin_vertex>",`#include <begin_vertex>
         vPiste = aPiste;
         vRock = aRock;
         vSnowWorld = (modelMatrix * vec4(position, 1.0)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
         uniform float uTime;
         varying float vPiste;
         varying float vRock;
         varying vec3 vSnowWorld;`).replace("#include <color_fragment>",`#include <color_fragment>
         vec2 sp = vSnowWorld.xz;
         float st = -sp.y;
         float scx = pisteCenterG(st);
         float sw = pisteHalfWidthG(st);
         float slat = sp.x - scx;
         float sOff = abs(slat);
         float sDist = length(cameraPosition - vSnowWorld);
         float onPiste = 1.0 - smoothstep(sw * 0.86, sw * 1.16, sOff);
         float nLow = snFbm(sp * 0.043);
         float nMid = snFbm(sp * 0.17 + 31.0);
         // Fine grain is only visible within 190 m; skip its two noise taps at range.
         float nearFade = 1.0 - smoothstep(60.0, 190.0, sDist);
         float nFine = 0.0;
         if (nearFade > 0.0) {
           nFine = snNoise(sp * 1.9) * 0.55 + snNoise(sp * 4.6 + 9.0) * 0.45;
         }
         float grain = nFine - 0.5;

         // Groomer corduroy: fine parallel ridges running down the fall line,
         // broken into lanes and patchy tilled stretches.
         float cordPhase = slat * 21.0 + sin(st * 0.19) * 0.55 + sin(st * 0.53) * 0.16;
         float cord = sin(cordPhase);
         float lane = 0.5 + 0.5 * sin(slat * 0.21 + st * 0.011 + 1.3);
         float cordMod = clamp((0.35 + 0.65 * lane) * smoothstep(0.22, 0.58, nLow + 0.2 * nMid), 0.0, 1.0) * onPiste;

         // Base snow grain in albedo (stronger near the camera, fades at range).
         diffuseColor.rgb *= 1.0 + grain * 0.03 * nearFade;
         // Corduroy ridge highlight / blue valley shadow.
         float cordValley = max(0.0, -cord) * cordMod;
         float cordCrest = max(0.0, cord) * cordMod;
         diffuseColor.rgb *= mix(vec3(1.0), vec3(0.87, 0.91, 1.0), cordValley * 0.26);
         diffuseColor.rgb *= 1.0 + cordCrest * 0.035;

         // Wind-scoured streaks off-piste (long down-slope scours) + blue-lavender hollows.
         float streakN = snNoise(vec2(sp.x * 0.62, sp.y * 0.075) + 3.0);
         float streak = smoothstep(0.42, 0.82, streakN);
         float offP = 1.0 - vPiste;
         float hollow = smoothstep(0.38, 0.78, nLow + 0.22 * (nMid - 0.5));
         diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.74, 0.84, 1.02), offP * hollow * 0.62);
         diffuseColor.rgb *= 1.0 + (streak - 0.42) * 0.20 * offP;
         // Faint wind scour across the piste too so it never reads as a flat plane.
         float pisteScour = smoothstep(0.5, 0.85, snNoise(vec2(sp.x * 0.33, sp.y * 0.05) + 11.0));
         diffuseColor.rgb *= 1.0 + (pisteScour - 0.5) * 0.07 * vPiste;

         // Pre-baked carved ski / board tracks sweeping across the piste.
         float track = trackMask(sp, st, scx, sw, sDist);
         diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.46, 0.59, 0.86), track * 0.9);

         // Exposed tan/grey rock on steep walls, broken up with noise.
         // The rock mask is exactly zero where vRock == 0, so skip 7 noise
         // evaluations on the piste and snow-covered off-piste.
         float rockMask = 0.0;
         if (vRock > 0.0) {
           float rockN = snFbm(sp * 0.36 + 5.0);
           rockMask = clamp(vRock * (0.55 + 1.1 * rockN) + vRock * 0.35 - 0.12, 0.0, 1.0);
           rockMask = smoothstep(0.18, 0.55, rockMask);
           vec3 rockCol = mix(vec3(0.27, 0.24, 0.21), vec3(0.46, 0.40, 0.33), snNoise(sp * 1.1));
           rockCol *= 0.78 + 0.5 * snNoise(sp * 3.7 + 2.0);
           diffuseColor.rgb = mix(diffuseColor.rgb, rockCol, rockMask);
           float snowDust = smoothstep(0.55, 0.8, snNoise(sp * 2.3 + 7.0)) * rockMask;
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.86, 0.95), snowDust * 0.5);
         }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
         {
           float reliefFade = (1.0 - smoothstep(38.0, 115.0, sDist)) * (1.0 - rockMask * 0.85);
           if (reliefFade > 0.0) {
             vec3 nrmW = normalize((vec4(normal, 0.0) * viewMatrix).xyz);
             float e = 0.035;
             float hC = snowRelief(sp, vPiste, cordMod);
             float hX = snowRelief(sp + vec2(e, 0.0), vPiste, cordMod);
             float hZ = snowRelief(sp + vec2(0.0, e), vPiste, cordMod);
             vec3 bumpW = vec3(-(hX - hC) / e, 0.0, -(hZ - hC) / e) * 0.66 * reliefFade;
             nrmW = normalize(nrmW + bumpW);
             normal = normalize(mat3(viewMatrix) * nrmW);
           }
         }`).replace("#include <dithering_fragment>",`// View-dependent snow glints (sparse, crisp sparkles on the grain).
         float gFade = 1.0 - smoothstep(25.0, 75.0, sDist);
         if (gFade > 0.0) {
           vec3 gV = normalize(cameraPosition - vSnowWorld);
           float gCell = floor(vSnowWorld.x * 11.0) * 13.17 + floor(vSnowWorld.z * 11.0) * 7.91;
           float gRnd = fract(sin(gCell) * 43758.5453);
           float gTw = 0.5 + 0.5 * sin(uTime * 3.0 + gRnd * 40.0);
           float glint = step(0.982, gRnd) * gTw * gFade * pow(max(gV.y, 0.0), 2.0) * (1.0 - rockMask);
           gl_FragColor.rgb += vec3(1.0, 0.97, 0.90) * glint * 1.1;
         }
         #include <dithering_fragment>`),s.fragmentShader=s.fragmentShader.replace("void main() {",`float snHash(vec2 p) {
         p = fract(p * vec2(127.31, 311.7));
         p += dot(p, p + 34.53);
         return fract(p.x * p.y);
       }
       float snNoise(vec2 p) {
         vec2 i = floor(p), f = fract(p);
         f = f * f * (3.0 - 2.0 * f);
         float a = snHash(i), b = snHash(i + vec2(1.0, 0.0));
         float c = snHash(i + vec2(0.0, 1.0)), d = snHash(i + vec2(1.0, 1.0));
         return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
       }
       float snFbm(vec2 p) {
         float s = 0.0, a = 0.56;
         for (int i = 0; i < 3; i++) { s += a * snNoise(p); p = p * 2.07 + vec2(13.1, -7.3); a *= 0.5; }
         return s;
       }
       float pisteCenterG(float t) {
         return ${mv};
       }
       float pisteHalfWidthG(float t) {
         return ${gv};
       }
       // Signed micro-relief in metres used for bump shading.
       float snowRelief(vec2 p, float pf, float cordMod) {
         float lat = p.x - pisteCenterG(-p.y);
         float cord = sin(lat * 16.5 + sin(p.y * 0.19) * 0.55 + sin(p.y * 0.53) * 0.16);
         float g1 = snNoise(p * vec2(2.4, 2.9)) - 0.5;
         float g2 = snNoise(p * vec2(7.5, 9.0) + 17.0) - 0.5;
         float g3 = snNoise(p * vec2(20.0, 24.0) - 5.0) - 0.5;
         float st = sin(p.x * 1.9 + snNoise(vec2(p.x * 0.7, p.y * 0.12)) * 5.0);
         float pisteRel = cord * 0.012 * cordMod + g1 * 0.011 + g2 * 0.0045 + g3 * 0.002;
         float offRel = st * 0.022 + g1 * 0.05 + g2 * 0.018 + g3 * 0.006;
         return mix(offRel, pisteRel, pf);
       }
       float trackMask(vec2 xz, float t, float cx, float w, float dist) {
         float fade = 1.0 - smoothstep(60.0, 145.0, dist);
         float latEdge = 1.0 - smoothstep(w * 0.80, w * 1.04, abs(xz.x - cx));
         if (fade * latEdge < 0.01) return 0.0;
         float m = 0.0;
         for (int i = 0; i < 7; i++) {
           float fi = float(i);
           float h1 = fract(sin(fi * 12.9898 + 4.1) * 43758.5453);
           float h2 = fract(sin(fi * 78.233 + 1.7) * 12543.123);
           float base = (fi - 3.0) * 5.4 + (h1 - 0.5) * 4.0;
           float amp = 4.5 + h2 * 6.5;
           float freq = 0.012 + h1 * 0.020;
           float ph = fi * 2.3 + h2 * 6.28;
           float xc = cx + base + amp * sin(t * freq + ph) + 1.2 * sin(t * 0.071 + fi * 1.9);
           float d = abs(xz.x - xc);
           float seg = smoothstep(0.12, 0.48, 0.5 + 0.5 * sin(t * 0.0105 + fi * 2.7 + h1 * 5.0));
           float wdt = (i >= 4) ? 0.07 : 0.14;
           float line = 1.0 - smoothstep(wdt * 0.55, wdt * 1.9, d);
           if (i >= 5) {
             float d2 = abs(xz.x - (xc + 0.36));
             line = max(line, 1.0 - smoothstep(wdt * 0.55, wdt * 1.9, d2));
           }
           m = max(m, line * seg);
         }
         return m * fade * latEdge;
       }
       void main() {`)},i.customProgramCacheKey=()=>`snow-material-v7-${un}`,i}function _v(n){const t=un===2?540:460,i=191,s=t+1,r=i*s,o=new Float32Array(r*3),a=new Float32Array(r*3),l=new Float32Array(r*2),c=new Float32Array(r),u=new Float32Array(r),f=new Uint32Array(190*t*6),h=new Ye("#fff8ec"),p=new Ye("#eef4fd"),g=new Ye("#b4cbec"),S=new Ye;let m=0,d=0;for(let x=0;x<s;x++){const y=x/t,F=qe(ev,tv,y);for(let C=0;C<i;C++,m++,d+=2){const U=C/190,P=qe(Q_,j_,U),O=gt(P,F);o[m*3]=P,o[m*3+1]=O,o[m*3+2]=F;const I=-F,L=Nc(P,F),R=Math.abs(P-Jt(I)),B=$t(I),W=ns(P*.05+11,F*.05+3,3),k=ns(P*.033-4.2,F*.033+6.8,3),V=gt(P+1.5,F)-O,K=gt(P,F-1.5)-O,se=Math.hypot(V,K)/1.5;S.copy(p).lerp(h,Ke(.28+W*.62,0,1));const xe=Ke((.56-W)*1.7,0,1),Z=Ke(xe*.62+se*.28+(1-L)*(.14+.18*k),0,.82);S.lerp(g,Z);const be=.93+.11*ns(P*.11+3.3,F*.11-8.1,2);S.multiplyScalar(be),a[m*3]=Ke(S.r,0,1),a[m*3+1]=Ke(S.g,0,1),a[m*3+2]=Ke(S.b,0,1);const Ae=ni(.33,.6,se+(k-.5)*.26),he=Ke((Ae-.12)*1.6,0,1)*(1-L)*ni(B*1.15,B*1.8,R);u[m]=he,l[d]=P/9,l[d+1]=F/9,c[m]=L}}let v=0;for(let x=0;x<t;x++)for(let y=0;y<190;y++){const F=x*i+y,C=F+1,U=F+i,P=U+1;f[v++]=F,f[v++]=C,f[v++]=U,f[v++]=C,f[v++]=P,f[v++]=U}const b=new Ut;b.setAttribute("position",new mt(o,3)),b.setAttribute("color",new mt(a,3)),b.setAttribute("uv",new mt(l,2)),b.setAttribute("aPiste",new mt(c,1)),b.setAttribute("aRock",new mt(u,1)),b.setIndex(new mt(f,1)),b.computeVertexNormals(),b.computeBoundingSphere();const M=wh(),T=xv({textures:M}),A=new ne(b,T);return A.receiveShadow=!0,A.castShadow=!1,A.name="terrain",n.add(A),{mesh:A,material:T,textures:M}}function vv(n,e){const t=Cs(9917),i=new Zr(1,1),s=i.attributes.position;for(let u=0;u<s.count;u++){const f=.72+Yr(s.getX(u)*3+1,s.getZ(u)*3+2)*.55;s.setXYZ(u,s.getX(u)*f,s.getY(u)*f*.75,s.getZ(u)*f)}i.computeVertexNormals();const r=new Ge({color:7305090,roughness:.92,metalness:.02,flatShading:!0}),o=130,a=new ci(i,r,o);a.castShadow=!0,a.receiveShadow=!0;const l=new tn,c=new Ye;for(let u=0;u<o;u++){const f=t()*(Lr+220)-30,p=(t()<.5?-1:1)*($t(f)*(1.25+t()*2.4)+t()*14),g=Jt(f)+p,S=-f,m=.5+Math.pow(t(),2)*2.8;l.position.set(g,gt(g,S)+m*.28,S),l.rotation.set(t()*.5,t()*6.28,t()*.5),l.scale.set(m*(.8+t()*.7),m*(.55+t()*.5),m*(.8+t()*.7)),l.updateMatrix(),a.setMatrixAt(u,l.matrix),c.setHSL(.58+t()*.04,.08+t()*.08,.32+t()*.16),a.setColorAt(u,c)}return a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),a.name="rocks",n.add(a),a}const wr=new z(-.58,.37,-.68).normalize();function Mv(){const n=new Tn(4200,48,24),e=new yn({side:zn,depthWrite:!1,fog:!1,uniforms:{uSunDir:{value:wr.clone()},uTime:{value:0},uZenith:{value:new Ye("#1c5fc6")},uMid:{value:new Ye("#4a8fe2")},uHorizon:{value:new Ye("#d2e8fb")},uWarm:{value:new Ye("#ffd39c")}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * world;
        gl_Position.z = gl_Position.w; // push to far plane
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vDir;
      uniform vec3 uSunDir;
      uniform float uTime;
      uniform vec3 uZenith;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform vec3 uWarm;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1,0)), f.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0, a = 0.5;
        for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + 11.7; a *= 0.5; }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y, -0.2, 1.0);
        // Three-stop alpine sky gradient: cerulean zenith to pale horizon.
        vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.24, h));
        col = mix(col, uZenith, smoothstep(0.14, 0.78, h));

        float sd = max(dot(d, normalize(uSunDir)), 0.0);
        // Tight, controlled golden scattering around the low sun (no frame wash).
        col += uWarm * pow(sd, 10.0) * 0.14;
        col += uWarm * pow(sd, 90.0) * 0.30;
        // Crisp small sun disk.
        col += vec3(1.0, 0.95, 0.84) * smoothstep(999.55 / 1000.0, 999.88 / 1000.0, sd) * 1.5;
        // Warm horizon band toward the sun azimuth.
        col += uWarm * pow(sd, 2.2) * (1.0 - smoothstep(0.0, 0.2, h)) * 0.10;

        // High cirrus / altocumulus streaks.
        if (d.y > 0.015) {
          vec2 p = d.xz / (d.y + 0.16);
          vec2 uv = p * vec2(1.15, 1.7) + vec2(uTime * 0.006, 0.0);
          float c1 = fbm(uv * 1.35 + 3.1);
          float c2 = fbm(uv * 3.4 - 7.4 + c1 * 0.6);
          float wisps = smoothstep(0.52, 0.82, c1 * 0.65 + c2 * 0.45);
          float band = smoothstep(0.02, 0.16, d.y) * (1.0 - smoothstep(0.45, 0.9, d.y));
          vec3 cloudCol = mix(vec3(0.86, 0.91, 1.0), vec3(1.0, 0.93, 0.82), pow(sd, 2.0) * 0.5);
          cloudCol += uWarm * pow(sd, 10.0) * 0.18;
          col = mix(col, cloudCol, wisps * band * 0.7);
        }

        // Cool pale horizon haze.
        col = mix(col, vec3(0.80, 0.89, 0.99), (1.0 - smoothstep(-0.02, 0.055, d.y)) * 0.5);
        gl_FragColor = vec4(col, 1.0);
      }
    `}),t=new ne(n,e);return t.frustumCulled=!1,t.renderOrder=-1e3,t.name="sky",t}const Sv=new Ye("#182e52"),yv=new Ye("#091a33"),bv=new Ye("#7a5a45"),Eh=new Ye("#ffffff"),Th=new Ye("#c8dcf5");function wv(n){const a=new Float32Array(32103),l=new Float32Array(10701*3),c=[],u=new Ye;for(let g=0;g<=40;g++){const S=g/40,m=qe(3500,4900,Math.pow(S,.9));for(let d=0;d<=260;d++){const v=d/260*Math.PI*2,b=Math.sin(v)*m,M=-1500-Math.cos(v)*m,T=Math.pow(S,.8),A=Math.max(0,Math.cos(v)),x=_s(Math.sin(v)*5.4+m*.0012+13.7,Math.cos(v)*5.4-m*.0014+4.2,5),y=_s(b*.0024+5.1,M*.0024-3.3,4),F=ns(b*.0042-2.2,M*.0042+8.6,3),C=1.02+A*.24-(1-A)*.12;let U=-280+T*((x*.62+y*.38)*1450+(F-.5)*620+180)*C;U=qe(-280,U,ni(0,.32,S));const P=(g*261+d)*3;a[P]=b,a[P+1]=U,a[P+2]=M;const O=_s(b*.0062+9.1,M*.0062-2.4,4),I=560+F*260,L=ni(-70,210,U-I+(O-.48)*580),R=.5+.5*Math.sin(U*.043+F*9+O*3.2);u.copy(yv).lerp(Sv,Ke(.2+F*.9+R*.28,0,1)),u.lerp(bv,Ke((O-.48)*1.6,0,1)*.45),u.multiplyScalar(.82+R*.3),u.lerp(Th,ni(.45,.95,U/1500)*.35),u.lerp(Eh,L),l[P]=u.r,l[P+1]=u.g,l[P+2]=u.b}}for(let g=0;g<40;g++)for(let S=0;S<260;S++){const m=g*261+S,d=m+1,v=m+260+1,b=v+1;c.push(m,d,v,d,b,v)}const f=new Ut;f.setAttribute("position",new mt(a,3)),f.setAttribute("color",new mt(l,3)),f.setIndex(c),f.computeVertexNormals();const h=new Ge({vertexColors:!0,roughness:.94,metalness:0,flatShading:!0,fog:!0}),p=new ne(f,h);return p.receiveShadow=!1,p.castShadow=!1,p.name="far-mountains",n.add(p),p}function of(n,e){const{zFront:t,zBack:i,halfWidth:s,baseY:r,peak:o,seed:a,cols:l=170,rows:c=14,valleyDepth:u=.5,valleyHalf:f=0,snowLine:h=.42,rockCol:p,rockDeepCol:g,rockWarmCol:S}=e,m=l+1,d=c+1,v=new Float32Array(m*d*3),b=new Float32Array(m*d*3),M=[],T=new Ye,A=e.valleyX??0;for(let C=0;C<d;C++){const U=C/c,P=qe(t,i,U);for(let O=0;O<m;O++){const L=(O/l-.5)*2*s,R=_s(L*.0026+a,a*1.7,5),B=_s(L*.0072-a*.6,a*.9,4),W=ns(L*.0013+a*2.3,a,3);let k=Math.pow(Ke(R*.68+B*.32,0,1),1.3)*.9+(W-.5)*.36+.16;k=Ke(k,.05,1.25);const V=f>0?qe(u,1,ni(f*.5,f*1.9,Math.abs(L-A))):1,K=1-ni(s*.76,s,Math.abs(L)),se=(W-.5)*.3,xe=Ke(U+se*(.5-Math.abs(U-.5))*2,.001,.999),Z=Math.pow(Math.sin(Math.PI*xe),.68),be=(_s(L*.01+a*3.1+U*5,U*6+a,3)-.45)*.26,Ae=Ke((k*V+be)*Z*K,0,1.35),he=r+Ae*o,ve=(C*m+O)*3;v[ve]=L,v[ve+1]=he,v[ve+2]=P;const Ie=_s(L*.009+a*2,P*.009-a,4),at=ni(h-.14,h+.16,Ae+(Ie-.48)*.34);T.copy(g).lerp(p,Ke(.3+W*.9,0,1)),T.lerp(S,Ke((Ie-.5)*1.5,0,1)*.45),T.lerp(Th,at*.25),T.lerp(Eh,at),b[ve]=T.r,b[ve+1]=T.g,b[ve+2]=T.b}}for(let C=0;C<c;C++)for(let U=0;U<l;U++){const P=C*m+U,O=P+1,I=P+m,L=I+1;M.push(P,O,I,O,L,I)}const x=new Ut;x.setAttribute("position",new mt(v,3)),x.setAttribute("color",new mt(b,3)),x.setIndex(M),x.computeVertexNormals();const y=new Ge({vertexColors:!0,roughness:.95,metalness:0,flatShading:!0}),F=new ne(x,y);return F.receiveShadow=!1,F.castShadow=!1,n.add(F),F}function Ev(n){const e=new Wt;return e.name="mid-ridges",e.add(of(n,{zFront:-3320,zBack:-3980,halfWidth:2100,baseY:-420,peak:1080,seed:11.3,cols:180,rows:14,valleyDepth:.34,valleyHalf:420,valleyX:0,snowLine:.46,rockCol:new Ye("#223a5c"),rockDeepCol:new Ye("#12233e"),rockWarmCol:new Ye("#5e4e48")})),e.add(of(n,{zFront:-4150,zBack:-5050,halfWidth:3300,baseY:-480,peak:1950,seed:27.8,cols:200,rows:16,valleyDepth:.3,valleyHalf:620,valleyX:30,snowLine:.36,rockCol:new Ye("#1f3659"),rockDeepCol:new Ye("#101f39"),rockWarmCol:new Ye("#6b5648")})),e}function Tv(){const n=document.createElement("canvas");n.width=n.height=256;const e=n.getContext("2d"),t=e.createRadialGradient(128,128,0,128,128,128);t.addColorStop(0,"rgba(255,248,232,0.95)"),t.addColorStop(.07,"rgba(255,236,200,0.55)"),t.addColorStop(.2,"rgba(255,216,160,0.16)"),t.addColorStop(.5,"rgba(255,200,140,0.035)"),t.addColorStop(1,"rgba(255,200,140,0)"),e.fillStyle=t,e.fillRect(0,0,256,256);const i=new mi(n);i.colorSpace=an;const s=new qf({map:i,color:16777215,blending:Zo,depthWrite:!1,depthTest:!0,transparent:!0,opacity:.62,fog:!1}),r=new ep(s);return r.scale.set(260,260,1),r.renderOrder=5,r.name="sun-flare",r}function Av(n,e){e.toneMapping=ha,e.toneMappingExposure=1.16,e.outputColorSpace=an,e.shadowMap.enabled=!0,e.shadowMap.type=Rr,n.fog=new yc(12178672,15e-5);const t=Mv();n.add(t),wv(n),Ev(n);const i=Tv();n.add(i);const s=new Vp(10668280,7571624,1.03);n.add(s);const r=new Nu(16771274,3.9);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.camera.near=20,r.shadow.camera.far=420,r.shadow.camera.left=-62,r.shadow.camera.right=62,r.shadow.camera.top=62,r.shadow.camera.bottom=-62,r.shadow.bias=-35e-5,r.shadow.normalBias=.05,r.shadow.camera.layers.enable(1),n.add(r),n.add(r.target);const o=new Nu(10273023,.28);o.position.set(120,70,160),n.add(o);const a={sky:t,sun:r,hemi:s,fill:o,sunFlare:i};return a.update=(l,c,u)=>{t.position.copy(c.position),t.material.uniforms.uTime.value=l;const f=u.x,h=u.y,p=u.z-12;r.target.position.set(f,h,p),r.position.set(f+wr.x*190,h+wr.y*190,p+wr.z*190),r.target.updateMatrixWorld(),i.position.copy(c.position).addScaledVector(wr,3600)},a.resize=(l,c)=>{i.scale.setScalar(260*Math.max(.6,c/900))},a}function Kr(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ut;l.morphTargetsRelative=a;let c=0;for(let u=0;u<n.length;++u){const f=n[u];let h=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in f.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(f.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0;const f=[];for(let h=0;h<n.length;++h){const p=n[h].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+u);u+=n[h].attributes.position.count}l.setIndex(f)}for(const u in r){const f=af(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){const p=[];for(let S=0;S<o[u].length;++S)p.push(o[u][S][h]);const g=af(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function af(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new mt(o,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const f=l/t;for(let h=0,p=u.count;h<p;h++)for(let g=0;g<t;g++){const S=u.getComponent(h,g);a.setComponent(h+f,g,S)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function Ko(n,e){const t=n.attributes.position,i=new Float32Array(t.count*3),s=new Ye;for(let r=0;r<t.count;r++)e(s,t.getX(r),t.getY(r),t.getZ(r),r),i[r*3]=s.r,i[r*3+1]=s.g,i[r*3+2]=s.b;return n.setAttribute("color",new mt(i,3)),n}function Rv(n,e,t,i,s){const o=new xs(e,t,9,2,!0),a=o.attributes.position,l=t/2;for(let c=0;c<a.count;c++){let u=a.getX(c),f=a.getY(c),h=a.getZ(c);if(Math.hypot(u,h)>.03){const g=Math.atan2(h,u),S=f<-l*.55?0:1,m=.72+.55*Yr(Math.cos(g)*2.7+s,Math.sin(g)*2.7+s*.37),d=.82+.36*Math.abs(Math.sin(g*2.5+s*1.7)),v=S===0?m*d:.78+.24*Yr(g*2+s,3.1);u*=v,h*=v,S===0&&(f-=t*(.12+.28*Math.abs(Math.sin(g*3+s*2.1)))*n())}a.setXYZ(c,u,f,h)}return o.translate(0,i,0),o.computeVertexNormals(),o}function il(n,e,t){const i=new Zr(e,0),s=i.attributes.position;for(let r=0;r<s.count;r++)s.setXYZ(r,s.getX(r)*(.85+n()*.35)*t,s.getY(r)*(.32+n()*.2)*t,s.getZ(r)*(.85+n()*.35)*t);return i.computeVertexNormals(),i}function sl(n){const e=Cs(n.seed),t=[],i=[],{tiers:s,trunkH:r,trunkR:o,greenA:a,greenB:l,snowDensity:c,droop:u}=n,f=new Xt(o*.55,o,r,6,2);f.translate(0,r*.5-.15,0);const h=f.attributes.position,p=new Float32Array(h.count*3),g=new Ye("#4a382c"),S=new Ye("#241b17");for(let x=0;x<h.count;x++){const y=g.clone().lerp(S,Ke(.6-h.getY(x)*.08,0,1));p[x*3]=y.r,p[x*3+1]=y.g,p[x*3+2]=y.b}f.setAttribute("color",new mt(p,3));const m=new Ye(a),d=new Ye(l),v=new Ye("#5d8f63");for(let x=0;x<s.length;x++){const y=s[x],F=Rv(e,y.r,y.h,y.y,n.seed+x*3.71);Ko(F,(U,P,O,I)=>{const L=Ke((O-(y.y-y.h*.6))/y.h,0,1),R=Ke(Math.hypot(P,I)/Math.max(.2,y.r),0,1);U.copy(m).lerp(d,Ke(L*.75+R*.35,0,1)),R>.82&&U.lerp(v,.35),L<.25&&U.multiplyScalar(.62)}),t.push(F);const C=Math.max(2,Math.round(y.r*2.4*c+e()*1.4));for(let U=0;U<C;U++){const P=e()*Math.PI*2,O=y.r*(.32+e()*.48),I=il(e,.42+e()*.34,.85+e()*.5),L=y.y+y.h*(.08+e()*.2)+(y.r-O)*.14;I.rotateY(e()*6.28),I.translate(Math.cos(P)*O,L,Math.sin(P)*O),i.push(I)}if(y.r>.75&&e()<.85){const U=e()*Math.PI*2,P=y.r*(.62+e()*.25),O=il(e,.3+e()*.22,.8+e()*.5);O.scale(.8,1.25,.8),O.translate(Math.cos(U)*P,y.y-y.h*.18,Math.sin(U)*P),i.push(O)}}const b=il(e,.42,1.25),M=s[s.length-1];b.translate(0,M.y+M.h*.42,0),i.push(b);const T=Kr(t,!1),A=Kr(i,!1);return{canopyGeo:T,snowGeo:A,trunkGeo:f}}function Cv(){const n=Cs(7733),e=[],t=new Xt(.07,.22,6.2,6,3);t.translate(0,3,0);const i=new Ye("#6a6258"),s=new Ye("#3a342f");Ko(t,(o,a,l)=>o.copy(s).lerp(i,Ke(l/6,0,1))),e.push(t);for(let o=0;o<5;o++){const a=.8+n()*1.5,l=new Xt(.025,.07,a,5,1);l.translate(0,a/2,0),l.rotateZ((.7+n()*.7)*(n()<.5?1:-1)),l.rotateY(n()*6.28),l.translate(0,2.2+n()*3.6,0),Ko(l,c=>c.copy(i).multiplyScalar(.8+n()*.3)),e.push(l)}const r=new Zr(.25,0);return r.scale(1.2,.45,1),r.translate(.45,4.6,.2),Ko(r,o=>o.set("#eef5ff")),{trunkGeo:Kr(e,!1),snowGeo:r}}function Pv(){const n=sl({seed:101.3,greenA:"#14382b",greenB:"#2f6147",trunkH:7.8,trunkR:.2,snowDensity:.95,droop:1,tiers:[{y:2.15,r:1.65,h:1.45},{y:3.15,r:1.5,h:1.4},{y:4.1,r:1.32,h:1.35},{y:5,r:1.12,h:1.3},{y:5.85,r:.92,h:1.2},{y:6.65,r:.7,h:1.1},{y:7.35,r:.48,h:1}]}),e=sl({seed:207.9,greenA:"#163a2d",greenB:"#356a4c",trunkH:6.8,trunkR:.24,snowDensity:1.15,droop:1.2,tiers:[{y:1.7,r:2.15,h:1.6},{y:2.65,r:2,h:1.55},{y:3.55,r:1.76,h:1.5},{y:4.4,r:1.5,h:1.4},{y:5.2,r:1.22,h:1.3},{y:5.95,r:.92,h:1.2},{y:6.55,r:.58,h:1.05}]}),t=sl({seed:311.4,greenA:"#1a4132",greenB:"#3c7354",trunkH:2.9,trunkR:.11,snowDensity:1.7,droop:.7,tiers:[{y:1.05,r:1.18,h:1.1},{y:1.72,r:.95,h:1},{y:2.3,r:.72,h:.9},{y:2.82,r:.46,h:.8}]}),i=Cv();return{tall:n,full:e,sapling:t,snag:i}}function Lv(n){const e=Cs(20260214),t=Pv(),i=new Ge({vertexColors:!0,roughness:.9,metalness:0,flatShading:!0}),s=new Ge({color:16777215,roughness:.72,metalness:0,flatShading:!0}),r=new Ge({vertexColors:!0,roughness:.95,metalness:0,flatShading:!0}),o=new Rs({color:16777215});function a(P){const I=[P.canopyGeo,P.snowGeo,P.trunkGeo].filter(Boolean).map(R=>{const B=R.index?R.toNonIndexed():R.clone(),W=new Ut;return W.setAttribute("position",B.attributes.position.clone()),B.dispose(),W}),L=Kr(I,!1);for(const R of I)R.dispose();return L.computeBoundingSphere(),L}const l={tall:a(t.tall),full:a(t.full),sapling:a(t.sapling),snag:a(t.snag)},c=120,u={tall:[],full:[],sapling:[],snag:[]},f=[];function h(P){return 40+9*Math.sin(P*.0028-.6)}function p(P,O,I=1.42){const L=$t(P),R=Math.abs(O);if(R<L*I)return!1;const B=Jt(P)+O;if(B<-240||B>240)return!1;const W=h(P);return!(O>W-6&&O<W+6||P>2100&&P<2420&&(P>2170&&P<2275&&O<-14&&O>-76||P>2100&&P<2235&&O>16&&O<74)||P<35&&R<L*1.9)}function g(P,O,I,L={}){const R=$t(P),B=Jt(P)+O,W=-P,k=gt(B,W),V=Math.abs(O)-R*1.42,K=V<4?.68+Ke(V/4,0,1)*.3:.98+Math.min(.45,(V-4)*.008);let se;I==="sapling"?se=.72+e()*.75:I==="snag"?se=.85+e()*.55:se=K*(.9+Math.pow(e(),1.4)*.65),L.hero&&(se=1.25+e()*.25);const xe=se*(.88+e()*.24);u[I].push({x:B,y:k-.12,z:W,rot:e()*Math.PI*2,tiltX:(e()-.5)*.07,tiltZ:(e()-.5)*.07,sx:xe,sy:se*(.92+e()*.22),sz:xe,shade:e()});const Z=O;Math.abs(Z)<R*2.35&&f.push({x:B,z:W,r:.48+se*.34,y:k})}function S(P){return P}for(let P=0;P<1250;P++){const O=-80+e()*(Lr+330),I=e()<.5?-1:1,L=$t(O),R=.3+Math.pow(e(),1.5)*9.5,B=I*(L*1.44+R);if(!p(O,B))continue;const W=e(),k=W<.42?"tall":W<.76?"full":W<.93?"sapling":"snag";g(O,B,k)}for(let P=0;P<2400;P++){const O=-110+e()*(Lr+420),I=e()<.5?-1:1,L=$t(O),R=I*(L*1.65+5+Math.pow(e(),1.25)*95);if(!p(O,R))continue;const B=e(),W=B<.46?"tall":B<.8?"full":B<.95?"sapling":"snag";g(O,R,W)}for(let P=0;P<1050;P++){const O=-120+e()*(Lr+520),I=e()<.5?-1:1,L=$t(O),R=I*(L*1.8+70+Math.pow(e(),1.1)*130);if(!p(O,R,1.6))continue;const B=e(),W=B<.55?"tall":B<.88?"full":"snag";g(O,R,W)}const m=[72,152,248,356,472,610,760,915,1060,1215,1370,1530,1690,1850,2010,2160];for(const P of m)for(const O of[-1,1]){const I=$t(P),L=O*(I*1.55+e()*3.5);p(P,L)&&g(P+e()*10,L,e()<.55?"tall":"full",{hero:!0})}const d=[],v=new tn,b=new Ye;let M=0;const T=240,A=480;function x(P){const O=u[P];if(!O.length)return;const I=t[P];M+=O.length;const L=new Map;for(const B of O){const W=`${Math.floor(B.x/T)},${Math.floor(B.z/A)}`;let k=L.get(W);k||L.set(W,k=[]),k.push(B)}for(const B of L.values()){const W=B.length,k=I.canopyGeo?new ci(I.canopyGeo,i,W):null,V=I.snowGeo?new ci(I.snowGeo,s,W):null,K=new ci(I.trunkGeo,r,W);for(let se=0;se<W;se++){const xe=B[se];if(v.position.set(xe.x,xe.y,xe.z),v.rotation.set(xe.tiltX,xe.rot,xe.tiltZ),v.scale.set(xe.sx,xe.sy,xe.sz),v.updateMatrix(),k&&(k.setMatrixAt(se,v.matrix),b.setHSL(.37+xe.shade*.05,.34+xe.shade*.2,.42+xe.shade*.16),k.setColorAt(se,b)),V){V.setMatrixAt(se,v.matrix);const Z=.9+xe.shade*.1;b.setRGB(Z*.93,Z*.96,Z),V.setColorAt(se,b)}K.setMatrixAt(se,v.matrix)}K.instanceMatrix.needsUpdate=!0,K.castShadow=!1,K.receiveShadow=!0,K.computeBoundingSphere(),d.push(K),n.add(K),k&&(k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0),k.castShadow=!1,k.receiveShadow=!0,k.name=`forest-canopy-${P}`,k.computeBoundingSphere(),d.push(k),n.add(k)),V&&(V.instanceMatrix.needsUpdate=!0,V.instanceColor&&(V.instanceColor.needsUpdate=!0),V.castShadow=!1,V.receiveShadow=!0,V.name=`forest-snow-${P}`,V.computeBoundingSphere(),d.push(V),n.add(V))}const R=new Map;for(const B of O){const W=`${Math.floor(B.x/c)},${Math.floor(B.z/c)}`;let k=R.get(W);k||R.set(W,k=[]),k.push(B)}for(const B of R.values()){const W=new ci(l[P],o,B.length);for(let k=0;k<B.length;k++){const V=B[k];v.position.set(V.x,V.y,V.z),v.rotation.set(V.tiltX,V.rot,V.tiltZ),v.scale.set(V.sx,V.sy,V.sz),v.updateMatrix(),W.setMatrixAt(k,v.matrix)}W.instanceMatrix.needsUpdate=!0,W.castShadow=!0,W.receiveShadow=!1,W.layers.set(1),W.name=`forest-shadow-${P}`,W.computeBoundingSphere(),n.add(W)}}x("tall"),x("full"),x("sapling"),x("snag");const y=new Map,F=24;for(const P of f){const O=Math.floor(P.x/F),I=Math.floor(P.z/F),L=O+","+I;let R=y.get(L);R||y.set(L,R=[]),R.push(P)}const C=[];function U(P,O){C.length=0;const I=Math.floor(P/F),L=Math.floor(O/F);for(let R=I-1;R<=I+1;R++)for(let B=L-1;B<=L+1;B++){const W=y.get(R+","+B);W&&C.push(...W)}return C}return{count:M,colliders:f,nearColliders:U,meshes:d}}function Dv(n){return!!(n.map||n.alphaMap||n.aoMap||n.bumpMap||n.displacementMap||n.emissiveMap||n.envMap||n.lightMap||n.metalnessMap||n.normalMap||n.roughnessMap||n.specularMap)}function $n(n,e={}){if(!n)return 0;n.updateWorldMatrix(!0,!0);const t=new Pt().copy(n.matrixWorld).invert(),i=new Map,s=[];n.traverse(a=>{if(!a.isMesh||a.isInstancedMesh||a.userData.noMerge||Array.isArray(a.material))return;const l=a.material;!l||l.transparent||l.isShaderMaterial||(l.isMeshStandardMaterial||l.isMeshBasicMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial||l.isMeshPhysicalMaterial)&&a.visible&&s.push(a)});const r=new Pt;for(const a of s){r.multiplyMatrices(t,a.matrixWorld);const l=`${a.material.uuid}|${a.castShadow?1:0}|${a.receiveShadow?1:0}|${a.renderOrder}`;let c=i.get(l);c||(c={material:a.material,castShadow:a.castShadow,receiveShadow:a.receiveShadow,renderOrder:a.renderOrder,meshes:[],matrices:[]},i.set(l,c)),c.meshes.push(a),c.matrices.push(r.clone())}let o=0;for(const a of i.values()){if(a.meshes.length<2)continue;const l=a.material,c=Dv(l),u=!!l.vertexColors,f=[];for(let g=0;g<a.meshes.length;g++){let m=a.meshes[g].geometry.clone();if(m.applyMatrix4(a.matrices[g]),m.index){const b=m.toNonIndexed();m.dispose(),m=b}m.attributes.normal||m.computeVertexNormals();const d=m.attributes.position.count,v=new Ut;if(v.setAttribute("position",m.attributes.position),v.setAttribute("normal",m.attributes.normal),c&&v.setAttribute("uv",m.attributes.uv||new Et(new Float32Array(d*2),2)),u)if(m.attributes.color)v.setAttribute("color",m.attributes.color);else{const b=new Float32Array(d*3);b.fill(1),v.setAttribute("color",new Et(b,3))}m.dispose(),f.push(v)}const h=Kr(f,!1);for(const g of f)g.dispose();if(!h)continue;h.computeBoundingSphere(),h.computeBoundingBox();const p=new ne(h,l);p.castShadow=a.castShadow,p.receiveShadow=a.receiveShadow,p.renderOrder=a.renderOrder,p.name=e.name?`${e.name}-merged`:"merged-static",p.frustumCulled=!0,n.add(p);for(const g of a.meshes)g.parent&&g.parent.remove(g),o++}if(e.prune!==!1){const a=[];n.traverse(l=>{l!==n&&l.isGroup&&l.children.length===0&&a.push(l)});for(const l of a)l.parent&&l.parent.remove(l)}return o}const rl=11,ua=1.75,Ah=14.2;function Iv(n){return un===2?$t(n)+18+4.5*Math.sin(n*.0028-.6):40+9*Math.sin(n*.0028-.6)}function Oo(n){const e=Jt(n)+Iv(n),t=-n;return new z(e,gt(e,t),t)}function Nv(n){const e=new Wt,t=Ah,i=1.7,s=.62,r=new Xt(.085,.12,1,6),o=[[-1,-1],[1,-1],[1,1],[-1,1]];for(const[S,m]of o){const d=new z(S*i,0,m*i),b=new z(S*s,t,m*s).clone().sub(d),M=b.length(),T=new ne(r,n.steel);T.scale.y=M,T.position.copy(d).addScaledVector(b,.5),T.quaternion.setFromUnitVectors(new z(0,1,0),b.normalize()),T.castShadow=!0,e.add(T)}const a=new Xt(.04,.04,1,5),l=4;for(let S=0;S<l;S++){const m=S/l*t,d=(S+1)/l*t,v=qe(i,s,m/t),b=qe(i,s,d/t);for(let M=0;M<4;M++){const T=M*(Math.PI/2),A=T+Math.PI/2,x=new z(Math.cos(T)*v,m,Math.sin(T)*v),y=new z(Math.cos(A)*b,d,Math.sin(A)*b),F=new z(Math.cos(A)*v,m,Math.sin(A)*v),C=new z(Math.cos(T)*b,d,Math.sin(T)*b);for(const[U,P]of[[x,y],[F,C]]){const O=P.clone().sub(U),I=new ne(a,n.steelDark);I.scale.y=O.length(),I.position.copy(U).addScaledVector(O,.5),I.quaternion.setFromUnitVectors(new z(0,1,0),O.normalize()),e.add(I)}}}const c=new ne(new ot(4.6,.26,.34),n.steel);c.position.y=t+.2,c.castShadow=!0,e.add(c);const u=new ne(new ot(4.9,.12,.46),n.orange);u.position.y=t+.38,e.add(u);const f=new Xt(.32,.32,.16,12);f.rotateX(Math.PI/2);for(const S of[-1,1]){const m=new ne(new ot(.16,.12,2.3),n.steelDark);m.position.set(S*ua,t+.06,0),e.add(m);for(let d=-1;d<=1;d++){const v=new ne(f,n.steelDark);v.position.set(S*ua,t-.16,d*.72),e.add(v);const b=new ne(new di(.3,.055,6,14),n.orange);b.position.copy(v.position),e.add(b)}}const h=new ne(new ot(3.4,.9,3.4),n.concrete);h.position.y=.25,h.receiveShadow=!0,e.add(h);const p=new Xt(.32,.36,1.5,8);for(const[S,m]of o){const d=new ne(p,n.pad);d.position.set(S*i,.9,m*i),e.add(d)}const g=new ne(new Tn(.13,8,8),n.lamp);return g.position.set(0,t+.62,0),e.add(g),$n(e,{name:"lift-tower"}),e}const Rh=3.15,Ch=-Rh-.75;function Uv(n){const e=new Wt,t=Rh,i=new ne(new Xt(.045,.055,t,6),n.steelDark);i.position.y=-t/2,e.add(i);const s=new ne(new ot(.34,.18,.26),n.steelDark);e.add(s);const r=new ne(new ot(.08,1.15,.08),n.steelDark);r.position.set(0,-t-.1,.42),r.rotation.x=-.72,e.add(r);const o=Ch,a=new ne(new ot(2.15,.12,.68),n.chairSeat);a.position.set(0,o,.62),a.castShadow=!0,e.add(a);const l=new ne(new ot(2.15,.78,.1),n.chairSeat);l.position.set(0,o+.4,.3),l.rotation.x=.12,l.castShadow=!0,e.add(l);for(const f of[-1,1]){const h=new ne(new ot(.07,.07,.9),n.steelDark);h.position.set(f*1.04,o+.36,.62),e.add(h);const p=new ne(new Xt(.035,.035,.75,5),n.steelDark);p.position.set(f*1.04,o-.28,.96),e.add(p)}const c=new ne(new Xt(.04,.04,2.1,6),n.steelDark);c.rotation.z=Math.PI/2,c.position.set(0,o-.62,.96),e.add(c);const u=new ne(new ot(1.95,.05,.5),n.snow);return u.position.set(0,o+.08,.66),e.add(u),$n(e,{name:"lift-chair-base"}),e}function Fv(n,e){const t=Ch,i=new ts(.25,.5,4,8);i.rotateX(.1),i.translate(0,t+.72,.56);const s=new ot(.46,.5,.5);s.rotateX(.7),s.translate(0,t+.38,.8);const r=new Tn(.19,10,8);r.translate(0,t+1.3,.5);const o=new ot(.3,.1,.1);o.translate(0,t+1.32,.66);const a=new Ge({color:16777215,roughness:.7});return{bodyGeo:i,legsGeo:s,headGeo:r,goggleGeo:o,jacketMat:a,pantsMat:e.pants,goggleMat:n.orange}}function Ov(n){const e=Cs(7721),t={steel:new Ge({color:13226974,roughness:.52,metalness:.28}),steelDark:new Ge({color:5924470,roughness:.58,metalness:.32}),orange:new Ge({color:16738847,roughness:.55,metalness:.2}),concrete:new Ge({color:10134445,roughness:.95}),pad:new Ge({color:15221550,roughness:.8}),chairSeat:new Ge({color:14039594,roughness:.7}),snow:new Ge({color:15923199,roughness:.8}),lamp:new Ge({color:16773552,emissive:16763210,emissiveIntensity:1.6,roughness:.4}),cable:new Ge({color:2764856,roughness:.45,metalness:.8})},i=[16734774,2858484,16765503,2279818,16727435],s={jackets:i.map(X=>new Ge({color:X,roughness:.7})),pants:new Ge({color:1844275,roughness:.8})},r=new Wt;r.name="ski-lift";const o=[],l=Nv(t).children.map(X=>{const te=new ci(X.geometry,X.material,rl);return te.castShadow=X.castShadow,te.receiveShadow=X.receiveShadow,te.frustumCulled=!1,te.name="lift-tower-instances",r.add(te),te}),c=new tn;for(let X=0;X<rl;X++){const te=-40+X*((Lr+120)/(rl-1)),D=Oo(te),pe=te+20,Ee=Oo(pe).clone().sub(D).setY(0).normalize(),ie=Math.atan2(Ee.x,Ee.z);c.position.copy(D),c.rotation.set(0,ie+Math.PI,0),c.scale.set(1,1,1),c.updateMatrix();for(const Ve of l)Ve.setMatrixAt(X,c.matrix);o.push({t:te,base:D,top:D.clone().add(new z(0,Ah,0)),yaw:ie})}for(const X of l)X.instanceMatrix.needsUpdate=!0,X.computeBoundingSphere();const u=[],f=[],h=1.6;for(let X=0;X<o.length-1;X++){const te=o[X],D=o[X+1],pe=D.base.clone().sub(te.base).setY(0).normalize(),le=new z(pe.z,0,-pe.x),Ee=8;for(let ie=0;ie<=Ee;ie++){if(X>0&&ie===0)continue;const Ve=ie/Ee,ze=te.top.clone().lerp(D.top,Ve);ze.y-=Math.sin(Ve*Math.PI)*h,u.push(ze.clone().addScaledVector(le,ua)),f.push(ze.clone().addScaledVector(le,-ua))}}const p=new ra(u,!1,"catmullrom",.35),g=new ra(f,!1,"catmullrom",.35),S=new Wr(p,360,.065,5,!1),m=new Wr(g,360,.065,5,!1),d=new ne(S,t.cable),v=new ne(m,t.cable);d.frustumCulled=!1,v.frustumCulled=!1,r.add(d,v);const b=28,M=[];let T=0;for(let X=0;X<b;X++){const te=X%2===0?0:1,D=e()<.55;let pe=0,le=0;D&&(pe=Math.floor(e()*i.length),le=(e()-.5)*1.1),M.push({side:te,phase:X/b*2+e()*.02,withRider:D,jacketIndex:pe,bodyX:le,riderIndex:D?T++:-1})}const x=Uv(t).children.map(X=>{const te=new ci(X.geometry,X.material,b);return te.castShadow=X.castShadow,te.receiveShadow=X.receiveShadow,te.frustumCulled=!1,te.name="lift-chair-instances",r.add(te),te}),y=Fv(t,s),F=[];if(T>0){const X=new ci(y.bodyGeo,y.jacketMat,T),te=new ci(y.legsGeo,y.pantsMat,T),D=new ci(y.headGeo,y.pantsMat,T),pe=new ci(y.goggleGeo,y.goggleMat,T);for(const Ee of[X,te,D,pe])Ee.castShadow=!1,Ee.receiveShadow=!1,Ee.frustumCulled=!1,Ee.name="lift-rider-instances",F.push(Ee),r.add(Ee);const le=new Ye;for(const Ee of M)Ee.withRider&&(le.set(i[Ee.jacketIndex]),X.setColorAt(Ee.riderIndex,le));X.instanceColor&&(X.instanceColor.needsUpdate=!0)}const C=new z,U=new z,P=new tn,O=new Pt,I=new Pt;function L(X){for(let D=0;D<M.length;D++){const pe=M[D];let le=(pe.phase+X*.0115)%1;const Ee=pe.side===0?p:g,ie=pe.side===0?1-le:le;Ee.getPointAt(ie,C),Ee.getTangentAt(ie,U),pe.side===0&&U.negate();const Ve=Math.atan2(U.x,U.z);P.position.copy(C),P.rotation.set(0,Ve,0),P.scale.set(1,1,1),P.updateMatrix();for(const ze of x)ze.setMatrixAt(D,P.matrix);if(pe.withRider){I.makeTranslation(pe.bodyX,0,0),O.multiplyMatrices(P.matrix,I);for(const ze of F)ze.setMatrixAt(pe.riderIndex,O)}}for(const D of x)D.instanceMatrix.needsUpdate=!0;for(const D of F)D.instanceMatrix.needsUpdate=!0}n.add(r);const R=It-44,B=Oo(R),W=new Wt,k=new Ge({color:3095111,roughness:.6,metalness:.4}),V=new Ge({color:10246709,roughness:.85}),K=new Ge({color:7322111,roughness:.15,metalness:.2,transparent:!0,opacity:.55}),se=new ne(new ot(18,1,12),t.concrete);se.position.y=.2,W.add(se);for(const X of[-7.5,7.5])for(const te of[-4.5,4.5]){const D=new ne(new ot(.6,11.2,.6),V);D.position.set(X,6,te),D.castShadow=!0,W.add(D)}const xe=new ne(new xs(12.5,4.6,4),k);xe.rotation.y=Math.PI/4,xe.scale.set(1.15,1,.78),xe.position.y=13.2,xe.castShadow=!0,W.add(xe);const Z=new ne(new xs(12.2,1.2,4),t.snow);Z.rotation.y=Math.PI/4,Z.scale.set(1.15,1,.78),Z.position.y=15.1,W.add(Z);const be=new ne(new ot(17.4,.5,11.6),t.orange);be.position.set(0,11,0),W.add(be);const Ae=new ne(new ot(15,6.6,.4),V);Ae.position.set(0,3.8,-5.2),W.add(Ae);const he=new ne(new ot(13,4.4,.15),K);he.position.set(0,4.1,-4.95),W.add(he);const ve=new ne(new di(2.1,.18,8,24),t.orange);ve.position.set(0,5,0),ve.rotation.y=Math.PI/2,W.add(ve);const Ie=new ne(new Xt(.25,.35,4.2,8),t.steelDark);Ie.position.set(0,2.8,0),W.add(Ie);const at=document.createElement("canvas");at.width=1024,at.height=160;const We=at.getContext("2d");We.fillStyle="#111923",We.fillRect(0,0,1024,160),We.strokeStyle="#ff7a1a",We.lineWidth=10,We.strokeRect(8,8,1008,144),We.fillStyle="#fff4df",We.font="italic 900 96px Arial Black, Arial, sans-serif",We.textAlign="center",We.textBaseline="middle",We.fillText("APEX EXPRESS",512,86);const lt=new mi(at);lt.colorSpace=an;const it=new Ge({map:lt,roughness:.6,emissive:3351057,emissiveIntensity:.3}),de=new ne(new dn(13,2.05),it);de.position.set(0,7.6,4.75),W.add(de),W.position.copy(B),W.rotation.y=-Math.PI/2+.12,$n(W,{name:"lift-station"}),r.add(W);const Te=Oo(-55),Oe=new Wt,Ne=new ne(new ot(12,1,9),t.concrete);Ne.position.y=.2,Oe.add(Ne);for(const X of[-4.5,4.5]){const te=new ne(new ot(.55,6.2,.55),V);te.position.set(X,3.5,0),Oe.add(te)}const je=new ne(new xs(9,3.4,4),k);je.rotation.y=Math.PI/4,je.scale.set(1.2,1,.8),je.position.y=8.1,Oe.add(je);const He=new ne(new xs(8.8,1,4),t.snow);He.rotation.y=Math.PI/4,He.scale.set(1.2,1,.8),He.position.y=9.65,Oe.add(He);const j=new ne(new di(1.8,.16,8,22),t.orange);return j.position.set(0,4.6,0),j.rotation.y=Math.PI/2,Oe.add(j),Oe.position.copy(Te),Oe.rotation.y=-Math.PI/2+.12,$n(Oe,{name:"lift-top-station"}),r.add(Oe),L(0),{group:r,update:L,towers:o,curveA:p,curveB:g,stationBase:B,topBase:Te}}function Jr(n,e={}){const{width:t=1024,height:i=192,bg:s="#0b1522",bg2:r="#142b45",fg:o="#ffffff",accent:a="#ff7a1a",font:l="italic 900 104px Arial Black, Arial, sans-serif",sub:c=""}=e,u=document.createElement("canvas");u.width=t,u.height=i;const f=u.getContext("2d"),h=f.createLinearGradient(0,0,t,i);h.addColorStop(0,s),h.addColorStop(1,r),f.fillStyle=h,f.fillRect(0,0,t,i),f.fillStyle=a,f.fillRect(0,0,t,12),f.fillRect(0,i-12,t,12),f.globalAlpha=.18,f.fillStyle=a;for(let g=-i;g<t;g+=64)f.beginPath(),f.moveTo(g,i),f.lineTo(g+24,i),f.lineTo(g+24+i,0),f.lineTo(g+i,0),f.closePath(),f.fill();f.globalAlpha=1,f.fillStyle=o,f.font=l,f.textAlign="center",f.textBaseline="middle",f.shadowColor="rgba(0,0,0,0.45)",f.shadowBlur=14,f.fillText(n,t/2,c?i*.44:i*.52),f.shadowBlur=0,c&&(f.fillStyle=a,f.font="700 30px Arial, sans-serif",f.fillText(c,t/2,i*.8));const p=new mi(u);return p.colorSpace=an,p.anisotropy=8,p}function Bv(){const n=document.createElement("canvas");n.width=512,n.height=128;const e=n.getContext("2d"),t=16,i=n.width/t;for(let r=0;r<2;r++)for(let o=0;o<t;o++)e.fillStyle=(o+r)%2===0?"#f7fbff":"#111820",e.fillRect(o*i,r*64,i,64);const s=new mi(n);return s.colorSpace=an,s}function lf(n,e,t={}){const{title:i,sub:s,accent:r="#ff7a1a",bannerBg:o="#0b1522"}=t,a=$t(e)*2+6,l=Jt(e),c=-e,u=gt(l-a/2,c),f=gt(l+a/2,c),h=gt(l,c),p=new Wt,g=new Ge({color:2963783,roughness:.45,metalness:.7}),S=new Ge({color:r,roughness:.5,metalness:.2,emissive:r,emissiveIntensity:.25}),m=new Ge({color:10332082,roughness:.9}),d=9.2;for(const x of[-1,1]){const y=l+x*(a/2),F=x<0?u:f,C=new Wt;for(const P of[-.55,.55])for(const O of[-.55,.55]){const I=new ne(new Xt(.11,.14,d,7),g);I.position.set(P,d/2,O),I.castShadow=!0,C.add(I)}for(let P=0;P<6;P++){const O=P/6*d,I=new ne(new ot(1.3,.1,.1),S);I.position.set(0,O+.4,.57),C.add(I);const L=I.clone();L.position.z=-.57,C.add(L);const R=new ne(new ot(.1,.1,1.3),S);R.position.set(.57,O+.4,0),C.add(R);const B=R.clone();B.position.x=-.57,C.add(B)}const U=new ne(new ot(2.6,.9,2.6),m);U.position.y=.3,C.add(U),C.position.set(y,F-.2,c),p.add(C)}const v=new ne(new ot(a+1.6,.8,1.1),g);v.position.set(l,h+d+.5,c),v.castShadow=!0,p.add(v);const b=new ne(new ot(a+1.8,.16,1.2),S);b.position.set(l,h+d+.95,c),p.add(b);const M=Jr(i,{bg:o,bg2:"#16324e",accent:r,sub:s,width:1536,height:256}),T=new Ge({map:M,roughness:.65,metalness:0,emissive:16777215,emissiveMap:M,emissiveIntensity:.18,side:Zt}),A=new ne(new dn(a-2.2,3.1),T);A.position.set(l,h+d-1.25,c+.12),p.add(A);for(const x of[d-2.72,d+.2]){const y=new ne(new Xt(.06,.06,a-2,6),g);y.rotation.z=Math.PI/2,y.position.set(l,h+x,c+.06),p.add(y)}return $n(p,{name:"truss-arch"}),n.add(p),p}function zv(n,e,t,i,s){const r=$t(t),o=Ke(r*.45,3.2,6.2),a=Ke(i,-(r-o-.4),r-o-.4),l=wi(t,a),c=new Wt,u=e%2===0?1496831:16742938,f=e%2===0?16742938:1496831,h=new Ge({color:u,roughness:.4,metalness:.15,emissive:u,emissiveIntensity:.5}),p=new Ge({color:f,roughness:.4,metalness:.15,emissive:f,emissiveIntensity:.35});for(const v of[-1,1]){const b=l.x+v*o,M=gt(b,l.z),T=new ne(new Xt(.55,.72,4.8,10),v<0?h:p);T.position.set(b,M+2.3,l.z),T.castShadow=!0,c.add(T);const A=new ne(new Tn(.58,10,8),s.white);A.position.set(b,M+4.7,l.z),c.add(A);const x=new ne(new di(.78,.12,6,14),s.white);x.rotation.x=Math.PI/2,x.position.set(b,M+1.2,l.z),c.add(x)}const g=Jr(`GATE ${String(e+1).padStart(2,"0")}`,{width:768,height:160,bg:"#0a1624",bg2:"#143452",accent:e%2===0?"#16d6ff":"#ff7a1a",font:"italic 900 88px Arial Black, Arial, sans-serif",sub:"+4 SEC   +BOOST"}),S=new Ge({map:g,side:Zt,roughness:.6,emissive:16777215,emissiveMap:g,emissiveIntensity:.28}),m=new ne(new dn(o*2-.8,1.5),S);m.position.set(l.x,l.y+4.6,l.z),c.add(m);const d=new Rs({color:u,transparent:!0,opacity:.85,side:Zt,depthWrite:!1});for(let v=0;v<2;v++){const b=new ne(new dn(5.2,.5),d);b.rotation.x=-Math.PI/2;const M=l.z+1.6+v*1.1;b.position.set(l.x,gt(l.x,M)+.06,M),c.add(b)}return $n(c,{name:"gate"}),n.add(c),{t,x:l.x,half:o,group:c,banner:m,collected:!1,index:e}}function kv(n,e,t,i,s){const l=Jt(t)+i,c=-(t-13/2),u=-(t+13/2),f=14,h=9,p=[],g=[],S=[],m=new Ye("#fff8ec"),d=new Ye("#d6e8ff"),v=new Ye("#b9d4f2"),b=new Ye;for(let k=0;k<=f;k++){const V=k/f,K=qe(c,u,V),se=Math.pow(V,1.28)*3;for(let xe=0;xe<=h;xe++){const Z=xe/h*2-1,be=Math.abs(Z),Ae=l+Z*9.2*.5,he=gt(Ae,K),ve=se*(1-.16*be*be),Ie=Math.pow(be,3.2)*.95*Math.pow(V,1.45);p.push(Ae,he+ve+Ie,K),b.copy(m).lerp(d,Math.min(1,V*.75+be*.25)),be>.82&&b.lerp(v,.45),g.push(b.r,b.g,b.b)}}for(let k=0;k<f;k++)for(let V=0;V<h;V++){const K=k*(h+1)+V,se=K+1,xe=K+h+1,Z=xe+1;S.push(K,se,xe,se,Z,xe)}const M=p.length/3;for(let k=0;k<=f;k++){const V=k/f,K=qe(c,u,V),se=l-9.2*.5,xe=l+9.2*.5;p.push(se,gt(se,K)-.06,K),p.push(xe,gt(xe,K)-.06,K),g.push(v.r,v.g,v.b,v.r,v.g,v.b)}for(let k=0;k<f;k++){const V=k*(h+1),K=V+h,se=(k+1)*(h+1),xe=se+h,Z=M+k*2,be=Z+1,Ae=M+(k+1)*2,he=Ae+1;S.push(V,Z,se,se,Z,Ae),S.push(K,xe,be,xe,he,be)}const T=new Ut;T.setAttribute("position",new Et(p,3)),T.setAttribute("color",new Et(g,3)),T.setIndex(S),T.computeVertexNormals();const A=new Ge({vertexColors:!0,roughness:.78,metalness:0,side:Zt}),x=new ne(T,A);x.castShadow=!0,x.receiveShadow=!0,n.add(x);const y=new Wt,F=new Ge({color:16742938,roughness:.5,metalness:.2,emissive:16733440,emissiveIntensity:.25}),C=new Ge({color:2305080,roughness:.5,metalness:.5}),U=new Ge({color:16742938,side:Zt,roughness:.7}),P=new Ge({color:1496831,side:Zt,roughness:.7}),O=new ne(new ot(9.2*.9,.15,.2),F);O.position.set(l,gt(l,u)+3+.1,u+.02),O.castShadow=!0,y.add(O);for(const k of[-1,1]){const V=l+k*5.05,K=u+.35,se=gt(V,K),xe=new ne(new Xt(.06,.08,2.5,6),C);xe.position.set(V,se+1.25,K),xe.castShadow=!0,y.add(xe);const Z=new ne(new dn(.95,.56),k<0?U:P);Z.position.set(V+k*-.5,se+2.05,K),Z.rotation.y=Math.PI/2+.12,y.add(Z)}const I=Jr("KICKER",{width:512,height:140,bg:"#ff7a1a",bg2:"#e14e00",fg:"#ffffff",accent:"#ffffff",font:"italic 900 84px Arial Black, Arial, sans-serif"}),L=l+9.2*.5+1.25,R=c+1,B=gt(L,R),W=new ne(new dn(2.1,.6),new Ge({map:I,side:Zt,roughness:.7,emissive:16777215,emissiveMap:I,emissiveIntensity:.22}));W.position.set(L,B+1.75,R),W.rotation.y=-.2,y.add(W);for(const k of[-.8,.8]){const V=new ne(new ot(.07,1.7,.07),C);V.position.set(L+k*Math.cos(-.2),B+.85,R+k*Math.sin(.2)),y.add(V)}return $n(y,{name:"kicker"}),n.add(y),{t,x:l,half:9.2*.46,width:9.2,length:13,lip:3,zLip:u,launchT:t+13/2-.9,group:y,index:e}}function Gv(n,e,t,i,s,r){const o=new Wt,a=t+i,l=.62,c=new Ge({color:e%2?16765503:16742938,roughness:.32,metalness:.75,emissive:e%2?4861952:4856832,emissiveIntensity:.35}),u=new Ge({color:2765631,roughness:.5,metalness:.7}),f=8,h=[];for(let T=0;T<=f;T++){const A=t+T/f*i,x=wi(A,s+Math.sin(A*.02+e)*.7);x.y+=l,h.push(new z(x.x,x.y,x.z))}const p=new ra(h),g=new ne(new Wr(p,28,.085,7,!1),c);g.castShadow=!0,o.add(g);for(let T=0;T<f;T++){const A=h[T],x=h[T+1],y=A.clone().lerp(x,.5),F=A.distanceTo(x),C=new ne(new ot(.16,.14,F+.04),c);if(C.position.copy(y),C.lookAt(x),C.castShadow=!0,o.add(C),T%2===0){const U=gt(y.x,y.z),P=new ne(new ot(.13,l+.1,.13),u);P.position.set(y.x,U+l/2,y.z),P.castShadow=!0,o.add(P);const O=new ne(new ot(.9,.1,.25),u);O.position.set(y.x,U+.05,y.z),o.add(O)}}const S=T=>Jt(T)+s+Math.sin(T*.02+e)*.7,m=new Ge({color:16775404,roughness:.78,side:Zt});function d(T,A,x,y,F){const C=-T,U=-A,P=S(T),O=S(A),I=gt(P,C),L=gt(O,U),R=x*.5,B=[P-R,I+y,C,P+R,I+y,C,O-R,L+F,U,O+R,L+F,U,O-R,L-.05,U,O+R,L-.05,U],W=[0,1,2,1,3,2,2,3,4,3,5,4,0,2,4,1,5,3],k=new Ut;k.setAttribute("position",new Et(B,3)),k.setIndex(W),k.computeVertexNormals();const V=new ne(k,m);V.castShadow=!0,V.receiveShadow=!0,o.add(V)}d(t-2.3,t+.1,1.9,.06,l+.03),d(a-.1,a+2.4,1.9,l+.03,.05);const v=Jr("RAIL",{width:512,height:140,bg:"#0b1522",bg2:"#1d3a57",fg:"#ffd23f",accent:"#ffd23f",font:"italic 900 88px Arial Black, Arial, sans-serif"}),b=new ne(new dn(1.65,.46),new Ge({map:v,side:Zt,roughness:.6,emissive:16777215,emissiveMap:v,emissiveIntensity:.22})),M=wi(t-5.2,s+2.3);b.position.set(M.x,M.y+1.45,M.z),b.rotation.y=.22,o.add(b);for(const T of[-.65,.65]){const A=new ne(new ot(.06,1.35,.06),u);A.position.set(M.x+T,M.y+.68,M.z),o.add(A)}return $n(o,{name:"rail"}),n.add(o),{tStart:t,tEnd:t+i,lateral:s,height:l,group:o,index:e,xAt:S}}function Hv(n){const t=un===2?-($t(2226)+21):-43,i=wi(2226,t),s=new Wt,r=new Ge({color:8013095,roughness:.85}),o=new Ge({color:3810584,roughness:.9}),a=new Ge({color:8160140,roughness:.95}),l=new Ge({color:16120319,roughness:.8}),c=new Ge({color:16762478,emissive:16753978,emissiveIntensity:1.7,roughness:.25}),u=new Ge({color:3023388,roughness:.8}),f=new ne(new ot(20,2.2,12),a);f.position.y=1.1,f.castShadow=!0,f.receiveShadow=!0,s.add(f);const h=new ne(new ot(18,6.2,10),r);h.position.y=5,h.castShadow=!0,h.receiveShadow=!0,s.add(h);const p=new ne(new ot(19.4,.3,2.2),o);p.position.set(0,5.4,6),s.add(p);for(let P=-9;P<=9;P+=1.5){const O=new ne(new ot(.12,1.1,.12),o);O.position.set(P,6,7),s.add(O)}const g=new ne(new ot(19,.14,.14),o);g.position.set(0,6.55,7),s.add(g);const S=new aa;S.moveTo(-12,0),S.lineTo(12,0),S.lineTo(0,5.2),S.closePath();const m=new Vr(S,{depth:16,bevelEnabled:!1});m.translate(0,0,-8);const d=new ne(m,u);d.position.set(0,8.1,0),d.castShadow=!0,s.add(d);const v=new aa;v.moveTo(-12.6,.2),v.lineTo(12.6,.2),v.lineTo(0,5.6),v.closePath();const b=new Vr(v,{depth:16.8,bevelEnabled:!1});b.translate(0,0,-8.4);const M=new ne(b,l);M.position.set(0,8.5,0),M.scale.set(1.01,.42,1.01),M.castShadow=!0,s.add(M);const T=new ne(new ot(1.4,5.5,1.4),a);T.position.set(6,11.4,-1.5),T.castShadow=!0,s.add(T);const A=new ne(new Tn(1,8,8),new Rs({color:14674162,transparent:!0,opacity:.25,depthWrite:!1}));A.position.set(6.3,14.7,-1.5),s.add(A);const x=new dn(2.2,2.8);for(let P=-6.4;P<=6.4;P+=3.2){const O=new ne(x,c);O.position.set(P,4.4,5.08),s.add(O);const I=new ne(new dn(1.8,1.3),c);I.position.set(P,8,5.05),s.add(I);for(const L of[-1.35,1.35]){const R=new ne(new ot(.35,3,.12),o);R.position.set(P+L,4.4,5.1),s.add(R)}}const y=new ne(new ot(2.6,3.8,.25),o);y.position.set(0,3.1,5.15),s.add(y);const F=new Xp(16757854,90,36,2);F.position.set(0,6,8.5),s.add(F);const C=new ne(new ot(20,.5,6),r);C.position.set(0,1.5,9),C.receiveShadow=!0,s.add(C);const U=gt(i.x,i.z);return s.position.set(i.x,U-.8,i.z),s.rotation.y=.72,s.scale.setScalar(1.12),$n(s,{name:"lodge"}),n.add(s),s}function Vv(n){const e=new Wt,t=Cs(5521),i=[new Ge({color:16738842,roughness:.65}),new Ge({color:1740768,roughness:.65})],s=new Ge({color:16054783,roughness:.8}),r=new Ge({color:2239286,roughness:.7}),o=[16734762,1496831,16765503,3073702,16727435,16054783,9399295,1740768],a=[14856588,13011551,9263675,15780264],l=o.map(d=>new Ge({color:d,roughness:.75})),c=o.map(d=>new Ge({color:d,roughness:.7})),u=[1778480,2963012].map(d=>new Ge({color:d,roughness:.85})),f=a.map(d=>new Ge({color:d,roughness:.8}));for(let d=It-42;d<=It+34;d+=3.4)for(const v of[-1,1]){if(v>0&&d>It-78&&d<It+6)continue;const b=$t(d),M=wi(d,v*(b+1.7)),T=new ne(new ot(.24,.86,3.1),i[Math.round(d/3.4)%2===0?0:1]);T.position.set(M.x,M.y+.5,M.z),T.rotation.y=Math.atan2(Jt(d+1)-Jt(d-1),2),T.castShadow=!0,e.add(T);const A=new ne(new ot(.32,.09,3.12),s);A.position.set(M.x,M.y+.97,M.z),A.rotation.y=T.rotation.y,e.add(A)}const h=new ts(.22,.46,3,7),p=new Tn(.16,8,7),g=new ot(.36,.62,.3),S=new ts(.06,.34,3,5);for(let d=0;d<34;d++){const v=d%2===0?-1:1,b=It-38+t()*66;if(v>0&&b<It+5)continue;const M=$t(b),T=v*(M+3.1+t()*3.8),A=wi(b,T),x=new Wt,y=l[Math.floor(t()*l.length)],F=u[t()<.5?0:1],C=f[Math.floor(t()*f.length)],U=new ne(g,F);U.position.y=.36,x.add(U);const P=new ne(h,y);P.position.y=1.08,P.castShadow=!0,x.add(P);const O=new ne(p,t()<.55?c[Math.floor(t()*c.length)]:C);if(O.position.y=1.66,x.add(O),t()<.55)for(const R of[-1,1]){const B=new ne(S,y);B.position.set(R*.28,1.55+t()*.1,0),B.rotation.z=R*(.45+t()*.35),x.add(B)}x.position.set(A.x,A.y-.05,A.z),x.rotation.y=v>0?-Math.PI/2+(t()-.5)*.5:Math.PI/2+(t()-.5)*.5;const L=.9+t()*.22;x.scale.setScalar(L),e.add(x)}const m=[new Ge({color:16738842,roughness:.65,side:Zt,emissive:4856320,emissiveIntensity:.25}),new Ge({color:1496831,roughness:.65,side:Zt,emissive:14922,emissiveIntensity:.25})];for(let d=It-46;d<=It+38;d+=9.5)for(const v of[-1,1]){if(v>0&&d<It+5)continue;const b=$t(d),M=wi(d,v*(b+3.6)),T=new ne(new Xt(.045,.06,4.6,6),r);T.position.set(M.x,M.y+2.3,M.z),T.castShadow=!0,e.add(T);const A=new ne(new dn(.72,2.1),m[Math.round(d/9.5)%2===0?0:1]);A.position.set(M.x+v*.36,M.y+3.4,M.z),A.rotation.y=v*.25,e.add(A)}return $n(e,{name:"finish-village"}),n.add(e),e}function Bo(n,e,t,i){const s=wi(e,t*($t(e)+2.7)),r=new Wt,o=new ne(new Xt(.5,.68,1.4,8),i.dark);o.position.y=.7,r.add(o);const a=new ne(new Xt(.18,.23,2.8,8),i.steel);a.position.y=2.4,r.add(a);const l=new ne(new Xt(.42,.56,2.5,10),i.white);l.rotation.z=.85,l.position.set(.75,4.05,0),l.castShadow=!0,r.add(l);const c=new ne(new di(.58,.11,6,12),i.orange);c.rotation.y=Math.PI/2,c.rotation.z=.85,c.position.set(1.78,4.98,0),r.add(c);const u=new Rs({color:15398143,transparent:!0,opacity:.32,depthWrite:!1});for(let f=0;f<5;f++){const h=new ne(new Tn(.55+f*.28,8,6),u);h.position.set(2.2+f*1.15,5.2+f*.42+Math.sin(f*1.7)*.3,Math.sin(f*2.1)*.6),h.scale.set(1.3,.85,1.1),r.add(h)}return r.position.set(s.x,s.y,s.z),r.rotation.y=t>0?Math.PI:0,r.scale.setScalar(1.22),$n(r,{name:"snow-gun"}),n.add(r),r}function Wv(n){const e=new Wt,t=new Ge({color:16742938,roughness:.55}),i=new Ge({color:1736660,roughness:.55}),s=new Ge({color:16777215,roughness:.4,emissive:2241348,emissiveIntensity:.2}),r=new Ge({color:16742938,side:Zt,roughness:.75}),o=new Ge({color:1740768,side:Zt,roughness:.75}),a=new Xt(.055,.075,2.2,6),l=new Tn(.11,8,6),c=new dn(.95,.55);for(let u=24;u<It-10;u+=28)for(const f of[-1,1]){const h=$t(u),p=f*(h-1.2),g=wi(u,p),S=f<0?t:i,m=new ne(a,S);m.position.set(g.x,g.y+1.05,g.z),m.castShadow=!0,e.add(m);const d=new ne(l,s);if(d.position.set(g.x,g.y+2.2,g.z),e.add(d),Math.round(u/28)%2===0){const v=new ne(c,f<0?r:o);v.position.set(g.x-f*.45,g.y+1.75,g.z),v.rotation.y=.15*f,e.add(v)}}return $n(e,{name:"piste-markers"}),n.add(e),e}function Xv(n){const e=new Wt,t=new Ge({color:2765631,roughness:.5,metalness:.6}),i=un===2?[{t:150,side:1,text:"AVALANCHE FACE",sub:"EXPERT DESCENT",accent:"#ff7a1a",bg:"#0b1522"},{t:620,side:-1,text:"FROSTBITE",sub:"ENERGY",accent:"#16d6ff",bg:"#071b2e"},{t:ca-34,side:1,text:"NATURAL ROLLER",sub:"POP IT",accent:"#16d6ff",bg:"#071b2e"},{t:ga-46,side:-1,text:"AVALANCHE FACE",sub:"45%  •  200 M",accent:"#ff7a1a",bg:"#2a0f05"},{t:Ic+32,side:1,text:"FLAT RUNOUT",sub:"HOLD YOUR LINE",accent:"#16d6ff",bg:"#071b2e"},{t:1980,side:-1,text:"FINAL PUSH",sub:"FINISH 400M",accent:"#ff7a1a",bg:"#0b1522"}]:[{t:150,side:1,text:"APEX DESCENT",sub:"ALPINE FREERIDE",accent:"#ff7a1a",bg:"#0b1522"},{t:620,side:-1,text:"FROSTBITE",sub:"ENERGY",accent:"#16d6ff",bg:"#071b2e"},{t:1080,side:1,text:"SUMMIT CO.",sub:"EST. 1987",accent:"#ffd23f",bg:"#16202c"},{t:1560,side:-1,text:"AVALANCHE",sub:"BOARDS",accent:"#ff3d8b",bg:"#1b0c1c"},{t:1980,side:1,text:"FINAL PUSH",sub:"FINISH 400M",accent:"#ff7a1a",bg:"#0b1522"}];for(const s of i){const r=$t(s.t),o=wi(s.t,s.side*(r+2.6)),a=Jr(s.text,{width:1024,height:256,bg:s.bg,bg2:"#16324e",accent:s.accent,sub:s.sub,font:"italic 900 100px Arial Black, Arial, sans-serif"}),l=new Ge({map:a,side:Zt,roughness:.7,emissive:16777215,emissiveMap:a,emissiveIntensity:.12}),c=new ne(new dn(5.2,1.4),l),u=s.side>0?-.5:.5;c.position.set(o.x,o.y+2.55,o.z),c.rotation.y=u,e.add(c);for(const f of[-1,1]){const h=Math.cos(u)*f*2.55,p=-Math.sin(u)*f*2.55,g=new ne(new Xt(.06,.08,3.5,6),t);g.position.set(o.x+h,o.y+1.7,o.z+p),g.castShadow=!0,e.add(g)}}return $n(e,{name:"banners"}),n.add(e),e}function qv(n){const e={white:new Ge({color:16186111,roughness:.75}),dark:new Ge({color:2436407,roughness:.55,metalness:.45}),steel:new Ge({color:11056322,roughness:.45,metalness:.7}),orange:new Ge({color:16742938,roughness:.5,metalness:.2})},t=lf(n,64,{title:kn.id===2?kn.name:"APEX DESCENT",sub:kn.startSub,accent:"#ff7a1a"}),i=lf(n,It,{title:"FINISH",sub:`${kn.id===2?kn.name:"APEX DESCENT"}  •  2,210 M`,accent:"#16d6ff"}),s=Bv();s.wrapS=js;const r=new Ge({map:s,roughness:.7,side:Zt,transparent:!0,opacity:.92}),o=new ne(new dn($t(It)*2,4.5),r),a=gt(Jt(It),-It);o.rotation.x=-Math.PI/2,o.position.set(Jt(It),a+.07,-It),n.add(o);const c=[[280,2],[560,-3],[860,3],[1180,-2],[1490,2],[1780,-2],[2040,1]].map(([S,m],d)=>zv(n,d,S,m,e)),f=(un===2?[]:[[330,-4],[720,5],[1120,-3],[1510,4],[1860,-2],[2085,3]]).map(([S,m],d)=>kv(n,d,S,m)),p=(un===2?[[470,15,-2.2],[900,16,2.2],[1320,18,-1.8],[1700,16,2.2],[1960,14,-1.8]]:[[470,15,7],[900,16,-8],[1320,18,6],[1700,16,-7],[1960,14,4]]).map(([S,m,d],v)=>Gv(n,v,S,m,d));Hv(n),Vv(n),Wv(n),Xv(n);const g=[Bo(n,210,-1,e),Bo(n,760,1,e),Bo(n,1280,-1,e),Bo(n,1760,1,e)];return{gates:c,kickers:f,rails:p,guns:g,startArch:t,finishArch:i,finishStrip:o}}const Qn={jacket:16734762,jacketDark:1844789,jacketTrim:16765503,pants:1712688,pantsLight:2766408,boots:15331061,bootDark:1777705,gloves:1448481,helmet:15988735,helmetAccent:1627647,scarf:1627647,skin:14262394};function Yv(){const n=document.createElement("canvas");n.width=256,n.height=1024;const e=n.getContext("2d"),t=e.createLinearGradient(0,0,256,1024);t.addColorStop(0,"#ff7a2a"),t.addColorStop(.42,"#ff4a1f"),t.addColorStop(.72,"#ff6a2a"),t.addColorStop(1,"#e23416"),e.fillStyle=t,e.fillRect(0,0,256,1024),e.fillStyle="#fff3df",e.beginPath(),e.moveTo(0,430),e.lineTo(156,248),e.lineTo(112,482),e.lineTo(256,300),e.lineTo(256,398),e.lineTo(118,572),e.lineTo(160,360),e.closePath(),e.fill(),e.fillStyle="#0ec9f2",e.beginPath(),e.moveTo(0,742),e.lineTo(172,568),e.lineTo(132,772),e.lineTo(256,606),e.lineTo(256,678),e.lineTo(118,842),e.lineTo(160,660),e.closePath(),e.fill(),e.fillStyle="#10203a",e.fillRect(0,0,256,46),e.fillRect(0,978,256,46);for(let s=0;s<120;s++)e.fillStyle=`rgba(255,255,255,${.08+Math.random()*.16})`,e.fillRect(Math.random()*256,46+Math.random()*930,2+Math.random()*16,1+Math.random()*2);e.save(),e.translate(128,520),e.rotate(-Math.PI/2),e.fillStyle="#ffffff",e.font="italic 900 90px Arial Black, Arial, sans-serif",e.textAlign="center",e.textBaseline="middle",e.shadowColor="rgba(70,15,0,0.45)",e.shadowBlur=10,e.fillText("APEX",0,0),e.shadowBlur=0,e.fillStyle="#10203a",e.font="italic 900 40px Arial, sans-serif",e.fillText("FREERIDE",0,68),e.restore(),e.fillStyle="#f5f9ff",e.fillRect(96,14,64,20),e.fillRect(96,990,64,20);const i=new mi(n);return i.colorSpace=an,i.anisotropy=8,i}function Kv(){const n=document.createElement("canvas");n.width=256,n.height=320;const e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,320);t.addColorStop(0,"#ff6a33"),t.addColorStop(1,"#e63d18"),e.fillStyle=t,e.fillRect(0,0,256,320),e.fillStyle="#1c2635",e.beginPath(),e.moveTo(0,280),e.lineTo(256,160),e.lineTo(256,205),e.lineTo(0,320),e.closePath(),e.fill(),e.fillStyle="#ffd23f",e.beginPath(),e.moveTo(0,260),e.lineTo(256,142),e.lineTo(256,158),e.lineTo(0,278),e.closePath(),e.fill(),e.fillStyle="#ffffff",e.font="italic 900 132px Arial Black, Arial, sans-serif",e.textAlign="center",e.textBaseline="middle",e.shadowColor="rgba(0,0,0,0.35)",e.shadowBlur=8,e.fillText("07",128,128),e.shadowBlur=0,e.fillStyle="#fff5df",e.font="italic 900 28px Arial, sans-serif",e.fillText("APEX DESCENT",128,214);const i=new mi(n);return i.colorSpace=an,i.anisotropy=4,i}function Zv(){const i=new aa;i.moveTo(-.34/2+.03,-1.7/2+.2),i.quadraticCurveTo(-.34/2,-1.7/2+.02,0,-1.7/2),i.quadraticCurveTo(.34/2,-1.7/2+.02,.34/2-.03,-1.7/2+.2),i.lineTo(.34/2-.015,0),i.lineTo(.34/2-.03,1.7/2-.2),i.quadraticCurveTo(.34/2,1.7/2-.02,0,1.7/2),i.quadraticCurveTo(-.34/2,1.7/2-.02,-.34/2+.03,1.7/2-.2),i.lineTo(-.34/2+.015,0),i.closePath();const s=new Vr(i,{depth:.034,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:2,curveSegments:8});s.rotateX(Math.PI/2),s.translate(0,.042,0);const r=s.attributes.uv;for(let o=0;o<r.count;o++){const a=r.getX(o),l=r.getY(o);r.setXY(o,Ke((a+.34/2)/.34,0,1),Ke((l+1.7/2)/1.7,0,1))}return r.needsUpdate=!0,s.computeVertexNormals(),s}function cf(n,e){return new Xt(n,e,1,9,1)}function $v(n){const e=new Wt;e.name="rider";const t=new Wt;t.name="rider-rig",e.add(t);const i=new Ge({color:Qn.jacket,roughness:.68,metalness:.02}),s=new Ge({color:Qn.jacketDark,roughness:.7}),r=new Ge({color:Qn.pants,roughness:.8}),o=new Ge({color:Qn.pantsLight,roughness:.8}),a=new Ge({color:Qn.boots,roughness:.55}),l=new Ge({color:Qn.bootDark,roughness:.6}),c=new Ge({color:Qn.gloves,roughness:.65}),u=new Ge({color:Qn.helmet,roughness:.35,metalness:.1}),f=new Ge({color:Qn.helmetAccent,roughness:.4,metalness:.1,emissive:674394,emissiveIntensity:.3}),h=new Ge({color:Qn.jacketTrim,roughness:.5}),p=new Ge({color:Qn.skin,roughness:.75}),g=new Ge({color:658706,roughness:.45,metalness:.3}),S=Yv(),m=new Ge({map:S,roughness:.3,metalness:.15,envMapIntensity:1}),d=new Ge({color:16770760,roughness:.38,metalness:.25}),v=new ne(Zv(),[m,d]);v.castShadow=!0,v.receiveShadow=!0,t.add(v);const b=[-.28,.27],M=.115;for(let Q=0;Q<2;Q++){const fe=b[Q],_e=new ne(new ot(.27,.035,.36),g);_e.position.set(0,.085,fe),_e.castShadow=!0,t.add(_e);const Se=new ne(new ot(.24,.32,.05),g);Se.position.set(0,.23,fe+.16),Se.rotation.x=-.16,Se.castShadow=!0,t.add(Se);const Xe=new Wt,Qe=new ne(new ts(.095,.17,4,10),a);Qe.rotation.x=Math.PI/2,Qe.scale.set(1.05,1,.95),Qe.position.set(0,.1,0),Qe.castShadow=!0,Xe.add(Qe);const ue=new ne(new Tn(.092,10,8),l);ue.position.set(0,.075,-.16),ue.scale.set(1.05,.75,1.1),Xe.add(ue);const ee=new ne(new ot(.25,.055,.07),f);ee.position.set(0,.16,-.09),Xe.add(ee);const we=new ne(new ot(.25,.055,.07),f);we.position.set(0,.19,.06),Xe.add(we),Xe.position.set(0,M,fe),Xe.rotation.y=Q===0?-.22:.22,t.add(Xe)}const T=.46,A=.46,x=cf(.105,.085),y=cf(.085,.07),F=new ne(x,r),C=new ne(x,r),U=new ne(y,r),P=new ne(y,r);for(const Q of[F,C,U,P])Q.castShadow=!0,t.add(Q);const O=new ne(new Tn(.09,10,8),o),I=new ne(new Tn(.09,10,8),o);O.castShadow=I.castShadow=!0,t.add(O,I);const L=new Wt;L.name="torso",t.add(L);const R=new Xt(.245,.2,.62,12,2);R.scale(1.08,1,.74);const B=new ne(R,i);B.position.y=.3,B.castShadow=!0,L.add(B);const W=new ne(new Tn(.275,14,10),i);W.scale.set(1.18,.64,.78),W.position.y=.55,W.castShadow=!0,L.add(W);const k=new ne(new Xt(.205,.215,.12,12),s);k.scale.z=.75,k.position.y=0,L.add(k);const V=Kv(),K=new Ge({map:V,roughness:.65}),se=new ne(new dn(.39,.48),K);se.position.set(0,.34,.182),se.rotation.x=.02,L.add(se);const xe=new ne(new di(.155,.055,8,18),s);xe.rotation.x=Math.PI/2,xe.position.y=.64,xe.scale.z=.85,L.add(xe);const Z=new Ge({color:Qn.scarf,roughness:.7,side:Zt}),be=new ne(new di(.165,.05,8,18),Z);be.rotation.x=Math.PI/2,be.position.set(0,.67,.01),be.scale.z=.9,L.add(be);const Ae=[];for(let Q=0;Q<3;Q++){const fe=new ne(new dn(.115,.26),Z);fe.castShadow=!0,L.add(fe),Ae.push(fe)}const he=new Wt;he.position.y=.83,L.add(he);const ve=new ne(new Tn(.148,18,14),u);ve.scale.set(1,1.04,1.08),ve.position.y=.075,ve.castShadow=!0,he.add(ve);const Ie=new ne(new di(.142,.02,6,20,Math.PI),f);Ie.rotation.set(0,Math.PI/2,0),Ie.position.set(0,.085,0),he.add(Ie);for(let Q=-1;Q<=1;Q++){const fe=new ne(new ot(.04,.02,.12),g);fe.position.set(Q*.058,.2,0),he.add(fe)}const at=new ne(new di(.148,.026,6,20,Math.PI),f);at.rotation.set(0,0,0),at.position.set(0,.095,0),he.add(at);const We=new ne(new Xt(.07,.08,.13,8),p);We.position.y=-.01,he.add(We);const lt=new ne(new ot(.225,.09,.06),f);lt.position.set(0,.085,-.132),he.add(lt);const it=new ne(new ot(.185,.065,.03),new Ge({color:16747050,roughness:.1,metalness:.8,emissive:5578752,emissiveIntensity:.4}));it.position.set(0,.085,-.158),he.add(it);function de(Q){const fe=new Wt;fe.position.set(Q*.265,.52,0),L.add(fe);const _e=new Wt;fe.add(_e);const Se=new ne(new ts(.078,.2,4,8),i);Se.position.y=-.16,Se.castShadow=!0,_e.add(Se);const Xe=new ne(new Tn(.095,10,8),s);Xe.scale.set(1,.85,.9),_e.add(Xe);const Qe=new Wt;Qe.position.y=-.32,_e.add(Qe);const ue=new ne(new ts(.068,.18,4,8),s);ue.position.y=-.14,ue.castShadow=!0,Qe.add(ue);const ee=new ne(new Xt(.074,.074,.06,8),h);ee.position.y=-.25,Qe.add(ee);const we=new ne(new Tn(.082,10,8),c);return we.scale.set(.95,1.15,.9),we.position.y=-.33,we.castShadow=!0,Qe.add(we),{arm:fe,upper:_e,fore:Qe,side:Q}}const Ce=de(-1),Te=de(1),Oe=new ne(new ot(.05,.09,.02),h);Oe.position.set(0,.6,.2),L.add(Oe);const Ne=new z(0,1,0),je=new z,He=new z,j=new z,X=new z,te=new z;function D(Q,fe,_e){je.copy(_e).sub(fe);const Se=je.length();te.copy(fe).addScaledVector(je,.5),Q.position.copy(te),je.normalize(),Q.quaternion.setFromUnitVectors(Ne,je),Q.scale.set(1,Se,1)}function pe(Q,fe,_e,Se,Xe,Qe){je.copy(fe).sub(Q);let ue=je.length();const ee=T+A-.005;ue>ee&&(je.multiplyScalar(ee/ue),fe.copy(Q).add(je),ue=ee),je.normalize();const we=(T*T-A*A+ue*ue)/(2*ue),ae=Math.sqrt(Math.max(0,T*T-we*we));He.copy(Qe),He.addScaledVector(je,-He.dot(je)),He.lengthSq()<1e-5&&He.set(1,0,0),He.normalize(),j.copy(Q).addScaledVector(je,we).addScaledVector(He,ae),D(_e,Q,j),D(Se,j,fe),Xe.position.copy(j)}const le=new z,Ee=new z,ie=new z,Ve=new z,ze=new z,ke=new z,N=new bi,w=new bi,Y=new bi,ye=new bi,me=new z(0,-1,0);function Le(Q,fe,_e,Se,Xe,Qe){le.set(fe*.265,.52,0),ye.copy(L.quaternion).invert(),Ee.set(_e,Se,Xe).sub(L.position).applyQuaternion(ye),ie.copy(Ee).sub(le);let we=ie.length();const ae=.32+.34-.004;if(we>ae&&(ie.multiplyScalar(ae/we),Ee.copy(le).add(ie),we=ae),we<.06)return;ie.normalize();const Je=(.32*.32-.34*.34+we*we)/(2*we),ft=Math.sqrt(Math.max(0,.32*.32-Je*Je));Ve.set(fe*1,.3,.55),Ve.addScaledVector(ie,-Ve.dot(ie)),Ve.lengthSq()<1e-5&&Ve.set(fe,0,.5),Ve.normalize(),ze.copy(le).addScaledVector(ie,Je).addScaledVector(Ve,ft),ke.copy(ze).sub(le).normalize(),w.setFromUnitVectors(me,ke),N.copy(Q.upper.quaternion),Q.upper.quaternion.copy(N).slerp(w,Qe),ke.copy(Ee).sub(ze).normalize(),ye.copy(w).invert(),ke.applyQuaternion(ye),Y.setFromUnitVectors(me,ke),N.copy(Q.fore.quaternion),Q.fore.quaternion.copy(N).slerp(Y,Qe)}const re={lean:0,crouch:.35,twist:0,time:0,grab:0,tuck:0,bail:0,landSquash:0},oe=new z,ce=new z,Ue=new z,G=new z(1,.15,0);function ge(Q,fe,_e){re.time=fe;const Se=_e.steer||0,Xe=Ke((_e.speed||0)/40,0,1.4),Qe=!!_e.airborne,ue=_e.grab||0,ee=_e.boost?1:0,we=_e.bail||0,ae=!!_e.grinding,Je=Qe&&Math.abs(_e.flipAngle||0)>.35&&Math.abs(_e.flipAngle||0)<5.6,ft=Qe?Se*.22:-Se*(.62+Xe*.14);re.lean=ut(re.lean,ft,9,Q);const St=Qe?Je?.95:.64:ae?.82:ee?.96:.52+Math.abs(Se)*.2+(_e.braking?.14:0);re.crouch=ut(re.crouch,St,8,Q),re.grab=ut(re.grab,ue,11,Q),re.tuck=ut(re.tuck,ee,9,Q),re.bail=ut(re.bail,we,9,Q),re.landSquash=ut(re.landSquash,_e.landPulse||0,10,Q);const Ft=Qe?-Se*.38:-Se*.42;re.twist=ut(re.twist,Ft,7,Q);const zt=_e.groundPitch||0,nn=_e.flipAngle||0,bn=re.grab?(ue===1?.28:-.28)*re.grab:0,Qt=re.bail>.02;t.rotation.x=zt+nn+(_e.bailSpin||0),t.rotation.z=re.lean+(Qe?-Se*.2:0)+bn+(Qt?re.bail*.9*Math.sin(fe*6.5):0),t.rotation.y=(_e.boardYaw||0)+(Qe?.08:.17)-Se*.06+(Qt?re.bail*.7*Math.sin(fe*4.1):0);const Nt=Qe?0:Math.abs(Se)*.045+re.landSquash*.06;t.position.y=.02-Nt+Math.sin(fe*9)*.005*Xe+(Qt?re.bail*.42:0),t.position.x=_e.carveShift||0;const Ot=qe(1.04,.66,Ke(re.crouch,0,1))-re.landSquash*.26+(Qe?.02:0)-re.grab*.26-re.bail*.1,Rt=qe(-.02,.06,re.crouch)+re.grab*.08,vt=-Se*.2-re.grab*.05+Math.sin(fe*2.1)*.012;oe.set(vt,Ot,Rt),L.position.copy(oe),L.rotation.set(-(qe(.18,.42,re.crouch)+re.tuck*.18+re.grab*.86+(Je?.32:0)+re.landSquash*.2+re.bail*.45),-.42+re.twist-re.grab*.18,-re.lean*.3+Math.sin(fe*2.2)*.015),L.position.y+=Math.sin(fe*8.5)*.008*Xe;const Ht=-Se*.05;ce.set(Ht,M+.02,b[0]),Ue.set(Ht,M+.02,b[1]),ue===1&&(ce.y+=.04),ue===2&&(Ue.y+=.04);const pn=X.set(vt-.105,Ot-.02,Rt-.02);pe(pn,ce,F,U,O,G);const Nn=new z(vt+.105,Ot-.02,Rt+.02);pe(Nn,Ue,C,P,I,G);const wn=Math.sin(fe*2.4)*.05+Se*.12;let Yt=-.72,kt=.72,Be=.2+wn,st=.2-wn,ct=-.55,xt=.55,yt=.95,E=.95;if(!Qe&&!ae&&Math.abs(Se)>.05){const q=Ke(Math.abs(Se)*1.25,0,1);Se>0?(kt=qe(kt,.26,q),st=qe(st,.58,q),xt=qe(xt,-.12,q),E=qe(E,1.28,q),Yt=qe(Yt,-1.38,q),Be=qe(Be,-.16,q),ct=qe(ct,-.32,q),yt=qe(yt,.42,q)):(Yt=qe(Yt,-.26,q),Be=qe(Be,.58,q),ct=qe(ct,.12,q),yt=qe(yt,1.28,q),kt=qe(kt,1.38,q),st=qe(st,-.16,q),xt=qe(xt,.32,q),E=qe(E,.42,q))}Qe&&(Yt=-1.2,kt=1.2,Be=.12,st=.12,ct=-.5,xt=.5,yt=.8,E=.8),Je&&(Yt=.16,kt=-.16,Be=1.22,st=1.22,ct=-1,xt=1,yt=1.42,E=1.42),ee>.05&&(Yt=qe(Yt,.22,ee),kt=qe(kt,-.22,ee),Be=qe(Be,1.28,ee),st=qe(st,1.28,ee),ct=qe(ct,-1.12,ee),xt=qe(xt,1.12,ee),yt=qe(yt,1.5,ee),E=qe(E,1.5,ee)),ue>.05&&(ue===1?(kt=qe(kt,.1,ue),st=qe(st,.48,ue),xt=qe(xt,.04,ue),E=qe(E,.62,ue),Yt=qe(Yt,-1.9,ue),Be=qe(Be,.12,ue),ct=qe(ct,-.22,ue),yt=qe(yt,.28,ue)):(Yt=qe(Yt,-.1,ue),Be=qe(Be,.48,ue),ct=qe(ct,-.04,ue),yt=qe(yt,.62,ue),kt=qe(kt,1.9,ue),st=qe(st,.12,ue),xt=qe(xt,.22,ue),E=qe(E,.28,ue))),re.bail>.02&&(Yt=qe(Yt,-2.45,re.bail),kt=qe(kt,2.45,re.bail),Be=qe(Be,.35+Math.sin(fe*19)*.55,re.bail),st=qe(st,-.35+Math.cos(fe*17)*.55,re.bail),ct=qe(ct,-.2+Math.sin(fe*15)*.5,re.bail),xt=qe(xt,.2+Math.cos(fe*14)*.5,re.bail),yt=qe(yt,.3,re.bail),E=qe(E,.3,re.bail)),Yt+=Math.sin(fe*5.2)*.025*(.5+Xe),kt+=Math.cos(fe*4.8)*.025*(.5+Xe),Ce.upper.rotation.set(Be,0,Yt),Te.upper.rotation.set(st,0,kt),Ce.fore.rotation.set(yt,0,ct),Te.fore.rotation.set(E,0,xt),re.grab>.05&&(ue===1?Le(Te,1,.16,.16,-.18,re.grab):ue===2&&Le(Ce,-1,-.12,.16,-.02,re.grab)),he.rotation.set(.2+Math.sin(fe*2)*.02-re.grab*.12,-re.twist*.65+Se*.32,re.lean*.25);const H=.6+Xe*1.2;for(let q=0;q<Ae.length;q++){const $=Ae[q],J=q/Ae.length,Pe=Math.sin(fe*(7+Xe*5)-q*1.2)*.16;$.position.set(.06+Math.sin(fe*5+q)*.03+Pe*.35,.58-q*.16+Math.cos(fe*6.5+q*.8)*.045*H,.22+q*.15+J*.06+Math.sin(fe*4+q)*.02),$.rotation.set(-.55-q*.18+Pe*.45,.15+Math.sin(fe*3+q)*.2,Pe*.7)}}return n.add(e),{root:e,rig:t,board:v,torso:L,head:he,update:ge,setVisible(Q){e.visible=Q}}}const Dn=2300,gn=600,Ii=180,vi=420,ms=52,Ni=ms*.5,ol=4;function Jv(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),i=t.createRadialGradient(128*.5,128*.5,0,128*.5,128*.5,128*.5);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.28,"rgba(252,254,255,0.95)"),i.addColorStop(.52,"rgba(222,235,252,0.74)"),i.addColorStop(.72,"rgba(176,203,236,0.42)"),i.addColorStop(.88,"rgba(150,182,222,0.14)"),i.addColorStop(1,"rgba(150,182,222,0)"),t.fillStyle=i,t.fillRect(0,0,128,128);const s=new mi(e);return s.minFilter=hn,s.magFilter=hn,s.generateMipmaps=!1,s.colorSpace=an,s}function Qv(){const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d"),i=t.createRadialGradient(64*.5,64*.5,0,64*.5,64*.5,64*.5);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.22,"rgba(255,255,255,0.95)"),i.addColorStop(.5,"rgba(255,255,255,0.42)"),i.addColorStop(.8,"rgba(255,255,255,0.08)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fillRect(0,0,64,64);const s=new mi(e);return s.minFilter=hn,s.magFilter=hn,s.generateMipmaps=!1,s}function jv(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d"),i=t.createRadialGradient(256*.5,256*.5,0,256*.5,256*.5,256*.5);i.addColorStop(0,"rgba(120,150,190,0)"),i.addColorStop(.42,"rgba(120,150,190,0)"),i.addColorStop(.58,"rgba(104,140,188,0.34)"),i.addColorStop(.7,"rgba(238,246,255,0.95)"),i.addColorStop(.8,"rgba(255,255,255,0.92)"),i.addColorStop(.88,"rgba(112,146,192,0.62)"),i.addColorStop(.96,"rgba(96,130,178,0.16)"),i.addColorStop(1,"rgba(96,130,178,0)"),t.fillStyle=i,t.fillRect(0,0,256,256);const s=new mi(e);return s.minFilter=hn,s.magFilter=hn,s.generateMipmaps=!1,s.colorSpace=an,s}const eM=`
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  uniform float uScale;
  uniform float uMaxSize;
  uniform float uNearFade;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float dist = max(-mv.z, 0.35);
    gl_PointSize = min(aSize * uScale / dist, uMaxSize);
    float nearFade = mix(1.0, smoothstep(0.35, 2.2, dist), uNearFade);
    vAlpha = aAlpha * nearFade;
    vColor = aColor;
  }
`,uf=`
  uniform sampler2D uMap;
  uniform float uOpacity;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vec4 t = texture2D(uMap, gl_PointCoord);
    float a = t.a * vAlpha * uOpacity;
    if (a < 0.004) discard;
    gl_FragColor = vec4(vColor * t.rgb, a);
  }
`,tM=`
  uniform sampler2D uMap;
  uniform float uOpacity;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    float a = texture2D(uMap, gl_PointCoord).a * vAlpha * uOpacity;
    if (a < 0.004) discard;
    gl_FragColor = vec4(vColor, a);
  }
`,ff=`
  attribute float aAlpha;
  attribute vec3 aColor;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    vAlpha = aAlpha;
    vColor = aColor;
  }
`,hf=`
  uniform float uOpacity;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    float a = vAlpha * uOpacity;
    if (a < 0.004) discard;
    gl_FragColor = vec4(vColor, a);
  }
`;function al(n,e,t,i,s){return new yn({uniforms:{uMap:{value:n},uScale:{value:520},uMaxSize:{value:i},uNearFade:{value:s},uOpacity:{value:1}},vertexShader:eM,fragmentShader:e,transparent:!0,depthWrite:!1,depthTest:!0,blending:t})}function ll(n){return n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4)}function nM(n){const e=Cs(1592594996),t=Jv(),i=Qv(),s=jv(),r=new Float32Array(Dn*3),o=new Float32Array(Dn*3),a=new Float32Array(Dn),l=new Float32Array(Dn),c=new Float32Array(Dn),u=new Float32Array(Dn),f=new Float32Array(Dn),h=new Float32Array(Dn),p=new Float32Array(Dn),g=new Float32Array(Dn),S=new Float32Array(Dn),m=new Float32Array(Dn),d=new Float32Array(Dn),v=new Float32Array(Dn);let b=0;const M=new Ut;M.setAttribute("position",new mt(r,3).setUsage(Sn)),M.setAttribute("aColor",new mt(o,3).setUsage(Sn)),M.setAttribute("aSize",new mt(a,1).setUsage(Sn)),M.setAttribute("aAlpha",new mt(l,1).setUsage(Sn)),M.boundingSphere=new Kn(new z,1e6);const T=al(t,uf,ui,230,0),A=new $a(M,T);A.frustumCulled=!1,A.renderOrder=4,n.add(A);const x=new Float32Array(gn*3),y=new Float32Array(gn*3),F=new Float32Array(gn),C=new Float32Array(gn),U=new Float32Array(gn),P=new Float32Array(gn),O=new Float32Array(gn),I=new Float32Array(gn),L=new Float32Array(gn),R=new Float32Array(gn),B=new Float32Array(gn),W=new Float32Array(gn),k=new Float32Array(gn);let V=0;const K=new Ut;K.setAttribute("position",new mt(x,3).setUsage(Sn)),K.setAttribute("aColor",new mt(y,3).setUsage(Sn)),K.setAttribute("aSize",new mt(F,1).setUsage(Sn)),K.setAttribute("aAlpha",new mt(C,1).setUsage(Sn)),K.boundingSphere=new Kn(new z,1e6);const se=al(i,tM,ui,170,0);se.uniforms.uScale.value=600;const xe=new $a(K,se);xe.frustumCulled=!1,xe.renderOrder=6,n.add(xe);const Z=new Float32Array(gn*2*3),be=new Float32Array(gn*2*3),Ae=new Float32Array(gn*2),he=new Ut;he.setAttribute("position",new mt(Z,3).setUsage(Sn)),he.setAttribute("aColor",new mt(be,3).setUsage(Sn)),he.setAttribute("aAlpha",new mt(Ae,1).setUsage(Sn)),he.boundingSphere=new Kn(new z,1e6);const ve=new yn({uniforms:{uOpacity:{value:.95}},vertexShader:ff,fragmentShader:hf,transparent:!0,depthWrite:!1,depthTest:!0,blending:ui}),Ie=new vu(he,ve);Ie.frustumCulled=!1,Ie.renderOrder=5,n.add(Ie);const at=new dn(1,1),We=[];for(let ee=0;ee<ol;ee++){const we=new Rs({map:s,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,side:Zt,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,toneMapped:!1}),ae=new ne(at,we);ae.rotation.x=-Math.PI/2,ae.visible=!1,ae.frustumCulled=!1,ae.renderOrder=3,ae.name="snowRing",n.add(ae),We.push({mesh:ae,mat:we,age:0,life:.6,r0:.4,r1:2,active:!1})}let lt=0;const it=new Float32Array(vi*3),de=new Float32Array(vi*3),Ce=new Float32Array(vi),Te=new Float32Array(vi),Oe=new Float32Array(vi),Ne=new Float32Array(vi),je=new Float32Array(vi);for(let ee=0;ee<vi;ee++){const we=ee*3;it[we]=(e()*2-1)*Ni,it[we+1]=(e()*2-1)*Ni,it[we+2]=(e()*2-1)*Ni;const ae=.8+e()*.2;de[we]=ae*.9,de[we+1]=ae*.95,de[we+2]=1,Ce[ee]=.24+e()*.36,Te[ee]=.32+e()*.34,Oe[ee]=.7+e()*1.3,Ne[ee]=e()*Math.PI*2,je[ee]=.25+e()*.55}const He=new Ut;He.setAttribute("position",new mt(it,3).setUsage(Sn)),He.setAttribute("aColor",new mt(de,3)),He.setAttribute("aSize",new mt(Ce,1)),He.setAttribute("aAlpha",new mt(Te,1)),He.boundingSphere=new Kn(new z,1e6);const j=al(t,uf,ui,34,1);j.uniforms.uScale.value=460,j.uniforms.uOpacity.value=.78;const X=new $a(He,j);X.frustumCulled=!1,X.renderOrder=2,n.add(X);const te=new Float32Array(Ii*2*3),D=new Float32Array(Ii*2*3),pe=new Float32Array(Ii*2),le=new Float32Array(Ii*3),Ee=new Float32Array(Ii),ie=new Float32Array(Ii);for(let ee=0;ee<Ii;ee++){const we=ee*3;le[we]=(e()*2-1)*24,le[we+1]=(e()*2-1)*15,le[we+2]=(e()*2-1)*24,Ee[ee]=1.6+e()*4.2,ie[ee]=e();const ae=ee*6;D[ae]=.55,D[ae+1]=.72,D[ae+2]=.95,D[ae+3]=.55,D[ae+4]=.72,D[ae+5]=.95}const Ve=new Ut;Ve.setAttribute("position",new mt(te,3).setUsage(Sn)),Ve.setAttribute("aColor",new mt(D,3)),Ve.setAttribute("aAlpha",new mt(pe,1).setUsage(Sn)),Ve.boundingSphere=new Kn(new z,1e6);const ze=new yn({uniforms:{uOpacity:{value:0}},vertexShader:ff,fragmentShader:hf,transparent:!0,depthWrite:!1,depthTest:!0,blending:ui}),ke=new vu(Ve,ze);ke.frustumCulled=!1,ke.renderOrder=7,n.add(ke);let N=.9,w=!1,Y=0,ye=0,me=0,Le=0,re=0,oe=0,ce=0;function Ue(ee,we,ae,Je,ft,St,Ft,zt,nn,bn,Qt,Nt,Ot,Rt){const vt=b;b=(b+1)%Dn;const Ht=vt*3;r[Ht]=ee,r[Ht+1]=we,r[Ht+2]=ae,o[Ht]=Nt,o[Ht+1]=Ot,o[Ht+2]=Rt,c[vt]=Je,u[vt]=ft,f[vt]=St,h[vt]=zt,p[vt]=zt,g[vt]=Ft,S[vt]=Ft*(.95+e()*1.05),m[vt]=nn,d[vt]=bn,v[vt]=Qt,a[vt]=Ft,l[vt]=0}function G(ee,we,ae,Je,ft,St,Ft,zt,nn,bn,Qt,Nt,Ot){const Rt=V;V=(V+1)%gn;const vt=Rt*3;x[vt]=ee,x[vt+1]=we,x[vt+2]=ae,y[vt]=Qt,y[vt+1]=Nt,y[vt+2]=Ot;const Ht=Rt*6;be[Ht]=Qt,be[Ht+1]=Nt,be[Ht+2]=Ot,be[Ht+3]=Qt,be[Ht+4]=Nt,be[Ht+5]=Ot,U[Rt]=Je,P[Rt]=ft,O[Rt]=St,I[Rt]=zt,L[Rt]=zt,R[Rt]=Ft,B[Rt]=nn,W[Rt]=bn,k[Rt]=e()*Math.PI*2,F[Rt]=Ft,C[Rt]=0,Ae[Rt*2]=0,Ae[Rt*2+1]=0}function ge(ee,we,ae,Je,ft,St,Ft,zt){const nn=e();G(ee,we,ae,Je,ft,St,Ft,zt,1.6+e()*1.4,3+e()*3,qe(.62,.95,nn),qe(.84,.97,nn),1)}function Q(ee,we,ae=14,Je=1){const ft=Ke(Je,0,2);let St=we?we.x:0,Ft=we?we.y:0,zt=we?we.z:0;const nn=Math.hypot(St,Ft,zt);if(nn>1e-4)St/=nn,Ft/=nn,zt/=nn;else{St=0,Ft=.5,zt=-1;const pn=Math.hypot(St,Ft,zt);St/=pn,Ft/=pn,zt/=pn}const bn=-zt,Qt=St,Nt=Math.max(1,Math.round(ae*N*(.85+.35*ft))),Ot=ee.x,Rt=ee.y,vt=ee.z,Ht=2+3.2*ft;for(let pn=0;pn<Nt;pn++){const Nn=(.35+e()*.95)*Ht,wn=(e()*2-1)*(.7+.85*ft),Yt=(1.1+e()*2.2)*(.75+.75*ft),kt=(e()-.5)*.3,Be=e()*.14,st=(e()-.5)*.3,ct=St*Nn+bn*wn+(e()-.5)*.6,xt=Ft*Nn*.5+Yt,yt=zt*Nn+Qt*wn+(e()-.5)*.6,E=(.55+e()*.95)*(.85+.32*ft),H=.8+e()*.65+.15*ft,q=.84+e()*.15,$=e()<.4,J=$?.42+e()*.12:.9+e()*.1,Pe=$?.6+e()*.1:.95+e()*.05;Ue(Ot+kt,Rt+Be,vt+st,ct,xt,yt,E,H,q,1.25+e()*.9,3+e()*2.2,J,Pe,1),e()<.38&&ge(Ot+kt,Rt+Be+.08,vt+st,ct*.9+(e()-.5)*1.6,xt*.85+e()*1.4,yt*.9+(e()-.5)*1.6,.16+e()*.2,.3+e()*.35)}M.attributes.aColor.needsUpdate=!0,K.attributes.aColor.needsUpdate=!0,he.attributes.aColor.needsUpdate=!0}function fe(ee,we=1){const ae=Ke(we,0,2),Je=We[lt];lt=(lt+1)%ol,Je.active=!0,Je.age=0,Je.life=.55+.12*ae,Je.r0=.45+.1*ae,Je.r1=1.7+.75*ae;const ft=Je.r0;Je.mesh.position.set(ee.x,ee.y+.08,ee.z),Je.mesh.rotation.z=e()*Math.PI*2,Je.mesh.scale.set(ft*2,ft*2,1),Je.mesh.visible=!0,Je.mat.opacity=0}function _e(ee,we=28,ae=1){const Je=Ke(ae,0,2),ft=Math.max(1,Math.round(we*N*(1+.4*Je))),St=ee.x,Ft=ee.y,zt=ee.z,nn=2.4+3.6*Je;for(let Qt=0;Qt<ft;Qt++){const Nt=e()*Math.PI*2,Ot=e()*1-.12,Rt=Math.sqrt(Math.max(0,1-Ot*Ot)),vt=nn*(.4+e()*.85),Ht=e()<.28?2.2+e()*1.6:0,pn=Math.cos(Nt)*Rt*vt,Nn=Math.abs(Ot)*vt*.85+.8+e()*1.4+Ht,wn=Math.sin(Nt)*Rt*vt,Yt=.1+e()*.3,kt=(.7+e()*.95)*(.85+.3*Je),Be=.9+e()*.55+.1*Je,st=.88+e()*.12,ct=e()<.35;Ue(St+Math.cos(Nt)*Yt,Ft+.06+e()*.15,zt+Math.sin(Nt)*Yt,pn,Nn,wn,kt,Be,st,1.5+e()*1.1,2.6+e()*1.8,ct?.44+e()*.12:.92+e()*.08,ct?.62+e()*.1:.96+e()*.04,1)}const bn=Math.max(4,Math.round((we*.5+6)*N));for(let Qt=0;Qt<bn;Qt++){const Nt=e()*Math.PI*2,Ot=3.2+e()*5*(.6+.4*Je);ge(St+Math.cos(Nt)*.2,Ft+.1+e()*.2,zt+Math.sin(Nt)*.2,Math.cos(Nt)*Ot,1.2+e()*3.2,Math.sin(Nt)*Ot,.2+e()*.26,.45+e()*.4)}(we>=28||Je>=1.3)&&fe(ee,Je),M.attributes.aColor.needsUpdate=!0,K.attributes.aColor.needsUpdate=!0,he.attributes.aColor.needsUpdate=!0}function Se(ee,we=10,ae=16765562){let Je=1,ft=.62,St=.16;typeof ae=="number"?(Je=ll((ae>>16&255)/255),ft=ll((ae>>8&255)/255),St=ll((ae&255)/255)):ae&&typeof ae=="object"&&(Je=ae.r!==void 0?ae.r:Je,ft=ae.g!==void 0?ae.g:ft,St=ae.b!==void 0?ae.b:St);const Ft=Math.max(1,Math.round(we*N*2.2+.4)),zt=ee.x,nn=ee.y,bn=ee.z;G(zt,nn+.04,bn,0,.6,0,.62+e()*.25,.22+e()*.12,2,0,Je,ft,St),C[V===0?gn-1:V-1]=.55;for(let Qt=0;Qt<Ft;Qt++){const Nt=e()*Math.PI*2,Ot=e()*1.7-.55,Rt=Math.sqrt(Math.max(0,1-Math.min(1,Ot*Ot))),vt=2+e()*4.6,Ht=Math.cos(Nt)*Rt*vt,pn=Math.abs(Ot)*vt+.9+e()*1.4,Nn=Math.sin(Nt)*Rt*vt,wn=.24+e()*.34,Yt=.34+e()*.42,kt=e()*.35;G(zt+(e()-.5)*.2,nn+e()*.16,bn+(e()-.5)*.2,Ht,pn,Nn,wn,Yt,1.5+e()*1.2,5.5+e()*4,qe(Je,1,kt),qe(ft,.95,kt),qe(St,.85,kt))}K.attributes.aColor.needsUpdate=!0,he.attributes.aColor.needsUpdate=!0}function Xe(ee,we,ae,Je=0){ee=Ke(ee,0,.05);const ft=ae?ae.x:0,St=ae?ae.y:0,Ft=ae?ae.z:0;w||(w=!0,Y=ft,ye=St,me=Ft);let zt=!1;for(let Be=0;Be<Dn;Be++){let st=h[Be];if(st<=0)continue;zt=!0;const ct=Be*3;if(st-=ee,h[Be]=st,st<=0){l[Be]=0,a[Be]=0;continue}const xt=Math.exp(-d[Be]*ee);let yt=c[Be]*xt,E=u[Be]*xt-v[Be]*ee,H=f[Be]*xt;c[Be]=yt,u[Be]=E,f[Be]=H,r[ct]+=yt*ee,r[ct+1]+=E*ee,r[ct+2]+=H*ee;const q=1-st/p[Be],$=Math.min(1,q*14),J=Math.pow(1-q,1.3);l[Be]=m[Be]*$*J;const Pe=1-(1-q)*(1-q);a[Be]=g[Be]+S[Be]*Pe}zt&&(M.attributes.position.needsUpdate=!0,M.attributes.aAlpha.needsUpdate=!0,M.attributes.aSize.needsUpdate=!0);let nn=!1;for(let Be=0;Be<gn;Be++){let st=I[Be];if(st<=0)continue;nn=!0;const ct=Be*3,xt=Be*2;if(st-=ee,I[Be]=st,st<=0){C[Be]=0,F[Be]=0,Ae[xt]=0,Ae[xt+1]=0;continue}const yt=Math.exp(-B[Be]*ee);let E=U[Be]*yt,H=P[Be]*yt-W[Be]*ee,q=O[Be]*yt;U[Be]=E,P[Be]=H,O[Be]=q,x[ct]+=E*ee,x[ct+1]+=H*ee,x[ct+2]+=q*ee;const $=1-st/L[Be],J=.72+.28*Math.sin(we*24+k[Be]+$*9),Ze=Math.min(1,$*14)*(1-$)*(1-$)*J;C[Be]=Ze,F[Be]=R[Be]*(.7+.6*(1-$));const De=.05+.035*(1-$),Fe=Be*6;Z[Fe]=x[ct],Z[Fe+1]=x[ct+1],Z[Fe+2]=x[ct+2],Z[Fe+3]=x[ct]-E*De,Z[Fe+4]=x[ct+1]-H*De,Z[Fe+5]=x[ct+2]-q*De,Ae[xt]=Ze,Ae[xt+1]=0}nn&&(K.attributes.position.needsUpdate=!0,K.attributes.aAlpha.needsUpdate=!0,K.attributes.aSize.needsUpdate=!0,he.attributes.position.needsUpdate=!0,he.attributes.aAlpha.needsUpdate=!0);for(let Be=0;Be<ol;Be++){const st=We[Be];if(!st.active)continue;st.age+=ee;const ct=st.age/st.life;if(ct>=1){st.active=!1,st.mesh.visible=!1;continue}const xt=1-(1-ct)*(1-ct),yt=qe(st.r0,st.r1,xt);st.mesh.scale.set(yt*2,yt*2,1),st.mat.opacity=Math.min(1,ct*10)*Math.pow(1-ct,1.25)*.95}X.position.set(ft,St,Ft);const bn=.55+Math.sin(we*.23)*.35,Qt=.25+Math.cos(we*.19)*.3,Nt=Math.round(vi*N);He.setDrawRange(0,Nt);for(let Be=0;Be<vi;Be++){const st=Be*3;let ct=it[st]+(bn+Math.sin(we*.8+Ne[Be])*je[Be])*ee,xt=it[st+1]-Oe[Be]*ee,yt=it[st+2]+(Qt+Math.cos(we*.7+Ne[Be]*1.3)*je[Be])*ee;ct>Ni?ct-=ms:ct<-Ni&&(ct+=ms),xt>Ni?xt-=ms:xt<-Ni&&(xt+=ms),yt>Ni?yt-=ms:yt<-Ni&&(yt+=ms),it[st]=ct,it[st+1]=xt,it[st+2]=yt}He.attributes.position.needsUpdate=!0;const Ot=ee>1e-5?1/ee:0,Rt=(ft-Y)*Ot,vt=(St-ye)*Ot,Ht=(Ft-me)*Ot,pn=1-Math.exp(-10*ee);Le=qe(Le,Rt,pn),re=qe(re,vt,pn),oe=qe(oe,Ht,pn),Y=ft,ye=St,me=Ft;const Nn=Math.max(Je||0,Math.hypot(Le,oe)),wn=Ke((Nn-15)/28,0,1),Yt=Ke((Nn-33)/8,0,1),kt=wn*.5+Yt*.5;if(ce=qe(ce,kt,1-Math.exp(-6*ee)),ze.uniforms.uOpacity.value=ce*.85,ce>.01){let Be=Le,st=re,ct=oe,xt=Math.hypot(Be,st,ct);xt<.001&&(Be=0,st=0,ct=-1,xt=1),Be/=xt,st/=xt,ct/=xt;const yt=Le*ee,E=re*ee,H=oe*ee,q=24,$=Math.max(24,Math.round(Ii*(.3+.7*ce)));for(let J=0;J<Ii;J++){const Pe=J*3;let Ze=le[Pe]-yt,De=le[Pe+1]-E,Fe=le[Pe+2]-H;Ze>q?Ze-=q*2:Ze<-q&&(Ze+=q*2),De>14?De-=28:De<-14&&(De+=28),Fe>q?Fe-=q*2:Fe<-q&&(Fe+=q*2),le[Pe]=Ze,le[Pe+1]=De,le[Pe+2]=Fe;const et=J*6;if(J>=$){pe[J*2]=0,pe[J*2+1]=0;continue}const dt=Ee[J]*(.45+.95*ce),bt=ft+Ze,tt=St+De,wt=Ft+Fe;te[et]=bt,te[et+1]=tt,te[et+2]=wt,te[et+3]=bt+Be*dt,te[et+4]=tt+st*dt,te[et+5]=wt+ct*dt;const on=Math.hypot(Ze,De,Fe),qt=Ke(1-on/34,0,1),Vt=.55+.45*Math.sin(we*9+ie[J]*6.283),mn=qt*Vt*.9;pe[J*2]=mn*.2,pe[J*2+1]=mn}Ve.attributes.position.needsUpdate=!0,Ve.attributes.aAlpha.needsUpdate=!0}}function Qe(ee){ee<=1&&ee>=0?N=.6+.3*ee:N=.9+.1*(ee-1),N=Ke(N,.4,1)}function ue(){n.remove(A,xe,Ie,X,ke);for(const ee of We)n.remove(ee.mesh),ee.mat.dispose();at.dispose(),M.dispose(),K.dispose(),he.dispose(),He.dispose(),Ve.dispose(),T.dispose(),se.dispose(),ve.dispose(),j.dispose(),ze.dispose(),t.dispose(),i.dispose(),s.dispose()}return Qe(1),{spawnSpray:Q,spawnBurst:_e,spawnSparkle:Se,spawnRing:fe,update:Xe,setQuality:Qe,dispose:ue}}const On=2048,Ui=5,iM=Ui,sM=.09,df=.75,rM=df*df,oM=`
  attribute float aAlpha;
  attribute float aIntensity;
  varying float vAcross;
  varying float vAlpha;
  varying float vIntensity;
  varying float vAlong;
  void main() {
    vAcross = uv.x;
    vAlpha = aAlpha;
    vIntensity = aIntensity;
    vAlong = uv.y;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,aM=`
  uniform float uTime;
  uniform float uOpacity;
  varying float vAcross;
  varying float vAlpha;
  varying float vIntensity;
  varying float vAlong;
  void main() {
    float d = abs(vAcross * 2.0 - 1.0); // 0 centre, 1 edge
    float outer = 1.0 - smoothstep(0.74, 1.0, d);
    float core = 1.0 - smoothstep(0.0, 0.66, d);
    vec3 deep = vec3(0.022, 0.070, 0.190);
    vec3 mid  = vec3(0.058, 0.175, 0.400);
    vec3 rim  = vec3(0.360, 0.560, 0.840);
    vec3 col = mix(mid, deep, core * (0.5 + 0.4 * vIntensity));
    // Bright packed-snow shoulder lines either side of the groove.
    float shoulder = smoothstep(0.48, 0.72, d) * (1.0 - smoothstep(0.74, 0.95, d));
    col = mix(col, rim, shoulder * 0.85);
    // Subtle icy ridge shimmer scrolling down the trench.
    float ridge = 0.5 + 0.5 * sin(vAlong * 6.0 - uTime * 0.9 + vAcross * 6.0);
    col += vec3(0.035, 0.05, 0.07) * ridge * core;
    float alpha = outer * mix(0.68, 0.96, core) * vAlpha * uOpacity;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;function lM(n){const e=new Float32Array(On),t=new Float32Array(On),i=new Float32Array(On),s=new Float32Array(On),r=new Float32Array(On);let o=0,a=0,l=!1,c=0,u=0,f=0;const h=On*iM,p=new Float32Array(h*3),g=new Float32Array(h*2),S=new Float32Array(h),m=new Float32Array(h),d=new Uint16Array((On-1)*(Ui-1)*6);{let C=0;for(let U=0;U<On-1;U++){const P=U*Ui,O=(U+1)*Ui;for(let I=0;I<Ui-1;I++)d[C++]=P+I,d[C++]=O+I,d[C++]=P+I+1,d[C++]=P+I+1,d[C++]=O+I,d[C++]=O+I+1}}const v=new Ut;v.setAttribute("position",new mt(p,3).setUsage(Sn)),v.setAttribute("uv",new mt(g,2).setUsage(Sn)),v.setAttribute("aAlpha",new mt(S,1).setUsage(Sn)),v.setAttribute("aIntensity",new mt(m,1).setUsage(Sn)),v.setIndex(new mt(d,1)),v.setDrawRange(0,0),v.boundingSphere=new Kn(new z,1e6);const b=new yn({uniforms:{uTime:{value:0},uOpacity:{value:1}},vertexShader:oM,fragmentShader:aM,transparent:!0,depthWrite:!1,depthTest:!0,side:Zt,blending:ui,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),M=new ne(v,b);M.frustumCulled=!1,M.renderOrder=2,M.name="carveTrail",n.add(M);function T(){const C=a<On?0:o;let U=0;for(let O=0;O<a;O++){const I=(C+O)%On,L=e[I],R=t[I],B=i[I],W=s[I],k=r[I];let V=I,K=I;O>0&&(V=(C+O-1)%On),O<a-1&&(K=(C+O+1)%On);let se=e[K]-e[V],xe=i[K]-i[V],Z=Math.hypot(se,xe);if(Z<1e-4&&(se=0,xe=1,Z=1),se/=Z,xe/=Z,O>0){const We=(C+O-1)%On;U+=Math.hypot(L-e[We],B-i[We])}const be=-xe,Ae=se,he=Ke(W*(1.15+.55*k),.34,.8),ve=R+sM,Ie=O*Ui,at=O===0?0:O===1?.55:1;for(let We=0;We<Ui;We++){const lt=We/(Ui-1),it=(lt*2-1)*he,de=Ie+We,Ce=de*3;p[Ce]=L+be*it,p[Ce+1]=ve,p[Ce+2]=B+Ae*it;const Te=de*2;g[Te]=lt,g[Te+1]=U,S[de]=at,m[de]=k}}const P=a>1?(a-1)*(Ui-1)*6:0;v.setDrawRange(0,P),v.attributes.position.needsUpdate=!0,v.attributes.uv.needsUpdate=!0,v.attributes.aAlpha.needsUpdate=!0,v.attributes.aIntensity.needsUpdate=!0}function A(C,U=.35,P=.5){if(!C)return;const O=C.x,I=C.y,L=C.z;if(!Number.isFinite(O)||!Number.isFinite(I)||!Number.isFinite(L))return;if(l){const W=O-c,k=I-u,V=L-f;if(W*W+k*k+V*V<rM)return}const R=Ke(Number.isFinite(U)?U:.35,.05,3),B=Ke(Number.isFinite(P)?P:.5,0,1);e[o]=O,t[o]=I,i[o]=L,s[o]=R,r[o]=B,o=(o+1)%On,a<On&&a++,l=!0,c=O,u=I,f=L,T()}function x(){o=0,a=0,l=!1,v.setDrawRange(0,0)}function y(C,U){b.uniforms.uTime.value=U,b.uniforms.uOpacity.value=.94+.06*Math.sin(U*1.8)}function F(){n.remove(M),v.dispose(),b.dispose()}return{addPoint:A,clear:x,update:y,mesh:M,dispose:F}}const pf=.9,ds=.14,cM=.85,uM=.85,fM=120,hM=60/fM,Ph=hM/4,fa=16,mf=Ph*fa,dM=.12,pM=25,Lh=[{root:33,chord:[57,60,64,67]},{root:29,chord:[53,57,60,64]},{root:36,chord:[55,59,60,64]},{root:40,chord:[52,55,59,62]},{root:33,chord:[57,60,64,67]},{root:29,chord:[53,57,60,64]},{root:38,chord:[50,53,57,60]},{root:40,chord:[52,55,59,62]}],mM=Lh.length*fa,gM=new Set([2,6,10,14]),xM=new Set([3,7,11,15]),_M=[0,2,4,6,8,10,12,14],vM=[0,2,1,3,2,1,3,2],qn=n=>440*Math.pow(2,(n-69)/12);function MM(){let n=null,e=!1,t=!1,i=!1,s=null,r=null,o=null,a=null,l=null,c=null,u=null,f=null,h=null,p=null,g=null,S=null,m=null,d=null,v=ds,b=0,M=0,T=0,A=0,x=0,y=null,F=0,C=0;function U(j){const X=Math.max(1,Math.floor(n.sampleRate*j)),te=n.createBuffer(1,X,n.sampleRate),D=te.getChannelData(0);for(let pe=0;pe<X;pe++)D[pe]=Math.random()*2-1;return te}function P(j,X,te,D,pe,le,Ee={}){if(!n)return null;const{attack:ie=.005,bus:Ve=a,detune:ze=0,hold:ke=0}=Ee;if(!Ve)return null;const N=Math.min(ie,pe*.6),w=n.createOscillator();w.type=j,w.frequency.setValueAtTime(Math.max(1,X),D),te&&te!==X&&w.frequency.exponentialRampToValueAtTime(Math.max(1,te),D+pe),ze&&(w.detune.value=ze);const Y=n.createGain();return Y.gain.setValueAtTime(1e-4,D),Y.gain.exponentialRampToValueAtTime(Math.max(2e-4,le),D+N),ke>0&&Y.gain.setValueAtTime(Math.max(2e-4,le),D+Math.min(N+ke,pe*.9)),Y.gain.exponentialRampToValueAtTime(1e-4,D+pe),w.connect(Y),Y.connect(Ve),w.start(D),w.stop(D+pe+.03),w.onended=()=>{try{w.disconnect(),Y.disconnect()}catch{}},w}function O(j,X,te,D={}){if(!n||!c)return null;const{type:pe="bandpass",freq:le=2e3,freqEnd:Ee=0,Q:ie=1,attack:Ve=.004,bus:ze=a,rate:ke=1}=D;if(!ze)return null;const N=Math.min(Ve,X*.6),w=n.createBufferSource();w.buffer=c,w.loop=!0,w.playbackRate.value=ke;const Y=n.createBiquadFilter();Y.type=pe,Y.frequency.setValueAtTime(Math.max(20,le),j),Ee&&Y.frequency.exponentialRampToValueAtTime(Math.max(20,Ee),j+X),Y.Q.value=ie;const ye=n.createGain();ye.gain.setValueAtTime(1e-4,j),ye.gain.exponentialRampToValueAtTime(Math.max(2e-4,te),j+N),ye.gain.exponentialRampToValueAtTime(1e-4,j+X),w.connect(Y),Y.connect(ye),ye.connect(ze);const me=Math.random()*Math.max(0,c.duration-.01);return w.start(j,me),w.stop(j+X+.03),w.onended=()=>{try{w.disconnect(),Y.disconnect(),ye.disconnect()}catch{}},w}function I(j,X,te,D){const pe=n.createBufferSource();pe.buffer=c,pe.loop=!0;const le=n.createBiquadFilter();le.type=j,le.frequency.value=X,le.Q.value=te;const Ee=n.createGain();return Ee.gain.value=0,pe.connect(le),le.connect(Ee),Ee.connect(D),pe.start(0,Math.random()*1.5),{src:pe,filter:le,out:Ee}}function L(){r=n.createDynamicsCompressor(),r.threshold.value=-8,r.knee.value=10,r.ratio.value=10,r.attack.value=.003,r.release.value=.25,s=n.createGain(),s.gain.value=i?0:pf,r.connect(s),s.connect(n.destination),o=n.createGain(),o.gain.value=ds,o.connect(r),a=n.createGain(),a.gain.value=cM,a.connect(r),l=n.createGain(),l.gain.value=uM,l.connect(r),c=U(2),u=I("lowpass",260,.6,l),f=I("bandpass",1e3,.8,l),h=I("bandpass",2400,1.3,l),p=I("bandpass",3800,7,l),g=I("lowpass",520,1.1,l),S=n.createOscillator(),S.type="sawtooth",S.frequency.value=58,m=n.createBiquadFilter(),m.type="lowpass",m.frequency.value=220,m.Q.value=1.2,d=n.createGain(),d.gain.value=0,S.connect(m),m.connect(d),d.connect(l),S.start(),v=ds,b=0,M=0,T=0,A=0,x=0}function R(j,X){const te=mf,D=n.createBiquadFilter();D.type="lowpass",D.frequency.setValueAtTime(700,X),D.frequency.linearRampToValueAtTime(1250,X+te*.5),D.frequency.linearRampToValueAtTime(800,X+te),D.Q.value=.6;const pe=n.createGain();pe.gain.setValueAtTime(1e-4,X),pe.gain.exponentialRampToValueAtTime(.4,X+.8),pe.gain.setValueAtTime(.4,X+te-.15),pe.gain.exponentialRampToValueAtTime(1e-4,X+te+.85),D.connect(pe),pe.connect(o);const le=X+te+.95;let Ee=null;for(const ie of j){const Ve=qn(ie);for(const ze of[-6,6]){const ke=n.createOscillator();ke.type="sawtooth",ke.frequency.value=Ve,ke.detune.value=ze;const N=n.createGain();N.gain.value=.16,ke.connect(N),N.connect(D),ke.start(X),ke.stop(le),ke.onended=()=>{try{ke.disconnect(),N.disconnect()}catch{}},Ee=ke}}Ee&&(Ee.onended=()=>{try{D.disconnect(),pe.disconnect()}catch{}})}function B(j,X){const te=qn(j),D=mf,pe=n.createOscillator();pe.type="sine",pe.frequency.value=te;const le=n.createOscillator();le.type="triangle",le.frequency.value=te*2;const Ee=n.createGain();Ee.gain.value=.22;const ie=n.createBiquadFilter();ie.type="lowpass",ie.frequency.value=180,ie.Q.value=.5;const Ve=n.createGain();Ve.gain.setValueAtTime(1e-4,X),Ve.gain.exponentialRampToValueAtTime(.5,X+.05),Ve.gain.setValueAtTime(.5,X+D-.12),Ve.gain.exponentialRampToValueAtTime(1e-4,X+D+.06),pe.connect(ie),le.connect(Ee),Ee.connect(ie),ie.connect(Ve),Ve.connect(o);const ze=X+D+.12;pe.start(X),le.start(X),pe.stop(ze),le.stop(ze),pe.onended=()=>{try{pe.disconnect(),le.disconnect(),Ee.disconnect(),ie.disconnect(),Ve.disconnect()}catch{}}}function W(j,X){P("sine",115,46,j,.22,X,{attack:.004,bus:o})}function k(j){O(j,.09,.2,{type:"bandpass",freq:1900,Q:1.6,attack:.003,bus:o}),P("triangle",190,140,j,.07,.1,{attack:.002,bus:o})}function V(j,X){O(j,.045,X,{type:"highpass",freq:6500,Q:.7,attack:.002,bus:o})}function K(j,X,te){P("triangle",j,j,X,.4,te,{attack:.004,bus:o}),P("sine",j*2,j*2,X,.2,te*.3,{attack:.004,bus:o})}function se(j,X){const te=Math.floor(j/fa),D=j%fa,pe=Lh[te];D===0&&(R(pe.chord,X),B(pe.root,X)),D===0||D===8?W(X,.5):D===11&&te&1&&W(X,.24),(D===4||D===12)&&k(X),gM.has(D)?V(X,.16):xM.has(D)&&V(X,.055);const le=_M.indexOf(D);if(le>=0){const Ee=pe.chord[vM[le]]+12;K(qn(Ee),X,le===0||le===4?.2:.13)}}function xe(){if(!n||t||n.state!=="running")return;const j=n.currentTime;for(C<j-.25&&(C=j+.05);C<j+dM;)se(F,C),C+=Ph,F=(F+1)%mM}function Z(j,X,te,D){const pe=n.createOscillator();pe.type="sawtooth",pe.frequency.value=j;const le=n.createOscillator();le.type="sawtooth",le.frequency.value=j,le.detune.value=7;const Ee=n.createGain();Ee.gain.value=.5;const ie=n.createBiquadFilter();ie.type="lowpass",ie.Q.value=1.1,ie.frequency.setValueAtTime(650,X),ie.frequency.exponentialRampToValueAtTime(1900,X+.07),ie.frequency.exponentialRampToValueAtTime(1100,X+te);const Ve=n.createGain();Ve.gain.setValueAtTime(1e-4,X),Ve.gain.exponentialRampToValueAtTime(D,X+.035),Ve.gain.setValueAtTime(D,X+te*.72),Ve.gain.exponentialRampToValueAtTime(1e-4,X+te),pe.connect(Ee),le.connect(Ee),Ee.connect(ie),ie.connect(Ve),Ve.connect(a),pe.start(X),le.start(X),pe.stop(X+te+.05),le.stop(X+te+.05),pe.onended=()=>{try{pe.disconnect(),le.disconnect(),Ee.disconnect(),ie.disconnect(),Ve.disconnect()}catch{}}}function be(j,X,te,D){const pe=n.createOscillator();pe.type="sawtooth",pe.frequency.value=j;const le=n.createOscillator();le.type="triangle",le.frequency.value=j*2,le.detune.value=4;const Ee=n.createGain();Ee.gain.value=.28;const ie=n.createBiquadFilter();ie.type="lowpass",ie.Q.value=.9,ie.frequency.setValueAtTime(900,X),ie.frequency.exponentialRampToValueAtTime(2600,X+.04),ie.frequency.exponentialRampToValueAtTime(1500,X+te);const Ve=n.createGain(),ze=Math.max(.04,Math.min(te*.55,.3));Ve.gain.setValueAtTime(1e-4,X),Ve.gain.exponentialRampToValueAtTime(D,X+.018),Ve.gain.exponentialRampToValueAtTime(D*.72,X+ze),Ve.gain.setValueAtTime(D*.72,X+te*.72),Ve.gain.exponentialRampToValueAtTime(1e-4,X+te),pe.connect(ie),le.connect(Ee),Ee.connect(ie),ie.connect(Ve),Ve.connect(a),pe.start(X),le.start(X),pe.stop(X+te+.05),le.stop(X+te+.05),pe.onended=()=>{try{pe.disconnect(),le.disconnect(),Ee.disconnect(),ie.disconnect(),Ve.disconnect()}catch{}}}function Ae(){if(!n||t)return;const j=n.currentTime+.002;P("sine",200,88,j,.12,.3,{attack:.004}),P("triangle",420,180,j,.08,.1,{attack:.003}),O(j,.24,.16,{type:"bandpass",freq:450,freqEnd:1700,Q:.9,attack:.05}),O(j+.09,.22,.1,{type:"bandpass",freq:1800,freqEnd:620,Q:.9,attack:.03})}function he(j){if(!n||t)return;const te=.5+.5*Ke(Number.isFinite(j)?j:.5,0,1),D=n.currentTime+.002;P("sine",135,42,D,.28,.58*te,{attack:.004}),P("triangle",92,38,D,.2,.22*te,{attack:.004}),O(D,.24,.34*te,{type:"bandpass",freq:1500,freqEnd:420,Q:.7,attack:.006}),O(D+.012,.14,.2*te,{type:"highpass",freq:2600,Q:.6,attack:.004})}function ve(j){if(!n||t)return;const X=Ke(Number.isFinite(j)?j:1,0,1),te=[81,84,88,91,93],D=X<.35?3:X<.7?4:5,pe=n.currentTime+.002;for(let le=0;le<D;le++){const Ee=qn(te[le]),ie=pe+le*.062,Ve=(.13+.07*X)*(1-le*.07);P("sine",Ee,Ee,ie,.48,Ve,{attack:.004}),P("triangle",Ee*2,Ee*2,ie,.22,Ve*.28,{attack:.004})}O(pe,.4,.035,{type:"highpass",freq:6500,Q:.7,attack:.02})}function Ie(){if(!n||t)return;const j=n.currentTime+.002;P("sine",120,48,j,.22,.32,{attack:.004}),O(j,.3,.22,{type:"bandpass",freq:900,freqEnd:350,Q:.7,attack:.01});const X=.72,te=n.createOscillator();te.type="triangle",te.frequency.setValueAtTime(540,j),te.frequency.exponentialRampToValueAtTime(320,j+.16),te.frequency.exponentialRampToValueAtTime(185,j+.36),te.frequency.exponentialRampToValueAtTime(90,j+X);const D=n.createOscillator();D.type="sine",D.frequency.setValueAtTime(15,j),D.frequency.linearRampToValueAtTime(6,j+X);const pe=n.createGain();pe.gain.setValueAtTime(26,j),pe.gain.linearRampToValueAtTime(8,j+X),D.connect(pe),pe.connect(te.frequency);const le=n.createBiquadFilter();le.type="lowpass",le.frequency.setValueAtTime(1600,j),le.frequency.exponentialRampToValueAtTime(500,j+X),le.Q.value=2.5;const Ee=n.createGain();Ee.gain.setValueAtTime(1e-4,j),Ee.gain.exponentialRampToValueAtTime(.24,j+.02),Ee.gain.setValueAtTime(.24,j+X*.6),Ee.gain.exponentialRampToValueAtTime(1e-4,j+X+.06),te.connect(le),le.connect(Ee),Ee.connect(a),te.start(j),te.stop(j+X+.1),D.start(j),D.stop(j+X+.1),te.onended=()=>{try{te.disconnect(),D.disconnect(),pe.disconnect(),le.disconnect(),Ee.disconnect()}catch{}},P("sawtooth",270,70,j+.02,.62,.07,{attack:.03})}function at(){if(!n||t)return;const j=n.currentTime+.002;[88,91,95,100].forEach((te,D)=>{const pe=qn(te),le=j+D*.032;P("sine",pe,pe,le,.55,.11,{attack:.004}),P("sine",pe*2.005,pe*2.005,le,.28,.03,{attack:.004})}),O(j,.38,.06,{type:"highpass",freq:6e3,Q:.7,attack:.015})}function We(){if(!n||t)return;const j=n.currentTime+.002;O(j,.5,.26,{type:"bandpass",freq:280,freqEnd:2600,Q:1.1,attack:.12}),O(j+.04,.45,.12,{type:"highpass",freq:1400,freqEnd:4200,Q:.7,attack:.1}),Z(qn(64),j+.03,.62,.12),Z(qn(71),j+.03,.62,.1),Z(qn(76),j+.03,.62,.05)}function lt(){if(!n||t)return;const j=n.currentTime+.002;P("sine",qn(36),qn(36),j,1.6,.22,{attack:.02});const X=[{m:72,dt:0,dur:.34},{m:76,dt:.14,dur:.34},{m:79,dt:.28,dur:.34},{m:84,dt:.46,dur:.62}];for(const pe of X){const le=qn(pe.m);be(le,j+pe.dt,pe.dur,.14),P("sine",le*2,le*2,j+pe.dt,pe.dur*.8,.05,{attack:.005})}const te=j+.74;for(const pe of[72,76,79,84])be(qn(pe),te,1.25,.085);O(j+.1,1.5,.075,{type:"highpass",freq:5200,Q:.7,attack:.25});const D=qn(88);P("sine",D,D,te,.9,.07,{attack:.004}),P("sine",D*2,D*2,te,.6,.03,{attack:.004})}function it(){if(!n||t)return;const j=n.currentTime+.002;P("sine",1450,900,j,.055,.12,{attack:.002}),P("triangle",2200,1600,j,.035,.05,{attack:.002}),O(j,.025,.04,{type:"highpass",freq:4e3,Q:.7,attack:.001})}function de(){if(t&&(t=!1,e=!1),e){if(n&&n.state==="suspended")try{const X=n.resume();X&&X.catch&&X.catch(()=>{})}catch{}return}const j=typeof globalThis<"u"?globalThis.AudioContext||globalThis.webkitAudioContext:null;if(j){try{n=new j({latencyHint:"interactive"})}catch{try{n=new j}catch{n=null;return}}if(L(),e=!0,F=0,C=n.currentTime+.08,n.state==="suspended")try{const X=n.resume();X&&X.catch&&X.catch(()=>{})}catch{}y===null&&(y=setInterval(xe,pM)),xe()}}function Ce(j,X){if(!n||t)return;const te=X||{},D=Ke(Number.isFinite(j)?j:.016,0,.1),pe=!!te.paused,le=!!te.finished,Ee=!!te.airborne,ie=!!te.boosting,Ve=!!te.grinding,ze=Ke(Number.isFinite(te.speed)?te.speed:0,0,60),ke=Ke(ze/32,0,1.25),N=Ke(Number.isFinite(te.carving)?te.carving:0,0,1);x+=D;let w=.025+Math.pow(ke,1.2)*.38;pe&&(w*=.35),Ee&&(w*=1.08),b=ut(b,w,3.2,D);const Y=.88+.12*Math.sin(x*1.7)*Math.sin(x*.63+1.3);u.out.gain.value=b*Y,u.filter.frequency.value=ut(u.filter.frequency.value,240+ke*1500+(Ee?200:0),4,D),f.out.gain.value=b*Y*.3*Ke(ke,0,1),f.filter.frequency.value=ut(f.filter.frequency.value,900+ke*1700,4,D);const ye=pe||le||Ee?0:N*(.08+.13*Ke(ke,0,1));M=ut(M,ye,9,D),h.out.gain.value=M,h.filter.frequency.value=ut(h.filter.frequency.value,1900+ke*1500+N*500,6,D),T=ut(T,pe||le?0:Ve?.13:0,14,D),p.out.gain.value=T,p.filter.frequency.value=ut(p.filter.frequency.value,3200+ke*1600,8,D),A=ut(A,pe||le?0:ie?.3:0,5,D),g.out.gain.value=A,g.filter.frequency.value=ut(g.filter.frequency.value,420+ke*520,5,D),d.gain.value=A*.35,S.frequency.value=ut(S.frequency.value,52+ke*24,5,D);const re=pe?ds*.22:le?ds*.8:ds;v=ut(v,re,pe?6:2.5,D),o.gain.value=v}function Te(j){if(i=!!j,n&&s){const X=n.currentTime;s.gain.cancelScheduledValues(X),s.gain.setTargetAtTime(i?0:pf,X,.015)}}function Oe(){return i}function Ne(){if(!n||t)return Promise.resolve();try{const j=n.suspend();return j&&j.catch?j.catch(()=>{}):Promise.resolve()}catch{return Promise.resolve()}}function je(){if(!n||t)return Promise.resolve();try{const j=n.resume();return j&&j.catch?j.catch(()=>{}):Promise.resolve()}catch{return Promise.resolve()}}function He(){if(t)return;t=!0,e=!1,y!==null&&(clearInterval(y),y=null);const j=n;if(n=null,j)try{const X=j.close();X&&X.catch&&X.catch(()=>{})}catch{}s=null,r=null,o=null,a=null,l=null,c=null,u=null,f=null,h=null,p=null,g=null,S=null,m=null,d=null,v=ds,b=0,M=0,T=0,A=0,x=0,F=0,C=0}return{start:de,update:Ce,jump:Ae,land:he,trick:ve,bail:Ie,gate:at,boostStart:We,finish:lt,uiClick:it,setMuted:Te,isMuted:Oe,suspend:Ne,resume:je,dispose:He}}const rt=n=>document.getElementById(n);function gf(n){n<0&&(n=0);const e=Math.floor(n/60),t=Math.floor(n%60),i=Math.floor(n%1*100);return`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}.${String(i).padStart(2,"0")}`}function SM(n={}){const e={hud:rt("hud"),timer:rt("timer"),checkpointLabel:rt("checkpoint-label"),progressFill:rt("progress-fill"),progressRider:rt("progress-rider"),progressMarks:rt("progress-marks"),comboPanel:rt("combo-panel"),comboScore:rt("combo-score"),comboMult:rt("combo-mult"),comboTrick:rt("combo-trick"),comboTimerFill:rt("combo-timer-fill"),score:rt("score"),bestScore:rt("best-score"),menuBest:rt("menu-best"),boostPct:rt("boost-pct"),boostFill:rt("boost-fill"),boostWrap:document.querySelector(".boost-wrap"),speed:rt("speed"),speedFill:rt("speed-fill"),speedCluster:document.querySelector(".speed-cluster"),speedState:rt("speed-state"),minimap:rt("minimap"),popups:rt("popups"),trickCallout:rt("trick-callout"),trickName:rt("trick-name"),trickPoints:rt("trick-points"),airMeter:rt("air-meter"),airFill:rt("air-fill"),stateBanner:rt("state-banner"),menu:rt("menu"),pause:rt("pause"),results:rt("results"),countdown:rt("countdown"),countdownNum:rt("countdown-num"),countdownSub:rt("countdown-sub"),loading:rt("loading-screen"),speedlines:rt("speedlines"),flash:rt("flash"),muteBtn:rt("mute-btn")},t=e.minimap.getContext("2d"),i=e.minimap.width=252,s=e.minimap.height=342;let r=0,o=0,a=0,l=0,c=null,u=!1,f=!1,h=1;const p=3,g=1500;function S(L){document.body.dataset.state=L,e.menu.classList.toggle("hidden",L!=="menu"),e.pause.classList.toggle("hidden",L!=="paused"),e.results.classList.toggle("hidden",L!=="results"),e.hud.setAttribute("aria-hidden",L!=="playing"&&L!=="paused"?"true":"false"),L!=="menu"&&e.countdown.classList.add("hidden")}function m(L){e.bestScore.textContent=Mi(L),e.menuBest.textContent=Mi(L)}function d(L){e.progressMarks.innerHTML="";for(const R of L){const B=document.createElement("i");B.style.left=`${Ke(R.t/It,0,1)*100}%`,B.dataset.gate=R.index,e.progressMarks.appendChild(B)}u=!0}function v(L,R="",B=""){for(;e.popups.children.length>=p;)e.popups.firstElementChild.remove();const W=document.createElement("div");W.className=`popup ${R}`,W.innerHTML=`${L}${B?`<small>${B}</small>`:""}`,e.popups.appendChild(W),setTimeout(()=>{W.classList.add("out"),setTimeout(()=>W.remove(),240)},g)}function b(L,R,B="clean"){const W=String(L).trim().split(" ");let k=String(L);if(W.length>1){const V=W.pop();k=`${W.join(" ")} <span class="hl">${V}</span>`}e.trickName.innerHTML=k,e.trickPoints.textContent=`+${Mi(R)}${B==="perfect"?"  •  PERFECT LANDING":B==="sketchy"?"  •  SKETCHY":""}`,e.trickCallout.classList.add("on"),e.trickCallout.classList.remove("pop"),e.trickCallout.offsetWidth,e.trickCallout.classList.add("pop"),r=1.75}function M(L,R=1.4){e.stateBanner.textContent=L,e.stateBanner.classList.add("on"),o=R}function T(L=""){e.flash.className=`on ${L}`,a=.16}function A(L,R="GET READY",B=!1){e.countdown.classList.remove("hidden"),e.countdownNum.textContent=L,e.countdownNum.classList.toggle("go",B),e.countdownSub.textContent=R,e.countdownNum.style.animation="none",e.countdownNum.offsetWidth,e.countdownNum.style.animation=""}function x(){e.countdown.classList.add("hidden")}function y(L,R){if(r>0&&(r-=L,r<=0&&e.trickCallout.classList.remove("on")),o>0&&(o-=L,o<=0&&e.stateBanner.classList.remove("on")),a>0&&(a-=L,a<=0&&(e.flash.className="")),!R)return;e.timer.textContent=gf(R.timeLeft),e.timer.classList.toggle("warn",R.timeLeft<15&&R.state==="playing"),e.checkpointLabel.textContent=`CP ${R.gatesHit}/${R.gatesTotal}`;const B=Ke(R.t/It,0,1);if(e.progressFill.style.width=`${B*100}%`,e.progressRider.style.left=`${B*100}%`,!u&&R.gates&&d(R.gates),R.gates&&c!==R.gates&&(c=R.gates),R.gates)for(let se=0;se<R.gates.length;se++){const xe=e.progressMarks.children[se];xe&&xe.classList.toggle("hit",!!R.gates[se].collected)}e.score.textContent=Mi(R.score),R.best!=null&&m(R.best);const W=!!R.boosting;e.boostFill.style.width=`${Ke(R.boost,0,100)}%`,e.boostPct.textContent=W?"BOOSTING":`${Math.round(Ke(R.boost,0,100))}%`,e.boostFill.classList.toggle("active",W),e.boostWrap?.classList.toggle("boosting",W);const k=R.speedState||"CRUISING",V=k.toLowerCase().replace(/[^a-z]/g,"");if(e.speed.textContent=Math.round(R.speedKmh),e.speedFill.style.width=`${Ke(R.speedKmh/145,0,1)*100}%`,e.speedState.textContent=k,e.speedState.dataset.state=V,e.speedCluster&&(e.speedCluster.dataset.state=V),R.comboActive&&R.comboPending>0){e.comboPanel.classList.add("on"),e.comboScore.textContent=Mi(R.comboPending);const se=R.comboMult||1;if(e.comboMult.textContent=`x${se}`,se!==h&&(h=se,se>1&&(e.comboMult.classList.remove("bump"),e.comboMult.offsetWidth,e.comboMult.classList.add("bump"))),e.comboTrick.textContent=R.comboLabel||"",e.comboTimerFill){const xe=R.comboWindow||4.2,Z=Ke((R.comboTimer??xe)/xe,0,1);e.comboTimerFill.style.width=`${Z*100}%`,e.comboTimerFill.classList.toggle("low",Z<.28)}}else e.comboPanel.classList.remove("on"),h=1;R.airborne?(e.airMeter.classList.add("on"),e.airFill.style.width=`${Ke(R.airTime/2.2,0,1)*100}%`):e.airMeter.classList.remove("on");const K=Ke((R.speedKmh-82)/48,0,1)+(R.boosting?.35:0);e.speedlines.classList.toggle("on",K>.2),K>.2&&(e.speedlines.style.opacity=`${Ke(.3+K*.48,0,.85)}`,e.speedlines.style.transform=`rotate(${R.time*14%360}deg) scale(${1+K*.08})`),l+=L,l>.05&&(l=0,F(R))}function F(L){const R=t,B=i,W=s;R.clearRect(0,0,B,W);const k=12,V=he=>B/2+(he-0)*(B/270),K=he=>k+Ke(he/It,0,1.05)*(W-k*2);R.fillStyle="rgba(4, 14, 26, 0.55)",R.fillRect(0,0,B,W),R.strokeStyle="rgba(160, 220, 255, 0.07)",R.lineWidth=1;for(let he=0;he<W;he+=28)R.beginPath(),R.moveTo(0,he),R.lineTo(B,he),R.stroke();R.beginPath();const se=60;for(let he=0;he<=se;he++){const ve=he/se*It,Ie=V(Jt(ve)-$t(ve)),at=K(ve);he===0?R.moveTo(Ie,at):R.lineTo(Ie,at)}for(let he=se;he>=0;he--){const ve=he/se*It,Ie=V(Jt(ve)+$t(ve)),at=K(ve);R.lineTo(Ie,at)}R.closePath(),R.fillStyle="rgba(150, 210, 255, 0.16)",R.fill(),R.strokeStyle="rgba(150, 220, 255, 0.4)",R.lineWidth=1.5,R.stroke(),R.beginPath();for(let he=0;he<=se;he++){const ve=he/se*It,Ie=V(Jt(ve)),at=K(ve);he===0?R.moveTo(Ie,at):R.lineTo(Ie,at)}if(R.setLineDash([5,7]),R.strokeStyle="rgba(255, 255, 255, 0.3)",R.lineWidth=1,R.stroke(),R.setLineDash([]),L.gates)for(const he of L.gates){const ve=V(he.x),Ie=K(he.t);R.beginPath(),R.arc(ve,Ie,4.5,0,Math.PI*2),R.fillStyle=he.collected?"#2ee6a6":"#16d6ff",R.fill(),R.strokeStyle="rgba(255,255,255,0.8)",R.lineWidth=1,R.stroke()}if(L.kickers)for(const he of L.kickers){const ve=V(he.x),Ie=K(he.t);R.beginPath(),R.moveTo(ve,Ie-4.5),R.lineTo(ve+4.5,Ie+3.5),R.lineTo(ve-4.5,Ie+3.5),R.closePath(),R.fillStyle="#ff7a1a",R.fill()}if(L.rails){R.strokeStyle="#ffd23f",R.lineWidth=2;for(const he of L.rails){const ve=V(he.xStart),Ie=K(he.tStart),at=V(he.xEnd),We=K(he.tEnd);R.beginPath(),R.moveTo(ve,Ie),R.lineTo(at,We),R.stroke()}}const xe=K(It);for(let he=0;he<8;he++)R.fillStyle=he%2?"#f4f9ff":"#0a1420",R.fillRect(he/8*B,xe-3,B/8,6);R.fillStyle="rgba(255,255,255,0.65)",R.font="700 13px Bahnschrift, Arial, sans-serif",R.textAlign="left",R.fillText("TOP",6,14),R.textAlign="right",R.fillText("FINISH",B-6,W-4);const Z=V(L.playerX||0),be=K(L.t||0),Ae=L.yaw||0;R.save(),R.translate(Z,be),R.rotate(-Ae),R.beginPath(),R.arc(0,0,10,0,Math.PI*2),R.fillStyle="rgba(255, 122, 26, 0.22)",R.fill(),R.beginPath(),R.moveTo(0,9),R.lineTo(6,-4),R.lineTo(0,-1),R.lineTo(-6,-4),R.closePath(),R.fillStyle="#ff7a1a",R.fill(),R.strokeStyle="#fff",R.lineWidth=1.5,R.stroke(),R.restore()}function C(L){rt("results-kicker").textContent=L.finished?"RUN COMPLETE":"TIME UP",rt("results-title").textContent=L.finished?L.courseTitle||"APEX DESCENT":"SO CLOSE",rt("results-score").textContent=Mi(L.score),rt("results-best").textContent=`PERSONAL BEST ${Mi(L.best)}${L.newBest?"  •  NEW BEST!":""}`,rt("results-time").textContent=gf(L.runTime||0),rt("results-speed").innerHTML=`${Math.round(L.topSpeedKmh)} <small>KM/H</small>`,rt("results-trick").textContent=L.bestTrick||"—",rt("results-gates").textContent=`${L.gatesHit} / ${L.gatesTotal}`,rt("results-combo").textContent=Mi(L.bestCombo);const R=rt("results-medal");R.textContent=L.medal,R.className=`medal ${L.medal==="S"?"":L.medal==="A"?"silver":"bronze"}`;const B=rt("results-legend");if(B)for(const k of B.querySelectorAll("[data-medal]"))k.classList.toggle("active",k.dataset.medal===L.medal);const W=rt("results-trick");W&&(W.title=L.bestTrick||""),S("results")}function U(L){f=L,e.muteBtn&&(e.muteBtn.textContent=`SOUND: ${L?"OFF":"ON"}`)}rt("start-btn")?.addEventListener("click",()=>n.onStart?.()),rt("resume-btn")?.addEventListener("click",()=>n.onResume?.()),rt("restart-btn")?.addEventListener("click",()=>n.onRestart?.()),rt("again-btn")?.addEventListener("click",()=>n.onRestart?.()),rt("menu-btn")?.addEventListener("click",()=>n.onMenu?.()),e.muteBtn?.addEventListener("click",()=>n.onMute?.());const P=rt("controls-toggle"),O=document.querySelector(".control-card");P?.addEventListener("click",()=>{if(!O)return;const L=O.classList.toggle("collapsed");P.textContent=L?"SHOW":"HIDE",P.setAttribute("aria-expanded",String(!L))});function I(){e.loading.classList.add("done"),setTimeout(()=>e.loading.remove(),700)}return{setState:S,setBest:m,update:y,popup:v,showTrick:b,showBanner:M,flash:T,showCountdown:A,hideCountdown:x,showResults:C,setMuted:U,hideLoading:I,get muted(){return f},elements:e}}function yM({onPress:n,onRelease:e,onPause:t,onActivate:i}={}){const s=document.getElementById("touch-controls");if(!s)return{clearActive(){},root:null};const r=new Map;function o(u){const f=r.get(u);f&&(r.delete(u),f.btn.classList.remove("active"),e?.(f.code))}function a(u){const f=u.dataset.key;if(!f)return;u.addEventListener("pointerdown",p=>{if(!(p.pointerType==="mouse"&&p.button!==0)){p.preventDefault(),p.stopPropagation(),i?.(),r.has(p.pointerId)&&o(p.pointerId);try{u.setPointerCapture(p.pointerId)}catch{}r.set(p.pointerId,{code:f,btn:u}),u.classList.add("active"),n?.(f)}});const h=p=>{r.has(p.pointerId)&&(p.preventDefault?.(),o(p.pointerId))};u.addEventListener("pointerup",h),u.addEventListener("pointercancel",h),u.addEventListener("lostpointercapture",h),u.addEventListener("contextmenu",p=>p.preventDefault())}s.querySelectorAll(".tbtn[data-key]").forEach(a);const l=document.getElementById("touch-pause");if(l){const u=()=>l.classList.remove("active");l.addEventListener("pointerdown",f=>{f.pointerType==="mouse"&&f.button!==0||(f.preventDefault(),f.stopPropagation(),i?.(),l.classList.add("active"),t?.())}),l.addEventListener("pointerup",u),l.addEventListener("pointercancel",u),l.addEventListener("pointerleave",u),l.addEventListener("contextmenu",f=>f.preventDefault())}function c(){r.clear(),s.querySelectorAll(".tbtn.active").forEach(u=>u.classList.remove("active"))}return{clearActive:c,root:s}}const Ms=new URLSearchParams(location.search),Uc=120,xa=100,bM=16.5,wM=document.getElementById("game-canvas");window.matchMedia?.("(pointer: coarse)").matches&&document.body.classList.add("touch-device");function Dh(){return document.body.classList.contains("touch-device")?1.5:1.75}const Gn=new V_({canvas:wM,antialias:!1,powerPreference:"high-performance",stencil:!1});Gn.info.autoReset=!1;Gn.shadowMap.autoUpdate=!1;Gn.setPixelRatio(Math.min(window.devicePixelRatio||1,Dh()));Gn.setSize(window.innerWidth,window.innerHeight);const gi=new qd,en=new jn(66,window.innerWidth/window.innerHeight,.12,7e3),pi=new K_(Gn);pi.addPass(new Z_(gi,en));const Ih=new sr(new Re(window.innerWidth,window.innerHeight),.26,.55,.92);pi.addPass(Ih);pi.addPass(new J_);const EM={uniforms:{tDiffuse:{value:null},uTime:{value:0},uSpeed:{value:0},uBoost:{value:0},uBail:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uSpeed;
    uniform float uBoost;
    uniform float uBail;
    varying vec2 vUv;

    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

    void main() {
      vec2 c = vUv - 0.5;
      float r2 = dot(c, c);
      // Radial speed blur + subtle chromatic fringe at the edges.
      float blur = (uSpeed * 0.022 + uBoost * 0.018) * smoothstep(0.04, 0.3, r2);
      float ca = (0.0006 + uSpeed * 0.0016 + uBail * 0.003) * (0.35 + r2 * 2.0);
      vec3 col;
      if (uSpeed + uBoost < 0.0001) {
        // Blur is exactly zero: all four loop taps collapse to the same UV.
        // Keep the chromatic fringe with 3 fetches instead of 12.
        col.r = texture2D(tDiffuse, vUv + c * ca).r;
        col.g = texture2D(tDiffuse, vUv).g;
        col.b = texture2D(tDiffuse, vUv - c * ca).b;
      } else {
        col = vec3(0.0);
        float total = 0.0;
        for (int i = 0; i < 4; i++) {
          float f = float(i) / 3.0;
          vec2 uv = vUv - c * blur * f;
          col.r += texture2D(tDiffuse, uv + c * ca).r * (1.0 - f * 0.45);
          col.g += texture2D(tDiffuse, uv).g * (1.0 - f * 0.45);
          col.b += texture2D(tDiffuse, uv - c * ca).b * (1.0 - f * 0.45);
          total += (1.0 - f * 0.45);
        }
        col /= total;
      }

      // Filmic grade: rich saturation, golden warm highlights, cool blue shadows.
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(luma), col, 1.2);
      col = (col - 0.5) * 1.115 + 0.5;
      col += vec3(0.032, 0.013, -0.02) * smoothstep(0.55, 1.0, luma);
      col += vec3(-0.014, 0.004, 0.028) * (1.0 - smoothstep(0.02, 0.42, luma));

      // Vignette + tiny film grain.
      float vig = smoothstep(1.0, 0.28, r2 * 1.72);
      col *= mix(0.76, 1.0, vig);
      float g = hash(floor(vUv * vec2(1280.0, 720.0)) + floor(uTime * 24.0));
      col += (g - 0.5) * 0.018;

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `},Yi=new yh(EM);pi.addPass(Yi);const Dr=Av(gi,Gn),TM=_v(gi);vv(gi);const Nh=Lv(gi),AM=Ov(gi),ii=qv(gi),cl=$v(gi),Zn=nM(gi),Fc=lM(gi),Rn=MM(),RM=ii.rails.map(n=>({...n,xStart:n.xAt(n.tStart),xEnd:n.xAt(n.tEnd)}));let pt="loading",Er=!1,Ir=0,Ki=Ms.get("frozen")==="1",Oc=!1;const Ct=SM({onStart:()=>es(),onResume:()=>Es(),onRestart:()=>es({skipCountdown:!0}),onMenu:()=>DM(),onMute:()=>zc()}),_={x:0,y:0,z:0,yaw:0,moveYaw:0,steer:0,speed:0,vy:0,grounded:!0,airborne:!1,airTime:0,airPeak:0,spinTotal:0,flipAngle:0,flipTotal:0,flipVel:0,grab:0,grabTime:0,boost:45,boosting:!1,braking:!1,tucking:!1,grinding:null,bail:0,bailTimer:0,bailSpin:0,bailSpinVel:0,landPulse:0,groundPitch:0,prevT:0,topSpeed:0,collideCooldown:0,sprayAccum:0,sparkAccum:0},Me={timeLeft:Uc,runTime:0,score:0,comboCount:0,comboTotal:0,comboTimer:0,comboMult:1,comboLabel:"",gatesHit:0,bestCombo:0,bestTrick:null,bestTrickPoints:0,best:Number(localStorage.getItem(kn.bestKey)||0)||0,bumpLaunched:!1,finished:!1,shake:0,startedAt:0},ln=new Set,rr=new Set,Ss=new Map;let Fi=!1,ki=0;const Kt=new z,jt=new z;let ji=0,ti=66,Nr=0,or=!1,Tr=0;function Ar(n){const e=(Jt(n+1)-Jt(n-1))*.5;return Math.atan2(e,1)}function Uh(n,e,t,i){const s=qr(e-n);return qr(n+s*(1-Math.exp(-t*i)))}function Bc(){Me.timeLeft=Uc,Me.runTime=0,Me.score=0,Me.comboCount=0,Me.comboTotal=0,Me.comboTimer=0,Me.comboMult=1,Me.comboLabel="",Me.gatesHit=0,Me.bestCombo=0,Me.bestTrick=null,Me.bestTrickPoints=0,Me.finishBonus=0,Me.bumpLaunched=!1,Me.finished=!1,Me.shake=0;for(const n of ii.gates)n.collected=!1;for(const n of ii.kickers)n.launched=!1;for(const n of Ct.elements.progressMarks.children)n.classList.remove("hit");Fc.clear(),_a(0,0,0),_.boost=45,_.topSpeed=0,Ct.hideCountdown(),Ct.elements.stateBanner.classList.remove("on"),Ct.elements.trickCallout.classList.remove("on"),Ir=0}function _a(n,e=0,t=0){const i=Jt(n)+e,s=-n,r=gt(i,s);_.x=i,_.y=r,_.z=s,_.yaw=Ar(n),_.moveYaw=_.yaw,_.steer=0,_.speed=t,_.vy=0,_.grounded=!0,_.airborne=!1,_.airTime=0,_.airPeak=0,_.spinTotal=0,_.flipAngle=0,_.flipTotal=0,_.flipVel=0,_.grab=0,_.grabTime=0,_.lastGrab=0,_.boosting=!1,_.braking=!1,_.tucking=!1,_.grinding=null,_.bail=0,_.bailTimer=0,_.bailSpin=0,_.bailSpinVel=0,_.landPulse=0,_.groundPitch=Math.atan((gt(i,s-1.2)-gt(i,s+1.2))/2.4),_.prevT=n,_.collideCooldown=0,_.sprayAccum=0,_.sparkAccum=0,Fi=!1,ki=0,ji=_.yaw,or=!1}function ul(n,e=0,t=28){_a(n,e,t),Qr()}function Fh(n,e){const t=Math.sin(ji),i=-Math.cos(ji),s=Math.cos(ji),r=Math.sin(ji),o=Ke(_.speed/44,0,1.25),a=_.boosting?1:0,l=4.55+o*.55+a*.32-(_.airborne?.32:0)+(_.grinding?.15:0),c=2.66+o*.18+a*.04-(_.airborne?.22:0)+(_.grinding?.08:0);n.set(_.x-t*l+s*-3.6,_.y+c,_.z-i*l+r*-3.6);const u=gt(n.x,n.z)+1.05;n.y<u&&(n.y=u);const f=Nh.nearColliders(n.x,n.z);for(let p=0;p<f.length;p++){const g=f[p],S=n.x-g.x,m=n.z-g.z,d=g.r+2.1,v=S*S+m*m;if(v<d*d){const b=Math.sqrt(v)||.001;n.x=g.x+S/b*d,n.z=g.z+m/b*d}}const h=8+o*2.1+a*.9;e.set(_.x+t*h+s*(_.steer*.2-.25),_.y+1.2+(_.airborne?.12:0),_.z+i*h+r*(_.steer*.2-.25))}const Zs=new z,$s=new z;function Qr(){Fh(Zs,$s),Kt.copy(Zs),jt.copy($s),Nr=0,or=!0}function Oh(n,e=!1){const t=_.airborne?_.moveYaw:_.yaw;if(e||!or)ji=t,Qr();else{ji=Uh(ji,t,_.airborne?3.2:9,n),Fh(Zs,$s);const u=_.airborne?14:19;Kt.x=ut(Kt.x,Zs.x,u,n),Kt.y=ut(Kt.y,Zs.y,11,n),Kt.z=ut(Kt.z,Zs.z,u,n),jt.x=ut(jt.x,$s.x,13,n),jt.y=ut(jt.y,$s.y,11,n),jt.z=ut(jt.z,$s.z,13,n)}const s=62+Ke(_.speed/44,0,1.25)*5+(_.boosting?4:0)-(_.airborne?2:0);ti=ut(ti,s,5,n);const r=-_.steer*.055+(_.bail>0?.22*Math.sin(_.bailTimer*10):0);Nr=ut(Nr,r,6,n);const o=Me.shake,a=performance.now()*.001,l=Math.sin(a*71.3)*o*.13+Math.sin(a*43.1)*o*.06,c=Math.cos(a*63.7)*o*.12+Math.sin(a*37.9)*o*.05;en.position.set(Kt.x+l,Kt.y+c,Kt.z),en.up.set(0,1,0),en.lookAt(jt.x+l*.4,jt.y+c*.4,jt.z),en.rotateZ(Nr),Math.abs(en.fov-ti)>.01&&(en.fov=ti,en.updateProjectionMatrix())}function CM(n,e){const t=e*.07,i=_.x,s=_.y,r=_.z,o=new z(i+11.2+Math.sin(t)*1.6,s+5.1+Math.sin(t*.8)*.3,r+17.5+Math.cos(t*.9)*1.2),a=new z(i-12.5,s+2.6,r-70);or?(Kt.x=ut(Kt.x,o.x,2.2,n),Kt.y=ut(Kt.y,o.y,2.2,n),Kt.z=ut(Kt.z,o.z,2.2,n),jt.x=ut(jt.x,a.x,2.2,n),jt.y=ut(jt.y,a.y,2.2,n),jt.z=ut(jt.z,a.z,2.2,n)):(Kt.copy(o),jt.copy(a),or=!0),en.position.copy(Kt),en.up.set(0,1,0),en.lookAt(jt),ti=ut(ti,58,2,n),Nr=0,en.rotateZ(Math.sin(t*.8)*.012),Math.abs(en.fov-ti)>.01&&(en.fov=ti,en.updateProjectionMatrix())}function PM(n){Tr+=n*.12;const e=8.2,t=_.x,i=_.y,s=_.z,r=t+Math.sin(Tr+.6)*e,o=s+Math.cos(Tr+.6)*e,a=Math.max(gt(r,o)+1.2,i+3.2+Math.sin(Tr*.7)*.5);Kt.x=ut(Kt.x,r,2.2,n),Kt.y=ut(Kt.y,a,2.2,n),Kt.z=ut(Kt.z,o,2.2,n),jt.x=ut(jt.x,t,3,n),jt.y=ut(jt.y,i+1.2,3,n),jt.z=ut(jt.z,s,3,n),en.position.copy(Kt),en.up.set(0,1,0),en.lookAt(jt),ti=ut(ti,52,2,n),Math.abs(en.fov-ti)>.01&&(en.fov=ti,en.updateProjectionMatrix())}function es(n={}){Yh();const e=!!n.skipCountdown;if(pt==="paused"){if(!e){Es();return}Rn.resume?.()}if((pt==="playing"||pt==="countdown")&&!e)return;jr(),Bc(),Ct.setState("playing");try{Rn.start()}catch{}const t=n.startT??0,i=n.lateral??0,s=n.startSpeed??14;if(n.skipCountdown){pt="playing",t>0?_a(t,i,s):(_.speed=s,Qr()),Ct.hideCountdown(),n.quiet||Ct.showBanner("DROP IN",.9),Me.startedAt=performance.now();return}pt="countdown",gs={index:0,timer:.62},Ct.showCountdown("3","GET READY")}let gs={index:0,timer:.62};const xf=[{n:"3",sub:"GET READY",go:!1},{n:"2",sub:"EYES DOWN THE LINE",go:!1},{n:"1",sub:"SEND IT",go:!1},{n:"GO!",sub:"DROP IN",go:!0}];function LM(n){if(Oh(n),gs.timer-=n,gs.timer<=0&&(gs.index++,gs.index<xf.length)){const e=xf[gs.index];Ct.showCountdown(e.n,e.sub,e.go),gs.timer=e.go?.7:.62,e.go&&(pt="playing",_.speed=14,Me.startedAt=performance.now(),Ir=.62,Qr())}}function Es(){pt==="playing"?(pt="paused",Ct.setState("paused"),Rn.suspend?.(),jr()):pt==="paused"&&(Yh(),pt="playing",Ct.setState("playing"),Rn.resume?.())}function zc(){Er=!Er,Rn.setMuted?.(Er),Ct.setMuted(Er)}function DM(){pt="menu",Bc(),Ct.setState("menu"),Ct.setBest(Me.best),or=!1,Rn.resume?.()}function li(n){if(Me.finished)return;if(Me.finished=!0,pt="results",_.boosting=!1,_.braking=!1,_.grinding=null,_.airborne=!1,_.bail=0,_.speed*=.4,jr(),Me.comboCount>=2&&Me.comboTotal>Me.bestCombo&&(Me.bestCombo=Me.comboTotal),n){const i=Math.round(Math.max(0,Me.timeLeft)*12+300);Me.finishBonus=i,Me.score+=i}const e=Me.score>Me.best;if(e){Me.best=Me.score;try{localStorage.setItem(kn.bestKey,String(Me.best))}catch{}}const t=n?Me.score>=9e3?"S":Me.score>=4500?"A":Me.score>=1800?"B":"C":"C";Rn.finish?.(),Tr=Math.atan2(Kt.x-_.x,Kt.z-_.z)-.6,Ct.showResults({finished:n,courseTitle:kn.resultsTitle,score:Me.score,best:Me.best,newBest:e,runTime:Me.runTime,topSpeedKmh:_.topSpeed*3.6,bestTrick:Me.bestTrick?`${Me.bestTrick} +${Mi(Me.bestTrickPoints)}`:"—",gatesHit:Me.gatesHit,gatesTotal:ii.gates.length,bestCombo:Me.bestCombo,medal:t}),Ct.setBest(Me.best)}function Bh(n,e,t="clean"){Me.comboCount=Math.min(5,Me.comboCount+1),Me.comboMult=Me.comboCount;const i=Math.round(e*Me.comboMult);Me.score+=i,Me.comboTotal+=i,Me.comboTimer=4.2,Me.comboLabel=n,i>Me.bestTrickPoints&&(Me.bestTrickPoints=i,Me.bestTrick=n),Me.comboCount>=2&&Me.comboTotal>Me.bestCombo&&(Me.bestCombo=Me.comboTotal),Ct.showTrick(n,i,t),Rn.trick?.(t),Me.comboMult>1&&Ct.popup(`x${Me.comboMult} COMBO`,"info")}function oc(){Me.comboCount=0,Me.comboTotal=0,Me.comboMult=1,Me.comboLabel="",Me.comboTimer=0}function zh(n="WIPEOUT"){_.bail>0||Oc||(_.bail=1.2,_.bailTimer=1.2,_.bailSpin=0,_.bailSpinVel=(Math.random()<.5?-1:1)*4.8,_.grounded=!0,_.airborne=!1,_.grinding=null,_.flipAngle=0,_.flipVel=0,_.vy=0,_.grab=0,_.grabTime=0,_.spinTotal=0,_.flipTotal=0,_.speed*=.34,oc(),Me.shake=1,Ct.flash("warm"),Ct.popup(n,"bad","COMBO LOST"),Rn.bail?.(),Zn.spawnBurst({x:_.x,y:_.y+.2,z:_.z},16,.75),Zn.spawnRing?.({x:_.x,y:_.y+.06,z:_.z},.8))}function IM(n){n.collected=!0,Me.gatesHit++,Me.timeLeft=Math.min(Uc+30,Me.timeLeft+4),_.boost=Math.min(xa,_.boost+18),Me.score+=150,Ct.popup("+4 SEC","info","BOOST GATE  +18 BOOST"),Ct.flash("warm"),Rn.gate?.(),Zn.spawnSparkle({x:_.x,y:_.y+1.2,z:_.z},26,6744575);const e=Ct.elements.progressMarks.children[n.index];e&&e.classList.add("hit")}function zo(n,e,t=!0){for(const i of ii.gates)i.collected||!(n<i.t&&e>=i.t)||(t&&Math.abs(_.x-i.x)<=i.half?IM(i):Ct.popup("GATE MISSED","bad","NO TIME BONUS"))}function fl(n,e="ollie"){_.airborne=!0,_.grounded=!1,_.vy=n,_.airTime=0,_.airPeak=0,_.spinTotal=0,_.flipAngle=0,_.flipTotal=0,_.flipVel=0,_.grab=0,_.grabTime=0,_.moveYaw=_.yaw,ki=0,Rn.jump?.(),e==="kicker"&&(Ct.popup("BIG AIR","info"),Me.shake=Math.max(Me.shake,.28)),Zn.spawnBurst({x:_.x,y:_.y+.12,z:_.z},e==="kicker"?34:20,e==="kicker"?1.25:.9),Zn.spawnRing?.({x:_.x,y:_.y+.06,z:_.z},e==="kicker"?1.1:.7)}function NM(){const n=gt(_.x,_.z);_.y=n,_.airborne=!1,_.grounded=!0;const e=Math.abs(qr(_.yaw-_.moveYaw)),t=Math.abs(Math.atan2(Math.sin(_.flipAngle),Math.cos(_.flipAngle)));if(!(_.airTime<.16||e<1.05&&t<1.05)){_.yaw=_.moveYaw,_.flipAngle=0,zh(e>=1.05?"SKETCHY LANDING":"UNDER-ROTATED");return}const s=Math.round(Math.abs(_.spinTotal)*180/Math.PI/180)*180,r=Math.round(Math.abs(_.flipTotal)/ic),o=_.grabTime>.16?_.lastGrab||_.grab:0;let a=0;const l=[];if(r>=1){const u=_.flipTotal>0?"BACKFLIP":"FRONTFLIP";l.push(r>=2?`DOUBLE ${u}`:u),a+=r>=2?1250:580}s>=180&&(l.push(String(s)),a+=s<=360?s/360*430:430+(s-360)/180*290),o===1?(l.push("METHOD"),a+=130+_.grabTime*200):o===2&&(l.push("INDY"),a+=130+_.grabTime*200),_.airTime>.4&&(a+=45*_.airTime);const c=e<.38&&t<.38?"perfect":"clean";if(_.yaw=_.moveYaw,_.flipAngle=0,_.flipVel=0,_.landPulse=1,_.speed*=.985,Me.shake=Math.max(Me.shake,.32+Ke(_.airTime,0,1.5)*.16),Zn.spawnBurst({x:_.x,y:n+.1,z:_.z},42+Math.round(_.airTime*16),1.1+Ke(_.airTime*.55,0,.85)),Zn.spawnRing?.({x:_.x,y:n+.06,z:_.z},1+Ke(_.airTime*.4,0,.8)),Rn.land?.(.55+Ke(_.airTime*.45,0,.8)),l.length>0){const u=l.join(" ");_.boost=Math.min(xa,_.boost+6+Math.min(20,a/55)),Bh(u,a,c)}else Ct.popup("CLEAN LANDING","info");_.airTime=0,_.grab=0,_.grabTime=0,_.spinTotal=0,_.flipTotal=0}function UM(n,e){const t=-e;let i=0;for(const s of ii.kickers){const r=s.length||11,o=s.width||8.2,a=r*.5,l=o*.5;if(Math.abs(t-s.t)>a||Math.abs(n-s.x)>l)continue;const c=Ke((t-(s.t-a))/r,0,1),u=Ke((n-s.x)/l,-1,1),f=Math.abs(u),h=Math.pow(c,1.28)*s.lip*(1-.16*f*f),p=Math.pow(f,3.2)*.95*Math.pow(c,1.45);i=Math.max(i,h+p)}return i}function _f(n){const e=_.grinding;if(!e)return;_.grinding=null;const t=240+Math.round(e.points);Bh("RAIL GRIND",t,"clean"),_.boost=Math.min(xa,_.boost+8),_.airborne=!0,_.grounded=!1,_.vy=n?6.6:4.2,_.moveYaw=_.yaw,_.airTime=0,_.flipAngle=0,_.flipTotal=0,_.spinTotal=0,_.grab=0,_.grabTime=0,_.y+=.08,Zn.spawnSparkle({x:_.x,y:_.y+.5,z:_.z},16,16765503),Rn.jump?.()}function FM(n,e){Ir>0&&(Ir-=n,Ir<=0&&Ct.hideCountdown()),Me.shake>.001&&(Me.shake=ut(Me.shake,0,5.5,n));const t=(ln.has("KeyD")||ln.has("ArrowRight")?1:0)-(ln.has("KeyA")||ln.has("ArrowLeft")?1:0),i=ln.has("KeyW")||ln.has("ArrowUp"),s=ln.has("KeyS")||ln.has("ArrowDown"),r=ln.has("ShiftLeft")||ln.has("ShiftRight"),o=ln.has("KeyQ"),a=ln.has("KeyE");Me.comboTimer>0&&(Me.comboTimer-=n,Me.comboTimer<=0&&(Me.comboTotal>0&&Ct.popup("COMBO BANKED","info",`+${Mi(Me.comboTotal)}`),oc())),Me.runTime+=n,Ki||(Me.timeLeft-=n),_.collideCooldown>0&&(_.collideCooldown-=n),_.landPulse>0&&(_.landPulse=Math.max(0,_.landPulse-n*3.2));const l=-_.z;if(_.prevT=l,_.bail>0){_.bailTimer-=n,_.bail=Ke(_.bailTimer/1.2,0,1),_.speed=Math.max(4,_.speed-18*n),_.x+=Math.sin(_.moveYaw)*_.speed*n,_.z-=Math.cos(_.moveYaw)*_.speed*n,zo(l,-_.z,!1);const R=gt(_.x,_.z);_.y=ut(_.y,R,18,n),_.bailSpin+=_.bailSpinVel*n,_.bailSpinVel=ut(_.bailSpinVel,0,2.2,n),_.steer=ut(_.steer,0,6,n),_.bailTimer<=0&&(_.bail=0,_.bailSpin=0,_.bailSpinVel=0,_.yaw=Ar(-_.z),_.moveYaw=_.yaw,_.speed=Math.max(_.speed,10)),_.boosting=!1,ps(n),!Ki&&Me.timeLeft<=0&&li(!1);return}if(_.grinding){const R=_.grinding,B=R.rail,W=-_.z;_.speed=Math.max(20,_.speed+2.2*n);const k=Ar(W);_.yaw=Uh(_.yaw,k,12,n),_.moveYaw=_.yaw,_.z-=Math.cos(_.yaw)*_.speed*n,zo(l,-_.z),_.x=B.xAt(-_.z);const V=gt(_.x,_.z)+B.height+.055;if(_.y=V,_.steer=ut(_.steer,t*.35,8,n),R.points+=(64+_.speed*1.1)*n,_.boost=Math.min(xa,_.boost+3.5*n),_.sparkAccum+=n,_.sparkAccum>.02&&(_.sparkAccum=0,Zn.spawnSparkle({x:_.x+(Math.random()-.5)*.3,y:_.y-.02,z:_.z+.1},5,Math.random()<.5?16765503:16747054)),Fi?(Fi=!1,_f(!0)):-_.z>=B.tEnd-.2&&_f(!1),ps(n),!Ki){if(-_.z>=It)return li(!0);if(Me.timeLeft<=0)return li(!1)}return}if(_.airborne){_.airTime+=n,_.steer=ut(_.steer,t,12,n),_.yaw+=t*6.4*n,_.spinTotal+=t*6.4*n;const R=ki;_.flipVel=ut(_.flipVel,R*6.4,13,n),_.flipAngle+=_.flipVel*n,_.flipTotal+=_.flipVel*n;const B=o?1:a?2:0;B!==0&&(_.grab===0&&(_.grabTime=0),_.lastGrab=B),_.grab=B,B!==0&&(_.grabTime+=n);const W=r&&_.boost>.5;W&&!_.boosting&&Rn.boostStart?.(),_.boosting=W,_.boosting&&(_.boost=Math.max(0,_.boost-22*n));const k=_.speed+(_.boosting?6:0);_.x+=Math.sin(_.moveYaw)*k*n,_.z-=Math.cos(_.moveYaw)*k*n,zo(l,-_.z),_.speed=Math.max(8,_.speed-.4*n),_.vy-=bM*n,_.y+=_.vy*n,_.airPeak=Math.max(_.airPeak,_.y-gt(_.x,_.z)),_.topSpeed=Math.max(_.topSpeed,_.speed+(_.boosting?6:0)),Fi&&(Fi=!1),_.sprayAccum+=n*12,_.sprayAccum>1&&(_.sprayAccum=0,Zn.spawnSparkle({x:_.x,y:_.y+.1,z:_.z},1,10479871));const V=gt(_.x,_.z);if(_.y<=V&&_.vy<0&&NM(),ps(n),!Ki){if(-_.z>=It)return li(!0);if(Me.timeLeft<=0)return li(!1)}return}const c=-_.z,u=Nc(_.x,_.z),f=Jt(c),h=_.x-f,p=$t(c);if(Math.abs(h)>p*2.75){_a(c,0,Math.max(10,_.speed*.6)),oc(),Ct.popup("COURSE RESET","info"),Ct.flash("warm"),Qr(),ps(n);return}_.steer=ut(_.steer,t,11,n);const g=(1.78-Ke(_.speed,0,46)*.012)*qe(.72,1,u);_.yaw+=_.steer*g*n;const S=1-Math.min(1,Math.abs(_.steer)*1.2);if(S>.01){const R=Ar(c)-Ke(h*.022,-.55,.55);_.yaw+=qr(R-_.yaw)*(1-Math.exp(-1.35*n))*S}_.yaw=qr(_.yaw),_.moveYaw=_.yaw;const m=gt(_.x,_.z),d=gt(_.x,_.z-1.2),v=(m-d)/1.2;_.tucking=i&&!s,_.braking=s;const b=r&&_.boost>.5&&!s;b&&!_.boosting&&Rn.boostStart?.(),_.boosting=b,_.boosting&&(_.boost=Math.max(0,_.boost-22*n));const M=qe(.0062,_.tucking?.0023:.0035,u);let T=34*v-M*_.speed*_.speed;_.tucking&&(T+=1.7),_.boosting&&(T+=8.6),_.braking&&(T-=18),T-=Math.abs(_.steer)*_.speed*.05,_.speed=Ke(_.speed+T*n,4,_.boosting?52:46),_.topSpeed=Math.max(_.topSpeed,_.speed),_.x+=Math.sin(_.yaw)*_.speed*n,_.z-=Math.cos(_.yaw)*_.speed*n;const A=-_.z;_.x-Jt(A);let x=gt(_.x,_.z)+UM(_.x,_.z);if(_.y=x,_.groundPitch=ut(_.groundPitch,Math.atan((gt(_.x,_.z-1.2)-gt(_.x,_.z+1.2))/2.4),12,n),!Oc&&_.collideCooldown<=0){const R=Nh.nearColliders(_.x,_.z);for(let B=0;B<R.length;B++){const W=R[B],k=_.x-W.x,V=_.z-W.z,K=W.r+.42;if(k*k+V*V<K*K){const se=Math.hypot(k,V)||1;_.x+=k/se*(K-se+.2),_.z+=V/se*(K-se+.2),_.collideCooldown=1,zh("TREE CHECK!");break}}}zo(l,A);for(const R of ii.kickers)if(!R.launched&&l<R.launchT&&A>=R.launchT&&Math.abs(_.x-R.x)<=R.half){R.launched=!0;const B=7.7+_.speed*.085+(_.boosting?.7:0);if(fl(B,"kicker"),ps(n),!Ki){if(-_.z>=It)return li(!0);if(Me.timeLeft<=0)return li(!1)}return}if(un===2&&!Me.bumpLaunched&&l<ca&&A>=ca&&(Me.bumpLaunched=!0,Math.abs(_.x-Jt(A))<$t(A)*.9&&_.speed>16&&!_.braking)){const B=2.8+_.speed*.028;if(fl(B,"bump"),ps(n),!Ki){if(-_.z>=It)return li(!0);if(Me.timeLeft<=0)return li(!1)}return}for(const R of ii.rails)if(l<R.tStart&&A>=R.tStart&&Math.abs(_.x-R.xAt(R.tStart))<1.15&&_.speed>7){_.grinding={rail:R,points:0},_.x=R.xAt(A),_.y=gt(_.x,_.z)+R.height+.055,_.yaw=Ar(A),_.moveYaw=_.yaw,_.airborne=!1,_.grounded=!0,_.vy=0,_.speed=Math.max(_.speed,19),_.sparkAccum=0,Ct.popup("RAIL GRIND","info","SPACE TO POP"),Rn.gate?.();break}if(Fi){Fi=!1;const R=6.8+_.speed*.075;fl(R,"ollie")}const y=Math.sin(_.yaw),F=-Math.cos(_.yaw),C=Math.cos(_.yaw),U=Math.sin(_.yaw),P=Ke(_.speed/40,0,1.3);if(_.speed>4){const R=.16+Math.abs(_.steer)*.28+(_.braking?.22:0);Fc.addPoint({x:_.x,y:_.y,z:_.z},R,.55+Math.abs(_.steer)*.35)}const O=Math.abs(_.steer),I=(O>.15?O*P*36:0)+(_.braking?42:0)+(P>.35?P*7:0)+(u<.45&&P>.3?28:0)+(_.landPulse>.1?30*_.landPulse:0);_.sprayAccum+=n*I;let L=0;for(;_.sprayAccum>=1&&L++<5;){_.sprayAccum-=1;const R=_.steer>=0?-1:1,B=_.x-y*.62+C*R*.28,W=_.z-F*.62+U*R*.28,k={x:-y*.72+C*R*(.62+O*.55),y:.48+Math.random()*.26,z:-F*.72+U*R*(.62+O*.55)};Zn.spawnSpray({x:B,y:_.y+.1,z:W},k,_.braking?3:2,.62+P*.55+(u<.5?.25:0))}if(_.boosting&&(_.sparkAccum+=n,_.sparkAccum>.045&&(_.sparkAccum=0,Zn.spawnSparkle({x:_.x-y*.85,y:_.y+.16,z:_.z-F*.85},2,Math.random()<.5?16747054:6744575))),ps(n),!Ki){if(-_.z>=It)return li(!0);if(Me.timeLeft<=0)return li(!1)}}function ps(n,e,t){Oh(n);const i=_.airborne||_.bail>0?0:Math.abs(_.steer);Rn.update?.(n,{speed:_.speed,airborne:_.airborne,carving:i,boosting:_.boosting,grinding:!!_.grinding,paused:pt==="paused",finished:pt==="results"})}function ko(n,e){cl.root.position.set(_.x,_.y,_.z),cl.root.rotation.y=_.yaw;const t=_.airborne?_.flipAngle:0;Ke(_.speed/40,0,1.4),cl.update(n,e,{speed:_.speed,steer:_.steer,airborne:_.airborne,grab:_.airborne?_.grab:0,boost:_.boosting,bail:_.bail,grinding:!!_.grinding,braking:_.braking,flipAngle:t,groundPitch:_.airborne?_.groundPitch*.4:_.groundPitch,landPulse:_.landPulse,carveShift:-_.steer*.05,bailSpin:_.bail>0?_.bailSpin:0})}function OM(){const n=-_.z;let e="CRUISING";return _.bail>0?e="WIPEOUT":_.airborne?e="AIRBORNE":_.grinding?e="GRINDING":_.boosting?e="BOOSTING":_.braking?e="BRAKING":_.tucking?e="TUCKED":Math.abs(_.steer)>.35?e="CARVING":Nc(_.x,_.z)<.45&&(e="OFF-PISTE"),{state:pt,time:performance.now()*.001,t:n,timeLeft:Me.timeLeft,score:Me.score,best:Me.best,boost:_.boost,boosting:_.boosting,speedKmh:(_.speed+(_.boosting?6:0))*3.6,speedState:e,comboActive:Me.comboCount>0&&Me.comboTimer>0,comboPending:Me.comboTotal,comboMult:Me.comboMult,comboLabel:Me.comboLabel,comboTimer:Me.comboTimer,comboWindow:4.2,gatesHit:Me.gatesHit,gatesTotal:ii.gates.length,gates:ii.gates,kickers:ii.kickers,rails:RM,playerX:_.x,yaw:_.yaw,airborne:_.airborne,airTime:_.airTime}}let vf=performance.now(),Mf=0,Sf=0,yf=!1;function kh(n){requestAnimationFrame(kh);const e=Math.min(.05,Math.max(1e-4,(n-vf)/1e3));vf=n;const t=pt==="paused",i=t!==yf;yf=t;const s=document.body.classList.contains("touch-device"),r=i||!t&&(!s||(Sf&1)===0);Sf++,r&&(Gn.shadowMap.needsUpdate=!0),pt!=="paused"&&(Mf+=e);const o=Mf;if(pt==="menu"?(CM(e,o),_.steer=0,_.speed=0,_.airborne=!1,_.bail=0,_.boosting=!1,_.y=gt(_.x,_.z),ko(e,o)):pt==="countdown"?(LM(e),_.y=gt(_.x,_.z),_.speed=0,ko(e,o)):pt==="playing"?(FM(e),ko(e,o)):pt==="paused"||pt==="results"&&(_.speed=ut(_.speed,0,2.5,e),_.x+=Math.sin(_.moveYaw)*_.speed*e,_.z-=Math.cos(_.moveYaw)*_.speed*e,_.y=gt(_.x,_.z),PM(e),ko(e,o)),ii.startArch.visible=pt!=="menu",pt!=="paused"){AM.update(o),Dr.update(o,en,_),Zn.update(e,o,en.position,pt==="playing"?_.speed:0),Fc.update(e,o),Yi.uniforms.uTime.value=o;const a=Ke((_.speed*3.6-80)/52,0,1);Yi.uniforms.uSpeed.value=ut(Yi.uniforms.uSpeed.value,pt==="playing"?a:0,4,e),Yi.uniforms.uBoost.value=ut(Yi.uniforms.uBoost.value,_.boosting?1:0,6,e),Yi.uniforms.uBail.value=ut(Yi.uniforms.uBail.value,_.bail>0?1:0,8,e),TM.material.userData.time.value=o}(pt==="playing"||pt==="paused"||pt==="countdown")&&Ct.update(e,OM()),Gn.info.reset(),pi.render()}function BM(n){return rr.has(n)||(Ss.get(n)||0)>0}function Gh(n,e="keyboard"){if(e==="keyboard"){if(rr.has(n))return;rr.add(n)}else Ss.set(n,(Ss.get(n)||0)+1);ln.add(n),n==="KeyS"||n==="ArrowDown"?ki=1:(n==="KeyW"||n==="ArrowUp")&&(ki=-1),n==="Space"?(Fi=!0,pt==="menu"&&es()):n==="Enter"?pt==="menu"?es():pt==="results"?es({skipCountdown:!0}):pt==="paused"&&Es():n==="Escape"||n==="KeyP"?(pt==="playing"||pt==="paused")&&Es():n==="KeyM"?zc():n==="KeyF"?qh():n==="KeyR"&&(pt==="playing"||pt==="paused"||pt==="results")&&es({skipCountdown:!0})}function Hh(n,e="keyboard"){if(e==="keyboard")rr.delete(n);else{const s=(Ss.get(n)||0)-1;s>0?Ss.set(n,s):Ss.delete(n)}BM(n)||ln.delete(n);const t=ln.has("KeyS")||ln.has("ArrowDown"),i=ln.has("KeyW")||ln.has("ArrowUp");(n==="KeyS"||n==="ArrowDown")&&(ki=t?1:i?-1:0),(n==="KeyW"||n==="ArrowUp")&&(ki=i?-1:t?1:0)}function jr(){rr.clear(),Ss.clear(),ln.clear(),ki=0,Vh?.clearActive()}let Vh=null;function Wh(){document.body.classList.contains("touch-device")||(document.body.classList.add("touch-device"),Gc(),va())}window.addEventListener("pointerdown",n=>{n.pointerType==="touch"&&Wh()},{capture:!0,passive:!0});window.addEventListener("keydown",n=>{const e=n.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&n.preventDefault(),n.repeat){e!=="ShiftLeft"&&e!=="ShiftRight"&&(rr.add(e),ln.add(e));return}Gh(e,"keyboard")});window.addEventListener("keyup",n=>{Hh(n.code,"keyboard")});window.addEventListener("blur",jr);document.addEventListener("visibilitychange",()=>{document.hidden&&(pt==="playing"?Es():jr())});Vh=yM({onPress:n=>Gh(n,"touch"),onRelease:n=>Hh(n,"touch"),onPause:()=>{(pt==="playing"||pt==="paused")&&Es()},onActivate:Wh});function va(){const n=window.innerWidth,e=window.innerHeight;en.aspect=n/e,en.updateProjectionMatrix();const t=Math.min(window.devicePixelRatio||1,Dh());Gn.setPixelRatio(t),Gn.setSize(n,e),pi._pixelRatio!==t&&pi.setPixelRatio(t),pi.setSize(n,e),Ih.resolution.set(n,e),Dr.resize?.(n,e),pt==="playing"&&document.body.classList.contains("touch-device")&&e>n&&Es()}window.addEventListener("resize",va);va();function Ma(){return document.body.classList.contains("touch-device")||!!window.matchMedia?.("(pointer: coarse)").matches}function Sa(){return!!(window.matchMedia?.("(display-mode: standalone)").matches||window.matchMedia?.("(display-mode: fullscreen)").matches||window.navigator.standalone===!0)}function kc(){const n=document.documentElement;return!!(n.requestFullscreen||n.webkitRequestFullscreen||n.webkitRequestFullScreen||n.msRequestFullscreen)}function eo(){return!!(document.fullscreenElement||document.webkitFullscreenElement||document.webkitCurrentFullScreenElement||document.msFullscreenElement)}async function bf(){try{screen.orientation&&typeof screen.orientation.lock=="function"&&await screen.orientation.lock("landscape")}catch{}}async function Xh({lock:n=!1}={}){if(eo())return n&&await bf(),!0;if(Sa())return!1;const e=document.documentElement,t=e.requestFullscreen||e.webkitRequestFullscreen||e.webkitRequestFullScreen||e.msRequestFullscreen;if(!t)return!1;try{const i=t.call(e);return i&&typeof i.then=="function"&&await i,n&&await bf(),!0}catch{return!1}}async function zM(){const n=document.exitFullscreen||document.webkitExitFullscreen||document.webkitCancelFullScreen||document.msExitFullscreen;if(n){try{const e=n.call(document);e&&typeof e.then=="function"&&await e}catch{}try{screen.orientation?.unlock?.()}catch{}}}function qh(){eo()?zM():Xh({lock:Ma()})}function kM(){return!navigator.userActivation||navigator.userActivation.isActive}function Yh(){!Ma()||Sa()||eo()||!kc()||!kM()||Xh({lock:!0})}function Gc(){const n=eo(),e=Sa(),t=kc();document.body.classList.toggle("no-fs-api",!t),document.body.classList.toggle("standalone-mode",e);const i=n?"EXIT FULLSCREEN":"FULLSCREEN";for(const r of document.querySelectorAll("[data-fs-toggle]")){const o=r.querySelector(".fs-label");o?o.textContent=i:r.textContent=i,r.setAttribute("aria-pressed",String(n)),r.title=n?"Exit fullscreen":"Enter fullscreen"}const s=document.getElementById("fs-hint");s&&(s.textContent="",Ma()&&!e&&t&&(s.textContent="TIP: TAP DROP IN FOR FULLSCREEN"))}for(const n of document.querySelectorAll("[data-fs-toggle]"))n.addEventListener("click",e=>{e.preventDefault(),qh()});function GM(){document.body.classList.toggle("expert-course",un===2);const n=document.getElementById("menu-kicker");n&&(n.textContent=kn.kicker);const e=document.getElementById("menu-tagline");e&&(e.textContent=kn.tagline);const t=document.getElementById("menu-drop");t&&(t.textContent=un===2?`${bh} M`:"250 M");const i=document.getElementById("menu-obstacles");i&&(i.textContent=un===2?"0+5":"6+5");const s=document.getElementById("menu-footer-left");s&&(s.textContent=kn.footer);const r=document.getElementById("hud-event-title");r&&(r.innerHTML=un===2?'AVALANCHE FACE <span class="slash">//</span> EXPERT':'APEX DESCENT <span class="slash">//</span> FREERIDE');const o=Er||Ms.get("mute")==="1";for(const a of document.querySelectorAll(".course-tab")){const l=Number(a.dataset.course),c=l===un;a.classList.toggle("active",c),a.setAttribute("aria-current",c?"page":"false"),a.addEventListener("click",u=>{if(u.preventDefault(),c)return;const f=new URL(location.href);f.search="",f.searchParams.set("course",String(l)),o&&f.searchParams.set("mute","1"),location.href=f.toString()})}}const Kh=()=>{Gc(),va()};document.addEventListener("fullscreenchange",Kh);document.addEventListener("webkitfullscreenchange",Kh);window.__APEX__={get mode(){return pt},get player(){return{..._,grinding:!!_.grinding}},get game(){return{...Me}},get input(){return{keys:[...ln],flipHold:ki,jumpQueued:Fi,touchDevice:document.body.classList.contains("touch-device")}},get course(){return{id:kn.id,name:kn.name,verticalDrop:bh,bestKey:kn.bestKey}},get fullscreen(){return{supported:kc(),active:eo(),standalone:Sa(),touch:Ma()}},getRenderStats(){const n=Gn.info,e=Gn.getContext(),t=e.getExtension("WEBGL_debug_renderer_info");let i=0,s=0,r=0,o=0;return gi.traverse(a=>{if(!a.isMesh)return;i++;const l=a.geometry,c=l.index?l.index.count/3:(l.attributes.position?.count||0)/3;a.isInstancedMesh?(s++,r+=a.count,o+=c*a.count):o+=c}),{renderer:t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER),calls:n.render.calls,triangles:n.render.triangles,points:n.render.points,geometries:n.memory.geometries,textures:n.memory.textures,programs:n.programs?.length??0,pixelRatio:Gn.getPixelRatio(),drawingBuffer:Gn.getDrawingBufferSize(new Re).toArray(),composerSize:[pi.renderTarget1.width,pi.renderTarget1.height],composerPixelRatio:pi._pixelRatio,shadowMap:Dr.sun?[Dr.sun.shadow.mapSize.x,Dr.sun.shadow.mapSize.y]:null,scene:{meshes:i,instanced:s,instances:r,triangles:Math.round(o)}}},start(n={}){pt==="menu"||pt==="results"?es({skipCountdown:!0,...n}):n.startT!=null&&ul(n.startT,n.lateral??0,n.startSpeed??28)},teleport(n,e=0,t=28){ul(n,e,t)},setTime(n){Me.timeLeft=n},setFrozen(n){Ki=!!n},setInvulnerable(n){Oc=!!n},skipToFinish(){ul(It-4,0,32)},getSnapshot(){return{mode:pt,course:un,t:-_.z,x:_.x,y:_.y,z:_.z,yaw:_.yaw,speed:_.speed,speedKmh:_.speed*3.6,airborne:_.airborne,grinding:!!_.grinding,bail:_.bail,score:Me.score,timeLeft:Me.timeLeft,runTime:Me.runTime,boost:_.boost,gatesHit:Me.gatesHit,comboCount:Me.comboCount,comboTotal:Me.comboTotal,bestTrick:Me.bestTrick,bestCombo:Me.bestCombo,finished:Me.finished}}};Gc();GM();Ct.setBest(Me.best);Bc();pt="menu";Ct.setState("menu");Ct.hideLoading();window.__READY__=!0;const HM=Ms.get("autostart")==="1";if(HM){const n=parseFloat(Ms.get("t")||"0")||0,e=parseFloat(Ms.get("lateral")||"0")||0,t=parseFloat(Ms.get("speed")||"28")||28;es({skipCountdown:!0,startT:n,lateral:e,startSpeed:t,quiet:!0})}Ms.get("mute")==="1"&&zc();requestAnimationFrame(kh);
