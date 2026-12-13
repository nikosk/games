(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const n of r)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const n={};return r.integrity&&(n.integrity=r.integrity),r.referrerPolicy&&(n.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?n.credentials="include":r.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(r){if(r.ep)return;r.ep=!0;const n=t(r);fetch(r.href,n)}})();function Wl(s,e,t,i,r,n){const a=document.createElement("dialog");a.className="ponds",a.innerHTML='<form method="dialog"><button aria-label="Close">×</button></form><strong></strong><section></section>',a.querySelector("strong").textContent="Choose a "+s.toLowerCase(),t===8&&(a.querySelector("section").style.gridTemplateColumns="repeat(4,1fr)");for(let f=0;f<t;f++){const u=document.createElement("button");u.textContent=String(f+1),f===e&&u.setAttribute("aria-current","true"),u.onclick=()=>i(f),a.querySelector("section").append(u)}document.body.append(a);const l=document.createElement("button");return l.className="choose",l.textContent=s+" "+(e+1)+" ▾",l.onclick=()=>{r(),a.showModal()},document.body.append(l),{get open(){return a.open},remove(){a.remove(),l.remove()}}}const so="180",Xc=0,Co=1,Yc=2,Xl=1,qc=2,un=3,Fn=0,At=1,Wt=2,Ln=0,Li=1,Po=2,Do=3,Lo=4,$c=5,Kn=100,Kc=101,Zc=102,Jc=103,jc=104,Qc=200,ef=201,tf=202,nf=203,ca=204,fa=205,rf=206,sf=207,af=208,of=209,lf=210,cf=211,ff=212,uf=213,hf=214,ua=0,ha=1,da=2,Ni=3,pa=4,ma=5,ga=6,va=7,Yl=0,df=1,pf=2,In=0,mf=1,gf=2,vf=3,xf=4,_f=5,Mf=6,Sf=7,ql=300,Oi=301,Bi=302,xa=303,_a=304,gs=306,Ma=1e3,Qn=1001,Sa=1002,Yt=1003,yf=1004,Tr=1005,Qt=1006,ys=1007,ei=1008,vn=1009,$l=1010,Kl=1011,cr=1012,ao=1013,ai=1014,mn=1015,vr=1016,oo=1017,lo=1018,fr=1020,Zl=35902,Jl=35899,jl=1021,Ql=1022,Xt=1023,ur=1026,hr=1027,ec=1028,co=1029,tc=1030,fo=1031,uo=1033,jr=33776,Qr=33777,es=33778,ts=33779,ya=35840,Ea=35841,Ta=35842,Aa=35843,ba=36196,wa=37492,Ra=37496,Ca=37808,Pa=37809,Da=37810,La=37811,Ia=37812,Ua=37813,Fa=37814,Na=37815,Oa=37816,Ba=37817,za=37818,Ha=37819,ka=37820,Va=37821,Ga=36492,Wa=36494,Xa=36495,Ya=36283,qa=36284,$a=36285,Ka=36286,Ef=3200,Tf=3201,Af=0,bf=1,wn="",Tt="srgb",zi="srgb-linear",ls="linear",it="srgb",ci=7680,Io=519,wf=512,Rf=513,Cf=514,nc=515,Pf=516,Df=517,Lf=518,If=519,Za=35044,Uo="300 es",en=2e3,cs=2001;class Vi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const n=r.indexOf(t);n!==-1&&r.splice(n,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let n=0,a=r.length;n<a;n++)r[n].call(this,e);e.target=null}}}const vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Es=Math.PI/180,Ja=180/Math.PI;function Un(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vt[s&255]+vt[s>>8&255]+vt[s>>16&255]+vt[s>>24&255]+"-"+vt[e&255]+vt[e>>8&255]+"-"+vt[e>>16&15|64]+vt[e>>24&255]+"-"+vt[t&63|128]+vt[t>>8&255]+"-"+vt[t>>16&255]+vt[t>>24&255]+vt[i&255]+vt[i>>8&255]+vt[i>>16&255]+vt[i>>24&255]).toLowerCase()}function $e(s,e,t){return Math.max(e,Math.min(t,s))}function Uf(s,e){return(s%e+e)%e}function Ts(s,e,t){return(1-t)*s+t*e}function jt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function rt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Ye{constructor(e=0,t=0){Ye.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),n=this.x-e.x,a=this.y-e.y;return this.x=n*i-a*r+e.x,this.y=n*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,n,a,l){let f=i[r+0],u=i[r+1],c=i[r+2],d=i[r+3];const h=n[a+0],o=n[a+1],m=n[a+2],g=n[a+3];if(l===0){e[t+0]=f,e[t+1]=u,e[t+2]=c,e[t+3]=d;return}if(l===1){e[t+0]=h,e[t+1]=o,e[t+2]=m,e[t+3]=g;return}if(d!==g||f!==h||u!==o||c!==m){let p=1-l;const v=f*h+u*o+c*m+d*g,A=v>=0?1:-1,b=1-v*v;if(b>Number.EPSILON){const _=Math.sqrt(b),y=Math.atan2(_,v*A);p=Math.sin(p*y)/_,l=Math.sin(l*y)/_}const T=l*A;if(f=f*p+h*T,u=u*p+o*T,c=c*p+m*T,d=d*p+g*T,p===1-l){const _=1/Math.sqrt(f*f+u*u+c*c+d*d);f*=_,u*=_,c*=_,d*=_}}e[t]=f,e[t+1]=u,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,n,a){const l=i[r],f=i[r+1],u=i[r+2],c=i[r+3],d=n[a],h=n[a+1],o=n[a+2],m=n[a+3];return e[t]=l*m+c*d+f*o-u*h,e[t+1]=f*m+c*h+u*d-l*o,e[t+2]=u*m+c*o+l*h-f*d,e[t+3]=c*m-l*d-f*h-u*o,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,n=e._z,a=e._order,l=Math.cos,f=Math.sin,u=l(i/2),c=l(r/2),d=l(n/2),h=f(i/2),o=f(r/2),m=f(n/2);switch(a){case"XYZ":this._x=h*c*d+u*o*m,this._y=u*o*d-h*c*m,this._z=u*c*m+h*o*d,this._w=u*c*d-h*o*m;break;case"YXZ":this._x=h*c*d+u*o*m,this._y=u*o*d-h*c*m,this._z=u*c*m-h*o*d,this._w=u*c*d+h*o*m;break;case"ZXY":this._x=h*c*d-u*o*m,this._y=u*o*d+h*c*m,this._z=u*c*m+h*o*d,this._w=u*c*d-h*o*m;break;case"ZYX":this._x=h*c*d-u*o*m,this._y=u*o*d+h*c*m,this._z=u*c*m-h*o*d,this._w=u*c*d+h*o*m;break;case"YZX":this._x=h*c*d+u*o*m,this._y=u*o*d+h*c*m,this._z=u*c*m-h*o*d,this._w=u*c*d-h*o*m;break;case"XZY":this._x=h*c*d-u*o*m,this._y=u*o*d-h*c*m,this._z=u*c*m+h*o*d,this._w=u*c*d+h*o*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],n=t[8],a=t[1],l=t[5],f=t[9],u=t[2],c=t[6],d=t[10],h=i+l+d;if(h>0){const o=.5/Math.sqrt(h+1);this._w=.25/o,this._x=(c-f)*o,this._y=(n-u)*o,this._z=(a-r)*o}else if(i>l&&i>d){const o=2*Math.sqrt(1+i-l-d);this._w=(c-f)/o,this._x=.25*o,this._y=(r+a)/o,this._z=(n+u)/o}else if(l>d){const o=2*Math.sqrt(1+l-i-d);this._w=(n-u)/o,this._x=(r+a)/o,this._y=.25*o,this._z=(f+c)/o}else{const o=2*Math.sqrt(1+d-i-l);this._w=(a-r)/o,this._x=(n+u)/o,this._y=(f+c)/o,this._z=.25*o}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,n=e._z,a=e._w,l=t._x,f=t._y,u=t._z,c=t._w;return this._x=i*c+a*l+r*u-n*f,this._y=r*c+a*f+n*l-i*u,this._z=n*c+a*u+i*f-r*l,this._w=a*c-i*l-r*f-n*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,n=this._z,a=this._w;let l=a*e._w+i*e._x+r*e._y+n*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=a,this._x=i,this._y=r,this._z=n,this;const f=1-l*l;if(f<=Number.EPSILON){const o=1-t;return this._w=o*a+t*this._w,this._x=o*i+t*this._x,this._y=o*r+t*this._y,this._z=o*n+t*this._z,this.normalize(),this}const u=Math.sqrt(f),c=Math.atan2(u,l),d=Math.sin((1-t)*c)/u,h=Math.sin(t*c)/u;return this._w=a*d+this._w*h,this._x=i*d+this._x*h,this._y=r*d+this._y*h,this._z=n*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class K{constructor(e=0,t=0,i=0){K.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6]*r,this.y=n[1]*t+n[4]*i+n[7]*r,this.z=n[2]*t+n[5]*i+n[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,n=e.elements,a=1/(n[3]*t+n[7]*i+n[11]*r+n[15]);return this.x=(n[0]*t+n[4]*i+n[8]*r+n[12])*a,this.y=(n[1]*t+n[5]*i+n[9]*r+n[13])*a,this.z=(n[2]*t+n[6]*i+n[10]*r+n[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,n=e.x,a=e.y,l=e.z,f=e.w,u=2*(a*r-l*i),c=2*(l*t-n*r),d=2*(n*i-a*t);return this.x=t+f*u+a*d-l*c,this.y=i+f*c+l*u-n*d,this.z=r+f*d+n*c-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*r,this.y=n[1]*t+n[5]*i+n[9]*r,this.z=n[2]*t+n[6]*i+n[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,n=e.z,a=t.x,l=t.y,f=t.z;return this.x=r*f-n*l,this.y=n*a-i*f,this.z=i*l-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return As.copy(this).projectOnVector(e),this.sub(As)}reflect(e){return this.sub(As.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const As=new K,Fo=new xr;class Ve{constructor(e,t,i,r,n,a,l,f,u){Ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,n,a,l,f,u)}set(e,t,i,r,n,a,l,f,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=l,c[3]=t,c[4]=n,c[5]=f,c[6]=i,c[7]=a,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,n=this.elements,a=i[0],l=i[3],f=i[6],u=i[1],c=i[4],d=i[7],h=i[2],o=i[5],m=i[8],g=r[0],p=r[3],v=r[6],A=r[1],b=r[4],T=r[7],_=r[2],y=r[5],S=r[8];return n[0]=a*g+l*A+f*_,n[3]=a*p+l*b+f*y,n[6]=a*v+l*T+f*S,n[1]=u*g+c*A+d*_,n[4]=u*p+c*b+d*y,n[7]=u*v+c*T+d*S,n[2]=h*g+o*A+m*_,n[5]=h*p+o*b+m*y,n[8]=h*v+o*T+m*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],a=e[4],l=e[5],f=e[6],u=e[7],c=e[8];return t*a*c-t*l*u-i*n*c+i*l*f+r*n*u-r*a*f}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],a=e[4],l=e[5],f=e[6],u=e[7],c=e[8],d=c*a-l*u,h=l*f-c*n,o=u*n-a*f,m=t*d+i*h+r*o;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/m;return e[0]=d*g,e[1]=(r*u-c*i)*g,e[2]=(l*i-r*a)*g,e[3]=h*g,e[4]=(c*t-r*f)*g,e[5]=(r*n-l*t)*g,e[6]=o*g,e[7]=(i*f-u*t)*g,e[8]=(a*t-i*n)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,n,a,l){const f=Math.cos(n),u=Math.sin(n);return this.set(i*f,i*u,-i*(f*a+u*l)+a+e,-r*u,r*f,-r*(-u*a+f*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(bs.makeScale(e,t)),this}rotate(e){return this.premultiply(bs.makeRotation(-e)),this}translate(e,t){return this.premultiply(bs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const bs=new Ve;function ic(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function dr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ff(){const s=dr("canvas");return s.style.display="block",s}const No={};function pr(s){s in No||(No[s]=!0,console.warn(s))}function Nf(s,e,t){return new Promise(function(i,r){function n(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:r();break;case s.TIMEOUT_EXPIRED:setTimeout(n,t);break;default:i()}}setTimeout(n,t)})}const Oo=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bo=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Of(){const s={enabled:!0,workingColorSpace:zi,spaces:{},convert:function(r,n,a){return this.enabled===!1||n===a||!n||!a||(this.spaces[n].transfer===it&&(r.r=gn(r.r),r.g=gn(r.g),r.b=gn(r.b)),this.spaces[n].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[n].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===it&&(r.r=Ii(r.r),r.g=Ii(r.g),r.b=Ii(r.b))),r},workingToColorSpace:function(r,n){return this.convert(r,this.workingColorSpace,n)},colorSpaceToWorking:function(r,n){return this.convert(r,n,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===wn?ls:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,n=this.workingColorSpace){return r.fromArray(this.spaces[n].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,n,a){return r.copy(this.spaces[n].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,n){return pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(r,n)},toWorkingColorSpace:function(r,n){return pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(r,n)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[zi]:{primaries:e,whitePoint:i,transfer:ls,toXYZ:Oo,fromXYZ:Bo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:i,transfer:it,toXYZ:Oo,fromXYZ:Bo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),s}const Je=Of();function gn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ii(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let fi;class Bf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{fi===void 0&&(fi=dr("canvas")),fi.width=e.width,fi.height=e.height;const r=fi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=fi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=dr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),n=r.data;for(let a=0;a<n.length;a++)n[a]=gn(n[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(gn(t[i]/255)*255):t[i]=gn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zf=0;class ho{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Un(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let n;if(Array.isArray(r)){n=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?n.push(ws(r[a].image)):n.push(ws(r[a]))}else n=ws(r);i.url=n}return t||(e.images[this.uuid]=i),i}}function ws(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Bf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hf=0;const Rs=new K;class _t extends Vi{constructor(e=_t.DEFAULT_IMAGE,t=_t.DEFAULT_MAPPING,i=Qn,r=Qn,n=Qt,a=ei,l=Xt,f=vn,u=_t.DEFAULT_ANISOTROPY,c=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Un(),this.name="",this.source=new ho(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=n,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=f,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rs).x}get height(){return this.source.getSize(Rs).y}get depth(){return this.source.getSize(Rs).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ql)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ma:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case Sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ma:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case Sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}_t.DEFAULT_IMAGE=null;_t.DEFAULT_MAPPING=ql;_t.DEFAULT_ANISOTROPY=1;class ut{constructor(e=0,t=0,i=0,r=1){ut.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,n=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*n,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*n,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*n,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,n;const f=e.elements,u=f[0],c=f[4],d=f[8],h=f[1],o=f[5],m=f[9],g=f[2],p=f[6],v=f[10];if(Math.abs(c-h)<.01&&Math.abs(d-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+h)<.1&&Math.abs(d+g)<.1&&Math.abs(m+p)<.1&&Math.abs(u+o+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(u+1)/2,T=(o+1)/2,_=(v+1)/2,y=(c+h)/4,S=(d+g)/4,E=(m+p)/4;return b>T&&b>_?b<.01?(i=0,r=.707106781,n=.707106781):(i=Math.sqrt(b),r=y/i,n=S/i):T>_?T<.01?(i=.707106781,r=0,n=.707106781):(r=Math.sqrt(T),i=y/r,n=E/r):_<.01?(i=.707106781,r=.707106781,n=0):(n=Math.sqrt(_),i=S/n,r=E/n),this.set(i,r,n,t),this}let A=Math.sqrt((p-m)*(p-m)+(d-g)*(d-g)+(h-c)*(h-c));return Math.abs(A)<.001&&(A=1),this.x=(p-m)/A,this.y=(d-g)/A,this.z=(h-c)/A,this.w=Math.acos((u+o+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kf extends Vi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);const r={width:e,height:t,depth:i.depth},n=new _t(r);this.textures=[];const a=i.count;for(let l=0;l<a;l++)this.textures[l]=n.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,n=this.textures.length;r<n;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new ho(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class oi extends kf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class rc extends _t{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vf extends _t{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _r{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Bt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Bt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Bt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const n=i.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=n.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Bt):Bt.fromBufferAttribute(n,a),Bt.applyMatrix4(e.matrixWorld),this.expandByPoint(Bt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ar.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ar.copy(i.boundingBox)),Ar.applyMatrix4(e.matrixWorld),this.union(Ar)}const r=e.children;for(let n=0,a=r.length;n<a;n++)this.expandByObject(r[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bt),Bt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qi),br.subVectors(this.max,qi),ui.subVectors(e.a,qi),hi.subVectors(e.b,qi),di.subVectors(e.c,qi),Mn.subVectors(hi,ui),Sn.subVectors(di,hi),zn.subVectors(ui,di);let t=[0,-Mn.z,Mn.y,0,-Sn.z,Sn.y,0,-zn.z,zn.y,Mn.z,0,-Mn.x,Sn.z,0,-Sn.x,zn.z,0,-zn.x,-Mn.y,Mn.x,0,-Sn.y,Sn.x,0,-zn.y,zn.x,0];return!Cs(t,ui,hi,di,br)||(t=[1,0,0,0,1,0,0,0,1],!Cs(t,ui,hi,di,br))?!1:(wr.crossVectors(Mn,Sn),t=[wr.x,wr.y,wr.z],Cs(t,ui,hi,di,br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const rn=[new K,new K,new K,new K,new K,new K,new K,new K],Bt=new K,Ar=new _r,ui=new K,hi=new K,di=new K,Mn=new K,Sn=new K,zn=new K,qi=new K,br=new K,wr=new K,Hn=new K;function Cs(s,e,t,i,r){for(let n=0,a=s.length-3;n<=a;n+=3){Hn.fromArray(s,n);const l=r.x*Math.abs(Hn.x)+r.y*Math.abs(Hn.y)+r.z*Math.abs(Hn.z),f=e.dot(Hn),u=t.dot(Hn),c=i.dot(Hn);if(Math.max(-Math.max(f,u,c),Math.min(f,u,c))>l)return!1}return!0}const Gf=new _r,$i=new K,Ps=new K;class po{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Gf.setFromPoints(e).getCenter(i);let r=0;for(let n=0,a=e.length;n<a;n++)r=Math.max(r,i.distanceToSquared(e[n]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$i.subVectors(e,this.center);const t=$i.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector($i,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ps.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($i.copy(e.center).add(Ps)),this.expandByPoint($i.copy(e.center).sub(Ps))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const sn=new K,Ds=new K,Rr=new K,yn=new K,Ls=new K,Cr=new K,Is=new K;class Wf{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sn.copy(this.origin).addScaledVector(this.direction,t),sn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ds.copy(e).add(t).multiplyScalar(.5),Rr.copy(t).sub(e).normalize(),yn.copy(this.origin).sub(Ds);const n=e.distanceTo(t)*.5,a=-this.direction.dot(Rr),l=yn.dot(this.direction),f=-yn.dot(Rr),u=yn.lengthSq(),c=Math.abs(1-a*a);let d,h,o,m;if(c>0)if(d=a*f-l,h=a*l-f,m=n*c,d>=0)if(h>=-m)if(h<=m){const g=1/c;d*=g,h*=g,o=d*(d+a*h+2*l)+h*(a*d+h+2*f)+u}else h=n,d=Math.max(0,-(a*h+l)),o=-d*d+h*(h+2*f)+u;else h=-n,d=Math.max(0,-(a*h+l)),o=-d*d+h*(h+2*f)+u;else h<=-m?(d=Math.max(0,-(-a*n+l)),h=d>0?-n:Math.min(Math.max(-n,-f),n),o=-d*d+h*(h+2*f)+u):h<=m?(d=0,h=Math.min(Math.max(-n,-f),n),o=h*(h+2*f)+u):(d=Math.max(0,-(a*n+l)),h=d>0?n:Math.min(Math.max(-n,-f),n),o=-d*d+h*(h+2*f)+u);else h=a>0?-n:n,d=Math.max(0,-(a*h+l)),o=-d*d+h*(h+2*f)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Ds).addScaledVector(Rr,h),o}intersectSphere(e,t){sn.subVectors(e.center,this.origin);const i=sn.dot(this.direction),r=sn.dot(sn)-i*i,n=e.radius*e.radius;if(r>n)return null;const a=Math.sqrt(n-r),l=i-a,f=i+a;return f<0?null:l<0?this.at(f,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,n,a,l,f;const u=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),c>=0?(n=(e.min.y-h.y)*c,a=(e.max.y-h.y)*c):(n=(e.max.y-h.y)*c,a=(e.min.y-h.y)*c),i>a||n>r||((n>i||isNaN(i))&&(i=n),(a<r||isNaN(r))&&(r=a),d>=0?(l=(e.min.z-h.z)*d,f=(e.max.z-h.z)*d):(l=(e.max.z-h.z)*d,f=(e.min.z-h.z)*d),i>f||l>r)||((l>i||i!==i)&&(i=l),(f<r||r!==r)&&(r=f),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,sn)!==null}intersectTriangle(e,t,i,r,n){Ls.subVectors(t,e),Cr.subVectors(i,e),Is.crossVectors(Ls,Cr);let a=this.direction.dot(Is),l;if(a>0){if(r)return null;l=1}else if(a<0)l=-1,a=-a;else return null;yn.subVectors(this.origin,e);const f=l*this.direction.dot(Cr.crossVectors(yn,Cr));if(f<0)return null;const u=l*this.direction.dot(Ls.cross(yn));if(u<0||f+u>a)return null;const c=-l*yn.dot(Is);return c<0?null:this.at(c/a,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class dt{constructor(e,t,i,r,n,a,l,f,u,c,d,h,o,m,g,p){dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,n,a,l,f,u,c,d,h,o,m,g,p)}set(e,t,i,r,n,a,l,f,u,c,d,h,o,m,g,p){const v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=r,v[1]=n,v[5]=a,v[9]=l,v[13]=f,v[2]=u,v[6]=c,v[10]=d,v[14]=h,v[3]=o,v[7]=m,v[11]=g,v[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/pi.setFromMatrixColumn(e,0).length(),n=1/pi.setFromMatrixColumn(e,1).length(),a=1/pi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*n,t[5]=i[5]*n,t[6]=i[6]*n,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,n=e.z,a=Math.cos(i),l=Math.sin(i),f=Math.cos(r),u=Math.sin(r),c=Math.cos(n),d=Math.sin(n);if(e.order==="XYZ"){const h=a*c,o=a*d,m=l*c,g=l*d;t[0]=f*c,t[4]=-f*d,t[8]=u,t[1]=o+m*u,t[5]=h-g*u,t[9]=-l*f,t[2]=g-h*u,t[6]=m+o*u,t[10]=a*f}else if(e.order==="YXZ"){const h=f*c,o=f*d,m=u*c,g=u*d;t[0]=h+g*l,t[4]=m*l-o,t[8]=a*u,t[1]=a*d,t[5]=a*c,t[9]=-l,t[2]=o*l-m,t[6]=g+h*l,t[10]=a*f}else if(e.order==="ZXY"){const h=f*c,o=f*d,m=u*c,g=u*d;t[0]=h-g*l,t[4]=-a*d,t[8]=m+o*l,t[1]=o+m*l,t[5]=a*c,t[9]=g-h*l,t[2]=-a*u,t[6]=l,t[10]=a*f}else if(e.order==="ZYX"){const h=a*c,o=a*d,m=l*c,g=l*d;t[0]=f*c,t[4]=m*u-o,t[8]=h*u+g,t[1]=f*d,t[5]=g*u+h,t[9]=o*u-m,t[2]=-u,t[6]=l*f,t[10]=a*f}else if(e.order==="YZX"){const h=a*f,o=a*u,m=l*f,g=l*u;t[0]=f*c,t[4]=g-h*d,t[8]=m*d+o,t[1]=d,t[5]=a*c,t[9]=-l*c,t[2]=-u*c,t[6]=o*d+m,t[10]=h-g*d}else if(e.order==="XZY"){const h=a*f,o=a*u,m=l*f,g=l*u;t[0]=f*c,t[4]=-d,t[8]=u*c,t[1]=h*d+g,t[5]=a*c,t[9]=o*d-m,t[2]=m*d-o,t[6]=l*c,t[10]=g*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xf,e,Yf)}lookAt(e,t,i){const r=this.elements;return Ct.subVectors(e,t),Ct.lengthSq()===0&&(Ct.z=1),Ct.normalize(),En.crossVectors(i,Ct),En.lengthSq()===0&&(Math.abs(i.z)===1?Ct.x+=1e-4:Ct.z+=1e-4,Ct.normalize(),En.crossVectors(i,Ct)),En.normalize(),Pr.crossVectors(Ct,En),r[0]=En.x,r[4]=Pr.x,r[8]=Ct.x,r[1]=En.y,r[5]=Pr.y,r[9]=Ct.y,r[2]=En.z,r[6]=Pr.z,r[10]=Ct.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,n=this.elements,a=i[0],l=i[4],f=i[8],u=i[12],c=i[1],d=i[5],h=i[9],o=i[13],m=i[2],g=i[6],p=i[10],v=i[14],A=i[3],b=i[7],T=i[11],_=i[15],y=r[0],S=r[4],E=r[8],x=r[12],M=r[1],w=r[5],C=r[9],D=r[13],B=r[2],I=r[6],O=r[10],U=r[14],F=r[3],N=r[7],V=r[11],k=r[15];return n[0]=a*y+l*M+f*B+u*F,n[4]=a*S+l*w+f*I+u*N,n[8]=a*E+l*C+f*O+u*V,n[12]=a*x+l*D+f*U+u*k,n[1]=c*y+d*M+h*B+o*F,n[5]=c*S+d*w+h*I+o*N,n[9]=c*E+d*C+h*O+o*V,n[13]=c*x+d*D+h*U+o*k,n[2]=m*y+g*M+p*B+v*F,n[6]=m*S+g*w+p*I+v*N,n[10]=m*E+g*C+p*O+v*V,n[14]=m*x+g*D+p*U+v*k,n[3]=A*y+b*M+T*B+_*F,n[7]=A*S+b*w+T*I+_*N,n[11]=A*E+b*C+T*O+_*V,n[15]=A*x+b*D+T*U+_*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],n=e[12],a=e[1],l=e[5],f=e[9],u=e[13],c=e[2],d=e[6],h=e[10],o=e[14],m=e[3],g=e[7],p=e[11],v=e[15];return m*(+n*f*d-r*u*d-n*l*h+i*u*h+r*l*o-i*f*o)+g*(+t*f*o-t*u*h+n*a*h-r*a*o+r*u*c-n*f*c)+p*(+t*u*d-t*l*o-n*a*d+i*a*o+n*l*c-i*u*c)+v*(-r*l*c-t*f*d+t*l*h+r*a*d-i*a*h+i*f*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],a=e[4],l=e[5],f=e[6],u=e[7],c=e[8],d=e[9],h=e[10],o=e[11],m=e[12],g=e[13],p=e[14],v=e[15],A=d*p*u-g*h*u+g*f*o-l*p*o-d*f*v+l*h*v,b=m*h*u-c*p*u-m*f*o+a*p*o+c*f*v-a*h*v,T=c*g*u-m*d*u+m*l*o-a*g*o-c*l*v+a*d*v,_=m*d*f-c*g*f-m*l*h+a*g*h+c*l*p-a*d*p,y=t*A+i*b+r*T+n*_;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/y;return e[0]=A*S,e[1]=(g*h*n-d*p*n-g*r*o+i*p*o+d*r*v-i*h*v)*S,e[2]=(l*p*n-g*f*n+g*r*u-i*p*u-l*r*v+i*f*v)*S,e[3]=(d*f*n-l*h*n-d*r*u+i*h*u+l*r*o-i*f*o)*S,e[4]=b*S,e[5]=(c*p*n-m*h*n+m*r*o-t*p*o-c*r*v+t*h*v)*S,e[6]=(m*f*n-a*p*n-m*r*u+t*p*u+a*r*v-t*f*v)*S,e[7]=(a*h*n-c*f*n+c*r*u-t*h*u-a*r*o+t*f*o)*S,e[8]=T*S,e[9]=(m*d*n-c*g*n-m*i*o+t*g*o+c*i*v-t*d*v)*S,e[10]=(a*g*n-m*l*n+m*i*u-t*g*u-a*i*v+t*l*v)*S,e[11]=(c*l*n-a*d*n-c*i*u+t*d*u+a*i*o-t*l*o)*S,e[12]=_*S,e[13]=(c*g*r-m*d*r+m*i*h-t*g*h-c*i*p+t*d*p)*S,e[14]=(m*l*r-a*g*r-m*i*f+t*g*f+a*i*p-t*l*p)*S,e[15]=(a*d*r-c*l*r+c*i*f-t*d*f-a*i*h+t*l*h)*S,this}scale(e){const t=this.elements,i=e.x,r=e.y,n=e.z;return t[0]*=i,t[4]*=r,t[8]*=n,t[1]*=i,t[5]*=r,t[9]*=n,t[2]*=i,t[6]*=r,t[10]*=n,t[3]*=i,t[7]*=r,t[11]*=n,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),n=1-i,a=e.x,l=e.y,f=e.z,u=n*a,c=n*l;return this.set(u*a+i,u*l-r*f,u*f+r*l,0,u*l+r*f,c*l+i,c*f-r*a,0,u*f-r*l,c*f+r*a,n*f*f+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,n,a){return this.set(1,i,n,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,n=t._x,a=t._y,l=t._z,f=t._w,u=n+n,c=a+a,d=l+l,h=n*u,o=n*c,m=n*d,g=a*c,p=a*d,v=l*d,A=f*u,b=f*c,T=f*d,_=i.x,y=i.y,S=i.z;return r[0]=(1-(g+v))*_,r[1]=(o+T)*_,r[2]=(m-b)*_,r[3]=0,r[4]=(o-T)*y,r[5]=(1-(h+v))*y,r[6]=(p+A)*y,r[7]=0,r[8]=(m+b)*S,r[9]=(p-A)*S,r[10]=(1-(h+g))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let n=pi.set(r[0],r[1],r[2]).length();const a=pi.set(r[4],r[5],r[6]).length(),l=pi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(n=-n),e.x=r[12],e.y=r[13],e.z=r[14],zt.copy(this);const u=1/n,c=1/a,d=1/l;return zt.elements[0]*=u,zt.elements[1]*=u,zt.elements[2]*=u,zt.elements[4]*=c,zt.elements[5]*=c,zt.elements[6]*=c,zt.elements[8]*=d,zt.elements[9]*=d,zt.elements[10]*=d,t.setFromRotationMatrix(zt),i.x=n,i.y=a,i.z=l,this}makePerspective(e,t,i,r,n,a,l=en,f=!1){const u=this.elements,c=2*n/(t-e),d=2*n/(i-r),h=(t+e)/(t-e),o=(i+r)/(i-r);let m,g;if(f)m=n/(a-n),g=a*n/(a-n);else if(l===en)m=-(a+n)/(a-n),g=-2*a*n/(a-n);else if(l===cs)m=-a/(a-n),g=-a*n/(a-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=c,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=d,u[9]=o,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=g,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,n,a,l=en,f=!1){const u=this.elements,c=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),o=-(i+r)/(i-r);let m,g;if(f)m=1/(a-n),g=a/(a-n);else if(l===en)m=-2/(a-n),g=-(a+n)/(a-n);else if(l===cs)m=-1/(a-n),g=-n/(a-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=c,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=d,u[9]=0,u[13]=o,u[2]=0,u[6]=0,u[10]=m,u[14]=g,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const pi=new K,zt=new dt,Xf=new K(0,0,0),Yf=new K(1,1,1),En=new K,Pr=new K,Ct=new K,zo=new dt,Ho=new xr;class xn{constructor(e=0,t=0,i=0,r=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,n=r[0],a=r[4],l=r[8],f=r[1],u=r[5],c=r[9],d=r[2],h=r[6],o=r[10];switch(t){case"XYZ":this._y=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,o),this._z=Math.atan2(-a,n)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,o),this._z=Math.atan2(f,u)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin($e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,o),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(f,n));break;case"ZYX":this._y=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,o),this._z=Math.atan2(f,n)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(l,o));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(l,n)):(this._x=Math.atan2(-c,o),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zo,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ho.setFromEuler(this),this.setFromQuaternion(Ho,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class sc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let qf=0;const ko=new K,mi=new xr,an=new dt,Dr=new K,Ki=new K,$f=new K,Kf=new xr,Vo=new K(1,0,0),Go=new K(0,1,0),Wo=new K(0,0,1),Xo={type:"added"},Zf={type:"removed"},gi={type:"childadded",child:null},Us={type:"childremoved",child:null};class bt extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bt.DEFAULT_UP.clone();const e=new K,t=new xn,i=new xr,r=new K(1,1,1);function n(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(n),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new dt},normalMatrix:{value:new Ve}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.multiply(mi),this}rotateOnWorldAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.premultiply(mi),this}rotateX(e){return this.rotateOnAxis(Vo,e)}rotateY(e){return this.rotateOnAxis(Go,e)}rotateZ(e){return this.rotateOnAxis(Wo,e)}translateOnAxis(e,t){return ko.copy(e).applyQuaternion(this.quaternion),this.position.add(ko.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vo,e)}translateY(e){return this.translateOnAxis(Go,e)}translateZ(e){return this.translateOnAxis(Wo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(an.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Dr.copy(e):Dr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ki.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?an.lookAt(Ki,Dr,this.up):an.lookAt(Dr,Ki,this.up),this.quaternion.setFromRotationMatrix(an),r&&(an.extractRotation(r.matrixWorld),mi.setFromRotationMatrix(an),this.quaternion.premultiply(mi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xo),gi.child=e,this.dispatchEvent(gi),gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zf),Us.child=e,this.dispatchEvent(Us),Us.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),an.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),an.multiply(e.parent.matrixWorld)),e.applyMatrix4(an),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xo),gi.child=e,this.dispatchEvent(gi),gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let n=0,a=r.length;n<a;n++)r[n].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,e,$f),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,Kf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let n=0,a=r.length;n<a;n++)r[n].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function n(l,f){return l[f.uuid]===void 0&&(l[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=n(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const f=l.shapes;if(Array.isArray(f))for(let u=0,c=f.length;u<c;u++){const d=f[u];n(e.shapes,d)}else n(e.shapes,f)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let f=0,u=this.material.length;f<u;f++)l.push(n(e.materials,this.material[f]));r.material=l}else r.material=n(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const f=this.animations[l];r.animations.push(n(e.animations,f))}}if(t){const l=a(e.geometries),f=a(e.materials),u=a(e.textures),c=a(e.images),d=a(e.shapes),h=a(e.skeletons),o=a(e.animations),m=a(e.nodes);l.length>0&&(i.geometries=l),f.length>0&&(i.materials=f),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),o.length>0&&(i.animations=o),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(l){const f=[];for(const u in l){const c=l[u];delete c.metadata,f.push(c)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}bt.DEFAULT_UP=new K(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ht=new K,on=new K,Fs=new K,ln=new K,vi=new K,xi=new K,Yo=new K,Ns=new K,Os=new K,Bs=new K,zs=new ut,Hs=new ut,ks=new ut;class Nt{constructor(e=new K,t=new K,i=new K){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ht.subVectors(e,t),r.cross(Ht);const n=r.lengthSq();return n>0?r.multiplyScalar(1/Math.sqrt(n)):r.set(0,0,0)}static getBarycoord(e,t,i,r,n){Ht.subVectors(r,t),on.subVectors(i,t),Fs.subVectors(e,t);const a=Ht.dot(Ht),l=Ht.dot(on),f=Ht.dot(Fs),u=on.dot(on),c=on.dot(Fs),d=a*u-l*l;if(d===0)return n.set(0,0,0),null;const h=1/d,o=(u*f-l*c)*h,m=(a*c-l*f)*h;return n.set(1-o-m,m,o)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ln)===null?!1:ln.x>=0&&ln.y>=0&&ln.x+ln.y<=1}static getInterpolation(e,t,i,r,n,a,l,f){return this.getBarycoord(e,t,i,r,ln)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(n,ln.x),f.addScaledVector(a,ln.y),f.addScaledVector(l,ln.z),f)}static getInterpolatedAttribute(e,t,i,r,n,a){return zs.setScalar(0),Hs.setScalar(0),ks.setScalar(0),zs.fromBufferAttribute(e,t),Hs.fromBufferAttribute(e,i),ks.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(zs,n.x),a.addScaledVector(Hs,n.y),a.addScaledVector(ks,n.z),a}static isFrontFacing(e,t,i,r){return Ht.subVectors(i,t),on.subVectors(e,t),Ht.cross(on).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ht.subVectors(this.c,this.b),on.subVectors(this.a,this.b),Ht.cross(on).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Nt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Nt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,n){return Nt.getInterpolation(e,this.a,this.b,this.c,t,i,r,n)}containsPoint(e){return Nt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Nt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,n=this.c;let a,l;vi.subVectors(r,i),xi.subVectors(n,i),Ns.subVectors(e,i);const f=vi.dot(Ns),u=xi.dot(Ns);if(f<=0&&u<=0)return t.copy(i);Os.subVectors(e,r);const c=vi.dot(Os),d=xi.dot(Os);if(c>=0&&d<=c)return t.copy(r);const h=f*d-c*u;if(h<=0&&f>=0&&c<=0)return a=f/(f-c),t.copy(i).addScaledVector(vi,a);Bs.subVectors(e,n);const o=vi.dot(Bs),m=xi.dot(Bs);if(m>=0&&o<=m)return t.copy(n);const g=o*u-f*m;if(g<=0&&u>=0&&m<=0)return l=u/(u-m),t.copy(i).addScaledVector(xi,l);const p=c*m-o*d;if(p<=0&&d-c>=0&&o-m>=0)return Yo.subVectors(n,r),l=(d-c)/(d-c+(o-m)),t.copy(r).addScaledVector(Yo,l);const v=1/(p+g+h);return a=g*v,l=h*v,t.copy(i).addScaledVector(vi,a).addScaledVector(xi,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ac={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function Vs(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class et{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Je.workingColorSpace){if(e=Uf(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{const n=i<=.5?i*(1+t):i+t-i*t,a=2*i-n;this.r=Vs(a,n,e+1/3),this.g=Vs(a,n,e),this.b=Vs(a,n,e-1/3)}return Je.colorSpaceToWorking(this,r),this}setStyle(e,t=Tt){function i(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let n;const a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,t);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const n=r[1],a=n.length;if(a===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(n,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){const i=ac[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gn(e.r),this.g=gn(e.g),this.b=gn(e.b),this}copyLinearToSRGB(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return Je.workingToColorSpace(xt.copy(this),e),Math.round($e(xt.r*255,0,255))*65536+Math.round($e(xt.g*255,0,255))*256+Math.round($e(xt.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(xt.copy(this),t);const i=xt.r,r=xt.g,n=xt.b,a=Math.max(i,r,n),l=Math.min(i,r,n);let f,u;const c=(l+a)/2;if(l===a)f=0,u=0;else{const d=a-l;switch(u=c<=.5?d/(a+l):d/(2-a-l),a){case i:f=(r-n)/d+(r<n?6:0);break;case r:f=(n-i)/d+2;break;case n:f=(i-r)/d+4;break}f/=6}return e.h=f,e.s=u,e.l=c,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(xt.copy(this),t),e.r=xt.r,e.g=xt.g,e.b=xt.b,e}getStyle(e=Tt){Je.workingToColorSpace(xt.copy(this),e);const t=xt.r,i=xt.g,r=xt.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Tn),this.setHSL(Tn.h+e,Tn.s+t,Tn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Tn),e.getHSL(Lr);const i=Ts(Tn.h,Lr.h,t),r=Ts(Tn.s,Lr.s,t),n=Ts(Tn.l,Lr.l,t);return this.setHSL(i,r,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,n=e.elements;return this.r=n[0]*t+n[3]*i+n[6]*r,this.g=n[1]*t+n[4]*i+n[7]*r,this.b=n[2]*t+n[5]*i+n[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xt=new et;et.NAMES=ac;let Jf=0;class Mr extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Un(),this.name="",this.type="Material",this.blending=Li,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ca,this.blendDst=fa,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Ni,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Io,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ci,this.stencilZFail=ci,this.stencilZPass=ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Li&&(i.blending=this.blending),this.side!==Fn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ca&&(i.blendSrc=this.blendSrc),this.blendDst!==fa&&(i.blendDst=this.blendDst),this.blendEquation!==Kn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ni&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Io&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ci&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ci&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ci&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(n){const a=[];for(const l in n){const f=n[l];delete f.metadata,a.push(f)}return a}if(t){const n=r(e.textures),a=r(e.images);n.length>0&&(i.textures=n),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let n=0;n!==r;++n)i[n]=t[n].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Gi extends Mr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ht=new K,Ir=new Ye;let jf=0;class qt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Za,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,n=this.itemSize;r<n;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ir.fromBufferAttribute(this,t),Ir.applyMatrix3(e),this.setXY(t,Ir.x,Ir.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix3(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix4(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ht.fromBufferAttribute(this,t),ht.applyNormalMatrix(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ht.fromBufferAttribute(this,t),ht.transformDirection(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=jt(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jt(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jt(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jt(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),r=rt(r,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Za&&(e.usage=this.usage),e}}class oc extends qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class lc extends qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class tn extends qt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Qf=0;const It=new dt,Gs=new bt,_i=new K,Pt=new _r,Zi=new _r,gt=new K;class _n extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ic(e)?lc:oc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const n=new Ve().getNormalMatrix(e);i.applyNormalMatrix(n),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return It.makeRotationFromQuaternion(e),this.applyMatrix4(It),this}rotateX(e){return It.makeRotationX(e),this.applyMatrix4(It),this}rotateY(e){return It.makeRotationY(e),this.applyMatrix4(It),this}rotateZ(e){return It.makeRotationZ(e),this.applyMatrix4(It),this}translate(e,t,i){return It.makeTranslation(e,t,i),this.applyMatrix4(It),this}scale(e,t,i){return It.makeScale(e,t,i),this.applyMatrix4(It),this}lookAt(e){return Gs.lookAt(e),Gs.updateMatrix(),this.applyMatrix4(Gs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_i).negate(),this.translate(_i.x,_i.y,_i.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,n=e.length;r<n;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tn(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _r);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const n=t[i];Pt.setFromBufferAttribute(n),this.morphTargetsRelative?(gt.addVectors(this.boundingBox.min,Pt.min),this.boundingBox.expandByPoint(gt),gt.addVectors(this.boundingBox.max,Pt.max),this.boundingBox.expandByPoint(gt)):(this.boundingBox.expandByPoint(Pt.min),this.boundingBox.expandByPoint(Pt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new po);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){const i=this.boundingSphere.center;if(Pt.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){const l=t[n];Zi.setFromBufferAttribute(l),this.morphTargetsRelative?(gt.addVectors(Pt.min,Zi.min),Pt.expandByPoint(gt),gt.addVectors(Pt.max,Zi.max),Pt.expandByPoint(gt)):(Pt.expandByPoint(Zi.min),Pt.expandByPoint(Zi.max))}Pt.getCenter(i);let r=0;for(let n=0,a=e.count;n<a;n++)gt.fromBufferAttribute(e,n),r=Math.max(r,i.distanceToSquared(gt));if(t)for(let n=0,a=t.length;n<a;n++){const l=t[n],f=this.morphTargetsRelative;for(let u=0,c=l.count;u<c;u++)gt.fromBufferAttribute(l,u),f&&(_i.fromBufferAttribute(e,u),gt.add(_i)),r=Math.max(r,i.distanceToSquared(gt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,n=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),l=[],f=[];for(let E=0;E<i.count;E++)l[E]=new K,f[E]=new K;const u=new K,c=new K,d=new K,h=new Ye,o=new Ye,m=new Ye,g=new K,p=new K;function v(E,x,M){u.fromBufferAttribute(i,E),c.fromBufferAttribute(i,x),d.fromBufferAttribute(i,M),h.fromBufferAttribute(n,E),o.fromBufferAttribute(n,x),m.fromBufferAttribute(n,M),c.sub(u),d.sub(u),o.sub(h),m.sub(h);const w=1/(o.x*m.y-m.x*o.y);isFinite(w)&&(g.copy(c).multiplyScalar(m.y).addScaledVector(d,-o.y).multiplyScalar(w),p.copy(d).multiplyScalar(o.x).addScaledVector(c,-m.x).multiplyScalar(w),l[E].add(g),l[x].add(g),l[M].add(g),f[E].add(p),f[x].add(p),f[M].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let E=0,x=A.length;E<x;++E){const M=A[E],w=M.start,C=M.count;for(let D=w,B=w+C;D<B;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const b=new K,T=new K,_=new K,y=new K;function S(E){_.fromBufferAttribute(r,E),y.copy(_);const x=l[E];b.copy(x),b.sub(_.multiplyScalar(_.dot(x))).normalize(),T.crossVectors(y,x);const w=T.dot(f[E])<0?-1:1;a.setXYZW(E,b.x,b.y,b.z,w)}for(let E=0,x=A.length;E<x;++E){const M=A[E],w=M.start,C=M.count;for(let D=w,B=w+C;D<B;D+=3)S(e.getX(D+0)),S(e.getX(D+1)),S(e.getX(D+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,o=i.count;h<o;h++)i.setXYZ(h,0,0,0);const r=new K,n=new K,a=new K,l=new K,f=new K,u=new K,c=new K,d=new K;if(e)for(let h=0,o=e.count;h<o;h+=3){const m=e.getX(h+0),g=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,m),n.fromBufferAttribute(t,g),a.fromBufferAttribute(t,p),c.subVectors(a,n),d.subVectors(r,n),c.cross(d),l.fromBufferAttribute(i,m),f.fromBufferAttribute(i,g),u.fromBufferAttribute(i,p),l.add(c),f.add(c),u.add(c),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(g,f.x,f.y,f.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let h=0,o=t.count;h<o;h+=3)r.fromBufferAttribute(t,h+0),n.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),c.subVectors(a,n),d.subVectors(r,n),c.cross(d),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)gt.fromBufferAttribute(e,t),gt.normalize(),e.setXYZ(t,gt.x,gt.y,gt.z)}toNonIndexed(){function e(l,f){const u=l.array,c=l.itemSize,d=l.normalized,h=new u.constructor(f.length*c);let o=0,m=0;for(let g=0,p=f.length;g<p;g++){l.isInterleavedBufferAttribute?o=f[g]*l.data.stride+l.offset:o=f[g]*c;for(let v=0;v<c;v++)h[m++]=u[o++]}return new qt(h,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new _n,i=this.index.array,r=this.attributes;for(const l in r){const f=r[l],u=e(f,i);t.setAttribute(l,u)}const n=this.morphAttributes;for(const l in n){const f=[],u=n[l];for(let c=0,d=u.length;c<d;c++){const h=u[c],o=e(h,i);f.push(o)}t.morphAttributes[l]=f}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,f=a.length;l<f;l++){const u=a[l];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const u in f)f[u]!==void 0&&(e[u]=f[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const f in i){const u=i[f];e.data.attributes[f]=u.toJSON(e.data)}const r={};let n=!1;for(const f in this.morphAttributes){const u=this.morphAttributes[f],c=[];for(let d=0,h=u.length;d<h;d++){const o=u[d];c.push(o.toJSON(e.data))}c.length>0&&(r[f]=c,n=!0)}n&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const n=e.morphAttributes;for(const u in n){const c=[],d=n[u];for(let h=0,o=d.length;h<o;h++)c.push(d[h].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,c=a.length;u<c;u++){const d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qo=new dt,kn=new Wf,Ur=new po,$o=new K,Fr=new K,Nr=new K,Or=new K,Ws=new K,Br=new K,Ko=new K,zr=new K;class Ot extends bt{constructor(e=new _n,t=new Gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=r.length;n<a;n++){const l=r[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=n}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,n=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(n&&l){Br.set(0,0,0);for(let f=0,u=n.length;f<u;f++){const c=l[f],d=n[f];c!==0&&(Ws.fromBufferAttribute(d,e),a?Br.addScaledVector(Ws,c):Br.addScaledVector(Ws.sub(t),c))}t.add(Br)}return t}raycast(e,t){const i=this.geometry,r=this.material,n=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ur.copy(i.boundingSphere),Ur.applyMatrix4(n),kn.copy(e.ray).recast(e.near),!(Ur.containsPoint(kn.origin)===!1&&(kn.intersectSphere(Ur,$o)===null||kn.origin.distanceToSquared($o)>(e.far-e.near)**2))&&(qo.copy(n).invert(),kn.copy(e.ray).applyMatrix4(qo),!(i.boundingBox!==null&&kn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,kn)))}_computeIntersections(e,t,i){let r;const n=this.geometry,a=this.material,l=n.index,f=n.attributes.position,u=n.attributes.uv,c=n.attributes.uv1,d=n.attributes.normal,h=n.groups,o=n.drawRange;if(l!==null)if(Array.isArray(a))for(let m=0,g=h.length;m<g;m++){const p=h[m],v=a[p.materialIndex],A=Math.max(p.start,o.start),b=Math.min(l.count,Math.min(p.start+p.count,o.start+o.count));for(let T=A,_=b;T<_;T+=3){const y=l.getX(T),S=l.getX(T+1),E=l.getX(T+2);r=Hr(this,v,e,i,u,c,d,y,S,E),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const m=Math.max(0,o.start),g=Math.min(l.count,o.start+o.count);for(let p=m,v=g;p<v;p+=3){const A=l.getX(p),b=l.getX(p+1),T=l.getX(p+2);r=Hr(this,a,e,i,u,c,d,A,b,T),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(f!==void 0)if(Array.isArray(a))for(let m=0,g=h.length;m<g;m++){const p=h[m],v=a[p.materialIndex],A=Math.max(p.start,o.start),b=Math.min(f.count,Math.min(p.start+p.count,o.start+o.count));for(let T=A,_=b;T<_;T+=3){const y=T,S=T+1,E=T+2;r=Hr(this,v,e,i,u,c,d,y,S,E),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const m=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let p=m,v=g;p<v;p+=3){const A=p,b=p+1,T=p+2;r=Hr(this,a,e,i,u,c,d,A,b,T),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function eu(s,e,t,i,r,n,a,l){let f;if(e.side===At?f=i.intersectTriangle(a,n,r,!0,l):f=i.intersectTriangle(r,n,a,e.side===Fn,l),f===null)return null;zr.copy(l),zr.applyMatrix4(s.matrixWorld);const u=t.ray.origin.distanceTo(zr);return u<t.near||u>t.far?null:{distance:u,point:zr.clone(),object:s}}function Hr(s,e,t,i,r,n,a,l,f,u){s.getVertexPosition(l,Fr),s.getVertexPosition(f,Nr),s.getVertexPosition(u,Or);const c=eu(s,e,t,i,Fr,Nr,Or,Ko);if(c){const d=new K;Nt.getBarycoord(Ko,Fr,Nr,Or,d),r&&(c.uv=Nt.getInterpolatedAttribute(r,l,f,u,d,new Ye)),n&&(c.uv1=Nt.getInterpolatedAttribute(n,l,f,u,d,new Ye)),a&&(c.normal=Nt.getInterpolatedAttribute(a,l,f,u,d,new K),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const h={a:l,b:f,c:u,normal:new K,materialIndex:0};Nt.getNormal(Fr,Nr,Or,h.normal),c.face=h,c.barycoord=d}return c}class Sr extends _n{constructor(e=1,t=1,i=1,r=1,n=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:n,depthSegments:a};const l=this;r=Math.floor(r),n=Math.floor(n),a=Math.floor(a);const f=[],u=[],c=[],d=[];let h=0,o=0;m("z","y","x",-1,-1,i,t,e,a,n,0),m("z","y","x",1,-1,i,t,-e,a,n,1),m("x","z","y",1,1,e,i,t,r,a,2),m("x","z","y",1,-1,e,i,-t,r,a,3),m("x","y","z",1,-1,e,t,i,r,n,4),m("x","y","z",-1,-1,e,t,-i,r,n,5),this.setIndex(f),this.setAttribute("position",new tn(u,3)),this.setAttribute("normal",new tn(c,3)),this.setAttribute("uv",new tn(d,2));function m(g,p,v,A,b,T,_,y,S,E,x){const M=T/S,w=_/E,C=T/2,D=_/2,B=y/2,I=S+1,O=E+1;let U=0,F=0;const N=new K;for(let V=0;V<O;V++){const k=V*w-D;for(let ne=0;ne<I;ne++){const fe=ne*M-C;N[g]=fe*A,N[p]=k*b,N[v]=B,u.push(N.x,N.y,N.z),N[g]=0,N[p]=0,N[v]=y>0?1:-1,c.push(N.x,N.y,N.z),d.push(ne/S),d.push(1-V/E),U+=1}}for(let V=0;V<E;V++)for(let k=0;k<S;k++){const ne=h+k+I*V,fe=h+k+I*(V+1),le=h+(k+1)+I*(V+1),Pe=h+(k+1)+I*V;f.push(ne,fe,Pe),f.push(fe,le,Pe),F+=6}l.addGroup(o,F,x),o+=F,h+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Hi(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const r=s[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function yt(s){const e={};for(let t=0;t<s.length;t++){const i=Hi(s[t]);for(const r in i)e[r]=i[r]}return e}function tu(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function cc(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const nu={clone:Hi,merge:yt};var iu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ru=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nn extends Mr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iu,this.fragmentShader=ru,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hi(e.uniforms),this.uniformsGroups=tu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class fc extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=en,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const An=new K,Zo=new Ye,Jo=new Ye;class Gt extends fc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ja*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Es*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ja*2*Math.atan(Math.tan(Es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){An.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(An.x,An.y).multiplyScalar(-e/An.z),An.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(An.x,An.y).multiplyScalar(-e/An.z)}getViewSize(e,t){return this.getViewBounds(e,Zo,Jo),t.subVectors(Jo,Zo)}setViewOffset(e,t,i,r,n,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Es*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,n=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const f=a.fullWidth,u=a.fullHeight;n+=a.offsetX*r/f,t-=a.offsetY*i/u,r*=a.width/f,i*=a.height/u}const l=this.filmOffset;l!==0&&(n+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Mi=-90,Si=1;class su extends bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Gt(Mi,Si,e,t);r.layers=this.layers,this.add(r);const n=new Gt(Mi,Si,e,t);n.layers=this.layers,this.add(n);const a=new Gt(Mi,Si,e,t);a.layers=this.layers,this.add(a);const l=new Gt(Mi,Si,e,t);l.layers=this.layers,this.add(l);const f=new Gt(Mi,Si,e,t);f.layers=this.layers,this.add(f);const u=new Gt(Mi,Si,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,n,a,l,f]=t;for(const u of t)this.remove(u);if(e===en)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===cs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[n,a,l,f,u,c]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),o=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,n),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,l),e.setRenderTarget(i,3,r),e.render(t,f),e.setRenderTarget(i,4,r),e.render(t,u),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,c),e.setRenderTarget(d,h,o),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class uc extends _t{constructor(e=[],t=Oi,i,r,n,a,l,f,u,c){super(e,t,i,r,n,a,l,f,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class au extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new uc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Sr(5,5,5),n=new Nn({name:"CubemapFromEquirect",uniforms:Hi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:At,blending:Ln});n.uniforms.tEquirect.value=t;const a=new Ot(r,n),l=t.minFilter;return t.minFilter===ei&&(t.minFilter=Qt),new su(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const n=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(n)}}class er extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ou={type:"move"};class Xs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new er,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new er,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new er,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,n=null,a=null;const l=this._targetRay,f=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const g of e.hand.values()){const p=t.getJointPose(g,i),v=this._getHandJoint(u,g);p!==null&&(v.matrix.fromArray(p.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=p.radius),v.visible=p!==null}const c=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=c.position.distanceTo(d.position),o=.02,m=.005;u.inputState.pinching&&h>o+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=o-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,i),n!==null&&(f.matrix.fromArray(n.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,n.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(n.linearVelocity)):f.hasLinearVelocity=!1,n.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(n.angularVelocity)):f.hasAngularVelocity=!1));l!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&n!==null&&(r=n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(ou)))}return l!==null&&(l.visible=r!==null),f!==null&&(f.visible=n!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new er;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class lu extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class cu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Za,this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,n=this.stride;r<n;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const St=new K;class fs{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=jt(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=jt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=jt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=jt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=jt(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),r=rt(r,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=n,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)t.push(this.data.array[r+n])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new fs(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)t.push(this.data.array[r+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class mo extends Mr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let yi;const Ji=new K,Ei=new K,Ti=new K,Ai=new Ye,ji=new Ye,hc=new dt,kr=new K,Qi=new K,Vr=new K,jo=new Ye,Ys=new Ye,Qo=new Ye;class dc extends bt{constructor(e=new mo){if(super(),this.isSprite=!0,this.type="Sprite",yi===void 0){yi=new _n;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new cu(t,5);yi.setIndex([0,1,2,0,2,3]),yi.setAttribute("position",new fs(i,3,0,!1)),yi.setAttribute("uv",new fs(i,2,3,!1))}this.geometry=yi,this.material=e,this.center=new Ye(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ei.setFromMatrixScale(this.matrixWorld),hc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ti.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ei.multiplyScalar(-Ti.z);const i=this.material.rotation;let r,n;i!==0&&(n=Math.cos(i),r=Math.sin(i));const a=this.center;Gr(kr.set(-.5,-.5,0),Ti,a,Ei,r,n),Gr(Qi.set(.5,-.5,0),Ti,a,Ei,r,n),Gr(Vr.set(.5,.5,0),Ti,a,Ei,r,n),jo.set(0,0),Ys.set(1,0),Qo.set(1,1);let l=e.ray.intersectTriangle(kr,Qi,Vr,!1,Ji);if(l===null&&(Gr(Qi.set(-.5,.5,0),Ti,a,Ei,r,n),Ys.set(0,1),l=e.ray.intersectTriangle(kr,Vr,Qi,!1,Ji),l===null))return;const f=e.ray.origin.distanceTo(Ji);f<e.near||f>e.far||t.push({distance:f,point:Ji.clone(),uv:Nt.getInterpolation(Ji,kr,Qi,Vr,jo,Ys,Qo,new Ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Gr(s,e,t,i,r,n){Ai.subVectors(s,t).addScalar(.5).multiply(i),r!==void 0?(ji.x=n*Ai.x-r*Ai.y,ji.y=r*Ai.x+n*Ai.y):ji.copy(Ai),s.copy(e),s.x+=ji.x,s.y+=ji.y,s.applyMatrix4(hc)}const qs=new K,fu=new K,uu=new Ve;class Yn{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=qs.subVectors(i,t).cross(fu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(qs),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const n=-(e.start.dot(this.normal)+this.constant)/r;return n<0||n>1?null:t.copy(e.start).addScaledVector(i,n)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||uu.getNormalMatrix(e),r=this.coplanarPoint(qs).applyMatrix4(e),n=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vn=new po,hu=new Ye(.5,.5),Wr=new K;class pc{constructor(e=new Yn,t=new Yn,i=new Yn,r=new Yn,n=new Yn,a=new Yn){this.planes=[e,t,i,r,n,a]}set(e,t,i,r,n,a){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(r),l[4].copy(n),l[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=en,i=!1){const r=this.planes,n=e.elements,a=n[0],l=n[1],f=n[2],u=n[3],c=n[4],d=n[5],h=n[6],o=n[7],m=n[8],g=n[9],p=n[10],v=n[11],A=n[12],b=n[13],T=n[14],_=n[15];if(r[0].setComponents(u-a,o-c,v-m,_-A).normalize(),r[1].setComponents(u+a,o+c,v+m,_+A).normalize(),r[2].setComponents(u+l,o+d,v+g,_+b).normalize(),r[3].setComponents(u-l,o-d,v-g,_-b).normalize(),i)r[4].setComponents(f,h,p,T).normalize(),r[5].setComponents(u-f,o-h,v-p,_-T).normalize();else if(r[4].setComponents(u-f,o-h,v-p,_-T).normalize(),t===en)r[5].setComponents(u+f,o+h,v+p,_+T).normalize();else if(t===cs)r[5].setComponents(f,h,p,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vn)}intersectsSprite(e){Vn.center.set(0,0,0);const t=hu.distanceTo(e.center);return Vn.radius=.7071067811865476+t,Vn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vn)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Wr.x=r.normal.x>0?e.max.x:e.min.x,Wr.y=r.normal.y>0?e.max.y:e.min.y,Wr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class mc extends _t{constructor(e,t,i,r,n,a,l,f,u){super(e,t,i,r,n,a,l,f,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gc extends _t{constructor(e,t,i=ai,r,n,a,l=Yt,f=Yt,u,c=ur,d=1){if(c!==ur&&c!==hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,n,a,l,f,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ho(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class vc extends _t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Wi extends _n{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const n=e/2,a=t/2,l=Math.floor(i),f=Math.floor(r),u=l+1,c=f+1,d=e/l,h=t/f,o=[],m=[],g=[],p=[];for(let v=0;v<c;v++){const A=v*h-a;for(let b=0;b<u;b++){const T=b*d-n;m.push(T,-A,0),g.push(0,0,1),p.push(b/l),p.push(1-v/f)}}for(let v=0;v<f;v++)for(let A=0;A<l;A++){const b=A+u*v,T=A+u*(v+1),_=A+1+u*(v+1),y=A+1+u*v;o.push(b,T,y),o.push(T,_,y)}this.setIndex(o),this.setAttribute("position",new tn(m,3)),this.setAttribute("normal",new tn(g,3)),this.setAttribute("uv",new tn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wi(e.width,e.height,e.widthSegments,e.heightSegments)}}class go extends _n{constructor(e=.5,t=1,i=32,r=1,n=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:n,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const l=[],f=[],u=[],c=[];let d=e;const h=(t-e)/r,o=new K,m=new Ye;for(let g=0;g<=r;g++){for(let p=0;p<=i;p++){const v=n+p/i*a;o.x=d*Math.cos(v),o.y=d*Math.sin(v),f.push(o.x,o.y,o.z),u.push(0,0,1),m.x=(o.x/t+1)/2,m.y=(o.y/t+1)/2,c.push(m.x,m.y)}d+=h}for(let g=0;g<r;g++){const p=g*(i+1);for(let v=0;v<i;v++){const A=v+p,b=A,T=A+i+1,_=A+i+2,y=A+1;l.push(b,T,y),l.push(T,_,y)}}this.setIndex(l),this.setAttribute("position",new tn(f,3)),this.setAttribute("normal",new tn(u,3)),this.setAttribute("uv",new tn(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new go(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class du extends Mr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class pu extends Mr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const $s={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class mu{constructor(e,t,i){const r=this;let n=!1,a=0,l=0,f;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){l++,n===!1&&r.onStart!==void 0&&r.onStart(c,a,l),n=!0},this.itemEnd=function(c){a++,r.onProgress!==void 0&&r.onProgress(c,a,l),a===l&&(n=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return f?f(c):c},this.setURLModifier=function(c){return f=c,this},this.addHandler=function(c,d){return u.push(c,d),this},this.removeHandler=function(c){const d=u.indexOf(c);return d!==-1&&u.splice(d,2),this},this.getHandler=function(c){for(let d=0,h=u.length;d<h;d+=2){const o=u[d],m=u[d+1];if(o.global&&(o.lastIndex=0),o.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const gu=new mu;class vo{constructor(e){this.manager=e!==void 0?e:gu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,n){i.load(e,r,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}vo.DEFAULT_MATERIAL_NAME="__DEFAULT";const bi=new WeakMap;class vu extends vo{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const n=this,a=$s.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)n.manager.itemStart(e),setTimeout(function(){t&&t(a),n.manager.itemEnd(e)},0);else{let d=bi.get(a);d===void 0&&(d=[],bi.set(a,d)),d.push({onLoad:t,onError:r})}return a}const l=dr("img");function f(){c(),t&&t(this);const d=bi.get(this)||[];for(let h=0;h<d.length;h++){const o=d[h];o.onLoad&&o.onLoad(this)}bi.delete(this),n.manager.itemEnd(e)}function u(d){c(),r&&r(d),$s.remove(`image:${e}`);const h=bi.get(this)||[];for(let o=0;o<h.length;o++){const m=h[o];m.onError&&m.onError(d)}bi.delete(this),n.manager.itemError(e),n.manager.itemEnd(e)}function c(){l.removeEventListener("load",f,!1),l.removeEventListener("error",u,!1)}return l.addEventListener("load",f,!1),l.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),$s.add(`image:${e}`,l),n.manager.itemStart(e),l.src=e,l}}class xu extends vo{constructor(e){super(e)}load(e,t,i,r){const n=new _t,a=new vu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){n.image=l,n.needsUpdate=!0,t!==void 0&&t(n)},i,r),n}}class xc extends fc{constructor(e=-1,t=1,i=1,r=-1,n=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=n,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,n,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let n=i-e,a=i+e,l=r+t,f=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=u*this.view.offsetX,a=n+u*this.view.width,l-=c*this.view.offsetY,f=l-c*this.view.height}this.projectionMatrix.makeOrthographic(n,a,l,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class _u extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function el(s,e,t,i){const r=Mu(i);switch(t){case jl:return s*e;case ec:return s*e/r.components*r.byteLength;case co:return s*e/r.components*r.byteLength;case tc:return s*e*2/r.components*r.byteLength;case fo:return s*e*2/r.components*r.byteLength;case Ql:return s*e*3/r.components*r.byteLength;case Xt:return s*e*4/r.components*r.byteLength;case uo:return s*e*4/r.components*r.byteLength;case jr:case Qr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case es:case ts:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ea:case Aa:return Math.max(s,16)*Math.max(e,8)/4;case ya:case Ta:return Math.max(s,8)*Math.max(e,8)/2;case ba:case wa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ra:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ca:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pa:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Da:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case La:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Na:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Oa:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case za:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ha:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ka:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Va:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ga:case Wa:case Xa:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ya:case qa:return Math.ceil(s/4)*Math.ceil(e/4)*8;case $a:case Ka:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mu(s){switch(s){case vn:case $l:return{byteLength:1,components:1};case cr:case Kl:case vr:return{byteLength:2,components:1};case oo:case lo:return{byteLength:2,components:4};case ai:case ao:case mn:return{byteLength:4,components:1};case Zl:case Jl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:so}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=so);function _c(){let s=null,e=!1,t=null,i=null;function r(n,a){t(n,a),i=s.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(r),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(n){t=n},setContext:function(n){s=n}}}function Su(s){const e=new WeakMap;function t(l,f){const u=l.array,c=l.usage,d=u.byteLength,h=s.createBuffer();s.bindBuffer(f,h),s.bufferData(f,u,c),l.onUploadCallback();let o;if(u instanceof Float32Array)o=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)o=s.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?o=s.HALF_FLOAT:o=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)o=s.SHORT;else if(u instanceof Uint32Array)o=s.UNSIGNED_INT;else if(u instanceof Int32Array)o=s.INT;else if(u instanceof Int8Array)o=s.BYTE;else if(u instanceof Uint8Array)o=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)o=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:o,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,f,u){const c=f.array,d=f.updateRanges;if(s.bindBuffer(u,l),d.length===0)s.bufferSubData(u,0,c);else{d.sort((o,m)=>o.start-m.start);let h=0;for(let o=1;o<d.length;o++){const m=d[h],g=d[o];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++h,d[h]=g)}d.length=h+1;for(let o=0,m=d.length;o<m;o++){const g=d[o];s.bufferSubData(u,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function n(l){l.isInterleavedBufferAttribute&&(l=l.data);const f=e.get(l);f&&(s.deleteBuffer(f.buffer),e.delete(l))}function a(l,f){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const c=e.get(l);(!c||c.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,f));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,f),u.version=l.version}}return{get:r,remove:n,update:a}}var yu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Eu=`#ifdef USE_ALPHAHASH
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
#endif`,Tu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Au=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ru=`#ifdef USE_AOMAP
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
#endif`,Cu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pu=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Du=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fu=`#ifdef USE_IRIDESCENCE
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
#endif`,Nu=`#ifdef USE_BUMPMAP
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
#endif`,Ou=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ku=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Xu=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Yu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qu=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,$u=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ku=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ju=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ju="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,th=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nh=`#ifdef USE_ENVMAP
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
#endif`,ih=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,sh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ah=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,oh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ch=`#ifdef USE_GRADIENTMAP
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
}`,fh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dh=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,ph=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,mh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_h=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Mh=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Sh=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,yh=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Eh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Th=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ah=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ch=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ph=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dh=`#if defined( USE_POINTS_UV )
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
#endif`,Lh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ih=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Oh=`#ifdef USE_MORPHTARGETS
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
#endif`,Bh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Hh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wh=`#ifdef USE_NORMALMAP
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
#endif`,Xh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$h=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Jh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ed=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,td=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,id=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,rd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,sd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,ad=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,od=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ld=`#ifdef USE_SKINNING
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
#endif`,cd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fd=`#ifdef USE_SKINNING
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
#endif`,ud=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,md=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,gd=`#ifdef USE_TRANSMISSION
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
#endif`,vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_d=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Md=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yd=`uniform sampler2D t2D;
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
}`,Ed=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Td=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ad=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wd=`#include <common>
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
}`,Rd=`#if DEPTH_PACKING == 3200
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
}`,Cd=`#define DISTANCE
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
}`,Pd=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Dd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ld=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Id=`uniform float scale;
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
}`,Ud=`uniform vec3 diffuse;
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
}`,Fd=`#include <common>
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
}`,Nd=`uniform vec3 diffuse;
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
}`,Od=`#define LAMBERT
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
}`,Bd=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,zd=`#define MATCAP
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
}`,Hd=`#define MATCAP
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
}`,kd=`#define NORMAL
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
}`,Vd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Gd=`#define PHONG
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
}`,Wd=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Xd=`#define STANDARD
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
}`,Yd=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,qd=`#define TOON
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
}`,$d=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Kd=`uniform float size;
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
}`,Zd=`uniform vec3 diffuse;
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
}`,Jd=`#include <common>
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
}`,jd=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Qd=`uniform float rotation;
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
}`,ep=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:yu,alphahash_pars_fragment:Eu,alphamap_fragment:Tu,alphamap_pars_fragment:Au,alphatest_fragment:bu,alphatest_pars_fragment:wu,aomap_fragment:Ru,aomap_pars_fragment:Cu,batching_pars_vertex:Pu,batching_vertex:Du,begin_vertex:Lu,beginnormal_vertex:Iu,bsdfs:Uu,iridescence_fragment:Fu,bumpmap_pars_fragment:Nu,clipping_planes_fragment:Ou,clipping_planes_pars_fragment:Bu,clipping_planes_pars_vertex:zu,clipping_planes_vertex:Hu,color_fragment:ku,color_pars_fragment:Vu,color_pars_vertex:Gu,color_vertex:Wu,common:Xu,cube_uv_reflection_fragment:Yu,defaultnormal_vertex:qu,displacementmap_pars_vertex:$u,displacementmap_vertex:Ku,emissivemap_fragment:Zu,emissivemap_pars_fragment:Ju,colorspace_fragment:ju,colorspace_pars_fragment:Qu,envmap_fragment:eh,envmap_common_pars_fragment:th,envmap_pars_fragment:nh,envmap_pars_vertex:ih,envmap_physical_pars_fragment:ph,envmap_vertex:rh,fog_vertex:sh,fog_pars_vertex:ah,fog_fragment:oh,fog_pars_fragment:lh,gradientmap_pars_fragment:ch,lightmap_pars_fragment:fh,lights_lambert_fragment:uh,lights_lambert_pars_fragment:hh,lights_pars_begin:dh,lights_toon_fragment:mh,lights_toon_pars_fragment:gh,lights_phong_fragment:vh,lights_phong_pars_fragment:xh,lights_physical_fragment:_h,lights_physical_pars_fragment:Mh,lights_fragment_begin:Sh,lights_fragment_maps:yh,lights_fragment_end:Eh,logdepthbuf_fragment:Th,logdepthbuf_pars_fragment:Ah,logdepthbuf_pars_vertex:bh,logdepthbuf_vertex:wh,map_fragment:Rh,map_pars_fragment:Ch,map_particle_fragment:Ph,map_particle_pars_fragment:Dh,metalnessmap_fragment:Lh,metalnessmap_pars_fragment:Ih,morphinstance_vertex:Uh,morphcolor_vertex:Fh,morphnormal_vertex:Nh,morphtarget_pars_vertex:Oh,morphtarget_vertex:Bh,normal_fragment_begin:zh,normal_fragment_maps:Hh,normal_pars_fragment:kh,normal_pars_vertex:Vh,normal_vertex:Gh,normalmap_pars_fragment:Wh,clearcoat_normal_fragment_begin:Xh,clearcoat_normal_fragment_maps:Yh,clearcoat_pars_fragment:qh,iridescence_pars_fragment:$h,opaque_fragment:Kh,packing:Zh,premultiplied_alpha_fragment:Jh,project_vertex:jh,dithering_fragment:Qh,dithering_pars_fragment:ed,roughnessmap_fragment:td,roughnessmap_pars_fragment:nd,shadowmap_pars_fragment:id,shadowmap_pars_vertex:rd,shadowmap_vertex:sd,shadowmask_pars_fragment:ad,skinbase_vertex:od,skinning_pars_vertex:ld,skinning_vertex:cd,skinnormal_vertex:fd,specularmap_fragment:ud,specularmap_pars_fragment:hd,tonemapping_fragment:dd,tonemapping_pars_fragment:pd,transmission_fragment:md,transmission_pars_fragment:gd,uv_pars_fragment:vd,uv_pars_vertex:xd,uv_vertex:_d,worldpos_vertex:Md,background_vert:Sd,background_frag:yd,backgroundCube_vert:Ed,backgroundCube_frag:Td,cube_vert:Ad,cube_frag:bd,depth_vert:wd,depth_frag:Rd,distanceRGBA_vert:Cd,distanceRGBA_frag:Pd,equirect_vert:Dd,equirect_frag:Ld,linedashed_vert:Id,linedashed_frag:Ud,meshbasic_vert:Fd,meshbasic_frag:Nd,meshlambert_vert:Od,meshlambert_frag:Bd,meshmatcap_vert:zd,meshmatcap_frag:Hd,meshnormal_vert:kd,meshnormal_frag:Vd,meshphong_vert:Gd,meshphong_frag:Wd,meshphysical_vert:Xd,meshphysical_frag:Yd,meshtoon_vert:qd,meshtoon_frag:$d,points_vert:Kd,points_frag:Zd,shadow_vert:Jd,shadow_frag:jd,sprite_vert:Qd,sprite_frag:ep},ye={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Jt={basic:{uniforms:yt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:yt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new et(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:yt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:yt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:yt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new et(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:yt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:yt([ye.points,ye.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:yt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:yt([ye.common,ye.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:yt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:yt([ye.sprite,ye.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:yt([ye.common,ye.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:yt([ye.lights,ye.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};Jt.physical={uniforms:yt([Jt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const Xr={r:0,b:0,g:0},Gn=new xn,tp=new dt;function np(s,e,t,i,r,n,a){const l=new et(0);let f=n===!0?0:1,u,c,d=null,h=0,o=null;function m(b){let T=b.isScene===!0?b.background:null;return T&&T.isTexture&&(T=(b.backgroundBlurriness>0?t:e).get(T)),T}function g(b){let T=!1;const _=m(b);_===null?v(l,f):_&&_.isColor&&(v(_,1),T=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(b,T){const _=m(T);_&&(_.isCubeTexture||_.mapping===gs)?(c===void 0&&(c=new Ot(new Sr(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Hi(Jt.backgroundCube.uniforms),vertexShader:Jt.backgroundCube.vertexShader,fragmentShader:Jt.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Gn.copy(T.backgroundRotation),Gn.x*=-1,Gn.y*=-1,Gn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Gn.y*=-1,Gn.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tp.makeRotationFromEuler(Gn)),c.material.toneMapped=Je.getTransfer(_.colorSpace)!==it,(d!==_||h!==_.version||o!==s.toneMapping)&&(c.material.needsUpdate=!0,d=_,h=_.version,o=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(u===void 0&&(u=new Ot(new Wi(2,2),new Nn({name:"BackgroundMaterial",uniforms:Hi(Jt.background.uniforms),vertexShader:Jt.background.vertexShader,fragmentShader:Jt.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=_,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.toneMapped=Je.getTransfer(_.colorSpace)!==it,_.matrixAutoUpdate===!0&&_.updateMatrix(),u.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||h!==_.version||o!==s.toneMapping)&&(u.material.needsUpdate=!0,d=_,h=_.version,o=s.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null))}function v(b,T){b.getRGB(Xr,cc(s)),i.buffers.color.setClear(Xr.r,Xr.g,Xr.b,T,a)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return l},setClearColor:function(b,T=1){l.set(b),f=T,v(l,f)},getClearAlpha:function(){return f},setClearAlpha:function(b){f=b,v(l,f)},render:g,addToRenderList:p,dispose:A}}function ip(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},r=h(null);let n=r,a=!1;function l(M,w,C,D,B){let I=!1;const O=d(D,C,w);n!==O&&(n=O,u(n.object)),I=o(M,D,C,B),I&&m(M,D,C,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,T(M,w,C,D),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function f(){return s.createVertexArray()}function u(M){return s.bindVertexArray(M)}function c(M){return s.deleteVertexArray(M)}function d(M,w,C){const D=C.wireframe===!0;let B=i[M.id];B===void 0&&(B={},i[M.id]=B);let I=B[w.id];I===void 0&&(I={},B[w.id]=I);let O=I[D];return O===void 0&&(O=h(f()),I[D]=O),O}function h(M){const w=[],C=[],D=[];for(let B=0;B<t;B++)w[B]=0,C[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:C,attributeDivisors:D,object:M,attributes:{},index:null}}function o(M,w,C,D){const B=n.attributes,I=w.attributes;let O=0;const U=C.getAttributes();for(const F in U)if(U[F].location>=0){const V=B[F];let k=I[F];if(k===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(k=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(k=M.instanceColor)),V===void 0||V.attribute!==k||k&&V.data!==k.data)return!0;O++}return n.attributesNum!==O||n.index!==D}function m(M,w,C,D){const B={},I=w.attributes;let O=0;const U=C.getAttributes();for(const F in U)if(U[F].location>=0){let V=I[F];V===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(V=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(V=M.instanceColor));const k={};k.attribute=V,V&&V.data&&(k.data=V.data),B[F]=k,O++}n.attributes=B,n.attributesNum=O,n.index=D}function g(){const M=n.newAttributes;for(let w=0,C=M.length;w<C;w++)M[w]=0}function p(M){v(M,0)}function v(M,w){const C=n.newAttributes,D=n.enabledAttributes,B=n.attributeDivisors;C[M]=1,D[M]===0&&(s.enableVertexAttribArray(M),D[M]=1),B[M]!==w&&(s.vertexAttribDivisor(M,w),B[M]=w)}function A(){const M=n.newAttributes,w=n.enabledAttributes;for(let C=0,D=w.length;C<D;C++)w[C]!==M[C]&&(s.disableVertexAttribArray(C),w[C]=0)}function b(M,w,C,D,B,I,O){O===!0?s.vertexAttribIPointer(M,w,C,B,I):s.vertexAttribPointer(M,w,C,D,B,I)}function T(M,w,C,D){g();const B=D.attributes,I=C.getAttributes(),O=w.defaultAttributeValues;for(const U in I){const F=I[U];if(F.location>=0){let N=B[U];if(N===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(N=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(N=M.instanceColor)),N!==void 0){const V=N.normalized,k=N.itemSize,ne=e.get(N);if(ne===void 0)continue;const fe=ne.buffer,le=ne.type,Pe=ne.bytesPerElement,q=le===s.INT||le===s.UNSIGNED_INT||N.gpuType===ao;if(N.isInterleavedBufferAttribute){const ie=N.data,he=ie.stride,Ae=N.offset;if(ie.isInstancedInterleavedBuffer){for(let be=0;be<F.locationSize;be++)v(F.location+be,ie.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let be=0;be<F.locationSize;be++)p(F.location+be);s.bindBuffer(s.ARRAY_BUFFER,fe);for(let be=0;be<F.locationSize;be++)b(F.location+be,k/F.locationSize,le,V,he*Pe,(Ae+k/F.locationSize*be)*Pe,q)}else{if(N.isInstancedBufferAttribute){for(let ie=0;ie<F.locationSize;ie++)v(F.location+ie,N.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ie=0;ie<F.locationSize;ie++)p(F.location+ie);s.bindBuffer(s.ARRAY_BUFFER,fe);for(let ie=0;ie<F.locationSize;ie++)b(F.location+ie,k/F.locationSize,le,V,k*Pe,k/F.locationSize*ie*Pe,q)}}else if(O!==void 0){const V=O[U];if(V!==void 0)switch(V.length){case 2:s.vertexAttrib2fv(F.location,V);break;case 3:s.vertexAttrib3fv(F.location,V);break;case 4:s.vertexAttrib4fv(F.location,V);break;default:s.vertexAttrib1fv(F.location,V)}}}}A()}function _(){E();for(const M in i){const w=i[M];for(const C in w){const D=w[C];for(const B in D)c(D[B].object),delete D[B];delete w[C]}delete i[M]}}function y(M){if(i[M.id]===void 0)return;const w=i[M.id];for(const C in w){const D=w[C];for(const B in D)c(D[B].object),delete D[B];delete w[C]}delete i[M.id]}function S(M){for(const w in i){const C=i[w];if(C[M.id]===void 0)continue;const D=C[M.id];for(const B in D)c(D[B].object),delete D[B];delete C[M.id]}}function E(){x(),a=!0,n!==r&&(n=r,u(n.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:E,resetDefaultState:x,dispose:_,releaseStatesOfGeometry:y,releaseStatesOfProgram:S,initAttributes:g,enableAttribute:p,disableUnusedAttributes:A}}function rp(s,e,t){let i;function r(u){i=u}function n(u,c){s.drawArrays(i,u,c),t.update(c,i,1)}function a(u,c,d){d!==0&&(s.drawArraysInstanced(i,u,c,d),t.update(c,i,d))}function l(u,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,c,0,d);let o=0;for(let m=0;m<d;m++)o+=c[m];t.update(o,i,1)}function f(u,c,d,h){if(d===0)return;const o=e.get("WEBGL_multi_draw");if(o===null)for(let m=0;m<u.length;m++)a(u[m],c[m],h[m]);else{o.multiDrawArraysInstancedWEBGL(i,u,0,c,0,h,0,d);let m=0;for(let g=0;g<d;g++)m+=c[g]*h[g];t.update(m,i,1)}}this.setMode=r,this.render=n,this.renderInstances=a,this.renderMultiDraw=l,this.renderMultiDrawInstances=f}function sp(s,e,t,i){let r;function n(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");r=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(S){return!(S!==Xt&&i.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(S){const E=S===vr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==vn&&i.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==mn&&!E)}function f(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=f(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),o=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),A=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),T=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),_=m>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:f,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:o,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:v,maxVertexUniforms:A,maxVaryings:b,maxFragmentUniforms:T,vertexTextures:_,maxSamples:y}}function ap(s){const e=this;let t=null,i=0,r=!1,n=!1;const a=new Yn,l=new Ve,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const o=d.length!==0||h||i!==0||r;return r=h,i=d.length,o},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,h){t=c(d,h,0)},this.setState=function(d,h,o){const m=d.clippingPlanes,g=d.clipIntersection,p=d.clipShadows,v=s.get(d);if(!r||m===null||m.length===0||n&&!p)n?c(null):u();else{const A=n?0:i,b=A*4;let T=v.clippingState||null;f.value=T,T=c(m,h,b,o);for(let _=0;_!==b;++_)T[_]=t[_];v.clippingState=T,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=A}};function u(){f.value!==t&&(f.value=t,f.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(d,h,o,m){const g=d!==null?d.length:0;let p=null;if(g!==0){if(p=f.value,m!==!0||p===null){const v=o+g*4,A=h.matrixWorldInverse;l.getNormalMatrix(A),(p===null||p.length<v)&&(p=new Float32Array(v));for(let b=0,T=o;b!==g;++b,T+=4)a.copy(d[b]).applyMatrix4(A,l),a.normal.toArray(p,T),p[T+3]=a.constant}f.value=p,f.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function op(s){let e=new WeakMap;function t(a,l){return l===xa?a.mapping=Oi:l===_a&&(a.mapping=Bi),a}function i(a){if(a&&a.isTexture){const l=a.mapping;if(l===xa||l===_a)if(e.has(a)){const f=e.get(a).texture;return t(f,a.mapping)}else{const f=a.image;if(f&&f.height>0){const u=new au(f.height);return u.fromEquirectangularTexture(s,a),e.set(a,u),a.addEventListener("dispose",r),t(u.texture,a.mapping)}else return null}}return a}function r(a){const l=a.target;l.removeEventListener("dispose",r);const f=e.get(l);f!==void 0&&(e.delete(l),f.dispose())}function n(){e=new WeakMap}return{get:i,dispose:n}}const Pi=4,tl=[.125,.215,.35,.446,.526,.582],Zn=20,Ks=new xc,nl=new et;let Zs=null,Js=0,js=0,Qs=!1;const qn=(1+Math.sqrt(5))/2,wi=1/qn,il=[new K(-qn,wi,0),new K(qn,wi,0),new K(-wi,0,qn),new K(wi,0,qn),new K(0,qn,-wi),new K(0,qn,wi),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],lp=new K;class rl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,n={}){const{size:a=256,position:l=lp}=n;Zs=this._renderer.getRenderTarget(),Js=this._renderer.getActiveCubeFace(),js=this._renderer.getActiveMipmapLevel(),Qs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,i,r,f,l),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ol(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=al(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zs,Js,js),this._renderer.xr.enabled=Qs,e.scissorTest=!1,Yr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Oi||e.mapping===Bi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zs=this._renderer.getRenderTarget(),Js=this._renderer.getActiveCubeFace(),js=this._renderer.getActiveMipmapLevel(),Qs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:vr,format:Xt,colorSpace:zi,depthBuffer:!1},r=sl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sl(e,t,i);const{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cp(n)),this._blurMaterial=fp(n,e,t)}return r}_compileMaterial(e){const t=new Ot(this._lodPlanes[0],e);this._renderer.compile(t,Ks)}_sceneToCubeUV(e,t,i,r,n){const f=new Gt(90,1,t,i),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,o=d.toneMapping;d.getClearColor(nl),d.toneMapping=In,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const g=new Gi({name:"PMREM.Background",side:At,depthWrite:!1,depthTest:!1}),p=new Ot(new Sr,g);let v=!1;const A=e.background;A?A.isColor&&(g.color.copy(A),e.background=null,v=!0):(g.color.copy(nl),v=!0);for(let b=0;b<6;b++){const T=b%3;T===0?(f.up.set(0,u[b],0),f.position.set(n.x,n.y,n.z),f.lookAt(n.x+c[b],n.y,n.z)):T===1?(f.up.set(0,0,u[b]),f.position.set(n.x,n.y,n.z),f.lookAt(n.x,n.y+c[b],n.z)):(f.up.set(0,u[b],0),f.position.set(n.x,n.y,n.z),f.lookAt(n.x,n.y,n.z+c[b]));const _=this._cubeSize;Yr(r,T*_,b>2?_:0,_,_),d.setRenderTarget(r),v&&d.render(p,f),d.render(e,f)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=o,d.autoClear=h,e.background=A}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Oi||e.mapping===Bi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ol()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=al());const n=r?this._cubemapMaterial:this._equirectMaterial,a=new Ot(this._lodPlanes[0],n),l=n.uniforms;l.envMap.value=e;const f=this._cubeSize;Yr(t,0,0,3*f,2*f),i.setRenderTarget(t),i.render(a,Ks)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let n=1;n<r;n++){const a=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),l=il[(r-n-1)%il.length];this._blur(e,n-1,n,a,l)}t.autoClear=i}_blur(e,t,i,r,n){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",n),this._halfBlur(a,e,i,i,r,"longitudinal",n)}_halfBlur(e,t,i,r,n,a,l){const f=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,d=new Ot(this._lodPlanes[r],u),h=u.uniforms,o=this._sizeLods[i]-1,m=isFinite(n)?Math.PI/(2*o):2*Math.PI/(2*Zn-1),g=n/m,p=isFinite(n)?1+Math.floor(c*g):Zn;p>Zn&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Zn}`);const v=[];let A=0;for(let S=0;S<Zn;++S){const E=S/g,x=Math.exp(-E*E/2);v.push(x),S===0?A+=x:S<p&&(A+=2*x)}for(let S=0;S<v.length;S++)v[S]=v[S]/A;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=v,h.latitudinal.value=a==="latitudinal",l&&(h.poleAxis.value=l);const{_lodMax:b}=this;h.dTheta.value=m,h.mipInt.value=b-i;const T=this._sizeLods[r],_=3*T*(r>b-Pi?r-b+Pi:0),y=4*(this._cubeSize-T);Yr(t,_,y,3*T,2*T),f.setRenderTarget(t),f.render(d,Ks)}}function cp(s){const e=[],t=[],i=[];let r=s;const n=s-Pi+1+tl.length;for(let a=0;a<n;a++){const l=Math.pow(2,r);t.push(l);let f=1/l;a>s-Pi?f=tl[a-s+Pi-1]:a===0&&(f=0),i.push(f);const u=1/(l-2),c=-u,d=1+u,h=[c,c,d,c,d,d,c,c,d,d,c,d],o=6,m=6,g=3,p=2,v=1,A=new Float32Array(g*m*o),b=new Float32Array(p*m*o),T=new Float32Array(v*m*o);for(let y=0;y<o;y++){const S=y%3*2/3-1,E=y>2?0:-1,x=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];A.set(x,g*m*y),b.set(h,p*m*y);const M=[y,y,y,y,y,y];T.set(M,v*m*y)}const _=new _n;_.setAttribute("position",new qt(A,g)),_.setAttribute("uv",new qt(b,p)),_.setAttribute("faceIndex",new qt(T,v)),e.push(_),r>Pi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function sl(s,e,t){const i=new oi(s,e,t);return i.texture.mapping=gs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Yr(s,e,t,i,r){s.viewport.set(e,t,i,r),s.scissor.set(e,t,i,r)}function fp(s,e,t){const i=new Float32Array(Zn),r=new K(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:Zn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:xo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function al(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xo(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function ol(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function xo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function up(s){let e=new WeakMap,t=null;function i(l){if(l&&l.isTexture){const f=l.mapping,u=f===xa||f===_a,c=f===Oi||f===Bi;if(u||c){let d=e.get(l);const h=d!==void 0?d.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==h)return t===null&&(t=new rl(s)),d=u?t.fromEquirectangular(l,d):t.fromCubemap(l,d),d.texture.pmremVersion=l.pmremVersion,e.set(l,d),d.texture;if(d!==void 0)return d.texture;{const o=l.image;return u&&o&&o.height>0||c&&o&&r(o)?(t===null&&(t=new rl(s)),d=u?t.fromEquirectangular(l):t.fromCubemap(l),d.texture.pmremVersion=l.pmremVersion,e.set(l,d),l.addEventListener("dispose",n),d.texture):null}}}return l}function r(l){let f=0;const u=6;for(let c=0;c<u;c++)l[c]!==void 0&&f++;return f===u}function n(l){const f=l.target;f.removeEventListener("dispose",n);const u=e.get(f);u!==void 0&&(e.delete(f),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function hp(s){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=s.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&pr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function dp(s,e,t,i){const r={},n=new WeakMap;function a(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",a),delete r[h.id];const o=n.get(h);o&&(e.remove(o),n.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function l(d,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function f(d){const h=d.attributes;for(const o in h)e.update(h[o],s.ARRAY_BUFFER)}function u(d){const h=[],o=d.index,m=d.attributes.position;let g=0;if(o!==null){const A=o.array;g=o.version;for(let b=0,T=A.length;b<T;b+=3){const _=A[b+0],y=A[b+1],S=A[b+2];h.push(_,y,y,S,S,_)}}else if(m!==void 0){const A=m.array;g=m.version;for(let b=0,T=A.length/3-1;b<T;b+=3){const _=b+0,y=b+1,S=b+2;h.push(_,y,y,S,S,_)}}else return;const p=new(ic(h)?lc:oc)(h,1);p.version=g;const v=n.get(d);v&&e.remove(v),n.set(d,p)}function c(d){const h=n.get(d);if(h){const o=d.index;o!==null&&h.version<o.version&&u(d)}else u(d);return n.get(d)}return{get:l,update:f,getWireframeAttribute:c}}function pp(s,e,t){let i;function r(h){i=h}let n,a;function l(h){n=h.type,a=h.bytesPerElement}function f(h,o){s.drawElements(i,o,n,h*a),t.update(o,i,1)}function u(h,o,m){m!==0&&(s.drawElementsInstanced(i,o,n,h*a,m),t.update(o,i,m))}function c(h,o,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,o,0,n,h,0,m);let p=0;for(let v=0;v<m;v++)p+=o[v];t.update(p,i,1)}function d(h,o,m,g){if(m===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<h.length;v++)u(h[v]/a,o[v],g[v]);else{p.multiDrawElementsInstancedWEBGL(i,o,0,n,h,0,g,0,m);let v=0;for(let A=0;A<m;A++)v+=o[A]*g[A];t.update(v,i,1)}}this.setMode=r,this.setIndex=l,this.render=f,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function mp(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,a,l){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=l*(n/3);break;case s.LINES:t.lines+=l*(n/2);break;case s.LINE_STRIP:t.lines+=l*(n-1);break;case s.LINE_LOOP:t.lines+=l*n;break;case s.POINTS:t.points+=l*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function gp(s,e,t){const i=new WeakMap,r=new ut;function n(a,l,f){const u=a.morphTargetInfluences,c=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=c!==void 0?c.length:0;let h=i.get(l);if(h===void 0||h.count!==d){let M=function(){E.dispose(),i.delete(l),l.removeEventListener("dispose",M)};var o=M;h!==void 0&&h.texture.dispose();const m=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,p=l.morphAttributes.color!==void 0,v=l.morphAttributes.position||[],A=l.morphAttributes.normal||[],b=l.morphAttributes.color||[];let T=0;m===!0&&(T=1),g===!0&&(T=2),p===!0&&(T=3);let _=l.attributes.position.count*T,y=1;_>e.maxTextureSize&&(y=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const S=new Float32Array(_*y*4*d),E=new rc(S,_,y,d);E.type=mn,E.needsUpdate=!0;const x=T*4;for(let w=0;w<d;w++){const C=v[w],D=A[w],B=b[w],I=_*y*4*w;for(let O=0;O<C.count;O++){const U=O*x;m===!0&&(r.fromBufferAttribute(C,O),S[I+U+0]=r.x,S[I+U+1]=r.y,S[I+U+2]=r.z,S[I+U+3]=0),g===!0&&(r.fromBufferAttribute(D,O),S[I+U+4]=r.x,S[I+U+5]=r.y,S[I+U+6]=r.z,S[I+U+7]=0),p===!0&&(r.fromBufferAttribute(B,O),S[I+U+8]=r.x,S[I+U+9]=r.y,S[I+U+10]=r.z,S[I+U+11]=B.itemSize===4?r.w:1)}}h={count:d,texture:E,size:new Ye(_,y)},i.set(l,h),l.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let m=0;for(let p=0;p<u.length;p++)m+=u[p];const g=l.morphTargetsRelative?1:1-m;f.getUniforms().setValue(s,"morphTargetBaseInfluence",g),f.getUniforms().setValue(s,"morphTargetInfluences",u)}f.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:n}}function vp(s,e,t,i){let r=new WeakMap;function n(f){const u=i.render.frame,c=f.geometry,d=e.get(f,c);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),f.isInstancedMesh&&(f.hasEventListener("dispose",l)===!1&&f.addEventListener("dispose",l),r.get(f)!==u&&(t.update(f.instanceMatrix,s.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,s.ARRAY_BUFFER),r.set(f,u))),f.isSkinnedMesh){const h=f.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function a(){r=new WeakMap}function l(f){const u=f.target;u.removeEventListener("dispose",l),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:n,dispose:a}}const Mc=new _t,ll=new gc(1,1),Sc=new rc,yc=new Vf,Ec=new uc,cl=[],fl=[],ul=new Float32Array(16),hl=new Float32Array(9),dl=new Float32Array(4);function Xi(s,e,t){const i=s[0];if(i<=0||i>0)return s;const r=e*t;let n=cl[r];if(n===void 0&&(n=new Float32Array(r),cl[r]=n),e!==0){i.toArray(n,0);for(let a=1,l=0;a!==e;++a)l+=t,s[a].toArray(n,l)}return n}function pt(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function mt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function vs(s,e){let t=fl[e];t===void 0&&(t=new Int32Array(e),fl[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function xp(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function _p(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;s.uniform2fv(this.addr,e),mt(t,e)}}function Mp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pt(t,e))return;s.uniform3fv(this.addr,e),mt(t,e)}}function Sp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;s.uniform4fv(this.addr,e),mt(t,e)}}function yp(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(pt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,i))return;dl.set(i),s.uniformMatrix2fv(this.addr,!1,dl),mt(t,i)}}function Ep(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(pt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,i))return;hl.set(i),s.uniformMatrix3fv(this.addr,!1,hl),mt(t,i)}}function Tp(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(pt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,i))return;ul.set(i),s.uniformMatrix4fv(this.addr,!1,ul),mt(t,i)}}function Ap(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function bp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;s.uniform2iv(this.addr,e),mt(t,e)}}function wp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pt(t,e))return;s.uniform3iv(this.addr,e),mt(t,e)}}function Rp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;s.uniform4iv(this.addr,e),mt(t,e)}}function Cp(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Pp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;s.uniform2uiv(this.addr,e),mt(t,e)}}function Dp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pt(t,e))return;s.uniform3uiv(this.addr,e),mt(t,e)}}function Lp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;s.uniform4uiv(this.addr,e),mt(t,e)}}function Ip(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r);let n;this.type===s.SAMPLER_2D_SHADOW?(ll.compareFunction=nc,n=ll):n=Mc,t.setTexture2D(e||n,r)}function Up(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||yc,r)}function Fp(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Ec,r)}function Np(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Sc,r)}function Op(s){switch(s){case 5126:return xp;case 35664:return _p;case 35665:return Mp;case 35666:return Sp;case 35674:return yp;case 35675:return Ep;case 35676:return Tp;case 5124:case 35670:return Ap;case 35667:case 35671:return bp;case 35668:case 35672:return wp;case 35669:case 35673:return Rp;case 5125:return Cp;case 36294:return Pp;case 36295:return Dp;case 36296:return Lp;case 35678:case 36198:case 36298:case 36306:case 35682:return Ip;case 35679:case 36299:case 36307:return Up;case 35680:case 36300:case 36308:case 36293:return Fp;case 36289:case 36303:case 36311:case 36292:return Np}}function Bp(s,e){s.uniform1fv(this.addr,e)}function zp(s,e){const t=Xi(e,this.size,2);s.uniform2fv(this.addr,t)}function Hp(s,e){const t=Xi(e,this.size,3);s.uniform3fv(this.addr,t)}function kp(s,e){const t=Xi(e,this.size,4);s.uniform4fv(this.addr,t)}function Vp(s,e){const t=Xi(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Gp(s,e){const t=Xi(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Wp(s,e){const t=Xi(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Xp(s,e){s.uniform1iv(this.addr,e)}function Yp(s,e){s.uniform2iv(this.addr,e)}function qp(s,e){s.uniform3iv(this.addr,e)}function $p(s,e){s.uniform4iv(this.addr,e)}function Kp(s,e){s.uniform1uiv(this.addr,e)}function Zp(s,e){s.uniform2uiv(this.addr,e)}function Jp(s,e){s.uniform3uiv(this.addr,e)}function jp(s,e){s.uniform4uiv(this.addr,e)}function Qp(s,e,t){const i=this.cache,r=e.length,n=vs(t,r);pt(i,n)||(s.uniform1iv(this.addr,n),mt(i,n));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Mc,n[a])}function em(s,e,t){const i=this.cache,r=e.length,n=vs(t,r);pt(i,n)||(s.uniform1iv(this.addr,n),mt(i,n));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||yc,n[a])}function tm(s,e,t){const i=this.cache,r=e.length,n=vs(t,r);pt(i,n)||(s.uniform1iv(this.addr,n),mt(i,n));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Ec,n[a])}function nm(s,e,t){const i=this.cache,r=e.length,n=vs(t,r);pt(i,n)||(s.uniform1iv(this.addr,n),mt(i,n));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Sc,n[a])}function im(s){switch(s){case 5126:return Bp;case 35664:return zp;case 35665:return Hp;case 35666:return kp;case 35674:return Vp;case 35675:return Gp;case 35676:return Wp;case 5124:case 35670:return Xp;case 35667:case 35671:return Yp;case 35668:case 35672:return qp;case 35669:case 35673:return $p;case 5125:return Kp;case 36294:return Zp;case 36295:return Jp;case 36296:return jp;case 35678:case 36198:case 36298:case 36306:case 35682:return Qp;case 35679:case 36299:case 36307:return em;case 35680:case 36300:case 36308:case 36293:return tm;case 36289:case 36303:case 36311:case 36292:return nm}}class rm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Op(t.type)}}class sm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=im(t.type)}}class am{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let n=0,a=r.length;n!==a;++n){const l=r[n];l.setValue(e,t[l.id],i)}}}const ea=/(\w+)(\])?(\[|\.)?/g;function pl(s,e){s.seq.push(e),s.map[e.id]=e}function om(s,e,t){const i=s.name,r=i.length;for(ea.lastIndex=0;;){const n=ea.exec(i),a=ea.lastIndex;let l=n[1];const f=n[2]==="]",u=n[3];if(f&&(l=l|0),u===void 0||u==="["&&a+2===r){pl(t,u===void 0?new rm(l,s,e):new sm(l,s,e));break}else{let d=t.map[l];d===void 0&&(d=new am(l),pl(t,d)),t=d}}}class ns{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const n=e.getActiveUniform(t,r),a=e.getUniformLocation(t,n.name);om(n,a,this)}}setValue(e,t,i,r){const n=this.map[t];n!==void 0&&n.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let n=0,a=t.length;n!==a;++n){const l=t[n],f=i[l.id];f.needsUpdate!==!1&&l.setValue(e,f.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,n=e.length;r!==n;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function ml(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const lm=37297;let cm=0;function fm(s,e){const t=s.split(`
`),i=[],r=Math.max(e-6,0),n=Math.min(e+6,t.length);for(let a=r;a<n;a++){const l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}const gl=new Ve;function um(s){Je._getMatrix(gl,Je.workingColorSpace,s);const e=`mat3( ${gl.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(s)){case ls:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function vl(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),n=(s.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";const a=/ERROR: 0:(\d+)/.exec(n);if(a){const l=parseInt(a[1]);return t.toUpperCase()+`

`+n+`

`+fm(s.getShaderSource(e),l)}else return n}function hm(s,e){const t=um(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function dm(s,e){let t;switch(e){case mf:t="Linear";break;case gf:t="Reinhard";break;case vf:t="Cineon";break;case xf:t="ACESFilmic";break;case Mf:t="AgX";break;case Sf:t="Neutral";break;case _f:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const qr=new K;function pm(){Je.getLuminanceCoefficients(qr);const s=qr.x.toFixed(4),e=qr.y.toFixed(4),t=qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function gm(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function vm(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const n=s.getActiveAttrib(e,r),a=n.name;let l=1;n.type===s.FLOAT_MAT2&&(l=2),n.type===s.FLOAT_MAT3&&(l=3),n.type===s.FLOAT_MAT4&&(l=4),t[a]={type:n.type,location:s.getAttribLocation(e,a),locationSize:l}}return t}function tr(s){return s!==""}function xl(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _l(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const xm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ja(s){return s.replace(xm,Mm)}const _m=new Map;function Mm(s,e){let t=Ge[e];if(t===void 0){const i=_m.get(e);if(i!==void 0)t=Ge[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ja(t)}const Sm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ml(s){return s.replace(Sm,ym)}function ym(s,e,t,i){let r="";for(let n=parseInt(e);n<parseInt(t);n++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return r}function Sl(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Em(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Xl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===qc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===un&&(e="SHADOWMAP_TYPE_VSM"),e}function Tm(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Oi:case Bi:e="ENVMAP_TYPE_CUBE";break;case gs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Am(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Bi&&(e="ENVMAP_MODE_REFRACTION"),e}function bm(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Yl:e="ENVMAP_BLENDING_MULTIPLY";break;case df:e="ENVMAP_BLENDING_MIX";break;case pf:e="ENVMAP_BLENDING_ADD";break}return e}function wm(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Rm(s,e,t,i){const r=s.getContext(),n=t.defines;let a=t.vertexShader,l=t.fragmentShader;const f=Em(t),u=Tm(t),c=Am(t),d=bm(t),h=wm(t),o=mm(t),m=gm(n),g=r.createProgram();let p,v,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(tr).join(`
`),p.length>0&&(p+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(tr).join(`
`),v.length>0&&(v+=`
`)):(p=[Sl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),v=[Sl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==In?"#define TONE_MAPPING":"",t.toneMapping!==In?Ge.tonemapping_pars_fragment:"",t.toneMapping!==In?dm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,hm("linearToOutputTexel",t.outputColorSpace),pm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tr).join(`
`)),a=ja(a),a=xl(a,t),a=_l(a,t),l=ja(l),l=xl(l,t),l=_l(l,t),a=Ml(a),l=Ml(l),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,p=[o,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["#define varying in",t.glslVersion===Uo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const b=A+p+a,T=A+v+l,_=ml(r,r.VERTEX_SHADER,b),y=ml(r,r.FRAGMENT_SHADER,T);r.attachShader(g,_),r.attachShader(g,y),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function S(w){if(s.debug.checkShaderErrors){const C=r.getProgramInfoLog(g)||"",D=r.getShaderInfoLog(_)||"",B=r.getShaderInfoLog(y)||"",I=C.trim(),O=D.trim(),U=B.trim();let F=!0,N=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,g,_,y);else{const V=vl(r,_,"vertex"),k=vl(r,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+V+`
`+k)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(O===""||U==="")&&(N=!1);N&&(w.diagnostics={runnable:F,programLog:I,vertexShader:{log:O,prefix:p},fragmentShader:{log:U,prefix:v}})}r.deleteShader(_),r.deleteShader(y),E=new ns(r,g),x=vm(r,g)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let x;this.getAttributes=function(){return x===void 0&&S(this),x};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(g,lm)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cm++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=y,this}let Cm=0;class Pm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),n=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Dm(e),t.set(e,i)),i}}class Dm{constructor(e){this.id=Cm++,this.code=e,this.usedTimes=0}}function Lm(s,e,t,i,r,n,a){const l=new sc,f=new Pm,u=new Set,c=[],d=r.logarithmicDepthBuffer,h=r.vertexTextures;let o=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return u.add(x),x===0?"uv":`uv${x}`}function p(x,M,w,C,D){const B=C.fog,I=D.geometry,O=x.isMeshStandardMaterial?C.environment:null,U=(x.isMeshStandardMaterial?t:e).get(x.envMap||O),F=U&&U.mapping===gs?U.image.height:null,N=m[x.type];x.precision!==null&&(o=r.getMaxPrecision(x.precision),o!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",o,"instead."));const V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,k=V!==void 0?V.length:0;let ne=0;I.morphAttributes.position!==void 0&&(ne=1),I.morphAttributes.normal!==void 0&&(ne=2),I.morphAttributes.color!==void 0&&(ne=3);let fe,le,Pe,q;if(N){const Qe=Jt[N];fe=Qe.vertexShader,le=Qe.fragmentShader}else fe=x.vertexShader,le=x.fragmentShader,f.update(x),Pe=f.getVertexShaderID(x),q=f.getFragmentShaderID(x);const ie=s.getRenderTarget(),he=s.state.buffers.depth.getReversed(),Ae=D.isInstancedMesh===!0,be=D.isBatchedMesh===!0,Fe=!!x.map,qe=!!x.matcap,z=!!U,je=!!x.aoMap,Be=!!x.lightMap,Ie=!!x.bumpMap,$=!!x.normalMap,ce=!!x.displacementMap,Y=!!x.emissiveMap,oe=!!x.metalnessMap,Se=!!x.roughnessMap,ve=x.anisotropy>0,L=x.clearcoat>0,R=x.dispersion>0,G=x.iridescence>0,Z=x.sheen>0,se=x.transmission>0,J=ve&&!!x.anisotropyMap,Ee=L&&!!x.clearcoatMap,re=L&&!!x.clearcoatNormalMap,_e=L&&!!x.clearcoatRoughnessMap,Me=G&&!!x.iridescenceMap,ae=G&&!!x.iridescenceThicknessMap,ue=Z&&!!x.sheenColorMap,Ce=Z&&!!x.sheenRoughnessMap,me=!!x.specularMap,ge=!!x.specularColorMap,ke=!!x.specularIntensityMap,H=se&&!!x.transmissionMap,de=se&&!!x.thicknessMap,xe=!!x.gradientMap,Te=!!x.alphaMap,ee=x.alphaTest>0,te=!!x.alphaHash,Re=!!x.extensions;let ze=In;x.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(ze=s.toneMapping);const tt={shaderID:N,shaderType:x.type,shaderName:x.name,vertexShader:fe,fragmentShader:le,defines:x.defines,customVertexShaderID:Pe,customFragmentShaderID:q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:o,batching:be,batchingColor:be&&D._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&D.instanceColor!==null,instancingMorph:Ae&&D.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ie===null?s.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:zi,alphaToCoverage:!!x.alphaToCoverage,map:Fe,matcap:qe,envMap:z,envMapMode:z&&U.mapping,envMapCubeUVHeight:F,aoMap:je,lightMap:Be,bumpMap:Ie,normalMap:$,displacementMap:h&&ce,emissiveMap:Y,normalMapObjectSpace:$&&x.normalMapType===bf,normalMapTangentSpace:$&&x.normalMapType===Af,metalnessMap:oe,roughnessMap:Se,anisotropy:ve,anisotropyMap:J,clearcoat:L,clearcoatMap:Ee,clearcoatNormalMap:re,clearcoatRoughnessMap:_e,dispersion:R,iridescence:G,iridescenceMap:Me,iridescenceThicknessMap:ae,sheen:Z,sheenColorMap:ue,sheenRoughnessMap:Ce,specularMap:me,specularColorMap:ge,specularIntensityMap:ke,transmission:se,transmissionMap:H,thicknessMap:de,gradientMap:xe,opaque:x.transparent===!1&&x.blending===Li&&x.alphaToCoverage===!1,alphaMap:Te,alphaTest:ee,alphaHash:te,combine:x.combine,mapUv:Fe&&g(x.map.channel),aoMapUv:je&&g(x.aoMap.channel),lightMapUv:Be&&g(x.lightMap.channel),bumpMapUv:Ie&&g(x.bumpMap.channel),normalMapUv:$&&g(x.normalMap.channel),displacementMapUv:ce&&g(x.displacementMap.channel),emissiveMapUv:Y&&g(x.emissiveMap.channel),metalnessMapUv:oe&&g(x.metalnessMap.channel),roughnessMapUv:Se&&g(x.roughnessMap.channel),anisotropyMapUv:J&&g(x.anisotropyMap.channel),clearcoatMapUv:Ee&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:re&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&g(x.sheenRoughnessMap.channel),specularMapUv:me&&g(x.specularMap.channel),specularColorMapUv:ge&&g(x.specularColorMap.channel),specularIntensityMapUv:ke&&g(x.specularIntensityMap.channel),transmissionMapUv:H&&g(x.transmissionMap.channel),thicknessMapUv:de&&g(x.thicknessMap.channel),alphaMapUv:Te&&g(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&($||ve),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Fe||Te),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:he,skinning:D.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:ne,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:ze,decodeVideoTexture:Fe&&x.map.isVideoTexture===!0&&Je.getTransfer(x.map.colorSpace)===it,decodeVideoTextureEmissive:Y&&x.emissiveMap.isVideoTexture===!0&&Je.getTransfer(x.emissiveMap.colorSpace)===it,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Wt,flipSided:x.side===At,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Re&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&x.extensions.multiDraw===!0||be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return tt.vertexUv1s=u.has(1),tt.vertexUv2s=u.has(2),tt.vertexUv3s=u.has(3),u.clear(),tt}function v(x){const M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(const w in x.defines)M.push(w),M.push(x.defines[w]);return x.isRawShaderMaterial===!1&&(A(M,x),b(M,x),M.push(s.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function A(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapCubeUVHeight),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.morphAttributeCount),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function b(x,M){l.disableAll(),M.supportsVertexTextures&&l.enable(0),M.instancing&&l.enable(1),M.instancingColor&&l.enable(2),M.instancingMorph&&l.enable(3),M.matcap&&l.enable(4),M.envMap&&l.enable(5),M.normalMapObjectSpace&&l.enable(6),M.normalMapTangentSpace&&l.enable(7),M.clearcoat&&l.enable(8),M.iridescence&&l.enable(9),M.alphaTest&&l.enable(10),M.vertexColors&&l.enable(11),M.vertexAlphas&&l.enable(12),M.vertexUv1s&&l.enable(13),M.vertexUv2s&&l.enable(14),M.vertexUv3s&&l.enable(15),M.vertexTangents&&l.enable(16),M.anisotropy&&l.enable(17),M.alphaHash&&l.enable(18),M.batching&&l.enable(19),M.dispersion&&l.enable(20),M.batchingColor&&l.enable(21),M.gradientMap&&l.enable(22),x.push(l.mask),l.disableAll(),M.fog&&l.enable(0),M.useFog&&l.enable(1),M.flatShading&&l.enable(2),M.logarithmicDepthBuffer&&l.enable(3),M.reversedDepthBuffer&&l.enable(4),M.skinning&&l.enable(5),M.morphTargets&&l.enable(6),M.morphNormals&&l.enable(7),M.morphColors&&l.enable(8),M.premultipliedAlpha&&l.enable(9),M.shadowMapEnabled&&l.enable(10),M.doubleSided&&l.enable(11),M.flipSided&&l.enable(12),M.useDepthPacking&&l.enable(13),M.dithering&&l.enable(14),M.transmission&&l.enable(15),M.sheen&&l.enable(16),M.opaque&&l.enable(17),M.pointsUvs&&l.enable(18),M.decodeVideoTexture&&l.enable(19),M.decodeVideoTextureEmissive&&l.enable(20),M.alphaToCoverage&&l.enable(21),x.push(l.mask)}function T(x){const M=m[x.type];let w;if(M){const C=Jt[M];w=nu.clone(C.uniforms)}else w=x.uniforms;return w}function _(x,M){let w;for(let C=0,D=c.length;C<D;C++){const B=c[C];if(B.cacheKey===M){w=B,++w.usedTimes;break}}return w===void 0&&(w=new Rm(s,M,x,n),c.push(w)),w}function y(x){if(--x.usedTimes===0){const M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),x.destroy()}}function S(x){f.remove(x)}function E(){f.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:T,acquireProgram:_,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:E}}function Im(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let l=s.get(a);return l===void 0&&(l={},s.set(a,l)),l}function i(a){s.delete(a)}function r(a,l,f){s.get(a)[l]=f}function n(){s=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:n}}function Um(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function yl(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function El(){const s=[];let e=0;const t=[],i=[],r=[];function n(){e=0,t.length=0,i.length=0,r.length=0}function a(d,h,o,m,g,p){let v=s[e];return v===void 0?(v={id:d.id,object:d,geometry:h,material:o,groupOrder:m,renderOrder:d.renderOrder,z:g,group:p},s[e]=v):(v.id=d.id,v.object=d,v.geometry=h,v.material=o,v.groupOrder=m,v.renderOrder=d.renderOrder,v.z=g,v.group=p),e++,v}function l(d,h,o,m,g,p){const v=a(d,h,o,m,g,p);o.transmission>0?i.push(v):o.transparent===!0?r.push(v):t.push(v)}function f(d,h,o,m,g,p){const v=a(d,h,o,m,g,p);o.transmission>0?i.unshift(v):o.transparent===!0?r.unshift(v):t.unshift(v)}function u(d,h){t.length>1&&t.sort(d||Um),i.length>1&&i.sort(h||yl),r.length>1&&r.sort(h||yl)}function c(){for(let d=e,h=s.length;d<h;d++){const o=s[d];if(o.id===null)break;o.id=null,o.object=null,o.geometry=null,o.material=null,o.group=null}}return{opaque:t,transmissive:i,transparent:r,init:n,push:l,unshift:f,finish:c,sort:u}}function Fm(){let s=new WeakMap;function e(i,r){const n=s.get(i);let a;return n===void 0?(a=new El,s.set(i,[a])):r>=n.length?(a=new El,n.push(a)):a=n[r],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Nm(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new K,color:new et};break;case"SpotLight":t={position:new K,direction:new K,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new K,halfWidth:new K,halfHeight:new K};break}return s[e.id]=t,t}}}function Om(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Bm=0;function zm(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Hm(s){const e=new Nm,t=Om(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new K);const r=new K,n=new dt,a=new dt;function l(u){let c=0,d=0,h=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let o=0,m=0,g=0,p=0,v=0,A=0,b=0,T=0,_=0,y=0,S=0;u.sort(zm);for(let x=0,M=u.length;x<M;x++){const w=u[x],C=w.color,D=w.intensity,B=w.distance,I=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)c+=C.r*D,d+=C.g*D,h+=C.b*D;else if(w.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(w.sh.coefficients[O],D);S++}else if(w.isDirectionalLight){const O=e.get(w);if(O.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const U=w.shadow,F=t.get(w);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,i.directionalShadow[o]=F,i.directionalShadowMap[o]=I,i.directionalShadowMatrix[o]=w.shadow.matrix,A++}i.directional[o]=O,o++}else if(w.isSpotLight){const O=e.get(w);O.position.setFromMatrixPosition(w.matrixWorld),O.color.copy(C).multiplyScalar(D),O.distance=B,O.coneCos=Math.cos(w.angle),O.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),O.decay=w.decay,i.spot[g]=O;const U=w.shadow;if(w.map&&(i.spotLightMap[_]=w.map,_++,U.updateMatrices(w),w.castShadow&&y++),i.spotLightMatrix[g]=U.matrix,w.castShadow){const F=t.get(w);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,i.spotShadow[g]=F,i.spotShadowMap[g]=I,T++}g++}else if(w.isRectAreaLight){const O=e.get(w);O.color.copy(C).multiplyScalar(D),O.halfWidth.set(w.width*.5,0,0),O.halfHeight.set(0,w.height*.5,0),i.rectArea[p]=O,p++}else if(w.isPointLight){const O=e.get(w);if(O.color.copy(w.color).multiplyScalar(w.intensity),O.distance=w.distance,O.decay=w.decay,w.castShadow){const U=w.shadow,F=t.get(w);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,F.shadowCameraNear=U.camera.near,F.shadowCameraFar=U.camera.far,i.pointShadow[m]=F,i.pointShadowMap[m]=I,i.pointShadowMatrix[m]=w.shadow.matrix,b++}i.point[m]=O,m++}else if(w.isHemisphereLight){const O=e.get(w);O.skyColor.copy(w.color).multiplyScalar(D),O.groundColor.copy(w.groundColor).multiplyScalar(D),i.hemi[v]=O,v++}}p>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=h;const E=i.hash;(E.directionalLength!==o||E.pointLength!==m||E.spotLength!==g||E.rectAreaLength!==p||E.hemiLength!==v||E.numDirectionalShadows!==A||E.numPointShadows!==b||E.numSpotShadows!==T||E.numSpotMaps!==_||E.numLightProbes!==S)&&(i.directional.length=o,i.spot.length=g,i.rectArea.length=p,i.point.length=m,i.hemi.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=T+_-y,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=S,E.directionalLength=o,E.pointLength=m,E.spotLength=g,E.rectAreaLength=p,E.hemiLength=v,E.numDirectionalShadows=A,E.numPointShadows=b,E.numSpotShadows=T,E.numSpotMaps=_,E.numLightProbes=S,i.version=Bm++)}function f(u,c){let d=0,h=0,o=0,m=0,g=0;const p=c.matrixWorldInverse;for(let v=0,A=u.length;v<A;v++){const b=u[v];if(b.isDirectionalLight){const T=i.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),d++}else if(b.isSpotLight){const T=i.spot[o];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),o++}else if(b.isRectAreaLight){const T=i.rectArea[m];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),a.identity(),n.copy(b.matrixWorld),n.premultiply(p),a.extractRotation(n),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){const T=i.point[h];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),h++}else if(b.isHemisphereLight){const T=i.hemi[g];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(p),g++}}}return{setup:l,setupView:f,state:i}}function Tl(s){const e=new Hm(s),t=[],i=[];function r(c){u.camera=c,t.length=0,i.length=0}function n(c){t.push(c)}function a(c){i.push(c)}function l(){e.setup(t)}function f(c){e.setupView(t,c)}const u={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:l,setupLightsView:f,pushLight:n,pushShadow:a}}function km(s){let e=new WeakMap;function t(r,n=0){const a=e.get(r);let l;return a===void 0?(l=new Tl(s),e.set(r,[l])):n>=a.length?(l=new Tl(s),a.push(l)):l=a[n],l}function i(){e=new WeakMap}return{get:t,dispose:i}}const Vm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Wm(s,e,t){let i=new pc;const r=new Ye,n=new Ye,a=new ut,l=new du({depthPacking:Tf}),f=new pu,u={},c=t.maxTextureSize,d={[Fn]:At,[At]:Fn,[Wt]:Wt},h=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:Vm,fragmentShader:Gm}),o=h.clone();o.defines.HORIZONTAL_PASS=1;const m=new _n;m.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ot(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xl;let v=this.type;this.render=function(y,S,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;const x=s.getRenderTarget(),M=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),C=s.state;C.setBlending(Ln),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const D=v!==un&&this.type===un,B=v===un&&this.type!==un;for(let I=0,O=y.length;I<O;I++){const U=y[I],F=U.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);const N=F.getFrameExtents();if(r.multiply(N),n.copy(F.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(n.x=Math.floor(c/N.x),r.x=n.x*N.x,F.mapSize.x=n.x),r.y>c&&(n.y=Math.floor(c/N.y),r.y=n.y*N.y,F.mapSize.y=n.y)),F.map===null||D===!0||B===!0){const k=this.type!==un?{minFilter:Yt,magFilter:Yt}:{};F.map!==null&&F.map.dispose(),F.map=new oi(r.x,r.y,k),F.map.texture.name=U.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();const V=F.getViewportCount();for(let k=0;k<V;k++){const ne=F.getViewport(k);a.set(n.x*ne.x,n.y*ne.y,n.x*ne.z,n.y*ne.w),C.viewport(a),F.updateMatrices(U,k),i=F.getFrustum(),T(S,E,F.camera,U,this.type)}F.isPointLightShadow!==!0&&this.type===un&&A(F,E),F.needsUpdate=!1}v=this.type,p.needsUpdate=!1,s.setRenderTarget(x,M,w)};function A(y,S){const E=e.update(g);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,o.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,o.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new oi(r.x,r.y)),h.uniforms.shadow_pass.value=y.map.texture,h.uniforms.resolution.value=y.mapSize,h.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(S,null,E,h,g,null),o.uniforms.shadow_pass.value=y.mapPass.texture,o.uniforms.resolution.value=y.mapSize,o.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(S,null,E,o,g,null)}function b(y,S,E,x){let M=null;const w=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(w!==void 0)M=w;else if(M=E.isPointLight===!0?f:l,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const C=M.uuid,D=S.uuid;let B=u[C];B===void 0&&(B={},u[C]=B);let I=B[D];I===void 0&&(I=M.clone(),B[D]=I,S.addEventListener("dispose",_)),M=I}if(M.visible=S.visible,M.wireframe=S.wireframe,x===un?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:d[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const C=s.properties.get(M);C.light=E}return M}function T(y,S,E,x,M){if(y.visible===!1)return;if(y.layers.test(S.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&M===un)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);const D=e.update(y),B=y.material;if(Array.isArray(B)){const I=D.groups;for(let O=0,U=I.length;O<U;O++){const F=I[O],N=B[F.materialIndex];if(N&&N.visible){const V=b(y,N,x,M);y.onBeforeShadow(s,y,S,E,D,V,F),s.renderBufferDirect(E,null,D,V,y,F),y.onAfterShadow(s,y,S,E,D,V,F)}}}else if(B.visible){const I=b(y,B,x,M);y.onBeforeShadow(s,y,S,E,D,I,null),s.renderBufferDirect(E,null,D,I,y,null),y.onAfterShadow(s,y,S,E,D,I,null)}}const C=y.children;for(let D=0,B=C.length;D<B;D++)T(C[D],S,E,x,M)}function _(y){y.target.removeEventListener("dispose",_);for(const E in u){const x=u[E],M=y.target.uuid;M in x&&(x[M].dispose(),delete x[M])}}}const Xm={[ua]:ha,[da]:ga,[pa]:va,[Ni]:ma,[ha]:ua,[ga]:da,[va]:pa,[ma]:Ni};function Ym(s,e){function t(){let H=!1;const de=new ut;let xe=null;const Te=new ut(0,0,0,0);return{setMask:function(ee){xe!==ee&&!H&&(s.colorMask(ee,ee,ee,ee),xe=ee)},setLocked:function(ee){H=ee},setClear:function(ee,te,Re,ze,tt){tt===!0&&(ee*=ze,te*=ze,Re*=ze),de.set(ee,te,Re,ze),Te.equals(de)===!1&&(s.clearColor(ee,te,Re,ze),Te.copy(de))},reset:function(){H=!1,xe=null,Te.set(-1,0,0,0)}}}function i(){let H=!1,de=!1,xe=null,Te=null,ee=null;return{setReversed:function(te){if(de!==te){const Re=e.get("EXT_clip_control");te?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),de=te;const ze=ee;ee=null,this.setClear(ze)}},getReversed:function(){return de},setTest:function(te){te?ie(s.DEPTH_TEST):he(s.DEPTH_TEST)},setMask:function(te){xe!==te&&!H&&(s.depthMask(te),xe=te)},setFunc:function(te){if(de&&(te=Xm[te]),Te!==te){switch(te){case ua:s.depthFunc(s.NEVER);break;case ha:s.depthFunc(s.ALWAYS);break;case da:s.depthFunc(s.LESS);break;case Ni:s.depthFunc(s.LEQUAL);break;case pa:s.depthFunc(s.EQUAL);break;case ma:s.depthFunc(s.GEQUAL);break;case ga:s.depthFunc(s.GREATER);break;case va:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Te=te}},setLocked:function(te){H=te},setClear:function(te){ee!==te&&(de&&(te=1-te),s.clearDepth(te),ee=te)},reset:function(){H=!1,xe=null,Te=null,ee=null,de=!1}}}function r(){let H=!1,de=null,xe=null,Te=null,ee=null,te=null,Re=null,ze=null,tt=null;return{setTest:function(Qe){H||(Qe?ie(s.STENCIL_TEST):he(s.STENCIL_TEST))},setMask:function(Qe){de!==Qe&&!H&&(s.stencilMask(Qe),de=Qe)},setFunc:function(Qe,nn,$t){(xe!==Qe||Te!==nn||ee!==$t)&&(s.stencilFunc(Qe,nn,$t),xe=Qe,Te=nn,ee=$t)},setOp:function(Qe,nn,$t){(te!==Qe||Re!==nn||ze!==$t)&&(s.stencilOp(Qe,nn,$t),te=Qe,Re=nn,ze=$t)},setLocked:function(Qe){H=Qe},setClear:function(Qe){tt!==Qe&&(s.clearStencil(Qe),tt=Qe)},reset:function(){H=!1,de=null,xe=null,Te=null,ee=null,te=null,Re=null,ze=null,tt=null}}}const n=new t,a=new i,l=new r,f=new WeakMap,u=new WeakMap;let c={},d={},h=new WeakMap,o=[],m=null,g=!1,p=null,v=null,A=null,b=null,T=null,_=null,y=null,S=new et(0,0,0),E=0,x=!1,M=null,w=null,C=null,D=null,B=null;const I=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,U=0;const F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(F)[1]),O=U>=1):F.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),O=U>=2);let N=null,V={};const k=s.getParameter(s.SCISSOR_BOX),ne=s.getParameter(s.VIEWPORT),fe=new ut().fromArray(k),le=new ut().fromArray(ne);function Pe(H,de,xe,Te){const ee=new Uint8Array(4),te=s.createTexture();s.bindTexture(H,te),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Re=0;Re<xe;Re++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(de,0,s.RGBA,1,1,Te,0,s.RGBA,s.UNSIGNED_BYTE,ee):s.texImage2D(de+Re,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ee);return te}const q={};q[s.TEXTURE_2D]=Pe(s.TEXTURE_2D,s.TEXTURE_2D,1),q[s.TEXTURE_CUBE_MAP]=Pe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[s.TEXTURE_2D_ARRAY]=Pe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),q[s.TEXTURE_3D]=Pe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),n.setClear(0,0,0,1),a.setClear(1),l.setClear(0),ie(s.DEPTH_TEST),a.setFunc(Ni),Ie(!1),$(Co),ie(s.CULL_FACE),je(Ln);function ie(H){c[H]!==!0&&(s.enable(H),c[H]=!0)}function he(H){c[H]!==!1&&(s.disable(H),c[H]=!1)}function Ae(H,de){return d[H]!==de?(s.bindFramebuffer(H,de),d[H]=de,H===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=de),H===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=de),!0):!1}function be(H,de){let xe=o,Te=!1;if(H){xe=h.get(de),xe===void 0&&(xe=[],h.set(de,xe));const ee=H.textures;if(xe.length!==ee.length||xe[0]!==s.COLOR_ATTACHMENT0){for(let te=0,Re=ee.length;te<Re;te++)xe[te]=s.COLOR_ATTACHMENT0+te;xe.length=ee.length,Te=!0}}else xe[0]!==s.BACK&&(xe[0]=s.BACK,Te=!0);Te&&s.drawBuffers(xe)}function Fe(H){return m!==H?(s.useProgram(H),m=H,!0):!1}const qe={[Kn]:s.FUNC_ADD,[Kc]:s.FUNC_SUBTRACT,[Zc]:s.FUNC_REVERSE_SUBTRACT};qe[Jc]=s.MIN,qe[jc]=s.MAX;const z={[Qc]:s.ZERO,[ef]:s.ONE,[tf]:s.SRC_COLOR,[ca]:s.SRC_ALPHA,[lf]:s.SRC_ALPHA_SATURATE,[af]:s.DST_COLOR,[rf]:s.DST_ALPHA,[nf]:s.ONE_MINUS_SRC_COLOR,[fa]:s.ONE_MINUS_SRC_ALPHA,[of]:s.ONE_MINUS_DST_COLOR,[sf]:s.ONE_MINUS_DST_ALPHA,[cf]:s.CONSTANT_COLOR,[ff]:s.ONE_MINUS_CONSTANT_COLOR,[uf]:s.CONSTANT_ALPHA,[hf]:s.ONE_MINUS_CONSTANT_ALPHA};function je(H,de,xe,Te,ee,te,Re,ze,tt,Qe){if(H===Ln){g===!0&&(he(s.BLEND),g=!1);return}if(g===!1&&(ie(s.BLEND),g=!0),H!==$c){if(H!==p||Qe!==x){if((v!==Kn||T!==Kn)&&(s.blendEquation(s.FUNC_ADD),v=Kn,T=Kn),Qe)switch(H){case Li:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Po:s.blendFunc(s.ONE,s.ONE);break;case Do:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Lo:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Li:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Po:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Do:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}A=null,b=null,_=null,y=null,S.set(0,0,0),E=0,p=H,x=Qe}return}ee=ee||de,te=te||xe,Re=Re||Te,(de!==v||ee!==T)&&(s.blendEquationSeparate(qe[de],qe[ee]),v=de,T=ee),(xe!==A||Te!==b||te!==_||Re!==y)&&(s.blendFuncSeparate(z[xe],z[Te],z[te],z[Re]),A=xe,b=Te,_=te,y=Re),(ze.equals(S)===!1||tt!==E)&&(s.blendColor(ze.r,ze.g,ze.b,tt),S.copy(ze),E=tt),p=H,x=!1}function Be(H,de){H.side===Wt?he(s.CULL_FACE):ie(s.CULL_FACE);let xe=H.side===At;de&&(xe=!xe),Ie(xe),H.blending===Li&&H.transparent===!1?je(Ln):je(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),n.setMask(H.colorWrite);const Te=H.stencilWrite;l.setTest(Te),Te&&(l.setMask(H.stencilWriteMask),l.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),l.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Y(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ie(s.SAMPLE_ALPHA_TO_COVERAGE):he(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(H){M!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),M=H)}function $(H){H!==Xc?(ie(s.CULL_FACE),H!==w&&(H===Co?s.cullFace(s.BACK):H===Yc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):he(s.CULL_FACE),w=H}function ce(H){H!==C&&(O&&s.lineWidth(H),C=H)}function Y(H,de,xe){H?(ie(s.POLYGON_OFFSET_FILL),(D!==de||B!==xe)&&(s.polygonOffset(de,xe),D=de,B=xe)):he(s.POLYGON_OFFSET_FILL)}function oe(H){H?ie(s.SCISSOR_TEST):he(s.SCISSOR_TEST)}function Se(H){H===void 0&&(H=s.TEXTURE0+I-1),N!==H&&(s.activeTexture(H),N=H)}function ve(H,de,xe){xe===void 0&&(N===null?xe=s.TEXTURE0+I-1:xe=N);let Te=V[xe];Te===void 0&&(Te={type:void 0,texture:void 0},V[xe]=Te),(Te.type!==H||Te.texture!==de)&&(N!==xe&&(s.activeTexture(xe),N=xe),s.bindTexture(H,de||q[H]),Te.type=H,Te.texture=de)}function L(){const H=V[N];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function R(){try{s.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function G(){try{s.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Z(){try{s.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function se(){try{s.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function J(){try{s.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ee(){try{s.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function re(){try{s.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _e(){try{s.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Me(){try{s.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ae(){try{s.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ue(H){fe.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),fe.copy(H))}function Ce(H){le.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),le.copy(H))}function me(H,de){let xe=u.get(de);xe===void 0&&(xe=new WeakMap,u.set(de,xe));let Te=xe.get(H);Te===void 0&&(Te=s.getUniformBlockIndex(de,H.name),xe.set(H,Te))}function ge(H,de){const Te=u.get(de).get(H);f.get(de)!==Te&&(s.uniformBlockBinding(de,Te,H.__bindingPointIndex),f.set(de,Te))}function ke(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},N=null,V={},d={},h=new WeakMap,o=[],m=null,g=!1,p=null,v=null,A=null,b=null,T=null,_=null,y=null,S=new et(0,0,0),E=0,x=!1,M=null,w=null,C=null,D=null,B=null,fe.set(0,0,s.canvas.width,s.canvas.height),le.set(0,0,s.canvas.width,s.canvas.height),n.reset(),a.reset(),l.reset()}return{buffers:{color:n,depth:a,stencil:l},enable:ie,disable:he,bindFramebuffer:Ae,drawBuffers:be,useProgram:Fe,setBlending:je,setMaterial:Be,setFlipSided:Ie,setCullFace:$,setLineWidth:ce,setPolygonOffset:Y,setScissorTest:oe,activeTexture:Se,bindTexture:ve,unbindTexture:L,compressedTexImage2D:R,compressedTexImage3D:G,texImage2D:Me,texImage3D:ae,updateUBOMapping:me,uniformBlockBinding:ge,texStorage2D:re,texStorage3D:_e,texSubImage2D:Z,texSubImage3D:se,compressedTexSubImage2D:J,compressedTexSubImage3D:Ee,scissor:ue,viewport:Ce,reset:ke}}function qm(s,e,t,i,r,n,a){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ye,c=new WeakMap;let d;const h=new WeakMap;let o=!1;try{o=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,R){return o?new OffscreenCanvas(L,R):dr("canvas")}function g(L,R,G){let Z=1;const se=ve(L);if((se.width>G||se.height>G)&&(Z=G/Math.max(se.width,se.height)),Z<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const J=Math.floor(Z*se.width),Ee=Math.floor(Z*se.height);d===void 0&&(d=m(J,Ee));const re=R?m(J,Ee):d;return re.width=J,re.height=Ee,re.getContext("2d").drawImage(L,0,0,J,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+J+"x"+Ee+")."),re}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),L;return L}function p(L){return L.generateMipmaps}function v(L){s.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(L,R,G,Z,se=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let J=R;if(R===s.RED&&(G===s.FLOAT&&(J=s.R32F),G===s.HALF_FLOAT&&(J=s.R16F),G===s.UNSIGNED_BYTE&&(J=s.R8)),R===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.R8UI),G===s.UNSIGNED_SHORT&&(J=s.R16UI),G===s.UNSIGNED_INT&&(J=s.R32UI),G===s.BYTE&&(J=s.R8I),G===s.SHORT&&(J=s.R16I),G===s.INT&&(J=s.R32I)),R===s.RG&&(G===s.FLOAT&&(J=s.RG32F),G===s.HALF_FLOAT&&(J=s.RG16F),G===s.UNSIGNED_BYTE&&(J=s.RG8)),R===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RG8UI),G===s.UNSIGNED_SHORT&&(J=s.RG16UI),G===s.UNSIGNED_INT&&(J=s.RG32UI),G===s.BYTE&&(J=s.RG8I),G===s.SHORT&&(J=s.RG16I),G===s.INT&&(J=s.RG32I)),R===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RGB8UI),G===s.UNSIGNED_SHORT&&(J=s.RGB16UI),G===s.UNSIGNED_INT&&(J=s.RGB32UI),G===s.BYTE&&(J=s.RGB8I),G===s.SHORT&&(J=s.RGB16I),G===s.INT&&(J=s.RGB32I)),R===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),G===s.UNSIGNED_INT&&(J=s.RGBA32UI),G===s.BYTE&&(J=s.RGBA8I),G===s.SHORT&&(J=s.RGBA16I),G===s.INT&&(J=s.RGBA32I)),R===s.RGB&&(G===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),R===s.RGBA){const Ee=se?ls:Je.getTransfer(Z);G===s.FLOAT&&(J=s.RGBA32F),G===s.HALF_FLOAT&&(J=s.RGBA16F),G===s.UNSIGNED_BYTE&&(J=Ee===it?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function T(L,R){let G;return L?R===null||R===ai||R===fr?G=s.DEPTH24_STENCIL8:R===mn?G=s.DEPTH32F_STENCIL8:R===cr&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ai||R===fr?G=s.DEPTH_COMPONENT24:R===mn?G=s.DEPTH_COMPONENT32F:R===cr&&(G=s.DEPTH_COMPONENT16),G}function _(L,R){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==Yt&&L.minFilter!==Qt?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function y(L){const R=L.target;R.removeEventListener("dispose",y),E(R),R.isVideoTexture&&c.delete(R)}function S(L){const R=L.target;R.removeEventListener("dispose",S),M(R)}function E(L){const R=i.get(L);if(R.__webglInit===void 0)return;const G=L.source,Z=h.get(G);if(Z){const se=Z[R.__cacheKey];se.usedTimes--,se.usedTimes===0&&x(L),Object.keys(Z).length===0&&h.delete(G)}i.remove(L)}function x(L){const R=i.get(L);s.deleteTexture(R.__webglTexture);const G=L.source,Z=h.get(G);delete Z[R.__cacheKey],a.memory.textures--}function M(L){const R=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(R.__webglFramebuffer[Z]))for(let se=0;se<R.__webglFramebuffer[Z].length;se++)s.deleteFramebuffer(R.__webglFramebuffer[Z][se]);else s.deleteFramebuffer(R.__webglFramebuffer[Z]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[Z])}else{if(Array.isArray(R.__webglFramebuffer))for(let Z=0;Z<R.__webglFramebuffer.length;Z++)s.deleteFramebuffer(R.__webglFramebuffer[Z]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Z=0;Z<R.__webglColorRenderbuffer.length;Z++)R.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[Z]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const G=L.textures;for(let Z=0,se=G.length;Z<se;Z++){const J=i.get(G[Z]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(G[Z])}i.remove(L)}let w=0;function C(){w=0}function D(){const L=w;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),w+=1,L}function B(L){const R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function I(L,R){const G=i.get(L);if(L.isVideoTexture&&oe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&G.__version!==L.version){const Z=L.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(G,L,R);return}}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+R)}function O(L,R){const G=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){q(G,L,R);return}t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+R)}function U(L,R){const G=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){q(G,L,R);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+R)}function F(L,R){const G=i.get(L);if(L.version>0&&G.__version!==L.version){ie(G,L,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+R)}const N={[Ma]:s.REPEAT,[Qn]:s.CLAMP_TO_EDGE,[Sa]:s.MIRRORED_REPEAT},V={[Yt]:s.NEAREST,[yf]:s.NEAREST_MIPMAP_NEAREST,[Tr]:s.NEAREST_MIPMAP_LINEAR,[Qt]:s.LINEAR,[ys]:s.LINEAR_MIPMAP_NEAREST,[ei]:s.LINEAR_MIPMAP_LINEAR},k={[wf]:s.NEVER,[If]:s.ALWAYS,[Rf]:s.LESS,[nc]:s.LEQUAL,[Cf]:s.EQUAL,[Lf]:s.GEQUAL,[Pf]:s.GREATER,[Df]:s.NOTEQUAL};function ne(L,R){if(R.type===mn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Qt||R.magFilter===ys||R.magFilter===Tr||R.magFilter===ei||R.minFilter===Qt||R.minFilter===ys||R.minFilter===Tr||R.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,N[R.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,N[R.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,N[R.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,V[R.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,V[R.minFilter]),R.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,k[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Yt||R.minFilter!==Tr&&R.minFilter!==ei||R.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function fe(L,R){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",y));const Z=R.source;let se=h.get(Z);se===void 0&&(se={},h.set(Z,se));const J=B(R);if(J!==L.__cacheKey){se[J]===void 0&&(se[J]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),se[J].usedTimes++;const Ee=se[L.__cacheKey];Ee!==void 0&&(se[L.__cacheKey].usedTimes--,Ee.usedTimes===0&&x(R)),L.__cacheKey=J,L.__webglTexture=se[J].texture}return G}function le(L,R,G){return Math.floor(Math.floor(L/G)/R)}function Pe(L,R,G,Z){const J=L.updateRanges;if(J.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,G,Z,R.data);else{J.sort((ae,ue)=>ae.start-ue.start);let Ee=0;for(let ae=1;ae<J.length;ae++){const ue=J[Ee],Ce=J[ae],me=ue.start+ue.count,ge=le(Ce.start,R.width,4),ke=le(ue.start,R.width,4);Ce.start<=me+1&&ge===ke&&le(Ce.start+Ce.count-1,R.width,4)===ge?ue.count=Math.max(ue.count,Ce.start+Ce.count-ue.start):(++Ee,J[Ee]=Ce)}J.length=Ee+1;const re=s.getParameter(s.UNPACK_ROW_LENGTH),_e=s.getParameter(s.UNPACK_SKIP_PIXELS),Me=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let ae=0,ue=J.length;ae<ue;ae++){const Ce=J[ae],me=Math.floor(Ce.start/4),ge=Math.ceil(Ce.count/4),ke=me%R.width,H=Math.floor(me/R.width),de=ge,xe=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ke),s.pixelStorei(s.UNPACK_SKIP_ROWS,H),t.texSubImage2D(s.TEXTURE_2D,0,ke,H,de,xe,G,Z,R.data)}L.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,re),s.pixelStorei(s.UNPACK_SKIP_PIXELS,_e),s.pixelStorei(s.UNPACK_SKIP_ROWS,Me)}}function q(L,R,G){let Z=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Z=s.TEXTURE_3D);const se=fe(L,R),J=R.source;t.bindTexture(Z,L.__webglTexture,s.TEXTURE0+G);const Ee=i.get(J);if(J.version!==Ee.__version||se===!0){t.activeTexture(s.TEXTURE0+G);const re=Je.getPrimaries(Je.workingColorSpace),_e=R.colorSpace===wn?null:Je.getPrimaries(R.colorSpace),Me=R.colorSpace===wn||re===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let ae=g(R.image,!1,r.maxTextureSize);ae=Se(R,ae);const ue=n.convert(R.format,R.colorSpace),Ce=n.convert(R.type);let me=b(R.internalFormat,ue,Ce,R.colorSpace,R.isVideoTexture);ne(Z,R);let ge;const ke=R.mipmaps,H=R.isVideoTexture!==!0,de=Ee.__version===void 0||se===!0,xe=J.dataReady,Te=_(R,ae);if(R.isDepthTexture)me=T(R.format===hr,R.type),de&&(H?t.texStorage2D(s.TEXTURE_2D,1,me,ae.width,ae.height):t.texImage2D(s.TEXTURE_2D,0,me,ae.width,ae.height,0,ue,Ce,null));else if(R.isDataTexture)if(ke.length>0){H&&de&&t.texStorage2D(s.TEXTURE_2D,Te,me,ke[0].width,ke[0].height);for(let ee=0,te=ke.length;ee<te;ee++)ge=ke[ee],H?xe&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,ge.width,ge.height,ue,Ce,ge.data):t.texImage2D(s.TEXTURE_2D,ee,me,ge.width,ge.height,0,ue,Ce,ge.data);R.generateMipmaps=!1}else H?(de&&t.texStorage2D(s.TEXTURE_2D,Te,me,ae.width,ae.height),xe&&Pe(R,ae,ue,Ce)):t.texImage2D(s.TEXTURE_2D,0,me,ae.width,ae.height,0,ue,Ce,ae.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){H&&de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Te,me,ke[0].width,ke[0].height,ae.depth);for(let ee=0,te=ke.length;ee<te;ee++)if(ge=ke[ee],R.format!==Xt)if(ue!==null)if(H){if(xe)if(R.layerUpdates.size>0){const Re=el(ge.width,ge.height,R.format,R.type);for(const ze of R.layerUpdates){const tt=ge.data.subarray(ze*Re/ge.data.BYTES_PER_ELEMENT,(ze+1)*Re/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,ze,ge.width,ge.height,1,ue,tt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,0,ge.width,ge.height,ae.depth,ue,ge.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ee,me,ge.width,ge.height,ae.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?xe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,0,ge.width,ge.height,ae.depth,ue,Ce,ge.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ee,me,ge.width,ge.height,ae.depth,0,ue,Ce,ge.data)}else{H&&de&&t.texStorage2D(s.TEXTURE_2D,Te,me,ke[0].width,ke[0].height);for(let ee=0,te=ke.length;ee<te;ee++)ge=ke[ee],R.format!==Xt?ue!==null?H?xe&&t.compressedTexSubImage2D(s.TEXTURE_2D,ee,0,0,ge.width,ge.height,ue,ge.data):t.compressedTexImage2D(s.TEXTURE_2D,ee,me,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?xe&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,ge.width,ge.height,ue,Ce,ge.data):t.texImage2D(s.TEXTURE_2D,ee,me,ge.width,ge.height,0,ue,Ce,ge.data)}else if(R.isDataArrayTexture)if(H){if(de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Te,me,ae.width,ae.height,ae.depth),xe)if(R.layerUpdates.size>0){const ee=el(ae.width,ae.height,R.format,R.type);for(const te of R.layerUpdates){const Re=ae.data.subarray(te*ee/ae.data.BYTES_PER_ELEMENT,(te+1)*ee/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,te,ae.width,ae.height,1,ue,Ce,Re)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ue,Ce,ae.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,me,ae.width,ae.height,ae.depth,0,ue,Ce,ae.data);else if(R.isData3DTexture)H?(de&&t.texStorage3D(s.TEXTURE_3D,Te,me,ae.width,ae.height,ae.depth),xe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ue,Ce,ae.data)):t.texImage3D(s.TEXTURE_3D,0,me,ae.width,ae.height,ae.depth,0,ue,Ce,ae.data);else if(R.isFramebufferTexture){if(de)if(H)t.texStorage2D(s.TEXTURE_2D,Te,me,ae.width,ae.height);else{let ee=ae.width,te=ae.height;for(let Re=0;Re<Te;Re++)t.texImage2D(s.TEXTURE_2D,Re,me,ee,te,0,ue,Ce,null),ee>>=1,te>>=1}}else if(ke.length>0){if(H&&de){const ee=ve(ke[0]);t.texStorage2D(s.TEXTURE_2D,Te,me,ee.width,ee.height)}for(let ee=0,te=ke.length;ee<te;ee++)ge=ke[ee],H?xe&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,ue,Ce,ge):t.texImage2D(s.TEXTURE_2D,ee,me,ue,Ce,ge);R.generateMipmaps=!1}else if(H){if(de){const ee=ve(ae);t.texStorage2D(s.TEXTURE_2D,Te,me,ee.width,ee.height)}xe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ue,Ce,ae)}else t.texImage2D(s.TEXTURE_2D,0,me,ue,Ce,ae);p(R)&&v(Z),Ee.__version=J.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function ie(L,R,G){if(R.image.length!==6)return;const Z=fe(L,R),se=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+G);const J=i.get(se);if(se.version!==J.__version||Z===!0){t.activeTexture(s.TEXTURE0+G);const Ee=Je.getPrimaries(Je.workingColorSpace),re=R.colorSpace===wn?null:Je.getPrimaries(R.colorSpace),_e=R.colorSpace===wn||Ee===re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const Me=R.isCompressedTexture||R.image[0].isCompressedTexture,ae=R.image[0]&&R.image[0].isDataTexture,ue=[];for(let te=0;te<6;te++)!Me&&!ae?ue[te]=g(R.image[te],!0,r.maxCubemapSize):ue[te]=ae?R.image[te].image:R.image[te],ue[te]=Se(R,ue[te]);const Ce=ue[0],me=n.convert(R.format,R.colorSpace),ge=n.convert(R.type),ke=b(R.internalFormat,me,ge,R.colorSpace),H=R.isVideoTexture!==!0,de=J.__version===void 0||Z===!0,xe=se.dataReady;let Te=_(R,Ce);ne(s.TEXTURE_CUBE_MAP,R);let ee;if(Me){H&&de&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Te,ke,Ce.width,Ce.height);for(let te=0;te<6;te++){ee=ue[te].mipmaps;for(let Re=0;Re<ee.length;Re++){const ze=ee[Re];R.format!==Xt?me!==null?H?xe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,0,0,ze.width,ze.height,me,ze.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,ke,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,0,0,ze.width,ze.height,me,ge,ze.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,ke,ze.width,ze.height,0,me,ge,ze.data)}}}else{if(ee=R.mipmaps,H&&de){ee.length>0&&Te++;const te=ve(ue[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Te,ke,te.width,te.height)}for(let te=0;te<6;te++)if(ae){H?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ue[te].width,ue[te].height,me,ge,ue[te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ke,ue[te].width,ue[te].height,0,me,ge,ue[te].data);for(let Re=0;Re<ee.length;Re++){const tt=ee[Re].image[te].image;H?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,0,0,tt.width,tt.height,me,ge,tt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,ke,tt.width,tt.height,0,me,ge,tt.data)}}else{H?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,me,ge,ue[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ke,me,ge,ue[te]);for(let Re=0;Re<ee.length;Re++){const ze=ee[Re];H?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,0,0,me,ge,ze.image[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,ke,me,ge,ze.image[te])}}}p(R)&&v(s.TEXTURE_CUBE_MAP),J.__version=se.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function he(L,R,G,Z,se,J){const Ee=n.convert(G.format,G.colorSpace),re=n.convert(G.type),_e=b(G.internalFormat,Ee,re,G.colorSpace),Me=i.get(R),ae=i.get(G);if(ae.__renderTarget=R,!Me.__hasExternalTextures){const ue=Math.max(1,R.width>>J),Ce=Math.max(1,R.height>>J);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,J,_e,ue,Ce,R.depth,0,Ee,re,null):t.texImage2D(se,J,_e,ue,Ce,0,Ee,re,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),Y(R)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,se,ae.__webglTexture,0,ce(R)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,se,ae.__webglTexture,J),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ae(L,R,G){if(s.bindRenderbuffer(s.RENDERBUFFER,L),R.depthBuffer){const Z=R.depthTexture,se=Z&&Z.isDepthTexture?Z.type:null,J=T(R.stencilBuffer,se),Ee=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=ce(R);Y(R)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,re,J,R.width,R.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,re,J,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,J,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ee,s.RENDERBUFFER,L)}else{const Z=R.textures;for(let se=0;se<Z.length;se++){const J=Z[se],Ee=n.convert(J.format,J.colorSpace),re=n.convert(J.type),_e=b(J.internalFormat,Ee,re,J.colorSpace),Me=ce(R);G&&Y(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Me,_e,R.width,R.height):Y(R)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me,_e,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,_e,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function be(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(R.depthTexture);Z.__renderTarget=R,(!Z.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),I(R.depthTexture,0);const se=Z.__webglTexture,J=ce(R);if(R.depthTexture.format===ur)Y(R)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0);else if(R.depthTexture.format===hr)Y(R)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Fe(L){const R=i.get(L),G=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){const Z=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Z){const se=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Z.removeEventListener("dispose",se)};Z.addEventListener("dispose",se),R.__depthDisposeCallback=se}R.__boundDepthTexture=Z}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const Z=L.texture.mipmaps;Z&&Z.length>0?be(R.__webglFramebuffer[0],L):be(R.__webglFramebuffer,L)}else if(G){R.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[Z]),R.__webglDepthbuffer[Z]===void 0)R.__webglDepthbuffer[Z]=s.createRenderbuffer(),Ae(R.__webglDepthbuffer[Z],L,!1);else{const se=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=R.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,J)}}else{const Z=L.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),Ae(R.__webglDepthbuffer,L,!1);else{const se=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,J)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function qe(L,R,G){const Z=i.get(L);R!==void 0&&he(Z.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Fe(L)}function z(L){const R=L.texture,G=i.get(L),Z=i.get(R);L.addEventListener("dispose",S);const se=L.textures,J=L.isWebGLCubeRenderTarget===!0,Ee=se.length>1;if(Ee||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=R.version,a.memory.textures++),J){G.__webglFramebuffer=[];for(let re=0;re<6;re++)if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer[re]=[];for(let _e=0;_e<R.mipmaps.length;_e++)G.__webglFramebuffer[re][_e]=s.createFramebuffer()}else G.__webglFramebuffer[re]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer=[];for(let re=0;re<R.mipmaps.length;re++)G.__webglFramebuffer[re]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Ee)for(let re=0,_e=se.length;re<_e;re++){const Me=i.get(se[re]);Me.__webglTexture===void 0&&(Me.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&Y(L)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let re=0;re<se.length;re++){const _e=se[re];G.__webglColorRenderbuffer[re]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[re]);const Me=n.convert(_e.format,_e.colorSpace),ae=n.convert(_e.type),ue=b(_e.internalFormat,Me,ae,_e.colorSpace,L.isXRRenderTarget===!0),Ce=ce(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce,ue,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.RENDERBUFFER,G.__webglColorRenderbuffer[re])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Ae(G.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),ne(s.TEXTURE_CUBE_MAP,R);for(let re=0;re<6;re++)if(R.mipmaps&&R.mipmaps.length>0)for(let _e=0;_e<R.mipmaps.length;_e++)he(G.__webglFramebuffer[re][_e],L,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+re,_e);else he(G.__webglFramebuffer[re],L,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);p(R)&&v(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let re=0,_e=se.length;re<_e;re++){const Me=se[re],ae=i.get(Me);let ue=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ue=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,ae.__webglTexture),ne(ue,Me),he(G.__webglFramebuffer,L,Me,s.COLOR_ATTACHMENT0+re,ue,0),p(Me)&&v(ue)}t.unbindTexture()}else{let re=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(re=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(re,Z.__webglTexture),ne(re,R),R.mipmaps&&R.mipmaps.length>0)for(let _e=0;_e<R.mipmaps.length;_e++)he(G.__webglFramebuffer[_e],L,R,s.COLOR_ATTACHMENT0,re,_e);else he(G.__webglFramebuffer,L,R,s.COLOR_ATTACHMENT0,re,0);p(R)&&v(re),t.unbindTexture()}L.depthBuffer&&Fe(L)}function je(L){const R=L.textures;for(let G=0,Z=R.length;G<Z;G++){const se=R[G];if(p(se)){const J=A(L),Ee=i.get(se).__webglTexture;t.bindTexture(J,Ee),v(J),t.unbindTexture()}}}const Be=[],Ie=[];function $(L){if(L.samples>0){if(Y(L)===!1){const R=L.textures,G=L.width,Z=L.height;let se=s.COLOR_BUFFER_BIT;const J=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ee=i.get(L),re=R.length>1;if(re)for(let Me=0;Me<R.length;Me++)t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);const _e=L.texture.mipmaps;_e&&_e.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Me=0;Me<R.length;Me++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),re){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[Me]);const ae=i.get(R[Me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ae,0)}s.blitFramebuffer(0,0,G,Z,0,0,G,Z,se,s.NEAREST),f===!0&&(Be.length=0,Ie.length=0,Be.push(s.COLOR_ATTACHMENT0+Me),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Be.push(J),Ie.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ie)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),re)for(let Me=0;Me<R.length;Me++){t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[Me]);const ae=i.get(R[Me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,ae,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&f){const R=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function ce(L){return Math.min(r.maxSamples,L.samples)}function Y(L){const R=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function oe(L){const R=a.render.frame;c.get(L)!==R&&(c.set(L,R),L.update())}function Se(L,R){const G=L.colorSpace,Z=L.format,se=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==zi&&G!==wn&&(Je.getTransfer(G)===it?(Z!==Xt||se!==vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),R}function ve(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=D,this.resetTextureUnits=C,this.setTexture2D=I,this.setTexture2DArray=O,this.setTexture3D=U,this.setTextureCube=F,this.rebindTextures=qe,this.setupRenderTarget=z,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Y}function $m(s,e){function t(i,r=wn){let n;const a=Je.getTransfer(r);if(i===vn)return s.UNSIGNED_BYTE;if(i===oo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===lo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Zl)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Jl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===$l)return s.BYTE;if(i===Kl)return s.SHORT;if(i===cr)return s.UNSIGNED_SHORT;if(i===ao)return s.INT;if(i===ai)return s.UNSIGNED_INT;if(i===mn)return s.FLOAT;if(i===vr)return s.HALF_FLOAT;if(i===jl)return s.ALPHA;if(i===Ql)return s.RGB;if(i===Xt)return s.RGBA;if(i===ur)return s.DEPTH_COMPONENT;if(i===hr)return s.DEPTH_STENCIL;if(i===ec)return s.RED;if(i===co)return s.RED_INTEGER;if(i===tc)return s.RG;if(i===fo)return s.RG_INTEGER;if(i===uo)return s.RGBA_INTEGER;if(i===jr||i===Qr||i===es||i===ts)if(a===it)if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===jr)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===es)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ts)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=e.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===jr)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qr)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===es)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ts)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ya||i===Ea||i===Ta||i===Aa)if(n=e.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===ya)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ea)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ta)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Aa)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ba||i===wa||i===Ra)if(n=e.get("WEBGL_compressed_texture_etc"),n!==null){if(i===ba||i===wa)return a===it?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===Ra)return a===it?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ca||i===Pa||i===Da||i===La||i===Ia||i===Ua||i===Fa||i===Na||i===Oa||i===Ba||i===za||i===Ha||i===ka||i===Va)if(n=e.get("WEBGL_compressed_texture_astc"),n!==null){if(i===Ca)return a===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pa)return a===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Da)return a===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===La)return a===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ia)return a===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ua)return a===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fa)return a===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Na)return a===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oa)return a===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ba)return a===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===za)return a===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ha)return a===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ka)return a===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Va)return a===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ga||i===Wa||i===Xa)if(n=e.get("EXT_texture_compression_bptc"),n!==null){if(i===Ga)return a===it?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wa)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xa)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ya||i===qa||i===$a||i===Ka)if(n=e.get("EXT_texture_compression_rgtc"),n!==null){if(i===Ya)return n.COMPRESSED_RED_RGTC1_EXT;if(i===qa)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$a)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ka)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fr?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}const Km=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zm=`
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

}`;class Jm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new vc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Nn({vertexShader:Km,fragmentShader:Zm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new Wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jm extends Vi{constructor(e,t){super();const i=this;let r=null,n=1,a=null,l="local-floor",f=1,u=null,c=null,d=null,h=null,o=null,m=null;const g=typeof XRWebGLBinding<"u",p=new Jm,v={},A=t.getContextAttributes();let b=null,T=null;const _=[],y=[],S=new Ye;let E=null;const x=new Gt;x.viewport=new ut;const M=new Gt;M.viewport=new ut;const w=[x,M],C=new _u;let D=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ie=_[q];return ie===void 0&&(ie=new Xs,_[q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(q){let ie=_[q];return ie===void 0&&(ie=new Xs,_[q]=ie),ie.getGripSpace()},this.getHand=function(q){let ie=_[q];return ie===void 0&&(ie=new Xs,_[q]=ie),ie.getHandSpace()};function I(q){const ie=y.indexOf(q.inputSource);if(ie===-1)return;const he=_[ie];he!==void 0&&(he.update(q.inputSource,q.frame,u||a),he.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",U);for(let q=0;q<_.length;q++){const ie=y[q];ie!==null&&(y[q]=null,_[q].disconnect(ie))}D=null,B=null,p.reset();for(const q in v)delete v[q];e.setRenderTarget(b),o=null,h=null,d=null,r=null,T=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){n=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){l=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(q){u=q},this.getBaseLayer=function(){return h!==null?h:o},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",O),r.addEventListener("inputsourceschange",U),A.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(S),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,Ae=null,be=null;A.depth&&(be=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=A.stencil?hr:ur,Ae=A.stencil?fr:ai);const Fe={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:n};d=this.getBinding(),h=d.createProjectionLayer(Fe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),T=new oi(h.textureWidth,h.textureHeight,{format:Xt,type:vn,depthTexture:new gc(h.textureWidth,h.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const he={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:n};o=new XRWebGLLayer(r,t,he),r.updateRenderState({baseLayer:o}),e.setPixelRatio(1),e.setSize(o.framebufferWidth,o.framebufferHeight,!1),T=new oi(o.framebufferWidth,o.framebufferHeight,{format:Xt,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:o.ignoreDepthValues===!1,resolveStencilBuffer:o.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(f),u=null,a=await r.requestReferenceSpace(l),Pe.setContext(r),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function U(q){for(let ie=0;ie<q.removed.length;ie++){const he=q.removed[ie],Ae=y.indexOf(he);Ae>=0&&(y[Ae]=null,_[Ae].disconnect(he))}for(let ie=0;ie<q.added.length;ie++){const he=q.added[ie];let Ae=y.indexOf(he);if(Ae===-1){for(let Fe=0;Fe<_.length;Fe++)if(Fe>=y.length){y.push(he),Ae=Fe;break}else if(y[Fe]===null){y[Fe]=he,Ae=Fe;break}if(Ae===-1)break}const be=_[Ae];be&&be.connect(he)}}const F=new K,N=new K;function V(q,ie,he){F.setFromMatrixPosition(ie.matrixWorld),N.setFromMatrixPosition(he.matrixWorld);const Ae=F.distanceTo(N),be=ie.projectionMatrix.elements,Fe=he.projectionMatrix.elements,qe=be[14]/(be[10]-1),z=be[14]/(be[10]+1),je=(be[9]+1)/be[5],Be=(be[9]-1)/be[5],Ie=(be[8]-1)/be[0],$=(Fe[8]+1)/Fe[0],ce=qe*Ie,Y=qe*$,oe=Ae/(-Ie+$),Se=oe*-Ie;if(ie.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Se),q.translateZ(oe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),be[10]===-1)q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const ve=qe+oe,L=z+oe,R=ce-Se,G=Y+(Ae-Se),Z=je*z/L*ve,se=Be*z/L*ve;q.projectionMatrix.makePerspective(R,G,Z,se,ve,L),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function k(q,ie){ie===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ie.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ie=q.near,he=q.far;p.texture!==null&&(p.depthNear>0&&(ie=p.depthNear),p.depthFar>0&&(he=p.depthFar)),C.near=M.near=x.near=ie,C.far=M.far=x.far=he,(D!==C.near||B!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,B=C.far),C.layers.mask=q.layers.mask|6,x.layers.mask=C.layers.mask&3,M.layers.mask=C.layers.mask&5;const Ae=q.parent,be=C.cameras;k(C,Ae);for(let Fe=0;Fe<be.length;Fe++)k(be[Fe],Ae);be.length===2?V(C,x,M):C.projectionMatrix.copy(x.projectionMatrix),ne(q,C,Ae)};function ne(q,ie,he){he===null?q.matrix.copy(ie.matrixWorld):(q.matrix.copy(he.matrixWorld),q.matrix.invert(),q.matrix.multiply(ie.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ja*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&o===null))return f},this.setFoveation=function(q){f=q,h!==null&&(h.fixedFoveation=q),o!==null&&o.fixedFoveation!==void 0&&(o.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(q){return v[q]};let fe=null;function le(q,ie){if(c=ie.getViewerPose(u||a),m=ie,c!==null){const he=c.views;o!==null&&(e.setRenderTargetFramebuffer(T,o.framebuffer),e.setRenderTarget(T));let Ae=!1;he.length!==C.cameras.length&&(C.cameras.length=0,Ae=!0);for(let z=0;z<he.length;z++){const je=he[z];let Be=null;if(o!==null)Be=o.getViewport(je);else{const $=d.getViewSubImage(h,je);Be=$.viewport,z===0&&(e.setRenderTargetTextures(T,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(T))}let Ie=w[z];Ie===void 0&&(Ie=new Gt,Ie.layers.enable(z),Ie.viewport=new ut,w[z]=Ie),Ie.matrix.fromArray(je.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(je.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Be.x,Be.y,Be.width,Be.height),z===0&&(C.matrix.copy(Ie.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ae===!0&&C.cameras.push(Ie)}const be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){d=i.getBinding();const z=d.getDepthInformation(he[0]);z&&z.isValid&&z.texture&&p.init(z,r.renderState)}if(be&&be.includes("camera-access")&&g){e.state.unbindTexture(),d=i.getBinding();for(let z=0;z<he.length;z++){const je=he[z].camera;if(je){let Be=v[je];Be||(Be=new vc,v[je]=Be);const Ie=d.getCameraImage(je);Be.sourceTexture=Ie}}}}for(let he=0;he<_.length;he++){const Ae=y[he],be=_[he];Ae!==null&&be!==void 0&&be.update(Ae,ie,u||a)}fe&&fe(q,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),m=null}const Pe=new _c;Pe.setAnimationLoop(le),this.setAnimationLoop=function(q){fe=q},this.dispose=function(){}}}const Wn=new xn,Qm=new dt;function e0(s,e){function t(p,v){p.matrixAutoUpdate===!0&&p.updateMatrix(),v.value.copy(p.matrix)}function i(p,v){v.color.getRGB(p.fogColor.value,cc(s)),v.isFog?(p.fogNear.value=v.near,p.fogFar.value=v.far):v.isFogExp2&&(p.fogDensity.value=v.density)}function r(p,v,A,b,T){v.isMeshBasicMaterial||v.isMeshLambertMaterial?n(p,v):v.isMeshToonMaterial?(n(p,v),d(p,v)):v.isMeshPhongMaterial?(n(p,v),c(p,v)):v.isMeshStandardMaterial?(n(p,v),h(p,v),v.isMeshPhysicalMaterial&&o(p,v,T)):v.isMeshMatcapMaterial?(n(p,v),m(p,v)):v.isMeshDepthMaterial?n(p,v):v.isMeshDistanceMaterial?(n(p,v),g(p,v)):v.isMeshNormalMaterial?n(p,v):v.isLineBasicMaterial?(a(p,v),v.isLineDashedMaterial&&l(p,v)):v.isPointsMaterial?f(p,v,A,b):v.isSpriteMaterial?u(p,v):v.isShadowMaterial?(p.color.value.copy(v.color),p.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function n(p,v){p.opacity.value=v.opacity,v.color&&p.diffuse.value.copy(v.color),v.emissive&&p.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(p.map.value=v.map,t(v.map,p.mapTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,t(v.alphaMap,p.alphaMapTransform)),v.bumpMap&&(p.bumpMap.value=v.bumpMap,t(v.bumpMap,p.bumpMapTransform),p.bumpScale.value=v.bumpScale,v.side===At&&(p.bumpScale.value*=-1)),v.normalMap&&(p.normalMap.value=v.normalMap,t(v.normalMap,p.normalMapTransform),p.normalScale.value.copy(v.normalScale),v.side===At&&p.normalScale.value.negate()),v.displacementMap&&(p.displacementMap.value=v.displacementMap,t(v.displacementMap,p.displacementMapTransform),p.displacementScale.value=v.displacementScale,p.displacementBias.value=v.displacementBias),v.emissiveMap&&(p.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,p.emissiveMapTransform)),v.specularMap&&(p.specularMap.value=v.specularMap,t(v.specularMap,p.specularMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest);const A=e.get(v),b=A.envMap,T=A.envMapRotation;b&&(p.envMap.value=b,Wn.copy(T),Wn.x*=-1,Wn.y*=-1,Wn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Wn.y*=-1,Wn.z*=-1),p.envMapRotation.value.setFromMatrix4(Qm.makeRotationFromEuler(Wn)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=v.reflectivity,p.ior.value=v.ior,p.refractionRatio.value=v.refractionRatio),v.lightMap&&(p.lightMap.value=v.lightMap,p.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,p.lightMapTransform)),v.aoMap&&(p.aoMap.value=v.aoMap,p.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,p.aoMapTransform))}function a(p,v){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,v.map&&(p.map.value=v.map,t(v.map,p.mapTransform))}function l(p,v){p.dashSize.value=v.dashSize,p.totalSize.value=v.dashSize+v.gapSize,p.scale.value=v.scale}function f(p,v,A,b){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,p.size.value=v.size*A,p.scale.value=b*.5,v.map&&(p.map.value=v.map,t(v.map,p.uvTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,t(v.alphaMap,p.alphaMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest)}function u(p,v){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,p.rotation.value=v.rotation,v.map&&(p.map.value=v.map,t(v.map,p.mapTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,t(v.alphaMap,p.alphaMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest)}function c(p,v){p.specular.value.copy(v.specular),p.shininess.value=Math.max(v.shininess,1e-4)}function d(p,v){v.gradientMap&&(p.gradientMap.value=v.gradientMap)}function h(p,v){p.metalness.value=v.metalness,v.metalnessMap&&(p.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,p.metalnessMapTransform)),p.roughness.value=v.roughness,v.roughnessMap&&(p.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,p.roughnessMapTransform)),v.envMap&&(p.envMapIntensity.value=v.envMapIntensity)}function o(p,v,A){p.ior.value=v.ior,v.sheen>0&&(p.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),p.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(p.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,p.sheenColorMapTransform)),v.sheenRoughnessMap&&(p.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,p.sheenRoughnessMapTransform))),v.clearcoat>0&&(p.clearcoat.value=v.clearcoat,p.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(p.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,p.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(p.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===At&&p.clearcoatNormalScale.value.negate())),v.dispersion>0&&(p.dispersion.value=v.dispersion),v.iridescence>0&&(p.iridescence.value=v.iridescence,p.iridescenceIOR.value=v.iridescenceIOR,p.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(p.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,p.iridescenceMapTransform)),v.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),v.transmission>0&&(p.transmission.value=v.transmission,p.transmissionSamplerMap.value=A.texture,p.transmissionSamplerSize.value.set(A.width,A.height),v.transmissionMap&&(p.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,p.transmissionMapTransform)),p.thickness.value=v.thickness,v.thicknessMap&&(p.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=v.attenuationDistance,p.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(p.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(p.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=v.specularIntensity,p.specularColor.value.copy(v.specularColor),v.specularColorMap&&(p.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,p.specularColorMapTransform)),v.specularIntensityMap&&(p.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,v){v.matcap&&(p.matcap.value=v.matcap)}function g(p,v){const A=e.get(v).light;p.referencePosition.value.setFromMatrixPosition(A.matrixWorld),p.nearDistance.value=A.shadow.camera.near,p.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function t0(s,e,t,i){let r={},n={},a=[];const l=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function f(A,b){const T=b.program;i.uniformBlockBinding(A,T)}function u(A,b){let T=r[A.id];T===void 0&&(m(A),T=c(A),r[A.id]=T,A.addEventListener("dispose",p));const _=b.program;i.updateUBOMapping(A,_);const y=e.render.frame;n[A.id]!==y&&(h(A),n[A.id]=y)}function c(A){const b=d();A.__bindingPointIndex=b;const T=s.createBuffer(),_=A.__size,y=A.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,_,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,T),T}function d(){for(let A=0;A<l;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(A){const b=r[A.id],T=A.uniforms,_=A.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let y=0,S=T.length;y<S;y++){const E=Array.isArray(T[y])?T[y]:[T[y]];for(let x=0,M=E.length;x<M;x++){const w=E[x];if(o(w,y,x,_)===!0){const C=w.__offset,D=Array.isArray(w.value)?w.value:[w.value];let B=0;for(let I=0;I<D.length;I++){const O=D[I],U=g(O);typeof O=="number"||typeof O=="boolean"?(w.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,C+B,w.__data)):O.isMatrix3?(w.__data[0]=O.elements[0],w.__data[1]=O.elements[1],w.__data[2]=O.elements[2],w.__data[3]=0,w.__data[4]=O.elements[3],w.__data[5]=O.elements[4],w.__data[6]=O.elements[5],w.__data[7]=0,w.__data[8]=O.elements[6],w.__data[9]=O.elements[7],w.__data[10]=O.elements[8],w.__data[11]=0):(O.toArray(w.__data,B),B+=U.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,C,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function o(A,b,T,_){const y=A.value,S=b+"_"+T;if(_[S]===void 0)return typeof y=="number"||typeof y=="boolean"?_[S]=y:_[S]=y.clone(),!0;{const E=_[S];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return _[S]=y,!0}else if(E.equals(y)===!1)return E.copy(y),!0}return!1}function m(A){const b=A.uniforms;let T=0;const _=16;for(let S=0,E=b.length;S<E;S++){const x=Array.isArray(b[S])?b[S]:[b[S]];for(let M=0,w=x.length;M<w;M++){const C=x[M],D=Array.isArray(C.value)?C.value:[C.value];for(let B=0,I=D.length;B<I;B++){const O=D[B],U=g(O),F=T%_,N=F%U.boundary,V=F+N;T+=N,V!==0&&_-V<U.storage&&(T+=_-V),C.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=T,T+=U.storage}}}const y=T%_;return y>0&&(T+=_-y),A.__size=T,A.__cache={},this}function g(A){const b={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(b.boundary=4,b.storage=4):A.isVector2?(b.boundary=8,b.storage=8):A.isVector3||A.isColor?(b.boundary=16,b.storage=12):A.isVector4?(b.boundary=16,b.storage=16):A.isMatrix3?(b.boundary=48,b.storage=48):A.isMatrix4?(b.boundary=64,b.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),b}function p(A){const b=A.target;b.removeEventListener("dispose",p);const T=a.indexOf(b.__bindingPointIndex);a.splice(T,1),s.deleteBuffer(r[b.id]),delete r[b.id],delete n[b.id]}function v(){for(const A in r)s.deleteBuffer(r[A]);a=[],r={},n={}}return{bind:f,update:u,dispose:v}}class n0{constructor(e={}){const{canvas:t=Ff(),context:i=null,depth:r=!0,stencil:n=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let o;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");o=i.getContextAttributes().alpha}else o=a;const m=new Uint32Array(4),g=new Int32Array(4);let p=null,v=null;const A=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let _=!1;this._outputColorSpace=Tt;let y=0,S=0,E=null,x=-1,M=null;const w=new ut,C=new ut;let D=null;const B=new et(0);let I=0,O=t.width,U=t.height,F=1,N=null,V=null;const k=new ut(0,0,O,U),ne=new ut(0,0,O,U);let fe=!1;const le=new pc;let Pe=!1,q=!1;const ie=new dt,he=new K,Ae=new ut,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Fe=!1;function qe(){return E===null?F:1}let z=i;function je(P,W){return t.getContext(P,W)}try{const P={alpha:!0,depth:r,stencil:n,antialias:l,premultipliedAlpha:f,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${so}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",ee,!1),z===null){const W="webgl2";if(z=je(W,P),z===null)throw je(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Be,Ie,$,ce,Y,oe,Se,ve,L,R,G,Z,se,J,Ee,re,_e,Me,ae,ue,Ce,me,ge,ke;function H(){Be=new hp(z),Be.init(),me=new $m(z,Be),Ie=new sp(z,Be,e,me),$=new Ym(z,Be),Ie.reversedDepthBuffer&&h&&$.buffers.depth.setReversed(!0),ce=new mp(z),Y=new Im,oe=new qm(z,Be,$,Y,Ie,me,ce),Se=new op(T),ve=new up(T),L=new Su(z),ge=new ip(z,L),R=new dp(z,L,ce,ge),G=new vp(z,R,L,ce),ae=new gp(z,Ie,oe),re=new ap(Y),Z=new Lm(T,Se,ve,Be,Ie,ge,re),se=new e0(T,Y),J=new Fm,Ee=new km(Be),Me=new np(T,Se,ve,$,G,o,f),_e=new Wm(T,G,Ie),ke=new t0(z,ce,Ie,$),ue=new rp(z,Be,ce),Ce=new pp(z,Be,ce),ce.programs=Z.programs,T.capabilities=Ie,T.extensions=Be,T.properties=Y,T.renderLists=J,T.shadowMap=_e,T.state=$,T.info=ce}H();const de=new jm(T,z);this.xr=de,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const P=Be.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Be.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(P){P!==void 0&&(F=P,this.setSize(O,U,!1))},this.getSize=function(P){return P.set(O,U)},this.setSize=function(P,W,j=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=P,U=W,t.width=Math.floor(P*F),t.height=Math.floor(W*F),j===!0&&(t.style.width=P+"px",t.style.height=W+"px"),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(O*F,U*F).floor()},this.setDrawingBufferSize=function(P,W,j){O=P,U=W,F=j,t.width=Math.floor(P*j),t.height=Math.floor(W*j),this.setViewport(0,0,P,W)},this.getCurrentViewport=function(P){return P.copy(w)},this.getViewport=function(P){return P.copy(k)},this.setViewport=function(P,W,j,Q){P.isVector4?k.set(P.x,P.y,P.z,P.w):k.set(P,W,j,Q),$.viewport(w.copy(k).multiplyScalar(F).round())},this.getScissor=function(P){return P.copy(ne)},this.setScissor=function(P,W,j,Q){P.isVector4?ne.set(P.x,P.y,P.z,P.w):ne.set(P,W,j,Q),$.scissor(C.copy(ne).multiplyScalar(F).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(P){$.setScissorTest(fe=P)},this.setOpaqueSort=function(P){N=P},this.setTransparentSort=function(P){V=P},this.getClearColor=function(P){return P.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(P=!0,W=!0,j=!0){let Q=0;if(P){let X=!1;if(E!==null){const pe=E.texture.format;X=pe===uo||pe===fo||pe===co}if(X){const pe=E.texture.type,we=pe===vn||pe===ai||pe===cr||pe===fr||pe===oo||pe===lo,Le=Me.getClearColor(),De=Me.getClearAlpha(),Oe=Le.r,He=Le.g,Ue=Le.b;we?(m[0]=Oe,m[1]=He,m[2]=Ue,m[3]=De,z.clearBufferuiv(z.COLOR,0,m)):(g[0]=Oe,g[1]=He,g[2]=Ue,g[3]=De,z.clearBufferiv(z.COLOR,0,g))}else Q|=z.COLOR_BUFFER_BIT}W&&(Q|=z.DEPTH_BUFFER_BIT),j&&(Q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),Me.dispose(),J.dispose(),Ee.dispose(),Y.dispose(),Se.dispose(),ve.dispose(),G.dispose(),ge.dispose(),ke.dispose(),Z.dispose(),de.dispose(),de.removeEventListener("sessionstart",$t),de.removeEventListener("sessionend",Eo),On.stop()};function xe(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;const P=ce.autoReset,W=_e.enabled,j=_e.autoUpdate,Q=_e.needsUpdate,X=_e.type;H(),ce.autoReset=P,_e.enabled=W,_e.autoUpdate=j,_e.needsUpdate=Q,_e.type=X}function ee(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function te(P){const W=P.target;W.removeEventListener("dispose",te),Re(W)}function Re(P){ze(P),Y.remove(P)}function ze(P){const W=Y.get(P).programs;W!==void 0&&(W.forEach(function(j){Z.releaseProgram(j)}),P.isShaderMaterial&&Z.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,j,Q,X,pe){W===null&&(W=be);const we=X.isMesh&&X.matrixWorld.determinant()<0,Le=zc(P,W,j,Q,X);$.setMaterial(Q,we);let De=j.index,Oe=1;if(Q.wireframe===!0){if(De=R.getWireframeAttribute(j),De===void 0)return;Oe=2}const He=j.drawRange,Ue=j.attributes.position;let Xe=He.start*Oe,nt=(He.start+He.count)*Oe;pe!==null&&(Xe=Math.max(Xe,pe.start*Oe),nt=Math.min(nt,(pe.start+pe.count)*Oe)),De!==null?(Xe=Math.max(Xe,0),nt=Math.min(nt,De.count)):Ue!=null&&(Xe=Math.max(Xe,0),nt=Math.min(nt,Ue.count));const ft=nt-Xe;if(ft<0||ft===1/0)return;ge.setup(X,Q,Le,j,De);let at,st=ue;if(De!==null&&(at=L.get(De),st=Ce,st.setIndex(at)),X.isMesh)Q.wireframe===!0?($.setLineWidth(Q.wireframeLinewidth*qe()),st.setMode(z.LINES)):st.setMode(z.TRIANGLES);else if(X.isLine){let Ne=Q.linewidth;Ne===void 0&&(Ne=1),$.setLineWidth(Ne*qe()),X.isLineSegments?st.setMode(z.LINES):X.isLineLoop?st.setMode(z.LINE_LOOP):st.setMode(z.LINE_STRIP)}else X.isPoints?st.setMode(z.POINTS):X.isSprite&&st.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))st.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Ne=X._multiDrawStarts,ot=X._multiDrawCounts,Ze=X._multiDrawCount,wt=De?L.get(De).bytesPerElement:1,li=Y.get(Q).currentProgram.getUniforms();for(let Rt=0;Rt<Ze;Rt++)li.setValue(z,"_gl_DrawID",Rt),st.render(Ne[Rt]/wt,ot[Rt])}else if(X.isInstancedMesh)st.renderInstances(Xe,ft,X.count);else if(j.isInstancedBufferGeometry){const Ne=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,ot=Math.min(j.instanceCount,Ne);st.renderInstances(Xe,ft,ot)}else st.render(Xe,ft)};function tt(P,W,j){P.transparent===!0&&P.side===Wt&&P.forceSinglePass===!1?(P.side=At,P.needsUpdate=!0,Er(P,W,j),P.side=Fn,P.needsUpdate=!0,Er(P,W,j),P.side=Wt):Er(P,W,j)}this.compile=function(P,W,j=null){j===null&&(j=P),v=Ee.get(j),v.init(W),b.push(v),j.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),P!==j&&P.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),v.setupLights();const Q=new Set;return P.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const pe=X.material;if(pe)if(Array.isArray(pe))for(let we=0;we<pe.length;we++){const Le=pe[we];tt(Le,j,X),Q.add(Le)}else tt(pe,j,X),Q.add(pe)}),v=b.pop(),Q},this.compileAsync=function(P,W,j=null){const Q=this.compile(P,W,j);return new Promise(X=>{function pe(){if(Q.forEach(function(we){Y.get(we).currentProgram.isReady()&&Q.delete(we)}),Q.size===0){X(P);return}setTimeout(pe,10)}Be.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Qe=null;function nn(P){Qe&&Qe(P)}function $t(){On.stop()}function Eo(){On.start()}const On=new _c;On.setAnimationLoop(nn),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(P){Qe=P,de.setAnimationLoop(P),P===null?On.stop():On.start()},de.addEventListener("sessionstart",$t),de.addEventListener("sessionend",Eo),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(W),W=de.getCamera()),P.isScene===!0&&P.onBeforeRender(T,P,W,E),v=Ee.get(P,b.length),v.init(W),b.push(v),ie.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),le.setFromProjectionMatrix(ie,en,W.reversedDepth),q=this.localClippingEnabled,Pe=re.init(this.clippingPlanes,q),p=J.get(P,A.length),p.init(),A.push(p),de.enabled===!0&&de.isPresenting===!0){const pe=T.xr.getDepthSensingMesh();pe!==null&&Ms(pe,W,-1/0,T.sortObjects)}Ms(P,W,0,T.sortObjects),p.finish(),T.sortObjects===!0&&p.sort(N,V),Fe=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Fe&&Me.addToRenderList(p,P),this.info.render.frame++,Pe===!0&&re.beginShadows();const j=v.state.shadowsArray;_e.render(j,P,W),Pe===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=p.opaque,X=p.transmissive;if(v.setupLights(),W.isArrayCamera){const pe=W.cameras;if(X.length>0)for(let we=0,Le=pe.length;we<Le;we++){const De=pe[we];Ao(Q,X,P,De)}Fe&&Me.render(P);for(let we=0,Le=pe.length;we<Le;we++){const De=pe[we];To(p,P,De,De.viewport)}}else X.length>0&&Ao(Q,X,P,W),Fe&&Me.render(P),To(p,P,W);E!==null&&S===0&&(oe.updateMultisampleRenderTarget(E),oe.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(T,P,W),ge.resetDefaultState(),x=-1,M=null,b.pop(),b.length>0?(v=b[b.length-1],Pe===!0&&re.setGlobalState(T.clippingPlanes,v.state.camera)):v=null,A.pop(),A.length>0?p=A[A.length-1]:p=null};function Ms(P,W,j,Q){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)j=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)v.pushLight(P),P.castShadow&&v.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||le.intersectsSprite(P)){Q&&Ae.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ie);const we=G.update(P),Le=P.material;Le.visible&&p.push(P,we,Le,j,Ae.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||le.intersectsObject(P))){const we=G.update(P),Le=P.material;if(Q&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ae.copy(P.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ae.copy(we.boundingSphere.center)),Ae.applyMatrix4(P.matrixWorld).applyMatrix4(ie)),Array.isArray(Le)){const De=we.groups;for(let Oe=0,He=De.length;Oe<He;Oe++){const Ue=De[Oe],Xe=Le[Ue.materialIndex];Xe&&Xe.visible&&p.push(P,we,Xe,j,Ae.z,Ue)}}else Le.visible&&p.push(P,we,Le,j,Ae.z,null)}}const pe=P.children;for(let we=0,Le=pe.length;we<Le;we++)Ms(pe[we],W,j,Q)}function To(P,W,j,Q){const X=P.opaque,pe=P.transmissive,we=P.transparent;v.setupLightsView(j),Pe===!0&&re.setGlobalState(T.clippingPlanes,j),Q&&$.viewport(w.copy(Q)),X.length>0&&yr(X,W,j),pe.length>0&&yr(pe,W,j),we.length>0&&yr(we,W,j),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Ao(P,W,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[Q.id]===void 0&&(v.state.transmissionRenderTarget[Q.id]=new oi(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?vr:vn,minFilter:ei,samples:4,stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));const pe=v.state.transmissionRenderTarget[Q.id],we=Q.viewport||w;pe.setSize(we.z*T.transmissionResolutionScale,we.w*T.transmissionResolutionScale);const Le=T.getRenderTarget(),De=T.getActiveCubeFace(),Oe=T.getActiveMipmapLevel();T.setRenderTarget(pe),T.getClearColor(B),I=T.getClearAlpha(),I<1&&T.setClearColor(16777215,.5),T.clear(),Fe&&Me.render(j);const He=T.toneMapping;T.toneMapping=In;const Ue=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),v.setupLightsView(Q),Pe===!0&&re.setGlobalState(T.clippingPlanes,Q),yr(P,j,Q),oe.updateMultisampleRenderTarget(pe),oe.updateRenderTargetMipmap(pe),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let nt=0,ft=W.length;nt<ft;nt++){const at=W[nt],st=at.object,Ne=at.geometry,ot=at.material,Ze=at.group;if(ot.side===Wt&&st.layers.test(Q.layers)){const wt=ot.side;ot.side=At,ot.needsUpdate=!0,bo(st,j,Q,Ne,ot,Ze),ot.side=wt,ot.needsUpdate=!0,Xe=!0}}Xe===!0&&(oe.updateMultisampleRenderTarget(pe),oe.updateRenderTargetMipmap(pe))}T.setRenderTarget(Le,De,Oe),T.setClearColor(B,I),Ue!==void 0&&(Q.viewport=Ue),T.toneMapping=He}function yr(P,W,j){const Q=W.isScene===!0?W.overrideMaterial:null;for(let X=0,pe=P.length;X<pe;X++){const we=P[X],Le=we.object,De=we.geometry,Oe=we.group;let He=we.material;He.allowOverride===!0&&Q!==null&&(He=Q),Le.layers.test(j.layers)&&bo(Le,W,j,De,He,Oe)}}function bo(P,W,j,Q,X,pe){P.onBeforeRender(T,W,j,Q,X,pe),P.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),X.onBeforeRender(T,W,j,Q,P,pe),X.transparent===!0&&X.side===Wt&&X.forceSinglePass===!1?(X.side=At,X.needsUpdate=!0,T.renderBufferDirect(j,W,Q,X,P,pe),X.side=Fn,X.needsUpdate=!0,T.renderBufferDirect(j,W,Q,X,P,pe),X.side=Wt):T.renderBufferDirect(j,W,Q,X,P,pe),P.onAfterRender(T,W,j,Q,X,pe)}function Er(P,W,j){W.isScene!==!0&&(W=be);const Q=Y.get(P),X=v.state.lights,pe=v.state.shadowsArray,we=X.state.version,Le=Z.getParameters(P,X.state,pe,W,j),De=Z.getProgramCacheKey(Le);let Oe=Q.programs;Q.environment=P.isMeshStandardMaterial?W.environment:null,Q.fog=W.fog,Q.envMap=(P.isMeshStandardMaterial?ve:Se).get(P.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,Oe===void 0&&(P.addEventListener("dispose",te),Oe=new Map,Q.programs=Oe);let He=Oe.get(De);if(He!==void 0){if(Q.currentProgram===He&&Q.lightsStateVersion===we)return Ro(P,Le),He}else Le.uniforms=Z.getUniforms(P),P.onBeforeCompile(Le,T),He=Z.acquireProgram(Le,De),Oe.set(De,He),Q.uniforms=Le.uniforms;const Ue=Q.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ue.clippingPlanes=re.uniform),Ro(P,Le),Q.needsLights=kc(P),Q.lightsStateVersion=we,Q.needsLights&&(Ue.ambientLightColor.value=X.state.ambient,Ue.lightProbe.value=X.state.probe,Ue.directionalLights.value=X.state.directional,Ue.directionalLightShadows.value=X.state.directionalShadow,Ue.spotLights.value=X.state.spot,Ue.spotLightShadows.value=X.state.spotShadow,Ue.rectAreaLights.value=X.state.rectArea,Ue.ltc_1.value=X.state.rectAreaLTC1,Ue.ltc_2.value=X.state.rectAreaLTC2,Ue.pointLights.value=X.state.point,Ue.pointLightShadows.value=X.state.pointShadow,Ue.hemisphereLights.value=X.state.hemi,Ue.directionalShadowMap.value=X.state.directionalShadowMap,Ue.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ue.spotShadowMap.value=X.state.spotShadowMap,Ue.spotLightMatrix.value=X.state.spotLightMatrix,Ue.spotLightMap.value=X.state.spotLightMap,Ue.pointShadowMap.value=X.state.pointShadowMap,Ue.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=He,Q.uniformsList=null,He}function wo(P){if(P.uniformsList===null){const W=P.currentProgram.getUniforms();P.uniformsList=ns.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function Ro(P,W){const j=Y.get(P);j.outputColorSpace=W.outputColorSpace,j.batching=W.batching,j.batchingColor=W.batchingColor,j.instancing=W.instancing,j.instancingColor=W.instancingColor,j.instancingMorph=W.instancingMorph,j.skinning=W.skinning,j.morphTargets=W.morphTargets,j.morphNormals=W.morphNormals,j.morphColors=W.morphColors,j.morphTargetsCount=W.morphTargetsCount,j.numClippingPlanes=W.numClippingPlanes,j.numIntersection=W.numClipIntersection,j.vertexAlphas=W.vertexAlphas,j.vertexTangents=W.vertexTangents,j.toneMapping=W.toneMapping}function zc(P,W,j,Q,X){W.isScene!==!0&&(W=be),oe.resetTextureUnits();const pe=W.fog,we=Q.isMeshStandardMaterial?W.environment:null,Le=E===null?T.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:zi,De=(Q.isMeshStandardMaterial?ve:Se).get(Q.envMap||we),Oe=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,He=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ue=!!j.morphAttributes.position,Xe=!!j.morphAttributes.normal,nt=!!j.morphAttributes.color;let ft=In;Q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ft=T.toneMapping);const at=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,st=at!==void 0?at.length:0,Ne=Y.get(Q),ot=v.state.lights;if(Pe===!0&&(q===!0||P!==M)){const Mt=P===M&&Q.id===x;re.setState(Q,P,Mt)}let Ze=!1;Q.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==ot.state.version||Ne.outputColorSpace!==Le||X.isBatchedMesh&&Ne.batching===!1||!X.isBatchedMesh&&Ne.batching===!0||X.isBatchedMesh&&Ne.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ne.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ne.instancing===!1||!X.isInstancedMesh&&Ne.instancing===!0||X.isSkinnedMesh&&Ne.skinning===!1||!X.isSkinnedMesh&&Ne.skinning===!0||X.isInstancedMesh&&Ne.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ne.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ne.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ne.instancingMorph===!1&&X.morphTexture!==null||Ne.envMap!==De||Q.fog===!0&&Ne.fog!==pe||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==re.numPlanes||Ne.numIntersection!==re.numIntersection)||Ne.vertexAlphas!==Oe||Ne.vertexTangents!==He||Ne.morphTargets!==Ue||Ne.morphNormals!==Xe||Ne.morphColors!==nt||Ne.toneMapping!==ft||Ne.morphTargetsCount!==st)&&(Ze=!0):(Ze=!0,Ne.__version=Q.version);let wt=Ne.currentProgram;Ze===!0&&(wt=Er(Q,W,X));let li=!1,Rt=!1,Yi=!1;const lt=wt.getUniforms(),Dt=Ne.uniforms;if($.useProgram(wt.program)&&(li=!0,Rt=!0,Yi=!0),Q.id!==x&&(x=Q.id,Rt=!0),li||M!==P){$.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),lt.setValue(z,"projectionMatrix",P.projectionMatrix),lt.setValue(z,"viewMatrix",P.matrixWorldInverse);const Et=lt.map.cameraPosition;Et!==void 0&&Et.setValue(z,he.setFromMatrixPosition(P.matrixWorld)),Ie.logarithmicDepthBuffer&&lt.setValue(z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&lt.setValue(z,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,Rt=!0,Yi=!0)}if(X.isSkinnedMesh){lt.setOptional(z,X,"bindMatrix"),lt.setOptional(z,X,"bindMatrixInverse");const Mt=X.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),lt.setValue(z,"boneTexture",Mt.boneTexture,oe))}X.isBatchedMesh&&(lt.setOptional(z,X,"batchingTexture"),lt.setValue(z,"batchingTexture",X._matricesTexture,oe),lt.setOptional(z,X,"batchingIdTexture"),lt.setValue(z,"batchingIdTexture",X._indirectTexture,oe),lt.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&lt.setValue(z,"batchingColorTexture",X._colorsTexture,oe));const Lt=j.morphAttributes;if((Lt.position!==void 0||Lt.normal!==void 0||Lt.color!==void 0)&&ae.update(X,j,wt),(Rt||Ne.receiveShadow!==X.receiveShadow)&&(Ne.receiveShadow=X.receiveShadow,lt.setValue(z,"receiveShadow",X.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Dt.envMap.value=De,Dt.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&W.environment!==null&&(Dt.envMapIntensity.value=W.environmentIntensity),Rt&&(lt.setValue(z,"toneMappingExposure",T.toneMappingExposure),Ne.needsLights&&Hc(Dt,Yi),pe&&Q.fog===!0&&se.refreshFogUniforms(Dt,pe),se.refreshMaterialUniforms(Dt,Q,F,U,v.state.transmissionRenderTarget[P.id]),ns.upload(z,wo(Ne),Dt,oe)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ns.upload(z,wo(Ne),Dt,oe),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&lt.setValue(z,"center",X.center),lt.setValue(z,"modelViewMatrix",X.modelViewMatrix),lt.setValue(z,"normalMatrix",X.normalMatrix),lt.setValue(z,"modelMatrix",X.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const Mt=Q.uniformsGroups;for(let Et=0,Ss=Mt.length;Et<Ss;Et++){const Bn=Mt[Et];ke.update(Bn,wt),ke.bind(Bn,wt)}}return wt}function Hc(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function kc(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,W,j){const Q=Y.get(P);Q.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Y.get(P.texture).__webglTexture=W,Y.get(P.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:j,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,W){const j=Y.get(P);j.__webglFramebuffer=W,j.__useDefaultFramebuffer=W===void 0};const Vc=z.createFramebuffer();this.setRenderTarget=function(P,W=0,j=0){E=P,y=W,S=j;let Q=!0,X=null,pe=!1,we=!1;if(P){const De=Y.get(P);if(De.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(z.FRAMEBUFFER,null),Q=!1;else if(De.__webglFramebuffer===void 0)oe.setupRenderTarget(P);else if(De.__hasExternalTextures)oe.rebindTextures(P,Y.get(P.texture).__webglTexture,Y.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Ue=P.depthTexture;if(De.__boundDepthTexture!==Ue){if(Ue!==null&&Y.has(Ue)&&(P.width!==Ue.image.width||P.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(P)}}const Oe=P.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(we=!0);const He=Y.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(He[W])?X=He[W][j]:X=He[W],pe=!0):P.samples>0&&oe.useMultisampledRTT(P)===!1?X=Y.get(P).__webglMultisampledFramebuffer:Array.isArray(He)?X=He[j]:X=He,w.copy(P.viewport),C.copy(P.scissor),D=P.scissorTest}else w.copy(k).multiplyScalar(F).floor(),C.copy(ne).multiplyScalar(F).floor(),D=fe;if(j!==0&&(X=Vc),$.bindFramebuffer(z.FRAMEBUFFER,X)&&Q&&$.drawBuffers(P,X),$.viewport(w),$.scissor(C),$.setScissorTest(D),pe){const De=Y.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+W,De.__webglTexture,j)}else if(we){const De=W;for(let Oe=0;Oe<P.textures.length;Oe++){const He=Y.get(P.textures[Oe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Oe,He.__webglTexture,j,De)}}else if(P!==null&&j!==0){const De=Y.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,De.__webglTexture,j)}x=-1},this.readRenderTargetPixels=function(P,W,j,Q,X,pe,we,Le=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Y.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&we!==void 0&&(De=De[we]),De){$.bindFramebuffer(z.FRAMEBUFFER,De);try{const Oe=P.textures[Le],He=Oe.format,Ue=Oe.type;if(!Ie.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-Q&&j>=0&&j<=P.height-X&&(P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Le),z.readPixels(W,j,Q,X,me.convert(He),me.convert(Ue),pe))}finally{const Oe=E!==null?Y.get(E).__webglFramebuffer:null;$.bindFramebuffer(z.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(P,W,j,Q,X,pe,we,Le=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Y.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&we!==void 0&&(De=De[we]),De)if(W>=0&&W<=P.width-Q&&j>=0&&j<=P.height-X){$.bindFramebuffer(z.FRAMEBUFFER,De);const Oe=P.textures[Le],He=Oe.format,Ue=Oe.type;if(!Ie.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Xe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Xe),z.bufferData(z.PIXEL_PACK_BUFFER,pe.byteLength,z.STREAM_READ),P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Le),z.readPixels(W,j,Q,X,me.convert(He),me.convert(Ue),0);const nt=E!==null?Y.get(E).__webglFramebuffer:null;$.bindFramebuffer(z.FRAMEBUFFER,nt);const ft=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Nf(z,ft,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Xe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,pe),z.deleteBuffer(Xe),z.deleteSync(ft),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,W=null,j=0){const Q=Math.pow(2,-j),X=Math.floor(P.image.width*Q),pe=Math.floor(P.image.height*Q),we=W!==null?W.x:0,Le=W!==null?W.y:0;oe.setTexture2D(P,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,we,Le,X,pe),$.unbindTexture()};const Gc=z.createFramebuffer(),Wc=z.createFramebuffer();this.copyTextureToTexture=function(P,W,j=null,Q=null,X=0,pe=null){pe===null&&(X!==0?(pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=X,X=0):pe=0);let we,Le,De,Oe,He,Ue,Xe,nt,ft;const at=P.isCompressedTexture?P.mipmaps[pe]:P.image;if(j!==null)we=j.max.x-j.min.x,Le=j.max.y-j.min.y,De=j.isBox3?j.max.z-j.min.z:1,Oe=j.min.x,He=j.min.y,Ue=j.isBox3?j.min.z:0;else{const Lt=Math.pow(2,-X);we=Math.floor(at.width*Lt),Le=Math.floor(at.height*Lt),P.isDataArrayTexture?De=at.depth:P.isData3DTexture?De=Math.floor(at.depth*Lt):De=1,Oe=0,He=0,Ue=0}Q!==null?(Xe=Q.x,nt=Q.y,ft=Q.z):(Xe=0,nt=0,ft=0);const st=me.convert(W.format),Ne=me.convert(W.type);let ot;W.isData3DTexture?(oe.setTexture3D(W,0),ot=z.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(oe.setTexture2DArray(W,0),ot=z.TEXTURE_2D_ARRAY):(oe.setTexture2D(W,0),ot=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,W.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,W.unpackAlignment);const Ze=z.getParameter(z.UNPACK_ROW_LENGTH),wt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),li=z.getParameter(z.UNPACK_SKIP_PIXELS),Rt=z.getParameter(z.UNPACK_SKIP_ROWS),Yi=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,at.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,at.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Oe),z.pixelStorei(z.UNPACK_SKIP_ROWS,He),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ue);const lt=P.isDataArrayTexture||P.isData3DTexture,Dt=W.isDataArrayTexture||W.isData3DTexture;if(P.isDepthTexture){const Lt=Y.get(P),Mt=Y.get(W),Et=Y.get(Lt.__renderTarget),Ss=Y.get(Mt.__renderTarget);$.bindFramebuffer(z.READ_FRAMEBUFFER,Et.__webglFramebuffer),$.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ss.__webglFramebuffer);for(let Bn=0;Bn<De;Bn++)lt&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Y.get(P).__webglTexture,X,Ue+Bn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Y.get(W).__webglTexture,pe,ft+Bn)),z.blitFramebuffer(Oe,He,we,Le,Xe,nt,we,Le,z.DEPTH_BUFFER_BIT,z.NEAREST);$.bindFramebuffer(z.READ_FRAMEBUFFER,null),$.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||P.isRenderTargetTexture||Y.has(P)){const Lt=Y.get(P),Mt=Y.get(W);$.bindFramebuffer(z.READ_FRAMEBUFFER,Gc),$.bindFramebuffer(z.DRAW_FRAMEBUFFER,Wc);for(let Et=0;Et<De;Et++)lt?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Lt.__webglTexture,X,Ue+Et):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Lt.__webglTexture,X),Dt?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Mt.__webglTexture,pe,ft+Et):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Mt.__webglTexture,pe),X!==0?z.blitFramebuffer(Oe,He,we,Le,Xe,nt,we,Le,z.COLOR_BUFFER_BIT,z.NEAREST):Dt?z.copyTexSubImage3D(ot,pe,Xe,nt,ft+Et,Oe,He,we,Le):z.copyTexSubImage2D(ot,pe,Xe,nt,Oe,He,we,Le);$.bindFramebuffer(z.READ_FRAMEBUFFER,null),$.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Dt?P.isDataTexture||P.isData3DTexture?z.texSubImage3D(ot,pe,Xe,nt,ft,we,Le,De,st,Ne,at.data):W.isCompressedArrayTexture?z.compressedTexSubImage3D(ot,pe,Xe,nt,ft,we,Le,De,st,at.data):z.texSubImage3D(ot,pe,Xe,nt,ft,we,Le,De,st,Ne,at):P.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,pe,Xe,nt,we,Le,st,Ne,at.data):P.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,pe,Xe,nt,at.width,at.height,st,at.data):z.texSubImage2D(z.TEXTURE_2D,pe,Xe,nt,we,Le,st,Ne,at);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ze),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,wt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,li),z.pixelStorei(z.UNPACK_SKIP_ROWS,Rt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Yi),pe===0&&W.generateMipmaps&&z.generateMipmap(ot),$.unbindTexture()},this.initRenderTarget=function(P){Y.get(P).__webglFramebuffer===void 0&&oe.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?oe.setTextureCube(P,0):P.isData3DTexture?oe.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?oe.setTexture2DArray(P,0):oe.setTexture2D(P,0),$.unbindTexture()},this.resetState=function(){y=0,S=0,E=null,$.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}function Al(s,e=0,t=0,i=0){const r=new er;return s.add(r),r.position.set(e,t,i),r}const i0="#361847",ta=new Map;function r0(s,e,t=0){if(!ta.has(e)){const r=document.createElement("canvas");r.width=r.height=160;const n=r.getContext("2d");n.font="1000 116px sans-serif",n.textAlign="center",n.lineJoin="round",n.lineWidth=17,n.strokeStyle=i0,n.strokeText(String(e),80,122),n.fillStyle="white",n.fillText(String(e),80,122);const a=new mc(r);a.colorSpace=Tt,ta.set(e,new mo({map:a,depthTest:!1}))}const i=new dc(ta.get(e));i.position.y=t,i.scale.setScalar(1.1),i.renderOrder=5,s.add(i)}const us=document.createElement("canvas");us.width=us.height=128;const _o=us.getContext("2d"),xs=_o.createRadialGradient(64,64,0,64,64,64);xs.addColorStop(0,"#1d1036ad");xs.addColorStop(.58,"#29132e66");xs.addColorStop(1,"#29132e00");_o.fillStyle=xs;_o.fillRect(0,0,128,128);const s0=new mo({map:new mc(us),depthWrite:!1}),Ui=[{size:1,player:[230,410,3],rivals:[[535,275,1],[875,500,2]],rocks:[]},{size:1,player:[260,390,3],rivals:[[485,255,2],[780,550,4],[945,260,7]],rocks:[[650,390,68]]},{size:1,player:[550,390,2],rivals:[[220,210,1],[250,565,2],[910,225,4],[935,565,7]],rocks:[[415,384,68],[747,380,72]]},{size:1.04,player:[185,385,3],rivals:[[315,180,2],[710,390,4],[565,570,1],[900,225,6],[1020,490,9]],rocks:[[470,270,63],[470,490,63],[825,485,65]]},{size:1.08,player:[600,390,3],rivals:[[180,270,8],[420,195,2],[950,185,5],[1010,560,10],[415,585,3],[740,600,1]],rocks:[[350,390,85],[840,390,70],[605,210,60]]},{size:1.12,player:[225,570,2],rivals:[[160,205,5],[405,300,1],[580,555,2],[730,195,4],[850,565,7],[1050,275,12]],rocks:[[265,400,72],[555,225,65],[555,435,67],[900,385,80]]},{size:1.16,player:[590,215,3],rivals:[[195,205,2],[190,540,6],[455,590,4],[605,435,9],[785,555,1],[990,510,13],[1010,170,7]],rocks:[[357,300,68],[390,462,64],[825,282,70],[833,437,60],[605,568,57]]},{size:1.22,player:[590,405,3],rivals:[[160,205,7],[385,205,2],[755,175,9],[1010,235,5],[170,545,12],[465,575,1],[755,600,4],[1050,525,15]],rocks:[[317,362,76],[545,226,64],[810,328,65],[820,475,65],[310,525,50]]}],Kt=(s,e)=>Math.hypot(s.x-e.x,s.y-e.y),Zt=s=>22+Math.sqrt(Math.min(36,s))*8;function a0(s,e=()=>{}){const t=Ui[s],i=t.size,r=1200*i,n=750*i,a=[t.player,...t.rivals].map(([S,E,x],M)=>({x:S*i,y:E*i,n:x,id:M,pose:0,chew:0,pace:0,stun:0})),l=a[0],f=t.rocks.map(([S,E,x])=>({x:S*i,y:E*i,r:x})),u=[];let c=0,d=0,h=0,o,m=0,g={x:0,y:0};function p(S){const E=Zt(S.n);S.x=Math.max(50+E,Math.min(r-50-E,S.x)),S.y=Math.max(106+E,Math.min(n-60-E,S.y));for(const x of f)if(Kt(S,x)<x.r+E){const w=Math.atan2(S.y-x.y,S.x-x.x);S.x=x.x+Math.cos(w)*(x.r+E),S.y=x.y+Math.sin(w)*(x.r+E)}}function v(S,E){const x=E.x-S.x,M=E.y-S.y;return f.every(w=>{const C=Math.max(0,Math.min(1,((w.x-S.x)*x+(w.y-S.y)*M)/(x*x+M*M||1)));return Math.hypot(S.x+C*x-w.x,S.y+C*M-w.y)>w.r})}function A(S,E,x){const M=S.x,w=S.y;S.x+=Math.cos(E)*x,S.y+=Math.sin(E)*x,p(S),S.pace+=Kt({x:M,y:w},S)/16}function b(S,E,x=""){e({x:S.x,y:S.y,kind:E,sum:x})}function T(S,E){const x=S.n;S.n+=E.n,S.chew=.38,a.splice(a.indexOf(E),1),p(S),b(S,"eat",x+" + "+E.n+" = "+S.n),a.length===1&&(l.pose=0,l.chew=0,u.length=0,b(l,"win"))}function _(){if(!(a.length===1||a.some(S=>S.n<l.n)))for(let S=0;S<24&&u.length<3;S++){const E={x:(140+S*397%930)*i,y:(190+S*163%420)*i};f.every(x=>Kt(E,x)>x.r+68)&&a.every(x=>Kt(E,x)>Zt(x.n)+50)&&u.every(x=>Kt(x,E)>120)&&u.push(E)}}function y(S,E){if(a.length!==1){c+=S,d-=S;for(const x of a)x.chew-=S,x.stun-=S,x.pose=x.chew>0?2:0;if(o){m-=S,o.pose=m>.2?2:3,m<=0&&(o.stun=1.6,l.x=o.x,l.y=o.y,h=.48,d=2.6,b(l,"spit"),o=void 0);return}h>0?(h=Math.max(0,h-S),l.pose=1,l.x+=g.x*S*660,l.y+=g.y*S*660,p(l)):E&&A(l,Math.atan2(E.y-l.y,E.x-l.x),Math.min(340*S,Kt(l,E)));for(const x of a){if(x===l)continue;if(x.stun>0){x.pose=3;continue}const M=Kt(l,x),w=Math.atan2(l.y-x.y,l.x-x.x),C=M<390+s*21&&v(x,l),D=x.n<l.n&&C&&M<270,B=x.n>l.n&&C&&d<=0;let I=x.id*2.7+c*(.8+.12*x.id),O=35+s*3;const U=s>=2&&c>2&&a.find(F=>F!==l&&F.n<x.n&&F.n+x.n<=l.n+4&&Kt(x,F)<240&&v(x,F));D?(x.pose=1,I=w+Math.PI+Math.sin(c*5+x.id)*.44,O=72+s*12):B?(I=w,O=87+s*13,M<Zt(x.n)+Zt(l.n)+50&&(x.pose=2)):U&&(I=Math.atan2(U.y-x.y,U.x-x.x),O=78),A(x,I,O*S)}if(!(h>0)){for(const x of u)if(!(Kt(l,x)>Zt(l.n)+23)){u.splice(u.indexOf(x),1),l.n++,l.chew=.32,b(l,"fruit",l.n-1+" + 1 = "+l.n);break}for(let x=0;x<a.length;x++){const M=a[x];for(let w=x+1;w<a.length;w++){const C=a[w],D=Kt(M,C),B=Zt(M.n)+Zt(C.n);if(D>B||!v(M,C))continue;const[I,O]=M.n>C.n?[M,C]:[C,M];if(M.n!==C.n&&O===l&&d<=0&&I.stun<=0){o=I,m=.68;const N=Math.atan2(l.y-I.y,l.x-I.x);g={x:Math.cos(N),y:Math.sin(N)},(I.x+g.x*305<90||I.x+g.x*305>r-90)&&(g.x*=-1),(I.y+g.y*305<155||I.y+g.y*305>n-95)&&(g.y*=-1),b(I,"catch");return}if(M.n!==C.n&&(I===l||O!==l&&s>=2&&c>2&&I.chew<=0&&I.n+O.n<=l.n+4)){T(I,O),_();return}const U=Math.atan2(C.y-M.y,C.x-M.x),F=(B-D)*.5;M.x-=Math.cos(U)*F,M.y-=Math.sin(U)*F,C.x+=Math.cos(U)*F,C.y+=Math.sin(U)*F,p(M),p(C)}}_()}}}return{hero:l,monsters:a,rocks:f,berries:u,width:r,height:n,step:y,get safe(){return d>0},get chewing(){return o},get flight(){return h}}}const o0="/games/wobble-worlds/assets/meadow-CfXYYFil.webp",l0="/games/wobble-worlds/assets/critters-DuImbrvU.webp",Tc=[[4,16,155,148],[161,6,315,149],[322,9,478,149],[483,16,638,149],[12,171,149,309],[167,162,315,305],[333,166,478,309],[494,170,627,309],[12,323,152,470],[165,321,316,469],[329,319,475,470],[490,324,629,470],[6,487,155,629],[168,488,315,629],[340,485,458,629],[490,500,630,620]],Ac=new xu,bc=Ac.load(l0),wc=Ac.load(o0);bc.colorSpace=wc.colorSpace=Tt;const c0=new Gi({map:bc,transparent:!0,alphaTest:.08,depthWrite:!1}),bl=Tc.map(([s,e,t,i])=>{const r=new Wi,n=r.attributes.uv;for(let a=0;a<4;a++)n.setXY(a,(n.getX(a)?t:s)/640,1-(n.getY(a)?e:i)/640);return r}),f0=new go(.87,1,64),u0=new Gi({color:16760082,side:Wt,depthWrite:!1}),wl=new Gi({color:16777215,side:Wt,depthWrite:!1}),h0=new Gi({map:wc,depthWrite:!1}),d0=new Wi;function p0(){try{const s=Number(localStorage.getItem("wobble.yard"));if(Ui[s])return s}catch{}return 0}function m0(s,e,t,i){const r=document.createElement("div");r.className="yard",r.innerHTML="<strong>Eat smaller ones!</strong><span>Drag to guide the orange monster</span><button hidden></button>",document.body.insertBefore(r,document.querySelector("nav"));const n=r.querySelector("strong"),a=r.querySelector("span"),l=r.querySelector("button");try{localStorage.setItem("wobble.yard",String(s))}catch{}const f=new lu,u=[];let c=!1,d=0,h=0,o;const m=Wl("Yard",s,Ui.length,k=>t(2,k),()=>{o=void 0}),g=a0(s,k=>{if(k.kind==="win"){h=d,n.textContent="Biggest monster!",a.hidden=!0,[392,494,587,784,988].forEach((fe,le)=>e(fe,fe,.12*le));return}k.kind==="catch"?(e(170,75),e(210,95,.18),e(230,68,.36)):k.kind==="spit"?(e(130,920),e(810,200,.17),o=void 0):(e(530,115),e(320,680,.1));const ne=document.createElement("em");ne.textContent=k.sum||(k.kind==="catch"?"Nom nom…":"Ptooey!"),ne.style.left=Math.max(11,Math.min(89,k.x/T*100))+"%",ne.style.top=Math.max(21,k.y/_*100-11)+"%",r.append(ne),u.push({el:ne,birth:d})}),{hero:p,monsters:v,rocks:A,berries:b,width:T,height:_}=g,y=new xc(-T/2,T/2,_/2,-_/2,1,4e3);y.position.set(T/2,1600,_/1.6+1200),y.lookAt(T/2,0,_/1.6);const S=new Ot(d0,h0);S.renderOrder=-2,S.rotation.x=-Math.PI/2,S.scale.set(T,_/.8,1),S.position.set(T/2,0,_/1.6),f.add(S);function E(k){const ne=new Ot(f0,k);return ne.rotation.x=-Math.PI/2,f.add(ne),ne}const x=E(u0),M=E(wl),w=E(wl);function C(){const k=Al(f),ne=new dc(s0),fe=new Ot(bl[0],c0),le=Al(k);k.add(ne,fe);let Pe=0;function q(ie,he,Ae,be,Fe=0,qe=0){const[z,je,Be,Ie]=Tc[he],$=Ae*(Ie-je)/(Be-z),ce=innerWidth/innerHeight/(T/_),Y=Math.max(.82,Math.min(1.4,1/ce));k.position.set(ie.x,0,ie.y/.8),ne.scale.set(Ae*1.35*Y,Ae*.4,1),ne.position.set(0,2,Ae*.29),ne.renderOrder=1,fe.geometry=bl[he],fe.quaternion.copy(y.quaternion),fe.rotateZ(qe),fe.scale.set(Ae*Y,$,1),fe.position.set(0,be/.6,0),fe.renderOrder=2+Math.round(ie.y),Pe!==Fe&&(le.clear(),Fe&&r0(le,Fe,0),Pe=Fe),le.position.set(0,be/.6,$*.32),le.scale.set(53*Y,53,53);for(const oe of le.children)oe.renderOrder=2e3}return{root:k,paint:q}}const D=v.map(()=>C()),B=[C(),C(),C()],I=A.map(()=>C()),O=C();l.textContent=s===Ui.length-1?"Islands ★":"Next playground ›",l.onclick=()=>s===Ui.length-1?t(-1):t(2,s+1);function U(k){!k.isPrimary||h||g.chewing||g.flight||(c=!0,o={x:k.clientX/innerWidth*T,y:k.clientY/innerHeight*_})}r.onpointerdown=k=>{h||!k.isPrimary||(r.setPointerCapture(k.pointerId),U(k))},r.onpointermove=k=>{r.hasPointerCapture(k.pointerId)&&U(k)},r.onpointerup=r.onpointercancel=()=>{o=void 0};function F(){if(!h&&c){const k="You • "+p.n;n.textContent!==k&&(n.textContent=k);const ne=g.chewing?"Here comes the bounce!":b.length?"Strawberries give +1":g.safe?"Quick, run!":v.every(fe=>fe===p||fe.n<p.n)?"Now chase them!":"Hide behind the rocks";a.textContent!==ne&&(a.textContent=ne)}for(const{el:k,birth:ne}of u){const fe=d-ne;k.style.transform="translate(-50%,"+-fe*48+"px)",k.style.opacity=String(Math.max(0,2-2*fe)),fe>1&&k.remove()}for(;u.length&&d-u[0].birth>1;)u.shift();w.visible=!!o&&!h,o&&(w.position.set(o.x,2,o.y/.8),w.scale.setScalar(28+4*Math.sin(d*10)));for(const k of D)k.root.visible=!1;for(const k of v){const ne=k===p;if(ne&&g.chewing)continue;const fe=D[k.id];fe.root.visible=!0;const le=ne?Math.sin(g.flight/.48*Math.PI)*135:0,Pe=Zt(k.n)*2.65,q=le+Math.abs(Math.sin(k.pace))*11+Math.sin(d*4+k.id)*2,ie=ne&&g.flight?g.flight*13:Math.sin(k.pace)*.115,he=(ne?0:k.id%2?4:8)+k.pose,Ae=g.chewing===k?Math.sin(d*32)*.1:k.chew>0?Math.sin(k.chew/.38*Math.PI)*.17:0;fe.paint(k,he,Pe*(1+Ae),q,k.n,ie)}x.visible=!g.chewing,x.position.set(p.x,2,p.y/.8),x.scale.setScalar(Zt(p.n)*1.65+(g.safe?7*Math.sin(d*12):0)),M.visible=x.visible,M.position.copy(x.position),M.scale.setScalar(x.scale.x*1.14),B.forEach((k,ne)=>{const fe=b[ne];k.root.visible=!!fe,fe&&k.paint(fe,14,58,5+Math.sin(d*5+ne)*5,1)}),A.forEach((k,ne)=>I[ne].paint(k,12+ne%2,k.r*2.15,0)),O.root.visible=!!h,h&&(O.paint(p,15,80,Zt(p.n)*1.45+17+Math.sin(d*6)*6),l.hidden=d-h<.8),i.render(f,y)}let N=performance.now(),V=0;return{frame(k){if(m.open){N=k;return}for(V+=Math.min(.1,(k-N)/1e3),N=k;V>=1/60;)d+=1/60,c&&!h&&g.step(1/60,o),V-=1/60;F()},stop(){m.remove(),r.remove(),f.clear()}}}const Fi=[{frogs:[[300,380,4],[620,380,6],[805,380,3],[1030,380,7]],rocks:[]},{frogs:[[230,430,2],[520,365,3],[855,290,5]],rocks:[[775,535],[370,205]]},{frogs:[[220,385,3],[585,385,7],[750,300,4],[985,180,6],[750,470,2],[985,590,8]],rocks:[[440,210],[440,555]]},{frogs:[[185,230,8],[680,230,2],[280,560,5],[650,560,1],[965,560,4]],rocks:[[425,300],[790,360]]},{frogs:[[200,360,2],[420,360,3],[615,360,5],[775,270,6],[960,166,4],[780,460,3],[985,585,7],[230,590,9],[470,590,1]],rocks:[[482,177],[940,371]]},{frogs:[[205,200,2],[500,200,2],[925,200,6],[270,390,3],[660,390,4],[1e3,390,3],[185,580,1],[545,580,4],[870,580,5]],rocks:[[384,300],[790,485]]},{frogs:[[185,190,9],[455,200,7],[755,190,6],[1020,220,8],[300,390,5],[920,390,5],[175,575,4],[465,570,2],[765,580,1],[1020,560,3]],rocks:[[600,380]]},{frogs:[[150,345,1],[330,225,2],[530,170,7],[720,190,4],[1010,235,2],[970,430,4],[815,590,5],[615,510,3],[420,580,2],[190,560,6],[435,380,4]],rocks:[[680,350],[285,450]]},{frogs:[[160,205,2],[355,210,4],[635,195,3],[990,210,4],[210,380,5],[450,380,2],[790,370,3],[1030,390,1],[160,565,4],[400,570,3],[630,590,5],[920,575,4]],rocks:[[535,265],[570,480],[840,185]]},{frogs:[[175,205,8],[440,175,3],[740,175,2],[1025,205,5],[355,385,6],[595,380,1],[835,385,9],[170,565,4],[440,585,5],[735,580,2],[1025,565,3],[600,185,2]],rocks:[[185,380],[1010,385],[600,570]]},{frogs:[[165,180,4],[420,175,2],[670,190,6],[880,175,3],[1040,295,4],[840,385,1],[595,365,8],[325,385,3],[160,485,5],[335,590,5],[560,575,2],[805,575,4],[1030,535,3]],rocks:[[210,310],[485,290],[720,490],[930,470]]},{frogs:[[185,210,3],[380,190,2],[580,180,4],[835,195,1],[1020,180,6],[280,385,7],[510,385,5],[710,390,2],[940,385,1],[165,570,5],[355,590,3],[620,575,4],[825,570,3],[1025,585,4]],rocks:[[155,385],[445,270],[770,290],[465,510],[920,495]]},{frogs:[[160,200,2],[345,180,4],[550,200,1],[765,175,3],[1025,210,4],[150,390,3],[400,355,5],[615,395,4],[825,360,3],[1040,390,2],[170,580,3],[385,585,1],[570,565,6],[800,570,5],[1010,570,4]],rocks:[[260,290],[925,280],[700,500]]},{frogs:[[160,175,5],[330,180,5],[530,190,2],[720,175,4],[900,190,3],[1050,275,8],[200,380,3],[430,385,6],[610,365,9],[820,385,1],[1035,490,2],[870,590,1],[660,565,3],[475,590,2],[275,565,4],[145,560,2]],rocks:[[340,300],[760,285],[750,475]]},{frogs:[[150,175,4],[340,180,3],[520,175,5],[700,180,2],[880,175,1],[1050,185,5],[155,380,2],[345,390,6],[510,380,3],[700,390,4],[875,380,2],[1050,390,3],[155,590,1],[335,575,3],[515,580,2],[700,580,4],[875,580,6],[1050,580,4]],rocks:[[245,280],[965,280],[425,485],[790,485]]}],Cn=1/120,hn=s=>39+s*2.35,bn=s=>Math.hypot(s.vx,s.vy),Ri=(s,e)=>Math.hypot(s.x-e.x,s.y-e.y);function Rc(s,e){const t=Math.min(9,1480/Math.max(1,Math.hypot(e.x,e.y)))/(1+.04*s.n);s.vx=e.x*t,s.vy=e.y*t}function g0(s){const e=Fi[s],t=e.frogs.map(([c,d,h])=>({x:c,y:d,n:h,vx:0,vy:0})),i=e.rocks.map(([c,d])=>({x:c,y:d})),r=[],n=[];function a(c,d){const h=c.n+d.n;return h>=10?h===10:Cc([h,...t.filter(o=>o!==c&&o!==d).map(o=>o.n)])}function l(c){const d=hn(c.n);c.x+=c.vx*Cn,c.y+=c.vy*Cn;const h=Math.max(0,1-750*Cn/Math.max(1,bn(c)));c.vx*=h,c.vy*=h;let o=!1;for(const m of["x","y"]){const g=m==="x"?"vx":"vy",p=(m==="x"?50:104)+d,v=(m==="x"?1150:670)-d;(c[m]<p||c[m]>v)&&(c[m]=Math.min(v,Math.max(p,c[m])),c[g]*=-.85,o=!0)}for(const m of i){const g=Ri(c,m);if(g>=d+53)continue;const p=(c.x-m.x)/g,v=(c.y-m.y)/g;c.x=m.x+p*(d+53),c.y=m.y+v*(d+53);const A=c.vx*p+c.vy*v;A<0&&(c.vx-=1.85*A*p,c.vy-=1.85*A*v,o=!0)}return o}function f(c,d){const h={...c},o=[];Rc(h,d);for(let m=0;m<240&&bn(h);m++){l(h);const g=t.find(p=>p!==c&&Ri(p,h)<=hn(p.n)+hn(c.n));if(g)return{dots:o,target:g};Ri(h,o.at(-1)??c)>26&&o.push({...h})}return{dots:o,target:void 0}}function u(){for(const d of n){d.r+=620*Cn;for(const h of t){const o=Ri(h,d);if(o>d.r||d.hit.has(h)||!o)continue;d.hit.add(h);const m=(1160-2.25*o)/(1+.045*h.n);h.vx+=m*(h.x-d.x)/o,h.vy+=m*(h.y-d.y)/o}}for(;n.length&&n[0].r>=300;)n.shift();let c=!1;for(const d of t)bn(d)&&l(d)&&(c=!0);for(let d=0;d<t.length;d++){const h=t[d];for(let o=d+1;o<t.length;o++){const m=t[o],g=Ri(h,m);if(g>hn(h.n)+hn(m.n))continue;if(!a(h,m)){const _=(m.x-h.x)/g,y=(m.y-h.y)/g,S=(h.vx-m.vx)*_+(h.vy-m.vy)*y;if(S>0){const x=S*.8;h.vx-=x*_,h.vy-=x*y,m.vx+=x*_,m.vy+=x*y,c=!0}const E=(hn(h.n)+hn(m.n)-g)/2;h.x-=E*_,h.y-=E*y,m.x+=E*_,m.y+=E*y;continue}const[p,v]=bn(h)>bn(m)?[h,m]:[m,h],A=p.n+v.n,{x:b,y:T}=v;return r.push({x:b,y:T,a:p.n,b:v.n,age:0}),t.splice(t.indexOf(p),1),A<10?(v.n=A,v.vx=(p.vx+v.vx)*.79,v.vy=(p.vy+v.vy)*.79,l(v)):(t.splice(t.indexOf(v),1),n.push({x:b,y:T,r:0,hit:new Set})),c}}return c}return{frogs:t,rocks:i,events:r,waves:n,step:u,trace:f,matches:a,get moving(){return n.length>0||t.some(c=>bn(c)>0)}}}function Cc(s){if(!s.length)return!0;const[e,...t]=[...s].sort((i,r)=>r-i);return t.some((i,r)=>{const n=e+i;if(n>10||i===t[r-1])return!1;const a=t.filter((l,f)=>r!==f);return n<10&&a.push(n),Cc(a)})}const v0="/games/wobble-worlds/assets/frogs-D3synO9H.webp",x0="/games/wobble-worlds/assets/pond-hw3iSMNc.webp",Qa=new Image;Qa.src=v0;const _0=[[14,21,155,142],[190,22,153,140],[359,21,174,142],[16,184,155,159],[184,197,167,134],[375,181,143,169],[1,369,187,157],[188,361,170,155],[357,354,183,171]],Rl=["Pull back a frog and let go","Merge small frogs first","Split the splash!","Bounce off the bank","Find the biggest chain"];function M0(){try{const s=Number(localStorage.getItem("wobble.pond"));if(Number.isInteger(s)&&Fi[s])return s}catch{}return 0}function S0(s,e,t){const i=document.createElement("canvas");i.style.cssText="position:absolute;inset:0;width:100%;height:100%;background:url("+x0+") center/100% 100% no-repeat",document.body.insertBefore(i,document.querySelector("nav"));const r=i.getContext("2d"),n=g0(s),{frogs:a,rocks:l,events:f,waves:u}=n;let c=0,d=0,h=0,o=!1,m=!1;const g=Wl("Pond",s,Fi.length,I=>t(1,I),S);try{localStorage.setItem("wobble.pond",String(s))}catch{}let p,v,A={x:0,y:0},b=1,T=0,_=0;function y(I){return{x:(I.clientX-T)/b,y:(I.clientY-_)/b}}i.onpointerdown=I=>{if(!I.isPrimary||o)return;const O=y(I);if(h){d-h>.7&&Math.abs(O.x-600)<175&&Math.abs(O.y-413)<52&&(s===Fi.length-1?t(-1):t(1,s+1));return}p=a.find(U=>Ri(U,O)<hn(U.n)+20),p&&(i.setPointerCapture(I.pointerId),v=O,A={x:0,y:0},e(360,550))},i.onpointermove=I=>{if(!v||!I.isPrimary)return;const O=y(I);A={x:v.x-O.x,y:v.y-O.y}};function S(){p=v=void 0}i.onpointercancel=S,i.onpointerup=I=>{I.isPrimary&&(p&&Math.hypot(A.x,A.y)>12&&(Rc(p,A),m=!0,o=!0,c=0,e(260,790)),S())};function E(){if(g.open)return;d+=Cn;for(const O of f)O.age+=Cn;if(!o)return;const I=f.length;if(n.step()&&e(280,144),f.length>I){const O=f[I],U=O.a+O.b;if(U===10){c++;const F=440+c*110;for(let N=0;N<5;N++)e(F+N*85,F*1.6+N*70,N*.052)}else e(230,320+U*64)}n.moving||(o=!1,a.length||(h=d,[523,659,784,1046].forEach((O,U)=>e(O,O,.18+U*.105))))}function x(I,O,U,F,N=0){const[V,k,ne,fe]=_0[I],le=Qa.naturalWidth/540;if(!le)return;const Pe=F*fe/ne;r.save(),r.translate(O,U),r.rotate(N),r.drawImage(Qa,V*le,k*le,ne*le,fe*le,-F/2,-Pe/2,F,Pe),r.restore()}function M(I,O,U,F,N="white"){r.font="1000 "+F+"px system-ui",r.textAlign="center",r.textBaseline="middle",r.lineWidth=F*.19,r.lineJoin="round",r.strokeStyle="#302046",r.strokeText(String(I),O,U),r.fillStyle=N,r.fillText(String(I),O,U)}function w(I,O,U,F,N=3){r.beginPath(),r.arc(I,O,U,0,Math.PI*2),r.strokeStyle="rgba(207,255,255,"+F+")",r.lineWidth=N,r.stroke()}function C(){const I=Math.min(devicePixelRatio,2);(i.width!==Math.round(innerWidth*I)||i.height!==Math.round(innerHeight*I))&&(i.width=Math.round(innerWidth*I),i.height=Math.round(innerHeight*I)),b=Math.min(innerWidth/1200,innerHeight/750),T=(innerWidth-b*1200)/2,_=(innerHeight-b*750)/2,r.setTransform(b*I,0,0,b*I,T*I,_*I),r.clearRect(-T/b,-_/b,innerWidth/b,innerHeight/b);for(const N of l)w(N.x,N.y,57,.38),x(4,N.x,N.y,126);for(const N of u){const V=1-N.r/310;w(N.x,N.y,N.r,V,10),w(N.x,N.y,N.r*.88,V*.6,4)}const O=p&&Math.hypot(A.x,A.y)>12?n.trace(p,A):void 0;for(const N of O?.dots??[])r.beginPath(),r.arc(N.x,N.y,5,0,Math.PI*2),r.fillStyle="#fffbbe",r.fill(),r.strokeStyle="#08526a",r.lineWidth=2,r.stroke();for(const N of a){const{y:V,n:k}=N,ne=hn(k),fe=d*2.9+N.x*.027,le=N.x+(p||o?0:Math.sin(fe*.5)*3),Pe=Math.sin(fe)*3,q=bn(N)>20,ie=O?.target===N;if(q){const he=bn(N);for(let Ae=1;Ae<5;Ae++)w(le-Ae*22*N.vx/he,V-Ae*22*N.vy/he,ne*(1-Ae*.1),.55-Ae*.11)}else w(le,V,ne+7+Pe,.36);(ie||p===N)&&w(le,V,ne+10,.98,6),p&&p!==N&&n.matches(p,N)&&(r.beginPath(),r.arc(le,V,ne+14+Pe,0,Math.PI*2),r.strokeStyle="#fff582",r.lineWidth=6,r.stroke()),x(3,le,V+7+Pe*.6,ne*2.33,Math.sin(fe)*.14),x(N===p?1:q||ie?2:0,le,V-ne*.36+Pe,ne*2.15,Math.sin(fe)*.04),M(k,le,V+ne*.48+Pe,43,"#fffada")}if(p&&O?.target){const N=O.target,V=N.n+p.n;M(`${p.n} + ${N.n} = ${V}`,N.x,N.y<200?N.y+97:N.y-97,30,n.matches(p,N)?"#fff696":"white")}for(const N of f){const V=N.age,k=N.a+N.b;if(!(V>1.5)){if(r.save(),r.globalAlpha=Math.min(1,(1.5-V)*2),k===10){for(let ne=0;ne<10;ne++){const fe=ne*Math.PI/5+Math.sin(V*7+ne)*.11,le=42+V*(120+24*Math.sin(ne*4));x(5,N.x+le*Math.cos(fe),N.y+le*Math.sin(fe),34,fe+.85+Math.sin(V*19+ne)*.25)}V<.68&&x(7,N.x,N.y-25,190*Math.sin(Math.PI*V/.68))}V<.96&&M(k===10?"10!":N.a+" + "+N.b+" = "+k,N.x,N.y-58-52*V,k===10?46:32,"#fff588"),r.restore()}}const U=d*.87;x(6,607+244*Math.cos(U),656+26*Math.sin(U*2),66,1.3*Math.sin(U));const F=(innerHeight*.06-_)/b;if(M("Make 10!",600,F,39),h||(c>1&&!p?M(c+" splashes!",600,699,35,"#fff685"):o||M(p?"Aim for a glowing frog":!m&&Rl[s]?Rl[s]:"Make 10 to splash",600,699,29)),h&&d-h>.7){r.fillStyle="#123649dd",r.beginPath(),r.roundRect(383,272,434,204,52),r.fill(),M("Pond clear!",600,323,41,"#fff595"),r.fillStyle="#ffc540",r.beginPath(),r.roundRect(429,370,342,86,44),r.fill(),M(s===Fi.length-1?"Islands ★":"Next pond ›",600,412,35);const N=3;for(let V=0;V<N;V++)x(8,600+(V-(N-1)/2)*84,249,84,Math.sin(d*3+V)*.11)}}let D=performance.now(),B=0;return{frame(I){for(B+=Math.min(.1,(I-D)/1e3),D=I;B>=Cn;)E(),B-=Cn;C()},stop(){i.remove(),g.remove()}}}var Cl=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function y0(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var is={exports:{}};var E0=is.exports,Pl;function T0(){return Pl||(Pl=1,(function(s,e){(function(i,r){s.exports=r()})(E0,function(){return(function(t){var i={};function r(n){if(i[n])return i[n].exports;var a=i[n]={i:n,l:!1,exports:{}};return t[n].call(a.exports,a,a.exports,r),a.l=!0,a.exports}return r.m=t,r.c=i,r.d=function(n,a,l){r.o(n,a)||Object.defineProperty(n,a,{enumerable:!0,get:l})},r.r=function(n){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(n,"__esModule",{value:!0})},r.t=function(n,a){if(a&1&&(n=r(n)),a&8||a&4&&typeof n=="object"&&n&&n.__esModule)return n;var l=Object.create(null);if(r.r(l),Object.defineProperty(l,"default",{enumerable:!0,value:n}),a&2&&typeof n!="string")for(var f in n)r.d(l,f,(function(u){return n[u]}).bind(null,f));return l},r.n=function(n){var a=n&&n.__esModule?function(){return n.default}:function(){return n};return r.d(a,"a",a),a},r.o=function(n,a){return Object.prototype.hasOwnProperty.call(n,a)},r.p="",r(r.s=20)})([(function(t,i){var r={};t.exports=r,(function(){r._baseDelta=1e3/60,r._nextId=0,r._seed=0,r._nowStartTime=+new Date,r._warnedOnce={},r._decomp=null,r.extend=function(a,l){var f,u;typeof l=="boolean"?(f=2,u=l):(f=1,u=!0);for(var c=f;c<arguments.length;c++){var d=arguments[c];if(d)for(var h in d)u&&d[h]&&d[h].constructor===Object&&(!a[h]||a[h].constructor===Object)?(a[h]=a[h]||{},r.extend(a[h],u,d[h])):a[h]=d[h]}return a},r.clone=function(a,l){return r.extend({},l,a)},r.keys=function(a){if(Object.keys)return Object.keys(a);var l=[];for(var f in a)l.push(f);return l},r.values=function(a){var l=[];if(Object.keys){for(var f=Object.keys(a),u=0;u<f.length;u++)l.push(a[f[u]]);return l}for(var c in a)l.push(a[c]);return l},r.get=function(a,l,f,u){l=l.split(".").slice(f,u);for(var c=0;c<l.length;c+=1)a=a[l[c]];return a},r.set=function(a,l,f,u,c){var d=l.split(".").slice(u,c);return r.get(a,l,0,-1)[d[d.length-1]]=f,f},r.shuffle=function(a){for(var l=a.length-1;l>0;l--){var f=Math.floor(r.random()*(l+1)),u=a[l];a[l]=a[f],a[f]=u}return a},r.choose=function(a){return a[Math.floor(r.random()*a.length)]},r.isElement=function(a){return typeof HTMLElement<"u"?a instanceof HTMLElement:!!(a&&a.nodeType&&a.nodeName)},r.isArray=function(a){return Object.prototype.toString.call(a)==="[object Array]"},r.isFunction=function(a){return typeof a=="function"},r.isPlainObject=function(a){return typeof a=="object"&&a.constructor===Object},r.isString=function(a){return toString.call(a)==="[object String]"},r.clamp=function(a,l,f){return a<l?l:a>f?f:a},r.sign=function(a){return a<0?-1:1},r.now=function(){if(typeof window<"u"&&window.performance){if(window.performance.now)return window.performance.now();if(window.performance.webkitNow)return window.performance.webkitNow()}return Date.now?Date.now():new Date-r._nowStartTime},r.random=function(a,l){return a=typeof a<"u"?a:0,l=typeof l<"u"?l:1,a+n()*(l-a)};var n=function(){return r._seed=(r._seed*9301+49297)%233280,r._seed/233280};r.colorToNumber=function(a){return a=a.replace("#",""),a.length==3&&(a=a.charAt(0)+a.charAt(0)+a.charAt(1)+a.charAt(1)+a.charAt(2)+a.charAt(2)),parseInt(a,16)},r.logLevel=1,r.log=function(){console&&r.logLevel>0&&r.logLevel<=3&&console.log.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},r.info=function(){console&&r.logLevel>0&&r.logLevel<=2&&console.info.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},r.warn=function(){console&&r.logLevel>0&&r.logLevel<=3&&console.warn.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},r.warnOnce=function(){var a=Array.prototype.slice.call(arguments).join(" ");r._warnedOnce[a]||(r.warn(a),r._warnedOnce[a]=!0)},r.deprecated=function(a,l,f){a[l]=r.chain(function(){r.warnOnce("🔅 deprecated 🔅",f)},a[l])},r.nextId=function(){return r._nextId++},r.indexOf=function(a,l){if(a.indexOf)return a.indexOf(l);for(var f=0;f<a.length;f++)if(a[f]===l)return f;return-1},r.map=function(a,l){if(a.map)return a.map(l);for(var f=[],u=0;u<a.length;u+=1)f.push(l(a[u]));return f},r.topologicalSort=function(a){var l=[],f=[],u=[];for(var c in a)!f[c]&&!u[c]&&r._topologicalSort(c,f,u,a,l);return l},r._topologicalSort=function(a,l,f,u,c){var d=u[a]||[];f[a]=!0;for(var h=0;h<d.length;h+=1){var o=d[h];f[o]||l[o]||r._topologicalSort(o,l,f,u,c)}f[a]=!1,l[a]=!0,c.push(a)},r.chain=function(){for(var a=[],l=0;l<arguments.length;l+=1){var f=arguments[l];f._chained?a.push.apply(a,f._chained):a.push(f)}var u=function(){for(var c,d=new Array(arguments.length),h=0,o=arguments.length;h<o;h++)d[h]=arguments[h];for(h=0;h<a.length;h+=1){var m=a[h].apply(c,d);typeof m<"u"&&(c=m)}return c};return u._chained=a,u},r.chainPathBefore=function(a,l,f){return r.set(a,l,r.chain(f,r.get(a,l)))},r.chainPathAfter=function(a,l,f){return r.set(a,l,r.chain(r.get(a,l),f))},r.setDecomp=function(a){r._decomp=a},r.getDecomp=function(){var a=r._decomp;try{!a&&typeof window<"u"&&(a=window.decomp),!a&&typeof Cl<"u"&&(a=Cl.decomp)}catch{a=null}return a}})()}),(function(t,i){var r={};t.exports=r,(function(){r.create=function(n){var a={min:{x:0,y:0},max:{x:0,y:0}};return n&&r.update(a,n),a},r.update=function(n,a,l){n.min.x=1/0,n.max.x=-1/0,n.min.y=1/0,n.max.y=-1/0;for(var f=0;f<a.length;f++){var u=a[f];u.x>n.max.x&&(n.max.x=u.x),u.x<n.min.x&&(n.min.x=u.x),u.y>n.max.y&&(n.max.y=u.y),u.y<n.min.y&&(n.min.y=u.y)}l&&(l.x>0?n.max.x+=l.x:n.min.x+=l.x,l.y>0?n.max.y+=l.y:n.min.y+=l.y)},r.contains=function(n,a){return a.x>=n.min.x&&a.x<=n.max.x&&a.y>=n.min.y&&a.y<=n.max.y},r.overlaps=function(n,a){return n.min.x<=a.max.x&&n.max.x>=a.min.x&&n.max.y>=a.min.y&&n.min.y<=a.max.y},r.translate=function(n,a){n.min.x+=a.x,n.max.x+=a.x,n.min.y+=a.y,n.max.y+=a.y},r.shift=function(n,a){var l=n.max.x-n.min.x,f=n.max.y-n.min.y;n.min.x=a.x,n.max.x=a.x+l,n.min.y=a.y,n.max.y=a.y+f}})()}),(function(t,i){var r={};t.exports=r,(function(){r.create=function(n,a){return{x:n||0,y:a||0}},r.clone=function(n){return{x:n.x,y:n.y}},r.magnitude=function(n){return Math.sqrt(n.x*n.x+n.y*n.y)},r.magnitudeSquared=function(n){return n.x*n.x+n.y*n.y},r.rotate=function(n,a,l){var f=Math.cos(a),u=Math.sin(a);l||(l={});var c=n.x*f-n.y*u;return l.y=n.x*u+n.y*f,l.x=c,l},r.rotateAbout=function(n,a,l,f){var u=Math.cos(a),c=Math.sin(a);f||(f={});var d=l.x+((n.x-l.x)*u-(n.y-l.y)*c);return f.y=l.y+((n.x-l.x)*c+(n.y-l.y)*u),f.x=d,f},r.normalise=function(n){var a=r.magnitude(n);return a===0?{x:0,y:0}:{x:n.x/a,y:n.y/a}},r.dot=function(n,a){return n.x*a.x+n.y*a.y},r.cross=function(n,a){return n.x*a.y-n.y*a.x},r.cross3=function(n,a,l){return(a.x-n.x)*(l.y-n.y)-(a.y-n.y)*(l.x-n.x)},r.add=function(n,a,l){return l||(l={}),l.x=n.x+a.x,l.y=n.y+a.y,l},r.sub=function(n,a,l){return l||(l={}),l.x=n.x-a.x,l.y=n.y-a.y,l},r.mult=function(n,a){return{x:n.x*a,y:n.y*a}},r.div=function(n,a){return{x:n.x/a,y:n.y/a}},r.perp=function(n,a){return a=a===!0?-1:1,{x:a*-n.y,y:a*n.x}},r.neg=function(n){return{x:-n.x,y:-n.y}},r.angle=function(n,a){return Math.atan2(a.y-n.y,a.x-n.x)},r._temp=[r.create(),r.create(),r.create(),r.create(),r.create(),r.create()]})()}),(function(t,i,r){var n={};t.exports=n;var a=r(2),l=r(0);(function(){n.create=function(f,u){for(var c=[],d=0;d<f.length;d++){var h=f[d],o={x:h.x,y:h.y,index:d,body:u,isInternal:!1};c.push(o)}return c},n.fromPath=function(f,u){var c=/L?\s*([-\d.e]+)[\s,]*([-\d.e]+)*/ig,d=[];return f.replace(c,function(h,o,m){d.push({x:parseFloat(o),y:parseFloat(m)})}),n.create(d,u)},n.centre=function(f){for(var u=n.area(f,!0),c={x:0,y:0},d,h,o,m=0;m<f.length;m++)o=(m+1)%f.length,d=a.cross(f[m],f[o]),h=a.mult(a.add(f[m],f[o]),d),c=a.add(c,h);return a.div(c,6*u)},n.mean=function(f){for(var u={x:0,y:0},c=0;c<f.length;c++)u.x+=f[c].x,u.y+=f[c].y;return a.div(u,f.length)},n.area=function(f,u){for(var c=0,d=f.length-1,h=0;h<f.length;h++)c+=(f[d].x-f[h].x)*(f[d].y+f[h].y),d=h;return u?c/2:Math.abs(c)/2},n.inertia=function(f,u){for(var c=0,d=0,h=f,o,m,g=0;g<h.length;g++)m=(g+1)%h.length,o=Math.abs(a.cross(h[m],h[g])),c+=o*(a.dot(h[m],h[m])+a.dot(h[m],h[g])+a.dot(h[g],h[g])),d+=o;return u/6*(c/d)},n.translate=function(f,u,c){c=typeof c<"u"?c:1;var d=f.length,h=u.x*c,o=u.y*c,m;for(m=0;m<d;m++)f[m].x+=h,f[m].y+=o;return f},n.rotate=function(f,u,c){if(u!==0){var d=Math.cos(u),h=Math.sin(u),o=c.x,m=c.y,g=f.length,p,v,A,b;for(b=0;b<g;b++)p=f[b],v=p.x-o,A=p.y-m,p.x=o+(v*d-A*h),p.y=m+(v*h+A*d);return f}},n.contains=function(f,u){for(var c=u.x,d=u.y,h=f.length,o=f[h-1],m,g=0;g<h;g++){if(m=f[g],(c-o.x)*(m.y-o.y)+(d-o.y)*(o.x-m.x)>0)return!1;o=m}return!0},n.scale=function(f,u,c,d){if(u===1&&c===1)return f;d=d||n.centre(f);for(var h,o,m=0;m<f.length;m++)h=f[m],o=a.sub(h,d),f[m].x=d.x+o.x*u,f[m].y=d.y+o.y*c;return f},n.chamfer=function(f,u,c,d,h){typeof u=="number"?u=[u]:u=u||[8],c=typeof c<"u"?c:-1,d=d||2,h=h||14;for(var o=[],m=0;m<f.length;m++){var g=f[m-1>=0?m-1:f.length-1],p=f[m],v=f[(m+1)%f.length],A=u[m<u.length?m:u.length-1];if(A===0){o.push(p);continue}var b=a.normalise({x:p.y-g.y,y:g.x-p.x}),T=a.normalise({x:v.y-p.y,y:p.x-v.x}),_=Math.sqrt(2*Math.pow(A,2)),y=a.mult(l.clone(b),A),S=a.normalise(a.mult(a.add(b,T),.5)),E=a.sub(p,a.mult(S,_)),x=c;c===-1&&(x=Math.pow(A,.32)*1.75),x=l.clamp(x,d,h),x%2===1&&(x+=1);for(var M=Math.acos(a.dot(b,T)),w=M/x,C=0;C<x;C++)o.push(a.add(a.rotate(y,w*C),E))}return o},n.clockwiseSort=function(f){var u=n.mean(f);return f.sort(function(c,d){return a.angle(u,c)-a.angle(u,d)}),f},n.isConvex=function(f){var u=0,c=f.length,d,h,o,m;if(c<3)return null;for(d=0;d<c;d++)if(h=(d+1)%c,o=(d+2)%c,m=(f[h].x-f[d].x)*(f[o].y-f[h].y),m-=(f[h].y-f[d].y)*(f[o].x-f[h].x),m<0?u|=1:m>0&&(u|=2),u===3)return!1;return u!==0?!0:null},n.hull=function(f){var u=[],c=[],d,h;for(f=f.slice(0),f.sort(function(o,m){var g=o.x-m.x;return g!==0?g:o.y-m.y}),h=0;h<f.length;h+=1){for(d=f[h];c.length>=2&&a.cross3(c[c.length-2],c[c.length-1],d)<=0;)c.pop();c.push(d)}for(h=f.length-1;h>=0;h-=1){for(d=f[h];u.length>=2&&a.cross3(u[u.length-2],u[u.length-1],d)<=0;)u.pop();u.push(d)}return u.pop(),c.pop(),u.concat(c)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(3),l=r(2),f=r(7),u=r(0),c=r(1),d=r(11);(function(){n._timeCorrection=!0,n._inertiaScale=4,n._nextCollidingGroupId=1,n._nextNonCollidingGroupId=-1,n._nextCategory=1,n._baseDelta=1e3/60,n.create=function(o){var m={id:u.nextId(),type:"body",label:"Body",parts:[],plugin:{},angle:0,vertices:a.fromPath("L 0 0 L 40 0 L 40 40 L 0 40"),position:{x:0,y:0},force:{x:0,y:0},torque:0,positionImpulse:{x:0,y:0},constraintImpulse:{x:0,y:0,angle:0},totalContacts:0,speed:0,angularSpeed:0,velocity:{x:0,y:0},angularVelocity:0,isSensor:!1,isStatic:!1,isSleeping:!1,motion:0,sleepThreshold:60,density:.001,restitution:0,friction:.1,frictionStatic:.5,frictionAir:.01,collisionFilter:{category:1,mask:4294967295,group:0},slop:.05,timeScale:1,render:{visible:!0,opacity:1,strokeStyle:null,fillStyle:null,lineWidth:null,sprite:{xScale:1,yScale:1,xOffset:0,yOffset:0}},events:null,bounds:null,chamfer:null,circleRadius:0,positionPrev:null,anglePrev:0,parent:null,axes:null,area:0,mass:0,inertia:0,deltaTime:16.666666666666668,_original:null},g=u.extend(m,o);return h(g,o),g},n.nextGroup=function(o){return o?n._nextNonCollidingGroupId--:n._nextCollidingGroupId++},n.nextCategory=function(){return n._nextCategory=n._nextCategory<<1,n._nextCategory};var h=function(o,m){m=m||{},n.set(o,{bounds:o.bounds||c.create(o.vertices),positionPrev:o.positionPrev||l.clone(o.position),anglePrev:o.anglePrev||o.angle,vertices:o.vertices,parts:o.parts||[o],isStatic:o.isStatic,isSleeping:o.isSleeping,parent:o.parent||o}),a.rotate(o.vertices,o.angle,o.position),d.rotate(o.axes,o.angle),c.update(o.bounds,o.vertices,o.velocity),n.set(o,{axes:m.axes||o.axes,area:m.area||o.area,mass:m.mass||o.mass,inertia:m.inertia||o.inertia});var g=o.isStatic?"#14151f":u.choose(["#f19648","#f5d259","#f55a3c","#063e7b","#ececd1"]),p=o.isStatic?"#555":"#ccc",v=o.isStatic&&o.render.fillStyle===null?1:0;o.render.fillStyle=o.render.fillStyle||g,o.render.strokeStyle=o.render.strokeStyle||p,o.render.lineWidth=o.render.lineWidth||v,o.render.sprite.xOffset+=-(o.bounds.min.x-o.position.x)/(o.bounds.max.x-o.bounds.min.x),o.render.sprite.yOffset+=-(o.bounds.min.y-o.position.y)/(o.bounds.max.y-o.bounds.min.y)};n.set=function(o,m,g){var p;typeof m=="string"&&(p=m,m={},m[p]=g);for(p in m)if(Object.prototype.hasOwnProperty.call(m,p))switch(g=m[p],p){case"isStatic":n.setStatic(o,g);break;case"isSleeping":f.set(o,g);break;case"mass":n.setMass(o,g);break;case"density":n.setDensity(o,g);break;case"inertia":n.setInertia(o,g);break;case"vertices":n.setVertices(o,g);break;case"position":n.setPosition(o,g);break;case"angle":n.setAngle(o,g);break;case"velocity":n.setVelocity(o,g);break;case"angularVelocity":n.setAngularVelocity(o,g);break;case"speed":n.setSpeed(o,g);break;case"angularSpeed":n.setAngularSpeed(o,g);break;case"parts":n.setParts(o,g);break;case"centre":n.setCentre(o,g);break;default:o[p]=g}},n.setStatic=function(o,m){for(var g=0;g<o.parts.length;g++){var p=o.parts[g];m?(p.isStatic||(p._original={restitution:p.restitution,friction:p.friction,mass:p.mass,inertia:p.inertia,density:p.density,inverseMass:p.inverseMass,inverseInertia:p.inverseInertia}),p.restitution=0,p.friction=1,p.mass=p.inertia=p.density=1/0,p.inverseMass=p.inverseInertia=0,p.positionPrev.x=p.position.x,p.positionPrev.y=p.position.y,p.anglePrev=p.angle,p.angularVelocity=0,p.speed=0,p.angularSpeed=0,p.motion=0):p._original&&(p.restitution=p._original.restitution,p.friction=p._original.friction,p.mass=p._original.mass,p.inertia=p._original.inertia,p.density=p._original.density,p.inverseMass=p._original.inverseMass,p.inverseInertia=p._original.inverseInertia,p._original=null),p.isStatic=m}},n.setMass=function(o,m){var g=o.inertia/(o.mass/6);o.inertia=g*(m/6),o.inverseInertia=1/o.inertia,o.mass=m,o.inverseMass=1/o.mass,o.density=o.mass/o.area},n.setDensity=function(o,m){n.setMass(o,m*o.area),o.density=m},n.setInertia=function(o,m){o.inertia=m,o.inverseInertia=1/o.inertia},n.setVertices=function(o,m){m[0].body===o?o.vertices=m:o.vertices=a.create(m,o),o.axes=d.fromVertices(o.vertices),o.area=a.area(o.vertices),n.setMass(o,o.density*o.area);var g=a.centre(o.vertices);a.translate(o.vertices,g,-1),n.setInertia(o,n._inertiaScale*a.inertia(o.vertices,o.mass)),a.translate(o.vertices,o.position),c.update(o.bounds,o.vertices,o.velocity)},n.setParts=function(o,m,g){var p;for(m=m.slice(0),o.parts.length=0,o.parts.push(o),o.parent=o,p=0;p<m.length;p++){var v=m[p];v!==o&&(v.parent=o,o.parts.push(v))}if(o.parts.length!==1){if(g=typeof g<"u"?g:!0,g){var A=[];for(p=0;p<m.length;p++)A=A.concat(m[p].vertices);a.clockwiseSort(A);var b=a.hull(A),T=a.centre(b);n.setVertices(o,b),a.translate(o.vertices,T)}var _=n._totalProperties(o);o.area=_.area,o.parent=o,o.position.x=_.centre.x,o.position.y=_.centre.y,o.positionPrev.x=_.centre.x,o.positionPrev.y=_.centre.y,n.setMass(o,_.mass),n.setInertia(o,_.inertia),n.setPosition(o,_.centre)}},n.setCentre=function(o,m,g){g?(o.positionPrev.x+=m.x,o.positionPrev.y+=m.y,o.position.x+=m.x,o.position.y+=m.y):(o.positionPrev.x=m.x-(o.position.x-o.positionPrev.x),o.positionPrev.y=m.y-(o.position.y-o.positionPrev.y),o.position.x=m.x,o.position.y=m.y)},n.setPosition=function(o,m,g){var p=l.sub(m,o.position);g?(o.positionPrev.x=o.position.x,o.positionPrev.y=o.position.y,o.velocity.x=p.x,o.velocity.y=p.y,o.speed=l.magnitude(p)):(o.positionPrev.x+=p.x,o.positionPrev.y+=p.y);for(var v=0;v<o.parts.length;v++){var A=o.parts[v];A.position.x+=p.x,A.position.y+=p.y,a.translate(A.vertices,p),c.update(A.bounds,A.vertices,o.velocity)}},n.setAngle=function(o,m,g){var p=m-o.angle;g?(o.anglePrev=o.angle,o.angularVelocity=p,o.angularSpeed=Math.abs(p)):o.anglePrev+=p;for(var v=0;v<o.parts.length;v++){var A=o.parts[v];A.angle+=p,a.rotate(A.vertices,p,o.position),d.rotate(A.axes,p),c.update(A.bounds,A.vertices,o.velocity),v>0&&l.rotateAbout(A.position,p,o.position,A.position)}},n.setVelocity=function(o,m){var g=o.deltaTime/n._baseDelta;o.positionPrev.x=o.position.x-m.x*g,o.positionPrev.y=o.position.y-m.y*g,o.velocity.x=(o.position.x-o.positionPrev.x)/g,o.velocity.y=(o.position.y-o.positionPrev.y)/g,o.speed=l.magnitude(o.velocity)},n.getVelocity=function(o){var m=n._baseDelta/o.deltaTime;return{x:(o.position.x-o.positionPrev.x)*m,y:(o.position.y-o.positionPrev.y)*m}},n.getSpeed=function(o){return l.magnitude(n.getVelocity(o))},n.setSpeed=function(o,m){n.setVelocity(o,l.mult(l.normalise(n.getVelocity(o)),m))},n.setAngularVelocity=function(o,m){var g=o.deltaTime/n._baseDelta;o.anglePrev=o.angle-m*g,o.angularVelocity=(o.angle-o.anglePrev)/g,o.angularSpeed=Math.abs(o.angularVelocity)},n.getAngularVelocity=function(o){return(o.angle-o.anglePrev)*n._baseDelta/o.deltaTime},n.getAngularSpeed=function(o){return Math.abs(n.getAngularVelocity(o))},n.setAngularSpeed=function(o,m){n.setAngularVelocity(o,u.sign(n.getAngularVelocity(o))*m)},n.translate=function(o,m,g){n.setPosition(o,l.add(o.position,m),g)},n.rotate=function(o,m,g,p){if(!g)n.setAngle(o,o.angle+m,p);else{var v=Math.cos(m),A=Math.sin(m),b=o.position.x-g.x,T=o.position.y-g.y;n.setPosition(o,{x:g.x+(b*v-T*A),y:g.y+(b*A+T*v)},p),n.setAngle(o,o.angle+m,p)}},n.scale=function(o,m,g,p){var v=0,A=0;p=p||o.position;for(var b=0;b<o.parts.length;b++){var T=o.parts[b];a.scale(T.vertices,m,g,p),T.axes=d.fromVertices(T.vertices),T.area=a.area(T.vertices),n.setMass(T,o.density*T.area),a.translate(T.vertices,{x:-T.position.x,y:-T.position.y}),n.setInertia(T,n._inertiaScale*a.inertia(T.vertices,T.mass)),a.translate(T.vertices,{x:T.position.x,y:T.position.y}),b>0&&(v+=T.area,A+=T.inertia),T.position.x=p.x+(T.position.x-p.x)*m,T.position.y=p.y+(T.position.y-p.y)*g,c.update(T.bounds,T.vertices,o.velocity)}o.parts.length>1&&(o.area=v,o.isStatic||(n.setMass(o,o.density*v),n.setInertia(o,A))),o.circleRadius&&(m===g?o.circleRadius*=m:o.circleRadius=null)},n.update=function(o,m){m=(typeof m<"u"?m:1e3/60)*o.timeScale;var g=m*m,p=n._timeCorrection?m/(o.deltaTime||m):1,v=1-o.frictionAir*(m/u._baseDelta),A=(o.position.x-o.positionPrev.x)*p,b=(o.position.y-o.positionPrev.y)*p;o.velocity.x=A*v+o.force.x/o.mass*g,o.velocity.y=b*v+o.force.y/o.mass*g,o.positionPrev.x=o.position.x,o.positionPrev.y=o.position.y,o.position.x+=o.velocity.x,o.position.y+=o.velocity.y,o.deltaTime=m,o.angularVelocity=(o.angle-o.anglePrev)*v*p+o.torque/o.inertia*g,o.anglePrev=o.angle,o.angle+=o.angularVelocity;for(var T=0;T<o.parts.length;T++){var _=o.parts[T];a.translate(_.vertices,o.velocity),T>0&&(_.position.x+=o.velocity.x,_.position.y+=o.velocity.y),o.angularVelocity!==0&&(a.rotate(_.vertices,o.angularVelocity,o.position),d.rotate(_.axes,o.angularVelocity),T>0&&l.rotateAbout(_.position,o.angularVelocity,o.position,_.position)),c.update(_.bounds,_.vertices,o.velocity)}},n.updateVelocities=function(o){var m=n._baseDelta/o.deltaTime,g=o.velocity;g.x=(o.position.x-o.positionPrev.x)*m,g.y=(o.position.y-o.positionPrev.y)*m,o.speed=Math.sqrt(g.x*g.x+g.y*g.y),o.angularVelocity=(o.angle-o.anglePrev)*m,o.angularSpeed=Math.abs(o.angularVelocity)},n.applyForce=function(o,m,g){var p={x:m.x-o.position.x,y:m.y-o.position.y};o.force.x+=g.x,o.force.y+=g.y,o.torque+=p.x*g.y-p.y*g.x},n._totalProperties=function(o){for(var m={mass:0,area:0,inertia:0,centre:{x:0,y:0}},g=o.parts.length===1?0:1;g<o.parts.length;g++){var p=o.parts[g],v=p.mass!==1/0?p.mass:1;m.mass+=v,m.area+=p.area,m.inertia+=p.inertia,m.centre=l.add(m.centre,l.mult(p.position,v))}return m.centre=l.div(m.centre,m.mass),m}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(0);(function(){n.on=function(l,f,u){for(var c=f.split(" "),d,h=0;h<c.length;h++)d=c[h],l.events=l.events||{},l.events[d]=l.events[d]||[],l.events[d].push(u);return u},n.off=function(l,f,u){if(!f){l.events={};return}typeof f=="function"&&(u=f,f=a.keys(l.events).join(" "));for(var c=f.split(" "),d=0;d<c.length;d++){var h=l.events[c[d]],o=[];if(u&&h)for(var m=0;m<h.length;m++)h[m]!==u&&o.push(h[m]);l.events[c[d]]=o}},n.trigger=function(l,f,u){var c,d,h,o,m=l.events;if(m&&a.keys(m).length>0){u||(u={}),c=f.split(" ");for(var g=0;g<c.length;g++)if(d=c[g],h=m[d],h){o=a.clone(u,!1),o.name=d,o.source=l;for(var p=0;p<h.length;p++)h[p].apply(l,[o])}}}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(5),l=r(0),f=r(1),u=r(4);(function(){n.create=function(c){return l.extend({id:l.nextId(),type:"composite",parent:null,isModified:!1,bodies:[],constraints:[],composites:[],label:"Composite",plugin:{},cache:{allBodies:null,allConstraints:null,allComposites:null}},c)},n.setModified=function(c,d,h,o){if(c.isModified=d,d&&c.cache&&(c.cache.allBodies=null,c.cache.allConstraints=null,c.cache.allComposites=null),h&&c.parent&&n.setModified(c.parent,d,h,o),o)for(var m=0;m<c.composites.length;m++){var g=c.composites[m];n.setModified(g,d,h,o)}},n.add=function(c,d){var h=[].concat(d);a.trigger(c,"beforeAdd",{object:d});for(var o=0;o<h.length;o++){var m=h[o];switch(m.type){case"body":if(m.parent!==m){l.warn("Composite.add: skipped adding a compound body part (you must add its parent instead)");break}n.addBody(c,m);break;case"constraint":n.addConstraint(c,m);break;case"composite":n.addComposite(c,m);break;case"mouseConstraint":n.addConstraint(c,m.constraint);break}}return a.trigger(c,"afterAdd",{object:d}),c},n.remove=function(c,d,h){var o=[].concat(d);a.trigger(c,"beforeRemove",{object:d});for(var m=0;m<o.length;m++){var g=o[m];switch(g.type){case"body":n.removeBody(c,g,h);break;case"constraint":n.removeConstraint(c,g,h);break;case"composite":n.removeComposite(c,g,h);break;case"mouseConstraint":n.removeConstraint(c,g.constraint);break}}return a.trigger(c,"afterRemove",{object:d}),c},n.addComposite=function(c,d){return c.composites.push(d),d.parent=c,n.setModified(c,!0,!0,!1),c},n.removeComposite=function(c,d,h){var o=l.indexOf(c.composites,d);if(o!==-1){var m=n.allBodies(d);n.removeCompositeAt(c,o);for(var g=0;g<m.length;g++)m[g].sleepCounter=0}if(h)for(var g=0;g<c.composites.length;g++)n.removeComposite(c.composites[g],d,!0);return c},n.removeCompositeAt=function(c,d){return c.composites.splice(d,1),n.setModified(c,!0,!0,!1),c},n.addBody=function(c,d){return c.bodies.push(d),n.setModified(c,!0,!0,!1),c},n.removeBody=function(c,d,h){var o=l.indexOf(c.bodies,d);if(o!==-1&&(n.removeBodyAt(c,o),d.sleepCounter=0),h)for(var m=0;m<c.composites.length;m++)n.removeBody(c.composites[m],d,!0);return c},n.removeBodyAt=function(c,d){return c.bodies.splice(d,1),n.setModified(c,!0,!0,!1),c},n.addConstraint=function(c,d){return c.constraints.push(d),n.setModified(c,!0,!0,!1),c},n.removeConstraint=function(c,d,h){var o=l.indexOf(c.constraints,d);if(o!==-1&&n.removeConstraintAt(c,o),h)for(var m=0;m<c.composites.length;m++)n.removeConstraint(c.composites[m],d,!0);return c},n.removeConstraintAt=function(c,d){return c.constraints.splice(d,1),n.setModified(c,!0,!0,!1),c},n.clear=function(c,d,h){if(h)for(var o=0;o<c.composites.length;o++)n.clear(c.composites[o],d,!0);return d?c.bodies=c.bodies.filter(function(m){return m.isStatic}):c.bodies.length=0,c.constraints.length=0,c.composites.length=0,n.setModified(c,!0,!0,!1),c},n.allBodies=function(c){if(c.cache&&c.cache.allBodies)return c.cache.allBodies;for(var d=[].concat(c.bodies),h=0;h<c.composites.length;h++)d=d.concat(n.allBodies(c.composites[h]));return c.cache&&(c.cache.allBodies=d),d},n.allConstraints=function(c){if(c.cache&&c.cache.allConstraints)return c.cache.allConstraints;for(var d=[].concat(c.constraints),h=0;h<c.composites.length;h++)d=d.concat(n.allConstraints(c.composites[h]));return c.cache&&(c.cache.allConstraints=d),d},n.allComposites=function(c){if(c.cache&&c.cache.allComposites)return c.cache.allComposites;for(var d=[].concat(c.composites),h=0;h<c.composites.length;h++)d=d.concat(n.allComposites(c.composites[h]));return c.cache&&(c.cache.allComposites=d),d},n.get=function(c,d,h){var o,m;switch(h){case"body":o=n.allBodies(c);break;case"constraint":o=n.allConstraints(c);break;case"composite":o=n.allComposites(c).concat(c);break}return o?(m=o.filter(function(g){return g.id.toString()===d.toString()}),m.length===0?null:m[0]):null},n.move=function(c,d,h){return n.remove(c,d),n.add(h,d),c},n.rebase=function(c){for(var d=n.allBodies(c).concat(n.allConstraints(c)).concat(n.allComposites(c)),h=0;h<d.length;h++)d[h].id=l.nextId();return c},n.translate=function(c,d,h){for(var o=h?n.allBodies(c):c.bodies,m=0;m<o.length;m++)u.translate(o[m],d);return c},n.rotate=function(c,d,h,o){for(var m=Math.cos(d),g=Math.sin(d),p=o?n.allBodies(c):c.bodies,v=0;v<p.length;v++){var A=p[v],b=A.position.x-h.x,T=A.position.y-h.y;u.setPosition(A,{x:h.x+(b*m-T*g),y:h.y+(b*g+T*m)}),u.rotate(A,d)}return c},n.scale=function(c,d,h,o,m){for(var g=m?n.allBodies(c):c.bodies,p=0;p<g.length;p++){var v=g[p],A=v.position.x-o.x,b=v.position.y-o.y;u.setPosition(v,{x:o.x+A*d,y:o.y+b*h}),u.scale(v,d,h)}return c},n.bounds=function(c){for(var d=n.allBodies(c),h=[],o=0;o<d.length;o+=1){var m=d[o];h.push(m.bounds.min,m.bounds.max)}return f.create(h)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(4),l=r(5),f=r(0);(function(){n._motionWakeThreshold=.18,n._motionSleepThreshold=.08,n._minBias=.9,n.update=function(u,c){for(var d=c/f._baseDelta,h=n._motionSleepThreshold,o=0;o<u.length;o++){var m=u[o],g=a.getSpeed(m),p=a.getAngularSpeed(m),v=g*g+p*p;if(m.force.x!==0||m.force.y!==0){n.set(m,!1);continue}var A=Math.min(m.motion,v),b=Math.max(m.motion,v);m.motion=n._minBias*A+(1-n._minBias)*b,m.sleepThreshold>0&&m.motion<h?(m.sleepCounter+=1,m.sleepCounter>=m.sleepThreshold/d&&n.set(m,!0)):m.sleepCounter>0&&(m.sleepCounter-=1)}},n.afterCollisions=function(u){for(var c=n._motionSleepThreshold,d=0;d<u.length;d++){var h=u[d];if(h.isActive){var o=h.collision,m=o.bodyA.parent,g=o.bodyB.parent;if(!(m.isSleeping&&g.isSleeping||m.isStatic||g.isStatic)&&(m.isSleeping||g.isSleeping)){var p=m.isSleeping&&!m.isStatic?m:g,v=p===m?g:m;!p.isStatic&&v.motion>c&&n.set(p,!1)}}}},n.set=function(u,c){var d=u.isSleeping;c?(u.isSleeping=!0,u.sleepCounter=u.sleepThreshold,u.positionImpulse.x=0,u.positionImpulse.y=0,u.positionPrev.x=u.position.x,u.positionPrev.y=u.position.y,u.anglePrev=u.angle,u.speed=0,u.angularSpeed=0,u.motion=0,d||l.trigger(u,"sleepStart")):(u.isSleeping=!1,u.sleepCounter=0,d&&l.trigger(u,"sleepEnd"))}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(3),l=r(9);(function(){var f=[],u={overlap:0,axis:null},c={overlap:0,axis:null};n.create=function(d,h){return{pair:null,collided:!1,bodyA:d,bodyB:h,parentA:d.parent,parentB:h.parent,depth:0,normal:{x:0,y:0},tangent:{x:0,y:0},penetration:{x:0,y:0},supports:[null,null],supportCount:0}},n.collides=function(d,h,o){if(n._overlapAxes(u,d.vertices,h.vertices,d.axes),u.overlap<=0||(n._overlapAxes(c,h.vertices,d.vertices,h.axes),c.overlap<=0))return null;var m=o&&o.table[l.id(d,h)],g;m?g=m.collision:(g=n.create(d,h),g.collided=!0,g.bodyA=d.id<h.id?d:h,g.bodyB=d.id<h.id?h:d,g.parentA=g.bodyA.parent,g.parentB=g.bodyB.parent),d=g.bodyA,h=g.bodyB;var p;u.overlap<c.overlap?p=u:p=c;var v=g.normal,A=g.tangent,b=g.penetration,T=g.supports,_=p.overlap,y=p.axis,S=y.x,E=y.y,x=h.position.x-d.position.x,M=h.position.y-d.position.y;S*x+E*M>=0&&(S=-S,E=-E),v.x=S,v.y=E,A.x=-E,A.y=S,b.x=S*_,b.y=E*_,g.depth=_;var w=n._findSupports(d,h,v,1),C=0;if(a.contains(d.vertices,w[0])&&(T[C++]=w[0]),a.contains(d.vertices,w[1])&&(T[C++]=w[1]),C<2){var D=n._findSupports(h,d,v,-1);a.contains(h.vertices,D[0])&&(T[C++]=D[0]),C<2&&a.contains(h.vertices,D[1])&&(T[C++]=D[1])}return C===0&&(T[C++]=w[0]),g.supportCount=C,g},n._overlapAxes=function(d,h,o,m){var g=h.length,p=o.length,v=h[0].x,A=h[0].y,b=o[0].x,T=o[0].y,_=m.length,y=Number.MAX_VALUE,S=0,E,x,M,w,C,D;for(C=0;C<_;C++){var B=m[C],I=B.x,O=B.y,U=v*I+A*O,F=b*I+T*O,N=U,V=F;for(D=1;D<g;D+=1)w=h[D].x*I+h[D].y*O,w>N?N=w:w<U&&(U=w);for(D=1;D<p;D+=1)w=o[D].x*I+o[D].y*O,w>V?V=w:w<F&&(F=w);if(x=N-F,M=V-U,E=x<M?x:M,E<y&&(y=E,S=C,E<=0))break}d.axis=m[S],d.overlap=y},n._findSupports=function(d,h,o,m){var g=h.vertices,p=g.length,v=d.position.x,A=d.position.y,b=o.x*m,T=o.y*m,_=g[0],y=_,S=b*(v-y.x)+T*(A-y.y),E,x,M;for(M=1;M<p;M+=1)y=g[M],x=b*(v-y.x)+T*(A-y.y),x<S&&(S=x,_=y);return E=g[(p+_.index-1)%p],S=b*(v-E.x)+T*(A-E.y),y=g[(_.index+1)%p],b*(v-y.x)+T*(A-y.y)<S?(f[0]=_,f[1]=y,f):(f[0]=_,f[1]=E,f)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(16);(function(){n.create=function(l,f){var u=l.bodyA,c=l.bodyB,d={id:n.id(u,c),bodyA:u,bodyB:c,collision:l,contacts:[a.create(),a.create()],contactCount:0,separation:0,isActive:!0,isSensor:u.isSensor||c.isSensor,timeCreated:f,timeUpdated:f,inverseMass:0,friction:0,frictionStatic:0,restitution:0,slop:0};return n.update(d,l,f),d},n.update=function(l,f,u){var c=f.supports,d=f.supportCount,h=l.contacts,o=f.parentA,m=f.parentB;l.isActive=!0,l.timeUpdated=u,l.collision=f,l.separation=f.depth,l.inverseMass=o.inverseMass+m.inverseMass,l.friction=o.friction<m.friction?o.friction:m.friction,l.frictionStatic=o.frictionStatic>m.frictionStatic?o.frictionStatic:m.frictionStatic,l.restitution=o.restitution>m.restitution?o.restitution:m.restitution,l.slop=o.slop>m.slop?o.slop:m.slop,l.contactCount=d,f.pair=l;var g=c[0],p=h[0],v=c[1],A=h[1];(A.vertex===g||p.vertex===v)&&(h[1]=p,h[0]=p=A,A=h[1]),p.vertex=g,A.vertex=v},n.setActive=function(l,f,u){f?(l.isActive=!0,l.timeUpdated=u):(l.isActive=!1,l.contactCount=0)},n.id=function(l,f){return l.id<f.id?l.id.toString(36)+":"+f.id.toString(36):f.id.toString(36)+":"+l.id.toString(36)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(3),l=r(2),f=r(7),u=r(1),c=r(11),d=r(0);(function(){n._warming=.4,n._torqueDampen=1,n._minLength=1e-6,n.create=function(h){var o=h;o.bodyA&&!o.pointA&&(o.pointA={x:0,y:0}),o.bodyB&&!o.pointB&&(o.pointB={x:0,y:0});var m=o.bodyA?l.add(o.bodyA.position,o.pointA):o.pointA,g=o.bodyB?l.add(o.bodyB.position,o.pointB):o.pointB,p=l.magnitude(l.sub(m,g));o.length=typeof o.length<"u"?o.length:p,o.id=o.id||d.nextId(),o.label=o.label||"Constraint",o.type="constraint",o.stiffness=o.stiffness||(o.length>0?1:.7),o.damping=o.damping||0,o.angularStiffness=o.angularStiffness||0,o.angleA=o.bodyA?o.bodyA.angle:o.angleA,o.angleB=o.bodyB?o.bodyB.angle:o.angleB,o.plugin={};var v={visible:!0,lineWidth:2,strokeStyle:"#ffffff",type:"line",anchors:!0};return o.length===0&&o.stiffness>.1?(v.type="pin",v.anchors=!1):o.stiffness<.9&&(v.type="spring"),o.render=d.extend(v,o.render),o},n.preSolveAll=function(h){for(var o=0;o<h.length;o+=1){var m=h[o],g=m.constraintImpulse;m.isStatic||g.x===0&&g.y===0&&g.angle===0||(m.position.x+=g.x,m.position.y+=g.y,m.angle+=g.angle)}},n.solveAll=function(h,o){for(var m=d.clamp(o/d._baseDelta,0,1),g=0;g<h.length;g+=1){var p=h[g],v=!p.bodyA||p.bodyA&&p.bodyA.isStatic,A=!p.bodyB||p.bodyB&&p.bodyB.isStatic;(v||A)&&n.solve(h[g],m)}for(g=0;g<h.length;g+=1)p=h[g],v=!p.bodyA||p.bodyA&&p.bodyA.isStatic,A=!p.bodyB||p.bodyB&&p.bodyB.isStatic,!v&&!A&&n.solve(h[g],m)},n.solve=function(h,o){var m=h.bodyA,g=h.bodyB,p=h.pointA,v=h.pointB;if(!(!m&&!g)){m&&!m.isStatic&&(l.rotate(p,m.angle-h.angleA,p),h.angleA=m.angle),g&&!g.isStatic&&(l.rotate(v,g.angle-h.angleB,v),h.angleB=g.angle);var A=p,b=v;if(m&&(A=l.add(m.position,p)),g&&(b=l.add(g.position,v)),!(!A||!b)){var T=l.sub(A,b),_=l.magnitude(T);_<n._minLength&&(_=n._minLength);var y=(_-h.length)/_,S=h.stiffness>=1||h.length===0,E=S?h.stiffness*o:h.stiffness*o*o,x=h.damping*o,M=l.mult(T,y*E),w=(m?m.inverseMass:0)+(g?g.inverseMass:0),C=(m?m.inverseInertia:0)+(g?g.inverseInertia:0),D=w+C,B,I,O,U,F;if(x>0){var N=l.create();O=l.div(T,_),F=l.sub(g&&l.sub(g.position,g.positionPrev)||N,m&&l.sub(m.position,m.positionPrev)||N),U=l.dot(O,F)}m&&!m.isStatic&&(I=m.inverseMass/w,m.constraintImpulse.x-=M.x*I,m.constraintImpulse.y-=M.y*I,m.position.x-=M.x*I,m.position.y-=M.y*I,x>0&&(m.positionPrev.x-=x*O.x*U*I,m.positionPrev.y-=x*O.y*U*I),B=l.cross(p,M)/D*n._torqueDampen*m.inverseInertia*(1-h.angularStiffness),m.constraintImpulse.angle-=B,m.angle-=B),g&&!g.isStatic&&(I=g.inverseMass/w,g.constraintImpulse.x+=M.x*I,g.constraintImpulse.y+=M.y*I,g.position.x+=M.x*I,g.position.y+=M.y*I,x>0&&(g.positionPrev.x+=x*O.x*U*I,g.positionPrev.y+=x*O.y*U*I),B=l.cross(v,M)/D*n._torqueDampen*g.inverseInertia*(1-h.angularStiffness),g.constraintImpulse.angle+=B,g.angle+=B)}}},n.postSolveAll=function(h){for(var o=0;o<h.length;o++){var m=h[o],g=m.constraintImpulse;if(!(m.isStatic||g.x===0&&g.y===0&&g.angle===0)){f.set(m,!1);for(var p=0;p<m.parts.length;p++){var v=m.parts[p];a.translate(v.vertices,g),p>0&&(v.position.x+=g.x,v.position.y+=g.y),g.angle!==0&&(a.rotate(v.vertices,g.angle,m.position),c.rotate(v.axes,g.angle),p>0&&l.rotateAbout(v.position,g.angle,m.position,v.position)),u.update(v.bounds,v.vertices,m.velocity)}g.angle*=n._warming,g.x*=n._warming,g.y*=n._warming}}},n.pointAWorld=function(h){return{x:(h.bodyA?h.bodyA.position.x:0)+(h.pointA?h.pointA.x:0),y:(h.bodyA?h.bodyA.position.y:0)+(h.pointA?h.pointA.y:0)}},n.pointBWorld=function(h){return{x:(h.bodyB?h.bodyB.position.x:0)+(h.pointB?h.pointB.x:0),y:(h.bodyB?h.bodyB.position.y:0)+(h.pointB?h.pointB.y:0)}},n.currentLength=function(h){var o=(h.bodyA?h.bodyA.position.x:0)+(h.pointA?h.pointA.x:0),m=(h.bodyA?h.bodyA.position.y:0)+(h.pointA?h.pointA.y:0),g=(h.bodyB?h.bodyB.position.x:0)+(h.pointB?h.pointB.x:0),p=(h.bodyB?h.bodyB.position.y:0)+(h.pointB?h.pointB.y:0),v=o-g,A=m-p;return Math.sqrt(v*v+A*A)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(2),l=r(0);(function(){n.fromVertices=function(f){for(var u={},c=0;c<f.length;c++){var d=(c+1)%f.length,h=a.normalise({x:f[d].y-f[c].y,y:f[c].x-f[d].x}),o=h.y===0?1/0:h.x/h.y;o=o.toFixed(3).toString(),u[o]=h}return l.values(u)},n.rotate=function(f,u){if(u!==0)for(var c=Math.cos(u),d=Math.sin(u),h=0;h<f.length;h++){var o=f[h],m;m=o.x*c-o.y*d,o.y=o.x*d+o.y*c,o.x=m}}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(3),l=r(0),f=r(4),u=r(1),c=r(2);(function(){n.rectangle=function(d,h,o,m,g){g=g||{};var p={label:"Rectangle Body",position:{x:d,y:h},vertices:a.fromPath("L 0 0 L "+o+" 0 L "+o+" "+m+" L 0 "+m)};if(g.chamfer){var v=g.chamfer;p.vertices=a.chamfer(p.vertices,v.radius,v.quality,v.qualityMin,v.qualityMax),delete g.chamfer}return f.create(l.extend({},p,g))},n.trapezoid=function(d,h,o,m,g,p){p=p||{},g>=1&&l.warn("Bodies.trapezoid: slope parameter must be < 1."),g*=.5;var v=(1-g*2)*o,A=o*g,b=A+v,T=b+A,_;g<.5?_="L 0 0 L "+A+" "+-m+" L "+b+" "+-m+" L "+T+" 0":_="L 0 0 L "+b+" "+-m+" L "+T+" 0";var y={label:"Trapezoid Body",position:{x:d,y:h},vertices:a.fromPath(_)};if(p.chamfer){var S=p.chamfer;y.vertices=a.chamfer(y.vertices,S.radius,S.quality,S.qualityMin,S.qualityMax),delete p.chamfer}return f.create(l.extend({},y,p))},n.circle=function(d,h,o,m,g){m=m||{};var p={label:"Circle Body",circleRadius:o};g=g||25;var v=Math.ceil(Math.max(10,Math.min(g,o)));return v%2===1&&(v+=1),n.polygon(d,h,v,o,l.extend({},p,m))},n.polygon=function(d,h,o,m,g){if(g=g||{},o<3)return n.circle(d,h,m,g);for(var p=2*Math.PI/o,v="",A=p*.5,b=0;b<o;b+=1){var T=A+b*p,_=Math.cos(T)*m,y=Math.sin(T)*m;v+="L "+_.toFixed(3)+" "+y.toFixed(3)+" "}var S={label:"Polygon Body",position:{x:d,y:h},vertices:a.fromPath(v)};if(g.chamfer){var E=g.chamfer;S.vertices=a.chamfer(S.vertices,E.radius,E.quality,E.qualityMin,E.qualityMax),delete g.chamfer}return f.create(l.extend({},S,g))},n.fromVertices=function(d,h,o,m,g,p,v,A){var b=l.getDecomp(),T,_,y,S,E,x,M,w,C,D,B;for(T=!!(b&&b.quickDecomp),m=m||{},y=[],g=typeof g<"u"?g:!1,p=typeof p<"u"?p:.01,v=typeof v<"u"?v:10,A=typeof A<"u"?A:.01,l.isArray(o[0])||(o=[o]),D=0;D<o.length;D+=1)if(x=o[D],S=a.isConvex(x),E=!S,E&&!T&&l.warnOnce("Bodies.fromVertices: Install the 'poly-decomp' library and use Common.setDecomp or provide 'decomp' as a global to decompose concave vertices."),S||!T)S?x=a.clockwiseSort(x):x=a.hull(x),y.push({position:{x:d,y:h},vertices:x});else{var I=x.map(function(q){return[q.x,q.y]});b.makeCCW(I),p!==!1&&b.removeCollinearPoints(I,p),A!==!1&&b.removeDuplicatePoints&&b.removeDuplicatePoints(I,A);var O=b.quickDecomp(I);for(M=0;M<O.length;M++){var U=O[M],F=U.map(function(q){return{x:q[0],y:q[1]}});v>0&&a.area(F)<v||y.push({position:a.centre(F),vertices:F})}}for(M=0;M<y.length;M++)y[M]=f.create(l.extend(y[M],m));if(g){var N=5;for(M=0;M<y.length;M++){var V=y[M];for(w=M+1;w<y.length;w++){var k=y[w];if(u.overlaps(V.bounds,k.bounds)){var ne=V.vertices,fe=k.vertices;for(C=0;C<V.vertices.length;C++)for(B=0;B<k.vertices.length;B++){var le=c.magnitudeSquared(c.sub(ne[(C+1)%ne.length],fe[B])),Pe=c.magnitudeSquared(c.sub(ne[C],fe[(B+1)%fe.length]));le<N&&Pe<N&&(ne[C].isInternal=!0,fe[B].isInternal=!0)}}}}}return y.length>1?(_=f.create(l.extend({parts:y.slice(0)},m)),f.setPosition(_,{x:d,y:h}),_):y[0]}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(0),l=r(8);(function(){n.create=function(f){var u={bodies:[],collisions:[],pairs:null};return a.extend(u,f)},n.setBodies=function(f,u){f.bodies=u.slice(0)},n.clear=function(f){f.bodies=[],f.collisions=[]},n.collisions=function(f){var u=f.pairs,c=f.bodies,d=c.length,h=n.canCollide,o=l.collides,m=f.collisions,g=0,p,v;for(c.sort(n._compareBoundsX),p=0;p<d;p++){var A=c[p],b=A.bounds,T=A.bounds.max.x,_=A.bounds.max.y,y=A.bounds.min.y,S=A.isStatic||A.isSleeping,E=A.parts.length,x=E===1;for(v=p+1;v<d;v++){var M=c[v],w=M.bounds;if(w.min.x>T)break;if(!(_<w.min.y||y>w.max.y)&&!(S&&(M.isStatic||M.isSleeping))&&h(A.collisionFilter,M.collisionFilter)){var C=M.parts.length;if(x&&C===1){var D=o(A,M,u);D&&(m[g++]=D)}else for(var B=E>1?1:0,I=C>1?1:0,O=B;O<E;O++)for(var U=A.parts[O],b=U.bounds,F=I;F<C;F++){var N=M.parts[F],w=N.bounds;if(!(b.min.x>w.max.x||b.max.x<w.min.x||b.max.y<w.min.y||b.min.y>w.max.y)){var D=o(U,N,u);D&&(m[g++]=D)}}}}}return m.length!==g&&(m.length=g),m},n.canCollide=function(f,u){return f.group===u.group&&f.group!==0?f.group>0:(f.mask&u.category)!==0&&(u.mask&f.category)!==0},n._compareBoundsX=function(f,u){return f.bounds.min.x-u.bounds.min.x}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(0);(function(){n.create=function(l){var f={};return l||a.log("Mouse.create: element was undefined, defaulting to document.body","warn"),f.element=l||document.body,f.absolute={x:0,y:0},f.position={x:0,y:0},f.mousedownPosition={x:0,y:0},f.mouseupPosition={x:0,y:0},f.offset={x:0,y:0},f.scale={x:1,y:1},f.wheelDelta=0,f.button=-1,f.pixelRatio=parseInt(f.element.getAttribute("data-pixel-ratio"),10)||1,f.sourceEvents={mousemove:null,mousedown:null,mouseup:null,mousewheel:null},f.mousemove=function(u){var c=n._getRelativeMousePosition(u,f.element,f.pixelRatio),d=u.changedTouches;d&&(f.button=0,u.preventDefault()),f.absolute.x=c.x,f.absolute.y=c.y,f.position.x=f.absolute.x*f.scale.x+f.offset.x,f.position.y=f.absolute.y*f.scale.y+f.offset.y,f.sourceEvents.mousemove=u},f.mousedown=function(u){var c=n._getRelativeMousePosition(u,f.element,f.pixelRatio),d=u.changedTouches;d?(f.button=0,u.preventDefault()):f.button=u.button,f.absolute.x=c.x,f.absolute.y=c.y,f.position.x=f.absolute.x*f.scale.x+f.offset.x,f.position.y=f.absolute.y*f.scale.y+f.offset.y,f.mousedownPosition.x=f.position.x,f.mousedownPosition.y=f.position.y,f.sourceEvents.mousedown=u},f.mouseup=function(u){var c=n._getRelativeMousePosition(u,f.element,f.pixelRatio),d=u.changedTouches;d&&u.preventDefault(),f.button=-1,f.absolute.x=c.x,f.absolute.y=c.y,f.position.x=f.absolute.x*f.scale.x+f.offset.x,f.position.y=f.absolute.y*f.scale.y+f.offset.y,f.mouseupPosition.x=f.position.x,f.mouseupPosition.y=f.position.y,f.sourceEvents.mouseup=u},f.mousewheel=function(u){f.wheelDelta=Math.max(-1,Math.min(1,u.wheelDelta||-u.detail)),u.preventDefault(),f.sourceEvents.mousewheel=u},n.setElement(f,f.element),f},n.setElement=function(l,f){l.element=f,f.addEventListener("mousemove",l.mousemove,{passive:!0}),f.addEventListener("mousedown",l.mousedown,{passive:!0}),f.addEventListener("mouseup",l.mouseup,{passive:!0}),f.addEventListener("wheel",l.mousewheel,{passive:!1}),f.addEventListener("touchmove",l.mousemove,{passive:!1}),f.addEventListener("touchstart",l.mousedown,{passive:!1}),f.addEventListener("touchend",l.mouseup,{passive:!1})},n.clearSourceEvents=function(l){l.sourceEvents.mousemove=null,l.sourceEvents.mousedown=null,l.sourceEvents.mouseup=null,l.sourceEvents.mousewheel=null,l.wheelDelta=0},n.setOffset=function(l,f){l.offset.x=f.x,l.offset.y=f.y,l.position.x=l.absolute.x*l.scale.x+l.offset.x,l.position.y=l.absolute.y*l.scale.y+l.offset.y},n.setScale=function(l,f){l.scale.x=f.x,l.scale.y=f.y,l.position.x=l.absolute.x*l.scale.x+l.offset.x,l.position.y=l.absolute.y*l.scale.y+l.offset.y},n._getRelativeMousePosition=function(l,f,u){var c=f.getBoundingClientRect(),d=document.documentElement||document.body.parentNode||document.body,h=window.pageXOffset!==void 0?window.pageXOffset:d.scrollLeft,o=window.pageYOffset!==void 0?window.pageYOffset:d.scrollTop,m=l.changedTouches,g,p;return m?(g=m[0].pageX-c.left-h,p=m[0].pageY-c.top-o):(g=l.pageX-c.left-h,p=l.pageY-c.top-o),{x:g/(f.clientWidth/(f.width||f.clientWidth)*u),y:p/(f.clientHeight/(f.height||f.clientHeight)*u)}}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(0);(function(){n._registry={},n.register=function(l){if(n.isPlugin(l)||a.warn("Plugin.register:",n.toString(l),"does not implement all required fields."),l.name in n._registry){var f=n._registry[l.name],u=n.versionParse(l.version).number,c=n.versionParse(f.version).number;u>c?(a.warn("Plugin.register:",n.toString(f),"was upgraded to",n.toString(l)),n._registry[l.name]=l):u<c?a.warn("Plugin.register:",n.toString(f),"can not be downgraded to",n.toString(l)):l!==f&&a.warn("Plugin.register:",n.toString(l),"is already registered to different plugin object")}else n._registry[l.name]=l;return l},n.resolve=function(l){return n._registry[n.dependencyParse(l).name]},n.toString=function(l){return typeof l=="string"?l:(l.name||"anonymous")+"@"+(l.version||l.range||"0.0.0")},n.isPlugin=function(l){return l&&l.name&&l.version&&l.install},n.isUsed=function(l,f){return l.used.indexOf(f)>-1},n.isFor=function(l,f){var u=l.for&&n.dependencyParse(l.for);return!l.for||f.name===u.name&&n.versionSatisfies(f.version,u.range)},n.use=function(l,f){if(l.uses=(l.uses||[]).concat(f||[]),l.uses.length===0){a.warn("Plugin.use:",n.toString(l),"does not specify any dependencies to install.");return}for(var u=n.dependencies(l),c=a.topologicalSort(u),d=[],h=0;h<c.length;h+=1)if(c[h]!==l.name){var o=n.resolve(c[h]);if(!o){d.push("❌ "+c[h]);continue}n.isUsed(l,o.name)||(n.isFor(o,l)||(a.warn("Plugin.use:",n.toString(o),"is for",o.for,"but installed on",n.toString(l)+"."),o._warned=!0),o.install?o.install(l):(a.warn("Plugin.use:",n.toString(o),"does not specify an install function."),o._warned=!0),o._warned?(d.push("🔶 "+n.toString(o)),delete o._warned):d.push("✅ "+n.toString(o)),l.used.push(o.name))}d.length>0&&a.info(d.join("  "))},n.dependencies=function(l,f){var u=n.dependencyParse(l),c=u.name;if(f=f||{},!(c in f)){l=n.resolve(l)||l,f[c]=a.map(l.uses||[],function(h){n.isPlugin(h)&&n.register(h);var o=n.dependencyParse(h),m=n.resolve(h);return m&&!n.versionSatisfies(m.version,o.range)?(a.warn("Plugin.dependencies:",n.toString(m),"does not satisfy",n.toString(o),"used by",n.toString(u)+"."),m._warned=!0,l._warned=!0):m||(a.warn("Plugin.dependencies:",n.toString(h),"used by",n.toString(u),"could not be resolved."),l._warned=!0),o.name});for(var d=0;d<f[c].length;d+=1)n.dependencies(f[c][d],f);return f}},n.dependencyParse=function(l){if(a.isString(l)){var f=/^[\w-]+(@(\*|[\^~]?\d+\.\d+\.\d+(-[0-9A-Za-z-+]+)?))?$/;return f.test(l)||a.warn("Plugin.dependencyParse:",l,"is not a valid dependency string."),{name:l.split("@")[0],range:l.split("@")[1]||"*"}}return{name:l.name,range:l.range||l.version}},n.versionParse=function(l){var f=/^(\*)|(\^|~|>=|>)?\s*((\d+)\.(\d+)\.(\d+))(-[0-9A-Za-z-+]+)?$/;f.test(l)||a.warn("Plugin.versionParse:",l,"is not a valid version or range.");var u=f.exec(l),c=Number(u[4]),d=Number(u[5]),h=Number(u[6]);return{isRange:!!(u[1]||u[2]),version:u[3],range:l,operator:u[1]||u[2]||"",major:c,minor:d,patch:h,parts:[c,d,h],prerelease:u[7],number:c*1e8+d*1e4+h}},n.versionSatisfies=function(l,f){f=f||"*";var u=n.versionParse(f),c=n.versionParse(l);if(u.isRange){if(u.operator==="*"||l==="*")return!0;if(u.operator===">")return c.number>u.number;if(u.operator===">=")return c.number>=u.number;if(u.operator==="~")return c.major===u.major&&c.minor===u.minor&&c.patch>=u.patch;if(u.operator==="^")return u.major>0?c.major===u.major&&c.number>=u.number:u.minor>0?c.minor===u.minor&&c.patch>=u.patch:c.patch===u.patch}return l===f||l==="*"}})()}),(function(t,i){var r={};t.exports=r,(function(){r.create=function(n){return{vertex:n,normalImpulse:0,tangentImpulse:0}}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(7),l=r(18),f=r(13),u=r(19),c=r(5),d=r(6),h=r(10),o=r(0),m=r(4);(function(){n._deltaMax=1e3/60,n.create=function(g){g=g||{};var p={positionIterations:6,velocityIterations:4,constraintIterations:2,enableSleeping:!1,events:[],plugin:{},gravity:{x:0,y:1,scale:.001},timing:{timestamp:0,timeScale:1,lastDelta:0,lastElapsed:0,lastUpdatesPerFrame:0}},v=o.extend(p,g);return v.world=g.world||d.create({label:"World"}),v.pairs=g.pairs||u.create(),v.detector=g.detector||f.create(),v.detector.pairs=v.pairs,v.grid={buckets:[]},v.world.gravity=v.gravity,v.broadphase=v.grid,v.metrics={},v},n.update=function(g,p){var v=o.now(),A=g.world,b=g.detector,T=g.pairs,_=g.timing,y=_.timestamp,S;p>n._deltaMax&&o.warnOnce("Matter.Engine.update: delta argument is recommended to be less than or equal to",n._deltaMax.toFixed(3),"ms."),p=typeof p<"u"?p:o._baseDelta,p*=_.timeScale,_.timestamp+=p,_.lastDelta=p;var E={timestamp:_.timestamp,delta:p};c.trigger(g,"beforeUpdate",E);var x=d.allBodies(A),M=d.allConstraints(A);for(A.isModified&&(f.setBodies(b,x),d.setModified(A,!1,!1,!0)),g.enableSleeping&&a.update(x,p),n._bodiesApplyGravity(x,g.gravity),p>0&&n._bodiesUpdate(x,p),c.trigger(g,"beforeSolve",E),h.preSolveAll(x),S=0;S<g.constraintIterations;S++)h.solveAll(M,p);h.postSolveAll(x);var w=f.collisions(b);u.update(T,w,y),g.enableSleeping&&a.afterCollisions(T.list),T.collisionStart.length>0&&c.trigger(g,"collisionStart",{pairs:T.collisionStart,timestamp:_.timestamp,delta:p});var C=o.clamp(20/g.positionIterations,0,1);for(l.preSolvePosition(T.list),S=0;S<g.positionIterations;S++)l.solvePosition(T.list,p,C);for(l.postSolvePosition(x),h.preSolveAll(x),S=0;S<g.constraintIterations;S++)h.solveAll(M,p);for(h.postSolveAll(x),l.preSolveVelocity(T.list),S=0;S<g.velocityIterations;S++)l.solveVelocity(T.list,p);return n._bodiesUpdateVelocities(x),T.collisionActive.length>0&&c.trigger(g,"collisionActive",{pairs:T.collisionActive,timestamp:_.timestamp,delta:p}),T.collisionEnd.length>0&&c.trigger(g,"collisionEnd",{pairs:T.collisionEnd,timestamp:_.timestamp,delta:p}),n._bodiesClearForces(x),c.trigger(g,"afterUpdate",E),g.timing.lastElapsed=o.now()-v,g},n.merge=function(g,p){if(o.extend(g,p),p.world){g.world=p.world,n.clear(g);for(var v=d.allBodies(g.world),A=0;A<v.length;A++){var b=v[A];a.set(b,!1),b.id=o.nextId()}}},n.clear=function(g){u.clear(g.pairs),f.clear(g.detector)},n._bodiesClearForces=function(g){for(var p=g.length,v=0;v<p;v++){var A=g[v];A.force.x=0,A.force.y=0,A.torque=0}},n._bodiesApplyGravity=function(g,p){var v=typeof p.scale<"u"?p.scale:.001,A=g.length;if(!(p.x===0&&p.y===0||v===0))for(var b=0;b<A;b++){var T=g[b];T.isStatic||T.isSleeping||(T.force.y+=T.mass*p.y*v,T.force.x+=T.mass*p.x*v)}},n._bodiesUpdate=function(g,p){for(var v=g.length,A=0;A<v;A++){var b=g[A];b.isStatic||b.isSleeping||m.update(b,p)}},n._bodiesUpdateVelocities=function(g){for(var p=g.length,v=0;v<p;v++)m.updateVelocities(g[v])}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(3),l=r(0),f=r(1);(function(){n._restingThresh=2,n._restingThreshTangent=Math.sqrt(6),n._positionDampen=.9,n._positionWarming=.8,n._frictionNormalMultiplier=5,n._frictionMaxStatic=Number.MAX_VALUE,n.preSolvePosition=function(u){var c,d,h,o=u.length;for(c=0;c<o;c++)d=u[c],d.isActive&&(h=d.contactCount,d.collision.parentA.totalContacts+=h,d.collision.parentB.totalContacts+=h)},n.solvePosition=function(u,c,d){var h,o,m,g,p,v,A,b,T=n._positionDampen*(d||1),_=l.clamp(c/l._baseDelta,0,1),y=u.length;for(h=0;h<y;h++)o=u[h],!(!o.isActive||o.isSensor)&&(m=o.collision,g=m.parentA,p=m.parentB,v=m.normal,o.separation=m.depth+v.x*(p.positionImpulse.x-g.positionImpulse.x)+v.y*(p.positionImpulse.y-g.positionImpulse.y));for(h=0;h<y;h++)o=u[h],!(!o.isActive||o.isSensor)&&(m=o.collision,g=m.parentA,p=m.parentB,v=m.normal,b=o.separation-o.slop*_,(g.isStatic||p.isStatic)&&(b*=2),g.isStatic||g.isSleeping||(A=T/g.totalContacts,g.positionImpulse.x+=v.x*b*A,g.positionImpulse.y+=v.y*b*A),p.isStatic||p.isSleeping||(A=T/p.totalContacts,p.positionImpulse.x-=v.x*b*A,p.positionImpulse.y-=v.y*b*A))},n.postSolvePosition=function(u){for(var c=n._positionWarming,d=u.length,h=a.translate,o=f.update,m=0;m<d;m++){var g=u[m],p=g.positionImpulse,v=p.x,A=p.y,b=g.velocity;if(g.totalContacts=0,v!==0||A!==0){for(var T=0;T<g.parts.length;T++){var _=g.parts[T];h(_.vertices,p),o(_.bounds,_.vertices,b),_.position.x+=v,_.position.y+=A}g.positionPrev.x+=v,g.positionPrev.y+=A,v*b.x+A*b.y<0?(p.x=0,p.y=0):(p.x*=c,p.y*=c)}}},n.preSolveVelocity=function(u){var c=u.length,d,h;for(d=0;d<c;d++){var o=u[d];if(!(!o.isActive||o.isSensor)){var m=o.contacts,g=o.contactCount,p=o.collision,v=p.parentA,A=p.parentB,b=p.normal,T=p.tangent;for(h=0;h<g;h++){var _=m[h],y=_.vertex,S=_.normalImpulse,E=_.tangentImpulse;if(S!==0||E!==0){var x=b.x*S+T.x*E,M=b.y*S+T.y*E;v.isStatic||v.isSleeping||(v.positionPrev.x+=x*v.inverseMass,v.positionPrev.y+=M*v.inverseMass,v.anglePrev+=v.inverseInertia*((y.x-v.position.x)*M-(y.y-v.position.y)*x)),A.isStatic||A.isSleeping||(A.positionPrev.x-=x*A.inverseMass,A.positionPrev.y-=M*A.inverseMass,A.anglePrev-=A.inverseInertia*((y.x-A.position.x)*M-(y.y-A.position.y)*x))}}}}},n.solveVelocity=function(u,c){var d=c/l._baseDelta,h=d*d,o=h*d,m=-n._restingThresh*d,g=n._restingThreshTangent,p=n._frictionNormalMultiplier*d,v=n._frictionMaxStatic,A=u.length,b,T,_,y;for(_=0;_<A;_++){var S=u[_];if(!(!S.isActive||S.isSensor)){var E=S.collision,x=E.parentA,M=E.parentB,w=E.normal.x,C=E.normal.y,D=E.tangent.x,B=E.tangent.y,I=S.inverseMass,O=S.friction*S.frictionStatic*p,U=S.contacts,F=S.contactCount,N=1/F,V=x.position.x-x.positionPrev.x,k=x.position.y-x.positionPrev.y,ne=x.angle-x.anglePrev,fe=M.position.x-M.positionPrev.x,le=M.position.y-M.positionPrev.y,Pe=M.angle-M.anglePrev;for(y=0;y<F;y++){var q=U[y],ie=q.vertex,he=ie.x-x.position.x,Ae=ie.y-x.position.y,be=ie.x-M.position.x,Fe=ie.y-M.position.y,qe=V-Ae*ne,z=k+he*ne,je=fe-Fe*Pe,Be=le+be*Pe,Ie=qe-je,$=z-Be,ce=w*Ie+C*$,Y=D*Ie+B*$,oe=S.separation+ce,Se=Math.min(oe,1);Se=oe<0?0:Se;var ve=Se*O;Y<-ve||Y>ve?(T=Y>0?Y:-Y,b=S.friction*(Y>0?1:-1)*o,b<-T?b=-T:b>T&&(b=T)):(b=Y,T=v);var L=he*C-Ae*w,R=be*C-Fe*w,G=N/(I+x.inverseInertia*L*L+M.inverseInertia*R*R),Z=(1+S.restitution)*ce*G;if(b*=G,ce<m)q.normalImpulse=0;else{var se=q.normalImpulse;q.normalImpulse+=Z,q.normalImpulse>0&&(q.normalImpulse=0),Z=q.normalImpulse-se}if(Y<-g||Y>g)q.tangentImpulse=0;else{var J=q.tangentImpulse;q.tangentImpulse+=b,q.tangentImpulse<-T&&(q.tangentImpulse=-T),q.tangentImpulse>T&&(q.tangentImpulse=T),b=q.tangentImpulse-J}var Ee=w*Z+D*b,re=C*Z+B*b;x.isStatic||x.isSleeping||(x.positionPrev.x+=Ee*x.inverseMass,x.positionPrev.y+=re*x.inverseMass,x.anglePrev+=(he*re-Ae*Ee)*x.inverseInertia),M.isStatic||M.isSleeping||(M.positionPrev.x-=Ee*M.inverseMass,M.positionPrev.y-=re*M.inverseMass,M.anglePrev-=(be*re-Fe*Ee)*M.inverseInertia)}}}}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(9),l=r(0);(function(){n.create=function(f){return l.extend({table:{},list:[],collisionStart:[],collisionActive:[],collisionEnd:[]},f)},n.update=function(f,u,c){var d=a.update,h=a.create,o=a.setActive,m=f.table,g=f.list,p=g.length,v=p,A=f.collisionStart,b=f.collisionEnd,T=f.collisionActive,_=u.length,y=0,S=0,E=0,x,M,w;for(w=0;w<_;w++)x=u[w],M=x.pair,M?(M.isActive&&(T[E++]=M),d(M,x,c)):(M=h(x,c),m[M.id]=M,A[y++]=M,g[v++]=M);for(v=0,p=g.length,w=0;w<p;w++)M=g[w],M.timeUpdated>=c?g[v++]=M:(o(M,!1,c),M.collision.bodyA.sleepCounter>0&&M.collision.bodyB.sleepCounter>0?g[v++]=M:(b[S++]=M,delete m[M.id]));g.length!==v&&(g.length=v),A.length!==y&&(A.length=y),b.length!==S&&(b.length=S),T.length!==E&&(T.length=E)},n.clear=function(f){return f.table={},f.list.length=0,f.collisionStart.length=0,f.collisionActive.length=0,f.collisionEnd.length=0,f}})()}),(function(t,i,r){var n=t.exports=r(21);n.Axes=r(11),n.Bodies=r(12),n.Body=r(4),n.Bounds=r(1),n.Collision=r(8),n.Common=r(0),n.Composite=r(6),n.Composites=r(22),n.Constraint=r(10),n.Contact=r(16),n.Detector=r(13),n.Engine=r(17),n.Events=r(5),n.Grid=r(23),n.Mouse=r(14),n.MouseConstraint=r(24),n.Pair=r(9),n.Pairs=r(19),n.Plugin=r(15),n.Query=r(25),n.Render=r(26),n.Resolver=r(18),n.Runner=r(27),n.SAT=r(28),n.Sleeping=r(7),n.Svg=r(29),n.Vector=r(2),n.Vertices=r(3),n.World=r(30),n.Engine.run=n.Runner.run,n.Common.deprecated(n.Engine,"run","Engine.run ➤ use Matter.Runner.run(engine) instead")}),(function(t,i,r){var n={};t.exports=n;var a=r(15),l=r(0);(function(){n.name="matter-js",n.version="0.20.0",n.uses=[],n.used=[],n.use=function(){a.use(n,Array.prototype.slice.call(arguments))},n.before=function(f,u){return f=f.replace(/^Matter./,""),l.chainPathBefore(n,f,u)},n.after=function(f,u){return f=f.replace(/^Matter./,""),l.chainPathAfter(n,f,u)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(6),l=r(10),f=r(0),u=r(4),c=r(12),d=f.deprecated;(function(){n.stack=function(h,o,m,g,p,v,A){for(var b=a.create({label:"Stack"}),T=h,_=o,y,S=0,E=0;E<g;E++){for(var x=0,M=0;M<m;M++){var w=A(T,_,M,E,y,S);if(w){var C=w.bounds.max.y-w.bounds.min.y,D=w.bounds.max.x-w.bounds.min.x;C>x&&(x=C),u.translate(w,{x:D*.5,y:C*.5}),T=w.bounds.max.x+p,a.addBody(b,w),y=w,S+=1}else T+=p}_+=x+v,T=h}return b},n.chain=function(h,o,m,g,p,v){for(var A=h.bodies,b=1;b<A.length;b++){var T=A[b-1],_=A[b],y=T.bounds.max.y-T.bounds.min.y,S=T.bounds.max.x-T.bounds.min.x,E=_.bounds.max.y-_.bounds.min.y,x=_.bounds.max.x-_.bounds.min.x,M={bodyA:T,pointA:{x:S*o,y:y*m},bodyB:_,pointB:{x:x*g,y:E*p}},w=f.extend(M,v);a.addConstraint(h,l.create(w))}return h.label+=" Chain",h},n.mesh=function(h,o,m,g,p){var v=h.bodies,A,b,T,_,y;for(A=0;A<m;A++){for(b=1;b<o;b++)T=v[b-1+A*o],_=v[b+A*o],a.addConstraint(h,l.create(f.extend({bodyA:T,bodyB:_},p)));if(A>0)for(b=0;b<o;b++)T=v[b+(A-1)*o],_=v[b+A*o],a.addConstraint(h,l.create(f.extend({bodyA:T,bodyB:_},p))),g&&b>0&&(y=v[b-1+(A-1)*o],a.addConstraint(h,l.create(f.extend({bodyA:y,bodyB:_},p)))),g&&b<o-1&&(y=v[b+1+(A-1)*o],a.addConstraint(h,l.create(f.extend({bodyA:y,bodyB:_},p))))}return h.label+=" Mesh",h},n.pyramid=function(h,o,m,g,p,v,A){return n.stack(h,o,m,g,p,v,function(b,T,_,y,S,E){var x=Math.min(g,Math.ceil(m/2)),M=S?S.bounds.max.x-S.bounds.min.x:0;if(!(y>x)){y=x-y;var w=y,C=m-1-y;if(!(_<w||_>C)){E===1&&u.translate(S,{x:(_+(m%2===1?1:-1))*M,y:0});var D=S?_*M:0;return A(h+D+_*p,T,_,y,S,E)}}})},n.newtonsCradle=function(h,o,m,g,p){for(var v=a.create({label:"Newtons Cradle"}),A=0;A<m;A++){var b=1.9,T=c.circle(h+A*(g*b),o+p,g,{inertia:1/0,restitution:1,friction:0,frictionAir:1e-4,slop:1}),_=l.create({pointA:{x:h+A*(g*b),y:o},bodyB:T});a.addBody(v,T),a.addConstraint(v,_)}return v},d(n,"newtonsCradle","Composites.newtonsCradle ➤ moved to newtonsCradle example"),n.car=function(h,o,m,g,p){var v=u.nextGroup(!0),A=20,b=-m*.5+A,T=m*.5-A,_=0,y=a.create({label:"Car"}),S=c.rectangle(h,o,m,g,{collisionFilter:{group:v},chamfer:{radius:g*.5},density:2e-4}),E=c.circle(h+b,o+_,p,{collisionFilter:{group:v},friction:.8}),x=c.circle(h+T,o+_,p,{collisionFilter:{group:v},friction:.8}),M=l.create({bodyB:S,pointB:{x:b,y:_},bodyA:E,stiffness:1,length:0}),w=l.create({bodyB:S,pointB:{x:T,y:_},bodyA:x,stiffness:1,length:0});return a.addBody(y,S),a.addBody(y,E),a.addBody(y,x),a.addConstraint(y,M),a.addConstraint(y,w),y},d(n,"car","Composites.car ➤ moved to car example"),n.softBody=function(h,o,m,g,p,v,A,b,T,_){T=f.extend({inertia:1/0},T),_=f.extend({stiffness:.2,render:{type:"line",anchors:!1}},_);var y=n.stack(h,o,m,g,p,v,function(S,E){return c.circle(S,E,b,T)});return n.mesh(y,m,g,A,_),y.label="Soft Body",y},d(n,"softBody","Composites.softBody ➤ moved to softBody and cloth examples")})()}),(function(t,i,r){var n={};t.exports=n;var a=r(9),l=r(0),f=l.deprecated;(function(){n.create=function(u){var c={buckets:{},pairs:{},pairsList:[],bucketWidth:48,bucketHeight:48};return l.extend(c,u)},n.update=function(u,c,d,h){var o,m,g,p=d.world,v=u.buckets,A,b,T=!1;for(o=0;o<c.length;o++){var _=c[o];if(!(_.isSleeping&&!h)&&!(p.bounds&&(_.bounds.max.x<p.bounds.min.x||_.bounds.min.x>p.bounds.max.x||_.bounds.max.y<p.bounds.min.y||_.bounds.min.y>p.bounds.max.y))){var y=n._getRegion(u,_);if(!_.region||y.id!==_.region.id||h){(!_.region||h)&&(_.region=y);var S=n._regionUnion(y,_.region);for(m=S.startCol;m<=S.endCol;m++)for(g=S.startRow;g<=S.endRow;g++){b=n._getBucketId(m,g),A=v[b];var E=m>=y.startCol&&m<=y.endCol&&g>=y.startRow&&g<=y.endRow,x=m>=_.region.startCol&&m<=_.region.endCol&&g>=_.region.startRow&&g<=_.region.endRow;!E&&x&&x&&A&&n._bucketRemoveBody(u,A,_),(_.region===y||E&&!x||h)&&(A||(A=n._createBucket(v,b)),n._bucketAddBody(u,A,_))}_.region=y,T=!0}}}T&&(u.pairsList=n._createActivePairsList(u))},f(n,"update","Grid.update ➤ replaced by Matter.Detector"),n.clear=function(u){u.buckets={},u.pairs={},u.pairsList=[]},f(n,"clear","Grid.clear ➤ replaced by Matter.Detector"),n._regionUnion=function(u,c){var d=Math.min(u.startCol,c.startCol),h=Math.max(u.endCol,c.endCol),o=Math.min(u.startRow,c.startRow),m=Math.max(u.endRow,c.endRow);return n._createRegion(d,h,o,m)},n._getRegion=function(u,c){var d=c.bounds,h=Math.floor(d.min.x/u.bucketWidth),o=Math.floor(d.max.x/u.bucketWidth),m=Math.floor(d.min.y/u.bucketHeight),g=Math.floor(d.max.y/u.bucketHeight);return n._createRegion(h,o,m,g)},n._createRegion=function(u,c,d,h){return{id:u+","+c+","+d+","+h,startCol:u,endCol:c,startRow:d,endRow:h}},n._getBucketId=function(u,c){return"C"+u+"R"+c},n._createBucket=function(u,c){var d=u[c]=[];return d},n._bucketAddBody=function(u,c,d){var h=u.pairs,o=a.id,m=c.length,g;for(g=0;g<m;g++){var p=c[g];if(!(d.id===p.id||d.isStatic&&p.isStatic)){var v=o(d,p),A=h[v];A?A[2]+=1:h[v]=[d,p,1]}}c.push(d)},n._bucketRemoveBody=function(u,c,d){var h=u.pairs,o=a.id,m;c.splice(l.indexOf(c,d),1);var g=c.length;for(m=0;m<g;m++){var p=h[o(d,c[m])];p&&(p[2]-=1)}},n._createActivePairsList=function(u){var c,d=u.pairs,h=l.keys(d),o=h.length,m=[],g;for(g=0;g<o;g++)c=d[h[g]],c[2]>0?m.push(c):delete d[h[g]];return m}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(3),l=r(7),f=r(14),u=r(5),c=r(13),d=r(10),h=r(6),o=r(0),m=r(1);(function(){n.create=function(g,p){var v=(g?g.mouse:null)||(p?p.mouse:null);v||(g&&g.render&&g.render.canvas?v=f.create(g.render.canvas):p&&p.element?v=f.create(p.element):(v=f.create(),o.warn("MouseConstraint.create: options.mouse was undefined, options.element was undefined, may not function as expected")));var A=d.create({label:"Mouse Constraint",pointA:v.position,pointB:{x:0,y:0},length:.01,stiffness:.1,angularStiffness:1,render:{strokeStyle:"#90EE90",lineWidth:3}}),b={type:"mouseConstraint",mouse:v,element:null,body:null,constraint:A,collisionFilter:{category:1,mask:4294967295,group:0}},T=o.extend(b,p);return u.on(g,"beforeUpdate",function(){var _=h.allBodies(g.world);n.update(T,_),n._triggerEvents(T)}),T},n.update=function(g,p){var v=g.mouse,A=g.constraint,b=g.body;if(v.button===0){if(A.bodyB)l.set(A.bodyB,!1),A.pointA=v.position;else for(var T=0;T<p.length;T++)if(b=p[T],m.contains(b.bounds,v.position)&&c.canCollide(b.collisionFilter,g.collisionFilter))for(var _=b.parts.length>1?1:0;_<b.parts.length;_++){var y=b.parts[_];if(a.contains(y.vertices,v.position)){A.pointA=v.position,A.bodyB=g.body=b,A.pointB={x:v.position.x-b.position.x,y:v.position.y-b.position.y},A.angleB=b.angle,l.set(b,!1),u.trigger(g,"startdrag",{mouse:v,body:b});break}}}else A.bodyB=g.body=null,A.pointB=null,b&&u.trigger(g,"enddrag",{mouse:v,body:b})},n._triggerEvents=function(g){var p=g.mouse,v=p.sourceEvents;v.mousemove&&u.trigger(g,"mousemove",{mouse:p}),v.mousedown&&u.trigger(g,"mousedown",{mouse:p}),v.mouseup&&u.trigger(g,"mouseup",{mouse:p}),f.clearSourceEvents(p)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(2),l=r(8),f=r(1),u=r(12),c=r(3);(function(){n.collides=function(d,h){for(var o=[],m=h.length,g=d.bounds,p=l.collides,v=f.overlaps,A=0;A<m;A++){var b=h[A],T=b.parts.length,_=T===1?0:1;if(v(b.bounds,g))for(var y=_;y<T;y++){var S=b.parts[y];if(v(S.bounds,g)){var E=p(S,d);if(E){o.push(E);break}}}}return o},n.ray=function(d,h,o,m){m=m||1e-100;for(var g=a.angle(h,o),p=a.magnitude(a.sub(h,o)),v=(o.x+h.x)*.5,A=(o.y+h.y)*.5,b=u.rectangle(v,A,p,m,{angle:g}),T=n.collides(b,d),_=0;_<T.length;_+=1){var y=T[_];y.body=y.bodyB=y.bodyA}return T},n.region=function(d,h,o){for(var m=[],g=0;g<d.length;g++){var p=d[g],v=f.overlaps(p.bounds,h);(v&&!o||!v&&o)&&m.push(p)}return m},n.point=function(d,h){for(var o=[],m=0;m<d.length;m++){var g=d[m];if(f.contains(g.bounds,h))for(var p=g.parts.length===1?0:1;p<g.parts.length;p++){var v=g.parts[p];if(f.contains(v.bounds,h)&&c.contains(v.vertices,h)){o.push(g);break}}}return o}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(4),l=r(0),f=r(6),u=r(1),c=r(5),d=r(2),h=r(14);(function(){var o,m;typeof window<"u"&&(o=window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame||window.msRequestAnimationFrame||function(_){window.setTimeout(function(){_(l.now())},1e3/60)},m=window.cancelAnimationFrame||window.mozCancelAnimationFrame||window.webkitCancelAnimationFrame||window.msCancelAnimationFrame),n._goodFps=30,n._goodDelta=1e3/60,n.create=function(_){var y={engine:null,element:null,canvas:null,mouse:null,frameRequestId:null,timing:{historySize:60,delta:0,deltaHistory:[],lastTime:0,lastTimestamp:0,lastElapsed:0,timestampElapsed:0,timestampElapsedHistory:[],engineDeltaHistory:[],engineElapsedHistory:[],engineUpdatesHistory:[],elapsedHistory:[]},options:{width:800,height:600,pixelRatio:1,background:"#14151f",wireframeBackground:"#14151f",wireframeStrokeStyle:"#bbb",hasBounds:!!_.bounds,enabled:!0,wireframes:!0,showSleeping:!0,showDebug:!1,showStats:!1,showPerformance:!1,showBounds:!1,showVelocity:!1,showCollisions:!1,showSeparations:!1,showAxes:!1,showPositions:!1,showAngleIndicator:!1,showIds:!1,showVertexNumbers:!1,showConvexHulls:!1,showInternalEdges:!1,showMousePosition:!1}},S=l.extend(y,_);return S.canvas&&(S.canvas.width=S.options.width||S.canvas.width,S.canvas.height=S.options.height||S.canvas.height),S.mouse=_.mouse,S.engine=_.engine,S.canvas=S.canvas||v(S.options.width,S.options.height),S.context=S.canvas.getContext("2d"),S.textures={},S.bounds=S.bounds||{min:{x:0,y:0},max:{x:S.canvas.width,y:S.canvas.height}},S.controller=n,S.options.showBroadphase=!1,S.options.pixelRatio!==1&&n.setPixelRatio(S,S.options.pixelRatio),l.isElement(S.element)&&S.element.appendChild(S.canvas),S},n.run=function(_){(function y(S){_.frameRequestId=o(y),g(_,S),n.world(_,S),_.context.setTransform(_.options.pixelRatio,0,0,_.options.pixelRatio,0,0),(_.options.showStats||_.options.showDebug)&&n.stats(_,_.context,S),(_.options.showPerformance||_.options.showDebug)&&n.performance(_,_.context,S),_.context.setTransform(1,0,0,1,0,0)})()},n.stop=function(_){m(_.frameRequestId)},n.setPixelRatio=function(_,y){var S=_.options,E=_.canvas;y==="auto"&&(y=A(E)),S.pixelRatio=y,E.setAttribute("data-pixel-ratio",y),E.width=S.width*y,E.height=S.height*y,E.style.width=S.width+"px",E.style.height=S.height+"px"},n.setSize=function(_,y,S){_.options.width=y,_.options.height=S,_.bounds.max.x=_.bounds.min.x+y,_.bounds.max.y=_.bounds.min.y+S,_.options.pixelRatio!==1?n.setPixelRatio(_,_.options.pixelRatio):(_.canvas.width=y,_.canvas.height=S)},n.lookAt=function(_,y,S,E){E=typeof E<"u"?E:!0,y=l.isArray(y)?y:[y],S=S||{x:0,y:0};for(var x={min:{x:1/0,y:1/0},max:{x:-1/0,y:-1/0}},M=0;M<y.length;M+=1){var w=y[M],C=w.bounds?w.bounds.min:w.min||w.position||w,D=w.bounds?w.bounds.max:w.max||w.position||w;C&&D&&(C.x<x.min.x&&(x.min.x=C.x),D.x>x.max.x&&(x.max.x=D.x),C.y<x.min.y&&(x.min.y=C.y),D.y>x.max.y&&(x.max.y=D.y))}var B=x.max.x-x.min.x+2*S.x,I=x.max.y-x.min.y+2*S.y,O=_.canvas.height,U=_.canvas.width,F=U/O,N=B/I,V=1,k=1;N>F?k=N/F:V=F/N,_.options.hasBounds=!0,_.bounds.min.x=x.min.x,_.bounds.max.x=x.min.x+B*V,_.bounds.min.y=x.min.y,_.bounds.max.y=x.min.y+I*k,E&&(_.bounds.min.x+=B*.5-B*V*.5,_.bounds.max.x+=B*.5-B*V*.5,_.bounds.min.y+=I*.5-I*k*.5,_.bounds.max.y+=I*.5-I*k*.5),_.bounds.min.x-=S.x,_.bounds.max.x-=S.x,_.bounds.min.y-=S.y,_.bounds.max.y-=S.y,_.mouse&&(h.setScale(_.mouse,{x:(_.bounds.max.x-_.bounds.min.x)/_.canvas.width,y:(_.bounds.max.y-_.bounds.min.y)/_.canvas.height}),h.setOffset(_.mouse,_.bounds.min))},n.startViewTransform=function(_){var y=_.bounds.max.x-_.bounds.min.x,S=_.bounds.max.y-_.bounds.min.y,E=y/_.options.width,x=S/_.options.height;_.context.setTransform(_.options.pixelRatio/E,0,0,_.options.pixelRatio/x,0,0),_.context.translate(-_.bounds.min.x,-_.bounds.min.y)},n.endViewTransform=function(_){_.context.setTransform(_.options.pixelRatio,0,0,_.options.pixelRatio,0,0)},n.world=function(_,y){var S=l.now(),E=_.engine,x=E.world,M=_.canvas,w=_.context,C=_.options,D=_.timing,B=f.allBodies(x),I=f.allConstraints(x),O=C.wireframes?C.wireframeBackground:C.background,U=[],F=[],N,V={timestamp:E.timing.timestamp};if(c.trigger(_,"beforeRender",V),_.currentBackground!==O&&T(_,O),w.globalCompositeOperation="source-in",w.fillStyle="transparent",w.fillRect(0,0,M.width,M.height),w.globalCompositeOperation="source-over",C.hasBounds){for(N=0;N<B.length;N++){var k=B[N];u.overlaps(k.bounds,_.bounds)&&U.push(k)}for(N=0;N<I.length;N++){var ne=I[N],fe=ne.bodyA,le=ne.bodyB,Pe=ne.pointA,q=ne.pointB;fe&&(Pe=d.add(fe.position,ne.pointA)),le&&(q=d.add(le.position,ne.pointB)),!(!Pe||!q)&&(u.contains(_.bounds,Pe)||u.contains(_.bounds,q))&&F.push(ne)}n.startViewTransform(_),_.mouse&&(h.setScale(_.mouse,{x:(_.bounds.max.x-_.bounds.min.x)/_.options.width,y:(_.bounds.max.y-_.bounds.min.y)/_.options.height}),h.setOffset(_.mouse,_.bounds.min))}else F=I,U=B,_.options.pixelRatio!==1&&_.context.setTransform(_.options.pixelRatio,0,0,_.options.pixelRatio,0,0);!C.wireframes||E.enableSleeping&&C.showSleeping?n.bodies(_,U,w):(C.showConvexHulls&&n.bodyConvexHulls(_,U,w),n.bodyWireframes(_,U,w)),C.showBounds&&n.bodyBounds(_,U,w),(C.showAxes||C.showAngleIndicator)&&n.bodyAxes(_,U,w),C.showPositions&&n.bodyPositions(_,U,w),C.showVelocity&&n.bodyVelocity(_,U,w),C.showIds&&n.bodyIds(_,U,w),C.showSeparations&&n.separations(_,E.pairs.list,w),C.showCollisions&&n.collisions(_,E.pairs.list,w),C.showVertexNumbers&&n.vertexNumbers(_,U,w),C.showMousePosition&&n.mousePosition(_,_.mouse,w),n.constraints(F,w),C.hasBounds&&n.endViewTransform(_),c.trigger(_,"afterRender",V),D.lastElapsed=l.now()-S},n.stats=function(_,y,S){for(var E=_.engine,x=E.world,M=f.allBodies(x),w=0,C=55,D=44,B=0,I=0,O=0;O<M.length;O+=1)w+=M[O].parts.length;var U={Part:w,Body:M.length,Cons:f.allConstraints(x).length,Comp:f.allComposites(x).length,Pair:E.pairs.list.length};y.fillStyle="#0e0f19",y.fillRect(B,I,C*5.5,D),y.font="12px Arial",y.textBaseline="top",y.textAlign="right";for(var F in U){var N=U[F];y.fillStyle="#aaa",y.fillText(F,B+C,I+8),y.fillStyle="#eee",y.fillText(N,B+C,I+26),B+=C}},n.performance=function(_,y){var S=_.engine,E=_.timing,x=E.deltaHistory,M=E.elapsedHistory,w=E.timestampElapsedHistory,C=E.engineDeltaHistory,D=E.engineUpdatesHistory,B=E.engineElapsedHistory,I=S.timing.lastUpdatesPerFrame,O=S.timing.lastDelta,U=p(x),F=p(M),N=p(C),V=p(D),k=p(B),ne=p(w),fe=ne/U||0,le=Math.round(U/O),Pe=1e3/U||0,q=4,ie=12,he=60,Ae=34,be=10,Fe=69;y.fillStyle="#0e0f19",y.fillRect(0,50,ie*5+he*6+22,Ae),n.status(y,be,Fe,he,q,x.length,Math.round(Pe)+" fps",Pe/n._goodFps,function(qe){return x[qe]/U-1}),n.status(y,be+ie+he,Fe,he,q,C.length,O.toFixed(2)+" dt",n._goodDelta/O,function(qe){return C[qe]/N-1}),n.status(y,be+(ie+he)*2,Fe,he,q,D.length,I+" upf",Math.pow(l.clamp(V/le||1,0,1),4),function(qe){return D[qe]/V-1}),n.status(y,be+(ie+he)*3,Fe,he,q,B.length,k.toFixed(2)+" ut",1-I*k/n._goodFps,function(qe){return B[qe]/k-1}),n.status(y,be+(ie+he)*4,Fe,he,q,M.length,F.toFixed(2)+" rt",1-F/n._goodFps,function(qe){return M[qe]/F-1}),n.status(y,be+(ie+he)*5,Fe,he,q,w.length,fe.toFixed(2)+" x",fe*fe*fe,function(qe){return(w[qe]/x[qe]/fe||0)-1})},n.status=function(_,y,S,E,x,M,w,C,D){_.strokeStyle="#888",_.fillStyle="#444",_.lineWidth=1,_.fillRect(y,S+7,E,1),_.beginPath(),_.moveTo(y,S+7-x*l.clamp(.4*D(0),-2,2));for(var B=0;B<E;B+=1)_.lineTo(y+B,S+7-(B<M?x*l.clamp(.4*D(B),-2,2):0));_.stroke(),_.fillStyle="hsl("+l.clamp(25+95*C,0,120)+",100%,60%)",_.fillRect(y,S-7,4,4),_.font="12px Arial",_.textBaseline="middle",_.textAlign="right",_.fillStyle="#eee",_.fillText(w,y+E,S-5)},n.constraints=function(_,y){for(var S=y,E=0;E<_.length;E++){var x=_[E];if(!(!x.render.visible||!x.pointA||!x.pointB)){var M=x.bodyA,w=x.bodyB,C,D;if(M?C=d.add(M.position,x.pointA):C=x.pointA,x.render.type==="pin")S.beginPath(),S.arc(C.x,C.y,3,0,2*Math.PI),S.closePath();else{if(w?D=d.add(w.position,x.pointB):D=x.pointB,S.beginPath(),S.moveTo(C.x,C.y),x.render.type==="spring")for(var B=d.sub(D,C),I=d.perp(d.normalise(B)),O=Math.ceil(l.clamp(x.length/5,12,20)),U,F=1;F<O;F+=1)U=F%2===0?1:-1,S.lineTo(C.x+B.x*(F/O)+I.x*U*4,C.y+B.y*(F/O)+I.y*U*4);S.lineTo(D.x,D.y)}x.render.lineWidth&&(S.lineWidth=x.render.lineWidth,S.strokeStyle=x.render.strokeStyle,S.stroke()),x.render.anchors&&(S.fillStyle=x.render.strokeStyle,S.beginPath(),S.arc(C.x,C.y,3,0,2*Math.PI),S.arc(D.x,D.y,3,0,2*Math.PI),S.closePath(),S.fill())}}},n.bodies=function(_,y,S){var E=S;_.engine;var x=_.options,M=x.showInternalEdges||!x.wireframes,w,C,D,B;for(D=0;D<y.length;D++)if(w=y[D],!!w.render.visible){for(B=w.parts.length>1?1:0;B<w.parts.length;B++)if(C=w.parts[B],!!C.render.visible){if(x.showSleeping&&w.isSleeping?E.globalAlpha=.5*C.render.opacity:C.render.opacity!==1&&(E.globalAlpha=C.render.opacity),C.render.sprite&&C.render.sprite.texture&&!x.wireframes){var I=C.render.sprite,O=b(_,I.texture);E.translate(C.position.x,C.position.y),E.rotate(C.angle),E.drawImage(O,O.width*-I.xOffset*I.xScale,O.height*-I.yOffset*I.yScale,O.width*I.xScale,O.height*I.yScale),E.rotate(-C.angle),E.translate(-C.position.x,-C.position.y)}else{if(C.circleRadius)E.beginPath(),E.arc(C.position.x,C.position.y,C.circleRadius,0,2*Math.PI);else{E.beginPath(),E.moveTo(C.vertices[0].x,C.vertices[0].y);for(var U=1;U<C.vertices.length;U++)!C.vertices[U-1].isInternal||M?E.lineTo(C.vertices[U].x,C.vertices[U].y):E.moveTo(C.vertices[U].x,C.vertices[U].y),C.vertices[U].isInternal&&!M&&E.moveTo(C.vertices[(U+1)%C.vertices.length].x,C.vertices[(U+1)%C.vertices.length].y);E.lineTo(C.vertices[0].x,C.vertices[0].y),E.closePath()}x.wireframes?(E.lineWidth=1,E.strokeStyle=_.options.wireframeStrokeStyle,E.stroke()):(E.fillStyle=C.render.fillStyle,C.render.lineWidth&&(E.lineWidth=C.render.lineWidth,E.strokeStyle=C.render.strokeStyle,E.stroke()),E.fill())}E.globalAlpha=1}}},n.bodyWireframes=function(_,y,S){var E=S,x=_.options.showInternalEdges,M,w,C,D,B;for(E.beginPath(),C=0;C<y.length;C++)if(M=y[C],!!M.render.visible)for(B=M.parts.length>1?1:0;B<M.parts.length;B++){for(w=M.parts[B],E.moveTo(w.vertices[0].x,w.vertices[0].y),D=1;D<w.vertices.length;D++)!w.vertices[D-1].isInternal||x?E.lineTo(w.vertices[D].x,w.vertices[D].y):E.moveTo(w.vertices[D].x,w.vertices[D].y),w.vertices[D].isInternal&&!x&&E.moveTo(w.vertices[(D+1)%w.vertices.length].x,w.vertices[(D+1)%w.vertices.length].y);E.lineTo(w.vertices[0].x,w.vertices[0].y)}E.lineWidth=1,E.strokeStyle=_.options.wireframeStrokeStyle,E.stroke()},n.bodyConvexHulls=function(_,y,S){var E=S,x,M,w;for(E.beginPath(),M=0;M<y.length;M++)if(x=y[M],!(!x.render.visible||x.parts.length===1)){for(E.moveTo(x.vertices[0].x,x.vertices[0].y),w=1;w<x.vertices.length;w++)E.lineTo(x.vertices[w].x,x.vertices[w].y);E.lineTo(x.vertices[0].x,x.vertices[0].y)}E.lineWidth=1,E.strokeStyle="rgba(255,255,255,0.2)",E.stroke()},n.vertexNumbers=function(_,y,S){var E=S,x,M,w;for(x=0;x<y.length;x++){var C=y[x].parts;for(w=C.length>1?1:0;w<C.length;w++){var D=C[w];for(M=0;M<D.vertices.length;M++)E.fillStyle="rgba(255,255,255,0.2)",E.fillText(x+"_"+M,D.position.x+(D.vertices[M].x-D.position.x)*.8,D.position.y+(D.vertices[M].y-D.position.y)*.8)}}},n.mousePosition=function(_,y,S){var E=S;E.fillStyle="rgba(255,255,255,0.8)",E.fillText(y.position.x+"  "+y.position.y,y.position.x+5,y.position.y-5)},n.bodyBounds=function(_,y,S){var E=S;_.engine;var x=_.options;E.beginPath();for(var M=0;M<y.length;M++){var w=y[M];if(w.render.visible)for(var C=y[M].parts,D=C.length>1?1:0;D<C.length;D++){var B=C[D];E.rect(B.bounds.min.x,B.bounds.min.y,B.bounds.max.x-B.bounds.min.x,B.bounds.max.y-B.bounds.min.y)}}x.wireframes?E.strokeStyle="rgba(255,255,255,0.08)":E.strokeStyle="rgba(0,0,0,0.1)",E.lineWidth=1,E.stroke()},n.bodyAxes=function(_,y,S){var E=S;_.engine;var x=_.options,M,w,C,D;for(E.beginPath(),w=0;w<y.length;w++){var B=y[w],I=B.parts;if(B.render.visible)if(x.showAxes)for(C=I.length>1?1:0;C<I.length;C++)for(M=I[C],D=0;D<M.axes.length;D++){var O=M.axes[D];E.moveTo(M.position.x,M.position.y),E.lineTo(M.position.x+O.x*20,M.position.y+O.y*20)}else for(C=I.length>1?1:0;C<I.length;C++)for(M=I[C],D=0;D<M.axes.length;D++)E.moveTo(M.position.x,M.position.y),E.lineTo((M.vertices[0].x+M.vertices[M.vertices.length-1].x)/2,(M.vertices[0].y+M.vertices[M.vertices.length-1].y)/2)}x.wireframes?(E.strokeStyle="indianred",E.lineWidth=1):(E.strokeStyle="rgba(255, 255, 255, 0.4)",E.globalCompositeOperation="overlay",E.lineWidth=2),E.stroke(),E.globalCompositeOperation="source-over"},n.bodyPositions=function(_,y,S){var E=S;_.engine;var x=_.options,M,w,C,D;for(E.beginPath(),C=0;C<y.length;C++)if(M=y[C],!!M.render.visible)for(D=0;D<M.parts.length;D++)w=M.parts[D],E.arc(w.position.x,w.position.y,3,0,2*Math.PI,!1),E.closePath();for(x.wireframes?E.fillStyle="indianred":E.fillStyle="rgba(0,0,0,0.5)",E.fill(),E.beginPath(),C=0;C<y.length;C++)M=y[C],M.render.visible&&(E.arc(M.positionPrev.x,M.positionPrev.y,2,0,2*Math.PI,!1),E.closePath());E.fillStyle="rgba(255,165,0,0.8)",E.fill()},n.bodyVelocity=function(_,y,S){var E=S;E.beginPath();for(var x=0;x<y.length;x++){var M=y[x];if(M.render.visible){var w=a.getVelocity(M);E.moveTo(M.position.x,M.position.y),E.lineTo(M.position.x+w.x,M.position.y+w.y)}}E.lineWidth=3,E.strokeStyle="cornflowerblue",E.stroke()},n.bodyIds=function(_,y,S){var E=S,x,M;for(x=0;x<y.length;x++)if(y[x].render.visible){var w=y[x].parts;for(M=w.length>1?1:0;M<w.length;M++){var C=w[M];E.font="12px Arial",E.fillStyle="rgba(255,255,255,0.5)",E.fillText(C.id,C.position.x+10,C.position.y-10)}}},n.collisions=function(_,y,S){var E=S,x=_.options,M,w,C,D;for(E.beginPath(),C=0;C<y.length;C++)if(M=y[C],!!M.isActive)for(w=M.collision,D=0;D<M.contactCount;D++){var B=M.contacts[D],I=B.vertex;E.rect(I.x-1.5,I.y-1.5,3.5,3.5)}for(x.wireframes?E.fillStyle="rgba(255,255,255,0.7)":E.fillStyle="orange",E.fill(),E.beginPath(),C=0;C<y.length;C++)if(M=y[C],!!M.isActive&&(w=M.collision,M.contactCount>0)){var O=M.contacts[0].vertex.x,U=M.contacts[0].vertex.y;M.contactCount===2&&(O=(M.contacts[0].vertex.x+M.contacts[1].vertex.x)/2,U=(M.contacts[0].vertex.y+M.contacts[1].vertex.y)/2),w.bodyB===w.supports[0].body||w.bodyA.isStatic===!0?E.moveTo(O-w.normal.x*8,U-w.normal.y*8):E.moveTo(O+w.normal.x*8,U+w.normal.y*8),E.lineTo(O,U)}x.wireframes?E.strokeStyle="rgba(255,165,0,0.7)":E.strokeStyle="orange",E.lineWidth=1,E.stroke()},n.separations=function(_,y,S){var E=S,x=_.options,M,w,C,D,B;for(E.beginPath(),B=0;B<y.length;B++)if(M=y[B],!!M.isActive){w=M.collision,C=w.bodyA,D=w.bodyB;var I=1;!D.isStatic&&!C.isStatic&&(I=.5),D.isStatic&&(I=0),E.moveTo(D.position.x,D.position.y),E.lineTo(D.position.x-w.penetration.x*I,D.position.y-w.penetration.y*I),I=1,!D.isStatic&&!C.isStatic&&(I=.5),C.isStatic&&(I=0),E.moveTo(C.position.x,C.position.y),E.lineTo(C.position.x+w.penetration.x*I,C.position.y+w.penetration.y*I)}x.wireframes?E.strokeStyle="rgba(255,165,0,0.5)":E.strokeStyle="orange",E.stroke()},n.inspector=function(_,y){_.engine;var S=_.selected,E=_.render,x=E.options,M;if(x.hasBounds){var w=E.bounds.max.x-E.bounds.min.x,C=E.bounds.max.y-E.bounds.min.y,D=w/E.options.width,B=C/E.options.height;y.scale(1/D,1/B),y.translate(-E.bounds.min.x,-E.bounds.min.y)}for(var I=0;I<S.length;I++){var O=S[I].data;switch(y.translate(.5,.5),y.lineWidth=1,y.strokeStyle="rgba(255,165,0,0.9)",y.setLineDash([1,2]),O.type){case"body":M=O.bounds,y.beginPath(),y.rect(Math.floor(M.min.x-3),Math.floor(M.min.y-3),Math.floor(M.max.x-M.min.x+6),Math.floor(M.max.y-M.min.y+6)),y.closePath(),y.stroke();break;case"constraint":var U=O.pointA;O.bodyA&&(U=O.pointB),y.beginPath(),y.arc(U.x,U.y,10,0,2*Math.PI),y.closePath(),y.stroke();break}y.setLineDash([]),y.translate(-.5,-.5)}_.selectStart!==null&&(y.translate(.5,.5),y.lineWidth=1,y.strokeStyle="rgba(255,165,0,0.6)",y.fillStyle="rgba(255,165,0,0.1)",M=_.selectBounds,y.beginPath(),y.rect(Math.floor(M.min.x),Math.floor(M.min.y),Math.floor(M.max.x-M.min.x),Math.floor(M.max.y-M.min.y)),y.closePath(),y.stroke(),y.fill(),y.translate(-.5,-.5)),x.hasBounds&&y.setTransform(1,0,0,1,0,0)};var g=function(_,y){var S=_.engine,E=_.timing,x=E.historySize,M=S.timing.timestamp;E.delta=y-E.lastTime||n._goodDelta,E.lastTime=y,E.timestampElapsed=M-E.lastTimestamp||0,E.lastTimestamp=M,E.deltaHistory.unshift(E.delta),E.deltaHistory.length=Math.min(E.deltaHistory.length,x),E.engineDeltaHistory.unshift(S.timing.lastDelta),E.engineDeltaHistory.length=Math.min(E.engineDeltaHistory.length,x),E.timestampElapsedHistory.unshift(E.timestampElapsed),E.timestampElapsedHistory.length=Math.min(E.timestampElapsedHistory.length,x),E.engineUpdatesHistory.unshift(S.timing.lastUpdatesPerFrame),E.engineUpdatesHistory.length=Math.min(E.engineUpdatesHistory.length,x),E.engineElapsedHistory.unshift(S.timing.lastElapsed),E.engineElapsedHistory.length=Math.min(E.engineElapsedHistory.length,x),E.elapsedHistory.unshift(E.lastElapsed),E.elapsedHistory.length=Math.min(E.elapsedHistory.length,x)},p=function(_){for(var y=0,S=0;S<_.length;S+=1)y+=_[S];return y/_.length||0},v=function(_,y){var S=document.createElement("canvas");return S.width=_,S.height=y,S.oncontextmenu=function(){return!1},S.onselectstart=function(){return!1},S},A=function(_){var y=_.getContext("2d"),S=window.devicePixelRatio||1,E=y.webkitBackingStorePixelRatio||y.mozBackingStorePixelRatio||y.msBackingStorePixelRatio||y.oBackingStorePixelRatio||y.backingStorePixelRatio||1;return S/E},b=function(_,y){var S=_.textures[y];return S||(S=_.textures[y]=new Image,S.src=y,S)},T=function(_,y){var S=y;/(jpg|gif|png)$/.test(y)&&(S="url("+y+")"),_.canvas.style.background=S,_.canvas.style.backgroundSize="contain",_.currentBackground=y}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(5),l=r(17),f=r(0);(function(){n._maxFrameDelta=1e3/15,n._frameDeltaFallback=1e3/60,n._timeBufferMargin=1.5,n._elapsedNextEstimate=1,n._smoothingLowerBound=.1,n._smoothingUpperBound=.9,n.create=function(c){var d={delta:16.666666666666668,frameDelta:null,frameDeltaSmoothing:!0,frameDeltaSnapping:!0,frameDeltaHistory:[],frameDeltaHistorySize:100,frameRequestId:null,timeBuffer:0,timeLastTick:null,maxUpdates:null,maxFrameTime:33.333333333333336,lastUpdatesDeferred:0,enabled:!0},h=f.extend(d,c);return h.fps=0,h},n.run=function(c,d){return c.timeBuffer=n._frameDeltaFallback,(function h(o){c.frameRequestId=n._onNextFrame(c,h),o&&c.enabled&&n.tick(c,d,o)})(),c},n.tick=function(c,d,h){var o=f.now(),m=c.delta,g=0,p=h-c.timeLastTick;if((!p||!c.timeLastTick||p>Math.max(n._maxFrameDelta,c.maxFrameTime))&&(p=c.frameDelta||n._frameDeltaFallback),c.frameDeltaSmoothing){c.frameDeltaHistory.push(p),c.frameDeltaHistory=c.frameDeltaHistory.slice(-c.frameDeltaHistorySize);var v=c.frameDeltaHistory.slice(0).sort(),A=c.frameDeltaHistory.slice(v.length*n._smoothingLowerBound,v.length*n._smoothingUpperBound),b=u(A);p=b||p}c.frameDeltaSnapping&&(p=1e3/Math.round(1e3/p)),c.frameDelta=p,c.timeLastTick=h,c.timeBuffer+=c.frameDelta,c.timeBuffer=f.clamp(c.timeBuffer,0,c.frameDelta+m*n._timeBufferMargin),c.lastUpdatesDeferred=0;var T=c.maxUpdates||Math.ceil(c.maxFrameTime/m),_={timestamp:d.timing.timestamp};a.trigger(c,"beforeTick",_),a.trigger(c,"tick",_);for(var y=f.now();m>0&&c.timeBuffer>=m*n._timeBufferMargin;){a.trigger(c,"beforeUpdate",_),l.update(d,m),a.trigger(c,"afterUpdate",_),c.timeBuffer-=m,g+=1;var S=f.now()-o,E=f.now()-y,x=S+n._elapsedNextEstimate*E/g;if(g>=T||x>c.maxFrameTime){c.lastUpdatesDeferred=Math.round(Math.max(0,c.timeBuffer/m-n._timeBufferMargin));break}}d.timing.lastUpdatesPerFrame=g,a.trigger(c,"afterTick",_),c.frameDeltaHistory.length>=100&&(c.lastUpdatesDeferred&&Math.round(c.frameDelta/m)>T?f.warnOnce("Matter.Runner: runner reached runner.maxUpdates, see docs."):c.lastUpdatesDeferred&&f.warnOnce("Matter.Runner: runner reached runner.maxFrameTime, see docs."),typeof c.isFixed<"u"&&f.warnOnce("Matter.Runner: runner.isFixed is now redundant, see docs."),(c.deltaMin||c.deltaMax)&&f.warnOnce("Matter.Runner: runner.deltaMin and runner.deltaMax were removed, see docs."),c.fps!==0&&f.warnOnce("Matter.Runner: runner.fps was replaced by runner.delta, see docs."))},n.stop=function(c){n._cancelNextFrame(c)},n._onNextFrame=function(c,d){if(typeof window<"u"&&window.requestAnimationFrame)c.frameRequestId=window.requestAnimationFrame(d);else throw new Error("Matter.Runner: missing required global window.requestAnimationFrame.");return c.frameRequestId},n._cancelNextFrame=function(c){if(typeof window<"u"&&window.cancelAnimationFrame)window.cancelAnimationFrame(c.frameRequestId);else throw new Error("Matter.Runner: missing required global window.cancelAnimationFrame.")};var u=function(c){for(var d=0,h=c.length,o=0;o<h;o+=1)d+=c[o];return d/h||0}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(8),l=r(0),f=l.deprecated;(function(){n.collides=function(u,c){return a.collides(u,c)},f(n,"collides","SAT.collides ➤ replaced by Collision.collides")})()}),(function(t,i,r){var n={};t.exports=n,r(1);var a=r(0);(function(){n.pathToVertices=function(l,f){typeof window<"u"&&!("SVGPathSeg"in window)&&a.warn("Svg.pathToVertices: SVGPathSeg not defined, a polyfill is required.");var u,c,d,h,o,m,g,p,v,A,b=[],T,_,y=0,S=0,E=0;f=f||15;var x=function(w,C,D){var B=D%2===1&&D>1;if(!v||w!=v.x||C!=v.y){v&&B?(T=v.x,_=v.y):(T=0,_=0);var I={x:T+w,y:_+C};(B||!v)&&(v=I),b.push(I),S=T+w,E=_+C}},M=function(w){var C=w.pathSegTypeAsLetter.toUpperCase();if(C!=="Z"){switch(C){case"M":case"L":case"T":case"C":case"S":case"Q":S=w.x,E=w.y;break;case"H":S=w.x;break;case"V":E=w.y;break}x(S,E,w.pathSegType)}};for(n._svgPathToAbsolute(l),d=l.getTotalLength(),m=[],u=0;u<l.pathSegList.numberOfItems;u+=1)m.push(l.pathSegList.getItem(u));for(g=m.concat();y<d;){if(A=l.getPathSegAtLength(y),o=m[A],o!=p){for(;g.length&&g[0]!=o;)M(g.shift());p=o}switch(o.pathSegTypeAsLetter.toUpperCase()){case"C":case"T":case"S":case"Q":case"A":h=l.getPointAtLength(y),x(h.x,h.y,0);break}y+=f}for(u=0,c=g.length;u<c;++u)M(g[u]);return b},n._svgPathToAbsolute=function(l){for(var f,u,c,d,h,o,m=l.pathSegList,g=0,p=0,v=m.numberOfItems,A=0;A<v;++A){var b=m.getItem(A),T=b.pathSegTypeAsLetter;if(/[MLHVCSQTA]/.test(T))"x"in b&&(g=b.x),"y"in b&&(p=b.y);else switch("x1"in b&&(c=g+b.x1),"x2"in b&&(h=g+b.x2),"y1"in b&&(d=p+b.y1),"y2"in b&&(o=p+b.y2),"x"in b&&(g+=b.x),"y"in b&&(p+=b.y),T){case"m":m.replaceItem(l.createSVGPathSegMovetoAbs(g,p),A);break;case"l":m.replaceItem(l.createSVGPathSegLinetoAbs(g,p),A);break;case"h":m.replaceItem(l.createSVGPathSegLinetoHorizontalAbs(g),A);break;case"v":m.replaceItem(l.createSVGPathSegLinetoVerticalAbs(p),A);break;case"c":m.replaceItem(l.createSVGPathSegCurvetoCubicAbs(g,p,c,d,h,o),A);break;case"s":m.replaceItem(l.createSVGPathSegCurvetoCubicSmoothAbs(g,p,h,o),A);break;case"q":m.replaceItem(l.createSVGPathSegCurvetoQuadraticAbs(g,p,c,d),A);break;case"t":m.replaceItem(l.createSVGPathSegCurvetoQuadraticSmoothAbs(g,p),A);break;case"a":m.replaceItem(l.createSVGPathSegArcAbs(g,p,b.r1,b.r2,b.angle,b.largeArcFlag,b.sweepFlag),A);break;case"z":case"Z":g=f,p=u;break}(T=="M"||T=="m")&&(f=g,u=p)}}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(6);r(0),(function(){n.create=a.create,n.add=a.add,n.remove=a.remove,n.clear=a.clear,n.addComposite=a.addComposite,n.addBody=a.addBody,n.addConstraint=a.addConstraint})()})])})})(is)),is.exports}var $n=T0();const Pc=y0($n),{Bodies:Dl,Composite:Ll,Engine:A0}=Pc,Jn=580,eo=[{ammo:[2,1,1],towers:[[900,[[2,3]]]]},{ammo:[1,2,2],towers:[[962,[[3,4],[4,3]]]]},{ammo:[2,3,1],towers:[[725,[[2,3]]],[1010,[[4,4],[3,5]]]]},{ammo:[3,2,2,1],towers:[[704,[[5,4],[3,4]]],[1060,[[6,5],[4,5]]]]},{ammo:[2,3,1,3,2],towers:[[688,[[4,5]]],[1010,[[6,5],[5,4],[6,5]]]]}];function b0(s){const e=A0.create({positionIterations:10,velocityIterations:8}),t=[];Ll.add(e.world,Dl.rectangle(600,Jn+50,2400,100,{isStatic:!0}));function i(r,n,a,l,f,u=!1){const c=Dl.rectangle(r,n,a,l,{friction:.65,frictionAir:.012});Ll.add(e.world,c),t.push({body:c,hp:f,roof:u,start:n,fallen:!1})}for(const[r,n]of eo[s].towers){let a=Jn;n.forEach((l,f)=>{l.forEach((u,c)=>i(r+(c-.5)*140,a-35,70,70,u)),i(r,a-98,224,56,0,f===n.length-1),a-=126})}return{engine:e,blocks:t}}function w0({body:s,start:e}){return s.position.y>e+32||Math.abs(s.angle)>.3}const R0="/games/wobble-worlds/assets/breath-BGvU5wnl.webp",C0="/games/wobble-worlds/assets/valley-DwtrLu_T.webp",Dc=new Image;Dc.src=R0;const P0=[[11,0,395,381],[438,0,377,381],[842,0,409,383],[24,429,358,353],[414,529,424,147],[867,428,365,355],[15,805,381,417],[443,794,335,432],[829,883,422,248]],na={x:337,y:442};function D0(s,e,t){const i=document.createElement("canvas");i.style.cssText="position:absolute;inset:0;width:100%;height:100%;background:center / 100% 100% no-repeat url("+C0+")",document.body.insertBefore(i,document.querySelector("nav"));const r=i.getContext("2d"),{blocks:n,engine:a}=b0(s),l=eo[s].ammo.slice();let f=0,u,c,d,h=0,o=-10,m=0,g=0,p=!1,v=1,A=0,b=0;const T=[],_=[];function y(U,F,N,V,k){const[ne,fe,le,Pe]=P0[U];r.drawImage(Dc,ne,fe,le,Pe,F-V/2,N-k/2,V,k)}function S(U,F,N,V,k="white"){r.font="1000 "+V+"px system-ui",r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.strokeStyle="#422044",r.lineWidth=V*.19,r.strokeText(String(U),F,N),r.fillStyle=k,r.fillText(String(U),F,N)}function E(U,F,N){r.save(),r.translate(U,F),r.scale(N,14);const V=r.createRadialGradient(0,0,0,0,0,1);V.addColorStop(0,"#32152488"),V.addColorStop(1,"#29162200"),r.fillStyle=V,r.fillRect(-1,-1,2,2),r.restore()}function x(U,F,N=!1){const V=N?["#ff3974","#27e2ff","#ffdb39","#ad67ff"]:["#ff6826","#ffce47","#fff7ad","#bb7032"];for(let k=0;k<32;k++)T.push({x:U,y:F,vx:Math.random()*490-245,vy:-Math.random()*480,life:.45+Math.random()*.42,size:3+Math.random()*8,color:V[k%4]})}function M(U){if(!d)return;const{x:F,y:N,power:V}=d;if(x(F,N),e(120,32),e(680,94,.045),U.hp&&(U.hp-=V,U.hp<=0)){x(F,N),$n.Composite.remove(a.world,U.body),n.splice(n.indexOf(U),1),U.hp<0?d.power=-U.hp:d=void 0;return}$n.Body.setVelocity(U.body,{x:1.6,y:-.45}),d=void 0}function w(U){if(h+=U,d){d.x+=d.vx*U,d.y+=d.vy*U+450*U*U,d.vy+=900*U;const F=n.find(N=>$n.Query.point([N.body],d).length);F?M(F):(d.y>=Jn||d.x>1230)&&(x(d.x,d.y),e(155,47),d=void 0),d||(m=h+1.35)}$n.Engine.update(a,U*1e3);for(const F of n)if(F.roof&&!F.fallen&&w0(F)){F.fallen=!0;const{x:N,y:V}=F.body.position;x(N,V,!0),_.push({x:N,y:V-70,age:0}),e(520,1150),e(720,1400,.14)}for(const F of _)F.age+=U;for(const F of T)F.x+=F.vx*U,F.y+=F.vy*U,F.vy+=900*U,F.life-=U;!g&&!d&&(p=n.every(F=>!F.roof||F.fallen),(p||!l.length&&h>m+.7)&&(c=u=void 0,g=h,p?[392,494,587,784].forEach((F,N)=>e(F,F,.12*N)):e(330,145)))}const C=U=>600+(U-(l.length-1)/2)*110;function D(U){return{x:(U.clientX-A)/v,y:(U.clientY-b)/v}}i.onpointerdown=U=>{if(!U.isPrimary||d)return;const F=D(U);if(g){h>g+.75&&Math.abs(F.x-600)<170&&Math.abs(F.y-342)<52&&t(p&&s===4?-1:0,p?s+1:s);return}if(!l.length)return;const N=l.findIndex((V,k)=>Math.hypot(F.x-C(k),F.y-639)<53);if(N>=0){f=N,e(420,650);return}h<m-.65||(i.setPointerCapture(U.pointerId),c=F,u=void 0)},i.onpointermove=U=>{if(!c||!U.isPrimary)return;const F=D(U),N=c.x-F.x,V=c.y-F.y;u=N>12?{x:Math.min(1120,N*5+260),y:Math.max(-910,Math.min(365,V*5))}:void 0},i.onpointercancel=()=>{c=u=void 0},i.onpointerup=U=>{U.isPrimary&&(u&&!g&&(d={...na,vx:u.x,vy:u.y,power:l.splice(f,1)[0]},o=h,f=0,e(110,680),e(230,52,.07)),c=u=void 0)};function B(){const U=Math.min(devicePixelRatio,2);(i.width!==Math.round(innerWidth*U)||i.height!==Math.round(innerHeight*U))&&(i.width=Math.round(innerWidth*U),i.height=Math.round(innerHeight*U)),v=Math.min(innerWidth/1200,innerHeight/700),A=(innerWidth-1200*v)/2,b=(innerHeight-700*v)*.83,r.setTransform(v*U,0,0,v*U,A*U,b*U),r.clearRect(-A/v,-b/v,innerWidth/v,innerHeight/v);for(const[N]of eo[s].towers)E(N,Jn,170);E(219,Jn,148);const F=h-o<.39;y(F?2:u?1:0,219,461+Math.sin(h*4)*2,245,242);for(const N of n){const{position:V,angle:k}=N.body;r.save(),r.translate(V.x,V.y),r.rotate(k),N.hp?(y(3,0,0,72,72),S(N.hp,0,1,37)):(N.roof&&!N.fallen&&(y(6,-36,-98,142,146),y(7,63,-74-Math.abs(Math.sin(h*4))*6,78,101)),y(4,0,0,229,60)),r.restore()}for(const{x:N,y:V,age:k}of _){k<1.6&&(r.save(),r.translate(N-42-190*k,V-470*k+540*k*k),r.rotate(-k*6),y(6,0,0,142,146),r.restore());const ne=N+k*250,fe=Math.min(Jn-45,V-430*k+565*k*k)-Math.abs(Math.sin(k*12))*15;y(7,ne,fe,75,97)}if(u)for(let N=1;N<=264;N++){const V=N/120,k=na.x+u.x*V,ne=na.y+u.y*V+450*V*V;if(ne>Jn||k>1200)break;const fe=n.find(le=>$n.Query.point([le.body],{x:k,y:ne}).length);if(!(!fe&&N%4!==0)&&(r.beginPath(),r.arc(k,ne,fe?11:5,0,Math.PI*2),r.fillStyle="white",r.fill(),r.strokeStyle="#4b3159aa",r.lineWidth=2,r.stroke(),fe)){const le=l[f];if(fe.hp){const Pe=Math.max(le,fe.hp),q=Math.min(le,fe.hp);S(`${Pe} − ${q} = ${Pe-q}`,k-90,ne-72,30,"#ffec82")}break}}d&&(r.save(),r.translate(d.x,d.y),r.rotate(Math.atan2(d.vy,d.vx)),y(8,-18,0,105,63),r.restore(),S(d.power,d.x,d.y,27));for(let N=T.length-1;N>=0;N--){const V=T[N];if(V.life<0){T.splice(N,1);continue}r.save(),r.translate(V.x,V.y),r.rotate(V.life*12),r.fillStyle=V.color,r.fillRect(0,0,V.size,V.size*1.35),r.restore()}if(S("Topple the flags!",600,(innerHeight*.06-b)/v,36),o<0&&!u){const N=["Pull back to breathe fire","Tap a fireball to choose","Try both towers","Pull down for a high arc",""][s];S(N,285,309,27)}l.forEach((N,V)=>{const k=C(V);r.beginPath(),r.arc(k,639,44,0,Math.PI*2),r.fillStyle=V===f?"#ffcd49":"#482044c9",r.fill(),r.strokeStyle=V===f?"#fffbd9":"#ffdea6",r.lineWidth=V===f?6:3,r.stroke(),y(8,k-5,637,85,54),S(N,k+4,640,35)}),g&&h>g+.75&&(p&&S(l.length?l.length+" left!":"All clear!",600,253,36,"#ffec82"),r.fillStyle="#54284b",r.beginPath(),r.roundRect(430,300,340,90,44),r.fill(),r.fillStyle="#ffcb42",r.beginPath(),r.roundRect(430,292,340,90,44),r.fill(),S(p?s===4?"Islands  ★":"Next castle  ›":"Try again  ↻",600,338,36))}let I=performance.now(),O=0;return{frame(U){for(O+=Math.min(.08,(U-I)/1e3),I=U;O>=1/120;)w(1/120),O-=1/120;B()},stop(){i.remove(),$n.Engine.clear(a)}}}const{Bodies:L0,Body:ia,Composite:I0,Engine:Il}=Pc,ct=92,ra=60,rs=3.2;function U0(s){const e=2+s.reduce((h,o)=>h+o.mass,0),t=s.reduce((h,o)=>h+o.mass*o.col*ct,0)/e,i=s.reduce((h,o)=>h+o.mass*o.row*ct,0)/e,r=2*(t*t+i*i)+e*ct**2/6+s.reduce((h,o)=>h+o.mass*((o.col*ct-t)**2+(o.row*ct-i)**2),0),n=Il.create();n.gravity.scale=55e-5;const a=L0.rectangle(t,i,ct,ct,{frictionAir:.038});ia.setMass(a,e),ia.setInertia(a,r),I0.add(n.world,a);const l=s.filter(h=>h.lift>0),f=[{x:0,y:0,angle:0}];let u=0;for(let h=0;h<ra*rs;h++){const o=Math.cos(a.angle),m=Math.sin(a.angle);for(const v of l){const A=v.col*ct-t,b=v.row*ct-i,T=v.lift*43e-5;ia.applyForce(a,{x:a.position.x+o*A-m*b,y:a.position.y+m*A+o*b},{x:v.directed?m*T:0,y:v.directed?-o*T:-T}),a.torque-=m*T*ct*(v.directed?1.6:.62)}const g=a.velocity.x*o+a.velocity.y*m;a.force.x-=g*o*e*19e-5,a.force.y-=g*m*e*19e-5,a.torque-=a.angularVelocity*r*34e-5,Il.update(n,1e3/ra);const p=a.angle;Math.abs(p)>Math.abs(u)&&(u=p),f.push({x:a.position.x-t*Math.cos(p)+i*Math.sin(p),y:a.position.y-t*Math.sin(p)-i*Math.cos(p),angle:p})}const c=f[f.length-1];function d(h){const o=Math.min(f.length-1,Math.max(0,h*ra)),m=f[Math.floor(o)],g=f[Math.ceil(o)],p=o%1;return{x:m.x+(g.x-m.x)*p,y:m.y+(g.y-m.y)*p,angle:m.angle+(g.angle-m.angle)*p}}return{peak:u,last:c,at:d}}var Ke=(s=>(s[s.Engine=0]="Engine",s[s.Fuel=1]="Fuel",s[s.Booster=2]="Booster",s[s.Fin=3]="Fin",s[s.Pip=4]="Pip",s[s.Pop=5]="Pop",s[s.Cargo=6]="Cargo",s[s.Balloon=7]="Balloon",s[s.Envelope=8]="Envelope",s[s.Heat=9]="Heat",s[s.Rotor=10]="Rotor",s[s.Skids=11]="Skids",s[s.Prop=12]="Prop",s[s.Wheels=13]="Wheels",s[s.Wing=14]="Wing",s[s.Blimp=15]="Blimp",s[s.Fan=16]="Fan",s[s.Jet=17]="Jet",s[s.Sweep=18]="Sweep",s[s.Ring=19]="Ring",s[s.Cell=20]="Cell",s[s.Solar=21]="Solar",s[s.Crystal=22]="Crystal",s[s.Heart=23]="Heart",s[s.Bear=24]="Bear",s[s.Flag=25]="Flag",s[s.Gift=26]="Gift",s[s.Elephant=27]="Elephant",s[s.Satellite=28]="Satellite",s[s.Legs=29]="Legs",s[s.Hook=30]="Hook",s[s.Alien=31]="Alien",s[s.Brick=32]="Brick",s[s.Beam=33]="Beam",s[s.Tail=34]="Tail",s[s.Turbine=35]="Turbine",s[s.Duck=36]="Duck",s))(Ke||{});const{Engine:dn,Fuel:Pn,Booster:pn,Fin:to,Pip:cn,Pop:fn,Cargo:Ul,Balloon:hs,Envelope:ti,Heat:Dn,Rotor:rr,Skids:Lc,Prop:sr,Wheels:ss,Wing:mr,Blimp:ni,Fan:as,Jet:Di,Sweep:gr,Ring:ar,Cell:ds,Solar:ps,Crystal:or,Heart:Fl,Bear:$r,Flag:Kr,Gift:Nl,Elephant:Ol,Satellite:Zr,Legs:no,Hook:Ci,Alien:sa,Brick:aa,Beam:Jr,Tail:nr,Turbine:ms,Duck:F0}=Ke;function We(s,e=0,t=0){return{pic:s,lift:e,weight:t}}const Ft=[We(1,5),We(2),We(3,4),We(4),We(5,0,2),We(6,0,3),We(15,0,4),We(32,2),We(33,5),We(34,2),We(35,4),We(36),We(37,5),We(38),We(39,2),We(40,8),We(41,3),We(42,5),We(43,2),We(44,6),We(45,2),We(46,4),We(47,8),We(28),We(29,0,1),We(30),We(31,0,2),We(53,0,8),We(55,0,4),We(56),We(61),We(58,0,2),We(68),We(69),We(70),We(71,4),We(79,0,1)];function Ut(s,e,t,i,r){return{name:s,goal:e,target:t,tray:i,bring:r}}const ii=[Ut("Balloon chair",48,6,[hs,$r,cn,aa,F0],[]),Ut("Hot-air balloon",8,7,[ti,Dn,cn,$r,Jr,Fl],[cn]),Ut("Bunny rescue",49,8,[rr,Lc,Ci,fn,Jr,nr,ms],[Ci]),Ut("Across the sea",51,9,[sr,mr,ss,cn,aa,nr,ms],[]),Ut("Toy delivery",52,8,[sr,mr,Ul,Nl,$r,ss,nr],[Nl,$r]),Ut("Elephant airlift",59,10,[ni,as,Ol,Ci,Dn,Jr,fn],[Ol]),Ut("Rainbow race",9,14,[Di,gr,fn,ss,Pn,aa,nr],[fn]),Ut("Moon rocket",10,17,[dn,Pn,pn,to,cn,Kr,fn],[cn,Kr]),Ut("Alien rescue",54,16,[ar,ds,Ci,fn,Jr,sa],[Ci,fn]),Ut("Satellite launch",55,20,[pn,Pn,dn,Zr,to,cn,Ul],[Zr]),Ut("Saturn explorer",12,22,[dn,ps,no,Pn,cn,fn,Kr],[no,cn,fn]),Ut("Galaxy portal",57,27,[or,ds,gr,sa,Zr,Fl,Kr],[sa,Zr])],Vt=ii.length,Ic={col:0,row:0},io=(s,e)=>Math.abs(s.col-e.col)+Math.abs(s.row-e.row);function Uc(s){const e=[Ic,...s],t=[];for(let i=-2;i<=2;i++)for(let r=-3;r<=3;r++){const n={row:i,col:r};Math.min(...e.map(a=>io(a,n)))===1&&t.push(n)}return t}const Bl=[hs,ti,ni,rr,Dn],zl=[Lc,ss,Ci,no,dn,Pn,pn,ar,Di,or];function N0(s){return s.reduce((e,t)=>e+t.col*(1+Ft[t.kind].weight*.25),0)}function Fc(s,e,t,i){const r=N0(s),n=r>0?-1:1;let a;t!==void 0?a={col:t,row:i??0}:Math.abs(r)>4?a={col:2*n,row:0}:Bl.includes(e)&&s.some(f=>f.row===-1&&f.col===0)?a={col:n,row:-1}:Bl.includes(e)?a={col:0,row:-1}:[pn,to,mr,gr,ps].includes(e)?a={col:r===0?-1:n,row:0}:zl.includes(e)?a={col:0,row:1}:a={col:e===nr?-1:n,row:0};const l=f=>(t===void 0&&zl.includes(e)&&f.row<0?48:0)+io(a,f)*10+(t===void 0?Math.abs(r+f.col)*1.3:0)+io(Ic,f);return Uc(s).sort((f,u)=>l(f)-l(u))[0]}function Nc(s,e,t,i){if(s.length>=20)return;const r=Fc(s,e,t,i);if(!r)return;const n=s.find(a=>[ni,ti].includes(a.kind)&&a.row===-1&&a.col===0);e===Dn&&t===void 0&&n&&!s.some(a=>a.row===-2&&a.col===0)?(n.row=-2,s.push({kind:e,row:-1,col:0})):s.push({kind:e,...r})}function O0(s,e){const t=s.indexOf(e);t>=0&&s.splice(t,1)}function Hl(s,e){const t=ii[e],i=t?.bring.slice()??[],r=S=>s.filter(E=>E.kind===S).length;let n=0,a=0;for(const{kind:S}of s){const E=Ft[S];n+=E.lift,a+=E.weight;const x=i.indexOf(S);x>=0&&i.splice(x,1)}const l=r(ti)+r(ni),f=r(Dn),u=r(Pn),c=r(dn)+r(pn)+r(Di),d=l>0&&f<Math.ceil((l*2+a)/3),h=c>0&&u<Math.ceil((c+a/3)/3);l||(n-=f*2),c&&(n+=u*4);const o=Math.max(0,n-a),m=t?.target??20,g=U0(s.map(({col:S,row:E,kind:x})=>{const M=Ft[x],w=[dn,pn,Di,or,rr,sr,as,ms,ar].includes(x),C=[hs,ti,ni].includes(x),D=[dn,pn,Di].includes(x);return{col:S,row:E,directed:w,mass:(C?.1:.34)+M.weight*.42,lift:x===Dn?0:M.lift+(D?u*4/c:0)+([ti,ni].includes(x)?f*2/l:0)}})),p=-g.peak,v=Math.abs(p)>1.09,A=g.last.y>=0,b=r(sr)+r(ms);function T(){if(d)return Dn;if(h)return Pn;if(t){switch(e){case 0:if(o<m)return hs;break;case 1:if(!l)return ti;break;case 2:if(!r(rr))return rr;break;case 3:case 4:if(!b)return sr;if(!r(mr))return mr;break;case 5:if(!l)return ni;if(!r(as))return as;break;case 6:if(!c)return Di;if(!r(gr))return gr;break;case 7:case 9:case 10:if(!c)return dn;break;case 8:if(!r(ar))return ar;if(!r(ds))return ds;break;case 11:if(!r(or))return or;break}if(i.length)return i[0];if(A||o<m)return e===7?r(pn)<2?pn:Pn:e===10?r(ps)<2?ps:dn:e===1||e===5?Dn:t.tray[0]}}const _=T(),y=d?"cold":h?"dry":v?"spin":o?_!==void 0&&o>=m?"loop":A||o<m&&t?"heavy":void 0:"spring";return{power:o,weight:a,target:m,missing:i,motion:g,lean:p,mishap:y,arrived:!!t&&!y,hint:y==="spin"?void 0:_}}const B0="/games/wobble-worlds/assets/blocks-DcMDRHdt.webp",z0="/games/wobble-worlds/assets/cabins-BIaOg-v-.webp",H0="/games/wobble-worlds/assets/flyParts-ph4pOvUx.webp",k0="/games/wobble-worlds/assets/flyWorlds-BoRRxonU.webp",V0="/games/wobble-worlds/assets/spaceToys-Bbk_fBCz.webp",G0="/games/wobble-worlds/assets/factory-DmrNfF22.webp",W0="/games/wobble-worlds/assets/voyage-B9CtCihI.webp";function ri(s){const e=new Image;return e.src=s,e}const X0=ri(V0),oa=ri(G0),kl=ri(W0),Vl=[[23,17,161,164],[179,12,315,168],[346,15,464,166],[511,8,603,171],[22,175,158,318],[174,171,316,315],[331,174,478,315],[503,174,605,318],[10,336,159,447],[160,331,328,456],[330,319,472,463],[481,318,628,459],[1,467,177,605],[176,460,327,609],[327,463,474,608],[481,472,621,602],[11,10,149,154],[174,8,302,151],[324,25,477,141],[483,35,639,131],[2,173,153,287],[164,182,316,292],[318,185,481,272],[505,154,618,299],[4,319,155,438],[176,299,301,453],[321,296,470,445],[478,316,638,430],[9,464,151,593],[175,458,303,602],[331,458,470,598],[487,458,631,599],[23,11,136,153],[169,8,311,154],[335,10,460,153],[475,54,640,123],[0,194,160,287],[163,161,317,301],[322,192,474,292],[476,188,640,288],[0,350,160,443],[170,321,312,467],[316,342,476,454],[476,343,640,452],[1,522,159,602],[186,480,293,634],[316,502,479,609],[505,478,609,636],[6,0,157,155],[190,0,304,155],[322,22,475,147],[478,0,638,157],[1,157,159,312],[160,166,320,305],[326,156,476,313],[474,165,640,293],[1,330,160,452],[164,312,318,468],[318,317,475,463],[477,321,640,457],[4,476,155,625],[174,466,306,628],[313,486,478,610],[478,486,640,624],[11,10,153,153],[169,10,311,154],[329,10,470,153],[489,10,629,154],[9,177,150,310],[168,176,308,310],[315,181,486,299],[486,163,639,317],[10,327,150,468],[170,326,310,468],[329,327,470,468],[489,327,629,469],[1,476,158,626],[175,475,298,625],[319,481,473,628],[483,476,637,628]],Y0=[X0,ri(z0),ri(H0),ri(k0),ri(B0)],kt=(s,e=0,t=1)=>Math.max(e,Math.min(t,s));function Gl(s){if(s.grid)return s;const e=[];for(const t of s.ship)Ft[t.kind]&&Nc(e,t.kind,t.col,1-t.row);return{base:s.base,ship:e,grid:!0}}function ir(s,e){try{return JSON.parse(localStorage.getItem("wobble."+s)??"null")??e}catch{return e}}function Xn(s,e){try{localStorage.setItem("wobble."+s,JSON.stringify(e))}catch{}}function q0(){const s=ir("flight",0);return ii[s]||s===Vt?s:0}function $0(s,e,t){const i=s===Vt,r=ii[s],n=i?"crazy":"machine"+s;let a=ir("flown",0);const l=ir(n,{base:i?0:s,ship:[]}),f=Gl(l),{ship:u}=f;let c=f.base;const d=["ship","sandbox"].map($=>({base:7,ship:ir($,[])})).filter($=>$.ship.length),h=ir("favorites",d).map(Gl);!i&&!l.grid&&u.length&&(o()<0&&h.push(structuredClone(f)),Xn("favorites",h),u.length=0,Xn(n,f));function o(){return h.findIndex($=>JSON.stringify($)===JSON.stringify(f))}Xn("flight",s);const m=ii.slice(0,a+1),g=r?.tray??[...new Set([...m.flatMap($=>$.tray),...d.length?ii[7].tray:[],...u.map($=>$.kind)])],p=Math.ceil(g.length/7);let v=0,A=!1,b=0,T=-1,_=!1,y=1,S=0,E=0,x=0;const M=()=>g.slice(v*7,v*7+7),w=$=>(p>1?547:600)+($-(M().length-1)/2)*Math.min(178,(p>1?990:1060)/M().length),C=document.createElement("canvas");C.style.cssText="position:absolute;inset:0;width:100%;height:100%",document.body.insertBefore(C,document.querySelector("nav"));const D=C.getContext("2d");let B=Hl(u,s);function I(){_=!1,x=b,B=Hl(u,s),Xn(n,f)}let O;function U($){return{x:($.clientX-S)/y,y:($.clientY-E)/y}}const F=[];C.onpointerdown=$=>{if(!$.isPrimary||O)return;const ce=U($),Y=(ve,L,R=50,G=50)=>Math.abs(ve-ce.x)<R&&Math.abs(L-ce.y)<G;if(A){Fe(ce);return}if(T>=0){if(!_)return;B.arrived&&Y(763,641,145)?t(3,s+1):Y(B.arrived?440:600,641,145)&&(T=-1,e(580,310));return}if(Y(188,180,69)){const ve=o();ve>=0?h.splice(ve,1):h.unshift(structuredClone(f)),Xn("favorites",h),e(460,ve>=0?230:940);return}if(i&&Y(1050,260,116,94)){c=f.base=(c+1)%m.length,I();return}if(Y(975,44,86)){A=!0;return}if(Y(1050,505,116)){if(T=b,B.mishap)if(B.mishap==="dry")for(let ve=0;ve<5;ve++)e(100-ve*9,45,1+ve*.11);else if(B.mishap==="cold")for(let ve=0;ve<10;ve++)e(800-ve*56,105,1+ve*.12);else e(720,72,1.35);_=!1,e(300,600),e(460,900,.16);for(let ve=0;ve<8;ve++)e(c<2?320+ve*52:68+ve*10,c<2?540+ve*54:50,.3+ve*.09);return}if(Y(154,505,103)){u.length=0,I(),e(400,110);return}if(p>1&&Y(1140,669,58,70)){v=(v+1)%p;return}const oe=F.slice().reverse().find(ve=>Y(ve.x,ve.y,ve.w/2,ve.h/2))?.piece,Se=oe?.kind??M().find((ve,L)=>Y(w(L),667,72,72));Se!==void 0&&(O={kind:Se,source:oe,start:ce,pos:ce},C.setPointerCapture($.pointerId))},C.onpointermove=$=>{$.isPrimary&&O&&(O.pos=U($))},C.onpointercancel=()=>{O=void 0},C.onpointerup=$=>{if(!O||!$.isPrimary)return;const{kind:ce,start:Y,source:oe}=O,Se=U($);O=void 0;const ve=Math.hypot(Y.x-Se.x,Y.y-Se.y)<27;oe&&O0(u,oe),(ve?!oe:Se.y<590)&&Nc(u,ce,ve?void 0:Pe(Se).col,ve?void 0:Pe(Se).row),I(),e(oe?550:420,oe?250:790)};function N($,ce,Y,oe,Se,ve=!1){const L=Y0[Math.floor($/16)];if(!L.naturalWidth)return;const[R,G,Z,se]=Vl[$],J=L.naturalWidth/640,Ee=Se??oe*(se-G)/(Z-R);D.save(),D.translate(ce,Y),ve&&D.scale(-1,1),D.drawImage(L,R*J,G*J,(Z-R)*J,(se-G)*J,-oe/2,-Ee/2,oe,Ee),D.restore()}function V($,ce,Y,oe,Se="#233458eb",ve=24){D.fillStyle=Se,D.beginPath(),D.roundRect($-Y/2,ce-oe/2,Y,oe,ve),D.fill()}function k($,ce,Y,oe,Se="white"){D.font="1000 "+oe+"px system-ui",D.textAlign="center",D.textBaseline="middle",D.strokeStyle="#342044",D.lineWidth=oe*.17,D.lineJoin="round",D.strokeText(String($),ce,Y),D.fillStyle=Se,D.fillText(String($),ce,Y)}function ne($,ce,Y,oe,Se=!1){V(ce,Y+8,oe,80,Se?"#93243c":"#ac5229",42),V(ce,Y,oe,80,Se?"#ff3e42":"#ffc644",42),V(ce,Y-30,oe-74,6,"#ffffff82"),k($,ce,Y,Se?36:29)}function fe($){$.naturalWidth&&D.drawImage($,-S/y,-E/y,innerWidth/y,innerHeight/y)}function le($,ce,Y,oe){const[Se,ve,L,R]=Vl[$];N($,ce,Y,oe*Math.min(1,(L-Se)/(R-ve)))}const Pe=({x:$,y:ce})=>({col:Math.round(($-600)/ct),row:Math.round((ce-331)/ct)}),q=[16,17,64,65,66,74,67,0,72,0,73,75],ie=()=>q[c];function he($,ce,Y,oe=0,Se=!1,ve=0,L=0){D.save(),D.translate($,ce),D.rotate(oe),D.scale(Y,Y);const R=B.mishap==="cold"?1-.65*L:1,G=L>0,Z=u.filter(re=>!Se&&re===O?.source?!1:!B.arrived||ve<=.67?!0:!(c===4&&[Ke.Gift,Ke.Bear].includes(re.kind)||[9,11].includes(c)&&re.kind===Ke.Satellite));if(!Se){const re=O&&O.pos.y<590?Pe(O.pos):void 0,_e=re&&O&&Z.length<20?Fc(Z,O.kind,re.col,re.row):void 0;for(const Me of Z.length>=20?[]:Uc(Z)){const ae=Me.col*ct,ue=Me.row*ct;Me.col===_e?.col&&Me.row===_e.row?V(ae,ue,91,88,"#ffec70ea",19):(V(ae,ue,O?63:36,O?63:36,O?"#ffffff99":"#ffffff53",19),k("+",ae,ue,O?29:19,"#fff6b8"))}}function se(re){const _e=B.arrived&&c===9&&re.kind===Ke.Booster?kt((ve-.45)*3)**2:0;return{a:re.col*ct+Math.sign(re.col)*_e*150,b:re.row*ct*R+_e*1100,detached:_e}}const J=[{a:0,b:0}],Ee=Z.map(se).filter(re=>!re.detached);for(;Ee.length;){let re=1/0,_e=0,Me=J[0];for(const ue of J)Ee.forEach((Ce,me)=>{const ge=(ue.a-Ce.a)**2+(ue.b-Ce.b)**2;ge<re&&(re=ge,_e=me,Me=ue)});const ae=Ee.splice(_e,1)[0];for(const[ue,Ce]of[["#7c3d20",24],["#ffb32a",17],["#ffe28b",6]])D.strokeStyle=ue,D.lineWidth=Ce,D.beginPath(),D.moveTo(Me.a,Me.b),D.lineTo(ae.a,ae.b),D.stroke();J.push(ae)}le(ie(),0,0,99);for(const re of Z){const{a:_e,b:Me}=se(re),ae=re.kind;Se||F.push({piece:re,x:$+_e*Y,y:ce+Me*Y,w:95*Y,h:91*Y}),D.save(),D.translate(_e,Me),Se&&[Ke.Booster,Ke.Engine,Ke.Jet,Ke.Crystal].includes(ae)&&(G?le(76,0,51+L*82,75*(1-L)):N(7,0,70,44,74+Math.sin(50*b)*18)),Se&&[Ke.Prop,Ke.Fan,Ke.Turbine].includes(ae)&&!G&&D.rotate(b*18),ae===Ke.Rotor&&!G&&D.scale(.22+.78*Math.abs(Math.cos(b*(Se?21:2))),1),[Ke.Blimp,Ke.Envelope,Ke.Balloon].includes(ae)&&(D.rotate(Math.sin(b*3+re.col)*.09),G&&D.scale(1.05,1-.84*L)),ae===Ke.Heat&&G&&D.scale(1,1-.8*L),[Ke.Wing,Ke.Fin,Ke.Sweep,Ke.Solar].includes(ae)&&re.col>0&&D.scale(-1,1);const ue=[Ke.Rotor,Ke.Blimp,Ke.Wing,Ke.Sweep].includes(ae),Ce=!Z.some(me=>me!==re&&me.row===re.row&&Math.abs(me.col-re.col)===1);le(Ft[ae].pic,0,0,ue&&Ce&&re.row!==0?170:ue?108:94),D.restore()}D.restore()}let Ae=0;function be(){return[...ii.map((ce,Y)=>({x:215+Y%4*175,y:185+Math.floor(Y/4)*176,i:Y})),{x:951,y:173,i:Vt}]}function Fe($){const ce=(Y,oe,Se,ve)=>Math.abs(Y-$.x)<Se&&Math.abs(oe-$.y)<ve;for(const{x:Y,y:oe,i:Se}of be())if(ce(Y,oe,Se===Vt?134:80,79)){Se<=a||Se===Vt?t(3,Se):e(490,320);return}if(ce(953,615,124,39)&&h.length>4){Ae=(Ae+1)%Math.ceil(h.length/4);return}for(let Y=0;Y<4;Y++){const oe=h[Y+Ae*4];if(oe&&ce(882+Y%2*137,365+Math.floor(Y/2)*139,65,66)){Xn("crazy",oe),t(3,Vt);return}}A=!1}function qe(){V(600,375,2400,1800,"#1d1b3dc9"),V(600,375,1040,616,"#24365b",50),k("×",1080,99,40);for(const{x:$,y:ce,i:Y}of be()){const oe=Y>a&&Y!==Vt;D.globalAlpha=oe?.45:1,V($,ce,Y===Vt?268:156,148,Y===s?"#ffcd49":"#fff1c8"),Y===Vt?(le(47,$-52,ce-16,82),le(32,$+46,ce-17,83),k("Crazy Workshop",$,ce+46,24)):(le(16+Y,$,ce,124),k(Y+1,$-54,ce-50,25),Y<a&&le(60,$+53,ce+47,49)),D.globalAlpha=1}k("Favorites",950,278,27,"#ffbfc3"),h.slice(Ae*4,Ae*4+4).forEach(($,ce)=>{const Y=882+ce%2*137,oe=365+Math.floor(ce/2)*139;V(Y,oe,126,126,"#ace7ff"),le(q[$.base],Y,oe-11,45);for(const Se of $.ship)le(Ft[Se.kind].pic,Y+Se.col*16,oe-11+Se.row*16,18);$.ship.slice(0,4).forEach((Se,ve)=>le(Ft[Se.kind].pic,Y-43+ve*29,oe+42,30))}),h.length||le(28,950,427,100),h.length>4&&k("More  ›",953,615,28)}function z(){if(A){qe();return}if(F.length=0,V(188,180,120,105,o()>=0?"#ffc943":"#233458eb"),le(28,188,177,76),k(o()>=0?"✓":"+",227,206,33),i&&(V(1050,260,223,174),le(ie(),1028,260,112),k("›",1130,260,52)),he(600,331,1+.04*Math.max(0,1-(b-x)*5)),ne("Clear",154,505,184),ne("Launch!",1050,505,226,!0),V(982,44,157,64),k("Trips ▾",982,44,28),k(r?.name??"Crazy Workshop",600,45,36,"#ffec85"),r){V(1050,256,224,266),le(r.goal,1050,203,134),V(1050,296,184,22,"#14223d");const $=180*kt(B.power/B.target);$&&V(960+$/2,296,$,18,"#8df059"),r.bring.forEach((ce,Y)=>{const oe=1050+(Y-(r.bring.length-1)/2)*Math.min(58,200/r.bring.length),Se=u.filter(ve=>ve.kind===ce).length>r.bring.slice(0,Y).filter(ve=>ve===ce).length;V(oe,347,49,49,Se?"#83ef81":"#fff3d8",14),le(Ft[ce].pic,oe,347,42)}),B.arrived&&le(60,1135,134,74),B.mishap==="spin"&&k(B.lean>0?"←":"→",1050,202,68,"#ffde53")}M().forEach(($,ce)=>{const Y=w(ce),oe=!B.arrived&&B.hint===$&&(s<3||_||Math.floor(b-x)>10);V(Y,674,135,130,"#743826"),V(Y,666,135,130,oe?"#ffd43c":"#fff2cd"),oe&&V(Y,666,121,116,"#fff9cb"),le(Ft[$].pic,Y,664,101+(oe?Math.sin(b*5)*7:0));const Se=u.filter(ve=>ve.kind===$).length;Se&&k(Se,Y+46,711,29)}),p>1&&ne("›",1140,665,92),O&&(D.globalAlpha=.78,le(Ft[O.kind].pic,O.pos.x,O.pos.y-27,105),D.globalAlpha=1)}function je($,ce){const Y=ce==="dry",oe=ce==="cold",Se=ce==="spin"||ce==="loop",ve=ce==="spring",L=kt($/1.1),R=kt(($-1.1)/1.35),G=Math.max(0,$-2.45),Z=Math.sin(L*Math.PI/2)*(1-R**2),se=Math.abs(Math.sin(G*10))*Math.exp(-G*3),J=Math.sign(B.lean)||1,Ee=B.motion.at(Se?Math.min($,2.45):Math.min($,1.1)),_e=600+160*Math.tanh(Ee.x/160)+(oe?65*Math.sin(13*$)*Z:0),Me=Ee.angle*(1-R)+(Se?-J*Math.PI*(1-(1-R)**2):oe?Math.sin($*19)*.22*Z+R*.2:Y?Math.sin($*25)*.12*Z:J*(R*Math.PI*.46+.17*Math.sin(10*$)*Z)),ue=525-.76*(Math.max(0,...u.map(me=>me.col*ct*Math.sin(Me)+me.row*ct*Math.cos(Me)*(oe?1-.65*R:1)))+47),Ce=(1-R*R)*(360-(ve?56:148)*Math.sin(L*Math.PI/2))+R*R*ue-se*92;if(fe(oa),Y){le(2,976,182,89),V(976,251,178,38);const me=164*(1-L);if(me>0&&V(894+me/2,251,me,25,L>.6?"#ff5444":"#9beb50"),R>0){const ge=Math.min(0,...u.map(H=>H.row))*ct*.76,ke=Math.max(156,Ce+ge-116);if(N(14,_e,ke,218,162),R<.52)for(let H=0;H<5;H++)le(76,_e+(H-2)*R*168,Ce+95+R*146,85*(1-R*1.9))}}if(ve||R>.74){const me=54+Z*62+se*39;N(ve?77:78,_e,579-me/2,186,me)}if(oe&&R>0&&R<1)for(let me=0;me<8;me++){const ge=(R*2+me/8)%1;le(76,_e+Math.sin(me*12)*ge*210,Ce-87-ge*134,57*(1-ge))}if(he(_e,Ce,.76,Me,!0,0,R),R>0){if(!Y)for(let me=0;me<3;me++){const ge=b*5+me*2.094;le(me===1?79:60,_e+116*Math.cos(ge),Ce-154+Math.sin(ge)*31,57)}k(Y?"Pffft!":oe?"Fffffff…":Se?"Whoooa!":ve?"Boing!":"Plop!",600,76,51,"#ffec85")}G&&(_||(_=!0,e(96,550),e(460,136,.18),e(239,550,.4)),V(982,429,183,129),B.hint!==void 0&&u.length<20?(k("+",934,430,54),le(Ft[B.hint].pic,1017,429,90)):ce==="spin"?k(J>0?"←":"→",982,425,80,"#ffdb54"):k("−",982,425,80),ne("↻  Build again",600,641,278))}function Be($){if(B.mishap)return je($,B.mishap);const ce=B.arrived,Y=B.power/B.target,oe=B.motion,Se=kt(rs/Math.sqrt(Math.max(1,Y)),1.45,rs),ve=kt($/Se),L=$-Se,R=oe.at(ve*rs),G=kt(R.y/oe.last.y),Z=kt(Y)*G,se=innerWidth/y,J=innerHeight/y,Ee=Math.max(J*1.8,se*1.5);kl.naturalWidth&&D.drawImage(kl,-S/y,-E/y-(Ee-J)*(1-Z*(i?.99:c<7?.22:.88)),se,Ee),D.save(),D.globalAlpha=1-kt(Z*6),fe(oa),D.restore();const re=(...ee)=>u.some(te=>ee.includes(te.kind)),_e=i?re(Ke.Wing,Ke.Sweep,Ke.Jet,Ke.Prop):[3,4,5,6,11].includes(c),Me=i?re(Ke.Engine,Ke.Booster,Ke.Crystal):[7,9,10].includes(c),ae=R.angle,ue=Math.cos(ae),Ce=Math.sin(ae),me=Me?.74:.86,ge=Math.max(0,...u.map(ee=>ee.col*ue-ee.row*Ce))*ct*me,ke=R.x>0&&!i&&c!==0?Math.max(60,225-ge):185,H=600+ke*Math.tanh(R.x/ke),de=Math.min(0,...u.map(ee=>ee.col*Ce+ee.row*ue))*ct*me,xe=Math.max(68-de,338+105*Math.tanh(R.y/290));if(_e)for(let ee=0;ee<5;ee++)N(8,(ee*351+1800-G*1720)%1750-240,410+ee*43,190);if(Me)for(let ee=0;ee<7;ee++)le(60,110+ee*164,(ee*189+G*1300)%950-110,49);const Te=960+(1-G)*550;if(i)le(8,Te,395,222);else if(c===0){N(48,Te-350,540,290);for(let ee=0;ee<3;ee++)N(62,Te-580+ee*209,385-ee*56-(Y>=3?G**6*520:0),84)}else if(c===2||c===8){N(c===2?50:54,Te,493,263);const ee=u.find(tt=>tt.kind===Ke.Hook),te=(ee?.col??0)*ct*me,Re=(ee?.row??0)*ct*me,ze=ce?kt((ve-.73)*4):0;N(c===2?49:58,Te+(H+te*ue-Re*Ce-Te)*ze,328+(xe+te*Ce+Re*ue+66-328)*ze-Math.sin(ze*Math.PI)*56,94)}else c===9||c===11?(N(c===9?10:57,Te,c===9?414:252,242),c===11&&ce&&L>0&&le(13,Te,252,kt(L*2)*224)):r&&N(r.goal,Te,[3,4,5].includes(c)?422:243,235);if(ce&&[4,9,11].includes(c)&&G>.67){const ee=(G-.67)/.33,te=H+(960-H)*ee,Re=xe+((c===4?309:147)-xe)*ee-96*Math.sin(ee*Math.PI);c===4?(le(29,te-41,Re,83),le(31,te+41,Re,83)):le(55,te,Re,125)}if(he(H,xe,me,ae,!0,G),!(L<0)){if(_||(_=!0,ce&&s>=a&&(a=s+1,Xn("flown",a)),(ce?[392,494,587,784]:[440,330]).forEach((ee,te)=>e(ee,ee,.11*te))),ce){for(let ee=0;ee<48;ee++){const te=ee*2.4,Re=120+ee%7*54;le(60,600+Math.cos(te)*Re,290+Math.sin(te)*Re+L*310,18+ee%24)}k(r.name+"!",600,539,44,"#ffec85")}else B.hint!==void 0&&(V(600,514,152,91),k("+",565,514,46),le(Ft[B.hint].pic,626,514,77));ne("↻  Build again",ce?440:600,641,278),ce&&ne(s===Vt-1?"Workshop ›":"Next trip ›",763,641,280),ce&&le(s===Vt-1?47:17+s,781,592,64)}}let Ie=performance.now();return{frame($){const ce=Math.min(.09,($-Ie)/1e3);Ie=$,b+=ce;const Y=Math.min(2,devicePixelRatio);(C.width!==Math.round(innerWidth*Y)||C.height!==Math.round(innerHeight*Y))&&(C.width=Math.round(innerWidth*Y),C.height=Math.round(innerHeight*Y)),y=Math.min(innerWidth/1200,innerHeight/750),S=(innerWidth-1200*y)/2,E=(innerHeight-750*y)/2,D.setTransform(y*Y,0,0,y*Y,S*Y,E*Y),T<0?(fe(oa),z()):Be(b-T)},stop(){C.remove()}}}let Rn;const ki=new n0({antialias:!0,alpha:!0}),Mo=ki.domElement;document.body.prepend(Mo);function Oc(){ki.setPixelRatio(Math.min(devicePixelRatio,2)),ki.setSize(innerWidth,innerHeight)}Oc();window.onresize=Oc;const lr=document.querySelector("header"),_s=document.querySelector("nav"),la=document.querySelector("footer");window.self!==window.top&&(_s.style.left="108px");let jn;function os(s,e,t=0){if(!jn)return;const i=jn.createOscillator(),r=jn.createGain(),n=jn.currentTime+t;i.type="triangle",i.frequency.setValueAtTime(s,n),i.frequency.exponentialRampToValueAtTime(e,n+.19),r.gain.setValueAtTime(.14,n),r.gain.exponentialRampToValueAtTime(.001,n+.31),i.connect(r).connect(jn.destination),i.start(n),i.stop(n+.32)}let So=-1,Bc=0,ro=!1,yo;function si(s,e=s===1?M0():s===2?p0():s===3?q0():0){if(Rn?.stop(),Rn=void 0,Mo.style.visibility=s>=0&&s!==2?"hidden":"visible",So=s,Bc=e,ro=!1,yo=void 0,lr.hidden=s>=0,_s.hidden=s<0,la.replaceChildren(),la.classList.toggle("top",s<3),s<0){document.body.style.background="",lr.style.transform="";return}if(s===3){Rn=$0(e,os,si);return}const t=[5,Fi.length,Ui.length][s];for(let i=0;i<t;i++){const r=document.createElement("i");i<=e&&(r.style.background="#ffce31"),la.append(r)}if(s===0||s===1){Rn=(s===0?D0:S0)(e,os,si);return}if(s===2){Rn=m0(e,os,si,ki);return}}_s.children[0].addEventListener("click",()=>si(-1));_s.children[1].addEventListener("click",()=>si(So,Bc));Mo.onpointerdown=s=>{if(!(Rn||ro||!s.isPrimary)&&(jn??=new AudioContext,jn.resume(),So<0)){const e=lr.getBoundingClientRect(),t=(s.clientX-e.left)/e.width,i=(s.clientY-e.top)/e.height;if(i<.15||i>1||t<.06||t>.94)return;const r=(t>.5?1:0)+(i>.53?2:0);lr.style.transformOrigin=t*100+"% "+i*100+"%",ro=!0,os(250,780);const n=performance.now();yo=a=>{const l=Math.min(1,(a-n)/400)**2;lr.style.transform="scale("+(1+l*1.25)+")",l===1&&si(r)}}};si(-1);ki.setAnimationLoop(()=>{const s=performance.now();Rn?Rn.frame(s):(ki.clear(),yo?.(s))});
