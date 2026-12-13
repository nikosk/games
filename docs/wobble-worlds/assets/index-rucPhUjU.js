(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const n of r)if(n.type==="childList")for(const o of n.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const n={};return r.integrity&&(n.integrity=r.integrity),r.referrerPolicy&&(n.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?n.credentials="include":r.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(r){if(r.ep)return;r.ep=!0;const n=t(r);fetch(r.href,n)}})();function ql(s,e,t,i,r,n){const o=document.createElement("dialog");o.className="ponds",o.innerHTML='<form method="dialog"><button aria-label="Close">×</button></form><strong></strong><section></section>',o.querySelector("strong").textContent="Choose a "+s.toLowerCase(),t===8&&(o.querySelector("section").style.gridTemplateColumns="repeat(4,1fr)");for(let f=0;f<t;f++){const u=document.createElement("button");u.textContent=String(f+1),f===e&&u.setAttribute("aria-current","true"),u.onclick=()=>i(f),o.querySelector("section").append(u)}document.body.append(o);const a=document.createElement("button");return a.className="choose",a.textContent=s+" "+(e+1)+" ▾",a.onclick=()=>{r(),o.showModal()},document.body.append(a),{get open(){return o.open},remove(){o.remove(),a.remove()}}}const co="180",Kc=0,Do=1,Zc=2,$l=1,Jc=2,mn=3,Nn=0,Pt=1,$t=2,In=0,Fi=1,Lo=2,Io=3,Uo=4,jc=5,Zn=100,Qc=101,ef=102,tf=103,nf=104,rf=200,sf=201,af=202,of=203,fa=204,ua=205,lf=206,cf=207,ff=208,uf=209,hf=210,df=211,pf=212,mf=213,gf=214,ha=0,da=1,pa=2,zi=3,ma=4,ga=5,va=6,xa=7,Kl=0,vf=1,xf=2,Un=0,_f=1,Mf=2,Sf=3,yf=4,Ef=5,Tf=6,Af=7,Zl=300,Hi=301,ki=302,_a=303,Ma=304,xs=306,Sa=1e3,ei=1001,ya=1002,Zt=1003,bf=1004,Ar=1005,nn=1006,Es=1007,ti=1008,_n=1009,Jl=1010,jl=1011,lr=1012,fo=1013,li=1014,vn=1015,xr=1016,uo=1017,ho=1018,cr=1020,Ql=35902,ec=35899,tc=1021,nc=1022,Kt=1023,fr=1026,ur=1027,ic=1028,po=1029,rc=1030,mo=1031,go=1033,Qr=33776,es=33777,ts=33778,ns=33779,Ea=35840,Ta=35841,Aa=35842,ba=35843,wa=36196,Ra=37492,Ca=37496,Pa=37808,Da=37809,La=37810,Ia=37811,Ua=37812,Fa=37813,Na=37814,Oa=37815,Ba=37816,za=37817,Ha=37818,ka=37819,Va=37820,Ga=37821,Wa=36492,Xa=36494,Ya=36495,qa=36283,$a=36284,Ka=36285,Za=36286,wf=3200,Rf=3201,Cf=0,Pf=1,Cn="",Ct="srgb",Vi="srgb-linear",os="linear",nt="srgb",hi=7680,Fo=519,Df=512,Lf=513,If=514,sc=515,Uf=516,Ff=517,Nf=518,Of=519,Ja=35044,No="300 es",rn=2e3,ls=2001;class Xi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const n=r.indexOf(t);n!==-1&&r.splice(n,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let n=0,o=r.length;n<o;n++)r[n].call(this,e);e.target=null}}}const Mt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ts=Math.PI/180,ja=180/Math.PI;function Fn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mt[s&255]+Mt[s>>8&255]+Mt[s>>16&255]+Mt[s>>24&255]+"-"+Mt[e&255]+Mt[e>>8&255]+"-"+Mt[e>>16&15|64]+Mt[e>>24&255]+"-"+Mt[t&63|128]+Mt[t>>8&255]+"-"+Mt[t>>16&255]+Mt[t>>24&255]+Mt[i&255]+Mt[i>>8&255]+Mt[i>>16&255]+Mt[i>>24&255]).toLowerCase()}function $e(s,e,t){return Math.max(e,Math.min(t,s))}function Bf(s,e){return(s%e+e)%e}function As(s,e,t){return(1-t)*s+t*e}function tn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function it(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Ye{constructor(e=0,t=0){Ye.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),n=this.x-e.x,o=this.y-e.y;return this.x=n*i-o*r+e.x,this.y=n*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _r{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,n,o,a){let f=i[r+0],u=i[r+1],c=i[r+2],d=i[r+3];const h=n[o+0],l=n[o+1],m=n[o+2],g=n[o+3];if(a===0){e[t+0]=f,e[t+1]=u,e[t+2]=c,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=l,e[t+2]=m,e[t+3]=g;return}if(d!==g||f!==h||u!==l||c!==m){let p=1-a;const v=f*h+u*l+c*m+d*g,A=v>=0?1:-1,b=1-v*v;if(b>Number.EPSILON){const x=Math.sqrt(b),y=Math.atan2(x,v*A);p=Math.sin(p*y)/x,a=Math.sin(a*y)/x}const T=a*A;if(f=f*p+h*T,u=u*p+l*T,c=c*p+m*T,d=d*p+g*T,p===1-a){const x=1/Math.sqrt(f*f+u*u+c*c+d*d);f*=x,u*=x,c*=x,d*=x}}e[t]=f,e[t+1]=u,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,n,o){const a=i[r],f=i[r+1],u=i[r+2],c=i[r+3],d=n[o],h=n[o+1],l=n[o+2],m=n[o+3];return e[t]=a*m+c*d+f*l-u*h,e[t+1]=f*m+c*h+u*d-a*l,e[t+2]=u*m+c*l+a*h-f*d,e[t+3]=c*m-a*d-f*h-u*l,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,n=e._z,o=e._order,a=Math.cos,f=Math.sin,u=a(i/2),c=a(r/2),d=a(n/2),h=f(i/2),l=f(r/2),m=f(n/2);switch(o){case"XYZ":this._x=h*c*d+u*l*m,this._y=u*l*d-h*c*m,this._z=u*c*m+h*l*d,this._w=u*c*d-h*l*m;break;case"YXZ":this._x=h*c*d+u*l*m,this._y=u*l*d-h*c*m,this._z=u*c*m-h*l*d,this._w=u*c*d+h*l*m;break;case"ZXY":this._x=h*c*d-u*l*m,this._y=u*l*d+h*c*m,this._z=u*c*m+h*l*d,this._w=u*c*d-h*l*m;break;case"ZYX":this._x=h*c*d-u*l*m,this._y=u*l*d+h*c*m,this._z=u*c*m-h*l*d,this._w=u*c*d+h*l*m;break;case"YZX":this._x=h*c*d+u*l*m,this._y=u*l*d+h*c*m,this._z=u*c*m-h*l*d,this._w=u*c*d-h*l*m;break;case"XZY":this._x=h*c*d-u*l*m,this._y=u*l*d-h*c*m,this._z=u*c*m+h*l*d,this._w=u*c*d+h*l*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],n=t[8],o=t[1],a=t[5],f=t[9],u=t[2],c=t[6],d=t[10],h=i+a+d;if(h>0){const l=.5/Math.sqrt(h+1);this._w=.25/l,this._x=(c-f)*l,this._y=(n-u)*l,this._z=(o-r)*l}else if(i>a&&i>d){const l=2*Math.sqrt(1+i-a-d);this._w=(c-f)/l,this._x=.25*l,this._y=(r+o)/l,this._z=(n+u)/l}else if(a>d){const l=2*Math.sqrt(1+a-i-d);this._w=(n-u)/l,this._x=(r+o)/l,this._y=.25*l,this._z=(f+c)/l}else{const l=2*Math.sqrt(1+d-i-a);this._w=(o-r)/l,this._x=(n+u)/l,this._y=(f+c)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,n=e._z,o=e._w,a=t._x,f=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-n*f,this._y=r*c+o*f+n*a-i*u,this._z=n*c+o*u+i*f-r*a,this._w=o*c-i*a-r*f-n*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,n=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+n*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=n,this;const f=1-a*a;if(f<=Number.EPSILON){const l=1-t;return this._w=l*o+t*this._w,this._x=l*i+t*this._x,this._y=l*r+t*this._y,this._z=l*n+t*this._z,this.normalize(),this}const u=Math.sqrt(f),c=Math.atan2(u,a),d=Math.sin((1-t)*c)/u,h=Math.sin(t*c)/u;return this._w=o*d+this._w*h,this._x=i*d+this._x*h,this._y=r*d+this._y*h,this._z=n*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(e=0,t=0,i=0){J.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Oo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Oo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6]*r,this.y=n[1]*t+n[4]*i+n[7]*r,this.z=n[2]*t+n[5]*i+n[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,n=e.elements,o=1/(n[3]*t+n[7]*i+n[11]*r+n[15]);return this.x=(n[0]*t+n[4]*i+n[8]*r+n[12])*o,this.y=(n[1]*t+n[5]*i+n[9]*r+n[13])*o,this.z=(n[2]*t+n[6]*i+n[10]*r+n[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,n=e.x,o=e.y,a=e.z,f=e.w,u=2*(o*r-a*i),c=2*(a*t-n*r),d=2*(n*i-o*t);return this.x=t+f*u+o*d-a*c,this.y=i+f*c+a*u-n*d,this.z=r+f*d+n*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*r,this.y=n[1]*t+n[5]*i+n[9]*r,this.z=n[2]*t+n[6]*i+n[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,n=e.z,o=t.x,a=t.y,f=t.z;return this.x=r*f-n*a,this.y=n*o-i*f,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return bs.copy(this).projectOnVector(e),this.sub(bs)}reflect(e){return this.sub(bs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const bs=new J,Oo=new _r;class ke{constructor(e,t,i,r,n,o,a,f,u){ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,n,o,a,f,u)}set(e,t,i,r,n,o,a,f,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=n,c[5]=f,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,n=this.elements,o=i[0],a=i[3],f=i[6],u=i[1],c=i[4],d=i[7],h=i[2],l=i[5],m=i[8],g=r[0],p=r[3],v=r[6],A=r[1],b=r[4],T=r[7],x=r[2],y=r[5],S=r[8];return n[0]=o*g+a*A+f*x,n[3]=o*p+a*b+f*y,n[6]=o*v+a*T+f*S,n[1]=u*g+c*A+d*x,n[4]=u*p+c*b+d*y,n[7]=u*v+c*T+d*S,n[2]=h*g+l*A+m*x,n[5]=h*p+l*b+m*y,n[8]=h*v+l*T+m*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],o=e[4],a=e[5],f=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*n*c+i*a*f+r*n*u-r*o*f}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],o=e[4],a=e[5],f=e[6],u=e[7],c=e[8],d=c*o-a*u,h=a*f-c*n,l=u*n-o*f,m=t*d+i*h+r*l;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/m;return e[0]=d*g,e[1]=(r*u-c*i)*g,e[2]=(a*i-r*o)*g,e[3]=h*g,e[4]=(c*t-r*f)*g,e[5]=(r*n-a*t)*g,e[6]=l*g,e[7]=(i*f-u*t)*g,e[8]=(o*t-i*n)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,n,o,a){const f=Math.cos(n),u=Math.sin(n);return this.set(i*f,i*u,-i*(f*o+u*a)+o+e,-r*u,r*f,-r*(-u*o+f*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ws.makeScale(e,t)),this}rotate(e){return this.premultiply(ws.makeRotation(-e)),this}translate(e,t){return this.premultiply(ws.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ws=new ke;function ac(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function hr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function zf(){const s=hr("canvas");return s.style.display="block",s}const Bo={};function dr(s){s in Bo||(Bo[s]=!0,console.warn(s))}function Hf(s,e,t){return new Promise(function(i,r){function n(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:r();break;case s.TIMEOUT_EXPIRED:setTimeout(n,t);break;default:i()}}setTimeout(n,t)})}const zo=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ho=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kf(){const s={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(r,n,o){return this.enabled===!1||n===o||!n||!o||(this.spaces[n].transfer===nt&&(r.r=xn(r.r),r.g=xn(r.g),r.b=xn(r.b)),this.spaces[n].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[n].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===nt&&(r.r=Ni(r.r),r.g=Ni(r.g),r.b=Ni(r.b))),r},workingToColorSpace:function(r,n){return this.convert(r,this.workingColorSpace,n)},colorSpaceToWorking:function(r,n){return this.convert(r,n,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Cn?os:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,n=this.workingColorSpace){return r.fromArray(this.spaces[n].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,n,o){return r.copy(this.spaces[n].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,n){return dr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(r,n)},toWorkingColorSpace:function(r,n){return dr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(r,n)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Vi]:{primaries:e,whitePoint:i,transfer:os,toXYZ:zo,fromXYZ:Ho,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:i,transfer:nt,toXYZ:zo,fromXYZ:Ho,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),s}const Je=kf();function xn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ni(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let di;class Vf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{di===void 0&&(di=hr("canvas")),di.width=e.width,di.height=e.height;const r=di.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=di}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=hr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),n=r.data;for(let o=0;o<n.length;o++)n[o]=xn(n[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xn(t[i]/255)*255):t[i]=xn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Gf=0;class vo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Fn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let n;if(Array.isArray(r)){n=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?n.push(Rs(r[o].image)):n.push(Rs(r[o]))}else n=Rs(r);i.url=n}return t||(e.images[this.uuid]=i),i}}function Rs(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Vf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wf=0;const Cs=new J;class yt extends Xi{constructor(e=yt.DEFAULT_IMAGE,t=yt.DEFAULT_MAPPING,i=ei,r=ei,n=nn,o=ti,a=Kt,f=_n,u=yt.DEFAULT_ANISOTROPY,c=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Fn(),this.name="",this.source=new vo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=n,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=f,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Cs).x}get height(){return this.source.getSize(Cs).y}get depth(){return this.source.getSize(Cs).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sa:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case ya:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sa:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case ya:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}yt.DEFAULT_IMAGE=null;yt.DEFAULT_MAPPING=Zl;yt.DEFAULT_ANISOTROPY=1;class ht{constructor(e=0,t=0,i=0,r=1){ht.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,n=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*n,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*n,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*n,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,n;const f=e.elements,u=f[0],c=f[4],d=f[8],h=f[1],l=f[5],m=f[9],g=f[2],p=f[6],v=f[10];if(Math.abs(c-h)<.01&&Math.abs(d-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+h)<.1&&Math.abs(d+g)<.1&&Math.abs(m+p)<.1&&Math.abs(u+l+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(u+1)/2,T=(l+1)/2,x=(v+1)/2,y=(c+h)/4,S=(d+g)/4,E=(m+p)/4;return b>T&&b>x?b<.01?(i=0,r=.707106781,n=.707106781):(i=Math.sqrt(b),r=y/i,n=S/i):T>x?T<.01?(i=.707106781,r=0,n=.707106781):(r=Math.sqrt(T),i=y/r,n=E/r):x<.01?(i=.707106781,r=.707106781,n=0):(n=Math.sqrt(x),i=S/n,r=E/n),this.set(i,r,n,t),this}let A=Math.sqrt((p-m)*(p-m)+(d-g)*(d-g)+(h-c)*(h-c));return Math.abs(A)<.001&&(A=1),this.x=(p-m)/A,this.y=(d-g)/A,this.z=(h-c)/A,this.w=Math.acos((u+l+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xf extends Xi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);const r={width:e,height:t,depth:i.depth},n=new yt(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=n.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,n=this.textures.length;r<n;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new vo(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ci extends Xf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class oc extends yt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yf extends yt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mr{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Wt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const n=i.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=n.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Wt):Wt.fromBufferAttribute(n,o),Wt.applyMatrix4(e.matrixWorld),this.expandByPoint(Wt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),br.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),br.copy(i.boundingBox)),br.applyMatrix4(e.matrixWorld),this.union(br)}const r=e.children;for(let n=0,o=r.length;n<o;n++)this.expandByObject(r[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wt),Wt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zi),wr.subVectors(this.max,Zi),pi.subVectors(e.a,Zi),mi.subVectors(e.b,Zi),gi.subVectors(e.c,Zi),yn.subVectors(mi,pi),En.subVectors(gi,mi),Hn.subVectors(pi,gi);let t=[0,-yn.z,yn.y,0,-En.z,En.y,0,-Hn.z,Hn.y,yn.z,0,-yn.x,En.z,0,-En.x,Hn.z,0,-Hn.x,-yn.y,yn.x,0,-En.y,En.x,0,-Hn.y,Hn.x,0];return!Ps(t,pi,mi,gi,wr)||(t=[1,0,0,0,1,0,0,0,1],!Ps(t,pi,mi,gi,wr))?!1:(Rr.crossVectors(yn,En),t=[Rr.x,Rr.y,Rr.z],Ps(t,pi,mi,gi,wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(on[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),on[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),on[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),on[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),on[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),on[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),on[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),on[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(on),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const on=[new J,new J,new J,new J,new J,new J,new J,new J],Wt=new J,br=new Mr,pi=new J,mi=new J,gi=new J,yn=new J,En=new J,Hn=new J,Zi=new J,wr=new J,Rr=new J,kn=new J;function Ps(s,e,t,i,r){for(let n=0,o=s.length-3;n<=o;n+=3){kn.fromArray(s,n);const a=r.x*Math.abs(kn.x)+r.y*Math.abs(kn.y)+r.z*Math.abs(kn.z),f=e.dot(kn),u=t.dot(kn),c=i.dot(kn);if(Math.max(-Math.max(f,u,c),Math.min(f,u,c))>a)return!1}return!0}const qf=new Mr,Ji=new J,Ds=new J;class xo{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):qf.setFromPoints(e).getCenter(i);let r=0;for(let n=0,o=e.length;n<o;n++)r=Math.max(r,i.distanceToSquared(e[n]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ji.subVectors(e,this.center);const t=Ji.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ji,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ds.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ji.copy(e.center).add(Ds)),this.expandByPoint(Ji.copy(e.center).sub(Ds))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ln=new J,Ls=new J,Cr=new J,Tn=new J,Is=new J,Pr=new J,Us=new J;class $f{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ln)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ln.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ln.copy(this.origin).addScaledVector(this.direction,t),ln.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ls.copy(e).add(t).multiplyScalar(.5),Cr.copy(t).sub(e).normalize(),Tn.copy(this.origin).sub(Ls);const n=e.distanceTo(t)*.5,o=-this.direction.dot(Cr),a=Tn.dot(this.direction),f=-Tn.dot(Cr),u=Tn.lengthSq(),c=Math.abs(1-o*o);let d,h,l,m;if(c>0)if(d=o*f-a,h=o*a-f,m=n*c,d>=0)if(h>=-m)if(h<=m){const g=1/c;d*=g,h*=g,l=d*(d+o*h+2*a)+h*(o*d+h+2*f)+u}else h=n,d=Math.max(0,-(o*h+a)),l=-d*d+h*(h+2*f)+u;else h=-n,d=Math.max(0,-(o*h+a)),l=-d*d+h*(h+2*f)+u;else h<=-m?(d=Math.max(0,-(-o*n+a)),h=d>0?-n:Math.min(Math.max(-n,-f),n),l=-d*d+h*(h+2*f)+u):h<=m?(d=0,h=Math.min(Math.max(-n,-f),n),l=h*(h+2*f)+u):(d=Math.max(0,-(o*n+a)),h=d>0?n:Math.min(Math.max(-n,-f),n),l=-d*d+h*(h+2*f)+u);else h=o>0?-n:n,d=Math.max(0,-(o*h+a)),l=-d*d+h*(h+2*f)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Ls).addScaledVector(Cr,h),l}intersectSphere(e,t){ln.subVectors(e.center,this.origin);const i=ln.dot(this.direction),r=ln.dot(ln)-i*i,n=e.radius*e.radius;if(r>n)return null;const o=Math.sqrt(n-r),a=i-o,f=i+o;return f<0?null:a<0?this.at(f,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,n,o,a,f;const u=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),c>=0?(n=(e.min.y-h.y)*c,o=(e.max.y-h.y)*c):(n=(e.max.y-h.y)*c,o=(e.min.y-h.y)*c),i>o||n>r||((n>i||isNaN(i))&&(i=n),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,f=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,f=(e.min.z-h.z)*d),i>f||a>r)||((a>i||i!==i)&&(i=a),(f<r||r!==r)&&(r=f),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ln)!==null}intersectTriangle(e,t,i,r,n){Is.subVectors(t,e),Pr.subVectors(i,e),Us.crossVectors(Is,Pr);let o=this.direction.dot(Us),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Tn.subVectors(this.origin,e);const f=a*this.direction.dot(Pr.crossVectors(Tn,Pr));if(f<0)return null;const u=a*this.direction.dot(Is.cross(Tn));if(u<0||f+u>o)return null;const c=-a*Tn.dot(Us);return c<0?null:this.at(c/o,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pt{constructor(e,t,i,r,n,o,a,f,u,c,d,h,l,m,g,p){pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,n,o,a,f,u,c,d,h,l,m,g,p)}set(e,t,i,r,n,o,a,f,u,c,d,h,l,m,g,p){const v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=r,v[1]=n,v[5]=o,v[9]=a,v[13]=f,v[2]=u,v[6]=c,v[10]=d,v[14]=h,v[3]=l,v[7]=m,v[11]=g,v[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/vi.setFromMatrixColumn(e,0).length(),n=1/vi.setFromMatrixColumn(e,1).length(),o=1/vi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*n,t[5]=i[5]*n,t[6]=i[6]*n,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,n=e.z,o=Math.cos(i),a=Math.sin(i),f=Math.cos(r),u=Math.sin(r),c=Math.cos(n),d=Math.sin(n);if(e.order==="XYZ"){const h=o*c,l=o*d,m=a*c,g=a*d;t[0]=f*c,t[4]=-f*d,t[8]=u,t[1]=l+m*u,t[5]=h-g*u,t[9]=-a*f,t[2]=g-h*u,t[6]=m+l*u,t[10]=o*f}else if(e.order==="YXZ"){const h=f*c,l=f*d,m=u*c,g=u*d;t[0]=h+g*a,t[4]=m*a-l,t[8]=o*u,t[1]=o*d,t[5]=o*c,t[9]=-a,t[2]=l*a-m,t[6]=g+h*a,t[10]=o*f}else if(e.order==="ZXY"){const h=f*c,l=f*d,m=u*c,g=u*d;t[0]=h-g*a,t[4]=-o*d,t[8]=m+l*a,t[1]=l+m*a,t[5]=o*c,t[9]=g-h*a,t[2]=-o*u,t[6]=a,t[10]=o*f}else if(e.order==="ZYX"){const h=o*c,l=o*d,m=a*c,g=a*d;t[0]=f*c,t[4]=m*u-l,t[8]=h*u+g,t[1]=f*d,t[5]=g*u+h,t[9]=l*u-m,t[2]=-u,t[6]=a*f,t[10]=o*f}else if(e.order==="YZX"){const h=o*f,l=o*u,m=a*f,g=a*u;t[0]=f*c,t[4]=g-h*d,t[8]=m*d+l,t[1]=d,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=l*d+m,t[10]=h-g*d}else if(e.order==="XZY"){const h=o*f,l=o*u,m=a*f,g=a*u;t[0]=f*c,t[4]=-d,t[8]=u*c,t[1]=h*d+g,t[5]=o*c,t[9]=l*d-m,t[2]=m*d-l,t[6]=a*c,t[10]=g*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kf,e,Zf)}lookAt(e,t,i){const r=this.elements;return Ut.subVectors(e,t),Ut.lengthSq()===0&&(Ut.z=1),Ut.normalize(),An.crossVectors(i,Ut),An.lengthSq()===0&&(Math.abs(i.z)===1?Ut.x+=1e-4:Ut.z+=1e-4,Ut.normalize(),An.crossVectors(i,Ut)),An.normalize(),Dr.crossVectors(Ut,An),r[0]=An.x,r[4]=Dr.x,r[8]=Ut.x,r[1]=An.y,r[5]=Dr.y,r[9]=Ut.y,r[2]=An.z,r[6]=Dr.z,r[10]=Ut.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,n=this.elements,o=i[0],a=i[4],f=i[8],u=i[12],c=i[1],d=i[5],h=i[9],l=i[13],m=i[2],g=i[6],p=i[10],v=i[14],A=i[3],b=i[7],T=i[11],x=i[15],y=r[0],S=r[4],E=r[8],M=r[12],_=r[1],w=r[5],C=r[9],P=r[13],H=r[2],U=r[6],B=r[10],I=r[14],N=r[3],O=r[7],W=r[11],G=r[15];return n[0]=o*y+a*_+f*H+u*N,n[4]=o*S+a*w+f*U+u*O,n[8]=o*E+a*C+f*B+u*W,n[12]=o*M+a*P+f*I+u*G,n[1]=c*y+d*_+h*H+l*N,n[5]=c*S+d*w+h*U+l*O,n[9]=c*E+d*C+h*B+l*W,n[13]=c*M+d*P+h*I+l*G,n[2]=m*y+g*_+p*H+v*N,n[6]=m*S+g*w+p*U+v*O,n[10]=m*E+g*C+p*B+v*W,n[14]=m*M+g*P+p*I+v*G,n[3]=A*y+b*_+T*H+x*N,n[7]=A*S+b*w+T*U+x*O,n[11]=A*E+b*C+T*B+x*W,n[15]=A*M+b*P+T*I+x*G,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],n=e[12],o=e[1],a=e[5],f=e[9],u=e[13],c=e[2],d=e[6],h=e[10],l=e[14],m=e[3],g=e[7],p=e[11],v=e[15];return m*(+n*f*d-r*u*d-n*a*h+i*u*h+r*a*l-i*f*l)+g*(+t*f*l-t*u*h+n*o*h-r*o*l+r*u*c-n*f*c)+p*(+t*u*d-t*a*l-n*o*d+i*o*l+n*a*c-i*u*c)+v*(-r*a*c-t*f*d+t*a*h+r*o*d-i*o*h+i*f*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],o=e[4],a=e[5],f=e[6],u=e[7],c=e[8],d=e[9],h=e[10],l=e[11],m=e[12],g=e[13],p=e[14],v=e[15],A=d*p*u-g*h*u+g*f*l-a*p*l-d*f*v+a*h*v,b=m*h*u-c*p*u-m*f*l+o*p*l+c*f*v-o*h*v,T=c*g*u-m*d*u+m*a*l-o*g*l-c*a*v+o*d*v,x=m*d*f-c*g*f-m*a*h+o*g*h+c*a*p-o*d*p,y=t*A+i*b+r*T+n*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/y;return e[0]=A*S,e[1]=(g*h*n-d*p*n-g*r*l+i*p*l+d*r*v-i*h*v)*S,e[2]=(a*p*n-g*f*n+g*r*u-i*p*u-a*r*v+i*f*v)*S,e[3]=(d*f*n-a*h*n-d*r*u+i*h*u+a*r*l-i*f*l)*S,e[4]=b*S,e[5]=(c*p*n-m*h*n+m*r*l-t*p*l-c*r*v+t*h*v)*S,e[6]=(m*f*n-o*p*n-m*r*u+t*p*u+o*r*v-t*f*v)*S,e[7]=(o*h*n-c*f*n+c*r*u-t*h*u-o*r*l+t*f*l)*S,e[8]=T*S,e[9]=(m*d*n-c*g*n-m*i*l+t*g*l+c*i*v-t*d*v)*S,e[10]=(o*g*n-m*a*n+m*i*u-t*g*u-o*i*v+t*a*v)*S,e[11]=(c*a*n-o*d*n-c*i*u+t*d*u+o*i*l-t*a*l)*S,e[12]=x*S,e[13]=(c*g*r-m*d*r+m*i*h-t*g*h-c*i*p+t*d*p)*S,e[14]=(m*a*r-o*g*r-m*i*f+t*g*f+o*i*p-t*a*p)*S,e[15]=(o*d*r-c*a*r+c*i*f-t*d*f-o*i*h+t*a*h)*S,this}scale(e){const t=this.elements,i=e.x,r=e.y,n=e.z;return t[0]*=i,t[4]*=r,t[8]*=n,t[1]*=i,t[5]*=r,t[9]*=n,t[2]*=i,t[6]*=r,t[10]*=n,t[3]*=i,t[7]*=r,t[11]*=n,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),n=1-i,o=e.x,a=e.y,f=e.z,u=n*o,c=n*a;return this.set(u*o+i,u*a-r*f,u*f+r*a,0,u*a+r*f,c*a+i,c*f-r*o,0,u*f-r*a,c*f+r*o,n*f*f+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,n,o){return this.set(1,i,n,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,n=t._x,o=t._y,a=t._z,f=t._w,u=n+n,c=o+o,d=a+a,h=n*u,l=n*c,m=n*d,g=o*c,p=o*d,v=a*d,A=f*u,b=f*c,T=f*d,x=i.x,y=i.y,S=i.z;return r[0]=(1-(g+v))*x,r[1]=(l+T)*x,r[2]=(m-b)*x,r[3]=0,r[4]=(l-T)*y,r[5]=(1-(h+v))*y,r[6]=(p+A)*y,r[7]=0,r[8]=(m+b)*S,r[9]=(p-A)*S,r[10]=(1-(h+g))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let n=vi.set(r[0],r[1],r[2]).length();const o=vi.set(r[4],r[5],r[6]).length(),a=vi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(n=-n),e.x=r[12],e.y=r[13],e.z=r[14],Xt.copy(this);const u=1/n,c=1/o,d=1/a;return Xt.elements[0]*=u,Xt.elements[1]*=u,Xt.elements[2]*=u,Xt.elements[4]*=c,Xt.elements[5]*=c,Xt.elements[6]*=c,Xt.elements[8]*=d,Xt.elements[9]*=d,Xt.elements[10]*=d,t.setFromRotationMatrix(Xt),i.x=n,i.y=o,i.z=a,this}makePerspective(e,t,i,r,n,o,a=rn,f=!1){const u=this.elements,c=2*n/(t-e),d=2*n/(i-r),h=(t+e)/(t-e),l=(i+r)/(i-r);let m,g;if(f)m=n/(o-n),g=o*n/(o-n);else if(a===rn)m=-(o+n)/(o-n),g=-2*o*n/(o-n);else if(a===ls)m=-o/(o-n),g=-o*n/(o-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=d,u[9]=l,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=g,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,n,o,a=rn,f=!1){const u=this.elements,c=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),l=-(i+r)/(i-r);let m,g;if(f)m=1/(o-n),g=o/(o-n);else if(a===rn)m=-2/(o-n),g=-(o+n)/(o-n);else if(a===ls)m=-1/(o-n),g=-n/(o-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=d,u[9]=0,u[13]=l,u[2]=0,u[6]=0,u[10]=m,u[14]=g,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const vi=new J,Xt=new pt,Kf=new J(0,0,0),Zf=new J(1,1,1),An=new J,Dr=new J,Ut=new J,ko=new pt,Vo=new _r;class Mn{constructor(e=0,t=0,i=0,r=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,n=r[0],o=r[4],a=r[8],f=r[1],u=r[5],c=r[9],d=r[2],h=r[6],l=r[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,l),this._z=Math.atan2(-o,n)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,l),this._z=Math.atan2(f,u)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin($e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,l),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(f,n));break;case"ZYX":this._y=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,l),this._z=Math.atan2(f,n)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(a,l));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(a,n)):(this._x=Math.atan2(-c,l),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ko.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ko,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vo.setFromEuler(this),this.setFromQuaternion(Vo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class lc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Jf=0;const Go=new J,xi=new _r,cn=new pt,Lr=new J,ji=new J,jf=new J,Qf=new _r,Wo=new J(1,0,0),Xo=new J(0,1,0),Yo=new J(0,0,1),qo={type:"added"},eu={type:"removed"},_i={type:"childadded",child:null},Fs={type:"childremoved",child:null};class Dt extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dt.DEFAULT_UP.clone();const e=new J,t=new Mn,i=new _r,r=new J(1,1,1);function n(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(n),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new pt},normalMatrix:{value:new ke}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Dt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xi.setFromAxisAngle(e,t),this.quaternion.multiply(xi),this}rotateOnWorldAxis(e,t){return xi.setFromAxisAngle(e,t),this.quaternion.premultiply(xi),this}rotateX(e){return this.rotateOnAxis(Wo,e)}rotateY(e){return this.rotateOnAxis(Xo,e)}rotateZ(e){return this.rotateOnAxis(Yo,e)}translateOnAxis(e,t){return Go.copy(e).applyQuaternion(this.quaternion),this.position.add(Go.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wo,e)}translateY(e){return this.translateOnAxis(Xo,e)}translateZ(e){return this.translateOnAxis(Yo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Lr.copy(e):Lr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cn.lookAt(ji,Lr,this.up):cn.lookAt(Lr,ji,this.up),this.quaternion.setFromRotationMatrix(cn),r&&(cn.extractRotation(r.matrixWorld),xi.setFromRotationMatrix(cn),this.quaternion.premultiply(xi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qo),_i.child=e,this.dispatchEvent(_i),_i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eu),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qo),_i.child=e,this.dispatchEvent(_i),_i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let n=0,o=r.length;n<o;n++)r[n].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,e,jf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,Qf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let n=0,o=r.length;n<o;n++)r[n].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function n(a,f){return a[f.uuid]===void 0&&(a[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=n(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const f=a.shapes;if(Array.isArray(f))for(let u=0,c=f.length;u<c;u++){const d=f[u];n(e.shapes,d)}else n(e.shapes,f)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let f=0,u=this.material.length;f<u;f++)a.push(n(e.materials,this.material[f]));r.material=a}else r.material=n(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const f=this.animations[a];r.animations.push(n(e.animations,f))}}if(t){const a=o(e.geometries),f=o(e.materials),u=o(e.textures),c=o(e.images),d=o(e.shapes),h=o(e.skeletons),l=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),f.length>0&&(i.materials=f),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),l.length>0&&(i.animations=l),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const f=[];for(const u in a){const c=a[u];delete c.metadata,f.push(c)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Dt.DEFAULT_UP=new J(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yt=new J,fn=new J,Ns=new J,un=new J,Mi=new J,Si=new J,$o=new J,Os=new J,Bs=new J,zs=new J,Hs=new ht,ks=new ht,Vs=new ht;class Vt{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Yt.subVectors(e,t),r.cross(Yt);const n=r.lengthSq();return n>0?r.multiplyScalar(1/Math.sqrt(n)):r.set(0,0,0)}static getBarycoord(e,t,i,r,n){Yt.subVectors(r,t),fn.subVectors(i,t),Ns.subVectors(e,t);const o=Yt.dot(Yt),a=Yt.dot(fn),f=Yt.dot(Ns),u=fn.dot(fn),c=fn.dot(Ns),d=o*u-a*a;if(d===0)return n.set(0,0,0),null;const h=1/d,l=(u*f-a*c)*h,m=(o*c-a*f)*h;return n.set(1-l-m,m,l)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,un)===null?!1:un.x>=0&&un.y>=0&&un.x+un.y<=1}static getInterpolation(e,t,i,r,n,o,a,f){return this.getBarycoord(e,t,i,r,un)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(n,un.x),f.addScaledVector(o,un.y),f.addScaledVector(a,un.z),f)}static getInterpolatedAttribute(e,t,i,r,n,o){return Hs.setScalar(0),ks.setScalar(0),Vs.setScalar(0),Hs.fromBufferAttribute(e,t),ks.fromBufferAttribute(e,i),Vs.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Hs,n.x),o.addScaledVector(ks,n.y),o.addScaledVector(Vs,n.z),o}static isFrontFacing(e,t,i,r){return Yt.subVectors(i,t),fn.subVectors(e,t),Yt.cross(fn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yt.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),Yt.cross(fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Vt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Vt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,n){return Vt.getInterpolation(e,this.a,this.b,this.c,t,i,r,n)}containsPoint(e){return Vt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Vt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,n=this.c;let o,a;Mi.subVectors(r,i),Si.subVectors(n,i),Os.subVectors(e,i);const f=Mi.dot(Os),u=Si.dot(Os);if(f<=0&&u<=0)return t.copy(i);Bs.subVectors(e,r);const c=Mi.dot(Bs),d=Si.dot(Bs);if(c>=0&&d<=c)return t.copy(r);const h=f*d-c*u;if(h<=0&&f>=0&&c<=0)return o=f/(f-c),t.copy(i).addScaledVector(Mi,o);zs.subVectors(e,n);const l=Mi.dot(zs),m=Si.dot(zs);if(m>=0&&l<=m)return t.copy(n);const g=l*u-f*m;if(g<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(i).addScaledVector(Si,a);const p=c*m-l*d;if(p<=0&&d-c>=0&&l-m>=0)return $o.subVectors(n,r),a=(d-c)/(d-c+(l-m)),t.copy(r).addScaledVector($o,a);const v=1/(p+g+h);return o=g*v,a=h*v,t.copy(i).addScaledVector(Mi,o).addScaledVector(Si,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const cc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bn={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function Gs(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class et{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Je.workingColorSpace){if(e=Bf(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{const n=i<=.5?i*(1+t):i+t-i*t,o=2*i-n;this.r=Gs(o,n,e+1/3),this.g=Gs(o,n,e),this.b=Gs(o,n,e-1/3)}return Je.colorSpaceToWorking(this,r),this}setStyle(e,t=Ct){function i(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let n;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,t);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const n=r[1],o=n.length;if(o===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(n,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){const i=cc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}copyLinearToSRGB(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return Je.workingToColorSpace(St.copy(this),e),Math.round($e(St.r*255,0,255))*65536+Math.round($e(St.g*255,0,255))*256+Math.round($e(St.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(St.copy(this),t);const i=St.r,r=St.g,n=St.b,o=Math.max(i,r,n),a=Math.min(i,r,n);let f,u;const c=(a+o)/2;if(a===o)f=0,u=0;else{const d=o-a;switch(u=c<=.5?d/(o+a):d/(2-o-a),o){case i:f=(r-n)/d+(r<n?6:0);break;case r:f=(n-i)/d+2;break;case n:f=(i-r)/d+4;break}f/=6}return e.h=f,e.s=u,e.l=c,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(St.copy(this),t),e.r=St.r,e.g=St.g,e.b=St.b,e}getStyle(e=Ct){Je.workingToColorSpace(St.copy(this),e);const t=St.r,i=St.g,r=St.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(bn),this.setHSL(bn.h+e,bn.s+t,bn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(bn),e.getHSL(Ir);const i=As(bn.h,Ir.h,t),r=As(bn.s,Ir.s,t),n=As(bn.l,Ir.l,t);return this.setHSL(i,r,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,n=e.elements;return this.r=n[0]*t+n[3]*i+n[6]*r,this.g=n[1]*t+n[4]*i+n[7]*r,this.b=n[2]*t+n[5]*i+n[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const St=new et;et.NAMES=cc;let tu=0;class Sr extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=Fi,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fa,this.blendDst=ua,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hi,this.stencilZFail=hi,this.stencilZPass=hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Fi&&(i.blending=this.blending),this.side!==Nn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fa&&(i.blendSrc=this.blendSrc),this.blendDst!==ua&&(i.blendDst=this.blendDst),this.blendEquation!==Zn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==hi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==hi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(n){const o=[];for(const a in n){const f=n[a];delete f.metadata,o.push(f)}return o}if(t){const n=r(e.textures),o=r(e.images);n.length>0&&(i.textures=n),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let n=0;n!==r;++n)i[n]=t[n].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Yi extends Sr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dt=new J,Ur=new Ye;let nu=0;class Jt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ja,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,n=this.itemSize;r<n;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ur.fromBufferAttribute(this,t),Ur.applyMatrix3(e),this.setXY(t,Ur.x,Ur.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix3(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix4(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.applyNormalMatrix(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.transformDirection(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=tn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=it(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=tn(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=tn(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=tn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=tn(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),i=it(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),i=it(i,this.array),r=it(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),i=it(i,this.array),r=it(r,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ja&&(e.usage=this.usage),e}}class fc extends Jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class uc extends Jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class sn extends Jt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let iu=0;const zt=new pt,Ws=new Dt,yi=new J,Ft=new Mr,Qi=new Mr,vt=new J;class Sn extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ac(e)?uc:fc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const n=new ke().getNormalMatrix(e);i.applyNormalMatrix(n),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zt.makeRotationFromQuaternion(e),this.applyMatrix4(zt),this}rotateX(e){return zt.makeRotationX(e),this.applyMatrix4(zt),this}rotateY(e){return zt.makeRotationY(e),this.applyMatrix4(zt),this}rotateZ(e){return zt.makeRotationZ(e),this.applyMatrix4(zt),this}translate(e,t,i){return zt.makeTranslation(e,t,i),this.applyMatrix4(zt),this}scale(e,t,i){return zt.makeScale(e,t,i),this.applyMatrix4(zt),this}lookAt(e){return Ws.lookAt(e),Ws.updateMatrix(),this.applyMatrix4(Ws.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yi).negate(),this.translate(yi.x,yi.y,yi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,n=e.length;r<n;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new sn(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const n=t[i];Ft.setFromBufferAttribute(n),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Ft.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Ft.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Ft.min),this.boundingBox.expandByPoint(Ft.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const i=this.boundingSphere.center;if(Ft.setFromBufferAttribute(e),t)for(let n=0,o=t.length;n<o;n++){const a=t[n];Qi.setFromBufferAttribute(a),this.morphTargetsRelative?(vt.addVectors(Ft.min,Qi.min),Ft.expandByPoint(vt),vt.addVectors(Ft.max,Qi.max),Ft.expandByPoint(vt)):(Ft.expandByPoint(Qi.min),Ft.expandByPoint(Qi.max))}Ft.getCenter(i);let r=0;for(let n=0,o=e.count;n<o;n++)vt.fromBufferAttribute(e,n),r=Math.max(r,i.distanceToSquared(vt));if(t)for(let n=0,o=t.length;n<o;n++){const a=t[n],f=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)vt.fromBufferAttribute(a,u),f&&(yi.fromBufferAttribute(e,u),vt.add(yi)),r=Math.max(r,i.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,n=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],f=[];for(let E=0;E<i.count;E++)a[E]=new J,f[E]=new J;const u=new J,c=new J,d=new J,h=new Ye,l=new Ye,m=new Ye,g=new J,p=new J;function v(E,M,_){u.fromBufferAttribute(i,E),c.fromBufferAttribute(i,M),d.fromBufferAttribute(i,_),h.fromBufferAttribute(n,E),l.fromBufferAttribute(n,M),m.fromBufferAttribute(n,_),c.sub(u),d.sub(u),l.sub(h),m.sub(h);const w=1/(l.x*m.y-m.x*l.y);isFinite(w)&&(g.copy(c).multiplyScalar(m.y).addScaledVector(d,-l.y).multiplyScalar(w),p.copy(d).multiplyScalar(l.x).addScaledVector(c,-m.x).multiplyScalar(w),a[E].add(g),a[M].add(g),a[_].add(g),f[E].add(p),f[M].add(p),f[_].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let E=0,M=A.length;E<M;++E){const _=A[E],w=_.start,C=_.count;for(let P=w,H=w+C;P<H;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const b=new J,T=new J,x=new J,y=new J;function S(E){x.fromBufferAttribute(r,E),y.copy(x);const M=a[E];b.copy(M),b.sub(x.multiplyScalar(x.dot(M))).normalize(),T.crossVectors(y,M);const w=T.dot(f[E])<0?-1:1;o.setXYZW(E,b.x,b.y,b.z,w)}for(let E=0,M=A.length;E<M;++E){const _=A[E],w=_.start,C=_.count;for(let P=w,H=w+C;P<H;P+=3)S(e.getX(P+0)),S(e.getX(P+1)),S(e.getX(P+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,l=i.count;h<l;h++)i.setXYZ(h,0,0,0);const r=new J,n=new J,o=new J,a=new J,f=new J,u=new J,c=new J,d=new J;if(e)for(let h=0,l=e.count;h<l;h+=3){const m=e.getX(h+0),g=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,m),n.fromBufferAttribute(t,g),o.fromBufferAttribute(t,p),c.subVectors(o,n),d.subVectors(r,n),c.cross(d),a.fromBufferAttribute(i,m),f.fromBufferAttribute(i,g),u.fromBufferAttribute(i,p),a.add(c),f.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(g,f.x,f.y,f.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let h=0,l=t.count;h<l;h+=3)r.fromBufferAttribute(t,h+0),n.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),c.subVectors(o,n),d.subVectors(r,n),c.cross(d),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(a,f){const u=a.array,c=a.itemSize,d=a.normalized,h=new u.constructor(f.length*c);let l=0,m=0;for(let g=0,p=f.length;g<p;g++){a.isInterleavedBufferAttribute?l=f[g]*a.data.stride+a.offset:l=f[g]*c;for(let v=0;v<c;v++)h[m++]=u[l++]}return new Jt(h,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Sn,i=this.index.array,r=this.attributes;for(const a in r){const f=r[a],u=e(f,i);t.setAttribute(a,u)}const n=this.morphAttributes;for(const a in n){const f=[],u=n[a];for(let c=0,d=u.length;c<d;c++){const h=u[c],l=e(h,i);f.push(l)}t.morphAttributes[a]=f}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,f=o.length;a<f;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const u in f)f[u]!==void 0&&(e[u]=f[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const f in i){const u=i[f];e.data.attributes[f]=u.toJSON(e.data)}const r={};let n=!1;for(const f in this.morphAttributes){const u=this.morphAttributes[f],c=[];for(let d=0,h=u.length;d<h;d++){const l=u[d];c.push(l.toJSON(e.data))}c.length>0&&(r[f]=c,n=!0)}n&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const n=e.morphAttributes;for(const u in n){const c=[],d=n[u];for(let h=0,l=d.length;h<l;h++)c.push(d[h].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const d=o[u];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ko=new pt,Vn=new $f,Fr=new xo,Zo=new J,Nr=new J,Or=new J,Br=new J,Xs=new J,zr=new J,Jo=new J,Hr=new J;class Gt extends Dt{constructor(e=new Sn,t=new Yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,o=r.length;n<o;n++){const a=r[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,n=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(n&&a){zr.set(0,0,0);for(let f=0,u=n.length;f<u;f++){const c=a[f],d=n[f];c!==0&&(Xs.fromBufferAttribute(d,e),o?zr.addScaledVector(Xs,c):zr.addScaledVector(Xs.sub(t),c))}t.add(zr)}return t}raycast(e,t){const i=this.geometry,r=this.material,n=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fr.copy(i.boundingSphere),Fr.applyMatrix4(n),Vn.copy(e.ray).recast(e.near),!(Fr.containsPoint(Vn.origin)===!1&&(Vn.intersectSphere(Fr,Zo)===null||Vn.origin.distanceToSquared(Zo)>(e.far-e.near)**2))&&(Ko.copy(n).invert(),Vn.copy(e.ray).applyMatrix4(Ko),!(i.boundingBox!==null&&Vn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vn)))}_computeIntersections(e,t,i){let r;const n=this.geometry,o=this.material,a=n.index,f=n.attributes.position,u=n.attributes.uv,c=n.attributes.uv1,d=n.attributes.normal,h=n.groups,l=n.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=h.length;m<g;m++){const p=h[m],v=o[p.materialIndex],A=Math.max(p.start,l.start),b=Math.min(a.count,Math.min(p.start+p.count,l.start+l.count));for(let T=A,x=b;T<x;T+=3){const y=a.getX(T),S=a.getX(T+1),E=a.getX(T+2);r=kr(this,v,e,i,u,c,d,y,S,E),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const m=Math.max(0,l.start),g=Math.min(a.count,l.start+l.count);for(let p=m,v=g;p<v;p+=3){const A=a.getX(p),b=a.getX(p+1),T=a.getX(p+2);r=kr(this,o,e,i,u,c,d,A,b,T),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(f!==void 0)if(Array.isArray(o))for(let m=0,g=h.length;m<g;m++){const p=h[m],v=o[p.materialIndex],A=Math.max(p.start,l.start),b=Math.min(f.count,Math.min(p.start+p.count,l.start+l.count));for(let T=A,x=b;T<x;T+=3){const y=T,S=T+1,E=T+2;r=kr(this,v,e,i,u,c,d,y,S,E),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const m=Math.max(0,l.start),g=Math.min(f.count,l.start+l.count);for(let p=m,v=g;p<v;p+=3){const A=p,b=p+1,T=p+2;r=kr(this,o,e,i,u,c,d,A,b,T),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function ru(s,e,t,i,r,n,o,a){let f;if(e.side===Pt?f=i.intersectTriangle(o,n,r,!0,a):f=i.intersectTriangle(r,n,o,e.side===Nn,a),f===null)return null;Hr.copy(a),Hr.applyMatrix4(s.matrixWorld);const u=t.ray.origin.distanceTo(Hr);return u<t.near||u>t.far?null:{distance:u,point:Hr.clone(),object:s}}function kr(s,e,t,i,r,n,o,a,f,u){s.getVertexPosition(a,Nr),s.getVertexPosition(f,Or),s.getVertexPosition(u,Br);const c=ru(s,e,t,i,Nr,Or,Br,Jo);if(c){const d=new J;Vt.getBarycoord(Jo,Nr,Or,Br,d),r&&(c.uv=Vt.getInterpolatedAttribute(r,a,f,u,d,new Ye)),n&&(c.uv1=Vt.getInterpolatedAttribute(n,a,f,u,d,new Ye)),o&&(c.normal=Vt.getInterpolatedAttribute(o,a,f,u,d,new J),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const h={a,b:f,c:u,normal:new J,materialIndex:0};Vt.getNormal(Nr,Or,Br,h.normal),c.face=h,c.barycoord=d}return c}class yr extends Sn{constructor(e=1,t=1,i=1,r=1,n=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:n,depthSegments:o};const a=this;r=Math.floor(r),n=Math.floor(n),o=Math.floor(o);const f=[],u=[],c=[],d=[];let h=0,l=0;m("z","y","x",-1,-1,i,t,e,o,n,0),m("z","y","x",1,-1,i,t,-e,o,n,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,n,4),m("x","y","z",-1,-1,e,t,-i,r,n,5),this.setIndex(f),this.setAttribute("position",new sn(u,3)),this.setAttribute("normal",new sn(c,3)),this.setAttribute("uv",new sn(d,2));function m(g,p,v,A,b,T,x,y,S,E,M){const _=T/S,w=x/E,C=T/2,P=x/2,H=y/2,U=S+1,B=E+1;let I=0,N=0;const O=new J;for(let W=0;W<B;W++){const G=W*w-P;for(let j=0;j<U;j++){const ae=j*_-C;O[g]=ae*A,O[p]=G*b,O[v]=H,u.push(O.x,O.y,O.z),O[g]=0,O[p]=0,O[v]=y>0?1:-1,c.push(O.x,O.y,O.z),d.push(j/S),d.push(1-W/E),I+=1}}for(let W=0;W<E;W++)for(let G=0;G<S;G++){const j=h+G+U*W,ae=h+G+U*(W+1),ve=h+(G+1)+U*(W+1),be=h+(G+1)+U*W;f.push(j,ae,be),f.push(ae,ve,be),N+=6}a.addGroup(l,N,M),l+=N,h+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Gi(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const r=s[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function bt(s){const e={};for(let t=0;t<s.length;t++){const i=Gi(s[t]);for(const r in i)e[r]=i[r]}return e}function su(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function hc(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const au={clone:Gi,merge:bt};var ou=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class On extends Sr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ou,this.fragmentShader=lu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gi(e.uniforms),this.uniformsGroups=su(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class dc extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const wn=new J,jo=new Ye,Qo=new Ye;class qt extends dc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ja*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wn.x,wn.y).multiplyScalar(-e/wn.z),wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wn.x,wn.y).multiplyScalar(-e/wn.z)}getViewSize(e,t){return this.getViewBounds(e,jo,Qo),t.subVectors(Qo,jo)}setViewOffset(e,t,i,r,n,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ts*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,n=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const f=o.fullWidth,u=o.fullHeight;n+=o.offsetX*r/f,t-=o.offsetY*i/u,r*=o.width/f,i*=o.height/u}const a=this.filmOffset;a!==0&&(n+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ei=-90,Ti=1;class cu extends Dt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new qt(Ei,Ti,e,t);r.layers=this.layers,this.add(r);const n=new qt(Ei,Ti,e,t);n.layers=this.layers,this.add(n);const o=new qt(Ei,Ti,e,t);o.layers=this.layers,this.add(o);const a=new qt(Ei,Ti,e,t);a.layers=this.layers,this.add(a);const f=new qt(Ei,Ti,e,t);f.layers=this.layers,this.add(f);const u=new qt(Ei,Ti,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,n,o,a,f]=t;for(const u of t)this.remove(u);if(e===rn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===ls)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[n,o,a,f,u,c]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),l=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,n),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,f),e.setRenderTarget(i,4,r),e.render(t,u),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,c),e.setRenderTarget(d,h,l),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class pc extends yt{constructor(e=[],t=Hi,i,r,n,o,a,f,u,c){super(e,t,i,r,n,o,a,f,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class fu extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new pc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yr(5,5,5),n=new On({name:"CubemapFromEquirect",uniforms:Gi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pt,blending:In});n.uniforms.tEquirect.value=t;const o=new Gt(r,n),a=t.minFilter;return t.minFilter===ti&&(t.minFilter=nn),new cu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const n=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(n)}}class ir extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const uu={type:"move"};class Ys{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ir,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ir,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ir,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,n=null,o=null;const a=this._targetRay,f=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const g of e.hand.values()){const p=t.getJointPose(g,i),v=this._getHandJoint(u,g);p!==null&&(v.matrix.fromArray(p.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=p.radius),v.visible=p!==null}const c=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=c.position.distanceTo(d.position),l=.02,m=.005;u.inputState.pinching&&h>l+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=l-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,i),n!==null&&(f.matrix.fromArray(n.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,n.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(n.linearVelocity)):f.hasLinearVelocity=!1,n.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(n.angularVelocity)):f.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&n!==null&&(r=n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(uu)))}return a!==null&&(a.visible=r!==null),f!==null&&(f.visible=n!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ir;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class hu extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class du{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ja,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,n=this.stride;r<n;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Tt=new J;class cs{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=tn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=it(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=tn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=tn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=tn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=tn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),i=it(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),i=it(i,this.array),r=it(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),i=it(i,this.array),r=it(r,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=n,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)t.push(this.data.array[r+n])}return new Jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new cs(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)t.push(this.data.array[r+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class _o extends Sr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ai;const er=new J,bi=new J,wi=new J,Ri=new Ye,tr=new Ye,mc=new pt,Vr=new J,nr=new J,Gr=new J,el=new Ye,qs=new Ye,tl=new Ye;class gc extends Dt{constructor(e=new _o){if(super(),this.isSprite=!0,this.type="Sprite",Ai===void 0){Ai=new Sn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new du(t,5);Ai.setIndex([0,1,2,0,2,3]),Ai.setAttribute("position",new cs(i,3,0,!1)),Ai.setAttribute("uv",new cs(i,2,3,!1))}this.geometry=Ai,this.material=e,this.center=new Ye(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),bi.setFromMatrixScale(this.matrixWorld),mc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),wi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bi.multiplyScalar(-wi.z);const i=this.material.rotation;let r,n;i!==0&&(n=Math.cos(i),r=Math.sin(i));const o=this.center;Wr(Vr.set(-.5,-.5,0),wi,o,bi,r,n),Wr(nr.set(.5,-.5,0),wi,o,bi,r,n),Wr(Gr.set(.5,.5,0),wi,o,bi,r,n),el.set(0,0),qs.set(1,0),tl.set(1,1);let a=e.ray.intersectTriangle(Vr,nr,Gr,!1,er);if(a===null&&(Wr(nr.set(-.5,.5,0),wi,o,bi,r,n),qs.set(0,1),a=e.ray.intersectTriangle(Vr,Gr,nr,!1,er),a===null))return;const f=e.ray.origin.distanceTo(er);f<e.near||f>e.far||t.push({distance:f,point:er.clone(),uv:Vt.getInterpolation(er,Vr,nr,Gr,el,qs,tl,new Ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Wr(s,e,t,i,r,n){Ri.subVectors(s,t).addScalar(.5).multiply(i),r!==void 0?(tr.x=n*Ri.x-r*Ri.y,tr.y=r*Ri.x+n*Ri.y):tr.copy(Ri),s.copy(e),s.x+=tr.x,s.y+=tr.y,s.applyMatrix4(mc)}const $s=new J,pu=new J,mu=new ke;class qn{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=$s.subVectors(i,t).cross(pu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta($s),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const n=-(e.start.dot(this.normal)+this.constant)/r;return n<0||n>1?null:t.copy(e.start).addScaledVector(i,n)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||mu.getNormalMatrix(e),r=this.coplanarPoint($s).applyMatrix4(e),n=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gn=new xo,gu=new Ye(.5,.5),Xr=new J;class vc{constructor(e=new qn,t=new qn,i=new qn,r=new qn,n=new qn,o=new qn){this.planes=[e,t,i,r,n,o]}set(e,t,i,r,n,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(n),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=rn,i=!1){const r=this.planes,n=e.elements,o=n[0],a=n[1],f=n[2],u=n[3],c=n[4],d=n[5],h=n[6],l=n[7],m=n[8],g=n[9],p=n[10],v=n[11],A=n[12],b=n[13],T=n[14],x=n[15];if(r[0].setComponents(u-o,l-c,v-m,x-A).normalize(),r[1].setComponents(u+o,l+c,v+m,x+A).normalize(),r[2].setComponents(u+a,l+d,v+g,x+b).normalize(),r[3].setComponents(u-a,l-d,v-g,x-b).normalize(),i)r[4].setComponents(f,h,p,T).normalize(),r[5].setComponents(u-f,l-h,v-p,x-T).normalize();else if(r[4].setComponents(u-f,l-h,v-p,x-T).normalize(),t===rn)r[5].setComponents(u+f,l+h,v+p,x+T).normalize();else if(t===ls)r[5].setComponents(f,h,p,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gn)}intersectsSprite(e){Gn.center.set(0,0,0);const t=gu.distanceTo(e.center);return Gn.radius=.7071067811865476+t,Gn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gn)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Xr.x=r.normal.x>0?e.max.x:e.min.x,Xr.y=r.normal.y>0?e.max.y:e.min.y,Xr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class xc extends yt{constructor(e,t,i,r,n,o,a,f,u){super(e,t,i,r,n,o,a,f,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _c extends yt{constructor(e,t,i=li,r,n,o,a=Zt,f=Zt,u,c=fr,d=1){if(c!==fr&&c!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,n,o,a,f,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Mc extends yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class qi extends Sn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const n=e/2,o=t/2,a=Math.floor(i),f=Math.floor(r),u=a+1,c=f+1,d=e/a,h=t/f,l=[],m=[],g=[],p=[];for(let v=0;v<c;v++){const A=v*h-o;for(let b=0;b<u;b++){const T=b*d-n;m.push(T,-A,0),g.push(0,0,1),p.push(b/a),p.push(1-v/f)}}for(let v=0;v<f;v++)for(let A=0;A<a;A++){const b=A+u*v,T=A+u*(v+1),x=A+1+u*(v+1),y=A+1+u*v;l.push(b,T,y),l.push(T,x,y)}this.setIndex(l),this.setAttribute("position",new sn(m,3)),this.setAttribute("normal",new sn(g,3)),this.setAttribute("uv",new sn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Mo extends Sn{constructor(e=.5,t=1,i=32,r=1,n=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:n,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],f=[],u=[],c=[];let d=e;const h=(t-e)/r,l=new J,m=new Ye;for(let g=0;g<=r;g++){for(let p=0;p<=i;p++){const v=n+p/i*o;l.x=d*Math.cos(v),l.y=d*Math.sin(v),f.push(l.x,l.y,l.z),u.push(0,0,1),m.x=(l.x/t+1)/2,m.y=(l.y/t+1)/2,c.push(m.x,m.y)}d+=h}for(let g=0;g<r;g++){const p=g*(i+1);for(let v=0;v<i;v++){const A=v+p,b=A,T=A+i+1,x=A+i+2,y=A+1;a.push(b,T,y),a.push(T,x,y)}}this.setIndex(a),this.setAttribute("position",new sn(f,3)),this.setAttribute("normal",new sn(u,3)),this.setAttribute("uv",new sn(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class vu extends Sr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xu extends Sr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ks={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class _u{constructor(e,t,i){const r=this;let n=!1,o=0,a=0,f;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){a++,n===!1&&r.onStart!==void 0&&r.onStart(c,o,a),n=!0},this.itemEnd=function(c){o++,r.onProgress!==void 0&&r.onProgress(c,o,a),o===a&&(n=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return f?f(c):c},this.setURLModifier=function(c){return f=c,this},this.addHandler=function(c,d){return u.push(c,d),this},this.removeHandler=function(c){const d=u.indexOf(c);return d!==-1&&u.splice(d,2),this},this.getHandler=function(c){for(let d=0,h=u.length;d<h;d+=2){const l=u[d],m=u[d+1];if(l.global&&(l.lastIndex=0),l.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Mu=new _u;class So{constructor(e){this.manager=e!==void 0?e:Mu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,n){i.load(e,r,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}So.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ci=new WeakMap;class Su extends So{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const n=this,o=Ks.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)n.manager.itemStart(e),setTimeout(function(){t&&t(o),n.manager.itemEnd(e)},0);else{let d=Ci.get(o);d===void 0&&(d=[],Ci.set(o,d)),d.push({onLoad:t,onError:r})}return o}const a=hr("img");function f(){c(),t&&t(this);const d=Ci.get(this)||[];for(let h=0;h<d.length;h++){const l=d[h];l.onLoad&&l.onLoad(this)}Ci.delete(this),n.manager.itemEnd(e)}function u(d){c(),r&&r(d),Ks.remove(`image:${e}`);const h=Ci.get(this)||[];for(let l=0;l<h.length;l++){const m=h[l];m.onError&&m.onError(d)}Ci.delete(this),n.manager.itemError(e),n.manager.itemEnd(e)}function c(){a.removeEventListener("load",f,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",f,!1),a.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ks.add(`image:${e}`,a),n.manager.itemStart(e),a.src=e,a}}class yu extends So{constructor(e){super(e)}load(e,t,i,r){const n=new yt,o=new Su(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){n.image=a,n.needsUpdate=!0,t!==void 0&&t(n)},i,r),n}}class Sc extends dc{constructor(e=-1,t=1,i=1,r=-1,n=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=n,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,n,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let n=i-e,o=i+e,a=r+t,f=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=u*this.view.offsetX,o=n+u*this.view.width,a-=c*this.view.offsetY,f=a-c*this.view.height}this.projectionMatrix.makeOrthographic(n,o,a,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Eu extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function nl(s,e,t,i){const r=Tu(i);switch(t){case tc:return s*e;case ic:return s*e/r.components*r.byteLength;case po:return s*e/r.components*r.byteLength;case rc:return s*e*2/r.components*r.byteLength;case mo:return s*e*2/r.components*r.byteLength;case nc:return s*e*3/r.components*r.byteLength;case Kt:return s*e*4/r.components*r.byteLength;case go:return s*e*4/r.components*r.byteLength;case Qr:case es:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ts:case ns:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ta:case ba:return Math.max(s,16)*Math.max(e,8)/4;case Ea:case Aa:return Math.max(s,8)*Math.max(e,8)/2;case wa:case Ra:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ca:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Da:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case La:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ua:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Fa:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Na:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Oa:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ba:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case za:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ka:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Va:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ga:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Wa:case Xa:case Ya:return Math.ceil(s/4)*Math.ceil(e/4)*16;case qa:case $a:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ka:case Za:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tu(s){switch(s){case _n:case Jl:return{byteLength:1,components:1};case lr:case jl:case xr:return{byteLength:2,components:1};case uo:case ho:return{byteLength:2,components:4};case li:case fo:case vn:return{byteLength:4,components:1};case Ql:case ec:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:co}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=co);function yc(){let s=null,e=!1,t=null,i=null;function r(n,o){t(n,o),i=s.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(r),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(n){t=n},setContext:function(n){s=n}}}function Au(s){const e=new WeakMap;function t(a,f){const u=a.array,c=a.usage,d=u.byteLength,h=s.createBuffer();s.bindBuffer(f,h),s.bufferData(f,u,c),a.onUploadCallback();let l;if(u instanceof Float32Array)l=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)l=s.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?l=s.HALF_FLOAT:l=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)l=s.SHORT;else if(u instanceof Uint32Array)l=s.UNSIGNED_INT;else if(u instanceof Int32Array)l=s.INT;else if(u instanceof Int8Array)l=s.BYTE;else if(u instanceof Uint8Array)l=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)l=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:l,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,f,u){const c=f.array,d=f.updateRanges;if(s.bindBuffer(u,a),d.length===0)s.bufferSubData(u,0,c);else{d.sort((l,m)=>l.start-m.start);let h=0;for(let l=1;l<d.length;l++){const m=d[h],g=d[l];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++h,d[h]=g)}d.length=h+1;for(let l=0,m=d.length;l<m;l++){const g=d[l];s.bufferSubData(u,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function n(a){a.isInterleavedBufferAttribute&&(a=a.data);const f=e.get(a);f&&(s.deleteBuffer(f.buffer),e.delete(a))}function o(a,f){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,f));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,f),u.version=a.version}}return{get:r,remove:n,update:o}}var bu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wu=`#ifdef USE_ALPHAHASH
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
#endif`,Ru=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Du=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lu=`#ifdef USE_AOMAP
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
#endif`,Iu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uu=`#ifdef USE_BATCHING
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
#endif`,Fu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ou=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zu=`#ifdef USE_IRIDESCENCE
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
#endif`,Hu=`#ifdef USE_BUMPMAP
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
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$u=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ku=`#define PI 3.141592653589793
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
} // validated`,Zu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ju=`vec3 transformedNormal = objectNormal;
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
#endif`,ju=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,th=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nh="gl_FragColor = linearToOutputTexel( gl_FragColor );",ih=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rh=`#ifdef USE_ENVMAP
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
#endif`,sh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ah=`#ifdef USE_ENVMAP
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
#endif`,oh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lh=`#ifdef USE_ENVMAP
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
#endif`,ch=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dh=`#ifdef USE_GRADIENTMAP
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
}`,ph=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vh=`uniform bool receiveShadow;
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
#endif`,xh=`#ifdef USE_ENVMAP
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
#endif`,_h=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eh=`PhysicalMaterial material;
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
#endif`,Th=`struct PhysicalMaterial {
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
}`,Ah=`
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
#endif`,bh=`#if defined( RE_IndirectDiffuse )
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
#endif`,wh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ch=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ph=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ih=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fh=`#if defined( USE_POINTS_UV )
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
#endif`,Nh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Oh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kh=`#ifdef USE_MORPHTARGETS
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
#endif`,Vh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$h=`#ifdef USE_NORMALMAP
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
#endif`,Kh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ed=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,td=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,id=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ad=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,od=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ld=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fd=`float getShadowMask() {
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
}`,ud=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hd=`#ifdef USE_SKINNING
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
#endif`,dd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pd=`#ifdef USE_SKINNING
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
#endif`,md=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_d=`#ifdef USE_TRANSMISSION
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
#endif`,Md=`#ifdef USE_TRANSMISSION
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
#endif`,Sd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ed=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Td=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ad=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bd=`uniform sampler2D t2D;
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
}`,wd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dd=`#include <common>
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
}`,Ld=`#if DEPTH_PACKING == 3200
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
}`,Id=`#define DISTANCE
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
}`,Ud=`#define DISTANCE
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
}`,Fd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Od=`uniform float scale;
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
}`,Bd=`uniform vec3 diffuse;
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
}`,zd=`#include <common>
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
}`,Hd=`uniform vec3 diffuse;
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
}`,kd=`#define LAMBERT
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
}`,Vd=`#define LAMBERT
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
}`,Gd=`#define MATCAP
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
}`,Wd=`#define MATCAP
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
}`,Xd=`#define NORMAL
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
}`,Yd=`#define NORMAL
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
}`,qd=`#define PHONG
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
}`,$d=`#define PHONG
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
}`,Kd=`#define STANDARD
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
}`,Zd=`#define STANDARD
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
}`,Jd=`#define TOON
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
}`,jd=`#define TOON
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
}`,Qd=`uniform float size;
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
}`,ep=`uniform vec3 diffuse;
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
}`,tp=`#include <common>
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
}`,np=`uniform vec3 color;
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
}`,ip=`uniform float rotation;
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
}`,rp=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:bu,alphahash_pars_fragment:wu,alphamap_fragment:Ru,alphamap_pars_fragment:Cu,alphatest_fragment:Pu,alphatest_pars_fragment:Du,aomap_fragment:Lu,aomap_pars_fragment:Iu,batching_pars_vertex:Uu,batching_vertex:Fu,begin_vertex:Nu,beginnormal_vertex:Ou,bsdfs:Bu,iridescence_fragment:zu,bumpmap_pars_fragment:Hu,clipping_planes_fragment:ku,clipping_planes_pars_fragment:Vu,clipping_planes_pars_vertex:Gu,clipping_planes_vertex:Wu,color_fragment:Xu,color_pars_fragment:Yu,color_pars_vertex:qu,color_vertex:$u,common:Ku,cube_uv_reflection_fragment:Zu,defaultnormal_vertex:Ju,displacementmap_pars_vertex:ju,displacementmap_vertex:Qu,emissivemap_fragment:eh,emissivemap_pars_fragment:th,colorspace_fragment:nh,colorspace_pars_fragment:ih,envmap_fragment:rh,envmap_common_pars_fragment:sh,envmap_pars_fragment:ah,envmap_pars_vertex:oh,envmap_physical_pars_fragment:xh,envmap_vertex:lh,fog_vertex:ch,fog_pars_vertex:fh,fog_fragment:uh,fog_pars_fragment:hh,gradientmap_pars_fragment:dh,lightmap_pars_fragment:ph,lights_lambert_fragment:mh,lights_lambert_pars_fragment:gh,lights_pars_begin:vh,lights_toon_fragment:_h,lights_toon_pars_fragment:Mh,lights_phong_fragment:Sh,lights_phong_pars_fragment:yh,lights_physical_fragment:Eh,lights_physical_pars_fragment:Th,lights_fragment_begin:Ah,lights_fragment_maps:bh,lights_fragment_end:wh,logdepthbuf_fragment:Rh,logdepthbuf_pars_fragment:Ch,logdepthbuf_pars_vertex:Ph,logdepthbuf_vertex:Dh,map_fragment:Lh,map_pars_fragment:Ih,map_particle_fragment:Uh,map_particle_pars_fragment:Fh,metalnessmap_fragment:Nh,metalnessmap_pars_fragment:Oh,morphinstance_vertex:Bh,morphcolor_vertex:zh,morphnormal_vertex:Hh,morphtarget_pars_vertex:kh,morphtarget_vertex:Vh,normal_fragment_begin:Gh,normal_fragment_maps:Wh,normal_pars_fragment:Xh,normal_pars_vertex:Yh,normal_vertex:qh,normalmap_pars_fragment:$h,clearcoat_normal_fragment_begin:Kh,clearcoat_normal_fragment_maps:Zh,clearcoat_pars_fragment:Jh,iridescence_pars_fragment:jh,opaque_fragment:Qh,packing:ed,premultiplied_alpha_fragment:td,project_vertex:nd,dithering_fragment:id,dithering_pars_fragment:rd,roughnessmap_fragment:sd,roughnessmap_pars_fragment:ad,shadowmap_pars_fragment:od,shadowmap_pars_vertex:ld,shadowmap_vertex:cd,shadowmask_pars_fragment:fd,skinbase_vertex:ud,skinning_pars_vertex:hd,skinning_vertex:dd,skinnormal_vertex:pd,specularmap_fragment:md,specularmap_pars_fragment:gd,tonemapping_fragment:vd,tonemapping_pars_fragment:xd,transmission_fragment:_d,transmission_pars_fragment:Md,uv_pars_fragment:Sd,uv_pars_vertex:yd,uv_vertex:Ed,worldpos_vertex:Td,background_vert:Ad,background_frag:bd,backgroundCube_vert:wd,backgroundCube_frag:Rd,cube_vert:Cd,cube_frag:Pd,depth_vert:Dd,depth_frag:Ld,distanceRGBA_vert:Id,distanceRGBA_frag:Ud,equirect_vert:Fd,equirect_frag:Nd,linedashed_vert:Od,linedashed_frag:Bd,meshbasic_vert:zd,meshbasic_frag:Hd,meshlambert_vert:kd,meshlambert_frag:Vd,meshmatcap_vert:Gd,meshmatcap_frag:Wd,meshnormal_vert:Xd,meshnormal_frag:Yd,meshphong_vert:qd,meshphong_frag:$d,meshphysical_vert:Kd,meshphysical_frag:Zd,meshtoon_vert:Jd,meshtoon_frag:jd,points_vert:Qd,points_frag:ep,shadow_vert:tp,shadow_frag:np,sprite_vert:ip,sprite_frag:rp},Se={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},en={basic:{uniforms:bt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:bt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new et(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:bt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:bt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:bt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new et(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:bt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:bt([Se.points,Se.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:bt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:bt([Se.common,Se.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:bt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:bt([Se.sprite,Se.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:bt([Se.common,Se.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:bt([Se.lights,Se.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};en.physical={uniforms:bt([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};const Yr={r:0,b:0,g:0},Wn=new Mn,sp=new pt;function ap(s,e,t,i,r,n,o){const a=new et(0);let f=n===!0?0:1,u,c,d=null,h=0,l=null;function m(b){let T=b.isScene===!0?b.background:null;return T&&T.isTexture&&(T=(b.backgroundBlurriness>0?t:e).get(T)),T}function g(b){let T=!1;const x=m(b);x===null?v(a,f):x&&x.isColor&&(v(x,1),T=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(b,T){const x=m(T);x&&(x.isCubeTexture||x.mapping===xs)?(c===void 0&&(c=new Gt(new yr(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Gi(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:Pt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Wn.copy(T.backgroundRotation),Wn.x*=-1,Wn.y*=-1,Wn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Wn.y*=-1,Wn.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sp.makeRotationFromEuler(Wn)),c.material.toneMapped=Je.getTransfer(x.colorSpace)!==nt,(d!==x||h!==x.version||l!==s.toneMapping)&&(c.material.needsUpdate=!0,d=x,h=x.version,l=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(u===void 0&&(u=new Gt(new qi(2,2),new On({name:"BackgroundMaterial",uniforms:Gi(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=x,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.toneMapped=Je.getTransfer(x.colorSpace)!==nt,x.matrixAutoUpdate===!0&&x.updateMatrix(),u.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||h!==x.version||l!==s.toneMapping)&&(u.material.needsUpdate=!0,d=x,h=x.version,l=s.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null))}function v(b,T){b.getRGB(Yr,hc(s)),i.buffers.color.setClear(Yr.r,Yr.g,Yr.b,T,o)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,T=1){a.set(b),f=T,v(a,f)},getClearAlpha:function(){return f},setClearAlpha:function(b){f=b,v(a,f)},render:g,addToRenderList:p,dispose:A}}function op(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},r=h(null);let n=r,o=!1;function a(_,w,C,P,H){let U=!1;const B=d(P,C,w);n!==B&&(n=B,u(n.object)),U=l(_,P,C,H),U&&m(_,P,C,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,T(_,w,C,P),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function f(){return s.createVertexArray()}function u(_){return s.bindVertexArray(_)}function c(_){return s.deleteVertexArray(_)}function d(_,w,C){const P=C.wireframe===!0;let H=i[_.id];H===void 0&&(H={},i[_.id]=H);let U=H[w.id];U===void 0&&(U={},H[w.id]=U);let B=U[P];return B===void 0&&(B=h(f()),U[P]=B),B}function h(_){const w=[],C=[],P=[];for(let H=0;H<t;H++)w[H]=0,C[H]=0,P[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:C,attributeDivisors:P,object:_,attributes:{},index:null}}function l(_,w,C,P){const H=n.attributes,U=w.attributes;let B=0;const I=C.getAttributes();for(const N in I)if(I[N].location>=0){const W=H[N];let G=U[N];if(G===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(G=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(G=_.instanceColor)),W===void 0||W.attribute!==G||G&&W.data!==G.data)return!0;B++}return n.attributesNum!==B||n.index!==P}function m(_,w,C,P){const H={},U=w.attributes;let B=0;const I=C.getAttributes();for(const N in I)if(I[N].location>=0){let W=U[N];W===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(W=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(W=_.instanceColor));const G={};G.attribute=W,W&&W.data&&(G.data=W.data),H[N]=G,B++}n.attributes=H,n.attributesNum=B,n.index=P}function g(){const _=n.newAttributes;for(let w=0,C=_.length;w<C;w++)_[w]=0}function p(_){v(_,0)}function v(_,w){const C=n.newAttributes,P=n.enabledAttributes,H=n.attributeDivisors;C[_]=1,P[_]===0&&(s.enableVertexAttribArray(_),P[_]=1),H[_]!==w&&(s.vertexAttribDivisor(_,w),H[_]=w)}function A(){const _=n.newAttributes,w=n.enabledAttributes;for(let C=0,P=w.length;C<P;C++)w[C]!==_[C]&&(s.disableVertexAttribArray(C),w[C]=0)}function b(_,w,C,P,H,U,B){B===!0?s.vertexAttribIPointer(_,w,C,H,U):s.vertexAttribPointer(_,w,C,P,H,U)}function T(_,w,C,P){g();const H=P.attributes,U=C.getAttributes(),B=w.defaultAttributeValues;for(const I in U){const N=U[I];if(N.location>=0){let O=H[I];if(O===void 0&&(I==="instanceMatrix"&&_.instanceMatrix&&(O=_.instanceMatrix),I==="instanceColor"&&_.instanceColor&&(O=_.instanceColor)),O!==void 0){const W=O.normalized,G=O.itemSize,j=e.get(O);if(j===void 0)continue;const ae=j.buffer,ve=j.type,be=j.bytesPerElement,$=ve===s.INT||ve===s.UNSIGNED_INT||O.gpuType===fo;if(O.isInterleavedBufferAttribute){const Z=O.data,re=Z.stride,xe=O.offset;if(Z.isInstancedInterleavedBuffer){for(let Ee=0;Ee<N.locationSize;Ee++)v(N.location+Ee,Z.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Ee=0;Ee<N.locationSize;Ee++)p(N.location+Ee);s.bindBuffer(s.ARRAY_BUFFER,ae);for(let Ee=0;Ee<N.locationSize;Ee++)b(N.location+Ee,G/N.locationSize,ve,W,re*be,(xe+G/N.locationSize*Ee)*be,$)}else{if(O.isInstancedBufferAttribute){for(let Z=0;Z<N.locationSize;Z++)v(N.location+Z,O.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Z=0;Z<N.locationSize;Z++)p(N.location+Z);s.bindBuffer(s.ARRAY_BUFFER,ae);for(let Z=0;Z<N.locationSize;Z++)b(N.location+Z,G/N.locationSize,ve,W,G*be,G/N.locationSize*Z*be,$)}}else if(B!==void 0){const W=B[I];if(W!==void 0)switch(W.length){case 2:s.vertexAttrib2fv(N.location,W);break;case 3:s.vertexAttrib3fv(N.location,W);break;case 4:s.vertexAttrib4fv(N.location,W);break;default:s.vertexAttrib1fv(N.location,W)}}}}A()}function x(){E();for(const _ in i){const w=i[_];for(const C in w){const P=w[C];for(const H in P)c(P[H].object),delete P[H];delete w[C]}delete i[_]}}function y(_){if(i[_.id]===void 0)return;const w=i[_.id];for(const C in w){const P=w[C];for(const H in P)c(P[H].object),delete P[H];delete w[C]}delete i[_.id]}function S(_){for(const w in i){const C=i[w];if(C[_.id]===void 0)continue;const P=C[_.id];for(const H in P)c(P[H].object),delete P[H];delete C[_.id]}}function E(){M(),o=!0,n!==r&&(n=r,u(n.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:x,releaseStatesOfGeometry:y,releaseStatesOfProgram:S,initAttributes:g,enableAttribute:p,disableUnusedAttributes:A}}function lp(s,e,t){let i;function r(u){i=u}function n(u,c){s.drawArrays(i,u,c),t.update(c,i,1)}function o(u,c,d){d!==0&&(s.drawArraysInstanced(i,u,c,d),t.update(c,i,d))}function a(u,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,c,0,d);let l=0;for(let m=0;m<d;m++)l+=c[m];t.update(l,i,1)}function f(u,c,d,h){if(d===0)return;const l=e.get("WEBGL_multi_draw");if(l===null)for(let m=0;m<u.length;m++)o(u[m],c[m],h[m]);else{l.multiDrawArraysInstancedWEBGL(i,u,0,c,0,h,0,d);let m=0;for(let g=0;g<d;g++)m+=c[g]*h[g];t.update(m,i,1)}}this.setMode=r,this.render=n,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=f}function cp(s,e,t,i){let r;function n(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");r=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==Kt&&i.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){const E=S===xr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==_n&&i.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==vn&&!E)}function f(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=f(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),l=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),A=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),T=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:f,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:l,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:v,maxVertexUniforms:A,maxVaryings:b,maxFragmentUniforms:T,vertexTextures:x,maxSamples:y}}function fp(s){const e=this;let t=null,i=0,r=!1,n=!1;const o=new qn,a=new ke,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const l=d.length!==0||h||i!==0||r;return r=h,i=d.length,l},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,h){t=c(d,h,0)},this.setState=function(d,h,l){const m=d.clippingPlanes,g=d.clipIntersection,p=d.clipShadows,v=s.get(d);if(!r||m===null||m.length===0||n&&!p)n?c(null):u();else{const A=n?0:i,b=A*4;let T=v.clippingState||null;f.value=T,T=c(m,h,b,l);for(let x=0;x!==b;++x)T[x]=t[x];v.clippingState=T,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=A}};function u(){f.value!==t&&(f.value=t,f.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(d,h,l,m){const g=d!==null?d.length:0;let p=null;if(g!==0){if(p=f.value,m!==!0||p===null){const v=l+g*4,A=h.matrixWorldInverse;a.getNormalMatrix(A),(p===null||p.length<v)&&(p=new Float32Array(v));for(let b=0,T=l;b!==g;++b,T+=4)o.copy(d[b]).applyMatrix4(A,a),o.normal.toArray(p,T),p[T+3]=o.constant}f.value=p,f.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function up(s){let e=new WeakMap;function t(o,a){return a===_a?o.mapping=Hi:a===Ma&&(o.mapping=ki),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===_a||a===Ma)if(e.has(o)){const f=e.get(o).texture;return t(f,o.mapping)}else{const f=o.image;if(f&&f.height>0){const u=new fu(f.height);return u.fromEquirectangularTexture(s,o),e.set(o,u),o.addEventListener("dispose",r),t(u.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const f=e.get(a);f!==void 0&&(e.delete(a),f.dispose())}function n(){e=new WeakMap}return{get:i,dispose:n}}const Ii=4,il=[.125,.215,.35,.446,.526,.582],Jn=20,Zs=new Sc,rl=new et;let Js=null,js=0,Qs=0,ea=!1;const $n=(1+Math.sqrt(5))/2,Pi=1/$n,sl=[new J(-$n,Pi,0),new J($n,Pi,0),new J(-Pi,0,$n),new J(Pi,0,$n),new J(0,$n,-Pi),new J(0,$n,Pi),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],hp=new J;class al{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,n={}){const{size:o=256,position:a=hp}=n;Js=this._renderer.getRenderTarget(),js=this._renderer.getActiveCubeFace(),Qs=this._renderer.getActiveMipmapLevel(),ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,i,r,f,a),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ll(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Js,js,Qs),this._renderer.xr.enabled=ea,e.scissorTest=!1,qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hi||e.mapping===ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Js=this._renderer.getRenderTarget(),js=this._renderer.getActiveCubeFace(),Qs=this._renderer.getActiveMipmapLevel(),ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:xr,format:Kt,colorSpace:Vi,depthBuffer:!1},r=ol(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ol(e,t,i);const{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dp(n)),this._blurMaterial=pp(n,e,t)}return r}_compileMaterial(e){const t=new Gt(this._lodPlanes[0],e);this._renderer.compile(t,Zs)}_sceneToCubeUV(e,t,i,r,n){const f=new qt(90,1,t,i),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,l=d.toneMapping;d.getClearColor(rl),d.toneMapping=Un,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const g=new Yi({name:"PMREM.Background",side:Pt,depthWrite:!1,depthTest:!1}),p=new Gt(new yr,g);let v=!1;const A=e.background;A?A.isColor&&(g.color.copy(A),e.background=null,v=!0):(g.color.copy(rl),v=!0);for(let b=0;b<6;b++){const T=b%3;T===0?(f.up.set(0,u[b],0),f.position.set(n.x,n.y,n.z),f.lookAt(n.x+c[b],n.y,n.z)):T===1?(f.up.set(0,0,u[b]),f.position.set(n.x,n.y,n.z),f.lookAt(n.x,n.y+c[b],n.z)):(f.up.set(0,u[b],0),f.position.set(n.x,n.y,n.z),f.lookAt(n.x,n.y,n.z+c[b]));const x=this._cubeSize;qr(r,T*x,b>2?x:0,x,x),d.setRenderTarget(r),v&&d.render(p,f),d.render(e,f)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=l,d.autoClear=h,e.background=A}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Hi||e.mapping===ki;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=cl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ll());const n=r?this._cubemapMaterial:this._equirectMaterial,o=new Gt(this._lodPlanes[0],n),a=n.uniforms;a.envMap.value=e;const f=this._cubeSize;qr(t,0,0,3*f,2*f),i.setRenderTarget(t),i.render(o,Zs)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let n=1;n<r;n++){const o=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),a=sl[(r-n-1)%sl.length];this._blur(e,n-1,n,o,a)}t.autoClear=i}_blur(e,t,i,r,n){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",n),this._halfBlur(o,e,i,i,r,"longitudinal",n)}_halfBlur(e,t,i,r,n,o,a){const f=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,d=new Gt(this._lodPlanes[r],u),h=u.uniforms,l=this._sizeLods[i]-1,m=isFinite(n)?Math.PI/(2*l):2*Math.PI/(2*Jn-1),g=n/m,p=isFinite(n)?1+Math.floor(c*g):Jn;p>Jn&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Jn}`);const v=[];let A=0;for(let S=0;S<Jn;++S){const E=S/g,M=Math.exp(-E*E/2);v.push(M),S===0?A+=M:S<p&&(A+=2*M)}for(let S=0;S<v.length;S++)v[S]=v[S]/A;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=v,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:b}=this;h.dTheta.value=m,h.mipInt.value=b-i;const T=this._sizeLods[r],x=3*T*(r>b-Ii?r-b+Ii:0),y=4*(this._cubeSize-T);qr(t,x,y,3*T,2*T),f.setRenderTarget(t),f.render(d,Zs)}}function dp(s){const e=[],t=[],i=[];let r=s;const n=s-Ii+1+il.length;for(let o=0;o<n;o++){const a=Math.pow(2,r);t.push(a);let f=1/a;o>s-Ii?f=il[o-s+Ii-1]:o===0&&(f=0),i.push(f);const u=1/(a-2),c=-u,d=1+u,h=[c,c,d,c,d,d,c,c,d,d,c,d],l=6,m=6,g=3,p=2,v=1,A=new Float32Array(g*m*l),b=new Float32Array(p*m*l),T=new Float32Array(v*m*l);for(let y=0;y<l;y++){const S=y%3*2/3-1,E=y>2?0:-1,M=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];A.set(M,g*m*y),b.set(h,p*m*y);const _=[y,y,y,y,y,y];T.set(_,v*m*y)}const x=new Sn;x.setAttribute("position",new Jt(A,g)),x.setAttribute("uv",new Jt(b,p)),x.setAttribute("faceIndex",new Jt(T,v)),e.push(x),r>Ii&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ol(s,e,t){const i=new ci(s,e,t);return i.texture.mapping=xs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qr(s,e,t,i,r){s.viewport.set(e,t,i,r),s.scissor.set(e,t,i,r)}function pp(s,e,t){const i=new Float32Array(Jn),r=new J(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:Jn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:yo(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function ll(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yo(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function cl(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function yo(){return`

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
	`}function mp(s){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const f=a.mapping,u=f===_a||f===Ma,c=f===Hi||f===ki;if(u||c){let d=e.get(a);const h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new al(s)),d=u?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const l=a.image;return u&&l&&l.height>0||c&&l&&r(l)?(t===null&&(t=new al(s)),d=u?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",n),d.texture):null}}}return a}function r(a){let f=0;const u=6;for(let c=0;c<u;c++)a[c]!==void 0&&f++;return f===u}function n(a){const f=a.target;f.removeEventListener("dispose",n);const u=e.get(f);u!==void 0&&(e.delete(f),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function gp(s){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=s.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&dr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function vp(s,e,t,i){const r={},n=new WeakMap;function o(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",o),delete r[h.id];const l=n.get(h);l&&(e.remove(l),n.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function f(d){const h=d.attributes;for(const l in h)e.update(h[l],s.ARRAY_BUFFER)}function u(d){const h=[],l=d.index,m=d.attributes.position;let g=0;if(l!==null){const A=l.array;g=l.version;for(let b=0,T=A.length;b<T;b+=3){const x=A[b+0],y=A[b+1],S=A[b+2];h.push(x,y,y,S,S,x)}}else if(m!==void 0){const A=m.array;g=m.version;for(let b=0,T=A.length/3-1;b<T;b+=3){const x=b+0,y=b+1,S=b+2;h.push(x,y,y,S,S,x)}}else return;const p=new(ac(h)?uc:fc)(h,1);p.version=g;const v=n.get(d);v&&e.remove(v),n.set(d,p)}function c(d){const h=n.get(d);if(h){const l=d.index;l!==null&&h.version<l.version&&u(d)}else u(d);return n.get(d)}return{get:a,update:f,getWireframeAttribute:c}}function xp(s,e,t){let i;function r(h){i=h}let n,o;function a(h){n=h.type,o=h.bytesPerElement}function f(h,l){s.drawElements(i,l,n,h*o),t.update(l,i,1)}function u(h,l,m){m!==0&&(s.drawElementsInstanced(i,l,n,h*o,m),t.update(l,i,m))}function c(h,l,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,n,h,0,m);let p=0;for(let v=0;v<m;v++)p+=l[v];t.update(p,i,1)}function d(h,l,m,g){if(m===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<h.length;v++)u(h[v]/o,l[v],g[v]);else{p.multiDrawElementsInstancedWEBGL(i,l,0,n,h,0,g,0,m);let v=0;for(let A=0;A<m;A++)v+=l[A]*g[A];t.update(v,i,1)}}this.setMode=r,this.setIndex=a,this.render=f,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function _p(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(n/3);break;case s.LINES:t.lines+=a*(n/2);break;case s.LINE_STRIP:t.lines+=a*(n-1);break;case s.LINE_LOOP:t.lines+=a*n;break;case s.POINTS:t.points+=a*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Mp(s,e,t){const i=new WeakMap,r=new ht;function n(o,a,f){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=c!==void 0?c.length:0;let h=i.get(a);if(h===void 0||h.count!==d){let _=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",_)};var l=_;h!==void 0&&h.texture.dispose();const m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let T=0;m===!0&&(T=1),g===!0&&(T=2),p===!0&&(T=3);let x=a.attributes.position.count*T,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const S=new Float32Array(x*y*4*d),E=new oc(S,x,y,d);E.type=vn,E.needsUpdate=!0;const M=T*4;for(let w=0;w<d;w++){const C=v[w],P=A[w],H=b[w],U=x*y*4*w;for(let B=0;B<C.count;B++){const I=B*M;m===!0&&(r.fromBufferAttribute(C,B),S[U+I+0]=r.x,S[U+I+1]=r.y,S[U+I+2]=r.z,S[U+I+3]=0),g===!0&&(r.fromBufferAttribute(P,B),S[U+I+4]=r.x,S[U+I+5]=r.y,S[U+I+6]=r.z,S[U+I+7]=0),p===!0&&(r.fromBufferAttribute(H,B),S[U+I+8]=r.x,S[U+I+9]=r.y,S[U+I+10]=r.z,S[U+I+11]=H.itemSize===4?r.w:1)}}h={count:d,texture:E,size:new Ye(x,y)},i.set(a,h),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let m=0;for(let p=0;p<u.length;p++)m+=u[p];const g=a.morphTargetsRelative?1:1-m;f.getUniforms().setValue(s,"morphTargetBaseInfluence",g),f.getUniforms().setValue(s,"morphTargetInfluences",u)}f.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:n}}function Sp(s,e,t,i){let r=new WeakMap;function n(f){const u=i.render.frame,c=f.geometry,d=e.get(f,c);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),f.isInstancedMesh&&(f.hasEventListener("dispose",a)===!1&&f.addEventListener("dispose",a),r.get(f)!==u&&(t.update(f.instanceMatrix,s.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,s.ARRAY_BUFFER),r.set(f,u))),f.isSkinnedMesh){const h=f.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function o(){r=new WeakMap}function a(f){const u=f.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:n,dispose:o}}const Ec=new yt,fl=new _c(1,1),Tc=new oc,Ac=new Yf,bc=new pc,ul=[],hl=[],dl=new Float32Array(16),pl=new Float32Array(9),ml=new Float32Array(4);function $i(s,e,t){const i=s[0];if(i<=0||i>0)return s;const r=e*t;let n=ul[r];if(n===void 0&&(n=new Float32Array(r),ul[r]=n),e!==0){i.toArray(n,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(n,a)}return n}function mt(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function gt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function _s(s,e){let t=hl[e];t===void 0&&(t=new Int32Array(e),hl[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function yp(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Ep(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;s.uniform2fv(this.addr,e),gt(t,e)}}function Tp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mt(t,e))return;s.uniform3fv(this.addr,e),gt(t,e)}}function Ap(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;s.uniform4fv(this.addr,e),gt(t,e)}}function bp(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;ml.set(i),s.uniformMatrix2fv(this.addr,!1,ml),gt(t,i)}}function wp(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;pl.set(i),s.uniformMatrix3fv(this.addr,!1,pl),gt(t,i)}}function Rp(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;dl.set(i),s.uniformMatrix4fv(this.addr,!1,dl),gt(t,i)}}function Cp(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Pp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;s.uniform2iv(this.addr,e),gt(t,e)}}function Dp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;s.uniform3iv(this.addr,e),gt(t,e)}}function Lp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;s.uniform4iv(this.addr,e),gt(t,e)}}function Ip(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Up(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;s.uniform2uiv(this.addr,e),gt(t,e)}}function Fp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;s.uniform3uiv(this.addr,e),gt(t,e)}}function Np(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;s.uniform4uiv(this.addr,e),gt(t,e)}}function Op(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r);let n;this.type===s.SAMPLER_2D_SHADOW?(fl.compareFunction=sc,n=fl):n=Ec,t.setTexture2D(e||n,r)}function Bp(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ac,r)}function zp(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||bc,r)}function Hp(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Tc,r)}function kp(s){switch(s){case 5126:return yp;case 35664:return Ep;case 35665:return Tp;case 35666:return Ap;case 35674:return bp;case 35675:return wp;case 35676:return Rp;case 5124:case 35670:return Cp;case 35667:case 35671:return Pp;case 35668:case 35672:return Dp;case 35669:case 35673:return Lp;case 5125:return Ip;case 36294:return Up;case 36295:return Fp;case 36296:return Np;case 35678:case 36198:case 36298:case 36306:case 35682:return Op;case 35679:case 36299:case 36307:return Bp;case 35680:case 36300:case 36308:case 36293:return zp;case 36289:case 36303:case 36311:case 36292:return Hp}}function Vp(s,e){s.uniform1fv(this.addr,e)}function Gp(s,e){const t=$i(e,this.size,2);s.uniform2fv(this.addr,t)}function Wp(s,e){const t=$i(e,this.size,3);s.uniform3fv(this.addr,t)}function Xp(s,e){const t=$i(e,this.size,4);s.uniform4fv(this.addr,t)}function Yp(s,e){const t=$i(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function qp(s,e){const t=$i(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function $p(s,e){const t=$i(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Kp(s,e){s.uniform1iv(this.addr,e)}function Zp(s,e){s.uniform2iv(this.addr,e)}function Jp(s,e){s.uniform3iv(this.addr,e)}function jp(s,e){s.uniform4iv(this.addr,e)}function Qp(s,e){s.uniform1uiv(this.addr,e)}function em(s,e){s.uniform2uiv(this.addr,e)}function tm(s,e){s.uniform3uiv(this.addr,e)}function nm(s,e){s.uniform4uiv(this.addr,e)}function im(s,e,t){const i=this.cache,r=e.length,n=_s(t,r);mt(i,n)||(s.uniform1iv(this.addr,n),gt(i,n));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Ec,n[o])}function rm(s,e,t){const i=this.cache,r=e.length,n=_s(t,r);mt(i,n)||(s.uniform1iv(this.addr,n),gt(i,n));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Ac,n[o])}function sm(s,e,t){const i=this.cache,r=e.length,n=_s(t,r);mt(i,n)||(s.uniform1iv(this.addr,n),gt(i,n));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||bc,n[o])}function am(s,e,t){const i=this.cache,r=e.length,n=_s(t,r);mt(i,n)||(s.uniform1iv(this.addr,n),gt(i,n));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Tc,n[o])}function om(s){switch(s){case 5126:return Vp;case 35664:return Gp;case 35665:return Wp;case 35666:return Xp;case 35674:return Yp;case 35675:return qp;case 35676:return $p;case 5124:case 35670:return Kp;case 35667:case 35671:return Zp;case 35668:case 35672:return Jp;case 35669:case 35673:return jp;case 5125:return Qp;case 36294:return em;case 36295:return tm;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return rm;case 35680:case 36300:case 36308:case 36293:return sm;case 36289:case 36303:case 36311:case 36292:return am}}class lm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=kp(t.type)}}class cm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=om(t.type)}}class fm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let n=0,o=r.length;n!==o;++n){const a=r[n];a.setValue(e,t[a.id],i)}}}const ta=/(\w+)(\])?(\[|\.)?/g;function gl(s,e){s.seq.push(e),s.map[e.id]=e}function um(s,e,t){const i=s.name,r=i.length;for(ta.lastIndex=0;;){const n=ta.exec(i),o=ta.lastIndex;let a=n[1];const f=n[2]==="]",u=n[3];if(f&&(a=a|0),u===void 0||u==="["&&o+2===r){gl(t,u===void 0?new lm(a,s,e):new cm(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new fm(a),gl(t,d)),t=d}}}class is{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const n=e.getActiveUniform(t,r),o=e.getUniformLocation(t,n.name);um(n,o,this)}}setValue(e,t,i,r){const n=this.map[t];n!==void 0&&n.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let n=0,o=t.length;n!==o;++n){const a=t[n],f=i[a.id];f.needsUpdate!==!1&&a.setValue(e,f.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,n=e.length;r!==n;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function vl(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const hm=37297;let dm=0;function pm(s,e){const t=s.split(`
`),i=[],r=Math.max(e-6,0),n=Math.min(e+6,t.length);for(let o=r;o<n;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const xl=new ke;function mm(s){Je._getMatrix(xl,Je.workingColorSpace,s);const e=`mat3( ${xl.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(s)){case os:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function _l(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),n=(s.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";const o=/ERROR: 0:(\d+)/.exec(n);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+n+`

`+pm(s.getShaderSource(e),a)}else return n}function gm(s,e){const t=mm(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function vm(s,e){let t;switch(e){case _f:t="Linear";break;case Mf:t="Reinhard";break;case Sf:t="Cineon";break;case yf:t="ACESFilmic";break;case Tf:t="AgX";break;case Af:t="Neutral";break;case Ef:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const $r=new J;function xm(){Je.getLuminanceCoefficients($r);const s=$r.x.toFixed(4),e=$r.y.toFixed(4),t=$r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _m(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function Mm(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Sm(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const n=s.getActiveAttrib(e,r),o=n.name;let a=1;n.type===s.FLOAT_MAT2&&(a=2),n.type===s.FLOAT_MAT3&&(a=3),n.type===s.FLOAT_MAT4&&(a=4),t[o]={type:n.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function rr(s){return s!==""}function Ml(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sl(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ym=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qa(s){return s.replace(ym,Tm)}const Em=new Map;function Tm(s,e){let t=Ve[e];if(t===void 0){const i=Em.get(e);if(i!==void 0)t=Ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Qa(t)}const Am=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yl(s){return s.replace(Am,bm)}function bm(s,e,t,i){let r="";for(let n=parseInt(e);n<parseInt(t);n++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return r}function El(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function wm(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===$l?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Jc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===mn&&(e="SHADOWMAP_TYPE_VSM"),e}function Rm(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Hi:case ki:e="ENVMAP_TYPE_CUBE";break;case xs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Cm(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ki&&(e="ENVMAP_MODE_REFRACTION"),e}function Pm(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Kl:e="ENVMAP_BLENDING_MULTIPLY";break;case vf:e="ENVMAP_BLENDING_MIX";break;case xf:e="ENVMAP_BLENDING_ADD";break}return e}function Dm(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Lm(s,e,t,i){const r=s.getContext(),n=t.defines;let o=t.vertexShader,a=t.fragmentShader;const f=wm(t),u=Rm(t),c=Cm(t),d=Pm(t),h=Dm(t),l=_m(t),m=Mm(n),g=r.createProgram();let p,v,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(rr).join(`
`),p.length>0&&(p+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(rr).join(`
`),v.length>0&&(v+=`
`)):(p=[El(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),v=[El(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Un?vm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,gm("linearToOutputTexel",t.outputColorSpace),xm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rr).join(`
`)),o=Qa(o),o=Ml(o,t),o=Sl(o,t),a=Qa(a),a=Ml(a,t),a=Sl(a,t),o=yl(o),a=yl(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,p=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["#define varying in",t.glslVersion===No?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===No?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const b=A+p+o,T=A+v+a,x=vl(r,r.VERTEX_SHADER,b),y=vl(r,r.FRAGMENT_SHADER,T);r.attachShader(g,x),r.attachShader(g,y),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function S(w){if(s.debug.checkShaderErrors){const C=r.getProgramInfoLog(g)||"",P=r.getShaderInfoLog(x)||"",H=r.getShaderInfoLog(y)||"",U=C.trim(),B=P.trim(),I=H.trim();let N=!0,O=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(N=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,g,x,y);else{const W=_l(r,x,"vertex"),G=_l(r,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+W+`
`+G)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(B===""||I==="")&&(O=!1);O&&(w.diagnostics={runnable:N,programLog:U,vertexShader:{log:B,prefix:p},fragmentShader:{log:I,prefix:v}})}r.deleteShader(x),r.deleteShader(y),E=new is(r,g),M=Sm(r,g)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(g,hm)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dm++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=y,this}let Im=0;class Um{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),n=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(n)===!1&&(o.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Fm(e),t.set(e,i)),i}}class Fm{constructor(e){this.id=Im++,this.code=e,this.usedTimes=0}}function Nm(s,e,t,i,r,n,o){const a=new lc,f=new Um,u=new Set,c=[],d=r.logarithmicDepthBuffer,h=r.vertexTextures;let l=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return u.add(M),M===0?"uv":`uv${M}`}function p(M,_,w,C,P){const H=C.fog,U=P.geometry,B=M.isMeshStandardMaterial?C.environment:null,I=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),N=I&&I.mapping===xs?I.image.height:null,O=m[M.type];M.precision!==null&&(l=r.getMaxPrecision(M.precision),l!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",l,"instead."));const W=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,G=W!==void 0?W.length:0;let j=0;U.morphAttributes.position!==void 0&&(j=1),U.morphAttributes.normal!==void 0&&(j=2),U.morphAttributes.color!==void 0&&(j=3);let ae,ve,be,$;if(O){const he=en[O];ae=he.vertexShader,ve=he.fragmentShader}else ae=M.vertexShader,ve=M.fragmentShader,f.update(M),be=f.getVertexShaderID(M),$=f.getFragmentShaderID(M);const Z=s.getRenderTarget(),re=s.state.buffers.depth.getReversed(),xe=P.isInstancedMesh===!0,Ee=P.isBatchedMesh===!0,pe=!!M.map,Ge=!!M.matcap,z=!!I,je=!!M.aoMap,Fe=!!M.lightMap,Le=!!M.bumpMap,we=!!M.normalMap,Ke=!!M.displacementMap,_e=!!M.emissiveMap,Be=!!M.metalnessMap,lt=!!M.roughnessMap,rt=M.anisotropy>0,D=M.clearcoat>0,R=M.dispersion>0,F=M.iridescence>0,V=M.sheen>0,K=M.transmission>0,X=rt&&!!M.anisotropyMap,ge=D&&!!M.clearcoatMap,ie=D&&!!M.clearcoatNormalMap,Me=D&&!!M.clearcoatRoughnessMap,Re=F&&!!M.iridescenceMap,se=F&&!!M.iridescenceThicknessMap,oe=V&&!!M.sheenColorMap,ue=V&&!!M.sheenRoughnessMap,me=!!M.specularMap,le=!!M.specularColorMap,ye=!!M.specularIntensityMap,k=K&&!!M.transmissionMap,te=K&&!!M.thicknessMap,fe=!!M.gradientMap,Ae=!!M.alphaMap,ce=M.alphaTest>0,ne=!!M.alphaHash,Ce=!!M.extensions;let Ne=Un;M.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ne=s.toneMapping);const Qe={shaderID:O,shaderType:M.type,shaderName:M.name,vertexShader:ae,fragmentShader:ve,defines:M.defines,customVertexShaderID:be,customFragmentShaderID:$,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:l,batching:Ee,batchingColor:Ee&&P._colorsTexture!==null,instancing:xe,instancingColor:xe&&P.instanceColor!==null,instancingMorph:xe&&P.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Vi,alphaToCoverage:!!M.alphaToCoverage,map:pe,matcap:Ge,envMap:z,envMapMode:z&&I.mapping,envMapCubeUVHeight:N,aoMap:je,lightMap:Fe,bumpMap:Le,normalMap:we,displacementMap:h&&Ke,emissiveMap:_e,normalMapObjectSpace:we&&M.normalMapType===Pf,normalMapTangentSpace:we&&M.normalMapType===Cf,metalnessMap:Be,roughnessMap:lt,anisotropy:rt,anisotropyMap:X,clearcoat:D,clearcoatMap:ge,clearcoatNormalMap:ie,clearcoatRoughnessMap:Me,dispersion:R,iridescence:F,iridescenceMap:Re,iridescenceThicknessMap:se,sheen:V,sheenColorMap:oe,sheenRoughnessMap:ue,specularMap:me,specularColorMap:le,specularIntensityMap:ye,transmission:K,transmissionMap:k,thicknessMap:te,gradientMap:fe,opaque:M.transparent===!1&&M.blending===Fi&&M.alphaToCoverage===!1,alphaMap:Ae,alphaTest:ce,alphaHash:ne,combine:M.combine,mapUv:pe&&g(M.map.channel),aoMapUv:je&&g(M.aoMap.channel),lightMapUv:Fe&&g(M.lightMap.channel),bumpMapUv:Le&&g(M.bumpMap.channel),normalMapUv:we&&g(M.normalMap.channel),displacementMapUv:Ke&&g(M.displacementMap.channel),emissiveMapUv:_e&&g(M.emissiveMap.channel),metalnessMapUv:Be&&g(M.metalnessMap.channel),roughnessMapUv:lt&&g(M.roughnessMap.channel),anisotropyMapUv:X&&g(M.anisotropyMap.channel),clearcoatMapUv:ge&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:ie&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:se&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:ue&&g(M.sheenRoughnessMap.channel),specularMapUv:me&&g(M.specularMap.channel),specularColorMapUv:le&&g(M.specularColorMap.channel),specularIntensityMapUv:ye&&g(M.specularIntensityMap.channel),transmissionMapUv:k&&g(M.transmissionMap.channel),thicknessMapUv:te&&g(M.thicknessMap.channel),alphaMapUv:Ae&&g(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(we||rt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(pe||Ae),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:P.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:j,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ne,decodeVideoTexture:pe&&M.map.isVideoTexture===!0&&Je.getTransfer(M.map.colorSpace)===nt,decodeVideoTextureEmissive:_e&&M.emissiveMap.isVideoTexture===!0&&Je.getTransfer(M.emissiveMap.colorSpace)===nt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===$t,flipSided:M.side===Pt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ce&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&M.extensions.multiDraw===!0||Ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Qe.vertexUv1s=u.has(1),Qe.vertexUv2s=u.has(2),Qe.vertexUv3s=u.has(3),u.clear(),Qe}function v(M){const _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(const w in M.defines)_.push(w),_.push(M.defines[w]);return M.isRawShaderMaterial===!1&&(A(_,M),b(_,M),_.push(s.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function A(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function b(M,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),M.push(a.mask)}function T(M){const _=m[M.type];let w;if(_){const C=en[_];w=au.clone(C.uniforms)}else w=M.uniforms;return w}function x(M,_){let w;for(let C=0,P=c.length;C<P;C++){const H=c[C];if(H.cacheKey===_){w=H,++w.usedTimes;break}}return w===void 0&&(w=new Lm(s,_,M,n),c.push(w)),w}function y(M){if(--M.usedTimes===0){const _=c.indexOf(M);c[_]=c[c.length-1],c.pop(),M.destroy()}}function S(M){f.remove(M)}function E(){f.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:T,acquireProgram:x,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:E}}function Om(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function r(o,a,f){s.get(o)[a]=f}function n(){s=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:n}}function Bm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Tl(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Al(){const s=[];let e=0;const t=[],i=[],r=[];function n(){e=0,t.length=0,i.length=0,r.length=0}function o(d,h,l,m,g,p){let v=s[e];return v===void 0?(v={id:d.id,object:d,geometry:h,material:l,groupOrder:m,renderOrder:d.renderOrder,z:g,group:p},s[e]=v):(v.id=d.id,v.object=d,v.geometry=h,v.material=l,v.groupOrder=m,v.renderOrder=d.renderOrder,v.z=g,v.group=p),e++,v}function a(d,h,l,m,g,p){const v=o(d,h,l,m,g,p);l.transmission>0?i.push(v):l.transparent===!0?r.push(v):t.push(v)}function f(d,h,l,m,g,p){const v=o(d,h,l,m,g,p);l.transmission>0?i.unshift(v):l.transparent===!0?r.unshift(v):t.unshift(v)}function u(d,h){t.length>1&&t.sort(d||Bm),i.length>1&&i.sort(h||Tl),r.length>1&&r.sort(h||Tl)}function c(){for(let d=e,h=s.length;d<h;d++){const l=s[d];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:t,transmissive:i,transparent:r,init:n,push:a,unshift:f,finish:c,sort:u}}function zm(){let s=new WeakMap;function e(i,r){const n=s.get(i);let o;return n===void 0?(o=new Al,s.set(i,[o])):r>=n.length?(o=new Al,n.push(o)):o=n[r],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Hm(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new et};break;case"SpotLight":t={position:new J,direction:new J,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new J,halfWidth:new J,halfHeight:new J};break}return s[e.id]=t,t}}}function km(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Vm=0;function Gm(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Wm(s){const e=new Hm,t=km(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new J);const r=new J,n=new pt,o=new pt;function a(u){let c=0,d=0,h=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let l=0,m=0,g=0,p=0,v=0,A=0,b=0,T=0,x=0,y=0,S=0;u.sort(Gm);for(let M=0,_=u.length;M<_;M++){const w=u[M],C=w.color,P=w.intensity,H=w.distance,U=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)c+=C.r*P,d+=C.g*P,h+=C.b*P;else if(w.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(w.sh.coefficients[B],P);S++}else if(w.isDirectionalLight){const B=e.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const I=w.shadow,N=t.get(w);N.shadowIntensity=I.intensity,N.shadowBias=I.bias,N.shadowNormalBias=I.normalBias,N.shadowRadius=I.radius,N.shadowMapSize=I.mapSize,i.directionalShadow[l]=N,i.directionalShadowMap[l]=U,i.directionalShadowMatrix[l]=w.shadow.matrix,A++}i.directional[l]=B,l++}else if(w.isSpotLight){const B=e.get(w);B.position.setFromMatrixPosition(w.matrixWorld),B.color.copy(C).multiplyScalar(P),B.distance=H,B.coneCos=Math.cos(w.angle),B.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),B.decay=w.decay,i.spot[g]=B;const I=w.shadow;if(w.map&&(i.spotLightMap[x]=w.map,x++,I.updateMatrices(w),w.castShadow&&y++),i.spotLightMatrix[g]=I.matrix,w.castShadow){const N=t.get(w);N.shadowIntensity=I.intensity,N.shadowBias=I.bias,N.shadowNormalBias=I.normalBias,N.shadowRadius=I.radius,N.shadowMapSize=I.mapSize,i.spotShadow[g]=N,i.spotShadowMap[g]=U,T++}g++}else if(w.isRectAreaLight){const B=e.get(w);B.color.copy(C).multiplyScalar(P),B.halfWidth.set(w.width*.5,0,0),B.halfHeight.set(0,w.height*.5,0),i.rectArea[p]=B,p++}else if(w.isPointLight){const B=e.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),B.distance=w.distance,B.decay=w.decay,w.castShadow){const I=w.shadow,N=t.get(w);N.shadowIntensity=I.intensity,N.shadowBias=I.bias,N.shadowNormalBias=I.normalBias,N.shadowRadius=I.radius,N.shadowMapSize=I.mapSize,N.shadowCameraNear=I.camera.near,N.shadowCameraFar=I.camera.far,i.pointShadow[m]=N,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=w.shadow.matrix,b++}i.point[m]=B,m++}else if(w.isHemisphereLight){const B=e.get(w);B.skyColor.copy(w.color).multiplyScalar(P),B.groundColor.copy(w.groundColor).multiplyScalar(P),i.hemi[v]=B,v++}}p>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=h;const E=i.hash;(E.directionalLength!==l||E.pointLength!==m||E.spotLength!==g||E.rectAreaLength!==p||E.hemiLength!==v||E.numDirectionalShadows!==A||E.numPointShadows!==b||E.numSpotShadows!==T||E.numSpotMaps!==x||E.numLightProbes!==S)&&(i.directional.length=l,i.spot.length=g,i.rectArea.length=p,i.point.length=m,i.hemi.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=T+x-y,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=S,E.directionalLength=l,E.pointLength=m,E.spotLength=g,E.rectAreaLength=p,E.hemiLength=v,E.numDirectionalShadows=A,E.numPointShadows=b,E.numSpotShadows=T,E.numSpotMaps=x,E.numLightProbes=S,i.version=Vm++)}function f(u,c){let d=0,h=0,l=0,m=0,g=0;const p=c.matrixWorldInverse;for(let v=0,A=u.length;v<A;v++){const b=u[v];if(b.isDirectionalLight){const T=i.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),d++}else if(b.isSpotLight){const T=i.spot[l];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),l++}else if(b.isRectAreaLight){const T=i.rectArea[m];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),o.identity(),n.copy(b.matrixWorld),n.premultiply(p),o.extractRotation(n),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){const T=i.point[h];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),h++}else if(b.isHemisphereLight){const T=i.hemi[g];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(p),g++}}}return{setup:a,setupView:f,state:i}}function bl(s){const e=new Wm(s),t=[],i=[];function r(c){u.camera=c,t.length=0,i.length=0}function n(c){t.push(c)}function o(c){i.push(c)}function a(){e.setup(t)}function f(c){e.setupView(t,c)}const u={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:a,setupLightsView:f,pushLight:n,pushShadow:o}}function Xm(s){let e=new WeakMap;function t(r,n=0){const o=e.get(r);let a;return o===void 0?(a=new bl(s),e.set(r,[a])):n>=o.length?(a=new bl(s),o.push(a)):a=o[n],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Ym=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qm=`uniform sampler2D shadow_pass;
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
}`;function $m(s,e,t){let i=new vc;const r=new Ye,n=new Ye,o=new ht,a=new vu({depthPacking:Rf}),f=new xu,u={},c=t.maxTextureSize,d={[Nn]:Pt,[Pt]:Nn,[$t]:$t},h=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:Ym,fragmentShader:qm}),l=h.clone();l.defines.HORIZONTAL_PASS=1;const m=new Sn;m.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Gt(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let v=this.type;this.render=function(y,S,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;const M=s.getRenderTarget(),_=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),C=s.state;C.setBlending(In),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const P=v!==mn&&this.type===mn,H=v===mn&&this.type!==mn;for(let U=0,B=y.length;U<B;U++){const I=y[U],N=I.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);const O=N.getFrameExtents();if(r.multiply(O),n.copy(N.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(n.x=Math.floor(c/O.x),r.x=n.x*O.x,N.mapSize.x=n.x),r.y>c&&(n.y=Math.floor(c/O.y),r.y=n.y*O.y,N.mapSize.y=n.y)),N.map===null||P===!0||H===!0){const G=this.type!==mn?{minFilter:Zt,magFilter:Zt}:{};N.map!==null&&N.map.dispose(),N.map=new ci(r.x,r.y,G),N.map.texture.name=I.name+".shadowMap",N.camera.updateProjectionMatrix()}s.setRenderTarget(N.map),s.clear();const W=N.getViewportCount();for(let G=0;G<W;G++){const j=N.getViewport(G);o.set(n.x*j.x,n.y*j.y,n.x*j.z,n.y*j.w),C.viewport(o),N.updateMatrices(I,G),i=N.getFrustum(),T(S,E,N.camera,I,this.type)}N.isPointLightShadow!==!0&&this.type===mn&&A(N,E),N.needsUpdate=!1}v=this.type,p.needsUpdate=!1,s.setRenderTarget(M,_,w)};function A(y,S){const E=e.update(g);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,l.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,l.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new ci(r.x,r.y)),h.uniforms.shadow_pass.value=y.map.texture,h.uniforms.resolution.value=y.mapSize,h.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(S,null,E,h,g,null),l.uniforms.shadow_pass.value=y.mapPass.texture,l.uniforms.resolution.value=y.mapSize,l.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(S,null,E,l,g,null)}function b(y,S,E,M){let _=null;const w=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(w!==void 0)_=w;else if(_=E.isPointLight===!0?f:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const C=_.uuid,P=S.uuid;let H=u[C];H===void 0&&(H={},u[C]=H);let U=H[P];U===void 0&&(U=_.clone(),H[P]=U,S.addEventListener("dispose",x)),_=U}if(_.visible=S.visible,_.wireframe=S.wireframe,M===mn?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:d[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,E.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const C=s.properties.get(_);C.light=E}return _}function T(y,S,E,M,_){if(y.visible===!1)return;if(y.layers.test(S.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&_===mn)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);const P=e.update(y),H=y.material;if(Array.isArray(H)){const U=P.groups;for(let B=0,I=U.length;B<I;B++){const N=U[B],O=H[N.materialIndex];if(O&&O.visible){const W=b(y,O,M,_);y.onBeforeShadow(s,y,S,E,P,W,N),s.renderBufferDirect(E,null,P,W,y,N),y.onAfterShadow(s,y,S,E,P,W,N)}}}else if(H.visible){const U=b(y,H,M,_);y.onBeforeShadow(s,y,S,E,P,U,null),s.renderBufferDirect(E,null,P,U,y,null),y.onAfterShadow(s,y,S,E,P,U,null)}}const C=y.children;for(let P=0,H=C.length;P<H;P++)T(C[P],S,E,M,_)}function x(y){y.target.removeEventListener("dispose",x);for(const E in u){const M=u[E],_=y.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}const Km={[ha]:da,[pa]:va,[ma]:xa,[zi]:ga,[da]:ha,[va]:pa,[xa]:ma,[ga]:zi};function Zm(s,e){function t(){let k=!1;const te=new ht;let fe=null;const Ae=new ht(0,0,0,0);return{setMask:function(ce){fe!==ce&&!k&&(s.colorMask(ce,ce,ce,ce),fe=ce)},setLocked:function(ce){k=ce},setClear:function(ce,ne,Ce,Ne,Qe){Qe===!0&&(ce*=Ne,ne*=Ne,Ce*=Ne),te.set(ce,ne,Ce,Ne),Ae.equals(te)===!1&&(s.clearColor(ce,ne,Ce,Ne),Ae.copy(te))},reset:function(){k=!1,fe=null,Ae.set(-1,0,0,0)}}}function i(){let k=!1,te=!1,fe=null,Ae=null,ce=null;return{setReversed:function(ne){if(te!==ne){const Ce=e.get("EXT_clip_control");ne?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),te=ne;const Ne=ce;ce=null,this.setClear(Ne)}},getReversed:function(){return te},setTest:function(ne){ne?Z(s.DEPTH_TEST):re(s.DEPTH_TEST)},setMask:function(ne){fe!==ne&&!k&&(s.depthMask(ne),fe=ne)},setFunc:function(ne){if(te&&(ne=Km[ne]),Ae!==ne){switch(ne){case ha:s.depthFunc(s.NEVER);break;case da:s.depthFunc(s.ALWAYS);break;case pa:s.depthFunc(s.LESS);break;case zi:s.depthFunc(s.LEQUAL);break;case ma:s.depthFunc(s.EQUAL);break;case ga:s.depthFunc(s.GEQUAL);break;case va:s.depthFunc(s.GREATER);break;case xa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ae=ne}},setLocked:function(ne){k=ne},setClear:function(ne){ce!==ne&&(te&&(ne=1-ne),s.clearDepth(ne),ce=ne)},reset:function(){k=!1,fe=null,Ae=null,ce=null,te=!1}}}function r(){let k=!1,te=null,fe=null,Ae=null,ce=null,ne=null,Ce=null,Ne=null,Qe=null;return{setTest:function(he){k||(he?Z(s.STENCIL_TEST):re(s.STENCIL_TEST))},setMask:function(he){te!==he&&!k&&(s.stencilMask(he),te=he)},setFunc:function(he,qe,at){(fe!==he||Ae!==qe||ce!==at)&&(s.stencilFunc(he,qe,at),fe=he,Ae=qe,ce=at)},setOp:function(he,qe,at){(ne!==he||Ce!==qe||Ne!==at)&&(s.stencilOp(he,qe,at),ne=he,Ce=qe,Ne=at)},setLocked:function(he){k=he},setClear:function(he){Qe!==he&&(s.clearStencil(he),Qe=he)},reset:function(){k=!1,te=null,fe=null,Ae=null,ce=null,ne=null,Ce=null,Ne=null,Qe=null}}}const n=new t,o=new i,a=new r,f=new WeakMap,u=new WeakMap;let c={},d={},h=new WeakMap,l=[],m=null,g=!1,p=null,v=null,A=null,b=null,T=null,x=null,y=null,S=new et(0,0,0),E=0,M=!1,_=null,w=null,C=null,P=null,H=null;const U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,I=0;const N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(N)[1]),B=I>=1):N.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),B=I>=2);let O=null,W={};const G=s.getParameter(s.SCISSOR_BOX),j=s.getParameter(s.VIEWPORT),ae=new ht().fromArray(G),ve=new ht().fromArray(j);function be(k,te,fe,Ae){const ce=new Uint8Array(4),ne=s.createTexture();s.bindTexture(k,ne),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ce=0;Ce<fe;Ce++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(te,0,s.RGBA,1,1,Ae,0,s.RGBA,s.UNSIGNED_BYTE,ce):s.texImage2D(te+Ce,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ce);return ne}const $={};$[s.TEXTURE_2D]=be(s.TEXTURE_2D,s.TEXTURE_2D,1),$[s.TEXTURE_CUBE_MAP]=be(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[s.TEXTURE_2D_ARRAY]=be(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),$[s.TEXTURE_3D]=be(s.TEXTURE_3D,s.TEXTURE_3D,1,1),n.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(s.DEPTH_TEST),o.setFunc(zi),Le(!1),we(Do),Z(s.CULL_FACE),je(In);function Z(k){c[k]!==!0&&(s.enable(k),c[k]=!0)}function re(k){c[k]!==!1&&(s.disable(k),c[k]=!1)}function xe(k,te){return d[k]!==te?(s.bindFramebuffer(k,te),d[k]=te,k===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=te),k===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=te),!0):!1}function Ee(k,te){let fe=l,Ae=!1;if(k){fe=h.get(te),fe===void 0&&(fe=[],h.set(te,fe));const ce=k.textures;if(fe.length!==ce.length||fe[0]!==s.COLOR_ATTACHMENT0){for(let ne=0,Ce=ce.length;ne<Ce;ne++)fe[ne]=s.COLOR_ATTACHMENT0+ne;fe.length=ce.length,Ae=!0}}else fe[0]!==s.BACK&&(fe[0]=s.BACK,Ae=!0);Ae&&s.drawBuffers(fe)}function pe(k){return m!==k?(s.useProgram(k),m=k,!0):!1}const Ge={[Zn]:s.FUNC_ADD,[Qc]:s.FUNC_SUBTRACT,[ef]:s.FUNC_REVERSE_SUBTRACT};Ge[tf]=s.MIN,Ge[nf]=s.MAX;const z={[rf]:s.ZERO,[sf]:s.ONE,[af]:s.SRC_COLOR,[fa]:s.SRC_ALPHA,[hf]:s.SRC_ALPHA_SATURATE,[ff]:s.DST_COLOR,[lf]:s.DST_ALPHA,[of]:s.ONE_MINUS_SRC_COLOR,[ua]:s.ONE_MINUS_SRC_ALPHA,[uf]:s.ONE_MINUS_DST_COLOR,[cf]:s.ONE_MINUS_DST_ALPHA,[df]:s.CONSTANT_COLOR,[pf]:s.ONE_MINUS_CONSTANT_COLOR,[mf]:s.CONSTANT_ALPHA,[gf]:s.ONE_MINUS_CONSTANT_ALPHA};function je(k,te,fe,Ae,ce,ne,Ce,Ne,Qe,he){if(k===In){g===!0&&(re(s.BLEND),g=!1);return}if(g===!1&&(Z(s.BLEND),g=!0),k!==jc){if(k!==p||he!==M){if((v!==Zn||T!==Zn)&&(s.blendEquation(s.FUNC_ADD),v=Zn,T=Zn),he)switch(k){case Fi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lo:s.blendFunc(s.ONE,s.ONE);break;case Io:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Uo:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Fi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Io:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}A=null,b=null,x=null,y=null,S.set(0,0,0),E=0,p=k,M=he}return}ce=ce||te,ne=ne||fe,Ce=Ce||Ae,(te!==v||ce!==T)&&(s.blendEquationSeparate(Ge[te],Ge[ce]),v=te,T=ce),(fe!==A||Ae!==b||ne!==x||Ce!==y)&&(s.blendFuncSeparate(z[fe],z[Ae],z[ne],z[Ce]),A=fe,b=Ae,x=ne,y=Ce),(Ne.equals(S)===!1||Qe!==E)&&(s.blendColor(Ne.r,Ne.g,Ne.b,Qe),S.copy(Ne),E=Qe),p=k,M=!1}function Fe(k,te){k.side===$t?re(s.CULL_FACE):Z(s.CULL_FACE);let fe=k.side===Pt;te&&(fe=!fe),Le(fe),k.blending===Fi&&k.transparent===!1?je(In):je(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),n.setMask(k.colorWrite);const Ae=k.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),_e(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):re(s.SAMPLE_ALPHA_TO_COVERAGE)}function Le(k){_!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),_=k)}function we(k){k!==Kc?(Z(s.CULL_FACE),k!==w&&(k===Do?s.cullFace(s.BACK):k===Zc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):re(s.CULL_FACE),w=k}function Ke(k){k!==C&&(B&&s.lineWidth(k),C=k)}function _e(k,te,fe){k?(Z(s.POLYGON_OFFSET_FILL),(P!==te||H!==fe)&&(s.polygonOffset(te,fe),P=te,H=fe)):re(s.POLYGON_OFFSET_FILL)}function Be(k){k?Z(s.SCISSOR_TEST):re(s.SCISSOR_TEST)}function lt(k){k===void 0&&(k=s.TEXTURE0+U-1),O!==k&&(s.activeTexture(k),O=k)}function rt(k,te,fe){fe===void 0&&(O===null?fe=s.TEXTURE0+U-1:fe=O);let Ae=W[fe];Ae===void 0&&(Ae={type:void 0,texture:void 0},W[fe]=Ae),(Ae.type!==k||Ae.texture!==te)&&(O!==fe&&(s.activeTexture(fe),O=fe),s.bindTexture(k,te||$[k]),Ae.type=k,Ae.texture=te)}function D(){const k=W[O];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function R(){try{s.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function F(){try{s.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function V(){try{s.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{s.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function X(){try{s.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ge(){try{s.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{s.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Me(){try{s.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Re(){try{s.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function se(){try{s.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(k){ae.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),ae.copy(k))}function ue(k){ve.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),ve.copy(k))}function me(k,te){let fe=u.get(te);fe===void 0&&(fe=new WeakMap,u.set(te,fe));let Ae=fe.get(k);Ae===void 0&&(Ae=s.getUniformBlockIndex(te,k.name),fe.set(k,Ae))}function le(k,te){const Ae=u.get(te).get(k);f.get(te)!==Ae&&(s.uniformBlockBinding(te,Ae,k.__bindingPointIndex),f.set(te,Ae))}function ye(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},O=null,W={},d={},h=new WeakMap,l=[],m=null,g=!1,p=null,v=null,A=null,b=null,T=null,x=null,y=null,S=new et(0,0,0),E=0,M=!1,_=null,w=null,C=null,P=null,H=null,ae.set(0,0,s.canvas.width,s.canvas.height),ve.set(0,0,s.canvas.width,s.canvas.height),n.reset(),o.reset(),a.reset()}return{buffers:{color:n,depth:o,stencil:a},enable:Z,disable:re,bindFramebuffer:xe,drawBuffers:Ee,useProgram:pe,setBlending:je,setMaterial:Fe,setFlipSided:Le,setCullFace:we,setLineWidth:Ke,setPolygonOffset:_e,setScissorTest:Be,activeTexture:lt,bindTexture:rt,unbindTexture:D,compressedTexImage2D:R,compressedTexImage3D:F,texImage2D:Re,texImage3D:se,updateUBOMapping:me,uniformBlockBinding:le,texStorage2D:ie,texStorage3D:Me,texSubImage2D:V,texSubImage3D:K,compressedTexSubImage2D:X,compressedTexSubImage3D:ge,scissor:oe,viewport:ue,reset:ye}}function Jm(s,e,t,i,r,n,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ye,c=new WeakMap;let d;const h=new WeakMap;let l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,R){return l?new OffscreenCanvas(D,R):hr("canvas")}function g(D,R,F){let V=1;const K=rt(D);if((K.width>F||K.height>F)&&(V=F/Math.max(K.width,K.height)),V<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const X=Math.floor(V*K.width),ge=Math.floor(V*K.height);d===void 0&&(d=m(X,ge));const ie=R?m(X,ge):d;return ie.width=X,ie.height=ge,ie.getContext("2d").drawImage(D,0,0,X,ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+X+"x"+ge+")."),ie}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),D;return D}function p(D){return D.generateMipmaps}function v(D){s.generateMipmap(D)}function A(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(D,R,F,V,K=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let X=R;if(R===s.RED&&(F===s.FLOAT&&(X=s.R32F),F===s.HALF_FLOAT&&(X=s.R16F),F===s.UNSIGNED_BYTE&&(X=s.R8)),R===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(X=s.R8UI),F===s.UNSIGNED_SHORT&&(X=s.R16UI),F===s.UNSIGNED_INT&&(X=s.R32UI),F===s.BYTE&&(X=s.R8I),F===s.SHORT&&(X=s.R16I),F===s.INT&&(X=s.R32I)),R===s.RG&&(F===s.FLOAT&&(X=s.RG32F),F===s.HALF_FLOAT&&(X=s.RG16F),F===s.UNSIGNED_BYTE&&(X=s.RG8)),R===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(X=s.RG8UI),F===s.UNSIGNED_SHORT&&(X=s.RG16UI),F===s.UNSIGNED_INT&&(X=s.RG32UI),F===s.BYTE&&(X=s.RG8I),F===s.SHORT&&(X=s.RG16I),F===s.INT&&(X=s.RG32I)),R===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(X=s.RGB8UI),F===s.UNSIGNED_SHORT&&(X=s.RGB16UI),F===s.UNSIGNED_INT&&(X=s.RGB32UI),F===s.BYTE&&(X=s.RGB8I),F===s.SHORT&&(X=s.RGB16I),F===s.INT&&(X=s.RGB32I)),R===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),F===s.UNSIGNED_INT&&(X=s.RGBA32UI),F===s.BYTE&&(X=s.RGBA8I),F===s.SHORT&&(X=s.RGBA16I),F===s.INT&&(X=s.RGBA32I)),R===s.RGB&&(F===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),F===s.UNSIGNED_INT_10F_11F_11F_REV&&(X=s.R11F_G11F_B10F)),R===s.RGBA){const ge=K?os:Je.getTransfer(V);F===s.FLOAT&&(X=s.RGBA32F),F===s.HALF_FLOAT&&(X=s.RGBA16F),F===s.UNSIGNED_BYTE&&(X=ge===nt?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function T(D,R){let F;return D?R===null||R===li||R===cr?F=s.DEPTH24_STENCIL8:R===vn?F=s.DEPTH32F_STENCIL8:R===lr&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===li||R===cr?F=s.DEPTH_COMPONENT24:R===vn?F=s.DEPTH_COMPONENT32F:R===lr&&(F=s.DEPTH_COMPONENT16),F}function x(D,R){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==Zt&&D.minFilter!==nn?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function y(D){const R=D.target;R.removeEventListener("dispose",y),E(R),R.isVideoTexture&&c.delete(R)}function S(D){const R=D.target;R.removeEventListener("dispose",S),_(R)}function E(D){const R=i.get(D);if(R.__webglInit===void 0)return;const F=D.source,V=h.get(F);if(V){const K=V[R.__cacheKey];K.usedTimes--,K.usedTimes===0&&M(D),Object.keys(V).length===0&&h.delete(F)}i.remove(D)}function M(D){const R=i.get(D);s.deleteTexture(R.__webglTexture);const F=D.source,V=h.get(F);delete V[R.__cacheKey],o.memory.textures--}function _(D){const R=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(R.__webglFramebuffer[V]))for(let K=0;K<R.__webglFramebuffer[V].length;K++)s.deleteFramebuffer(R.__webglFramebuffer[V][K]);else s.deleteFramebuffer(R.__webglFramebuffer[V]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[V])}else{if(Array.isArray(R.__webglFramebuffer))for(let V=0;V<R.__webglFramebuffer.length;V++)s.deleteFramebuffer(R.__webglFramebuffer[V]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let V=0;V<R.__webglColorRenderbuffer.length;V++)R.__webglColorRenderbuffer[V]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[V]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const F=D.textures;for(let V=0,K=F.length;V<K;V++){const X=i.get(F[V]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(F[V])}i.remove(D)}let w=0;function C(){w=0}function P(){const D=w;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),w+=1,D}function H(D){const R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function U(D,R){const F=i.get(D);if(D.isVideoTexture&&Be(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&F.__version!==D.version){const V=D.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(F,D,R);return}}else D.isExternalTexture&&(F.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+R)}function B(D,R){const F=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&F.__version!==D.version){$(F,D,R);return}t.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+R)}function I(D,R){const F=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&F.__version!==D.version){$(F,D,R);return}t.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+R)}function N(D,R){const F=i.get(D);if(D.version>0&&F.__version!==D.version){Z(F,D,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+R)}const O={[Sa]:s.REPEAT,[ei]:s.CLAMP_TO_EDGE,[ya]:s.MIRRORED_REPEAT},W={[Zt]:s.NEAREST,[bf]:s.NEAREST_MIPMAP_NEAREST,[Ar]:s.NEAREST_MIPMAP_LINEAR,[nn]:s.LINEAR,[Es]:s.LINEAR_MIPMAP_NEAREST,[ti]:s.LINEAR_MIPMAP_LINEAR},G={[Df]:s.NEVER,[Of]:s.ALWAYS,[Lf]:s.LESS,[sc]:s.LEQUAL,[If]:s.EQUAL,[Nf]:s.GEQUAL,[Uf]:s.GREATER,[Ff]:s.NOTEQUAL};function j(D,R){if(R.type===vn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===nn||R.magFilter===Es||R.magFilter===Ar||R.magFilter===ti||R.minFilter===nn||R.minFilter===Es||R.minFilter===Ar||R.minFilter===ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,O[R.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,O[R.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,O[R.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,W[R.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,W[R.minFilter]),R.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,G[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Zt||R.minFilter!==Ar&&R.minFilter!==ti||R.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function ae(D,R){let F=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",y));const V=R.source;let K=h.get(V);K===void 0&&(K={},h.set(V,K));const X=H(R);if(X!==D.__cacheKey){K[X]===void 0&&(K[X]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,F=!0),K[X].usedTimes++;const ge=K[D.__cacheKey];ge!==void 0&&(K[D.__cacheKey].usedTimes--,ge.usedTimes===0&&M(R)),D.__cacheKey=X,D.__webglTexture=K[X].texture}return F}function ve(D,R,F){return Math.floor(Math.floor(D/F)/R)}function be(D,R,F,V){const X=D.updateRanges;if(X.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,F,V,R.data);else{X.sort((se,oe)=>se.start-oe.start);let ge=0;for(let se=1;se<X.length;se++){const oe=X[ge],ue=X[se],me=oe.start+oe.count,le=ve(ue.start,R.width,4),ye=ve(oe.start,R.width,4);ue.start<=me+1&&le===ye&&ve(ue.start+ue.count-1,R.width,4)===le?oe.count=Math.max(oe.count,ue.start+ue.count-oe.start):(++ge,X[ge]=ue)}X.length=ge+1;const ie=s.getParameter(s.UNPACK_ROW_LENGTH),Me=s.getParameter(s.UNPACK_SKIP_PIXELS),Re=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let se=0,oe=X.length;se<oe;se++){const ue=X[se],me=Math.floor(ue.start/4),le=Math.ceil(ue.count/4),ye=me%R.width,k=Math.floor(me/R.width),te=le,fe=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ye),s.pixelStorei(s.UNPACK_SKIP_ROWS,k),t.texSubImage2D(s.TEXTURE_2D,0,ye,k,te,fe,F,V,R.data)}D.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ie),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Me),s.pixelStorei(s.UNPACK_SKIP_ROWS,Re)}}function $(D,R,F){let V=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(V=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(V=s.TEXTURE_3D);const K=ae(D,R),X=R.source;t.bindTexture(V,D.__webglTexture,s.TEXTURE0+F);const ge=i.get(X);if(X.version!==ge.__version||K===!0){t.activeTexture(s.TEXTURE0+F);const ie=Je.getPrimaries(Je.workingColorSpace),Me=R.colorSpace===Cn?null:Je.getPrimaries(R.colorSpace),Re=R.colorSpace===Cn||ie===Me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let se=g(R.image,!1,r.maxTextureSize);se=lt(R,se);const oe=n.convert(R.format,R.colorSpace),ue=n.convert(R.type);let me=b(R.internalFormat,oe,ue,R.colorSpace,R.isVideoTexture);j(V,R);let le;const ye=R.mipmaps,k=R.isVideoTexture!==!0,te=ge.__version===void 0||K===!0,fe=X.dataReady,Ae=x(R,se);if(R.isDepthTexture)me=T(R.format===ur,R.type),te&&(k?t.texStorage2D(s.TEXTURE_2D,1,me,se.width,se.height):t.texImage2D(s.TEXTURE_2D,0,me,se.width,se.height,0,oe,ue,null));else if(R.isDataTexture)if(ye.length>0){k&&te&&t.texStorage2D(s.TEXTURE_2D,Ae,me,ye[0].width,ye[0].height);for(let ce=0,ne=ye.length;ce<ne;ce++)le=ye[ce],k?fe&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,le.width,le.height,oe,ue,le.data):t.texImage2D(s.TEXTURE_2D,ce,me,le.width,le.height,0,oe,ue,le.data);R.generateMipmaps=!1}else k?(te&&t.texStorage2D(s.TEXTURE_2D,Ae,me,se.width,se.height),fe&&be(R,se,oe,ue)):t.texImage2D(s.TEXTURE_2D,0,me,se.width,se.height,0,oe,ue,se.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){k&&te&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ae,me,ye[0].width,ye[0].height,se.depth);for(let ce=0,ne=ye.length;ce<ne;ce++)if(le=ye[ce],R.format!==Kt)if(oe!==null)if(k){if(fe)if(R.layerUpdates.size>0){const Ce=nl(le.width,le.height,R.format,R.type);for(const Ne of R.layerUpdates){const Qe=le.data.subarray(Ne*Ce/le.data.BYTES_PER_ELEMENT,(Ne+1)*Ce/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,Ne,le.width,le.height,1,oe,Qe)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,le.width,le.height,se.depth,oe,le.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ce,me,le.width,le.height,se.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?fe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,le.width,le.height,se.depth,oe,ue,le.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ce,me,le.width,le.height,se.depth,0,oe,ue,le.data)}else{k&&te&&t.texStorage2D(s.TEXTURE_2D,Ae,me,ye[0].width,ye[0].height);for(let ce=0,ne=ye.length;ce<ne;ce++)le=ye[ce],R.format!==Kt?oe!==null?k?fe&&t.compressedTexSubImage2D(s.TEXTURE_2D,ce,0,0,le.width,le.height,oe,le.data):t.compressedTexImage2D(s.TEXTURE_2D,ce,me,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?fe&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,le.width,le.height,oe,ue,le.data):t.texImage2D(s.TEXTURE_2D,ce,me,le.width,le.height,0,oe,ue,le.data)}else if(R.isDataArrayTexture)if(k){if(te&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ae,me,se.width,se.height,se.depth),fe)if(R.layerUpdates.size>0){const ce=nl(se.width,se.height,R.format,R.type);for(const ne of R.layerUpdates){const Ce=se.data.subarray(ne*ce/se.data.BYTES_PER_ELEMENT,(ne+1)*ce/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ne,se.width,se.height,1,oe,ue,Ce)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,oe,ue,se.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,me,se.width,se.height,se.depth,0,oe,ue,se.data);else if(R.isData3DTexture)k?(te&&t.texStorage3D(s.TEXTURE_3D,Ae,me,se.width,se.height,se.depth),fe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,oe,ue,se.data)):t.texImage3D(s.TEXTURE_3D,0,me,se.width,se.height,se.depth,0,oe,ue,se.data);else if(R.isFramebufferTexture){if(te)if(k)t.texStorage2D(s.TEXTURE_2D,Ae,me,se.width,se.height);else{let ce=se.width,ne=se.height;for(let Ce=0;Ce<Ae;Ce++)t.texImage2D(s.TEXTURE_2D,Ce,me,ce,ne,0,oe,ue,null),ce>>=1,ne>>=1}}else if(ye.length>0){if(k&&te){const ce=rt(ye[0]);t.texStorage2D(s.TEXTURE_2D,Ae,me,ce.width,ce.height)}for(let ce=0,ne=ye.length;ce<ne;ce++)le=ye[ce],k?fe&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,oe,ue,le):t.texImage2D(s.TEXTURE_2D,ce,me,oe,ue,le);R.generateMipmaps=!1}else if(k){if(te){const ce=rt(se);t.texStorage2D(s.TEXTURE_2D,Ae,me,ce.width,ce.height)}fe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,oe,ue,se)}else t.texImage2D(s.TEXTURE_2D,0,me,oe,ue,se);p(R)&&v(V),ge.__version=X.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function Z(D,R,F){if(R.image.length!==6)return;const V=ae(D,R),K=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+F);const X=i.get(K);if(K.version!==X.__version||V===!0){t.activeTexture(s.TEXTURE0+F);const ge=Je.getPrimaries(Je.workingColorSpace),ie=R.colorSpace===Cn?null:Je.getPrimaries(R.colorSpace),Me=R.colorSpace===Cn||ge===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const Re=R.isCompressedTexture||R.image[0].isCompressedTexture,se=R.image[0]&&R.image[0].isDataTexture,oe=[];for(let ne=0;ne<6;ne++)!Re&&!se?oe[ne]=g(R.image[ne],!0,r.maxCubemapSize):oe[ne]=se?R.image[ne].image:R.image[ne],oe[ne]=lt(R,oe[ne]);const ue=oe[0],me=n.convert(R.format,R.colorSpace),le=n.convert(R.type),ye=b(R.internalFormat,me,le,R.colorSpace),k=R.isVideoTexture!==!0,te=X.__version===void 0||V===!0,fe=K.dataReady;let Ae=x(R,ue);j(s.TEXTURE_CUBE_MAP,R);let ce;if(Re){k&&te&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ae,ye,ue.width,ue.height);for(let ne=0;ne<6;ne++){ce=oe[ne].mipmaps;for(let Ce=0;Ce<ce.length;Ce++){const Ne=ce[Ce];R.format!==Kt?me!==null?k?fe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce,0,0,Ne.width,Ne.height,me,Ne.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce,ye,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce,0,0,Ne.width,Ne.height,me,le,Ne.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce,ye,Ne.width,Ne.height,0,me,le,Ne.data)}}}else{if(ce=R.mipmaps,k&&te){ce.length>0&&Ae++;const ne=rt(oe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ae,ye,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(se){k?fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,oe[ne].width,oe[ne].height,me,le,oe[ne].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ye,oe[ne].width,oe[ne].height,0,me,le,oe[ne].data);for(let Ce=0;Ce<ce.length;Ce++){const Qe=ce[Ce].image[ne].image;k?fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce+1,0,0,Qe.width,Qe.height,me,le,Qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce+1,ye,Qe.width,Qe.height,0,me,le,Qe.data)}}else{k?fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,me,le,oe[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ye,me,le,oe[ne]);for(let Ce=0;Ce<ce.length;Ce++){const Ne=ce[Ce];k?fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce+1,0,0,me,le,Ne.image[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce+1,ye,me,le,Ne.image[ne])}}}p(R)&&v(s.TEXTURE_CUBE_MAP),X.__version=K.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function re(D,R,F,V,K,X){const ge=n.convert(F.format,F.colorSpace),ie=n.convert(F.type),Me=b(F.internalFormat,ge,ie,F.colorSpace),Re=i.get(R),se=i.get(F);if(se.__renderTarget=R,!Re.__hasExternalTextures){const oe=Math.max(1,R.width>>X),ue=Math.max(1,R.height>>X);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?t.texImage3D(K,X,Me,oe,ue,R.depth,0,ge,ie,null):t.texImage2D(K,X,Me,oe,ue,0,ge,ie,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),_e(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,V,K,se.__webglTexture,0,Ke(R)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,V,K,se.__webglTexture,X),t.bindFramebuffer(s.FRAMEBUFFER,null)}function xe(D,R,F){if(s.bindRenderbuffer(s.RENDERBUFFER,D),R.depthBuffer){const V=R.depthTexture,K=V&&V.isDepthTexture?V.type:null,X=T(R.stencilBuffer,K),ge=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=Ke(R);_e(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie,X,R.width,R.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,X,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,X,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,D)}else{const V=R.textures;for(let K=0;K<V.length;K++){const X=V[K],ge=n.convert(X.format,X.colorSpace),ie=n.convert(X.type),Me=b(X.internalFormat,ge,ie,X.colorSpace),Re=Ke(R);F&&_e(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Re,Me,R.width,R.height):_e(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Re,Me,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Me,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ee(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const V=i.get(R.depthTexture);V.__renderTarget=R,(!V.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),U(R.depthTexture,0);const K=V.__webglTexture,X=Ke(R);if(R.depthTexture.format===fr)_e(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0);else if(R.depthTexture.format===ur)_e(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function pe(D){const R=i.get(D),F=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){const V=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),V){const K=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,V.removeEventListener("dispose",K)};V.addEventListener("dispose",K),R.__depthDisposeCallback=K}R.__boundDepthTexture=V}if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");const V=D.texture.mipmaps;V&&V.length>0?Ee(R.__webglFramebuffer[0],D):Ee(R.__webglFramebuffer,D)}else if(F){R.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[V]),R.__webglDepthbuffer[V]===void 0)R.__webglDepthbuffer[V]=s.createRenderbuffer(),xe(R.__webglDepthbuffer[V],D,!1);else{const K=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=R.__webglDepthbuffer[V];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,X)}}else{const V=D.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),xe(R.__webglDepthbuffer,D,!1);else{const K=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,X)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ge(D,R,F){const V=i.get(D);R!==void 0&&re(V.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&pe(D)}function z(D){const R=D.texture,F=i.get(D),V=i.get(R);D.addEventListener("dispose",S);const K=D.textures,X=D.isWebGLCubeRenderTarget===!0,ge=K.length>1;if(ge||(V.__webglTexture===void 0&&(V.__webglTexture=s.createTexture()),V.__version=R.version,o.memory.textures++),X){F.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(R.mipmaps&&R.mipmaps.length>0){F.__webglFramebuffer[ie]=[];for(let Me=0;Me<R.mipmaps.length;Me++)F.__webglFramebuffer[ie][Me]=s.createFramebuffer()}else F.__webglFramebuffer[ie]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){F.__webglFramebuffer=[];for(let ie=0;ie<R.mipmaps.length;ie++)F.__webglFramebuffer[ie]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(ge)for(let ie=0,Me=K.length;ie<Me;ie++){const Re=i.get(K[ie]);Re.__webglTexture===void 0&&(Re.__webglTexture=s.createTexture(),o.memory.textures++)}if(D.samples>0&&_e(D)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ie=0;ie<K.length;ie++){const Me=K[ie];F.__webglColorRenderbuffer[ie]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[ie]);const Re=n.convert(Me.format,Me.colorSpace),se=n.convert(Me.type),oe=b(Me.internalFormat,Re,se,Me.colorSpace,D.isXRRenderTarget===!0),ue=Ke(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,oe,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,F.__webglColorRenderbuffer[ie])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),xe(F.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture),j(s.TEXTURE_CUBE_MAP,R);for(let ie=0;ie<6;ie++)if(R.mipmaps&&R.mipmaps.length>0)for(let Me=0;Me<R.mipmaps.length;Me++)re(F.__webglFramebuffer[ie][Me],D,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Me);else re(F.__webglFramebuffer[ie],D,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);p(R)&&v(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ge){for(let ie=0,Me=K.length;ie<Me;ie++){const Re=K[ie],se=i.get(Re);let oe=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(oe=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(oe,se.__webglTexture),j(oe,Re),re(F.__webglFramebuffer,D,Re,s.COLOR_ATTACHMENT0+ie,oe,0),p(Re)&&v(oe)}t.unbindTexture()}else{let ie=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ie=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ie,V.__webglTexture),j(ie,R),R.mipmaps&&R.mipmaps.length>0)for(let Me=0;Me<R.mipmaps.length;Me++)re(F.__webglFramebuffer[Me],D,R,s.COLOR_ATTACHMENT0,ie,Me);else re(F.__webglFramebuffer,D,R,s.COLOR_ATTACHMENT0,ie,0);p(R)&&v(ie),t.unbindTexture()}D.depthBuffer&&pe(D)}function je(D){const R=D.textures;for(let F=0,V=R.length;F<V;F++){const K=R[F];if(p(K)){const X=A(D),ge=i.get(K).__webglTexture;t.bindTexture(X,ge),v(X),t.unbindTexture()}}}const Fe=[],Le=[];function we(D){if(D.samples>0){if(_e(D)===!1){const R=D.textures,F=D.width,V=D.height;let K=s.COLOR_BUFFER_BIT;const X=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=i.get(D),ie=R.length>1;if(ie)for(let Re=0;Re<R.length;Re++)t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer);const Me=D.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Re=0;Re<R.length;Re++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),ie){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ge.__webglColorRenderbuffer[Re]);const se=i.get(R[Re]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,se,0)}s.blitFramebuffer(0,0,F,V,0,0,F,V,K,s.NEAREST),f===!0&&(Fe.length=0,Le.length=0,Fe.push(s.COLOR_ATTACHMENT0+Re),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Fe.push(X),Le.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Le)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ie)for(let Re=0;Re<R.length;Re++){t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,ge.__webglColorRenderbuffer[Re]);const se=i.get(R[Re]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,se,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&f){const R=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function Ke(D){return Math.min(r.maxSamples,D.samples)}function _e(D){const R=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Be(D){const R=o.render.frame;c.get(D)!==R&&(c.set(D,R),D.update())}function lt(D,R){const F=D.colorSpace,V=D.format,K=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||F!==Vi&&F!==Cn&&(Je.getTransfer(F)===nt?(V!==Kt||K!==_n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),R}function rt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(u.width=D.naturalWidth||D.width,u.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(u.width=D.displayWidth,u.height=D.displayHeight):(u.width=D.width,u.height=D.height),u}this.allocateTextureUnit=P,this.resetTextureUnits=C,this.setTexture2D=U,this.setTexture2DArray=B,this.setTexture3D=I,this.setTextureCube=N,this.rebindTextures=Ge,this.setupRenderTarget=z,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=re,this.useMultisampledRTT=_e}function jm(s,e){function t(i,r=Cn){let n;const o=Je.getTransfer(r);if(i===_n)return s.UNSIGNED_BYTE;if(i===uo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===ho)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Ql)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===ec)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jl)return s.BYTE;if(i===jl)return s.SHORT;if(i===lr)return s.UNSIGNED_SHORT;if(i===fo)return s.INT;if(i===li)return s.UNSIGNED_INT;if(i===vn)return s.FLOAT;if(i===xr)return s.HALF_FLOAT;if(i===tc)return s.ALPHA;if(i===nc)return s.RGB;if(i===Kt)return s.RGBA;if(i===fr)return s.DEPTH_COMPONENT;if(i===ur)return s.DEPTH_STENCIL;if(i===ic)return s.RED;if(i===po)return s.RED_INTEGER;if(i===rc)return s.RG;if(i===mo)return s.RG_INTEGER;if(i===go)return s.RGBA_INTEGER;if(i===Qr||i===es||i===ts||i===ns)if(o===nt)if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===Qr)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===es)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ts)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ns)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=e.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===Qr)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===es)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ts)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ns)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ea||i===Ta||i===Aa||i===ba)if(n=e.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===Ea)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ta)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Aa)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ba)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wa||i===Ra||i===Ca)if(n=e.get("WEBGL_compressed_texture_etc"),n!==null){if(i===wa||i===Ra)return o===nt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===Ca)return o===nt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Pa||i===Da||i===La||i===Ia||i===Ua||i===Fa||i===Na||i===Oa||i===Ba||i===za||i===Ha||i===ka||i===Va||i===Ga)if(n=e.get("WEBGL_compressed_texture_astc"),n!==null){if(i===Pa)return o===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Da)return o===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===La)return o===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ia)return o===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ua)return o===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fa)return o===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Na)return o===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oa)return o===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ba)return o===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===za)return o===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ha)return o===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ka)return o===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Va)return o===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ga)return o===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wa||i===Xa||i===Ya)if(n=e.get("EXT_texture_compression_bptc"),n!==null){if(i===Wa)return o===nt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xa)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ya)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qa||i===$a||i===Ka||i===Za)if(n=e.get("EXT_texture_compression_rgtc"),n!==null){if(i===qa)return n.COMPRESSED_RED_RGTC1_EXT;if(i===$a)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ka)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Za)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cr?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}const Qm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e0=`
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

}`;class t0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Mc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new On({vertexShader:Qm,fragmentShader:e0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new qi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class n0 extends Xi{constructor(e,t){super();const i=this;let r=null,n=1,o=null,a="local-floor",f=1,u=null,c=null,d=null,h=null,l=null,m=null;const g=typeof XRWebGLBinding<"u",p=new t0,v={},A=t.getContextAttributes();let b=null,T=null;const x=[],y=[],S=new Ye;let E=null;const M=new qt;M.viewport=new ht;const _=new qt;_.viewport=new ht;const w=[M,_],C=new Eu;let P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Z=x[$];return Z===void 0&&(Z=new Ys,x[$]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function($){let Z=x[$];return Z===void 0&&(Z=new Ys,x[$]=Z),Z.getGripSpace()},this.getHand=function($){let Z=x[$];return Z===void 0&&(Z=new Ys,x[$]=Z),Z.getHandSpace()};function U($){const Z=y.indexOf($.inputSource);if(Z===-1)return;const re=x[Z];re!==void 0&&(re.update($.inputSource,$.frame,u||o),re.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",I);for(let $=0;$<x.length;$++){const Z=y[$];Z!==null&&(y[$]=null,x[$].disconnect(Z))}P=null,H=null,p.reset();for(const $ in v)delete v[$];e.setRenderTarget(b),l=null,h=null,d=null,r=null,T=null,be.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){n=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function($){u=$},this.getBaseLayer=function(){return h!==null?h:l},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",B),r.addEventListener("inputsourceschange",I),A.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(S),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,xe=null,Ee=null;A.depth&&(Ee=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=A.stencil?ur:fr,xe=A.stencil?cr:li);const pe={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:n};d=this.getBinding(),h=d.createProjectionLayer(pe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),T=new ci(h.textureWidth,h.textureHeight,{format:Kt,type:_n,depthTexture:new _c(h.textureWidth,h.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const re={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:n};l=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:l}),e.setPixelRatio(1),e.setSize(l.framebufferWidth,l.framebufferHeight,!1),T=new ci(l.framebufferWidth,l.framebufferHeight,{format:Kt,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(f),u=null,o=await r.requestReferenceSpace(a),be.setContext(r),be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function I($){for(let Z=0;Z<$.removed.length;Z++){const re=$.removed[Z],xe=y.indexOf(re);xe>=0&&(y[xe]=null,x[xe].disconnect(re))}for(let Z=0;Z<$.added.length;Z++){const re=$.added[Z];let xe=y.indexOf(re);if(xe===-1){for(let pe=0;pe<x.length;pe++)if(pe>=y.length){y.push(re),xe=pe;break}else if(y[pe]===null){y[pe]=re,xe=pe;break}if(xe===-1)break}const Ee=x[xe];Ee&&Ee.connect(re)}}const N=new J,O=new J;function W($,Z,re){N.setFromMatrixPosition(Z.matrixWorld),O.setFromMatrixPosition(re.matrixWorld);const xe=N.distanceTo(O),Ee=Z.projectionMatrix.elements,pe=re.projectionMatrix.elements,Ge=Ee[14]/(Ee[10]-1),z=Ee[14]/(Ee[10]+1),je=(Ee[9]+1)/Ee[5],Fe=(Ee[9]-1)/Ee[5],Le=(Ee[8]-1)/Ee[0],we=(pe[8]+1)/pe[0],Ke=Ge*Le,_e=Ge*we,Be=xe/(-Le+we),lt=Be*-Le;if(Z.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(lt),$.translateZ(Be),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ee[10]===-1)$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const rt=Ge+Be,D=z+Be,R=Ke-lt,F=_e+(xe-lt),V=je*z/D*rt,K=Fe*z/D*rt;$.projectionMatrix.makePerspective(R,F,V,K,rt,D),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function G($,Z){Z===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Z.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let Z=$.near,re=$.far;p.texture!==null&&(p.depthNear>0&&(Z=p.depthNear),p.depthFar>0&&(re=p.depthFar)),C.near=_.near=M.near=Z,C.far=_.far=M.far=re,(P!==C.near||H!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,H=C.far),C.layers.mask=$.layers.mask|6,M.layers.mask=C.layers.mask&3,_.layers.mask=C.layers.mask&5;const xe=$.parent,Ee=C.cameras;G(C,xe);for(let pe=0;pe<Ee.length;pe++)G(Ee[pe],xe);Ee.length===2?W(C,M,_):C.projectionMatrix.copy(M.projectionMatrix),j($,C,xe)};function j($,Z,re){re===null?$.matrix.copy(Z.matrixWorld):($.matrix.copy(re.matrixWorld),$.matrix.invert(),$.matrix.multiply(Z.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ja*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&l===null))return f},this.setFoveation=function($){f=$,h!==null&&(h.fixedFoveation=$),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function($){return v[$]};let ae=null;function ve($,Z){if(c=Z.getViewerPose(u||o),m=Z,c!==null){const re=c.views;l!==null&&(e.setRenderTargetFramebuffer(T,l.framebuffer),e.setRenderTarget(T));let xe=!1;re.length!==C.cameras.length&&(C.cameras.length=0,xe=!0);for(let z=0;z<re.length;z++){const je=re[z];let Fe=null;if(l!==null)Fe=l.getViewport(je);else{const we=d.getViewSubImage(h,je);Fe=we.viewport,z===0&&(e.setRenderTargetTextures(T,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(T))}let Le=w[z];Le===void 0&&(Le=new qt,Le.layers.enable(z),Le.viewport=new ht,w[z]=Le),Le.matrix.fromArray(je.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(je.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),z===0&&(C.matrix.copy(Le.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),xe===!0&&C.cameras.push(Le)}const Ee=r.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){d=i.getBinding();const z=d.getDepthInformation(re[0]);z&&z.isValid&&z.texture&&p.init(z,r.renderState)}if(Ee&&Ee.includes("camera-access")&&g){e.state.unbindTexture(),d=i.getBinding();for(let z=0;z<re.length;z++){const je=re[z].camera;if(je){let Fe=v[je];Fe||(Fe=new Mc,v[je]=Fe);const Le=d.getCameraImage(je);Fe.sourceTexture=Le}}}}for(let re=0;re<x.length;re++){const xe=y[re],Ee=x[re];xe!==null&&Ee!==void 0&&Ee.update(xe,Z,u||o)}ae&&ae($,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),m=null}const be=new yc;be.setAnimationLoop(ve),this.setAnimationLoop=function($){ae=$},this.dispose=function(){}}}const Xn=new Mn,i0=new pt;function r0(s,e){function t(p,v){p.matrixAutoUpdate===!0&&p.updateMatrix(),v.value.copy(p.matrix)}function i(p,v){v.color.getRGB(p.fogColor.value,hc(s)),v.isFog?(p.fogNear.value=v.near,p.fogFar.value=v.far):v.isFogExp2&&(p.fogDensity.value=v.density)}function r(p,v,A,b,T){v.isMeshBasicMaterial||v.isMeshLambertMaterial?n(p,v):v.isMeshToonMaterial?(n(p,v),d(p,v)):v.isMeshPhongMaterial?(n(p,v),c(p,v)):v.isMeshStandardMaterial?(n(p,v),h(p,v),v.isMeshPhysicalMaterial&&l(p,v,T)):v.isMeshMatcapMaterial?(n(p,v),m(p,v)):v.isMeshDepthMaterial?n(p,v):v.isMeshDistanceMaterial?(n(p,v),g(p,v)):v.isMeshNormalMaterial?n(p,v):v.isLineBasicMaterial?(o(p,v),v.isLineDashedMaterial&&a(p,v)):v.isPointsMaterial?f(p,v,A,b):v.isSpriteMaterial?u(p,v):v.isShadowMaterial?(p.color.value.copy(v.color),p.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function n(p,v){p.opacity.value=v.opacity,v.color&&p.diffuse.value.copy(v.color),v.emissive&&p.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(p.map.value=v.map,t(v.map,p.mapTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,t(v.alphaMap,p.alphaMapTransform)),v.bumpMap&&(p.bumpMap.value=v.bumpMap,t(v.bumpMap,p.bumpMapTransform),p.bumpScale.value=v.bumpScale,v.side===Pt&&(p.bumpScale.value*=-1)),v.normalMap&&(p.normalMap.value=v.normalMap,t(v.normalMap,p.normalMapTransform),p.normalScale.value.copy(v.normalScale),v.side===Pt&&p.normalScale.value.negate()),v.displacementMap&&(p.displacementMap.value=v.displacementMap,t(v.displacementMap,p.displacementMapTransform),p.displacementScale.value=v.displacementScale,p.displacementBias.value=v.displacementBias),v.emissiveMap&&(p.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,p.emissiveMapTransform)),v.specularMap&&(p.specularMap.value=v.specularMap,t(v.specularMap,p.specularMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest);const A=e.get(v),b=A.envMap,T=A.envMapRotation;b&&(p.envMap.value=b,Xn.copy(T),Xn.x*=-1,Xn.y*=-1,Xn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Xn.y*=-1,Xn.z*=-1),p.envMapRotation.value.setFromMatrix4(i0.makeRotationFromEuler(Xn)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=v.reflectivity,p.ior.value=v.ior,p.refractionRatio.value=v.refractionRatio),v.lightMap&&(p.lightMap.value=v.lightMap,p.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,p.lightMapTransform)),v.aoMap&&(p.aoMap.value=v.aoMap,p.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,p.aoMapTransform))}function o(p,v){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,v.map&&(p.map.value=v.map,t(v.map,p.mapTransform))}function a(p,v){p.dashSize.value=v.dashSize,p.totalSize.value=v.dashSize+v.gapSize,p.scale.value=v.scale}function f(p,v,A,b){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,p.size.value=v.size*A,p.scale.value=b*.5,v.map&&(p.map.value=v.map,t(v.map,p.uvTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,t(v.alphaMap,p.alphaMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest)}function u(p,v){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,p.rotation.value=v.rotation,v.map&&(p.map.value=v.map,t(v.map,p.mapTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,t(v.alphaMap,p.alphaMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest)}function c(p,v){p.specular.value.copy(v.specular),p.shininess.value=Math.max(v.shininess,1e-4)}function d(p,v){v.gradientMap&&(p.gradientMap.value=v.gradientMap)}function h(p,v){p.metalness.value=v.metalness,v.metalnessMap&&(p.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,p.metalnessMapTransform)),p.roughness.value=v.roughness,v.roughnessMap&&(p.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,p.roughnessMapTransform)),v.envMap&&(p.envMapIntensity.value=v.envMapIntensity)}function l(p,v,A){p.ior.value=v.ior,v.sheen>0&&(p.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),p.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(p.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,p.sheenColorMapTransform)),v.sheenRoughnessMap&&(p.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,p.sheenRoughnessMapTransform))),v.clearcoat>0&&(p.clearcoat.value=v.clearcoat,p.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(p.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,p.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(p.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Pt&&p.clearcoatNormalScale.value.negate())),v.dispersion>0&&(p.dispersion.value=v.dispersion),v.iridescence>0&&(p.iridescence.value=v.iridescence,p.iridescenceIOR.value=v.iridescenceIOR,p.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(p.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,p.iridescenceMapTransform)),v.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),v.transmission>0&&(p.transmission.value=v.transmission,p.transmissionSamplerMap.value=A.texture,p.transmissionSamplerSize.value.set(A.width,A.height),v.transmissionMap&&(p.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,p.transmissionMapTransform)),p.thickness.value=v.thickness,v.thicknessMap&&(p.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=v.attenuationDistance,p.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(p.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(p.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=v.specularIntensity,p.specularColor.value.copy(v.specularColor),v.specularColorMap&&(p.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,p.specularColorMapTransform)),v.specularIntensityMap&&(p.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,v){v.matcap&&(p.matcap.value=v.matcap)}function g(p,v){const A=e.get(v).light;p.referencePosition.value.setFromMatrixPosition(A.matrixWorld),p.nearDistance.value=A.shadow.camera.near,p.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function s0(s,e,t,i){let r={},n={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function f(A,b){const T=b.program;i.uniformBlockBinding(A,T)}function u(A,b){let T=r[A.id];T===void 0&&(m(A),T=c(A),r[A.id]=T,A.addEventListener("dispose",p));const x=b.program;i.updateUBOMapping(A,x);const y=e.render.frame;n[A.id]!==y&&(h(A),n[A.id]=y)}function c(A){const b=d();A.__bindingPointIndex=b;const T=s.createBuffer(),x=A.__size,y=A.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,x,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,T),T}function d(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(A){const b=r[A.id],T=A.uniforms,x=A.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let y=0,S=T.length;y<S;y++){const E=Array.isArray(T[y])?T[y]:[T[y]];for(let M=0,_=E.length;M<_;M++){const w=E[M];if(l(w,y,M,x)===!0){const C=w.__offset,P=Array.isArray(w.value)?w.value:[w.value];let H=0;for(let U=0;U<P.length;U++){const B=P[U],I=g(B);typeof B=="number"||typeof B=="boolean"?(w.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,C+H,w.__data)):B.isMatrix3?(w.__data[0]=B.elements[0],w.__data[1]=B.elements[1],w.__data[2]=B.elements[2],w.__data[3]=0,w.__data[4]=B.elements[3],w.__data[5]=B.elements[4],w.__data[6]=B.elements[5],w.__data[7]=0,w.__data[8]=B.elements[6],w.__data[9]=B.elements[7],w.__data[10]=B.elements[8],w.__data[11]=0):(B.toArray(w.__data,H),H+=I.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,C,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function l(A,b,T,x){const y=A.value,S=b+"_"+T;if(x[S]===void 0)return typeof y=="number"||typeof y=="boolean"?x[S]=y:x[S]=y.clone(),!0;{const E=x[S];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return x[S]=y,!0}else if(E.equals(y)===!1)return E.copy(y),!0}return!1}function m(A){const b=A.uniforms;let T=0;const x=16;for(let S=0,E=b.length;S<E;S++){const M=Array.isArray(b[S])?b[S]:[b[S]];for(let _=0,w=M.length;_<w;_++){const C=M[_],P=Array.isArray(C.value)?C.value:[C.value];for(let H=0,U=P.length;H<U;H++){const B=P[H],I=g(B),N=T%x,O=N%I.boundary,W=N+O;T+=O,W!==0&&x-W<I.storage&&(T+=x-W),C.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=T,T+=I.storage}}}const y=T%x;return y>0&&(T+=x-y),A.__size=T,A.__cache={},this}function g(A){const b={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(b.boundary=4,b.storage=4):A.isVector2?(b.boundary=8,b.storage=8):A.isVector3||A.isColor?(b.boundary=16,b.storage=12):A.isVector4?(b.boundary=16,b.storage=16):A.isMatrix3?(b.boundary=48,b.storage=48):A.isMatrix4?(b.boundary=64,b.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),b}function p(A){const b=A.target;b.removeEventListener("dispose",p);const T=o.indexOf(b.__bindingPointIndex);o.splice(T,1),s.deleteBuffer(r[b.id]),delete r[b.id],delete n[b.id]}function v(){for(const A in r)s.deleteBuffer(r[A]);o=[],r={},n={}}return{bind:f,update:u,dispose:v}}class a0{constructor(e={}){const{canvas:t=zf(),context:i=null,depth:r=!0,stencil:n=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let l;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=i.getContextAttributes().alpha}else l=o;const m=new Uint32Array(4),g=new Int32Array(4);let p=null,v=null;const A=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let x=!1;this._outputColorSpace=Ct;let y=0,S=0,E=null,M=-1,_=null;const w=new ht,C=new ht;let P=null;const H=new et(0);let U=0,B=t.width,I=t.height,N=1,O=null,W=null;const G=new ht(0,0,B,I),j=new ht(0,0,B,I);let ae=!1;const ve=new vc;let be=!1,$=!1;const Z=new pt,re=new J,xe=new ht,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pe=!1;function Ge(){return E===null?N:1}let z=i;function je(L,Y){return t.getContext(L,Y)}try{const L={alpha:!0,depth:r,stencil:n,antialias:a,premultipliedAlpha:f,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${co}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",ce,!1),z===null){const Y="webgl2";if(z=je(Y,L),z===null)throw je(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Fe,Le,we,Ke,_e,Be,lt,rt,D,R,F,V,K,X,ge,ie,Me,Re,se,oe,ue,me,le,ye;function k(){Fe=new gp(z),Fe.init(),me=new jm(z,Fe),Le=new cp(z,Fe,e,me),we=new Zm(z,Fe),Le.reversedDepthBuffer&&h&&we.buffers.depth.setReversed(!0),Ke=new _p(z),_e=new Om,Be=new Jm(z,Fe,we,_e,Le,me,Ke),lt=new up(T),rt=new mp(T),D=new Au(z),le=new op(z,D),R=new vp(z,D,Ke,le),F=new Sp(z,R,D,Ke),se=new Mp(z,Le,Be),ie=new fp(_e),V=new Nm(T,lt,rt,Fe,Le,le,ie),K=new r0(T,_e),X=new zm,ge=new Xm(Fe),Re=new ap(T,lt,rt,we,F,l,f),Me=new $m(T,F,Le),ye=new s0(z,Ke,Le,we),oe=new lp(z,Fe,Ke),ue=new xp(z,Fe,Ke),Ke.programs=V.programs,T.capabilities=Le,T.extensions=Fe,T.properties=_e,T.renderLists=X,T.shadowMap=Me,T.state=we,T.info=Ke}k();const te=new n0(T,z);this.xr=te,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const L=Fe.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=Fe.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(L){L!==void 0&&(N=L,this.setSize(B,I,!1))},this.getSize=function(L){return L.set(B,I)},this.setSize=function(L,Y,Q=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=L,I=Y,t.width=Math.floor(L*N),t.height=Math.floor(Y*N),Q===!0&&(t.style.width=L+"px",t.style.height=Y+"px"),this.setViewport(0,0,L,Y)},this.getDrawingBufferSize=function(L){return L.set(B*N,I*N).floor()},this.setDrawingBufferSize=function(L,Y,Q){B=L,I=Y,N=Q,t.width=Math.floor(L*Q),t.height=Math.floor(Y*Q),this.setViewport(0,0,L,Y)},this.getCurrentViewport=function(L){return L.copy(w)},this.getViewport=function(L){return L.copy(G)},this.setViewport=function(L,Y,Q,ee){L.isVector4?G.set(L.x,L.y,L.z,L.w):G.set(L,Y,Q,ee),we.viewport(w.copy(G).multiplyScalar(N).round())},this.getScissor=function(L){return L.copy(j)},this.setScissor=function(L,Y,Q,ee){L.isVector4?j.set(L.x,L.y,L.z,L.w):j.set(L,Y,Q,ee),we.scissor(C.copy(j).multiplyScalar(N).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(L){we.setScissorTest(ae=L)},this.setOpaqueSort=function(L){O=L},this.setTransparentSort=function(L){W=L},this.getClearColor=function(L){return L.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(L=!0,Y=!0,Q=!0){let ee=0;if(L){let q=!1;if(E!==null){const de=E.texture.format;q=de===go||de===mo||de===po}if(q){const de=E.texture.type,Te=de===_n||de===li||de===lr||de===cr||de===uo||de===ho,De=Re.getClearColor(),Pe=Re.getClearAlpha(),Oe=De.r,ze=De.g,Ie=De.b;Te?(m[0]=Oe,m[1]=ze,m[2]=Ie,m[3]=Pe,z.clearBufferuiv(z.COLOR,0,m)):(g[0]=Oe,g[1]=ze,g[2]=Ie,g[3]=Pe,z.clearBufferiv(z.COLOR,0,g))}else ee|=z.COLOR_BUFFER_BIT}Y&&(ee|=z.DEPTH_BUFFER_BIT),Q&&(ee|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Re.dispose(),X.dispose(),ge.dispose(),_e.dispose(),lt.dispose(),rt.dispose(),F.dispose(),le.dispose(),ye.dispose(),V.dispose(),te.dispose(),te.removeEventListener("sessionstart",at),te.removeEventListener("sessionend",an),xt.stop()};function fe(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const L=Ke.autoReset,Y=Me.enabled,Q=Me.autoUpdate,ee=Me.needsUpdate,q=Me.type;k(),Ke.autoReset=L,Me.enabled=Y,Me.autoUpdate=Q,Me.needsUpdate=ee,Me.type=q}function ce(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ne(L){const Y=L.target;Y.removeEventListener("dispose",ne),Ce(Y)}function Ce(L){Ne(L),_e.remove(L)}function Ne(L){const Y=_e.get(L).programs;Y!==void 0&&(Y.forEach(function(Q){V.releaseProgram(Q)}),L.isShaderMaterial&&V.releaseShaderCache(L))}this.renderBufferDirect=function(L,Y,Q,ee,q,de){Y===null&&(Y=Ee);const Te=q.isMesh&&q.matrixWorld.determinant()<0,De=Gc(L,Y,Q,ee,q);we.setMaterial(ee,Te);let Pe=Q.index,Oe=1;if(ee.wireframe===!0){if(Pe=R.getWireframeAttribute(Q),Pe===void 0)return;Oe=2}const ze=Q.drawRange,Ie=Q.attributes.position;let Xe=ze.start*Oe,tt=(ze.start+ze.count)*Oe;de!==null&&(Xe=Math.max(Xe,de.start*Oe),tt=Math.min(tt,(de.start+de.count)*Oe)),Pe!==null?(Xe=Math.max(Xe,0),tt=Math.min(tt,Pe.count)):Ie!=null&&(Xe=Math.max(Xe,0),tt=Math.min(tt,Ie.count));const ut=tt-Xe;if(ut<0||ut===1/0)return;le.setup(q,ee,De,Q,Pe);let ot,st=oe;if(Pe!==null&&(ot=D.get(Pe),st=ue,st.setIndex(ot)),q.isMesh)ee.wireframe===!0?(we.setLineWidth(ee.wireframeLinewidth*Ge()),st.setMode(z.LINES)):st.setMode(z.TRIANGLES);else if(q.isLine){let Ue=ee.linewidth;Ue===void 0&&(Ue=1),we.setLineWidth(Ue*Ge()),q.isLineSegments?st.setMode(z.LINES):q.isLineLoop?st.setMode(z.LINE_LOOP):st.setMode(z.LINE_STRIP)}else q.isPoints?st.setMode(z.POINTS):q.isSprite&&st.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)dr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))st.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Ue=q._multiDrawStarts,ct=q._multiDrawCounts,Ze=q._multiDrawCount,Lt=Pe?D.get(Pe).bytesPerElement:1,ui=_e.get(ee).currentProgram.getUniforms();for(let It=0;It<Ze;It++)ui.setValue(z,"_gl_DrawID",It),st.render(Ue[It]/Lt,ct[It])}else if(q.isInstancedMesh)st.renderInstances(Xe,ut,q.count);else if(Q.isInstancedBufferGeometry){const Ue=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ct=Math.min(Q.instanceCount,Ue);st.renderInstances(Xe,ut,ct)}else st.render(Xe,ut)};function Qe(L,Y,Q){L.transparent===!0&&L.side===$t&&L.forceSinglePass===!1?(L.side=Pt,L.needsUpdate=!0,Tr(L,Y,Q),L.side=Nn,L.needsUpdate=!0,Tr(L,Y,Q),L.side=$t):Tr(L,Y,Q)}this.compile=function(L,Y,Q=null){Q===null&&(Q=L),v=ge.get(Q),v.init(Y),b.push(v),Q.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),L!==Q&&L.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),v.setupLights();const ee=new Set;return L.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const de=q.material;if(de)if(Array.isArray(de))for(let Te=0;Te<de.length;Te++){const De=de[Te];Qe(De,Q,q),ee.add(De)}else Qe(de,Q,q),ee.add(de)}),v=b.pop(),ee},this.compileAsync=function(L,Y,Q=null){const ee=this.compile(L,Y,Q);return new Promise(q=>{function de(){if(ee.forEach(function(Te){_e.get(Te).currentProgram.isReady()&&ee.delete(Te)}),ee.size===0){q(L);return}setTimeout(de,10)}Fe.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let he=null;function qe(L){he&&he(L)}function at(){xt.stop()}function an(){xt.start()}const xt=new yc;xt.setAnimationLoop(qe),typeof self<"u"&&xt.setContext(self),this.setAnimationLoop=function(L){he=L,te.setAnimationLoop(L),L===null?xt.stop():xt.start()},te.addEventListener("sessionstart",at),te.addEventListener("sessionend",an),this.render=function(L,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(Y),Y=te.getCamera()),L.isScene===!0&&L.onBeforeRender(T,L,Y,E),v=ge.get(L,b.length),v.init(Y),b.push(v),Z.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),ve.setFromProjectionMatrix(Z,rn,Y.reversedDepth),$=this.localClippingEnabled,be=ie.init(this.clippingPlanes,$),p=X.get(L,A.length),p.init(),A.push(p),te.enabled===!0&&te.isPresenting===!0){const de=T.xr.getDepthSensingMesh();de!==null&&Bn(de,Y,-1/0,T.sortObjects)}Bn(L,Y,0,T.sortObjects),p.finish(),T.sortObjects===!0&&p.sort(O,W),pe=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,pe&&Re.addToRenderList(p,L),this.info.render.frame++,be===!0&&ie.beginShadows();const Q=v.state.shadowsArray;Me.render(Q,L,Y),be===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=p.opaque,q=p.transmissive;if(v.setupLights(),Y.isArrayCamera){const de=Y.cameras;if(q.length>0)for(let Te=0,De=de.length;Te<De;Te++){const Pe=de[Te];wo(ee,q,L,Pe)}pe&&Re.render(L);for(let Te=0,De=de.length;Te<De;Te++){const Pe=de[Te];fi(p,L,Pe,Pe.viewport)}}else q.length>0&&wo(ee,q,L,Y),pe&&Re.render(L),fi(p,L,Y);E!==null&&S===0&&(Be.updateMultisampleRenderTarget(E),Be.updateRenderTargetMipmap(E)),L.isScene===!0&&L.onAfterRender(T,L,Y),le.resetDefaultState(),M=-1,_=null,b.pop(),b.length>0?(v=b[b.length-1],be===!0&&ie.setGlobalState(T.clippingPlanes,v.state.camera)):v=null,A.pop(),A.length>0?p=A[A.length-1]:p=null};function Bn(L,Y,Q,ee){if(L.visible===!1)return;if(L.layers.test(Y.layers)){if(L.isGroup)Q=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Y);else if(L.isLight)v.pushLight(L),L.castShadow&&v.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ve.intersectsSprite(L)){ee&&xe.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Z);const Te=F.update(L),De=L.material;De.visible&&p.push(L,Te,De,Q,xe.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||ve.intersectsObject(L))){const Te=F.update(L),De=L.material;if(ee&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),xe.copy(L.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),xe.copy(Te.boundingSphere.center)),xe.applyMatrix4(L.matrixWorld).applyMatrix4(Z)),Array.isArray(De)){const Pe=Te.groups;for(let Oe=0,ze=Pe.length;Oe<ze;Oe++){const Ie=Pe[Oe],Xe=De[Ie.materialIndex];Xe&&Xe.visible&&p.push(L,Te,Xe,Q,xe.z,Ie)}}else De.visible&&p.push(L,Te,De,Q,xe.z,null)}}const de=L.children;for(let Te=0,De=de.length;Te<De;Te++)Bn(de[Te],Y,Q,ee)}function fi(L,Y,Q,ee){const q=L.opaque,de=L.transmissive,Te=L.transparent;v.setupLightsView(Q),be===!0&&ie.setGlobalState(T.clippingPlanes,Q),ee&&we.viewport(w.copy(ee)),q.length>0&&Er(q,Y,Q),de.length>0&&Er(de,Y,Q),Te.length>0&&Er(Te,Y,Q),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function wo(L,Y,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ee.id]===void 0&&(v.state.transmissionRenderTarget[ee.id]=new ci(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?xr:_n,minFilter:ti,samples:4,stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));const de=v.state.transmissionRenderTarget[ee.id],Te=ee.viewport||w;de.setSize(Te.z*T.transmissionResolutionScale,Te.w*T.transmissionResolutionScale);const De=T.getRenderTarget(),Pe=T.getActiveCubeFace(),Oe=T.getActiveMipmapLevel();T.setRenderTarget(de),T.getClearColor(H),U=T.getClearAlpha(),U<1&&T.setClearColor(16777215,.5),T.clear(),pe&&Re.render(Q);const ze=T.toneMapping;T.toneMapping=Un;const Ie=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),v.setupLightsView(ee),be===!0&&ie.setGlobalState(T.clippingPlanes,ee),Er(L,Q,ee),Be.updateMultisampleRenderTarget(de),Be.updateRenderTargetMipmap(de),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let tt=0,ut=Y.length;tt<ut;tt++){const ot=Y[tt],st=ot.object,Ue=ot.geometry,ct=ot.material,Ze=ot.group;if(ct.side===$t&&st.layers.test(ee.layers)){const Lt=ct.side;ct.side=Pt,ct.needsUpdate=!0,Ro(st,Q,ee,Ue,ct,Ze),ct.side=Lt,ct.needsUpdate=!0,Xe=!0}}Xe===!0&&(Be.updateMultisampleRenderTarget(de),Be.updateRenderTargetMipmap(de))}T.setRenderTarget(De,Pe,Oe),T.setClearColor(H,U),Ie!==void 0&&(ee.viewport=Ie),T.toneMapping=ze}function Er(L,Y,Q){const ee=Y.isScene===!0?Y.overrideMaterial:null;for(let q=0,de=L.length;q<de;q++){const Te=L[q],De=Te.object,Pe=Te.geometry,Oe=Te.group;let ze=Te.material;ze.allowOverride===!0&&ee!==null&&(ze=ee),De.layers.test(Q.layers)&&Ro(De,Y,Q,Pe,ze,Oe)}}function Ro(L,Y,Q,ee,q,de){L.onBeforeRender(T,Y,Q,ee,q,de),L.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),q.onBeforeRender(T,Y,Q,ee,L,de),q.transparent===!0&&q.side===$t&&q.forceSinglePass===!1?(q.side=Pt,q.needsUpdate=!0,T.renderBufferDirect(Q,Y,ee,q,L,de),q.side=Nn,q.needsUpdate=!0,T.renderBufferDirect(Q,Y,ee,q,L,de),q.side=$t):T.renderBufferDirect(Q,Y,ee,q,L,de),L.onAfterRender(T,Y,Q,ee,q,de)}function Tr(L,Y,Q){Y.isScene!==!0&&(Y=Ee);const ee=_e.get(L),q=v.state.lights,de=v.state.shadowsArray,Te=q.state.version,De=V.getParameters(L,q.state,de,Y,Q),Pe=V.getProgramCacheKey(De);let Oe=ee.programs;ee.environment=L.isMeshStandardMaterial?Y.environment:null,ee.fog=Y.fog,ee.envMap=(L.isMeshStandardMaterial?rt:lt).get(L.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&L.envMap===null?Y.environmentRotation:L.envMapRotation,Oe===void 0&&(L.addEventListener("dispose",ne),Oe=new Map,ee.programs=Oe);let ze=Oe.get(Pe);if(ze!==void 0){if(ee.currentProgram===ze&&ee.lightsStateVersion===Te)return Po(L,De),ze}else De.uniforms=V.getUniforms(L),L.onBeforeCompile(De,T),ze=V.acquireProgram(De,Pe),Oe.set(Pe,ze),ee.uniforms=De.uniforms;const Ie=ee.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ie.clippingPlanes=ie.uniform),Po(L,De),ee.needsLights=Xc(L),ee.lightsStateVersion=Te,ee.needsLights&&(Ie.ambientLightColor.value=q.state.ambient,Ie.lightProbe.value=q.state.probe,Ie.directionalLights.value=q.state.directional,Ie.directionalLightShadows.value=q.state.directionalShadow,Ie.spotLights.value=q.state.spot,Ie.spotLightShadows.value=q.state.spotShadow,Ie.rectAreaLights.value=q.state.rectArea,Ie.ltc_1.value=q.state.rectAreaLTC1,Ie.ltc_2.value=q.state.rectAreaLTC2,Ie.pointLights.value=q.state.point,Ie.pointLightShadows.value=q.state.pointShadow,Ie.hemisphereLights.value=q.state.hemi,Ie.directionalShadowMap.value=q.state.directionalShadowMap,Ie.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ie.spotShadowMap.value=q.state.spotShadowMap,Ie.spotLightMatrix.value=q.state.spotLightMatrix,Ie.spotLightMap.value=q.state.spotLightMap,Ie.pointShadowMap.value=q.state.pointShadowMap,Ie.pointShadowMatrix.value=q.state.pointShadowMatrix),ee.currentProgram=ze,ee.uniformsList=null,ze}function Co(L){if(L.uniformsList===null){const Y=L.currentProgram.getUniforms();L.uniformsList=is.seqWithValue(Y.seq,L.uniforms)}return L.uniformsList}function Po(L,Y){const Q=_e.get(L);Q.outputColorSpace=Y.outputColorSpace,Q.batching=Y.batching,Q.batchingColor=Y.batchingColor,Q.instancing=Y.instancing,Q.instancingColor=Y.instancingColor,Q.instancingMorph=Y.instancingMorph,Q.skinning=Y.skinning,Q.morphTargets=Y.morphTargets,Q.morphNormals=Y.morphNormals,Q.morphColors=Y.morphColors,Q.morphTargetsCount=Y.morphTargetsCount,Q.numClippingPlanes=Y.numClippingPlanes,Q.numIntersection=Y.numClipIntersection,Q.vertexAlphas=Y.vertexAlphas,Q.vertexTangents=Y.vertexTangents,Q.toneMapping=Y.toneMapping}function Gc(L,Y,Q,ee,q){Y.isScene!==!0&&(Y=Ee),Be.resetTextureUnits();const de=Y.fog,Te=ee.isMeshStandardMaterial?Y.environment:null,De=E===null?T.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Vi,Pe=(ee.isMeshStandardMaterial?rt:lt).get(ee.envMap||Te),Oe=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ze=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ie=!!Q.morphAttributes.position,Xe=!!Q.morphAttributes.normal,tt=!!Q.morphAttributes.color;let ut=Un;ee.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ut=T.toneMapping);const ot=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,st=ot!==void 0?ot.length:0,Ue=_e.get(ee),ct=v.state.lights;if(be===!0&&($===!0||L!==_)){const Et=L===_&&ee.id===M;ie.setState(ee,L,Et)}let Ze=!1;ee.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==ct.state.version||Ue.outputColorSpace!==De||q.isBatchedMesh&&Ue.batching===!1||!q.isBatchedMesh&&Ue.batching===!0||q.isBatchedMesh&&Ue.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ue.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ue.instancing===!1||!q.isInstancedMesh&&Ue.instancing===!0||q.isSkinnedMesh&&Ue.skinning===!1||!q.isSkinnedMesh&&Ue.skinning===!0||q.isInstancedMesh&&Ue.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ue.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ue.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ue.instancingMorph===!1&&q.morphTexture!==null||Ue.envMap!==Pe||ee.fog===!0&&Ue.fog!==de||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ie.numPlanes||Ue.numIntersection!==ie.numIntersection)||Ue.vertexAlphas!==Oe||Ue.vertexTangents!==ze||Ue.morphTargets!==Ie||Ue.morphNormals!==Xe||Ue.morphColors!==tt||Ue.toneMapping!==ut||Ue.morphTargetsCount!==st)&&(Ze=!0):(Ze=!0,Ue.__version=ee.version);let Lt=Ue.currentProgram;Ze===!0&&(Lt=Tr(ee,Y,q));let ui=!1,It=!1,Ki=!1;const ft=Lt.getUniforms(),Ot=Ue.uniforms;if(we.useProgram(Lt.program)&&(ui=!0,It=!0,Ki=!0),ee.id!==M&&(M=ee.id,It=!0),ui||_!==L){we.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),ft.setValue(z,"projectionMatrix",L.projectionMatrix),ft.setValue(z,"viewMatrix",L.matrixWorldInverse);const Rt=ft.map.cameraPosition;Rt!==void 0&&Rt.setValue(z,re.setFromMatrixPosition(L.matrixWorld)),Le.logarithmicDepthBuffer&&ft.setValue(z,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&ft.setValue(z,"isOrthographic",L.isOrthographicCamera===!0),_!==L&&(_=L,It=!0,Ki=!0)}if(q.isSkinnedMesh){ft.setOptional(z,q,"bindMatrix"),ft.setOptional(z,q,"bindMatrixInverse");const Et=q.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),ft.setValue(z,"boneTexture",Et.boneTexture,Be))}q.isBatchedMesh&&(ft.setOptional(z,q,"batchingTexture"),ft.setValue(z,"batchingTexture",q._matricesTexture,Be),ft.setOptional(z,q,"batchingIdTexture"),ft.setValue(z,"batchingIdTexture",q._indirectTexture,Be),ft.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&ft.setValue(z,"batchingColorTexture",q._colorsTexture,Be));const Bt=Q.morphAttributes;if((Bt.position!==void 0||Bt.normal!==void 0||Bt.color!==void 0)&&se.update(q,Q,Lt),(It||Ue.receiveShadow!==q.receiveShadow)&&(Ue.receiveShadow=q.receiveShadow,ft.setValue(z,"receiveShadow",q.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Ot.envMap.value=Pe,Ot.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&Y.environment!==null&&(Ot.envMapIntensity.value=Y.environmentIntensity),It&&(ft.setValue(z,"toneMappingExposure",T.toneMappingExposure),Ue.needsLights&&Wc(Ot,Ki),de&&ee.fog===!0&&K.refreshFogUniforms(Ot,de),K.refreshMaterialUniforms(Ot,ee,N,I,v.state.transmissionRenderTarget[L.id]),is.upload(z,Co(Ue),Ot,Be)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(is.upload(z,Co(Ue),Ot,Be),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&ft.setValue(z,"center",q.center),ft.setValue(z,"modelViewMatrix",q.modelViewMatrix),ft.setValue(z,"normalMatrix",q.normalMatrix),ft.setValue(z,"modelMatrix",q.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const Et=ee.uniformsGroups;for(let Rt=0,ys=Et.length;Rt<ys;Rt++){const zn=Et[Rt];ye.update(zn,Lt),ye.bind(zn,Lt)}}return Lt}function Wc(L,Y){L.ambientLightColor.needsUpdate=Y,L.lightProbe.needsUpdate=Y,L.directionalLights.needsUpdate=Y,L.directionalLightShadows.needsUpdate=Y,L.pointLights.needsUpdate=Y,L.pointLightShadows.needsUpdate=Y,L.spotLights.needsUpdate=Y,L.spotLightShadows.needsUpdate=Y,L.rectAreaLights.needsUpdate=Y,L.hemisphereLights.needsUpdate=Y}function Xc(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(L,Y,Q){const ee=_e.get(L);ee.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),_e.get(L.texture).__webglTexture=Y,_e.get(L.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Y){const Q=_e.get(L);Q.__webglFramebuffer=Y,Q.__useDefaultFramebuffer=Y===void 0};const Yc=z.createFramebuffer();this.setRenderTarget=function(L,Y=0,Q=0){E=L,y=Y,S=Q;let ee=!0,q=null,de=!1,Te=!1;if(L){const Pe=_e.get(L);if(Pe.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(z.FRAMEBUFFER,null),ee=!1;else if(Pe.__webglFramebuffer===void 0)Be.setupRenderTarget(L);else if(Pe.__hasExternalTextures)Be.rebindTextures(L,_e.get(L.texture).__webglTexture,_e.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Ie=L.depthTexture;if(Pe.__boundDepthTexture!==Ie){if(Ie!==null&&_e.has(Ie)&&(L.width!==Ie.image.width||L.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(L)}}const Oe=L.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Te=!0);const ze=_e.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ze[Y])?q=ze[Y][Q]:q=ze[Y],de=!0):L.samples>0&&Be.useMultisampledRTT(L)===!1?q=_e.get(L).__webglMultisampledFramebuffer:Array.isArray(ze)?q=ze[Q]:q=ze,w.copy(L.viewport),C.copy(L.scissor),P=L.scissorTest}else w.copy(G).multiplyScalar(N).floor(),C.copy(j).multiplyScalar(N).floor(),P=ae;if(Q!==0&&(q=Yc),we.bindFramebuffer(z.FRAMEBUFFER,q)&&ee&&we.drawBuffers(L,q),we.viewport(w),we.scissor(C),we.setScissorTest(P),de){const Pe=_e.get(L.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Pe.__webglTexture,Q)}else if(Te){const Pe=Y;for(let Oe=0;Oe<L.textures.length;Oe++){const ze=_e.get(L.textures[Oe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Oe,ze.__webglTexture,Q,Pe)}}else if(L!==null&&Q!==0){const Pe=_e.get(L.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Pe.__webglTexture,Q)}M=-1},this.readRenderTargetPixels=function(L,Y,Q,ee,q,de,Te,De=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=_e.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Te!==void 0&&(Pe=Pe[Te]),Pe){we.bindFramebuffer(z.FRAMEBUFFER,Pe);try{const Oe=L.textures[De],ze=Oe.format,Ie=Oe.type;if(!Le.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=L.width-ee&&Q>=0&&Q<=L.height-q&&(L.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+De),z.readPixels(Y,Q,ee,q,me.convert(ze),me.convert(Ie),de))}finally{const Oe=E!==null?_e.get(E).__webglFramebuffer:null;we.bindFramebuffer(z.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(L,Y,Q,ee,q,de,Te,De=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=_e.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Te!==void 0&&(Pe=Pe[Te]),Pe)if(Y>=0&&Y<=L.width-ee&&Q>=0&&Q<=L.height-q){we.bindFramebuffer(z.FRAMEBUFFER,Pe);const Oe=L.textures[De],ze=Oe.format,Ie=Oe.type;if(!Le.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Xe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Xe),z.bufferData(z.PIXEL_PACK_BUFFER,de.byteLength,z.STREAM_READ),L.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+De),z.readPixels(Y,Q,ee,q,me.convert(ze),me.convert(Ie),0);const tt=E!==null?_e.get(E).__webglFramebuffer:null;we.bindFramebuffer(z.FRAMEBUFFER,tt);const ut=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Hf(z,ut,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Xe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,de),z.deleteBuffer(Xe),z.deleteSync(ut),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Y=null,Q=0){const ee=Math.pow(2,-Q),q=Math.floor(L.image.width*ee),de=Math.floor(L.image.height*ee),Te=Y!==null?Y.x:0,De=Y!==null?Y.y:0;Be.setTexture2D(L,0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,Te,De,q,de),we.unbindTexture()};const qc=z.createFramebuffer(),$c=z.createFramebuffer();this.copyTextureToTexture=function(L,Y,Q=null,ee=null,q=0,de=null){de===null&&(q!==0?(dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=q,q=0):de=0);let Te,De,Pe,Oe,ze,Ie,Xe,tt,ut;const ot=L.isCompressedTexture?L.mipmaps[de]:L.image;if(Q!==null)Te=Q.max.x-Q.min.x,De=Q.max.y-Q.min.y,Pe=Q.isBox3?Q.max.z-Q.min.z:1,Oe=Q.min.x,ze=Q.min.y,Ie=Q.isBox3?Q.min.z:0;else{const Bt=Math.pow(2,-q);Te=Math.floor(ot.width*Bt),De=Math.floor(ot.height*Bt),L.isDataArrayTexture?Pe=ot.depth:L.isData3DTexture?Pe=Math.floor(ot.depth*Bt):Pe=1,Oe=0,ze=0,Ie=0}ee!==null?(Xe=ee.x,tt=ee.y,ut=ee.z):(Xe=0,tt=0,ut=0);const st=me.convert(Y.format),Ue=me.convert(Y.type);let ct;Y.isData3DTexture?(Be.setTexture3D(Y,0),ct=z.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Be.setTexture2DArray(Y,0),ct=z.TEXTURE_2D_ARRAY):(Be.setTexture2D(Y,0),ct=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Y.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Y.unpackAlignment);const Ze=z.getParameter(z.UNPACK_ROW_LENGTH),Lt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),ui=z.getParameter(z.UNPACK_SKIP_PIXELS),It=z.getParameter(z.UNPACK_SKIP_ROWS),Ki=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,ot.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ot.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Oe),z.pixelStorei(z.UNPACK_SKIP_ROWS,ze),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ie);const ft=L.isDataArrayTexture||L.isData3DTexture,Ot=Y.isDataArrayTexture||Y.isData3DTexture;if(L.isDepthTexture){const Bt=_e.get(L),Et=_e.get(Y),Rt=_e.get(Bt.__renderTarget),ys=_e.get(Et.__renderTarget);we.bindFramebuffer(z.READ_FRAMEBUFFER,Rt.__webglFramebuffer),we.bindFramebuffer(z.DRAW_FRAMEBUFFER,ys.__webglFramebuffer);for(let zn=0;zn<Pe;zn++)ft&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_e.get(L).__webglTexture,q,Ie+zn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_e.get(Y).__webglTexture,de,ut+zn)),z.blitFramebuffer(Oe,ze,Te,De,Xe,tt,Te,De,z.DEPTH_BUFFER_BIT,z.NEAREST);we.bindFramebuffer(z.READ_FRAMEBUFFER,null),we.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||L.isRenderTargetTexture||_e.has(L)){const Bt=_e.get(L),Et=_e.get(Y);we.bindFramebuffer(z.READ_FRAMEBUFFER,qc),we.bindFramebuffer(z.DRAW_FRAMEBUFFER,$c);for(let Rt=0;Rt<Pe;Rt++)ft?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Bt.__webglTexture,q,Ie+Rt):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Bt.__webglTexture,q),Ot?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Et.__webglTexture,de,ut+Rt):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Et.__webglTexture,de),q!==0?z.blitFramebuffer(Oe,ze,Te,De,Xe,tt,Te,De,z.COLOR_BUFFER_BIT,z.NEAREST):Ot?z.copyTexSubImage3D(ct,de,Xe,tt,ut+Rt,Oe,ze,Te,De):z.copyTexSubImage2D(ct,de,Xe,tt,Oe,ze,Te,De);we.bindFramebuffer(z.READ_FRAMEBUFFER,null),we.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ot?L.isDataTexture||L.isData3DTexture?z.texSubImage3D(ct,de,Xe,tt,ut,Te,De,Pe,st,Ue,ot.data):Y.isCompressedArrayTexture?z.compressedTexSubImage3D(ct,de,Xe,tt,ut,Te,De,Pe,st,ot.data):z.texSubImage3D(ct,de,Xe,tt,ut,Te,De,Pe,st,Ue,ot):L.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,de,Xe,tt,Te,De,st,Ue,ot.data):L.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,de,Xe,tt,ot.width,ot.height,st,ot.data):z.texSubImage2D(z.TEXTURE_2D,de,Xe,tt,Te,De,st,Ue,ot);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ze),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Lt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ui),z.pixelStorei(z.UNPACK_SKIP_ROWS,It),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ki),de===0&&Y.generateMipmaps&&z.generateMipmap(ct),we.unbindTexture()},this.initRenderTarget=function(L){_e.get(L).__webglFramebuffer===void 0&&Be.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Be.setTextureCube(L,0):L.isData3DTexture?Be.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Be.setTexture2DArray(L,0):Be.setTexture2D(L,0),we.unbindTexture()},this.resetState=function(){y=0,S=0,E=null,we.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}function wl(s,e=0,t=0,i=0){const r=new ir;return s.add(r),r.position.set(e,t,i),r}const o0="#361847",na=new Map;function l0(s,e,t=0){if(!na.has(e)){const r=document.createElement("canvas");r.width=r.height=160;const n=r.getContext("2d");n.font="1000 116px sans-serif",n.textAlign="center",n.lineJoin="round",n.lineWidth=17,n.strokeStyle=o0,n.strokeText(String(e),80,122),n.fillStyle="white",n.fillText(String(e),80,122);const o=new xc(r);o.colorSpace=Ct,na.set(e,new _o({map:o,depthTest:!1}))}const i=new gc(na.get(e));i.position.y=t,i.scale.setScalar(1.1),i.renderOrder=5,s.add(i)}const fs=document.createElement("canvas");fs.width=fs.height=128;const Eo=fs.getContext("2d"),Ms=Eo.createRadialGradient(64,64,0,64,64,64);Ms.addColorStop(0,"#1d1036ad");Ms.addColorStop(.58,"#29132e66");Ms.addColorStop(1,"#29132e00");Eo.fillStyle=Ms;Eo.fillRect(0,0,128,128);const c0=new _o({map:new xc(fs),depthWrite:!1}),Oi=[{size:1,player:[230,410,3],rivals:[[535,275,1],[875,500,2]],rocks:[]},{size:1,player:[260,390,3],rivals:[[485,255,2],[780,550,4],[945,260,7]],rocks:[[650,390,68]]},{size:1,player:[550,390,2],rivals:[[220,210,1],[250,565,2],[910,225,4],[935,565,7]],rocks:[[415,384,68],[747,380,72]]},{size:1.04,player:[185,385,3],rivals:[[315,180,2],[710,390,4],[565,570,1],[900,225,6],[1020,490,9]],rocks:[[470,270,63],[470,490,63],[825,485,65]]},{size:1.08,player:[600,390,3],rivals:[[180,270,8],[420,195,2],[950,185,5],[1010,560,10],[415,585,3],[740,600,1]],rocks:[[350,390,85],[840,390,70],[605,210,60]]},{size:1.12,player:[225,570,2],rivals:[[160,205,5],[405,300,1],[580,555,2],[730,195,4],[850,565,7],[1050,275,12]],rocks:[[265,400,72],[555,225,65],[555,435,67],[900,385,80]]},{size:1.16,player:[590,215,3],rivals:[[195,205,2],[190,540,6],[455,590,4],[605,435,9],[785,555,1],[990,510,13],[1010,170,7]],rocks:[[357,300,68],[390,462,64],[825,282,70],[833,437,60],[605,568,57]]},{size:1.22,player:[590,405,3],rivals:[[160,205,7],[385,205,2],[755,175,9],[1010,235,5],[170,545,12],[465,575,1],[755,600,4],[1050,525,15]],rocks:[[317,362,76],[545,226,64],[810,328,65],[820,475,65],[310,525,50]]}],jt=(s,e)=>Math.hypot(s.x-e.x,s.y-e.y),Qt=s=>22+Math.sqrt(Math.min(36,s))*8;function f0(s,e=()=>{}){const t=Oi[s],i=t.size,r=1200*i,n=750*i,o=[t.player,...t.rivals].map(([S,E,M],_)=>({x:S*i,y:E*i,n:M,id:_,pose:0,chew:0,pace:0,stun:0})),a=o[0],f=t.rocks.map(([S,E,M])=>({x:S*i,y:E*i,r:M})),u=[];let c=0,d=0,h=0,l,m=0,g={x:0,y:0};function p(S){const E=Qt(S.n);S.x=Math.max(50+E,Math.min(r-50-E,S.x)),S.y=Math.max(106+E,Math.min(n-60-E,S.y));for(const M of f)if(jt(S,M)<M.r+E){const w=Math.atan2(S.y-M.y,S.x-M.x);S.x=M.x+Math.cos(w)*(M.r+E),S.y=M.y+Math.sin(w)*(M.r+E)}}function v(S,E){const M=E.x-S.x,_=E.y-S.y;return f.every(w=>{const C=Math.max(0,Math.min(1,((w.x-S.x)*M+(w.y-S.y)*_)/(M*M+_*_||1)));return Math.hypot(S.x+C*M-w.x,S.y+C*_-w.y)>w.r})}function A(S,E,M){const _=S.x,w=S.y;S.x+=Math.cos(E)*M,S.y+=Math.sin(E)*M,p(S),S.pace+=jt({x:_,y:w},S)/16}function b(S,E,M=""){e({x:S.x,y:S.y,kind:E,sum:M})}function T(S,E){const M=S.n;S.n+=E.n,S.chew=.38,o.splice(o.indexOf(E),1),p(S),b(S,"eat",M+" + "+E.n+" = "+S.n),o.length===1&&(a.pose=0,a.chew=0,u.length=0,b(a,"win"))}function x(){if(!(o.length===1||o.some(S=>S.n<a.n)))for(let S=0;S<24&&u.length<3;S++){const E={x:(140+S*397%930)*i,y:(190+S*163%420)*i};f.every(M=>jt(E,M)>M.r+68)&&o.every(M=>jt(E,M)>Qt(M.n)+50)&&u.every(M=>jt(M,E)>120)&&u.push(E)}}function y(S,E){if(o.length!==1){c+=S,d-=S;for(const M of o)M.chew-=S,M.stun-=S,M.pose=M.chew>0?2:0;if(l){m-=S,l.pose=m>.2?2:3,m<=0&&(l.stun=1.6,a.x=l.x,a.y=l.y,h=.48,d=2.6,b(a,"spit"),l=void 0);return}h>0?(h=Math.max(0,h-S),a.pose=1,a.x+=g.x*S*660,a.y+=g.y*S*660,p(a)):E&&A(a,Math.atan2(E.y-a.y,E.x-a.x),Math.min(340*S,jt(a,E)));for(const M of o){if(M===a)continue;if(M.stun>0){M.pose=3;continue}const _=jt(a,M),w=Math.atan2(a.y-M.y,a.x-M.x),C=_<390+s*21&&v(M,a),P=M.n<a.n&&C&&_<270,H=M.n>a.n&&C&&d<=0;let U=M.id*2.7+c*(.8+.12*M.id),B=35+s*3;const I=s>=2&&c>2&&o.find(N=>N!==a&&N.n<M.n&&N.n+M.n<=a.n+4&&jt(M,N)<240&&v(M,N));P?(M.pose=1,U=w+Math.PI+Math.sin(c*5+M.id)*.44,B=72+s*12):H?(U=w,B=87+s*13,_<Qt(M.n)+Qt(a.n)+50&&(M.pose=2)):I&&(U=Math.atan2(I.y-M.y,I.x-M.x),B=78),A(M,U,B*S)}if(!(h>0)){for(const M of u)if(!(jt(a,M)>Qt(a.n)+23)){u.splice(u.indexOf(M),1),a.n++,a.chew=.32,b(a,"fruit",a.n-1+" + 1 = "+a.n);break}for(let M=0;M<o.length;M++){const _=o[M];for(let w=M+1;w<o.length;w++){const C=o[w],P=jt(_,C),H=Qt(_.n)+Qt(C.n);if(P>H||!v(_,C))continue;const[U,B]=_.n>C.n?[_,C]:[C,_];if(_.n!==C.n&&B===a&&d<=0&&U.stun<=0){l=U,m=.68;const O=Math.atan2(a.y-U.y,a.x-U.x);g={x:Math.cos(O),y:Math.sin(O)},(U.x+g.x*305<90||U.x+g.x*305>r-90)&&(g.x*=-1),(U.y+g.y*305<155||U.y+g.y*305>n-95)&&(g.y*=-1),b(U,"catch");return}if(_.n!==C.n&&(U===a||B!==a&&s>=2&&c>2&&U.chew<=0&&U.n+B.n<=a.n+4)){T(U,B),x();return}const I=Math.atan2(C.y-_.y,C.x-_.x),N=(H-P)*.5;_.x-=Math.cos(I)*N,_.y-=Math.sin(I)*N,C.x+=Math.cos(I)*N,C.y+=Math.sin(I)*N,p(_),p(C)}}x()}}}return{hero:a,monsters:o,rocks:f,berries:u,width:r,height:n,step:y,get safe(){return d>0},get chewing(){return l},get flight(){return h}}}const u0="/games/wobble-worlds/assets/meadow-CfXYYFil.webp",h0="/games/wobble-worlds/assets/critters-DuImbrvU.webp",wc=[[4,16,155,148],[161,6,315,149],[322,9,478,149],[483,16,638,149],[12,171,149,309],[167,162,315,305],[333,166,478,309],[494,170,627,309],[12,323,152,470],[165,321,316,469],[329,319,475,470],[490,324,629,470],[6,487,155,629],[168,488,315,629],[340,485,458,629],[490,500,630,620]],Rc=new yu,Cc=Rc.load(h0),Pc=Rc.load(u0);Cc.colorSpace=Pc.colorSpace=Ct;const d0=new Yi({map:Cc,transparent:!0,alphaTest:.08,depthWrite:!1}),Rl=wc.map(([s,e,t,i])=>{const r=new qi,n=r.attributes.uv;for(let o=0;o<4;o++)n.setXY(o,(n.getX(o)?t:s)/640,1-(n.getY(o)?e:i)/640);return r}),p0=new Mo(.87,1,64),m0=new Yi({color:16760082,side:$t,depthWrite:!1}),Cl=new Yi({color:16777215,side:$t,depthWrite:!1}),g0=new Yi({map:Pc,depthWrite:!1}),v0=new qi;function x0(){try{const s=Number(localStorage.getItem("wobble.yard"));if(Oi[s])return s}catch{}return 0}function _0(s,e,t,i){const r=document.createElement("div");r.className="yard",r.innerHTML="<strong>Eat smaller ones!</strong><span>Drag to guide the orange monster</span><button hidden></button>",document.body.insertBefore(r,document.querySelector("nav"));const n=r.querySelector("strong"),o=r.querySelector("span"),a=r.querySelector("button");try{localStorage.setItem("wobble.yard",String(s))}catch{}const f=new hu,u=[];let c=!1,d=0,h=0,l;const m=ql("Yard",s,Oi.length,G=>t(2,G),()=>{l=void 0}),g=f0(s,G=>{if(G.kind==="win"){h=d,n.textContent="Biggest monster!",o.hidden=!0,[392,494,587,784,988].forEach((ae,ve)=>e(ae,ae,.12*ve));return}G.kind==="catch"?(e(170,75),e(210,95,.18),e(230,68,.36)):G.kind==="spit"?(e(130,920),e(810,200,.17),l=void 0):(e(530,115),e(320,680,.1));const j=document.createElement("em");j.textContent=G.sum||(G.kind==="catch"?"Nom nom…":"Ptooey!"),j.style.left=Math.max(11,Math.min(89,G.x/T*100))+"%",j.style.top=Math.max(21,G.y/x*100-11)+"%",r.append(j),u.push({el:j,birth:d})}),{hero:p,monsters:v,rocks:A,berries:b,width:T,height:x}=g,y=new Sc(-T/2,T/2,x/2,-x/2,1,4e3);y.position.set(T/2,1600,x/1.6+1200),y.lookAt(T/2,0,x/1.6);const S=new Gt(v0,g0);S.renderOrder=-2,S.rotation.x=-Math.PI/2,S.scale.set(T,x/.8,1),S.position.set(T/2,0,x/1.6),f.add(S);function E(G){const j=new Gt(p0,G);return j.rotation.x=-Math.PI/2,f.add(j),j}const M=E(m0),_=E(Cl),w=E(Cl);function C(){const G=wl(f),j=new gc(c0),ae=new Gt(Rl[0],d0),ve=wl(G);G.add(j,ae);let be=0;function $(Z,re,xe,Ee,pe=0,Ge=0){const[z,je,Fe,Le]=wc[re],we=xe*(Le-je)/(Fe-z),Ke=innerWidth/innerHeight/(T/x),_e=Math.max(.82,Math.min(1.4,1/Ke));G.position.set(Z.x,0,Z.y/.8),j.scale.set(xe*1.35*_e,xe*.4,1),j.position.set(0,2,xe*.29),j.renderOrder=1,ae.geometry=Rl[re],ae.quaternion.copy(y.quaternion),ae.rotateZ(Ge),ae.scale.set(xe*_e,we,1),ae.position.set(0,Ee/.6,0),ae.renderOrder=2+Math.round(Z.y),be!==pe&&(ve.clear(),pe&&l0(ve,pe,0),be=pe),ve.position.set(0,Ee/.6,we*.32),ve.scale.set(53*_e,53,53);for(const Be of ve.children)Be.renderOrder=2e3}return{root:G,paint:$}}const P=v.map(()=>C()),H=[C(),C(),C()],U=A.map(()=>C()),B=C();a.textContent=s===Oi.length-1?"Islands ★":"Next playground ›",a.onclick=()=>s===Oi.length-1?t(-1):t(2,s+1);function I(G){!G.isPrimary||h||g.chewing||g.flight||(c=!0,l={x:G.clientX/innerWidth*T,y:G.clientY/innerHeight*x})}r.onpointerdown=G=>{h||!G.isPrimary||(r.setPointerCapture(G.pointerId),I(G))},r.onpointermove=G=>{r.hasPointerCapture(G.pointerId)&&I(G)},r.onpointerup=r.onpointercancel=()=>{l=void 0};function N(){if(!h&&c){const G="You • "+p.n;n.textContent!==G&&(n.textContent=G);const j=g.chewing?"Here comes the bounce!":b.length?"Strawberries give +1":g.safe?"Quick, run!":v.every(ae=>ae===p||ae.n<p.n)?"Now chase them!":"Hide behind the rocks";o.textContent!==j&&(o.textContent=j)}for(const{el:G,birth:j}of u){const ae=d-j;G.style.transform="translate(-50%,"+-ae*48+"px)",G.style.opacity=String(Math.max(0,2-2*ae)),ae>1&&G.remove()}for(;u.length&&d-u[0].birth>1;)u.shift();w.visible=!!l&&!h,l&&(w.position.set(l.x,2,l.y/.8),w.scale.setScalar(28+4*Math.sin(d*10)));for(const G of P)G.root.visible=!1;for(const G of v){const j=G===p;if(j&&g.chewing)continue;const ae=P[G.id];ae.root.visible=!0;const ve=j?Math.sin(g.flight/.48*Math.PI)*135:0,be=Qt(G.n)*2.65,$=ve+Math.abs(Math.sin(G.pace))*11+Math.sin(d*4+G.id)*2,Z=j&&g.flight?g.flight*13:Math.sin(G.pace)*.115,re=(j?0:G.id%2?4:8)+G.pose,xe=g.chewing===G?Math.sin(d*32)*.1:G.chew>0?Math.sin(G.chew/.38*Math.PI)*.17:0;ae.paint(G,re,be*(1+xe),$,G.n,Z)}M.visible=!g.chewing,M.position.set(p.x,2,p.y/.8),M.scale.setScalar(Qt(p.n)*1.65+(g.safe?7*Math.sin(d*12):0)),_.visible=M.visible,_.position.copy(M.position),_.scale.setScalar(M.scale.x*1.14),H.forEach((G,j)=>{const ae=b[j];G.root.visible=!!ae,ae&&G.paint(ae,14,58,5+Math.sin(d*5+j)*5,1)}),A.forEach((G,j)=>U[j].paint(G,12+j%2,G.r*2.15,0)),B.root.visible=!!h,h&&(B.paint(p,15,80,Qt(p.n)*1.45+17+Math.sin(d*6)*6),a.hidden=d-h<.8),i.render(f,y)}let O=performance.now(),W=0;return{frame(G){if(m.open){O=G;return}for(W+=Math.min(.1,(G-O)/1e3),O=G;W>=1/60;)d+=1/60,c&&!h&&g.step(1/60,l),W-=1/60;N()},stop(){m.remove(),r.remove(),f.clear()}}}const Bi=[{frogs:[[300,380,4],[620,380,6],[805,380,3],[1030,380,7]],rocks:[]},{frogs:[[230,430,2],[520,365,3],[855,290,5]],rocks:[[775,535],[370,205]]},{frogs:[[220,385,3],[585,385,7],[750,300,4],[985,180,6],[750,470,2],[985,590,8]],rocks:[[440,210],[440,555]]},{frogs:[[185,230,8],[680,230,2],[280,560,5],[650,560,1],[965,560,4]],rocks:[[425,300],[790,360]]},{frogs:[[200,360,2],[420,360,3],[615,360,5],[775,270,6],[960,166,4],[780,460,3],[985,585,7],[230,590,9],[470,590,1]],rocks:[[482,177],[940,371]]},{frogs:[[205,200,2],[500,200,2],[925,200,6],[270,390,3],[660,390,4],[1e3,390,3],[185,580,1],[545,580,4],[870,580,5]],rocks:[[384,300],[790,485]]},{frogs:[[185,190,9],[455,200,7],[755,190,6],[1020,220,8],[300,390,5],[920,390,5],[175,575,4],[465,570,2],[765,580,1],[1020,560,3]],rocks:[[600,380]]},{frogs:[[150,345,1],[330,225,2],[530,170,7],[720,190,4],[1010,235,2],[970,430,4],[815,590,5],[615,510,3],[420,580,2],[190,560,6],[435,380,4]],rocks:[[680,350],[285,450]]},{frogs:[[160,205,2],[355,210,4],[635,195,3],[990,210,4],[210,380,5],[450,380,2],[790,370,3],[1030,390,1],[160,565,4],[400,570,3],[630,590,5],[920,575,4]],rocks:[[535,265],[570,480],[840,185]]},{frogs:[[175,205,8],[440,175,3],[740,175,2],[1025,205,5],[355,385,6],[595,380,1],[835,385,9],[170,565,4],[440,585,5],[735,580,2],[1025,565,3],[600,185,2]],rocks:[[185,380],[1010,385],[600,570]]},{frogs:[[165,180,4],[420,175,2],[670,190,6],[880,175,3],[1040,295,4],[840,385,1],[595,365,8],[325,385,3],[160,485,5],[335,590,5],[560,575,2],[805,575,4],[1030,535,3]],rocks:[[210,310],[485,290],[720,490],[930,470]]},{frogs:[[185,210,3],[380,190,2],[580,180,4],[835,195,1],[1020,180,6],[280,385,7],[510,385,5],[710,390,2],[940,385,1],[165,570,5],[355,590,3],[620,575,4],[825,570,3],[1025,585,4]],rocks:[[155,385],[445,270],[770,290],[465,510],[920,495]]},{frogs:[[160,200,2],[345,180,4],[550,200,1],[765,175,3],[1025,210,4],[150,390,3],[400,355,5],[615,395,4],[825,360,3],[1040,390,2],[170,580,3],[385,585,1],[570,565,6],[800,570,5],[1010,570,4]],rocks:[[260,290],[925,280],[700,500]]},{frogs:[[160,175,5],[330,180,5],[530,190,2],[720,175,4],[900,190,3],[1050,275,8],[200,380,3],[430,385,6],[610,365,9],[820,385,1],[1035,490,2],[870,590,1],[660,565,3],[475,590,2],[275,565,4],[145,560,2]],rocks:[[340,300],[760,285],[750,475]]},{frogs:[[150,175,4],[340,180,3],[520,175,5],[700,180,2],[880,175,1],[1050,185,5],[155,380,2],[345,390,6],[510,380,3],[700,390,4],[875,380,2],[1050,390,3],[155,590,1],[335,575,3],[515,580,2],[700,580,4],[875,580,6],[1050,580,4]],rocks:[[245,280],[965,280],[425,485],[790,485]]}],Dn=1/120,gn=s=>39+s*2.35,Rn=s=>Math.hypot(s.vx,s.vy),Di=(s,e)=>Math.hypot(s.x-e.x,s.y-e.y);function Dc(s,e){const t=Math.min(9,1480/Math.max(1,Math.hypot(e.x,e.y)))/(1+.04*s.n);s.vx=e.x*t,s.vy=e.y*t}function M0(s){const e=Bi[s],t=e.frogs.map(([c,d,h])=>({x:c,y:d,n:h,vx:0,vy:0})),i=e.rocks.map(([c,d])=>({x:c,y:d})),r=[],n=[];function o(c,d){const h=c.n+d.n;return h>=10?h===10:Lc([h,...t.filter(l=>l!==c&&l!==d).map(l=>l.n)])}function a(c){const d=gn(c.n);c.x+=c.vx*Dn,c.y+=c.vy*Dn;const h=Math.max(0,1-750*Dn/Math.max(1,Rn(c)));c.vx*=h,c.vy*=h;let l=!1;for(const m of["x","y"]){const g=m==="x"?"vx":"vy",p=(m==="x"?50:104)+d,v=(m==="x"?1150:670)-d;(c[m]<p||c[m]>v)&&(c[m]=Math.min(v,Math.max(p,c[m])),c[g]*=-.85,l=!0)}for(const m of i){const g=Di(c,m);if(g>=d+53)continue;const p=(c.x-m.x)/g,v=(c.y-m.y)/g;c.x=m.x+p*(d+53),c.y=m.y+v*(d+53);const A=c.vx*p+c.vy*v;A<0&&(c.vx-=1.85*A*p,c.vy-=1.85*A*v,l=!0)}return l}function f(c,d){const h={...c},l=[];Dc(h,d);for(let m=0;m<240&&Rn(h);m++){a(h);const g=t.find(p=>p!==c&&Di(p,h)<=gn(p.n)+gn(c.n));if(g)return{dots:l,target:g};Di(h,l.at(-1)??c)>26&&l.push({...h})}return{dots:l,target:void 0}}function u(){for(const d of n){d.r+=620*Dn;for(const h of t){const l=Di(h,d);if(l>d.r||d.hit.has(h)||!l)continue;d.hit.add(h);const m=(1160-2.25*l)/(1+.045*h.n);h.vx+=m*(h.x-d.x)/l,h.vy+=m*(h.y-d.y)/l}}for(;n.length&&n[0].r>=300;)n.shift();let c=!1;for(const d of t)Rn(d)&&a(d)&&(c=!0);for(let d=0;d<t.length;d++){const h=t[d];for(let l=d+1;l<t.length;l++){const m=t[l],g=Di(h,m);if(g>gn(h.n)+gn(m.n))continue;if(!o(h,m)){const x=(m.x-h.x)/g,y=(m.y-h.y)/g,S=(h.vx-m.vx)*x+(h.vy-m.vy)*y;if(S>0){const M=S*.8;h.vx-=M*x,h.vy-=M*y,m.vx+=M*x,m.vy+=M*y,c=!0}const E=(gn(h.n)+gn(m.n)-g)/2;h.x-=E*x,h.y-=E*y,m.x+=E*x,m.y+=E*y;continue}const[p,v]=Rn(h)>Rn(m)?[h,m]:[m,h],A=p.n+v.n,{x:b,y:T}=v;return r.push({x:b,y:T,a:p.n,b:v.n,age:0}),t.splice(t.indexOf(p),1),A<10?(v.n=A,v.vx=(p.vx+v.vx)*.79,v.vy=(p.vy+v.vy)*.79,a(v)):(t.splice(t.indexOf(v),1),n.push({x:b,y:T,r:0,hit:new Set})),c}}return c}return{frogs:t,rocks:i,events:r,waves:n,step:u,trace:f,matches:o,get moving(){return n.length>0||t.some(c=>Rn(c)>0)}}}function Lc(s){if(!s.length)return!0;const[e,...t]=[...s].sort((i,r)=>r-i);return t.some((i,r)=>{const n=e+i;if(n>10||i===t[r-1])return!1;const o=t.filter((a,f)=>r!==f);return n<10&&o.push(n),Lc(o)})}const S0="/games/wobble-worlds/assets/frogs-D3synO9H.webp",y0="/games/wobble-worlds/assets/pond-hw3iSMNc.webp",eo=new Image;eo.src=S0;const E0=[[14,21,155,142],[190,22,153,140],[359,21,174,142],[16,184,155,159],[184,197,167,134],[375,181,143,169],[1,369,187,157],[188,361,170,155],[357,354,183,171]],Pl=["Pull back a frog and let go","Merge small frogs first","Split the splash!","Bounce off the bank","Find the biggest chain"];function T0(){try{const s=Number(localStorage.getItem("wobble.pond"));if(Number.isInteger(s)&&Bi[s])return s}catch{}return 0}function A0(s,e,t){const i=document.createElement("canvas");i.style.cssText="position:absolute;inset:0;width:100%;height:100%;background:url("+y0+") center/100% 100% no-repeat",document.body.insertBefore(i,document.querySelector("nav"));const r=i.getContext("2d"),n=M0(s),{frogs:o,rocks:a,events:f,waves:u}=n;let c=0,d=0,h=0,l=!1,m=!1;const g=ql("Pond",s,Bi.length,U=>t(1,U),S);try{localStorage.setItem("wobble.pond",String(s))}catch{}let p,v,A={x:0,y:0},b=1,T=0,x=0;function y(U){return{x:(U.clientX-T)/b,y:(U.clientY-x)/b}}i.onpointerdown=U=>{if(!U.isPrimary||l)return;const B=y(U);if(h){d-h>.7&&Math.abs(B.x-600)<175&&Math.abs(B.y-413)<52&&(s===Bi.length-1?t(-1):t(1,s+1));return}p=o.find(I=>Di(I,B)<gn(I.n)+20),p&&(i.setPointerCapture(U.pointerId),v=B,A={x:0,y:0},e(360,550))},i.onpointermove=U=>{if(!v||!U.isPrimary)return;const B=y(U);A={x:v.x-B.x,y:v.y-B.y}};function S(){p=v=void 0}i.onpointercancel=S,i.onpointerup=U=>{U.isPrimary&&(p&&Math.hypot(A.x,A.y)>12&&(Dc(p,A),m=!0,l=!0,c=0,e(260,790)),S())};function E(){if(g.open)return;d+=Dn;for(const B of f)B.age+=Dn;if(!l)return;const U=f.length;if(n.step()&&e(280,144),f.length>U){const B=f[U],I=B.a+B.b;if(I===10){c++;const N=440+c*110;for(let O=0;O<5;O++)e(N+O*85,N*1.6+O*70,O*.052)}else e(230,320+I*64)}n.moving||(l=!1,o.length||(h=d,[523,659,784,1046].forEach((B,I)=>e(B,B,.18+I*.105))))}function M(U,B,I,N,O=0){const[W,G,j,ae]=E0[U],ve=eo.naturalWidth/540;if(!ve)return;const be=N*ae/j;r.save(),r.translate(B,I),r.rotate(O),r.drawImage(eo,W*ve,G*ve,j*ve,ae*ve,-N/2,-be/2,N,be),r.restore()}function _(U,B,I,N,O="white"){r.font="1000 "+N+"px system-ui",r.textAlign="center",r.textBaseline="middle",r.lineWidth=N*.19,r.lineJoin="round",r.strokeStyle="#302046",r.strokeText(String(U),B,I),r.fillStyle=O,r.fillText(String(U),B,I)}function w(U,B,I,N,O=3){r.beginPath(),r.arc(U,B,I,0,Math.PI*2),r.strokeStyle="rgba(207,255,255,"+N+")",r.lineWidth=O,r.stroke()}function C(){const U=Math.min(devicePixelRatio,2);(i.width!==Math.round(innerWidth*U)||i.height!==Math.round(innerHeight*U))&&(i.width=Math.round(innerWidth*U),i.height=Math.round(innerHeight*U)),b=Math.min(innerWidth/1200,innerHeight/750),T=(innerWidth-b*1200)/2,x=(innerHeight-b*750)/2,r.setTransform(b*U,0,0,b*U,T*U,x*U),r.clearRect(-T/b,-x/b,innerWidth/b,innerHeight/b);for(const O of a)w(O.x,O.y,57,.38),M(4,O.x,O.y,126);for(const O of u){const W=1-O.r/310;w(O.x,O.y,O.r,W,10),w(O.x,O.y,O.r*.88,W*.6,4)}const B=p&&Math.hypot(A.x,A.y)>12?n.trace(p,A):void 0;for(const O of B?.dots??[])r.beginPath(),r.arc(O.x,O.y,5,0,Math.PI*2),r.fillStyle="#fffbbe",r.fill(),r.strokeStyle="#08526a",r.lineWidth=2,r.stroke();for(const O of o){const{y:W,n:G}=O,j=gn(G),ae=d*2.9+O.x*.027,ve=O.x+(p||l?0:Math.sin(ae*.5)*3),be=Math.sin(ae)*3,$=Rn(O)>20,Z=B?.target===O;if($){const re=Rn(O);for(let xe=1;xe<5;xe++)w(ve-xe*22*O.vx/re,W-xe*22*O.vy/re,j*(1-xe*.1),.55-xe*.11)}else w(ve,W,j+7+be,.36);(Z||p===O)&&w(ve,W,j+10,.98,6),p&&p!==O&&n.matches(p,O)&&(r.beginPath(),r.arc(ve,W,j+14+be,0,Math.PI*2),r.strokeStyle="#fff582",r.lineWidth=6,r.stroke()),M(3,ve,W+7+be*.6,j*2.33,Math.sin(ae)*.14),M(O===p?1:$||Z?2:0,ve,W-j*.36+be,j*2.15,Math.sin(ae)*.04),_(G,ve,W+j*.48+be,43,"#fffada")}if(p&&B?.target){const O=B.target,W=O.n+p.n;_(`${p.n} + ${O.n} = ${W}`,O.x,O.y<200?O.y+97:O.y-97,30,n.matches(p,O)?"#fff696":"white")}for(const O of f){const W=O.age,G=O.a+O.b;if(!(W>1.5)){if(r.save(),r.globalAlpha=Math.min(1,(1.5-W)*2),G===10){for(let j=0;j<10;j++){const ae=j*Math.PI/5+Math.sin(W*7+j)*.11,ve=42+W*(120+24*Math.sin(j*4));M(5,O.x+ve*Math.cos(ae),O.y+ve*Math.sin(ae),34,ae+.85+Math.sin(W*19+j)*.25)}W<.68&&M(7,O.x,O.y-25,190*Math.sin(Math.PI*W/.68))}W<.96&&_(G===10?"10!":O.a+" + "+O.b+" = "+G,O.x,O.y-58-52*W,G===10?46:32,"#fff588"),r.restore()}}const I=d*.87;M(6,607+244*Math.cos(I),656+26*Math.sin(I*2),66,1.3*Math.sin(I));const N=(innerHeight*.06-x)/b;if(_("Make 10!",600,N,39),h||(c>1&&!p?_(c+" splashes!",600,699,35,"#fff685"):l||_(p?"Aim for a glowing frog":!m&&Pl[s]?Pl[s]:"Make 10 to splash",600,699,29)),h&&d-h>.7){r.fillStyle="#123649dd",r.beginPath(),r.roundRect(383,272,434,204,52),r.fill(),_("Pond clear!",600,323,41,"#fff595"),r.fillStyle="#ffc540",r.beginPath(),r.roundRect(429,370,342,86,44),r.fill(),_(s===Bi.length-1?"Islands ★":"Next pond ›",600,412,35);const O=3;for(let W=0;W<O;W++)M(8,600+(W-(O-1)/2)*84,249,84,Math.sin(d*3+W)*.11)}}let P=performance.now(),H=0;return{frame(U){for(H+=Math.min(.1,(U-P)/1e3),P=U;H>=Dn;)E(),H-=Dn;C()},stop(){i.remove(),g.remove()}}}var Dl=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function b0(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var rs={exports:{}};var w0=rs.exports,Ll;function R0(){return Ll||(Ll=1,(function(s,e){(function(i,r){s.exports=r()})(w0,function(){return(function(t){var i={};function r(n){if(i[n])return i[n].exports;var o=i[n]={i:n,l:!1,exports:{}};return t[n].call(o.exports,o,o.exports,r),o.l=!0,o.exports}return r.m=t,r.c=i,r.d=function(n,o,a){r.o(n,o)||Object.defineProperty(n,o,{enumerable:!0,get:a})},r.r=function(n){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(n,"__esModule",{value:!0})},r.t=function(n,o){if(o&1&&(n=r(n)),o&8||o&4&&typeof n=="object"&&n&&n.__esModule)return n;var a=Object.create(null);if(r.r(a),Object.defineProperty(a,"default",{enumerable:!0,value:n}),o&2&&typeof n!="string")for(var f in n)r.d(a,f,(function(u){return n[u]}).bind(null,f));return a},r.n=function(n){var o=n&&n.__esModule?function(){return n.default}:function(){return n};return r.d(o,"a",o),o},r.o=function(n,o){return Object.prototype.hasOwnProperty.call(n,o)},r.p="",r(r.s=20)})([(function(t,i){var r={};t.exports=r,(function(){r._baseDelta=1e3/60,r._nextId=0,r._seed=0,r._nowStartTime=+new Date,r._warnedOnce={},r._decomp=null,r.extend=function(o,a){var f,u;typeof a=="boolean"?(f=2,u=a):(f=1,u=!0);for(var c=f;c<arguments.length;c++){var d=arguments[c];if(d)for(var h in d)u&&d[h]&&d[h].constructor===Object&&(!o[h]||o[h].constructor===Object)?(o[h]=o[h]||{},r.extend(o[h],u,d[h])):o[h]=d[h]}return o},r.clone=function(o,a){return r.extend({},a,o)},r.keys=function(o){if(Object.keys)return Object.keys(o);var a=[];for(var f in o)a.push(f);return a},r.values=function(o){var a=[];if(Object.keys){for(var f=Object.keys(o),u=0;u<f.length;u++)a.push(o[f[u]]);return a}for(var c in o)a.push(o[c]);return a},r.get=function(o,a,f,u){a=a.split(".").slice(f,u);for(var c=0;c<a.length;c+=1)o=o[a[c]];return o},r.set=function(o,a,f,u,c){var d=a.split(".").slice(u,c);return r.get(o,a,0,-1)[d[d.length-1]]=f,f},r.shuffle=function(o){for(var a=o.length-1;a>0;a--){var f=Math.floor(r.random()*(a+1)),u=o[a];o[a]=o[f],o[f]=u}return o},r.choose=function(o){return o[Math.floor(r.random()*o.length)]},r.isElement=function(o){return typeof HTMLElement<"u"?o instanceof HTMLElement:!!(o&&o.nodeType&&o.nodeName)},r.isArray=function(o){return Object.prototype.toString.call(o)==="[object Array]"},r.isFunction=function(o){return typeof o=="function"},r.isPlainObject=function(o){return typeof o=="object"&&o.constructor===Object},r.isString=function(o){return toString.call(o)==="[object String]"},r.clamp=function(o,a,f){return o<a?a:o>f?f:o},r.sign=function(o){return o<0?-1:1},r.now=function(){if(typeof window<"u"&&window.performance){if(window.performance.now)return window.performance.now();if(window.performance.webkitNow)return window.performance.webkitNow()}return Date.now?Date.now():new Date-r._nowStartTime},r.random=function(o,a){return o=typeof o<"u"?o:0,a=typeof a<"u"?a:1,o+n()*(a-o)};var n=function(){return r._seed=(r._seed*9301+49297)%233280,r._seed/233280};r.colorToNumber=function(o){return o=o.replace("#",""),o.length==3&&(o=o.charAt(0)+o.charAt(0)+o.charAt(1)+o.charAt(1)+o.charAt(2)+o.charAt(2)),parseInt(o,16)},r.logLevel=1,r.log=function(){console&&r.logLevel>0&&r.logLevel<=3&&console.log.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},r.info=function(){console&&r.logLevel>0&&r.logLevel<=2&&console.info.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},r.warn=function(){console&&r.logLevel>0&&r.logLevel<=3&&console.warn.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},r.warnOnce=function(){var o=Array.prototype.slice.call(arguments).join(" ");r._warnedOnce[o]||(r.warn(o),r._warnedOnce[o]=!0)},r.deprecated=function(o,a,f){o[a]=r.chain(function(){r.warnOnce("🔅 deprecated 🔅",f)},o[a])},r.nextId=function(){return r._nextId++},r.indexOf=function(o,a){if(o.indexOf)return o.indexOf(a);for(var f=0;f<o.length;f++)if(o[f]===a)return f;return-1},r.map=function(o,a){if(o.map)return o.map(a);for(var f=[],u=0;u<o.length;u+=1)f.push(a(o[u]));return f},r.topologicalSort=function(o){var a=[],f=[],u=[];for(var c in o)!f[c]&&!u[c]&&r._topologicalSort(c,f,u,o,a);return a},r._topologicalSort=function(o,a,f,u,c){var d=u[o]||[];f[o]=!0;for(var h=0;h<d.length;h+=1){var l=d[h];f[l]||a[l]||r._topologicalSort(l,a,f,u,c)}f[o]=!1,a[o]=!0,c.push(o)},r.chain=function(){for(var o=[],a=0;a<arguments.length;a+=1){var f=arguments[a];f._chained?o.push.apply(o,f._chained):o.push(f)}var u=function(){for(var c,d=new Array(arguments.length),h=0,l=arguments.length;h<l;h++)d[h]=arguments[h];for(h=0;h<o.length;h+=1){var m=o[h].apply(c,d);typeof m<"u"&&(c=m)}return c};return u._chained=o,u},r.chainPathBefore=function(o,a,f){return r.set(o,a,r.chain(f,r.get(o,a)))},r.chainPathAfter=function(o,a,f){return r.set(o,a,r.chain(r.get(o,a),f))},r.setDecomp=function(o){r._decomp=o},r.getDecomp=function(){var o=r._decomp;try{!o&&typeof window<"u"&&(o=window.decomp),!o&&typeof Dl<"u"&&(o=Dl.decomp)}catch{o=null}return o}})()}),(function(t,i){var r={};t.exports=r,(function(){r.create=function(n){var o={min:{x:0,y:0},max:{x:0,y:0}};return n&&r.update(o,n),o},r.update=function(n,o,a){n.min.x=1/0,n.max.x=-1/0,n.min.y=1/0,n.max.y=-1/0;for(var f=0;f<o.length;f++){var u=o[f];u.x>n.max.x&&(n.max.x=u.x),u.x<n.min.x&&(n.min.x=u.x),u.y>n.max.y&&(n.max.y=u.y),u.y<n.min.y&&(n.min.y=u.y)}a&&(a.x>0?n.max.x+=a.x:n.min.x+=a.x,a.y>0?n.max.y+=a.y:n.min.y+=a.y)},r.contains=function(n,o){return o.x>=n.min.x&&o.x<=n.max.x&&o.y>=n.min.y&&o.y<=n.max.y},r.overlaps=function(n,o){return n.min.x<=o.max.x&&n.max.x>=o.min.x&&n.max.y>=o.min.y&&n.min.y<=o.max.y},r.translate=function(n,o){n.min.x+=o.x,n.max.x+=o.x,n.min.y+=o.y,n.max.y+=o.y},r.shift=function(n,o){var a=n.max.x-n.min.x,f=n.max.y-n.min.y;n.min.x=o.x,n.max.x=o.x+a,n.min.y=o.y,n.max.y=o.y+f}})()}),(function(t,i){var r={};t.exports=r,(function(){r.create=function(n,o){return{x:n||0,y:o||0}},r.clone=function(n){return{x:n.x,y:n.y}},r.magnitude=function(n){return Math.sqrt(n.x*n.x+n.y*n.y)},r.magnitudeSquared=function(n){return n.x*n.x+n.y*n.y},r.rotate=function(n,o,a){var f=Math.cos(o),u=Math.sin(o);a||(a={});var c=n.x*f-n.y*u;return a.y=n.x*u+n.y*f,a.x=c,a},r.rotateAbout=function(n,o,a,f){var u=Math.cos(o),c=Math.sin(o);f||(f={});var d=a.x+((n.x-a.x)*u-(n.y-a.y)*c);return f.y=a.y+((n.x-a.x)*c+(n.y-a.y)*u),f.x=d,f},r.normalise=function(n){var o=r.magnitude(n);return o===0?{x:0,y:0}:{x:n.x/o,y:n.y/o}},r.dot=function(n,o){return n.x*o.x+n.y*o.y},r.cross=function(n,o){return n.x*o.y-n.y*o.x},r.cross3=function(n,o,a){return(o.x-n.x)*(a.y-n.y)-(o.y-n.y)*(a.x-n.x)},r.add=function(n,o,a){return a||(a={}),a.x=n.x+o.x,a.y=n.y+o.y,a},r.sub=function(n,o,a){return a||(a={}),a.x=n.x-o.x,a.y=n.y-o.y,a},r.mult=function(n,o){return{x:n.x*o,y:n.y*o}},r.div=function(n,o){return{x:n.x/o,y:n.y/o}},r.perp=function(n,o){return o=o===!0?-1:1,{x:o*-n.y,y:o*n.x}},r.neg=function(n){return{x:-n.x,y:-n.y}},r.angle=function(n,o){return Math.atan2(o.y-n.y,o.x-n.x)},r._temp=[r.create(),r.create(),r.create(),r.create(),r.create(),r.create()]})()}),(function(t,i,r){var n={};t.exports=n;var o=r(2),a=r(0);(function(){n.create=function(f,u){for(var c=[],d=0;d<f.length;d++){var h=f[d],l={x:h.x,y:h.y,index:d,body:u,isInternal:!1};c.push(l)}return c},n.fromPath=function(f,u){var c=/L?\s*([-\d.e]+)[\s,]*([-\d.e]+)*/ig,d=[];return f.replace(c,function(h,l,m){d.push({x:parseFloat(l),y:parseFloat(m)})}),n.create(d,u)},n.centre=function(f){for(var u=n.area(f,!0),c={x:0,y:0},d,h,l,m=0;m<f.length;m++)l=(m+1)%f.length,d=o.cross(f[m],f[l]),h=o.mult(o.add(f[m],f[l]),d),c=o.add(c,h);return o.div(c,6*u)},n.mean=function(f){for(var u={x:0,y:0},c=0;c<f.length;c++)u.x+=f[c].x,u.y+=f[c].y;return o.div(u,f.length)},n.area=function(f,u){for(var c=0,d=f.length-1,h=0;h<f.length;h++)c+=(f[d].x-f[h].x)*(f[d].y+f[h].y),d=h;return u?c/2:Math.abs(c)/2},n.inertia=function(f,u){for(var c=0,d=0,h=f,l,m,g=0;g<h.length;g++)m=(g+1)%h.length,l=Math.abs(o.cross(h[m],h[g])),c+=l*(o.dot(h[m],h[m])+o.dot(h[m],h[g])+o.dot(h[g],h[g])),d+=l;return u/6*(c/d)},n.translate=function(f,u,c){c=typeof c<"u"?c:1;var d=f.length,h=u.x*c,l=u.y*c,m;for(m=0;m<d;m++)f[m].x+=h,f[m].y+=l;return f},n.rotate=function(f,u,c){if(u!==0){var d=Math.cos(u),h=Math.sin(u),l=c.x,m=c.y,g=f.length,p,v,A,b;for(b=0;b<g;b++)p=f[b],v=p.x-l,A=p.y-m,p.x=l+(v*d-A*h),p.y=m+(v*h+A*d);return f}},n.contains=function(f,u){for(var c=u.x,d=u.y,h=f.length,l=f[h-1],m,g=0;g<h;g++){if(m=f[g],(c-l.x)*(m.y-l.y)+(d-l.y)*(l.x-m.x)>0)return!1;l=m}return!0},n.scale=function(f,u,c,d){if(u===1&&c===1)return f;d=d||n.centre(f);for(var h,l,m=0;m<f.length;m++)h=f[m],l=o.sub(h,d),f[m].x=d.x+l.x*u,f[m].y=d.y+l.y*c;return f},n.chamfer=function(f,u,c,d,h){typeof u=="number"?u=[u]:u=u||[8],c=typeof c<"u"?c:-1,d=d||2,h=h||14;for(var l=[],m=0;m<f.length;m++){var g=f[m-1>=0?m-1:f.length-1],p=f[m],v=f[(m+1)%f.length],A=u[m<u.length?m:u.length-1];if(A===0){l.push(p);continue}var b=o.normalise({x:p.y-g.y,y:g.x-p.x}),T=o.normalise({x:v.y-p.y,y:p.x-v.x}),x=Math.sqrt(2*Math.pow(A,2)),y=o.mult(a.clone(b),A),S=o.normalise(o.mult(o.add(b,T),.5)),E=o.sub(p,o.mult(S,x)),M=c;c===-1&&(M=Math.pow(A,.32)*1.75),M=a.clamp(M,d,h),M%2===1&&(M+=1);for(var _=Math.acos(o.dot(b,T)),w=_/M,C=0;C<M;C++)l.push(o.add(o.rotate(y,w*C),E))}return l},n.clockwiseSort=function(f){var u=n.mean(f);return f.sort(function(c,d){return o.angle(u,c)-o.angle(u,d)}),f},n.isConvex=function(f){var u=0,c=f.length,d,h,l,m;if(c<3)return null;for(d=0;d<c;d++)if(h=(d+1)%c,l=(d+2)%c,m=(f[h].x-f[d].x)*(f[l].y-f[h].y),m-=(f[h].y-f[d].y)*(f[l].x-f[h].x),m<0?u|=1:m>0&&(u|=2),u===3)return!1;return u!==0?!0:null},n.hull=function(f){var u=[],c=[],d,h;for(f=f.slice(0),f.sort(function(l,m){var g=l.x-m.x;return g!==0?g:l.y-m.y}),h=0;h<f.length;h+=1){for(d=f[h];c.length>=2&&o.cross3(c[c.length-2],c[c.length-1],d)<=0;)c.pop();c.push(d)}for(h=f.length-1;h>=0;h-=1){for(d=f[h];u.length>=2&&o.cross3(u[u.length-2],u[u.length-1],d)<=0;)u.pop();u.push(d)}return u.pop(),c.pop(),u.concat(c)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(3),a=r(2),f=r(7),u=r(0),c=r(1),d=r(11);(function(){n._timeCorrection=!0,n._inertiaScale=4,n._nextCollidingGroupId=1,n._nextNonCollidingGroupId=-1,n._nextCategory=1,n._baseDelta=1e3/60,n.create=function(l){var m={id:u.nextId(),type:"body",label:"Body",parts:[],plugin:{},angle:0,vertices:o.fromPath("L 0 0 L 40 0 L 40 40 L 0 40"),position:{x:0,y:0},force:{x:0,y:0},torque:0,positionImpulse:{x:0,y:0},constraintImpulse:{x:0,y:0,angle:0},totalContacts:0,speed:0,angularSpeed:0,velocity:{x:0,y:0},angularVelocity:0,isSensor:!1,isStatic:!1,isSleeping:!1,motion:0,sleepThreshold:60,density:.001,restitution:0,friction:.1,frictionStatic:.5,frictionAir:.01,collisionFilter:{category:1,mask:4294967295,group:0},slop:.05,timeScale:1,render:{visible:!0,opacity:1,strokeStyle:null,fillStyle:null,lineWidth:null,sprite:{xScale:1,yScale:1,xOffset:0,yOffset:0}},events:null,bounds:null,chamfer:null,circleRadius:0,positionPrev:null,anglePrev:0,parent:null,axes:null,area:0,mass:0,inertia:0,deltaTime:16.666666666666668,_original:null},g=u.extend(m,l);return h(g,l),g},n.nextGroup=function(l){return l?n._nextNonCollidingGroupId--:n._nextCollidingGroupId++},n.nextCategory=function(){return n._nextCategory=n._nextCategory<<1,n._nextCategory};var h=function(l,m){m=m||{},n.set(l,{bounds:l.bounds||c.create(l.vertices),positionPrev:l.positionPrev||a.clone(l.position),anglePrev:l.anglePrev||l.angle,vertices:l.vertices,parts:l.parts||[l],isStatic:l.isStatic,isSleeping:l.isSleeping,parent:l.parent||l}),o.rotate(l.vertices,l.angle,l.position),d.rotate(l.axes,l.angle),c.update(l.bounds,l.vertices,l.velocity),n.set(l,{axes:m.axes||l.axes,area:m.area||l.area,mass:m.mass||l.mass,inertia:m.inertia||l.inertia});var g=l.isStatic?"#14151f":u.choose(["#f19648","#f5d259","#f55a3c","#063e7b","#ececd1"]),p=l.isStatic?"#555":"#ccc",v=l.isStatic&&l.render.fillStyle===null?1:0;l.render.fillStyle=l.render.fillStyle||g,l.render.strokeStyle=l.render.strokeStyle||p,l.render.lineWidth=l.render.lineWidth||v,l.render.sprite.xOffset+=-(l.bounds.min.x-l.position.x)/(l.bounds.max.x-l.bounds.min.x),l.render.sprite.yOffset+=-(l.bounds.min.y-l.position.y)/(l.bounds.max.y-l.bounds.min.y)};n.set=function(l,m,g){var p;typeof m=="string"&&(p=m,m={},m[p]=g);for(p in m)if(Object.prototype.hasOwnProperty.call(m,p))switch(g=m[p],p){case"isStatic":n.setStatic(l,g);break;case"isSleeping":f.set(l,g);break;case"mass":n.setMass(l,g);break;case"density":n.setDensity(l,g);break;case"inertia":n.setInertia(l,g);break;case"vertices":n.setVertices(l,g);break;case"position":n.setPosition(l,g);break;case"angle":n.setAngle(l,g);break;case"velocity":n.setVelocity(l,g);break;case"angularVelocity":n.setAngularVelocity(l,g);break;case"speed":n.setSpeed(l,g);break;case"angularSpeed":n.setAngularSpeed(l,g);break;case"parts":n.setParts(l,g);break;case"centre":n.setCentre(l,g);break;default:l[p]=g}},n.setStatic=function(l,m){for(var g=0;g<l.parts.length;g++){var p=l.parts[g];m?(p.isStatic||(p._original={restitution:p.restitution,friction:p.friction,mass:p.mass,inertia:p.inertia,density:p.density,inverseMass:p.inverseMass,inverseInertia:p.inverseInertia}),p.restitution=0,p.friction=1,p.mass=p.inertia=p.density=1/0,p.inverseMass=p.inverseInertia=0,p.positionPrev.x=p.position.x,p.positionPrev.y=p.position.y,p.anglePrev=p.angle,p.angularVelocity=0,p.speed=0,p.angularSpeed=0,p.motion=0):p._original&&(p.restitution=p._original.restitution,p.friction=p._original.friction,p.mass=p._original.mass,p.inertia=p._original.inertia,p.density=p._original.density,p.inverseMass=p._original.inverseMass,p.inverseInertia=p._original.inverseInertia,p._original=null),p.isStatic=m}},n.setMass=function(l,m){var g=l.inertia/(l.mass/6);l.inertia=g*(m/6),l.inverseInertia=1/l.inertia,l.mass=m,l.inverseMass=1/l.mass,l.density=l.mass/l.area},n.setDensity=function(l,m){n.setMass(l,m*l.area),l.density=m},n.setInertia=function(l,m){l.inertia=m,l.inverseInertia=1/l.inertia},n.setVertices=function(l,m){m[0].body===l?l.vertices=m:l.vertices=o.create(m,l),l.axes=d.fromVertices(l.vertices),l.area=o.area(l.vertices),n.setMass(l,l.density*l.area);var g=o.centre(l.vertices);o.translate(l.vertices,g,-1),n.setInertia(l,n._inertiaScale*o.inertia(l.vertices,l.mass)),o.translate(l.vertices,l.position),c.update(l.bounds,l.vertices,l.velocity)},n.setParts=function(l,m,g){var p;for(m=m.slice(0),l.parts.length=0,l.parts.push(l),l.parent=l,p=0;p<m.length;p++){var v=m[p];v!==l&&(v.parent=l,l.parts.push(v))}if(l.parts.length!==1){if(g=typeof g<"u"?g:!0,g){var A=[];for(p=0;p<m.length;p++)A=A.concat(m[p].vertices);o.clockwiseSort(A);var b=o.hull(A),T=o.centre(b);n.setVertices(l,b),o.translate(l.vertices,T)}var x=n._totalProperties(l);l.area=x.area,l.parent=l,l.position.x=x.centre.x,l.position.y=x.centre.y,l.positionPrev.x=x.centre.x,l.positionPrev.y=x.centre.y,n.setMass(l,x.mass),n.setInertia(l,x.inertia),n.setPosition(l,x.centre)}},n.setCentre=function(l,m,g){g?(l.positionPrev.x+=m.x,l.positionPrev.y+=m.y,l.position.x+=m.x,l.position.y+=m.y):(l.positionPrev.x=m.x-(l.position.x-l.positionPrev.x),l.positionPrev.y=m.y-(l.position.y-l.positionPrev.y),l.position.x=m.x,l.position.y=m.y)},n.setPosition=function(l,m,g){var p=a.sub(m,l.position);g?(l.positionPrev.x=l.position.x,l.positionPrev.y=l.position.y,l.velocity.x=p.x,l.velocity.y=p.y,l.speed=a.magnitude(p)):(l.positionPrev.x+=p.x,l.positionPrev.y+=p.y);for(var v=0;v<l.parts.length;v++){var A=l.parts[v];A.position.x+=p.x,A.position.y+=p.y,o.translate(A.vertices,p),c.update(A.bounds,A.vertices,l.velocity)}},n.setAngle=function(l,m,g){var p=m-l.angle;g?(l.anglePrev=l.angle,l.angularVelocity=p,l.angularSpeed=Math.abs(p)):l.anglePrev+=p;for(var v=0;v<l.parts.length;v++){var A=l.parts[v];A.angle+=p,o.rotate(A.vertices,p,l.position),d.rotate(A.axes,p),c.update(A.bounds,A.vertices,l.velocity),v>0&&a.rotateAbout(A.position,p,l.position,A.position)}},n.setVelocity=function(l,m){var g=l.deltaTime/n._baseDelta;l.positionPrev.x=l.position.x-m.x*g,l.positionPrev.y=l.position.y-m.y*g,l.velocity.x=(l.position.x-l.positionPrev.x)/g,l.velocity.y=(l.position.y-l.positionPrev.y)/g,l.speed=a.magnitude(l.velocity)},n.getVelocity=function(l){var m=n._baseDelta/l.deltaTime;return{x:(l.position.x-l.positionPrev.x)*m,y:(l.position.y-l.positionPrev.y)*m}},n.getSpeed=function(l){return a.magnitude(n.getVelocity(l))},n.setSpeed=function(l,m){n.setVelocity(l,a.mult(a.normalise(n.getVelocity(l)),m))},n.setAngularVelocity=function(l,m){var g=l.deltaTime/n._baseDelta;l.anglePrev=l.angle-m*g,l.angularVelocity=(l.angle-l.anglePrev)/g,l.angularSpeed=Math.abs(l.angularVelocity)},n.getAngularVelocity=function(l){return(l.angle-l.anglePrev)*n._baseDelta/l.deltaTime},n.getAngularSpeed=function(l){return Math.abs(n.getAngularVelocity(l))},n.setAngularSpeed=function(l,m){n.setAngularVelocity(l,u.sign(n.getAngularVelocity(l))*m)},n.translate=function(l,m,g){n.setPosition(l,a.add(l.position,m),g)},n.rotate=function(l,m,g,p){if(!g)n.setAngle(l,l.angle+m,p);else{var v=Math.cos(m),A=Math.sin(m),b=l.position.x-g.x,T=l.position.y-g.y;n.setPosition(l,{x:g.x+(b*v-T*A),y:g.y+(b*A+T*v)},p),n.setAngle(l,l.angle+m,p)}},n.scale=function(l,m,g,p){var v=0,A=0;p=p||l.position;for(var b=0;b<l.parts.length;b++){var T=l.parts[b];o.scale(T.vertices,m,g,p),T.axes=d.fromVertices(T.vertices),T.area=o.area(T.vertices),n.setMass(T,l.density*T.area),o.translate(T.vertices,{x:-T.position.x,y:-T.position.y}),n.setInertia(T,n._inertiaScale*o.inertia(T.vertices,T.mass)),o.translate(T.vertices,{x:T.position.x,y:T.position.y}),b>0&&(v+=T.area,A+=T.inertia),T.position.x=p.x+(T.position.x-p.x)*m,T.position.y=p.y+(T.position.y-p.y)*g,c.update(T.bounds,T.vertices,l.velocity)}l.parts.length>1&&(l.area=v,l.isStatic||(n.setMass(l,l.density*v),n.setInertia(l,A))),l.circleRadius&&(m===g?l.circleRadius*=m:l.circleRadius=null)},n.update=function(l,m){m=(typeof m<"u"?m:1e3/60)*l.timeScale;var g=m*m,p=n._timeCorrection?m/(l.deltaTime||m):1,v=1-l.frictionAir*(m/u._baseDelta),A=(l.position.x-l.positionPrev.x)*p,b=(l.position.y-l.positionPrev.y)*p;l.velocity.x=A*v+l.force.x/l.mass*g,l.velocity.y=b*v+l.force.y/l.mass*g,l.positionPrev.x=l.position.x,l.positionPrev.y=l.position.y,l.position.x+=l.velocity.x,l.position.y+=l.velocity.y,l.deltaTime=m,l.angularVelocity=(l.angle-l.anglePrev)*v*p+l.torque/l.inertia*g,l.anglePrev=l.angle,l.angle+=l.angularVelocity;for(var T=0;T<l.parts.length;T++){var x=l.parts[T];o.translate(x.vertices,l.velocity),T>0&&(x.position.x+=l.velocity.x,x.position.y+=l.velocity.y),l.angularVelocity!==0&&(o.rotate(x.vertices,l.angularVelocity,l.position),d.rotate(x.axes,l.angularVelocity),T>0&&a.rotateAbout(x.position,l.angularVelocity,l.position,x.position)),c.update(x.bounds,x.vertices,l.velocity)}},n.updateVelocities=function(l){var m=n._baseDelta/l.deltaTime,g=l.velocity;g.x=(l.position.x-l.positionPrev.x)*m,g.y=(l.position.y-l.positionPrev.y)*m,l.speed=Math.sqrt(g.x*g.x+g.y*g.y),l.angularVelocity=(l.angle-l.anglePrev)*m,l.angularSpeed=Math.abs(l.angularVelocity)},n.applyForce=function(l,m,g){var p={x:m.x-l.position.x,y:m.y-l.position.y};l.force.x+=g.x,l.force.y+=g.y,l.torque+=p.x*g.y-p.y*g.x},n._totalProperties=function(l){for(var m={mass:0,area:0,inertia:0,centre:{x:0,y:0}},g=l.parts.length===1?0:1;g<l.parts.length;g++){var p=l.parts[g],v=p.mass!==1/0?p.mass:1;m.mass+=v,m.area+=p.area,m.inertia+=p.inertia,m.centre=a.add(m.centre,a.mult(p.position,v))}return m.centre=a.div(m.centre,m.mass),m}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(0);(function(){n.on=function(a,f,u){for(var c=f.split(" "),d,h=0;h<c.length;h++)d=c[h],a.events=a.events||{},a.events[d]=a.events[d]||[],a.events[d].push(u);return u},n.off=function(a,f,u){if(!f){a.events={};return}typeof f=="function"&&(u=f,f=o.keys(a.events).join(" "));for(var c=f.split(" "),d=0;d<c.length;d++){var h=a.events[c[d]],l=[];if(u&&h)for(var m=0;m<h.length;m++)h[m]!==u&&l.push(h[m]);a.events[c[d]]=l}},n.trigger=function(a,f,u){var c,d,h,l,m=a.events;if(m&&o.keys(m).length>0){u||(u={}),c=f.split(" ");for(var g=0;g<c.length;g++)if(d=c[g],h=m[d],h){l=o.clone(u,!1),l.name=d,l.source=a;for(var p=0;p<h.length;p++)h[p].apply(a,[l])}}}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(5),a=r(0),f=r(1),u=r(4);(function(){n.create=function(c){return a.extend({id:a.nextId(),type:"composite",parent:null,isModified:!1,bodies:[],constraints:[],composites:[],label:"Composite",plugin:{},cache:{allBodies:null,allConstraints:null,allComposites:null}},c)},n.setModified=function(c,d,h,l){if(c.isModified=d,d&&c.cache&&(c.cache.allBodies=null,c.cache.allConstraints=null,c.cache.allComposites=null),h&&c.parent&&n.setModified(c.parent,d,h,l),l)for(var m=0;m<c.composites.length;m++){var g=c.composites[m];n.setModified(g,d,h,l)}},n.add=function(c,d){var h=[].concat(d);o.trigger(c,"beforeAdd",{object:d});for(var l=0;l<h.length;l++){var m=h[l];switch(m.type){case"body":if(m.parent!==m){a.warn("Composite.add: skipped adding a compound body part (you must add its parent instead)");break}n.addBody(c,m);break;case"constraint":n.addConstraint(c,m);break;case"composite":n.addComposite(c,m);break;case"mouseConstraint":n.addConstraint(c,m.constraint);break}}return o.trigger(c,"afterAdd",{object:d}),c},n.remove=function(c,d,h){var l=[].concat(d);o.trigger(c,"beforeRemove",{object:d});for(var m=0;m<l.length;m++){var g=l[m];switch(g.type){case"body":n.removeBody(c,g,h);break;case"constraint":n.removeConstraint(c,g,h);break;case"composite":n.removeComposite(c,g,h);break;case"mouseConstraint":n.removeConstraint(c,g.constraint);break}}return o.trigger(c,"afterRemove",{object:d}),c},n.addComposite=function(c,d){return c.composites.push(d),d.parent=c,n.setModified(c,!0,!0,!1),c},n.removeComposite=function(c,d,h){var l=a.indexOf(c.composites,d);if(l!==-1){var m=n.allBodies(d);n.removeCompositeAt(c,l);for(var g=0;g<m.length;g++)m[g].sleepCounter=0}if(h)for(var g=0;g<c.composites.length;g++)n.removeComposite(c.composites[g],d,!0);return c},n.removeCompositeAt=function(c,d){return c.composites.splice(d,1),n.setModified(c,!0,!0,!1),c},n.addBody=function(c,d){return c.bodies.push(d),n.setModified(c,!0,!0,!1),c},n.removeBody=function(c,d,h){var l=a.indexOf(c.bodies,d);if(l!==-1&&(n.removeBodyAt(c,l),d.sleepCounter=0),h)for(var m=0;m<c.composites.length;m++)n.removeBody(c.composites[m],d,!0);return c},n.removeBodyAt=function(c,d){return c.bodies.splice(d,1),n.setModified(c,!0,!0,!1),c},n.addConstraint=function(c,d){return c.constraints.push(d),n.setModified(c,!0,!0,!1),c},n.removeConstraint=function(c,d,h){var l=a.indexOf(c.constraints,d);if(l!==-1&&n.removeConstraintAt(c,l),h)for(var m=0;m<c.composites.length;m++)n.removeConstraint(c.composites[m],d,!0);return c},n.removeConstraintAt=function(c,d){return c.constraints.splice(d,1),n.setModified(c,!0,!0,!1),c},n.clear=function(c,d,h){if(h)for(var l=0;l<c.composites.length;l++)n.clear(c.composites[l],d,!0);return d?c.bodies=c.bodies.filter(function(m){return m.isStatic}):c.bodies.length=0,c.constraints.length=0,c.composites.length=0,n.setModified(c,!0,!0,!1),c},n.allBodies=function(c){if(c.cache&&c.cache.allBodies)return c.cache.allBodies;for(var d=[].concat(c.bodies),h=0;h<c.composites.length;h++)d=d.concat(n.allBodies(c.composites[h]));return c.cache&&(c.cache.allBodies=d),d},n.allConstraints=function(c){if(c.cache&&c.cache.allConstraints)return c.cache.allConstraints;for(var d=[].concat(c.constraints),h=0;h<c.composites.length;h++)d=d.concat(n.allConstraints(c.composites[h]));return c.cache&&(c.cache.allConstraints=d),d},n.allComposites=function(c){if(c.cache&&c.cache.allComposites)return c.cache.allComposites;for(var d=[].concat(c.composites),h=0;h<c.composites.length;h++)d=d.concat(n.allComposites(c.composites[h]));return c.cache&&(c.cache.allComposites=d),d},n.get=function(c,d,h){var l,m;switch(h){case"body":l=n.allBodies(c);break;case"constraint":l=n.allConstraints(c);break;case"composite":l=n.allComposites(c).concat(c);break}return l?(m=l.filter(function(g){return g.id.toString()===d.toString()}),m.length===0?null:m[0]):null},n.move=function(c,d,h){return n.remove(c,d),n.add(h,d),c},n.rebase=function(c){for(var d=n.allBodies(c).concat(n.allConstraints(c)).concat(n.allComposites(c)),h=0;h<d.length;h++)d[h].id=a.nextId();return c},n.translate=function(c,d,h){for(var l=h?n.allBodies(c):c.bodies,m=0;m<l.length;m++)u.translate(l[m],d);return c},n.rotate=function(c,d,h,l){for(var m=Math.cos(d),g=Math.sin(d),p=l?n.allBodies(c):c.bodies,v=0;v<p.length;v++){var A=p[v],b=A.position.x-h.x,T=A.position.y-h.y;u.setPosition(A,{x:h.x+(b*m-T*g),y:h.y+(b*g+T*m)}),u.rotate(A,d)}return c},n.scale=function(c,d,h,l,m){for(var g=m?n.allBodies(c):c.bodies,p=0;p<g.length;p++){var v=g[p],A=v.position.x-l.x,b=v.position.y-l.y;u.setPosition(v,{x:l.x+A*d,y:l.y+b*h}),u.scale(v,d,h)}return c},n.bounds=function(c){for(var d=n.allBodies(c),h=[],l=0;l<d.length;l+=1){var m=d[l];h.push(m.bounds.min,m.bounds.max)}return f.create(h)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(4),a=r(5),f=r(0);(function(){n._motionWakeThreshold=.18,n._motionSleepThreshold=.08,n._minBias=.9,n.update=function(u,c){for(var d=c/f._baseDelta,h=n._motionSleepThreshold,l=0;l<u.length;l++){var m=u[l],g=o.getSpeed(m),p=o.getAngularSpeed(m),v=g*g+p*p;if(m.force.x!==0||m.force.y!==0){n.set(m,!1);continue}var A=Math.min(m.motion,v),b=Math.max(m.motion,v);m.motion=n._minBias*A+(1-n._minBias)*b,m.sleepThreshold>0&&m.motion<h?(m.sleepCounter+=1,m.sleepCounter>=m.sleepThreshold/d&&n.set(m,!0)):m.sleepCounter>0&&(m.sleepCounter-=1)}},n.afterCollisions=function(u){for(var c=n._motionSleepThreshold,d=0;d<u.length;d++){var h=u[d];if(h.isActive){var l=h.collision,m=l.bodyA.parent,g=l.bodyB.parent;if(!(m.isSleeping&&g.isSleeping||m.isStatic||g.isStatic)&&(m.isSleeping||g.isSleeping)){var p=m.isSleeping&&!m.isStatic?m:g,v=p===m?g:m;!p.isStatic&&v.motion>c&&n.set(p,!1)}}}},n.set=function(u,c){var d=u.isSleeping;c?(u.isSleeping=!0,u.sleepCounter=u.sleepThreshold,u.positionImpulse.x=0,u.positionImpulse.y=0,u.positionPrev.x=u.position.x,u.positionPrev.y=u.position.y,u.anglePrev=u.angle,u.speed=0,u.angularSpeed=0,u.motion=0,d||a.trigger(u,"sleepStart")):(u.isSleeping=!1,u.sleepCounter=0,d&&a.trigger(u,"sleepEnd"))}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(3),a=r(9);(function(){var f=[],u={overlap:0,axis:null},c={overlap:0,axis:null};n.create=function(d,h){return{pair:null,collided:!1,bodyA:d,bodyB:h,parentA:d.parent,parentB:h.parent,depth:0,normal:{x:0,y:0},tangent:{x:0,y:0},penetration:{x:0,y:0},supports:[null,null],supportCount:0}},n.collides=function(d,h,l){if(n._overlapAxes(u,d.vertices,h.vertices,d.axes),u.overlap<=0||(n._overlapAxes(c,h.vertices,d.vertices,h.axes),c.overlap<=0))return null;var m=l&&l.table[a.id(d,h)],g;m?g=m.collision:(g=n.create(d,h),g.collided=!0,g.bodyA=d.id<h.id?d:h,g.bodyB=d.id<h.id?h:d,g.parentA=g.bodyA.parent,g.parentB=g.bodyB.parent),d=g.bodyA,h=g.bodyB;var p;u.overlap<c.overlap?p=u:p=c;var v=g.normal,A=g.tangent,b=g.penetration,T=g.supports,x=p.overlap,y=p.axis,S=y.x,E=y.y,M=h.position.x-d.position.x,_=h.position.y-d.position.y;S*M+E*_>=0&&(S=-S,E=-E),v.x=S,v.y=E,A.x=-E,A.y=S,b.x=S*x,b.y=E*x,g.depth=x;var w=n._findSupports(d,h,v,1),C=0;if(o.contains(d.vertices,w[0])&&(T[C++]=w[0]),o.contains(d.vertices,w[1])&&(T[C++]=w[1]),C<2){var P=n._findSupports(h,d,v,-1);o.contains(h.vertices,P[0])&&(T[C++]=P[0]),C<2&&o.contains(h.vertices,P[1])&&(T[C++]=P[1])}return C===0&&(T[C++]=w[0]),g.supportCount=C,g},n._overlapAxes=function(d,h,l,m){var g=h.length,p=l.length,v=h[0].x,A=h[0].y,b=l[0].x,T=l[0].y,x=m.length,y=Number.MAX_VALUE,S=0,E,M,_,w,C,P;for(C=0;C<x;C++){var H=m[C],U=H.x,B=H.y,I=v*U+A*B,N=b*U+T*B,O=I,W=N;for(P=1;P<g;P+=1)w=h[P].x*U+h[P].y*B,w>O?O=w:w<I&&(I=w);for(P=1;P<p;P+=1)w=l[P].x*U+l[P].y*B,w>W?W=w:w<N&&(N=w);if(M=O-N,_=W-I,E=M<_?M:_,E<y&&(y=E,S=C,E<=0))break}d.axis=m[S],d.overlap=y},n._findSupports=function(d,h,l,m){var g=h.vertices,p=g.length,v=d.position.x,A=d.position.y,b=l.x*m,T=l.y*m,x=g[0],y=x,S=b*(v-y.x)+T*(A-y.y),E,M,_;for(_=1;_<p;_+=1)y=g[_],M=b*(v-y.x)+T*(A-y.y),M<S&&(S=M,x=y);return E=g[(p+x.index-1)%p],S=b*(v-E.x)+T*(A-E.y),y=g[(x.index+1)%p],b*(v-y.x)+T*(A-y.y)<S?(f[0]=x,f[1]=y,f):(f[0]=x,f[1]=E,f)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(16);(function(){n.create=function(a,f){var u=a.bodyA,c=a.bodyB,d={id:n.id(u,c),bodyA:u,bodyB:c,collision:a,contacts:[o.create(),o.create()],contactCount:0,separation:0,isActive:!0,isSensor:u.isSensor||c.isSensor,timeCreated:f,timeUpdated:f,inverseMass:0,friction:0,frictionStatic:0,restitution:0,slop:0};return n.update(d,a,f),d},n.update=function(a,f,u){var c=f.supports,d=f.supportCount,h=a.contacts,l=f.parentA,m=f.parentB;a.isActive=!0,a.timeUpdated=u,a.collision=f,a.separation=f.depth,a.inverseMass=l.inverseMass+m.inverseMass,a.friction=l.friction<m.friction?l.friction:m.friction,a.frictionStatic=l.frictionStatic>m.frictionStatic?l.frictionStatic:m.frictionStatic,a.restitution=l.restitution>m.restitution?l.restitution:m.restitution,a.slop=l.slop>m.slop?l.slop:m.slop,a.contactCount=d,f.pair=a;var g=c[0],p=h[0],v=c[1],A=h[1];(A.vertex===g||p.vertex===v)&&(h[1]=p,h[0]=p=A,A=h[1]),p.vertex=g,A.vertex=v},n.setActive=function(a,f,u){f?(a.isActive=!0,a.timeUpdated=u):(a.isActive=!1,a.contactCount=0)},n.id=function(a,f){return a.id<f.id?a.id.toString(36)+":"+f.id.toString(36):f.id.toString(36)+":"+a.id.toString(36)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(3),a=r(2),f=r(7),u=r(1),c=r(11),d=r(0);(function(){n._warming=.4,n._torqueDampen=1,n._minLength=1e-6,n.create=function(h){var l=h;l.bodyA&&!l.pointA&&(l.pointA={x:0,y:0}),l.bodyB&&!l.pointB&&(l.pointB={x:0,y:0});var m=l.bodyA?a.add(l.bodyA.position,l.pointA):l.pointA,g=l.bodyB?a.add(l.bodyB.position,l.pointB):l.pointB,p=a.magnitude(a.sub(m,g));l.length=typeof l.length<"u"?l.length:p,l.id=l.id||d.nextId(),l.label=l.label||"Constraint",l.type="constraint",l.stiffness=l.stiffness||(l.length>0?1:.7),l.damping=l.damping||0,l.angularStiffness=l.angularStiffness||0,l.angleA=l.bodyA?l.bodyA.angle:l.angleA,l.angleB=l.bodyB?l.bodyB.angle:l.angleB,l.plugin={};var v={visible:!0,lineWidth:2,strokeStyle:"#ffffff",type:"line",anchors:!0};return l.length===0&&l.stiffness>.1?(v.type="pin",v.anchors=!1):l.stiffness<.9&&(v.type="spring"),l.render=d.extend(v,l.render),l},n.preSolveAll=function(h){for(var l=0;l<h.length;l+=1){var m=h[l],g=m.constraintImpulse;m.isStatic||g.x===0&&g.y===0&&g.angle===0||(m.position.x+=g.x,m.position.y+=g.y,m.angle+=g.angle)}},n.solveAll=function(h,l){for(var m=d.clamp(l/d._baseDelta,0,1),g=0;g<h.length;g+=1){var p=h[g],v=!p.bodyA||p.bodyA&&p.bodyA.isStatic,A=!p.bodyB||p.bodyB&&p.bodyB.isStatic;(v||A)&&n.solve(h[g],m)}for(g=0;g<h.length;g+=1)p=h[g],v=!p.bodyA||p.bodyA&&p.bodyA.isStatic,A=!p.bodyB||p.bodyB&&p.bodyB.isStatic,!v&&!A&&n.solve(h[g],m)},n.solve=function(h,l){var m=h.bodyA,g=h.bodyB,p=h.pointA,v=h.pointB;if(!(!m&&!g)){m&&!m.isStatic&&(a.rotate(p,m.angle-h.angleA,p),h.angleA=m.angle),g&&!g.isStatic&&(a.rotate(v,g.angle-h.angleB,v),h.angleB=g.angle);var A=p,b=v;if(m&&(A=a.add(m.position,p)),g&&(b=a.add(g.position,v)),!(!A||!b)){var T=a.sub(A,b),x=a.magnitude(T);x<n._minLength&&(x=n._minLength);var y=(x-h.length)/x,S=h.stiffness>=1||h.length===0,E=S?h.stiffness*l:h.stiffness*l*l,M=h.damping*l,_=a.mult(T,y*E),w=(m?m.inverseMass:0)+(g?g.inverseMass:0),C=(m?m.inverseInertia:0)+(g?g.inverseInertia:0),P=w+C,H,U,B,I,N;if(M>0){var O=a.create();B=a.div(T,x),N=a.sub(g&&a.sub(g.position,g.positionPrev)||O,m&&a.sub(m.position,m.positionPrev)||O),I=a.dot(B,N)}m&&!m.isStatic&&(U=m.inverseMass/w,m.constraintImpulse.x-=_.x*U,m.constraintImpulse.y-=_.y*U,m.position.x-=_.x*U,m.position.y-=_.y*U,M>0&&(m.positionPrev.x-=M*B.x*I*U,m.positionPrev.y-=M*B.y*I*U),H=a.cross(p,_)/P*n._torqueDampen*m.inverseInertia*(1-h.angularStiffness),m.constraintImpulse.angle-=H,m.angle-=H),g&&!g.isStatic&&(U=g.inverseMass/w,g.constraintImpulse.x+=_.x*U,g.constraintImpulse.y+=_.y*U,g.position.x+=_.x*U,g.position.y+=_.y*U,M>0&&(g.positionPrev.x+=M*B.x*I*U,g.positionPrev.y+=M*B.y*I*U),H=a.cross(v,_)/P*n._torqueDampen*g.inverseInertia*(1-h.angularStiffness),g.constraintImpulse.angle+=H,g.angle+=H)}}},n.postSolveAll=function(h){for(var l=0;l<h.length;l++){var m=h[l],g=m.constraintImpulse;if(!(m.isStatic||g.x===0&&g.y===0&&g.angle===0)){f.set(m,!1);for(var p=0;p<m.parts.length;p++){var v=m.parts[p];o.translate(v.vertices,g),p>0&&(v.position.x+=g.x,v.position.y+=g.y),g.angle!==0&&(o.rotate(v.vertices,g.angle,m.position),c.rotate(v.axes,g.angle),p>0&&a.rotateAbout(v.position,g.angle,m.position,v.position)),u.update(v.bounds,v.vertices,m.velocity)}g.angle*=n._warming,g.x*=n._warming,g.y*=n._warming}}},n.pointAWorld=function(h){return{x:(h.bodyA?h.bodyA.position.x:0)+(h.pointA?h.pointA.x:0),y:(h.bodyA?h.bodyA.position.y:0)+(h.pointA?h.pointA.y:0)}},n.pointBWorld=function(h){return{x:(h.bodyB?h.bodyB.position.x:0)+(h.pointB?h.pointB.x:0),y:(h.bodyB?h.bodyB.position.y:0)+(h.pointB?h.pointB.y:0)}},n.currentLength=function(h){var l=(h.bodyA?h.bodyA.position.x:0)+(h.pointA?h.pointA.x:0),m=(h.bodyA?h.bodyA.position.y:0)+(h.pointA?h.pointA.y:0),g=(h.bodyB?h.bodyB.position.x:0)+(h.pointB?h.pointB.x:0),p=(h.bodyB?h.bodyB.position.y:0)+(h.pointB?h.pointB.y:0),v=l-g,A=m-p;return Math.sqrt(v*v+A*A)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(2),a=r(0);(function(){n.fromVertices=function(f){for(var u={},c=0;c<f.length;c++){var d=(c+1)%f.length,h=o.normalise({x:f[d].y-f[c].y,y:f[c].x-f[d].x}),l=h.y===0?1/0:h.x/h.y;l=l.toFixed(3).toString(),u[l]=h}return a.values(u)},n.rotate=function(f,u){if(u!==0)for(var c=Math.cos(u),d=Math.sin(u),h=0;h<f.length;h++){var l=f[h],m;m=l.x*c-l.y*d,l.y=l.x*d+l.y*c,l.x=m}}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(3),a=r(0),f=r(4),u=r(1),c=r(2);(function(){n.rectangle=function(d,h,l,m,g){g=g||{};var p={label:"Rectangle Body",position:{x:d,y:h},vertices:o.fromPath("L 0 0 L "+l+" 0 L "+l+" "+m+" L 0 "+m)};if(g.chamfer){var v=g.chamfer;p.vertices=o.chamfer(p.vertices,v.radius,v.quality,v.qualityMin,v.qualityMax),delete g.chamfer}return f.create(a.extend({},p,g))},n.trapezoid=function(d,h,l,m,g,p){p=p||{},g>=1&&a.warn("Bodies.trapezoid: slope parameter must be < 1."),g*=.5;var v=(1-g*2)*l,A=l*g,b=A+v,T=b+A,x;g<.5?x="L 0 0 L "+A+" "+-m+" L "+b+" "+-m+" L "+T+" 0":x="L 0 0 L "+b+" "+-m+" L "+T+" 0";var y={label:"Trapezoid Body",position:{x:d,y:h},vertices:o.fromPath(x)};if(p.chamfer){var S=p.chamfer;y.vertices=o.chamfer(y.vertices,S.radius,S.quality,S.qualityMin,S.qualityMax),delete p.chamfer}return f.create(a.extend({},y,p))},n.circle=function(d,h,l,m,g){m=m||{};var p={label:"Circle Body",circleRadius:l};g=g||25;var v=Math.ceil(Math.max(10,Math.min(g,l)));return v%2===1&&(v+=1),n.polygon(d,h,v,l,a.extend({},p,m))},n.polygon=function(d,h,l,m,g){if(g=g||{},l<3)return n.circle(d,h,m,g);for(var p=2*Math.PI/l,v="",A=p*.5,b=0;b<l;b+=1){var T=A+b*p,x=Math.cos(T)*m,y=Math.sin(T)*m;v+="L "+x.toFixed(3)+" "+y.toFixed(3)+" "}var S={label:"Polygon Body",position:{x:d,y:h},vertices:o.fromPath(v)};if(g.chamfer){var E=g.chamfer;S.vertices=o.chamfer(S.vertices,E.radius,E.quality,E.qualityMin,E.qualityMax),delete g.chamfer}return f.create(a.extend({},S,g))},n.fromVertices=function(d,h,l,m,g,p,v,A){var b=a.getDecomp(),T,x,y,S,E,M,_,w,C,P,H;for(T=!!(b&&b.quickDecomp),m=m||{},y=[],g=typeof g<"u"?g:!1,p=typeof p<"u"?p:.01,v=typeof v<"u"?v:10,A=typeof A<"u"?A:.01,a.isArray(l[0])||(l=[l]),P=0;P<l.length;P+=1)if(M=l[P],S=o.isConvex(M),E=!S,E&&!T&&a.warnOnce("Bodies.fromVertices: Install the 'poly-decomp' library and use Common.setDecomp or provide 'decomp' as a global to decompose concave vertices."),S||!T)S?M=o.clockwiseSort(M):M=o.hull(M),y.push({position:{x:d,y:h},vertices:M});else{var U=M.map(function($){return[$.x,$.y]});b.makeCCW(U),p!==!1&&b.removeCollinearPoints(U,p),A!==!1&&b.removeDuplicatePoints&&b.removeDuplicatePoints(U,A);var B=b.quickDecomp(U);for(_=0;_<B.length;_++){var I=B[_],N=I.map(function($){return{x:$[0],y:$[1]}});v>0&&o.area(N)<v||y.push({position:o.centre(N),vertices:N})}}for(_=0;_<y.length;_++)y[_]=f.create(a.extend(y[_],m));if(g){var O=5;for(_=0;_<y.length;_++){var W=y[_];for(w=_+1;w<y.length;w++){var G=y[w];if(u.overlaps(W.bounds,G.bounds)){var j=W.vertices,ae=G.vertices;for(C=0;C<W.vertices.length;C++)for(H=0;H<G.vertices.length;H++){var ve=c.magnitudeSquared(c.sub(j[(C+1)%j.length],ae[H])),be=c.magnitudeSquared(c.sub(j[C],ae[(H+1)%ae.length]));ve<O&&be<O&&(j[C].isInternal=!0,ae[H].isInternal=!0)}}}}}return y.length>1?(x=f.create(a.extend({parts:y.slice(0)},m)),f.setPosition(x,{x:d,y:h}),x):y[0]}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(0),a=r(8);(function(){n.create=function(f){var u={bodies:[],collisions:[],pairs:null};return o.extend(u,f)},n.setBodies=function(f,u){f.bodies=u.slice(0)},n.clear=function(f){f.bodies=[],f.collisions=[]},n.collisions=function(f){var u=f.pairs,c=f.bodies,d=c.length,h=n.canCollide,l=a.collides,m=f.collisions,g=0,p,v;for(c.sort(n._compareBoundsX),p=0;p<d;p++){var A=c[p],b=A.bounds,T=A.bounds.max.x,x=A.bounds.max.y,y=A.bounds.min.y,S=A.isStatic||A.isSleeping,E=A.parts.length,M=E===1;for(v=p+1;v<d;v++){var _=c[v],w=_.bounds;if(w.min.x>T)break;if(!(x<w.min.y||y>w.max.y)&&!(S&&(_.isStatic||_.isSleeping))&&h(A.collisionFilter,_.collisionFilter)){var C=_.parts.length;if(M&&C===1){var P=l(A,_,u);P&&(m[g++]=P)}else for(var H=E>1?1:0,U=C>1?1:0,B=H;B<E;B++)for(var I=A.parts[B],b=I.bounds,N=U;N<C;N++){var O=_.parts[N],w=O.bounds;if(!(b.min.x>w.max.x||b.max.x<w.min.x||b.max.y<w.min.y||b.min.y>w.max.y)){var P=l(I,O,u);P&&(m[g++]=P)}}}}}return m.length!==g&&(m.length=g),m},n.canCollide=function(f,u){return f.group===u.group&&f.group!==0?f.group>0:(f.mask&u.category)!==0&&(u.mask&f.category)!==0},n._compareBoundsX=function(f,u){return f.bounds.min.x-u.bounds.min.x}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(0);(function(){n.create=function(a){var f={};return a||o.log("Mouse.create: element was undefined, defaulting to document.body","warn"),f.element=a||document.body,f.absolute={x:0,y:0},f.position={x:0,y:0},f.mousedownPosition={x:0,y:0},f.mouseupPosition={x:0,y:0},f.offset={x:0,y:0},f.scale={x:1,y:1},f.wheelDelta=0,f.button=-1,f.pixelRatio=parseInt(f.element.getAttribute("data-pixel-ratio"),10)||1,f.sourceEvents={mousemove:null,mousedown:null,mouseup:null,mousewheel:null},f.mousemove=function(u){var c=n._getRelativeMousePosition(u,f.element,f.pixelRatio),d=u.changedTouches;d&&(f.button=0,u.preventDefault()),f.absolute.x=c.x,f.absolute.y=c.y,f.position.x=f.absolute.x*f.scale.x+f.offset.x,f.position.y=f.absolute.y*f.scale.y+f.offset.y,f.sourceEvents.mousemove=u},f.mousedown=function(u){var c=n._getRelativeMousePosition(u,f.element,f.pixelRatio),d=u.changedTouches;d?(f.button=0,u.preventDefault()):f.button=u.button,f.absolute.x=c.x,f.absolute.y=c.y,f.position.x=f.absolute.x*f.scale.x+f.offset.x,f.position.y=f.absolute.y*f.scale.y+f.offset.y,f.mousedownPosition.x=f.position.x,f.mousedownPosition.y=f.position.y,f.sourceEvents.mousedown=u},f.mouseup=function(u){var c=n._getRelativeMousePosition(u,f.element,f.pixelRatio),d=u.changedTouches;d&&u.preventDefault(),f.button=-1,f.absolute.x=c.x,f.absolute.y=c.y,f.position.x=f.absolute.x*f.scale.x+f.offset.x,f.position.y=f.absolute.y*f.scale.y+f.offset.y,f.mouseupPosition.x=f.position.x,f.mouseupPosition.y=f.position.y,f.sourceEvents.mouseup=u},f.mousewheel=function(u){f.wheelDelta=Math.max(-1,Math.min(1,u.wheelDelta||-u.detail)),u.preventDefault(),f.sourceEvents.mousewheel=u},n.setElement(f,f.element),f},n.setElement=function(a,f){a.element=f,f.addEventListener("mousemove",a.mousemove,{passive:!0}),f.addEventListener("mousedown",a.mousedown,{passive:!0}),f.addEventListener("mouseup",a.mouseup,{passive:!0}),f.addEventListener("wheel",a.mousewheel,{passive:!1}),f.addEventListener("touchmove",a.mousemove,{passive:!1}),f.addEventListener("touchstart",a.mousedown,{passive:!1}),f.addEventListener("touchend",a.mouseup,{passive:!1})},n.clearSourceEvents=function(a){a.sourceEvents.mousemove=null,a.sourceEvents.mousedown=null,a.sourceEvents.mouseup=null,a.sourceEvents.mousewheel=null,a.wheelDelta=0},n.setOffset=function(a,f){a.offset.x=f.x,a.offset.y=f.y,a.position.x=a.absolute.x*a.scale.x+a.offset.x,a.position.y=a.absolute.y*a.scale.y+a.offset.y},n.setScale=function(a,f){a.scale.x=f.x,a.scale.y=f.y,a.position.x=a.absolute.x*a.scale.x+a.offset.x,a.position.y=a.absolute.y*a.scale.y+a.offset.y},n._getRelativeMousePosition=function(a,f,u){var c=f.getBoundingClientRect(),d=document.documentElement||document.body.parentNode||document.body,h=window.pageXOffset!==void 0?window.pageXOffset:d.scrollLeft,l=window.pageYOffset!==void 0?window.pageYOffset:d.scrollTop,m=a.changedTouches,g,p;return m?(g=m[0].pageX-c.left-h,p=m[0].pageY-c.top-l):(g=a.pageX-c.left-h,p=a.pageY-c.top-l),{x:g/(f.clientWidth/(f.width||f.clientWidth)*u),y:p/(f.clientHeight/(f.height||f.clientHeight)*u)}}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(0);(function(){n._registry={},n.register=function(a){if(n.isPlugin(a)||o.warn("Plugin.register:",n.toString(a),"does not implement all required fields."),a.name in n._registry){var f=n._registry[a.name],u=n.versionParse(a.version).number,c=n.versionParse(f.version).number;u>c?(o.warn("Plugin.register:",n.toString(f),"was upgraded to",n.toString(a)),n._registry[a.name]=a):u<c?o.warn("Plugin.register:",n.toString(f),"can not be downgraded to",n.toString(a)):a!==f&&o.warn("Plugin.register:",n.toString(a),"is already registered to different plugin object")}else n._registry[a.name]=a;return a},n.resolve=function(a){return n._registry[n.dependencyParse(a).name]},n.toString=function(a){return typeof a=="string"?a:(a.name||"anonymous")+"@"+(a.version||a.range||"0.0.0")},n.isPlugin=function(a){return a&&a.name&&a.version&&a.install},n.isUsed=function(a,f){return a.used.indexOf(f)>-1},n.isFor=function(a,f){var u=a.for&&n.dependencyParse(a.for);return!a.for||f.name===u.name&&n.versionSatisfies(f.version,u.range)},n.use=function(a,f){if(a.uses=(a.uses||[]).concat(f||[]),a.uses.length===0){o.warn("Plugin.use:",n.toString(a),"does not specify any dependencies to install.");return}for(var u=n.dependencies(a),c=o.topologicalSort(u),d=[],h=0;h<c.length;h+=1)if(c[h]!==a.name){var l=n.resolve(c[h]);if(!l){d.push("❌ "+c[h]);continue}n.isUsed(a,l.name)||(n.isFor(l,a)||(o.warn("Plugin.use:",n.toString(l),"is for",l.for,"but installed on",n.toString(a)+"."),l._warned=!0),l.install?l.install(a):(o.warn("Plugin.use:",n.toString(l),"does not specify an install function."),l._warned=!0),l._warned?(d.push("🔶 "+n.toString(l)),delete l._warned):d.push("✅ "+n.toString(l)),a.used.push(l.name))}d.length>0&&o.info(d.join("  "))},n.dependencies=function(a,f){var u=n.dependencyParse(a),c=u.name;if(f=f||{},!(c in f)){a=n.resolve(a)||a,f[c]=o.map(a.uses||[],function(h){n.isPlugin(h)&&n.register(h);var l=n.dependencyParse(h),m=n.resolve(h);return m&&!n.versionSatisfies(m.version,l.range)?(o.warn("Plugin.dependencies:",n.toString(m),"does not satisfy",n.toString(l),"used by",n.toString(u)+"."),m._warned=!0,a._warned=!0):m||(o.warn("Plugin.dependencies:",n.toString(h),"used by",n.toString(u),"could not be resolved."),a._warned=!0),l.name});for(var d=0;d<f[c].length;d+=1)n.dependencies(f[c][d],f);return f}},n.dependencyParse=function(a){if(o.isString(a)){var f=/^[\w-]+(@(\*|[\^~]?\d+\.\d+\.\d+(-[0-9A-Za-z-+]+)?))?$/;return f.test(a)||o.warn("Plugin.dependencyParse:",a,"is not a valid dependency string."),{name:a.split("@")[0],range:a.split("@")[1]||"*"}}return{name:a.name,range:a.range||a.version}},n.versionParse=function(a){var f=/^(\*)|(\^|~|>=|>)?\s*((\d+)\.(\d+)\.(\d+))(-[0-9A-Za-z-+]+)?$/;f.test(a)||o.warn("Plugin.versionParse:",a,"is not a valid version or range.");var u=f.exec(a),c=Number(u[4]),d=Number(u[5]),h=Number(u[6]);return{isRange:!!(u[1]||u[2]),version:u[3],range:a,operator:u[1]||u[2]||"",major:c,minor:d,patch:h,parts:[c,d,h],prerelease:u[7],number:c*1e8+d*1e4+h}},n.versionSatisfies=function(a,f){f=f||"*";var u=n.versionParse(f),c=n.versionParse(a);if(u.isRange){if(u.operator==="*"||a==="*")return!0;if(u.operator===">")return c.number>u.number;if(u.operator===">=")return c.number>=u.number;if(u.operator==="~")return c.major===u.major&&c.minor===u.minor&&c.patch>=u.patch;if(u.operator==="^")return u.major>0?c.major===u.major&&c.number>=u.number:u.minor>0?c.minor===u.minor&&c.patch>=u.patch:c.patch===u.patch}return a===f||a==="*"}})()}),(function(t,i){var r={};t.exports=r,(function(){r.create=function(n){return{vertex:n,normalImpulse:0,tangentImpulse:0}}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(7),a=r(18),f=r(13),u=r(19),c=r(5),d=r(6),h=r(10),l=r(0),m=r(4);(function(){n._deltaMax=1e3/60,n.create=function(g){g=g||{};var p={positionIterations:6,velocityIterations:4,constraintIterations:2,enableSleeping:!1,events:[],plugin:{},gravity:{x:0,y:1,scale:.001},timing:{timestamp:0,timeScale:1,lastDelta:0,lastElapsed:0,lastUpdatesPerFrame:0}},v=l.extend(p,g);return v.world=g.world||d.create({label:"World"}),v.pairs=g.pairs||u.create(),v.detector=g.detector||f.create(),v.detector.pairs=v.pairs,v.grid={buckets:[]},v.world.gravity=v.gravity,v.broadphase=v.grid,v.metrics={},v},n.update=function(g,p){var v=l.now(),A=g.world,b=g.detector,T=g.pairs,x=g.timing,y=x.timestamp,S;p>n._deltaMax&&l.warnOnce("Matter.Engine.update: delta argument is recommended to be less than or equal to",n._deltaMax.toFixed(3),"ms."),p=typeof p<"u"?p:l._baseDelta,p*=x.timeScale,x.timestamp+=p,x.lastDelta=p;var E={timestamp:x.timestamp,delta:p};c.trigger(g,"beforeUpdate",E);var M=d.allBodies(A),_=d.allConstraints(A);for(A.isModified&&(f.setBodies(b,M),d.setModified(A,!1,!1,!0)),g.enableSleeping&&o.update(M,p),n._bodiesApplyGravity(M,g.gravity),p>0&&n._bodiesUpdate(M,p),c.trigger(g,"beforeSolve",E),h.preSolveAll(M),S=0;S<g.constraintIterations;S++)h.solveAll(_,p);h.postSolveAll(M);var w=f.collisions(b);u.update(T,w,y),g.enableSleeping&&o.afterCollisions(T.list),T.collisionStart.length>0&&c.trigger(g,"collisionStart",{pairs:T.collisionStart,timestamp:x.timestamp,delta:p});var C=l.clamp(20/g.positionIterations,0,1);for(a.preSolvePosition(T.list),S=0;S<g.positionIterations;S++)a.solvePosition(T.list,p,C);for(a.postSolvePosition(M),h.preSolveAll(M),S=0;S<g.constraintIterations;S++)h.solveAll(_,p);for(h.postSolveAll(M),a.preSolveVelocity(T.list),S=0;S<g.velocityIterations;S++)a.solveVelocity(T.list,p);return n._bodiesUpdateVelocities(M),T.collisionActive.length>0&&c.trigger(g,"collisionActive",{pairs:T.collisionActive,timestamp:x.timestamp,delta:p}),T.collisionEnd.length>0&&c.trigger(g,"collisionEnd",{pairs:T.collisionEnd,timestamp:x.timestamp,delta:p}),n._bodiesClearForces(M),c.trigger(g,"afterUpdate",E),g.timing.lastElapsed=l.now()-v,g},n.merge=function(g,p){if(l.extend(g,p),p.world){g.world=p.world,n.clear(g);for(var v=d.allBodies(g.world),A=0;A<v.length;A++){var b=v[A];o.set(b,!1),b.id=l.nextId()}}},n.clear=function(g){u.clear(g.pairs),f.clear(g.detector)},n._bodiesClearForces=function(g){for(var p=g.length,v=0;v<p;v++){var A=g[v];A.force.x=0,A.force.y=0,A.torque=0}},n._bodiesApplyGravity=function(g,p){var v=typeof p.scale<"u"?p.scale:.001,A=g.length;if(!(p.x===0&&p.y===0||v===0))for(var b=0;b<A;b++){var T=g[b];T.isStatic||T.isSleeping||(T.force.y+=T.mass*p.y*v,T.force.x+=T.mass*p.x*v)}},n._bodiesUpdate=function(g,p){for(var v=g.length,A=0;A<v;A++){var b=g[A];b.isStatic||b.isSleeping||m.update(b,p)}},n._bodiesUpdateVelocities=function(g){for(var p=g.length,v=0;v<p;v++)m.updateVelocities(g[v])}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(3),a=r(0),f=r(1);(function(){n._restingThresh=2,n._restingThreshTangent=Math.sqrt(6),n._positionDampen=.9,n._positionWarming=.8,n._frictionNormalMultiplier=5,n._frictionMaxStatic=Number.MAX_VALUE,n.preSolvePosition=function(u){var c,d,h,l=u.length;for(c=0;c<l;c++)d=u[c],d.isActive&&(h=d.contactCount,d.collision.parentA.totalContacts+=h,d.collision.parentB.totalContacts+=h)},n.solvePosition=function(u,c,d){var h,l,m,g,p,v,A,b,T=n._positionDampen*(d||1),x=a.clamp(c/a._baseDelta,0,1),y=u.length;for(h=0;h<y;h++)l=u[h],!(!l.isActive||l.isSensor)&&(m=l.collision,g=m.parentA,p=m.parentB,v=m.normal,l.separation=m.depth+v.x*(p.positionImpulse.x-g.positionImpulse.x)+v.y*(p.positionImpulse.y-g.positionImpulse.y));for(h=0;h<y;h++)l=u[h],!(!l.isActive||l.isSensor)&&(m=l.collision,g=m.parentA,p=m.parentB,v=m.normal,b=l.separation-l.slop*x,(g.isStatic||p.isStatic)&&(b*=2),g.isStatic||g.isSleeping||(A=T/g.totalContacts,g.positionImpulse.x+=v.x*b*A,g.positionImpulse.y+=v.y*b*A),p.isStatic||p.isSleeping||(A=T/p.totalContacts,p.positionImpulse.x-=v.x*b*A,p.positionImpulse.y-=v.y*b*A))},n.postSolvePosition=function(u){for(var c=n._positionWarming,d=u.length,h=o.translate,l=f.update,m=0;m<d;m++){var g=u[m],p=g.positionImpulse,v=p.x,A=p.y,b=g.velocity;if(g.totalContacts=0,v!==0||A!==0){for(var T=0;T<g.parts.length;T++){var x=g.parts[T];h(x.vertices,p),l(x.bounds,x.vertices,b),x.position.x+=v,x.position.y+=A}g.positionPrev.x+=v,g.positionPrev.y+=A,v*b.x+A*b.y<0?(p.x=0,p.y=0):(p.x*=c,p.y*=c)}}},n.preSolveVelocity=function(u){var c=u.length,d,h;for(d=0;d<c;d++){var l=u[d];if(!(!l.isActive||l.isSensor)){var m=l.contacts,g=l.contactCount,p=l.collision,v=p.parentA,A=p.parentB,b=p.normal,T=p.tangent;for(h=0;h<g;h++){var x=m[h],y=x.vertex,S=x.normalImpulse,E=x.tangentImpulse;if(S!==0||E!==0){var M=b.x*S+T.x*E,_=b.y*S+T.y*E;v.isStatic||v.isSleeping||(v.positionPrev.x+=M*v.inverseMass,v.positionPrev.y+=_*v.inverseMass,v.anglePrev+=v.inverseInertia*((y.x-v.position.x)*_-(y.y-v.position.y)*M)),A.isStatic||A.isSleeping||(A.positionPrev.x-=M*A.inverseMass,A.positionPrev.y-=_*A.inverseMass,A.anglePrev-=A.inverseInertia*((y.x-A.position.x)*_-(y.y-A.position.y)*M))}}}}},n.solveVelocity=function(u,c){var d=c/a._baseDelta,h=d*d,l=h*d,m=-n._restingThresh*d,g=n._restingThreshTangent,p=n._frictionNormalMultiplier*d,v=n._frictionMaxStatic,A=u.length,b,T,x,y;for(x=0;x<A;x++){var S=u[x];if(!(!S.isActive||S.isSensor)){var E=S.collision,M=E.parentA,_=E.parentB,w=E.normal.x,C=E.normal.y,P=E.tangent.x,H=E.tangent.y,U=S.inverseMass,B=S.friction*S.frictionStatic*p,I=S.contacts,N=S.contactCount,O=1/N,W=M.position.x-M.positionPrev.x,G=M.position.y-M.positionPrev.y,j=M.angle-M.anglePrev,ae=_.position.x-_.positionPrev.x,ve=_.position.y-_.positionPrev.y,be=_.angle-_.anglePrev;for(y=0;y<N;y++){var $=I[y],Z=$.vertex,re=Z.x-M.position.x,xe=Z.y-M.position.y,Ee=Z.x-_.position.x,pe=Z.y-_.position.y,Ge=W-xe*j,z=G+re*j,je=ae-pe*be,Fe=ve+Ee*be,Le=Ge-je,we=z-Fe,Ke=w*Le+C*we,_e=P*Le+H*we,Be=S.separation+Ke,lt=Math.min(Be,1);lt=Be<0?0:lt;var rt=lt*B;_e<-rt||_e>rt?(T=_e>0?_e:-_e,b=S.friction*(_e>0?1:-1)*l,b<-T?b=-T:b>T&&(b=T)):(b=_e,T=v);var D=re*C-xe*w,R=Ee*C-pe*w,F=O/(U+M.inverseInertia*D*D+_.inverseInertia*R*R),V=(1+S.restitution)*Ke*F;if(b*=F,Ke<m)$.normalImpulse=0;else{var K=$.normalImpulse;$.normalImpulse+=V,$.normalImpulse>0&&($.normalImpulse=0),V=$.normalImpulse-K}if(_e<-g||_e>g)$.tangentImpulse=0;else{var X=$.tangentImpulse;$.tangentImpulse+=b,$.tangentImpulse<-T&&($.tangentImpulse=-T),$.tangentImpulse>T&&($.tangentImpulse=T),b=$.tangentImpulse-X}var ge=w*V+P*b,ie=C*V+H*b;M.isStatic||M.isSleeping||(M.positionPrev.x+=ge*M.inverseMass,M.positionPrev.y+=ie*M.inverseMass,M.anglePrev+=(re*ie-xe*ge)*M.inverseInertia),_.isStatic||_.isSleeping||(_.positionPrev.x-=ge*_.inverseMass,_.positionPrev.y-=ie*_.inverseMass,_.anglePrev-=(Ee*ie-pe*ge)*_.inverseInertia)}}}}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(9),a=r(0);(function(){n.create=function(f){return a.extend({table:{},list:[],collisionStart:[],collisionActive:[],collisionEnd:[]},f)},n.update=function(f,u,c){var d=o.update,h=o.create,l=o.setActive,m=f.table,g=f.list,p=g.length,v=p,A=f.collisionStart,b=f.collisionEnd,T=f.collisionActive,x=u.length,y=0,S=0,E=0,M,_,w;for(w=0;w<x;w++)M=u[w],_=M.pair,_?(_.isActive&&(T[E++]=_),d(_,M,c)):(_=h(M,c),m[_.id]=_,A[y++]=_,g[v++]=_);for(v=0,p=g.length,w=0;w<p;w++)_=g[w],_.timeUpdated>=c?g[v++]=_:(l(_,!1,c),_.collision.bodyA.sleepCounter>0&&_.collision.bodyB.sleepCounter>0?g[v++]=_:(b[S++]=_,delete m[_.id]));g.length!==v&&(g.length=v),A.length!==y&&(A.length=y),b.length!==S&&(b.length=S),T.length!==E&&(T.length=E)},n.clear=function(f){return f.table={},f.list.length=0,f.collisionStart.length=0,f.collisionActive.length=0,f.collisionEnd.length=0,f}})()}),(function(t,i,r){var n=t.exports=r(21);n.Axes=r(11),n.Bodies=r(12),n.Body=r(4),n.Bounds=r(1),n.Collision=r(8),n.Common=r(0),n.Composite=r(6),n.Composites=r(22),n.Constraint=r(10),n.Contact=r(16),n.Detector=r(13),n.Engine=r(17),n.Events=r(5),n.Grid=r(23),n.Mouse=r(14),n.MouseConstraint=r(24),n.Pair=r(9),n.Pairs=r(19),n.Plugin=r(15),n.Query=r(25),n.Render=r(26),n.Resolver=r(18),n.Runner=r(27),n.SAT=r(28),n.Sleeping=r(7),n.Svg=r(29),n.Vector=r(2),n.Vertices=r(3),n.World=r(30),n.Engine.run=n.Runner.run,n.Common.deprecated(n.Engine,"run","Engine.run ➤ use Matter.Runner.run(engine) instead")}),(function(t,i,r){var n={};t.exports=n;var o=r(15),a=r(0);(function(){n.name="matter-js",n.version="0.20.0",n.uses=[],n.used=[],n.use=function(){o.use(n,Array.prototype.slice.call(arguments))},n.before=function(f,u){return f=f.replace(/^Matter./,""),a.chainPathBefore(n,f,u)},n.after=function(f,u){return f=f.replace(/^Matter./,""),a.chainPathAfter(n,f,u)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(6),a=r(10),f=r(0),u=r(4),c=r(12),d=f.deprecated;(function(){n.stack=function(h,l,m,g,p,v,A){for(var b=o.create({label:"Stack"}),T=h,x=l,y,S=0,E=0;E<g;E++){for(var M=0,_=0;_<m;_++){var w=A(T,x,_,E,y,S);if(w){var C=w.bounds.max.y-w.bounds.min.y,P=w.bounds.max.x-w.bounds.min.x;C>M&&(M=C),u.translate(w,{x:P*.5,y:C*.5}),T=w.bounds.max.x+p,o.addBody(b,w),y=w,S+=1}else T+=p}x+=M+v,T=h}return b},n.chain=function(h,l,m,g,p,v){for(var A=h.bodies,b=1;b<A.length;b++){var T=A[b-1],x=A[b],y=T.bounds.max.y-T.bounds.min.y,S=T.bounds.max.x-T.bounds.min.x,E=x.bounds.max.y-x.bounds.min.y,M=x.bounds.max.x-x.bounds.min.x,_={bodyA:T,pointA:{x:S*l,y:y*m},bodyB:x,pointB:{x:M*g,y:E*p}},w=f.extend(_,v);o.addConstraint(h,a.create(w))}return h.label+=" Chain",h},n.mesh=function(h,l,m,g,p){var v=h.bodies,A,b,T,x,y;for(A=0;A<m;A++){for(b=1;b<l;b++)T=v[b-1+A*l],x=v[b+A*l],o.addConstraint(h,a.create(f.extend({bodyA:T,bodyB:x},p)));if(A>0)for(b=0;b<l;b++)T=v[b+(A-1)*l],x=v[b+A*l],o.addConstraint(h,a.create(f.extend({bodyA:T,bodyB:x},p))),g&&b>0&&(y=v[b-1+(A-1)*l],o.addConstraint(h,a.create(f.extend({bodyA:y,bodyB:x},p)))),g&&b<l-1&&(y=v[b+1+(A-1)*l],o.addConstraint(h,a.create(f.extend({bodyA:y,bodyB:x},p))))}return h.label+=" Mesh",h},n.pyramid=function(h,l,m,g,p,v,A){return n.stack(h,l,m,g,p,v,function(b,T,x,y,S,E){var M=Math.min(g,Math.ceil(m/2)),_=S?S.bounds.max.x-S.bounds.min.x:0;if(!(y>M)){y=M-y;var w=y,C=m-1-y;if(!(x<w||x>C)){E===1&&u.translate(S,{x:(x+(m%2===1?1:-1))*_,y:0});var P=S?x*_:0;return A(h+P+x*p,T,x,y,S,E)}}})},n.newtonsCradle=function(h,l,m,g,p){for(var v=o.create({label:"Newtons Cradle"}),A=0;A<m;A++){var b=1.9,T=c.circle(h+A*(g*b),l+p,g,{inertia:1/0,restitution:1,friction:0,frictionAir:1e-4,slop:1}),x=a.create({pointA:{x:h+A*(g*b),y:l},bodyB:T});o.addBody(v,T),o.addConstraint(v,x)}return v},d(n,"newtonsCradle","Composites.newtonsCradle ➤ moved to newtonsCradle example"),n.car=function(h,l,m,g,p){var v=u.nextGroup(!0),A=20,b=-m*.5+A,T=m*.5-A,x=0,y=o.create({label:"Car"}),S=c.rectangle(h,l,m,g,{collisionFilter:{group:v},chamfer:{radius:g*.5},density:2e-4}),E=c.circle(h+b,l+x,p,{collisionFilter:{group:v},friction:.8}),M=c.circle(h+T,l+x,p,{collisionFilter:{group:v},friction:.8}),_=a.create({bodyB:S,pointB:{x:b,y:x},bodyA:E,stiffness:1,length:0}),w=a.create({bodyB:S,pointB:{x:T,y:x},bodyA:M,stiffness:1,length:0});return o.addBody(y,S),o.addBody(y,E),o.addBody(y,M),o.addConstraint(y,_),o.addConstraint(y,w),y},d(n,"car","Composites.car ➤ moved to car example"),n.softBody=function(h,l,m,g,p,v,A,b,T,x){T=f.extend({inertia:1/0},T),x=f.extend({stiffness:.2,render:{type:"line",anchors:!1}},x);var y=n.stack(h,l,m,g,p,v,function(S,E){return c.circle(S,E,b,T)});return n.mesh(y,m,g,A,x),y.label="Soft Body",y},d(n,"softBody","Composites.softBody ➤ moved to softBody and cloth examples")})()}),(function(t,i,r){var n={};t.exports=n;var o=r(9),a=r(0),f=a.deprecated;(function(){n.create=function(u){var c={buckets:{},pairs:{},pairsList:[],bucketWidth:48,bucketHeight:48};return a.extend(c,u)},n.update=function(u,c,d,h){var l,m,g,p=d.world,v=u.buckets,A,b,T=!1;for(l=0;l<c.length;l++){var x=c[l];if(!(x.isSleeping&&!h)&&!(p.bounds&&(x.bounds.max.x<p.bounds.min.x||x.bounds.min.x>p.bounds.max.x||x.bounds.max.y<p.bounds.min.y||x.bounds.min.y>p.bounds.max.y))){var y=n._getRegion(u,x);if(!x.region||y.id!==x.region.id||h){(!x.region||h)&&(x.region=y);var S=n._regionUnion(y,x.region);for(m=S.startCol;m<=S.endCol;m++)for(g=S.startRow;g<=S.endRow;g++){b=n._getBucketId(m,g),A=v[b];var E=m>=y.startCol&&m<=y.endCol&&g>=y.startRow&&g<=y.endRow,M=m>=x.region.startCol&&m<=x.region.endCol&&g>=x.region.startRow&&g<=x.region.endRow;!E&&M&&M&&A&&n._bucketRemoveBody(u,A,x),(x.region===y||E&&!M||h)&&(A||(A=n._createBucket(v,b)),n._bucketAddBody(u,A,x))}x.region=y,T=!0}}}T&&(u.pairsList=n._createActivePairsList(u))},f(n,"update","Grid.update ➤ replaced by Matter.Detector"),n.clear=function(u){u.buckets={},u.pairs={},u.pairsList=[]},f(n,"clear","Grid.clear ➤ replaced by Matter.Detector"),n._regionUnion=function(u,c){var d=Math.min(u.startCol,c.startCol),h=Math.max(u.endCol,c.endCol),l=Math.min(u.startRow,c.startRow),m=Math.max(u.endRow,c.endRow);return n._createRegion(d,h,l,m)},n._getRegion=function(u,c){var d=c.bounds,h=Math.floor(d.min.x/u.bucketWidth),l=Math.floor(d.max.x/u.bucketWidth),m=Math.floor(d.min.y/u.bucketHeight),g=Math.floor(d.max.y/u.bucketHeight);return n._createRegion(h,l,m,g)},n._createRegion=function(u,c,d,h){return{id:u+","+c+","+d+","+h,startCol:u,endCol:c,startRow:d,endRow:h}},n._getBucketId=function(u,c){return"C"+u+"R"+c},n._createBucket=function(u,c){var d=u[c]=[];return d},n._bucketAddBody=function(u,c,d){var h=u.pairs,l=o.id,m=c.length,g;for(g=0;g<m;g++){var p=c[g];if(!(d.id===p.id||d.isStatic&&p.isStatic)){var v=l(d,p),A=h[v];A?A[2]+=1:h[v]=[d,p,1]}}c.push(d)},n._bucketRemoveBody=function(u,c,d){var h=u.pairs,l=o.id,m;c.splice(a.indexOf(c,d),1);var g=c.length;for(m=0;m<g;m++){var p=h[l(d,c[m])];p&&(p[2]-=1)}},n._createActivePairsList=function(u){var c,d=u.pairs,h=a.keys(d),l=h.length,m=[],g;for(g=0;g<l;g++)c=d[h[g]],c[2]>0?m.push(c):delete d[h[g]];return m}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(3),a=r(7),f=r(14),u=r(5),c=r(13),d=r(10),h=r(6),l=r(0),m=r(1);(function(){n.create=function(g,p){var v=(g?g.mouse:null)||(p?p.mouse:null);v||(g&&g.render&&g.render.canvas?v=f.create(g.render.canvas):p&&p.element?v=f.create(p.element):(v=f.create(),l.warn("MouseConstraint.create: options.mouse was undefined, options.element was undefined, may not function as expected")));var A=d.create({label:"Mouse Constraint",pointA:v.position,pointB:{x:0,y:0},length:.01,stiffness:.1,angularStiffness:1,render:{strokeStyle:"#90EE90",lineWidth:3}}),b={type:"mouseConstraint",mouse:v,element:null,body:null,constraint:A,collisionFilter:{category:1,mask:4294967295,group:0}},T=l.extend(b,p);return u.on(g,"beforeUpdate",function(){var x=h.allBodies(g.world);n.update(T,x),n._triggerEvents(T)}),T},n.update=function(g,p){var v=g.mouse,A=g.constraint,b=g.body;if(v.button===0){if(A.bodyB)a.set(A.bodyB,!1),A.pointA=v.position;else for(var T=0;T<p.length;T++)if(b=p[T],m.contains(b.bounds,v.position)&&c.canCollide(b.collisionFilter,g.collisionFilter))for(var x=b.parts.length>1?1:0;x<b.parts.length;x++){var y=b.parts[x];if(o.contains(y.vertices,v.position)){A.pointA=v.position,A.bodyB=g.body=b,A.pointB={x:v.position.x-b.position.x,y:v.position.y-b.position.y},A.angleB=b.angle,a.set(b,!1),u.trigger(g,"startdrag",{mouse:v,body:b});break}}}else A.bodyB=g.body=null,A.pointB=null,b&&u.trigger(g,"enddrag",{mouse:v,body:b})},n._triggerEvents=function(g){var p=g.mouse,v=p.sourceEvents;v.mousemove&&u.trigger(g,"mousemove",{mouse:p}),v.mousedown&&u.trigger(g,"mousedown",{mouse:p}),v.mouseup&&u.trigger(g,"mouseup",{mouse:p}),f.clearSourceEvents(p)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(2),a=r(8),f=r(1),u=r(12),c=r(3);(function(){n.collides=function(d,h){for(var l=[],m=h.length,g=d.bounds,p=a.collides,v=f.overlaps,A=0;A<m;A++){var b=h[A],T=b.parts.length,x=T===1?0:1;if(v(b.bounds,g))for(var y=x;y<T;y++){var S=b.parts[y];if(v(S.bounds,g)){var E=p(S,d);if(E){l.push(E);break}}}}return l},n.ray=function(d,h,l,m){m=m||1e-100;for(var g=o.angle(h,l),p=o.magnitude(o.sub(h,l)),v=(l.x+h.x)*.5,A=(l.y+h.y)*.5,b=u.rectangle(v,A,p,m,{angle:g}),T=n.collides(b,d),x=0;x<T.length;x+=1){var y=T[x];y.body=y.bodyB=y.bodyA}return T},n.region=function(d,h,l){for(var m=[],g=0;g<d.length;g++){var p=d[g],v=f.overlaps(p.bounds,h);(v&&!l||!v&&l)&&m.push(p)}return m},n.point=function(d,h){for(var l=[],m=0;m<d.length;m++){var g=d[m];if(f.contains(g.bounds,h))for(var p=g.parts.length===1?0:1;p<g.parts.length;p++){var v=g.parts[p];if(f.contains(v.bounds,h)&&c.contains(v.vertices,h)){l.push(g);break}}}return l}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(4),a=r(0),f=r(6),u=r(1),c=r(5),d=r(2),h=r(14);(function(){var l,m;typeof window<"u"&&(l=window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame||window.msRequestAnimationFrame||function(x){window.setTimeout(function(){x(a.now())},1e3/60)},m=window.cancelAnimationFrame||window.mozCancelAnimationFrame||window.webkitCancelAnimationFrame||window.msCancelAnimationFrame),n._goodFps=30,n._goodDelta=1e3/60,n.create=function(x){var y={engine:null,element:null,canvas:null,mouse:null,frameRequestId:null,timing:{historySize:60,delta:0,deltaHistory:[],lastTime:0,lastTimestamp:0,lastElapsed:0,timestampElapsed:0,timestampElapsedHistory:[],engineDeltaHistory:[],engineElapsedHistory:[],engineUpdatesHistory:[],elapsedHistory:[]},options:{width:800,height:600,pixelRatio:1,background:"#14151f",wireframeBackground:"#14151f",wireframeStrokeStyle:"#bbb",hasBounds:!!x.bounds,enabled:!0,wireframes:!0,showSleeping:!0,showDebug:!1,showStats:!1,showPerformance:!1,showBounds:!1,showVelocity:!1,showCollisions:!1,showSeparations:!1,showAxes:!1,showPositions:!1,showAngleIndicator:!1,showIds:!1,showVertexNumbers:!1,showConvexHulls:!1,showInternalEdges:!1,showMousePosition:!1}},S=a.extend(y,x);return S.canvas&&(S.canvas.width=S.options.width||S.canvas.width,S.canvas.height=S.options.height||S.canvas.height),S.mouse=x.mouse,S.engine=x.engine,S.canvas=S.canvas||v(S.options.width,S.options.height),S.context=S.canvas.getContext("2d"),S.textures={},S.bounds=S.bounds||{min:{x:0,y:0},max:{x:S.canvas.width,y:S.canvas.height}},S.controller=n,S.options.showBroadphase=!1,S.options.pixelRatio!==1&&n.setPixelRatio(S,S.options.pixelRatio),a.isElement(S.element)&&S.element.appendChild(S.canvas),S},n.run=function(x){(function y(S){x.frameRequestId=l(y),g(x,S),n.world(x,S),x.context.setTransform(x.options.pixelRatio,0,0,x.options.pixelRatio,0,0),(x.options.showStats||x.options.showDebug)&&n.stats(x,x.context,S),(x.options.showPerformance||x.options.showDebug)&&n.performance(x,x.context,S),x.context.setTransform(1,0,0,1,0,0)})()},n.stop=function(x){m(x.frameRequestId)},n.setPixelRatio=function(x,y){var S=x.options,E=x.canvas;y==="auto"&&(y=A(E)),S.pixelRatio=y,E.setAttribute("data-pixel-ratio",y),E.width=S.width*y,E.height=S.height*y,E.style.width=S.width+"px",E.style.height=S.height+"px"},n.setSize=function(x,y,S){x.options.width=y,x.options.height=S,x.bounds.max.x=x.bounds.min.x+y,x.bounds.max.y=x.bounds.min.y+S,x.options.pixelRatio!==1?n.setPixelRatio(x,x.options.pixelRatio):(x.canvas.width=y,x.canvas.height=S)},n.lookAt=function(x,y,S,E){E=typeof E<"u"?E:!0,y=a.isArray(y)?y:[y],S=S||{x:0,y:0};for(var M={min:{x:1/0,y:1/0},max:{x:-1/0,y:-1/0}},_=0;_<y.length;_+=1){var w=y[_],C=w.bounds?w.bounds.min:w.min||w.position||w,P=w.bounds?w.bounds.max:w.max||w.position||w;C&&P&&(C.x<M.min.x&&(M.min.x=C.x),P.x>M.max.x&&(M.max.x=P.x),C.y<M.min.y&&(M.min.y=C.y),P.y>M.max.y&&(M.max.y=P.y))}var H=M.max.x-M.min.x+2*S.x,U=M.max.y-M.min.y+2*S.y,B=x.canvas.height,I=x.canvas.width,N=I/B,O=H/U,W=1,G=1;O>N?G=O/N:W=N/O,x.options.hasBounds=!0,x.bounds.min.x=M.min.x,x.bounds.max.x=M.min.x+H*W,x.bounds.min.y=M.min.y,x.bounds.max.y=M.min.y+U*G,E&&(x.bounds.min.x+=H*.5-H*W*.5,x.bounds.max.x+=H*.5-H*W*.5,x.bounds.min.y+=U*.5-U*G*.5,x.bounds.max.y+=U*.5-U*G*.5),x.bounds.min.x-=S.x,x.bounds.max.x-=S.x,x.bounds.min.y-=S.y,x.bounds.max.y-=S.y,x.mouse&&(h.setScale(x.mouse,{x:(x.bounds.max.x-x.bounds.min.x)/x.canvas.width,y:(x.bounds.max.y-x.bounds.min.y)/x.canvas.height}),h.setOffset(x.mouse,x.bounds.min))},n.startViewTransform=function(x){var y=x.bounds.max.x-x.bounds.min.x,S=x.bounds.max.y-x.bounds.min.y,E=y/x.options.width,M=S/x.options.height;x.context.setTransform(x.options.pixelRatio/E,0,0,x.options.pixelRatio/M,0,0),x.context.translate(-x.bounds.min.x,-x.bounds.min.y)},n.endViewTransform=function(x){x.context.setTransform(x.options.pixelRatio,0,0,x.options.pixelRatio,0,0)},n.world=function(x,y){var S=a.now(),E=x.engine,M=E.world,_=x.canvas,w=x.context,C=x.options,P=x.timing,H=f.allBodies(M),U=f.allConstraints(M),B=C.wireframes?C.wireframeBackground:C.background,I=[],N=[],O,W={timestamp:E.timing.timestamp};if(c.trigger(x,"beforeRender",W),x.currentBackground!==B&&T(x,B),w.globalCompositeOperation="source-in",w.fillStyle="transparent",w.fillRect(0,0,_.width,_.height),w.globalCompositeOperation="source-over",C.hasBounds){for(O=0;O<H.length;O++){var G=H[O];u.overlaps(G.bounds,x.bounds)&&I.push(G)}for(O=0;O<U.length;O++){var j=U[O],ae=j.bodyA,ve=j.bodyB,be=j.pointA,$=j.pointB;ae&&(be=d.add(ae.position,j.pointA)),ve&&($=d.add(ve.position,j.pointB)),!(!be||!$)&&(u.contains(x.bounds,be)||u.contains(x.bounds,$))&&N.push(j)}n.startViewTransform(x),x.mouse&&(h.setScale(x.mouse,{x:(x.bounds.max.x-x.bounds.min.x)/x.options.width,y:(x.bounds.max.y-x.bounds.min.y)/x.options.height}),h.setOffset(x.mouse,x.bounds.min))}else N=U,I=H,x.options.pixelRatio!==1&&x.context.setTransform(x.options.pixelRatio,0,0,x.options.pixelRatio,0,0);!C.wireframes||E.enableSleeping&&C.showSleeping?n.bodies(x,I,w):(C.showConvexHulls&&n.bodyConvexHulls(x,I,w),n.bodyWireframes(x,I,w)),C.showBounds&&n.bodyBounds(x,I,w),(C.showAxes||C.showAngleIndicator)&&n.bodyAxes(x,I,w),C.showPositions&&n.bodyPositions(x,I,w),C.showVelocity&&n.bodyVelocity(x,I,w),C.showIds&&n.bodyIds(x,I,w),C.showSeparations&&n.separations(x,E.pairs.list,w),C.showCollisions&&n.collisions(x,E.pairs.list,w),C.showVertexNumbers&&n.vertexNumbers(x,I,w),C.showMousePosition&&n.mousePosition(x,x.mouse,w),n.constraints(N,w),C.hasBounds&&n.endViewTransform(x),c.trigger(x,"afterRender",W),P.lastElapsed=a.now()-S},n.stats=function(x,y,S){for(var E=x.engine,M=E.world,_=f.allBodies(M),w=0,C=55,P=44,H=0,U=0,B=0;B<_.length;B+=1)w+=_[B].parts.length;var I={Part:w,Body:_.length,Cons:f.allConstraints(M).length,Comp:f.allComposites(M).length,Pair:E.pairs.list.length};y.fillStyle="#0e0f19",y.fillRect(H,U,C*5.5,P),y.font="12px Arial",y.textBaseline="top",y.textAlign="right";for(var N in I){var O=I[N];y.fillStyle="#aaa",y.fillText(N,H+C,U+8),y.fillStyle="#eee",y.fillText(O,H+C,U+26),H+=C}},n.performance=function(x,y){var S=x.engine,E=x.timing,M=E.deltaHistory,_=E.elapsedHistory,w=E.timestampElapsedHistory,C=E.engineDeltaHistory,P=E.engineUpdatesHistory,H=E.engineElapsedHistory,U=S.timing.lastUpdatesPerFrame,B=S.timing.lastDelta,I=p(M),N=p(_),O=p(C),W=p(P),G=p(H),j=p(w),ae=j/I||0,ve=Math.round(I/B),be=1e3/I||0,$=4,Z=12,re=60,xe=34,Ee=10,pe=69;y.fillStyle="#0e0f19",y.fillRect(0,50,Z*5+re*6+22,xe),n.status(y,Ee,pe,re,$,M.length,Math.round(be)+" fps",be/n._goodFps,function(Ge){return M[Ge]/I-1}),n.status(y,Ee+Z+re,pe,re,$,C.length,B.toFixed(2)+" dt",n._goodDelta/B,function(Ge){return C[Ge]/O-1}),n.status(y,Ee+(Z+re)*2,pe,re,$,P.length,U+" upf",Math.pow(a.clamp(W/ve||1,0,1),4),function(Ge){return P[Ge]/W-1}),n.status(y,Ee+(Z+re)*3,pe,re,$,H.length,G.toFixed(2)+" ut",1-U*G/n._goodFps,function(Ge){return H[Ge]/G-1}),n.status(y,Ee+(Z+re)*4,pe,re,$,_.length,N.toFixed(2)+" rt",1-N/n._goodFps,function(Ge){return _[Ge]/N-1}),n.status(y,Ee+(Z+re)*5,pe,re,$,w.length,ae.toFixed(2)+" x",ae*ae*ae,function(Ge){return(w[Ge]/M[Ge]/ae||0)-1})},n.status=function(x,y,S,E,M,_,w,C,P){x.strokeStyle="#888",x.fillStyle="#444",x.lineWidth=1,x.fillRect(y,S+7,E,1),x.beginPath(),x.moveTo(y,S+7-M*a.clamp(.4*P(0),-2,2));for(var H=0;H<E;H+=1)x.lineTo(y+H,S+7-(H<_?M*a.clamp(.4*P(H),-2,2):0));x.stroke(),x.fillStyle="hsl("+a.clamp(25+95*C,0,120)+",100%,60%)",x.fillRect(y,S-7,4,4),x.font="12px Arial",x.textBaseline="middle",x.textAlign="right",x.fillStyle="#eee",x.fillText(w,y+E,S-5)},n.constraints=function(x,y){for(var S=y,E=0;E<x.length;E++){var M=x[E];if(!(!M.render.visible||!M.pointA||!M.pointB)){var _=M.bodyA,w=M.bodyB,C,P;if(_?C=d.add(_.position,M.pointA):C=M.pointA,M.render.type==="pin")S.beginPath(),S.arc(C.x,C.y,3,0,2*Math.PI),S.closePath();else{if(w?P=d.add(w.position,M.pointB):P=M.pointB,S.beginPath(),S.moveTo(C.x,C.y),M.render.type==="spring")for(var H=d.sub(P,C),U=d.perp(d.normalise(H)),B=Math.ceil(a.clamp(M.length/5,12,20)),I,N=1;N<B;N+=1)I=N%2===0?1:-1,S.lineTo(C.x+H.x*(N/B)+U.x*I*4,C.y+H.y*(N/B)+U.y*I*4);S.lineTo(P.x,P.y)}M.render.lineWidth&&(S.lineWidth=M.render.lineWidth,S.strokeStyle=M.render.strokeStyle,S.stroke()),M.render.anchors&&(S.fillStyle=M.render.strokeStyle,S.beginPath(),S.arc(C.x,C.y,3,0,2*Math.PI),S.arc(P.x,P.y,3,0,2*Math.PI),S.closePath(),S.fill())}}},n.bodies=function(x,y,S){var E=S;x.engine;var M=x.options,_=M.showInternalEdges||!M.wireframes,w,C,P,H;for(P=0;P<y.length;P++)if(w=y[P],!!w.render.visible){for(H=w.parts.length>1?1:0;H<w.parts.length;H++)if(C=w.parts[H],!!C.render.visible){if(M.showSleeping&&w.isSleeping?E.globalAlpha=.5*C.render.opacity:C.render.opacity!==1&&(E.globalAlpha=C.render.opacity),C.render.sprite&&C.render.sprite.texture&&!M.wireframes){var U=C.render.sprite,B=b(x,U.texture);E.translate(C.position.x,C.position.y),E.rotate(C.angle),E.drawImage(B,B.width*-U.xOffset*U.xScale,B.height*-U.yOffset*U.yScale,B.width*U.xScale,B.height*U.yScale),E.rotate(-C.angle),E.translate(-C.position.x,-C.position.y)}else{if(C.circleRadius)E.beginPath(),E.arc(C.position.x,C.position.y,C.circleRadius,0,2*Math.PI);else{E.beginPath(),E.moveTo(C.vertices[0].x,C.vertices[0].y);for(var I=1;I<C.vertices.length;I++)!C.vertices[I-1].isInternal||_?E.lineTo(C.vertices[I].x,C.vertices[I].y):E.moveTo(C.vertices[I].x,C.vertices[I].y),C.vertices[I].isInternal&&!_&&E.moveTo(C.vertices[(I+1)%C.vertices.length].x,C.vertices[(I+1)%C.vertices.length].y);E.lineTo(C.vertices[0].x,C.vertices[0].y),E.closePath()}M.wireframes?(E.lineWidth=1,E.strokeStyle=x.options.wireframeStrokeStyle,E.stroke()):(E.fillStyle=C.render.fillStyle,C.render.lineWidth&&(E.lineWidth=C.render.lineWidth,E.strokeStyle=C.render.strokeStyle,E.stroke()),E.fill())}E.globalAlpha=1}}},n.bodyWireframes=function(x,y,S){var E=S,M=x.options.showInternalEdges,_,w,C,P,H;for(E.beginPath(),C=0;C<y.length;C++)if(_=y[C],!!_.render.visible)for(H=_.parts.length>1?1:0;H<_.parts.length;H++){for(w=_.parts[H],E.moveTo(w.vertices[0].x,w.vertices[0].y),P=1;P<w.vertices.length;P++)!w.vertices[P-1].isInternal||M?E.lineTo(w.vertices[P].x,w.vertices[P].y):E.moveTo(w.vertices[P].x,w.vertices[P].y),w.vertices[P].isInternal&&!M&&E.moveTo(w.vertices[(P+1)%w.vertices.length].x,w.vertices[(P+1)%w.vertices.length].y);E.lineTo(w.vertices[0].x,w.vertices[0].y)}E.lineWidth=1,E.strokeStyle=x.options.wireframeStrokeStyle,E.stroke()},n.bodyConvexHulls=function(x,y,S){var E=S,M,_,w;for(E.beginPath(),_=0;_<y.length;_++)if(M=y[_],!(!M.render.visible||M.parts.length===1)){for(E.moveTo(M.vertices[0].x,M.vertices[0].y),w=1;w<M.vertices.length;w++)E.lineTo(M.vertices[w].x,M.vertices[w].y);E.lineTo(M.vertices[0].x,M.vertices[0].y)}E.lineWidth=1,E.strokeStyle="rgba(255,255,255,0.2)",E.stroke()},n.vertexNumbers=function(x,y,S){var E=S,M,_,w;for(M=0;M<y.length;M++){var C=y[M].parts;for(w=C.length>1?1:0;w<C.length;w++){var P=C[w];for(_=0;_<P.vertices.length;_++)E.fillStyle="rgba(255,255,255,0.2)",E.fillText(M+"_"+_,P.position.x+(P.vertices[_].x-P.position.x)*.8,P.position.y+(P.vertices[_].y-P.position.y)*.8)}}},n.mousePosition=function(x,y,S){var E=S;E.fillStyle="rgba(255,255,255,0.8)",E.fillText(y.position.x+"  "+y.position.y,y.position.x+5,y.position.y-5)},n.bodyBounds=function(x,y,S){var E=S;x.engine;var M=x.options;E.beginPath();for(var _=0;_<y.length;_++){var w=y[_];if(w.render.visible)for(var C=y[_].parts,P=C.length>1?1:0;P<C.length;P++){var H=C[P];E.rect(H.bounds.min.x,H.bounds.min.y,H.bounds.max.x-H.bounds.min.x,H.bounds.max.y-H.bounds.min.y)}}M.wireframes?E.strokeStyle="rgba(255,255,255,0.08)":E.strokeStyle="rgba(0,0,0,0.1)",E.lineWidth=1,E.stroke()},n.bodyAxes=function(x,y,S){var E=S;x.engine;var M=x.options,_,w,C,P;for(E.beginPath(),w=0;w<y.length;w++){var H=y[w],U=H.parts;if(H.render.visible)if(M.showAxes)for(C=U.length>1?1:0;C<U.length;C++)for(_=U[C],P=0;P<_.axes.length;P++){var B=_.axes[P];E.moveTo(_.position.x,_.position.y),E.lineTo(_.position.x+B.x*20,_.position.y+B.y*20)}else for(C=U.length>1?1:0;C<U.length;C++)for(_=U[C],P=0;P<_.axes.length;P++)E.moveTo(_.position.x,_.position.y),E.lineTo((_.vertices[0].x+_.vertices[_.vertices.length-1].x)/2,(_.vertices[0].y+_.vertices[_.vertices.length-1].y)/2)}M.wireframes?(E.strokeStyle="indianred",E.lineWidth=1):(E.strokeStyle="rgba(255, 255, 255, 0.4)",E.globalCompositeOperation="overlay",E.lineWidth=2),E.stroke(),E.globalCompositeOperation="source-over"},n.bodyPositions=function(x,y,S){var E=S;x.engine;var M=x.options,_,w,C,P;for(E.beginPath(),C=0;C<y.length;C++)if(_=y[C],!!_.render.visible)for(P=0;P<_.parts.length;P++)w=_.parts[P],E.arc(w.position.x,w.position.y,3,0,2*Math.PI,!1),E.closePath();for(M.wireframes?E.fillStyle="indianred":E.fillStyle="rgba(0,0,0,0.5)",E.fill(),E.beginPath(),C=0;C<y.length;C++)_=y[C],_.render.visible&&(E.arc(_.positionPrev.x,_.positionPrev.y,2,0,2*Math.PI,!1),E.closePath());E.fillStyle="rgba(255,165,0,0.8)",E.fill()},n.bodyVelocity=function(x,y,S){var E=S;E.beginPath();for(var M=0;M<y.length;M++){var _=y[M];if(_.render.visible){var w=o.getVelocity(_);E.moveTo(_.position.x,_.position.y),E.lineTo(_.position.x+w.x,_.position.y+w.y)}}E.lineWidth=3,E.strokeStyle="cornflowerblue",E.stroke()},n.bodyIds=function(x,y,S){var E=S,M,_;for(M=0;M<y.length;M++)if(y[M].render.visible){var w=y[M].parts;for(_=w.length>1?1:0;_<w.length;_++){var C=w[_];E.font="12px Arial",E.fillStyle="rgba(255,255,255,0.5)",E.fillText(C.id,C.position.x+10,C.position.y-10)}}},n.collisions=function(x,y,S){var E=S,M=x.options,_,w,C,P;for(E.beginPath(),C=0;C<y.length;C++)if(_=y[C],!!_.isActive)for(w=_.collision,P=0;P<_.contactCount;P++){var H=_.contacts[P],U=H.vertex;E.rect(U.x-1.5,U.y-1.5,3.5,3.5)}for(M.wireframes?E.fillStyle="rgba(255,255,255,0.7)":E.fillStyle="orange",E.fill(),E.beginPath(),C=0;C<y.length;C++)if(_=y[C],!!_.isActive&&(w=_.collision,_.contactCount>0)){var B=_.contacts[0].vertex.x,I=_.contacts[0].vertex.y;_.contactCount===2&&(B=(_.contacts[0].vertex.x+_.contacts[1].vertex.x)/2,I=(_.contacts[0].vertex.y+_.contacts[1].vertex.y)/2),w.bodyB===w.supports[0].body||w.bodyA.isStatic===!0?E.moveTo(B-w.normal.x*8,I-w.normal.y*8):E.moveTo(B+w.normal.x*8,I+w.normal.y*8),E.lineTo(B,I)}M.wireframes?E.strokeStyle="rgba(255,165,0,0.7)":E.strokeStyle="orange",E.lineWidth=1,E.stroke()},n.separations=function(x,y,S){var E=S,M=x.options,_,w,C,P,H;for(E.beginPath(),H=0;H<y.length;H++)if(_=y[H],!!_.isActive){w=_.collision,C=w.bodyA,P=w.bodyB;var U=1;!P.isStatic&&!C.isStatic&&(U=.5),P.isStatic&&(U=0),E.moveTo(P.position.x,P.position.y),E.lineTo(P.position.x-w.penetration.x*U,P.position.y-w.penetration.y*U),U=1,!P.isStatic&&!C.isStatic&&(U=.5),C.isStatic&&(U=0),E.moveTo(C.position.x,C.position.y),E.lineTo(C.position.x+w.penetration.x*U,C.position.y+w.penetration.y*U)}M.wireframes?E.strokeStyle="rgba(255,165,0,0.5)":E.strokeStyle="orange",E.stroke()},n.inspector=function(x,y){x.engine;var S=x.selected,E=x.render,M=E.options,_;if(M.hasBounds){var w=E.bounds.max.x-E.bounds.min.x,C=E.bounds.max.y-E.bounds.min.y,P=w/E.options.width,H=C/E.options.height;y.scale(1/P,1/H),y.translate(-E.bounds.min.x,-E.bounds.min.y)}for(var U=0;U<S.length;U++){var B=S[U].data;switch(y.translate(.5,.5),y.lineWidth=1,y.strokeStyle="rgba(255,165,0,0.9)",y.setLineDash([1,2]),B.type){case"body":_=B.bounds,y.beginPath(),y.rect(Math.floor(_.min.x-3),Math.floor(_.min.y-3),Math.floor(_.max.x-_.min.x+6),Math.floor(_.max.y-_.min.y+6)),y.closePath(),y.stroke();break;case"constraint":var I=B.pointA;B.bodyA&&(I=B.pointB),y.beginPath(),y.arc(I.x,I.y,10,0,2*Math.PI),y.closePath(),y.stroke();break}y.setLineDash([]),y.translate(-.5,-.5)}x.selectStart!==null&&(y.translate(.5,.5),y.lineWidth=1,y.strokeStyle="rgba(255,165,0,0.6)",y.fillStyle="rgba(255,165,0,0.1)",_=x.selectBounds,y.beginPath(),y.rect(Math.floor(_.min.x),Math.floor(_.min.y),Math.floor(_.max.x-_.min.x),Math.floor(_.max.y-_.min.y)),y.closePath(),y.stroke(),y.fill(),y.translate(-.5,-.5)),M.hasBounds&&y.setTransform(1,0,0,1,0,0)};var g=function(x,y){var S=x.engine,E=x.timing,M=E.historySize,_=S.timing.timestamp;E.delta=y-E.lastTime||n._goodDelta,E.lastTime=y,E.timestampElapsed=_-E.lastTimestamp||0,E.lastTimestamp=_,E.deltaHistory.unshift(E.delta),E.deltaHistory.length=Math.min(E.deltaHistory.length,M),E.engineDeltaHistory.unshift(S.timing.lastDelta),E.engineDeltaHistory.length=Math.min(E.engineDeltaHistory.length,M),E.timestampElapsedHistory.unshift(E.timestampElapsed),E.timestampElapsedHistory.length=Math.min(E.timestampElapsedHistory.length,M),E.engineUpdatesHistory.unshift(S.timing.lastUpdatesPerFrame),E.engineUpdatesHistory.length=Math.min(E.engineUpdatesHistory.length,M),E.engineElapsedHistory.unshift(S.timing.lastElapsed),E.engineElapsedHistory.length=Math.min(E.engineElapsedHistory.length,M),E.elapsedHistory.unshift(E.lastElapsed),E.elapsedHistory.length=Math.min(E.elapsedHistory.length,M)},p=function(x){for(var y=0,S=0;S<x.length;S+=1)y+=x[S];return y/x.length||0},v=function(x,y){var S=document.createElement("canvas");return S.width=x,S.height=y,S.oncontextmenu=function(){return!1},S.onselectstart=function(){return!1},S},A=function(x){var y=x.getContext("2d"),S=window.devicePixelRatio||1,E=y.webkitBackingStorePixelRatio||y.mozBackingStorePixelRatio||y.msBackingStorePixelRatio||y.oBackingStorePixelRatio||y.backingStorePixelRatio||1;return S/E},b=function(x,y){var S=x.textures[y];return S||(S=x.textures[y]=new Image,S.src=y,S)},T=function(x,y){var S=y;/(jpg|gif|png)$/.test(y)&&(S="url("+y+")"),x.canvas.style.background=S,x.canvas.style.backgroundSize="contain",x.currentBackground=y}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(5),a=r(17),f=r(0);(function(){n._maxFrameDelta=1e3/15,n._frameDeltaFallback=1e3/60,n._timeBufferMargin=1.5,n._elapsedNextEstimate=1,n._smoothingLowerBound=.1,n._smoothingUpperBound=.9,n.create=function(c){var d={delta:16.666666666666668,frameDelta:null,frameDeltaSmoothing:!0,frameDeltaSnapping:!0,frameDeltaHistory:[],frameDeltaHistorySize:100,frameRequestId:null,timeBuffer:0,timeLastTick:null,maxUpdates:null,maxFrameTime:33.333333333333336,lastUpdatesDeferred:0,enabled:!0},h=f.extend(d,c);return h.fps=0,h},n.run=function(c,d){return c.timeBuffer=n._frameDeltaFallback,(function h(l){c.frameRequestId=n._onNextFrame(c,h),l&&c.enabled&&n.tick(c,d,l)})(),c},n.tick=function(c,d,h){var l=f.now(),m=c.delta,g=0,p=h-c.timeLastTick;if((!p||!c.timeLastTick||p>Math.max(n._maxFrameDelta,c.maxFrameTime))&&(p=c.frameDelta||n._frameDeltaFallback),c.frameDeltaSmoothing){c.frameDeltaHistory.push(p),c.frameDeltaHistory=c.frameDeltaHistory.slice(-c.frameDeltaHistorySize);var v=c.frameDeltaHistory.slice(0).sort(),A=c.frameDeltaHistory.slice(v.length*n._smoothingLowerBound,v.length*n._smoothingUpperBound),b=u(A);p=b||p}c.frameDeltaSnapping&&(p=1e3/Math.round(1e3/p)),c.frameDelta=p,c.timeLastTick=h,c.timeBuffer+=c.frameDelta,c.timeBuffer=f.clamp(c.timeBuffer,0,c.frameDelta+m*n._timeBufferMargin),c.lastUpdatesDeferred=0;var T=c.maxUpdates||Math.ceil(c.maxFrameTime/m),x={timestamp:d.timing.timestamp};o.trigger(c,"beforeTick",x),o.trigger(c,"tick",x);for(var y=f.now();m>0&&c.timeBuffer>=m*n._timeBufferMargin;){o.trigger(c,"beforeUpdate",x),a.update(d,m),o.trigger(c,"afterUpdate",x),c.timeBuffer-=m,g+=1;var S=f.now()-l,E=f.now()-y,M=S+n._elapsedNextEstimate*E/g;if(g>=T||M>c.maxFrameTime){c.lastUpdatesDeferred=Math.round(Math.max(0,c.timeBuffer/m-n._timeBufferMargin));break}}d.timing.lastUpdatesPerFrame=g,o.trigger(c,"afterTick",x),c.frameDeltaHistory.length>=100&&(c.lastUpdatesDeferred&&Math.round(c.frameDelta/m)>T?f.warnOnce("Matter.Runner: runner reached runner.maxUpdates, see docs."):c.lastUpdatesDeferred&&f.warnOnce("Matter.Runner: runner reached runner.maxFrameTime, see docs."),typeof c.isFixed<"u"&&f.warnOnce("Matter.Runner: runner.isFixed is now redundant, see docs."),(c.deltaMin||c.deltaMax)&&f.warnOnce("Matter.Runner: runner.deltaMin and runner.deltaMax were removed, see docs."),c.fps!==0&&f.warnOnce("Matter.Runner: runner.fps was replaced by runner.delta, see docs."))},n.stop=function(c){n._cancelNextFrame(c)},n._onNextFrame=function(c,d){if(typeof window<"u"&&window.requestAnimationFrame)c.frameRequestId=window.requestAnimationFrame(d);else throw new Error("Matter.Runner: missing required global window.requestAnimationFrame.");return c.frameRequestId},n._cancelNextFrame=function(c){if(typeof window<"u"&&window.cancelAnimationFrame)window.cancelAnimationFrame(c.frameRequestId);else throw new Error("Matter.Runner: missing required global window.cancelAnimationFrame.")};var u=function(c){for(var d=0,h=c.length,l=0;l<h;l+=1)d+=c[l];return d/h||0}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(8),a=r(0),f=a.deprecated;(function(){n.collides=function(u,c){return o.collides(u,c)},f(n,"collides","SAT.collides ➤ replaced by Collision.collides")})()}),(function(t,i,r){var n={};t.exports=n,r(1);var o=r(0);(function(){n.pathToVertices=function(a,f){typeof window<"u"&&!("SVGPathSeg"in window)&&o.warn("Svg.pathToVertices: SVGPathSeg not defined, a polyfill is required.");var u,c,d,h,l,m,g,p,v,A,b=[],T,x,y=0,S=0,E=0;f=f||15;var M=function(w,C,P){var H=P%2===1&&P>1;if(!v||w!=v.x||C!=v.y){v&&H?(T=v.x,x=v.y):(T=0,x=0);var U={x:T+w,y:x+C};(H||!v)&&(v=U),b.push(U),S=T+w,E=x+C}},_=function(w){var C=w.pathSegTypeAsLetter.toUpperCase();if(C!=="Z"){switch(C){case"M":case"L":case"T":case"C":case"S":case"Q":S=w.x,E=w.y;break;case"H":S=w.x;break;case"V":E=w.y;break}M(S,E,w.pathSegType)}};for(n._svgPathToAbsolute(a),d=a.getTotalLength(),m=[],u=0;u<a.pathSegList.numberOfItems;u+=1)m.push(a.pathSegList.getItem(u));for(g=m.concat();y<d;){if(A=a.getPathSegAtLength(y),l=m[A],l!=p){for(;g.length&&g[0]!=l;)_(g.shift());p=l}switch(l.pathSegTypeAsLetter.toUpperCase()){case"C":case"T":case"S":case"Q":case"A":h=a.getPointAtLength(y),M(h.x,h.y,0);break}y+=f}for(u=0,c=g.length;u<c;++u)_(g[u]);return b},n._svgPathToAbsolute=function(a){for(var f,u,c,d,h,l,m=a.pathSegList,g=0,p=0,v=m.numberOfItems,A=0;A<v;++A){var b=m.getItem(A),T=b.pathSegTypeAsLetter;if(/[MLHVCSQTA]/.test(T))"x"in b&&(g=b.x),"y"in b&&(p=b.y);else switch("x1"in b&&(c=g+b.x1),"x2"in b&&(h=g+b.x2),"y1"in b&&(d=p+b.y1),"y2"in b&&(l=p+b.y2),"x"in b&&(g+=b.x),"y"in b&&(p+=b.y),T){case"m":m.replaceItem(a.createSVGPathSegMovetoAbs(g,p),A);break;case"l":m.replaceItem(a.createSVGPathSegLinetoAbs(g,p),A);break;case"h":m.replaceItem(a.createSVGPathSegLinetoHorizontalAbs(g),A);break;case"v":m.replaceItem(a.createSVGPathSegLinetoVerticalAbs(p),A);break;case"c":m.replaceItem(a.createSVGPathSegCurvetoCubicAbs(g,p,c,d,h,l),A);break;case"s":m.replaceItem(a.createSVGPathSegCurvetoCubicSmoothAbs(g,p,h,l),A);break;case"q":m.replaceItem(a.createSVGPathSegCurvetoQuadraticAbs(g,p,c,d),A);break;case"t":m.replaceItem(a.createSVGPathSegCurvetoQuadraticSmoothAbs(g,p),A);break;case"a":m.replaceItem(a.createSVGPathSegArcAbs(g,p,b.r1,b.r2,b.angle,b.largeArcFlag,b.sweepFlag),A);break;case"z":case"Z":g=f,p=u;break}(T=="M"||T=="m")&&(f=g,u=p)}}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(6);r(0),(function(){n.create=o.create,n.add=o.add,n.remove=o.remove,n.clear=o.clear,n.addComposite=o.addComposite,n.addBody=o.addBody,n.addConstraint=o.addConstraint})()})])})})(rs)),rs.exports}var Kn=R0();const Ic=b0(Kn),{Bodies:Il,Composite:Ul,Engine:C0}=Ic,jn=580,to=[{ammo:[2,1,1],towers:[[900,[[2,3]]]]},{ammo:[1,2,2],towers:[[962,[[3,4],[4,3]]]]},{ammo:[2,3,1],towers:[[725,[[2,3]]],[1010,[[4,4],[3,5]]]]},{ammo:[3,2,2,1],towers:[[704,[[5,4],[3,4]]],[1060,[[6,5],[4,5]]]]},{ammo:[2,3,1,3,2],towers:[[688,[[4,5]]],[1010,[[6,5],[5,4],[6,5]]]]}];function P0(s){const e=C0.create({positionIterations:10,velocityIterations:8}),t=[];Ul.add(e.world,Il.rectangle(600,jn+50,2400,100,{isStatic:!0}));function i(r,n,o,a,f,u=!1){const c=Il.rectangle(r,n,o,a,{friction:.65,frictionAir:.012});Ul.add(e.world,c),t.push({body:c,hp:f,roof:u,start:n,fallen:!1})}for(const[r,n]of to[s].towers){let o=jn;n.forEach((a,f)=>{a.forEach((u,c)=>i(r+(c-.5)*140,o-35,70,70,u)),i(r,o-98,224,56,0,f===n.length-1),o-=126})}return{engine:e,blocks:t}}function D0({body:s,start:e}){return s.position.y>e+32||Math.abs(s.angle)>.3}const L0="/games/wobble-worlds/assets/breath-BGvU5wnl.webp",I0="/games/wobble-worlds/assets/valley-DwtrLu_T.webp",Uc=new Image;Uc.src=L0;const U0=[[11,0,395,381],[438,0,377,381],[842,0,409,383],[24,429,358,353],[414,529,424,147],[867,428,365,355],[15,805,381,417],[443,794,335,432],[829,883,422,248]],ia={x:337,y:442};function F0(s,e,t){const i=document.createElement("canvas");i.style.cssText="position:absolute;inset:0;width:100%;height:100%;background:center / 100% 100% no-repeat url("+I0+")",document.body.insertBefore(i,document.querySelector("nav"));const r=i.getContext("2d"),{blocks:n,engine:o}=P0(s),a=to[s].ammo.slice();let f=0,u,c,d,h=0,l=-10,m=0,g=0,p=!1,v=1,A=0,b=0;const T=[],x=[];function y(I,N,O,W,G){const[j,ae,ve,be]=U0[I];r.drawImage(Uc,j,ae,ve,be,N-W/2,O-G/2,W,G)}function S(I,N,O,W,G="white"){r.font="1000 "+W+"px system-ui",r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.strokeStyle="#422044",r.lineWidth=W*.19,r.strokeText(String(I),N,O),r.fillStyle=G,r.fillText(String(I),N,O)}function E(I,N,O){r.save(),r.translate(I,N),r.scale(O,14);const W=r.createRadialGradient(0,0,0,0,0,1);W.addColorStop(0,"#32152488"),W.addColorStop(1,"#29162200"),r.fillStyle=W,r.fillRect(-1,-1,2,2),r.restore()}function M(I,N,O=!1){const W=O?["#ff3974","#27e2ff","#ffdb39","#ad67ff"]:["#ff6826","#ffce47","#fff7ad","#bb7032"];for(let G=0;G<32;G++)T.push({x:I,y:N,vx:Math.random()*490-245,vy:-Math.random()*480,life:.45+Math.random()*.42,size:3+Math.random()*8,color:W[G%4]})}function _(I){if(!d)return;const{x:N,y:O,power:W}=d;if(M(N,O),e(120,32),e(680,94,.045),I.hp&&(I.hp-=W,I.hp<=0)){M(N,O),Kn.Composite.remove(o.world,I.body),n.splice(n.indexOf(I),1),I.hp<0?d.power=-I.hp:d=void 0;return}Kn.Body.setVelocity(I.body,{x:1.6,y:-.45}),d=void 0}function w(I){if(h+=I,d){d.x+=d.vx*I,d.y+=d.vy*I+450*I*I,d.vy+=900*I;const N=n.find(O=>Kn.Query.point([O.body],d).length);N?_(N):(d.y>=jn||d.x>1230)&&(M(d.x,d.y),e(155,47),d=void 0),d||(m=h+1.35)}Kn.Engine.update(o,I*1e3);for(const N of n)if(N.roof&&!N.fallen&&D0(N)){N.fallen=!0;const{x:O,y:W}=N.body.position;M(O,W,!0),x.push({x:O,y:W-70,age:0}),e(520,1150),e(720,1400,.14)}for(const N of x)N.age+=I;for(const N of T)N.x+=N.vx*I,N.y+=N.vy*I,N.vy+=900*I,N.life-=I;!g&&!d&&(p=n.every(N=>!N.roof||N.fallen),(p||!a.length&&h>m+.7)&&(c=u=void 0,g=h,p?[392,494,587,784].forEach((N,O)=>e(N,N,.12*O)):e(330,145)))}const C=I=>600+(I-(a.length-1)/2)*110;function P(I){return{x:(I.clientX-A)/v,y:(I.clientY-b)/v}}i.onpointerdown=I=>{if(!I.isPrimary||d)return;const N=P(I);if(g){h>g+.75&&Math.abs(N.x-600)<170&&Math.abs(N.y-342)<52&&t(p&&s===4?-1:0,p?s+1:s);return}if(!a.length)return;const O=a.findIndex((W,G)=>Math.hypot(N.x-C(G),N.y-639)<53);if(O>=0){f=O,e(420,650);return}h<m-.65||(i.setPointerCapture(I.pointerId),c=N,u=void 0)},i.onpointermove=I=>{if(!c||!I.isPrimary)return;const N=P(I),O=c.x-N.x,W=c.y-N.y;u=O>12?{x:Math.min(1120,O*5+260),y:Math.max(-910,Math.min(365,W*5))}:void 0},i.onpointercancel=()=>{c=u=void 0},i.onpointerup=I=>{I.isPrimary&&(u&&!g&&(d={...ia,vx:u.x,vy:u.y,power:a.splice(f,1)[0]},l=h,f=0,e(110,680),e(230,52,.07)),c=u=void 0)};function H(){const I=Math.min(devicePixelRatio,2);(i.width!==Math.round(innerWidth*I)||i.height!==Math.round(innerHeight*I))&&(i.width=Math.round(innerWidth*I),i.height=Math.round(innerHeight*I)),v=Math.min(innerWidth/1200,innerHeight/700),A=(innerWidth-1200*v)/2,b=(innerHeight-700*v)*.83,r.setTransform(v*I,0,0,v*I,A*I,b*I),r.clearRect(-A/v,-b/v,innerWidth/v,innerHeight/v);for(const[O]of to[s].towers)E(O,jn,170);E(219,jn,148);const N=h-l<.39;y(N?2:u?1:0,219,461+Math.sin(h*4)*2,245,242);for(const O of n){const{position:W,angle:G}=O.body;r.save(),r.translate(W.x,W.y),r.rotate(G),O.hp?(y(3,0,0,72,72),S(O.hp,0,1,37)):(O.roof&&!O.fallen&&(y(6,-36,-98,142,146),y(7,63,-74-Math.abs(Math.sin(h*4))*6,78,101)),y(4,0,0,229,60)),r.restore()}for(const{x:O,y:W,age:G}of x){G<1.6&&(r.save(),r.translate(O-42-190*G,W-470*G+540*G*G),r.rotate(-G*6),y(6,0,0,142,146),r.restore());const j=O+G*250,ae=Math.min(jn-45,W-430*G+565*G*G)-Math.abs(Math.sin(G*12))*15;y(7,j,ae,75,97)}if(u)for(let O=1;O<=264;O++){const W=O/120,G=ia.x+u.x*W,j=ia.y+u.y*W+450*W*W;if(j>jn||G>1200)break;const ae=n.find(ve=>Kn.Query.point([ve.body],{x:G,y:j}).length);if(!(!ae&&O%4!==0)&&(r.beginPath(),r.arc(G,j,ae?11:5,0,Math.PI*2),r.fillStyle="white",r.fill(),r.strokeStyle="#4b3159aa",r.lineWidth=2,r.stroke(),ae)){const ve=a[f];if(ae.hp){const be=Math.max(ve,ae.hp),$=Math.min(ve,ae.hp);S(`${be} − ${$} = ${be-$}`,G-90,j-72,30,"#ffec82")}break}}d&&(r.save(),r.translate(d.x,d.y),r.rotate(Math.atan2(d.vy,d.vx)),y(8,-18,0,105,63),r.restore(),S(d.power,d.x,d.y,27));for(let O=T.length-1;O>=0;O--){const W=T[O];if(W.life<0){T.splice(O,1);continue}r.save(),r.translate(W.x,W.y),r.rotate(W.life*12),r.fillStyle=W.color,r.fillRect(0,0,W.size,W.size*1.35),r.restore()}if(S("Topple the flags!",600,(innerHeight*.06-b)/v,36),l<0&&!u){const O=["Pull back to breathe fire","Tap a fireball to choose","Try both towers","Pull down for a high arc",""][s];S(O,285,309,27)}a.forEach((O,W)=>{const G=C(W);r.beginPath(),r.arc(G,639,44,0,Math.PI*2),r.fillStyle=W===f?"#ffcd49":"#482044c9",r.fill(),r.strokeStyle=W===f?"#fffbd9":"#ffdea6",r.lineWidth=W===f?6:3,r.stroke(),y(8,G-5,637,85,54),S(O,G+4,640,35)}),g&&h>g+.75&&(p&&S(a.length?a.length+" left!":"All clear!",600,253,36,"#ffec82"),r.fillStyle="#54284b",r.beginPath(),r.roundRect(430,300,340,90,44),r.fill(),r.fillStyle="#ffcb42",r.beginPath(),r.roundRect(430,292,340,90,44),r.fill(),S(p?s===4?"Islands  ★":"Next castle  ›":"Try again  ↻",600,338,36))}let U=performance.now(),B=0;return{frame(I){for(B+=Math.min(.08,(I-U)/1e3),U=I;B>=1/120;)w(1/120),B-=1/120;H()},stop(){i.remove(),Kn.Engine.clear(o)}}}var He=(s=>(s[s.Engine=0]="Engine",s[s.Fuel=1]="Fuel",s[s.Booster=2]="Booster",s[s.Fin=3]="Fin",s[s.Pip=4]="Pip",s[s.Pop=5]="Pop",s[s.Cargo=6]="Cargo",s[s.Balloon=7]="Balloon",s[s.Envelope=8]="Envelope",s[s.Heat=9]="Heat",s[s.Rotor=10]="Rotor",s[s.Skids=11]="Skids",s[s.Prop=12]="Prop",s[s.Wheels=13]="Wheels",s[s.Wing=14]="Wing",s[s.Blimp=15]="Blimp",s[s.Fan=16]="Fan",s[s.Jet=17]="Jet",s[s.Sweep=18]="Sweep",s[s.Ring=19]="Ring",s[s.Cell=20]="Cell",s[s.Solar=21]="Solar",s[s.Crystal=22]="Crystal",s[s.Heart=23]="Heart",s[s.Bear=24]="Bear",s[s.Flag=25]="Flag",s[s.Gift=26]="Gift",s[s.Elephant=27]="Elephant",s[s.Satellite=28]="Satellite",s[s.Legs=29]="Legs",s[s.Hook=30]="Hook",s[s.Alien=31]="Alien",s[s.Brick=32]="Brick",s[s.Beam=33]="Beam",s[s.Tail=34]="Tail",s[s.Turbine=35]="Turbine",s[s.Duck=36]="Duck",s))(He||{});const{Engine:ri,Fuel:Ln,Booster:si,Fin:no,Pip:hn,Pop:dn,Cargo:Fl,Balloon:Fc,Envelope:pr,Heat:ai,Rotor:us,Skids:Nc,Prop:hs,Wheels:ss,Wing:mr,Blimp:gr,Fan:io,Jet:ds,Sweep:vr,Ring:ps,Cell:ms,Solar:gs,Crystal:vs,Heart:Nl,Bear:Kr,Flag:Zr,Gift:Ol,Elephant:Bl,Satellite:Jr,Legs:ro,Hook:Li,Alien:ra,Brick:sa,Beam:jr,Tail:sr,Turbine:so,Duck:N0}=He;function We(s,e=0,t=0){return{pic:s,lift:e,weight:t}}const wt=[We(1,5),We(2),We(3,4),We(4),We(5,0,2),We(6,0,3),We(15,0,4),We(32,2),We(33,5),We(34,2),We(35,4),We(36),We(37,5),We(38),We(39,2),We(40,8),We(41,3),We(42,5),We(43,2),We(44,6),We(45,2),We(46,4),We(47,8),We(28),We(29,0,1),We(30),We(31,0,2),We(53,0,8),We(55,0,4),We(56),We(61),We(58,0,2),We(68),We(69),We(70),We(71,4),We(79,0,1)];function Ht(s,e,t,i,r){return{name:s,goal:e,target:t,tray:i,bring:r}}const ni=[Ht("Balloon chair",48,6,[Fc,Kr,hn,sa,N0],[]),Ht("Hot-air balloon",8,7,[pr,ai,hn,Kr,jr,Nl],[hn]),Ht("Bunny rescue",49,8,[us,Nc,Li,dn,jr,sr,so],[Li]),Ht("Across the sea",51,9,[hs,mr,ss,hn,sa,sr,so],[]),Ht("Toy delivery",52,8,[hs,mr,Fl,Ol,Kr,ss,sr],[Ol,Kr]),Ht("Elephant airlift",59,10,[gr,io,Bl,Li,ai,jr,dn],[Bl]),Ht("Rainbow race",9,14,[ds,vr,dn,ss,Ln,sa,sr],[dn]),Ht("Moon rocket",10,17,[ri,Ln,si,no,hn,Zr,dn],[hn,Zr]),Ht("Alien rescue",54,16,[ps,ms,Li,dn,jr,ra],[Li,dn]),Ht("Satellite launch",55,20,[si,Ln,ri,Jr,no,hn,Fl],[Jr]),Ht("Saturn explorer",12,22,[ri,gs,ro,Ln,hn,dn,Zr],[ro,hn,dn]),Ht("Galaxy portal",57,27,[vs,ms,vr,ra,Jr,Nl,Zr],[ra,Jr])],kt=ni.length,Oc={col:0,row:0},ao=(s,e)=>Math.abs(s.col-e.col)+Math.abs(s.row-e.row);function Bc(s){const e=[Oc,...s],t=[];for(let i=-2;i<=2;i++)for(let r=-3;r<=3;r++){const n={row:i,col:r};Math.min(...e.map(o=>ao(o,n)))===1&&t.push(n)}return t}const zl=[Fc,pr,gr,us,ai],Hl=[Nc,ss,Li,ro,ri,Ln,si,ps,ds,vs];function O0(s){return s.reduce((e,t)=>e+t.col*(1+wt[t.kind].weight*.25),0)}function zc(s,e,t,i){const r=O0(s),n=r>0?-1:1;let o;t!==void 0?o={col:t,row:i??0}:Math.abs(r)>4?o={col:2*n,row:0}:zl.includes(e)&&s.some(f=>f.row===-1&&f.col===0)?o={col:n,row:-1}:zl.includes(e)?o={col:0,row:-1}:[si,no,mr,vr,gs].includes(e)?o={col:r===0?-1:n,row:0}:Hl.includes(e)?o={col:0,row:1}:o={col:e===sr?-1:n,row:0};const a=f=>(t===void 0&&Hl.includes(e)&&f.row<0?48:0)+ao(o,f)*10+(t===void 0?Math.abs(r+f.col)*1.3:0)+ao(Oc,f);return Bc(s).sort((f,u)=>a(f)-a(u))[0]}function Hc(s,e,t,i){if(s.length>=20)return;const r=zc(s,e,t,i);if(!r)return;const n=s.find(o=>[gr,pr].includes(o.kind)&&o.row===-1&&o.col===0);e===ai&&t===void 0&&n&&!s.some(o=>o.row===-2&&o.col===0)?(n.row=-2,s.push({kind:e,row:-1,col:0})):s.push({kind:e,...r})}function B0(s,e){const t=s.indexOf(e);t>=0&&s.splice(t,1)}function oo(s,e){const t=ni[e],i=t?.bring.slice()??[],r=T=>s.filter(x=>x.kind===T).length;let n=0,o=0;for(const{kind:T}of s){const x=wt[T];n+=x.lift,o+=x.weight;const y=i.indexOf(T);y>=0&&i.splice(y,1)}const a=r(pr)+r(gr),f=r(ai),u=r(Ln),c=r(ri)+r(si)+r(ds),d=a>0&&f<Math.ceil((a*2+o)/3),h=c>0&&u<Math.ceil((c+o/3)/3);a||(n-=f*2),c&&(n+=u*4);const l=Math.max(0,n-o),m=t?.target??20,g=r(hs)+r(so);function p(){if(t){switch(e){case 0:break;case 1:if(!a)return pr;break;case 2:if(!r(us))return us;break;case 3:case 4:if(!g)return hs;if(!r(mr))return mr;break;case 5:if(!a)return gr;if(!r(io))return io;break;case 6:if(!c)return ds;if(!r(vr))return vr;break;case 7:case 9:case 10:if(!c)return ri;break;case 8:if(!r(ps))return ps;if(!r(ms))return ms;break;case 11:if(!r(vs))return vs;break}if(i.length)return i[0]}}const v=p(),A=e===7?r(si)<2?si:Ln:e===10?r(gs)<2?gs:ri:e===1||e===5?ai:t?.tray[0],b=d?ai:h?Ln:v??(l<m?A:void 0);return{power:l,weight:o,target:m,missing:i,cold:d,dry:h,gas:a,burners:f,motors:c,fuel:u,required:v,extra:A,hint:b}}const{Body:pn,Bodies:aa,Composite:kl,Engine:Vl,Vector:At}=Ic,_t=92,oa=1/120,Ui=s=>[He.Balloon,He.Envelope,He.Blimp].includes(s),la=s=>[He.Jet,He.Engine,He.Booster].includes(s),z0=s=>({x:s.col*_t,y:s.row*_t});function H0(s,e){const t=oo(s,e),i=Vl.create();i.gravity.scale=.00125;const r=s.filter(_=>!Ui(_.kind));function n(_,w,C){const P=aa.rectangle(_,w,82,82,{chamfer:{radius:14}});return pn.setMass(P,C),P}const o=[n(0,0,2),...r.map(_=>n(_.col*_t,_.row*_t,.18+wt[_.kind].weight*.39))],a=pn.create({parts:o,frictionAir:.018,restitution:.54,friction:.46}),f={...a.position};pn.setInertia(a,o.reduce((_,w)=>_+w.inertia+w.mass*At.magnitudeSquared(At.sub(w.position,f)),0));const u=a.bounds.max.y+12,c=aa.rectangle(0,u+80,3e4,160,{isStatic:!0,restitution:.5});kl.add(i.world,[a,c]);const d=_=>At.add(a.position,At.rotate(At.sub(_,f),a.angle)),h=s.filter(_=>Ui(_.kind)).map(_=>{const{col:w,row:C,kind:P}=_,H=P===He.Balloon?37:P===He.Envelope?54:62,U={x:w*35,y:C<0?-40:0},B=aa.circle(w*_t,Math.min(-85,C*_t),H,{frictionAir:.021,restitution:.52});return pn.setMass(B,.26),kl.add(i.world,B),{piece:_,ball:B,anchor:U,radius:H,length:H+69+Math.max(0,-C-1)*65}}),l=300+t.target*22,m=t.motors?.48+t.fuel*6.4/t.motors:1/0;let g=0,p=0,v,A=0,b=0;const T=a.position.y,x=()=>T-a.position.y,y=()=>t.cold?Math.max(.06,1-g*.58):1,S=()=>g>=m&&a.velocity.y>0;function E(_){g=++p*oa;const w=Math.min(1,Math.exp((l+220-x())/280)),C=Math.sin(a.angle),P=Math.cos(a.angle);for(const{piece:B,ball:I,anchor:N,length:O}of h){const W=B.kind,G=W===He.Balloon?2:(wt[W].lift+2*t.burners/t.gas)*y();pn.applyForce(I,I.position,{x:0,y:-325e-6-G*64e-5*w});const j=d(N),ae=At.sub(I.position,j),ve=At.magnitude(ae);if(ve<=O)continue;const be=At.mult(ae,1/ve),$=At.sub(j,a.position),Z=At.dot(be,At.sub(I.velocity,a.velocity))-a.angularVelocity*At.cross($,be),re=Math.max(0,(ve-O)*23e-5+Z*62e-5),xe=At.mult(be,re);pn.applyForce(a,j,xe),pn.applyForce(I,I.position,At.neg(xe))}for(const B of r){const I=B.kind;if(I===He.Heat||!wt[I].lift||la(I)&&g>=m)continue;const N=(wt[I].lift+(la(I)?Math.min(4,4*t.fuel/t.motors):0))*67e-5*w,O=la(I)||[He.Rotor,He.Prop,He.Fan,He.Turbine,He.Ring,He.Crystal].includes(I);pn.applyForce(a,d(z0(B)),O?{x:C*N,y:-P*N}:{x:0,y:-N})}const H=a.velocity.x*P+a.velocity.y*C;a.force.x-=H*P*a.mass*12e-5,a.force.y-=H*C*a.mass*12e-5,a.torque-=a.angularVelocity*a.inertia*89e-5,S()&&(a.force.y-=a.mass*9e-5*a.velocity.y),_&&pn.applyForce(a,d({x:0,y:0}),At.mult(_,a.mass*4e-6));const U=a.velocity.y;Vl.update(i,oa*1e3),U>1&&a.velocity.y<U*.3&&(b=g),Math.abs(a.angle)>Math.abs(A)&&(A=a.angle),v===void 0&&e!==kt&&x()>=l&&t.required===void 0&&Math.cos(a.angle)>.5&&(v=g)}function M(_,w){for(;p<Math.floor(_/oa);)E(w);return{origin:d({x:0,y:0}),angle:a.angle,altitude:x(),height:l,ground:u,time:g,impact:b,tip:A,wonAt:v,chute:S(),fuel:m===1/0?1:Math.max(0,1-g/m),heat:y(),balloons:h.map(({piece:P,ball:H,anchor:U,radius:B})=>({piece:P,position:{...H.position},anchor:d(U),radius:B}))}}return{advance:M}}const k0="/games/wobble-worlds/assets/blocks-DcMDRHdt.webp",V0="/games/wobble-worlds/assets/cabins-BIaOg-v-.webp",G0="/games/wobble-worlds/assets/flyParts-ph4pOvUx.webp",W0="/games/wobble-worlds/assets/flyWorlds-BoRRxonU.webp",X0="/games/wobble-worlds/assets/spaceToys-Bbk_fBCz.webp",Y0="/games/wobble-worlds/assets/factory-DmrNfF22.webp",q0="/games/wobble-worlds/assets/voyage-B9CtCihI.webp";function ii(s){const e=new Image;return e.src=s,e}const $0=ii(X0),Gl=ii(Y0),Wl=ii(q0),Xl=[[23,17,161,164],[179,12,315,168],[346,15,464,166],[511,8,603,171],[22,175,158,318],[174,171,316,315],[331,174,478,315],[503,174,605,318],[10,336,159,447],[160,331,328,456],[330,319,472,463],[481,318,628,459],[1,467,177,605],[176,460,327,609],[327,463,474,608],[481,472,621,602],[11,10,149,154],[174,8,302,151],[324,25,477,141],[483,35,639,131],[2,173,153,287],[164,182,316,292],[318,185,481,272],[505,154,618,299],[4,319,155,438],[176,299,301,453],[321,296,470,445],[478,316,638,430],[9,464,151,593],[175,458,303,602],[331,458,470,598],[487,458,631,599],[23,11,136,153],[169,8,311,154],[335,10,460,153],[475,54,640,123],[0,194,160,287],[163,161,317,301],[322,192,474,292],[476,188,640,288],[0,350,160,443],[170,321,312,467],[316,342,476,454],[476,343,640,452],[1,522,159,602],[186,480,293,634],[316,502,479,609],[505,478,609,636],[6,0,157,155],[190,0,304,155],[322,22,475,147],[478,0,638,157],[1,157,159,312],[160,166,320,305],[326,156,476,313],[474,165,640,293],[1,330,160,452],[164,312,318,468],[318,317,475,463],[477,321,640,457],[4,476,155,625],[174,466,306,628],[313,486,478,610],[478,486,640,624],[11,10,153,153],[169,10,311,154],[329,10,470,153],[489,10,629,154],[9,177,150,310],[168,176,308,310],[315,181,486,299],[486,163,639,317],[10,327,150,468],[170,326,310,468],[329,327,470,468],[489,327,629,469],[1,476,158,626],[175,475,298,625],[319,481,473,628],[483,476,637,628]],K0=[$0,ii(V0),ii(G0),ii(W0),ii(k0)],Nt=(s,e=0,t=1)=>Math.max(e,Math.min(t,s));function Yl(s){if(s.grid)return s;const e=[];for(const t of s.ship)wt[t.kind]&&Hc(e,t.kind,t.col,1-t.row);return{base:s.base,ship:e,grid:!0}}function ar(s,e){try{return JSON.parse(localStorage.getItem("wobble."+s)??"null")??e}catch{return e}}function Yn(s,e){try{localStorage.setItem("wobble."+s,JSON.stringify(e))}catch{}}function Z0(){const s=ar("flight",0);return ni[s]||s===kt?s:0}function J0(s,e,t){const i=s===kt,r=ni[s],n=i?"crazy":"machine"+s;let o=ar("flown",0);const a=ar(n,{base:i?0:s,ship:[]}),f=Yl(a),{ship:u}=f;let c=f.base;const d=["ship","sandbox"].map(D=>({base:7,ship:ar(D,[])})).filter(D=>D.ship.length),h=ar("favorites",d).map(Yl);!i&&!a.grid&&u.length&&(l()<0&&h.push(structuredClone(f)),Yn("favorites",h),u.length=0,Yn(n,f));function l(){return h.findIndex(D=>JSON.stringify(D)===JSON.stringify(f))}Yn("flight",s);const m=ni.slice(0,o+1),g=r?.tray??[...new Set([...m.flatMap(D=>D.tray),...d.length?ni[7].tray:[],...u.map(D=>D.kind)])],p=Math.ceil(g.length/7);let v=0,A=!1,b=0,T=-1,x=!1,y=1,S=0,E=0,M=0;const _=()=>g.slice(v*7,v*7+7),w=D=>(p>1?547:600)+(D-(_().length-1)/2)*Math.min(178,(p>1?990:1060)/_().length),C=document.createElement("canvas");C.style.cssText="position:absolute;inset:0;width:100%;height:100%",document.body.insertBefore(C,document.querySelector("nav"));const P=C.getContext("2d");let H,U,B={x:600,y:331},I=-1,N=!1,O=0,W=oo(u,s);function G(){x=!1,M=b,W=oo(u,s),Yn(n,f)}let j;function ae(D){return{x:(D.clientX-S)/y,y:(D.clientY-E)/y}}const ve=[];C.onpointerdown=D=>{if(!D.isPrimary||j)return;const R=ae(D),F=(X,ge,ie=50,Me=50)=>Math.abs(X-R.x)<ie&&Math.abs(ge-R.y)<Me;if(A){Ke(R);return}if(T>=0){if(I<0&&(!x||R.y<570)){C.setPointerCapture(D.pointerId),be(R);return}if(!x)return;I>=0&&F(763,641,145)?t(3,s+1):F(I>=0?440:600,641,145)&&(T=-1,H=void 0,U=void 0,e(580,310));return}if(F(188,180,69)){const X=l();X>=0?h.splice(X,1):h.unshift(structuredClone(f)),Yn("favorites",h),e(460,X>=0?230:940);return}if(i&&F(1050,260,116,94)){c=f.base=(c+1)%m.length,G();return}if(F(975,44,86)){A=!0;return}if(F(1050,505,116)){T=b,H=H0(u,s),I=-1,U=void 0,N=!1,O=0,x=!1,e(300,600),e(460,900,.16);for(let X=0;X<8;X++)e(c<2?320+X*52:68+X*10,c<2?540+X*54:50,.3+X*.09);return}if(F(154,505,103)){u.length=0,G(),e(400,110);return}if(p>1&&F(1140,669,58,70)){v=(v+1)%p;return}const V=ve.slice().reverse().find(X=>F(X.x,X.y,X.w/2,X.h/2))?.piece,K=V?.kind??_().find((X,ge)=>F(w(ge),667,72,72));K!==void 0&&(j={kind:K,source:V,start:R,pos:R},C.setPointerCapture(D.pointerId))};function be(D){U={x:Nt(D.x-B.x,-175,175),y:Nt(D.y-B.y,-160,160)}}C.onpointermove=D=>{D.isPrimary&&U&&be(ae(D)),D.isPrimary&&j&&(j.pos=ae(D))},C.onpointercancel=()=>{U=void 0,j=void 0},C.onpointerup=D=>{if(D.isPrimary&&(U=void 0),!j||!D.isPrimary)return;const{kind:R,start:F,source:V}=j,K=ae(D);j=void 0;const X=Math.hypot(F.x-K.x,F.y-K.y)<27;V&&B0(u,V),(X?!V:K.y<590)&&Hc(u,R,X?void 0:Ge(K).col,X?void 0:Ge(K).row),G(),e(V?550:420,V?250:790)};function $(D,R,F,V,K,X=!1){const ge=K0[Math.floor(D/16)];if(!ge.naturalWidth)return;const[ie,Me,Re,se]=Xl[D],oe=ge.naturalWidth/640,ue=K??V*(se-Me)/(Re-ie);P.save(),P.translate(R,F),X&&P.scale(-1,1),P.drawImage(ge,ie*oe,Me*oe,(Re-ie)*oe,(se-Me)*oe,-V/2,-ue/2,V,ue),P.restore()}function Z(D,R,F,V,K="#233458eb",X=24){P.fillStyle=K,P.beginPath(),P.roundRect(D-F/2,R-V/2,F,V,X),P.fill()}function re(D,R,F,V,K="white"){P.font="1000 "+V+"px system-ui",P.textAlign="center",P.textBaseline="middle",P.strokeStyle="#342044",P.lineWidth=V*.17,P.lineJoin="round",P.strokeText(String(D),R,F),P.fillStyle=K,P.fillText(String(D),R,F)}function xe(D,R,F,V,K=!1){Z(R,F+8,V,80,K?"#93243c":"#ac5229",42),Z(R,F,V,80,K?"#ff3e42":"#ffc644",42),Z(R,F-30,V-74,6,"#ffffff82"),re(D,R,F,K?36:29)}function Ee(D){D.naturalWidth&&P.drawImage(D,-S/y,-E/y,innerWidth/y,innerHeight/y)}function pe(D,R,F,V){const[K,X,ge,ie]=Xl[D];$(D,R,F,V*Math.min(1,(ge-K)/(ie-X)))}const Ge=({x:D,y:R})=>({col:Math.round((D-600)/_t),row:Math.round((R-331)/_t)}),z=[16,17,64,65,66,74,67,0,72,0,73,75],je=()=>z[c];function Fe(D,R,F,V=0,K=!1,X=0,ge=0){P.save(),P.translate(D,R),P.rotate(V),P.scale(F,F);const ie=ge>=1,Me=u.filter(ue=>!K&&ue===j?.source||K&&Ui(ue.kind)?!1:!K||I<0?!0:!(c===4&&[He.Gift,He.Bear].includes(ue.kind)||[9,11].includes(c)&&ue.kind===He.Satellite));if(!K){const ue=j&&j.pos.y<590?Ge(j.pos):void 0,me=ue&&j&&Me.length<20?zc(Me,j.kind,ue.col,ue.row):void 0;for(const le of Me.length>=20?[]:Bc(Me)){const ye=le.col*_t,k=le.row*_t;le.col===me?.col&&le.row===me.row?Z(ye,k,91,88,"#ffec70ea",19):(Z(ye,k,j?63:36,j?63:36,j?"#ffffff99":"#ffffff53",19),re("+",ye,k,j?29:19,"#fff6b8"))}}function Re(ue){const me=K&&I>=0&&c===9&&ue.kind===He.Booster?Nt((X-.45)*3)**2:0;return{a:ue.col*_t+Math.sign(ue.col)*me*150,b:ue.row*_t+me*1100,detached:me}}const se=[{a:0,b:0}],oe=Me.filter(ue=>!Ui(ue.kind)).map(Re).filter(ue=>!ue.detached);for(;oe.length;){let ue=1/0,me=0,le=se[0];for(const k of se)oe.forEach((te,fe)=>{const Ae=(k.a-te.a)**2+(k.b-te.b)**2;Ae<ue&&(ue=Ae,me=fe,le=k)});const ye=oe.splice(me,1)[0];for(const[k,te]of[["#7c3d20",24],["#ffb32a",17],["#ffe28b",6]])P.strokeStyle=k,P.lineWidth=te,P.beginPath(),P.moveTo(le.a,le.b),P.lineTo(ye.a,ye.b),P.stroke();se.push(ye)}for(const ue of u.filter(me=>Ui(me.kind)&&me!==j?.source)){const me=ue.col*35,le=ue.row<0?-40:0;K||(P.strokeStyle="#724021",P.lineWidth=5,P.beginPath(),P.moveTo(me,le),P.lineTo(ue.col*_t,ue.row*_t),P.stroke()),P.strokeStyle="#bd7527",P.lineWidth=13,P.beginPath(),P.moveTo(0,le*.66),P.lineTo(me,le),P.stroke(),Z(me,le,17,17,"#ffb535")}pe(je(),0,0,99);for(const ue of Me){const{a:me,b:le}=Re(ue),ye=ue.kind;K||ve.push({piece:ue,x:D+me*F,y:R+le*F,w:95*F,h:91*F}),P.save(),P.translate(me,le),K&&[He.Booster,He.Engine,He.Jet,He.Crystal].includes(ye)&&(ie?pe(76,0,66,45):$(7,0,70,44,74+Math.sin(50*b)*18)),K&&[He.Prop,He.Fan,He.Turbine].includes(ye)&&!ie&&P.rotate(b*18),ye===He.Rotor&&!ie&&P.scale(.22+.78*Math.abs(Math.cos(b*(K?21:2))),1),[He.Blimp,He.Envelope,He.Balloon].includes(ye)&&(P.rotate(Math.sin(b*3+ue.col)*.09),ie&&P.scale(1.05,1-.84*ge)),ye===He.Heat&&ie&&P.scale(1,1-.8*ge),[He.Wing,He.Fin,He.Sweep,He.Solar].includes(ye)&&ue.col>0&&P.scale(-1,1);const k=[He.Rotor,He.Blimp,He.Wing,He.Sweep].includes(ye),te=!Me.some(fe=>fe!==ue&&fe.row===ue.row&&Math.abs(fe.col-ue.col)===1);pe(wt[ye].pic,0,0,k&&te&&ue.row!==0?170:k?108:94),P.restore()}P.restore()}let Le=0;function we(){return[...ni.map((R,F)=>({x:215+F%4*175,y:185+Math.floor(F/4)*176,i:F})),{x:951,y:173,i:kt}]}function Ke(D){const R=(F,V,K,X)=>Math.abs(F-D.x)<K&&Math.abs(V-D.y)<X;for(const{x:F,y:V,i:K}of we())if(R(F,V,K===kt?134:80,79)){K<=o||K===kt?t(3,K):e(490,320);return}if(R(953,615,124,39)&&h.length>4){Le=(Le+1)%Math.ceil(h.length/4);return}for(let F=0;F<4;F++){const V=h[F+Le*4];if(V&&R(882+F%2*137,365+Math.floor(F/2)*139,65,66)){Yn("crazy",V),t(3,kt);return}}A=!1}function _e(){Z(600,375,2400,1800,"#1d1b3dc9"),Z(600,375,1040,616,"#24365b",50),re("×",1080,99,40);for(const{x:D,y:R,i:F}of we()){const V=F>o&&F!==kt;P.globalAlpha=V?.45:1,Z(D,R,F===kt?268:156,148,F===s?"#ffcd49":"#fff1c8"),F===kt?(pe(47,D-52,R-16,82),pe(32,D+46,R-17,83),re("Crazy Workshop",D,R+46,24)):(pe(16+F,D,R,124),re(F+1,D-54,R-50,25),F<o&&pe(60,D+53,R+47,49)),P.globalAlpha=1}re("Favorites",950,278,27,"#ffbfc3"),h.slice(Le*4,Le*4+4).forEach((D,R)=>{const F=882+R%2*137,V=365+Math.floor(R/2)*139;Z(F,V,126,126,"#ace7ff"),pe(z[D.base],F,V-11,45);for(const K of D.ship)pe(wt[K.kind].pic,F+K.col*16,V-11+K.row*16,18);D.ship.slice(0,4).forEach((K,X)=>pe(wt[K.kind].pic,F-43+X*29,V+42,30))}),h.length||pe(28,950,427,100),h.length>4&&re("More  ›",953,615,28)}function Be(){if(A){_e();return}if(ve.length=0,Z(188,180,120,105,l()>=0?"#ffc943":"#233458eb"),pe(28,188,177,76),re(l()>=0?"✓":"+",227,206,33),i&&(Z(1050,260,223,174),pe(je(),1028,260,112),re("›",1130,260,52)),Fe(600,331,1+.04*Math.max(0,1-(b-M)*5)),xe("Clear",154,505,184),xe("Launch!",1050,505,226,!0),Z(982,44,157,64),re("Trips ▾",982,44,28),re(r?.name??"Crazy Workshop",600,45,36,"#ffec85"),r){Z(1050,256,224,266),pe(r.goal,1050,203,134),Z(1050,296,184,22,"#14223d");const D=180*Nt(W.power/W.target);D&&Z(960+D/2,296,D,18,"#8df059"),r.bring.forEach((R,F)=>{const V=1050+(F-(r.bring.length-1)/2)*Math.min(58,200/r.bring.length),K=u.filter(X=>X.kind===R).length>r.bring.slice(0,F).filter(X=>X===R).length;Z(V,347,49,49,K?"#83ef81":"#fff3d8",14),pe(wt[R].pic,V,347,42)})}_().forEach((D,R)=>{const F=w(R),V=W.hint===D&&(s<3||x||Math.floor(b-M)>10);Z(F,674,135,130,"#743826"),Z(F,666,135,130,V?"#ffd43c":"#fff2cd"),V&&Z(F,666,121,116,"#fff9cb"),pe(wt[D].pic,F,664,101+(V?Math.sin(b*5)*7:0));const K=u.filter(X=>X.kind===D).length;K&&re(K,F+46,711,29)}),p>1&&xe("›",1140,665,92),j&&(P.globalAlpha=.78,pe(wt[j.kind].pic,j.pos.x,j.pos.y-27,105),P.globalAlpha=1)}function lt(D){if(!H)return;const R=I<0?D*.84:I*.84+Math.min(.18,(D-I)*.19),F=H.advance(R,U);I<0&&F.wonAt!==void 0&&(I=D);const V=I>=0,K=D-I,{origin:X,angle:ge,altitude:ie,height:Me,ground:Re}=F,se=Nt(ie/Me),oe=.73,ue=Math.cos(ge),me=Math.sin(ge),le=X.x*oe,ye=600+Nt(le,-258,212),k=Math.min(0,...u.filter(he=>!Ui(he.kind)).map(he=>_t*(he.col*me+he.row*ue)),...F.balloons.map(he=>he.position.y-X.y-he.radius+45)),te=Math.max(59-k*oe,Nt(517+(X.y-Re)*oe,238,460)),fe=te+(Re-X.y)*oe;B={x:ye,y:te};const Ae=innerWidth/y,ce=innerHeight/y,ne=Math.max(ce*1.8,Ae*1.5);Wl.naturalWidth&&P.drawImage(Wl,-S/y,-E/y-(ne-ce)*(1-se*(c<7?.22:.88)),Ae,ne),P.save(),P.globalAlpha=Nt(1-ie/270),P.translate(0,fe-535),Ee(Gl),P.restore();for(let he=0;he<8;he++){const qe=((he*401-le*.56)%1550+1550)%1550-175,at=(he*193+fe*.72)%1130-206;ie>60&&pe(c<7?8:60,qe,at,c<7?124:41)}if(fe<780&&ie<260){P.save(),P.globalAlpha=Nt(1-ie/260),Z(600,fe+13,894,31,"#783e29"),Z(600,fe+5,894,10,"#ffc247");for(let he=0;he<10;he++)Z(195+he*90,fe+18,42,10,"#442e40");P.restore()}const Ce=967,Ne=Nt(te+(ie-Me)*oe,141,320);if(r){(c===2||c===8)&&pe(c===2?50:54,Ce,Ne+98,216);const he=u.find(xt=>xt.kind===He.Hook),qe=V&&he?Nt(K*1.65):0,at=(he?.col??0)*_t*oe,an=(he?.row??0)*_t*oe;if(pe(c===8?58:r.goal,Ce+(ye+at*ue-an*me-Ce)*qe,Ne+(te+at*me+an*ue+53-Ne)*qe-Math.sin(qe*Math.PI)*100,he?81:194),V&&[4,9,11].includes(c)){const xt=Nt(K*1.5),Bn=ye+(Ce-ye)*xt,fi=te+(Ne-80-te)*xt-100*Math.sin(xt*Math.PI);c===4?(pe(29,Bn-29,fi,64),pe(31,Bn+29,fi,64)):pe(55,Bn,fi,100),c===11&&pe(13,Ce,Ne,Nt(K)*193)}Z(1148,299,28,291,"#273056bb"),se&&Z(1148,439-se*140,16,se*280,"#9dea61"),pe(60,1148,150,51)}if(c===0)for(let he=0;he<3;he++)pe(62,115+he*151-le*.35,415-he*56+ie*.35,72);W.motors&&(pe(2,136,135,68),Z(136,194,163,31),F.fuel>0&&Z(62+74*F.fuel,194,148*F.fuel,17,F.fuel<.25?"#ff6040":"#99ec60"));for(const he of F.balloons){const qe=ye+(he.anchor.x-X.x)*oe,at=te+(he.anchor.y-X.y)*oe,an=ye+(he.position.x-X.x)*oe,xt=te+(he.position.y-X.y)*oe;P.lineWidth=4,P.strokeStyle="#724021",P.beginPath(),P.moveTo(qe,at),P.quadraticCurveTo((qe+an)/2,(at+xt)/2+Math.max(0,89-Math.hypot(qe-an,at-xt))*.5,an,xt),P.stroke(),Z(qe,at,14,14,"#ffb535")}if(F.chute){const he=te-168;P.strokeStyle="#6b422d",P.lineWidth=3;for(const qe of[-1,1])P.beginPath(),P.moveTo(ye,te),P.lineTo(ye+qe*87,he),P.stroke();$(14,ye,he,202,154)}Fe(ye,te,oe,ge,!0,V?K+1:0,1-F.fuel);for(const he of F.balloons){const qe=ye+(he.position.x-X.x)*oe,at=te+(he.position.y-X.y)*oe;P.save(),P.translate(qe,at),P.rotate(Math.atan2(he.position.x-he.anchor.x,he.anchor.y-he.position.y)),he.piece.kind!==He.Balloon&&P.scale(1,.17+.83*F.heat),pe(wt[he.piece.kind].pic,0,0,he.radius*oe*2.35),P.restore()}!x&&D<.85&&re("↔",600,60,44,"#ffe584"),U&&(P.strokeStyle="white",P.lineWidth=5,P.beginPath(),P.moveTo(ye,te),P.lineTo(ye+U.x,te+U.y),P.stroke()),F.impact>O+.18&&(O=F.impact,e(115,480));const Qe=Math.abs(F.tip)>Math.PI/3;if(!V&&F.time>1.15){const he=W.motors&&F.fuel<=0;if((he||W.cold||Qe||F.impact)&&(re(he?"Pffft!":W.cold?"Fffffff…":Qe?"Whoooa!":"Boing!",600,69,45,"#ffec85"),Qe||F.impact))for(let qe=0;qe<3;qe++)pe(qe===1?79:60,ye+107*Math.cos(b*5+qe*2.094),te-92+22*Math.sin(b*5+qe*2.094),45)}if(!(!V&&D<3.15||V&&K<.55)){if((!x||V&&!N)&&(x=!0,V&&(N=!0,s>=o&&(o=s+1,Yn("flown",o)),[392,494,587,784].forEach((he,qe)=>e(he,he,.11*qe)))),V){for(let he=0;he<48;he++){const qe=he*2.4,at=120+he%7*54;pe(60,600+Math.cos(qe)*at,290+Math.sin(qe)*at+K*310,18+he%24)}re(r.name+"!",600,539,44,"#ffec85")}else if(!i){Z(972,428,154,92);const he=W.hint??W.extra;Qe?re(F.tip<0?"←":"→",972,428,64,"#ffdb54"):he!==void 0&&(re("+",933,428,42),pe(wt[he].pic,1e3,428,74))}xe("↻  Build again",V?440:600,641,278),V&&xe(s===kt-1?"Workshop ›":"Next trip ›",763,641,280),V&&pe(s===kt-1?47:17+s,781,592,64)}}let rt=performance.now();return{frame(D){const R=Math.min(.09,(D-rt)/1e3);rt=D,b+=R;const F=Math.min(2,devicePixelRatio);(C.width!==Math.round(innerWidth*F)||C.height!==Math.round(innerHeight*F))&&(C.width=Math.round(innerWidth*F),C.height=Math.round(innerHeight*F)),y=Math.min(innerWidth/1200,innerHeight/750),S=(innerWidth-1200*y)/2,E=(innerHeight-750*y)/2,P.setTransform(y*F,0,0,y*F,S*F,E*F),T<0?(Ee(Gl),Be()):lt(b-T)},stop(){C.remove()}}}let Pn;const Wi=new a0({antialias:!0,alpha:!0}),To=Wi.domElement;document.body.prepend(To);function kc(){Wi.setPixelRatio(Math.min(devicePixelRatio,2)),Wi.setSize(innerWidth,innerHeight)}kc();window.onresize=kc;const or=document.querySelector("header"),Ss=document.querySelector("nav"),ca=document.querySelector("footer");window.self!==window.top&&(Ss.style.left="108px");let Qn;function as(s,e,t=0){if(!Qn)return;const i=Qn.createOscillator(),r=Qn.createGain(),n=Qn.currentTime+t;i.type="triangle",i.frequency.setValueAtTime(s,n),i.frequency.exponentialRampToValueAtTime(e,n+.19),r.gain.setValueAtTime(.14,n),r.gain.exponentialRampToValueAtTime(.001,n+.31),i.connect(r).connect(Qn.destination),i.start(n),i.stop(n+.32)}let Ao=-1,Vc=0,lo=!1,bo;function oi(s,e=s===1?T0():s===2?x0():s===3?Z0():0){if(Pn?.stop(),Pn=void 0,To.style.visibility=s>=0&&s!==2?"hidden":"visible",Ao=s,Vc=e,lo=!1,bo=void 0,or.hidden=s>=0,Ss.hidden=s<0,ca.replaceChildren(),ca.classList.toggle("top",s<3),s<0){document.body.style.background="",or.style.transform="";return}if(s===3){Pn=J0(e,as,oi);return}const t=[5,Bi.length,Oi.length][s];for(let i=0;i<t;i++){const r=document.createElement("i");i<=e&&(r.style.background="#ffce31"),ca.append(r)}if(s===0||s===1){Pn=(s===0?F0:A0)(e,as,oi);return}if(s===2){Pn=_0(e,as,oi,Wi);return}}Ss.children[0].addEventListener("click",()=>oi(-1));Ss.children[1].addEventListener("click",()=>oi(Ao,Vc));To.onpointerdown=s=>{if(!(Pn||lo||!s.isPrimary)&&(Qn??=new AudioContext,Qn.resume(),Ao<0)){const e=or.getBoundingClientRect(),t=(s.clientX-e.left)/e.width,i=(s.clientY-e.top)/e.height;if(i<.15||i>1||t<.06||t>.94)return;const r=(t>.5?1:0)+(i>.53?2:0);or.style.transformOrigin=t*100+"% "+i*100+"%",lo=!0,as(250,780);const n=performance.now();bo=o=>{const a=Math.min(1,(o-n)/400)**2;or.style.transform="scale("+(1+a*1.25)+")",a===1&&oi(r)}}};oi(-1);Wi.setAnimationLoop(()=>{const s=performance.now();Pn?Pn.frame(s):(Wi.clear(),bo?.(s))});
