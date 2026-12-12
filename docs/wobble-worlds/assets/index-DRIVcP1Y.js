(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const n of r)if(n.type==="childList")for(const o of n.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const n={};return r.integrity&&(n.integrity=r.integrity),r.referrerPolicy&&(n.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?n.credentials="include":r.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(r){if(r.ep)return;r.ep=!0;const n=t(r);fetch(r.href,n)}})();function ya(s,e,t,i,r,n){const o=document.createElement("dialog");o.className="ponds",o.innerHTML='<form method="dialog"><button aria-label="Close">×</button></form><strong></strong><section></section>',o.querySelector("strong").textContent="Choose a "+s.toLowerCase(),n&&o.classList.add("trips"),t===8&&(o.querySelector("section").style.gridTemplateColumns="repeat(4,1fr)");for(let c=0;c<t;c++){const u=document.createElement("button");u.textContent=n?.[c]??String(c+1),c===e&&u.setAttribute("aria-current","true"),u.onclick=()=>i(c),o.querySelector("section").append(u)}document.body.append(o);const a=document.createElement("button");return a.className="choose",a.textContent=s+" "+(e+1)+" ▾",a.onclick=()=>{r(),o.showModal()},document.body.append(a),{get open(){return o.open},remove(){o.remove(),a.remove()}}}const Ea="180",Zl=0,qa=1,Jl=2,nl=1,jl=2,tn=3,Tn=0,yt=1,Ot=2,Sn=0,vi=1,Ka=2,$a=3,Za=4,Ql=5,Bn=100,ec=101,tc=102,nc=103,ic=104,rc=200,sc=201,ac=202,oc=203,Rs=204,Cs=205,lc=206,cc=207,fc=208,uc=209,hc=210,dc=211,pc=212,mc=213,gc=214,Ps=0,Ds=1,Ls=2,Si=3,Is=4,Us=5,Ns=6,Fs=7,il=0,vc=1,xc=2,yn=0,_c=1,Mc=2,Sc=3,yc=4,Ec=5,Tc=6,Ac=7,rl=300,yi=301,Ei=302,Os=303,Bs=304,Br=306,zs=1e3,Gn=1001,Hs=1002,zt=1003,wc=1004,nr=1005,Yt=1006,Wr=1007,Wn=1008,on=1009,sl=1010,al=1011,Gi=1012,Ta=1013,qn=1014,sn=1015,$i=1016,Aa=1017,wa=1018,Wi=1020,ol=35902,ll=35899,cl=1021,fl=1022,Bt=1023,Xi=1026,Yi=1027,ul=1028,ba=1029,hl=1030,Ra=1031,Ca=1033,wr=33776,br=33777,Rr=33778,Cr=33779,Vs=35840,ks=35841,Gs=35842,Ws=35843,Xs=36196,Ys=37492,qs=37496,Ks=37808,$s=37809,Zs=37810,Js=37811,js=37812,Qs=37813,ea=37814,ta=37815,na=37816,ia=37817,ra=37818,sa=37819,aa=37820,oa=37821,la=36492,ca=36494,fa=36495,ua=36283,ha=36284,da=36285,pa=36286,bc=3200,Rc=3201,Cc=0,Pc=1,xn="",St="srgb",Ti="srgb-linear",Ur="linear",je="srgb",Zn=7680,Ja=519,Dc=512,Lc=513,Ic=514,dl=515,Uc=516,Nc=517,Fc=518,Oc=519,ma=35044,ja="300 es",qt=2e3,Nr=2001;class bi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const n=r.indexOf(t);n!==-1&&r.splice(n,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let n=0,o=r.length;n<o;n++)r[n].call(this,e);e.target=null}}}const pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xr=Math.PI/180,ga=180/Math.PI;function En(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pt[s&255]+pt[s>>8&255]+pt[s>>16&255]+pt[s>>24&255]+"-"+pt[e&255]+pt[e>>8&255]+"-"+pt[e>>16&15|64]+pt[e>>24&255]+"-"+pt[t&63|128]+pt[t>>8&255]+"-"+pt[t>>16&255]+pt[t>>24&255]+pt[i&255]+pt[i>>8&255]+pt[i>>16&255]+pt[i>>24&255]).toLowerCase()}function Xe(s,e,t){return Math.max(e,Math.min(t,s))}function Bc(s,e){return(s%e+e)%e}function Yr(s,e,t){return(1-t)*s+t*e}function Xt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Qe(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Ge{constructor(e=0,t=0){Ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Xe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),n=this.x-e.x,o=this.y-e.y;return this.x=n*i-o*r+e.x,this.y=n*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zi{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,n,o,a){let c=i[r+0],u=i[r+1],f=i[r+2],d=i[r+3];const h=n[o+0],l=n[o+1],m=n[o+2],v=n[o+3];if(a===0){e[t+0]=c,e[t+1]=u,e[t+2]=f,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=l,e[t+2]=m,e[t+3]=v;return}if(d!==v||c!==h||u!==l||f!==m){let p=1-a;const g=c*h+u*l+f*m+d*v,A=g>=0?1:-1,w=1-g*g;if(w>Number.EPSILON){const _=Math.sqrt(w),y=Math.atan2(_,g*A);p=Math.sin(p*y)/_,a=Math.sin(a*y)/_}const T=a*A;if(c=c*p+h*T,u=u*p+l*T,f=f*p+m*T,d=d*p+v*T,p===1-a){const _=1/Math.sqrt(c*c+u*u+f*f+d*d);c*=_,u*=_,f*=_,d*=_}}e[t]=c,e[t+1]=u,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,n,o){const a=i[r],c=i[r+1],u=i[r+2],f=i[r+3],d=n[o],h=n[o+1],l=n[o+2],m=n[o+3];return e[t]=a*m+f*d+c*l-u*h,e[t+1]=c*m+f*h+u*d-a*l,e[t+2]=u*m+f*l+a*h-c*d,e[t+3]=f*m-a*d-c*h-u*l,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,n=e._z,o=e._order,a=Math.cos,c=Math.sin,u=a(i/2),f=a(r/2),d=a(n/2),h=c(i/2),l=c(r/2),m=c(n/2);switch(o){case"XYZ":this._x=h*f*d+u*l*m,this._y=u*l*d-h*f*m,this._z=u*f*m+h*l*d,this._w=u*f*d-h*l*m;break;case"YXZ":this._x=h*f*d+u*l*m,this._y=u*l*d-h*f*m,this._z=u*f*m-h*l*d,this._w=u*f*d+h*l*m;break;case"ZXY":this._x=h*f*d-u*l*m,this._y=u*l*d+h*f*m,this._z=u*f*m+h*l*d,this._w=u*f*d-h*l*m;break;case"ZYX":this._x=h*f*d-u*l*m,this._y=u*l*d+h*f*m,this._z=u*f*m-h*l*d,this._w=u*f*d+h*l*m;break;case"YZX":this._x=h*f*d+u*l*m,this._y=u*l*d+h*f*m,this._z=u*f*m-h*l*d,this._w=u*f*d-h*l*m;break;case"XZY":this._x=h*f*d-u*l*m,this._y=u*l*d-h*f*m,this._z=u*f*m+h*l*d,this._w=u*f*d+h*l*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],n=t[8],o=t[1],a=t[5],c=t[9],u=t[2],f=t[6],d=t[10],h=i+a+d;if(h>0){const l=.5/Math.sqrt(h+1);this._w=.25/l,this._x=(f-c)*l,this._y=(n-u)*l,this._z=(o-r)*l}else if(i>a&&i>d){const l=2*Math.sqrt(1+i-a-d);this._w=(f-c)/l,this._x=.25*l,this._y=(r+o)/l,this._z=(n+u)/l}else if(a>d){const l=2*Math.sqrt(1+a-i-d);this._w=(n-u)/l,this._x=(r+o)/l,this._y=.25*l,this._z=(c+f)/l}else{const l=2*Math.sqrt(1+d-i-a);this._w=(o-r)/l,this._x=(n+u)/l,this._y=(c+f)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,n=e._z,o=e._w,a=t._x,c=t._y,u=t._z,f=t._w;return this._x=i*f+o*a+r*u-n*c,this._y=r*f+o*c+n*a-i*u,this._z=n*f+o*u+i*c-r*a,this._w=o*f-i*a-r*c-n*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,n=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+n*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=n,this;const c=1-a*a;if(c<=Number.EPSILON){const l=1-t;return this._w=l*o+t*this._w,this._x=l*i+t*this._x,this._y=l*r+t*this._y,this._z=l*n+t*this._z,this.normalize(),this}const u=Math.sqrt(c),f=Math.atan2(u,a),d=Math.sin((1-t)*f)/u,h=Math.sin(t*f)/u;return this._w=o*d+this._w*h,this._x=i*d+this._x*h,this._y=r*d+this._y*h,this._z=n*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class K{constructor(e=0,t=0,i=0){K.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qa.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qa.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6]*r,this.y=n[1]*t+n[4]*i+n[7]*r,this.z=n[2]*t+n[5]*i+n[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,n=e.elements,o=1/(n[3]*t+n[7]*i+n[11]*r+n[15]);return this.x=(n[0]*t+n[4]*i+n[8]*r+n[12])*o,this.y=(n[1]*t+n[5]*i+n[9]*r+n[13])*o,this.z=(n[2]*t+n[6]*i+n[10]*r+n[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,n=e.x,o=e.y,a=e.z,c=e.w,u=2*(o*r-a*i),f=2*(a*t-n*r),d=2*(n*i-o*t);return this.x=t+c*u+o*d-a*f,this.y=i+c*f+a*u-n*d,this.z=r+c*d+n*f-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*r,this.y=n[1]*t+n[5]*i+n[9]*r,this.z=n[2]*t+n[6]*i+n[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,n=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-n*a,this.y=n*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return qr.copy(this).projectOnVector(e),this.sub(qr)}reflect(e){return this.sub(qr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Xe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qr=new K,Qa=new Zi;class He{constructor(e,t,i,r,n,o,a,c,u){He.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,n,o,a,c,u)}set(e,t,i,r,n,o,a,c,u){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=n,f[5]=c,f[6]=i,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,n=this.elements,o=i[0],a=i[3],c=i[6],u=i[1],f=i[4],d=i[7],h=i[2],l=i[5],m=i[8],v=r[0],p=r[3],g=r[6],A=r[1],w=r[4],T=r[7],_=r[2],y=r[5],S=r[8];return n[0]=o*v+a*A+c*_,n[3]=o*p+a*w+c*y,n[6]=o*g+a*T+c*S,n[1]=u*v+f*A+d*_,n[4]=u*p+f*w+d*y,n[7]=u*g+f*T+d*S,n[2]=h*v+l*A+m*_,n[5]=h*p+l*w+m*y,n[8]=h*g+l*T+m*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],o=e[4],a=e[5],c=e[6],u=e[7],f=e[8];return t*o*f-t*a*u-i*n*f+i*a*c+r*n*u-r*o*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],o=e[4],a=e[5],c=e[6],u=e[7],f=e[8],d=f*o-a*u,h=a*c-f*n,l=u*n-o*c,m=t*d+i*h+r*l;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=d*v,e[1]=(r*u-f*i)*v,e[2]=(a*i-r*o)*v,e[3]=h*v,e[4]=(f*t-r*c)*v,e[5]=(r*n-a*t)*v,e[6]=l*v,e[7]=(i*c-u*t)*v,e[8]=(o*t-i*n)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,n,o,a){const c=Math.cos(n),u=Math.sin(n);return this.set(i*c,i*u,-i*(c*o+u*a)+o+e,-r*u,r*c,-r*(-u*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Kr.makeScale(e,t)),this}rotate(e){return this.premultiply(Kr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Kr=new He;function pl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function qi(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function zc(){const s=qi("canvas");return s.style.display="block",s}const eo={};function Ki(s){s in eo||(eo[s]=!0,console.warn(s))}function Hc(s,e,t){return new Promise(function(i,r){function n(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:r();break;case s.TIMEOUT_EXPIRED:setTimeout(n,t);break;default:i()}}setTimeout(n,t)})}const to=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),no=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vc(){const s={enabled:!0,workingColorSpace:Ti,spaces:{},convert:function(r,n,o){return this.enabled===!1||n===o||!n||!o||(this.spaces[n].transfer===je&&(r.r=an(r.r),r.g=an(r.g),r.b=an(r.b)),this.spaces[n].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[n].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===je&&(r.r=xi(r.r),r.g=xi(r.g),r.b=xi(r.b))),r},workingToColorSpace:function(r,n){return this.convert(r,this.workingColorSpace,n)},colorSpaceToWorking:function(r,n){return this.convert(r,n,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===xn?Ur:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,n=this.workingColorSpace){return r.fromArray(this.spaces[n].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,n,o){return r.copy(this.spaces[n].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,n){return Ki("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(r,n)},toWorkingColorSpace:function(r,n){return Ki("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(r,n)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ti]:{primaries:e,whitePoint:i,transfer:Ur,toXYZ:to,fromXYZ:no,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:St},outputColorSpaceConfig:{drawingBufferColorSpace:St}},[St]:{primaries:e,whitePoint:i,transfer:je,toXYZ:to,fromXYZ:no,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:St}}}),s}const Ke=Vc();function an(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function xi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Jn;class kc{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Jn===void 0&&(Jn=qi("canvas")),Jn.width=e.width,Jn.height=e.height;const r=Jn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Jn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qi("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),n=r.data;for(let o=0;o<n.length;o++)n[o]=an(n[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(an(t[i]/255)*255):t[i]=an(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Gc=0;class Pa{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gc++}),this.uuid=En(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let n;if(Array.isArray(r)){n=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?n.push($r(r[o].image)):n.push($r(r[o]))}else n=$r(r);i.url=n}return t||(e.images[this.uuid]=i),i}}function $r(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?kc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wc=0;const Zr=new K;class gt extends bi{constructor(e=gt.DEFAULT_IMAGE,t=gt.DEFAULT_MAPPING,i=Gn,r=Gn,n=Yt,o=Wn,a=Bt,c=on,u=gt.DEFAULT_ANISOTROPY,f=xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wc++}),this.uuid=En(),this.name="",this.source=new Pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=n,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zr).x}get height(){return this.source.getSize(Zr).y}get depth(){return this.source.getSize(Zr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zs:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case Hs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zs:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case Hs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}gt.DEFAULT_IMAGE=null;gt.DEFAULT_MAPPING=rl;gt.DEFAULT_ANISOTROPY=1;class lt{constructor(e=0,t=0,i=0,r=1){lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,n=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*n,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*n,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*n,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,n;const c=e.elements,u=c[0],f=c[4],d=c[8],h=c[1],l=c[5],m=c[9],v=c[2],p=c[6],g=c[10];if(Math.abs(f-h)<.01&&Math.abs(d-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+v)<.1&&Math.abs(m+p)<.1&&Math.abs(u+l+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(u+1)/2,T=(l+1)/2,_=(g+1)/2,y=(f+h)/4,S=(d+v)/4,E=(m+p)/4;return w>T&&w>_?w<.01?(i=0,r=.707106781,n=.707106781):(i=Math.sqrt(w),r=y/i,n=S/i):T>_?T<.01?(i=.707106781,r=0,n=.707106781):(r=Math.sqrt(T),i=y/r,n=E/r):_<.01?(i=.707106781,r=.707106781,n=0):(n=Math.sqrt(_),i=S/n,r=E/n),this.set(i,r,n,t),this}let A=Math.sqrt((p-m)*(p-m)+(d-v)*(d-v)+(h-f)*(h-f));return Math.abs(A)<.001&&(A=1),this.x=(p-m)/A,this.y=(d-v)/A,this.z=(h-f)/A,this.w=Math.acos((u+l+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xc extends bi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);const r={width:e,height:t,depth:i.depth},n=new gt(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=n.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,n=this.textures.length;r<n;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Pa(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kn extends Xc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ml extends gt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=zt,this.minFilter=zt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yc extends gt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=zt,this.minFilter=zt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ji{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(It.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(It.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=It.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const n=i.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=n.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,It):It.fromBufferAttribute(n,o),It.applyMatrix4(e.matrixWorld),this.expandByPoint(It);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ir.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ir.copy(i.boundingBox)),ir.applyMatrix4(e.matrixWorld),this.union(ir)}const r=e.children;for(let n=0,o=r.length;n<o;n++)this.expandByObject(r[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,It),It.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Li),rr.subVectors(this.max,Li),jn.subVectors(e.a,Li),Qn.subVectors(e.b,Li),ei.subVectors(e.c,Li),fn.subVectors(Qn,jn),un.subVectors(ei,Qn),Rn.subVectors(jn,ei);let t=[0,-fn.z,fn.y,0,-un.z,un.y,0,-Rn.z,Rn.y,fn.z,0,-fn.x,un.z,0,-un.x,Rn.z,0,-Rn.x,-fn.y,fn.x,0,-un.y,un.x,0,-Rn.y,Rn.x,0];return!Jr(t,jn,Qn,ei,rr)||(t=[1,0,0,0,1,0,0,0,1],!Jr(t,jn,Qn,ei,rr))?!1:(sr.crossVectors(fn,un),t=[sr.x,sr.y,sr.z],Jr(t,jn,Qn,ei,rr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,It).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(It).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Zt=[new K,new K,new K,new K,new K,new K,new K,new K],It=new K,ir=new Ji,jn=new K,Qn=new K,ei=new K,fn=new K,un=new K,Rn=new K,Li=new K,rr=new K,sr=new K,Cn=new K;function Jr(s,e,t,i,r){for(let n=0,o=s.length-3;n<=o;n+=3){Cn.fromArray(s,n);const a=r.x*Math.abs(Cn.x)+r.y*Math.abs(Cn.y)+r.z*Math.abs(Cn.z),c=e.dot(Cn),u=t.dot(Cn),f=i.dot(Cn);if(Math.max(-Math.max(c,u,f),Math.min(c,u,f))>a)return!1}return!0}const qc=new Ji,Ii=new K,jr=new K;class Da{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):qc.setFromPoints(e).getCenter(i);let r=0;for(let n=0,o=e.length;n<o;n++)r=Math.max(r,i.distanceToSquared(e[n]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ii.subVectors(e,this.center);const t=Ii.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ii,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ii.copy(e.center).add(jr)),this.expandByPoint(Ii.copy(e.center).sub(jr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Jt=new K,Qr=new K,ar=new K,hn=new K,es=new K,or=new K,ts=new K;class Kc{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Jt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jt.copy(this.origin).addScaledVector(this.direction,t),Jt.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Qr.copy(e).add(t).multiplyScalar(.5),ar.copy(t).sub(e).normalize(),hn.copy(this.origin).sub(Qr);const n=e.distanceTo(t)*.5,o=-this.direction.dot(ar),a=hn.dot(this.direction),c=-hn.dot(ar),u=hn.lengthSq(),f=Math.abs(1-o*o);let d,h,l,m;if(f>0)if(d=o*c-a,h=o*a-c,m=n*f,d>=0)if(h>=-m)if(h<=m){const v=1/f;d*=v,h*=v,l=d*(d+o*h+2*a)+h*(o*d+h+2*c)+u}else h=n,d=Math.max(0,-(o*h+a)),l=-d*d+h*(h+2*c)+u;else h=-n,d=Math.max(0,-(o*h+a)),l=-d*d+h*(h+2*c)+u;else h<=-m?(d=Math.max(0,-(-o*n+a)),h=d>0?-n:Math.min(Math.max(-n,-c),n),l=-d*d+h*(h+2*c)+u):h<=m?(d=0,h=Math.min(Math.max(-n,-c),n),l=h*(h+2*c)+u):(d=Math.max(0,-(o*n+a)),h=d>0?n:Math.min(Math.max(-n,-c),n),l=-d*d+h*(h+2*c)+u);else h=o>0?-n:n,d=Math.max(0,-(o*h+a)),l=-d*d+h*(h+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Qr).addScaledVector(ar,h),l}intersectSphere(e,t){Jt.subVectors(e.center,this.origin);const i=Jt.dot(this.direction),r=Jt.dot(Jt)-i*i,n=e.radius*e.radius;if(r>n)return null;const o=Math.sqrt(n-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,n,o,a,c;const u=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),f>=0?(n=(e.min.y-h.y)*f,o=(e.max.y-h.y)*f):(n=(e.max.y-h.y)*f,o=(e.min.y-h.y)*f),i>o||n>r||((n>i||isNaN(i))&&(i=n),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Jt)!==null}intersectTriangle(e,t,i,r,n){es.subVectors(t,e),or.subVectors(i,e),ts.crossVectors(es,or);let o=this.direction.dot(ts),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hn.subVectors(this.origin,e);const c=a*this.direction.dot(or.crossVectors(hn,or));if(c<0)return null;const u=a*this.direction.dot(es.cross(hn));if(u<0||c+u>o)return null;const f=-a*hn.dot(ts);return f<0?null:this.at(f/o,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ft{constructor(e,t,i,r,n,o,a,c,u,f,d,h,l,m,v,p){ft.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,n,o,a,c,u,f,d,h,l,m,v,p)}set(e,t,i,r,n,o,a,c,u,f,d,h,l,m,v,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=n,g[5]=o,g[9]=a,g[13]=c,g[2]=u,g[6]=f,g[10]=d,g[14]=h,g[3]=l,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ft().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/ti.setFromMatrixColumn(e,0).length(),n=1/ti.setFromMatrixColumn(e,1).length(),o=1/ti.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*n,t[5]=i[5]*n,t[6]=i[6]*n,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,n=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),u=Math.sin(r),f=Math.cos(n),d=Math.sin(n);if(e.order==="XYZ"){const h=o*f,l=o*d,m=a*f,v=a*d;t[0]=c*f,t[4]=-c*d,t[8]=u,t[1]=l+m*u,t[5]=h-v*u,t[9]=-a*c,t[2]=v-h*u,t[6]=m+l*u,t[10]=o*c}else if(e.order==="YXZ"){const h=c*f,l=c*d,m=u*f,v=u*d;t[0]=h+v*a,t[4]=m*a-l,t[8]=o*u,t[1]=o*d,t[5]=o*f,t[9]=-a,t[2]=l*a-m,t[6]=v+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*f,l=c*d,m=u*f,v=u*d;t[0]=h-v*a,t[4]=-o*d,t[8]=m+l*a,t[1]=l+m*a,t[5]=o*f,t[9]=v-h*a,t[2]=-o*u,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*f,l=o*d,m=a*f,v=a*d;t[0]=c*f,t[4]=m*u-l,t[8]=h*u+v,t[1]=c*d,t[5]=v*u+h,t[9]=l*u-m,t[2]=-u,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,l=o*u,m=a*c,v=a*u;t[0]=c*f,t[4]=v-h*d,t[8]=m*d+l,t[1]=d,t[5]=o*f,t[9]=-a*f,t[2]=-u*f,t[6]=l*d+m,t[10]=h-v*d}else if(e.order==="XZY"){const h=o*c,l=o*u,m=a*c,v=a*u;t[0]=c*f,t[4]=-d,t[8]=u*f,t[1]=h*d+v,t[5]=o*f,t[9]=l*d-m,t[2]=m*d-l,t[6]=a*f,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($c,e,Zc)}lookAt(e,t,i){const r=this.elements;return wt.subVectors(e,t),wt.lengthSq()===0&&(wt.z=1),wt.normalize(),dn.crossVectors(i,wt),dn.lengthSq()===0&&(Math.abs(i.z)===1?wt.x+=1e-4:wt.z+=1e-4,wt.normalize(),dn.crossVectors(i,wt)),dn.normalize(),lr.crossVectors(wt,dn),r[0]=dn.x,r[4]=lr.x,r[8]=wt.x,r[1]=dn.y,r[5]=lr.y,r[9]=wt.y,r[2]=dn.z,r[6]=lr.z,r[10]=wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,n=this.elements,o=i[0],a=i[4],c=i[8],u=i[12],f=i[1],d=i[5],h=i[9],l=i[13],m=i[2],v=i[6],p=i[10],g=i[14],A=i[3],w=i[7],T=i[11],_=i[15],y=r[0],S=r[4],E=r[8],x=r[12],M=r[1],b=r[5],R=r[9],I=r[13],V=r[2],N=r[6],z=r[10],F=r[14],D=r[3],L=r[7],H=r[11],O=r[15];return n[0]=o*y+a*M+c*V+u*D,n[4]=o*S+a*b+c*N+u*L,n[8]=o*E+a*R+c*z+u*H,n[12]=o*x+a*I+c*F+u*O,n[1]=f*y+d*M+h*V+l*D,n[5]=f*S+d*b+h*N+l*L,n[9]=f*E+d*R+h*z+l*H,n[13]=f*x+d*I+h*F+l*O,n[2]=m*y+v*M+p*V+g*D,n[6]=m*S+v*b+p*N+g*L,n[10]=m*E+v*R+p*z+g*H,n[14]=m*x+v*I+p*F+g*O,n[3]=A*y+w*M+T*V+_*D,n[7]=A*S+w*b+T*N+_*L,n[11]=A*E+w*R+T*z+_*H,n[15]=A*x+w*I+T*F+_*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],n=e[12],o=e[1],a=e[5],c=e[9],u=e[13],f=e[2],d=e[6],h=e[10],l=e[14],m=e[3],v=e[7],p=e[11],g=e[15];return m*(+n*c*d-r*u*d-n*a*h+i*u*h+r*a*l-i*c*l)+v*(+t*c*l-t*u*h+n*o*h-r*o*l+r*u*f-n*c*f)+p*(+t*u*d-t*a*l-n*o*d+i*o*l+n*a*f-i*u*f)+g*(-r*a*f-t*c*d+t*a*h+r*o*d-i*o*h+i*c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],o=e[4],a=e[5],c=e[6],u=e[7],f=e[8],d=e[9],h=e[10],l=e[11],m=e[12],v=e[13],p=e[14],g=e[15],A=d*p*u-v*h*u+v*c*l-a*p*l-d*c*g+a*h*g,w=m*h*u-f*p*u-m*c*l+o*p*l+f*c*g-o*h*g,T=f*v*u-m*d*u+m*a*l-o*v*l-f*a*g+o*d*g,_=m*d*c-f*v*c-m*a*h+o*v*h+f*a*p-o*d*p,y=t*A+i*w+r*T+n*_;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/y;return e[0]=A*S,e[1]=(v*h*n-d*p*n-v*r*l+i*p*l+d*r*g-i*h*g)*S,e[2]=(a*p*n-v*c*n+v*r*u-i*p*u-a*r*g+i*c*g)*S,e[3]=(d*c*n-a*h*n-d*r*u+i*h*u+a*r*l-i*c*l)*S,e[4]=w*S,e[5]=(f*p*n-m*h*n+m*r*l-t*p*l-f*r*g+t*h*g)*S,e[6]=(m*c*n-o*p*n-m*r*u+t*p*u+o*r*g-t*c*g)*S,e[7]=(o*h*n-f*c*n+f*r*u-t*h*u-o*r*l+t*c*l)*S,e[8]=T*S,e[9]=(m*d*n-f*v*n-m*i*l+t*v*l+f*i*g-t*d*g)*S,e[10]=(o*v*n-m*a*n+m*i*u-t*v*u-o*i*g+t*a*g)*S,e[11]=(f*a*n-o*d*n-f*i*u+t*d*u+o*i*l-t*a*l)*S,e[12]=_*S,e[13]=(f*v*r-m*d*r+m*i*h-t*v*h-f*i*p+t*d*p)*S,e[14]=(m*a*r-o*v*r-m*i*c+t*v*c+o*i*p-t*a*p)*S,e[15]=(o*d*r-f*a*r+f*i*c-t*d*c-o*i*h+t*a*h)*S,this}scale(e){const t=this.elements,i=e.x,r=e.y,n=e.z;return t[0]*=i,t[4]*=r,t[8]*=n,t[1]*=i,t[5]*=r,t[9]*=n,t[2]*=i,t[6]*=r,t[10]*=n,t[3]*=i,t[7]*=r,t[11]*=n,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),n=1-i,o=e.x,a=e.y,c=e.z,u=n*o,f=n*a;return this.set(u*o+i,u*a-r*c,u*c+r*a,0,u*a+r*c,f*a+i,f*c-r*o,0,u*c-r*a,f*c+r*o,n*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,n,o){return this.set(1,i,n,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,n=t._x,o=t._y,a=t._z,c=t._w,u=n+n,f=o+o,d=a+a,h=n*u,l=n*f,m=n*d,v=o*f,p=o*d,g=a*d,A=c*u,w=c*f,T=c*d,_=i.x,y=i.y,S=i.z;return r[0]=(1-(v+g))*_,r[1]=(l+T)*_,r[2]=(m-w)*_,r[3]=0,r[4]=(l-T)*y,r[5]=(1-(h+g))*y,r[6]=(p+A)*y,r[7]=0,r[8]=(m+w)*S,r[9]=(p-A)*S,r[10]=(1-(h+v))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let n=ti.set(r[0],r[1],r[2]).length();const o=ti.set(r[4],r[5],r[6]).length(),a=ti.set(r[8],r[9],r[10]).length();this.determinant()<0&&(n=-n),e.x=r[12],e.y=r[13],e.z=r[14],Ut.copy(this);const u=1/n,f=1/o,d=1/a;return Ut.elements[0]*=u,Ut.elements[1]*=u,Ut.elements[2]*=u,Ut.elements[4]*=f,Ut.elements[5]*=f,Ut.elements[6]*=f,Ut.elements[8]*=d,Ut.elements[9]*=d,Ut.elements[10]*=d,t.setFromRotationMatrix(Ut),i.x=n,i.y=o,i.z=a,this}makePerspective(e,t,i,r,n,o,a=qt,c=!1){const u=this.elements,f=2*n/(t-e),d=2*n/(i-r),h=(t+e)/(t-e),l=(i+r)/(i-r);let m,v;if(c)m=n/(o-n),v=o*n/(o-n);else if(a===qt)m=-(o+n)/(o-n),v=-2*o*n/(o-n);else if(a===Nr)m=-o/(o-n),v=-o*n/(o-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=d,u[9]=l,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,n,o,a=qt,c=!1){const u=this.elements,f=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),l=-(i+r)/(i-r);let m,v;if(c)m=1/(o-n),v=o/(o-n);else if(a===qt)m=-2/(o-n),v=-(o+n)/(o-n);else if(a===Nr)m=-1/(o-n),v=-n/(o-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=d,u[9]=0,u[13]=l,u[2]=0,u[6]=0,u[10]=m,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ti=new K,Ut=new ft,$c=new K(0,0,0),Zc=new K(1,1,1),dn=new K,lr=new K,wt=new K,io=new ft,ro=new Zi;class ln{constructor(e=0,t=0,i=0,r=ln.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,n=r[0],o=r[4],a=r[8],c=r[1],u=r[5],f=r[9],d=r[2],h=r[6],l=r[10];switch(t){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,l),this._z=Math.atan2(-o,n)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,l),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,l),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,n));break;case"ZYX":this._y=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,l),this._z=Math.atan2(c,n)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(a,l));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(a,n)):(this._x=Math.atan2(-f,l),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return io.makeRotationFromQuaternion(e),this.setFromRotationMatrix(io,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ro.setFromEuler(this),this.setFromQuaternion(ro,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ln.DEFAULT_ORDER="XYZ";class gl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Jc=0;const so=new K,ni=new Zi,jt=new ft,cr=new K,Ui=new K,jc=new K,Qc=new Zi,ao=new K(1,0,0),oo=new K(0,1,0),lo=new K(0,0,1),co={type:"added"},ef={type:"removed"},ii={type:"childadded",child:null},ns={type:"childremoved",child:null};class Et extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jc++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Et.DEFAULT_UP.clone();const e=new K,t=new ln,i=new Zi,r=new K(1,1,1);function n(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(n),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new He}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=Et.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ni.setFromAxisAngle(e,t),this.quaternion.multiply(ni),this}rotateOnWorldAxis(e,t){return ni.setFromAxisAngle(e,t),this.quaternion.premultiply(ni),this}rotateX(e){return this.rotateOnAxis(ao,e)}rotateY(e){return this.rotateOnAxis(oo,e)}rotateZ(e){return this.rotateOnAxis(lo,e)}translateOnAxis(e,t){return so.copy(e).applyQuaternion(this.quaternion),this.position.add(so.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ao,e)}translateY(e){return this.translateOnAxis(oo,e)}translateZ(e){return this.translateOnAxis(lo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jt.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?cr.copy(e):cr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ui.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jt.lookAt(Ui,cr,this.up):jt.lookAt(cr,Ui,this.up),this.quaternion.setFromRotationMatrix(jt),r&&(jt.extractRotation(r.matrixWorld),ni.setFromRotationMatrix(jt),this.quaternion.premultiply(ni.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(co),ii.child=e,this.dispatchEvent(ii),ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ef),ns.child=e,this.dispatchEvent(ns),ns.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jt.multiply(e.parent.matrixWorld)),e.applyMatrix4(jt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(co),ii.child=e,this.dispatchEvent(ii),ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let n=0,o=r.length;n<o;n++)r[n].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ui,e,jc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ui,Qc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let n=0,o=r.length;n<o;n++)r[n].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function n(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=n(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let u=0,f=c.length;u<f;u++){const d=c[u];n(e.shapes,d)}else n(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,u=this.material.length;c<u;c++)a.push(n(e.materials,this.material[c]));r.material=a}else r.material=n(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(n(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),u=o(e.textures),f=o(e.images),d=o(e.shapes),h=o(e.skeletons),l=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),l.length>0&&(i.animations=l),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const c=[];for(const u in a){const f=a[u];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Et.DEFAULT_UP=new K(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Nt=new K,Qt=new K,is=new K,en=new K,ri=new K,si=new K,fo=new K,rs=new K,ss=new K,as=new K,os=new lt,ls=new lt,cs=new lt;class Dt{constructor(e=new K,t=new K,i=new K){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Nt.subVectors(e,t),r.cross(Nt);const n=r.lengthSq();return n>0?r.multiplyScalar(1/Math.sqrt(n)):r.set(0,0,0)}static getBarycoord(e,t,i,r,n){Nt.subVectors(r,t),Qt.subVectors(i,t),is.subVectors(e,t);const o=Nt.dot(Nt),a=Nt.dot(Qt),c=Nt.dot(is),u=Qt.dot(Qt),f=Qt.dot(is),d=o*u-a*a;if(d===0)return n.set(0,0,0),null;const h=1/d,l=(u*c-a*f)*h,m=(o*f-a*c)*h;return n.set(1-l-m,m,l)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,en)===null?!1:en.x>=0&&en.y>=0&&en.x+en.y<=1}static getInterpolation(e,t,i,r,n,o,a,c){return this.getBarycoord(e,t,i,r,en)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(n,en.x),c.addScaledVector(o,en.y),c.addScaledVector(a,en.z),c)}static getInterpolatedAttribute(e,t,i,r,n,o){return os.setScalar(0),ls.setScalar(0),cs.setScalar(0),os.fromBufferAttribute(e,t),ls.fromBufferAttribute(e,i),cs.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(os,n.x),o.addScaledVector(ls,n.y),o.addScaledVector(cs,n.z),o}static isFrontFacing(e,t,i,r){return Nt.subVectors(i,t),Qt.subVectors(e,t),Nt.cross(Qt).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nt.subVectors(this.c,this.b),Qt.subVectors(this.a,this.b),Nt.cross(Qt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Dt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Dt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,n){return Dt.getInterpolation(e,this.a,this.b,this.c,t,i,r,n)}containsPoint(e){return Dt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Dt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,n=this.c;let o,a;ri.subVectors(r,i),si.subVectors(n,i),rs.subVectors(e,i);const c=ri.dot(rs),u=si.dot(rs);if(c<=0&&u<=0)return t.copy(i);ss.subVectors(e,r);const f=ri.dot(ss),d=si.dot(ss);if(f>=0&&d<=f)return t.copy(r);const h=c*d-f*u;if(h<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(ri,o);as.subVectors(e,n);const l=ri.dot(as),m=si.dot(as);if(m>=0&&l<=m)return t.copy(n);const v=l*u-c*m;if(v<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(i).addScaledVector(si,a);const p=f*m-l*d;if(p<=0&&d-f>=0&&l-m>=0)return fo.subVectors(n,r),a=(d-f)/(d-f+(l-m)),t.copy(r).addScaledVector(fo,a);const g=1/(p+v+h);return o=v*g,a=h*g,t.copy(i).addScaledVector(ri,o).addScaledVector(si,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const vl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pn={h:0,s:0,l:0},fr={h:0,s:0,l:0};function fs(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ke.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Ke.workingColorSpace){if(e=Bc(e,1),t=Xe(t,0,1),i=Xe(i,0,1),t===0)this.r=this.g=this.b=i;else{const n=i<=.5?i*(1+t):i+t-i*t,o=2*i-n;this.r=fs(o,n,e+1/3),this.g=fs(o,n,e),this.b=fs(o,n,e-1/3)}return Ke.colorSpaceToWorking(this,r),this}setStyle(e,t=St){function i(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let n;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,t);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const n=r[1],o=n.length;if(o===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(n,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){const i=vl[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=an(e.r),this.g=an(e.g),this.b=an(e.b),this}copyLinearToSRGB(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return Ke.workingToColorSpace(mt.copy(this),e),Math.round(Xe(mt.r*255,0,255))*65536+Math.round(Xe(mt.g*255,0,255))*256+Math.round(Xe(mt.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(mt.copy(this),t);const i=mt.r,r=mt.g,n=mt.b,o=Math.max(i,r,n),a=Math.min(i,r,n);let c,u;const f=(a+o)/2;if(a===o)c=0,u=0;else{const d=o-a;switch(u=f<=.5?d/(o+a):d/(2-o-a),o){case i:c=(r-n)/d+(r<n?6:0);break;case r:c=(n-i)/d+2;break;case n:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=u,e.l=f,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(mt.copy(this),t),e.r=mt.r,e.g=mt.g,e.b=mt.b,e}getStyle(e=St){Ke.workingToColorSpace(mt.copy(this),e);const t=mt.r,i=mt.g,r=mt.b;return e!==St?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(pn),this.setHSL(pn.h+e,pn.s+t,pn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(pn),e.getHSL(fr);const i=Yr(pn.h,fr.h,t),r=Yr(pn.s,fr.s,t),n=Yr(pn.l,fr.l,t);return this.setHSL(i,r,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,n=e.elements;return this.r=n[0]*t+n[3]*i+n[6]*r,this.g=n[1]*t+n[4]*i+n[7]*r,this.b=n[2]*t+n[5]*i+n[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mt=new Ze;Ze.NAMES=vl;let tf=0;class ji extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=En(),this.name="",this.type="Material",this.blending=vi,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rs,this.blendDst=Cs,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Si,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ja,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zn,this.stencilZFail=Zn,this.stencilZPass=Zn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==vi&&(i.blending=this.blending),this.side!==Tn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Rs&&(i.blendSrc=this.blendSrc),this.blendDst!==Cs&&(i.blendDst=this.blendDst),this.blendEquation!==Bn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Si&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ja&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(n){const o=[];for(const a in n){const c=n[a];delete c.metadata,o.push(c)}return o}if(t){const n=r(e.textures),o=r(e.images);n.length>0&&(i.textures=n),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let n=0;n!==r;++n)i[n]=t[n].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ri extends ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ct=new K,ur=new Ge;let nf=0;class Ht{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ma,this.updateRanges=[],this.gpuType=sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,n=this.itemSize;r<n;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ur.fromBufferAttribute(this,t),ur.applyMatrix3(e),this.setXY(t,ur.x,ur.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ct.fromBufferAttribute(this,t),ct.applyMatrix3(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ct.fromBufferAttribute(this,t),ct.applyMatrix4(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ct.fromBufferAttribute(this,t),ct.applyNormalMatrix(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ct.fromBufferAttribute(this,t),ct.transformDirection(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Xt(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Qe(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xt(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xt(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xt(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),i=Qe(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),i=Qe(i,this.array),r=Qe(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,n){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),i=Qe(i,this.array),r=Qe(r,this.array),n=Qe(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ma&&(e.usage=this.usage),e}}class xl extends Ht{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class _l extends Ht{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Kt extends Ht{constructor(e,t,i){super(new Float32Array(e),t,i)}}let rf=0;const Pt=new ft,us=new Et,ai=new K,bt=new Ji,Ni=new Ji,dt=new K;class cn extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pl(e)?_l:xl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const n=new He().getNormalMatrix(e);i.applyNormalMatrix(n),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pt.makeRotationFromQuaternion(e),this.applyMatrix4(Pt),this}rotateX(e){return Pt.makeRotationX(e),this.applyMatrix4(Pt),this}rotateY(e){return Pt.makeRotationY(e),this.applyMatrix4(Pt),this}rotateZ(e){return Pt.makeRotationZ(e),this.applyMatrix4(Pt),this}translate(e,t,i){return Pt.makeTranslation(e,t,i),this.applyMatrix4(Pt),this}scale(e,t,i){return Pt.makeScale(e,t,i),this.applyMatrix4(Pt),this}lookAt(e){return us.lookAt(e),us.updateMatrix(),this.applyMatrix4(us.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ai).negate(),this.translate(ai.x,ai.y,ai.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,n=e.length;r<n;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const n=t[i];bt.setFromBufferAttribute(n),this.morphTargetsRelative?(dt.addVectors(this.boundingBox.min,bt.min),this.boundingBox.expandByPoint(dt),dt.addVectors(this.boundingBox.max,bt.max),this.boundingBox.expandByPoint(dt)):(this.boundingBox.expandByPoint(bt.min),this.boundingBox.expandByPoint(bt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Da);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){const i=this.boundingSphere.center;if(bt.setFromBufferAttribute(e),t)for(let n=0,o=t.length;n<o;n++){const a=t[n];Ni.setFromBufferAttribute(a),this.morphTargetsRelative?(dt.addVectors(bt.min,Ni.min),bt.expandByPoint(dt),dt.addVectors(bt.max,Ni.max),bt.expandByPoint(dt)):(bt.expandByPoint(Ni.min),bt.expandByPoint(Ni.max))}bt.getCenter(i);let r=0;for(let n=0,o=e.count;n<o;n++)dt.fromBufferAttribute(e,n),r=Math.max(r,i.distanceToSquared(dt));if(t)for(let n=0,o=t.length;n<o;n++){const a=t[n],c=this.morphTargetsRelative;for(let u=0,f=a.count;u<f;u++)dt.fromBufferAttribute(a,u),c&&(ai.fromBufferAttribute(e,u),dt.add(ai)),r=Math.max(r,i.distanceToSquared(dt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,n=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new K,c[E]=new K;const u=new K,f=new K,d=new K,h=new Ge,l=new Ge,m=new Ge,v=new K,p=new K;function g(E,x,M){u.fromBufferAttribute(i,E),f.fromBufferAttribute(i,x),d.fromBufferAttribute(i,M),h.fromBufferAttribute(n,E),l.fromBufferAttribute(n,x),m.fromBufferAttribute(n,M),f.sub(u),d.sub(u),l.sub(h),m.sub(h);const b=1/(l.x*m.y-m.x*l.y);isFinite(b)&&(v.copy(f).multiplyScalar(m.y).addScaledVector(d,-l.y).multiplyScalar(b),p.copy(d).multiplyScalar(l.x).addScaledVector(f,-m.x).multiplyScalar(b),a[E].add(v),a[x].add(v),a[M].add(v),c[E].add(p),c[x].add(p),c[M].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let E=0,x=A.length;E<x;++E){const M=A[E],b=M.start,R=M.count;for(let I=b,V=b+R;I<V;I+=3)g(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const w=new K,T=new K,_=new K,y=new K;function S(E){_.fromBufferAttribute(r,E),y.copy(_);const x=a[E];w.copy(x),w.sub(_.multiplyScalar(_.dot(x))).normalize(),T.crossVectors(y,x);const b=T.dot(c[E])<0?-1:1;o.setXYZW(E,w.x,w.y,w.z,b)}for(let E=0,x=A.length;E<x;++E){const M=A[E],b=M.start,R=M.count;for(let I=b,V=b+R;I<V;I+=3)S(e.getX(I+0)),S(e.getX(I+1)),S(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,l=i.count;h<l;h++)i.setXYZ(h,0,0,0);const r=new K,n=new K,o=new K,a=new K,c=new K,u=new K,f=new K,d=new K;if(e)for(let h=0,l=e.count;h<l;h+=3){const m=e.getX(h+0),v=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,m),n.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),f.subVectors(o,n),d.subVectors(r,n),f.cross(d),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),u.fromBufferAttribute(i,p),a.add(f),c.add(f),u.add(f),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let h=0,l=t.count;h<l;h+=3)r.fromBufferAttribute(t,h+0),n.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),f.subVectors(o,n),d.subVectors(r,n),f.cross(d),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)dt.fromBufferAttribute(e,t),dt.normalize(),e.setXYZ(t,dt.x,dt.y,dt.z)}toNonIndexed(){function e(a,c){const u=a.array,f=a.itemSize,d=a.normalized,h=new u.constructor(c.length*f);let l=0,m=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?l=c[v]*a.data.stride+a.offset:l=c[v]*f;for(let g=0;g<f;g++)h[m++]=u[l++]}return new Ht(h,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new cn,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],u=e(c,i);t.setAttribute(a,u)}const n=this.morphAttributes;for(const a in n){const c=[],u=n[a];for(let f=0,d=u.length;f<d;f++){const h=u[f],l=e(h,i);c.push(l)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const u=i[c];e.data.attributes[c]=u.toJSON(e.data)}const r={};let n=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],f=[];for(let d=0,h=u.length;d<h;d++){const l=u[d];f.push(l.toJSON(e.data))}f.length>0&&(r[c]=f,n=!0)}n&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const f=r[u];this.setAttribute(u,f.clone(t))}const n=e.morphAttributes;for(const u in n){const f=[],d=n[u];for(let h=0,l=d.length;h<l;h++)f.push(d[h].clone(t));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,f=o.length;u<f;u++){const d=o[u];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const uo=new ft,Pn=new Kc,hr=new Da,ho=new K,dr=new K,pr=new K,mr=new K,hs=new K,gr=new K,po=new K,vr=new K;class Lt extends Et{constructor(e=new cn,t=new Ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,o=r.length;n<o;n++){const a=r[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,n=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(n&&a){gr.set(0,0,0);for(let c=0,u=n.length;c<u;c++){const f=a[c],d=n[c];f!==0&&(hs.fromBufferAttribute(d,e),o?gr.addScaledVector(hs,f):gr.addScaledVector(hs.sub(t),f))}t.add(gr)}return t}raycast(e,t){const i=this.geometry,r=this.material,n=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hr.copy(i.boundingSphere),hr.applyMatrix4(n),Pn.copy(e.ray).recast(e.near),!(hr.containsPoint(Pn.origin)===!1&&(Pn.intersectSphere(hr,ho)===null||Pn.origin.distanceToSquared(ho)>(e.far-e.near)**2))&&(uo.copy(n).invert(),Pn.copy(e.ray).applyMatrix4(uo),!(i.boundingBox!==null&&Pn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Pn)))}_computeIntersections(e,t,i){let r;const n=this.geometry,o=this.material,a=n.index,c=n.attributes.position,u=n.attributes.uv,f=n.attributes.uv1,d=n.attributes.normal,h=n.groups,l=n.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=h.length;m<v;m++){const p=h[m],g=o[p.materialIndex],A=Math.max(p.start,l.start),w=Math.min(a.count,Math.min(p.start+p.count,l.start+l.count));for(let T=A,_=w;T<_;T+=3){const y=a.getX(T),S=a.getX(T+1),E=a.getX(T+2);r=xr(this,g,e,i,u,f,d,y,S,E),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const m=Math.max(0,l.start),v=Math.min(a.count,l.start+l.count);for(let p=m,g=v;p<g;p+=3){const A=a.getX(p),w=a.getX(p+1),T=a.getX(p+2);r=xr(this,o,e,i,u,f,d,A,w,T),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=h.length;m<v;m++){const p=h[m],g=o[p.materialIndex],A=Math.max(p.start,l.start),w=Math.min(c.count,Math.min(p.start+p.count,l.start+l.count));for(let T=A,_=w;T<_;T+=3){const y=T,S=T+1,E=T+2;r=xr(this,g,e,i,u,f,d,y,S,E),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const m=Math.max(0,l.start),v=Math.min(c.count,l.start+l.count);for(let p=m,g=v;p<g;p+=3){const A=p,w=p+1,T=p+2;r=xr(this,o,e,i,u,f,d,A,w,T),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function sf(s,e,t,i,r,n,o,a){let c;if(e.side===yt?c=i.intersectTriangle(o,n,r,!0,a):c=i.intersectTriangle(r,n,o,e.side===Tn,a),c===null)return null;vr.copy(a),vr.applyMatrix4(s.matrixWorld);const u=t.ray.origin.distanceTo(vr);return u<t.near||u>t.far?null:{distance:u,point:vr.clone(),object:s}}function xr(s,e,t,i,r,n,o,a,c,u){s.getVertexPosition(a,dr),s.getVertexPosition(c,pr),s.getVertexPosition(u,mr);const f=sf(s,e,t,i,dr,pr,mr,po);if(f){const d=new K;Dt.getBarycoord(po,dr,pr,mr,d),r&&(f.uv=Dt.getInterpolatedAttribute(r,a,c,u,d,new Ge)),n&&(f.uv1=Dt.getInterpolatedAttribute(n,a,c,u,d,new Ge)),o&&(f.normal=Dt.getInterpolatedAttribute(o,a,c,u,d,new K),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a,b:c,c:u,normal:new K,materialIndex:0};Dt.getNormal(dr,pr,mr,h.normal),f.face=h,f.barycoord=d}return f}class Qi extends cn{constructor(e=1,t=1,i=1,r=1,n=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:n,depthSegments:o};const a=this;r=Math.floor(r),n=Math.floor(n),o=Math.floor(o);const c=[],u=[],f=[],d=[];let h=0,l=0;m("z","y","x",-1,-1,i,t,e,o,n,0),m("z","y","x",1,-1,i,t,-e,o,n,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,n,4),m("x","y","z",-1,-1,e,t,-i,r,n,5),this.setIndex(c),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(d,2));function m(v,p,g,A,w,T,_,y,S,E,x){const M=T/S,b=_/E,R=T/2,I=_/2,V=y/2,N=S+1,z=E+1;let F=0,D=0;const L=new K;for(let H=0;H<z;H++){const O=H*b-I;for(let X=0;X<N;X++){const ee=X*M-R;L[v]=ee*A,L[p]=O*w,L[g]=V,u.push(L.x,L.y,L.z),L[v]=0,L[p]=0,L[g]=y>0?1:-1,f.push(L.x,L.y,L.z),d.push(X/S),d.push(1-H/E),F+=1}}for(let H=0;H<E;H++)for(let O=0;O<S;O++){const X=h+O+N*H,ee=h+O+N*(H+1),fe=h+(O+1)+N*(H+1),se=h+(O+1)+N*H;c.push(X,ee,se),c.push(ee,fe,se),D+=6}a.addGroup(l,D,x),l+=D,h+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ai(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const r=s[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function _t(s){const e={};for(let t=0;t<s.length;t++){const i=Ai(s[t]);for(const r in i)e[r]=i[r]}return e}function af(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ml(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const of={clone:Ai,merge:_t};var lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class An extends ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lf,this.fragmentShader=cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ai(e.uniforms),this.uniformsGroups=af(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Sl extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=qt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const mn=new K,mo=new Ge,go=new Ge;class Ft extends Sl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ga*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){mn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mn.x,mn.y).multiplyScalar(-e/mn.z),mn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(mn.x,mn.y).multiplyScalar(-e/mn.z)}getViewSize(e,t){return this.getViewBounds(e,mo,go),t.subVectors(go,mo)}setViewOffset(e,t,i,r,n,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Xr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,n=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,u=o.fullHeight;n+=o.offsetX*r/c,t-=o.offsetY*i/u,r*=o.width/c,i*=o.height/u}const a=this.filmOffset;a!==0&&(n+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const oi=-90,li=1;class ff extends Et{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ft(oi,li,e,t);r.layers=this.layers,this.add(r);const n=new Ft(oi,li,e,t);n.layers=this.layers,this.add(n);const o=new Ft(oi,li,e,t);o.layers=this.layers,this.add(o);const a=new Ft(oi,li,e,t);a.layers=this.layers,this.add(a);const c=new Ft(oi,li,e,t);c.layers=this.layers,this.add(c);const u=new Ft(oi,li,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,n,o,a,c]=t;for(const u of t)this.remove(u);if(e===qt)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Nr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[n,o,a,c,u,f]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),l=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,n),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,u),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,f),e.setRenderTarget(d,h,l),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class yl extends gt{constructor(e=[],t=yi,i,r,n,o,a,c,u,f){super(e,t,i,r,n,o,a,c,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class uf extends Kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new yl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Qi(5,5,5),n=new An({name:"CubemapFromEquirect",uniforms:Ai(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yt,blending:Sn});n.uniforms.tEquirect.value=t;const o=new Lt(r,n),a=t.minFilter;return t.minFilter===Wn&&(t.minFilter=Yt),new ff(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const n=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(n)}}class Hi extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hf={type:"move"};class ds{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,n=null,o=null;const a=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,i),g=this._getHandJoint(u,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const f=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=f.position.distanceTo(d.position),l=.02,m=.005;u.inputState.pinching&&h>l+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=l-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,i),n!==null&&(c.matrix.fromArray(n.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,n.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(n.linearVelocity)):c.hasLinearVelocity=!1,n.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(n.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&n!==null&&(r=n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hf)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=n!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Hi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class df extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class pf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ma,this.updateRanges=[],this.version=0,this.uuid=En()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,n=this.stride;r<n;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const xt=new K;class Fr{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Xt(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Qe(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Xt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Xt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Xt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Xt(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qe(t,this.array),i=Qe(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qe(t,this.array),i=Qe(i,this.array),r=Qe(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qe(t,this.array),i=Qe(i,this.array),r=Qe(r,this.array),n=Qe(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=n,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)t.push(this.data.array[r+n])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Fr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)t.push(this.data.array[r+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class La extends ji{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ci;const Fi=new K,fi=new K,ui=new K,hi=new Ge,Oi=new Ge,El=new ft,_r=new K,Bi=new K,Mr=new K,vo=new Ge,ps=new Ge,xo=new Ge;class Tl extends Et{constructor(e=new La){if(super(),this.isSprite=!0,this.type="Sprite",ci===void 0){ci=new cn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new pf(t,5);ci.setIndex([0,1,2,0,2,3]),ci.setAttribute("position",new Fr(i,3,0,!1)),ci.setAttribute("uv",new Fr(i,2,3,!1))}this.geometry=ci,this.material=e,this.center=new Ge(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fi.setFromMatrixScale(this.matrixWorld),El.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ui.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fi.multiplyScalar(-ui.z);const i=this.material.rotation;let r,n;i!==0&&(n=Math.cos(i),r=Math.sin(i));const o=this.center;Sr(_r.set(-.5,-.5,0),ui,o,fi,r,n),Sr(Bi.set(.5,-.5,0),ui,o,fi,r,n),Sr(Mr.set(.5,.5,0),ui,o,fi,r,n),vo.set(0,0),ps.set(1,0),xo.set(1,1);let a=e.ray.intersectTriangle(_r,Bi,Mr,!1,Fi);if(a===null&&(Sr(Bi.set(-.5,.5,0),ui,o,fi,r,n),ps.set(0,1),a=e.ray.intersectTriangle(_r,Mr,Bi,!1,Fi),a===null))return;const c=e.ray.origin.distanceTo(Fi);c<e.near||c>e.far||t.push({distance:c,point:Fi.clone(),uv:Dt.getInterpolation(Fi,_r,Bi,Mr,vo,ps,xo,new Ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Sr(s,e,t,i,r,n){hi.subVectors(s,t).addScalar(.5).multiply(i),r!==void 0?(Oi.x=n*hi.x-r*hi.y,Oi.y=r*hi.x+n*hi.y):Oi.copy(hi),s.copy(e),s.x+=Oi.x,s.y+=Oi.y,s.applyMatrix4(El)}const ms=new K,mf=new K,gf=new He;class Nn{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ms.subVectors(i,t).cross(mf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ms),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const n=-(e.start.dot(this.normal)+this.constant)/r;return n<0||n>1?null:t.copy(e.start).addScaledVector(i,n)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||gf.getNormalMatrix(e),r=this.coplanarPoint(ms).applyMatrix4(e),n=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Dn=new Da,vf=new Ge(.5,.5),yr=new K;class Al{constructor(e=new Nn,t=new Nn,i=new Nn,r=new Nn,n=new Nn,o=new Nn){this.planes=[e,t,i,r,n,o]}set(e,t,i,r,n,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(n),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=qt,i=!1){const r=this.planes,n=e.elements,o=n[0],a=n[1],c=n[2],u=n[3],f=n[4],d=n[5],h=n[6],l=n[7],m=n[8],v=n[9],p=n[10],g=n[11],A=n[12],w=n[13],T=n[14],_=n[15];if(r[0].setComponents(u-o,l-f,g-m,_-A).normalize(),r[1].setComponents(u+o,l+f,g+m,_+A).normalize(),r[2].setComponents(u+a,l+d,g+v,_+w).normalize(),r[3].setComponents(u-a,l-d,g-v,_-w).normalize(),i)r[4].setComponents(c,h,p,T).normalize(),r[5].setComponents(u-c,l-h,g-p,_-T).normalize();else if(r[4].setComponents(u-c,l-h,g-p,_-T).normalize(),t===qt)r[5].setComponents(u+c,l+h,g+p,_+T).normalize();else if(t===Nr)r[5].setComponents(c,h,p,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Dn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Dn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Dn)}intersectsSprite(e){Dn.center.set(0,0,0);const t=vf.distanceTo(e.center);return Dn.radius=.7071067811865476+t,Dn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Dn)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(yr.x=r.normal.x>0?e.max.x:e.min.x,yr.y=r.normal.y>0?e.max.y:e.min.y,yr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class wl extends gt{constructor(e,t,i,r,n,o,a,c,u){super(e,t,i,r,n,o,a,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bl extends gt{constructor(e,t,i=qn,r,n,o,a=zt,c=zt,u,f=Xi,d=1){if(f!==Xi&&f!==Yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,n,o,a,c,f,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Rl extends gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ci extends cn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const n=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),u=a+1,f=c+1,d=e/a,h=t/c,l=[],m=[],v=[],p=[];for(let g=0;g<f;g++){const A=g*h-o;for(let w=0;w<u;w++){const T=w*d-n;m.push(T,-A,0),v.push(0,0,1),p.push(w/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let A=0;A<a;A++){const w=A+u*g,T=A+u*(g+1),_=A+1+u*(g+1),y=A+1+u*g;l.push(w,T,y),l.push(T,_,y)}this.setIndex(l),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ci(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ia extends cn{constructor(e=.5,t=1,i=32,r=1,n=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:n,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],c=[],u=[],f=[];let d=e;const h=(t-e)/r,l=new K,m=new Ge;for(let v=0;v<=r;v++){for(let p=0;p<=i;p++){const g=n+p/i*o;l.x=d*Math.cos(g),l.y=d*Math.sin(g),c.push(l.x,l.y,l.z),u.push(0,0,1),m.x=(l.x/t+1)/2,m.y=(l.y/t+1)/2,f.push(m.x,m.y)}d+=h}for(let v=0;v<r;v++){const p=v*(i+1);for(let g=0;g<i;g++){const A=g+p,w=A,T=A+i+1,_=A+i+2,y=A+1;a.push(w,T,y),a.push(T,_,y)}}this.setIndex(a),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ia(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class xf extends ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class _f extends ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const gs={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Mf{constructor(e,t,i){const r=this;let n=!1,o=0,a=0,c;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){a++,n===!1&&r.onStart!==void 0&&r.onStart(f,o,a),n=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,a),o===a&&(n=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return u.push(f,d),this},this.removeHandler=function(f){const d=u.indexOf(f);return d!==-1&&u.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=u.length;d<h;d+=2){const l=u[d],m=u[d+1];if(l.global&&(l.lastIndex=0),l.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Sf=new Mf;class Ua{constructor(e){this.manager=e!==void 0?e:Sf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,n){i.load(e,r,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Ua.DEFAULT_MATERIAL_NAME="__DEFAULT";const di=new WeakMap;class yf extends Ua{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const n=this,o=gs.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)n.manager.itemStart(e),setTimeout(function(){t&&t(o),n.manager.itemEnd(e)},0);else{let d=di.get(o);d===void 0&&(d=[],di.set(o,d)),d.push({onLoad:t,onError:r})}return o}const a=qi("img");function c(){f(),t&&t(this);const d=di.get(this)||[];for(let h=0;h<d.length;h++){const l=d[h];l.onLoad&&l.onLoad(this)}di.delete(this),n.manager.itemEnd(e)}function u(d){f(),r&&r(d),gs.remove(`image:${e}`);const h=di.get(this)||[];for(let l=0;l<h.length;l++){const m=h[l];m.onError&&m.onError(d)}di.delete(this),n.manager.itemError(e),n.manager.itemEnd(e)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),gs.add(`image:${e}`,a),n.manager.itemStart(e),a.src=e,a}}class Ef extends Ua{constructor(e){super(e)}load(e,t,i,r){const n=new gt,o=new yf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){n.image=a,n.needsUpdate=!0,t!==void 0&&t(n)},i,r),n}}class Cl extends Sl{constructor(e=-1,t=1,i=1,r=-1,n=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=n,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,n,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let n=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=u*this.view.offsetX,o=n+u*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(n,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Tf extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function _o(s,e,t,i){const r=Af(i);switch(t){case cl:return s*e;case ul:return s*e/r.components*r.byteLength;case ba:return s*e/r.components*r.byteLength;case hl:return s*e*2/r.components*r.byteLength;case Ra:return s*e*2/r.components*r.byteLength;case fl:return s*e*3/r.components*r.byteLength;case Bt:return s*e*4/r.components*r.byteLength;case Ca:return s*e*4/r.components*r.byteLength;case wr:case br:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Rr:case Cr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ks:case Ws:return Math.max(s,16)*Math.max(e,8)/4;case Vs:case Gs:return Math.max(s,8)*Math.max(e,8)/2;case Xs:case Ys:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case qs:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ks:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $s:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Zs:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Js:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case js:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Qs:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ea:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ta:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case na:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ia:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ra:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case sa:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case aa:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case oa:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case la:case ca:case fa:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ua:case ha:return Math.ceil(s/4)*Math.ceil(e/4)*8;case da:case pa:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Af(s){switch(s){case on:case sl:return{byteLength:1,components:1};case Gi:case al:case $i:return{byteLength:2,components:1};case Aa:case wa:return{byteLength:2,components:4};case qn:case Ta:case sn:return{byteLength:4,components:1};case ol:case ll:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ea}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ea);function Pl(){let s=null,e=!1,t=null,i=null;function r(n,o){t(n,o),i=s.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(r),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(n){t=n},setContext:function(n){s=n}}}function wf(s){const e=new WeakMap;function t(a,c){const u=a.array,f=a.usage,d=u.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,u,f),a.onUploadCallback();let l;if(u instanceof Float32Array)l=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)l=s.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?l=s.HALF_FLOAT:l=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)l=s.SHORT;else if(u instanceof Uint32Array)l=s.UNSIGNED_INT;else if(u instanceof Int32Array)l=s.INT;else if(u instanceof Int8Array)l=s.BYTE;else if(u instanceof Uint8Array)l=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)l=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:l,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,u){const f=c.array,d=c.updateRanges;if(s.bindBuffer(u,a),d.length===0)s.bufferSubData(u,0,f);else{d.sort((l,m)=>l.start-m.start);let h=0;for(let l=1;l<d.length;l++){const m=d[h],v=d[l];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++h,d[h]=v)}d.length=h+1;for(let l=0,m=d.length;l<m;l++){const v=d[l];s.bufferSubData(u,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function n(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,c));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,c),u.version=a.version}}return{get:r,remove:n,update:o}}var bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rf=`#ifdef USE_ALPHAHASH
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
#endif`,Cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Df=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,If=`#ifdef USE_AOMAP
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
#endif`,Uf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nf=`#ifdef USE_BATCHING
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
#endif`,Ff=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Of=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hf=`#ifdef USE_IRIDESCENCE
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
#endif`,Vf=`#ifdef USE_BUMPMAP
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
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zf=`#define PI 3.141592653589793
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
} // validated`,Jf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jf=`vec3 transformedNormal = objectNormal;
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
#endif`,Qf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,iu="gl_FragColor = linearToOutputTexel( gl_FragColor );",ru=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,su=`#ifdef USE_ENVMAP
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
#endif`,au=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ou=`#ifdef USE_ENVMAP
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
#endif`,lu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cu=`#ifdef USE_ENVMAP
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
#endif`,fu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,du=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pu=`#ifdef USE_GRADIENTMAP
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
}`,mu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xu=`uniform bool receiveShadow;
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
#endif`,_u=`#ifdef USE_ENVMAP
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
#endif`,Mu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Su=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Eu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tu=`PhysicalMaterial material;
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
#endif`,Au=`struct PhysicalMaterial {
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
}`,wu=`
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
#endif`,bu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ru=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Du=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Iu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fu=`#if defined( USE_POINTS_UV )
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
#endif`,Ou=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ku=`#ifdef USE_MORPHTARGETS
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
#endif`,Gu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ku=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$u=`#ifdef USE_NORMALMAP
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
#endif`,Zu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ju=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ju=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,th=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ih=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ah=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ch=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uh=`float getShadowMask() {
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
}`,hh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dh=`#ifdef USE_SKINNING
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
#endif`,ph=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mh=`#ifdef USE_SKINNING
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
#endif`,gh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_h=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mh=`#ifdef USE_TRANSMISSION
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
#endif`,Sh=`#ifdef USE_TRANSMISSION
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
#endif`,yh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Th=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ah=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bh=`uniform sampler2D t2D;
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
}`,Rh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ch=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ph=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lh=`#include <common>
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
}`,Ih=`#if DEPTH_PACKING == 3200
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
}`,Uh=`#define DISTANCE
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
}`,Nh=`#define DISTANCE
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
}`,Fh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Oh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bh=`uniform float scale;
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
}`,zh=`uniform vec3 diffuse;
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
}`,Hh=`#include <common>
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
}`,Vh=`uniform vec3 diffuse;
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
}`,kh=`#define LAMBERT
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
}`,Gh=`#define LAMBERT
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
}`,Wh=`#define MATCAP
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
}`,Xh=`#define MATCAP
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
}`,Yh=`#define NORMAL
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
}`,qh=`#define NORMAL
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
}`,Kh=`#define PHONG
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
}`,$h=`#define PHONG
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
}`,Zh=`#define STANDARD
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
}`,Jh=`#define STANDARD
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
}`,jh=`#define TOON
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
}`,Qh=`#define TOON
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
}`,ed=`uniform float size;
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
}`,td=`uniform vec3 diffuse;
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
}`,nd=`#include <common>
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
}`,id=`uniform vec3 color;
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
}`,rd=`uniform float rotation;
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
}`,sd=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:bf,alphahash_pars_fragment:Rf,alphamap_fragment:Cf,alphamap_pars_fragment:Pf,alphatest_fragment:Df,alphatest_pars_fragment:Lf,aomap_fragment:If,aomap_pars_fragment:Uf,batching_pars_vertex:Nf,batching_vertex:Ff,begin_vertex:Of,beginnormal_vertex:Bf,bsdfs:zf,iridescence_fragment:Hf,bumpmap_pars_fragment:Vf,clipping_planes_fragment:kf,clipping_planes_pars_fragment:Gf,clipping_planes_pars_vertex:Wf,clipping_planes_vertex:Xf,color_fragment:Yf,color_pars_fragment:qf,color_pars_vertex:Kf,color_vertex:$f,common:Zf,cube_uv_reflection_fragment:Jf,defaultnormal_vertex:jf,displacementmap_pars_vertex:Qf,displacementmap_vertex:eu,emissivemap_fragment:tu,emissivemap_pars_fragment:nu,colorspace_fragment:iu,colorspace_pars_fragment:ru,envmap_fragment:su,envmap_common_pars_fragment:au,envmap_pars_fragment:ou,envmap_pars_vertex:lu,envmap_physical_pars_fragment:_u,envmap_vertex:cu,fog_vertex:fu,fog_pars_vertex:uu,fog_fragment:hu,fog_pars_fragment:du,gradientmap_pars_fragment:pu,lightmap_pars_fragment:mu,lights_lambert_fragment:gu,lights_lambert_pars_fragment:vu,lights_pars_begin:xu,lights_toon_fragment:Mu,lights_toon_pars_fragment:Su,lights_phong_fragment:yu,lights_phong_pars_fragment:Eu,lights_physical_fragment:Tu,lights_physical_pars_fragment:Au,lights_fragment_begin:wu,lights_fragment_maps:bu,lights_fragment_end:Ru,logdepthbuf_fragment:Cu,logdepthbuf_pars_fragment:Pu,logdepthbuf_pars_vertex:Du,logdepthbuf_vertex:Lu,map_fragment:Iu,map_pars_fragment:Uu,map_particle_fragment:Nu,map_particle_pars_fragment:Fu,metalnessmap_fragment:Ou,metalnessmap_pars_fragment:Bu,morphinstance_vertex:zu,morphcolor_vertex:Hu,morphnormal_vertex:Vu,morphtarget_pars_vertex:ku,morphtarget_vertex:Gu,normal_fragment_begin:Wu,normal_fragment_maps:Xu,normal_pars_fragment:Yu,normal_pars_vertex:qu,normal_vertex:Ku,normalmap_pars_fragment:$u,clearcoat_normal_fragment_begin:Zu,clearcoat_normal_fragment_maps:Ju,clearcoat_pars_fragment:ju,iridescence_pars_fragment:Qu,opaque_fragment:eh,packing:th,premultiplied_alpha_fragment:nh,project_vertex:ih,dithering_fragment:rh,dithering_pars_fragment:sh,roughnessmap_fragment:ah,roughnessmap_pars_fragment:oh,shadowmap_pars_fragment:lh,shadowmap_pars_vertex:ch,shadowmap_vertex:fh,shadowmask_pars_fragment:uh,skinbase_vertex:hh,skinning_pars_vertex:dh,skinning_vertex:ph,skinnormal_vertex:mh,specularmap_fragment:gh,specularmap_pars_fragment:vh,tonemapping_fragment:xh,tonemapping_pars_fragment:_h,transmission_fragment:Mh,transmission_pars_fragment:Sh,uv_pars_fragment:yh,uv_pars_vertex:Eh,uv_vertex:Th,worldpos_vertex:Ah,background_vert:wh,background_frag:bh,backgroundCube_vert:Rh,backgroundCube_frag:Ch,cube_vert:Ph,cube_frag:Dh,depth_vert:Lh,depth_frag:Ih,distanceRGBA_vert:Uh,distanceRGBA_frag:Nh,equirect_vert:Fh,equirect_frag:Oh,linedashed_vert:Bh,linedashed_frag:zh,meshbasic_vert:Hh,meshbasic_frag:Vh,meshlambert_vert:kh,meshlambert_frag:Gh,meshmatcap_vert:Wh,meshmatcap_frag:Xh,meshnormal_vert:Yh,meshnormal_frag:qh,meshphong_vert:Kh,meshphong_frag:$h,meshphysical_vert:Zh,meshphysical_frag:Jh,meshtoon_vert:jh,meshtoon_frag:Qh,points_vert:ed,points_frag:td,shadow_vert:nd,shadow_frag:id,sprite_vert:rd,sprite_frag:sd},pe={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Wt={basic:{uniforms:_t([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:_t([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:_t([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:_t([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:_t([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:_t([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:_t([pe.points,pe.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:_t([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:_t([pe.common,pe.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:_t([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:_t([pe.sprite,pe.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:_t([pe.common,pe.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:_t([pe.lights,pe.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Wt.physical={uniforms:_t([Wt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};const Er={r:0,b:0,g:0},Ln=new ln,ad=new ft;function od(s,e,t,i,r,n,o){const a=new Ze(0);let c=n===!0?0:1,u,f,d=null,h=0,l=null;function m(w){let T=w.isScene===!0?w.background:null;return T&&T.isTexture&&(T=(w.backgroundBlurriness>0?t:e).get(T)),T}function v(w){let T=!1;const _=m(w);_===null?g(a,c):_&&_.isColor&&(g(_,1),T=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(w,T){const _=m(T);_&&(_.isCubeTexture||_.mapping===Br)?(f===void 0&&(f=new Lt(new Qi(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Ai(Wt.backgroundCube.uniforms),vertexShader:Wt.backgroundCube.vertexShader,fragmentShader:Wt.backgroundCube.fragmentShader,side:yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(y,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Ln.copy(T.backgroundRotation),Ln.x*=-1,Ln.y*=-1,Ln.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ln.y*=-1,Ln.z*=-1),f.material.uniforms.envMap.value=_,f.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(ad.makeRotationFromEuler(Ln)),f.material.toneMapped=Ke.getTransfer(_.colorSpace)!==je,(d!==_||h!==_.version||l!==s.toneMapping)&&(f.material.needsUpdate=!0,d=_,h=_.version,l=s.toneMapping),f.layers.enableAll(),w.unshift(f,f.geometry,f.material,0,0,null)):_&&_.isTexture&&(u===void 0&&(u=new Lt(new Ci(2,2),new An({name:"BackgroundMaterial",uniforms:Ai(Wt.background.uniforms),vertexShader:Wt.background.vertexShader,fragmentShader:Wt.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=_,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.toneMapped=Ke.getTransfer(_.colorSpace)!==je,_.matrixAutoUpdate===!0&&_.updateMatrix(),u.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||h!==_.version||l!==s.toneMapping)&&(u.material.needsUpdate=!0,d=_,h=_.version,l=s.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null))}function g(w,T){w.getRGB(Er,Ml(s)),i.buffers.color.setClear(Er.r,Er.g,Er.b,T,o)}function A(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,T=1){a.set(w),c=T,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,g(a,c)},render:v,addToRenderList:p,dispose:A}}function ld(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},r=h(null);let n=r,o=!1;function a(M,b,R,I,V){let N=!1;const z=d(I,R,b);n!==z&&(n=z,u(n.object)),N=l(M,I,R,V),N&&m(M,I,R,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,T(M,b,R,I),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return s.createVertexArray()}function u(M){return s.bindVertexArray(M)}function f(M){return s.deleteVertexArray(M)}function d(M,b,R){const I=R.wireframe===!0;let V=i[M.id];V===void 0&&(V={},i[M.id]=V);let N=V[b.id];N===void 0&&(N={},V[b.id]=N);let z=N[I];return z===void 0&&(z=h(c()),N[I]=z),z}function h(M){const b=[],R=[],I=[];for(let V=0;V<t;V++)b[V]=0,R[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:R,attributeDivisors:I,object:M,attributes:{},index:null}}function l(M,b,R,I){const V=n.attributes,N=b.attributes;let z=0;const F=R.getAttributes();for(const D in F)if(F[D].location>=0){const H=V[D];let O=N[D];if(O===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(O=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(O=M.instanceColor)),H===void 0||H.attribute!==O||O&&H.data!==O.data)return!0;z++}return n.attributesNum!==z||n.index!==I}function m(M,b,R,I){const V={},N=b.attributes;let z=0;const F=R.getAttributes();for(const D in F)if(F[D].location>=0){let H=N[D];H===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(H=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(H=M.instanceColor));const O={};O.attribute=H,H&&H.data&&(O.data=H.data),V[D]=O,z++}n.attributes=V,n.attributesNum=z,n.index=I}function v(){const M=n.newAttributes;for(let b=0,R=M.length;b<R;b++)M[b]=0}function p(M){g(M,0)}function g(M,b){const R=n.newAttributes,I=n.enabledAttributes,V=n.attributeDivisors;R[M]=1,I[M]===0&&(s.enableVertexAttribArray(M),I[M]=1),V[M]!==b&&(s.vertexAttribDivisor(M,b),V[M]=b)}function A(){const M=n.newAttributes,b=n.enabledAttributes;for(let R=0,I=b.length;R<I;R++)b[R]!==M[R]&&(s.disableVertexAttribArray(R),b[R]=0)}function w(M,b,R,I,V,N,z){z===!0?s.vertexAttribIPointer(M,b,R,V,N):s.vertexAttribPointer(M,b,R,I,V,N)}function T(M,b,R,I){v();const V=I.attributes,N=R.getAttributes(),z=b.defaultAttributeValues;for(const F in N){const D=N[F];if(D.location>=0){let L=V[F];if(L===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(L=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(L=M.instanceColor)),L!==void 0){const H=L.normalized,O=L.itemSize,X=e.get(L);if(X===void 0)continue;const ee=X.buffer,fe=X.type,se=X.bytesPerElement,Y=fe===s.INT||fe===s.UNSIGNED_INT||L.gpuType===Ta;if(L.isInterleavedBufferAttribute){const J=L.data,ne=J.stride,me=L.offset;if(J.isInstancedInterleavedBuffer){for(let ge=0;ge<D.locationSize;ge++)g(D.location+ge,J.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ge=0;ge<D.locationSize;ge++)p(D.location+ge);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let ge=0;ge<D.locationSize;ge++)w(D.location+ge,O/D.locationSize,fe,H,ne*se,(me+O/D.locationSize*ge)*se,Y)}else{if(L.isInstancedBufferAttribute){for(let J=0;J<D.locationSize;J++)g(D.location+J,L.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let J=0;J<D.locationSize;J++)p(D.location+J);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let J=0;J<D.locationSize;J++)w(D.location+J,O/D.locationSize,fe,H,O*se,O/D.locationSize*J*se,Y)}}else if(z!==void 0){const H=z[F];if(H!==void 0)switch(H.length){case 2:s.vertexAttrib2fv(D.location,H);break;case 3:s.vertexAttrib3fv(D.location,H);break;case 4:s.vertexAttrib4fv(D.location,H);break;default:s.vertexAttrib1fv(D.location,H)}}}}A()}function _(){E();for(const M in i){const b=i[M];for(const R in b){const I=b[R];for(const V in I)f(I[V].object),delete I[V];delete b[R]}delete i[M]}}function y(M){if(i[M.id]===void 0)return;const b=i[M.id];for(const R in b){const I=b[R];for(const V in I)f(I[V].object),delete I[V];delete b[R]}delete i[M.id]}function S(M){for(const b in i){const R=i[b];if(R[M.id]===void 0)continue;const I=R[M.id];for(const V in I)f(I[V].object),delete I[V];delete R[M.id]}}function E(){x(),o=!0,n!==r&&(n=r,u(n.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:x,dispose:_,releaseStatesOfGeometry:y,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:p,disableUnusedAttributes:A}}function cd(s,e,t){let i;function r(u){i=u}function n(u,f){s.drawArrays(i,u,f),t.update(f,i,1)}function o(u,f,d){d!==0&&(s.drawArraysInstanced(i,u,f,d),t.update(f,i,d))}function a(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,f,0,d);let l=0;for(let m=0;m<d;m++)l+=f[m];t.update(l,i,1)}function c(u,f,d,h){if(d===0)return;const l=e.get("WEBGL_multi_draw");if(l===null)for(let m=0;m<u.length;m++)o(u[m],f[m],h[m]);else{l.multiDrawArraysInstancedWEBGL(i,u,0,f,0,h,0,d);let m=0;for(let v=0;v<d;v++)m+=f[v]*h[v];t.update(m,i,1)}}this.setMode=r,this.render=n,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function fd(s,e,t,i){let r;function n(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");r=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==Bt&&i.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){const E=S===$i&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==on&&i.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==sn&&!E)}function c(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const f=c(u);f!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),l=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),A=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),T=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),_=m>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:l,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:A,maxVaryings:w,maxFragmentUniforms:T,vertexTextures:_,maxSamples:y}}function ud(s){const e=this;let t=null,i=0,r=!1,n=!1;const o=new Nn,a=new He,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const l=d.length!==0||h||i!==0||r;return r=h,i=d.length,l},this.beginShadows=function(){n=!0,f(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,h){t=f(d,h,0)},this.setState=function(d,h,l){const m=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,g=s.get(d);if(!r||m===null||m.length===0||n&&!p)n?f(null):u();else{const A=n?0:i,w=A*4;let T=g.clippingState||null;c.value=T,T=f(m,h,w,l);for(let _=0;_!==w;++_)T[_]=t[_];g.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,h,l,m){const v=d!==null?d.length:0;let p=null;if(v!==0){if(p=c.value,m!==!0||p===null){const g=l+v*4,A=h.matrixWorldInverse;a.getNormalMatrix(A),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,T=l;w!==v;++w,T+=4)o.copy(d[w]).applyMatrix4(A,a),o.normal.toArray(p,T),p[T+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function hd(s){let e=new WeakMap;function t(o,a){return a===Os?o.mapping=yi:a===Bs&&(o.mapping=Ei),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Os||a===Bs)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const u=new uf(c.height);return u.fromEquirectangularTexture(s,o),e.set(o,u),o.addEventListener("dispose",r),t(u.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function n(){e=new WeakMap}return{get:i,dispose:n}}const gi=4,Mo=[.125,.215,.35,.446,.526,.582],zn=20,vs=new Cl,So=new Ze;let xs=null,_s=0,Ms=0,Ss=!1;const Fn=(1+Math.sqrt(5))/2,pi=1/Fn,yo=[new K(-Fn,pi,0),new K(Fn,pi,0),new K(-pi,0,Fn),new K(pi,0,Fn),new K(0,Fn,-pi),new K(0,Fn,pi),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],dd=new K;class Eo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,n={}){const{size:o=256,position:a=dd}=n;xs=this._renderer.getRenderTarget(),_s=this._renderer.getActiveCubeFace(),Ms=this._renderer.getActiveMipmapLevel(),Ss=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ao(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xs,_s,Ms),this._renderer.xr.enabled=Ss,e.scissorTest=!1,Tr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yi||e.mapping===Ei?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xs=this._renderer.getRenderTarget(),_s=this._renderer.getActiveCubeFace(),Ms=this._renderer.getActiveMipmapLevel(),Ss=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:$i,format:Bt,colorSpace:Ti,depthBuffer:!1},r=To(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=To(e,t,i);const{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pd(n)),this._blurMaterial=md(n,e,t)}return r}_compileMaterial(e){const t=new Lt(this._lodPlanes[0],e);this._renderer.compile(t,vs)}_sceneToCubeUV(e,t,i,r,n){const c=new Ft(90,1,t,i),u=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,l=d.toneMapping;d.getClearColor(So),d.toneMapping=yn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const v=new Ri({name:"PMREM.Background",side:yt,depthWrite:!1,depthTest:!1}),p=new Lt(new Qi,v);let g=!1;const A=e.background;A?A.isColor&&(v.color.copy(A),e.background=null,g=!0):(v.color.copy(So),g=!0);for(let w=0;w<6;w++){const T=w%3;T===0?(c.up.set(0,u[w],0),c.position.set(n.x,n.y,n.z),c.lookAt(n.x+f[w],n.y,n.z)):T===1?(c.up.set(0,0,u[w]),c.position.set(n.x,n.y,n.z),c.lookAt(n.x,n.y+f[w],n.z)):(c.up.set(0,u[w],0),c.position.set(n.x,n.y,n.z),c.lookAt(n.x,n.y,n.z+f[w]));const _=this._cubeSize;Tr(r,T*_,w>2?_:0,_,_),d.setRenderTarget(r),g&&d.render(p,c),d.render(e,c)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=l,d.autoClear=h,e.background=A}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===yi||e.mapping===Ei;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=wo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ao());const n=r?this._cubemapMaterial:this._equirectMaterial,o=new Lt(this._lodPlanes[0],n),a=n.uniforms;a.envMap.value=e;const c=this._cubeSize;Tr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,vs)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let n=1;n<r;n++){const o=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),a=yo[(r-n-1)%yo.length];this._blur(e,n-1,n,o,a)}t.autoClear=i}_blur(e,t,i,r,n){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",n),this._halfBlur(o,e,i,i,r,"longitudinal",n)}_halfBlur(e,t,i,r,n,o,a){const c=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,d=new Lt(this._lodPlanes[r],u),h=u.uniforms,l=this._sizeLods[i]-1,m=isFinite(n)?Math.PI/(2*l):2*Math.PI/(2*zn-1),v=n/m,p=isFinite(n)?1+Math.floor(f*v):zn;p>zn&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${zn}`);const g=[];let A=0;for(let S=0;S<zn;++S){const E=S/v,x=Math.exp(-E*E/2);g.push(x),S===0?A+=x:S<p&&(A+=2*x)}for(let S=0;S<g.length;S++)g[S]=g[S]/A;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=g,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:w}=this;h.dTheta.value=m,h.mipInt.value=w-i;const T=this._sizeLods[r],_=3*T*(r>w-gi?r-w+gi:0),y=4*(this._cubeSize-T);Tr(t,_,y,3*T,2*T),c.setRenderTarget(t),c.render(d,vs)}}function pd(s){const e=[],t=[],i=[];let r=s;const n=s-gi+1+Mo.length;for(let o=0;o<n;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>s-gi?c=Mo[o-s+gi-1]:o===0&&(c=0),i.push(c);const u=1/(a-2),f=-u,d=1+u,h=[f,f,d,f,d,d,f,f,d,d,f,d],l=6,m=6,v=3,p=2,g=1,A=new Float32Array(v*m*l),w=new Float32Array(p*m*l),T=new Float32Array(g*m*l);for(let y=0;y<l;y++){const S=y%3*2/3-1,E=y>2?0:-1,x=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];A.set(x,v*m*y),w.set(h,p*m*y);const M=[y,y,y,y,y,y];T.set(M,g*m*y)}const _=new cn;_.setAttribute("position",new Ht(A,v)),_.setAttribute("uv",new Ht(w,p)),_.setAttribute("faceIndex",new Ht(T,g)),e.push(_),r>gi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function To(s,e,t){const i=new Kn(s,e,t);return i.texture.mapping=Br,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Tr(s,e,t,i,r){s.viewport.set(e,t,i,r),s.scissor.set(e,t,i,r)}function md(s,e,t){const i=new Float32Array(zn),r=new K(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:zn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Na(),fragmentShader:`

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
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function Ao(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Na(),fragmentShader:`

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
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function wo(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Na(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function Na(){return`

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
	`}function gd(s){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,u=c===Os||c===Bs,f=c===yi||c===Ei;if(u||f){let d=e.get(a);const h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Eo(s)),d=u?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const l=a.image;return u&&l&&l.height>0||f&&l&&r(l)?(t===null&&(t=new Eo(s)),d=u?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",n),d.texture):null}}}return a}function r(a){let c=0;const u=6;for(let f=0;f<u;f++)a[f]!==void 0&&c++;return c===u}function n(a){const c=a.target;c.removeEventListener("dispose",n);const u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function vd(s){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=s.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ki("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function xd(s,e,t,i){const r={},n=new WeakMap;function o(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",o),delete r[h.id];const l=n.get(h);l&&(e.remove(l),n.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function c(d){const h=d.attributes;for(const l in h)e.update(h[l],s.ARRAY_BUFFER)}function u(d){const h=[],l=d.index,m=d.attributes.position;let v=0;if(l!==null){const A=l.array;v=l.version;for(let w=0,T=A.length;w<T;w+=3){const _=A[w+0],y=A[w+1],S=A[w+2];h.push(_,y,y,S,S,_)}}else if(m!==void 0){const A=m.array;v=m.version;for(let w=0,T=A.length/3-1;w<T;w+=3){const _=w+0,y=w+1,S=w+2;h.push(_,y,y,S,S,_)}}else return;const p=new(pl(h)?_l:xl)(h,1);p.version=v;const g=n.get(d);g&&e.remove(g),n.set(d,p)}function f(d){const h=n.get(d);if(h){const l=d.index;l!==null&&h.version<l.version&&u(d)}else u(d);return n.get(d)}return{get:a,update:c,getWireframeAttribute:f}}function _d(s,e,t){let i;function r(h){i=h}let n,o;function a(h){n=h.type,o=h.bytesPerElement}function c(h,l){s.drawElements(i,l,n,h*o),t.update(l,i,1)}function u(h,l,m){m!==0&&(s.drawElementsInstanced(i,l,n,h*o,m),t.update(l,i,m))}function f(h,l,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,n,h,0,m);let p=0;for(let g=0;g<m;g++)p+=l[g];t.update(p,i,1)}function d(h,l,m,v){if(m===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<h.length;g++)u(h[g]/o,l[g],v[g]);else{p.multiDrawElementsInstancedWEBGL(i,l,0,n,h,0,v,0,m);let g=0;for(let A=0;A<m;A++)g+=l[A]*v[A];t.update(g,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function Md(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(n/3);break;case s.LINES:t.lines+=a*(n/2);break;case s.LINE_STRIP:t.lines+=a*(n-1);break;case s.LINE_LOOP:t.lines+=a*n;break;case s.POINTS:t.points+=a*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Sd(s,e,t){const i=new WeakMap,r=new lt;function n(o,a,c){const u=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0;let h=i.get(a);if(h===void 0||h.count!==d){let M=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var l=M;h!==void 0&&h.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let T=0;m===!0&&(T=1),v===!0&&(T=2),p===!0&&(T=3);let _=a.attributes.position.count*T,y=1;_>e.maxTextureSize&&(y=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const S=new Float32Array(_*y*4*d),E=new ml(S,_,y,d);E.type=sn,E.needsUpdate=!0;const x=T*4;for(let b=0;b<d;b++){const R=g[b],I=A[b],V=w[b],N=_*y*4*b;for(let z=0;z<R.count;z++){const F=z*x;m===!0&&(r.fromBufferAttribute(R,z),S[N+F+0]=r.x,S[N+F+1]=r.y,S[N+F+2]=r.z,S[N+F+3]=0),v===!0&&(r.fromBufferAttribute(I,z),S[N+F+4]=r.x,S[N+F+5]=r.y,S[N+F+6]=r.z,S[N+F+7]=0),p===!0&&(r.fromBufferAttribute(V,z),S[N+F+8]=r.x,S[N+F+9]=r.y,S[N+F+10]=r.z,S[N+F+11]=V.itemSize===4?r.w:1)}}h={count:d,texture:E,size:new Ge(_,y)},i.set(a,h),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let m=0;for(let p=0;p<u.length;p++)m+=u[p];const v=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(s,"morphTargetBaseInfluence",v),c.getUniforms().setValue(s,"morphTargetInfluences",u)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:n}}function yd(s,e,t,i){let r=new WeakMap;function n(c){const u=i.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function o(){r=new WeakMap}function a(c){const u=c.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:n,dispose:o}}const Dl=new gt,bo=new bl(1,1),Ll=new ml,Il=new Yc,Ul=new yl,Ro=[],Co=[],Po=new Float32Array(16),Do=new Float32Array(9),Lo=new Float32Array(4);function Pi(s,e,t){const i=s[0];if(i<=0||i>0)return s;const r=e*t;let n=Ro[r];if(n===void 0&&(n=new Float32Array(r),Ro[r]=n),e!==0){i.toArray(n,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(n,a)}return n}function ut(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function ht(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function zr(s,e){let t=Co[e];t===void 0&&(t=new Int32Array(e),Co[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function Ed(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Td(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;s.uniform2fv(this.addr,e),ht(t,e)}}function Ad(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ut(t,e))return;s.uniform3fv(this.addr,e),ht(t,e)}}function wd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;s.uniform4fv(this.addr,e),ht(t,e)}}function bd(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(ut(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),ht(t,e)}else{if(ut(t,i))return;Lo.set(i),s.uniformMatrix2fv(this.addr,!1,Lo),ht(t,i)}}function Rd(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(ut(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),ht(t,e)}else{if(ut(t,i))return;Do.set(i),s.uniformMatrix3fv(this.addr,!1,Do),ht(t,i)}}function Cd(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(ut(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),ht(t,e)}else{if(ut(t,i))return;Po.set(i),s.uniformMatrix4fv(this.addr,!1,Po),ht(t,i)}}function Pd(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Dd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;s.uniform2iv(this.addr,e),ht(t,e)}}function Ld(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;s.uniform3iv(this.addr,e),ht(t,e)}}function Id(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;s.uniform4iv(this.addr,e),ht(t,e)}}function Ud(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Nd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;s.uniform2uiv(this.addr,e),ht(t,e)}}function Fd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;s.uniform3uiv(this.addr,e),ht(t,e)}}function Od(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;s.uniform4uiv(this.addr,e),ht(t,e)}}function Bd(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r);let n;this.type===s.SAMPLER_2D_SHADOW?(bo.compareFunction=dl,n=bo):n=Dl,t.setTexture2D(e||n,r)}function zd(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Il,r)}function Hd(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Ul,r)}function Vd(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ll,r)}function kd(s){switch(s){case 5126:return Ed;case 35664:return Td;case 35665:return Ad;case 35666:return wd;case 35674:return bd;case 35675:return Rd;case 35676:return Cd;case 5124:case 35670:return Pd;case 35667:case 35671:return Dd;case 35668:case 35672:return Ld;case 35669:case 35673:return Id;case 5125:return Ud;case 36294:return Nd;case 36295:return Fd;case 36296:return Od;case 35678:case 36198:case 36298:case 36306:case 35682:return Bd;case 35679:case 36299:case 36307:return zd;case 35680:case 36300:case 36308:case 36293:return Hd;case 36289:case 36303:case 36311:case 36292:return Vd}}function Gd(s,e){s.uniform1fv(this.addr,e)}function Wd(s,e){const t=Pi(e,this.size,2);s.uniform2fv(this.addr,t)}function Xd(s,e){const t=Pi(e,this.size,3);s.uniform3fv(this.addr,t)}function Yd(s,e){const t=Pi(e,this.size,4);s.uniform4fv(this.addr,t)}function qd(s,e){const t=Pi(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Kd(s,e){const t=Pi(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function $d(s,e){const t=Pi(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Zd(s,e){s.uniform1iv(this.addr,e)}function Jd(s,e){s.uniform2iv(this.addr,e)}function jd(s,e){s.uniform3iv(this.addr,e)}function Qd(s,e){s.uniform4iv(this.addr,e)}function ep(s,e){s.uniform1uiv(this.addr,e)}function tp(s,e){s.uniform2uiv(this.addr,e)}function np(s,e){s.uniform3uiv(this.addr,e)}function ip(s,e){s.uniform4uiv(this.addr,e)}function rp(s,e,t){const i=this.cache,r=e.length,n=zr(t,r);ut(i,n)||(s.uniform1iv(this.addr,n),ht(i,n));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Dl,n[o])}function sp(s,e,t){const i=this.cache,r=e.length,n=zr(t,r);ut(i,n)||(s.uniform1iv(this.addr,n),ht(i,n));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Il,n[o])}function ap(s,e,t){const i=this.cache,r=e.length,n=zr(t,r);ut(i,n)||(s.uniform1iv(this.addr,n),ht(i,n));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Ul,n[o])}function op(s,e,t){const i=this.cache,r=e.length,n=zr(t,r);ut(i,n)||(s.uniform1iv(this.addr,n),ht(i,n));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Ll,n[o])}function lp(s){switch(s){case 5126:return Gd;case 35664:return Wd;case 35665:return Xd;case 35666:return Yd;case 35674:return qd;case 35675:return Kd;case 35676:return $d;case 5124:case 35670:return Zd;case 35667:case 35671:return Jd;case 35668:case 35672:return jd;case 35669:case 35673:return Qd;case 5125:return ep;case 36294:return tp;case 36295:return np;case 36296:return ip;case 35678:case 36198:case 36298:case 36306:case 35682:return rp;case 35679:case 36299:case 36307:return sp;case 35680:case 36300:case 36308:case 36293:return ap;case 36289:case 36303:case 36311:case 36292:return op}}class cp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=kd(t.type)}}class fp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lp(t.type)}}class up{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let n=0,o=r.length;n!==o;++n){const a=r[n];a.setValue(e,t[a.id],i)}}}const ys=/(\w+)(\])?(\[|\.)?/g;function Io(s,e){s.seq.push(e),s.map[e.id]=e}function hp(s,e,t){const i=s.name,r=i.length;for(ys.lastIndex=0;;){const n=ys.exec(i),o=ys.lastIndex;let a=n[1];const c=n[2]==="]",u=n[3];if(c&&(a=a|0),u===void 0||u==="["&&o+2===r){Io(t,u===void 0?new cp(a,s,e):new fp(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new up(a),Io(t,d)),t=d}}}class Pr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const n=e.getActiveUniform(t,r),o=e.getUniformLocation(t,n.name);hp(n,o,this)}}setValue(e,t,i,r){const n=this.map[t];n!==void 0&&n.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let n=0,o=t.length;n!==o;++n){const a=t[n],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,n=e.length;r!==n;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Uo(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const dp=37297;let pp=0;function mp(s,e){const t=s.split(`
`),i=[],r=Math.max(e-6,0),n=Math.min(e+6,t.length);for(let o=r;o<n;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const No=new He;function gp(s){Ke._getMatrix(No,Ke.workingColorSpace,s);const e=`mat3( ${No.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(s)){case Ur:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Fo(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),n=(s.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";const o=/ERROR: 0:(\d+)/.exec(n);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+n+`

`+mp(s.getShaderSource(e),a)}else return n}function vp(s,e){const t=gp(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function xp(s,e){let t;switch(e){case _c:t="Linear";break;case Mc:t="Reinhard";break;case Sc:t="Cineon";break;case yc:t="ACESFilmic";break;case Tc:t="AgX";break;case Ac:t="Neutral";break;case Ec:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ar=new K;function _p(){Ke.getLuminanceCoefficients(Ar);const s=Ar.x.toFixed(4),e=Ar.y.toFixed(4),t=Ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mp(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vi).join(`
`)}function Sp(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function yp(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const n=s.getActiveAttrib(e,r),o=n.name;let a=1;n.type===s.FLOAT_MAT2&&(a=2),n.type===s.FLOAT_MAT3&&(a=3),n.type===s.FLOAT_MAT4&&(a=4),t[o]={type:n.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Vi(s){return s!==""}function Oo(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bo(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ep=/^[ \t]*#include +<([\w\d./]+)>/gm;function va(s){return s.replace(Ep,Ap)}const Tp=new Map;function Ap(s,e){let t=Ve[e];if(t===void 0){const i=Tp.get(e);if(i!==void 0)t=Ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return va(t)}const wp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zo(s){return s.replace(wp,bp)}function bp(s,e,t,i){let r="";for(let n=parseInt(e);n<parseInt(t);n++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return r}function Ho(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Rp(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===nl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===jl?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===tn&&(e="SHADOWMAP_TYPE_VSM"),e}function Cp(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case yi:case Ei:e="ENVMAP_TYPE_CUBE";break;case Br:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Pp(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ei&&(e="ENVMAP_MODE_REFRACTION"),e}function Dp(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case il:e="ENVMAP_BLENDING_MULTIPLY";break;case vc:e="ENVMAP_BLENDING_MIX";break;case xc:e="ENVMAP_BLENDING_ADD";break}return e}function Lp(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ip(s,e,t,i){const r=s.getContext(),n=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Rp(t),u=Cp(t),f=Pp(t),d=Dp(t),h=Lp(t),l=Mp(t),m=Sp(n),v=r.createProgram();let p,g,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Vi).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Vi).join(`
`),g.length>0&&(g+=`
`)):(p=[Ho(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vi).join(`
`),g=[Ho(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yn?"#define TONE_MAPPING":"",t.toneMapping!==yn?Ve.tonemapping_pars_fragment:"",t.toneMapping!==yn?xp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,vp("linearToOutputTexel",t.outputColorSpace),_p(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vi).join(`
`)),o=va(o),o=Oo(o,t),o=Bo(o,t),a=va(a),a=Oo(a,t),a=Bo(a,t),o=zo(o),a=zo(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,p=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===ja?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ja?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const w=A+p+o,T=A+g+a,_=Uo(r,r.VERTEX_SHADER,w),y=Uo(r,r.FRAGMENT_SHADER,T);r.attachShader(v,_),r.attachShader(v,y),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function S(b){if(s.debug.checkShaderErrors){const R=r.getProgramInfoLog(v)||"",I=r.getShaderInfoLog(_)||"",V=r.getShaderInfoLog(y)||"",N=R.trim(),z=I.trim(),F=V.trim();let D=!0,L=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,v,_,y);else{const H=Fo(r,_,"vertex"),O=Fo(r,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+N+`
`+H+`
`+O)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(z===""||F==="")&&(L=!1);L&&(b.diagnostics={runnable:D,programLog:N,vertexShader:{log:z,prefix:p},fragmentShader:{log:F,prefix:g}})}r.deleteShader(_),r.deleteShader(y),E=new Pr(r,v),x=yp(r,v)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let x;this.getAttributes=function(){return x===void 0&&S(this),x};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(v,dp)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pp++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=y,this}let Up=0;class Np{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),n=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(n)===!1&&(o.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Fp(e),t.set(e,i)),i}}class Fp{constructor(e){this.id=Up++,this.code=e,this.usedTimes=0}}function Op(s,e,t,i,r,n,o){const a=new gl,c=new Np,u=new Set,f=[],d=r.logarithmicDepthBuffer,h=r.vertexTextures;let l=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return u.add(x),x===0?"uv":`uv${x}`}function p(x,M,b,R,I){const V=R.fog,N=I.geometry,z=x.isMeshStandardMaterial?R.environment:null,F=(x.isMeshStandardMaterial?t:e).get(x.envMap||z),D=F&&F.mapping===Br?F.image.height:null,L=m[x.type];x.precision!==null&&(l=r.getMaxPrecision(x.precision),l!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",l,"instead."));const H=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,O=H!==void 0?H.length:0;let X=0;N.morphAttributes.position!==void 0&&(X=1),N.morphAttributes.normal!==void 0&&(X=2),N.morphAttributes.color!==void 0&&(X=3);let ee,fe,se,Y;if(L){const $e=Wt[L];ee=$e.vertexShader,fe=$e.fragmentShader}else ee=x.vertexShader,fe=x.fragmentShader,c.update(x),se=c.getVertexShaderID(x),Y=c.getFragmentShaderID(x);const J=s.getRenderTarget(),ne=s.state.buffers.depth.getReversed(),me=I.isInstancedMesh===!0,ge=I.isBatchedMesh===!0,De=!!x.map,We=!!x.matcap,B=!!F,de=!!x.aoMap,ue=!!x.lightMap,ye=!!x.bumpMap,Se=!!x.normalMap,Ye=!!x.displacementMap,ve=!!x.emissiveMap,Oe=!!x.metalnessMap,at=!!x.roughnessMap,it=x.anisotropy>0,U=x.clearcoat>0,C=x.dispersion>0,q=x.iridescence>0,Q=x.sheen>0,ie=x.transmission>0,j=it&&!!x.anisotropyMap,Ae=U&&!!x.clearcoatMap,ce=U&&!!x.clearcoatNormalMap,Re=U&&!!x.clearcoatRoughnessMap,Ce=q&&!!x.iridescenceMap,oe=q&&!!x.iridescenceThicknessMap,Me=Q&&!!x.sheenColorMap,Ne=Q&&!!x.sheenRoughnessMap,Pe=!!x.specularMap,xe=!!x.specularColorMap,ze=!!x.specularIntensityMap,k=ie&&!!x.transmissionMap,le=ie&&!!x.thicknessMap,he=!!x.gradientMap,Te=!!x.alphaMap,re=x.alphaTest>0,te=!!x.alphaHash,be=!!x.extensions;let Be=yn;x.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Be=s.toneMapping);const tt={shaderID:L,shaderType:x.type,shaderName:x.name,vertexShader:ee,fragmentShader:fe,defines:x.defines,customVertexShaderID:se,customFragmentShaderID:Y,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:l,batching:ge,batchingColor:ge&&I._colorsTexture!==null,instancing:me,instancingColor:me&&I.instanceColor!==null,instancingMorph:me&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ti,alphaToCoverage:!!x.alphaToCoverage,map:De,matcap:We,envMap:B,envMapMode:B&&F.mapping,envMapCubeUVHeight:D,aoMap:de,lightMap:ue,bumpMap:ye,normalMap:Se,displacementMap:h&&Ye,emissiveMap:ve,normalMapObjectSpace:Se&&x.normalMapType===Pc,normalMapTangentSpace:Se&&x.normalMapType===Cc,metalnessMap:Oe,roughnessMap:at,anisotropy:it,anisotropyMap:j,clearcoat:U,clearcoatMap:Ae,clearcoatNormalMap:ce,clearcoatRoughnessMap:Re,dispersion:C,iridescence:q,iridescenceMap:Ce,iridescenceThicknessMap:oe,sheen:Q,sheenColorMap:Me,sheenRoughnessMap:Ne,specularMap:Pe,specularColorMap:xe,specularIntensityMap:ze,transmission:ie,transmissionMap:k,thicknessMap:le,gradientMap:he,opaque:x.transparent===!1&&x.blending===vi&&x.alphaToCoverage===!1,alphaMap:Te,alphaTest:re,alphaHash:te,combine:x.combine,mapUv:De&&v(x.map.channel),aoMapUv:de&&v(x.aoMap.channel),lightMapUv:ue&&v(x.lightMap.channel),bumpMapUv:ye&&v(x.bumpMap.channel),normalMapUv:Se&&v(x.normalMap.channel),displacementMapUv:Ye&&v(x.displacementMap.channel),emissiveMapUv:ve&&v(x.emissiveMap.channel),metalnessMapUv:Oe&&v(x.metalnessMap.channel),roughnessMapUv:at&&v(x.roughnessMap.channel),anisotropyMapUv:j&&v(x.anisotropyMap.channel),clearcoatMapUv:Ae&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:ce&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&v(x.sheenRoughnessMap.channel),specularMapUv:Pe&&v(x.specularMap.channel),specularColorMapUv:xe&&v(x.specularColorMap.channel),specularIntensityMapUv:ze&&v(x.specularIntensityMap.channel),transmissionMapUv:k&&v(x.transmissionMap.channel),thicknessMapUv:le&&v(x.thicknessMap.channel),alphaMapUv:Te&&v(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Se||it),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(De||Te),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:I.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:X,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&b.length>0,shadowMapType:s.shadowMap.type,toneMapping:Be,decodeVideoTexture:De&&x.map.isVideoTexture===!0&&Ke.getTransfer(x.map.colorSpace)===je,decodeVideoTextureEmissive:ve&&x.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(x.emissiveMap.colorSpace)===je,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ot,flipSided:x.side===yt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:be&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&x.extensions.multiDraw===!0||ge)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return tt.vertexUv1s=u.has(1),tt.vertexUv2s=u.has(2),tt.vertexUv3s=u.has(3),u.clear(),tt}function g(x){const M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(const b in x.defines)M.push(b),M.push(x.defines[b]);return x.isRawShaderMaterial===!1&&(A(M,x),w(M,x),M.push(s.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function A(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapCubeUVHeight),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.morphAttributeCount),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function w(x,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),x.push(a.mask)}function T(x){const M=m[x.type];let b;if(M){const R=Wt[M];b=of.clone(R.uniforms)}else b=x.uniforms;return b}function _(x,M){let b;for(let R=0,I=f.length;R<I;R++){const V=f[R];if(V.cacheKey===M){b=V,++b.usedTimes;break}}return b===void 0&&(b=new Ip(s,M,x,n),f.push(b)),b}function y(x){if(--x.usedTimes===0){const M=f.indexOf(x);f[M]=f[f.length-1],f.pop(),x.destroy()}}function S(x){c.remove(x)}function E(){c.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:T,acquireProgram:_,releaseProgram:y,releaseShaderCache:S,programs:f,dispose:E}}function Bp(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function r(o,a,c){s.get(o)[a]=c}function n(){s=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:n}}function zp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Vo(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ko(){const s=[];let e=0;const t=[],i=[],r=[];function n(){e=0,t.length=0,i.length=0,r.length=0}function o(d,h,l,m,v,p){let g=s[e];return g===void 0?(g={id:d.id,object:d,geometry:h,material:l,groupOrder:m,renderOrder:d.renderOrder,z:v,group:p},s[e]=g):(g.id=d.id,g.object=d,g.geometry=h,g.material=l,g.groupOrder=m,g.renderOrder=d.renderOrder,g.z=v,g.group=p),e++,g}function a(d,h,l,m,v,p){const g=o(d,h,l,m,v,p);l.transmission>0?i.push(g):l.transparent===!0?r.push(g):t.push(g)}function c(d,h,l,m,v,p){const g=o(d,h,l,m,v,p);l.transmission>0?i.unshift(g):l.transparent===!0?r.unshift(g):t.unshift(g)}function u(d,h){t.length>1&&t.sort(d||zp),i.length>1&&i.sort(h||Vo),r.length>1&&r.sort(h||Vo)}function f(){for(let d=e,h=s.length;d<h;d++){const l=s[d];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:t,transmissive:i,transparent:r,init:n,push:a,unshift:c,finish:f,sort:u}}function Hp(){let s=new WeakMap;function e(i,r){const n=s.get(i);let o;return n===void 0?(o=new ko,s.set(i,[o])):r>=n.length?(o=new ko,n.push(o)):o=n[r],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Vp(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new K,color:new Ze};break;case"SpotLight":t={position:new K,direction:new K,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new K,halfWidth:new K,halfHeight:new K};break}return s[e.id]=t,t}}}function kp(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Gp=0;function Wp(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Xp(s){const e=new Vp,t=kp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new K);const r=new K,n=new ft,o=new ft;function a(u){let f=0,d=0,h=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let l=0,m=0,v=0,p=0,g=0,A=0,w=0,T=0,_=0,y=0,S=0;u.sort(Wp);for(let x=0,M=u.length;x<M;x++){const b=u[x],R=b.color,I=b.intensity,V=b.distance,N=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)f+=R.r*I,d+=R.g*I,h+=R.b*I;else if(b.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(b.sh.coefficients[z],I);S++}else if(b.isDirectionalLight){const z=e.get(b);if(z.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const F=b.shadow,D=t.get(b);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,i.directionalShadow[l]=D,i.directionalShadowMap[l]=N,i.directionalShadowMatrix[l]=b.shadow.matrix,A++}i.directional[l]=z,l++}else if(b.isSpotLight){const z=e.get(b);z.position.setFromMatrixPosition(b.matrixWorld),z.color.copy(R).multiplyScalar(I),z.distance=V,z.coneCos=Math.cos(b.angle),z.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),z.decay=b.decay,i.spot[v]=z;const F=b.shadow;if(b.map&&(i.spotLightMap[_]=b.map,_++,F.updateMatrices(b),b.castShadow&&y++),i.spotLightMatrix[v]=F.matrix,b.castShadow){const D=t.get(b);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,i.spotShadow[v]=D,i.spotShadowMap[v]=N,T++}v++}else if(b.isRectAreaLight){const z=e.get(b);z.color.copy(R).multiplyScalar(I),z.halfWidth.set(b.width*.5,0,0),z.halfHeight.set(0,b.height*.5,0),i.rectArea[p]=z,p++}else if(b.isPointLight){const z=e.get(b);if(z.color.copy(b.color).multiplyScalar(b.intensity),z.distance=b.distance,z.decay=b.decay,b.castShadow){const F=b.shadow,D=t.get(b);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,D.shadowCameraNear=F.camera.near,D.shadowCameraFar=F.camera.far,i.pointShadow[m]=D,i.pointShadowMap[m]=N,i.pointShadowMatrix[m]=b.shadow.matrix,w++}i.point[m]=z,m++}else if(b.isHemisphereLight){const z=e.get(b);z.skyColor.copy(b.color).multiplyScalar(I),z.groundColor.copy(b.groundColor).multiplyScalar(I),i.hemi[g]=z,g++}}p>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=h;const E=i.hash;(E.directionalLength!==l||E.pointLength!==m||E.spotLength!==v||E.rectAreaLength!==p||E.hemiLength!==g||E.numDirectionalShadows!==A||E.numPointShadows!==w||E.numSpotShadows!==T||E.numSpotMaps!==_||E.numLightProbes!==S)&&(i.directional.length=l,i.spot.length=v,i.rectArea.length=p,i.point.length=m,i.hemi.length=g,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=T+_-y,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=S,E.directionalLength=l,E.pointLength=m,E.spotLength=v,E.rectAreaLength=p,E.hemiLength=g,E.numDirectionalShadows=A,E.numPointShadows=w,E.numSpotShadows=T,E.numSpotMaps=_,E.numLightProbes=S,i.version=Gp++)}function c(u,f){let d=0,h=0,l=0,m=0,v=0;const p=f.matrixWorldInverse;for(let g=0,A=u.length;g<A;g++){const w=u[g];if(w.isDirectionalLight){const T=i.directional[d];T.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),d++}else if(w.isSpotLight){const T=i.spot[l];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),l++}else if(w.isRectAreaLight){const T=i.rectArea[m];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(p),o.identity(),n.copy(w.matrixWorld),n.premultiply(p),o.extractRotation(n),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),m++}else if(w.isPointLight){const T=i.point[h];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(p),h++}else if(w.isHemisphereLight){const T=i.hemi[v];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:i}}function Go(s){const e=new Xp(s),t=[],i=[];function r(f){u.camera=f,t.length=0,i.length=0}function n(f){t.push(f)}function o(f){i.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}const u={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:a,setupLightsView:c,pushLight:n,pushShadow:o}}function Yp(s){let e=new WeakMap;function t(r,n=0){const o=e.get(r);let a;return o===void 0?(a=new Go(s),e.set(r,[a])):n>=o.length?(a=new Go(s),o.push(a)):a=o[n],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const qp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kp=`uniform sampler2D shadow_pass;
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
}`;function $p(s,e,t){let i=new Al;const r=new Ge,n=new Ge,o=new lt,a=new xf({depthPacking:Rc}),c=new _f,u={},f=t.maxTextureSize,d={[Tn]:yt,[yt]:Tn,[Ot]:Ot},h=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:qp,fragmentShader:Kp}),l=h.clone();l.defines.HORIZONTAL_PASS=1;const m=new cn;m.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Lt(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nl;let g=this.type;this.render=function(y,S,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;const x=s.getRenderTarget(),M=s.getActiveCubeFace(),b=s.getActiveMipmapLevel(),R=s.state;R.setBlending(Sn),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const I=g!==tn&&this.type===tn,V=g===tn&&this.type!==tn;for(let N=0,z=y.length;N<z;N++){const F=y[N],D=F.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);const L=D.getFrameExtents();if(r.multiply(L),n.copy(D.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(n.x=Math.floor(f/L.x),r.x=n.x*L.x,D.mapSize.x=n.x),r.y>f&&(n.y=Math.floor(f/L.y),r.y=n.y*L.y,D.mapSize.y=n.y)),D.map===null||I===!0||V===!0){const O=this.type!==tn?{minFilter:zt,magFilter:zt}:{};D.map!==null&&D.map.dispose(),D.map=new Kn(r.x,r.y,O),D.map.texture.name=F.name+".shadowMap",D.camera.updateProjectionMatrix()}s.setRenderTarget(D.map),s.clear();const H=D.getViewportCount();for(let O=0;O<H;O++){const X=D.getViewport(O);o.set(n.x*X.x,n.y*X.y,n.x*X.z,n.y*X.w),R.viewport(o),D.updateMatrices(F,O),i=D.getFrustum(),T(S,E,D.camera,F,this.type)}D.isPointLightShadow!==!0&&this.type===tn&&A(D,E),D.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(x,M,b)};function A(y,S){const E=e.update(v);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,l.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,l.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Kn(r.x,r.y)),h.uniforms.shadow_pass.value=y.map.texture,h.uniforms.resolution.value=y.mapSize,h.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(S,null,E,h,v,null),l.uniforms.shadow_pass.value=y.mapPass.texture,l.uniforms.resolution.value=y.mapSize,l.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(S,null,E,l,v,null)}function w(y,S,E,x){let M=null;const b=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(b!==void 0)M=b;else if(M=E.isPointLight===!0?c:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const R=M.uuid,I=S.uuid;let V=u[R];V===void 0&&(V={},u[R]=V);let N=V[I];N===void 0&&(N=M.clone(),V[I]=N,S.addEventListener("dispose",_)),M=N}if(M.visible=S.visible,M.wireframe=S.wireframe,x===tn?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:d[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const R=s.properties.get(M);R.light=E}return M}function T(y,S,E,x,M){if(y.visible===!1)return;if(y.layers.test(S.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&M===tn)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);const I=e.update(y),V=y.material;if(Array.isArray(V)){const N=I.groups;for(let z=0,F=N.length;z<F;z++){const D=N[z],L=V[D.materialIndex];if(L&&L.visible){const H=w(y,L,x,M);y.onBeforeShadow(s,y,S,E,I,H,D),s.renderBufferDirect(E,null,I,H,y,D),y.onAfterShadow(s,y,S,E,I,H,D)}}}else if(V.visible){const N=w(y,V,x,M);y.onBeforeShadow(s,y,S,E,I,N,null),s.renderBufferDirect(E,null,I,N,y,null),y.onAfterShadow(s,y,S,E,I,N,null)}}const R=y.children;for(let I=0,V=R.length;I<V;I++)T(R[I],S,E,x,M)}function _(y){y.target.removeEventListener("dispose",_);for(const E in u){const x=u[E],M=y.target.uuid;M in x&&(x[M].dispose(),delete x[M])}}}const Zp={[Ps]:Ds,[Ls]:Ns,[Is]:Fs,[Si]:Us,[Ds]:Ps,[Ns]:Ls,[Fs]:Is,[Us]:Si};function Jp(s,e){function t(){let k=!1;const le=new lt;let he=null;const Te=new lt(0,0,0,0);return{setMask:function(re){he!==re&&!k&&(s.colorMask(re,re,re,re),he=re)},setLocked:function(re){k=re},setClear:function(re,te,be,Be,tt){tt===!0&&(re*=Be,te*=Be,be*=Be),le.set(re,te,be,Be),Te.equals(le)===!1&&(s.clearColor(re,te,be,Be),Te.copy(le))},reset:function(){k=!1,he=null,Te.set(-1,0,0,0)}}}function i(){let k=!1,le=!1,he=null,Te=null,re=null;return{setReversed:function(te){if(le!==te){const be=e.get("EXT_clip_control");te?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),le=te;const Be=re;re=null,this.setClear(Be)}},getReversed:function(){return le},setTest:function(te){te?J(s.DEPTH_TEST):ne(s.DEPTH_TEST)},setMask:function(te){he!==te&&!k&&(s.depthMask(te),he=te)},setFunc:function(te){if(le&&(te=Zp[te]),Te!==te){switch(te){case Ps:s.depthFunc(s.NEVER);break;case Ds:s.depthFunc(s.ALWAYS);break;case Ls:s.depthFunc(s.LESS);break;case Si:s.depthFunc(s.LEQUAL);break;case Is:s.depthFunc(s.EQUAL);break;case Us:s.depthFunc(s.GEQUAL);break;case Ns:s.depthFunc(s.GREATER);break;case Fs:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Te=te}},setLocked:function(te){k=te},setClear:function(te){re!==te&&(le&&(te=1-te),s.clearDepth(te),re=te)},reset:function(){k=!1,he=null,Te=null,re=null,le=!1}}}function r(){let k=!1,le=null,he=null,Te=null,re=null,te=null,be=null,Be=null,tt=null;return{setTest:function($e){k||($e?J(s.STENCIL_TEST):ne(s.STENCIL_TEST))},setMask:function($e){le!==$e&&!k&&(s.stencilMask($e),le=$e)},setFunc:function($e,$t,Vt){(he!==$e||Te!==$t||re!==Vt)&&(s.stencilFunc($e,$t,Vt),he=$e,Te=$t,re=Vt)},setOp:function($e,$t,Vt){(te!==$e||be!==$t||Be!==Vt)&&(s.stencilOp($e,$t,Vt),te=$e,be=$t,Be=Vt)},setLocked:function($e){k=$e},setClear:function($e){tt!==$e&&(s.clearStencil($e),tt=$e)},reset:function(){k=!1,le=null,he=null,Te=null,re=null,te=null,be=null,Be=null,tt=null}}}const n=new t,o=new i,a=new r,c=new WeakMap,u=new WeakMap;let f={},d={},h=new WeakMap,l=[],m=null,v=!1,p=null,g=null,A=null,w=null,T=null,_=null,y=null,S=new Ze(0,0,0),E=0,x=!1,M=null,b=null,R=null,I=null,V=null;const N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,F=0;const D=s.getParameter(s.VERSION);D.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(D)[1]),z=F>=1):D.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),z=F>=2);let L=null,H={};const O=s.getParameter(s.SCISSOR_BOX),X=s.getParameter(s.VIEWPORT),ee=new lt().fromArray(O),fe=new lt().fromArray(X);function se(k,le,he,Te){const re=new Uint8Array(4),te=s.createTexture();s.bindTexture(k,te),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let be=0;be<he;be++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(le,0,s.RGBA,1,1,Te,0,s.RGBA,s.UNSIGNED_BYTE,re):s.texImage2D(le+be,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,re);return te}const Y={};Y[s.TEXTURE_2D]=se(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),n.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(s.DEPTH_TEST),o.setFunc(Si),ye(!1),Se(qa),J(s.CULL_FACE),de(Sn);function J(k){f[k]!==!0&&(s.enable(k),f[k]=!0)}function ne(k){f[k]!==!1&&(s.disable(k),f[k]=!1)}function me(k,le){return d[k]!==le?(s.bindFramebuffer(k,le),d[k]=le,k===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=le),k===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=le),!0):!1}function ge(k,le){let he=l,Te=!1;if(k){he=h.get(le),he===void 0&&(he=[],h.set(le,he));const re=k.textures;if(he.length!==re.length||he[0]!==s.COLOR_ATTACHMENT0){for(let te=0,be=re.length;te<be;te++)he[te]=s.COLOR_ATTACHMENT0+te;he.length=re.length,Te=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,Te=!0);Te&&s.drawBuffers(he)}function De(k){return m!==k?(s.useProgram(k),m=k,!0):!1}const We={[Bn]:s.FUNC_ADD,[ec]:s.FUNC_SUBTRACT,[tc]:s.FUNC_REVERSE_SUBTRACT};We[nc]=s.MIN,We[ic]=s.MAX;const B={[rc]:s.ZERO,[sc]:s.ONE,[ac]:s.SRC_COLOR,[Rs]:s.SRC_ALPHA,[hc]:s.SRC_ALPHA_SATURATE,[fc]:s.DST_COLOR,[lc]:s.DST_ALPHA,[oc]:s.ONE_MINUS_SRC_COLOR,[Cs]:s.ONE_MINUS_SRC_ALPHA,[uc]:s.ONE_MINUS_DST_COLOR,[cc]:s.ONE_MINUS_DST_ALPHA,[dc]:s.CONSTANT_COLOR,[pc]:s.ONE_MINUS_CONSTANT_COLOR,[mc]:s.CONSTANT_ALPHA,[gc]:s.ONE_MINUS_CONSTANT_ALPHA};function de(k,le,he,Te,re,te,be,Be,tt,$e){if(k===Sn){v===!0&&(ne(s.BLEND),v=!1);return}if(v===!1&&(J(s.BLEND),v=!0),k!==Ql){if(k!==p||$e!==x){if((g!==Bn||T!==Bn)&&(s.blendEquation(s.FUNC_ADD),g=Bn,T=Bn),$e)switch(k){case vi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ka:s.blendFunc(s.ONE,s.ONE);break;case $a:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Za:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case vi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ka:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case $a:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Za:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}A=null,w=null,_=null,y=null,S.set(0,0,0),E=0,p=k,x=$e}return}re=re||le,te=te||he,be=be||Te,(le!==g||re!==T)&&(s.blendEquationSeparate(We[le],We[re]),g=le,T=re),(he!==A||Te!==w||te!==_||be!==y)&&(s.blendFuncSeparate(B[he],B[Te],B[te],B[be]),A=he,w=Te,_=te,y=be),(Be.equals(S)===!1||tt!==E)&&(s.blendColor(Be.r,Be.g,Be.b,tt),S.copy(Be),E=tt),p=k,x=!1}function ue(k,le){k.side===Ot?ne(s.CULL_FACE):J(s.CULL_FACE);let he=k.side===yt;le&&(he=!he),ye(he),k.blending===vi&&k.transparent===!1?de(Sn):de(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),n.setMask(k.colorWrite);const Te=k.stencilWrite;a.setTest(Te),Te&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ve(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):ne(s.SAMPLE_ALPHA_TO_COVERAGE)}function ye(k){M!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),M=k)}function Se(k){k!==Zl?(J(s.CULL_FACE),k!==b&&(k===qa?s.cullFace(s.BACK):k===Jl?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ne(s.CULL_FACE),b=k}function Ye(k){k!==R&&(z&&s.lineWidth(k),R=k)}function ve(k,le,he){k?(J(s.POLYGON_OFFSET_FILL),(I!==le||V!==he)&&(s.polygonOffset(le,he),I=le,V=he)):ne(s.POLYGON_OFFSET_FILL)}function Oe(k){k?J(s.SCISSOR_TEST):ne(s.SCISSOR_TEST)}function at(k){k===void 0&&(k=s.TEXTURE0+N-1),L!==k&&(s.activeTexture(k),L=k)}function it(k,le,he){he===void 0&&(L===null?he=s.TEXTURE0+N-1:he=L);let Te=H[he];Te===void 0&&(Te={type:void 0,texture:void 0},H[he]=Te),(Te.type!==k||Te.texture!==le)&&(L!==he&&(s.activeTexture(he),L=he),s.bindTexture(k,le||Y[k]),Te.type=k,Te.texture=le)}function U(){const k=H[L];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function C(){try{s.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function q(){try{s.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{s.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{s.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function j(){try{s.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ae(){try{s.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(){try{s.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Re(){try{s.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ce(){try{s.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{s.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Me(k){ee.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),ee.copy(k))}function Ne(k){fe.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),fe.copy(k))}function Pe(k,le){let he=u.get(le);he===void 0&&(he=new WeakMap,u.set(le,he));let Te=he.get(k);Te===void 0&&(Te=s.getUniformBlockIndex(le,k.name),he.set(k,Te))}function xe(k,le){const Te=u.get(le).get(k);c.get(le)!==Te&&(s.uniformBlockBinding(le,Te,k.__bindingPointIndex),c.set(le,Te))}function ze(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},L=null,H={},d={},h=new WeakMap,l=[],m=null,v=!1,p=null,g=null,A=null,w=null,T=null,_=null,y=null,S=new Ze(0,0,0),E=0,x=!1,M=null,b=null,R=null,I=null,V=null,ee.set(0,0,s.canvas.width,s.canvas.height),fe.set(0,0,s.canvas.width,s.canvas.height),n.reset(),o.reset(),a.reset()}return{buffers:{color:n,depth:o,stencil:a},enable:J,disable:ne,bindFramebuffer:me,drawBuffers:ge,useProgram:De,setBlending:de,setMaterial:ue,setFlipSided:ye,setCullFace:Se,setLineWidth:Ye,setPolygonOffset:ve,setScissorTest:Oe,activeTexture:at,bindTexture:it,unbindTexture:U,compressedTexImage2D:C,compressedTexImage3D:q,texImage2D:Ce,texImage3D:oe,updateUBOMapping:Pe,uniformBlockBinding:xe,texStorage2D:ce,texStorage3D:Re,texSubImage2D:Q,texSubImage3D:ie,compressedTexSubImage2D:j,compressedTexSubImage3D:Ae,scissor:Me,viewport:Ne,reset:ze}}function jp(s,e,t,i,r,n,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ge,f=new WeakMap;let d;const h=new WeakMap;let l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,C){return l?new OffscreenCanvas(U,C):qi("canvas")}function v(U,C,q){let Q=1;const ie=it(U);if((ie.width>q||ie.height>q)&&(Q=q/Math.max(ie.width,ie.height)),Q<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const j=Math.floor(Q*ie.width),Ae=Math.floor(Q*ie.height);d===void 0&&(d=m(j,Ae));const ce=C?m(j,Ae):d;return ce.width=j,ce.height=Ae,ce.getContext("2d").drawImage(U,0,0,j,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+j+"x"+Ae+")."),ce}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),U;return U}function p(U){return U.generateMipmaps}function g(U){s.generateMipmap(U)}function A(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(U,C,q,Q,ie=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let j=C;if(C===s.RED&&(q===s.FLOAT&&(j=s.R32F),q===s.HALF_FLOAT&&(j=s.R16F),q===s.UNSIGNED_BYTE&&(j=s.R8)),C===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(j=s.R8UI),q===s.UNSIGNED_SHORT&&(j=s.R16UI),q===s.UNSIGNED_INT&&(j=s.R32UI),q===s.BYTE&&(j=s.R8I),q===s.SHORT&&(j=s.R16I),q===s.INT&&(j=s.R32I)),C===s.RG&&(q===s.FLOAT&&(j=s.RG32F),q===s.HALF_FLOAT&&(j=s.RG16F),q===s.UNSIGNED_BYTE&&(j=s.RG8)),C===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(j=s.RG8UI),q===s.UNSIGNED_SHORT&&(j=s.RG16UI),q===s.UNSIGNED_INT&&(j=s.RG32UI),q===s.BYTE&&(j=s.RG8I),q===s.SHORT&&(j=s.RG16I),q===s.INT&&(j=s.RG32I)),C===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(j=s.RGB8UI),q===s.UNSIGNED_SHORT&&(j=s.RGB16UI),q===s.UNSIGNED_INT&&(j=s.RGB32UI),q===s.BYTE&&(j=s.RGB8I),q===s.SHORT&&(j=s.RGB16I),q===s.INT&&(j=s.RGB32I)),C===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),q===s.UNSIGNED_INT&&(j=s.RGBA32UI),q===s.BYTE&&(j=s.RGBA8I),q===s.SHORT&&(j=s.RGBA16I),q===s.INT&&(j=s.RGBA32I)),C===s.RGB&&(q===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),C===s.RGBA){const Ae=ie?Ur:Ke.getTransfer(Q);q===s.FLOAT&&(j=s.RGBA32F),q===s.HALF_FLOAT&&(j=s.RGBA16F),q===s.UNSIGNED_BYTE&&(j=Ae===je?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function T(U,C){let q;return U?C===null||C===qn||C===Wi?q=s.DEPTH24_STENCIL8:C===sn?q=s.DEPTH32F_STENCIL8:C===Gi&&(q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===qn||C===Wi?q=s.DEPTH_COMPONENT24:C===sn?q=s.DEPTH_COMPONENT32F:C===Gi&&(q=s.DEPTH_COMPONENT16),q}function _(U,C){return p(U)===!0||U.isFramebufferTexture&&U.minFilter!==zt&&U.minFilter!==Yt?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function y(U){const C=U.target;C.removeEventListener("dispose",y),E(C),C.isVideoTexture&&f.delete(C)}function S(U){const C=U.target;C.removeEventListener("dispose",S),M(C)}function E(U){const C=i.get(U);if(C.__webglInit===void 0)return;const q=U.source,Q=h.get(q);if(Q){const ie=Q[C.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&x(U),Object.keys(Q).length===0&&h.delete(q)}i.remove(U)}function x(U){const C=i.get(U);s.deleteTexture(C.__webglTexture);const q=U.source,Q=h.get(q);delete Q[C.__cacheKey],o.memory.textures--}function M(U){const C=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(C.__webglFramebuffer[Q]))for(let ie=0;ie<C.__webglFramebuffer[Q].length;ie++)s.deleteFramebuffer(C.__webglFramebuffer[Q][ie]);else s.deleteFramebuffer(C.__webglFramebuffer[Q]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[Q])}else{if(Array.isArray(C.__webglFramebuffer))for(let Q=0;Q<C.__webglFramebuffer.length;Q++)s.deleteFramebuffer(C.__webglFramebuffer[Q]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Q=0;Q<C.__webglColorRenderbuffer.length;Q++)C.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[Q]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const q=U.textures;for(let Q=0,ie=q.length;Q<ie;Q++){const j=i.get(q[Q]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(q[Q])}i.remove(U)}let b=0;function R(){b=0}function I(){const U=b;return U>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+r.maxTextures),b+=1,U}function V(U){const C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function N(U,C){const q=i.get(U);if(U.isVideoTexture&&Oe(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&q.__version!==U.version){const Q=U.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(q,U,C);return}}else U.isExternalTexture&&(q.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+C)}function z(U,C){const q=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){Y(q,U,C);return}t.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+C)}function F(U,C){const q=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){Y(q,U,C);return}t.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+C)}function D(U,C){const q=i.get(U);if(U.version>0&&q.__version!==U.version){J(q,U,C);return}t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+C)}const L={[zs]:s.REPEAT,[Gn]:s.CLAMP_TO_EDGE,[Hs]:s.MIRRORED_REPEAT},H={[zt]:s.NEAREST,[wc]:s.NEAREST_MIPMAP_NEAREST,[nr]:s.NEAREST_MIPMAP_LINEAR,[Yt]:s.LINEAR,[Wr]:s.LINEAR_MIPMAP_NEAREST,[Wn]:s.LINEAR_MIPMAP_LINEAR},O={[Dc]:s.NEVER,[Oc]:s.ALWAYS,[Lc]:s.LESS,[dl]:s.LEQUAL,[Ic]:s.EQUAL,[Fc]:s.GEQUAL,[Uc]:s.GREATER,[Nc]:s.NOTEQUAL};function X(U,C){if(C.type===sn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Yt||C.magFilter===Wr||C.magFilter===nr||C.magFilter===Wn||C.minFilter===Yt||C.minFilter===Wr||C.minFilter===nr||C.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,L[C.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,L[C.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,L[C.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,H[C.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,H[C.minFilter]),C.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,O[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===zt||C.minFilter!==nr&&C.minFilter!==Wn||C.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(U,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function ee(U,C){let q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",y));const Q=C.source;let ie=h.get(Q);ie===void 0&&(ie={},h.set(Q,ie));const j=V(C);if(j!==U.__cacheKey){ie[j]===void 0&&(ie[j]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ie[j].usedTimes++;const Ae=ie[U.__cacheKey];Ae!==void 0&&(ie[U.__cacheKey].usedTimes--,Ae.usedTimes===0&&x(C)),U.__cacheKey=j,U.__webglTexture=ie[j].texture}return q}function fe(U,C,q){return Math.floor(Math.floor(U/q)/C)}function se(U,C,q,Q){const j=U.updateRanges;if(j.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,q,Q,C.data);else{j.sort((oe,Me)=>oe.start-Me.start);let Ae=0;for(let oe=1;oe<j.length;oe++){const Me=j[Ae],Ne=j[oe],Pe=Me.start+Me.count,xe=fe(Ne.start,C.width,4),ze=fe(Me.start,C.width,4);Ne.start<=Pe+1&&xe===ze&&fe(Ne.start+Ne.count-1,C.width,4)===xe?Me.count=Math.max(Me.count,Ne.start+Ne.count-Me.start):(++Ae,j[Ae]=Ne)}j.length=Ae+1;const ce=s.getParameter(s.UNPACK_ROW_LENGTH),Re=s.getParameter(s.UNPACK_SKIP_PIXELS),Ce=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let oe=0,Me=j.length;oe<Me;oe++){const Ne=j[oe],Pe=Math.floor(Ne.start/4),xe=Math.ceil(Ne.count/4),ze=Pe%C.width,k=Math.floor(Pe/C.width),le=xe,he=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ze),s.pixelStorei(s.UNPACK_SKIP_ROWS,k),t.texSubImage2D(s.TEXTURE_2D,0,ze,k,le,he,q,Q,C.data)}U.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ce),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Re),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ce)}}function Y(U,C,q){let Q=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Q=s.TEXTURE_3D);const ie=ee(U,C),j=C.source;t.bindTexture(Q,U.__webglTexture,s.TEXTURE0+q);const Ae=i.get(j);if(j.version!==Ae.__version||ie===!0){t.activeTexture(s.TEXTURE0+q);const ce=Ke.getPrimaries(Ke.workingColorSpace),Re=C.colorSpace===xn?null:Ke.getPrimaries(C.colorSpace),Ce=C.colorSpace===xn||ce===Re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let oe=v(C.image,!1,r.maxTextureSize);oe=at(C,oe);const Me=n.convert(C.format,C.colorSpace),Ne=n.convert(C.type);let Pe=w(C.internalFormat,Me,Ne,C.colorSpace,C.isVideoTexture);X(Q,C);let xe;const ze=C.mipmaps,k=C.isVideoTexture!==!0,le=Ae.__version===void 0||ie===!0,he=j.dataReady,Te=_(C,oe);if(C.isDepthTexture)Pe=T(C.format===Yi,C.type),le&&(k?t.texStorage2D(s.TEXTURE_2D,1,Pe,oe.width,oe.height):t.texImage2D(s.TEXTURE_2D,0,Pe,oe.width,oe.height,0,Me,Ne,null));else if(C.isDataTexture)if(ze.length>0){k&&le&&t.texStorage2D(s.TEXTURE_2D,Te,Pe,ze[0].width,ze[0].height);for(let re=0,te=ze.length;re<te;re++)xe=ze[re],k?he&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,xe.width,xe.height,Me,Ne,xe.data):t.texImage2D(s.TEXTURE_2D,re,Pe,xe.width,xe.height,0,Me,Ne,xe.data);C.generateMipmaps=!1}else k?(le&&t.texStorage2D(s.TEXTURE_2D,Te,Pe,oe.width,oe.height),he&&se(C,oe,Me,Ne)):t.texImage2D(s.TEXTURE_2D,0,Pe,oe.width,oe.height,0,Me,Ne,oe.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){k&&le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Te,Pe,ze[0].width,ze[0].height,oe.depth);for(let re=0,te=ze.length;re<te;re++)if(xe=ze[re],C.format!==Bt)if(Me!==null)if(k){if(he)if(C.layerUpdates.size>0){const be=_o(xe.width,xe.height,C.format,C.type);for(const Be of C.layerUpdates){const tt=xe.data.subarray(Be*be/xe.data.BYTES_PER_ELEMENT,(Be+1)*be/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,Be,xe.width,xe.height,1,Me,tt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,xe.width,xe.height,oe.depth,Me,xe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,re,Pe,xe.width,xe.height,oe.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?he&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,xe.width,xe.height,oe.depth,Me,Ne,xe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,re,Pe,xe.width,xe.height,oe.depth,0,Me,Ne,xe.data)}else{k&&le&&t.texStorage2D(s.TEXTURE_2D,Te,Pe,ze[0].width,ze[0].height);for(let re=0,te=ze.length;re<te;re++)xe=ze[re],C.format!==Bt?Me!==null?k?he&&t.compressedTexSubImage2D(s.TEXTURE_2D,re,0,0,xe.width,xe.height,Me,xe.data):t.compressedTexImage2D(s.TEXTURE_2D,re,Pe,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?he&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,xe.width,xe.height,Me,Ne,xe.data):t.texImage2D(s.TEXTURE_2D,re,Pe,xe.width,xe.height,0,Me,Ne,xe.data)}else if(C.isDataArrayTexture)if(k){if(le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Te,Pe,oe.width,oe.height,oe.depth),he)if(C.layerUpdates.size>0){const re=_o(oe.width,oe.height,C.format,C.type);for(const te of C.layerUpdates){const be=oe.data.subarray(te*re/oe.data.BYTES_PER_ELEMENT,(te+1)*re/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,te,oe.width,oe.height,1,Me,Ne,be)}C.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Me,Ne,oe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Pe,oe.width,oe.height,oe.depth,0,Me,Ne,oe.data);else if(C.isData3DTexture)k?(le&&t.texStorage3D(s.TEXTURE_3D,Te,Pe,oe.width,oe.height,oe.depth),he&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Me,Ne,oe.data)):t.texImage3D(s.TEXTURE_3D,0,Pe,oe.width,oe.height,oe.depth,0,Me,Ne,oe.data);else if(C.isFramebufferTexture){if(le)if(k)t.texStorage2D(s.TEXTURE_2D,Te,Pe,oe.width,oe.height);else{let re=oe.width,te=oe.height;for(let be=0;be<Te;be++)t.texImage2D(s.TEXTURE_2D,be,Pe,re,te,0,Me,Ne,null),re>>=1,te>>=1}}else if(ze.length>0){if(k&&le){const re=it(ze[0]);t.texStorage2D(s.TEXTURE_2D,Te,Pe,re.width,re.height)}for(let re=0,te=ze.length;re<te;re++)xe=ze[re],k?he&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,Me,Ne,xe):t.texImage2D(s.TEXTURE_2D,re,Pe,Me,Ne,xe);C.generateMipmaps=!1}else if(k){if(le){const re=it(oe);t.texStorage2D(s.TEXTURE_2D,Te,Pe,re.width,re.height)}he&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me,Ne,oe)}else t.texImage2D(s.TEXTURE_2D,0,Pe,Me,Ne,oe);p(C)&&g(Q),Ae.__version=j.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function J(U,C,q){if(C.image.length!==6)return;const Q=ee(U,C),ie=C.source;t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+q);const j=i.get(ie);if(ie.version!==j.__version||Q===!0){t.activeTexture(s.TEXTURE0+q);const Ae=Ke.getPrimaries(Ke.workingColorSpace),ce=C.colorSpace===xn?null:Ke.getPrimaries(C.colorSpace),Re=C.colorSpace===xn||Ae===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const Ce=C.isCompressedTexture||C.image[0].isCompressedTexture,oe=C.image[0]&&C.image[0].isDataTexture,Me=[];for(let te=0;te<6;te++)!Ce&&!oe?Me[te]=v(C.image[te],!0,r.maxCubemapSize):Me[te]=oe?C.image[te].image:C.image[te],Me[te]=at(C,Me[te]);const Ne=Me[0],Pe=n.convert(C.format,C.colorSpace),xe=n.convert(C.type),ze=w(C.internalFormat,Pe,xe,C.colorSpace),k=C.isVideoTexture!==!0,le=j.__version===void 0||Q===!0,he=ie.dataReady;let Te=_(C,Ne);X(s.TEXTURE_CUBE_MAP,C);let re;if(Ce){k&&le&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Te,ze,Ne.width,Ne.height);for(let te=0;te<6;te++){re=Me[te].mipmaps;for(let be=0;be<re.length;be++){const Be=re[be];C.format!==Bt?Pe!==null?k?he&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,be,0,0,Be.width,Be.height,Pe,Be.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,be,ze,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,be,0,0,Be.width,Be.height,Pe,xe,Be.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,be,ze,Be.width,Be.height,0,Pe,xe,Be.data)}}}else{if(re=C.mipmaps,k&&le){re.length>0&&Te++;const te=it(Me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Te,ze,te.width,te.height)}for(let te=0;te<6;te++)if(oe){k?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Me[te].width,Me[te].height,Pe,xe,Me[te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ze,Me[te].width,Me[te].height,0,Pe,xe,Me[te].data);for(let be=0;be<re.length;be++){const tt=re[be].image[te].image;k?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,be+1,0,0,tt.width,tt.height,Pe,xe,tt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,be+1,ze,tt.width,tt.height,0,Pe,xe,tt.data)}}else{k?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Pe,xe,Me[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ze,Pe,xe,Me[te]);for(let be=0;be<re.length;be++){const Be=re[be];k?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,be+1,0,0,Pe,xe,Be.image[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,be+1,ze,Pe,xe,Be.image[te])}}}p(C)&&g(s.TEXTURE_CUBE_MAP),j.__version=ie.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function ne(U,C,q,Q,ie,j){const Ae=n.convert(q.format,q.colorSpace),ce=n.convert(q.type),Re=w(q.internalFormat,Ae,ce,q.colorSpace),Ce=i.get(C),oe=i.get(q);if(oe.__renderTarget=C,!Ce.__hasExternalTextures){const Me=Math.max(1,C.width>>j),Ne=Math.max(1,C.height>>j);ie===s.TEXTURE_3D||ie===s.TEXTURE_2D_ARRAY?t.texImage3D(ie,j,Re,Me,Ne,C.depth,0,Ae,ce,null):t.texImage2D(ie,j,Re,Me,Ne,0,Ae,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,U),ve(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,ie,oe.__webglTexture,0,Ye(C)):(ie===s.TEXTURE_2D||ie>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,ie,oe.__webglTexture,j),t.bindFramebuffer(s.FRAMEBUFFER,null)}function me(U,C,q){if(s.bindRenderbuffer(s.RENDERBUFFER,U),C.depthBuffer){const Q=C.depthTexture,ie=Q&&Q.isDepthTexture?Q.type:null,j=T(C.stencilBuffer,ie),Ae=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=Ye(C);ve(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,j,C.width,C.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,j,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,j,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ae,s.RENDERBUFFER,U)}else{const Q=C.textures;for(let ie=0;ie<Q.length;ie++){const j=Q[ie],Ae=n.convert(j.format,j.colorSpace),ce=n.convert(j.type),Re=w(j.internalFormat,Ae,ce,j.colorSpace),Ce=Ye(C);q&&ve(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce,Re,C.width,C.height):ve(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ce,Re,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,Re,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ge(U,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(C.depthTexture);Q.__renderTarget=C,(!Q.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),N(C.depthTexture,0);const ie=Q.__webglTexture,j=Ye(C);if(C.depthTexture.format===Xi)ve(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ie,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ie,0);else if(C.depthTexture.format===Yi)ve(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ie,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function De(U){const C=i.get(U),q=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){const Q=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Q){const ie=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Q.removeEventListener("dispose",ie)};Q.addEventListener("dispose",ie),C.__depthDisposeCallback=ie}C.__boundDepthTexture=Q}if(U.depthTexture&&!C.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const Q=U.texture.mipmaps;Q&&Q.length>0?ge(C.__webglFramebuffer[0],U):ge(C.__webglFramebuffer,U)}else if(q){C.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[Q]),C.__webglDepthbuffer[Q]===void 0)C.__webglDepthbuffer[Q]=s.createRenderbuffer(),me(C.__webglDepthbuffer[Q],U,!1);else{const ie=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=C.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,j)}}else{const Q=U.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),me(C.__webglDepthbuffer,U,!1);else{const ie=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,j)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function We(U,C,q){const Q=i.get(U);C!==void 0&&ne(Q.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&De(U)}function B(U){const C=U.texture,q=i.get(U),Q=i.get(C);U.addEventListener("dispose",S);const ie=U.textures,j=U.isWebGLCubeRenderTarget===!0,Ae=ie.length>1;if(Ae||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=C.version,o.memory.textures++),j){q.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer[ce]=[];for(let Re=0;Re<C.mipmaps.length;Re++)q.__webglFramebuffer[ce][Re]=s.createFramebuffer()}else q.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer=[];for(let ce=0;ce<C.mipmaps.length;ce++)q.__webglFramebuffer[ce]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(Ae)for(let ce=0,Re=ie.length;ce<Re;ce++){const Ce=i.get(ie[ce]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=s.createTexture(),o.memory.textures++)}if(U.samples>0&&ve(U)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ce=0;ce<ie.length;ce++){const Re=ie[ce];q.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[ce]);const Ce=n.convert(Re.format,Re.colorSpace),oe=n.convert(Re.type),Me=w(Re.internalFormat,Ce,oe,Re.colorSpace,U.isXRRenderTarget===!0),Ne=Ye(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne,Me,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,q.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),me(q.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),X(s.TEXTURE_CUBE_MAP,C);for(let ce=0;ce<6;ce++)if(C.mipmaps&&C.mipmaps.length>0)for(let Re=0;Re<C.mipmaps.length;Re++)ne(q.__webglFramebuffer[ce][Re],U,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re);else ne(q.__webglFramebuffer[ce],U,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);p(C)&&g(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let ce=0,Re=ie.length;ce<Re;ce++){const Ce=ie[ce],oe=i.get(Ce);let Me=s.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Me=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Me,oe.__webglTexture),X(Me,Ce),ne(q.__webglFramebuffer,U,Ce,s.COLOR_ATTACHMENT0+ce,Me,0),p(Ce)&&g(Me)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ce=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,Q.__webglTexture),X(ce,C),C.mipmaps&&C.mipmaps.length>0)for(let Re=0;Re<C.mipmaps.length;Re++)ne(q.__webglFramebuffer[Re],U,C,s.COLOR_ATTACHMENT0,ce,Re);else ne(q.__webglFramebuffer,U,C,s.COLOR_ATTACHMENT0,ce,0);p(C)&&g(ce),t.unbindTexture()}U.depthBuffer&&De(U)}function de(U){const C=U.textures;for(let q=0,Q=C.length;q<Q;q++){const ie=C[q];if(p(ie)){const j=A(U),Ae=i.get(ie).__webglTexture;t.bindTexture(j,Ae),g(j),t.unbindTexture()}}}const ue=[],ye=[];function Se(U){if(U.samples>0){if(ve(U)===!1){const C=U.textures,q=U.width,Q=U.height;let ie=s.COLOR_BUFFER_BIT;const j=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=i.get(U),ce=C.length>1;if(ce)for(let Ce=0;Ce<C.length;Ce++)t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);const Re=U.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ce=0;Ce<C.length;Ce++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ie|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ie|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ce]);const oe=i.get(C[Ce]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,oe,0)}s.blitFramebuffer(0,0,q,Q,0,0,q,Q,ie,s.NEAREST),c===!0&&(ue.length=0,ye.length=0,ue.push(s.COLOR_ATTACHMENT0+Ce),U.depthBuffer&&U.resolveDepthBuffer===!1&&(ue.push(j),ye.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ye)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let Ce=0;Ce<C.length;Ce++){t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ce]);const oe=i.get(C[Ce]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,oe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const C=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function Ye(U){return Math.min(r.maxSamples,U.samples)}function ve(U){const C=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Oe(U){const C=o.render.frame;f.get(U)!==C&&(f.set(U,C),U.update())}function at(U,C){const q=U.colorSpace,Q=U.format,ie=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||q!==Ti&&q!==xn&&(Ke.getTransfer(q)===je?(Q!==Bt||ie!==on)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),C}function it(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(u.width=U.naturalWidth||U.width,u.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(u.width=U.displayWidth,u.height=U.displayHeight):(u.width=U.width,u.height=U.height),u}this.allocateTextureUnit=I,this.resetTextureUnits=R,this.setTexture2D=N,this.setTexture2DArray=z,this.setTexture3D=F,this.setTextureCube=D,this.rebindTextures=We,this.setupRenderTarget=B,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=ve}function Qp(s,e){function t(i,r=xn){let n;const o=Ke.getTransfer(r);if(i===on)return s.UNSIGNED_BYTE;if(i===Aa)return s.UNSIGNED_SHORT_4_4_4_4;if(i===wa)return s.UNSIGNED_SHORT_5_5_5_1;if(i===ol)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===ll)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===sl)return s.BYTE;if(i===al)return s.SHORT;if(i===Gi)return s.UNSIGNED_SHORT;if(i===Ta)return s.INT;if(i===qn)return s.UNSIGNED_INT;if(i===sn)return s.FLOAT;if(i===$i)return s.HALF_FLOAT;if(i===cl)return s.ALPHA;if(i===fl)return s.RGB;if(i===Bt)return s.RGBA;if(i===Xi)return s.DEPTH_COMPONENT;if(i===Yi)return s.DEPTH_STENCIL;if(i===ul)return s.RED;if(i===ba)return s.RED_INTEGER;if(i===hl)return s.RG;if(i===Ra)return s.RG_INTEGER;if(i===Ca)return s.RGBA_INTEGER;if(i===wr||i===br||i===Rr||i===Cr)if(o===je)if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===wr)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===br)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Rr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Cr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=e.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===wr)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===br)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Rr)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Cr)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vs||i===ks||i===Gs||i===Ws)if(n=e.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===Vs)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ks)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gs)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ws)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xs||i===Ys||i===qs)if(n=e.get("WEBGL_compressed_texture_etc"),n!==null){if(i===Xs||i===Ys)return o===je?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===qs)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ks||i===$s||i===Zs||i===Js||i===js||i===Qs||i===ea||i===ta||i===na||i===ia||i===ra||i===sa||i===aa||i===oa)if(n=e.get("WEBGL_compressed_texture_astc"),n!==null){if(i===Ks)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$s)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zs)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Js)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===js)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qs)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ea)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ta)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===na)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ia)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ra)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sa)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===aa)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oa)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===la||i===ca||i===fa)if(n=e.get("EXT_texture_compression_bptc"),n!==null){if(i===la)return o===je?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ca)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fa)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ua||i===ha||i===da||i===pa)if(n=e.get("EXT_texture_compression_rgtc"),n!==null){if(i===ua)return n.COMPRESSED_RED_RGTC1_EXT;if(i===ha)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===da)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pa)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Wi?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}const em=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tm=`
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

}`;class nm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Rl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new An({vertexShader:em,fragmentShader:tm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new Ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class im extends bi{constructor(e,t){super();const i=this;let r=null,n=1,o=null,a="local-floor",c=1,u=null,f=null,d=null,h=null,l=null,m=null;const v=typeof XRWebGLBinding<"u",p=new nm,g={},A=t.getContextAttributes();let w=null,T=null;const _=[],y=[],S=new Ge;let E=null;const x=new Ft;x.viewport=new lt;const M=new Ft;M.viewport=new lt;const b=[x,M],R=new Tf;let I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=_[Y];return J===void 0&&(J=new ds,_[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=_[Y];return J===void 0&&(J=new ds,_[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=_[Y];return J===void 0&&(J=new ds,_[Y]=J),J.getHandSpace()};function N(Y){const J=y.indexOf(Y.inputSource);if(J===-1)return;const ne=_[J];ne!==void 0&&(ne.update(Y.inputSource,Y.frame,u||o),ne.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",F);for(let Y=0;Y<_.length;Y++){const J=y[Y];J!==null&&(y[Y]=null,_[Y].disconnect(J))}I=null,V=null,p.reset();for(const Y in g)delete g[Y];e.setRenderTarget(w),l=null,h=null,d=null,r=null,T=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){n=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(Y){u=Y},this.getBaseLayer=function(){return h!==null?h:l},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",z),r.addEventListener("inputsourceschange",F),A.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(S),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,me=null,ge=null;A.depth&&(ge=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=A.stencil?Yi:Xi,me=A.stencil?Wi:qn);const De={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:n};d=this.getBinding(),h=d.createProjectionLayer(De),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),T=new Kn(h.textureWidth,h.textureHeight,{format:Bt,type:on,depthTexture:new bl(h.textureWidth,h.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const ne={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:n};l=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:l}),e.setPixelRatio(1),e.setSize(l.framebufferWidth,l.framebufferHeight,!1),T=new Kn(l.framebufferWidth,l.framebufferHeight,{format:Bt,type:on,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await r.requestReferenceSpace(a),se.setContext(r),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function F(Y){for(let J=0;J<Y.removed.length;J++){const ne=Y.removed[J],me=y.indexOf(ne);me>=0&&(y[me]=null,_[me].disconnect(ne))}for(let J=0;J<Y.added.length;J++){const ne=Y.added[J];let me=y.indexOf(ne);if(me===-1){for(let De=0;De<_.length;De++)if(De>=y.length){y.push(ne),me=De;break}else if(y[De]===null){y[De]=ne,me=De;break}if(me===-1)break}const ge=_[me];ge&&ge.connect(ne)}}const D=new K,L=new K;function H(Y,J,ne){D.setFromMatrixPosition(J.matrixWorld),L.setFromMatrixPosition(ne.matrixWorld);const me=D.distanceTo(L),ge=J.projectionMatrix.elements,De=ne.projectionMatrix.elements,We=ge[14]/(ge[10]-1),B=ge[14]/(ge[10]+1),de=(ge[9]+1)/ge[5],ue=(ge[9]-1)/ge[5],ye=(ge[8]-1)/ge[0],Se=(De[8]+1)/De[0],Ye=We*ye,ve=We*Se,Oe=me/(-ye+Se),at=Oe*-ye;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(at),Y.translateZ(Oe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ge[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const it=We+Oe,U=B+Oe,C=Ye-at,q=ve+(me-at),Q=de*B/U*it,ie=ue*B/U*it;Y.projectionMatrix.makePerspective(C,q,Q,ie,it,U),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function O(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let J=Y.near,ne=Y.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(ne=p.depthFar)),R.near=M.near=x.near=J,R.far=M.far=x.far=ne,(I!==R.near||V!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),I=R.near,V=R.far),R.layers.mask=Y.layers.mask|6,x.layers.mask=R.layers.mask&3,M.layers.mask=R.layers.mask&5;const me=Y.parent,ge=R.cameras;O(R,me);for(let De=0;De<ge.length;De++)O(ge[De],me);ge.length===2?H(R,x,M):R.projectionMatrix.copy(x.projectionMatrix),X(Y,R,me)};function X(Y,J,ne){ne===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(ne.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ga*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(h===null&&l===null))return c},this.setFoveation=function(Y){c=Y,h!==null&&(h.fixedFoveation=Y),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(Y){return g[Y]};let ee=null;function fe(Y,J){if(f=J.getViewerPose(u||o),m=J,f!==null){const ne=f.views;l!==null&&(e.setRenderTargetFramebuffer(T,l.framebuffer),e.setRenderTarget(T));let me=!1;ne.length!==R.cameras.length&&(R.cameras.length=0,me=!0);for(let B=0;B<ne.length;B++){const de=ne[B];let ue=null;if(l!==null)ue=l.getViewport(de);else{const Se=d.getViewSubImage(h,de);ue=Se.viewport,B===0&&(e.setRenderTargetTextures(T,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(T))}let ye=b[B];ye===void 0&&(ye=new Ft,ye.layers.enable(B),ye.viewport=new lt,b[B]=ye),ye.matrix.fromArray(de.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(de.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(ue.x,ue.y,ue.width,ue.height),B===0&&(R.matrix.copy(ye.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),me===!0&&R.cameras.push(ye)}const ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=i.getBinding();const B=d.getDepthInformation(ne[0]);B&&B.isValid&&B.texture&&p.init(B,r.renderState)}if(ge&&ge.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let B=0;B<ne.length;B++){const de=ne[B].camera;if(de){let ue=g[de];ue||(ue=new Rl,g[de]=ue);const ye=d.getCameraImage(de);ue.sourceTexture=ye}}}}for(let ne=0;ne<_.length;ne++){const me=y[ne],ge=_[ne];me!==null&&ge!==void 0&&ge.update(me,J,u||o)}ee&&ee(Y,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),m=null}const se=new Pl;se.setAnimationLoop(fe),this.setAnimationLoop=function(Y){ee=Y},this.dispose=function(){}}}const In=new ln,rm=new ft;function sm(s,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Ml(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function r(p,g,A,w,T){g.isMeshBasicMaterial||g.isMeshLambertMaterial?n(p,g):g.isMeshToonMaterial?(n(p,g),d(p,g)):g.isMeshPhongMaterial?(n(p,g),f(p,g)):g.isMeshStandardMaterial?(n(p,g),h(p,g),g.isMeshPhysicalMaterial&&l(p,g,T)):g.isMeshMatcapMaterial?(n(p,g),m(p,g)):g.isMeshDepthMaterial?n(p,g):g.isMeshDistanceMaterial?(n(p,g),v(p,g)):g.isMeshNormalMaterial?n(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,A,w):g.isSpriteMaterial?u(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function n(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===yt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===yt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const A=e.get(g),w=A.envMap,T=A.envMapRotation;w&&(p.envMap.value=w,In.copy(T),In.x*=-1,In.y*=-1,In.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(In.y*=-1,In.z*=-1),p.envMapRotation.value.setFromMatrix4(rm.makeRotationFromEuler(In)),p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,A,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*A,p.scale.value=w*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function f(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function l(p,g,A){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===yt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=A.texture,p.transmissionSamplerSize.value.set(A.width,A.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){const A=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(A.matrixWorld),p.nearDistance.value=A.shadow.camera.near,p.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function am(s,e,t,i){let r={},n={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,w){const T=w.program;i.uniformBlockBinding(A,T)}function u(A,w){let T=r[A.id];T===void 0&&(m(A),T=f(A),r[A.id]=T,A.addEventListener("dispose",p));const _=w.program;i.updateUBOMapping(A,_);const y=e.render.frame;n[A.id]!==y&&(h(A),n[A.id]=y)}function f(A){const w=d();A.__bindingPointIndex=w;const T=s.createBuffer(),_=A.__size,y=A.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,_,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,T),T}function d(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(A){const w=r[A.id],T=A.uniforms,_=A.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let y=0,S=T.length;y<S;y++){const E=Array.isArray(T[y])?T[y]:[T[y]];for(let x=0,M=E.length;x<M;x++){const b=E[x];if(l(b,y,x,_)===!0){const R=b.__offset,I=Array.isArray(b.value)?b.value:[b.value];let V=0;for(let N=0;N<I.length;N++){const z=I[N],F=v(z);typeof z=="number"||typeof z=="boolean"?(b.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,R+V,b.__data)):z.isMatrix3?(b.__data[0]=z.elements[0],b.__data[1]=z.elements[1],b.__data[2]=z.elements[2],b.__data[3]=0,b.__data[4]=z.elements[3],b.__data[5]=z.elements[4],b.__data[6]=z.elements[5],b.__data[7]=0,b.__data[8]=z.elements[6],b.__data[9]=z.elements[7],b.__data[10]=z.elements[8],b.__data[11]=0):(z.toArray(b.__data,V),V+=F.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,R,b.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function l(A,w,T,_){const y=A.value,S=w+"_"+T;if(_[S]===void 0)return typeof y=="number"||typeof y=="boolean"?_[S]=y:_[S]=y.clone(),!0;{const E=_[S];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return _[S]=y,!0}else if(E.equals(y)===!1)return E.copy(y),!0}return!1}function m(A){const w=A.uniforms;let T=0;const _=16;for(let S=0,E=w.length;S<E;S++){const x=Array.isArray(w[S])?w[S]:[w[S]];for(let M=0,b=x.length;M<b;M++){const R=x[M],I=Array.isArray(R.value)?R.value:[R.value];for(let V=0,N=I.length;V<N;V++){const z=I[V],F=v(z),D=T%_,L=D%F.boundary,H=D+L;T+=L,H!==0&&_-H<F.storage&&(T+=_-H),R.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=T,T+=F.storage}}}const y=T%_;return y>0&&(T+=_-y),A.__size=T,A.__cache={},this}function v(A){const w={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(w.boundary=4,w.storage=4):A.isVector2?(w.boundary=8,w.storage=8):A.isVector3||A.isColor?(w.boundary=16,w.storage=12):A.isVector4?(w.boundary=16,w.storage=16):A.isMatrix3?(w.boundary=48,w.storage=48):A.isMatrix4?(w.boundary=64,w.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),w}function p(A){const w=A.target;w.removeEventListener("dispose",p);const T=o.indexOf(w.__bindingPointIndex);o.splice(T,1),s.deleteBuffer(r[w.id]),delete r[w.id],delete n[w.id]}function g(){for(const A in r)s.deleteBuffer(r[A]);o=[],r={},n={}}return{bind:c,update:u,dispose:g}}class om{constructor(e={}){const{canvas:t=zc(),context:i=null,depth:r=!0,stencil:n=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let l;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=i.getContextAttributes().alpha}else l=o;const m=new Uint32Array(4),v=new Int32Array(4);let p=null,g=null;const A=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let _=!1;this._outputColorSpace=St;let y=0,S=0,E=null,x=-1,M=null;const b=new lt,R=new lt;let I=null;const V=new Ze(0);let N=0,z=t.width,F=t.height,D=1,L=null,H=null;const O=new lt(0,0,z,F),X=new lt(0,0,z,F);let ee=!1;const fe=new Al;let se=!1,Y=!1;const J=new ft,ne=new K,me=new lt,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let De=!1;function We(){return E===null?D:1}let B=i;function de(P,G){return t.getContext(P,G)}try{const P={alpha:!0,depth:r,stencil:n,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ea}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",re,!1),B===null){const G="webgl2";if(B=de(G,P),B===null)throw de(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ue,ye,Se,Ye,ve,Oe,at,it,U,C,q,Q,ie,j,Ae,ce,Re,Ce,oe,Me,Ne,Pe,xe,ze;function k(){ue=new vd(B),ue.init(),Pe=new Qp(B,ue),ye=new fd(B,ue,e,Pe),Se=new Jp(B,ue),ye.reversedDepthBuffer&&h&&Se.buffers.depth.setReversed(!0),Ye=new Md(B),ve=new Bp,Oe=new jp(B,ue,Se,ve,ye,Pe,Ye),at=new hd(T),it=new gd(T),U=new wf(B),xe=new ld(B,U),C=new xd(B,U,Ye,xe),q=new yd(B,C,U,Ye),oe=new Sd(B,ye,Oe),ce=new ud(ve),Q=new Op(T,at,it,ue,ye,xe,ce),ie=new sm(T,ve),j=new Hp,Ae=new Yp(ue),Ce=new od(T,at,it,Se,q,l,c),Re=new $p(T,q,ye),ze=new am(B,Ye,ye,Se),Me=new cd(B,ue,Ye),Ne=new _d(B,ue,Ye),Ye.programs=Q.programs,T.capabilities=ye,T.extensions=ue,T.properties=ve,T.renderLists=j,T.shadowMap=Re,T.state=Se,T.info=Ye}k();const le=new im(T,B);this.xr=le,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const P=ue.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=ue.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(P){P!==void 0&&(D=P,this.setSize(z,F,!1))},this.getSize=function(P){return P.set(z,F)},this.setSize=function(P,G,$=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=P,F=G,t.width=Math.floor(P*D),t.height=Math.floor(G*D),$===!0&&(t.style.width=P+"px",t.style.height=G+"px"),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(z*D,F*D).floor()},this.setDrawingBufferSize=function(P,G,$){z=P,F=G,D=$,t.width=Math.floor(P*$),t.height=Math.floor(G*$),this.setViewport(0,0,P,G)},this.getCurrentViewport=function(P){return P.copy(b)},this.getViewport=function(P){return P.copy(O)},this.setViewport=function(P,G,$,Z){P.isVector4?O.set(P.x,P.y,P.z,P.w):O.set(P,G,$,Z),Se.viewport(b.copy(O).multiplyScalar(D).round())},this.getScissor=function(P){return P.copy(X)},this.setScissor=function(P,G,$,Z){P.isVector4?X.set(P.x,P.y,P.z,P.w):X.set(P,G,$,Z),Se.scissor(R.copy(X).multiplyScalar(D).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(P){Se.setScissorTest(ee=P)},this.setOpaqueSort=function(P){L=P},this.setTransparentSort=function(P){H=P},this.getClearColor=function(P){return P.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(P=!0,G=!0,$=!0){let Z=0;if(P){let W=!1;if(E!==null){const ae=E.texture.format;W=ae===Ca||ae===Ra||ae===ba}if(W){const ae=E.texture.type,_e=ae===on||ae===qn||ae===Gi||ae===Wi||ae===Aa||ae===wa,we=Ce.getClearColor(),Ee=Ce.getClearAlpha(),Ue=we.r,Fe=we.g,Le=we.b;_e?(m[0]=Ue,m[1]=Fe,m[2]=Le,m[3]=Ee,B.clearBufferuiv(B.COLOR,0,m)):(v[0]=Ue,v[1]=Fe,v[2]=Le,v[3]=Ee,B.clearBufferiv(B.COLOR,0,v))}else Z|=B.COLOR_BUFFER_BIT}G&&(Z|=B.DEPTH_BUFFER_BIT),$&&(Z|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Ce.dispose(),j.dispose(),Ae.dispose(),ve.dispose(),at.dispose(),it.dispose(),q.dispose(),xe.dispose(),ze.dispose(),Q.dispose(),le.dispose(),le.removeEventListener("sessionstart",Vt),le.removeEventListener("sessionend",Va),wn.stop()};function he(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;const P=Ye.autoReset,G=Re.enabled,$=Re.autoUpdate,Z=Re.needsUpdate,W=Re.type;k(),Ye.autoReset=P,Re.enabled=G,Re.autoUpdate=$,Re.needsUpdate=Z,Re.type=W}function re(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function te(P){const G=P.target;G.removeEventListener("dispose",te),be(G)}function be(P){Be(P),ve.remove(P)}function Be(P){const G=ve.get(P).programs;G!==void 0&&(G.forEach(function($){Q.releaseProgram($)}),P.isShaderMaterial&&Q.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,$,Z,W,ae){G===null&&(G=ge);const _e=W.isMesh&&W.matrixWorld.determinant()<0,we=Wl(P,G,$,Z,W);Se.setMaterial(Z,_e);let Ee=$.index,Ue=1;if(Z.wireframe===!0){if(Ee=C.getWireframeAttribute($),Ee===void 0)return;Ue=2}const Fe=$.drawRange,Le=$.attributes.position;let ke=Fe.start*Ue,Je=(Fe.start+Fe.count)*Ue;ae!==null&&(ke=Math.max(ke,ae.start*Ue),Je=Math.min(Je,(ae.start+ae.count)*Ue)),Ee!==null?(ke=Math.max(ke,0),Je=Math.min(Je,Ee.count)):Le!=null&&(ke=Math.max(ke,0),Je=Math.min(Je,Le.count));const ot=Je-ke;if(ot<0||ot===1/0)return;xe.setup(W,Z,we,$,Ee);let nt,et=Me;if(Ee!==null&&(nt=U.get(Ee),et=Ne,et.setIndex(nt)),W.isMesh)Z.wireframe===!0?(Se.setLineWidth(Z.wireframeLinewidth*We()),et.setMode(B.LINES)):et.setMode(B.TRIANGLES);else if(W.isLine){let Ie=Z.linewidth;Ie===void 0&&(Ie=1),Se.setLineWidth(Ie*We()),W.isLineSegments?et.setMode(B.LINES):W.isLineLoop?et.setMode(B.LINE_LOOP):et.setMode(B.LINE_STRIP)}else W.isPoints?et.setMode(B.POINTS):W.isSprite&&et.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Ki("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),et.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))et.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Ie=W._multiDrawStarts,rt=W._multiDrawCounts,qe=W._multiDrawCount,Tt=Ee?U.get(Ee).bytesPerElement:1,$n=ve.get(Z).currentProgram.getUniforms();for(let At=0;At<qe;At++)$n.setValue(B,"_gl_DrawID",At),et.render(Ie[At]/Tt,rt[At])}else if(W.isInstancedMesh)et.renderInstances(ke,ot,W.count);else if($.isInstancedBufferGeometry){const Ie=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,rt=Math.min($.instanceCount,Ie);et.renderInstances(ke,ot,rt)}else et.render(ke,ot)};function tt(P,G,$){P.transparent===!0&&P.side===Ot&&P.forceSinglePass===!1?(P.side=yt,P.needsUpdate=!0,tr(P,G,$),P.side=Tn,P.needsUpdate=!0,tr(P,G,$),P.side=Ot):tr(P,G,$)}this.compile=function(P,G,$=null){$===null&&($=P),g=Ae.get($),g.init(G),w.push(g),$.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),P!==$&&P.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),g.setupLights();const Z=new Set;return P.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ae=W.material;if(ae)if(Array.isArray(ae))for(let _e=0;_e<ae.length;_e++){const we=ae[_e];tt(we,$,W),Z.add(we)}else tt(ae,$,W),Z.add(ae)}),g=w.pop(),Z},this.compileAsync=function(P,G,$=null){const Z=this.compile(P,G,$);return new Promise(W=>{function ae(){if(Z.forEach(function(_e){ve.get(_e).currentProgram.isReady()&&Z.delete(_e)}),Z.size===0){W(P);return}setTimeout(ae,10)}ue.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let $e=null;function $t(P){$e&&$e(P)}function Vt(){wn.stop()}function Va(){wn.start()}const wn=new Pl;wn.setAnimationLoop($t),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(P){$e=P,le.setAnimationLoop(P),P===null?wn.stop():wn.start()},le.addEventListener("sessionstart",Vt),le.addEventListener("sessionend",Va),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(G),G=le.getCamera()),P.isScene===!0&&P.onBeforeRender(T,P,G,E),g=Ae.get(P,w.length),g.init(G),w.push(g),J.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),fe.setFromProjectionMatrix(J,qt,G.reversedDepth),Y=this.localClippingEnabled,se=ce.init(this.clippingPlanes,Y),p=j.get(P,A.length),p.init(),A.push(p),le.enabled===!0&&le.isPresenting===!0){const ae=T.xr.getDepthSensingMesh();ae!==null&&kr(ae,G,-1/0,T.sortObjects)}kr(P,G,0,T.sortObjects),p.finish(),T.sortObjects===!0&&p.sort(L,H),De=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,De&&Ce.addToRenderList(p,P),this.info.render.frame++,se===!0&&ce.beginShadows();const $=g.state.shadowsArray;Re.render($,P,G),se===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=p.opaque,W=p.transmissive;if(g.setupLights(),G.isArrayCamera){const ae=G.cameras;if(W.length>0)for(let _e=0,we=ae.length;_e<we;_e++){const Ee=ae[_e];Ga(Z,W,P,Ee)}De&&Ce.render(P);for(let _e=0,we=ae.length;_e<we;_e++){const Ee=ae[_e];ka(p,P,Ee,Ee.viewport)}}else W.length>0&&Ga(Z,W,P,G),De&&Ce.render(P),ka(p,P,G);E!==null&&S===0&&(Oe.updateMultisampleRenderTarget(E),Oe.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(T,P,G),xe.resetDefaultState(),x=-1,M=null,w.pop(),w.length>0?(g=w[w.length-1],se===!0&&ce.setGlobalState(T.clippingPlanes,g.state.camera)):g=null,A.pop(),A.length>0?p=A[A.length-1]:p=null};function kr(P,G,$,Z){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)$=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)g.pushLight(P),P.castShadow&&g.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||fe.intersectsSprite(P)){Z&&me.setFromMatrixPosition(P.matrixWorld).applyMatrix4(J);const _e=q.update(P),we=P.material;we.visible&&p.push(P,_e,we,$,me.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||fe.intersectsObject(P))){const _e=q.update(P),we=P.material;if(Z&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),me.copy(P.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),me.copy(_e.boundingSphere.center)),me.applyMatrix4(P.matrixWorld).applyMatrix4(J)),Array.isArray(we)){const Ee=_e.groups;for(let Ue=0,Fe=Ee.length;Ue<Fe;Ue++){const Le=Ee[Ue],ke=we[Le.materialIndex];ke&&ke.visible&&p.push(P,_e,ke,$,me.z,Le)}}else we.visible&&p.push(P,_e,we,$,me.z,null)}}const ae=P.children;for(let _e=0,we=ae.length;_e<we;_e++)kr(ae[_e],G,$,Z)}function ka(P,G,$,Z){const W=P.opaque,ae=P.transmissive,_e=P.transparent;g.setupLightsView($),se===!0&&ce.setGlobalState(T.clippingPlanes,$),Z&&Se.viewport(b.copy(Z)),W.length>0&&er(W,G,$),ae.length>0&&er(ae,G,$),_e.length>0&&er(_e,G,$),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Ga(P,G,$,Z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Z.id]===void 0&&(g.state.transmissionRenderTarget[Z.id]=new Kn(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?$i:on,minFilter:Wn,samples:4,stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));const ae=g.state.transmissionRenderTarget[Z.id],_e=Z.viewport||b;ae.setSize(_e.z*T.transmissionResolutionScale,_e.w*T.transmissionResolutionScale);const we=T.getRenderTarget(),Ee=T.getActiveCubeFace(),Ue=T.getActiveMipmapLevel();T.setRenderTarget(ae),T.getClearColor(V),N=T.getClearAlpha(),N<1&&T.setClearColor(16777215,.5),T.clear(),De&&Ce.render($);const Fe=T.toneMapping;T.toneMapping=yn;const Le=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),g.setupLightsView(Z),se===!0&&ce.setGlobalState(T.clippingPlanes,Z),er(P,$,Z),Oe.updateMultisampleRenderTarget(ae),Oe.updateRenderTargetMipmap(ae),ue.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Je=0,ot=G.length;Je<ot;Je++){const nt=G[Je],et=nt.object,Ie=nt.geometry,rt=nt.material,qe=nt.group;if(rt.side===Ot&&et.layers.test(Z.layers)){const Tt=rt.side;rt.side=yt,rt.needsUpdate=!0,Wa(et,$,Z,Ie,rt,qe),rt.side=Tt,rt.needsUpdate=!0,ke=!0}}ke===!0&&(Oe.updateMultisampleRenderTarget(ae),Oe.updateRenderTargetMipmap(ae))}T.setRenderTarget(we,Ee,Ue),T.setClearColor(V,N),Le!==void 0&&(Z.viewport=Le),T.toneMapping=Fe}function er(P,G,$){const Z=G.isScene===!0?G.overrideMaterial:null;for(let W=0,ae=P.length;W<ae;W++){const _e=P[W],we=_e.object,Ee=_e.geometry,Ue=_e.group;let Fe=_e.material;Fe.allowOverride===!0&&Z!==null&&(Fe=Z),we.layers.test($.layers)&&Wa(we,G,$,Ee,Fe,Ue)}}function Wa(P,G,$,Z,W,ae){P.onBeforeRender(T,G,$,Z,W,ae),P.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),W.onBeforeRender(T,G,$,Z,P,ae),W.transparent===!0&&W.side===Ot&&W.forceSinglePass===!1?(W.side=yt,W.needsUpdate=!0,T.renderBufferDirect($,G,Z,W,P,ae),W.side=Tn,W.needsUpdate=!0,T.renderBufferDirect($,G,Z,W,P,ae),W.side=Ot):T.renderBufferDirect($,G,Z,W,P,ae),P.onAfterRender(T,G,$,Z,W,ae)}function tr(P,G,$){G.isScene!==!0&&(G=ge);const Z=ve.get(P),W=g.state.lights,ae=g.state.shadowsArray,_e=W.state.version,we=Q.getParameters(P,W.state,ae,G,$),Ee=Q.getProgramCacheKey(we);let Ue=Z.programs;Z.environment=P.isMeshStandardMaterial?G.environment:null,Z.fog=G.fog,Z.envMap=(P.isMeshStandardMaterial?it:at).get(P.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&P.envMap===null?G.environmentRotation:P.envMapRotation,Ue===void 0&&(P.addEventListener("dispose",te),Ue=new Map,Z.programs=Ue);let Fe=Ue.get(Ee);if(Fe!==void 0){if(Z.currentProgram===Fe&&Z.lightsStateVersion===_e)return Ya(P,we),Fe}else we.uniforms=Q.getUniforms(P),P.onBeforeCompile(we,T),Fe=Q.acquireProgram(we,Ee),Ue.set(Ee,Fe),Z.uniforms=we.uniforms;const Le=Z.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Le.clippingPlanes=ce.uniform),Ya(P,we),Z.needsLights=Yl(P),Z.lightsStateVersion=_e,Z.needsLights&&(Le.ambientLightColor.value=W.state.ambient,Le.lightProbe.value=W.state.probe,Le.directionalLights.value=W.state.directional,Le.directionalLightShadows.value=W.state.directionalShadow,Le.spotLights.value=W.state.spot,Le.spotLightShadows.value=W.state.spotShadow,Le.rectAreaLights.value=W.state.rectArea,Le.ltc_1.value=W.state.rectAreaLTC1,Le.ltc_2.value=W.state.rectAreaLTC2,Le.pointLights.value=W.state.point,Le.pointLightShadows.value=W.state.pointShadow,Le.hemisphereLights.value=W.state.hemi,Le.directionalShadowMap.value=W.state.directionalShadowMap,Le.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Le.spotShadowMap.value=W.state.spotShadowMap,Le.spotLightMatrix.value=W.state.spotLightMatrix,Le.spotLightMap.value=W.state.spotLightMap,Le.pointShadowMap.value=W.state.pointShadowMap,Le.pointShadowMatrix.value=W.state.pointShadowMatrix),Z.currentProgram=Fe,Z.uniformsList=null,Fe}function Xa(P){if(P.uniformsList===null){const G=P.currentProgram.getUniforms();P.uniformsList=Pr.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function Ya(P,G){const $=ve.get(P);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function Wl(P,G,$,Z,W){G.isScene!==!0&&(G=ge),Oe.resetTextureUnits();const ae=G.fog,_e=Z.isMeshStandardMaterial?G.environment:null,we=E===null?T.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ti,Ee=(Z.isMeshStandardMaterial?it:at).get(Z.envMap||_e),Ue=Z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Fe=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Le=!!$.morphAttributes.position,ke=!!$.morphAttributes.normal,Je=!!$.morphAttributes.color;let ot=yn;Z.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ot=T.toneMapping);const nt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,et=nt!==void 0?nt.length:0,Ie=ve.get(Z),rt=g.state.lights;if(se===!0&&(Y===!0||P!==M)){const vt=P===M&&Z.id===x;ce.setState(Z,P,vt)}let qe=!1;Z.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==rt.state.version||Ie.outputColorSpace!==we||W.isBatchedMesh&&Ie.batching===!1||!W.isBatchedMesh&&Ie.batching===!0||W.isBatchedMesh&&Ie.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ie.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ie.instancing===!1||!W.isInstancedMesh&&Ie.instancing===!0||W.isSkinnedMesh&&Ie.skinning===!1||!W.isSkinnedMesh&&Ie.skinning===!0||W.isInstancedMesh&&Ie.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ie.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ie.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ie.instancingMorph===!1&&W.morphTexture!==null||Ie.envMap!==Ee||Z.fog===!0&&Ie.fog!==ae||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ce.numPlanes||Ie.numIntersection!==ce.numIntersection)||Ie.vertexAlphas!==Ue||Ie.vertexTangents!==Fe||Ie.morphTargets!==Le||Ie.morphNormals!==ke||Ie.morphColors!==Je||Ie.toneMapping!==ot||Ie.morphTargetsCount!==et)&&(qe=!0):(qe=!0,Ie.__version=Z.version);let Tt=Ie.currentProgram;qe===!0&&(Tt=tr(Z,G,W));let $n=!1,At=!1,Di=!1;const st=Tt.getUniforms(),Rt=Ie.uniforms;if(Se.useProgram(Tt.program)&&($n=!0,At=!0,Di=!0),Z.id!==x&&(x=Z.id,At=!0),$n||M!==P){Se.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),st.setValue(B,"projectionMatrix",P.projectionMatrix),st.setValue(B,"viewMatrix",P.matrixWorldInverse);const Mt=st.map.cameraPosition;Mt!==void 0&&Mt.setValue(B,ne.setFromMatrixPosition(P.matrixWorld)),ye.logarithmicDepthBuffer&&st.setValue(B,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&st.setValue(B,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,At=!0,Di=!0)}if(W.isSkinnedMesh){st.setOptional(B,W,"bindMatrix"),st.setOptional(B,W,"bindMatrixInverse");const vt=W.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),st.setValue(B,"boneTexture",vt.boneTexture,Oe))}W.isBatchedMesh&&(st.setOptional(B,W,"batchingTexture"),st.setValue(B,"batchingTexture",W._matricesTexture,Oe),st.setOptional(B,W,"batchingIdTexture"),st.setValue(B,"batchingIdTexture",W._indirectTexture,Oe),st.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&st.setValue(B,"batchingColorTexture",W._colorsTexture,Oe));const Ct=$.morphAttributes;if((Ct.position!==void 0||Ct.normal!==void 0||Ct.color!==void 0)&&oe.update(W,$,Tt),(At||Ie.receiveShadow!==W.receiveShadow)&&(Ie.receiveShadow=W.receiveShadow,st.setValue(B,"receiveShadow",W.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Rt.envMap.value=Ee,Rt.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&G.environment!==null&&(Rt.envMapIntensity.value=G.environmentIntensity),At&&(st.setValue(B,"toneMappingExposure",T.toneMappingExposure),Ie.needsLights&&Xl(Rt,Di),ae&&Z.fog===!0&&ie.refreshFogUniforms(Rt,ae),ie.refreshMaterialUniforms(Rt,Z,D,F,g.state.transmissionRenderTarget[P.id]),Pr.upload(B,Xa(Ie),Rt,Oe)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Pr.upload(B,Xa(Ie),Rt,Oe),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&st.setValue(B,"center",W.center),st.setValue(B,"modelViewMatrix",W.modelViewMatrix),st.setValue(B,"normalMatrix",W.normalMatrix),st.setValue(B,"modelMatrix",W.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const vt=Z.uniformsGroups;for(let Mt=0,Gr=vt.length;Mt<Gr;Mt++){const bn=vt[Mt];ze.update(bn,Tt),ze.bind(bn,Tt)}}return Tt}function Xl(P,G){P.ambientLightColor.needsUpdate=G,P.lightProbe.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function Yl(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,G,$){const Z=ve.get(P);Z.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ve.get(P.texture).__webglTexture=G,ve.get(P.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:$,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,G){const $=ve.get(P);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0};const ql=B.createFramebuffer();this.setRenderTarget=function(P,G=0,$=0){E=P,y=G,S=$;let Z=!0,W=null,ae=!1,_e=!1;if(P){const Ee=ve.get(P);if(Ee.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(B.FRAMEBUFFER,null),Z=!1;else if(Ee.__webglFramebuffer===void 0)Oe.setupRenderTarget(P);else if(Ee.__hasExternalTextures)Oe.rebindTextures(P,ve.get(P.texture).__webglTexture,ve.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Le=P.depthTexture;if(Ee.__boundDepthTexture!==Le){if(Le!==null&&ve.has(Le)&&(P.width!==Le.image.width||P.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(P)}}const Ue=P.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(_e=!0);const Fe=ve.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Fe[G])?W=Fe[G][$]:W=Fe[G],ae=!0):P.samples>0&&Oe.useMultisampledRTT(P)===!1?W=ve.get(P).__webglMultisampledFramebuffer:Array.isArray(Fe)?W=Fe[$]:W=Fe,b.copy(P.viewport),R.copy(P.scissor),I=P.scissorTest}else b.copy(O).multiplyScalar(D).floor(),R.copy(X).multiplyScalar(D).floor(),I=ee;if($!==0&&(W=ql),Se.bindFramebuffer(B.FRAMEBUFFER,W)&&Z&&Se.drawBuffers(P,W),Se.viewport(b),Se.scissor(R),Se.setScissorTest(I),ae){const Ee=ve.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ee.__webglTexture,$)}else if(_e){const Ee=G;for(let Ue=0;Ue<P.textures.length;Ue++){const Fe=ve.get(P.textures[Ue]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ue,Fe.__webglTexture,$,Ee)}}else if(P!==null&&$!==0){const Ee=ve.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ee.__webglTexture,$)}x=-1},this.readRenderTargetPixels=function(P,G,$,Z,W,ae,_e,we=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=ve.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&_e!==void 0&&(Ee=Ee[_e]),Ee){Se.bindFramebuffer(B.FRAMEBUFFER,Ee);try{const Ue=P.textures[we],Fe=Ue.format,Le=Ue.type;if(!ye.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-Z&&$>=0&&$<=P.height-W&&(P.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+we),B.readPixels(G,$,Z,W,Pe.convert(Fe),Pe.convert(Le),ae))}finally{const Ue=E!==null?ve.get(E).__webglFramebuffer:null;Se.bindFramebuffer(B.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(P,G,$,Z,W,ae,_e,we=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=ve.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&_e!==void 0&&(Ee=Ee[_e]),Ee)if(G>=0&&G<=P.width-Z&&$>=0&&$<=P.height-W){Se.bindFramebuffer(B.FRAMEBUFFER,Ee);const Ue=P.textures[we],Fe=Ue.format,Le=Ue.type;if(!ye.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ke=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ke),B.bufferData(B.PIXEL_PACK_BUFFER,ae.byteLength,B.STREAM_READ),P.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+we),B.readPixels(G,$,Z,W,Pe.convert(Fe),Pe.convert(Le),0);const Je=E!==null?ve.get(E).__webglFramebuffer:null;Se.bindFramebuffer(B.FRAMEBUFFER,Je);const ot=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Hc(B,ot,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ke),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ae),B.deleteBuffer(ke),B.deleteSync(ot),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,G=null,$=0){const Z=Math.pow(2,-$),W=Math.floor(P.image.width*Z),ae=Math.floor(P.image.height*Z),_e=G!==null?G.x:0,we=G!==null?G.y:0;Oe.setTexture2D(P,0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,_e,we,W,ae),Se.unbindTexture()};const Kl=B.createFramebuffer(),$l=B.createFramebuffer();this.copyTextureToTexture=function(P,G,$=null,Z=null,W=0,ae=null){ae===null&&(W!==0?(Ki("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=W,W=0):ae=0);let _e,we,Ee,Ue,Fe,Le,ke,Je,ot;const nt=P.isCompressedTexture?P.mipmaps[ae]:P.image;if($!==null)_e=$.max.x-$.min.x,we=$.max.y-$.min.y,Ee=$.isBox3?$.max.z-$.min.z:1,Ue=$.min.x,Fe=$.min.y,Le=$.isBox3?$.min.z:0;else{const Ct=Math.pow(2,-W);_e=Math.floor(nt.width*Ct),we=Math.floor(nt.height*Ct),P.isDataArrayTexture?Ee=nt.depth:P.isData3DTexture?Ee=Math.floor(nt.depth*Ct):Ee=1,Ue=0,Fe=0,Le=0}Z!==null?(ke=Z.x,Je=Z.y,ot=Z.z):(ke=0,Je=0,ot=0);const et=Pe.convert(G.format),Ie=Pe.convert(G.type);let rt;G.isData3DTexture?(Oe.setTexture3D(G,0),rt=B.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Oe.setTexture2DArray(G,0),rt=B.TEXTURE_2D_ARRAY):(Oe.setTexture2D(G,0),rt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);const qe=B.getParameter(B.UNPACK_ROW_LENGTH),Tt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),$n=B.getParameter(B.UNPACK_SKIP_PIXELS),At=B.getParameter(B.UNPACK_SKIP_ROWS),Di=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,nt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,nt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ue),B.pixelStorei(B.UNPACK_SKIP_ROWS,Fe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Le);const st=P.isDataArrayTexture||P.isData3DTexture,Rt=G.isDataArrayTexture||G.isData3DTexture;if(P.isDepthTexture){const Ct=ve.get(P),vt=ve.get(G),Mt=ve.get(Ct.__renderTarget),Gr=ve.get(vt.__renderTarget);Se.bindFramebuffer(B.READ_FRAMEBUFFER,Mt.__webglFramebuffer),Se.bindFramebuffer(B.DRAW_FRAMEBUFFER,Gr.__webglFramebuffer);for(let bn=0;bn<Ee;bn++)st&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ve.get(P).__webglTexture,W,Le+bn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ve.get(G).__webglTexture,ae,ot+bn)),B.blitFramebuffer(Ue,Fe,_e,we,ke,Je,_e,we,B.DEPTH_BUFFER_BIT,B.NEAREST);Se.bindFramebuffer(B.READ_FRAMEBUFFER,null),Se.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||P.isRenderTargetTexture||ve.has(P)){const Ct=ve.get(P),vt=ve.get(G);Se.bindFramebuffer(B.READ_FRAMEBUFFER,Kl),Se.bindFramebuffer(B.DRAW_FRAMEBUFFER,$l);for(let Mt=0;Mt<Ee;Mt++)st?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ct.__webglTexture,W,Le+Mt):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ct.__webglTexture,W),Rt?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,vt.__webglTexture,ae,ot+Mt):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,vt.__webglTexture,ae),W!==0?B.blitFramebuffer(Ue,Fe,_e,we,ke,Je,_e,we,B.COLOR_BUFFER_BIT,B.NEAREST):Rt?B.copyTexSubImage3D(rt,ae,ke,Je,ot+Mt,Ue,Fe,_e,we):B.copyTexSubImage2D(rt,ae,ke,Je,Ue,Fe,_e,we);Se.bindFramebuffer(B.READ_FRAMEBUFFER,null),Se.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Rt?P.isDataTexture||P.isData3DTexture?B.texSubImage3D(rt,ae,ke,Je,ot,_e,we,Ee,et,Ie,nt.data):G.isCompressedArrayTexture?B.compressedTexSubImage3D(rt,ae,ke,Je,ot,_e,we,Ee,et,nt.data):B.texSubImage3D(rt,ae,ke,Je,ot,_e,we,Ee,et,Ie,nt):P.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ae,ke,Je,_e,we,et,Ie,nt.data):P.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ae,ke,Je,nt.width,nt.height,et,nt.data):B.texSubImage2D(B.TEXTURE_2D,ae,ke,Je,_e,we,et,Ie,nt);B.pixelStorei(B.UNPACK_ROW_LENGTH,qe),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Tt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,$n),B.pixelStorei(B.UNPACK_SKIP_ROWS,At),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Di),ae===0&&G.generateMipmaps&&B.generateMipmap(rt),Se.unbindTexture()},this.initRenderTarget=function(P){ve.get(P).__webglFramebuffer===void 0&&Oe.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Oe.setTextureCube(P,0):P.isData3DTexture?Oe.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Oe.setTexture2DArray(P,0):Oe.setTexture2D(P,0),Se.unbindTexture()},this.resetState=function(){y=0,S=0,E=null,Se.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}function Wo(s,e=0,t=0,i=0){const r=new Hi;return s.add(r),r.position.set(e,t,i),r}const lm="#361847",Es=new Map;function cm(s,e,t=0){if(!Es.has(e)){const r=document.createElement("canvas");r.width=r.height=160;const n=r.getContext("2d");n.font="1000 116px sans-serif",n.textAlign="center",n.lineJoin="round",n.lineWidth=17,n.strokeStyle=lm,n.strokeText(String(e),80,122),n.fillStyle="white",n.fillText(String(e),80,122);const o=new wl(r);o.colorSpace=St,Es.set(e,new La({map:o,depthTest:!1}))}const i=new Tl(Es.get(e));i.position.y=t,i.scale.setScalar(1.1),i.renderOrder=5,s.add(i)}const Or=document.createElement("canvas");Or.width=Or.height=128;const Fa=Or.getContext("2d"),Hr=Fa.createRadialGradient(64,64,0,64,64,64);Hr.addColorStop(0,"#1d1036ad");Hr.addColorStop(.58,"#29132e66");Hr.addColorStop(1,"#29132e00");Fa.fillStyle=Hr;Fa.fillRect(0,0,128,128);const fm=new La({map:new wl(Or),depthWrite:!1}),_i=[{size:1,player:[230,410,3],rivals:[[535,275,1],[875,500,2]],rocks:[]},{size:1,player:[260,390,3],rivals:[[485,255,2],[780,550,4],[945,260,7]],rocks:[[650,390,68]]},{size:1,player:[550,390,2],rivals:[[220,210,1],[250,565,2],[910,225,4],[935,565,7]],rocks:[[415,384,68],[747,380,72]]},{size:1.04,player:[185,385,3],rivals:[[315,180,2],[710,390,4],[565,570,1],[900,225,6],[1020,490,9]],rocks:[[470,270,63],[470,490,63],[825,485,65]]},{size:1.08,player:[600,390,3],rivals:[[180,270,8],[420,195,2],[950,185,5],[1010,560,10],[415,585,3],[740,600,1]],rocks:[[350,390,85],[840,390,70],[605,210,60]]},{size:1.12,player:[225,570,2],rivals:[[160,205,5],[405,300,1],[580,555,2],[730,195,4],[850,565,7],[1050,275,12]],rocks:[[265,400,72],[555,225,65],[555,435,67],[900,385,80]]},{size:1.16,player:[590,215,3],rivals:[[195,205,2],[190,540,6],[455,590,4],[605,435,9],[785,555,1],[990,510,13],[1010,170,7]],rocks:[[357,300,68],[390,462,64],[825,282,70],[833,437,60],[605,568,57]]},{size:1.22,player:[590,405,3],rivals:[[160,205,7],[385,205,2],[755,175,9],[1010,235,5],[170,545,12],[465,575,1],[755,600,4],[1050,525,15]],rocks:[[317,362,76],[545,226,64],[810,328,65],[820,475,65],[310,525,50]]}],kt=(s,e)=>Math.hypot(s.x-e.x,s.y-e.y),Gt=s=>22+Math.sqrt(Math.min(36,s))*8;function um(s,e=()=>{}){const t=_i[s],i=t.size,r=1200*i,n=750*i,o=[t.player,...t.rivals].map(([S,E,x],M)=>({x:S*i,y:E*i,n:x,id:M,pose:0,chew:0,pace:0,stun:0})),a=o[0],c=t.rocks.map(([S,E,x])=>({x:S*i,y:E*i,r:x})),u=[];let f=0,d=0,h=0,l,m=0,v={x:0,y:0};function p(S){const E=Gt(S.n);S.x=Math.max(50+E,Math.min(r-50-E,S.x)),S.y=Math.max(106+E,Math.min(n-60-E,S.y));for(const x of c)if(kt(S,x)<x.r+E){const b=Math.atan2(S.y-x.y,S.x-x.x);S.x=x.x+Math.cos(b)*(x.r+E),S.y=x.y+Math.sin(b)*(x.r+E)}}function g(S,E){const x=E.x-S.x,M=E.y-S.y;return c.every(b=>{const R=Math.max(0,Math.min(1,((b.x-S.x)*x+(b.y-S.y)*M)/(x*x+M*M||1)));return Math.hypot(S.x+R*x-b.x,S.y+R*M-b.y)>b.r})}function A(S,E,x){const M=S.x,b=S.y;S.x+=Math.cos(E)*x,S.y+=Math.sin(E)*x,p(S),S.pace+=kt({x:M,y:b},S)/16}function w(S,E,x=""){e({x:S.x,y:S.y,kind:E,sum:x})}function T(S,E){const x=S.n;S.n+=E.n,S.chew=.38,o.splice(o.indexOf(E),1),p(S),w(S,"eat",x+" + "+E.n+" = "+S.n),o.length===1&&(a.pose=0,a.chew=0,u.length=0,w(a,"win"))}function _(){if(!(o.length===1||o.some(S=>S.n<a.n)))for(let S=0;S<24&&u.length<3;S++){const E={x:(140+S*397%930)*i,y:(190+S*163%420)*i};c.every(x=>kt(E,x)>x.r+68)&&o.every(x=>kt(E,x)>Gt(x.n)+50)&&u.every(x=>kt(x,E)>120)&&u.push(E)}}function y(S,E){if(o.length!==1){f+=S,d-=S;for(const x of o)x.chew-=S,x.stun-=S,x.pose=x.chew>0?2:0;if(l){m-=S,l.pose=m>.2?2:3,m<=0&&(l.stun=1.6,a.x=l.x,a.y=l.y,h=.48,d=2.6,w(a,"spit"),l=void 0);return}h>0?(h=Math.max(0,h-S),a.pose=1,a.x+=v.x*S*660,a.y+=v.y*S*660,p(a)):E&&A(a,Math.atan2(E.y-a.y,E.x-a.x),Math.min(340*S,kt(a,E)));for(const x of o){if(x===a)continue;if(x.stun>0){x.pose=3;continue}const M=kt(a,x),b=Math.atan2(a.y-x.y,a.x-x.x),R=M<390+s*21&&g(x,a),I=x.n<a.n&&R&&M<270,V=x.n>a.n&&R&&d<=0;let N=x.id*2.7+f*(.8+.12*x.id),z=35+s*3;const F=s>=2&&f>2&&o.find(D=>D!==a&&D.n<x.n&&D.n+x.n<=a.n+4&&kt(x,D)<240&&g(x,D));I?(x.pose=1,N=b+Math.PI+Math.sin(f*5+x.id)*.44,z=72+s*12):V?(N=b,z=87+s*13,M<Gt(x.n)+Gt(a.n)+50&&(x.pose=2)):F&&(N=Math.atan2(F.y-x.y,F.x-x.x),z=78),A(x,N,z*S)}if(!(h>0)){for(const x of u)if(!(kt(a,x)>Gt(a.n)+23)){u.splice(u.indexOf(x),1),a.n++,a.chew=.32,w(a,"fruit",a.n-1+" + 1 = "+a.n);break}for(let x=0;x<o.length;x++){const M=o[x];for(let b=x+1;b<o.length;b++){const R=o[b],I=kt(M,R),V=Gt(M.n)+Gt(R.n);if(I>V||!g(M,R))continue;const[N,z]=M.n>R.n?[M,R]:[R,M];if(M.n!==R.n&&z===a&&d<=0&&N.stun<=0){l=N,m=.68;const L=Math.atan2(a.y-N.y,a.x-N.x);v={x:Math.cos(L),y:Math.sin(L)},(N.x+v.x*305<90||N.x+v.x*305>r-90)&&(v.x*=-1),(N.y+v.y*305<155||N.y+v.y*305>n-95)&&(v.y*=-1),w(N,"catch");return}if(M.n!==R.n&&(N===a||z!==a&&s>=2&&f>2&&N.chew<=0&&N.n+z.n<=a.n+4)){T(N,z),_();return}const F=Math.atan2(R.y-M.y,R.x-M.x),D=(V-I)*.5;M.x-=Math.cos(F)*D,M.y-=Math.sin(F)*D,R.x+=Math.cos(F)*D,R.y+=Math.sin(F)*D,p(M),p(R)}}_()}}}return{hero:a,monsters:o,rocks:c,berries:u,width:r,height:n,step:y,get safe(){return d>0},get chewing(){return l},get flight(){return h}}}const hm="/games/wobble-worlds/assets/meadow-CfXYYFil.webp",dm="/games/wobble-worlds/assets/critters-DuImbrvU.webp",Nl=[[4,16,155,148],[161,6,315,149],[322,9,478,149],[483,16,638,149],[12,171,149,309],[167,162,315,305],[333,166,478,309],[494,170,627,309],[12,323,152,470],[165,321,316,469],[329,319,475,470],[490,324,629,470],[6,487,155,629],[168,488,315,629],[340,485,458,629],[490,500,630,620]],Fl=new Ef,Ol=Fl.load(dm),Bl=Fl.load(hm);Ol.colorSpace=Bl.colorSpace=St;const pm=new Ri({map:Ol,transparent:!0,alphaTest:.08,depthWrite:!1}),Xo=Nl.map(([s,e,t,i])=>{const r=new Ci,n=r.attributes.uv;for(let o=0;o<4;o++)n.setXY(o,(n.getX(o)?t:s)/640,1-(n.getY(o)?e:i)/640);return r}),mm=new Ia(.87,1,64),gm=new Ri({color:16760082,side:Ot,depthWrite:!1}),Yo=new Ri({color:16777215,side:Ot,depthWrite:!1}),vm=new Ri({map:Bl,depthWrite:!1}),xm=new Ci;function _m(){try{const s=Number(localStorage.getItem("wobble.yard"));if(_i[s])return s}catch{}return 0}function Mm(s,e,t,i){const r=document.createElement("div");r.className="yard",r.innerHTML="<strong>Eat smaller ones!</strong><span>Drag to guide the orange monster</span><button hidden></button>",document.body.insertBefore(r,document.querySelector("nav"));const n=r.querySelector("strong"),o=r.querySelector("span"),a=r.querySelector("button");try{localStorage.setItem("wobble.yard",String(s))}catch{}const c=new df,u=[];let f=!1,d=0,h=0,l;const m=ya("Yard",s,_i.length,O=>t(2,O),()=>{l=void 0}),v=um(s,O=>{if(O.kind==="win"){h=d,n.textContent="Biggest monster!",o.hidden=!0,[392,494,587,784,988].forEach((ee,fe)=>e(ee,ee,.12*fe));return}O.kind==="catch"?(e(170,75),e(210,95,.18),e(230,68,.36)):O.kind==="spit"?(e(130,920),e(810,200,.17),l=void 0):(e(530,115),e(320,680,.1));const X=document.createElement("em");X.textContent=O.sum||(O.kind==="catch"?"Nom nom…":"Ptooey!"),X.style.left=Math.max(11,Math.min(89,O.x/T*100))+"%",X.style.top=Math.max(21,O.y/_*100-11)+"%",r.append(X),u.push({el:X,birth:d})}),{hero:p,monsters:g,rocks:A,berries:w,width:T,height:_}=v,y=new Cl(-T/2,T/2,_/2,-_/2,1,4e3);y.position.set(T/2,1600,_/1.6+1200),y.lookAt(T/2,0,_/1.6);const S=new Lt(xm,vm);S.renderOrder=-2,S.rotation.x=-Math.PI/2,S.scale.set(T,_/.8,1),S.position.set(T/2,0,_/1.6),c.add(S);function E(O){const X=new Lt(mm,O);return X.rotation.x=-Math.PI/2,c.add(X),X}const x=E(gm),M=E(Yo),b=E(Yo);function R(){const O=Wo(c),X=new Tl(fm),ee=new Lt(Xo[0],pm),fe=Wo(O);O.add(X,ee);let se=0;function Y(J,ne,me,ge,De=0,We=0){const[B,de,ue,ye]=Nl[ne],Se=me*(ye-de)/(ue-B),Ye=innerWidth/innerHeight/(T/_),ve=Math.max(.82,Math.min(1.4,1/Ye));O.position.set(J.x,0,J.y/.8),X.scale.set(me*1.35*ve,me*.4,1),X.position.set(0,2,me*.29),X.renderOrder=1,ee.geometry=Xo[ne],ee.quaternion.copy(y.quaternion),ee.rotateZ(We),ee.scale.set(me*ve,Se,1),ee.position.set(0,ge/.6,0),ee.renderOrder=2+Math.round(J.y),se!==De&&(fe.clear(),De&&cm(fe,De,0),se=De),fe.position.set(0,ge/.6,Se*.32),fe.scale.set(53*ve,53,53);for(const Oe of fe.children)Oe.renderOrder=2e3}return{root:O,paint:Y}}const I=g.map(()=>R()),V=[R(),R(),R()],N=A.map(()=>R()),z=R();a.textContent=s===_i.length-1?"Islands ★":"Next playground ›",a.onclick=()=>s===_i.length-1?t(-1):t(2,s+1);function F(O){!O.isPrimary||h||v.chewing||v.flight||(f=!0,l={x:O.clientX/innerWidth*T,y:O.clientY/innerHeight*_})}r.onpointerdown=O=>{h||!O.isPrimary||(r.setPointerCapture(O.pointerId),F(O))},r.onpointermove=O=>{r.hasPointerCapture(O.pointerId)&&F(O)},r.onpointerup=r.onpointercancel=()=>{l=void 0};function D(){if(!h&&f){const O="You • "+p.n;n.textContent!==O&&(n.textContent=O);const X=v.chewing?"Here comes the bounce!":w.length?"Strawberries give +1":v.safe?"Quick, run!":g.every(ee=>ee===p||ee.n<p.n)?"Now chase them!":"Hide behind the rocks";o.textContent!==X&&(o.textContent=X)}for(const{el:O,birth:X}of u){const ee=d-X;O.style.transform="translate(-50%,"+-ee*48+"px)",O.style.opacity=String(Math.max(0,2-2*ee)),ee>1&&O.remove()}for(;u.length&&d-u[0].birth>1;)u.shift();b.visible=!!l&&!h,l&&(b.position.set(l.x,2,l.y/.8),b.scale.setScalar(28+4*Math.sin(d*10)));for(const O of I)O.root.visible=!1;for(const O of g){const X=O===p;if(X&&v.chewing)continue;const ee=I[O.id];ee.root.visible=!0;const fe=X?Math.sin(v.flight/.48*Math.PI)*135:0,se=Gt(O.n)*2.65,Y=fe+Math.abs(Math.sin(O.pace))*11+Math.sin(d*4+O.id)*2,J=X&&v.flight?v.flight*13:Math.sin(O.pace)*.115,ne=(X?0:O.id%2?4:8)+O.pose,me=v.chewing===O?Math.sin(d*32)*.1:O.chew>0?Math.sin(O.chew/.38*Math.PI)*.17:0;ee.paint(O,ne,se*(1+me),Y,O.n,J)}x.visible=!v.chewing,x.position.set(p.x,2,p.y/.8),x.scale.setScalar(Gt(p.n)*1.65+(v.safe?7*Math.sin(d*12):0)),M.visible=x.visible,M.position.copy(x.position),M.scale.setScalar(x.scale.x*1.14),V.forEach((O,X)=>{const ee=w[X];O.root.visible=!!ee,ee&&O.paint(ee,14,58,5+Math.sin(d*5+X)*5,1)}),A.forEach((O,X)=>N[X].paint(O,12+X%2,O.r*2.15,0)),z.root.visible=!!h,h&&(z.paint(p,15,80,Gt(p.n)*1.45+17+Math.sin(d*6)*6),a.hidden=d-h<.8),i.render(c,y)}let L=performance.now(),H=0;return{frame(O){if(m.open){L=O;return}for(H+=Math.min(.1,(O-L)/1e3),L=O;H>=1/60;)d+=1/60,f&&!h&&v.step(1/60,l),H-=1/60;D()},stop(){m.remove(),r.remove(),c.clear()}}}const Mi=[{frogs:[[300,380,4],[620,380,6],[805,380,3],[1030,380,7]],rocks:[]},{frogs:[[230,430,2],[520,365,3],[855,290,5]],rocks:[[775,535],[370,205]]},{frogs:[[220,385,3],[585,385,7],[750,300,4],[985,180,6],[750,470,2],[985,590,8]],rocks:[[440,210],[440,555]]},{frogs:[[185,230,8],[680,230,2],[280,560,5],[650,560,1],[965,560,4]],rocks:[[425,300],[790,360]]},{frogs:[[200,360,2],[420,360,3],[615,360,5],[775,270,6],[960,166,4],[780,460,3],[985,585,7],[230,590,9],[470,590,1]],rocks:[[482,177],[940,371]]},{frogs:[[205,200,2],[500,200,2],[925,200,6],[270,390,3],[660,390,4],[1e3,390,3],[185,580,1],[545,580,4],[870,580,5]],rocks:[[384,300],[790,485]]},{frogs:[[185,190,9],[455,200,7],[755,190,6],[1020,220,8],[300,390,5],[920,390,5],[175,575,4],[465,570,2],[765,580,1],[1020,560,3]],rocks:[[600,380]]},{frogs:[[150,345,1],[330,225,2],[530,170,7],[720,190,4],[1010,235,2],[970,430,4],[815,590,5],[615,510,3],[420,580,2],[190,560,6],[435,380,4]],rocks:[[680,350],[285,450]]},{frogs:[[160,205,2],[355,210,4],[635,195,3],[990,210,4],[210,380,5],[450,380,2],[790,370,3],[1030,390,1],[160,565,4],[400,570,3],[630,590,5],[920,575,4]],rocks:[[535,265],[570,480],[840,185]]},{frogs:[[175,205,8],[440,175,3],[740,175,2],[1025,205,5],[355,385,6],[595,380,1],[835,385,9],[170,565,4],[440,585,5],[735,580,2],[1025,565,3],[600,185,2]],rocks:[[185,380],[1010,385],[600,570]]},{frogs:[[165,180,4],[420,175,2],[670,190,6],[880,175,3],[1040,295,4],[840,385,1],[595,365,8],[325,385,3],[160,485,5],[335,590,5],[560,575,2],[805,575,4],[1030,535,3]],rocks:[[210,310],[485,290],[720,490],[930,470]]},{frogs:[[185,210,3],[380,190,2],[580,180,4],[835,195,1],[1020,180,6],[280,385,7],[510,385,5],[710,390,2],[940,385,1],[165,570,5],[355,590,3],[620,575,4],[825,570,3],[1025,585,4]],rocks:[[155,385],[445,270],[770,290],[465,510],[920,495]]},{frogs:[[160,200,2],[345,180,4],[550,200,1],[765,175,3],[1025,210,4],[150,390,3],[400,355,5],[615,395,4],[825,360,3],[1040,390,2],[170,580,3],[385,585,1],[570,565,6],[800,570,5],[1010,570,4]],rocks:[[260,290],[925,280],[700,500]]},{frogs:[[160,175,5],[330,180,5],[530,190,2],[720,175,4],[900,190,3],[1050,275,8],[200,380,3],[430,385,6],[610,365,9],[820,385,1],[1035,490,2],[870,590,1],[660,565,3],[475,590,2],[275,565,4],[145,560,2]],rocks:[[340,300],[760,285],[750,475]]},{frogs:[[150,175,4],[340,180,3],[520,175,5],[700,180,2],[880,175,1],[1050,185,5],[155,380,2],[345,390,6],[510,380,3],[700,390,4],[875,380,2],[1050,390,3],[155,590,1],[335,575,3],[515,580,2],[700,580,4],[875,580,6],[1050,580,4]],rocks:[[245,280],[965,280],[425,485],[790,485]]}],Mn=1/120,nn=s=>39+s*2.35,vn=s=>Math.hypot(s.vx,s.vy),mi=(s,e)=>Math.hypot(s.x-e.x,s.y-e.y);function zl(s,e){const t=Math.min(9,1480/Math.max(1,Math.hypot(e.x,e.y)))/(1+.04*s.n);s.vx=e.x*t,s.vy=e.y*t}function Sm(s){const e=Mi[s],t=e.frogs.map(([f,d,h])=>({x:f,y:d,n:h,vx:0,vy:0})),i=e.rocks.map(([f,d])=>({x:f,y:d})),r=[],n=[];function o(f,d){const h=f.n+d.n;return h>=10?h===10:Hl([h,...t.filter(l=>l!==f&&l!==d).map(l=>l.n)])}function a(f){const d=nn(f.n);f.x+=f.vx*Mn,f.y+=f.vy*Mn;const h=Math.max(0,1-750*Mn/Math.max(1,vn(f)));f.vx*=h,f.vy*=h;let l=!1;for(const m of["x","y"]){const v=m==="x"?"vx":"vy",p=(m==="x"?50:104)+d,g=(m==="x"?1150:670)-d;(f[m]<p||f[m]>g)&&(f[m]=Math.min(g,Math.max(p,f[m])),f[v]*=-.85,l=!0)}for(const m of i){const v=mi(f,m);if(v>=d+53)continue;const p=(f.x-m.x)/v,g=(f.y-m.y)/v;f.x=m.x+p*(d+53),f.y=m.y+g*(d+53);const A=f.vx*p+f.vy*g;A<0&&(f.vx-=1.85*A*p,f.vy-=1.85*A*g,l=!0)}return l}function c(f,d){const h={...f},l=[];zl(h,d);for(let m=0;m<240&&vn(h);m++){a(h);const v=t.find(p=>p!==f&&mi(p,h)<=nn(p.n)+nn(f.n));if(v)return{dots:l,target:v};mi(h,l.at(-1)??f)>26&&l.push({...h})}return{dots:l,target:void 0}}function u(){for(const d of n){d.r+=620*Mn;for(const h of t){const l=mi(h,d);if(l>d.r||d.hit.has(h)||!l)continue;d.hit.add(h);const m=(1160-2.25*l)/(1+.045*h.n);h.vx+=m*(h.x-d.x)/l,h.vy+=m*(h.y-d.y)/l}}for(;n.length&&n[0].r>=300;)n.shift();let f=!1;for(const d of t)vn(d)&&a(d)&&(f=!0);for(let d=0;d<t.length;d++){const h=t[d];for(let l=d+1;l<t.length;l++){const m=t[l],v=mi(h,m);if(v>nn(h.n)+nn(m.n))continue;if(!o(h,m)){const _=(m.x-h.x)/v,y=(m.y-h.y)/v,S=(h.vx-m.vx)*_+(h.vy-m.vy)*y;if(S>0){const x=S*.8;h.vx-=x*_,h.vy-=x*y,m.vx+=x*_,m.vy+=x*y,f=!0}const E=(nn(h.n)+nn(m.n)-v)/2;h.x-=E*_,h.y-=E*y,m.x+=E*_,m.y+=E*y;continue}const[p,g]=vn(h)>vn(m)?[h,m]:[m,h],A=p.n+g.n,{x:w,y:T}=g;return r.push({x:w,y:T,a:p.n,b:g.n,age:0}),t.splice(t.indexOf(p),1),A<10?(g.n=A,g.vx=(p.vx+g.vx)*.79,g.vy=(p.vy+g.vy)*.79,a(g)):(t.splice(t.indexOf(g),1),n.push({x:w,y:T,r:0,hit:new Set})),f}}return f}return{frogs:t,rocks:i,events:r,waves:n,step:u,trace:c,matches:o,get moving(){return n.length>0||t.some(f=>vn(f)>0)}}}function Hl(s){if(!s.length)return!0;const[e,...t]=[...s].sort((i,r)=>r-i);return t.some((i,r)=>{const n=e+i;if(n>10||i===t[r-1])return!1;const o=t.filter((a,c)=>r!==c);return n<10&&o.push(n),Hl(o)})}const ym="/games/wobble-worlds/assets/frogs-D3synO9H.webp",Em="/games/wobble-worlds/assets/pond-hw3iSMNc.webp",xa=new Image;xa.src=ym;const Tm=[[14,21,155,142],[190,22,153,140],[359,21,174,142],[16,184,155,159],[184,197,167,134],[375,181,143,169],[1,369,187,157],[188,361,170,155],[357,354,183,171]],qo=["Pull back a frog and let go","Merge small frogs first","Split the splash!","Bounce off the bank","Find the biggest chain"];function Am(){try{const s=Number(localStorage.getItem("wobble.pond"));if(Number.isInteger(s)&&Mi[s])return s}catch{}return 0}function wm(s,e,t){const i=document.createElement("canvas");i.style.cssText="position:absolute;inset:0;width:100%;height:100%;background:url("+Em+") center/100% 100% no-repeat",document.body.insertBefore(i,document.querySelector("nav"));const r=i.getContext("2d"),n=Sm(s),{frogs:o,rocks:a,events:c,waves:u}=n;let f=0,d=0,h=0,l=!1,m=!1;const v=ya("Pond",s,Mi.length,N=>t(1,N),S);try{localStorage.setItem("wobble.pond",String(s))}catch{}let p,g,A={x:0,y:0},w=1,T=0,_=0;function y(N){return{x:(N.clientX-T)/w,y:(N.clientY-_)/w}}i.onpointerdown=N=>{if(!N.isPrimary||l)return;const z=y(N);if(h){d-h>.7&&Math.abs(z.x-600)<175&&Math.abs(z.y-413)<52&&(s===Mi.length-1?t(-1):t(1,s+1));return}p=o.find(F=>mi(F,z)<nn(F.n)+20),p&&(i.setPointerCapture(N.pointerId),g=z,A={x:0,y:0},e(360,550))},i.onpointermove=N=>{if(!g||!N.isPrimary)return;const z=y(N);A={x:g.x-z.x,y:g.y-z.y}};function S(){p=g=void 0}i.onpointercancel=S,i.onpointerup=N=>{N.isPrimary&&(p&&Math.hypot(A.x,A.y)>12&&(zl(p,A),m=!0,l=!0,f=0,e(260,790)),S())};function E(){if(v.open)return;d+=Mn;for(const z of c)z.age+=Mn;if(!l)return;const N=c.length;if(n.step()&&e(280,144),c.length>N){const z=c[N],F=z.a+z.b;if(F===10){f++;const D=440+f*110;for(let L=0;L<5;L++)e(D+L*85,D*1.6+L*70,L*.052)}else e(230,320+F*64)}n.moving||(l=!1,o.length||(h=d,[523,659,784,1046].forEach((z,F)=>e(z,z,.18+F*.105))))}function x(N,z,F,D,L=0){const[H,O,X,ee]=Tm[N],fe=xa.naturalWidth/540;if(!fe)return;const se=D*ee/X;r.save(),r.translate(z,F),r.rotate(L),r.drawImage(xa,H*fe,O*fe,X*fe,ee*fe,-D/2,-se/2,D,se),r.restore()}function M(N,z,F,D,L="white"){r.font="1000 "+D+"px system-ui",r.textAlign="center",r.textBaseline="middle",r.lineWidth=D*.19,r.lineJoin="round",r.strokeStyle="#302046",r.strokeText(String(N),z,F),r.fillStyle=L,r.fillText(String(N),z,F)}function b(N,z,F,D,L=3){r.beginPath(),r.arc(N,z,F,0,Math.PI*2),r.strokeStyle="rgba(207,255,255,"+D+")",r.lineWidth=L,r.stroke()}function R(){const N=Math.min(devicePixelRatio,2);(i.width!==Math.round(innerWidth*N)||i.height!==Math.round(innerHeight*N))&&(i.width=Math.round(innerWidth*N),i.height=Math.round(innerHeight*N)),w=Math.min(innerWidth/1200,innerHeight/750),T=(innerWidth-w*1200)/2,_=(innerHeight-w*750)/2,r.setTransform(w*N,0,0,w*N,T*N,_*N),r.clearRect(-T/w,-_/w,innerWidth/w,innerHeight/w);for(const L of a)b(L.x,L.y,57,.38),x(4,L.x,L.y,126);for(const L of u){const H=1-L.r/310;b(L.x,L.y,L.r,H,10),b(L.x,L.y,L.r*.88,H*.6,4)}const z=p&&Math.hypot(A.x,A.y)>12?n.trace(p,A):void 0;for(const L of z?.dots??[])r.beginPath(),r.arc(L.x,L.y,5,0,Math.PI*2),r.fillStyle="#fffbbe",r.fill(),r.strokeStyle="#08526a",r.lineWidth=2,r.stroke();for(const L of o){const{y:H,n:O}=L,X=nn(O),ee=d*2.9+L.x*.027,fe=L.x+(p||l?0:Math.sin(ee*.5)*3),se=Math.sin(ee)*3,Y=vn(L)>20,J=z?.target===L;if(Y){const ne=vn(L);for(let me=1;me<5;me++)b(fe-me*22*L.vx/ne,H-me*22*L.vy/ne,X*(1-me*.1),.55-me*.11)}else b(fe,H,X+7+se,.36);(J||p===L)&&b(fe,H,X+10,.98,6),p&&p!==L&&n.matches(p,L)&&(r.beginPath(),r.arc(fe,H,X+14+se,0,Math.PI*2),r.strokeStyle="#fff582",r.lineWidth=6,r.stroke()),x(3,fe,H+7+se*.6,X*2.33,Math.sin(ee)*.14),x(L===p?1:Y||J?2:0,fe,H-X*.36+se,X*2.15,Math.sin(ee)*.04),M(O,fe,H+X*.48+se,43,"#fffada")}if(p&&z?.target){const L=z.target,H=L.n+p.n;M(`${p.n} + ${L.n} = ${H}`,L.x,L.y<200?L.y+97:L.y-97,30,n.matches(p,L)?"#fff696":"white")}for(const L of c){const H=L.age,O=L.a+L.b;if(!(H>1.5)){if(r.save(),r.globalAlpha=Math.min(1,(1.5-H)*2),O===10){for(let X=0;X<10;X++){const ee=X*Math.PI/5+Math.sin(H*7+X)*.11,fe=42+H*(120+24*Math.sin(X*4));x(5,L.x+fe*Math.cos(ee),L.y+fe*Math.sin(ee),34,ee+.85+Math.sin(H*19+X)*.25)}H<.68&&x(7,L.x,L.y-25,190*Math.sin(Math.PI*H/.68))}H<.96&&M(O===10?"10!":L.a+" + "+L.b+" = "+O,L.x,L.y-58-52*H,O===10?46:32,"#fff588"),r.restore()}}const F=d*.87;x(6,607+244*Math.cos(F),656+26*Math.sin(F*2),66,1.3*Math.sin(F));const D=(innerHeight*.06-_)/w;if(M("Make 10!",600,D,39),h||(f>1&&!p?M(f+" splashes!",600,699,35,"#fff685"):l||M(p?"Aim for a glowing frog":!m&&qo[s]?qo[s]:"Make 10 to splash",600,699,29)),h&&d-h>.7){r.fillStyle="#123649dd",r.beginPath(),r.roundRect(383,272,434,204,52),r.fill(),M("Pond clear!",600,323,41,"#fff595"),r.fillStyle="#ffc540",r.beginPath(),r.roundRect(429,370,342,86,44),r.fill(),M(s===Mi.length-1?"Islands ★":"Next pond ›",600,412,35);const L=3;for(let H=0;H<L;H++)x(8,600+(H-(L-1)/2)*84,249,84,Math.sin(d*3+H)*.11)}}let I=performance.now(),V=0;return{frame(N){for(V+=Math.min(.1,(N-I)/1e3),I=N;V>=Mn;)E(),V-=Mn;R()},stop(){i.remove(),v.remove()}}}var Ko=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function bm(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Dr={exports:{}};var Rm=Dr.exports,$o;function Cm(){return $o||($o=1,(function(s,e){(function(i,r){s.exports=r()})(Rm,function(){return(function(t){var i={};function r(n){if(i[n])return i[n].exports;var o=i[n]={i:n,l:!1,exports:{}};return t[n].call(o.exports,o,o.exports,r),o.l=!0,o.exports}return r.m=t,r.c=i,r.d=function(n,o,a){r.o(n,o)||Object.defineProperty(n,o,{enumerable:!0,get:a})},r.r=function(n){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(n,"__esModule",{value:!0})},r.t=function(n,o){if(o&1&&(n=r(n)),o&8||o&4&&typeof n=="object"&&n&&n.__esModule)return n;var a=Object.create(null);if(r.r(a),Object.defineProperty(a,"default",{enumerable:!0,value:n}),o&2&&typeof n!="string")for(var c in n)r.d(a,c,(function(u){return n[u]}).bind(null,c));return a},r.n=function(n){var o=n&&n.__esModule?function(){return n.default}:function(){return n};return r.d(o,"a",o),o},r.o=function(n,o){return Object.prototype.hasOwnProperty.call(n,o)},r.p="",r(r.s=20)})([(function(t,i){var r={};t.exports=r,(function(){r._baseDelta=1e3/60,r._nextId=0,r._seed=0,r._nowStartTime=+new Date,r._warnedOnce={},r._decomp=null,r.extend=function(o,a){var c,u;typeof a=="boolean"?(c=2,u=a):(c=1,u=!0);for(var f=c;f<arguments.length;f++){var d=arguments[f];if(d)for(var h in d)u&&d[h]&&d[h].constructor===Object&&(!o[h]||o[h].constructor===Object)?(o[h]=o[h]||{},r.extend(o[h],u,d[h])):o[h]=d[h]}return o},r.clone=function(o,a){return r.extend({},a,o)},r.keys=function(o){if(Object.keys)return Object.keys(o);var a=[];for(var c in o)a.push(c);return a},r.values=function(o){var a=[];if(Object.keys){for(var c=Object.keys(o),u=0;u<c.length;u++)a.push(o[c[u]]);return a}for(var f in o)a.push(o[f]);return a},r.get=function(o,a,c,u){a=a.split(".").slice(c,u);for(var f=0;f<a.length;f+=1)o=o[a[f]];return o},r.set=function(o,a,c,u,f){var d=a.split(".").slice(u,f);return r.get(o,a,0,-1)[d[d.length-1]]=c,c},r.shuffle=function(o){for(var a=o.length-1;a>0;a--){var c=Math.floor(r.random()*(a+1)),u=o[a];o[a]=o[c],o[c]=u}return o},r.choose=function(o){return o[Math.floor(r.random()*o.length)]},r.isElement=function(o){return typeof HTMLElement<"u"?o instanceof HTMLElement:!!(o&&o.nodeType&&o.nodeName)},r.isArray=function(o){return Object.prototype.toString.call(o)==="[object Array]"},r.isFunction=function(o){return typeof o=="function"},r.isPlainObject=function(o){return typeof o=="object"&&o.constructor===Object},r.isString=function(o){return toString.call(o)==="[object String]"},r.clamp=function(o,a,c){return o<a?a:o>c?c:o},r.sign=function(o){return o<0?-1:1},r.now=function(){if(typeof window<"u"&&window.performance){if(window.performance.now)return window.performance.now();if(window.performance.webkitNow)return window.performance.webkitNow()}return Date.now?Date.now():new Date-r._nowStartTime},r.random=function(o,a){return o=typeof o<"u"?o:0,a=typeof a<"u"?a:1,o+n()*(a-o)};var n=function(){return r._seed=(r._seed*9301+49297)%233280,r._seed/233280};r.colorToNumber=function(o){return o=o.replace("#",""),o.length==3&&(o=o.charAt(0)+o.charAt(0)+o.charAt(1)+o.charAt(1)+o.charAt(2)+o.charAt(2)),parseInt(o,16)},r.logLevel=1,r.log=function(){console&&r.logLevel>0&&r.logLevel<=3&&console.log.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},r.info=function(){console&&r.logLevel>0&&r.logLevel<=2&&console.info.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},r.warn=function(){console&&r.logLevel>0&&r.logLevel<=3&&console.warn.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},r.warnOnce=function(){var o=Array.prototype.slice.call(arguments).join(" ");r._warnedOnce[o]||(r.warn(o),r._warnedOnce[o]=!0)},r.deprecated=function(o,a,c){o[a]=r.chain(function(){r.warnOnce("🔅 deprecated 🔅",c)},o[a])},r.nextId=function(){return r._nextId++},r.indexOf=function(o,a){if(o.indexOf)return o.indexOf(a);for(var c=0;c<o.length;c++)if(o[c]===a)return c;return-1},r.map=function(o,a){if(o.map)return o.map(a);for(var c=[],u=0;u<o.length;u+=1)c.push(a(o[u]));return c},r.topologicalSort=function(o){var a=[],c=[],u=[];for(var f in o)!c[f]&&!u[f]&&r._topologicalSort(f,c,u,o,a);return a},r._topologicalSort=function(o,a,c,u,f){var d=u[o]||[];c[o]=!0;for(var h=0;h<d.length;h+=1){var l=d[h];c[l]||a[l]||r._topologicalSort(l,a,c,u,f)}c[o]=!1,a[o]=!0,f.push(o)},r.chain=function(){for(var o=[],a=0;a<arguments.length;a+=1){var c=arguments[a];c._chained?o.push.apply(o,c._chained):o.push(c)}var u=function(){for(var f,d=new Array(arguments.length),h=0,l=arguments.length;h<l;h++)d[h]=arguments[h];for(h=0;h<o.length;h+=1){var m=o[h].apply(f,d);typeof m<"u"&&(f=m)}return f};return u._chained=o,u},r.chainPathBefore=function(o,a,c){return r.set(o,a,r.chain(c,r.get(o,a)))},r.chainPathAfter=function(o,a,c){return r.set(o,a,r.chain(r.get(o,a),c))},r.setDecomp=function(o){r._decomp=o},r.getDecomp=function(){var o=r._decomp;try{!o&&typeof window<"u"&&(o=window.decomp),!o&&typeof Ko<"u"&&(o=Ko.decomp)}catch{o=null}return o}})()}),(function(t,i){var r={};t.exports=r,(function(){r.create=function(n){var o={min:{x:0,y:0},max:{x:0,y:0}};return n&&r.update(o,n),o},r.update=function(n,o,a){n.min.x=1/0,n.max.x=-1/0,n.min.y=1/0,n.max.y=-1/0;for(var c=0;c<o.length;c++){var u=o[c];u.x>n.max.x&&(n.max.x=u.x),u.x<n.min.x&&(n.min.x=u.x),u.y>n.max.y&&(n.max.y=u.y),u.y<n.min.y&&(n.min.y=u.y)}a&&(a.x>0?n.max.x+=a.x:n.min.x+=a.x,a.y>0?n.max.y+=a.y:n.min.y+=a.y)},r.contains=function(n,o){return o.x>=n.min.x&&o.x<=n.max.x&&o.y>=n.min.y&&o.y<=n.max.y},r.overlaps=function(n,o){return n.min.x<=o.max.x&&n.max.x>=o.min.x&&n.max.y>=o.min.y&&n.min.y<=o.max.y},r.translate=function(n,o){n.min.x+=o.x,n.max.x+=o.x,n.min.y+=o.y,n.max.y+=o.y},r.shift=function(n,o){var a=n.max.x-n.min.x,c=n.max.y-n.min.y;n.min.x=o.x,n.max.x=o.x+a,n.min.y=o.y,n.max.y=o.y+c}})()}),(function(t,i){var r={};t.exports=r,(function(){r.create=function(n,o){return{x:n||0,y:o||0}},r.clone=function(n){return{x:n.x,y:n.y}},r.magnitude=function(n){return Math.sqrt(n.x*n.x+n.y*n.y)},r.magnitudeSquared=function(n){return n.x*n.x+n.y*n.y},r.rotate=function(n,o,a){var c=Math.cos(o),u=Math.sin(o);a||(a={});var f=n.x*c-n.y*u;return a.y=n.x*u+n.y*c,a.x=f,a},r.rotateAbout=function(n,o,a,c){var u=Math.cos(o),f=Math.sin(o);c||(c={});var d=a.x+((n.x-a.x)*u-(n.y-a.y)*f);return c.y=a.y+((n.x-a.x)*f+(n.y-a.y)*u),c.x=d,c},r.normalise=function(n){var o=r.magnitude(n);return o===0?{x:0,y:0}:{x:n.x/o,y:n.y/o}},r.dot=function(n,o){return n.x*o.x+n.y*o.y},r.cross=function(n,o){return n.x*o.y-n.y*o.x},r.cross3=function(n,o,a){return(o.x-n.x)*(a.y-n.y)-(o.y-n.y)*(a.x-n.x)},r.add=function(n,o,a){return a||(a={}),a.x=n.x+o.x,a.y=n.y+o.y,a},r.sub=function(n,o,a){return a||(a={}),a.x=n.x-o.x,a.y=n.y-o.y,a},r.mult=function(n,o){return{x:n.x*o,y:n.y*o}},r.div=function(n,o){return{x:n.x/o,y:n.y/o}},r.perp=function(n,o){return o=o===!0?-1:1,{x:o*-n.y,y:o*n.x}},r.neg=function(n){return{x:-n.x,y:-n.y}},r.angle=function(n,o){return Math.atan2(o.y-n.y,o.x-n.x)},r._temp=[r.create(),r.create(),r.create(),r.create(),r.create(),r.create()]})()}),(function(t,i,r){var n={};t.exports=n;var o=r(2),a=r(0);(function(){n.create=function(c,u){for(var f=[],d=0;d<c.length;d++){var h=c[d],l={x:h.x,y:h.y,index:d,body:u,isInternal:!1};f.push(l)}return f},n.fromPath=function(c,u){var f=/L?\s*([-\d.e]+)[\s,]*([-\d.e]+)*/ig,d=[];return c.replace(f,function(h,l,m){d.push({x:parseFloat(l),y:parseFloat(m)})}),n.create(d,u)},n.centre=function(c){for(var u=n.area(c,!0),f={x:0,y:0},d,h,l,m=0;m<c.length;m++)l=(m+1)%c.length,d=o.cross(c[m],c[l]),h=o.mult(o.add(c[m],c[l]),d),f=o.add(f,h);return o.div(f,6*u)},n.mean=function(c){for(var u={x:0,y:0},f=0;f<c.length;f++)u.x+=c[f].x,u.y+=c[f].y;return o.div(u,c.length)},n.area=function(c,u){for(var f=0,d=c.length-1,h=0;h<c.length;h++)f+=(c[d].x-c[h].x)*(c[d].y+c[h].y),d=h;return u?f/2:Math.abs(f)/2},n.inertia=function(c,u){for(var f=0,d=0,h=c,l,m,v=0;v<h.length;v++)m=(v+1)%h.length,l=Math.abs(o.cross(h[m],h[v])),f+=l*(o.dot(h[m],h[m])+o.dot(h[m],h[v])+o.dot(h[v],h[v])),d+=l;return u/6*(f/d)},n.translate=function(c,u,f){f=typeof f<"u"?f:1;var d=c.length,h=u.x*f,l=u.y*f,m;for(m=0;m<d;m++)c[m].x+=h,c[m].y+=l;return c},n.rotate=function(c,u,f){if(u!==0){var d=Math.cos(u),h=Math.sin(u),l=f.x,m=f.y,v=c.length,p,g,A,w;for(w=0;w<v;w++)p=c[w],g=p.x-l,A=p.y-m,p.x=l+(g*d-A*h),p.y=m+(g*h+A*d);return c}},n.contains=function(c,u){for(var f=u.x,d=u.y,h=c.length,l=c[h-1],m,v=0;v<h;v++){if(m=c[v],(f-l.x)*(m.y-l.y)+(d-l.y)*(l.x-m.x)>0)return!1;l=m}return!0},n.scale=function(c,u,f,d){if(u===1&&f===1)return c;d=d||n.centre(c);for(var h,l,m=0;m<c.length;m++)h=c[m],l=o.sub(h,d),c[m].x=d.x+l.x*u,c[m].y=d.y+l.y*f;return c},n.chamfer=function(c,u,f,d,h){typeof u=="number"?u=[u]:u=u||[8],f=typeof f<"u"?f:-1,d=d||2,h=h||14;for(var l=[],m=0;m<c.length;m++){var v=c[m-1>=0?m-1:c.length-1],p=c[m],g=c[(m+1)%c.length],A=u[m<u.length?m:u.length-1];if(A===0){l.push(p);continue}var w=o.normalise({x:p.y-v.y,y:v.x-p.x}),T=o.normalise({x:g.y-p.y,y:p.x-g.x}),_=Math.sqrt(2*Math.pow(A,2)),y=o.mult(a.clone(w),A),S=o.normalise(o.mult(o.add(w,T),.5)),E=o.sub(p,o.mult(S,_)),x=f;f===-1&&(x=Math.pow(A,.32)*1.75),x=a.clamp(x,d,h),x%2===1&&(x+=1);for(var M=Math.acos(o.dot(w,T)),b=M/x,R=0;R<x;R++)l.push(o.add(o.rotate(y,b*R),E))}return l},n.clockwiseSort=function(c){var u=n.mean(c);return c.sort(function(f,d){return o.angle(u,f)-o.angle(u,d)}),c},n.isConvex=function(c){var u=0,f=c.length,d,h,l,m;if(f<3)return null;for(d=0;d<f;d++)if(h=(d+1)%f,l=(d+2)%f,m=(c[h].x-c[d].x)*(c[l].y-c[h].y),m-=(c[h].y-c[d].y)*(c[l].x-c[h].x),m<0?u|=1:m>0&&(u|=2),u===3)return!1;return u!==0?!0:null},n.hull=function(c){var u=[],f=[],d,h;for(c=c.slice(0),c.sort(function(l,m){var v=l.x-m.x;return v!==0?v:l.y-m.y}),h=0;h<c.length;h+=1){for(d=c[h];f.length>=2&&o.cross3(f[f.length-2],f[f.length-1],d)<=0;)f.pop();f.push(d)}for(h=c.length-1;h>=0;h-=1){for(d=c[h];u.length>=2&&o.cross3(u[u.length-2],u[u.length-1],d)<=0;)u.pop();u.push(d)}return u.pop(),f.pop(),u.concat(f)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(3),a=r(2),c=r(7),u=r(0),f=r(1),d=r(11);(function(){n._timeCorrection=!0,n._inertiaScale=4,n._nextCollidingGroupId=1,n._nextNonCollidingGroupId=-1,n._nextCategory=1,n._baseDelta=1e3/60,n.create=function(l){var m={id:u.nextId(),type:"body",label:"Body",parts:[],plugin:{},angle:0,vertices:o.fromPath("L 0 0 L 40 0 L 40 40 L 0 40"),position:{x:0,y:0},force:{x:0,y:0},torque:0,positionImpulse:{x:0,y:0},constraintImpulse:{x:0,y:0,angle:0},totalContacts:0,speed:0,angularSpeed:0,velocity:{x:0,y:0},angularVelocity:0,isSensor:!1,isStatic:!1,isSleeping:!1,motion:0,sleepThreshold:60,density:.001,restitution:0,friction:.1,frictionStatic:.5,frictionAir:.01,collisionFilter:{category:1,mask:4294967295,group:0},slop:.05,timeScale:1,render:{visible:!0,opacity:1,strokeStyle:null,fillStyle:null,lineWidth:null,sprite:{xScale:1,yScale:1,xOffset:0,yOffset:0}},events:null,bounds:null,chamfer:null,circleRadius:0,positionPrev:null,anglePrev:0,parent:null,axes:null,area:0,mass:0,inertia:0,deltaTime:16.666666666666668,_original:null},v=u.extend(m,l);return h(v,l),v},n.nextGroup=function(l){return l?n._nextNonCollidingGroupId--:n._nextCollidingGroupId++},n.nextCategory=function(){return n._nextCategory=n._nextCategory<<1,n._nextCategory};var h=function(l,m){m=m||{},n.set(l,{bounds:l.bounds||f.create(l.vertices),positionPrev:l.positionPrev||a.clone(l.position),anglePrev:l.anglePrev||l.angle,vertices:l.vertices,parts:l.parts||[l],isStatic:l.isStatic,isSleeping:l.isSleeping,parent:l.parent||l}),o.rotate(l.vertices,l.angle,l.position),d.rotate(l.axes,l.angle),f.update(l.bounds,l.vertices,l.velocity),n.set(l,{axes:m.axes||l.axes,area:m.area||l.area,mass:m.mass||l.mass,inertia:m.inertia||l.inertia});var v=l.isStatic?"#14151f":u.choose(["#f19648","#f5d259","#f55a3c","#063e7b","#ececd1"]),p=l.isStatic?"#555":"#ccc",g=l.isStatic&&l.render.fillStyle===null?1:0;l.render.fillStyle=l.render.fillStyle||v,l.render.strokeStyle=l.render.strokeStyle||p,l.render.lineWidth=l.render.lineWidth||g,l.render.sprite.xOffset+=-(l.bounds.min.x-l.position.x)/(l.bounds.max.x-l.bounds.min.x),l.render.sprite.yOffset+=-(l.bounds.min.y-l.position.y)/(l.bounds.max.y-l.bounds.min.y)};n.set=function(l,m,v){var p;typeof m=="string"&&(p=m,m={},m[p]=v);for(p in m)if(Object.prototype.hasOwnProperty.call(m,p))switch(v=m[p],p){case"isStatic":n.setStatic(l,v);break;case"isSleeping":c.set(l,v);break;case"mass":n.setMass(l,v);break;case"density":n.setDensity(l,v);break;case"inertia":n.setInertia(l,v);break;case"vertices":n.setVertices(l,v);break;case"position":n.setPosition(l,v);break;case"angle":n.setAngle(l,v);break;case"velocity":n.setVelocity(l,v);break;case"angularVelocity":n.setAngularVelocity(l,v);break;case"speed":n.setSpeed(l,v);break;case"angularSpeed":n.setAngularSpeed(l,v);break;case"parts":n.setParts(l,v);break;case"centre":n.setCentre(l,v);break;default:l[p]=v}},n.setStatic=function(l,m){for(var v=0;v<l.parts.length;v++){var p=l.parts[v];m?(p.isStatic||(p._original={restitution:p.restitution,friction:p.friction,mass:p.mass,inertia:p.inertia,density:p.density,inverseMass:p.inverseMass,inverseInertia:p.inverseInertia}),p.restitution=0,p.friction=1,p.mass=p.inertia=p.density=1/0,p.inverseMass=p.inverseInertia=0,p.positionPrev.x=p.position.x,p.positionPrev.y=p.position.y,p.anglePrev=p.angle,p.angularVelocity=0,p.speed=0,p.angularSpeed=0,p.motion=0):p._original&&(p.restitution=p._original.restitution,p.friction=p._original.friction,p.mass=p._original.mass,p.inertia=p._original.inertia,p.density=p._original.density,p.inverseMass=p._original.inverseMass,p.inverseInertia=p._original.inverseInertia,p._original=null),p.isStatic=m}},n.setMass=function(l,m){var v=l.inertia/(l.mass/6);l.inertia=v*(m/6),l.inverseInertia=1/l.inertia,l.mass=m,l.inverseMass=1/l.mass,l.density=l.mass/l.area},n.setDensity=function(l,m){n.setMass(l,m*l.area),l.density=m},n.setInertia=function(l,m){l.inertia=m,l.inverseInertia=1/l.inertia},n.setVertices=function(l,m){m[0].body===l?l.vertices=m:l.vertices=o.create(m,l),l.axes=d.fromVertices(l.vertices),l.area=o.area(l.vertices),n.setMass(l,l.density*l.area);var v=o.centre(l.vertices);o.translate(l.vertices,v,-1),n.setInertia(l,n._inertiaScale*o.inertia(l.vertices,l.mass)),o.translate(l.vertices,l.position),f.update(l.bounds,l.vertices,l.velocity)},n.setParts=function(l,m,v){var p;for(m=m.slice(0),l.parts.length=0,l.parts.push(l),l.parent=l,p=0;p<m.length;p++){var g=m[p];g!==l&&(g.parent=l,l.parts.push(g))}if(l.parts.length!==1){if(v=typeof v<"u"?v:!0,v){var A=[];for(p=0;p<m.length;p++)A=A.concat(m[p].vertices);o.clockwiseSort(A);var w=o.hull(A),T=o.centre(w);n.setVertices(l,w),o.translate(l.vertices,T)}var _=n._totalProperties(l);l.area=_.area,l.parent=l,l.position.x=_.centre.x,l.position.y=_.centre.y,l.positionPrev.x=_.centre.x,l.positionPrev.y=_.centre.y,n.setMass(l,_.mass),n.setInertia(l,_.inertia),n.setPosition(l,_.centre)}},n.setCentre=function(l,m,v){v?(l.positionPrev.x+=m.x,l.positionPrev.y+=m.y,l.position.x+=m.x,l.position.y+=m.y):(l.positionPrev.x=m.x-(l.position.x-l.positionPrev.x),l.positionPrev.y=m.y-(l.position.y-l.positionPrev.y),l.position.x=m.x,l.position.y=m.y)},n.setPosition=function(l,m,v){var p=a.sub(m,l.position);v?(l.positionPrev.x=l.position.x,l.positionPrev.y=l.position.y,l.velocity.x=p.x,l.velocity.y=p.y,l.speed=a.magnitude(p)):(l.positionPrev.x+=p.x,l.positionPrev.y+=p.y);for(var g=0;g<l.parts.length;g++){var A=l.parts[g];A.position.x+=p.x,A.position.y+=p.y,o.translate(A.vertices,p),f.update(A.bounds,A.vertices,l.velocity)}},n.setAngle=function(l,m,v){var p=m-l.angle;v?(l.anglePrev=l.angle,l.angularVelocity=p,l.angularSpeed=Math.abs(p)):l.anglePrev+=p;for(var g=0;g<l.parts.length;g++){var A=l.parts[g];A.angle+=p,o.rotate(A.vertices,p,l.position),d.rotate(A.axes,p),f.update(A.bounds,A.vertices,l.velocity),g>0&&a.rotateAbout(A.position,p,l.position,A.position)}},n.setVelocity=function(l,m){var v=l.deltaTime/n._baseDelta;l.positionPrev.x=l.position.x-m.x*v,l.positionPrev.y=l.position.y-m.y*v,l.velocity.x=(l.position.x-l.positionPrev.x)/v,l.velocity.y=(l.position.y-l.positionPrev.y)/v,l.speed=a.magnitude(l.velocity)},n.getVelocity=function(l){var m=n._baseDelta/l.deltaTime;return{x:(l.position.x-l.positionPrev.x)*m,y:(l.position.y-l.positionPrev.y)*m}},n.getSpeed=function(l){return a.magnitude(n.getVelocity(l))},n.setSpeed=function(l,m){n.setVelocity(l,a.mult(a.normalise(n.getVelocity(l)),m))},n.setAngularVelocity=function(l,m){var v=l.deltaTime/n._baseDelta;l.anglePrev=l.angle-m*v,l.angularVelocity=(l.angle-l.anglePrev)/v,l.angularSpeed=Math.abs(l.angularVelocity)},n.getAngularVelocity=function(l){return(l.angle-l.anglePrev)*n._baseDelta/l.deltaTime},n.getAngularSpeed=function(l){return Math.abs(n.getAngularVelocity(l))},n.setAngularSpeed=function(l,m){n.setAngularVelocity(l,u.sign(n.getAngularVelocity(l))*m)},n.translate=function(l,m,v){n.setPosition(l,a.add(l.position,m),v)},n.rotate=function(l,m,v,p){if(!v)n.setAngle(l,l.angle+m,p);else{var g=Math.cos(m),A=Math.sin(m),w=l.position.x-v.x,T=l.position.y-v.y;n.setPosition(l,{x:v.x+(w*g-T*A),y:v.y+(w*A+T*g)},p),n.setAngle(l,l.angle+m,p)}},n.scale=function(l,m,v,p){var g=0,A=0;p=p||l.position;for(var w=0;w<l.parts.length;w++){var T=l.parts[w];o.scale(T.vertices,m,v,p),T.axes=d.fromVertices(T.vertices),T.area=o.area(T.vertices),n.setMass(T,l.density*T.area),o.translate(T.vertices,{x:-T.position.x,y:-T.position.y}),n.setInertia(T,n._inertiaScale*o.inertia(T.vertices,T.mass)),o.translate(T.vertices,{x:T.position.x,y:T.position.y}),w>0&&(g+=T.area,A+=T.inertia),T.position.x=p.x+(T.position.x-p.x)*m,T.position.y=p.y+(T.position.y-p.y)*v,f.update(T.bounds,T.vertices,l.velocity)}l.parts.length>1&&(l.area=g,l.isStatic||(n.setMass(l,l.density*g),n.setInertia(l,A))),l.circleRadius&&(m===v?l.circleRadius*=m:l.circleRadius=null)},n.update=function(l,m){m=(typeof m<"u"?m:1e3/60)*l.timeScale;var v=m*m,p=n._timeCorrection?m/(l.deltaTime||m):1,g=1-l.frictionAir*(m/u._baseDelta),A=(l.position.x-l.positionPrev.x)*p,w=(l.position.y-l.positionPrev.y)*p;l.velocity.x=A*g+l.force.x/l.mass*v,l.velocity.y=w*g+l.force.y/l.mass*v,l.positionPrev.x=l.position.x,l.positionPrev.y=l.position.y,l.position.x+=l.velocity.x,l.position.y+=l.velocity.y,l.deltaTime=m,l.angularVelocity=(l.angle-l.anglePrev)*g*p+l.torque/l.inertia*v,l.anglePrev=l.angle,l.angle+=l.angularVelocity;for(var T=0;T<l.parts.length;T++){var _=l.parts[T];o.translate(_.vertices,l.velocity),T>0&&(_.position.x+=l.velocity.x,_.position.y+=l.velocity.y),l.angularVelocity!==0&&(o.rotate(_.vertices,l.angularVelocity,l.position),d.rotate(_.axes,l.angularVelocity),T>0&&a.rotateAbout(_.position,l.angularVelocity,l.position,_.position)),f.update(_.bounds,_.vertices,l.velocity)}},n.updateVelocities=function(l){var m=n._baseDelta/l.deltaTime,v=l.velocity;v.x=(l.position.x-l.positionPrev.x)*m,v.y=(l.position.y-l.positionPrev.y)*m,l.speed=Math.sqrt(v.x*v.x+v.y*v.y),l.angularVelocity=(l.angle-l.anglePrev)*m,l.angularSpeed=Math.abs(l.angularVelocity)},n.applyForce=function(l,m,v){var p={x:m.x-l.position.x,y:m.y-l.position.y};l.force.x+=v.x,l.force.y+=v.y,l.torque+=p.x*v.y-p.y*v.x},n._totalProperties=function(l){for(var m={mass:0,area:0,inertia:0,centre:{x:0,y:0}},v=l.parts.length===1?0:1;v<l.parts.length;v++){var p=l.parts[v],g=p.mass!==1/0?p.mass:1;m.mass+=g,m.area+=p.area,m.inertia+=p.inertia,m.centre=a.add(m.centre,a.mult(p.position,g))}return m.centre=a.div(m.centre,m.mass),m}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(0);(function(){n.on=function(a,c,u){for(var f=c.split(" "),d,h=0;h<f.length;h++)d=f[h],a.events=a.events||{},a.events[d]=a.events[d]||[],a.events[d].push(u);return u},n.off=function(a,c,u){if(!c){a.events={};return}typeof c=="function"&&(u=c,c=o.keys(a.events).join(" "));for(var f=c.split(" "),d=0;d<f.length;d++){var h=a.events[f[d]],l=[];if(u&&h)for(var m=0;m<h.length;m++)h[m]!==u&&l.push(h[m]);a.events[f[d]]=l}},n.trigger=function(a,c,u){var f,d,h,l,m=a.events;if(m&&o.keys(m).length>0){u||(u={}),f=c.split(" ");for(var v=0;v<f.length;v++)if(d=f[v],h=m[d],h){l=o.clone(u,!1),l.name=d,l.source=a;for(var p=0;p<h.length;p++)h[p].apply(a,[l])}}}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(5),a=r(0),c=r(1),u=r(4);(function(){n.create=function(f){return a.extend({id:a.nextId(),type:"composite",parent:null,isModified:!1,bodies:[],constraints:[],composites:[],label:"Composite",plugin:{},cache:{allBodies:null,allConstraints:null,allComposites:null}},f)},n.setModified=function(f,d,h,l){if(f.isModified=d,d&&f.cache&&(f.cache.allBodies=null,f.cache.allConstraints=null,f.cache.allComposites=null),h&&f.parent&&n.setModified(f.parent,d,h,l),l)for(var m=0;m<f.composites.length;m++){var v=f.composites[m];n.setModified(v,d,h,l)}},n.add=function(f,d){var h=[].concat(d);o.trigger(f,"beforeAdd",{object:d});for(var l=0;l<h.length;l++){var m=h[l];switch(m.type){case"body":if(m.parent!==m){a.warn("Composite.add: skipped adding a compound body part (you must add its parent instead)");break}n.addBody(f,m);break;case"constraint":n.addConstraint(f,m);break;case"composite":n.addComposite(f,m);break;case"mouseConstraint":n.addConstraint(f,m.constraint);break}}return o.trigger(f,"afterAdd",{object:d}),f},n.remove=function(f,d,h){var l=[].concat(d);o.trigger(f,"beforeRemove",{object:d});for(var m=0;m<l.length;m++){var v=l[m];switch(v.type){case"body":n.removeBody(f,v,h);break;case"constraint":n.removeConstraint(f,v,h);break;case"composite":n.removeComposite(f,v,h);break;case"mouseConstraint":n.removeConstraint(f,v.constraint);break}}return o.trigger(f,"afterRemove",{object:d}),f},n.addComposite=function(f,d){return f.composites.push(d),d.parent=f,n.setModified(f,!0,!0,!1),f},n.removeComposite=function(f,d,h){var l=a.indexOf(f.composites,d);if(l!==-1){var m=n.allBodies(d);n.removeCompositeAt(f,l);for(var v=0;v<m.length;v++)m[v].sleepCounter=0}if(h)for(var v=0;v<f.composites.length;v++)n.removeComposite(f.composites[v],d,!0);return f},n.removeCompositeAt=function(f,d){return f.composites.splice(d,1),n.setModified(f,!0,!0,!1),f},n.addBody=function(f,d){return f.bodies.push(d),n.setModified(f,!0,!0,!1),f},n.removeBody=function(f,d,h){var l=a.indexOf(f.bodies,d);if(l!==-1&&(n.removeBodyAt(f,l),d.sleepCounter=0),h)for(var m=0;m<f.composites.length;m++)n.removeBody(f.composites[m],d,!0);return f},n.removeBodyAt=function(f,d){return f.bodies.splice(d,1),n.setModified(f,!0,!0,!1),f},n.addConstraint=function(f,d){return f.constraints.push(d),n.setModified(f,!0,!0,!1),f},n.removeConstraint=function(f,d,h){var l=a.indexOf(f.constraints,d);if(l!==-1&&n.removeConstraintAt(f,l),h)for(var m=0;m<f.composites.length;m++)n.removeConstraint(f.composites[m],d,!0);return f},n.removeConstraintAt=function(f,d){return f.constraints.splice(d,1),n.setModified(f,!0,!0,!1),f},n.clear=function(f,d,h){if(h)for(var l=0;l<f.composites.length;l++)n.clear(f.composites[l],d,!0);return d?f.bodies=f.bodies.filter(function(m){return m.isStatic}):f.bodies.length=0,f.constraints.length=0,f.composites.length=0,n.setModified(f,!0,!0,!1),f},n.allBodies=function(f){if(f.cache&&f.cache.allBodies)return f.cache.allBodies;for(var d=[].concat(f.bodies),h=0;h<f.composites.length;h++)d=d.concat(n.allBodies(f.composites[h]));return f.cache&&(f.cache.allBodies=d),d},n.allConstraints=function(f){if(f.cache&&f.cache.allConstraints)return f.cache.allConstraints;for(var d=[].concat(f.constraints),h=0;h<f.composites.length;h++)d=d.concat(n.allConstraints(f.composites[h]));return f.cache&&(f.cache.allConstraints=d),d},n.allComposites=function(f){if(f.cache&&f.cache.allComposites)return f.cache.allComposites;for(var d=[].concat(f.composites),h=0;h<f.composites.length;h++)d=d.concat(n.allComposites(f.composites[h]));return f.cache&&(f.cache.allComposites=d),d},n.get=function(f,d,h){var l,m;switch(h){case"body":l=n.allBodies(f);break;case"constraint":l=n.allConstraints(f);break;case"composite":l=n.allComposites(f).concat(f);break}return l?(m=l.filter(function(v){return v.id.toString()===d.toString()}),m.length===0?null:m[0]):null},n.move=function(f,d,h){return n.remove(f,d),n.add(h,d),f},n.rebase=function(f){for(var d=n.allBodies(f).concat(n.allConstraints(f)).concat(n.allComposites(f)),h=0;h<d.length;h++)d[h].id=a.nextId();return f},n.translate=function(f,d,h){for(var l=h?n.allBodies(f):f.bodies,m=0;m<l.length;m++)u.translate(l[m],d);return f},n.rotate=function(f,d,h,l){for(var m=Math.cos(d),v=Math.sin(d),p=l?n.allBodies(f):f.bodies,g=0;g<p.length;g++){var A=p[g],w=A.position.x-h.x,T=A.position.y-h.y;u.setPosition(A,{x:h.x+(w*m-T*v),y:h.y+(w*v+T*m)}),u.rotate(A,d)}return f},n.scale=function(f,d,h,l,m){for(var v=m?n.allBodies(f):f.bodies,p=0;p<v.length;p++){var g=v[p],A=g.position.x-l.x,w=g.position.y-l.y;u.setPosition(g,{x:l.x+A*d,y:l.y+w*h}),u.scale(g,d,h)}return f},n.bounds=function(f){for(var d=n.allBodies(f),h=[],l=0;l<d.length;l+=1){var m=d[l];h.push(m.bounds.min,m.bounds.max)}return c.create(h)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(4),a=r(5),c=r(0);(function(){n._motionWakeThreshold=.18,n._motionSleepThreshold=.08,n._minBias=.9,n.update=function(u,f){for(var d=f/c._baseDelta,h=n._motionSleepThreshold,l=0;l<u.length;l++){var m=u[l],v=o.getSpeed(m),p=o.getAngularSpeed(m),g=v*v+p*p;if(m.force.x!==0||m.force.y!==0){n.set(m,!1);continue}var A=Math.min(m.motion,g),w=Math.max(m.motion,g);m.motion=n._minBias*A+(1-n._minBias)*w,m.sleepThreshold>0&&m.motion<h?(m.sleepCounter+=1,m.sleepCounter>=m.sleepThreshold/d&&n.set(m,!0)):m.sleepCounter>0&&(m.sleepCounter-=1)}},n.afterCollisions=function(u){for(var f=n._motionSleepThreshold,d=0;d<u.length;d++){var h=u[d];if(h.isActive){var l=h.collision,m=l.bodyA.parent,v=l.bodyB.parent;if(!(m.isSleeping&&v.isSleeping||m.isStatic||v.isStatic)&&(m.isSleeping||v.isSleeping)){var p=m.isSleeping&&!m.isStatic?m:v,g=p===m?v:m;!p.isStatic&&g.motion>f&&n.set(p,!1)}}}},n.set=function(u,f){var d=u.isSleeping;f?(u.isSleeping=!0,u.sleepCounter=u.sleepThreshold,u.positionImpulse.x=0,u.positionImpulse.y=0,u.positionPrev.x=u.position.x,u.positionPrev.y=u.position.y,u.anglePrev=u.angle,u.speed=0,u.angularSpeed=0,u.motion=0,d||a.trigger(u,"sleepStart")):(u.isSleeping=!1,u.sleepCounter=0,d&&a.trigger(u,"sleepEnd"))}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(3),a=r(9);(function(){var c=[],u={overlap:0,axis:null},f={overlap:0,axis:null};n.create=function(d,h){return{pair:null,collided:!1,bodyA:d,bodyB:h,parentA:d.parent,parentB:h.parent,depth:0,normal:{x:0,y:0},tangent:{x:0,y:0},penetration:{x:0,y:0},supports:[null,null],supportCount:0}},n.collides=function(d,h,l){if(n._overlapAxes(u,d.vertices,h.vertices,d.axes),u.overlap<=0||(n._overlapAxes(f,h.vertices,d.vertices,h.axes),f.overlap<=0))return null;var m=l&&l.table[a.id(d,h)],v;m?v=m.collision:(v=n.create(d,h),v.collided=!0,v.bodyA=d.id<h.id?d:h,v.bodyB=d.id<h.id?h:d,v.parentA=v.bodyA.parent,v.parentB=v.bodyB.parent),d=v.bodyA,h=v.bodyB;var p;u.overlap<f.overlap?p=u:p=f;var g=v.normal,A=v.tangent,w=v.penetration,T=v.supports,_=p.overlap,y=p.axis,S=y.x,E=y.y,x=h.position.x-d.position.x,M=h.position.y-d.position.y;S*x+E*M>=0&&(S=-S,E=-E),g.x=S,g.y=E,A.x=-E,A.y=S,w.x=S*_,w.y=E*_,v.depth=_;var b=n._findSupports(d,h,g,1),R=0;if(o.contains(d.vertices,b[0])&&(T[R++]=b[0]),o.contains(d.vertices,b[1])&&(T[R++]=b[1]),R<2){var I=n._findSupports(h,d,g,-1);o.contains(h.vertices,I[0])&&(T[R++]=I[0]),R<2&&o.contains(h.vertices,I[1])&&(T[R++]=I[1])}return R===0&&(T[R++]=b[0]),v.supportCount=R,v},n._overlapAxes=function(d,h,l,m){var v=h.length,p=l.length,g=h[0].x,A=h[0].y,w=l[0].x,T=l[0].y,_=m.length,y=Number.MAX_VALUE,S=0,E,x,M,b,R,I;for(R=0;R<_;R++){var V=m[R],N=V.x,z=V.y,F=g*N+A*z,D=w*N+T*z,L=F,H=D;for(I=1;I<v;I+=1)b=h[I].x*N+h[I].y*z,b>L?L=b:b<F&&(F=b);for(I=1;I<p;I+=1)b=l[I].x*N+l[I].y*z,b>H?H=b:b<D&&(D=b);if(x=L-D,M=H-F,E=x<M?x:M,E<y&&(y=E,S=R,E<=0))break}d.axis=m[S],d.overlap=y},n._findSupports=function(d,h,l,m){var v=h.vertices,p=v.length,g=d.position.x,A=d.position.y,w=l.x*m,T=l.y*m,_=v[0],y=_,S=w*(g-y.x)+T*(A-y.y),E,x,M;for(M=1;M<p;M+=1)y=v[M],x=w*(g-y.x)+T*(A-y.y),x<S&&(S=x,_=y);return E=v[(p+_.index-1)%p],S=w*(g-E.x)+T*(A-E.y),y=v[(_.index+1)%p],w*(g-y.x)+T*(A-y.y)<S?(c[0]=_,c[1]=y,c):(c[0]=_,c[1]=E,c)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(16);(function(){n.create=function(a,c){var u=a.bodyA,f=a.bodyB,d={id:n.id(u,f),bodyA:u,bodyB:f,collision:a,contacts:[o.create(),o.create()],contactCount:0,separation:0,isActive:!0,isSensor:u.isSensor||f.isSensor,timeCreated:c,timeUpdated:c,inverseMass:0,friction:0,frictionStatic:0,restitution:0,slop:0};return n.update(d,a,c),d},n.update=function(a,c,u){var f=c.supports,d=c.supportCount,h=a.contacts,l=c.parentA,m=c.parentB;a.isActive=!0,a.timeUpdated=u,a.collision=c,a.separation=c.depth,a.inverseMass=l.inverseMass+m.inverseMass,a.friction=l.friction<m.friction?l.friction:m.friction,a.frictionStatic=l.frictionStatic>m.frictionStatic?l.frictionStatic:m.frictionStatic,a.restitution=l.restitution>m.restitution?l.restitution:m.restitution,a.slop=l.slop>m.slop?l.slop:m.slop,a.contactCount=d,c.pair=a;var v=f[0],p=h[0],g=f[1],A=h[1];(A.vertex===v||p.vertex===g)&&(h[1]=p,h[0]=p=A,A=h[1]),p.vertex=v,A.vertex=g},n.setActive=function(a,c,u){c?(a.isActive=!0,a.timeUpdated=u):(a.isActive=!1,a.contactCount=0)},n.id=function(a,c){return a.id<c.id?a.id.toString(36)+":"+c.id.toString(36):c.id.toString(36)+":"+a.id.toString(36)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(3),a=r(2),c=r(7),u=r(1),f=r(11),d=r(0);(function(){n._warming=.4,n._torqueDampen=1,n._minLength=1e-6,n.create=function(h){var l=h;l.bodyA&&!l.pointA&&(l.pointA={x:0,y:0}),l.bodyB&&!l.pointB&&(l.pointB={x:0,y:0});var m=l.bodyA?a.add(l.bodyA.position,l.pointA):l.pointA,v=l.bodyB?a.add(l.bodyB.position,l.pointB):l.pointB,p=a.magnitude(a.sub(m,v));l.length=typeof l.length<"u"?l.length:p,l.id=l.id||d.nextId(),l.label=l.label||"Constraint",l.type="constraint",l.stiffness=l.stiffness||(l.length>0?1:.7),l.damping=l.damping||0,l.angularStiffness=l.angularStiffness||0,l.angleA=l.bodyA?l.bodyA.angle:l.angleA,l.angleB=l.bodyB?l.bodyB.angle:l.angleB,l.plugin={};var g={visible:!0,lineWidth:2,strokeStyle:"#ffffff",type:"line",anchors:!0};return l.length===0&&l.stiffness>.1?(g.type="pin",g.anchors=!1):l.stiffness<.9&&(g.type="spring"),l.render=d.extend(g,l.render),l},n.preSolveAll=function(h){for(var l=0;l<h.length;l+=1){var m=h[l],v=m.constraintImpulse;m.isStatic||v.x===0&&v.y===0&&v.angle===0||(m.position.x+=v.x,m.position.y+=v.y,m.angle+=v.angle)}},n.solveAll=function(h,l){for(var m=d.clamp(l/d._baseDelta,0,1),v=0;v<h.length;v+=1){var p=h[v],g=!p.bodyA||p.bodyA&&p.bodyA.isStatic,A=!p.bodyB||p.bodyB&&p.bodyB.isStatic;(g||A)&&n.solve(h[v],m)}for(v=0;v<h.length;v+=1)p=h[v],g=!p.bodyA||p.bodyA&&p.bodyA.isStatic,A=!p.bodyB||p.bodyB&&p.bodyB.isStatic,!g&&!A&&n.solve(h[v],m)},n.solve=function(h,l){var m=h.bodyA,v=h.bodyB,p=h.pointA,g=h.pointB;if(!(!m&&!v)){m&&!m.isStatic&&(a.rotate(p,m.angle-h.angleA,p),h.angleA=m.angle),v&&!v.isStatic&&(a.rotate(g,v.angle-h.angleB,g),h.angleB=v.angle);var A=p,w=g;if(m&&(A=a.add(m.position,p)),v&&(w=a.add(v.position,g)),!(!A||!w)){var T=a.sub(A,w),_=a.magnitude(T);_<n._minLength&&(_=n._minLength);var y=(_-h.length)/_,S=h.stiffness>=1||h.length===0,E=S?h.stiffness*l:h.stiffness*l*l,x=h.damping*l,M=a.mult(T,y*E),b=(m?m.inverseMass:0)+(v?v.inverseMass:0),R=(m?m.inverseInertia:0)+(v?v.inverseInertia:0),I=b+R,V,N,z,F,D;if(x>0){var L=a.create();z=a.div(T,_),D=a.sub(v&&a.sub(v.position,v.positionPrev)||L,m&&a.sub(m.position,m.positionPrev)||L),F=a.dot(z,D)}m&&!m.isStatic&&(N=m.inverseMass/b,m.constraintImpulse.x-=M.x*N,m.constraintImpulse.y-=M.y*N,m.position.x-=M.x*N,m.position.y-=M.y*N,x>0&&(m.positionPrev.x-=x*z.x*F*N,m.positionPrev.y-=x*z.y*F*N),V=a.cross(p,M)/I*n._torqueDampen*m.inverseInertia*(1-h.angularStiffness),m.constraintImpulse.angle-=V,m.angle-=V),v&&!v.isStatic&&(N=v.inverseMass/b,v.constraintImpulse.x+=M.x*N,v.constraintImpulse.y+=M.y*N,v.position.x+=M.x*N,v.position.y+=M.y*N,x>0&&(v.positionPrev.x+=x*z.x*F*N,v.positionPrev.y+=x*z.y*F*N),V=a.cross(g,M)/I*n._torqueDampen*v.inverseInertia*(1-h.angularStiffness),v.constraintImpulse.angle+=V,v.angle+=V)}}},n.postSolveAll=function(h){for(var l=0;l<h.length;l++){var m=h[l],v=m.constraintImpulse;if(!(m.isStatic||v.x===0&&v.y===0&&v.angle===0)){c.set(m,!1);for(var p=0;p<m.parts.length;p++){var g=m.parts[p];o.translate(g.vertices,v),p>0&&(g.position.x+=v.x,g.position.y+=v.y),v.angle!==0&&(o.rotate(g.vertices,v.angle,m.position),f.rotate(g.axes,v.angle),p>0&&a.rotateAbout(g.position,v.angle,m.position,g.position)),u.update(g.bounds,g.vertices,m.velocity)}v.angle*=n._warming,v.x*=n._warming,v.y*=n._warming}}},n.pointAWorld=function(h){return{x:(h.bodyA?h.bodyA.position.x:0)+(h.pointA?h.pointA.x:0),y:(h.bodyA?h.bodyA.position.y:0)+(h.pointA?h.pointA.y:0)}},n.pointBWorld=function(h){return{x:(h.bodyB?h.bodyB.position.x:0)+(h.pointB?h.pointB.x:0),y:(h.bodyB?h.bodyB.position.y:0)+(h.pointB?h.pointB.y:0)}},n.currentLength=function(h){var l=(h.bodyA?h.bodyA.position.x:0)+(h.pointA?h.pointA.x:0),m=(h.bodyA?h.bodyA.position.y:0)+(h.pointA?h.pointA.y:0),v=(h.bodyB?h.bodyB.position.x:0)+(h.pointB?h.pointB.x:0),p=(h.bodyB?h.bodyB.position.y:0)+(h.pointB?h.pointB.y:0),g=l-v,A=m-p;return Math.sqrt(g*g+A*A)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(2),a=r(0);(function(){n.fromVertices=function(c){for(var u={},f=0;f<c.length;f++){var d=(f+1)%c.length,h=o.normalise({x:c[d].y-c[f].y,y:c[f].x-c[d].x}),l=h.y===0?1/0:h.x/h.y;l=l.toFixed(3).toString(),u[l]=h}return a.values(u)},n.rotate=function(c,u){if(u!==0)for(var f=Math.cos(u),d=Math.sin(u),h=0;h<c.length;h++){var l=c[h],m;m=l.x*f-l.y*d,l.y=l.x*d+l.y*f,l.x=m}}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(3),a=r(0),c=r(4),u=r(1),f=r(2);(function(){n.rectangle=function(d,h,l,m,v){v=v||{};var p={label:"Rectangle Body",position:{x:d,y:h},vertices:o.fromPath("L 0 0 L "+l+" 0 L "+l+" "+m+" L 0 "+m)};if(v.chamfer){var g=v.chamfer;p.vertices=o.chamfer(p.vertices,g.radius,g.quality,g.qualityMin,g.qualityMax),delete v.chamfer}return c.create(a.extend({},p,v))},n.trapezoid=function(d,h,l,m,v,p){p=p||{},v>=1&&a.warn("Bodies.trapezoid: slope parameter must be < 1."),v*=.5;var g=(1-v*2)*l,A=l*v,w=A+g,T=w+A,_;v<.5?_="L 0 0 L "+A+" "+-m+" L "+w+" "+-m+" L "+T+" 0":_="L 0 0 L "+w+" "+-m+" L "+T+" 0";var y={label:"Trapezoid Body",position:{x:d,y:h},vertices:o.fromPath(_)};if(p.chamfer){var S=p.chamfer;y.vertices=o.chamfer(y.vertices,S.radius,S.quality,S.qualityMin,S.qualityMax),delete p.chamfer}return c.create(a.extend({},y,p))},n.circle=function(d,h,l,m,v){m=m||{};var p={label:"Circle Body",circleRadius:l};v=v||25;var g=Math.ceil(Math.max(10,Math.min(v,l)));return g%2===1&&(g+=1),n.polygon(d,h,g,l,a.extend({},p,m))},n.polygon=function(d,h,l,m,v){if(v=v||{},l<3)return n.circle(d,h,m,v);for(var p=2*Math.PI/l,g="",A=p*.5,w=0;w<l;w+=1){var T=A+w*p,_=Math.cos(T)*m,y=Math.sin(T)*m;g+="L "+_.toFixed(3)+" "+y.toFixed(3)+" "}var S={label:"Polygon Body",position:{x:d,y:h},vertices:o.fromPath(g)};if(v.chamfer){var E=v.chamfer;S.vertices=o.chamfer(S.vertices,E.radius,E.quality,E.qualityMin,E.qualityMax),delete v.chamfer}return c.create(a.extend({},S,v))},n.fromVertices=function(d,h,l,m,v,p,g,A){var w=a.getDecomp(),T,_,y,S,E,x,M,b,R,I,V;for(T=!!(w&&w.quickDecomp),m=m||{},y=[],v=typeof v<"u"?v:!1,p=typeof p<"u"?p:.01,g=typeof g<"u"?g:10,A=typeof A<"u"?A:.01,a.isArray(l[0])||(l=[l]),I=0;I<l.length;I+=1)if(x=l[I],S=o.isConvex(x),E=!S,E&&!T&&a.warnOnce("Bodies.fromVertices: Install the 'poly-decomp' library and use Common.setDecomp or provide 'decomp' as a global to decompose concave vertices."),S||!T)S?x=o.clockwiseSort(x):x=o.hull(x),y.push({position:{x:d,y:h},vertices:x});else{var N=x.map(function(Y){return[Y.x,Y.y]});w.makeCCW(N),p!==!1&&w.removeCollinearPoints(N,p),A!==!1&&w.removeDuplicatePoints&&w.removeDuplicatePoints(N,A);var z=w.quickDecomp(N);for(M=0;M<z.length;M++){var F=z[M],D=F.map(function(Y){return{x:Y[0],y:Y[1]}});g>0&&o.area(D)<g||y.push({position:o.centre(D),vertices:D})}}for(M=0;M<y.length;M++)y[M]=c.create(a.extend(y[M],m));if(v){var L=5;for(M=0;M<y.length;M++){var H=y[M];for(b=M+1;b<y.length;b++){var O=y[b];if(u.overlaps(H.bounds,O.bounds)){var X=H.vertices,ee=O.vertices;for(R=0;R<H.vertices.length;R++)for(V=0;V<O.vertices.length;V++){var fe=f.magnitudeSquared(f.sub(X[(R+1)%X.length],ee[V])),se=f.magnitudeSquared(f.sub(X[R],ee[(V+1)%ee.length]));fe<L&&se<L&&(X[R].isInternal=!0,ee[V].isInternal=!0)}}}}}return y.length>1?(_=c.create(a.extend({parts:y.slice(0)},m)),c.setPosition(_,{x:d,y:h}),_):y[0]}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(0),a=r(8);(function(){n.create=function(c){var u={bodies:[],collisions:[],pairs:null};return o.extend(u,c)},n.setBodies=function(c,u){c.bodies=u.slice(0)},n.clear=function(c){c.bodies=[],c.collisions=[]},n.collisions=function(c){var u=c.pairs,f=c.bodies,d=f.length,h=n.canCollide,l=a.collides,m=c.collisions,v=0,p,g;for(f.sort(n._compareBoundsX),p=0;p<d;p++){var A=f[p],w=A.bounds,T=A.bounds.max.x,_=A.bounds.max.y,y=A.bounds.min.y,S=A.isStatic||A.isSleeping,E=A.parts.length,x=E===1;for(g=p+1;g<d;g++){var M=f[g],b=M.bounds;if(b.min.x>T)break;if(!(_<b.min.y||y>b.max.y)&&!(S&&(M.isStatic||M.isSleeping))&&h(A.collisionFilter,M.collisionFilter)){var R=M.parts.length;if(x&&R===1){var I=l(A,M,u);I&&(m[v++]=I)}else for(var V=E>1?1:0,N=R>1?1:0,z=V;z<E;z++)for(var F=A.parts[z],w=F.bounds,D=N;D<R;D++){var L=M.parts[D],b=L.bounds;if(!(w.min.x>b.max.x||w.max.x<b.min.x||w.max.y<b.min.y||w.min.y>b.max.y)){var I=l(F,L,u);I&&(m[v++]=I)}}}}}return m.length!==v&&(m.length=v),m},n.canCollide=function(c,u){return c.group===u.group&&c.group!==0?c.group>0:(c.mask&u.category)!==0&&(u.mask&c.category)!==0},n._compareBoundsX=function(c,u){return c.bounds.min.x-u.bounds.min.x}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(0);(function(){n.create=function(a){var c={};return a||o.log("Mouse.create: element was undefined, defaulting to document.body","warn"),c.element=a||document.body,c.absolute={x:0,y:0},c.position={x:0,y:0},c.mousedownPosition={x:0,y:0},c.mouseupPosition={x:0,y:0},c.offset={x:0,y:0},c.scale={x:1,y:1},c.wheelDelta=0,c.button=-1,c.pixelRatio=parseInt(c.element.getAttribute("data-pixel-ratio"),10)||1,c.sourceEvents={mousemove:null,mousedown:null,mouseup:null,mousewheel:null},c.mousemove=function(u){var f=n._getRelativeMousePosition(u,c.element,c.pixelRatio),d=u.changedTouches;d&&(c.button=0,u.preventDefault()),c.absolute.x=f.x,c.absolute.y=f.y,c.position.x=c.absolute.x*c.scale.x+c.offset.x,c.position.y=c.absolute.y*c.scale.y+c.offset.y,c.sourceEvents.mousemove=u},c.mousedown=function(u){var f=n._getRelativeMousePosition(u,c.element,c.pixelRatio),d=u.changedTouches;d?(c.button=0,u.preventDefault()):c.button=u.button,c.absolute.x=f.x,c.absolute.y=f.y,c.position.x=c.absolute.x*c.scale.x+c.offset.x,c.position.y=c.absolute.y*c.scale.y+c.offset.y,c.mousedownPosition.x=c.position.x,c.mousedownPosition.y=c.position.y,c.sourceEvents.mousedown=u},c.mouseup=function(u){var f=n._getRelativeMousePosition(u,c.element,c.pixelRatio),d=u.changedTouches;d&&u.preventDefault(),c.button=-1,c.absolute.x=f.x,c.absolute.y=f.y,c.position.x=c.absolute.x*c.scale.x+c.offset.x,c.position.y=c.absolute.y*c.scale.y+c.offset.y,c.mouseupPosition.x=c.position.x,c.mouseupPosition.y=c.position.y,c.sourceEvents.mouseup=u},c.mousewheel=function(u){c.wheelDelta=Math.max(-1,Math.min(1,u.wheelDelta||-u.detail)),u.preventDefault(),c.sourceEvents.mousewheel=u},n.setElement(c,c.element),c},n.setElement=function(a,c){a.element=c,c.addEventListener("mousemove",a.mousemove,{passive:!0}),c.addEventListener("mousedown",a.mousedown,{passive:!0}),c.addEventListener("mouseup",a.mouseup,{passive:!0}),c.addEventListener("wheel",a.mousewheel,{passive:!1}),c.addEventListener("touchmove",a.mousemove,{passive:!1}),c.addEventListener("touchstart",a.mousedown,{passive:!1}),c.addEventListener("touchend",a.mouseup,{passive:!1})},n.clearSourceEvents=function(a){a.sourceEvents.mousemove=null,a.sourceEvents.mousedown=null,a.sourceEvents.mouseup=null,a.sourceEvents.mousewheel=null,a.wheelDelta=0},n.setOffset=function(a,c){a.offset.x=c.x,a.offset.y=c.y,a.position.x=a.absolute.x*a.scale.x+a.offset.x,a.position.y=a.absolute.y*a.scale.y+a.offset.y},n.setScale=function(a,c){a.scale.x=c.x,a.scale.y=c.y,a.position.x=a.absolute.x*a.scale.x+a.offset.x,a.position.y=a.absolute.y*a.scale.y+a.offset.y},n._getRelativeMousePosition=function(a,c,u){var f=c.getBoundingClientRect(),d=document.documentElement||document.body.parentNode||document.body,h=window.pageXOffset!==void 0?window.pageXOffset:d.scrollLeft,l=window.pageYOffset!==void 0?window.pageYOffset:d.scrollTop,m=a.changedTouches,v,p;return m?(v=m[0].pageX-f.left-h,p=m[0].pageY-f.top-l):(v=a.pageX-f.left-h,p=a.pageY-f.top-l),{x:v/(c.clientWidth/(c.width||c.clientWidth)*u),y:p/(c.clientHeight/(c.height||c.clientHeight)*u)}}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(0);(function(){n._registry={},n.register=function(a){if(n.isPlugin(a)||o.warn("Plugin.register:",n.toString(a),"does not implement all required fields."),a.name in n._registry){var c=n._registry[a.name],u=n.versionParse(a.version).number,f=n.versionParse(c.version).number;u>f?(o.warn("Plugin.register:",n.toString(c),"was upgraded to",n.toString(a)),n._registry[a.name]=a):u<f?o.warn("Plugin.register:",n.toString(c),"can not be downgraded to",n.toString(a)):a!==c&&o.warn("Plugin.register:",n.toString(a),"is already registered to different plugin object")}else n._registry[a.name]=a;return a},n.resolve=function(a){return n._registry[n.dependencyParse(a).name]},n.toString=function(a){return typeof a=="string"?a:(a.name||"anonymous")+"@"+(a.version||a.range||"0.0.0")},n.isPlugin=function(a){return a&&a.name&&a.version&&a.install},n.isUsed=function(a,c){return a.used.indexOf(c)>-1},n.isFor=function(a,c){var u=a.for&&n.dependencyParse(a.for);return!a.for||c.name===u.name&&n.versionSatisfies(c.version,u.range)},n.use=function(a,c){if(a.uses=(a.uses||[]).concat(c||[]),a.uses.length===0){o.warn("Plugin.use:",n.toString(a),"does not specify any dependencies to install.");return}for(var u=n.dependencies(a),f=o.topologicalSort(u),d=[],h=0;h<f.length;h+=1)if(f[h]!==a.name){var l=n.resolve(f[h]);if(!l){d.push("❌ "+f[h]);continue}n.isUsed(a,l.name)||(n.isFor(l,a)||(o.warn("Plugin.use:",n.toString(l),"is for",l.for,"but installed on",n.toString(a)+"."),l._warned=!0),l.install?l.install(a):(o.warn("Plugin.use:",n.toString(l),"does not specify an install function."),l._warned=!0),l._warned?(d.push("🔶 "+n.toString(l)),delete l._warned):d.push("✅ "+n.toString(l)),a.used.push(l.name))}d.length>0&&o.info(d.join("  "))},n.dependencies=function(a,c){var u=n.dependencyParse(a),f=u.name;if(c=c||{},!(f in c)){a=n.resolve(a)||a,c[f]=o.map(a.uses||[],function(h){n.isPlugin(h)&&n.register(h);var l=n.dependencyParse(h),m=n.resolve(h);return m&&!n.versionSatisfies(m.version,l.range)?(o.warn("Plugin.dependencies:",n.toString(m),"does not satisfy",n.toString(l),"used by",n.toString(u)+"."),m._warned=!0,a._warned=!0):m||(o.warn("Plugin.dependencies:",n.toString(h),"used by",n.toString(u),"could not be resolved."),a._warned=!0),l.name});for(var d=0;d<c[f].length;d+=1)n.dependencies(c[f][d],c);return c}},n.dependencyParse=function(a){if(o.isString(a)){var c=/^[\w-]+(@(\*|[\^~]?\d+\.\d+\.\d+(-[0-9A-Za-z-+]+)?))?$/;return c.test(a)||o.warn("Plugin.dependencyParse:",a,"is not a valid dependency string."),{name:a.split("@")[0],range:a.split("@")[1]||"*"}}return{name:a.name,range:a.range||a.version}},n.versionParse=function(a){var c=/^(\*)|(\^|~|>=|>)?\s*((\d+)\.(\d+)\.(\d+))(-[0-9A-Za-z-+]+)?$/;c.test(a)||o.warn("Plugin.versionParse:",a,"is not a valid version or range.");var u=c.exec(a),f=Number(u[4]),d=Number(u[5]),h=Number(u[6]);return{isRange:!!(u[1]||u[2]),version:u[3],range:a,operator:u[1]||u[2]||"",major:f,minor:d,patch:h,parts:[f,d,h],prerelease:u[7],number:f*1e8+d*1e4+h}},n.versionSatisfies=function(a,c){c=c||"*";var u=n.versionParse(c),f=n.versionParse(a);if(u.isRange){if(u.operator==="*"||a==="*")return!0;if(u.operator===">")return f.number>u.number;if(u.operator===">=")return f.number>=u.number;if(u.operator==="~")return f.major===u.major&&f.minor===u.minor&&f.patch>=u.patch;if(u.operator==="^")return u.major>0?f.major===u.major&&f.number>=u.number:u.minor>0?f.minor===u.minor&&f.patch>=u.patch:f.patch===u.patch}return a===c||a==="*"}})()}),(function(t,i){var r={};t.exports=r,(function(){r.create=function(n){return{vertex:n,normalImpulse:0,tangentImpulse:0}}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(7),a=r(18),c=r(13),u=r(19),f=r(5),d=r(6),h=r(10),l=r(0),m=r(4);(function(){n._deltaMax=1e3/60,n.create=function(v){v=v||{};var p={positionIterations:6,velocityIterations:4,constraintIterations:2,enableSleeping:!1,events:[],plugin:{},gravity:{x:0,y:1,scale:.001},timing:{timestamp:0,timeScale:1,lastDelta:0,lastElapsed:0,lastUpdatesPerFrame:0}},g=l.extend(p,v);return g.world=v.world||d.create({label:"World"}),g.pairs=v.pairs||u.create(),g.detector=v.detector||c.create(),g.detector.pairs=g.pairs,g.grid={buckets:[]},g.world.gravity=g.gravity,g.broadphase=g.grid,g.metrics={},g},n.update=function(v,p){var g=l.now(),A=v.world,w=v.detector,T=v.pairs,_=v.timing,y=_.timestamp,S;p>n._deltaMax&&l.warnOnce("Matter.Engine.update: delta argument is recommended to be less than or equal to",n._deltaMax.toFixed(3),"ms."),p=typeof p<"u"?p:l._baseDelta,p*=_.timeScale,_.timestamp+=p,_.lastDelta=p;var E={timestamp:_.timestamp,delta:p};f.trigger(v,"beforeUpdate",E);var x=d.allBodies(A),M=d.allConstraints(A);for(A.isModified&&(c.setBodies(w,x),d.setModified(A,!1,!1,!0)),v.enableSleeping&&o.update(x,p),n._bodiesApplyGravity(x,v.gravity),p>0&&n._bodiesUpdate(x,p),f.trigger(v,"beforeSolve",E),h.preSolveAll(x),S=0;S<v.constraintIterations;S++)h.solveAll(M,p);h.postSolveAll(x);var b=c.collisions(w);u.update(T,b,y),v.enableSleeping&&o.afterCollisions(T.list),T.collisionStart.length>0&&f.trigger(v,"collisionStart",{pairs:T.collisionStart,timestamp:_.timestamp,delta:p});var R=l.clamp(20/v.positionIterations,0,1);for(a.preSolvePosition(T.list),S=0;S<v.positionIterations;S++)a.solvePosition(T.list,p,R);for(a.postSolvePosition(x),h.preSolveAll(x),S=0;S<v.constraintIterations;S++)h.solveAll(M,p);for(h.postSolveAll(x),a.preSolveVelocity(T.list),S=0;S<v.velocityIterations;S++)a.solveVelocity(T.list,p);return n._bodiesUpdateVelocities(x),T.collisionActive.length>0&&f.trigger(v,"collisionActive",{pairs:T.collisionActive,timestamp:_.timestamp,delta:p}),T.collisionEnd.length>0&&f.trigger(v,"collisionEnd",{pairs:T.collisionEnd,timestamp:_.timestamp,delta:p}),n._bodiesClearForces(x),f.trigger(v,"afterUpdate",E),v.timing.lastElapsed=l.now()-g,v},n.merge=function(v,p){if(l.extend(v,p),p.world){v.world=p.world,n.clear(v);for(var g=d.allBodies(v.world),A=0;A<g.length;A++){var w=g[A];o.set(w,!1),w.id=l.nextId()}}},n.clear=function(v){u.clear(v.pairs),c.clear(v.detector)},n._bodiesClearForces=function(v){for(var p=v.length,g=0;g<p;g++){var A=v[g];A.force.x=0,A.force.y=0,A.torque=0}},n._bodiesApplyGravity=function(v,p){var g=typeof p.scale<"u"?p.scale:.001,A=v.length;if(!(p.x===0&&p.y===0||g===0))for(var w=0;w<A;w++){var T=v[w];T.isStatic||T.isSleeping||(T.force.y+=T.mass*p.y*g,T.force.x+=T.mass*p.x*g)}},n._bodiesUpdate=function(v,p){for(var g=v.length,A=0;A<g;A++){var w=v[A];w.isStatic||w.isSleeping||m.update(w,p)}},n._bodiesUpdateVelocities=function(v){for(var p=v.length,g=0;g<p;g++)m.updateVelocities(v[g])}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(3),a=r(0),c=r(1);(function(){n._restingThresh=2,n._restingThreshTangent=Math.sqrt(6),n._positionDampen=.9,n._positionWarming=.8,n._frictionNormalMultiplier=5,n._frictionMaxStatic=Number.MAX_VALUE,n.preSolvePosition=function(u){var f,d,h,l=u.length;for(f=0;f<l;f++)d=u[f],d.isActive&&(h=d.contactCount,d.collision.parentA.totalContacts+=h,d.collision.parentB.totalContacts+=h)},n.solvePosition=function(u,f,d){var h,l,m,v,p,g,A,w,T=n._positionDampen*(d||1),_=a.clamp(f/a._baseDelta,0,1),y=u.length;for(h=0;h<y;h++)l=u[h],!(!l.isActive||l.isSensor)&&(m=l.collision,v=m.parentA,p=m.parentB,g=m.normal,l.separation=m.depth+g.x*(p.positionImpulse.x-v.positionImpulse.x)+g.y*(p.positionImpulse.y-v.positionImpulse.y));for(h=0;h<y;h++)l=u[h],!(!l.isActive||l.isSensor)&&(m=l.collision,v=m.parentA,p=m.parentB,g=m.normal,w=l.separation-l.slop*_,(v.isStatic||p.isStatic)&&(w*=2),v.isStatic||v.isSleeping||(A=T/v.totalContacts,v.positionImpulse.x+=g.x*w*A,v.positionImpulse.y+=g.y*w*A),p.isStatic||p.isSleeping||(A=T/p.totalContacts,p.positionImpulse.x-=g.x*w*A,p.positionImpulse.y-=g.y*w*A))},n.postSolvePosition=function(u){for(var f=n._positionWarming,d=u.length,h=o.translate,l=c.update,m=0;m<d;m++){var v=u[m],p=v.positionImpulse,g=p.x,A=p.y,w=v.velocity;if(v.totalContacts=0,g!==0||A!==0){for(var T=0;T<v.parts.length;T++){var _=v.parts[T];h(_.vertices,p),l(_.bounds,_.vertices,w),_.position.x+=g,_.position.y+=A}v.positionPrev.x+=g,v.positionPrev.y+=A,g*w.x+A*w.y<0?(p.x=0,p.y=0):(p.x*=f,p.y*=f)}}},n.preSolveVelocity=function(u){var f=u.length,d,h;for(d=0;d<f;d++){var l=u[d];if(!(!l.isActive||l.isSensor)){var m=l.contacts,v=l.contactCount,p=l.collision,g=p.parentA,A=p.parentB,w=p.normal,T=p.tangent;for(h=0;h<v;h++){var _=m[h],y=_.vertex,S=_.normalImpulse,E=_.tangentImpulse;if(S!==0||E!==0){var x=w.x*S+T.x*E,M=w.y*S+T.y*E;g.isStatic||g.isSleeping||(g.positionPrev.x+=x*g.inverseMass,g.positionPrev.y+=M*g.inverseMass,g.anglePrev+=g.inverseInertia*((y.x-g.position.x)*M-(y.y-g.position.y)*x)),A.isStatic||A.isSleeping||(A.positionPrev.x-=x*A.inverseMass,A.positionPrev.y-=M*A.inverseMass,A.anglePrev-=A.inverseInertia*((y.x-A.position.x)*M-(y.y-A.position.y)*x))}}}}},n.solveVelocity=function(u,f){var d=f/a._baseDelta,h=d*d,l=h*d,m=-n._restingThresh*d,v=n._restingThreshTangent,p=n._frictionNormalMultiplier*d,g=n._frictionMaxStatic,A=u.length,w,T,_,y;for(_=0;_<A;_++){var S=u[_];if(!(!S.isActive||S.isSensor)){var E=S.collision,x=E.parentA,M=E.parentB,b=E.normal.x,R=E.normal.y,I=E.tangent.x,V=E.tangent.y,N=S.inverseMass,z=S.friction*S.frictionStatic*p,F=S.contacts,D=S.contactCount,L=1/D,H=x.position.x-x.positionPrev.x,O=x.position.y-x.positionPrev.y,X=x.angle-x.anglePrev,ee=M.position.x-M.positionPrev.x,fe=M.position.y-M.positionPrev.y,se=M.angle-M.anglePrev;for(y=0;y<D;y++){var Y=F[y],J=Y.vertex,ne=J.x-x.position.x,me=J.y-x.position.y,ge=J.x-M.position.x,De=J.y-M.position.y,We=H-me*X,B=O+ne*X,de=ee-De*se,ue=fe+ge*se,ye=We-de,Se=B-ue,Ye=b*ye+R*Se,ve=I*ye+V*Se,Oe=S.separation+Ye,at=Math.min(Oe,1);at=Oe<0?0:at;var it=at*z;ve<-it||ve>it?(T=ve>0?ve:-ve,w=S.friction*(ve>0?1:-1)*l,w<-T?w=-T:w>T&&(w=T)):(w=ve,T=g);var U=ne*R-me*b,C=ge*R-De*b,q=L/(N+x.inverseInertia*U*U+M.inverseInertia*C*C),Q=(1+S.restitution)*Ye*q;if(w*=q,Ye<m)Y.normalImpulse=0;else{var ie=Y.normalImpulse;Y.normalImpulse+=Q,Y.normalImpulse>0&&(Y.normalImpulse=0),Q=Y.normalImpulse-ie}if(ve<-v||ve>v)Y.tangentImpulse=0;else{var j=Y.tangentImpulse;Y.tangentImpulse+=w,Y.tangentImpulse<-T&&(Y.tangentImpulse=-T),Y.tangentImpulse>T&&(Y.tangentImpulse=T),w=Y.tangentImpulse-j}var Ae=b*Q+I*w,ce=R*Q+V*w;x.isStatic||x.isSleeping||(x.positionPrev.x+=Ae*x.inverseMass,x.positionPrev.y+=ce*x.inverseMass,x.anglePrev+=(ne*ce-me*Ae)*x.inverseInertia),M.isStatic||M.isSleeping||(M.positionPrev.x-=Ae*M.inverseMass,M.positionPrev.y-=ce*M.inverseMass,M.anglePrev-=(ge*ce-De*Ae)*M.inverseInertia)}}}}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(9),a=r(0);(function(){n.create=function(c){return a.extend({table:{},list:[],collisionStart:[],collisionActive:[],collisionEnd:[]},c)},n.update=function(c,u,f){var d=o.update,h=o.create,l=o.setActive,m=c.table,v=c.list,p=v.length,g=p,A=c.collisionStart,w=c.collisionEnd,T=c.collisionActive,_=u.length,y=0,S=0,E=0,x,M,b;for(b=0;b<_;b++)x=u[b],M=x.pair,M?(M.isActive&&(T[E++]=M),d(M,x,f)):(M=h(x,f),m[M.id]=M,A[y++]=M,v[g++]=M);for(g=0,p=v.length,b=0;b<p;b++)M=v[b],M.timeUpdated>=f?v[g++]=M:(l(M,!1,f),M.collision.bodyA.sleepCounter>0&&M.collision.bodyB.sleepCounter>0?v[g++]=M:(w[S++]=M,delete m[M.id]));v.length!==g&&(v.length=g),A.length!==y&&(A.length=y),w.length!==S&&(w.length=S),T.length!==E&&(T.length=E)},n.clear=function(c){return c.table={},c.list.length=0,c.collisionStart.length=0,c.collisionActive.length=0,c.collisionEnd.length=0,c}})()}),(function(t,i,r){var n=t.exports=r(21);n.Axes=r(11),n.Bodies=r(12),n.Body=r(4),n.Bounds=r(1),n.Collision=r(8),n.Common=r(0),n.Composite=r(6),n.Composites=r(22),n.Constraint=r(10),n.Contact=r(16),n.Detector=r(13),n.Engine=r(17),n.Events=r(5),n.Grid=r(23),n.Mouse=r(14),n.MouseConstraint=r(24),n.Pair=r(9),n.Pairs=r(19),n.Plugin=r(15),n.Query=r(25),n.Render=r(26),n.Resolver=r(18),n.Runner=r(27),n.SAT=r(28),n.Sleeping=r(7),n.Svg=r(29),n.Vector=r(2),n.Vertices=r(3),n.World=r(30),n.Engine.run=n.Runner.run,n.Common.deprecated(n.Engine,"run","Engine.run ➤ use Matter.Runner.run(engine) instead")}),(function(t,i,r){var n={};t.exports=n;var o=r(15),a=r(0);(function(){n.name="matter-js",n.version="0.20.0",n.uses=[],n.used=[],n.use=function(){o.use(n,Array.prototype.slice.call(arguments))},n.before=function(c,u){return c=c.replace(/^Matter./,""),a.chainPathBefore(n,c,u)},n.after=function(c,u){return c=c.replace(/^Matter./,""),a.chainPathAfter(n,c,u)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(6),a=r(10),c=r(0),u=r(4),f=r(12),d=c.deprecated;(function(){n.stack=function(h,l,m,v,p,g,A){for(var w=o.create({label:"Stack"}),T=h,_=l,y,S=0,E=0;E<v;E++){for(var x=0,M=0;M<m;M++){var b=A(T,_,M,E,y,S);if(b){var R=b.bounds.max.y-b.bounds.min.y,I=b.bounds.max.x-b.bounds.min.x;R>x&&(x=R),u.translate(b,{x:I*.5,y:R*.5}),T=b.bounds.max.x+p,o.addBody(w,b),y=b,S+=1}else T+=p}_+=x+g,T=h}return w},n.chain=function(h,l,m,v,p,g){for(var A=h.bodies,w=1;w<A.length;w++){var T=A[w-1],_=A[w],y=T.bounds.max.y-T.bounds.min.y,S=T.bounds.max.x-T.bounds.min.x,E=_.bounds.max.y-_.bounds.min.y,x=_.bounds.max.x-_.bounds.min.x,M={bodyA:T,pointA:{x:S*l,y:y*m},bodyB:_,pointB:{x:x*v,y:E*p}},b=c.extend(M,g);o.addConstraint(h,a.create(b))}return h.label+=" Chain",h},n.mesh=function(h,l,m,v,p){var g=h.bodies,A,w,T,_,y;for(A=0;A<m;A++){for(w=1;w<l;w++)T=g[w-1+A*l],_=g[w+A*l],o.addConstraint(h,a.create(c.extend({bodyA:T,bodyB:_},p)));if(A>0)for(w=0;w<l;w++)T=g[w+(A-1)*l],_=g[w+A*l],o.addConstraint(h,a.create(c.extend({bodyA:T,bodyB:_},p))),v&&w>0&&(y=g[w-1+(A-1)*l],o.addConstraint(h,a.create(c.extend({bodyA:y,bodyB:_},p)))),v&&w<l-1&&(y=g[w+1+(A-1)*l],o.addConstraint(h,a.create(c.extend({bodyA:y,bodyB:_},p))))}return h.label+=" Mesh",h},n.pyramid=function(h,l,m,v,p,g,A){return n.stack(h,l,m,v,p,g,function(w,T,_,y,S,E){var x=Math.min(v,Math.ceil(m/2)),M=S?S.bounds.max.x-S.bounds.min.x:0;if(!(y>x)){y=x-y;var b=y,R=m-1-y;if(!(_<b||_>R)){E===1&&u.translate(S,{x:(_+(m%2===1?1:-1))*M,y:0});var I=S?_*M:0;return A(h+I+_*p,T,_,y,S,E)}}})},n.newtonsCradle=function(h,l,m,v,p){for(var g=o.create({label:"Newtons Cradle"}),A=0;A<m;A++){var w=1.9,T=f.circle(h+A*(v*w),l+p,v,{inertia:1/0,restitution:1,friction:0,frictionAir:1e-4,slop:1}),_=a.create({pointA:{x:h+A*(v*w),y:l},bodyB:T});o.addBody(g,T),o.addConstraint(g,_)}return g},d(n,"newtonsCradle","Composites.newtonsCradle ➤ moved to newtonsCradle example"),n.car=function(h,l,m,v,p){var g=u.nextGroup(!0),A=20,w=-m*.5+A,T=m*.5-A,_=0,y=o.create({label:"Car"}),S=f.rectangle(h,l,m,v,{collisionFilter:{group:g},chamfer:{radius:v*.5},density:2e-4}),E=f.circle(h+w,l+_,p,{collisionFilter:{group:g},friction:.8}),x=f.circle(h+T,l+_,p,{collisionFilter:{group:g},friction:.8}),M=a.create({bodyB:S,pointB:{x:w,y:_},bodyA:E,stiffness:1,length:0}),b=a.create({bodyB:S,pointB:{x:T,y:_},bodyA:x,stiffness:1,length:0});return o.addBody(y,S),o.addBody(y,E),o.addBody(y,x),o.addConstraint(y,M),o.addConstraint(y,b),y},d(n,"car","Composites.car ➤ moved to car example"),n.softBody=function(h,l,m,v,p,g,A,w,T,_){T=c.extend({inertia:1/0},T),_=c.extend({stiffness:.2,render:{type:"line",anchors:!1}},_);var y=n.stack(h,l,m,v,p,g,function(S,E){return f.circle(S,E,w,T)});return n.mesh(y,m,v,A,_),y.label="Soft Body",y},d(n,"softBody","Composites.softBody ➤ moved to softBody and cloth examples")})()}),(function(t,i,r){var n={};t.exports=n;var o=r(9),a=r(0),c=a.deprecated;(function(){n.create=function(u){var f={buckets:{},pairs:{},pairsList:[],bucketWidth:48,bucketHeight:48};return a.extend(f,u)},n.update=function(u,f,d,h){var l,m,v,p=d.world,g=u.buckets,A,w,T=!1;for(l=0;l<f.length;l++){var _=f[l];if(!(_.isSleeping&&!h)&&!(p.bounds&&(_.bounds.max.x<p.bounds.min.x||_.bounds.min.x>p.bounds.max.x||_.bounds.max.y<p.bounds.min.y||_.bounds.min.y>p.bounds.max.y))){var y=n._getRegion(u,_);if(!_.region||y.id!==_.region.id||h){(!_.region||h)&&(_.region=y);var S=n._regionUnion(y,_.region);for(m=S.startCol;m<=S.endCol;m++)for(v=S.startRow;v<=S.endRow;v++){w=n._getBucketId(m,v),A=g[w];var E=m>=y.startCol&&m<=y.endCol&&v>=y.startRow&&v<=y.endRow,x=m>=_.region.startCol&&m<=_.region.endCol&&v>=_.region.startRow&&v<=_.region.endRow;!E&&x&&x&&A&&n._bucketRemoveBody(u,A,_),(_.region===y||E&&!x||h)&&(A||(A=n._createBucket(g,w)),n._bucketAddBody(u,A,_))}_.region=y,T=!0}}}T&&(u.pairsList=n._createActivePairsList(u))},c(n,"update","Grid.update ➤ replaced by Matter.Detector"),n.clear=function(u){u.buckets={},u.pairs={},u.pairsList=[]},c(n,"clear","Grid.clear ➤ replaced by Matter.Detector"),n._regionUnion=function(u,f){var d=Math.min(u.startCol,f.startCol),h=Math.max(u.endCol,f.endCol),l=Math.min(u.startRow,f.startRow),m=Math.max(u.endRow,f.endRow);return n._createRegion(d,h,l,m)},n._getRegion=function(u,f){var d=f.bounds,h=Math.floor(d.min.x/u.bucketWidth),l=Math.floor(d.max.x/u.bucketWidth),m=Math.floor(d.min.y/u.bucketHeight),v=Math.floor(d.max.y/u.bucketHeight);return n._createRegion(h,l,m,v)},n._createRegion=function(u,f,d,h){return{id:u+","+f+","+d+","+h,startCol:u,endCol:f,startRow:d,endRow:h}},n._getBucketId=function(u,f){return"C"+u+"R"+f},n._createBucket=function(u,f){var d=u[f]=[];return d},n._bucketAddBody=function(u,f,d){var h=u.pairs,l=o.id,m=f.length,v;for(v=0;v<m;v++){var p=f[v];if(!(d.id===p.id||d.isStatic&&p.isStatic)){var g=l(d,p),A=h[g];A?A[2]+=1:h[g]=[d,p,1]}}f.push(d)},n._bucketRemoveBody=function(u,f,d){var h=u.pairs,l=o.id,m;f.splice(a.indexOf(f,d),1);var v=f.length;for(m=0;m<v;m++){var p=h[l(d,f[m])];p&&(p[2]-=1)}},n._createActivePairsList=function(u){var f,d=u.pairs,h=a.keys(d),l=h.length,m=[],v;for(v=0;v<l;v++)f=d[h[v]],f[2]>0?m.push(f):delete d[h[v]];return m}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(3),a=r(7),c=r(14),u=r(5),f=r(13),d=r(10),h=r(6),l=r(0),m=r(1);(function(){n.create=function(v,p){var g=(v?v.mouse:null)||(p?p.mouse:null);g||(v&&v.render&&v.render.canvas?g=c.create(v.render.canvas):p&&p.element?g=c.create(p.element):(g=c.create(),l.warn("MouseConstraint.create: options.mouse was undefined, options.element was undefined, may not function as expected")));var A=d.create({label:"Mouse Constraint",pointA:g.position,pointB:{x:0,y:0},length:.01,stiffness:.1,angularStiffness:1,render:{strokeStyle:"#90EE90",lineWidth:3}}),w={type:"mouseConstraint",mouse:g,element:null,body:null,constraint:A,collisionFilter:{category:1,mask:4294967295,group:0}},T=l.extend(w,p);return u.on(v,"beforeUpdate",function(){var _=h.allBodies(v.world);n.update(T,_),n._triggerEvents(T)}),T},n.update=function(v,p){var g=v.mouse,A=v.constraint,w=v.body;if(g.button===0){if(A.bodyB)a.set(A.bodyB,!1),A.pointA=g.position;else for(var T=0;T<p.length;T++)if(w=p[T],m.contains(w.bounds,g.position)&&f.canCollide(w.collisionFilter,v.collisionFilter))for(var _=w.parts.length>1?1:0;_<w.parts.length;_++){var y=w.parts[_];if(o.contains(y.vertices,g.position)){A.pointA=g.position,A.bodyB=v.body=w,A.pointB={x:g.position.x-w.position.x,y:g.position.y-w.position.y},A.angleB=w.angle,a.set(w,!1),u.trigger(v,"startdrag",{mouse:g,body:w});break}}}else A.bodyB=v.body=null,A.pointB=null,w&&u.trigger(v,"enddrag",{mouse:g,body:w})},n._triggerEvents=function(v){var p=v.mouse,g=p.sourceEvents;g.mousemove&&u.trigger(v,"mousemove",{mouse:p}),g.mousedown&&u.trigger(v,"mousedown",{mouse:p}),g.mouseup&&u.trigger(v,"mouseup",{mouse:p}),c.clearSourceEvents(p)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(2),a=r(8),c=r(1),u=r(12),f=r(3);(function(){n.collides=function(d,h){for(var l=[],m=h.length,v=d.bounds,p=a.collides,g=c.overlaps,A=0;A<m;A++){var w=h[A],T=w.parts.length,_=T===1?0:1;if(g(w.bounds,v))for(var y=_;y<T;y++){var S=w.parts[y];if(g(S.bounds,v)){var E=p(S,d);if(E){l.push(E);break}}}}return l},n.ray=function(d,h,l,m){m=m||1e-100;for(var v=o.angle(h,l),p=o.magnitude(o.sub(h,l)),g=(l.x+h.x)*.5,A=(l.y+h.y)*.5,w=u.rectangle(g,A,p,m,{angle:v}),T=n.collides(w,d),_=0;_<T.length;_+=1){var y=T[_];y.body=y.bodyB=y.bodyA}return T},n.region=function(d,h,l){for(var m=[],v=0;v<d.length;v++){var p=d[v],g=c.overlaps(p.bounds,h);(g&&!l||!g&&l)&&m.push(p)}return m},n.point=function(d,h){for(var l=[],m=0;m<d.length;m++){var v=d[m];if(c.contains(v.bounds,h))for(var p=v.parts.length===1?0:1;p<v.parts.length;p++){var g=v.parts[p];if(c.contains(g.bounds,h)&&f.contains(g.vertices,h)){l.push(v);break}}}return l}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(4),a=r(0),c=r(6),u=r(1),f=r(5),d=r(2),h=r(14);(function(){var l,m;typeof window<"u"&&(l=window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame||window.msRequestAnimationFrame||function(_){window.setTimeout(function(){_(a.now())},1e3/60)},m=window.cancelAnimationFrame||window.mozCancelAnimationFrame||window.webkitCancelAnimationFrame||window.msCancelAnimationFrame),n._goodFps=30,n._goodDelta=1e3/60,n.create=function(_){var y={engine:null,element:null,canvas:null,mouse:null,frameRequestId:null,timing:{historySize:60,delta:0,deltaHistory:[],lastTime:0,lastTimestamp:0,lastElapsed:0,timestampElapsed:0,timestampElapsedHistory:[],engineDeltaHistory:[],engineElapsedHistory:[],engineUpdatesHistory:[],elapsedHistory:[]},options:{width:800,height:600,pixelRatio:1,background:"#14151f",wireframeBackground:"#14151f",wireframeStrokeStyle:"#bbb",hasBounds:!!_.bounds,enabled:!0,wireframes:!0,showSleeping:!0,showDebug:!1,showStats:!1,showPerformance:!1,showBounds:!1,showVelocity:!1,showCollisions:!1,showSeparations:!1,showAxes:!1,showPositions:!1,showAngleIndicator:!1,showIds:!1,showVertexNumbers:!1,showConvexHulls:!1,showInternalEdges:!1,showMousePosition:!1}},S=a.extend(y,_);return S.canvas&&(S.canvas.width=S.options.width||S.canvas.width,S.canvas.height=S.options.height||S.canvas.height),S.mouse=_.mouse,S.engine=_.engine,S.canvas=S.canvas||g(S.options.width,S.options.height),S.context=S.canvas.getContext("2d"),S.textures={},S.bounds=S.bounds||{min:{x:0,y:0},max:{x:S.canvas.width,y:S.canvas.height}},S.controller=n,S.options.showBroadphase=!1,S.options.pixelRatio!==1&&n.setPixelRatio(S,S.options.pixelRatio),a.isElement(S.element)&&S.element.appendChild(S.canvas),S},n.run=function(_){(function y(S){_.frameRequestId=l(y),v(_,S),n.world(_,S),_.context.setTransform(_.options.pixelRatio,0,0,_.options.pixelRatio,0,0),(_.options.showStats||_.options.showDebug)&&n.stats(_,_.context,S),(_.options.showPerformance||_.options.showDebug)&&n.performance(_,_.context,S),_.context.setTransform(1,0,0,1,0,0)})()},n.stop=function(_){m(_.frameRequestId)},n.setPixelRatio=function(_,y){var S=_.options,E=_.canvas;y==="auto"&&(y=A(E)),S.pixelRatio=y,E.setAttribute("data-pixel-ratio",y),E.width=S.width*y,E.height=S.height*y,E.style.width=S.width+"px",E.style.height=S.height+"px"},n.setSize=function(_,y,S){_.options.width=y,_.options.height=S,_.bounds.max.x=_.bounds.min.x+y,_.bounds.max.y=_.bounds.min.y+S,_.options.pixelRatio!==1?n.setPixelRatio(_,_.options.pixelRatio):(_.canvas.width=y,_.canvas.height=S)},n.lookAt=function(_,y,S,E){E=typeof E<"u"?E:!0,y=a.isArray(y)?y:[y],S=S||{x:0,y:0};for(var x={min:{x:1/0,y:1/0},max:{x:-1/0,y:-1/0}},M=0;M<y.length;M+=1){var b=y[M],R=b.bounds?b.bounds.min:b.min||b.position||b,I=b.bounds?b.bounds.max:b.max||b.position||b;R&&I&&(R.x<x.min.x&&(x.min.x=R.x),I.x>x.max.x&&(x.max.x=I.x),R.y<x.min.y&&(x.min.y=R.y),I.y>x.max.y&&(x.max.y=I.y))}var V=x.max.x-x.min.x+2*S.x,N=x.max.y-x.min.y+2*S.y,z=_.canvas.height,F=_.canvas.width,D=F/z,L=V/N,H=1,O=1;L>D?O=L/D:H=D/L,_.options.hasBounds=!0,_.bounds.min.x=x.min.x,_.bounds.max.x=x.min.x+V*H,_.bounds.min.y=x.min.y,_.bounds.max.y=x.min.y+N*O,E&&(_.bounds.min.x+=V*.5-V*H*.5,_.bounds.max.x+=V*.5-V*H*.5,_.bounds.min.y+=N*.5-N*O*.5,_.bounds.max.y+=N*.5-N*O*.5),_.bounds.min.x-=S.x,_.bounds.max.x-=S.x,_.bounds.min.y-=S.y,_.bounds.max.y-=S.y,_.mouse&&(h.setScale(_.mouse,{x:(_.bounds.max.x-_.bounds.min.x)/_.canvas.width,y:(_.bounds.max.y-_.bounds.min.y)/_.canvas.height}),h.setOffset(_.mouse,_.bounds.min))},n.startViewTransform=function(_){var y=_.bounds.max.x-_.bounds.min.x,S=_.bounds.max.y-_.bounds.min.y,E=y/_.options.width,x=S/_.options.height;_.context.setTransform(_.options.pixelRatio/E,0,0,_.options.pixelRatio/x,0,0),_.context.translate(-_.bounds.min.x,-_.bounds.min.y)},n.endViewTransform=function(_){_.context.setTransform(_.options.pixelRatio,0,0,_.options.pixelRatio,0,0)},n.world=function(_,y){var S=a.now(),E=_.engine,x=E.world,M=_.canvas,b=_.context,R=_.options,I=_.timing,V=c.allBodies(x),N=c.allConstraints(x),z=R.wireframes?R.wireframeBackground:R.background,F=[],D=[],L,H={timestamp:E.timing.timestamp};if(f.trigger(_,"beforeRender",H),_.currentBackground!==z&&T(_,z),b.globalCompositeOperation="source-in",b.fillStyle="transparent",b.fillRect(0,0,M.width,M.height),b.globalCompositeOperation="source-over",R.hasBounds){for(L=0;L<V.length;L++){var O=V[L];u.overlaps(O.bounds,_.bounds)&&F.push(O)}for(L=0;L<N.length;L++){var X=N[L],ee=X.bodyA,fe=X.bodyB,se=X.pointA,Y=X.pointB;ee&&(se=d.add(ee.position,X.pointA)),fe&&(Y=d.add(fe.position,X.pointB)),!(!se||!Y)&&(u.contains(_.bounds,se)||u.contains(_.bounds,Y))&&D.push(X)}n.startViewTransform(_),_.mouse&&(h.setScale(_.mouse,{x:(_.bounds.max.x-_.bounds.min.x)/_.options.width,y:(_.bounds.max.y-_.bounds.min.y)/_.options.height}),h.setOffset(_.mouse,_.bounds.min))}else D=N,F=V,_.options.pixelRatio!==1&&_.context.setTransform(_.options.pixelRatio,0,0,_.options.pixelRatio,0,0);!R.wireframes||E.enableSleeping&&R.showSleeping?n.bodies(_,F,b):(R.showConvexHulls&&n.bodyConvexHulls(_,F,b),n.bodyWireframes(_,F,b)),R.showBounds&&n.bodyBounds(_,F,b),(R.showAxes||R.showAngleIndicator)&&n.bodyAxes(_,F,b),R.showPositions&&n.bodyPositions(_,F,b),R.showVelocity&&n.bodyVelocity(_,F,b),R.showIds&&n.bodyIds(_,F,b),R.showSeparations&&n.separations(_,E.pairs.list,b),R.showCollisions&&n.collisions(_,E.pairs.list,b),R.showVertexNumbers&&n.vertexNumbers(_,F,b),R.showMousePosition&&n.mousePosition(_,_.mouse,b),n.constraints(D,b),R.hasBounds&&n.endViewTransform(_),f.trigger(_,"afterRender",H),I.lastElapsed=a.now()-S},n.stats=function(_,y,S){for(var E=_.engine,x=E.world,M=c.allBodies(x),b=0,R=55,I=44,V=0,N=0,z=0;z<M.length;z+=1)b+=M[z].parts.length;var F={Part:b,Body:M.length,Cons:c.allConstraints(x).length,Comp:c.allComposites(x).length,Pair:E.pairs.list.length};y.fillStyle="#0e0f19",y.fillRect(V,N,R*5.5,I),y.font="12px Arial",y.textBaseline="top",y.textAlign="right";for(var D in F){var L=F[D];y.fillStyle="#aaa",y.fillText(D,V+R,N+8),y.fillStyle="#eee",y.fillText(L,V+R,N+26),V+=R}},n.performance=function(_,y){var S=_.engine,E=_.timing,x=E.deltaHistory,M=E.elapsedHistory,b=E.timestampElapsedHistory,R=E.engineDeltaHistory,I=E.engineUpdatesHistory,V=E.engineElapsedHistory,N=S.timing.lastUpdatesPerFrame,z=S.timing.lastDelta,F=p(x),D=p(M),L=p(R),H=p(I),O=p(V),X=p(b),ee=X/F||0,fe=Math.round(F/z),se=1e3/F||0,Y=4,J=12,ne=60,me=34,ge=10,De=69;y.fillStyle="#0e0f19",y.fillRect(0,50,J*5+ne*6+22,me),n.status(y,ge,De,ne,Y,x.length,Math.round(se)+" fps",se/n._goodFps,function(We){return x[We]/F-1}),n.status(y,ge+J+ne,De,ne,Y,R.length,z.toFixed(2)+" dt",n._goodDelta/z,function(We){return R[We]/L-1}),n.status(y,ge+(J+ne)*2,De,ne,Y,I.length,N+" upf",Math.pow(a.clamp(H/fe||1,0,1),4),function(We){return I[We]/H-1}),n.status(y,ge+(J+ne)*3,De,ne,Y,V.length,O.toFixed(2)+" ut",1-N*O/n._goodFps,function(We){return V[We]/O-1}),n.status(y,ge+(J+ne)*4,De,ne,Y,M.length,D.toFixed(2)+" rt",1-D/n._goodFps,function(We){return M[We]/D-1}),n.status(y,ge+(J+ne)*5,De,ne,Y,b.length,ee.toFixed(2)+" x",ee*ee*ee,function(We){return(b[We]/x[We]/ee||0)-1})},n.status=function(_,y,S,E,x,M,b,R,I){_.strokeStyle="#888",_.fillStyle="#444",_.lineWidth=1,_.fillRect(y,S+7,E,1),_.beginPath(),_.moveTo(y,S+7-x*a.clamp(.4*I(0),-2,2));for(var V=0;V<E;V+=1)_.lineTo(y+V,S+7-(V<M?x*a.clamp(.4*I(V),-2,2):0));_.stroke(),_.fillStyle="hsl("+a.clamp(25+95*R,0,120)+",100%,60%)",_.fillRect(y,S-7,4,4),_.font="12px Arial",_.textBaseline="middle",_.textAlign="right",_.fillStyle="#eee",_.fillText(b,y+E,S-5)},n.constraints=function(_,y){for(var S=y,E=0;E<_.length;E++){var x=_[E];if(!(!x.render.visible||!x.pointA||!x.pointB)){var M=x.bodyA,b=x.bodyB,R,I;if(M?R=d.add(M.position,x.pointA):R=x.pointA,x.render.type==="pin")S.beginPath(),S.arc(R.x,R.y,3,0,2*Math.PI),S.closePath();else{if(b?I=d.add(b.position,x.pointB):I=x.pointB,S.beginPath(),S.moveTo(R.x,R.y),x.render.type==="spring")for(var V=d.sub(I,R),N=d.perp(d.normalise(V)),z=Math.ceil(a.clamp(x.length/5,12,20)),F,D=1;D<z;D+=1)F=D%2===0?1:-1,S.lineTo(R.x+V.x*(D/z)+N.x*F*4,R.y+V.y*(D/z)+N.y*F*4);S.lineTo(I.x,I.y)}x.render.lineWidth&&(S.lineWidth=x.render.lineWidth,S.strokeStyle=x.render.strokeStyle,S.stroke()),x.render.anchors&&(S.fillStyle=x.render.strokeStyle,S.beginPath(),S.arc(R.x,R.y,3,0,2*Math.PI),S.arc(I.x,I.y,3,0,2*Math.PI),S.closePath(),S.fill())}}},n.bodies=function(_,y,S){var E=S;_.engine;var x=_.options,M=x.showInternalEdges||!x.wireframes,b,R,I,V;for(I=0;I<y.length;I++)if(b=y[I],!!b.render.visible){for(V=b.parts.length>1?1:0;V<b.parts.length;V++)if(R=b.parts[V],!!R.render.visible){if(x.showSleeping&&b.isSleeping?E.globalAlpha=.5*R.render.opacity:R.render.opacity!==1&&(E.globalAlpha=R.render.opacity),R.render.sprite&&R.render.sprite.texture&&!x.wireframes){var N=R.render.sprite,z=w(_,N.texture);E.translate(R.position.x,R.position.y),E.rotate(R.angle),E.drawImage(z,z.width*-N.xOffset*N.xScale,z.height*-N.yOffset*N.yScale,z.width*N.xScale,z.height*N.yScale),E.rotate(-R.angle),E.translate(-R.position.x,-R.position.y)}else{if(R.circleRadius)E.beginPath(),E.arc(R.position.x,R.position.y,R.circleRadius,0,2*Math.PI);else{E.beginPath(),E.moveTo(R.vertices[0].x,R.vertices[0].y);for(var F=1;F<R.vertices.length;F++)!R.vertices[F-1].isInternal||M?E.lineTo(R.vertices[F].x,R.vertices[F].y):E.moveTo(R.vertices[F].x,R.vertices[F].y),R.vertices[F].isInternal&&!M&&E.moveTo(R.vertices[(F+1)%R.vertices.length].x,R.vertices[(F+1)%R.vertices.length].y);E.lineTo(R.vertices[0].x,R.vertices[0].y),E.closePath()}x.wireframes?(E.lineWidth=1,E.strokeStyle=_.options.wireframeStrokeStyle,E.stroke()):(E.fillStyle=R.render.fillStyle,R.render.lineWidth&&(E.lineWidth=R.render.lineWidth,E.strokeStyle=R.render.strokeStyle,E.stroke()),E.fill())}E.globalAlpha=1}}},n.bodyWireframes=function(_,y,S){var E=S,x=_.options.showInternalEdges,M,b,R,I,V;for(E.beginPath(),R=0;R<y.length;R++)if(M=y[R],!!M.render.visible)for(V=M.parts.length>1?1:0;V<M.parts.length;V++){for(b=M.parts[V],E.moveTo(b.vertices[0].x,b.vertices[0].y),I=1;I<b.vertices.length;I++)!b.vertices[I-1].isInternal||x?E.lineTo(b.vertices[I].x,b.vertices[I].y):E.moveTo(b.vertices[I].x,b.vertices[I].y),b.vertices[I].isInternal&&!x&&E.moveTo(b.vertices[(I+1)%b.vertices.length].x,b.vertices[(I+1)%b.vertices.length].y);E.lineTo(b.vertices[0].x,b.vertices[0].y)}E.lineWidth=1,E.strokeStyle=_.options.wireframeStrokeStyle,E.stroke()},n.bodyConvexHulls=function(_,y,S){var E=S,x,M,b;for(E.beginPath(),M=0;M<y.length;M++)if(x=y[M],!(!x.render.visible||x.parts.length===1)){for(E.moveTo(x.vertices[0].x,x.vertices[0].y),b=1;b<x.vertices.length;b++)E.lineTo(x.vertices[b].x,x.vertices[b].y);E.lineTo(x.vertices[0].x,x.vertices[0].y)}E.lineWidth=1,E.strokeStyle="rgba(255,255,255,0.2)",E.stroke()},n.vertexNumbers=function(_,y,S){var E=S,x,M,b;for(x=0;x<y.length;x++){var R=y[x].parts;for(b=R.length>1?1:0;b<R.length;b++){var I=R[b];for(M=0;M<I.vertices.length;M++)E.fillStyle="rgba(255,255,255,0.2)",E.fillText(x+"_"+M,I.position.x+(I.vertices[M].x-I.position.x)*.8,I.position.y+(I.vertices[M].y-I.position.y)*.8)}}},n.mousePosition=function(_,y,S){var E=S;E.fillStyle="rgba(255,255,255,0.8)",E.fillText(y.position.x+"  "+y.position.y,y.position.x+5,y.position.y-5)},n.bodyBounds=function(_,y,S){var E=S;_.engine;var x=_.options;E.beginPath();for(var M=0;M<y.length;M++){var b=y[M];if(b.render.visible)for(var R=y[M].parts,I=R.length>1?1:0;I<R.length;I++){var V=R[I];E.rect(V.bounds.min.x,V.bounds.min.y,V.bounds.max.x-V.bounds.min.x,V.bounds.max.y-V.bounds.min.y)}}x.wireframes?E.strokeStyle="rgba(255,255,255,0.08)":E.strokeStyle="rgba(0,0,0,0.1)",E.lineWidth=1,E.stroke()},n.bodyAxes=function(_,y,S){var E=S;_.engine;var x=_.options,M,b,R,I;for(E.beginPath(),b=0;b<y.length;b++){var V=y[b],N=V.parts;if(V.render.visible)if(x.showAxes)for(R=N.length>1?1:0;R<N.length;R++)for(M=N[R],I=0;I<M.axes.length;I++){var z=M.axes[I];E.moveTo(M.position.x,M.position.y),E.lineTo(M.position.x+z.x*20,M.position.y+z.y*20)}else for(R=N.length>1?1:0;R<N.length;R++)for(M=N[R],I=0;I<M.axes.length;I++)E.moveTo(M.position.x,M.position.y),E.lineTo((M.vertices[0].x+M.vertices[M.vertices.length-1].x)/2,(M.vertices[0].y+M.vertices[M.vertices.length-1].y)/2)}x.wireframes?(E.strokeStyle="indianred",E.lineWidth=1):(E.strokeStyle="rgba(255, 255, 255, 0.4)",E.globalCompositeOperation="overlay",E.lineWidth=2),E.stroke(),E.globalCompositeOperation="source-over"},n.bodyPositions=function(_,y,S){var E=S;_.engine;var x=_.options,M,b,R,I;for(E.beginPath(),R=0;R<y.length;R++)if(M=y[R],!!M.render.visible)for(I=0;I<M.parts.length;I++)b=M.parts[I],E.arc(b.position.x,b.position.y,3,0,2*Math.PI,!1),E.closePath();for(x.wireframes?E.fillStyle="indianred":E.fillStyle="rgba(0,0,0,0.5)",E.fill(),E.beginPath(),R=0;R<y.length;R++)M=y[R],M.render.visible&&(E.arc(M.positionPrev.x,M.positionPrev.y,2,0,2*Math.PI,!1),E.closePath());E.fillStyle="rgba(255,165,0,0.8)",E.fill()},n.bodyVelocity=function(_,y,S){var E=S;E.beginPath();for(var x=0;x<y.length;x++){var M=y[x];if(M.render.visible){var b=o.getVelocity(M);E.moveTo(M.position.x,M.position.y),E.lineTo(M.position.x+b.x,M.position.y+b.y)}}E.lineWidth=3,E.strokeStyle="cornflowerblue",E.stroke()},n.bodyIds=function(_,y,S){var E=S,x,M;for(x=0;x<y.length;x++)if(y[x].render.visible){var b=y[x].parts;for(M=b.length>1?1:0;M<b.length;M++){var R=b[M];E.font="12px Arial",E.fillStyle="rgba(255,255,255,0.5)",E.fillText(R.id,R.position.x+10,R.position.y-10)}}},n.collisions=function(_,y,S){var E=S,x=_.options,M,b,R,I;for(E.beginPath(),R=0;R<y.length;R++)if(M=y[R],!!M.isActive)for(b=M.collision,I=0;I<M.contactCount;I++){var V=M.contacts[I],N=V.vertex;E.rect(N.x-1.5,N.y-1.5,3.5,3.5)}for(x.wireframes?E.fillStyle="rgba(255,255,255,0.7)":E.fillStyle="orange",E.fill(),E.beginPath(),R=0;R<y.length;R++)if(M=y[R],!!M.isActive&&(b=M.collision,M.contactCount>0)){var z=M.contacts[0].vertex.x,F=M.contacts[0].vertex.y;M.contactCount===2&&(z=(M.contacts[0].vertex.x+M.contacts[1].vertex.x)/2,F=(M.contacts[0].vertex.y+M.contacts[1].vertex.y)/2),b.bodyB===b.supports[0].body||b.bodyA.isStatic===!0?E.moveTo(z-b.normal.x*8,F-b.normal.y*8):E.moveTo(z+b.normal.x*8,F+b.normal.y*8),E.lineTo(z,F)}x.wireframes?E.strokeStyle="rgba(255,165,0,0.7)":E.strokeStyle="orange",E.lineWidth=1,E.stroke()},n.separations=function(_,y,S){var E=S,x=_.options,M,b,R,I,V;for(E.beginPath(),V=0;V<y.length;V++)if(M=y[V],!!M.isActive){b=M.collision,R=b.bodyA,I=b.bodyB;var N=1;!I.isStatic&&!R.isStatic&&(N=.5),I.isStatic&&(N=0),E.moveTo(I.position.x,I.position.y),E.lineTo(I.position.x-b.penetration.x*N,I.position.y-b.penetration.y*N),N=1,!I.isStatic&&!R.isStatic&&(N=.5),R.isStatic&&(N=0),E.moveTo(R.position.x,R.position.y),E.lineTo(R.position.x+b.penetration.x*N,R.position.y+b.penetration.y*N)}x.wireframes?E.strokeStyle="rgba(255,165,0,0.5)":E.strokeStyle="orange",E.stroke()},n.inspector=function(_,y){_.engine;var S=_.selected,E=_.render,x=E.options,M;if(x.hasBounds){var b=E.bounds.max.x-E.bounds.min.x,R=E.bounds.max.y-E.bounds.min.y,I=b/E.options.width,V=R/E.options.height;y.scale(1/I,1/V),y.translate(-E.bounds.min.x,-E.bounds.min.y)}for(var N=0;N<S.length;N++){var z=S[N].data;switch(y.translate(.5,.5),y.lineWidth=1,y.strokeStyle="rgba(255,165,0,0.9)",y.setLineDash([1,2]),z.type){case"body":M=z.bounds,y.beginPath(),y.rect(Math.floor(M.min.x-3),Math.floor(M.min.y-3),Math.floor(M.max.x-M.min.x+6),Math.floor(M.max.y-M.min.y+6)),y.closePath(),y.stroke();break;case"constraint":var F=z.pointA;z.bodyA&&(F=z.pointB),y.beginPath(),y.arc(F.x,F.y,10,0,2*Math.PI),y.closePath(),y.stroke();break}y.setLineDash([]),y.translate(-.5,-.5)}_.selectStart!==null&&(y.translate(.5,.5),y.lineWidth=1,y.strokeStyle="rgba(255,165,0,0.6)",y.fillStyle="rgba(255,165,0,0.1)",M=_.selectBounds,y.beginPath(),y.rect(Math.floor(M.min.x),Math.floor(M.min.y),Math.floor(M.max.x-M.min.x),Math.floor(M.max.y-M.min.y)),y.closePath(),y.stroke(),y.fill(),y.translate(-.5,-.5)),x.hasBounds&&y.setTransform(1,0,0,1,0,0)};var v=function(_,y){var S=_.engine,E=_.timing,x=E.historySize,M=S.timing.timestamp;E.delta=y-E.lastTime||n._goodDelta,E.lastTime=y,E.timestampElapsed=M-E.lastTimestamp||0,E.lastTimestamp=M,E.deltaHistory.unshift(E.delta),E.deltaHistory.length=Math.min(E.deltaHistory.length,x),E.engineDeltaHistory.unshift(S.timing.lastDelta),E.engineDeltaHistory.length=Math.min(E.engineDeltaHistory.length,x),E.timestampElapsedHistory.unshift(E.timestampElapsed),E.timestampElapsedHistory.length=Math.min(E.timestampElapsedHistory.length,x),E.engineUpdatesHistory.unshift(S.timing.lastUpdatesPerFrame),E.engineUpdatesHistory.length=Math.min(E.engineUpdatesHistory.length,x),E.engineElapsedHistory.unshift(S.timing.lastElapsed),E.engineElapsedHistory.length=Math.min(E.engineElapsedHistory.length,x),E.elapsedHistory.unshift(E.lastElapsed),E.elapsedHistory.length=Math.min(E.elapsedHistory.length,x)},p=function(_){for(var y=0,S=0;S<_.length;S+=1)y+=_[S];return y/_.length||0},g=function(_,y){var S=document.createElement("canvas");return S.width=_,S.height=y,S.oncontextmenu=function(){return!1},S.onselectstart=function(){return!1},S},A=function(_){var y=_.getContext("2d"),S=window.devicePixelRatio||1,E=y.webkitBackingStorePixelRatio||y.mozBackingStorePixelRatio||y.msBackingStorePixelRatio||y.oBackingStorePixelRatio||y.backingStorePixelRatio||1;return S/E},w=function(_,y){var S=_.textures[y];return S||(S=_.textures[y]=new Image,S.src=y,S)},T=function(_,y){var S=y;/(jpg|gif|png)$/.test(y)&&(S="url("+y+")"),_.canvas.style.background=S,_.canvas.style.backgroundSize="contain",_.currentBackground=y}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(5),a=r(17),c=r(0);(function(){n._maxFrameDelta=1e3/15,n._frameDeltaFallback=1e3/60,n._timeBufferMargin=1.5,n._elapsedNextEstimate=1,n._smoothingLowerBound=.1,n._smoothingUpperBound=.9,n.create=function(f){var d={delta:16.666666666666668,frameDelta:null,frameDeltaSmoothing:!0,frameDeltaSnapping:!0,frameDeltaHistory:[],frameDeltaHistorySize:100,frameRequestId:null,timeBuffer:0,timeLastTick:null,maxUpdates:null,maxFrameTime:33.333333333333336,lastUpdatesDeferred:0,enabled:!0},h=c.extend(d,f);return h.fps=0,h},n.run=function(f,d){return f.timeBuffer=n._frameDeltaFallback,(function h(l){f.frameRequestId=n._onNextFrame(f,h),l&&f.enabled&&n.tick(f,d,l)})(),f},n.tick=function(f,d,h){var l=c.now(),m=f.delta,v=0,p=h-f.timeLastTick;if((!p||!f.timeLastTick||p>Math.max(n._maxFrameDelta,f.maxFrameTime))&&(p=f.frameDelta||n._frameDeltaFallback),f.frameDeltaSmoothing){f.frameDeltaHistory.push(p),f.frameDeltaHistory=f.frameDeltaHistory.slice(-f.frameDeltaHistorySize);var g=f.frameDeltaHistory.slice(0).sort(),A=f.frameDeltaHistory.slice(g.length*n._smoothingLowerBound,g.length*n._smoothingUpperBound),w=u(A);p=w||p}f.frameDeltaSnapping&&(p=1e3/Math.round(1e3/p)),f.frameDelta=p,f.timeLastTick=h,f.timeBuffer+=f.frameDelta,f.timeBuffer=c.clamp(f.timeBuffer,0,f.frameDelta+m*n._timeBufferMargin),f.lastUpdatesDeferred=0;var T=f.maxUpdates||Math.ceil(f.maxFrameTime/m),_={timestamp:d.timing.timestamp};o.trigger(f,"beforeTick",_),o.trigger(f,"tick",_);for(var y=c.now();m>0&&f.timeBuffer>=m*n._timeBufferMargin;){o.trigger(f,"beforeUpdate",_),a.update(d,m),o.trigger(f,"afterUpdate",_),f.timeBuffer-=m,v+=1;var S=c.now()-l,E=c.now()-y,x=S+n._elapsedNextEstimate*E/v;if(v>=T||x>f.maxFrameTime){f.lastUpdatesDeferred=Math.round(Math.max(0,f.timeBuffer/m-n._timeBufferMargin));break}}d.timing.lastUpdatesPerFrame=v,o.trigger(f,"afterTick",_),f.frameDeltaHistory.length>=100&&(f.lastUpdatesDeferred&&Math.round(f.frameDelta/m)>T?c.warnOnce("Matter.Runner: runner reached runner.maxUpdates, see docs."):f.lastUpdatesDeferred&&c.warnOnce("Matter.Runner: runner reached runner.maxFrameTime, see docs."),typeof f.isFixed<"u"&&c.warnOnce("Matter.Runner: runner.isFixed is now redundant, see docs."),(f.deltaMin||f.deltaMax)&&c.warnOnce("Matter.Runner: runner.deltaMin and runner.deltaMax were removed, see docs."),f.fps!==0&&c.warnOnce("Matter.Runner: runner.fps was replaced by runner.delta, see docs."))},n.stop=function(f){n._cancelNextFrame(f)},n._onNextFrame=function(f,d){if(typeof window<"u"&&window.requestAnimationFrame)f.frameRequestId=window.requestAnimationFrame(d);else throw new Error("Matter.Runner: missing required global window.requestAnimationFrame.");return f.frameRequestId},n._cancelNextFrame=function(f){if(typeof window<"u"&&window.cancelAnimationFrame)window.cancelAnimationFrame(f.frameRequestId);else throw new Error("Matter.Runner: missing required global window.cancelAnimationFrame.")};var u=function(f){for(var d=0,h=f.length,l=0;l<h;l+=1)d+=f[l];return d/h||0}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(8),a=r(0),c=a.deprecated;(function(){n.collides=function(u,f){return o.collides(u,f)},c(n,"collides","SAT.collides ➤ replaced by Collision.collides")})()}),(function(t,i,r){var n={};t.exports=n,r(1);var o=r(0);(function(){n.pathToVertices=function(a,c){typeof window<"u"&&!("SVGPathSeg"in window)&&o.warn("Svg.pathToVertices: SVGPathSeg not defined, a polyfill is required.");var u,f,d,h,l,m,v,p,g,A,w=[],T,_,y=0,S=0,E=0;c=c||15;var x=function(b,R,I){var V=I%2===1&&I>1;if(!g||b!=g.x||R!=g.y){g&&V?(T=g.x,_=g.y):(T=0,_=0);var N={x:T+b,y:_+R};(V||!g)&&(g=N),w.push(N),S=T+b,E=_+R}},M=function(b){var R=b.pathSegTypeAsLetter.toUpperCase();if(R!=="Z"){switch(R){case"M":case"L":case"T":case"C":case"S":case"Q":S=b.x,E=b.y;break;case"H":S=b.x;break;case"V":E=b.y;break}x(S,E,b.pathSegType)}};for(n._svgPathToAbsolute(a),d=a.getTotalLength(),m=[],u=0;u<a.pathSegList.numberOfItems;u+=1)m.push(a.pathSegList.getItem(u));for(v=m.concat();y<d;){if(A=a.getPathSegAtLength(y),l=m[A],l!=p){for(;v.length&&v[0]!=l;)M(v.shift());p=l}switch(l.pathSegTypeAsLetter.toUpperCase()){case"C":case"T":case"S":case"Q":case"A":h=a.getPointAtLength(y),x(h.x,h.y,0);break}y+=c}for(u=0,f=v.length;u<f;++u)M(v[u]);return w},n._svgPathToAbsolute=function(a){for(var c,u,f,d,h,l,m=a.pathSegList,v=0,p=0,g=m.numberOfItems,A=0;A<g;++A){var w=m.getItem(A),T=w.pathSegTypeAsLetter;if(/[MLHVCSQTA]/.test(T))"x"in w&&(v=w.x),"y"in w&&(p=w.y);else switch("x1"in w&&(f=v+w.x1),"x2"in w&&(h=v+w.x2),"y1"in w&&(d=p+w.y1),"y2"in w&&(l=p+w.y2),"x"in w&&(v+=w.x),"y"in w&&(p+=w.y),T){case"m":m.replaceItem(a.createSVGPathSegMovetoAbs(v,p),A);break;case"l":m.replaceItem(a.createSVGPathSegLinetoAbs(v,p),A);break;case"h":m.replaceItem(a.createSVGPathSegLinetoHorizontalAbs(v),A);break;case"v":m.replaceItem(a.createSVGPathSegLinetoVerticalAbs(p),A);break;case"c":m.replaceItem(a.createSVGPathSegCurvetoCubicAbs(v,p,f,d,h,l),A);break;case"s":m.replaceItem(a.createSVGPathSegCurvetoCubicSmoothAbs(v,p,h,l),A);break;case"q":m.replaceItem(a.createSVGPathSegCurvetoQuadraticAbs(v,p,f,d),A);break;case"t":m.replaceItem(a.createSVGPathSegCurvetoQuadraticSmoothAbs(v,p),A);break;case"a":m.replaceItem(a.createSVGPathSegArcAbs(v,p,w.r1,w.r2,w.angle,w.largeArcFlag,w.sweepFlag),A);break;case"z":case"Z":v=c,p=u;break}(T=="M"||T=="m")&&(c=v,u=p)}}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(6);r(0),(function(){n.create=o.create,n.add=o.add,n.remove=o.remove,n.clear=o.clear,n.addComposite=o.addComposite,n.addBody=o.addBody,n.addConstraint=o.addConstraint})()})])})})(Dr)),Dr.exports}var On=Cm();const Pm=bm(On),{Bodies:Zo,Composite:Jo,Engine:Dm}=Pm,Hn=580,_a=[{ammo:[2,1,1],towers:[[900,[[2,3]]]]},{ammo:[1,2,2],towers:[[962,[[3,4],[4,3]]]]},{ammo:[2,3,1],towers:[[725,[[2,3]]],[1010,[[4,4],[3,5]]]]},{ammo:[3,2,2,1],towers:[[704,[[5,4],[3,4]]],[1060,[[6,5],[4,5]]]]},{ammo:[2,3,1,3,2],towers:[[688,[[4,5]]],[1010,[[6,5],[5,4],[6,5]]]]}];function Lm(s){const e=Dm.create({positionIterations:10,velocityIterations:8}),t=[];Jo.add(e.world,Zo.rectangle(600,Hn+50,2400,100,{isStatic:!0}));function i(r,n,o,a,c,u=!1){const f=Zo.rectangle(r,n,o,a,{friction:.65,frictionAir:.012});Jo.add(e.world,f),t.push({body:f,hp:c,roof:u,start:n,fallen:!1})}for(const[r,n]of _a[s].towers){let o=Hn;n.forEach((a,c)=>{a.forEach((u,f)=>i(r+(f-.5)*140,o-35,70,70,u)),i(r,o-98,224,56,0,c===n.length-1),o-=126})}return{engine:e,blocks:t}}function Im({body:s,start:e}){return s.position.y>e+32||Math.abs(s.angle)>.3}const Um="/games/wobble-worlds/assets/breath-BGvU5wnl.webp",Nm="/games/wobble-worlds/assets/valley-DwtrLu_T.webp",Vl=new Image;Vl.src=Um;const Fm=[[11,0,395,381],[438,0,377,381],[842,0,409,383],[24,429,358,353],[414,529,424,147],[867,428,365,355],[15,805,381,417],[443,794,335,432],[829,883,422,248]],Ts={x:337,y:442};function Om(s,e,t){const i=document.createElement("canvas");i.style.cssText="position:absolute;inset:0;width:100%;height:100%;background:center / 100% 100% no-repeat url("+Nm+")",document.body.insertBefore(i,document.querySelector("nav"));const r=i.getContext("2d"),{blocks:n,engine:o}=Lm(s),a=_a[s].ammo.slice();let c=0,u,f,d,h=0,l=-10,m=0,v=0,p=!1,g=1,A=0,w=0;const T=[],_=[];function y(F,D,L,H,O){const[X,ee,fe,se]=Fm[F];r.drawImage(Vl,X,ee,fe,se,D-H/2,L-O/2,H,O)}function S(F,D,L,H,O="white"){r.font="1000 "+H+"px system-ui",r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.strokeStyle="#422044",r.lineWidth=H*.19,r.strokeText(String(F),D,L),r.fillStyle=O,r.fillText(String(F),D,L)}function E(F,D,L){r.save(),r.translate(F,D),r.scale(L,14);const H=r.createRadialGradient(0,0,0,0,0,1);H.addColorStop(0,"#32152488"),H.addColorStop(1,"#29162200"),r.fillStyle=H,r.fillRect(-1,-1,2,2),r.restore()}function x(F,D,L=!1){const H=L?["#ff3974","#27e2ff","#ffdb39","#ad67ff"]:["#ff6826","#ffce47","#fff7ad","#bb7032"];for(let O=0;O<32;O++)T.push({x:F,y:D,vx:Math.random()*490-245,vy:-Math.random()*480,life:.45+Math.random()*.42,size:3+Math.random()*8,color:H[O%4]})}function M(F){if(!d)return;const{x:D,y:L,power:H}=d;if(x(D,L),e(120,32),e(680,94,.045),F.hp&&(F.hp-=H,F.hp<=0)){x(D,L),On.Composite.remove(o.world,F.body),n.splice(n.indexOf(F),1),F.hp<0?d.power=-F.hp:d=void 0;return}On.Body.setVelocity(F.body,{x:1.6,y:-.45}),d=void 0}function b(F){if(h+=F,d){d.x+=d.vx*F,d.y+=d.vy*F+450*F*F,d.vy+=900*F;const D=n.find(L=>On.Query.point([L.body],d).length);D?M(D):(d.y>=Hn||d.x>1230)&&(x(d.x,d.y),e(155,47),d=void 0),d||(m=h+1.35)}On.Engine.update(o,F*1e3);for(const D of n)if(D.roof&&!D.fallen&&Im(D)){D.fallen=!0;const{x:L,y:H}=D.body.position;x(L,H,!0),_.push({x:L,y:H-70,age:0}),e(520,1150),e(720,1400,.14)}for(const D of _)D.age+=F;for(const D of T)D.x+=D.vx*F,D.y+=D.vy*F,D.vy+=900*F,D.life-=F;!v&&!d&&(p=n.every(D=>!D.roof||D.fallen),(p||!a.length&&h>m+.7)&&(f=u=void 0,v=h,p?[392,494,587,784].forEach((D,L)=>e(D,D,.12*L)):e(330,145)))}const R=F=>600+(F-(a.length-1)/2)*110;function I(F){return{x:(F.clientX-A)/g,y:(F.clientY-w)/g}}i.onpointerdown=F=>{if(!F.isPrimary||d)return;const D=I(F);if(v){h>v+.75&&Math.abs(D.x-600)<170&&Math.abs(D.y-342)<52&&t(p&&s===4?-1:0,p?s+1:s);return}if(!a.length)return;const L=a.findIndex((H,O)=>Math.hypot(D.x-R(O),D.y-639)<53);if(L>=0){c=L,e(420,650);return}h<m-.65||(i.setPointerCapture(F.pointerId),f=D,u=void 0)},i.onpointermove=F=>{if(!f||!F.isPrimary)return;const D=I(F),L=f.x-D.x,H=f.y-D.y;u=L>12?{x:Math.min(1120,L*5+260),y:Math.max(-910,Math.min(365,H*5))}:void 0},i.onpointercancel=()=>{f=u=void 0},i.onpointerup=F=>{F.isPrimary&&(u&&!v&&(d={...Ts,vx:u.x,vy:u.y,power:a.splice(c,1)[0]},l=h,c=0,e(110,680),e(230,52,.07)),f=u=void 0)};function V(){const F=Math.min(devicePixelRatio,2);(i.width!==Math.round(innerWidth*F)||i.height!==Math.round(innerHeight*F))&&(i.width=Math.round(innerWidth*F),i.height=Math.round(innerHeight*F)),g=Math.min(innerWidth/1200,innerHeight/700),A=(innerWidth-1200*g)/2,w=(innerHeight-700*g)*.83,r.setTransform(g*F,0,0,g*F,A*F,w*F),r.clearRect(-A/g,-w/g,innerWidth/g,innerHeight/g);for(const[L]of _a[s].towers)E(L,Hn,170);E(219,Hn,148);const D=h-l<.39;y(D?2:u?1:0,219,461+Math.sin(h*4)*2,245,242);for(const L of n){const{position:H,angle:O}=L.body;r.save(),r.translate(H.x,H.y),r.rotate(O),L.hp?(y(3,0,0,72,72),S(L.hp,0,1,37)):(L.roof&&!L.fallen&&(y(6,-36,-98,142,146),y(7,63,-74-Math.abs(Math.sin(h*4))*6,78,101)),y(4,0,0,229,60)),r.restore()}for(const{x:L,y:H,age:O}of _){O<1.6&&(r.save(),r.translate(L-42-190*O,H-470*O+540*O*O),r.rotate(-O*6),y(6,0,0,142,146),r.restore());const X=L+O*250,ee=Math.min(Hn-45,H-430*O+565*O*O)-Math.abs(Math.sin(O*12))*15;y(7,X,ee,75,97)}if(u)for(let L=1;L<=264;L++){const H=L/120,O=Ts.x+u.x*H,X=Ts.y+u.y*H+450*H*H;if(X>Hn||O>1200)break;const ee=n.find(fe=>On.Query.point([fe.body],{x:O,y:X}).length);if(!(!ee&&L%4!==0)&&(r.beginPath(),r.arc(O,X,ee?11:5,0,Math.PI*2),r.fillStyle="white",r.fill(),r.strokeStyle="#4b3159aa",r.lineWidth=2,r.stroke(),ee)){const fe=a[c];if(ee.hp){const se=Math.max(fe,ee.hp),Y=Math.min(fe,ee.hp);S(`${se} − ${Y} = ${se-Y}`,O-90,X-72,30,"#ffec82")}break}}d&&(r.save(),r.translate(d.x,d.y),r.rotate(Math.atan2(d.vy,d.vx)),y(8,-18,0,105,63),r.restore(),S(d.power,d.x,d.y,27));for(let L=T.length-1;L>=0;L--){const H=T[L];if(H.life<0){T.splice(L,1);continue}r.save(),r.translate(H.x,H.y),r.rotate(H.life*12),r.fillStyle=H.color,r.fillRect(0,0,H.size,H.size*1.35),r.restore()}if(S("Topple the flags!",600,(innerHeight*.06-w)/g,36),l<0&&!u){const L=["Pull back to breathe fire","Tap a fireball to choose","Try both towers","Pull down for a high arc",""][s];S(L,285,309,27)}a.forEach((L,H)=>{const O=R(H);r.beginPath(),r.arc(O,639,44,0,Math.PI*2),r.fillStyle=H===c?"#ffcd49":"#482044c9",r.fill(),r.strokeStyle=H===c?"#fffbd9":"#ffdea6",r.lineWidth=H===c?6:3,r.stroke(),y(8,O-5,637,85,54),S(L,O+4,640,35)}),v&&h>v+.75&&(p&&S(a.length?a.length+" left!":"All clear!",600,253,36,"#ffec82"),r.fillStyle="#54284b",r.beginPath(),r.roundRect(430,300,340,90,44),r.fill(),r.fillStyle="#ffcb42",r.beginPath(),r.roundRect(430,292,340,90,44),r.fill(),S(p?s===4?"Islands  ★":"Next castle  ›":"Try again  ↻",600,338,36))}let N=performance.now(),z=0;return{frame(F){for(z+=Math.min(.08,(F-N)/1e3),N=F;z>=1/120;)b(1/120),z-=1/120;V()},stop(){i.remove(),On.Engine.clear(o)}}}const Vn=[{name:"Engine",pic:1,power:5,weight:0},{name:"Fuel",pic:2,power:0,weight:0},{name:"Booster",pic:3,power:3,weight:0},{name:"Wing",pic:4,power:0,weight:0},{name:"Pip",pic:5,power:0,weight:2},{name:"Pop",pic:6,power:0,weight:3},{name:"Cargo",pic:15,power:0,weight:4}],Xn=[{name:"Clouds",height:3,bring:[]},{name:"Rainbow",height:7,bring:[]},{name:"Moon",height:10,bring:[4]},{name:"Cheese Planet",height:13,bring:[6]},{name:"Saturn",height:16,bring:[3,3]},{name:"Deep Space",height:22,bring:[4,5,3,3]},{name:"Free play",height:0,bring:[]}],Lr=Xn.length-1,Ma=4;function rn(s,e){return s.filter(t=>t.col===e).length}function As(s,e,t){const r=([2,3].includes(e)?[-1,1,-2,2,0]:[0,-1,1,-2,2]).filter(a=>rn(s,a)<Ma);if(!r.length)return;const n=s.reduce((a,c)=>a+c.col,0);r[0]!==0&&n!==0&&r.sort((a,c)=>Math.abs(a+n)-Math.abs(c+n));const o=t===void 0?r[0]:r.sort((a,c)=>Math.abs(a-t)-Math.abs(c-t))[0];s.push({kind:e,col:o,row:rn(s,o)})}function Bm(s,e){s.splice(s.indexOf(e),1);for(const t of s)t.col===e.col&&t.row>e.row&&t.row--}function jo(s,e){const t=Xn[e];let i=0,r=2,n=0,o=0,a=0;const c=t.bring.slice();for(const{kind:v,col:p}of s){const g=Vn[v];i+=g.power,r+=g.weight,v===1&&(n+=4),v===3&&o++,a+=p;const A=c.indexOf(v);A>=0&&c.splice(A,1)}const u=s.some(v=>Math.abs(v.col)===2&&!rn(s,Math.sign(v.col))),f=Math.sign(a)*Math.max(0,Math.abs(a)-2*o),d=i>r?i-r+n:0,h=Math.min(d,u?2:f?4:1/0),l=e!==Lr&&h>=t.height&&!c.length&&!f&&!u,m=u?"Join the gaps":i<=r?"Add more power":f?"Add a wing or balance both sides":c.length?"Bring "+Vn[c[0]].name:h<t.height?"Add fuel or power":"Ready!";return{power:i,weight:r,fuel:n,spin:f,loose:u,high:h,missing:c,arrived:l,tip:m}}const zm="/games/wobble-worlds/assets/spaceToys-Bbk_fBCz.webp",Hm="/games/wobble-worlds/assets/factory-DmrNfF22.webp",Vm="/games/wobble-worlds/assets/voyage-B9CtCihI.webp";function Oa(s){const e=new Image;return e.src=s,e}const ws=Oa(zm),Qo=Oa(Hm),el=Oa(Vm),km=[[23,17,161,164],[179,12,315,168],[346,15,464,166],[511,8,603,171],[22,175,158,318],[174,171,316,315],[331,174,478,315],[503,174,605,318],[10,336,159,447],[160,331,328,456],[330,319,472,463],[481,318,628,459],[1,467,177,605],[176,460,327,609],[327,463,474,608],[481,472,621,602]],Gm=["+5 power","+4 range","+3 power","Balance","2 weight","3 weight","4 weight"],gn=(s,e=0,t=1)=>Math.max(e,Math.min(t,s)),zi=s=>600+s*100,Un=s=>536-s*87,tl=s=>129+s*157;function Wm(){try{const s=Number(localStorage.getItem("wobble.trip"));if(Xn[s])return s}catch{}return 0}function Xm(s,e,t){const i=Xn[s],r=s===Lr,n=r?"wobble.sandbox":"wobble.ship",o=[];try{localStorage.setItem("wobble.trip",String(s));const D=JSON.parse(localStorage.getItem(n)??"[]");for(const L of D)Vn[L.kind]&&Number.isInteger(L.col)&&Math.abs(L.col)<=2&&As(o,L.kind,L.col)}catch{}const a=document.createElement("canvas");a.style.cssText="position:absolute;inset:0;width:100%;height:100%",document.body.insertBefore(a,document.querySelector("nav"));const c=a.getContext("2d");let u=0,f=1,d=0,h=0,l=-1,m=!1,v=-5,p=jo(o,s),g;const A=ya("Trip",s,Xn.length,D=>t(3,D),()=>{g=void 0},Xn.map(D=>D.name));function w(){v=u,p=jo(o,s);try{localStorage.setItem(n,JSON.stringify(o))}catch{}}function T(D){return{x:(D.clientX-d)/f,y:(D.clientY-h)/f}}function _(){if(l=u,m=!1,e(300,600),e(460,900,.16),p.high){for(let D=0;D<12;D++)e(65+D*8,42,.35+D*.08);if(p.loose)e(850,120,1.05);else if(p.spin)for(let D=0;D<4;D++)e(220,880,.4+D*.44)}else e(95,470,.36),e(390,86,.74)}a.onpointerdown=D=>{if(!D.isPrimary||g)return;const L=T(D);if(l>=0){if(!m||Math.abs(L.y-641)>54)return;if(p.arrived&&Math.abs(L.x-763)<153){t(3,s+1);return}Math.abs(L.x-(p.arrived?440:600))<145&&(l=-1,e(580,310));return}if(Math.abs(L.x-1010)<137&&Math.abs(L.y-505)<61){_();return}if(Math.abs(L.x-190)<103&&Math.abs(L.y-505)<43){o.length=0,w(),e(400,110);return}const H=Vn.findIndex((X,ee)=>Math.abs(tl(ee)-L.x)<74&&Math.abs(L.y-667)<72),O=o.find(X=>Math.abs(L.x-zi(X.col))<51&&Math.abs(L.y-Un(X.row))<46);if(O)g={kind:O.kind,source:O,start:L,pos:L};else if(H>=0)g={kind:H,start:L,pos:L};else return;a.setPointerCapture(D.pointerId),e(260,450)},a.onpointermove=D=>{g&&D.isPrimary&&(g.pos=T(D))},a.onpointercancel=()=>{g=void 0};const y=(D,L)=>Math.hypot(D.x-L.x,D.y-L.y)<17,S=D=>Math.abs(D.x-600)<308&&D.y<598;a.onpointerup=D=>{if(!D.isPrimary||!g)return;const{kind:L,start:H,source:O}=g,X=T(D);g=void 0,O&&Bm(o,O),y(X,H)?O||As(o,L):S(X)&&As(o,L,Math.round((X.x-600)/100)),w(),e(420,830),e(690,1080,.055)};function E(D,L,H,O,X,ee=!1){if(!ws.naturalWidth)return;const[fe,se,Y,J]=km[D],ne=ws.naturalWidth/640,me=X??O*(J-se)/(Y-fe);c.save(),c.translate(L,H),ee&&c.scale(-1,1),c.drawImage(ws,fe*ne,se*ne,(Y-fe)*ne,(J-se)*ne,-O/2,-me/2,O,me),c.restore()}function x(D,L,H,O,X="#233458eb",ee=24){c.fillStyle=X,c.beginPath(),c.roundRect(D-H/2,L-O/2,H,O,ee),c.fill()}function M(D,L,H,O,X="white"){c.font="1000 "+O+"px system-ui",c.textAlign="center",c.textBaseline="middle",c.strokeStyle="#342044",c.lineWidth=O*.17,c.lineJoin="round",c.strokeText(String(D),L,H),c.fillStyle=X,c.fillText(String(D),L,H)}function b(D,L,H,O,X=!1){x(L,H+8,O,80,X?"#93243c":"#ac5229",42),x(L,H,O,80,X?"#ff3e42":"#ffc644",42),x(L,H-30,O-74,6,"#ffffff82"),M(D,L,H,X?36:29)}function R(D,L,H,O,X=!1){const ee=Vn[D].pic;E(ee,L,H,ee===3?O*.69:O*1.07,O,X)}function I(D=!1,L=!1){const H=rn(o,0);for(let O=-2;O<=2;O++){const X=rn(o,O)+(O===0?1:0);for(let ee=0;ee<X;ee++){const fe=zi(O),se=Un(ee);ee>0&&(x(fe,se+43,36,55,"#875221",7),x(fe-3,se+43,21,54,"#ffc752",5));const Y=rn(o,O-1)+(O===1?1:0);ee<Y&&(x(fe-50,se,100,26,"#875221",9),x(fe-50,se-4,100,12,"#ffc752",6))}}for(const O of o){if(O===g?.source)continue;const X=zi(O.col),ee=Un(O.row);D&&O.row===0&&o.some(fe=>fe.col===O.col&&Vn[fe.kind].power)&&E(7,X,ee+80,63,88+Math.sin(50*u+O.col)*19),L&&(O.kind===4||O.kind===5)?(x(X,ee,66,92,"#734733"),x(X,ee,54,84,"#ecad4e"),x(X,ee,45,46,"#32557c")):R(O.kind,X,ee,95,O.col>0)}E(0,600,Un(H)-6,109,108)}function V(){x(187,286,247,299),M(r?"Free play":i.name,187,172,29,"#ffe383"),E(r?13:8+s,187,265,151),M(r?"Anything goes!":"Reach "+i.height,187,366,25),i.bring.length?i.bring.forEach((H,O)=>R(H,187+(O-(i.bring.length-1)/2)*47,407,42)):M(r?"Build and fly":"Go up!",187,406,22,"#95faed"),x(1010,282,260,280);for(const[H,O]of["Power","Weight","Fuel"].entries()){const X=188+52*H;M(O,965,X,26),M(["","−","+"][H]+[p.power,p.weight,p.fuel][H],1082,X,33,["#a0ff88","#ffba92","#6ceeff"][H])}x(1010,335,211,4,"#ffffff70"),M("Range  "+p.high,1010,376,33,"#ffec75"),o.length&&b("Clear",190,505,183),b("Launch!",1010,505,254,!0);const D=o.length===Ma*5?"Tap a part to remove it":o.length?p.tip==="Ready!"?"Tap a part to remove it":p.tip:"Tap or drag parts";M(D,600,94,25,"#fffab9"),c.save();const L=1+.1*Math.exp(-10*(u-v))*Math.sin(24*(u-v));if(c.translate(600,569),c.scale(L,L),c.translate(-600,-569),I(),c.restore(),g&&!y(g.pos,g.start)){const H=gn(Math.round((g.pos.x-600)/100),-2,2);for(let O=-2;O<=2;O++){const X=rn(o,O)-(g.source?.col===O?1:0);X>=Ma||x(zi(O),Un(X),92,86,O===H?"#fff39ad9":"#ffffff77")}}for(const[H,O]of Vn.entries()){const X=tl(H);x(X,668,147,144,"#162648ea"),M(O.name,X,614,21,"#fff3b0"),R(H,X,662,69),M(Gm[H],X,718,21)}g&&!y(g.pos,g.start)&&R(g.kind,g.pos.x,g.pos.y,101,g.pos.x>600)}function N(D){D.naturalWidth&&c.drawImage(D,-d/f,-h/f,innerWidth/f,innerHeight/f)}function z(D){const L=p.spin,H=p.loose,O=p.arrived,X=O?i.height:p.high,ee=o.filter(de=>de.kind===2).length>=4,fe=1.6+Math.min(3,X*.14)*(ee?.57:1),se=gn((D-.35)/fe),Y=se*se*(3-2*se),J=X*Y,ne=D-fe-.35;if(el.naturalWidth){const de=innerWidth/f,ue=innerHeight/f,ye=Math.max(ue*1.8,de*1.5);c.drawImage(el,-d/f,-h/f-(ye-ue)*(1-gn(J/22)),de,ye)}if((!X||se<.27)&&(c.save(),c.globalAlpha=X?1-gn(se/.27):1,N(Qo),c.restore()),ee&&X&&se>.1&&se<.98)for(let de=0;de<24;de++){const ue=de*401%1160+20,ye=(de*137+se*2700)%970-130;x(ue,ye,4,36+de%5*14,"#ffffff8c",2)}if(X>0)for(let de=0;de<Lr;de++){const ue=300+(J-Xn[de].height)*190;ue>-220&&ue<990&&E(8+de,de%2?213:993,ue,260)}if(se<.44)for(let de=0;de<16;de++){const ue=gn((se-.008*de)*3);c.save(),c.globalAlpha=(1-ue)*.86,E(8,600+(de%2?-1:1)*(42+370*ue),579+Math.sin(de*17)*55*ue-85*ue,20+ue*175),c.restore()}const me=gn(se*3),ge=536-Math.max(rn(o,0),...o.map(de=>de.row))*43.5,De=X?1-.4*me:1,We=ge+(320-ge)*me-45*Math.sin(Math.PI*se)+6*Math.sin(D*3);c.save(),c.translate(600+Math.sin(D*40)*4*(1-me)+Math.sign(L)*120*Math.sin(se*Math.PI),We),c.rotate(L?Math.sign(L)*Y*Math.PI*4:Math.sin(D*6)*.035),c.scale(De,De),c.translate(-600,-ge);const B=!!(H||L||!X)&&se>.45;if(H&&se>.3){for(const de of o){if(B&&(de.kind===4||de.kind===5))continue;const ue=gn((se-.3)/.7);c.save(),c.translate(zi(de.col)+de.col*ue*113,Un(de.row)+ue*ue*400-(de.row*42+362)*ue),c.rotate(ue*(de.col+1)*6),R(de.kind,0,0,95),c.restore()}E(0,600,Un(rn(o,0)),110)}else X?I(ne<0,B):(c.translate(0,(ge-320)*me-120*Math.abs(Math.sin(se*Math.PI*2))*(1-se)),I(!1,B));if(c.restore(),B&&o.filter(de=>de.kind===4||de.kind===5).forEach((de,ue)=>{const ye=(ue%2?1e3:200)+ue%5*15+30*Math.sin(D*4+ue),Se=100+gn((se-.45)*1.5+Math.max(0,ne)*.19)*200+Math.floor(ue/2)%3*94;E(14,ye,Se,121),R(de.kind,ye,Se+90,73)}),M("Height  "+Math.round(J),600,99,31,"#ffef9d"),O&&ne>=0&&ne<2)for(let de=0;de<54;de++){const ue=de*2.4,ye=130+ne*(160+de%9*27),Se=600+Math.cos(ue)*ye,Ye=310+Math.sin(ue)*ye+ne*ne*170;c.save(),c.translate(Se,Ye),c.rotate(ue+ne*9),x(0,0,10,19,["#ffc84b","#ff708a","#86efff","#b4fa52"][de%4],4),c.restore()}if(ne>=0){m||(m=!0,[392,494,587,784].forEach((ue,ye)=>e(ue,ue,.11*ye)));const de=O?i.name+"!":H?"Pop!":L?"Wheeeee!":X?r?"What a ride!":"Back to the workshop!":"Boing!";M(de,600,X?512:163,43,"#ffef93"),!O&&!r&&M(p.tip,600,X?561:215,29),b("Build again",O?440:600,641,278),O&&b(s===Lr-1?"Free play":"Next trip ›",763,641,280)}}let F=performance.now();return{frame(D){const L=Math.min(.09,(D-F)/1e3);if(F=D,A.open)return;u+=L;const H=Math.min(2,devicePixelRatio);(a.width!==Math.round(innerWidth*H)||a.height!==Math.round(innerHeight*H))&&(a.width=Math.round(innerWidth*H),a.height=Math.round(innerHeight*H)),f=Math.min(innerWidth/1200,innerHeight/750),d=(innerWidth-1200*f)/2,h=(innerHeight-750*f)/2,c.setTransform(f*H,0,0,f*H,d*H,h*H),l<0?(N(Qo),V()):z(u-l),M(r?"Free play":s>=4?"To "+i.name:"To the "+i.name,600,(innerHeight*.05-h)/f,33,"#ffed86")},stop(){A.remove(),a.remove()}}}let _n;const wi=new om({antialias:!0,alpha:!0}),Ba=wi.domElement;document.body.prepend(Ba);function kl(){wi.setPixelRatio(Math.min(devicePixelRatio,2)),wi.setSize(innerWidth,innerHeight)}kl();window.onresize=kl;const ki=document.querySelector("header"),Vr=document.querySelector("nav"),bs=document.querySelector("footer");window.self!==window.top&&(Vr.style.left="108px");let kn;function Ir(s,e,t=0){if(!kn)return;const i=kn.createOscillator(),r=kn.createGain(),n=kn.currentTime+t;i.type="triangle",i.frequency.setValueAtTime(s,n),i.frequency.exponentialRampToValueAtTime(e,n+.19),r.gain.setValueAtTime(.14,n),r.gain.exponentialRampToValueAtTime(.001,n+.31),i.connect(r).connect(kn.destination),i.start(n),i.stop(n+.32)}let za=-1,Gl=0,Sa=!1,Ha;function Yn(s,e=s===1?Am():s===2?_m():s===3?Wm():0){if(_n?.stop(),_n=void 0,Ba.style.visibility=s>=0&&s!==2?"hidden":"visible",za=s,Gl=e,Sa=!1,Ha=void 0,ki.hidden=s>=0,Vr.hidden=s<0,bs.replaceChildren(),bs.classList.toggle("top",s<3),s<0){document.body.style.background="",ki.style.transform="";return}if(s===3){_n=Xm(e,Ir,Yn);return}const t=[5,Mi.length,_i.length][s];for(let i=0;i<t;i++){const r=document.createElement("i");i<=e&&(r.style.background="#ffce31"),bs.append(r)}if(s===0||s===1){_n=(s===0?Om:wm)(e,Ir,Yn);return}if(s===2){_n=Mm(e,Ir,Yn,wi);return}}Vr.children[0].addEventListener("click",()=>Yn(-1));Vr.children[1].addEventListener("click",()=>Yn(za,Gl));Ba.onpointerdown=s=>{if(!(_n||Sa||!s.isPrimary)&&(kn??=new AudioContext,kn.resume(),za<0)){const e=ki.getBoundingClientRect(),t=(s.clientX-e.left)/e.width,i=(s.clientY-e.top)/e.height;if(i<.15||i>1||t<.06||t>.94)return;const r=(t>.5?1:0)+(i>.53?2:0);ki.style.transformOrigin=t*100+"% "+i*100+"%",Sa=!0,Ir(250,780);const n=performance.now();Ha=o=>{const a=Math.min(1,(o-n)/400)**2;ki.style.transform="scale("+(1+a*1.25)+")",a===1&&Yn(r)}}};Yn(-1);wi.setAnimationLoop(()=>{const s=performance.now();_n?_n.frame(s):(wi.clear(),Ha?.(s))});
