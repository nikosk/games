(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const n of r)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const n={};return r.integrity&&(n.integrity=r.integrity),r.referrerPolicy&&(n.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?n.credentials="include":r.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(r){if(r.ep)return;r.ep=!0;const n=t(r);fetch(r.href,n)}})();function zl(s,e,t,i,r,n){const a=document.createElement("dialog");a.className="ponds",a.innerHTML='<form method="dialog"><button aria-label="Close">×</button></form><strong></strong><section></section>',a.querySelector("strong").textContent="Choose a "+s.toLowerCase(),t===8&&(a.querySelector("section").style.gridTemplateColumns="repeat(4,1fr)");for(let f=0;f<t;f++){const u=document.createElement("button");u.textContent=String(f+1),f===e&&u.setAttribute("aria-current","true"),u.onclick=()=>i(f),a.querySelector("section").append(u)}document.body.append(a);const o=document.createElement("button");return o.className="choose",o.textContent=s+" "+(e+1)+" ▾",o.onclick=()=>{r(),a.showModal()},document.body.append(o),{get open(){return a.open},remove(){a.remove(),o.remove()}}}const eo="180",Hc=0,Ao=1,kc=2,Hl=1,Vc=2,fn=3,Dn=0,Tt=1,Gt=2,Rn=0,Ri=1,bo=2,wo=3,Ro=4,Gc=5,Xn=100,Wc=101,Xc=102,Yc=103,qc=104,Kc=200,$c=201,Zc=202,Jc=203,na=204,ia=205,jc=206,Qc=207,ef=208,tf=209,nf=210,rf=211,sf=212,af=213,of=214,ra=0,sa=1,aa=2,Ii=3,oa=4,la=5,ca=6,fa=7,kl=0,lf=1,cf=2,Cn=0,ff=1,uf=2,hf=3,df=4,pf=5,mf=6,gf=7,Vl=300,Li=301,Ui=302,ua=303,ha=304,us=306,da=1e3,$n=1001,pa=1002,Xt=1003,vf=1004,xr=1005,jt=1006,vs=1007,Zn=1008,pn=1009,Gl=1010,Wl=1011,tr=1012,to=1013,ii=1014,hn=1015,ur=1016,no=1017,io=1018,nr=1020,Xl=35902,Yl=35899,ql=1021,Kl=1022,Wt=1023,ir=1026,rr=1027,$l=1028,ro=1029,Zl=1030,so=1031,ao=1033,Yr=33776,qr=33777,Kr=33778,$r=33779,ma=35840,ga=35841,va=35842,xa=35843,_a=36196,Ma=37492,Sa=37496,ya=37808,Ea=37809,Ta=37810,Aa=37811,ba=37812,wa=37813,Ra=37814,Ca=37815,Pa=37816,Da=37817,Ia=37818,La=37819,Ua=37820,Fa=37821,Na=36492,Oa=36494,Ba=36495,za=36283,Ha=36284,ka=36285,Va=36286,xf=3200,_f=3201,Mf=0,Sf=1,Tn="",Et="srgb",Fi="srgb-linear",es="linear",nt="srgb",ai=7680,Co=519,yf=512,Ef=513,Tf=514,Jl=515,Af=516,bf=517,wf=518,Rf=519,Ga=35044,Po="300 es",Qt=2e3,ts=2001;class Bi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const n=r.indexOf(t);n!==-1&&r.splice(n,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let n=0,a=r.length;n<a;n++)r[n].call(this,e);e.target=null}}}const gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xs=Math.PI/180,Wa=180/Math.PI;function Pn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gt[s&255]+gt[s>>8&255]+gt[s>>16&255]+gt[s>>24&255]+"-"+gt[e&255]+gt[e>>8&255]+"-"+gt[e>>16&15|64]+gt[e>>24&255]+"-"+gt[t&63|128]+gt[t>>8&255]+"-"+gt[t>>16&255]+gt[t>>24&255]+gt[i&255]+gt[i>>8&255]+gt[i>>16&255]+gt[i>>24&255]).toLowerCase()}function qe(s,e,t){return Math.max(e,Math.min(t,s))}function Cf(s,e){return(s%e+e)%e}function _s(s,e,t){return(1-t)*s+t*e}function Jt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function it(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Ye{constructor(e=0,t=0){Ye.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),n=this.x-e.x,a=this.y-e.y;return this.x=n*i-a*r+e.x,this.y=n*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class hr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,n,a,o){let f=i[r+0],u=i[r+1],c=i[r+2],d=i[r+3];const h=n[a+0],l=n[a+1],m=n[a+2],g=n[a+3];if(o===0){e[t+0]=f,e[t+1]=u,e[t+2]=c,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=l,e[t+2]=m,e[t+3]=g;return}if(d!==g||f!==h||u!==l||c!==m){let p=1-o;const v=f*h+u*l+c*m+d*g,b=v>=0?1:-1,A=1-v*v;if(A>Number.EPSILON){const x=Math.sqrt(A),y=Math.atan2(x,v*b);p=Math.sin(p*y)/x,o=Math.sin(o*y)/x}const T=o*b;if(f=f*p+h*T,u=u*p+l*T,c=c*p+m*T,d=d*p+g*T,p===1-o){const x=1/Math.sqrt(f*f+u*u+c*c+d*d);f*=x,u*=x,c*=x,d*=x}}e[t]=f,e[t+1]=u,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,n,a){const o=i[r],f=i[r+1],u=i[r+2],c=i[r+3],d=n[a],h=n[a+1],l=n[a+2],m=n[a+3];return e[t]=o*m+c*d+f*l-u*h,e[t+1]=f*m+c*h+u*d-o*l,e[t+2]=u*m+c*l+o*h-f*d,e[t+3]=c*m-o*d-f*h-u*l,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,n=e._z,a=e._order,o=Math.cos,f=Math.sin,u=o(i/2),c=o(r/2),d=o(n/2),h=f(i/2),l=f(r/2),m=f(n/2);switch(a){case"XYZ":this._x=h*c*d+u*l*m,this._y=u*l*d-h*c*m,this._z=u*c*m+h*l*d,this._w=u*c*d-h*l*m;break;case"YXZ":this._x=h*c*d+u*l*m,this._y=u*l*d-h*c*m,this._z=u*c*m-h*l*d,this._w=u*c*d+h*l*m;break;case"ZXY":this._x=h*c*d-u*l*m,this._y=u*l*d+h*c*m,this._z=u*c*m+h*l*d,this._w=u*c*d-h*l*m;break;case"ZYX":this._x=h*c*d-u*l*m,this._y=u*l*d+h*c*m,this._z=u*c*m-h*l*d,this._w=u*c*d+h*l*m;break;case"YZX":this._x=h*c*d+u*l*m,this._y=u*l*d+h*c*m,this._z=u*c*m-h*l*d,this._w=u*c*d-h*l*m;break;case"XZY":this._x=h*c*d-u*l*m,this._y=u*l*d-h*c*m,this._z=u*c*m+h*l*d,this._w=u*c*d+h*l*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],n=t[8],a=t[1],o=t[5],f=t[9],u=t[2],c=t[6],d=t[10],h=i+o+d;if(h>0){const l=.5/Math.sqrt(h+1);this._w=.25/l,this._x=(c-f)*l,this._y=(n-u)*l,this._z=(a-r)*l}else if(i>o&&i>d){const l=2*Math.sqrt(1+i-o-d);this._w=(c-f)/l,this._x=.25*l,this._y=(r+a)/l,this._z=(n+u)/l}else if(o>d){const l=2*Math.sqrt(1+o-i-d);this._w=(n-u)/l,this._x=(r+a)/l,this._y=.25*l,this._z=(f+c)/l}else{const l=2*Math.sqrt(1+d-i-o);this._w=(a-r)/l,this._x=(n+u)/l,this._y=(f+c)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,n=e._z,a=e._w,o=t._x,f=t._y,u=t._z,c=t._w;return this._x=i*c+a*o+r*u-n*f,this._y=r*c+a*f+n*o-i*u,this._z=n*c+a*u+i*f-r*o,this._w=a*c-i*o-r*f-n*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,n=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+n*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=n,this;const f=1-o*o;if(f<=Number.EPSILON){const l=1-t;return this._w=l*a+t*this._w,this._x=l*i+t*this._x,this._y=l*r+t*this._y,this._z=l*n+t*this._z,this.normalize(),this}const u=Math.sqrt(f),c=Math.atan2(u,o),d=Math.sin((1-t)*c)/u,h=Math.sin(t*c)/u;return this._w=a*d+this._w*h,this._x=i*d+this._x*h,this._y=r*d+this._y*h,this._z=n*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${constructor(e=0,t=0,i=0){$.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Do.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Do.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6]*r,this.y=n[1]*t+n[4]*i+n[7]*r,this.z=n[2]*t+n[5]*i+n[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,n=e.elements,a=1/(n[3]*t+n[7]*i+n[11]*r+n[15]);return this.x=(n[0]*t+n[4]*i+n[8]*r+n[12])*a,this.y=(n[1]*t+n[5]*i+n[9]*r+n[13])*a,this.z=(n[2]*t+n[6]*i+n[10]*r+n[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,n=e.x,a=e.y,o=e.z,f=e.w,u=2*(a*r-o*i),c=2*(o*t-n*r),d=2*(n*i-a*t);return this.x=t+f*u+a*d-o*c,this.y=i+f*c+o*u-n*d,this.z=r+f*d+n*c-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*r,this.y=n[1]*t+n[5]*i+n[9]*r,this.z=n[2]*t+n[6]*i+n[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,n=e.z,a=t.x,o=t.y,f=t.z;return this.x=r*f-n*o,this.y=n*a-i*f,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ms.copy(this).projectOnVector(e),this.sub(Ms)}reflect(e){return this.sub(Ms.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ms=new $,Do=new hr;class ke{constructor(e,t,i,r,n,a,o,f,u){ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,n,a,o,f,u)}set(e,t,i,r,n,a,o,f,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=t,c[4]=n,c[5]=f,c[6]=i,c[7]=a,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,n=this.elements,a=i[0],o=i[3],f=i[6],u=i[1],c=i[4],d=i[7],h=i[2],l=i[5],m=i[8],g=r[0],p=r[3],v=r[6],b=r[1],A=r[4],T=r[7],x=r[2],y=r[5],S=r[8];return n[0]=a*g+o*b+f*x,n[3]=a*p+o*A+f*y,n[6]=a*v+o*T+f*S,n[1]=u*g+c*b+d*x,n[4]=u*p+c*A+d*y,n[7]=u*v+c*T+d*S,n[2]=h*g+l*b+m*x,n[5]=h*p+l*A+m*y,n[8]=h*v+l*T+m*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],a=e[4],o=e[5],f=e[6],u=e[7],c=e[8];return t*a*c-t*o*u-i*n*c+i*o*f+r*n*u-r*a*f}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],a=e[4],o=e[5],f=e[6],u=e[7],c=e[8],d=c*a-o*u,h=o*f-c*n,l=u*n-a*f,m=t*d+i*h+r*l;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/m;return e[0]=d*g,e[1]=(r*u-c*i)*g,e[2]=(o*i-r*a)*g,e[3]=h*g,e[4]=(c*t-r*f)*g,e[5]=(r*n-o*t)*g,e[6]=l*g,e[7]=(i*f-u*t)*g,e[8]=(a*t-i*n)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,n,a,o){const f=Math.cos(n),u=Math.sin(n);return this.set(i*f,i*u,-i*(f*a+u*o)+a+e,-r*u,r*f,-r*(-u*a+f*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ss.makeScale(e,t)),this}rotate(e){return this.premultiply(Ss.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ss.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ss=new ke;function jl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function sr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Pf(){const s=sr("canvas");return s.style.display="block",s}const Io={};function ar(s){s in Io||(Io[s]=!0,console.warn(s))}function Df(s,e,t){return new Promise(function(i,r){function n(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:r();break;case s.TIMEOUT_EXPIRED:setTimeout(n,t);break;default:i()}}setTimeout(n,t)})}const Lo=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uo=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function If(){const s={enabled:!0,workingColorSpace:Fi,spaces:{},convert:function(r,n,a){return this.enabled===!1||n===a||!n||!a||(this.spaces[n].transfer===nt&&(r.r=dn(r.r),r.g=dn(r.g),r.b=dn(r.b)),this.spaces[n].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[n].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===nt&&(r.r=Ci(r.r),r.g=Ci(r.g),r.b=Ci(r.b))),r},workingToColorSpace:function(r,n){return this.convert(r,this.workingColorSpace,n)},colorSpaceToWorking:function(r,n){return this.convert(r,n,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Tn?es:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,n=this.workingColorSpace){return r.fromArray(this.spaces[n].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,n,a){return r.copy(this.spaces[n].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,n){return ar("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(r,n)},toWorkingColorSpace:function(r,n){return ar("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(r,n)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Fi]:{primaries:e,whitePoint:i,transfer:es,toXYZ:Lo,fromXYZ:Uo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:i,transfer:nt,toXYZ:Lo,fromXYZ:Uo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),s}const Je=If();function dn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ci(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let oi;class Lf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{oi===void 0&&(oi=sr("canvas")),oi.width=e.width,oi.height=e.height;const r=oi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=oi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=sr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),n=r.data;for(let a=0;a<n.length;a++)n[a]=dn(n[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(dn(t[i]/255)*255):t[i]=dn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Uf=0;class oo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Pn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let n;if(Array.isArray(r)){n=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?n.push(ys(r[a].image)):n.push(ys(r[a]))}else n=ys(r);i.url=n}return t||(e.images[this.uuid]=i),i}}function ys(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Lf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ff=0;const Es=new $;class xt extends Bi{constructor(e=xt.DEFAULT_IMAGE,t=xt.DEFAULT_MAPPING,i=$n,r=$n,n=jt,a=Zn,o=Wt,f=pn,u=xt.DEFAULT_ANISOTROPY,c=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Pn(),this.name="",this.source=new oo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=n,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=f,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Es).x}get height(){return this.source.getSize(Es).y}get depth(){return this.source.getSize(Es).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case da:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case da:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}xt.DEFAULT_IMAGE=null;xt.DEFAULT_MAPPING=Vl;xt.DEFAULT_ANISOTROPY=1;class ft{constructor(e=0,t=0,i=0,r=1){ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,n=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*n,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*n,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*n,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,n;const f=e.elements,u=f[0],c=f[4],d=f[8],h=f[1],l=f[5],m=f[9],g=f[2],p=f[6],v=f[10];if(Math.abs(c-h)<.01&&Math.abs(d-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+h)<.1&&Math.abs(d+g)<.1&&Math.abs(m+p)<.1&&Math.abs(u+l+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(u+1)/2,T=(l+1)/2,x=(v+1)/2,y=(c+h)/4,S=(d+g)/4,E=(m+p)/4;return A>T&&A>x?A<.01?(i=0,r=.707106781,n=.707106781):(i=Math.sqrt(A),r=y/i,n=S/i):T>x?T<.01?(i=.707106781,r=0,n=.707106781):(r=Math.sqrt(T),i=y/r,n=E/r):x<.01?(i=.707106781,r=.707106781,n=0):(n=Math.sqrt(x),i=S/n,r=E/n),this.set(i,r,n,t),this}let b=Math.sqrt((p-m)*(p-m)+(d-g)*(d-g)+(h-c)*(h-c));return Math.abs(b)<.001&&(b=1),this.x=(p-m)/b,this.y=(d-g)/b,this.z=(h-c)/b,this.w=Math.acos((u+l+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nf extends Bi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);const r={width:e,height:t,depth:i.depth},n=new xt(r);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=n.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,n=this.textures.length;r<n;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new oo(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ri extends Nf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ql extends xt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Of extends xt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dr{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Nt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Nt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Nt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const n=i.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=n.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Nt):Nt.fromBufferAttribute(n,a),Nt.applyMatrix4(e.matrixWorld),this.expandByPoint(Nt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_r.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_r.copy(i.boundingBox)),_r.applyMatrix4(e.matrixWorld),this.union(_r)}const r=e.children;for(let n=0,a=r.length;n<a;n++)this.expandByObject(r[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nt),Nt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gi),Mr.subVectors(this.max,Gi),li.subVectors(e.a,Gi),ci.subVectors(e.b,Gi),fi.subVectors(e.c,Gi),vn.subVectors(ci,li),xn.subVectors(fi,ci),Fn.subVectors(li,fi);let t=[0,-vn.z,vn.y,0,-xn.z,xn.y,0,-Fn.z,Fn.y,vn.z,0,-vn.x,xn.z,0,-xn.x,Fn.z,0,-Fn.x,-vn.y,vn.x,0,-xn.y,xn.x,0,-Fn.y,Fn.x,0];return!Ts(t,li,ci,fi,Mr)||(t=[1,0,0,0,1,0,0,0,1],!Ts(t,li,ci,fi,Mr))?!1:(Sr.crossVectors(vn,xn),t=[Sr.x,Sr.y,Sr.z],Ts(t,li,ci,fi,Mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const nn=[new $,new $,new $,new $,new $,new $,new $,new $],Nt=new $,_r=new dr,li=new $,ci=new $,fi=new $,vn=new $,xn=new $,Fn=new $,Gi=new $,Mr=new $,Sr=new $,Nn=new $;function Ts(s,e,t,i,r){for(let n=0,a=s.length-3;n<=a;n+=3){Nn.fromArray(s,n);const o=r.x*Math.abs(Nn.x)+r.y*Math.abs(Nn.y)+r.z*Math.abs(Nn.z),f=e.dot(Nn),u=t.dot(Nn),c=i.dot(Nn);if(Math.max(-Math.max(f,u,c),Math.min(f,u,c))>o)return!1}return!0}const Bf=new dr,Wi=new $,As=new $;class lo{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Bf.setFromPoints(e).getCenter(i);let r=0;for(let n=0,a=e.length;n<a;n++)r=Math.max(r,i.distanceToSquared(e[n]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wi.subVectors(e,this.center);const t=Wi.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Wi,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(As.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wi.copy(e.center).add(As)),this.expandByPoint(Wi.copy(e.center).sub(As))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const rn=new $,bs=new $,yr=new $,_n=new $,ws=new $,Er=new $,Rs=new $;class zf{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=rn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rn.copy(this.origin).addScaledVector(this.direction,t),rn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){bs.copy(e).add(t).multiplyScalar(.5),yr.copy(t).sub(e).normalize(),_n.copy(this.origin).sub(bs);const n=e.distanceTo(t)*.5,a=-this.direction.dot(yr),o=_n.dot(this.direction),f=-_n.dot(yr),u=_n.lengthSq(),c=Math.abs(1-a*a);let d,h,l,m;if(c>0)if(d=a*f-o,h=a*o-f,m=n*c,d>=0)if(h>=-m)if(h<=m){const g=1/c;d*=g,h*=g,l=d*(d+a*h+2*o)+h*(a*d+h+2*f)+u}else h=n,d=Math.max(0,-(a*h+o)),l=-d*d+h*(h+2*f)+u;else h=-n,d=Math.max(0,-(a*h+o)),l=-d*d+h*(h+2*f)+u;else h<=-m?(d=Math.max(0,-(-a*n+o)),h=d>0?-n:Math.min(Math.max(-n,-f),n),l=-d*d+h*(h+2*f)+u):h<=m?(d=0,h=Math.min(Math.max(-n,-f),n),l=h*(h+2*f)+u):(d=Math.max(0,-(a*n+o)),h=d>0?n:Math.min(Math.max(-n,-f),n),l=-d*d+h*(h+2*f)+u);else h=a>0?-n:n,d=Math.max(0,-(a*h+o)),l=-d*d+h*(h+2*f)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(bs).addScaledVector(yr,h),l}intersectSphere(e,t){rn.subVectors(e.center,this.origin);const i=rn.dot(this.direction),r=rn.dot(rn)-i*i,n=e.radius*e.radius;if(r>n)return null;const a=Math.sqrt(n-r),o=i-a,f=i+a;return f<0?null:o<0?this.at(f,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,n,a,o,f;const u=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),c>=0?(n=(e.min.y-h.y)*c,a=(e.max.y-h.y)*c):(n=(e.max.y-h.y)*c,a=(e.min.y-h.y)*c),i>a||n>r||((n>i||isNaN(i))&&(i=n),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,f=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,f=(e.min.z-h.z)*d),i>f||o>r)||((o>i||i!==i)&&(i=o),(f<r||r!==r)&&(r=f),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,rn)!==null}intersectTriangle(e,t,i,r,n){ws.subVectors(t,e),Er.subVectors(i,e),Rs.crossVectors(ws,Er);let a=this.direction.dot(Rs),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;_n.subVectors(this.origin,e);const f=o*this.direction.dot(Er.crossVectors(_n,Er));if(f<0)return null;const u=o*this.direction.dot(ws.cross(_n));if(u<0||f+u>a)return null;const c=-o*_n.dot(Rs);return c<0?null:this.at(c/a,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ht{constructor(e,t,i,r,n,a,o,f,u,c,d,h,l,m,g,p){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,n,a,o,f,u,c,d,h,l,m,g,p)}set(e,t,i,r,n,a,o,f,u,c,d,h,l,m,g,p){const v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=r,v[1]=n,v[5]=a,v[9]=o,v[13]=f,v[2]=u,v[6]=c,v[10]=d,v[14]=h,v[3]=l,v[7]=m,v[11]=g,v[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/ui.setFromMatrixColumn(e,0).length(),n=1/ui.setFromMatrixColumn(e,1).length(),a=1/ui.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*n,t[5]=i[5]*n,t[6]=i[6]*n,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,n=e.z,a=Math.cos(i),o=Math.sin(i),f=Math.cos(r),u=Math.sin(r),c=Math.cos(n),d=Math.sin(n);if(e.order==="XYZ"){const h=a*c,l=a*d,m=o*c,g=o*d;t[0]=f*c,t[4]=-f*d,t[8]=u,t[1]=l+m*u,t[5]=h-g*u,t[9]=-o*f,t[2]=g-h*u,t[6]=m+l*u,t[10]=a*f}else if(e.order==="YXZ"){const h=f*c,l=f*d,m=u*c,g=u*d;t[0]=h+g*o,t[4]=m*o-l,t[8]=a*u,t[1]=a*d,t[5]=a*c,t[9]=-o,t[2]=l*o-m,t[6]=g+h*o,t[10]=a*f}else if(e.order==="ZXY"){const h=f*c,l=f*d,m=u*c,g=u*d;t[0]=h-g*o,t[4]=-a*d,t[8]=m+l*o,t[1]=l+m*o,t[5]=a*c,t[9]=g-h*o,t[2]=-a*u,t[6]=o,t[10]=a*f}else if(e.order==="ZYX"){const h=a*c,l=a*d,m=o*c,g=o*d;t[0]=f*c,t[4]=m*u-l,t[8]=h*u+g,t[1]=f*d,t[5]=g*u+h,t[9]=l*u-m,t[2]=-u,t[6]=o*f,t[10]=a*f}else if(e.order==="YZX"){const h=a*f,l=a*u,m=o*f,g=o*u;t[0]=f*c,t[4]=g-h*d,t[8]=m*d+l,t[1]=d,t[5]=a*c,t[9]=-o*c,t[2]=-u*c,t[6]=l*d+m,t[10]=h-g*d}else if(e.order==="XZY"){const h=a*f,l=a*u,m=o*f,g=o*u;t[0]=f*c,t[4]=-d,t[8]=u*c,t[1]=h*d+g,t[5]=a*c,t[9]=l*d-m,t[2]=m*d-l,t[6]=o*c,t[10]=g*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hf,e,kf)}lookAt(e,t,i){const r=this.elements;return Rt.subVectors(e,t),Rt.lengthSq()===0&&(Rt.z=1),Rt.normalize(),Mn.crossVectors(i,Rt),Mn.lengthSq()===0&&(Math.abs(i.z)===1?Rt.x+=1e-4:Rt.z+=1e-4,Rt.normalize(),Mn.crossVectors(i,Rt)),Mn.normalize(),Tr.crossVectors(Rt,Mn),r[0]=Mn.x,r[4]=Tr.x,r[8]=Rt.x,r[1]=Mn.y,r[5]=Tr.y,r[9]=Rt.y,r[2]=Mn.z,r[6]=Tr.z,r[10]=Rt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,n=this.elements,a=i[0],o=i[4],f=i[8],u=i[12],c=i[1],d=i[5],h=i[9],l=i[13],m=i[2],g=i[6],p=i[10],v=i[14],b=i[3],A=i[7],T=i[11],x=i[15],y=r[0],S=r[4],E=r[8],_=r[12],M=r[1],R=r[5],C=r[9],I=r[13],B=r[2],L=r[6],O=r[10],U=r[14],F=r[3],N=r[7],V=r[11],k=r[15];return n[0]=a*y+o*M+f*B+u*F,n[4]=a*S+o*R+f*L+u*N,n[8]=a*E+o*C+f*O+u*V,n[12]=a*_+o*I+f*U+u*k,n[1]=c*y+d*M+h*B+l*F,n[5]=c*S+d*R+h*L+l*N,n[9]=c*E+d*C+h*O+l*V,n[13]=c*_+d*I+h*U+l*k,n[2]=m*y+g*M+p*B+v*F,n[6]=m*S+g*R+p*L+v*N,n[10]=m*E+g*C+p*O+v*V,n[14]=m*_+g*I+p*U+v*k,n[3]=b*y+A*M+T*B+x*F,n[7]=b*S+A*R+T*L+x*N,n[11]=b*E+A*C+T*O+x*V,n[15]=b*_+A*I+T*U+x*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],n=e[12],a=e[1],o=e[5],f=e[9],u=e[13],c=e[2],d=e[6],h=e[10],l=e[14],m=e[3],g=e[7],p=e[11],v=e[15];return m*(+n*f*d-r*u*d-n*o*h+i*u*h+r*o*l-i*f*l)+g*(+t*f*l-t*u*h+n*a*h-r*a*l+r*u*c-n*f*c)+p*(+t*u*d-t*o*l-n*a*d+i*a*l+n*o*c-i*u*c)+v*(-r*o*c-t*f*d+t*o*h+r*a*d-i*a*h+i*f*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],a=e[4],o=e[5],f=e[6],u=e[7],c=e[8],d=e[9],h=e[10],l=e[11],m=e[12],g=e[13],p=e[14],v=e[15],b=d*p*u-g*h*u+g*f*l-o*p*l-d*f*v+o*h*v,A=m*h*u-c*p*u-m*f*l+a*p*l+c*f*v-a*h*v,T=c*g*u-m*d*u+m*o*l-a*g*l-c*o*v+a*d*v,x=m*d*f-c*g*f-m*o*h+a*g*h+c*o*p-a*d*p,y=t*b+i*A+r*T+n*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/y;return e[0]=b*S,e[1]=(g*h*n-d*p*n-g*r*l+i*p*l+d*r*v-i*h*v)*S,e[2]=(o*p*n-g*f*n+g*r*u-i*p*u-o*r*v+i*f*v)*S,e[3]=(d*f*n-o*h*n-d*r*u+i*h*u+o*r*l-i*f*l)*S,e[4]=A*S,e[5]=(c*p*n-m*h*n+m*r*l-t*p*l-c*r*v+t*h*v)*S,e[6]=(m*f*n-a*p*n-m*r*u+t*p*u+a*r*v-t*f*v)*S,e[7]=(a*h*n-c*f*n+c*r*u-t*h*u-a*r*l+t*f*l)*S,e[8]=T*S,e[9]=(m*d*n-c*g*n-m*i*l+t*g*l+c*i*v-t*d*v)*S,e[10]=(a*g*n-m*o*n+m*i*u-t*g*u-a*i*v+t*o*v)*S,e[11]=(c*o*n-a*d*n-c*i*u+t*d*u+a*i*l-t*o*l)*S,e[12]=x*S,e[13]=(c*g*r-m*d*r+m*i*h-t*g*h-c*i*p+t*d*p)*S,e[14]=(m*o*r-a*g*r-m*i*f+t*g*f+a*i*p-t*o*p)*S,e[15]=(a*d*r-c*o*r+c*i*f-t*d*f-a*i*h+t*o*h)*S,this}scale(e){const t=this.elements,i=e.x,r=e.y,n=e.z;return t[0]*=i,t[4]*=r,t[8]*=n,t[1]*=i,t[5]*=r,t[9]*=n,t[2]*=i,t[6]*=r,t[10]*=n,t[3]*=i,t[7]*=r,t[11]*=n,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),n=1-i,a=e.x,o=e.y,f=e.z,u=n*a,c=n*o;return this.set(u*a+i,u*o-r*f,u*f+r*o,0,u*o+r*f,c*o+i,c*f-r*a,0,u*f-r*o,c*f+r*a,n*f*f+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,n,a){return this.set(1,i,n,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,n=t._x,a=t._y,o=t._z,f=t._w,u=n+n,c=a+a,d=o+o,h=n*u,l=n*c,m=n*d,g=a*c,p=a*d,v=o*d,b=f*u,A=f*c,T=f*d,x=i.x,y=i.y,S=i.z;return r[0]=(1-(g+v))*x,r[1]=(l+T)*x,r[2]=(m-A)*x,r[3]=0,r[4]=(l-T)*y,r[5]=(1-(h+v))*y,r[6]=(p+b)*y,r[7]=0,r[8]=(m+A)*S,r[9]=(p-b)*S,r[10]=(1-(h+g))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let n=ui.set(r[0],r[1],r[2]).length();const a=ui.set(r[4],r[5],r[6]).length(),o=ui.set(r[8],r[9],r[10]).length();this.determinant()<0&&(n=-n),e.x=r[12],e.y=r[13],e.z=r[14],Ot.copy(this);const u=1/n,c=1/a,d=1/o;return Ot.elements[0]*=u,Ot.elements[1]*=u,Ot.elements[2]*=u,Ot.elements[4]*=c,Ot.elements[5]*=c,Ot.elements[6]*=c,Ot.elements[8]*=d,Ot.elements[9]*=d,Ot.elements[10]*=d,t.setFromRotationMatrix(Ot),i.x=n,i.y=a,i.z=o,this}makePerspective(e,t,i,r,n,a,o=Qt,f=!1){const u=this.elements,c=2*n/(t-e),d=2*n/(i-r),h=(t+e)/(t-e),l=(i+r)/(i-r);let m,g;if(f)m=n/(a-n),g=a*n/(a-n);else if(o===Qt)m=-(a+n)/(a-n),g=-2*a*n/(a-n);else if(o===ts)m=-a/(a-n),g=-a*n/(a-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=d,u[9]=l,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=g,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,n,a,o=Qt,f=!1){const u=this.elements,c=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),l=-(i+r)/(i-r);let m,g;if(f)m=1/(a-n),g=a/(a-n);else if(o===Qt)m=-2/(a-n),g=-(a+n)/(a-n);else if(o===ts)m=-1/(a-n),g=-n/(a-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=d,u[9]=0,u[13]=l,u[2]=0,u[6]=0,u[10]=m,u[14]=g,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ui=new $,Ot=new ht,Hf=new $(0,0,0),kf=new $(1,1,1),Mn=new $,Tr=new $,Rt=new $,Fo=new ht,No=new hr;class mn{constructor(e=0,t=0,i=0,r=mn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,n=r[0],a=r[4],o=r[8],f=r[1],u=r[5],c=r[9],d=r[2],h=r[6],l=r[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,l),this._z=Math.atan2(-a,n)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,l),this._z=Math.atan2(f,u)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,l),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(f,n));break;case"ZYX":this._y=Math.asin(-qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,l),this._z=Math.atan2(f,n)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,l));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,l),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Fo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fo,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return No.setFromEuler(this),this.setFromQuaternion(No,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mn.DEFAULT_ORDER="XYZ";class ec{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vf=0;const Oo=new $,hi=new hr,sn=new ht,Ar=new $,Xi=new $,Gf=new $,Wf=new hr,Bo=new $(1,0,0),zo=new $(0,1,0),Ho=new $(0,0,1),ko={type:"added"},Xf={type:"removed"},di={type:"childadded",child:null},Cs={type:"childremoved",child:null};class At extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=At.DEFAULT_UP.clone();const e=new $,t=new mn,i=new hr,r=new $(1,1,1);function n(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(n),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ht},normalMatrix:{value:new ke}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=At.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ec,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hi.setFromAxisAngle(e,t),this.quaternion.multiply(hi),this}rotateOnWorldAxis(e,t){return hi.setFromAxisAngle(e,t),this.quaternion.premultiply(hi),this}rotateX(e){return this.rotateOnAxis(Bo,e)}rotateY(e){return this.rotateOnAxis(zo,e)}rotateZ(e){return this.rotateOnAxis(Ho,e)}translateOnAxis(e,t){return Oo.copy(e).applyQuaternion(this.quaternion),this.position.add(Oo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bo,e)}translateY(e){return this.translateOnAxis(zo,e)}translateZ(e){return this.translateOnAxis(Ho,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(sn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ar.copy(e):Ar.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Xi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sn.lookAt(Xi,Ar,this.up):sn.lookAt(Ar,Xi,this.up),this.quaternion.setFromRotationMatrix(sn),r&&(sn.extractRotation(r.matrixWorld),hi.setFromRotationMatrix(sn),this.quaternion.premultiply(hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ko),di.child=e,this.dispatchEvent(di),di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xf),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),sn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),sn.multiply(e.parent.matrixWorld)),e.applyMatrix4(sn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ko),di.child=e,this.dispatchEvent(di),di.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let n=0,a=r.length;n<a;n++)r[n].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,e,Gf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,Wf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let n=0,a=r.length;n<a;n++)r[n].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function n(o,f){return o[f.uuid]===void 0&&(o[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=n(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const f=o.shapes;if(Array.isArray(f))for(let u=0,c=f.length;u<c;u++){const d=f[u];n(e.shapes,d)}else n(e.shapes,f)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let f=0,u=this.material.length;f<u;f++)o.push(n(e.materials,this.material[f]));r.material=o}else r.material=n(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const f=this.animations[o];r.animations.push(n(e.animations,f))}}if(t){const o=a(e.geometries),f=a(e.materials),u=a(e.textures),c=a(e.images),d=a(e.shapes),h=a(e.skeletons),l=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),f.length>0&&(i.materials=f),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),l.length>0&&(i.animations=l),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){const f=[];for(const u in o){const c=o[u];delete c.metadata,f.push(c)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}At.DEFAULT_UP=new $(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bt=new $,an=new $,Ps=new $,on=new $,pi=new $,mi=new $,Vo=new $,Ds=new $,Is=new $,Ls=new $,Us=new ft,Fs=new ft,Ns=new ft;class Ut{constructor(e=new $,t=new $,i=new $){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Bt.subVectors(e,t),r.cross(Bt);const n=r.lengthSq();return n>0?r.multiplyScalar(1/Math.sqrt(n)):r.set(0,0,0)}static getBarycoord(e,t,i,r,n){Bt.subVectors(r,t),an.subVectors(i,t),Ps.subVectors(e,t);const a=Bt.dot(Bt),o=Bt.dot(an),f=Bt.dot(Ps),u=an.dot(an),c=an.dot(Ps),d=a*u-o*o;if(d===0)return n.set(0,0,0),null;const h=1/d,l=(u*f-o*c)*h,m=(a*c-o*f)*h;return n.set(1-l-m,m,l)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,on)===null?!1:on.x>=0&&on.y>=0&&on.x+on.y<=1}static getInterpolation(e,t,i,r,n,a,o,f){return this.getBarycoord(e,t,i,r,on)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(n,on.x),f.addScaledVector(a,on.y),f.addScaledVector(o,on.z),f)}static getInterpolatedAttribute(e,t,i,r,n,a){return Us.setScalar(0),Fs.setScalar(0),Ns.setScalar(0),Us.fromBufferAttribute(e,t),Fs.fromBufferAttribute(e,i),Ns.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Us,n.x),a.addScaledVector(Fs,n.y),a.addScaledVector(Ns,n.z),a}static isFrontFacing(e,t,i,r){return Bt.subVectors(i,t),an.subVectors(e,t),Bt.cross(an).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bt.subVectors(this.c,this.b),an.subVectors(this.a,this.b),Bt.cross(an).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ut.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ut.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,n){return Ut.getInterpolation(e,this.a,this.b,this.c,t,i,r,n)}containsPoint(e){return Ut.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ut.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,n=this.c;let a,o;pi.subVectors(r,i),mi.subVectors(n,i),Ds.subVectors(e,i);const f=pi.dot(Ds),u=mi.dot(Ds);if(f<=0&&u<=0)return t.copy(i);Is.subVectors(e,r);const c=pi.dot(Is),d=mi.dot(Is);if(c>=0&&d<=c)return t.copy(r);const h=f*d-c*u;if(h<=0&&f>=0&&c<=0)return a=f/(f-c),t.copy(i).addScaledVector(pi,a);Ls.subVectors(e,n);const l=pi.dot(Ls),m=mi.dot(Ls);if(m>=0&&l<=m)return t.copy(n);const g=l*u-f*m;if(g<=0&&u>=0&&m<=0)return o=u/(u-m),t.copy(i).addScaledVector(mi,o);const p=c*m-l*d;if(p<=0&&d-c>=0&&l-m>=0)return Vo.subVectors(n,r),o=(d-c)/(d-c+(l-m)),t.copy(r).addScaledVector(Vo,o);const v=1/(p+g+h);return a=g*v,o=h*v,t.copy(i).addScaledVector(pi,a).addScaledVector(mi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const tc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},br={h:0,s:0,l:0};function Os(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class et{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Je.workingColorSpace){if(e=Cf(e,1),t=qe(t,0,1),i=qe(i,0,1),t===0)this.r=this.g=this.b=i;else{const n=i<=.5?i*(1+t):i+t-i*t,a=2*i-n;this.r=Os(a,n,e+1/3),this.g=Os(a,n,e),this.b=Os(a,n,e-1/3)}return Je.colorSpaceToWorking(this,r),this}setStyle(e,t=Et){function i(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let n;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,t);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const n=r[1],a=n.length;if(a===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(n,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){const i=tc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dn(e.r),this.g=dn(e.g),this.b=dn(e.b),this}copyLinearToSRGB(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return Je.workingToColorSpace(vt.copy(this),e),Math.round(qe(vt.r*255,0,255))*65536+Math.round(qe(vt.g*255,0,255))*256+Math.round(qe(vt.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(vt.copy(this),t);const i=vt.r,r=vt.g,n=vt.b,a=Math.max(i,r,n),o=Math.min(i,r,n);let f,u;const c=(o+a)/2;if(o===a)f=0,u=0;else{const d=a-o;switch(u=c<=.5?d/(a+o):d/(2-a-o),a){case i:f=(r-n)/d+(r<n?6:0);break;case r:f=(n-i)/d+2;break;case n:f=(i-r)/d+4;break}f/=6}return e.h=f,e.s=u,e.l=c,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(vt.copy(this),t),e.r=vt.r,e.g=vt.g,e.b=vt.b,e}getStyle(e=Et){Je.workingToColorSpace(vt.copy(this),e);const t=vt.r,i=vt.g,r=vt.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Sn),this.setHSL(Sn.h+e,Sn.s+t,Sn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Sn),e.getHSL(br);const i=_s(Sn.h,br.h,t),r=_s(Sn.s,br.s,t),n=_s(Sn.l,br.l,t);return this.setHSL(i,r,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,n=e.elements;return this.r=n[0]*t+n[3]*i+n[6]*r,this.g=n[1]*t+n[4]*i+n[7]*r,this.b=n[2]*t+n[5]*i+n[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vt=new et;et.NAMES=tc;let Yf=0;class pr extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Pn(),this.name="",this.type="Material",this.blending=Ri,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=na,this.blendDst=ia,this.blendEquation=Xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Ii,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Co,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ai,this.stencilZFail=ai,this.stencilZPass=ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(i.blending=this.blending),this.side!==Dn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==na&&(i.blendSrc=this.blendSrc),this.blendDst!==ia&&(i.blendDst=this.blendDst),this.blendEquation!==Xn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ii&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Co&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ai&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ai&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ai&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(n){const a=[];for(const o in n){const f=n[o];delete f.metadata,a.push(f)}return a}if(t){const n=r(e.textures),a=r(e.images);n.length>0&&(i.textures=n),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let n=0;n!==r;++n)i[n]=t[n].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class zi extends pr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ut=new $,wr=new Ye;let qf=0;class Yt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ga,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,n=this.itemSize;r<n;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wr.fromBufferAttribute(this,t),wr.applyMatrix3(e),this.setXY(t,wr.x,wr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix3(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix4(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ut.fromBufferAttribute(this,t),ut.applyNormalMatrix(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ut.fromBufferAttribute(this,t),ut.transformDirection(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Jt(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=it(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jt(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jt(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jt(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),i=it(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),i=it(i,this.array),r=it(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),i=it(i,this.array),r=it(r,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ga&&(e.usage=this.usage),e}}class nc extends Yt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ic extends Yt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class en extends Yt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Kf=0;const It=new ht,Bs=new At,gi=new $,Ct=new dr,Yi=new dr,mt=new $;class gn extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jl(e)?ic:nc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const n=new ke().getNormalMatrix(e);i.applyNormalMatrix(n),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return It.makeRotationFromQuaternion(e),this.applyMatrix4(It),this}rotateX(e){return It.makeRotationX(e),this.applyMatrix4(It),this}rotateY(e){return It.makeRotationY(e),this.applyMatrix4(It),this}rotateZ(e){return It.makeRotationZ(e),this.applyMatrix4(It),this}translate(e,t,i){return It.makeTranslation(e,t,i),this.applyMatrix4(It),this}scale(e,t,i){return It.makeScale(e,t,i),this.applyMatrix4(It),this}lookAt(e){return Bs.lookAt(e),Bs.updateMatrix(),this.applyMatrix4(Bs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gi).negate(),this.translate(gi.x,gi.y,gi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,n=e.length;r<n;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new en(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const n=t[i];Ct.setFromBufferAttribute(n),this.morphTargetsRelative?(mt.addVectors(this.boundingBox.min,Ct.min),this.boundingBox.expandByPoint(mt),mt.addVectors(this.boundingBox.max,Ct.max),this.boundingBox.expandByPoint(mt)):(this.boundingBox.expandByPoint(Ct.min),this.boundingBox.expandByPoint(Ct.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const i=this.boundingSphere.center;if(Ct.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){const o=t[n];Yi.setFromBufferAttribute(o),this.morphTargetsRelative?(mt.addVectors(Ct.min,Yi.min),Ct.expandByPoint(mt),mt.addVectors(Ct.max,Yi.max),Ct.expandByPoint(mt)):(Ct.expandByPoint(Yi.min),Ct.expandByPoint(Yi.max))}Ct.getCenter(i);let r=0;for(let n=0,a=e.count;n<a;n++)mt.fromBufferAttribute(e,n),r=Math.max(r,i.distanceToSquared(mt));if(t)for(let n=0,a=t.length;n<a;n++){const o=t[n],f=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)mt.fromBufferAttribute(o,u),f&&(gi.fromBufferAttribute(e,u),mt.add(gi)),r=Math.max(r,i.distanceToSquared(mt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,n=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],f=[];for(let E=0;E<i.count;E++)o[E]=new $,f[E]=new $;const u=new $,c=new $,d=new $,h=new Ye,l=new Ye,m=new Ye,g=new $,p=new $;function v(E,_,M){u.fromBufferAttribute(i,E),c.fromBufferAttribute(i,_),d.fromBufferAttribute(i,M),h.fromBufferAttribute(n,E),l.fromBufferAttribute(n,_),m.fromBufferAttribute(n,M),c.sub(u),d.sub(u),l.sub(h),m.sub(h);const R=1/(l.x*m.y-m.x*l.y);isFinite(R)&&(g.copy(c).multiplyScalar(m.y).addScaledVector(d,-l.y).multiplyScalar(R),p.copy(d).multiplyScalar(l.x).addScaledVector(c,-m.x).multiplyScalar(R),o[E].add(g),o[_].add(g),o[M].add(g),f[E].add(p),f[_].add(p),f[M].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let E=0,_=b.length;E<_;++E){const M=b[E],R=M.start,C=M.count;for(let I=R,B=R+C;I<B;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const A=new $,T=new $,x=new $,y=new $;function S(E){x.fromBufferAttribute(r,E),y.copy(x);const _=o[E];A.copy(_),A.sub(x.multiplyScalar(x.dot(_))).normalize(),T.crossVectors(y,_);const R=T.dot(f[E])<0?-1:1;a.setXYZW(E,A.x,A.y,A.z,R)}for(let E=0,_=b.length;E<_;++E){const M=b[E],R=M.start,C=M.count;for(let I=R,B=R+C;I<B;I+=3)S(e.getX(I+0)),S(e.getX(I+1)),S(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,l=i.count;h<l;h++)i.setXYZ(h,0,0,0);const r=new $,n=new $,a=new $,o=new $,f=new $,u=new $,c=new $,d=new $;if(e)for(let h=0,l=e.count;h<l;h+=3){const m=e.getX(h+0),g=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,m),n.fromBufferAttribute(t,g),a.fromBufferAttribute(t,p),c.subVectors(a,n),d.subVectors(r,n),c.cross(d),o.fromBufferAttribute(i,m),f.fromBufferAttribute(i,g),u.fromBufferAttribute(i,p),o.add(c),f.add(c),u.add(c),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(g,f.x,f.y,f.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let h=0,l=t.count;h<l;h+=3)r.fromBufferAttribute(t,h+0),n.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),c.subVectors(a,n),d.subVectors(r,n),c.cross(d),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)mt.fromBufferAttribute(e,t),mt.normalize(),e.setXYZ(t,mt.x,mt.y,mt.z)}toNonIndexed(){function e(o,f){const u=o.array,c=o.itemSize,d=o.normalized,h=new u.constructor(f.length*c);let l=0,m=0;for(let g=0,p=f.length;g<p;g++){o.isInterleavedBufferAttribute?l=f[g]*o.data.stride+o.offset:l=f[g]*c;for(let v=0;v<c;v++)h[m++]=u[l++]}return new Yt(h,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new gn,i=this.index.array,r=this.attributes;for(const o in r){const f=r[o],u=e(f,i);t.setAttribute(o,u)}const n=this.morphAttributes;for(const o in n){const f=[],u=n[o];for(let c=0,d=u.length;c<d;c++){const h=u[c],l=e(h,i);f.push(l)}t.morphAttributes[o]=f}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,f=a.length;o<f;o++){const u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const u in f)f[u]!==void 0&&(e[u]=f[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const f in i){const u=i[f];e.data.attributes[f]=u.toJSON(e.data)}const r={};let n=!1;for(const f in this.morphAttributes){const u=this.morphAttributes[f],c=[];for(let d=0,h=u.length;d<h;d++){const l=u[d];c.push(l.toJSON(e.data))}c.length>0&&(r[f]=c,n=!0)}n&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const n=e.morphAttributes;for(const u in n){const c=[],d=n[u];for(let h=0,l=d.length;h<l;h++)c.push(d[h].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,c=a.length;u<c;u++){const d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Go=new ht,On=new zf,Rr=new lo,Wo=new $,Cr=new $,Pr=new $,Dr=new $,zs=new $,Ir=new $,Xo=new $,Lr=new $;class Ft extends At{constructor(e=new gn,t=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=r.length;n<a;n++){const o=r[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=n}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,n=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(n&&o){Ir.set(0,0,0);for(let f=0,u=n.length;f<u;f++){const c=o[f],d=n[f];c!==0&&(zs.fromBufferAttribute(d,e),a?Ir.addScaledVector(zs,c):Ir.addScaledVector(zs.sub(t),c))}t.add(Ir)}return t}raycast(e,t){const i=this.geometry,r=this.material,n=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rr.copy(i.boundingSphere),Rr.applyMatrix4(n),On.copy(e.ray).recast(e.near),!(Rr.containsPoint(On.origin)===!1&&(On.intersectSphere(Rr,Wo)===null||On.origin.distanceToSquared(Wo)>(e.far-e.near)**2))&&(Go.copy(n).invert(),On.copy(e.ray).applyMatrix4(Go),!(i.boundingBox!==null&&On.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,On)))}_computeIntersections(e,t,i){let r;const n=this.geometry,a=this.material,o=n.index,f=n.attributes.position,u=n.attributes.uv,c=n.attributes.uv1,d=n.attributes.normal,h=n.groups,l=n.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=h.length;m<g;m++){const p=h[m],v=a[p.materialIndex],b=Math.max(p.start,l.start),A=Math.min(o.count,Math.min(p.start+p.count,l.start+l.count));for(let T=b,x=A;T<x;T+=3){const y=o.getX(T),S=o.getX(T+1),E=o.getX(T+2);r=Ur(this,v,e,i,u,c,d,y,S,E),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const m=Math.max(0,l.start),g=Math.min(o.count,l.start+l.count);for(let p=m,v=g;p<v;p+=3){const b=o.getX(p),A=o.getX(p+1),T=o.getX(p+2);r=Ur(this,a,e,i,u,c,d,b,A,T),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(f!==void 0)if(Array.isArray(a))for(let m=0,g=h.length;m<g;m++){const p=h[m],v=a[p.materialIndex],b=Math.max(p.start,l.start),A=Math.min(f.count,Math.min(p.start+p.count,l.start+l.count));for(let T=b,x=A;T<x;T+=3){const y=T,S=T+1,E=T+2;r=Ur(this,v,e,i,u,c,d,y,S,E),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const m=Math.max(0,l.start),g=Math.min(f.count,l.start+l.count);for(let p=m,v=g;p<v;p+=3){const b=p,A=p+1,T=p+2;r=Ur(this,a,e,i,u,c,d,b,A,T),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function $f(s,e,t,i,r,n,a,o){let f;if(e.side===Tt?f=i.intersectTriangle(a,n,r,!0,o):f=i.intersectTriangle(r,n,a,e.side===Dn,o),f===null)return null;Lr.copy(o),Lr.applyMatrix4(s.matrixWorld);const u=t.ray.origin.distanceTo(Lr);return u<t.near||u>t.far?null:{distance:u,point:Lr.clone(),object:s}}function Ur(s,e,t,i,r,n,a,o,f,u){s.getVertexPosition(o,Cr),s.getVertexPosition(f,Pr),s.getVertexPosition(u,Dr);const c=$f(s,e,t,i,Cr,Pr,Dr,Xo);if(c){const d=new $;Ut.getBarycoord(Xo,Cr,Pr,Dr,d),r&&(c.uv=Ut.getInterpolatedAttribute(r,o,f,u,d,new Ye)),n&&(c.uv1=Ut.getInterpolatedAttribute(n,o,f,u,d,new Ye)),a&&(c.normal=Ut.getInterpolatedAttribute(a,o,f,u,d,new $),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const h={a:o,b:f,c:u,normal:new $,materialIndex:0};Ut.getNormal(Cr,Pr,Dr,h.normal),c.face=h,c.barycoord=d}return c}class mr extends gn{constructor(e=1,t=1,i=1,r=1,n=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:n,depthSegments:a};const o=this;r=Math.floor(r),n=Math.floor(n),a=Math.floor(a);const f=[],u=[],c=[],d=[];let h=0,l=0;m("z","y","x",-1,-1,i,t,e,a,n,0),m("z","y","x",1,-1,i,t,-e,a,n,1),m("x","z","y",1,1,e,i,t,r,a,2),m("x","z","y",1,-1,e,i,-t,r,a,3),m("x","y","z",1,-1,e,t,i,r,n,4),m("x","y","z",-1,-1,e,t,-i,r,n,5),this.setIndex(f),this.setAttribute("position",new en(u,3)),this.setAttribute("normal",new en(c,3)),this.setAttribute("uv",new en(d,2));function m(g,p,v,b,A,T,x,y,S,E,_){const M=T/S,R=x/E,C=T/2,I=x/2,B=y/2,L=S+1,O=E+1;let U=0,F=0;const N=new $;for(let V=0;V<O;V++){const k=V*R-I;for(let ee=0;ee<L;ee++){const fe=ee*M-C;N[g]=fe*b,N[p]=k*A,N[v]=B,u.push(N.x,N.y,N.z),N[g]=0,N[p]=0,N[v]=y>0?1:-1,c.push(N.x,N.y,N.z),d.push(ee/S),d.push(1-V/E),U+=1}}for(let V=0;V<E;V++)for(let k=0;k<S;k++){const ee=h+k+L*V,fe=h+k+L*(V+1),le=h+(k+1)+L*(V+1),we=h+(k+1)+L*V;f.push(ee,fe,we),f.push(fe,le,we),F+=6}o.addGroup(l,F,_),l+=F,h+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ni(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const r=s[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function St(s){const e={};for(let t=0;t<s.length;t++){const i=Ni(s[t]);for(const r in i)e[r]=i[r]}return e}function Zf(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function rc(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const Jf={clone:Ni,merge:St};var jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class In extends pr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jf,this.fragmentShader=Qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ni(e.uniforms),this.uniformsGroups=Zf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class sc extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Qt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const yn=new $,Yo=new Ye,qo=new Ye;class Vt extends sc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Wa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wa*2*Math.atan(Math.tan(xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yn.x,yn.y).multiplyScalar(-e/yn.z),yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yn.x,yn.y).multiplyScalar(-e/yn.z)}getViewSize(e,t){return this.getViewBounds(e,Yo,qo),t.subVectors(qo,Yo)}setViewOffset(e,t,i,r,n,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(xs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,n=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const f=a.fullWidth,u=a.fullHeight;n+=a.offsetX*r/f,t-=a.offsetY*i/u,r*=a.width/f,i*=a.height/u}const o=this.filmOffset;o!==0&&(n+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const vi=-90,xi=1;class eu extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Vt(vi,xi,e,t);r.layers=this.layers,this.add(r);const n=new Vt(vi,xi,e,t);n.layers=this.layers,this.add(n);const a=new Vt(vi,xi,e,t);a.layers=this.layers,this.add(a);const o=new Vt(vi,xi,e,t);o.layers=this.layers,this.add(o);const f=new Vt(vi,xi,e,t);f.layers=this.layers,this.add(f);const u=new Vt(vi,xi,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,n,a,o,f]=t;for(const u of t)this.remove(u);if(e===Qt)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===ts)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[n,a,o,f,u,c]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),l=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,n),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,f),e.setRenderTarget(i,4,r),e.render(t,u),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,c),e.setRenderTarget(d,h,l),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class ac extends xt{constructor(e=[],t=Li,i,r,n,a,o,f,u,c){super(e,t,i,r,n,a,o,f,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class tu extends ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ac(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new mr(5,5,5),n=new In({name:"CubemapFromEquirect",uniforms:Ni(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tt,blending:Rn});n.uniforms.tEquirect.value=t;const a=new Ft(r,n),o=t.minFilter;return t.minFilter===Zn&&(t.minFilter=jt),new eu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const n=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(n)}}class Zi extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nu={type:"move"};class Hs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,n=null,a=null;const o=this._targetRay,f=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const g of e.hand.values()){const p=t.getJointPose(g,i),v=this._getHandJoint(u,g);p!==null&&(v.matrix.fromArray(p.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=p.radius),v.visible=p!==null}const c=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=c.position.distanceTo(d.position),l=.02,m=.005;u.inputState.pinching&&h>l+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=l-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,i),n!==null&&(f.matrix.fromArray(n.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,n.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(n.linearVelocity)):f.hasLinearVelocity=!1,n.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(n.angularVelocity)):f.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&n!==null&&(r=n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nu)))}return o!==null&&(o.visible=r!==null),f!==null&&(f.visible=n!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Zi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class iu extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ru{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ga,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,n=this.stride;r<n;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Mt=new $;class ns{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Jt(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=it(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Jt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Jt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Jt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Jt(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),i=it(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),i=it(i,this.array),r=it(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),i=it(i,this.array),r=it(r,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=n,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)t.push(this.data.array[r+n])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ns(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)t.push(this.data.array[r+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class co extends pr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let _i;const qi=new $,Mi=new $,Si=new $,yi=new Ye,Ki=new Ye,oc=new ht,Fr=new $,$i=new $,Nr=new $,Ko=new Ye,ks=new Ye,$o=new Ye;class lc extends At{constructor(e=new co){if(super(),this.isSprite=!0,this.type="Sprite",_i===void 0){_i=new gn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ru(t,5);_i.setIndex([0,1,2,0,2,3]),_i.setAttribute("position",new ns(i,3,0,!1)),_i.setAttribute("uv",new ns(i,2,3,!1))}this.geometry=_i,this.material=e,this.center=new Ye(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mi.setFromMatrixScale(this.matrixWorld),oc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Si.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mi.multiplyScalar(-Si.z);const i=this.material.rotation;let r,n;i!==0&&(n=Math.cos(i),r=Math.sin(i));const a=this.center;Or(Fr.set(-.5,-.5,0),Si,a,Mi,r,n),Or($i.set(.5,-.5,0),Si,a,Mi,r,n),Or(Nr.set(.5,.5,0),Si,a,Mi,r,n),Ko.set(0,0),ks.set(1,0),$o.set(1,1);let o=e.ray.intersectTriangle(Fr,$i,Nr,!1,qi);if(o===null&&(Or($i.set(-.5,.5,0),Si,a,Mi,r,n),ks.set(0,1),o=e.ray.intersectTriangle(Fr,Nr,$i,!1,qi),o===null))return;const f=e.ray.origin.distanceTo(qi);f<e.near||f>e.far||t.push({distance:f,point:qi.clone(),uv:Ut.getInterpolation(qi,Fr,$i,Nr,Ko,ks,$o,new Ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Or(s,e,t,i,r,n){yi.subVectors(s,t).addScalar(.5).multiply(i),r!==void 0?(Ki.x=n*yi.x-r*yi.y,Ki.y=r*yi.x+n*yi.y):Ki.copy(yi),s.copy(e),s.x+=Ki.x,s.y+=Ki.y,s.applyMatrix4(oc)}const Vs=new $,su=new $,au=new ke;class Vn{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Vs.subVectors(i,t).cross(su.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Vs),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const n=-(e.start.dot(this.normal)+this.constant)/r;return n<0||n>1?null:t.copy(e.start).addScaledVector(i,n)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||au.getNormalMatrix(e),r=this.coplanarPoint(Vs).applyMatrix4(e),n=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bn=new lo,ou=new Ye(.5,.5),Br=new $;class cc{constructor(e=new Vn,t=new Vn,i=new Vn,r=new Vn,n=new Vn,a=new Vn){this.planes=[e,t,i,r,n,a]}set(e,t,i,r,n,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(n),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Qt,i=!1){const r=this.planes,n=e.elements,a=n[0],o=n[1],f=n[2],u=n[3],c=n[4],d=n[5],h=n[6],l=n[7],m=n[8],g=n[9],p=n[10],v=n[11],b=n[12],A=n[13],T=n[14],x=n[15];if(r[0].setComponents(u-a,l-c,v-m,x-b).normalize(),r[1].setComponents(u+a,l+c,v+m,x+b).normalize(),r[2].setComponents(u+o,l+d,v+g,x+A).normalize(),r[3].setComponents(u-o,l-d,v-g,x-A).normalize(),i)r[4].setComponents(f,h,p,T).normalize(),r[5].setComponents(u-f,l-h,v-p,x-T).normalize();else if(r[4].setComponents(u-f,l-h,v-p,x-T).normalize(),t===Qt)r[5].setComponents(u+f,l+h,v+p,x+T).normalize();else if(t===ts)r[5].setComponents(f,h,p,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bn)}intersectsSprite(e){Bn.center.set(0,0,0);const t=ou.distanceTo(e.center);return Bn.radius=.7071067811865476+t,Bn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bn)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Br.x=r.normal.x>0?e.max.x:e.min.x,Br.y=r.normal.y>0?e.max.y:e.min.y,Br.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Br)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class fc extends xt{constructor(e,t,i,r,n,a,o,f,u){super(e,t,i,r,n,a,o,f,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class uc extends xt{constructor(e,t,i=ii,r,n,a,o=Xt,f=Xt,u,c=ir,d=1){if(c!==ir&&c!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,n,a,o,f,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class hc extends xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Hi extends gn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const n=e/2,a=t/2,o=Math.floor(i),f=Math.floor(r),u=o+1,c=f+1,d=e/o,h=t/f,l=[],m=[],g=[],p=[];for(let v=0;v<c;v++){const b=v*h-a;for(let A=0;A<u;A++){const T=A*d-n;m.push(T,-b,0),g.push(0,0,1),p.push(A/o),p.push(1-v/f)}}for(let v=0;v<f;v++)for(let b=0;b<o;b++){const A=b+u*v,T=b+u*(v+1),x=b+1+u*(v+1),y=b+1+u*v;l.push(A,T,y),l.push(T,x,y)}this.setIndex(l),this.setAttribute("position",new en(m,3)),this.setAttribute("normal",new en(g,3)),this.setAttribute("uv",new en(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hi(e.width,e.height,e.widthSegments,e.heightSegments)}}class fo extends gn{constructor(e=.5,t=1,i=32,r=1,n=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:n,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],f=[],u=[],c=[];let d=e;const h=(t-e)/r,l=new $,m=new Ye;for(let g=0;g<=r;g++){for(let p=0;p<=i;p++){const v=n+p/i*a;l.x=d*Math.cos(v),l.y=d*Math.sin(v),f.push(l.x,l.y,l.z),u.push(0,0,1),m.x=(l.x/t+1)/2,m.y=(l.y/t+1)/2,c.push(m.x,m.y)}d+=h}for(let g=0;g<r;g++){const p=g*(i+1);for(let v=0;v<i;v++){const b=v+p,A=b,T=b+i+1,x=b+i+2,y=b+1;o.push(A,T,y),o.push(T,x,y)}}this.setIndex(o),this.setAttribute("position",new en(f,3)),this.setAttribute("normal",new en(u,3)),this.setAttribute("uv",new en(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class lu extends pr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class cu extends pr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Gs={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class fu{constructor(e,t,i){const r=this;let n=!1,a=0,o=0,f;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){o++,n===!1&&r.onStart!==void 0&&r.onStart(c,a,o),n=!0},this.itemEnd=function(c){a++,r.onProgress!==void 0&&r.onProgress(c,a,o),a===o&&(n=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return f?f(c):c},this.setURLModifier=function(c){return f=c,this},this.addHandler=function(c,d){return u.push(c,d),this},this.removeHandler=function(c){const d=u.indexOf(c);return d!==-1&&u.splice(d,2),this},this.getHandler=function(c){for(let d=0,h=u.length;d<h;d+=2){const l=u[d],m=u[d+1];if(l.global&&(l.lastIndex=0),l.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const uu=new fu;class uo{constructor(e){this.manager=e!==void 0?e:uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,n){i.load(e,r,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}uo.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ei=new WeakMap;class hu extends uo{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const n=this,a=Gs.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)n.manager.itemStart(e),setTimeout(function(){t&&t(a),n.manager.itemEnd(e)},0);else{let d=Ei.get(a);d===void 0&&(d=[],Ei.set(a,d)),d.push({onLoad:t,onError:r})}return a}const o=sr("img");function f(){c(),t&&t(this);const d=Ei.get(this)||[];for(let h=0;h<d.length;h++){const l=d[h];l.onLoad&&l.onLoad(this)}Ei.delete(this),n.manager.itemEnd(e)}function u(d){c(),r&&r(d),Gs.remove(`image:${e}`);const h=Ei.get(this)||[];for(let l=0;l<h.length;l++){const m=h[l];m.onError&&m.onError(d)}Ei.delete(this),n.manager.itemError(e),n.manager.itemEnd(e)}function c(){o.removeEventListener("load",f,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",f,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Gs.add(`image:${e}`,o),n.manager.itemStart(e),o.src=e,o}}class du extends uo{constructor(e){super(e)}load(e,t,i,r){const n=new xt,a=new hu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){n.image=o,n.needsUpdate=!0,t!==void 0&&t(n)},i,r),n}}class dc extends sc{constructor(e=-1,t=1,i=1,r=-1,n=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=n,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,n,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let n=i-e,a=i+e,o=r+t,f=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=u*this.view.offsetX,a=n+u*this.view.width,o-=c*this.view.offsetY,f=o-c*this.view.height}this.projectionMatrix.makeOrthographic(n,a,o,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class pu extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Zo(s,e,t,i){const r=mu(i);switch(t){case ql:return s*e;case $l:return s*e/r.components*r.byteLength;case ro:return s*e/r.components*r.byteLength;case Zl:return s*e*2/r.components*r.byteLength;case so:return s*e*2/r.components*r.byteLength;case Kl:return s*e*3/r.components*r.byteLength;case Wt:return s*e*4/r.components*r.byteLength;case ao:return s*e*4/r.components*r.byteLength;case Yr:case qr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Kr:case $r:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ga:case xa:return Math.max(s,16)*Math.max(e,8)/4;case ma:case va:return Math.max(s,8)*Math.max(e,8)/2;case _a:case Ma:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Sa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ya:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ea:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ba:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case wa:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Pa:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Da:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ia:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case La:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ua:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Fa:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Na:case Oa:case Ba:return Math.ceil(s/4)*Math.ceil(e/4)*16;case za:case Ha:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ka:case Va:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mu(s){switch(s){case pn:case Gl:return{byteLength:1,components:1};case tr:case Wl:case ur:return{byteLength:2,components:1};case no:case io:return{byteLength:2,components:4};case ii:case to:case hn:return{byteLength:4,components:1};case Xl:case Yl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:eo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=eo);function pc(){let s=null,e=!1,t=null,i=null;function r(n,a){t(n,a),i=s.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(r),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(n){t=n},setContext:function(n){s=n}}}function gu(s){const e=new WeakMap;function t(o,f){const u=o.array,c=o.usage,d=u.byteLength,h=s.createBuffer();s.bindBuffer(f,h),s.bufferData(f,u,c),o.onUploadCallback();let l;if(u instanceof Float32Array)l=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)l=s.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?l=s.HALF_FLOAT:l=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)l=s.SHORT;else if(u instanceof Uint32Array)l=s.UNSIGNED_INT;else if(u instanceof Int32Array)l=s.INT;else if(u instanceof Int8Array)l=s.BYTE;else if(u instanceof Uint8Array)l=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)l=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:l,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,f,u){const c=f.array,d=f.updateRanges;if(s.bindBuffer(u,o),d.length===0)s.bufferSubData(u,0,c);else{d.sort((l,m)=>l.start-m.start);let h=0;for(let l=1;l<d.length;l++){const m=d[h],g=d[l];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++h,d[h]=g)}d.length=h+1;for(let l=0,m=d.length;l<m;l++){const g=d[l];s.bufferSubData(u,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);const f=e.get(o);f&&(s.deleteBuffer(f.buffer),e.delete(o))}function a(o,f){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,t(o,f));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,f),u.version=o.version}}return{get:r,remove:n,update:a}}var vu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xu=`#ifdef USE_ALPHAHASH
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
#endif`,_u=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Su=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Eu=`#ifdef USE_AOMAP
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
#endif`,Tu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Au=`#ifdef USE_BATCHING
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
#endif`,bu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ru=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pu=`#ifdef USE_IRIDESCENCE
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
#endif`,Du=`#ifdef USE_BUMPMAP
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
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ou=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hu=`#define PI 3.141592653589793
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
} // validated`,ku=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vu=`vec3 transformedNormal = objectNormal;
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
#endif`,Gu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ku=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$u=`#ifdef USE_ENVMAP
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
#endif`,Zu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ju=`#ifdef USE_ENVMAP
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
#endif`,ju=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qu=`#ifdef USE_ENVMAP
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
#endif`,eh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,th=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ih=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rh=`#ifdef USE_GRADIENTMAP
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
}`,sh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ah=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lh=`uniform bool receiveShadow;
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
#endif`,ch=`#ifdef USE_ENVMAP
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
#endif`,fh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ph=`PhysicalMaterial material;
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
#endif`,mh=`struct PhysicalMaterial {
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
}`,gh=`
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
#endif`,vh=`#if defined( RE_IndirectDiffuse )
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
#endif`,xh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_h=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Th=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ah=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bh=`#if defined( USE_POINTS_UV )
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
#endif`,wh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ch=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ph=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ih=`#ifdef USE_MORPHTARGETS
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
#endif`,Lh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zh=`#ifdef USE_NORMALMAP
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
#endif`,Hh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$h=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ed=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,td=`float getShadowMask() {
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
}`,nd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,id=`#ifdef USE_SKINNING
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
#endif`,rd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sd=`#ifdef USE_SKINNING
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
#endif`,ad=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,od=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ld=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fd=`#ifdef USE_TRANSMISSION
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
#endif`,ud=`#ifdef USE_TRANSMISSION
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
#endif`,hd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,md=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vd=`uniform sampler2D t2D;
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
}`,xd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_d=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Md=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yd=`#include <common>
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
}`,Ed=`#if DEPTH_PACKING == 3200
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
}`,Td=`#define DISTANCE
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
}`,Ad=`#define DISTANCE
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
}`,bd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rd=`uniform float scale;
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
}`,Cd=`uniform vec3 diffuse;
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
}`,Pd=`#include <common>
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
}`,Dd=`uniform vec3 diffuse;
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
}`,Id=`#define LAMBERT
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
}`,Ld=`#define LAMBERT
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
}`,Ud=`#define MATCAP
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
}`,Fd=`#define MATCAP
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
}`,Nd=`#define NORMAL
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
}`,Od=`#define NORMAL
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
}`,Bd=`#define PHONG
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
}`,zd=`#define PHONG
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
}`,Hd=`#define STANDARD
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
}`,kd=`#define STANDARD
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
}`,Vd=`#define TOON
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
}`,Gd=`#define TOON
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
}`,Wd=`uniform float size;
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
}`,Xd=`uniform vec3 diffuse;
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
}`,Yd=`#include <common>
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
}`,qd=`uniform vec3 color;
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
}`,Kd=`uniform float rotation;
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
}`,$d=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:vu,alphahash_pars_fragment:xu,alphamap_fragment:_u,alphamap_pars_fragment:Mu,alphatest_fragment:Su,alphatest_pars_fragment:yu,aomap_fragment:Eu,aomap_pars_fragment:Tu,batching_pars_vertex:Au,batching_vertex:bu,begin_vertex:wu,beginnormal_vertex:Ru,bsdfs:Cu,iridescence_fragment:Pu,bumpmap_pars_fragment:Du,clipping_planes_fragment:Iu,clipping_planes_pars_fragment:Lu,clipping_planes_pars_vertex:Uu,clipping_planes_vertex:Fu,color_fragment:Nu,color_pars_fragment:Ou,color_pars_vertex:Bu,color_vertex:zu,common:Hu,cube_uv_reflection_fragment:ku,defaultnormal_vertex:Vu,displacementmap_pars_vertex:Gu,displacementmap_vertex:Wu,emissivemap_fragment:Xu,emissivemap_pars_fragment:Yu,colorspace_fragment:qu,colorspace_pars_fragment:Ku,envmap_fragment:$u,envmap_common_pars_fragment:Zu,envmap_pars_fragment:Ju,envmap_pars_vertex:ju,envmap_physical_pars_fragment:ch,envmap_vertex:Qu,fog_vertex:eh,fog_pars_vertex:th,fog_fragment:nh,fog_pars_fragment:ih,gradientmap_pars_fragment:rh,lightmap_pars_fragment:sh,lights_lambert_fragment:ah,lights_lambert_pars_fragment:oh,lights_pars_begin:lh,lights_toon_fragment:fh,lights_toon_pars_fragment:uh,lights_phong_fragment:hh,lights_phong_pars_fragment:dh,lights_physical_fragment:ph,lights_physical_pars_fragment:mh,lights_fragment_begin:gh,lights_fragment_maps:vh,lights_fragment_end:xh,logdepthbuf_fragment:_h,logdepthbuf_pars_fragment:Mh,logdepthbuf_pars_vertex:Sh,logdepthbuf_vertex:yh,map_fragment:Eh,map_pars_fragment:Th,map_particle_fragment:Ah,map_particle_pars_fragment:bh,metalnessmap_fragment:wh,metalnessmap_pars_fragment:Rh,morphinstance_vertex:Ch,morphcolor_vertex:Ph,morphnormal_vertex:Dh,morphtarget_pars_vertex:Ih,morphtarget_vertex:Lh,normal_fragment_begin:Uh,normal_fragment_maps:Fh,normal_pars_fragment:Nh,normal_pars_vertex:Oh,normal_vertex:Bh,normalmap_pars_fragment:zh,clearcoat_normal_fragment_begin:Hh,clearcoat_normal_fragment_maps:kh,clearcoat_pars_fragment:Vh,iridescence_pars_fragment:Gh,opaque_fragment:Wh,packing:Xh,premultiplied_alpha_fragment:Yh,project_vertex:qh,dithering_fragment:Kh,dithering_pars_fragment:$h,roughnessmap_fragment:Zh,roughnessmap_pars_fragment:Jh,shadowmap_pars_fragment:jh,shadowmap_pars_vertex:Qh,shadowmap_vertex:ed,shadowmask_pars_fragment:td,skinbase_vertex:nd,skinning_pars_vertex:id,skinning_vertex:rd,skinnormal_vertex:sd,specularmap_fragment:ad,specularmap_pars_fragment:od,tonemapping_fragment:ld,tonemapping_pars_fragment:cd,transmission_fragment:fd,transmission_pars_fragment:ud,uv_pars_fragment:hd,uv_pars_vertex:dd,uv_vertex:pd,worldpos_vertex:md,background_vert:gd,background_frag:vd,backgroundCube_vert:xd,backgroundCube_frag:_d,cube_vert:Md,cube_frag:Sd,depth_vert:yd,depth_frag:Ed,distanceRGBA_vert:Td,distanceRGBA_frag:Ad,equirect_vert:bd,equirect_frag:wd,linedashed_vert:Rd,linedashed_frag:Cd,meshbasic_vert:Pd,meshbasic_frag:Dd,meshlambert_vert:Id,meshlambert_frag:Ld,meshmatcap_vert:Ud,meshmatcap_frag:Fd,meshnormal_vert:Nd,meshnormal_frag:Od,meshphong_vert:Bd,meshphong_frag:zd,meshphysical_vert:Hd,meshphysical_frag:kd,meshtoon_vert:Vd,meshtoon_frag:Gd,points_vert:Wd,points_frag:Xd,shadow_vert:Yd,shadow_frag:qd,sprite_vert:Kd,sprite_frag:$d},Me={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Zt={basic:{uniforms:St([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:St([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new et(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:St([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:St([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:St([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new et(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:St([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:St([Me.points,Me.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:St([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:St([Me.common,Me.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:St([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:St([Me.sprite,Me.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:St([Me.common,Me.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:St([Me.lights,Me.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Zt.physical={uniforms:St([Zt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};const zr={r:0,b:0,g:0},zn=new mn,Zd=new ht;function Jd(s,e,t,i,r,n,a){const o=new et(0);let f=n===!0?0:1,u,c,d=null,h=0,l=null;function m(A){let T=A.isScene===!0?A.background:null;return T&&T.isTexture&&(T=(A.backgroundBlurriness>0?t:e).get(T)),T}function g(A){let T=!1;const x=m(A);x===null?v(o,f):x&&x.isColor&&(v(x,1),T=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(A,T){const x=m(T);x&&(x.isCubeTexture||x.mapping===us)?(c===void 0&&(c=new Ft(new mr(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Ni(Zt.backgroundCube.uniforms),vertexShader:Zt.backgroundCube.vertexShader,fragmentShader:Zt.backgroundCube.fragmentShader,side:Tt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),zn.copy(T.backgroundRotation),zn.x*=-1,zn.y*=-1,zn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(zn.y*=-1,zn.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zd.makeRotationFromEuler(zn)),c.material.toneMapped=Je.getTransfer(x.colorSpace)!==nt,(d!==x||h!==x.version||l!==s.toneMapping)&&(c.material.needsUpdate=!0,d=x,h=x.version,l=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(u===void 0&&(u=new Ft(new Hi(2,2),new In({name:"BackgroundMaterial",uniforms:Ni(Zt.background.uniforms),vertexShader:Zt.background.vertexShader,fragmentShader:Zt.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=x,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.toneMapped=Je.getTransfer(x.colorSpace)!==nt,x.matrixAutoUpdate===!0&&x.updateMatrix(),u.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||h!==x.version||l!==s.toneMapping)&&(u.material.needsUpdate=!0,d=x,h=x.version,l=s.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null))}function v(A,T){A.getRGB(zr,rc(s)),i.buffers.color.setClear(zr.r,zr.g,zr.b,T,a)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,T=1){o.set(A),f=T,v(o,f)},getClearAlpha:function(){return f},setClearAlpha:function(A){f=A,v(o,f)},render:g,addToRenderList:p,dispose:b}}function jd(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},r=h(null);let n=r,a=!1;function o(M,R,C,I,B){let L=!1;const O=d(I,C,R);n!==O&&(n=O,u(n.object)),L=l(M,I,C,B),L&&m(M,I,C,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,T(M,R,C,I),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function f(){return s.createVertexArray()}function u(M){return s.bindVertexArray(M)}function c(M){return s.deleteVertexArray(M)}function d(M,R,C){const I=C.wireframe===!0;let B=i[M.id];B===void 0&&(B={},i[M.id]=B);let L=B[R.id];L===void 0&&(L={},B[R.id]=L);let O=L[I];return O===void 0&&(O=h(f()),L[I]=O),O}function h(M){const R=[],C=[],I=[];for(let B=0;B<t;B++)R[B]=0,C[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:I,object:M,attributes:{},index:null}}function l(M,R,C,I){const B=n.attributes,L=R.attributes;let O=0;const U=C.getAttributes();for(const F in U)if(U[F].location>=0){const V=B[F];let k=L[F];if(k===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(k=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(k=M.instanceColor)),V===void 0||V.attribute!==k||k&&V.data!==k.data)return!0;O++}return n.attributesNum!==O||n.index!==I}function m(M,R,C,I){const B={},L=R.attributes;let O=0;const U=C.getAttributes();for(const F in U)if(U[F].location>=0){let V=L[F];V===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(V=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(V=M.instanceColor));const k={};k.attribute=V,V&&V.data&&(k.data=V.data),B[F]=k,O++}n.attributes=B,n.attributesNum=O,n.index=I}function g(){const M=n.newAttributes;for(let R=0,C=M.length;R<C;R++)M[R]=0}function p(M){v(M,0)}function v(M,R){const C=n.newAttributes,I=n.enabledAttributes,B=n.attributeDivisors;C[M]=1,I[M]===0&&(s.enableVertexAttribArray(M),I[M]=1),B[M]!==R&&(s.vertexAttribDivisor(M,R),B[M]=R)}function b(){const M=n.newAttributes,R=n.enabledAttributes;for(let C=0,I=R.length;C<I;C++)R[C]!==M[C]&&(s.disableVertexAttribArray(C),R[C]=0)}function A(M,R,C,I,B,L,O){O===!0?s.vertexAttribIPointer(M,R,C,B,L):s.vertexAttribPointer(M,R,C,I,B,L)}function T(M,R,C,I){g();const B=I.attributes,L=C.getAttributes(),O=R.defaultAttributeValues;for(const U in L){const F=L[U];if(F.location>=0){let N=B[U];if(N===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(N=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(N=M.instanceColor)),N!==void 0){const V=N.normalized,k=N.itemSize,ee=e.get(N);if(ee===void 0)continue;const fe=ee.buffer,le=ee.type,we=ee.bytesPerElement,Y=le===s.INT||le===s.UNSIGNED_INT||N.gpuType===to;if(N.isInterleavedBufferAttribute){const Q=N.data,ve=Q.stride,be=N.offset;if(Q.isInstancedInterleavedBuffer){for(let ye=0;ye<F.locationSize;ye++)v(F.location+ye,Q.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ye=0;ye<F.locationSize;ye++)p(F.location+ye);s.bindBuffer(s.ARRAY_BUFFER,fe);for(let ye=0;ye<F.locationSize;ye++)A(F.location+ye,k/F.locationSize,le,V,ve*we,(be+k/F.locationSize*ye)*we,Y)}else{if(N.isInstancedBufferAttribute){for(let Q=0;Q<F.locationSize;Q++)v(F.location+Q,N.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let Q=0;Q<F.locationSize;Q++)p(F.location+Q);s.bindBuffer(s.ARRAY_BUFFER,fe);for(let Q=0;Q<F.locationSize;Q++)A(F.location+Q,k/F.locationSize,le,V,k*we,k/F.locationSize*Q*we,Y)}}else if(O!==void 0){const V=O[U];if(V!==void 0)switch(V.length){case 2:s.vertexAttrib2fv(F.location,V);break;case 3:s.vertexAttrib3fv(F.location,V);break;case 4:s.vertexAttrib4fv(F.location,V);break;default:s.vertexAttrib1fv(F.location,V)}}}}b()}function x(){E();for(const M in i){const R=i[M];for(const C in R){const I=R[C];for(const B in I)c(I[B].object),delete I[B];delete R[C]}delete i[M]}}function y(M){if(i[M.id]===void 0)return;const R=i[M.id];for(const C in R){const I=R[C];for(const B in I)c(I[B].object),delete I[B];delete R[C]}delete i[M.id]}function S(M){for(const R in i){const C=i[R];if(C[M.id]===void 0)continue;const I=C[M.id];for(const B in I)c(I[B].object),delete I[B];delete C[M.id]}}function E(){_(),a=!0,n!==r&&(n=r,u(n.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:E,resetDefaultState:_,dispose:x,releaseStatesOfGeometry:y,releaseStatesOfProgram:S,initAttributes:g,enableAttribute:p,disableUnusedAttributes:b}}function Qd(s,e,t){let i;function r(u){i=u}function n(u,c){s.drawArrays(i,u,c),t.update(c,i,1)}function a(u,c,d){d!==0&&(s.drawArraysInstanced(i,u,c,d),t.update(c,i,d))}function o(u,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,c,0,d);let l=0;for(let m=0;m<d;m++)l+=c[m];t.update(l,i,1)}function f(u,c,d,h){if(d===0)return;const l=e.get("WEBGL_multi_draw");if(l===null)for(let m=0;m<u.length;m++)a(u[m],c[m],h[m]);else{l.multiDrawArraysInstancedWEBGL(i,u,0,c,0,h,0,d);let m=0;for(let g=0;g<d;g++)m+=c[g]*h[g];t.update(m,i,1)}}this.setMode=r,this.render=n,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=f}function ep(s,e,t,i){let r;function n(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");r=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(S){return!(S!==Wt&&i.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){const E=S===ur&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==pn&&i.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==hn&&!E)}function f(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=f(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),l=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),A=s.getParameter(s.MAX_VARYING_VECTORS),T=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:f,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:l,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:v,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:T,vertexTextures:x,maxSamples:y}}function tp(s){const e=this;let t=null,i=0,r=!1,n=!1;const a=new Vn,o=new ke,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const l=d.length!==0||h||i!==0||r;return r=h,i=d.length,l},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,h){t=c(d,h,0)},this.setState=function(d,h,l){const m=d.clippingPlanes,g=d.clipIntersection,p=d.clipShadows,v=s.get(d);if(!r||m===null||m.length===0||n&&!p)n?c(null):u();else{const b=n?0:i,A=b*4;let T=v.clippingState||null;f.value=T,T=c(m,h,A,l);for(let x=0;x!==A;++x)T[x]=t[x];v.clippingState=T,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function u(){f.value!==t&&(f.value=t,f.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(d,h,l,m){const g=d!==null?d.length:0;let p=null;if(g!==0){if(p=f.value,m!==!0||p===null){const v=l+g*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<v)&&(p=new Float32Array(v));for(let A=0,T=l;A!==g;++A,T+=4)a.copy(d[A]).applyMatrix4(b,o),a.normal.toArray(p,T),p[T+3]=a.constant}f.value=p,f.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function np(s){let e=new WeakMap;function t(a,o){return o===ua?a.mapping=Li:o===ha&&(a.mapping=Ui),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===ua||o===ha)if(e.has(a)){const f=e.get(a).texture;return t(f,a.mapping)}else{const f=a.image;if(f&&f.height>0){const u=new tu(f.height);return u.fromEquirectangularTexture(s,a),e.set(a,u),a.addEventListener("dispose",r),t(u.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const f=e.get(o);f!==void 0&&(e.delete(o),f.dispose())}function n(){e=new WeakMap}return{get:i,dispose:n}}const wi=4,Jo=[.125,.215,.35,.446,.526,.582],Yn=20,Ws=new dc,jo=new et;let Xs=null,Ys=0,qs=0,Ks=!1;const Gn=(1+Math.sqrt(5))/2,Ti=1/Gn,Qo=[new $(-Gn,Ti,0),new $(Gn,Ti,0),new $(-Ti,0,Gn),new $(Ti,0,Gn),new $(0,Gn,-Ti),new $(0,Gn,Ti),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],ip=new $;class el{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,n={}){const{size:a=256,position:o=ip}=n;Xs=this._renderer.getRenderTarget(),Ys=this._renderer.getActiveCubeFace(),qs=this._renderer.getActiveMipmapLevel(),Ks=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,i,r,f,o),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=il(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xs,Ys,qs),this._renderer.xr.enabled=Ks,e.scissorTest=!1,Hr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Li||e.mapping===Ui?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xs=this._renderer.getRenderTarget(),Ys=this._renderer.getActiveCubeFace(),qs=this._renderer.getActiveMipmapLevel(),Ks=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:ur,format:Wt,colorSpace:Fi,depthBuffer:!1},r=tl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tl(e,t,i);const{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rp(n)),this._blurMaterial=sp(n,e,t)}return r}_compileMaterial(e){const t=new Ft(this._lodPlanes[0],e);this._renderer.compile(t,Ws)}_sceneToCubeUV(e,t,i,r,n){const f=new Vt(90,1,t,i),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,l=d.toneMapping;d.getClearColor(jo),d.toneMapping=Cn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const g=new zi({name:"PMREM.Background",side:Tt,depthWrite:!1,depthTest:!1}),p=new Ft(new mr,g);let v=!1;const b=e.background;b?b.isColor&&(g.color.copy(b),e.background=null,v=!0):(g.color.copy(jo),v=!0);for(let A=0;A<6;A++){const T=A%3;T===0?(f.up.set(0,u[A],0),f.position.set(n.x,n.y,n.z),f.lookAt(n.x+c[A],n.y,n.z)):T===1?(f.up.set(0,0,u[A]),f.position.set(n.x,n.y,n.z),f.lookAt(n.x,n.y+c[A],n.z)):(f.up.set(0,u[A],0),f.position.set(n.x,n.y,n.z),f.lookAt(n.x,n.y,n.z+c[A]));const x=this._cubeSize;Hr(r,T*x,A>2?x:0,x,x),d.setRenderTarget(r),v&&d.render(p,f),d.render(e,f)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=l,d.autoClear=h,e.background=b}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Li||e.mapping===Ui;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=il()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nl());const n=r?this._cubemapMaterial:this._equirectMaterial,a=new Ft(this._lodPlanes[0],n),o=n.uniforms;o.envMap.value=e;const f=this._cubeSize;Hr(t,0,0,3*f,2*f),i.setRenderTarget(t),i.render(a,Ws)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let n=1;n<r;n++){const a=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),o=Qo[(r-n-1)%Qo.length];this._blur(e,n-1,n,a,o)}t.autoClear=i}_blur(e,t,i,r,n){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",n),this._halfBlur(a,e,i,i,r,"longitudinal",n)}_halfBlur(e,t,i,r,n,a,o){const f=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,d=new Ft(this._lodPlanes[r],u),h=u.uniforms,l=this._sizeLods[i]-1,m=isFinite(n)?Math.PI/(2*l):2*Math.PI/(2*Yn-1),g=n/m,p=isFinite(n)?1+Math.floor(c*g):Yn;p>Yn&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Yn}`);const v=[];let b=0;for(let S=0;S<Yn;++S){const E=S/g,_=Math.exp(-E*E/2);v.push(_),S===0?b+=_:S<p&&(b+=2*_)}for(let S=0;S<v.length;S++)v[S]=v[S]/b;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=v,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:A}=this;h.dTheta.value=m,h.mipInt.value=A-i;const T=this._sizeLods[r],x=3*T*(r>A-wi?r-A+wi:0),y=4*(this._cubeSize-T);Hr(t,x,y,3*T,2*T),f.setRenderTarget(t),f.render(d,Ws)}}function rp(s){const e=[],t=[],i=[];let r=s;const n=s-wi+1+Jo.length;for(let a=0;a<n;a++){const o=Math.pow(2,r);t.push(o);let f=1/o;a>s-wi?f=Jo[a-s+wi-1]:a===0&&(f=0),i.push(f);const u=1/(o-2),c=-u,d=1+u,h=[c,c,d,c,d,d,c,c,d,d,c,d],l=6,m=6,g=3,p=2,v=1,b=new Float32Array(g*m*l),A=new Float32Array(p*m*l),T=new Float32Array(v*m*l);for(let y=0;y<l;y++){const S=y%3*2/3-1,E=y>2?0:-1,_=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];b.set(_,g*m*y),A.set(h,p*m*y);const M=[y,y,y,y,y,y];T.set(M,v*m*y)}const x=new gn;x.setAttribute("position",new Yt(b,g)),x.setAttribute("uv",new Yt(A,p)),x.setAttribute("faceIndex",new Yt(T,v)),e.push(x),r>wi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function tl(s,e,t){const i=new ri(s,e,t);return i.texture.mapping=us,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Hr(s,e,t,i,r){s.viewport.set(e,t,i,r),s.scissor.set(e,t,i,r)}function sp(s,e,t){const i=new Float32Array(Yn),r=new $(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:Yn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ho(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function nl(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ho(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function il(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function ho(){return`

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
	`}function ap(s){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const f=o.mapping,u=f===ua||f===ha,c=f===Li||f===Ui;if(u||c){let d=e.get(o);const h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new el(s)),d=u?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const l=o.image;return u&&l&&l.height>0||c&&l&&r(l)?(t===null&&(t=new el(s)),d=u?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",n),d.texture):null}}}return o}function r(o){let f=0;const u=6;for(let c=0;c<u;c++)o[c]!==void 0&&f++;return f===u}function n(o){const f=o.target;f.removeEventListener("dispose",n);const u=e.get(f);u!==void 0&&(e.delete(f),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function op(s){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=s.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ar("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function lp(s,e,t,i){const r={},n=new WeakMap;function a(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",a),delete r[h.id];const l=n.get(h);l&&(e.remove(l),n.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function f(d){const h=d.attributes;for(const l in h)e.update(h[l],s.ARRAY_BUFFER)}function u(d){const h=[],l=d.index,m=d.attributes.position;let g=0;if(l!==null){const b=l.array;g=l.version;for(let A=0,T=b.length;A<T;A+=3){const x=b[A+0],y=b[A+1],S=b[A+2];h.push(x,y,y,S,S,x)}}else if(m!==void 0){const b=m.array;g=m.version;for(let A=0,T=b.length/3-1;A<T;A+=3){const x=A+0,y=A+1,S=A+2;h.push(x,y,y,S,S,x)}}else return;const p=new(jl(h)?ic:nc)(h,1);p.version=g;const v=n.get(d);v&&e.remove(v),n.set(d,p)}function c(d){const h=n.get(d);if(h){const l=d.index;l!==null&&h.version<l.version&&u(d)}else u(d);return n.get(d)}return{get:o,update:f,getWireframeAttribute:c}}function cp(s,e,t){let i;function r(h){i=h}let n,a;function o(h){n=h.type,a=h.bytesPerElement}function f(h,l){s.drawElements(i,l,n,h*a),t.update(l,i,1)}function u(h,l,m){m!==0&&(s.drawElementsInstanced(i,l,n,h*a,m),t.update(l,i,m))}function c(h,l,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,n,h,0,m);let p=0;for(let v=0;v<m;v++)p+=l[v];t.update(p,i,1)}function d(h,l,m,g){if(m===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<h.length;v++)u(h[v]/a,l[v],g[v]);else{p.multiDrawElementsInstancedWEBGL(i,l,0,n,h,0,g,0,m);let v=0;for(let b=0;b<m;b++)v+=l[b]*g[b];t.update(v,i,1)}}this.setMode=r,this.setIndex=o,this.render=f,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function fp(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(n/3);break;case s.LINES:t.lines+=o*(n/2);break;case s.LINE_STRIP:t.lines+=o*(n-1);break;case s.LINE_LOOP:t.lines+=o*n;break;case s.POINTS:t.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function up(s,e,t){const i=new WeakMap,r=new ft;function n(a,o,f){const u=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0;let h=i.get(o);if(h===void 0||h.count!==d){let M=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",M)};var l=M;h!==void 0&&h.texture.dispose();const m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],A=o.morphAttributes.color||[];let T=0;m===!0&&(T=1),g===!0&&(T=2),p===!0&&(T=3);let x=o.attributes.position.count*T,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const S=new Float32Array(x*y*4*d),E=new Ql(S,x,y,d);E.type=hn,E.needsUpdate=!0;const _=T*4;for(let R=0;R<d;R++){const C=v[R],I=b[R],B=A[R],L=x*y*4*R;for(let O=0;O<C.count;O++){const U=O*_;m===!0&&(r.fromBufferAttribute(C,O),S[L+U+0]=r.x,S[L+U+1]=r.y,S[L+U+2]=r.z,S[L+U+3]=0),g===!0&&(r.fromBufferAttribute(I,O),S[L+U+4]=r.x,S[L+U+5]=r.y,S[L+U+6]=r.z,S[L+U+7]=0),p===!0&&(r.fromBufferAttribute(B,O),S[L+U+8]=r.x,S[L+U+9]=r.y,S[L+U+10]=r.z,S[L+U+11]=B.itemSize===4?r.w:1)}}h={count:d,texture:E,size:new Ye(x,y)},i.set(o,h),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let m=0;for(let p=0;p<u.length;p++)m+=u[p];const g=o.morphTargetsRelative?1:1-m;f.getUniforms().setValue(s,"morphTargetBaseInfluence",g),f.getUniforms().setValue(s,"morphTargetInfluences",u)}f.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:n}}function hp(s,e,t,i){let r=new WeakMap;function n(f){const u=i.render.frame,c=f.geometry,d=e.get(f,c);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),f.isInstancedMesh&&(f.hasEventListener("dispose",o)===!1&&f.addEventListener("dispose",o),r.get(f)!==u&&(t.update(f.instanceMatrix,s.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,s.ARRAY_BUFFER),r.set(f,u))),f.isSkinnedMesh){const h=f.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function a(){r=new WeakMap}function o(f){const u=f.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:n,dispose:a}}const mc=new xt,rl=new uc(1,1),gc=new Ql,vc=new Of,xc=new ac,sl=[],al=[],ol=new Float32Array(16),ll=new Float32Array(9),cl=new Float32Array(4);function ki(s,e,t){const i=s[0];if(i<=0||i>0)return s;const r=e*t;let n=sl[r];if(n===void 0&&(n=new Float32Array(r),sl[r]=n),e!==0){i.toArray(n,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(n,o)}return n}function dt(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function pt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function hs(s,e){let t=al[e];t===void 0&&(t=new Int32Array(e),al[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function dp(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function pp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;s.uniform2fv(this.addr,e),pt(t,e)}}function mp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dt(t,e))return;s.uniform3fv(this.addr,e),pt(t,e)}}function gp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;s.uniform4fv(this.addr,e),pt(t,e)}}function vp(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(dt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),pt(t,e)}else{if(dt(t,i))return;cl.set(i),s.uniformMatrix2fv(this.addr,!1,cl),pt(t,i)}}function xp(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(dt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),pt(t,e)}else{if(dt(t,i))return;ll.set(i),s.uniformMatrix3fv(this.addr,!1,ll),pt(t,i)}}function _p(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(dt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),pt(t,e)}else{if(dt(t,i))return;ol.set(i),s.uniformMatrix4fv(this.addr,!1,ol),pt(t,i)}}function Mp(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Sp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;s.uniform2iv(this.addr,e),pt(t,e)}}function yp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dt(t,e))return;s.uniform3iv(this.addr,e),pt(t,e)}}function Ep(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;s.uniform4iv(this.addr,e),pt(t,e)}}function Tp(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Ap(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;s.uniform2uiv(this.addr,e),pt(t,e)}}function bp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dt(t,e))return;s.uniform3uiv(this.addr,e),pt(t,e)}}function wp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;s.uniform4uiv(this.addr,e),pt(t,e)}}function Rp(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r);let n;this.type===s.SAMPLER_2D_SHADOW?(rl.compareFunction=Jl,n=rl):n=mc,t.setTexture2D(e||n,r)}function Cp(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||vc,r)}function Pp(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||xc,r)}function Dp(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||gc,r)}function Ip(s){switch(s){case 5126:return dp;case 35664:return pp;case 35665:return mp;case 35666:return gp;case 35674:return vp;case 35675:return xp;case 35676:return _p;case 5124:case 35670:return Mp;case 35667:case 35671:return Sp;case 35668:case 35672:return yp;case 35669:case 35673:return Ep;case 5125:return Tp;case 36294:return Ap;case 36295:return bp;case 36296:return wp;case 35678:case 36198:case 36298:case 36306:case 35682:return Rp;case 35679:case 36299:case 36307:return Cp;case 35680:case 36300:case 36308:case 36293:return Pp;case 36289:case 36303:case 36311:case 36292:return Dp}}function Lp(s,e){s.uniform1fv(this.addr,e)}function Up(s,e){const t=ki(e,this.size,2);s.uniform2fv(this.addr,t)}function Fp(s,e){const t=ki(e,this.size,3);s.uniform3fv(this.addr,t)}function Np(s,e){const t=ki(e,this.size,4);s.uniform4fv(this.addr,t)}function Op(s,e){const t=ki(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Bp(s,e){const t=ki(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function zp(s,e){const t=ki(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Hp(s,e){s.uniform1iv(this.addr,e)}function kp(s,e){s.uniform2iv(this.addr,e)}function Vp(s,e){s.uniform3iv(this.addr,e)}function Gp(s,e){s.uniform4iv(this.addr,e)}function Wp(s,e){s.uniform1uiv(this.addr,e)}function Xp(s,e){s.uniform2uiv(this.addr,e)}function Yp(s,e){s.uniform3uiv(this.addr,e)}function qp(s,e){s.uniform4uiv(this.addr,e)}function Kp(s,e,t){const i=this.cache,r=e.length,n=hs(t,r);dt(i,n)||(s.uniform1iv(this.addr,n),pt(i,n));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||mc,n[a])}function $p(s,e,t){const i=this.cache,r=e.length,n=hs(t,r);dt(i,n)||(s.uniform1iv(this.addr,n),pt(i,n));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||vc,n[a])}function Zp(s,e,t){const i=this.cache,r=e.length,n=hs(t,r);dt(i,n)||(s.uniform1iv(this.addr,n),pt(i,n));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||xc,n[a])}function Jp(s,e,t){const i=this.cache,r=e.length,n=hs(t,r);dt(i,n)||(s.uniform1iv(this.addr,n),pt(i,n));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||gc,n[a])}function jp(s){switch(s){case 5126:return Lp;case 35664:return Up;case 35665:return Fp;case 35666:return Np;case 35674:return Op;case 35675:return Bp;case 35676:return zp;case 5124:case 35670:return Hp;case 35667:case 35671:return kp;case 35668:case 35672:return Vp;case 35669:case 35673:return Gp;case 5125:return Wp;case 36294:return Xp;case 36295:return Yp;case 36296:return qp;case 35678:case 36198:case 36298:case 36306:case 35682:return Kp;case 35679:case 36299:case 36307:return $p;case 35680:case 36300:case 36308:case 36293:return Zp;case 36289:case 36303:case 36311:case 36292:return Jp}}class Qp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ip(t.type)}}class em{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jp(t.type)}}class tm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let n=0,a=r.length;n!==a;++n){const o=r[n];o.setValue(e,t[o.id],i)}}}const $s=/(\w+)(\])?(\[|\.)?/g;function fl(s,e){s.seq.push(e),s.map[e.id]=e}function nm(s,e,t){const i=s.name,r=i.length;for($s.lastIndex=0;;){const n=$s.exec(i),a=$s.lastIndex;let o=n[1];const f=n[2]==="]",u=n[3];if(f&&(o=o|0),u===void 0||u==="["&&a+2===r){fl(t,u===void 0?new Qp(o,s,e):new em(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new tm(o),fl(t,d)),t=d}}}class Zr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const n=e.getActiveUniform(t,r),a=e.getUniformLocation(t,n.name);nm(n,a,this)}}setValue(e,t,i,r){const n=this.map[t];n!==void 0&&n.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let n=0,a=t.length;n!==a;++n){const o=t[n],f=i[o.id];f.needsUpdate!==!1&&o.setValue(e,f.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,n=e.length;r!==n;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function ul(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const im=37297;let rm=0;function sm(s,e){const t=s.split(`
`),i=[],r=Math.max(e-6,0),n=Math.min(e+6,t.length);for(let a=r;a<n;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const hl=new ke;function am(s){Je._getMatrix(hl,Je.workingColorSpace,s);const e=`mat3( ${hl.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(s)){case es:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function dl(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),n=(s.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";const a=/ERROR: 0:(\d+)/.exec(n);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+n+`

`+sm(s.getShaderSource(e),o)}else return n}function om(s,e){const t=am(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function lm(s,e){let t;switch(e){case ff:t="Linear";break;case uf:t="Reinhard";break;case hf:t="Cineon";break;case df:t="ACESFilmic";break;case mf:t="AgX";break;case gf:t="Neutral";break;case pf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const kr=new $;function cm(){Je.getLuminanceCoefficients(kr);const s=kr.x.toFixed(4),e=kr.y.toFixed(4),t=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ji).join(`
`)}function um(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function hm(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const n=s.getActiveAttrib(e,r),a=n.name;let o=1;n.type===s.FLOAT_MAT2&&(o=2),n.type===s.FLOAT_MAT3&&(o=3),n.type===s.FLOAT_MAT4&&(o=4),t[a]={type:n.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Ji(s){return s!==""}function pl(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ml(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xa(s){return s.replace(dm,mm)}const pm=new Map;function mm(s,e){let t=Ve[e];if(t===void 0){const i=pm.get(e);if(i!==void 0)t=Ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Xa(t)}const gm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gl(s){return s.replace(gm,vm)}function vm(s,e,t,i){let r="";for(let n=parseInt(e);n<parseInt(t);n++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return r}function vl(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function xm(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Hl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Vc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===fn&&(e="SHADOWMAP_TYPE_VSM"),e}function _m(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Li:case Ui:e="ENVMAP_TYPE_CUBE";break;case us:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Mm(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ui&&(e="ENVMAP_MODE_REFRACTION"),e}function Sm(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case kl:e="ENVMAP_BLENDING_MULTIPLY";break;case lf:e="ENVMAP_BLENDING_MIX";break;case cf:e="ENVMAP_BLENDING_ADD";break}return e}function ym(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Em(s,e,t,i){const r=s.getContext(),n=t.defines;let a=t.vertexShader,o=t.fragmentShader;const f=xm(t),u=_m(t),c=Mm(t),d=Sm(t),h=ym(t),l=fm(t),m=um(n),g=r.createProgram();let p,v,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ji).join(`
`),p.length>0&&(p+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ji).join(`
`),v.length>0&&(v+=`
`)):(p=[vl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ji).join(`
`),v=[vl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cn?"#define TONE_MAPPING":"",t.toneMapping!==Cn?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Cn?lm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,om("linearToOutputTexel",t.outputColorSpace),cm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ji).join(`
`)),a=Xa(a),a=pl(a,t),a=ml(a,t),o=Xa(o),o=pl(o,t),o=ml(o,t),a=gl(a),o=gl(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["#define varying in",t.glslVersion===Po?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Po?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const A=b+p+a,T=b+v+o,x=ul(r,r.VERTEX_SHADER,A),y=ul(r,r.FRAGMENT_SHADER,T);r.attachShader(g,x),r.attachShader(g,y),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function S(R){if(s.debug.checkShaderErrors){const C=r.getProgramInfoLog(g)||"",I=r.getShaderInfoLog(x)||"",B=r.getShaderInfoLog(y)||"",L=C.trim(),O=I.trim(),U=B.trim();let F=!0,N=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,g,x,y);else{const V=dl(r,x,"vertex"),k=dl(r,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+V+`
`+k)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(O===""||U==="")&&(N=!1);N&&(R.diagnostics={runnable:F,programLog:L,vertexShader:{log:O,prefix:p},fragmentShader:{log:U,prefix:v}})}r.deleteShader(x),r.deleteShader(y),E=new Zr(r,g),_=hm(r,g)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(g,im)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rm++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=y,this}let Tm=0;class Am{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),n=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new bm(e),t.set(e,i)),i}}class bm{constructor(e){this.id=Tm++,this.code=e,this.usedTimes=0}}function wm(s,e,t,i,r,n,a){const o=new ec,f=new Am,u=new Set,c=[],d=r.logarithmicDepthBuffer,h=r.vertexTextures;let l=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return u.add(_),_===0?"uv":`uv${_}`}function p(_,M,R,C,I){const B=C.fog,L=I.geometry,O=_.isMeshStandardMaterial?C.environment:null,U=(_.isMeshStandardMaterial?t:e).get(_.envMap||O),F=U&&U.mapping===us?U.image.height:null,N=m[_.type];_.precision!==null&&(l=r.getMaxPrecision(_.precision),l!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",l,"instead."));const V=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,k=V!==void 0?V.length:0;let ee=0;L.morphAttributes.position!==void 0&&(ee=1),L.morphAttributes.normal!==void 0&&(ee=2),L.morphAttributes.color!==void 0&&(ee=3);let fe,le,we,Y;if(N){const Qe=Zt[N];fe=Qe.vertexShader,le=Qe.fragmentShader}else fe=_.vertexShader,le=_.fragmentShader,f.update(_),we=f.getVertexShaderID(_),Y=f.getFragmentShaderID(_);const Q=s.getRenderTarget(),ve=s.state.buffers.depth.getReversed(),be=I.isInstancedMesh===!0,ye=I.isBatchedMesh===!0,Ie=!!_.map,We=!!_.matcap,z=!!U,je=!!_.aoMap,Be=!!_.lightMap,Le=!!_.bumpMap,Re=!!_.normalMap,$e=!!_.displacementMap,q=!!_.emissiveMap,re=!!_.metalnessMap,ie=!!_.roughnessMap,xe=_.anisotropy>0,D=_.clearcoat>0,w=_.dispersion>0,G=_.iridescence>0,K=_.sheen>0,ne=_.transmission>0,Z=xe&&!!_.anisotropyMap,Ee=D&&!!_.clearcoatMap,ae=D&&!!_.clearcoatNormalMap,Se=D&&!!_.clearcoatRoughnessMap,ue=G&&!!_.iridescenceMap,oe=G&&!!_.iridescenceThicknessMap,me=K&&!!_.sheenColorMap,_e=K&&!!_.sheenRoughnessMap,ce=!!_.specularMap,de=!!_.specularColorMap,Fe=!!_.specularIntensityMap,H=ne&&!!_.transmissionMap,te=ne&&!!_.thicknessMap,he=!!_.gradientMap,Te=!!_.alphaMap,pe=_.alphaTest>0,se=!!_.alphaHash,De=!!_.extensions;let He=Cn;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(He=s.toneMapping);const st={shaderID:N,shaderType:_.type,shaderName:_.name,vertexShader:fe,fragmentShader:le,defines:_.defines,customVertexShaderID:we,customFragmentShaderID:Y,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:l,batching:ye,batchingColor:ye&&I._colorsTexture!==null,instancing:be,instancingColor:be&&I.instanceColor!==null,instancingMorph:be&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Q===null?s.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Fi,alphaToCoverage:!!_.alphaToCoverage,map:Ie,matcap:We,envMap:z,envMapMode:z&&U.mapping,envMapCubeUVHeight:F,aoMap:je,lightMap:Be,bumpMap:Le,normalMap:Re,displacementMap:h&&$e,emissiveMap:q,normalMapObjectSpace:Re&&_.normalMapType===Sf,normalMapTangentSpace:Re&&_.normalMapType===Mf,metalnessMap:re,roughnessMap:ie,anisotropy:xe,anisotropyMap:Z,clearcoat:D,clearcoatMap:Ee,clearcoatNormalMap:ae,clearcoatRoughnessMap:Se,dispersion:w,iridescence:G,iridescenceMap:ue,iridescenceThicknessMap:oe,sheen:K,sheenColorMap:me,sheenRoughnessMap:_e,specularMap:ce,specularColorMap:de,specularIntensityMap:Fe,transmission:ne,transmissionMap:H,thicknessMap:te,gradientMap:he,opaque:_.transparent===!1&&_.blending===Ri&&_.alphaToCoverage===!1,alphaMap:Te,alphaTest:pe,alphaHash:se,combine:_.combine,mapUv:Ie&&g(_.map.channel),aoMapUv:je&&g(_.aoMap.channel),lightMapUv:Be&&g(_.lightMap.channel),bumpMapUv:Le&&g(_.bumpMap.channel),normalMapUv:Re&&g(_.normalMap.channel),displacementMapUv:$e&&g(_.displacementMap.channel),emissiveMapUv:q&&g(_.emissiveMap.channel),metalnessMapUv:re&&g(_.metalnessMap.channel),roughnessMapUv:ie&&g(_.roughnessMap.channel),anisotropyMapUv:Z&&g(_.anisotropyMap.channel),clearcoatMapUv:Ee&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:ae&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:me&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:_e&&g(_.sheenRoughnessMap.channel),specularMapUv:ce&&g(_.specularMap.channel),specularColorMapUv:de&&g(_.specularColorMap.channel),specularIntensityMapUv:Fe&&g(_.specularIntensityMap.channel),transmissionMapUv:H&&g(_.transmissionMap.channel),thicknessMapUv:te&&g(_.thicknessMap.channel),alphaMapUv:Te&&g(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Re||xe),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Ie||Te),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ve,skinning:I.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:ee,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:He,decodeVideoTexture:Ie&&_.map.isVideoTexture===!0&&Je.getTransfer(_.map.colorSpace)===nt,decodeVideoTextureEmissive:q&&_.emissiveMap.isVideoTexture===!0&&Je.getTransfer(_.emissiveMap.colorSpace)===nt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Gt,flipSided:_.side===Tt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:De&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&_.extensions.multiDraw===!0||ye)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return st.vertexUv1s=u.has(1),st.vertexUv2s=u.has(2),st.vertexUv3s=u.has(3),u.clear(),st}function v(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)M.push(R),M.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(b(M,_),A(M,_),M.push(s.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function b(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function A(_,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),_.push(o.mask)}function T(_){const M=m[_.type];let R;if(M){const C=Zt[M];R=Jf.clone(C.uniforms)}else R=_.uniforms;return R}function x(_,M){let R;for(let C=0,I=c.length;C<I;C++){const B=c[C];if(B.cacheKey===M){R=B,++R.usedTimes;break}}return R===void 0&&(R=new Em(s,M,_,n),c.push(R)),R}function y(_){if(--_.usedTimes===0){const M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),_.destroy()}}function S(_){f.remove(_)}function E(){f.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:T,acquireProgram:x,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:E}}function Rm(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function r(a,o,f){s.get(a)[o]=f}function n(){s=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:n}}function Cm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function xl(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function _l(){const s=[];let e=0;const t=[],i=[],r=[];function n(){e=0,t.length=0,i.length=0,r.length=0}function a(d,h,l,m,g,p){let v=s[e];return v===void 0?(v={id:d.id,object:d,geometry:h,material:l,groupOrder:m,renderOrder:d.renderOrder,z:g,group:p},s[e]=v):(v.id=d.id,v.object=d,v.geometry=h,v.material=l,v.groupOrder=m,v.renderOrder=d.renderOrder,v.z=g,v.group=p),e++,v}function o(d,h,l,m,g,p){const v=a(d,h,l,m,g,p);l.transmission>0?i.push(v):l.transparent===!0?r.push(v):t.push(v)}function f(d,h,l,m,g,p){const v=a(d,h,l,m,g,p);l.transmission>0?i.unshift(v):l.transparent===!0?r.unshift(v):t.unshift(v)}function u(d,h){t.length>1&&t.sort(d||Cm),i.length>1&&i.sort(h||xl),r.length>1&&r.sort(h||xl)}function c(){for(let d=e,h=s.length;d<h;d++){const l=s[d];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:t,transmissive:i,transparent:r,init:n,push:o,unshift:f,finish:c,sort:u}}function Pm(){let s=new WeakMap;function e(i,r){const n=s.get(i);let a;return n===void 0?(a=new _l,s.set(i,[a])):r>=n.length?(a=new _l,n.push(a)):a=n[r],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Dm(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new et};break;case"SpotLight":t={position:new $,direction:new $,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new $,halfWidth:new $,halfHeight:new $};break}return s[e.id]=t,t}}}function Im(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Lm=0;function Um(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Fm(s){const e=new Dm,t=Im(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new $);const r=new $,n=new ht,a=new ht;function o(u){let c=0,d=0,h=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let l=0,m=0,g=0,p=0,v=0,b=0,A=0,T=0,x=0,y=0,S=0;u.sort(Um);for(let _=0,M=u.length;_<M;_++){const R=u[_],C=R.color,I=R.intensity,B=R.distance,L=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)c+=C.r*I,d+=C.g*I,h+=C.b*I;else if(R.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(R.sh.coefficients[O],I);S++}else if(R.isDirectionalLight){const O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const U=R.shadow,F=t.get(R);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,i.directionalShadow[l]=F,i.directionalShadowMap[l]=L,i.directionalShadowMatrix[l]=R.shadow.matrix,b++}i.directional[l]=O,l++}else if(R.isSpotLight){const O=e.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(C).multiplyScalar(I),O.distance=B,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,i.spot[g]=O;const U=R.shadow;if(R.map&&(i.spotLightMap[x]=R.map,x++,U.updateMatrices(R),R.castShadow&&y++),i.spotLightMatrix[g]=U.matrix,R.castShadow){const F=t.get(R);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,i.spotShadow[g]=F,i.spotShadowMap[g]=L,T++}g++}else if(R.isRectAreaLight){const O=e.get(R);O.color.copy(C).multiplyScalar(I),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),i.rectArea[p]=O,p++}else if(R.isPointLight){const O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){const U=R.shadow,F=t.get(R);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,F.shadowCameraNear=U.camera.near,F.shadowCameraFar=U.camera.far,i.pointShadow[m]=F,i.pointShadowMap[m]=L,i.pointShadowMatrix[m]=R.shadow.matrix,A++}i.point[m]=O,m++}else if(R.isHemisphereLight){const O=e.get(R);O.skyColor.copy(R.color).multiplyScalar(I),O.groundColor.copy(R.groundColor).multiplyScalar(I),i.hemi[v]=O,v++}}p>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=h;const E=i.hash;(E.directionalLength!==l||E.pointLength!==m||E.spotLength!==g||E.rectAreaLength!==p||E.hemiLength!==v||E.numDirectionalShadows!==b||E.numPointShadows!==A||E.numSpotShadows!==T||E.numSpotMaps!==x||E.numLightProbes!==S)&&(i.directional.length=l,i.spot.length=g,i.rectArea.length=p,i.point.length=m,i.hemi.length=v,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=T+x-y,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=S,E.directionalLength=l,E.pointLength=m,E.spotLength=g,E.rectAreaLength=p,E.hemiLength=v,E.numDirectionalShadows=b,E.numPointShadows=A,E.numSpotShadows=T,E.numSpotMaps=x,E.numLightProbes=S,i.version=Lm++)}function f(u,c){let d=0,h=0,l=0,m=0,g=0;const p=c.matrixWorldInverse;for(let v=0,b=u.length;v<b;v++){const A=u[v];if(A.isDirectionalLight){const T=i.directional[d];T.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),d++}else if(A.isSpotLight){const T=i.spot[l];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),l++}else if(A.isRectAreaLight){const T=i.rectArea[m];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(p),a.identity(),n.copy(A.matrixWorld),n.premultiply(p),a.extractRotation(n),T.halfWidth.set(A.width*.5,0,0),T.halfHeight.set(0,A.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),m++}else if(A.isPointLight){const T=i.point[h];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(p),h++}else if(A.isHemisphereLight){const T=i.hemi[g];T.direction.setFromMatrixPosition(A.matrixWorld),T.direction.transformDirection(p),g++}}}return{setup:o,setupView:f,state:i}}function Ml(s){const e=new Fm(s),t=[],i=[];function r(c){u.camera=c,t.length=0,i.length=0}function n(c){t.push(c)}function a(c){i.push(c)}function o(){e.setup(t)}function f(c){e.setupView(t,c)}const u={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:o,setupLightsView:f,pushLight:n,pushShadow:a}}function Nm(s){let e=new WeakMap;function t(r,n=0){const a=e.get(r);let o;return a===void 0?(o=new Ml(s),e.set(r,[o])):n>=a.length?(o=new Ml(s),a.push(o)):o=a[n],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Om=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bm=`uniform sampler2D shadow_pass;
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
}`;function zm(s,e,t){let i=new cc;const r=new Ye,n=new Ye,a=new ft,o=new lu({depthPacking:_f}),f=new cu,u={},c=t.maxTextureSize,d={[Dn]:Tt,[Tt]:Dn,[Gt]:Gt},h=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:Om,fragmentShader:Bm}),l=h.clone();l.defines.HORIZONTAL_PASS=1;const m=new gn;m.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ft(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hl;let v=this.type;this.render=function(y,S,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;const _=s.getRenderTarget(),M=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),C=s.state;C.setBlending(Rn),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const I=v!==fn&&this.type===fn,B=v===fn&&this.type!==fn;for(let L=0,O=y.length;L<O;L++){const U=y[L],F=U.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);const N=F.getFrameExtents();if(r.multiply(N),n.copy(F.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(n.x=Math.floor(c/N.x),r.x=n.x*N.x,F.mapSize.x=n.x),r.y>c&&(n.y=Math.floor(c/N.y),r.y=n.y*N.y,F.mapSize.y=n.y)),F.map===null||I===!0||B===!0){const k=this.type!==fn?{minFilter:Xt,magFilter:Xt}:{};F.map!==null&&F.map.dispose(),F.map=new ri(r.x,r.y,k),F.map.texture.name=U.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();const V=F.getViewportCount();for(let k=0;k<V;k++){const ee=F.getViewport(k);a.set(n.x*ee.x,n.y*ee.y,n.x*ee.z,n.y*ee.w),C.viewport(a),F.updateMatrices(U,k),i=F.getFrustum(),T(S,E,F.camera,U,this.type)}F.isPointLightShadow!==!0&&this.type===fn&&b(F,E),F.needsUpdate=!1}v=this.type,p.needsUpdate=!1,s.setRenderTarget(_,M,R)};function b(y,S){const E=e.update(g);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,l.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,l.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new ri(r.x,r.y)),h.uniforms.shadow_pass.value=y.map.texture,h.uniforms.resolution.value=y.mapSize,h.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(S,null,E,h,g,null),l.uniforms.shadow_pass.value=y.mapPass.texture,l.uniforms.resolution.value=y.mapSize,l.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(S,null,E,l,g,null)}function A(y,S,E,_){let M=null;const R=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(R!==void 0)M=R;else if(M=E.isPointLight===!0?f:o,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const C=M.uuid,I=S.uuid;let B=u[C];B===void 0&&(B={},u[C]=B);let L=B[I];L===void 0&&(L=M.clone(),B[I]=L,S.addEventListener("dispose",x)),M=L}if(M.visible=S.visible,M.wireframe=S.wireframe,_===fn?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:d[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const C=s.properties.get(M);C.light=E}return M}function T(y,S,E,_,M){if(y.visible===!1)return;if(y.layers.test(S.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&M===fn)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);const I=e.update(y),B=y.material;if(Array.isArray(B)){const L=I.groups;for(let O=0,U=L.length;O<U;O++){const F=L[O],N=B[F.materialIndex];if(N&&N.visible){const V=A(y,N,_,M);y.onBeforeShadow(s,y,S,E,I,V,F),s.renderBufferDirect(E,null,I,V,y,F),y.onAfterShadow(s,y,S,E,I,V,F)}}}else if(B.visible){const L=A(y,B,_,M);y.onBeforeShadow(s,y,S,E,I,L,null),s.renderBufferDirect(E,null,I,L,y,null),y.onAfterShadow(s,y,S,E,I,L,null)}}const C=y.children;for(let I=0,B=C.length;I<B;I++)T(C[I],S,E,_,M)}function x(y){y.target.removeEventListener("dispose",x);for(const E in u){const _=u[E],M=y.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}const Hm={[ra]:sa,[aa]:ca,[oa]:fa,[Ii]:la,[sa]:ra,[ca]:aa,[fa]:oa,[la]:Ii};function km(s,e){function t(){let H=!1;const te=new ft;let he=null;const Te=new ft(0,0,0,0);return{setMask:function(pe){he!==pe&&!H&&(s.colorMask(pe,pe,pe,pe),he=pe)},setLocked:function(pe){H=pe},setClear:function(pe,se,De,He,st){st===!0&&(pe*=He,se*=He,De*=He),te.set(pe,se,De,He),Te.equals(te)===!1&&(s.clearColor(pe,se,De,He),Te.copy(te))},reset:function(){H=!1,he=null,Te.set(-1,0,0,0)}}}function i(){let H=!1,te=!1,he=null,Te=null,pe=null;return{setReversed:function(se){if(te!==se){const De=e.get("EXT_clip_control");se?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),te=se;const He=pe;pe=null,this.setClear(He)}},getReversed:function(){return te},setTest:function(se){se?Q(s.DEPTH_TEST):ve(s.DEPTH_TEST)},setMask:function(se){he!==se&&!H&&(s.depthMask(se),he=se)},setFunc:function(se){if(te&&(se=Hm[se]),Te!==se){switch(se){case ra:s.depthFunc(s.NEVER);break;case sa:s.depthFunc(s.ALWAYS);break;case aa:s.depthFunc(s.LESS);break;case Ii:s.depthFunc(s.LEQUAL);break;case oa:s.depthFunc(s.EQUAL);break;case la:s.depthFunc(s.GEQUAL);break;case ca:s.depthFunc(s.GREATER);break;case fa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Te=se}},setLocked:function(se){H=se},setClear:function(se){pe!==se&&(te&&(se=1-se),s.clearDepth(se),pe=se)},reset:function(){H=!1,he=null,Te=null,pe=null,te=!1}}}function r(){let H=!1,te=null,he=null,Te=null,pe=null,se=null,De=null,He=null,st=null;return{setTest:function(Qe){H||(Qe?Q(s.STENCIL_TEST):ve(s.STENCIL_TEST))},setMask:function(Qe){te!==Qe&&!H&&(s.stencilMask(Qe),te=Qe)},setFunc:function(Qe,tn,qt){(he!==Qe||Te!==tn||pe!==qt)&&(s.stencilFunc(Qe,tn,qt),he=Qe,Te=tn,pe=qt)},setOp:function(Qe,tn,qt){(se!==Qe||De!==tn||He!==qt)&&(s.stencilOp(Qe,tn,qt),se=Qe,De=tn,He=qt)},setLocked:function(Qe){H=Qe},setClear:function(Qe){st!==Qe&&(s.clearStencil(Qe),st=Qe)},reset:function(){H=!1,te=null,he=null,Te=null,pe=null,se=null,De=null,He=null,st=null}}}const n=new t,a=new i,o=new r,f=new WeakMap,u=new WeakMap;let c={},d={},h=new WeakMap,l=[],m=null,g=!1,p=null,v=null,b=null,A=null,T=null,x=null,y=null,S=new et(0,0,0),E=0,_=!1,M=null,R=null,C=null,I=null,B=null;const L=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,U=0;const F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(F)[1]),O=U>=1):F.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),O=U>=2);let N=null,V={};const k=s.getParameter(s.SCISSOR_BOX),ee=s.getParameter(s.VIEWPORT),fe=new ft().fromArray(k),le=new ft().fromArray(ee);function we(H,te,he,Te){const pe=new Uint8Array(4),se=s.createTexture();s.bindTexture(H,se),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let De=0;De<he;De++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(te,0,s.RGBA,1,1,Te,0,s.RGBA,s.UNSIGNED_BYTE,pe):s.texImage2D(te+De,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pe);return se}const Y={};Y[s.TEXTURE_2D]=we(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=we(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=we(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=we(s.TEXTURE_3D,s.TEXTURE_3D,1,1),n.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(s.DEPTH_TEST),a.setFunc(Ii),Le(!1),Re(Ao),Q(s.CULL_FACE),je(Rn);function Q(H){c[H]!==!0&&(s.enable(H),c[H]=!0)}function ve(H){c[H]!==!1&&(s.disable(H),c[H]=!1)}function be(H,te){return d[H]!==te?(s.bindFramebuffer(H,te),d[H]=te,H===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=te),H===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=te),!0):!1}function ye(H,te){let he=l,Te=!1;if(H){he=h.get(te),he===void 0&&(he=[],h.set(te,he));const pe=H.textures;if(he.length!==pe.length||he[0]!==s.COLOR_ATTACHMENT0){for(let se=0,De=pe.length;se<De;se++)he[se]=s.COLOR_ATTACHMENT0+se;he.length=pe.length,Te=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,Te=!0);Te&&s.drawBuffers(he)}function Ie(H){return m!==H?(s.useProgram(H),m=H,!0):!1}const We={[Xn]:s.FUNC_ADD,[Wc]:s.FUNC_SUBTRACT,[Xc]:s.FUNC_REVERSE_SUBTRACT};We[Yc]=s.MIN,We[qc]=s.MAX;const z={[Kc]:s.ZERO,[$c]:s.ONE,[Zc]:s.SRC_COLOR,[na]:s.SRC_ALPHA,[nf]:s.SRC_ALPHA_SATURATE,[ef]:s.DST_COLOR,[jc]:s.DST_ALPHA,[Jc]:s.ONE_MINUS_SRC_COLOR,[ia]:s.ONE_MINUS_SRC_ALPHA,[tf]:s.ONE_MINUS_DST_COLOR,[Qc]:s.ONE_MINUS_DST_ALPHA,[rf]:s.CONSTANT_COLOR,[sf]:s.ONE_MINUS_CONSTANT_COLOR,[af]:s.CONSTANT_ALPHA,[of]:s.ONE_MINUS_CONSTANT_ALPHA};function je(H,te,he,Te,pe,se,De,He,st,Qe){if(H===Rn){g===!0&&(ve(s.BLEND),g=!1);return}if(g===!1&&(Q(s.BLEND),g=!0),H!==Gc){if(H!==p||Qe!==_){if((v!==Xn||T!==Xn)&&(s.blendEquation(s.FUNC_ADD),v=Xn,T=Xn),Qe)switch(H){case Ri:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bo:s.blendFunc(s.ONE,s.ONE);break;case wo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ro:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ri:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case wo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ro:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}b=null,A=null,x=null,y=null,S.set(0,0,0),E=0,p=H,_=Qe}return}pe=pe||te,se=se||he,De=De||Te,(te!==v||pe!==T)&&(s.blendEquationSeparate(We[te],We[pe]),v=te,T=pe),(he!==b||Te!==A||se!==x||De!==y)&&(s.blendFuncSeparate(z[he],z[Te],z[se],z[De]),b=he,A=Te,x=se,y=De),(He.equals(S)===!1||st!==E)&&(s.blendColor(He.r,He.g,He.b,st),S.copy(He),E=st),p=H,_=!1}function Be(H,te){H.side===Gt?ve(s.CULL_FACE):Q(s.CULL_FACE);let he=H.side===Tt;te&&(he=!he),Le(he),H.blending===Ri&&H.transparent===!1?je(Rn):je(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),n.setMask(H.colorWrite);const Te=H.stencilWrite;o.setTest(Te),Te&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),q(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Q(s.SAMPLE_ALPHA_TO_COVERAGE):ve(s.SAMPLE_ALPHA_TO_COVERAGE)}function Le(H){M!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),M=H)}function Re(H){H!==Hc?(Q(s.CULL_FACE),H!==R&&(H===Ao?s.cullFace(s.BACK):H===kc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ve(s.CULL_FACE),R=H}function $e(H){H!==C&&(O&&s.lineWidth(H),C=H)}function q(H,te,he){H?(Q(s.POLYGON_OFFSET_FILL),(I!==te||B!==he)&&(s.polygonOffset(te,he),I=te,B=he)):ve(s.POLYGON_OFFSET_FILL)}function re(H){H?Q(s.SCISSOR_TEST):ve(s.SCISSOR_TEST)}function ie(H){H===void 0&&(H=s.TEXTURE0+L-1),N!==H&&(s.activeTexture(H),N=H)}function xe(H,te,he){he===void 0&&(N===null?he=s.TEXTURE0+L-1:he=N);let Te=V[he];Te===void 0&&(Te={type:void 0,texture:void 0},V[he]=Te),(Te.type!==H||Te.texture!==te)&&(N!==he&&(s.activeTexture(he),N=he),s.bindTexture(H,te||Y[H]),Te.type=H,Te.texture=te)}function D(){const H=V[N];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function w(){try{s.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function G(){try{s.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function K(){try{s.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ne(){try{s.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Z(){try{s.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ee(){try{s.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ae(){try{s.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Se(){try{s.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ue(){try{s.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function oe(){try{s.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function me(H){fe.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),fe.copy(H))}function _e(H){le.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),le.copy(H))}function ce(H,te){let he=u.get(te);he===void 0&&(he=new WeakMap,u.set(te,he));let Te=he.get(H);Te===void 0&&(Te=s.getUniformBlockIndex(te,H.name),he.set(H,Te))}function de(H,te){const Te=u.get(te).get(H);f.get(te)!==Te&&(s.uniformBlockBinding(te,Te,H.__bindingPointIndex),f.set(te,Te))}function Fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},N=null,V={},d={},h=new WeakMap,l=[],m=null,g=!1,p=null,v=null,b=null,A=null,T=null,x=null,y=null,S=new et(0,0,0),E=0,_=!1,M=null,R=null,C=null,I=null,B=null,fe.set(0,0,s.canvas.width,s.canvas.height),le.set(0,0,s.canvas.width,s.canvas.height),n.reset(),a.reset(),o.reset()}return{buffers:{color:n,depth:a,stencil:o},enable:Q,disable:ve,bindFramebuffer:be,drawBuffers:ye,useProgram:Ie,setBlending:je,setMaterial:Be,setFlipSided:Le,setCullFace:Re,setLineWidth:$e,setPolygonOffset:q,setScissorTest:re,activeTexture:ie,bindTexture:xe,unbindTexture:D,compressedTexImage2D:w,compressedTexImage3D:G,texImage2D:ue,texImage3D:oe,updateUBOMapping:ce,uniformBlockBinding:de,texStorage2D:ae,texStorage3D:Se,texSubImage2D:K,texSubImage3D:ne,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ee,scissor:me,viewport:_e,reset:Fe}}function Vm(s,e,t,i,r,n,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ye,c=new WeakMap;let d;const h=new WeakMap;let l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,w){return l?new OffscreenCanvas(D,w):sr("canvas")}function g(D,w,G){let K=1;const ne=xe(D);if((ne.width>G||ne.height>G)&&(K=G/Math.max(ne.width,ne.height)),K<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Z=Math.floor(K*ne.width),Ee=Math.floor(K*ne.height);d===void 0&&(d=m(Z,Ee));const ae=w?m(Z,Ee):d;return ae.width=Z,ae.height=Ee,ae.getContext("2d").drawImage(D,0,0,Z,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Z+"x"+Ee+")."),ae}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),D;return D}function p(D){return D.generateMipmaps}function v(D){s.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(D,w,G,K,ne=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Z=w;if(w===s.RED&&(G===s.FLOAT&&(Z=s.R32F),G===s.HALF_FLOAT&&(Z=s.R16F),G===s.UNSIGNED_BYTE&&(Z=s.R8)),w===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.R8UI),G===s.UNSIGNED_SHORT&&(Z=s.R16UI),G===s.UNSIGNED_INT&&(Z=s.R32UI),G===s.BYTE&&(Z=s.R8I),G===s.SHORT&&(Z=s.R16I),G===s.INT&&(Z=s.R32I)),w===s.RG&&(G===s.FLOAT&&(Z=s.RG32F),G===s.HALF_FLOAT&&(Z=s.RG16F),G===s.UNSIGNED_BYTE&&(Z=s.RG8)),w===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RG8UI),G===s.UNSIGNED_SHORT&&(Z=s.RG16UI),G===s.UNSIGNED_INT&&(Z=s.RG32UI),G===s.BYTE&&(Z=s.RG8I),G===s.SHORT&&(Z=s.RG16I),G===s.INT&&(Z=s.RG32I)),w===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),G===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),G===s.UNSIGNED_INT&&(Z=s.RGB32UI),G===s.BYTE&&(Z=s.RGB8I),G===s.SHORT&&(Z=s.RGB16I),G===s.INT&&(Z=s.RGB32I)),w===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),G===s.UNSIGNED_INT&&(Z=s.RGBA32UI),G===s.BYTE&&(Z=s.RGBA8I),G===s.SHORT&&(Z=s.RGBA16I),G===s.INT&&(Z=s.RGBA32I)),w===s.RGB&&(G===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),w===s.RGBA){const Ee=ne?es:Je.getTransfer(K);G===s.FLOAT&&(Z=s.RGBA32F),G===s.HALF_FLOAT&&(Z=s.RGBA16F),G===s.UNSIGNED_BYTE&&(Z=Ee===nt?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function T(D,w){let G;return D?w===null||w===ii||w===nr?G=s.DEPTH24_STENCIL8:w===hn?G=s.DEPTH32F_STENCIL8:w===tr&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ii||w===nr?G=s.DEPTH_COMPONENT24:w===hn?G=s.DEPTH_COMPONENT32F:w===tr&&(G=s.DEPTH_COMPONENT16),G}function x(D,w){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==Xt&&D.minFilter!==jt?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function y(D){const w=D.target;w.removeEventListener("dispose",y),E(w),w.isVideoTexture&&c.delete(w)}function S(D){const w=D.target;w.removeEventListener("dispose",S),M(w)}function E(D){const w=i.get(D);if(w.__webglInit===void 0)return;const G=D.source,K=h.get(G);if(K){const ne=K[w.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&_(D),Object.keys(K).length===0&&h.delete(G)}i.remove(D)}function _(D){const w=i.get(D);s.deleteTexture(w.__webglTexture);const G=D.source,K=h.get(G);delete K[w.__cacheKey],a.memory.textures--}function M(D){const w=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(w.__webglFramebuffer[K]))for(let ne=0;ne<w.__webglFramebuffer[K].length;ne++)s.deleteFramebuffer(w.__webglFramebuffer[K][ne]);else s.deleteFramebuffer(w.__webglFramebuffer[K]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[K])}else{if(Array.isArray(w.__webglFramebuffer))for(let K=0;K<w.__webglFramebuffer.length;K++)s.deleteFramebuffer(w.__webglFramebuffer[K]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let K=0;K<w.__webglColorRenderbuffer.length;K++)w.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[K]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const G=D.textures;for(let K=0,ne=G.length;K<ne;K++){const Z=i.get(G[K]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(G[K])}i.remove(D)}let R=0;function C(){R=0}function I(){const D=R;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),R+=1,D}function B(D){const w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function L(D,w){const G=i.get(D);if(D.isVideoTexture&&re(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){const K=D.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,D,w);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+w)}function O(D,w){const G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){Y(G,D,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+w)}function U(D,w){const G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){Y(G,D,w);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+w)}function F(D,w){const G=i.get(D);if(D.version>0&&G.__version!==D.version){Q(G,D,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+w)}const N={[da]:s.REPEAT,[$n]:s.CLAMP_TO_EDGE,[pa]:s.MIRRORED_REPEAT},V={[Xt]:s.NEAREST,[vf]:s.NEAREST_MIPMAP_NEAREST,[xr]:s.NEAREST_MIPMAP_LINEAR,[jt]:s.LINEAR,[vs]:s.LINEAR_MIPMAP_NEAREST,[Zn]:s.LINEAR_MIPMAP_LINEAR},k={[yf]:s.NEVER,[Rf]:s.ALWAYS,[Ef]:s.LESS,[Jl]:s.LEQUAL,[Tf]:s.EQUAL,[wf]:s.GEQUAL,[Af]:s.GREATER,[bf]:s.NOTEQUAL};function ee(D,w){if(w.type===hn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===jt||w.magFilter===vs||w.magFilter===xr||w.magFilter===Zn||w.minFilter===jt||w.minFilter===vs||w.minFilter===xr||w.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,N[w.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,N[w.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,N[w.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,V[w.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,V[w.minFilter]),w.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,k[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Xt||w.minFilter!==xr&&w.minFilter!==Zn||w.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function fe(D,w){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",y));const K=w.source;let ne=h.get(K);ne===void 0&&(ne={},h.set(K,ne));const Z=B(w);if(Z!==D.__cacheKey){ne[Z]===void 0&&(ne[Z]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ne[Z].usedTimes++;const Ee=ne[D.__cacheKey];Ee!==void 0&&(ne[D.__cacheKey].usedTimes--,Ee.usedTimes===0&&_(w)),D.__cacheKey=Z,D.__webglTexture=ne[Z].texture}return G}function le(D,w,G){return Math.floor(Math.floor(D/G)/w)}function we(D,w,G,K){const Z=D.updateRanges;if(Z.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,G,K,w.data);else{Z.sort((oe,me)=>oe.start-me.start);let Ee=0;for(let oe=1;oe<Z.length;oe++){const me=Z[Ee],_e=Z[oe],ce=me.start+me.count,de=le(_e.start,w.width,4),Fe=le(me.start,w.width,4);_e.start<=ce+1&&de===Fe&&le(_e.start+_e.count-1,w.width,4)===de?me.count=Math.max(me.count,_e.start+_e.count-me.start):(++Ee,Z[Ee]=_e)}Z.length=Ee+1;const ae=s.getParameter(s.UNPACK_ROW_LENGTH),Se=s.getParameter(s.UNPACK_SKIP_PIXELS),ue=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let oe=0,me=Z.length;oe<me;oe++){const _e=Z[oe],ce=Math.floor(_e.start/4),de=Math.ceil(_e.count/4),Fe=ce%w.width,H=Math.floor(ce/w.width),te=de,he=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Fe),s.pixelStorei(s.UNPACK_SKIP_ROWS,H),t.texSubImage2D(s.TEXTURE_2D,0,Fe,H,te,he,G,K,w.data)}D.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ae),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Se),s.pixelStorei(s.UNPACK_SKIP_ROWS,ue)}}function Y(D,w,G){let K=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(K=s.TEXTURE_3D);const ne=fe(D,w),Z=w.source;t.bindTexture(K,D.__webglTexture,s.TEXTURE0+G);const Ee=i.get(Z);if(Z.version!==Ee.__version||ne===!0){t.activeTexture(s.TEXTURE0+G);const ae=Je.getPrimaries(Je.workingColorSpace),Se=w.colorSpace===Tn?null:Je.getPrimaries(w.colorSpace),ue=w.colorSpace===Tn||ae===Se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let oe=g(w.image,!1,r.maxTextureSize);oe=ie(w,oe);const me=n.convert(w.format,w.colorSpace),_e=n.convert(w.type);let ce=A(w.internalFormat,me,_e,w.colorSpace,w.isVideoTexture);ee(K,w);let de;const Fe=w.mipmaps,H=w.isVideoTexture!==!0,te=Ee.__version===void 0||ne===!0,he=Z.dataReady,Te=x(w,oe);if(w.isDepthTexture)ce=T(w.format===rr,w.type),te&&(H?t.texStorage2D(s.TEXTURE_2D,1,ce,oe.width,oe.height):t.texImage2D(s.TEXTURE_2D,0,ce,oe.width,oe.height,0,me,_e,null));else if(w.isDataTexture)if(Fe.length>0){H&&te&&t.texStorage2D(s.TEXTURE_2D,Te,ce,Fe[0].width,Fe[0].height);for(let pe=0,se=Fe.length;pe<se;pe++)de=Fe[pe],H?he&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,de.width,de.height,me,_e,de.data):t.texImage2D(s.TEXTURE_2D,pe,ce,de.width,de.height,0,me,_e,de.data);w.generateMipmaps=!1}else H?(te&&t.texStorage2D(s.TEXTURE_2D,Te,ce,oe.width,oe.height),he&&we(w,oe,me,_e)):t.texImage2D(s.TEXTURE_2D,0,ce,oe.width,oe.height,0,me,_e,oe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){H&&te&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Te,ce,Fe[0].width,Fe[0].height,oe.depth);for(let pe=0,se=Fe.length;pe<se;pe++)if(de=Fe[pe],w.format!==Wt)if(me!==null)if(H){if(he)if(w.layerUpdates.size>0){const De=Zo(de.width,de.height,w.format,w.type);for(const He of w.layerUpdates){const st=de.data.subarray(He*De/de.data.BYTES_PER_ELEMENT,(He+1)*De/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,He,de.width,de.height,1,me,st)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,de.width,de.height,oe.depth,me,de.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,pe,ce,de.width,de.height,oe.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?he&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,de.width,de.height,oe.depth,me,_e,de.data):t.texImage3D(s.TEXTURE_2D_ARRAY,pe,ce,de.width,de.height,oe.depth,0,me,_e,de.data)}else{H&&te&&t.texStorage2D(s.TEXTURE_2D,Te,ce,Fe[0].width,Fe[0].height);for(let pe=0,se=Fe.length;pe<se;pe++)de=Fe[pe],w.format!==Wt?me!==null?H?he&&t.compressedTexSubImage2D(s.TEXTURE_2D,pe,0,0,de.width,de.height,me,de.data):t.compressedTexImage2D(s.TEXTURE_2D,pe,ce,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?he&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,de.width,de.height,me,_e,de.data):t.texImage2D(s.TEXTURE_2D,pe,ce,de.width,de.height,0,me,_e,de.data)}else if(w.isDataArrayTexture)if(H){if(te&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Te,ce,oe.width,oe.height,oe.depth),he)if(w.layerUpdates.size>0){const pe=Zo(oe.width,oe.height,w.format,w.type);for(const se of w.layerUpdates){const De=oe.data.subarray(se*pe/oe.data.BYTES_PER_ELEMENT,(se+1)*pe/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,se,oe.width,oe.height,1,me,_e,De)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,me,_e,oe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ce,oe.width,oe.height,oe.depth,0,me,_e,oe.data);else if(w.isData3DTexture)H?(te&&t.texStorage3D(s.TEXTURE_3D,Te,ce,oe.width,oe.height,oe.depth),he&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,me,_e,oe.data)):t.texImage3D(s.TEXTURE_3D,0,ce,oe.width,oe.height,oe.depth,0,me,_e,oe.data);else if(w.isFramebufferTexture){if(te)if(H)t.texStorage2D(s.TEXTURE_2D,Te,ce,oe.width,oe.height);else{let pe=oe.width,se=oe.height;for(let De=0;De<Te;De++)t.texImage2D(s.TEXTURE_2D,De,ce,pe,se,0,me,_e,null),pe>>=1,se>>=1}}else if(Fe.length>0){if(H&&te){const pe=xe(Fe[0]);t.texStorage2D(s.TEXTURE_2D,Te,ce,pe.width,pe.height)}for(let pe=0,se=Fe.length;pe<se;pe++)de=Fe[pe],H?he&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,me,_e,de):t.texImage2D(s.TEXTURE_2D,pe,ce,me,_e,de);w.generateMipmaps=!1}else if(H){if(te){const pe=xe(oe);t.texStorage2D(s.TEXTURE_2D,Te,ce,pe.width,pe.height)}he&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,me,_e,oe)}else t.texImage2D(s.TEXTURE_2D,0,ce,me,_e,oe);p(w)&&v(K),Ee.__version=Z.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Q(D,w,G){if(w.image.length!==6)return;const K=fe(D,w),ne=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+G);const Z=i.get(ne);if(ne.version!==Z.__version||K===!0){t.activeTexture(s.TEXTURE0+G);const Ee=Je.getPrimaries(Je.workingColorSpace),ae=w.colorSpace===Tn?null:Je.getPrimaries(w.colorSpace),Se=w.colorSpace===Tn||Ee===ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);const ue=w.isCompressedTexture||w.image[0].isCompressedTexture,oe=w.image[0]&&w.image[0].isDataTexture,me=[];for(let se=0;se<6;se++)!ue&&!oe?me[se]=g(w.image[se],!0,r.maxCubemapSize):me[se]=oe?w.image[se].image:w.image[se],me[se]=ie(w,me[se]);const _e=me[0],ce=n.convert(w.format,w.colorSpace),de=n.convert(w.type),Fe=A(w.internalFormat,ce,de,w.colorSpace),H=w.isVideoTexture!==!0,te=Z.__version===void 0||K===!0,he=ne.dataReady;let Te=x(w,_e);ee(s.TEXTURE_CUBE_MAP,w);let pe;if(ue){H&&te&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Te,Fe,_e.width,_e.height);for(let se=0;se<6;se++){pe=me[se].mipmaps;for(let De=0;De<pe.length;De++){const He=pe[De];w.format!==Wt?ce!==null?H?he&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,De,0,0,He.width,He.height,ce,He.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,De,Fe,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,De,0,0,He.width,He.height,ce,de,He.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,De,Fe,He.width,He.height,0,ce,de,He.data)}}}else{if(pe=w.mipmaps,H&&te){pe.length>0&&Te++;const se=xe(me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Te,Fe,se.width,se.height)}for(let se=0;se<6;se++)if(oe){H?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,me[se].width,me[se].height,ce,de,me[se].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Fe,me[se].width,me[se].height,0,ce,de,me[se].data);for(let De=0;De<pe.length;De++){const st=pe[De].image[se].image;H?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,De+1,0,0,st.width,st.height,ce,de,st.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,De+1,Fe,st.width,st.height,0,ce,de,st.data)}}else{H?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ce,de,me[se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Fe,ce,de,me[se]);for(let De=0;De<pe.length;De++){const He=pe[De];H?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,De+1,0,0,ce,de,He.image[se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,De+1,Fe,ce,de,He.image[se])}}}p(w)&&v(s.TEXTURE_CUBE_MAP),Z.__version=ne.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function ve(D,w,G,K,ne,Z){const Ee=n.convert(G.format,G.colorSpace),ae=n.convert(G.type),Se=A(G.internalFormat,Ee,ae,G.colorSpace),ue=i.get(w),oe=i.get(G);if(oe.__renderTarget=w,!ue.__hasExternalTextures){const me=Math.max(1,w.width>>Z),_e=Math.max(1,w.height>>Z);ne===s.TEXTURE_3D||ne===s.TEXTURE_2D_ARRAY?t.texImage3D(ne,Z,Se,me,_e,w.depth,0,Ee,ae,null):t.texImage2D(ne,Z,Se,me,_e,0,Ee,ae,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),q(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,ne,oe.__webglTexture,0,$e(w)):(ne===s.TEXTURE_2D||ne>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,ne,oe.__webglTexture,Z),t.bindFramebuffer(s.FRAMEBUFFER,null)}function be(D,w,G){if(s.bindRenderbuffer(s.RENDERBUFFER,D),w.depthBuffer){const K=w.depthTexture,ne=K&&K.isDepthTexture?K.type:null,Z=T(w.stencilBuffer,ne),Ee=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=$e(w);q(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae,Z,w.width,w.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,Z,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Z,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ee,s.RENDERBUFFER,D)}else{const K=w.textures;for(let ne=0;ne<K.length;ne++){const Z=K[ne],Ee=n.convert(Z.format,Z.colorSpace),ae=n.convert(Z.type),Se=A(Z.internalFormat,Ee,ae,Z.colorSpace),ue=$e(w);G&&q(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,Se,w.width,w.height):q(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue,Se,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Se,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ye(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(w.depthTexture);K.__renderTarget=w,(!K.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),L(w.depthTexture,0);const ne=K.__webglTexture,Z=$e(w);if(w.depthTexture.format===ir)q(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ne,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ne,0);else if(w.depthTexture.format===rr)q(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ne,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Ie(D){const w=i.get(D),G=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){const K=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),K){const ne=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,K.removeEventListener("dispose",ne)};K.addEventListener("dispose",ne),w.__depthDisposeCallback=ne}w.__boundDepthTexture=K}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const K=D.texture.mipmaps;K&&K.length>0?ye(w.__webglFramebuffer[0],D):ye(w.__webglFramebuffer,D)}else if(G){w.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[K]),w.__webglDepthbuffer[K]===void 0)w.__webglDepthbuffer[K]=s.createRenderbuffer(),be(w.__webglDepthbuffer[K],D,!1);else{const ne=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,Z)}}else{const K=D.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),be(w.__webglDepthbuffer,D,!1);else{const ne=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,Z)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function We(D,w,G){const K=i.get(D);w!==void 0&&ve(K.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Ie(D)}function z(D){const w=D.texture,G=i.get(D),K=i.get(w);D.addEventListener("dispose",S);const ne=D.textures,Z=D.isWebGLCubeRenderTarget===!0,Ee=ne.length>1;if(Ee||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=w.version,a.memory.textures++),Z){G.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[ae]=[];for(let Se=0;Se<w.mipmaps.length;Se++)G.__webglFramebuffer[ae][Se]=s.createFramebuffer()}else G.__webglFramebuffer[ae]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let ae=0;ae<w.mipmaps.length;ae++)G.__webglFramebuffer[ae]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Ee)for(let ae=0,Se=ne.length;ae<Se;ae++){const ue=i.get(ne[ae]);ue.__webglTexture===void 0&&(ue.__webglTexture=s.createTexture(),a.memory.textures++)}if(D.samples>0&&q(D)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ae=0;ae<ne.length;ae++){const Se=ne[ae];G.__webglColorRenderbuffer[ae]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[ae]);const ue=n.convert(Se.format,Se.colorSpace),oe=n.convert(Se.type),me=A(Se.internalFormat,ue,oe,Se.colorSpace,D.isXRRenderTarget===!0),_e=$e(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,_e,me,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,G.__webglColorRenderbuffer[ae])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),be(G.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),ee(s.TEXTURE_CUBE_MAP,w);for(let ae=0;ae<6;ae++)if(w.mipmaps&&w.mipmaps.length>0)for(let Se=0;Se<w.mipmaps.length;Se++)ve(G.__webglFramebuffer[ae][Se],D,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Se);else ve(G.__webglFramebuffer[ae],D,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);p(w)&&v(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let ae=0,Se=ne.length;ae<Se;ae++){const ue=ne[ae],oe=i.get(ue);let me=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(me=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,oe.__webglTexture),ee(me,ue),ve(G.__webglFramebuffer,D,ue,s.COLOR_ATTACHMENT0+ae,me,0),p(ue)&&v(me)}t.unbindTexture()}else{let ae=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ae=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ae,K.__webglTexture),ee(ae,w),w.mipmaps&&w.mipmaps.length>0)for(let Se=0;Se<w.mipmaps.length;Se++)ve(G.__webglFramebuffer[Se],D,w,s.COLOR_ATTACHMENT0,ae,Se);else ve(G.__webglFramebuffer,D,w,s.COLOR_ATTACHMENT0,ae,0);p(w)&&v(ae),t.unbindTexture()}D.depthBuffer&&Ie(D)}function je(D){const w=D.textures;for(let G=0,K=w.length;G<K;G++){const ne=w[G];if(p(ne)){const Z=b(D),Ee=i.get(ne).__webglTexture;t.bindTexture(Z,Ee),v(Z),t.unbindTexture()}}}const Be=[],Le=[];function Re(D){if(D.samples>0){if(q(D)===!1){const w=D.textures,G=D.width,K=D.height;let ne=s.COLOR_BUFFER_BIT;const Z=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ee=i.get(D),ae=w.length>1;if(ae)for(let ue=0;ue<w.length;ue++)t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);const Se=D.texture.mipmaps;Se&&Se.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let ue=0;ue<w.length;ue++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ne|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ne|=s.STENCIL_BUFFER_BIT)),ae){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[ue]);const oe=i.get(w[ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,oe,0)}s.blitFramebuffer(0,0,G,K,0,0,G,K,ne,s.NEAREST),f===!0&&(Be.length=0,Le.length=0,Be.push(s.COLOR_ATTACHMENT0+ue),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Be.push(Z),Le.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Le)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ae)for(let ue=0;ue<w.length;ue++){t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[ue]);const oe=i.get(w[ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,oe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&f){const w=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function $e(D){return Math.min(r.maxSamples,D.samples)}function q(D){const w=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function re(D){const w=a.render.frame;c.get(D)!==w&&(c.set(D,w),D.update())}function ie(D,w){const G=D.colorSpace,K=D.format,ne=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==Fi&&G!==Tn&&(Je.getTransfer(G)===nt?(K!==Wt||ne!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function xe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(u.width=D.naturalWidth||D.width,u.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(u.width=D.displayWidth,u.height=D.displayHeight):(u.width=D.width,u.height=D.height),u}this.allocateTextureUnit=I,this.resetTextureUnits=C,this.setTexture2D=L,this.setTexture2DArray=O,this.setTexture3D=U,this.setTextureCube=F,this.rebindTextures=We,this.setupRenderTarget=z,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=q}function Gm(s,e){function t(i,r=Tn){let n;const a=Je.getTransfer(r);if(i===pn)return s.UNSIGNED_BYTE;if(i===no)return s.UNSIGNED_SHORT_4_4_4_4;if(i===io)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Xl)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Yl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gl)return s.BYTE;if(i===Wl)return s.SHORT;if(i===tr)return s.UNSIGNED_SHORT;if(i===to)return s.INT;if(i===ii)return s.UNSIGNED_INT;if(i===hn)return s.FLOAT;if(i===ur)return s.HALF_FLOAT;if(i===ql)return s.ALPHA;if(i===Kl)return s.RGB;if(i===Wt)return s.RGBA;if(i===ir)return s.DEPTH_COMPONENT;if(i===rr)return s.DEPTH_STENCIL;if(i===$l)return s.RED;if(i===ro)return s.RED_INTEGER;if(i===Zl)return s.RG;if(i===so)return s.RG_INTEGER;if(i===ao)return s.RGBA_INTEGER;if(i===Yr||i===qr||i===Kr||i===$r)if(a===nt)if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===Yr)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Kr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$r)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=e.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===Yr)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qr)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Kr)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$r)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ma||i===ga||i===va||i===xa)if(n=e.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===ma)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ga)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===va)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xa)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_a||i===Ma||i===Sa)if(n=e.get("WEBGL_compressed_texture_etc"),n!==null){if(i===_a||i===Ma)return a===nt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===Sa)return a===nt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ya||i===Ea||i===Ta||i===Aa||i===ba||i===wa||i===Ra||i===Ca||i===Pa||i===Da||i===Ia||i===La||i===Ua||i===Fa)if(n=e.get("WEBGL_compressed_texture_astc"),n!==null){if(i===ya)return a===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ea)return a===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ta)return a===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Aa)return a===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ba)return a===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wa)return a===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ra)return a===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ca)return a===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pa)return a===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Da)return a===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ia)return a===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===La)return a===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ua)return a===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fa)return a===nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Na||i===Oa||i===Ba)if(n=e.get("EXT_texture_compression_bptc"),n!==null){if(i===Na)return a===nt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oa)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ba)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===za||i===Ha||i===ka||i===Va)if(n=e.get("EXT_texture_compression_rgtc"),n!==null){if(i===za)return n.COMPRESSED_RED_RGTC1_EXT;if(i===Ha)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ka)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Va)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===nr?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}const Wm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xm=`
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

}`;class Ym{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new hc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new In({vertexShader:Wm,fragmentShader:Xm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new Hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qm extends Bi{constructor(e,t){super();const i=this;let r=null,n=1,a=null,o="local-floor",f=1,u=null,c=null,d=null,h=null,l=null,m=null;const g=typeof XRWebGLBinding<"u",p=new Ym,v={},b=t.getContextAttributes();let A=null,T=null;const x=[],y=[],S=new Ye;let E=null;const _=new Vt;_.viewport=new ft;const M=new Vt;M.viewport=new ft;const R=[_,M],C=new pu;let I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=x[Y];return Q===void 0&&(Q=new Hs,x[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=x[Y];return Q===void 0&&(Q=new Hs,x[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=x[Y];return Q===void 0&&(Q=new Hs,x[Y]=Q),Q.getHandSpace()};function L(Y){const Q=y.indexOf(Y.inputSource);if(Q===-1)return;const ve=x[Q];ve!==void 0&&(ve.update(Y.inputSource,Y.frame,u||a),ve.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",U);for(let Y=0;Y<x.length;Y++){const Q=y[Y];Q!==null&&(y[Y]=null,x[Y].disconnect(Q))}I=null,B=null,p.reset();for(const Y in v)delete v[Y];e.setRenderTarget(A),l=null,h=null,d=null,r=null,T=null,we.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){n=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(Y){u=Y},this.getBaseLayer=function(){return h!==null?h:l},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",O),r.addEventListener("inputsourceschange",U),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(S),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,be=null,ye=null;b.depth&&(ye=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=b.stencil?rr:ir,be=b.stencil?nr:ii);const Ie={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:n};d=this.getBinding(),h=d.createProjectionLayer(Ie),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),T=new ri(h.textureWidth,h.textureHeight,{format:Wt,type:pn,depthTexture:new uc(h.textureWidth,h.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const ve={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:n};l=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:l}),e.setPixelRatio(1),e.setSize(l.framebufferWidth,l.framebufferHeight,!1),T=new ri(l.framebufferWidth,l.framebufferHeight,{format:Wt,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(f),u=null,a=await r.requestReferenceSpace(o),we.setContext(r),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function U(Y){for(let Q=0;Q<Y.removed.length;Q++){const ve=Y.removed[Q],be=y.indexOf(ve);be>=0&&(y[be]=null,x[be].disconnect(ve))}for(let Q=0;Q<Y.added.length;Q++){const ve=Y.added[Q];let be=y.indexOf(ve);if(be===-1){for(let Ie=0;Ie<x.length;Ie++)if(Ie>=y.length){y.push(ve),be=Ie;break}else if(y[Ie]===null){y[Ie]=ve,be=Ie;break}if(be===-1)break}const ye=x[be];ye&&ye.connect(ve)}}const F=new $,N=new $;function V(Y,Q,ve){F.setFromMatrixPosition(Q.matrixWorld),N.setFromMatrixPosition(ve.matrixWorld);const be=F.distanceTo(N),ye=Q.projectionMatrix.elements,Ie=ve.projectionMatrix.elements,We=ye[14]/(ye[10]-1),z=ye[14]/(ye[10]+1),je=(ye[9]+1)/ye[5],Be=(ye[9]-1)/ye[5],Le=(ye[8]-1)/ye[0],Re=(Ie[8]+1)/Ie[0],$e=We*Le,q=We*Re,re=be/(-Le+Re),ie=re*-Le;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ie),Y.translateZ(re),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ye[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const xe=We+re,D=z+re,w=$e-ie,G=q+(be-ie),K=je*z/D*xe,ne=Be*z/D*xe;Y.projectionMatrix.makePerspective(w,G,K,ne,xe,D),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function k(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let Q=Y.near,ve=Y.far;p.texture!==null&&(p.depthNear>0&&(Q=p.depthNear),p.depthFar>0&&(ve=p.depthFar)),C.near=M.near=_.near=Q,C.far=M.far=_.far=ve,(I!==C.near||B!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),I=C.near,B=C.far),C.layers.mask=Y.layers.mask|6,_.layers.mask=C.layers.mask&3,M.layers.mask=C.layers.mask&5;const be=Y.parent,ye=C.cameras;k(C,be);for(let Ie=0;Ie<ye.length;Ie++)k(ye[Ie],be);ye.length===2?V(C,_,M):C.projectionMatrix.copy(_.projectionMatrix),ee(Y,C,be)};function ee(Y,Q,ve){ve===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(ve.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Wa*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&l===null))return f},this.setFoveation=function(Y){f=Y,h!==null&&(h.fixedFoveation=Y),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(Y){return v[Y]};let fe=null;function le(Y,Q){if(c=Q.getViewerPose(u||a),m=Q,c!==null){const ve=c.views;l!==null&&(e.setRenderTargetFramebuffer(T,l.framebuffer),e.setRenderTarget(T));let be=!1;ve.length!==C.cameras.length&&(C.cameras.length=0,be=!0);for(let z=0;z<ve.length;z++){const je=ve[z];let Be=null;if(l!==null)Be=l.getViewport(je);else{const Re=d.getViewSubImage(h,je);Be=Re.viewport,z===0&&(e.setRenderTargetTextures(T,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(T))}let Le=R[z];Le===void 0&&(Le=new Vt,Le.layers.enable(z),Le.viewport=new ft,R[z]=Le),Le.matrix.fromArray(je.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(je.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Be.x,Be.y,Be.width,Be.height),z===0&&(C.matrix.copy(Le.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),be===!0&&C.cameras.push(Le)}const ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){d=i.getBinding();const z=d.getDepthInformation(ve[0]);z&&z.isValid&&z.texture&&p.init(z,r.renderState)}if(ye&&ye.includes("camera-access")&&g){e.state.unbindTexture(),d=i.getBinding();for(let z=0;z<ve.length;z++){const je=ve[z].camera;if(je){let Be=v[je];Be||(Be=new hc,v[je]=Be);const Le=d.getCameraImage(je);Be.sourceTexture=Le}}}}for(let ve=0;ve<x.length;ve++){const be=y[ve],ye=x[ve];be!==null&&ye!==void 0&&ye.update(be,Q,u||a)}fe&&fe(Y,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),m=null}const we=new pc;we.setAnimationLoop(le),this.setAnimationLoop=function(Y){fe=Y},this.dispose=function(){}}}const Hn=new mn,Km=new ht;function $m(s,e){function t(p,v){p.matrixAutoUpdate===!0&&p.updateMatrix(),v.value.copy(p.matrix)}function i(p,v){v.color.getRGB(p.fogColor.value,rc(s)),v.isFog?(p.fogNear.value=v.near,p.fogFar.value=v.far):v.isFogExp2&&(p.fogDensity.value=v.density)}function r(p,v,b,A,T){v.isMeshBasicMaterial||v.isMeshLambertMaterial?n(p,v):v.isMeshToonMaterial?(n(p,v),d(p,v)):v.isMeshPhongMaterial?(n(p,v),c(p,v)):v.isMeshStandardMaterial?(n(p,v),h(p,v),v.isMeshPhysicalMaterial&&l(p,v,T)):v.isMeshMatcapMaterial?(n(p,v),m(p,v)):v.isMeshDepthMaterial?n(p,v):v.isMeshDistanceMaterial?(n(p,v),g(p,v)):v.isMeshNormalMaterial?n(p,v):v.isLineBasicMaterial?(a(p,v),v.isLineDashedMaterial&&o(p,v)):v.isPointsMaterial?f(p,v,b,A):v.isSpriteMaterial?u(p,v):v.isShadowMaterial?(p.color.value.copy(v.color),p.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function n(p,v){p.opacity.value=v.opacity,v.color&&p.diffuse.value.copy(v.color),v.emissive&&p.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(p.map.value=v.map,t(v.map,p.mapTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,t(v.alphaMap,p.alphaMapTransform)),v.bumpMap&&(p.bumpMap.value=v.bumpMap,t(v.bumpMap,p.bumpMapTransform),p.bumpScale.value=v.bumpScale,v.side===Tt&&(p.bumpScale.value*=-1)),v.normalMap&&(p.normalMap.value=v.normalMap,t(v.normalMap,p.normalMapTransform),p.normalScale.value.copy(v.normalScale),v.side===Tt&&p.normalScale.value.negate()),v.displacementMap&&(p.displacementMap.value=v.displacementMap,t(v.displacementMap,p.displacementMapTransform),p.displacementScale.value=v.displacementScale,p.displacementBias.value=v.displacementBias),v.emissiveMap&&(p.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,p.emissiveMapTransform)),v.specularMap&&(p.specularMap.value=v.specularMap,t(v.specularMap,p.specularMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest);const b=e.get(v),A=b.envMap,T=b.envMapRotation;A&&(p.envMap.value=A,Hn.copy(T),Hn.x*=-1,Hn.y*=-1,Hn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Hn.y*=-1,Hn.z*=-1),p.envMapRotation.value.setFromMatrix4(Km.makeRotationFromEuler(Hn)),p.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=v.reflectivity,p.ior.value=v.ior,p.refractionRatio.value=v.refractionRatio),v.lightMap&&(p.lightMap.value=v.lightMap,p.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,p.lightMapTransform)),v.aoMap&&(p.aoMap.value=v.aoMap,p.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,p.aoMapTransform))}function a(p,v){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,v.map&&(p.map.value=v.map,t(v.map,p.mapTransform))}function o(p,v){p.dashSize.value=v.dashSize,p.totalSize.value=v.dashSize+v.gapSize,p.scale.value=v.scale}function f(p,v,b,A){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,p.size.value=v.size*b,p.scale.value=A*.5,v.map&&(p.map.value=v.map,t(v.map,p.uvTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,t(v.alphaMap,p.alphaMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest)}function u(p,v){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,p.rotation.value=v.rotation,v.map&&(p.map.value=v.map,t(v.map,p.mapTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,t(v.alphaMap,p.alphaMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest)}function c(p,v){p.specular.value.copy(v.specular),p.shininess.value=Math.max(v.shininess,1e-4)}function d(p,v){v.gradientMap&&(p.gradientMap.value=v.gradientMap)}function h(p,v){p.metalness.value=v.metalness,v.metalnessMap&&(p.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,p.metalnessMapTransform)),p.roughness.value=v.roughness,v.roughnessMap&&(p.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,p.roughnessMapTransform)),v.envMap&&(p.envMapIntensity.value=v.envMapIntensity)}function l(p,v,b){p.ior.value=v.ior,v.sheen>0&&(p.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),p.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(p.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,p.sheenColorMapTransform)),v.sheenRoughnessMap&&(p.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,p.sheenRoughnessMapTransform))),v.clearcoat>0&&(p.clearcoat.value=v.clearcoat,p.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(p.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,p.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(p.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Tt&&p.clearcoatNormalScale.value.negate())),v.dispersion>0&&(p.dispersion.value=v.dispersion),v.iridescence>0&&(p.iridescence.value=v.iridescence,p.iridescenceIOR.value=v.iridescenceIOR,p.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(p.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,p.iridescenceMapTransform)),v.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),v.transmission>0&&(p.transmission.value=v.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),v.transmissionMap&&(p.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,p.transmissionMapTransform)),p.thickness.value=v.thickness,v.thicknessMap&&(p.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=v.attenuationDistance,p.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(p.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(p.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=v.specularIntensity,p.specularColor.value.copy(v.specularColor),v.specularColorMap&&(p.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,p.specularColorMapTransform)),v.specularIntensityMap&&(p.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,v){v.matcap&&(p.matcap.value=v.matcap)}function g(p,v){const b=e.get(v).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Zm(s,e,t,i){let r={},n={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function f(b,A){const T=A.program;i.uniformBlockBinding(b,T)}function u(b,A){let T=r[b.id];T===void 0&&(m(b),T=c(b),r[b.id]=T,b.addEventListener("dispose",p));const x=A.program;i.updateUBOMapping(b,x);const y=e.render.frame;n[b.id]!==y&&(h(b),n[b.id]=y)}function c(b){const A=d();b.__bindingPointIndex=A;const T=s.createBuffer(),x=b.__size,y=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,x,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,A,T),T}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){const A=r[b.id],T=b.uniforms,x=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,A);for(let y=0,S=T.length;y<S;y++){const E=Array.isArray(T[y])?T[y]:[T[y]];for(let _=0,M=E.length;_<M;_++){const R=E[_];if(l(R,y,_,x)===!0){const C=R.__offset,I=Array.isArray(R.value)?R.value:[R.value];let B=0;for(let L=0;L<I.length;L++){const O=I[L],U=g(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,C+B,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,B),B+=U.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,C,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function l(b,A,T,x){const y=b.value,S=A+"_"+T;if(x[S]===void 0)return typeof y=="number"||typeof y=="boolean"?x[S]=y:x[S]=y.clone(),!0;{const E=x[S];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return x[S]=y,!0}else if(E.equals(y)===!1)return E.copy(y),!0}return!1}function m(b){const A=b.uniforms;let T=0;const x=16;for(let S=0,E=A.length;S<E;S++){const _=Array.isArray(A[S])?A[S]:[A[S]];for(let M=0,R=_.length;M<R;M++){const C=_[M],I=Array.isArray(C.value)?C.value:[C.value];for(let B=0,L=I.length;B<L;B++){const O=I[B],U=g(O),F=T%x,N=F%U.boundary,V=F+N;T+=N,V!==0&&x-V<U.storage&&(T+=x-V),C.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=T,T+=U.storage}}}const y=T%x;return y>0&&(T+=x-y),b.__size=T,b.__cache={},this}function g(b){const A={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(A.boundary=4,A.storage=4):b.isVector2?(A.boundary=8,A.storage=8):b.isVector3||b.isColor?(A.boundary=16,A.storage=12):b.isVector4?(A.boundary=16,A.storage=16):b.isMatrix3?(A.boundary=48,A.storage=48):b.isMatrix4?(A.boundary=64,A.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),A}function p(b){const A=b.target;A.removeEventListener("dispose",p);const T=a.indexOf(A.__bindingPointIndex);a.splice(T,1),s.deleteBuffer(r[A.id]),delete r[A.id],delete n[A.id]}function v(){for(const b in r)s.deleteBuffer(r[b]);a=[],r={},n={}}return{bind:f,update:u,dispose:v}}class Jm{constructor(e={}){const{canvas:t=Pf(),context:i=null,depth:r=!0,stencil:n=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let l;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=i.getContextAttributes().alpha}else l=a;const m=new Uint32Array(4),g=new Int32Array(4);let p=null,v=null;const b=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let x=!1;this._outputColorSpace=Et;let y=0,S=0,E=null,_=-1,M=null;const R=new ft,C=new ft;let I=null;const B=new et(0);let L=0,O=t.width,U=t.height,F=1,N=null,V=null;const k=new ft(0,0,O,U),ee=new ft(0,0,O,U);let fe=!1;const le=new cc;let we=!1,Y=!1;const Q=new ht,ve=new $,be=new ft,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ie=!1;function We(){return E===null?F:1}let z=i;function je(P,W){return t.getContext(P,W)}try{const P={alpha:!0,depth:r,stencil:n,antialias:o,premultipliedAlpha:f,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${eo}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",pe,!1),z===null){const W="webgl2";if(z=je(W,P),z===null)throw je(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Be,Le,Re,$e,q,re,ie,xe,D,w,G,K,ne,Z,Ee,ae,Se,ue,oe,me,_e,ce,de,Fe;function H(){Be=new op(z),Be.init(),ce=new Gm(z,Be),Le=new ep(z,Be,e,ce),Re=new km(z,Be),Le.reversedDepthBuffer&&h&&Re.buffers.depth.setReversed(!0),$e=new fp(z),q=new Rm,re=new Vm(z,Be,Re,q,Le,ce,$e),ie=new np(T),xe=new ap(T),D=new gu(z),de=new jd(z,D),w=new lp(z,D,$e,de),G=new hp(z,w,D,$e),oe=new up(z,Le,re),ae=new tp(q),K=new wm(T,ie,xe,Be,Le,de,ae),ne=new $m(T,q),Z=new Pm,Ee=new Nm(Be),ue=new Jd(T,ie,xe,Re,G,l,f),Se=new zm(T,G,Le),Fe=new Zm(z,$e,Le,Re),me=new Qd(z,Be,$e),_e=new cp(z,Be,$e),$e.programs=K.programs,T.capabilities=Le,T.extensions=Be,T.properties=q,T.renderLists=Z,T.shadowMap=Se,T.state=Re,T.info=$e}H();const te=new qm(T,z);this.xr=te,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const P=Be.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Be.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(P){P!==void 0&&(F=P,this.setSize(O,U,!1))},this.getSize=function(P){return P.set(O,U)},this.setSize=function(P,W,J=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=P,U=W,t.width=Math.floor(P*F),t.height=Math.floor(W*F),J===!0&&(t.style.width=P+"px",t.style.height=W+"px"),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(O*F,U*F).floor()},this.setDrawingBufferSize=function(P,W,J){O=P,U=W,F=J,t.width=Math.floor(P*J),t.height=Math.floor(W*J),this.setViewport(0,0,P,W)},this.getCurrentViewport=function(P){return P.copy(R)},this.getViewport=function(P){return P.copy(k)},this.setViewport=function(P,W,J,j){P.isVector4?k.set(P.x,P.y,P.z,P.w):k.set(P,W,J,j),Re.viewport(R.copy(k).multiplyScalar(F).round())},this.getScissor=function(P){return P.copy(ee)},this.setScissor=function(P,W,J,j){P.isVector4?ee.set(P.x,P.y,P.z,P.w):ee.set(P,W,J,j),Re.scissor(C.copy(ee).multiplyScalar(F).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(P){Re.setScissorTest(fe=P)},this.setOpaqueSort=function(P){N=P},this.setTransparentSort=function(P){V=P},this.getClearColor=function(P){return P.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor(...arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha(...arguments)},this.clear=function(P=!0,W=!0,J=!0){let j=0;if(P){let X=!1;if(E!==null){const ge=E.texture.format;X=ge===ao||ge===so||ge===ro}if(X){const ge=E.texture.type,Ae=ge===pn||ge===ii||ge===tr||ge===nr||ge===no||ge===io,Pe=ue.getClearColor(),Ce=ue.getClearAlpha(),Oe=Pe.r,ze=Pe.g,Ue=Pe.b;Ae?(m[0]=Oe,m[1]=ze,m[2]=Ue,m[3]=Ce,z.clearBufferuiv(z.COLOR,0,m)):(g[0]=Oe,g[1]=ze,g[2]=Ue,g[3]=Ce,z.clearBufferiv(z.COLOR,0,g))}else j|=z.COLOR_BUFFER_BIT}W&&(j|=z.DEPTH_BUFFER_BIT),J&&(j|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),ue.dispose(),Z.dispose(),Ee.dispose(),q.dispose(),ie.dispose(),xe.dispose(),G.dispose(),de.dispose(),Fe.dispose(),K.dispose(),te.dispose(),te.removeEventListener("sessionstart",qt),te.removeEventListener("sessionend",_o),Ln.stop()};function he(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const P=$e.autoReset,W=Se.enabled,J=Se.autoUpdate,j=Se.needsUpdate,X=Se.type;H(),$e.autoReset=P,Se.enabled=W,Se.autoUpdate=J,Se.needsUpdate=j,Se.type=X}function pe(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function se(P){const W=P.target;W.removeEventListener("dispose",se),De(W)}function De(P){He(P),q.remove(P)}function He(P){const W=q.get(P).programs;W!==void 0&&(W.forEach(function(J){K.releaseProgram(J)}),P.isShaderMaterial&&K.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,J,j,X,ge){W===null&&(W=ye);const Ae=X.isMesh&&X.matrixWorld.determinant()<0,Pe=Uc(P,W,J,j,X);Re.setMaterial(j,Ae);let Ce=J.index,Oe=1;if(j.wireframe===!0){if(Ce=w.getWireframeAttribute(J),Ce===void 0)return;Oe=2}const ze=J.drawRange,Ue=J.attributes.position;let Xe=ze.start*Oe,tt=(ze.start+ze.count)*Oe;ge!==null&&(Xe=Math.max(Xe,ge.start*Oe),tt=Math.min(tt,(ge.start+ge.count)*Oe)),Ce!==null?(Xe=Math.max(Xe,0),tt=Math.min(tt,Ce.count)):Ue!=null&&(Xe=Math.max(Xe,0),tt=Math.min(tt,Ue.count));const ct=tt-Xe;if(ct<0||ct===1/0)return;de.setup(X,j,Pe,J,Ce);let at,rt=me;if(Ce!==null&&(at=D.get(Ce),rt=_e,rt.setIndex(at)),X.isMesh)j.wireframe===!0?(Re.setLineWidth(j.wireframeLinewidth*We()),rt.setMode(z.LINES)):rt.setMode(z.TRIANGLES);else if(X.isLine){let Ne=j.linewidth;Ne===void 0&&(Ne=1),Re.setLineWidth(Ne*We()),X.isLineSegments?rt.setMode(z.LINES):X.isLineLoop?rt.setMode(z.LINE_LOOP):rt.setMode(z.LINE_STRIP)}else X.isPoints?rt.setMode(z.POINTS):X.isSprite&&rt.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),rt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))rt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Ne=X._multiDrawStarts,ot=X._multiDrawCounts,Ze=X._multiDrawCount,bt=Ce?D.get(Ce).bytesPerElement:1,si=q.get(j).currentProgram.getUniforms();for(let wt=0;wt<Ze;wt++)si.setValue(z,"_gl_DrawID",wt),rt.render(Ne[wt]/bt,ot[wt])}else if(X.isInstancedMesh)rt.renderInstances(Xe,ct,X.count);else if(J.isInstancedBufferGeometry){const Ne=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,ot=Math.min(J.instanceCount,Ne);rt.renderInstances(Xe,ct,ot)}else rt.render(Xe,ct)};function st(P,W,J){P.transparent===!0&&P.side===Gt&&P.forceSinglePass===!1?(P.side=Tt,P.needsUpdate=!0,vr(P,W,J),P.side=Dn,P.needsUpdate=!0,vr(P,W,J),P.side=Gt):vr(P,W,J)}this.compile=function(P,W,J=null){J===null&&(J=P),v=Ee.get(J),v.init(W),A.push(v),J.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),P!==J&&P.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),v.setupLights();const j=new Set;return P.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const ge=X.material;if(ge)if(Array.isArray(ge))for(let Ae=0;Ae<ge.length;Ae++){const Pe=ge[Ae];st(Pe,J,X),j.add(Pe)}else st(ge,J,X),j.add(ge)}),v=A.pop(),j},this.compileAsync=function(P,W,J=null){const j=this.compile(P,W,J);return new Promise(X=>{function ge(){if(j.forEach(function(Ae){q.get(Ae).currentProgram.isReady()&&j.delete(Ae)}),j.size===0){X(P);return}setTimeout(ge,10)}Be.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Qe=null;function tn(P){Qe&&Qe(P)}function qt(){Ln.stop()}function _o(){Ln.start()}const Ln=new pc;Ln.setAnimationLoop(tn),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(P){Qe=P,te.setAnimationLoop(P),P===null?Ln.stop():Ln.start()},te.addEventListener("sessionstart",qt),te.addEventListener("sessionend",_o),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(W),W=te.getCamera()),P.isScene===!0&&P.onBeforeRender(T,P,W,E),v=Ee.get(P,A.length),v.init(W),A.push(v),Q.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),le.setFromProjectionMatrix(Q,Qt,W.reversedDepth),Y=this.localClippingEnabled,we=ae.init(this.clippingPlanes,Y),p=Z.get(P,b.length),p.init(),b.push(p),te.enabled===!0&&te.isPresenting===!0){const ge=T.xr.getDepthSensingMesh();ge!==null&&ms(ge,W,-1/0,T.sortObjects)}ms(P,W,0,T.sortObjects),p.finish(),T.sortObjects===!0&&p.sort(N,V),Ie=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Ie&&ue.addToRenderList(p,P),this.info.render.frame++,we===!0&&ae.beginShadows();const J=v.state.shadowsArray;Se.render(J,P,W),we===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=p.opaque,X=p.transmissive;if(v.setupLights(),W.isArrayCamera){const ge=W.cameras;if(X.length>0)for(let Ae=0,Pe=ge.length;Ae<Pe;Ae++){const Ce=ge[Ae];So(j,X,P,Ce)}Ie&&ue.render(P);for(let Ae=0,Pe=ge.length;Ae<Pe;Ae++){const Ce=ge[Ae];Mo(p,P,Ce,Ce.viewport)}}else X.length>0&&So(j,X,P,W),Ie&&ue.render(P),Mo(p,P,W);E!==null&&S===0&&(re.updateMultisampleRenderTarget(E),re.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(T,P,W),de.resetDefaultState(),_=-1,M=null,A.pop(),A.length>0?(v=A[A.length-1],we===!0&&ae.setGlobalState(T.clippingPlanes,v.state.camera)):v=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function ms(P,W,J,j){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)J=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)v.pushLight(P),P.castShadow&&v.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||le.intersectsSprite(P)){j&&be.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Q);const Ae=G.update(P),Pe=P.material;Pe.visible&&p.push(P,Ae,Pe,J,be.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||le.intersectsObject(P))){const Ae=G.update(P),Pe=P.material;if(j&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),be.copy(P.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),be.copy(Ae.boundingSphere.center)),be.applyMatrix4(P.matrixWorld).applyMatrix4(Q)),Array.isArray(Pe)){const Ce=Ae.groups;for(let Oe=0,ze=Ce.length;Oe<ze;Oe++){const Ue=Ce[Oe],Xe=Pe[Ue.materialIndex];Xe&&Xe.visible&&p.push(P,Ae,Xe,J,be.z,Ue)}}else Pe.visible&&p.push(P,Ae,Pe,J,be.z,null)}}const ge=P.children;for(let Ae=0,Pe=ge.length;Ae<Pe;Ae++)ms(ge[Ae],W,J,j)}function Mo(P,W,J,j){const X=P.opaque,ge=P.transmissive,Ae=P.transparent;v.setupLightsView(J),we===!0&&ae.setGlobalState(T.clippingPlanes,J),j&&Re.viewport(R.copy(j)),X.length>0&&gr(X,W,J),ge.length>0&&gr(ge,W,J),Ae.length>0&&gr(Ae,W,J),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function So(P,W,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[j.id]===void 0&&(v.state.transmissionRenderTarget[j.id]=new ri(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?ur:pn,minFilter:Zn,samples:4,stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));const ge=v.state.transmissionRenderTarget[j.id],Ae=j.viewport||R;ge.setSize(Ae.z*T.transmissionResolutionScale,Ae.w*T.transmissionResolutionScale);const Pe=T.getRenderTarget(),Ce=T.getActiveCubeFace(),Oe=T.getActiveMipmapLevel();T.setRenderTarget(ge),T.getClearColor(B),L=T.getClearAlpha(),L<1&&T.setClearColor(16777215,.5),T.clear(),Ie&&ue.render(J);const ze=T.toneMapping;T.toneMapping=Cn;const Ue=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),v.setupLightsView(j),we===!0&&ae.setGlobalState(T.clippingPlanes,j),gr(P,J,j),re.updateMultisampleRenderTarget(ge),re.updateRenderTargetMipmap(ge),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let tt=0,ct=W.length;tt<ct;tt++){const at=W[tt],rt=at.object,Ne=at.geometry,ot=at.material,Ze=at.group;if(ot.side===Gt&&rt.layers.test(j.layers)){const bt=ot.side;ot.side=Tt,ot.needsUpdate=!0,yo(rt,J,j,Ne,ot,Ze),ot.side=bt,ot.needsUpdate=!0,Xe=!0}}Xe===!0&&(re.updateMultisampleRenderTarget(ge),re.updateRenderTargetMipmap(ge))}T.setRenderTarget(Pe,Ce,Oe),T.setClearColor(B,L),Ue!==void 0&&(j.viewport=Ue),T.toneMapping=ze}function gr(P,W,J){const j=W.isScene===!0?W.overrideMaterial:null;for(let X=0,ge=P.length;X<ge;X++){const Ae=P[X],Pe=Ae.object,Ce=Ae.geometry,Oe=Ae.group;let ze=Ae.material;ze.allowOverride===!0&&j!==null&&(ze=j),Pe.layers.test(J.layers)&&yo(Pe,W,J,Ce,ze,Oe)}}function yo(P,W,J,j,X,ge){P.onBeforeRender(T,W,J,j,X,ge),P.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),X.onBeforeRender(T,W,J,j,P,ge),X.transparent===!0&&X.side===Gt&&X.forceSinglePass===!1?(X.side=Tt,X.needsUpdate=!0,T.renderBufferDirect(J,W,j,X,P,ge),X.side=Dn,X.needsUpdate=!0,T.renderBufferDirect(J,W,j,X,P,ge),X.side=Gt):T.renderBufferDirect(J,W,j,X,P,ge),P.onAfterRender(T,W,J,j,X,ge)}function vr(P,W,J){W.isScene!==!0&&(W=ye);const j=q.get(P),X=v.state.lights,ge=v.state.shadowsArray,Ae=X.state.version,Pe=K.getParameters(P,X.state,ge,W,J),Ce=K.getProgramCacheKey(Pe);let Oe=j.programs;j.environment=P.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(P.isMeshStandardMaterial?xe:ie).get(P.envMap||j.environment),j.envMapRotation=j.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,Oe===void 0&&(P.addEventListener("dispose",se),Oe=new Map,j.programs=Oe);let ze=Oe.get(Ce);if(ze!==void 0){if(j.currentProgram===ze&&j.lightsStateVersion===Ae)return To(P,Pe),ze}else Pe.uniforms=K.getUniforms(P),P.onBeforeCompile(Pe,T),ze=K.acquireProgram(Pe,Ce),Oe.set(Ce,ze),j.uniforms=Pe.uniforms;const Ue=j.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ue.clippingPlanes=ae.uniform),To(P,Pe),j.needsLights=Nc(P),j.lightsStateVersion=Ae,j.needsLights&&(Ue.ambientLightColor.value=X.state.ambient,Ue.lightProbe.value=X.state.probe,Ue.directionalLights.value=X.state.directional,Ue.directionalLightShadows.value=X.state.directionalShadow,Ue.spotLights.value=X.state.spot,Ue.spotLightShadows.value=X.state.spotShadow,Ue.rectAreaLights.value=X.state.rectArea,Ue.ltc_1.value=X.state.rectAreaLTC1,Ue.ltc_2.value=X.state.rectAreaLTC2,Ue.pointLights.value=X.state.point,Ue.pointLightShadows.value=X.state.pointShadow,Ue.hemisphereLights.value=X.state.hemi,Ue.directionalShadowMap.value=X.state.directionalShadowMap,Ue.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ue.spotShadowMap.value=X.state.spotShadowMap,Ue.spotLightMatrix.value=X.state.spotLightMatrix,Ue.spotLightMap.value=X.state.spotLightMap,Ue.pointShadowMap.value=X.state.pointShadowMap,Ue.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=ze,j.uniformsList=null,ze}function Eo(P){if(P.uniformsList===null){const W=P.currentProgram.getUniforms();P.uniformsList=Zr.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function To(P,W){const J=q.get(P);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function Uc(P,W,J,j,X){W.isScene!==!0&&(W=ye),re.resetTextureUnits();const ge=W.fog,Ae=j.isMeshStandardMaterial?W.environment:null,Pe=E===null?T.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Fi,Ce=(j.isMeshStandardMaterial?xe:ie).get(j.envMap||Ae),Oe=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ze=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ue=!!J.morphAttributes.position,Xe=!!J.morphAttributes.normal,tt=!!J.morphAttributes.color;let ct=Cn;j.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ct=T.toneMapping);const at=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,rt=at!==void 0?at.length:0,Ne=q.get(j),ot=v.state.lights;if(we===!0&&(Y===!0||P!==M)){const _t=P===M&&j.id===_;ae.setState(j,P,_t)}let Ze=!1;j.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==ot.state.version||Ne.outputColorSpace!==Pe||X.isBatchedMesh&&Ne.batching===!1||!X.isBatchedMesh&&Ne.batching===!0||X.isBatchedMesh&&Ne.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ne.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ne.instancing===!1||!X.isInstancedMesh&&Ne.instancing===!0||X.isSkinnedMesh&&Ne.skinning===!1||!X.isSkinnedMesh&&Ne.skinning===!0||X.isInstancedMesh&&Ne.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ne.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ne.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ne.instancingMorph===!1&&X.morphTexture!==null||Ne.envMap!==Ce||j.fog===!0&&Ne.fog!==ge||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ae.numPlanes||Ne.numIntersection!==ae.numIntersection)||Ne.vertexAlphas!==Oe||Ne.vertexTangents!==ze||Ne.morphTargets!==Ue||Ne.morphNormals!==Xe||Ne.morphColors!==tt||Ne.toneMapping!==ct||Ne.morphTargetsCount!==rt)&&(Ze=!0):(Ze=!0,Ne.__version=j.version);let bt=Ne.currentProgram;Ze===!0&&(bt=vr(j,W,X));let si=!1,wt=!1,Vi=!1;const lt=bt.getUniforms(),Pt=Ne.uniforms;if(Re.useProgram(bt.program)&&(si=!0,wt=!0,Vi=!0),j.id!==_&&(_=j.id,wt=!0),si||M!==P){Re.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),lt.setValue(z,"projectionMatrix",P.projectionMatrix),lt.setValue(z,"viewMatrix",P.matrixWorldInverse);const yt=lt.map.cameraPosition;yt!==void 0&&yt.setValue(z,ve.setFromMatrixPosition(P.matrixWorld)),Le.logarithmicDepthBuffer&&lt.setValue(z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&lt.setValue(z,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,wt=!0,Vi=!0)}if(X.isSkinnedMesh){lt.setOptional(z,X,"bindMatrix"),lt.setOptional(z,X,"bindMatrixInverse");const _t=X.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),lt.setValue(z,"boneTexture",_t.boneTexture,re))}X.isBatchedMesh&&(lt.setOptional(z,X,"batchingTexture"),lt.setValue(z,"batchingTexture",X._matricesTexture,re),lt.setOptional(z,X,"batchingIdTexture"),lt.setValue(z,"batchingIdTexture",X._indirectTexture,re),lt.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&lt.setValue(z,"batchingColorTexture",X._colorsTexture,re));const Dt=J.morphAttributes;if((Dt.position!==void 0||Dt.normal!==void 0||Dt.color!==void 0)&&oe.update(X,J,bt),(wt||Ne.receiveShadow!==X.receiveShadow)&&(Ne.receiveShadow=X.receiveShadow,lt.setValue(z,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Pt.envMap.value=Ce,Pt.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&W.environment!==null&&(Pt.envMapIntensity.value=W.environmentIntensity),wt&&(lt.setValue(z,"toneMappingExposure",T.toneMappingExposure),Ne.needsLights&&Fc(Pt,Vi),ge&&j.fog===!0&&ne.refreshFogUniforms(Pt,ge),ne.refreshMaterialUniforms(Pt,j,F,U,v.state.transmissionRenderTarget[P.id]),Zr.upload(z,Eo(Ne),Pt,re)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Zr.upload(z,Eo(Ne),Pt,re),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&lt.setValue(z,"center",X.center),lt.setValue(z,"modelViewMatrix",X.modelViewMatrix),lt.setValue(z,"normalMatrix",X.normalMatrix),lt.setValue(z,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const _t=j.uniformsGroups;for(let yt=0,gs=_t.length;yt<gs;yt++){const Un=_t[yt];Fe.update(Un,bt),Fe.bind(Un,bt)}}return bt}function Fc(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function Nc(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,W,J){const j=q.get(P);j.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),q.get(P.texture).__webglTexture=W,q.get(P.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:J,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,W){const J=q.get(P);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0};const Oc=z.createFramebuffer();this.setRenderTarget=function(P,W=0,J=0){E=P,y=W,S=J;let j=!0,X=null,ge=!1,Ae=!1;if(P){const Ce=q.get(P);if(Ce.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(z.FRAMEBUFFER,null),j=!1;else if(Ce.__webglFramebuffer===void 0)re.setupRenderTarget(P);else if(Ce.__hasExternalTextures)re.rebindTextures(P,q.get(P.texture).__webglTexture,q.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Ue=P.depthTexture;if(Ce.__boundDepthTexture!==Ue){if(Ue!==null&&q.has(Ue)&&(P.width!==Ue.image.width||P.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(P)}}const Oe=P.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ae=!0);const ze=q.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ze[W])?X=ze[W][J]:X=ze[W],ge=!0):P.samples>0&&re.useMultisampledRTT(P)===!1?X=q.get(P).__webglMultisampledFramebuffer:Array.isArray(ze)?X=ze[J]:X=ze,R.copy(P.viewport),C.copy(P.scissor),I=P.scissorTest}else R.copy(k).multiplyScalar(F).floor(),C.copy(ee).multiplyScalar(F).floor(),I=fe;if(J!==0&&(X=Oc),Re.bindFramebuffer(z.FRAMEBUFFER,X)&&j&&Re.drawBuffers(P,X),Re.viewport(R),Re.scissor(C),Re.setScissorTest(I),ge){const Ce=q.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ce.__webglTexture,J)}else if(Ae){const Ce=W;for(let Oe=0;Oe<P.textures.length;Oe++){const ze=q.get(P.textures[Oe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Oe,ze.__webglTexture,J,Ce)}}else if(P!==null&&J!==0){const Ce=q.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ce.__webglTexture,J)}_=-1},this.readRenderTargetPixels=function(P,W,J,j,X,ge,Ae,Pe=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=q.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ce=Ce[Ae]),Ce){Re.bindFramebuffer(z.FRAMEBUFFER,Ce);try{const Oe=P.textures[Pe],ze=Oe.format,Ue=Oe.type;if(!Le.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-j&&J>=0&&J<=P.height-X&&(P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Pe),z.readPixels(W,J,j,X,ce.convert(ze),ce.convert(Ue),ge))}finally{const Oe=E!==null?q.get(E).__webglFramebuffer:null;Re.bindFramebuffer(z.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(P,W,J,j,X,ge,Ae,Pe=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=q.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ce=Ce[Ae]),Ce)if(W>=0&&W<=P.width-j&&J>=0&&J<=P.height-X){Re.bindFramebuffer(z.FRAMEBUFFER,Ce);const Oe=P.textures[Pe],ze=Oe.format,Ue=Oe.type;if(!Le.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Xe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Xe),z.bufferData(z.PIXEL_PACK_BUFFER,ge.byteLength,z.STREAM_READ),P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Pe),z.readPixels(W,J,j,X,ce.convert(ze),ce.convert(Ue),0);const tt=E!==null?q.get(E).__webglFramebuffer:null;Re.bindFramebuffer(z.FRAMEBUFFER,tt);const ct=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Df(z,ct,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Xe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ge),z.deleteBuffer(Xe),z.deleteSync(ct),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,W=null,J=0){const j=Math.pow(2,-J),X=Math.floor(P.image.width*j),ge=Math.floor(P.image.height*j),Ae=W!==null?W.x:0,Pe=W!==null?W.y:0;re.setTexture2D(P,0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Ae,Pe,X,ge),Re.unbindTexture()};const Bc=z.createFramebuffer(),zc=z.createFramebuffer();this.copyTextureToTexture=function(P,W,J=null,j=null,X=0,ge=null){ge===null&&(X!==0?(ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=X,X=0):ge=0);let Ae,Pe,Ce,Oe,ze,Ue,Xe,tt,ct;const at=P.isCompressedTexture?P.mipmaps[ge]:P.image;if(J!==null)Ae=J.max.x-J.min.x,Pe=J.max.y-J.min.y,Ce=J.isBox3?J.max.z-J.min.z:1,Oe=J.min.x,ze=J.min.y,Ue=J.isBox3?J.min.z:0;else{const Dt=Math.pow(2,-X);Ae=Math.floor(at.width*Dt),Pe=Math.floor(at.height*Dt),P.isDataArrayTexture?Ce=at.depth:P.isData3DTexture?Ce=Math.floor(at.depth*Dt):Ce=1,Oe=0,ze=0,Ue=0}j!==null?(Xe=j.x,tt=j.y,ct=j.z):(Xe=0,tt=0,ct=0);const rt=ce.convert(W.format),Ne=ce.convert(W.type);let ot;W.isData3DTexture?(re.setTexture3D(W,0),ot=z.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(re.setTexture2DArray(W,0),ot=z.TEXTURE_2D_ARRAY):(re.setTexture2D(W,0),ot=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,W.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,W.unpackAlignment);const Ze=z.getParameter(z.UNPACK_ROW_LENGTH),bt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),si=z.getParameter(z.UNPACK_SKIP_PIXELS),wt=z.getParameter(z.UNPACK_SKIP_ROWS),Vi=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,at.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,at.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Oe),z.pixelStorei(z.UNPACK_SKIP_ROWS,ze),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ue);const lt=P.isDataArrayTexture||P.isData3DTexture,Pt=W.isDataArrayTexture||W.isData3DTexture;if(P.isDepthTexture){const Dt=q.get(P),_t=q.get(W),yt=q.get(Dt.__renderTarget),gs=q.get(_t.__renderTarget);Re.bindFramebuffer(z.READ_FRAMEBUFFER,yt.__webglFramebuffer),Re.bindFramebuffer(z.DRAW_FRAMEBUFFER,gs.__webglFramebuffer);for(let Un=0;Un<Ce;Un++)lt&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,q.get(P).__webglTexture,X,Ue+Un),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,q.get(W).__webglTexture,ge,ct+Un)),z.blitFramebuffer(Oe,ze,Ae,Pe,Xe,tt,Ae,Pe,z.DEPTH_BUFFER_BIT,z.NEAREST);Re.bindFramebuffer(z.READ_FRAMEBUFFER,null),Re.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||P.isRenderTargetTexture||q.has(P)){const Dt=q.get(P),_t=q.get(W);Re.bindFramebuffer(z.READ_FRAMEBUFFER,Bc),Re.bindFramebuffer(z.DRAW_FRAMEBUFFER,zc);for(let yt=0;yt<Ce;yt++)lt?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Dt.__webglTexture,X,Ue+yt):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Dt.__webglTexture,X),Pt?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_t.__webglTexture,ge,ct+yt):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_t.__webglTexture,ge),X!==0?z.blitFramebuffer(Oe,ze,Ae,Pe,Xe,tt,Ae,Pe,z.COLOR_BUFFER_BIT,z.NEAREST):Pt?z.copyTexSubImage3D(ot,ge,Xe,tt,ct+yt,Oe,ze,Ae,Pe):z.copyTexSubImage2D(ot,ge,Xe,tt,Oe,ze,Ae,Pe);Re.bindFramebuffer(z.READ_FRAMEBUFFER,null),Re.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Pt?P.isDataTexture||P.isData3DTexture?z.texSubImage3D(ot,ge,Xe,tt,ct,Ae,Pe,Ce,rt,Ne,at.data):W.isCompressedArrayTexture?z.compressedTexSubImage3D(ot,ge,Xe,tt,ct,Ae,Pe,Ce,rt,at.data):z.texSubImage3D(ot,ge,Xe,tt,ct,Ae,Pe,Ce,rt,Ne,at):P.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ge,Xe,tt,Ae,Pe,rt,Ne,at.data):P.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ge,Xe,tt,at.width,at.height,rt,at.data):z.texSubImage2D(z.TEXTURE_2D,ge,Xe,tt,Ae,Pe,rt,Ne,at);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ze),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,bt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,si),z.pixelStorei(z.UNPACK_SKIP_ROWS,wt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Vi),ge===0&&W.generateMipmaps&&z.generateMipmap(ot),Re.unbindTexture()},this.initRenderTarget=function(P){q.get(P).__webglFramebuffer===void 0&&re.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?re.setTextureCube(P,0):P.isData3DTexture?re.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?re.setTexture2DArray(P,0):re.setTexture2D(P,0),Re.unbindTexture()},this.resetState=function(){y=0,S=0,E=null,Re.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}function Sl(s,e=0,t=0,i=0){const r=new Zi;return s.add(r),r.position.set(e,t,i),r}const jm="#361847",Zs=new Map;function Qm(s,e,t=0){if(!Zs.has(e)){const r=document.createElement("canvas");r.width=r.height=160;const n=r.getContext("2d");n.font="1000 116px sans-serif",n.textAlign="center",n.lineJoin="round",n.lineWidth=17,n.strokeStyle=jm,n.strokeText(String(e),80,122),n.fillStyle="white",n.fillText(String(e),80,122);const a=new fc(r);a.colorSpace=Et,Zs.set(e,new co({map:a,depthTest:!1}))}const i=new lc(Zs.get(e));i.position.y=t,i.scale.setScalar(1.1),i.renderOrder=5,s.add(i)}const is=document.createElement("canvas");is.width=is.height=128;const po=is.getContext("2d"),ds=po.createRadialGradient(64,64,0,64,64,64);ds.addColorStop(0,"#1d1036ad");ds.addColorStop(.58,"#29132e66");ds.addColorStop(1,"#29132e00");po.fillStyle=ds;po.fillRect(0,0,128,128);const e0=new co({map:new fc(is),depthWrite:!1}),Pi=[{size:1,player:[230,410,3],rivals:[[535,275,1],[875,500,2]],rocks:[]},{size:1,player:[260,390,3],rivals:[[485,255,2],[780,550,4],[945,260,7]],rocks:[[650,390,68]]},{size:1,player:[550,390,2],rivals:[[220,210,1],[250,565,2],[910,225,4],[935,565,7]],rocks:[[415,384,68],[747,380,72]]},{size:1.04,player:[185,385,3],rivals:[[315,180,2],[710,390,4],[565,570,1],[900,225,6],[1020,490,9]],rocks:[[470,270,63],[470,490,63],[825,485,65]]},{size:1.08,player:[600,390,3],rivals:[[180,270,8],[420,195,2],[950,185,5],[1010,560,10],[415,585,3],[740,600,1]],rocks:[[350,390,85],[840,390,70],[605,210,60]]},{size:1.12,player:[225,570,2],rivals:[[160,205,5],[405,300,1],[580,555,2],[730,195,4],[850,565,7],[1050,275,12]],rocks:[[265,400,72],[555,225,65],[555,435,67],[900,385,80]]},{size:1.16,player:[590,215,3],rivals:[[195,205,2],[190,540,6],[455,590,4],[605,435,9],[785,555,1],[990,510,13],[1010,170,7]],rocks:[[357,300,68],[390,462,64],[825,282,70],[833,437,60],[605,568,57]]},{size:1.22,player:[590,405,3],rivals:[[160,205,7],[385,205,2],[755,175,9],[1010,235,5],[170,545,12],[465,575,1],[755,600,4],[1050,525,15]],rocks:[[317,362,76],[545,226,64],[810,328,65],[820,475,65],[310,525,50]]}],Kt=(s,e)=>Math.hypot(s.x-e.x,s.y-e.y),$t=s=>22+Math.sqrt(Math.min(36,s))*8;function t0(s,e=()=>{}){const t=Pi[s],i=t.size,r=1200*i,n=750*i,a=[t.player,...t.rivals].map(([S,E,_],M)=>({x:S*i,y:E*i,n:_,id:M,pose:0,chew:0,pace:0,stun:0})),o=a[0],f=t.rocks.map(([S,E,_])=>({x:S*i,y:E*i,r:_})),u=[];let c=0,d=0,h=0,l,m=0,g={x:0,y:0};function p(S){const E=$t(S.n);S.x=Math.max(50+E,Math.min(r-50-E,S.x)),S.y=Math.max(106+E,Math.min(n-60-E,S.y));for(const _ of f)if(Kt(S,_)<_.r+E){const R=Math.atan2(S.y-_.y,S.x-_.x);S.x=_.x+Math.cos(R)*(_.r+E),S.y=_.y+Math.sin(R)*(_.r+E)}}function v(S,E){const _=E.x-S.x,M=E.y-S.y;return f.every(R=>{const C=Math.max(0,Math.min(1,((R.x-S.x)*_+(R.y-S.y)*M)/(_*_+M*M||1)));return Math.hypot(S.x+C*_-R.x,S.y+C*M-R.y)>R.r})}function b(S,E,_){const M=S.x,R=S.y;S.x+=Math.cos(E)*_,S.y+=Math.sin(E)*_,p(S),S.pace+=Kt({x:M,y:R},S)/16}function A(S,E,_=""){e({x:S.x,y:S.y,kind:E,sum:_})}function T(S,E){const _=S.n;S.n+=E.n,S.chew=.38,a.splice(a.indexOf(E),1),p(S),A(S,"eat",_+" + "+E.n+" = "+S.n),a.length===1&&(o.pose=0,o.chew=0,u.length=0,A(o,"win"))}function x(){if(!(a.length===1||a.some(S=>S.n<o.n)))for(let S=0;S<24&&u.length<3;S++){const E={x:(140+S*397%930)*i,y:(190+S*163%420)*i};f.every(_=>Kt(E,_)>_.r+68)&&a.every(_=>Kt(E,_)>$t(_.n)+50)&&u.every(_=>Kt(_,E)>120)&&u.push(E)}}function y(S,E){if(a.length!==1){c+=S,d-=S;for(const _ of a)_.chew-=S,_.stun-=S,_.pose=_.chew>0?2:0;if(l){m-=S,l.pose=m>.2?2:3,m<=0&&(l.stun=1.6,o.x=l.x,o.y=l.y,h=.48,d=2.6,A(o,"spit"),l=void 0);return}h>0?(h=Math.max(0,h-S),o.pose=1,o.x+=g.x*S*660,o.y+=g.y*S*660,p(o)):E&&b(o,Math.atan2(E.y-o.y,E.x-o.x),Math.min(340*S,Kt(o,E)));for(const _ of a){if(_===o)continue;if(_.stun>0){_.pose=3;continue}const M=Kt(o,_),R=Math.atan2(o.y-_.y,o.x-_.x),C=M<390+s*21&&v(_,o),I=_.n<o.n&&C&&M<270,B=_.n>o.n&&C&&d<=0;let L=_.id*2.7+c*(.8+.12*_.id),O=35+s*3;const U=s>=2&&c>2&&a.find(F=>F!==o&&F.n<_.n&&F.n+_.n<=o.n+4&&Kt(_,F)<240&&v(_,F));I?(_.pose=1,L=R+Math.PI+Math.sin(c*5+_.id)*.44,O=72+s*12):B?(L=R,O=87+s*13,M<$t(_.n)+$t(o.n)+50&&(_.pose=2)):U&&(L=Math.atan2(U.y-_.y,U.x-_.x),O=78),b(_,L,O*S)}if(!(h>0)){for(const _ of u)if(!(Kt(o,_)>$t(o.n)+23)){u.splice(u.indexOf(_),1),o.n++,o.chew=.32,A(o,"fruit",o.n-1+" + 1 = "+o.n);break}for(let _=0;_<a.length;_++){const M=a[_];for(let R=_+1;R<a.length;R++){const C=a[R],I=Kt(M,C),B=$t(M.n)+$t(C.n);if(I>B||!v(M,C))continue;const[L,O]=M.n>C.n?[M,C]:[C,M];if(M.n!==C.n&&O===o&&d<=0&&L.stun<=0){l=L,m=.68;const N=Math.atan2(o.y-L.y,o.x-L.x);g={x:Math.cos(N),y:Math.sin(N)},(L.x+g.x*305<90||L.x+g.x*305>r-90)&&(g.x*=-1),(L.y+g.y*305<155||L.y+g.y*305>n-95)&&(g.y*=-1),A(L,"catch");return}if(M.n!==C.n&&(L===o||O!==o&&s>=2&&c>2&&L.chew<=0&&L.n+O.n<=o.n+4)){T(L,O),x();return}const U=Math.atan2(C.y-M.y,C.x-M.x),F=(B-I)*.5;M.x-=Math.cos(U)*F,M.y-=Math.sin(U)*F,C.x+=Math.cos(U)*F,C.y+=Math.sin(U)*F,p(M),p(C)}}x()}}}return{hero:o,monsters:a,rocks:f,berries:u,width:r,height:n,step:y,get safe(){return d>0},get chewing(){return l},get flight(){return h}}}const n0="/games/wobble-worlds/assets/meadow-CfXYYFil.webp",i0="/games/wobble-worlds/assets/critters-DuImbrvU.webp",_c=[[4,16,155,148],[161,6,315,149],[322,9,478,149],[483,16,638,149],[12,171,149,309],[167,162,315,305],[333,166,478,309],[494,170,627,309],[12,323,152,470],[165,321,316,469],[329,319,475,470],[490,324,629,470],[6,487,155,629],[168,488,315,629],[340,485,458,629],[490,500,630,620]],Mc=new du,Sc=Mc.load(i0),yc=Mc.load(n0);Sc.colorSpace=yc.colorSpace=Et;const r0=new zi({map:Sc,transparent:!0,alphaTest:.08,depthWrite:!1}),yl=_c.map(([s,e,t,i])=>{const r=new Hi,n=r.attributes.uv;for(let a=0;a<4;a++)n.setXY(a,(n.getX(a)?t:s)/640,1-(n.getY(a)?e:i)/640);return r}),s0=new fo(.87,1,64),a0=new zi({color:16760082,side:Gt,depthWrite:!1}),El=new zi({color:16777215,side:Gt,depthWrite:!1}),o0=new zi({map:yc,depthWrite:!1}),l0=new Hi;function c0(){try{const s=Number(localStorage.getItem("wobble.yard"));if(Pi[s])return s}catch{}return 0}function f0(s,e,t,i){const r=document.createElement("div");r.className="yard",r.innerHTML="<strong>Eat smaller ones!</strong><span>Drag to guide the orange monster</span><button hidden></button>",document.body.insertBefore(r,document.querySelector("nav"));const n=r.querySelector("strong"),a=r.querySelector("span"),o=r.querySelector("button");try{localStorage.setItem("wobble.yard",String(s))}catch{}const f=new iu,u=[];let c=!1,d=0,h=0,l;const m=zl("Yard",s,Pi.length,k=>t(2,k),()=>{l=void 0}),g=t0(s,k=>{if(k.kind==="win"){h=d,n.textContent="Biggest monster!",a.hidden=!0,[392,494,587,784,988].forEach((fe,le)=>e(fe,fe,.12*le));return}k.kind==="catch"?(e(170,75),e(210,95,.18),e(230,68,.36)):k.kind==="spit"?(e(130,920),e(810,200,.17),l=void 0):(e(530,115),e(320,680,.1));const ee=document.createElement("em");ee.textContent=k.sum||(k.kind==="catch"?"Nom nom…":"Ptooey!"),ee.style.left=Math.max(11,Math.min(89,k.x/T*100))+"%",ee.style.top=Math.max(21,k.y/x*100-11)+"%",r.append(ee),u.push({el:ee,birth:d})}),{hero:p,monsters:v,rocks:b,berries:A,width:T,height:x}=g,y=new dc(-T/2,T/2,x/2,-x/2,1,4e3);y.position.set(T/2,1600,x/1.6+1200),y.lookAt(T/2,0,x/1.6);const S=new Ft(l0,o0);S.renderOrder=-2,S.rotation.x=-Math.PI/2,S.scale.set(T,x/.8,1),S.position.set(T/2,0,x/1.6),f.add(S);function E(k){const ee=new Ft(s0,k);return ee.rotation.x=-Math.PI/2,f.add(ee),ee}const _=E(a0),M=E(El),R=E(El);function C(){const k=Sl(f),ee=new lc(e0),fe=new Ft(yl[0],r0),le=Sl(k);k.add(ee,fe);let we=0;function Y(Q,ve,be,ye,Ie=0,We=0){const[z,je,Be,Le]=_c[ve],Re=be*(Le-je)/(Be-z),$e=innerWidth/innerHeight/(T/x),q=Math.max(.82,Math.min(1.4,1/$e));k.position.set(Q.x,0,Q.y/.8),ee.scale.set(be*1.35*q,be*.4,1),ee.position.set(0,2,be*.29),ee.renderOrder=1,fe.geometry=yl[ve],fe.quaternion.copy(y.quaternion),fe.rotateZ(We),fe.scale.set(be*q,Re,1),fe.position.set(0,ye/.6,0),fe.renderOrder=2+Math.round(Q.y),we!==Ie&&(le.clear(),Ie&&Qm(le,Ie,0),we=Ie),le.position.set(0,ye/.6,Re*.32),le.scale.set(53*q,53,53);for(const re of le.children)re.renderOrder=2e3}return{root:k,paint:Y}}const I=v.map(()=>C()),B=[C(),C(),C()],L=b.map(()=>C()),O=C();o.textContent=s===Pi.length-1?"Islands ★":"Next playground ›",o.onclick=()=>s===Pi.length-1?t(-1):t(2,s+1);function U(k){!k.isPrimary||h||g.chewing||g.flight||(c=!0,l={x:k.clientX/innerWidth*T,y:k.clientY/innerHeight*x})}r.onpointerdown=k=>{h||!k.isPrimary||(r.setPointerCapture(k.pointerId),U(k))},r.onpointermove=k=>{r.hasPointerCapture(k.pointerId)&&U(k)},r.onpointerup=r.onpointercancel=()=>{l=void 0};function F(){if(!h&&c){const k="You • "+p.n;n.textContent!==k&&(n.textContent=k);const ee=g.chewing?"Here comes the bounce!":A.length?"Strawberries give +1":g.safe?"Quick, run!":v.every(fe=>fe===p||fe.n<p.n)?"Now chase them!":"Hide behind the rocks";a.textContent!==ee&&(a.textContent=ee)}for(const{el:k,birth:ee}of u){const fe=d-ee;k.style.transform="translate(-50%,"+-fe*48+"px)",k.style.opacity=String(Math.max(0,2-2*fe)),fe>1&&k.remove()}for(;u.length&&d-u[0].birth>1;)u.shift();R.visible=!!l&&!h,l&&(R.position.set(l.x,2,l.y/.8),R.scale.setScalar(28+4*Math.sin(d*10)));for(const k of I)k.root.visible=!1;for(const k of v){const ee=k===p;if(ee&&g.chewing)continue;const fe=I[k.id];fe.root.visible=!0;const le=ee?Math.sin(g.flight/.48*Math.PI)*135:0,we=$t(k.n)*2.65,Y=le+Math.abs(Math.sin(k.pace))*11+Math.sin(d*4+k.id)*2,Q=ee&&g.flight?g.flight*13:Math.sin(k.pace)*.115,ve=(ee?0:k.id%2?4:8)+k.pose,be=g.chewing===k?Math.sin(d*32)*.1:k.chew>0?Math.sin(k.chew/.38*Math.PI)*.17:0;fe.paint(k,ve,we*(1+be),Y,k.n,Q)}_.visible=!g.chewing,_.position.set(p.x,2,p.y/.8),_.scale.setScalar($t(p.n)*1.65+(g.safe?7*Math.sin(d*12):0)),M.visible=_.visible,M.position.copy(_.position),M.scale.setScalar(_.scale.x*1.14),B.forEach((k,ee)=>{const fe=A[ee];k.root.visible=!!fe,fe&&k.paint(fe,14,58,5+Math.sin(d*5+ee)*5,1)}),b.forEach((k,ee)=>L[ee].paint(k,12+ee%2,k.r*2.15,0)),O.root.visible=!!h,h&&(O.paint(p,15,80,$t(p.n)*1.45+17+Math.sin(d*6)*6),o.hidden=d-h<.8),i.render(f,y)}let N=performance.now(),V=0;return{frame(k){if(m.open){N=k;return}for(V+=Math.min(.1,(k-N)/1e3),N=k;V>=1/60;)d+=1/60,c&&!h&&g.step(1/60,l),V-=1/60;F()},stop(){m.remove(),r.remove(),f.clear()}}}const Di=[{frogs:[[300,380,4],[620,380,6],[805,380,3],[1030,380,7]],rocks:[]},{frogs:[[230,430,2],[520,365,3],[855,290,5]],rocks:[[775,535],[370,205]]},{frogs:[[220,385,3],[585,385,7],[750,300,4],[985,180,6],[750,470,2],[985,590,8]],rocks:[[440,210],[440,555]]},{frogs:[[185,230,8],[680,230,2],[280,560,5],[650,560,1],[965,560,4]],rocks:[[425,300],[790,360]]},{frogs:[[200,360,2],[420,360,3],[615,360,5],[775,270,6],[960,166,4],[780,460,3],[985,585,7],[230,590,9],[470,590,1]],rocks:[[482,177],[940,371]]},{frogs:[[205,200,2],[500,200,2],[925,200,6],[270,390,3],[660,390,4],[1e3,390,3],[185,580,1],[545,580,4],[870,580,5]],rocks:[[384,300],[790,485]]},{frogs:[[185,190,9],[455,200,7],[755,190,6],[1020,220,8],[300,390,5],[920,390,5],[175,575,4],[465,570,2],[765,580,1],[1020,560,3]],rocks:[[600,380]]},{frogs:[[150,345,1],[330,225,2],[530,170,7],[720,190,4],[1010,235,2],[970,430,4],[815,590,5],[615,510,3],[420,580,2],[190,560,6],[435,380,4]],rocks:[[680,350],[285,450]]},{frogs:[[160,205,2],[355,210,4],[635,195,3],[990,210,4],[210,380,5],[450,380,2],[790,370,3],[1030,390,1],[160,565,4],[400,570,3],[630,590,5],[920,575,4]],rocks:[[535,265],[570,480],[840,185]]},{frogs:[[175,205,8],[440,175,3],[740,175,2],[1025,205,5],[355,385,6],[595,380,1],[835,385,9],[170,565,4],[440,585,5],[735,580,2],[1025,565,3],[600,185,2]],rocks:[[185,380],[1010,385],[600,570]]},{frogs:[[165,180,4],[420,175,2],[670,190,6],[880,175,3],[1040,295,4],[840,385,1],[595,365,8],[325,385,3],[160,485,5],[335,590,5],[560,575,2],[805,575,4],[1030,535,3]],rocks:[[210,310],[485,290],[720,490],[930,470]]},{frogs:[[185,210,3],[380,190,2],[580,180,4],[835,195,1],[1020,180,6],[280,385,7],[510,385,5],[710,390,2],[940,385,1],[165,570,5],[355,590,3],[620,575,4],[825,570,3],[1025,585,4]],rocks:[[155,385],[445,270],[770,290],[465,510],[920,495]]},{frogs:[[160,200,2],[345,180,4],[550,200,1],[765,175,3],[1025,210,4],[150,390,3],[400,355,5],[615,395,4],[825,360,3],[1040,390,2],[170,580,3],[385,585,1],[570,565,6],[800,570,5],[1010,570,4]],rocks:[[260,290],[925,280],[700,500]]},{frogs:[[160,175,5],[330,180,5],[530,190,2],[720,175,4],[900,190,3],[1050,275,8],[200,380,3],[430,385,6],[610,365,9],[820,385,1],[1035,490,2],[870,590,1],[660,565,3],[475,590,2],[275,565,4],[145,560,2]],rocks:[[340,300],[760,285],[750,475]]},{frogs:[[150,175,4],[340,180,3],[520,175,5],[700,180,2],[880,175,1],[1050,185,5],[155,380,2],[345,390,6],[510,380,3],[700,390,4],[875,380,2],[1050,390,3],[155,590,1],[335,575,3],[515,580,2],[700,580,4],[875,580,6],[1050,580,4]],rocks:[[245,280],[965,280],[425,485],[790,485]]}],bn=1/120,un=s=>39+s*2.35,En=s=>Math.hypot(s.vx,s.vy),Ai=(s,e)=>Math.hypot(s.x-e.x,s.y-e.y);function Ec(s,e){const t=Math.min(9,1480/Math.max(1,Math.hypot(e.x,e.y)))/(1+.04*s.n);s.vx=e.x*t,s.vy=e.y*t}function u0(s){const e=Di[s],t=e.frogs.map(([c,d,h])=>({x:c,y:d,n:h,vx:0,vy:0})),i=e.rocks.map(([c,d])=>({x:c,y:d})),r=[],n=[];function a(c,d){const h=c.n+d.n;return h>=10?h===10:Tc([h,...t.filter(l=>l!==c&&l!==d).map(l=>l.n)])}function o(c){const d=un(c.n);c.x+=c.vx*bn,c.y+=c.vy*bn;const h=Math.max(0,1-750*bn/Math.max(1,En(c)));c.vx*=h,c.vy*=h;let l=!1;for(const m of["x","y"]){const g=m==="x"?"vx":"vy",p=(m==="x"?50:104)+d,v=(m==="x"?1150:670)-d;(c[m]<p||c[m]>v)&&(c[m]=Math.min(v,Math.max(p,c[m])),c[g]*=-.85,l=!0)}for(const m of i){const g=Ai(c,m);if(g>=d+53)continue;const p=(c.x-m.x)/g,v=(c.y-m.y)/g;c.x=m.x+p*(d+53),c.y=m.y+v*(d+53);const b=c.vx*p+c.vy*v;b<0&&(c.vx-=1.85*b*p,c.vy-=1.85*b*v,l=!0)}return l}function f(c,d){const h={...c},l=[];Ec(h,d);for(let m=0;m<240&&En(h);m++){o(h);const g=t.find(p=>p!==c&&Ai(p,h)<=un(p.n)+un(c.n));if(g)return{dots:l,target:g};Ai(h,l.at(-1)??c)>26&&l.push({...h})}return{dots:l,target:void 0}}function u(){for(const d of n){d.r+=620*bn;for(const h of t){const l=Ai(h,d);if(l>d.r||d.hit.has(h)||!l)continue;d.hit.add(h);const m=(1160-2.25*l)/(1+.045*h.n);h.vx+=m*(h.x-d.x)/l,h.vy+=m*(h.y-d.y)/l}}for(;n.length&&n[0].r>=300;)n.shift();let c=!1;for(const d of t)En(d)&&o(d)&&(c=!0);for(let d=0;d<t.length;d++){const h=t[d];for(let l=d+1;l<t.length;l++){const m=t[l],g=Ai(h,m);if(g>un(h.n)+un(m.n))continue;if(!a(h,m)){const x=(m.x-h.x)/g,y=(m.y-h.y)/g,S=(h.vx-m.vx)*x+(h.vy-m.vy)*y;if(S>0){const _=S*.8;h.vx-=_*x,h.vy-=_*y,m.vx+=_*x,m.vy+=_*y,c=!0}const E=(un(h.n)+un(m.n)-g)/2;h.x-=E*x,h.y-=E*y,m.x+=E*x,m.y+=E*y;continue}const[p,v]=En(h)>En(m)?[h,m]:[m,h],b=p.n+v.n,{x:A,y:T}=v;return r.push({x:A,y:T,a:p.n,b:v.n,age:0}),t.splice(t.indexOf(p),1),b<10?(v.n=b,v.vx=(p.vx+v.vx)*.79,v.vy=(p.vy+v.vy)*.79,o(v)):(t.splice(t.indexOf(v),1),n.push({x:A,y:T,r:0,hit:new Set})),c}}return c}return{frogs:t,rocks:i,events:r,waves:n,step:u,trace:f,matches:a,get moving(){return n.length>0||t.some(c=>En(c)>0)}}}function Tc(s){if(!s.length)return!0;const[e,...t]=[...s].sort((i,r)=>r-i);return t.some((i,r)=>{const n=e+i;if(n>10||i===t[r-1])return!1;const a=t.filter((o,f)=>r!==f);return n<10&&a.push(n),Tc(a)})}const h0="/games/wobble-worlds/assets/frogs-D3synO9H.webp",d0="/games/wobble-worlds/assets/pond-hw3iSMNc.webp",Ya=new Image;Ya.src=h0;const p0=[[14,21,155,142],[190,22,153,140],[359,21,174,142],[16,184,155,159],[184,197,167,134],[375,181,143,169],[1,369,187,157],[188,361,170,155],[357,354,183,171]],Tl=["Pull back a frog and let go","Merge small frogs first","Split the splash!","Bounce off the bank","Find the biggest chain"];function m0(){try{const s=Number(localStorage.getItem("wobble.pond"));if(Number.isInteger(s)&&Di[s])return s}catch{}return 0}function g0(s,e,t){const i=document.createElement("canvas");i.style.cssText="position:absolute;inset:0;width:100%;height:100%;background:url("+d0+") center/100% 100% no-repeat",document.body.insertBefore(i,document.querySelector("nav"));const r=i.getContext("2d"),n=u0(s),{frogs:a,rocks:o,events:f,waves:u}=n;let c=0,d=0,h=0,l=!1,m=!1;const g=zl("Pond",s,Di.length,L=>t(1,L),S);try{localStorage.setItem("wobble.pond",String(s))}catch{}let p,v,b={x:0,y:0},A=1,T=0,x=0;function y(L){return{x:(L.clientX-T)/A,y:(L.clientY-x)/A}}i.onpointerdown=L=>{if(!L.isPrimary||l)return;const O=y(L);if(h){d-h>.7&&Math.abs(O.x-600)<175&&Math.abs(O.y-413)<52&&(s===Di.length-1?t(-1):t(1,s+1));return}p=a.find(U=>Ai(U,O)<un(U.n)+20),p&&(i.setPointerCapture(L.pointerId),v=O,b={x:0,y:0},e(360,550))},i.onpointermove=L=>{if(!v||!L.isPrimary)return;const O=y(L);b={x:v.x-O.x,y:v.y-O.y}};function S(){p=v=void 0}i.onpointercancel=S,i.onpointerup=L=>{L.isPrimary&&(p&&Math.hypot(b.x,b.y)>12&&(Ec(p,b),m=!0,l=!0,c=0,e(260,790)),S())};function E(){if(g.open)return;d+=bn;for(const O of f)O.age+=bn;if(!l)return;const L=f.length;if(n.step()&&e(280,144),f.length>L){const O=f[L],U=O.a+O.b;if(U===10){c++;const F=440+c*110;for(let N=0;N<5;N++)e(F+N*85,F*1.6+N*70,N*.052)}else e(230,320+U*64)}n.moving||(l=!1,a.length||(h=d,[523,659,784,1046].forEach((O,U)=>e(O,O,.18+U*.105))))}function _(L,O,U,F,N=0){const[V,k,ee,fe]=p0[L],le=Ya.naturalWidth/540;if(!le)return;const we=F*fe/ee;r.save(),r.translate(O,U),r.rotate(N),r.drawImage(Ya,V*le,k*le,ee*le,fe*le,-F/2,-we/2,F,we),r.restore()}function M(L,O,U,F,N="white"){r.font="1000 "+F+"px system-ui",r.textAlign="center",r.textBaseline="middle",r.lineWidth=F*.19,r.lineJoin="round",r.strokeStyle="#302046",r.strokeText(String(L),O,U),r.fillStyle=N,r.fillText(String(L),O,U)}function R(L,O,U,F,N=3){r.beginPath(),r.arc(L,O,U,0,Math.PI*2),r.strokeStyle="rgba(207,255,255,"+F+")",r.lineWidth=N,r.stroke()}function C(){const L=Math.min(devicePixelRatio,2);(i.width!==Math.round(innerWidth*L)||i.height!==Math.round(innerHeight*L))&&(i.width=Math.round(innerWidth*L),i.height=Math.round(innerHeight*L)),A=Math.min(innerWidth/1200,innerHeight/750),T=(innerWidth-A*1200)/2,x=(innerHeight-A*750)/2,r.setTransform(A*L,0,0,A*L,T*L,x*L),r.clearRect(-T/A,-x/A,innerWidth/A,innerHeight/A);for(const N of o)R(N.x,N.y,57,.38),_(4,N.x,N.y,126);for(const N of u){const V=1-N.r/310;R(N.x,N.y,N.r,V,10),R(N.x,N.y,N.r*.88,V*.6,4)}const O=p&&Math.hypot(b.x,b.y)>12?n.trace(p,b):void 0;for(const N of O?.dots??[])r.beginPath(),r.arc(N.x,N.y,5,0,Math.PI*2),r.fillStyle="#fffbbe",r.fill(),r.strokeStyle="#08526a",r.lineWidth=2,r.stroke();for(const N of a){const{y:V,n:k}=N,ee=un(k),fe=d*2.9+N.x*.027,le=N.x+(p||l?0:Math.sin(fe*.5)*3),we=Math.sin(fe)*3,Y=En(N)>20,Q=O?.target===N;if(Y){const ve=En(N);for(let be=1;be<5;be++)R(le-be*22*N.vx/ve,V-be*22*N.vy/ve,ee*(1-be*.1),.55-be*.11)}else R(le,V,ee+7+we,.36);(Q||p===N)&&R(le,V,ee+10,.98,6),p&&p!==N&&n.matches(p,N)&&(r.beginPath(),r.arc(le,V,ee+14+we,0,Math.PI*2),r.strokeStyle="#fff582",r.lineWidth=6,r.stroke()),_(3,le,V+7+we*.6,ee*2.33,Math.sin(fe)*.14),_(N===p?1:Y||Q?2:0,le,V-ee*.36+we,ee*2.15,Math.sin(fe)*.04),M(k,le,V+ee*.48+we,43,"#fffada")}if(p&&O?.target){const N=O.target,V=N.n+p.n;M(`${p.n} + ${N.n} = ${V}`,N.x,N.y<200?N.y+97:N.y-97,30,n.matches(p,N)?"#fff696":"white")}for(const N of f){const V=N.age,k=N.a+N.b;if(!(V>1.5)){if(r.save(),r.globalAlpha=Math.min(1,(1.5-V)*2),k===10){for(let ee=0;ee<10;ee++){const fe=ee*Math.PI/5+Math.sin(V*7+ee)*.11,le=42+V*(120+24*Math.sin(ee*4));_(5,N.x+le*Math.cos(fe),N.y+le*Math.sin(fe),34,fe+.85+Math.sin(V*19+ee)*.25)}V<.68&&_(7,N.x,N.y-25,190*Math.sin(Math.PI*V/.68))}V<.96&&M(k===10?"10!":N.a+" + "+N.b+" = "+k,N.x,N.y-58-52*V,k===10?46:32,"#fff588"),r.restore()}}const U=d*.87;_(6,607+244*Math.cos(U),656+26*Math.sin(U*2),66,1.3*Math.sin(U));const F=(innerHeight*.06-x)/A;if(M("Make 10!",600,F,39),h||(c>1&&!p?M(c+" splashes!",600,699,35,"#fff685"):l||M(p?"Aim for a glowing frog":!m&&Tl[s]?Tl[s]:"Make 10 to splash",600,699,29)),h&&d-h>.7){r.fillStyle="#123649dd",r.beginPath(),r.roundRect(383,272,434,204,52),r.fill(),M("Pond clear!",600,323,41,"#fff595"),r.fillStyle="#ffc540",r.beginPath(),r.roundRect(429,370,342,86,44),r.fill(),M(s===Di.length-1?"Islands ★":"Next pond ›",600,412,35);const N=3;for(let V=0;V<N;V++)_(8,600+(V-(N-1)/2)*84,249,84,Math.sin(d*3+V)*.11)}}let I=performance.now(),B=0;return{frame(L){for(B+=Math.min(.1,(L-I)/1e3),I=L;B>=bn;)E(),B-=bn;C()},stop(){i.remove(),g.remove()}}}var Al=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function v0(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Jr={exports:{}};var x0=Jr.exports,bl;function _0(){return bl||(bl=1,(function(s,e){(function(i,r){s.exports=r()})(x0,function(){return(function(t){var i={};function r(n){if(i[n])return i[n].exports;var a=i[n]={i:n,l:!1,exports:{}};return t[n].call(a.exports,a,a.exports,r),a.l=!0,a.exports}return r.m=t,r.c=i,r.d=function(n,a,o){r.o(n,a)||Object.defineProperty(n,a,{enumerable:!0,get:o})},r.r=function(n){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(n,"__esModule",{value:!0})},r.t=function(n,a){if(a&1&&(n=r(n)),a&8||a&4&&typeof n=="object"&&n&&n.__esModule)return n;var o=Object.create(null);if(r.r(o),Object.defineProperty(o,"default",{enumerable:!0,value:n}),a&2&&typeof n!="string")for(var f in n)r.d(o,f,(function(u){return n[u]}).bind(null,f));return o},r.n=function(n){var a=n&&n.__esModule?function(){return n.default}:function(){return n};return r.d(a,"a",a),a},r.o=function(n,a){return Object.prototype.hasOwnProperty.call(n,a)},r.p="",r(r.s=20)})([(function(t,i){var r={};t.exports=r,(function(){r._baseDelta=1e3/60,r._nextId=0,r._seed=0,r._nowStartTime=+new Date,r._warnedOnce={},r._decomp=null,r.extend=function(a,o){var f,u;typeof o=="boolean"?(f=2,u=o):(f=1,u=!0);for(var c=f;c<arguments.length;c++){var d=arguments[c];if(d)for(var h in d)u&&d[h]&&d[h].constructor===Object&&(!a[h]||a[h].constructor===Object)?(a[h]=a[h]||{},r.extend(a[h],u,d[h])):a[h]=d[h]}return a},r.clone=function(a,o){return r.extend({},o,a)},r.keys=function(a){if(Object.keys)return Object.keys(a);var o=[];for(var f in a)o.push(f);return o},r.values=function(a){var o=[];if(Object.keys){for(var f=Object.keys(a),u=0;u<f.length;u++)o.push(a[f[u]]);return o}for(var c in a)o.push(a[c]);return o},r.get=function(a,o,f,u){o=o.split(".").slice(f,u);for(var c=0;c<o.length;c+=1)a=a[o[c]];return a},r.set=function(a,o,f,u,c){var d=o.split(".").slice(u,c);return r.get(a,o,0,-1)[d[d.length-1]]=f,f},r.shuffle=function(a){for(var o=a.length-1;o>0;o--){var f=Math.floor(r.random()*(o+1)),u=a[o];a[o]=a[f],a[f]=u}return a},r.choose=function(a){return a[Math.floor(r.random()*a.length)]},r.isElement=function(a){return typeof HTMLElement<"u"?a instanceof HTMLElement:!!(a&&a.nodeType&&a.nodeName)},r.isArray=function(a){return Object.prototype.toString.call(a)==="[object Array]"},r.isFunction=function(a){return typeof a=="function"},r.isPlainObject=function(a){return typeof a=="object"&&a.constructor===Object},r.isString=function(a){return toString.call(a)==="[object String]"},r.clamp=function(a,o,f){return a<o?o:a>f?f:a},r.sign=function(a){return a<0?-1:1},r.now=function(){if(typeof window<"u"&&window.performance){if(window.performance.now)return window.performance.now();if(window.performance.webkitNow)return window.performance.webkitNow()}return Date.now?Date.now():new Date-r._nowStartTime},r.random=function(a,o){return a=typeof a<"u"?a:0,o=typeof o<"u"?o:1,a+n()*(o-a)};var n=function(){return r._seed=(r._seed*9301+49297)%233280,r._seed/233280};r.colorToNumber=function(a){return a=a.replace("#",""),a.length==3&&(a=a.charAt(0)+a.charAt(0)+a.charAt(1)+a.charAt(1)+a.charAt(2)+a.charAt(2)),parseInt(a,16)},r.logLevel=1,r.log=function(){console&&r.logLevel>0&&r.logLevel<=3&&console.log.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},r.info=function(){console&&r.logLevel>0&&r.logLevel<=2&&console.info.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},r.warn=function(){console&&r.logLevel>0&&r.logLevel<=3&&console.warn.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},r.warnOnce=function(){var a=Array.prototype.slice.call(arguments).join(" ");r._warnedOnce[a]||(r.warn(a),r._warnedOnce[a]=!0)},r.deprecated=function(a,o,f){a[o]=r.chain(function(){r.warnOnce("🔅 deprecated 🔅",f)},a[o])},r.nextId=function(){return r._nextId++},r.indexOf=function(a,o){if(a.indexOf)return a.indexOf(o);for(var f=0;f<a.length;f++)if(a[f]===o)return f;return-1},r.map=function(a,o){if(a.map)return a.map(o);for(var f=[],u=0;u<a.length;u+=1)f.push(o(a[u]));return f},r.topologicalSort=function(a){var o=[],f=[],u=[];for(var c in a)!f[c]&&!u[c]&&r._topologicalSort(c,f,u,a,o);return o},r._topologicalSort=function(a,o,f,u,c){var d=u[a]||[];f[a]=!0;for(var h=0;h<d.length;h+=1){var l=d[h];f[l]||o[l]||r._topologicalSort(l,o,f,u,c)}f[a]=!1,o[a]=!0,c.push(a)},r.chain=function(){for(var a=[],o=0;o<arguments.length;o+=1){var f=arguments[o];f._chained?a.push.apply(a,f._chained):a.push(f)}var u=function(){for(var c,d=new Array(arguments.length),h=0,l=arguments.length;h<l;h++)d[h]=arguments[h];for(h=0;h<a.length;h+=1){var m=a[h].apply(c,d);typeof m<"u"&&(c=m)}return c};return u._chained=a,u},r.chainPathBefore=function(a,o,f){return r.set(a,o,r.chain(f,r.get(a,o)))},r.chainPathAfter=function(a,o,f){return r.set(a,o,r.chain(r.get(a,o),f))},r.setDecomp=function(a){r._decomp=a},r.getDecomp=function(){var a=r._decomp;try{!a&&typeof window<"u"&&(a=window.decomp),!a&&typeof Al<"u"&&(a=Al.decomp)}catch{a=null}return a}})()}),(function(t,i){var r={};t.exports=r,(function(){r.create=function(n){var a={min:{x:0,y:0},max:{x:0,y:0}};return n&&r.update(a,n),a},r.update=function(n,a,o){n.min.x=1/0,n.max.x=-1/0,n.min.y=1/0,n.max.y=-1/0;for(var f=0;f<a.length;f++){var u=a[f];u.x>n.max.x&&(n.max.x=u.x),u.x<n.min.x&&(n.min.x=u.x),u.y>n.max.y&&(n.max.y=u.y),u.y<n.min.y&&(n.min.y=u.y)}o&&(o.x>0?n.max.x+=o.x:n.min.x+=o.x,o.y>0?n.max.y+=o.y:n.min.y+=o.y)},r.contains=function(n,a){return a.x>=n.min.x&&a.x<=n.max.x&&a.y>=n.min.y&&a.y<=n.max.y},r.overlaps=function(n,a){return n.min.x<=a.max.x&&n.max.x>=a.min.x&&n.max.y>=a.min.y&&n.min.y<=a.max.y},r.translate=function(n,a){n.min.x+=a.x,n.max.x+=a.x,n.min.y+=a.y,n.max.y+=a.y},r.shift=function(n,a){var o=n.max.x-n.min.x,f=n.max.y-n.min.y;n.min.x=a.x,n.max.x=a.x+o,n.min.y=a.y,n.max.y=a.y+f}})()}),(function(t,i){var r={};t.exports=r,(function(){r.create=function(n,a){return{x:n||0,y:a||0}},r.clone=function(n){return{x:n.x,y:n.y}},r.magnitude=function(n){return Math.sqrt(n.x*n.x+n.y*n.y)},r.magnitudeSquared=function(n){return n.x*n.x+n.y*n.y},r.rotate=function(n,a,o){var f=Math.cos(a),u=Math.sin(a);o||(o={});var c=n.x*f-n.y*u;return o.y=n.x*u+n.y*f,o.x=c,o},r.rotateAbout=function(n,a,o,f){var u=Math.cos(a),c=Math.sin(a);f||(f={});var d=o.x+((n.x-o.x)*u-(n.y-o.y)*c);return f.y=o.y+((n.x-o.x)*c+(n.y-o.y)*u),f.x=d,f},r.normalise=function(n){var a=r.magnitude(n);return a===0?{x:0,y:0}:{x:n.x/a,y:n.y/a}},r.dot=function(n,a){return n.x*a.x+n.y*a.y},r.cross=function(n,a){return n.x*a.y-n.y*a.x},r.cross3=function(n,a,o){return(a.x-n.x)*(o.y-n.y)-(a.y-n.y)*(o.x-n.x)},r.add=function(n,a,o){return o||(o={}),o.x=n.x+a.x,o.y=n.y+a.y,o},r.sub=function(n,a,o){return o||(o={}),o.x=n.x-a.x,o.y=n.y-a.y,o},r.mult=function(n,a){return{x:n.x*a,y:n.y*a}},r.div=function(n,a){return{x:n.x/a,y:n.y/a}},r.perp=function(n,a){return a=a===!0?-1:1,{x:a*-n.y,y:a*n.x}},r.neg=function(n){return{x:-n.x,y:-n.y}},r.angle=function(n,a){return Math.atan2(a.y-n.y,a.x-n.x)},r._temp=[r.create(),r.create(),r.create(),r.create(),r.create(),r.create()]})()}),(function(t,i,r){var n={};t.exports=n;var a=r(2),o=r(0);(function(){n.create=function(f,u){for(var c=[],d=0;d<f.length;d++){var h=f[d],l={x:h.x,y:h.y,index:d,body:u,isInternal:!1};c.push(l)}return c},n.fromPath=function(f,u){var c=/L?\s*([-\d.e]+)[\s,]*([-\d.e]+)*/ig,d=[];return f.replace(c,function(h,l,m){d.push({x:parseFloat(l),y:parseFloat(m)})}),n.create(d,u)},n.centre=function(f){for(var u=n.area(f,!0),c={x:0,y:0},d,h,l,m=0;m<f.length;m++)l=(m+1)%f.length,d=a.cross(f[m],f[l]),h=a.mult(a.add(f[m],f[l]),d),c=a.add(c,h);return a.div(c,6*u)},n.mean=function(f){for(var u={x:0,y:0},c=0;c<f.length;c++)u.x+=f[c].x,u.y+=f[c].y;return a.div(u,f.length)},n.area=function(f,u){for(var c=0,d=f.length-1,h=0;h<f.length;h++)c+=(f[d].x-f[h].x)*(f[d].y+f[h].y),d=h;return u?c/2:Math.abs(c)/2},n.inertia=function(f,u){for(var c=0,d=0,h=f,l,m,g=0;g<h.length;g++)m=(g+1)%h.length,l=Math.abs(a.cross(h[m],h[g])),c+=l*(a.dot(h[m],h[m])+a.dot(h[m],h[g])+a.dot(h[g],h[g])),d+=l;return u/6*(c/d)},n.translate=function(f,u,c){c=typeof c<"u"?c:1;var d=f.length,h=u.x*c,l=u.y*c,m;for(m=0;m<d;m++)f[m].x+=h,f[m].y+=l;return f},n.rotate=function(f,u,c){if(u!==0){var d=Math.cos(u),h=Math.sin(u),l=c.x,m=c.y,g=f.length,p,v,b,A;for(A=0;A<g;A++)p=f[A],v=p.x-l,b=p.y-m,p.x=l+(v*d-b*h),p.y=m+(v*h+b*d);return f}},n.contains=function(f,u){for(var c=u.x,d=u.y,h=f.length,l=f[h-1],m,g=0;g<h;g++){if(m=f[g],(c-l.x)*(m.y-l.y)+(d-l.y)*(l.x-m.x)>0)return!1;l=m}return!0},n.scale=function(f,u,c,d){if(u===1&&c===1)return f;d=d||n.centre(f);for(var h,l,m=0;m<f.length;m++)h=f[m],l=a.sub(h,d),f[m].x=d.x+l.x*u,f[m].y=d.y+l.y*c;return f},n.chamfer=function(f,u,c,d,h){typeof u=="number"?u=[u]:u=u||[8],c=typeof c<"u"?c:-1,d=d||2,h=h||14;for(var l=[],m=0;m<f.length;m++){var g=f[m-1>=0?m-1:f.length-1],p=f[m],v=f[(m+1)%f.length],b=u[m<u.length?m:u.length-1];if(b===0){l.push(p);continue}var A=a.normalise({x:p.y-g.y,y:g.x-p.x}),T=a.normalise({x:v.y-p.y,y:p.x-v.x}),x=Math.sqrt(2*Math.pow(b,2)),y=a.mult(o.clone(A),b),S=a.normalise(a.mult(a.add(A,T),.5)),E=a.sub(p,a.mult(S,x)),_=c;c===-1&&(_=Math.pow(b,.32)*1.75),_=o.clamp(_,d,h),_%2===1&&(_+=1);for(var M=Math.acos(a.dot(A,T)),R=M/_,C=0;C<_;C++)l.push(a.add(a.rotate(y,R*C),E))}return l},n.clockwiseSort=function(f){var u=n.mean(f);return f.sort(function(c,d){return a.angle(u,c)-a.angle(u,d)}),f},n.isConvex=function(f){var u=0,c=f.length,d,h,l,m;if(c<3)return null;for(d=0;d<c;d++)if(h=(d+1)%c,l=(d+2)%c,m=(f[h].x-f[d].x)*(f[l].y-f[h].y),m-=(f[h].y-f[d].y)*(f[l].x-f[h].x),m<0?u|=1:m>0&&(u|=2),u===3)return!1;return u!==0?!0:null},n.hull=function(f){var u=[],c=[],d,h;for(f=f.slice(0),f.sort(function(l,m){var g=l.x-m.x;return g!==0?g:l.y-m.y}),h=0;h<f.length;h+=1){for(d=f[h];c.length>=2&&a.cross3(c[c.length-2],c[c.length-1],d)<=0;)c.pop();c.push(d)}for(h=f.length-1;h>=0;h-=1){for(d=f[h];u.length>=2&&a.cross3(u[u.length-2],u[u.length-1],d)<=0;)u.pop();u.push(d)}return u.pop(),c.pop(),u.concat(c)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(3),o=r(2),f=r(7),u=r(0),c=r(1),d=r(11);(function(){n._timeCorrection=!0,n._inertiaScale=4,n._nextCollidingGroupId=1,n._nextNonCollidingGroupId=-1,n._nextCategory=1,n._baseDelta=1e3/60,n.create=function(l){var m={id:u.nextId(),type:"body",label:"Body",parts:[],plugin:{},angle:0,vertices:a.fromPath("L 0 0 L 40 0 L 40 40 L 0 40"),position:{x:0,y:0},force:{x:0,y:0},torque:0,positionImpulse:{x:0,y:0},constraintImpulse:{x:0,y:0,angle:0},totalContacts:0,speed:0,angularSpeed:0,velocity:{x:0,y:0},angularVelocity:0,isSensor:!1,isStatic:!1,isSleeping:!1,motion:0,sleepThreshold:60,density:.001,restitution:0,friction:.1,frictionStatic:.5,frictionAir:.01,collisionFilter:{category:1,mask:4294967295,group:0},slop:.05,timeScale:1,render:{visible:!0,opacity:1,strokeStyle:null,fillStyle:null,lineWidth:null,sprite:{xScale:1,yScale:1,xOffset:0,yOffset:0}},events:null,bounds:null,chamfer:null,circleRadius:0,positionPrev:null,anglePrev:0,parent:null,axes:null,area:0,mass:0,inertia:0,deltaTime:16.666666666666668,_original:null},g=u.extend(m,l);return h(g,l),g},n.nextGroup=function(l){return l?n._nextNonCollidingGroupId--:n._nextCollidingGroupId++},n.nextCategory=function(){return n._nextCategory=n._nextCategory<<1,n._nextCategory};var h=function(l,m){m=m||{},n.set(l,{bounds:l.bounds||c.create(l.vertices),positionPrev:l.positionPrev||o.clone(l.position),anglePrev:l.anglePrev||l.angle,vertices:l.vertices,parts:l.parts||[l],isStatic:l.isStatic,isSleeping:l.isSleeping,parent:l.parent||l}),a.rotate(l.vertices,l.angle,l.position),d.rotate(l.axes,l.angle),c.update(l.bounds,l.vertices,l.velocity),n.set(l,{axes:m.axes||l.axes,area:m.area||l.area,mass:m.mass||l.mass,inertia:m.inertia||l.inertia});var g=l.isStatic?"#14151f":u.choose(["#f19648","#f5d259","#f55a3c","#063e7b","#ececd1"]),p=l.isStatic?"#555":"#ccc",v=l.isStatic&&l.render.fillStyle===null?1:0;l.render.fillStyle=l.render.fillStyle||g,l.render.strokeStyle=l.render.strokeStyle||p,l.render.lineWidth=l.render.lineWidth||v,l.render.sprite.xOffset+=-(l.bounds.min.x-l.position.x)/(l.bounds.max.x-l.bounds.min.x),l.render.sprite.yOffset+=-(l.bounds.min.y-l.position.y)/(l.bounds.max.y-l.bounds.min.y)};n.set=function(l,m,g){var p;typeof m=="string"&&(p=m,m={},m[p]=g);for(p in m)if(Object.prototype.hasOwnProperty.call(m,p))switch(g=m[p],p){case"isStatic":n.setStatic(l,g);break;case"isSleeping":f.set(l,g);break;case"mass":n.setMass(l,g);break;case"density":n.setDensity(l,g);break;case"inertia":n.setInertia(l,g);break;case"vertices":n.setVertices(l,g);break;case"position":n.setPosition(l,g);break;case"angle":n.setAngle(l,g);break;case"velocity":n.setVelocity(l,g);break;case"angularVelocity":n.setAngularVelocity(l,g);break;case"speed":n.setSpeed(l,g);break;case"angularSpeed":n.setAngularSpeed(l,g);break;case"parts":n.setParts(l,g);break;case"centre":n.setCentre(l,g);break;default:l[p]=g}},n.setStatic=function(l,m){for(var g=0;g<l.parts.length;g++){var p=l.parts[g];m?(p.isStatic||(p._original={restitution:p.restitution,friction:p.friction,mass:p.mass,inertia:p.inertia,density:p.density,inverseMass:p.inverseMass,inverseInertia:p.inverseInertia}),p.restitution=0,p.friction=1,p.mass=p.inertia=p.density=1/0,p.inverseMass=p.inverseInertia=0,p.positionPrev.x=p.position.x,p.positionPrev.y=p.position.y,p.anglePrev=p.angle,p.angularVelocity=0,p.speed=0,p.angularSpeed=0,p.motion=0):p._original&&(p.restitution=p._original.restitution,p.friction=p._original.friction,p.mass=p._original.mass,p.inertia=p._original.inertia,p.density=p._original.density,p.inverseMass=p._original.inverseMass,p.inverseInertia=p._original.inverseInertia,p._original=null),p.isStatic=m}},n.setMass=function(l,m){var g=l.inertia/(l.mass/6);l.inertia=g*(m/6),l.inverseInertia=1/l.inertia,l.mass=m,l.inverseMass=1/l.mass,l.density=l.mass/l.area},n.setDensity=function(l,m){n.setMass(l,m*l.area),l.density=m},n.setInertia=function(l,m){l.inertia=m,l.inverseInertia=1/l.inertia},n.setVertices=function(l,m){m[0].body===l?l.vertices=m:l.vertices=a.create(m,l),l.axes=d.fromVertices(l.vertices),l.area=a.area(l.vertices),n.setMass(l,l.density*l.area);var g=a.centre(l.vertices);a.translate(l.vertices,g,-1),n.setInertia(l,n._inertiaScale*a.inertia(l.vertices,l.mass)),a.translate(l.vertices,l.position),c.update(l.bounds,l.vertices,l.velocity)},n.setParts=function(l,m,g){var p;for(m=m.slice(0),l.parts.length=0,l.parts.push(l),l.parent=l,p=0;p<m.length;p++){var v=m[p];v!==l&&(v.parent=l,l.parts.push(v))}if(l.parts.length!==1){if(g=typeof g<"u"?g:!0,g){var b=[];for(p=0;p<m.length;p++)b=b.concat(m[p].vertices);a.clockwiseSort(b);var A=a.hull(b),T=a.centre(A);n.setVertices(l,A),a.translate(l.vertices,T)}var x=n._totalProperties(l);l.area=x.area,l.parent=l,l.position.x=x.centre.x,l.position.y=x.centre.y,l.positionPrev.x=x.centre.x,l.positionPrev.y=x.centre.y,n.setMass(l,x.mass),n.setInertia(l,x.inertia),n.setPosition(l,x.centre)}},n.setCentre=function(l,m,g){g?(l.positionPrev.x+=m.x,l.positionPrev.y+=m.y,l.position.x+=m.x,l.position.y+=m.y):(l.positionPrev.x=m.x-(l.position.x-l.positionPrev.x),l.positionPrev.y=m.y-(l.position.y-l.positionPrev.y),l.position.x=m.x,l.position.y=m.y)},n.setPosition=function(l,m,g){var p=o.sub(m,l.position);g?(l.positionPrev.x=l.position.x,l.positionPrev.y=l.position.y,l.velocity.x=p.x,l.velocity.y=p.y,l.speed=o.magnitude(p)):(l.positionPrev.x+=p.x,l.positionPrev.y+=p.y);for(var v=0;v<l.parts.length;v++){var b=l.parts[v];b.position.x+=p.x,b.position.y+=p.y,a.translate(b.vertices,p),c.update(b.bounds,b.vertices,l.velocity)}},n.setAngle=function(l,m,g){var p=m-l.angle;g?(l.anglePrev=l.angle,l.angularVelocity=p,l.angularSpeed=Math.abs(p)):l.anglePrev+=p;for(var v=0;v<l.parts.length;v++){var b=l.parts[v];b.angle+=p,a.rotate(b.vertices,p,l.position),d.rotate(b.axes,p),c.update(b.bounds,b.vertices,l.velocity),v>0&&o.rotateAbout(b.position,p,l.position,b.position)}},n.setVelocity=function(l,m){var g=l.deltaTime/n._baseDelta;l.positionPrev.x=l.position.x-m.x*g,l.positionPrev.y=l.position.y-m.y*g,l.velocity.x=(l.position.x-l.positionPrev.x)/g,l.velocity.y=(l.position.y-l.positionPrev.y)/g,l.speed=o.magnitude(l.velocity)},n.getVelocity=function(l){var m=n._baseDelta/l.deltaTime;return{x:(l.position.x-l.positionPrev.x)*m,y:(l.position.y-l.positionPrev.y)*m}},n.getSpeed=function(l){return o.magnitude(n.getVelocity(l))},n.setSpeed=function(l,m){n.setVelocity(l,o.mult(o.normalise(n.getVelocity(l)),m))},n.setAngularVelocity=function(l,m){var g=l.deltaTime/n._baseDelta;l.anglePrev=l.angle-m*g,l.angularVelocity=(l.angle-l.anglePrev)/g,l.angularSpeed=Math.abs(l.angularVelocity)},n.getAngularVelocity=function(l){return(l.angle-l.anglePrev)*n._baseDelta/l.deltaTime},n.getAngularSpeed=function(l){return Math.abs(n.getAngularVelocity(l))},n.setAngularSpeed=function(l,m){n.setAngularVelocity(l,u.sign(n.getAngularVelocity(l))*m)},n.translate=function(l,m,g){n.setPosition(l,o.add(l.position,m),g)},n.rotate=function(l,m,g,p){if(!g)n.setAngle(l,l.angle+m,p);else{var v=Math.cos(m),b=Math.sin(m),A=l.position.x-g.x,T=l.position.y-g.y;n.setPosition(l,{x:g.x+(A*v-T*b),y:g.y+(A*b+T*v)},p),n.setAngle(l,l.angle+m,p)}},n.scale=function(l,m,g,p){var v=0,b=0;p=p||l.position;for(var A=0;A<l.parts.length;A++){var T=l.parts[A];a.scale(T.vertices,m,g,p),T.axes=d.fromVertices(T.vertices),T.area=a.area(T.vertices),n.setMass(T,l.density*T.area),a.translate(T.vertices,{x:-T.position.x,y:-T.position.y}),n.setInertia(T,n._inertiaScale*a.inertia(T.vertices,T.mass)),a.translate(T.vertices,{x:T.position.x,y:T.position.y}),A>0&&(v+=T.area,b+=T.inertia),T.position.x=p.x+(T.position.x-p.x)*m,T.position.y=p.y+(T.position.y-p.y)*g,c.update(T.bounds,T.vertices,l.velocity)}l.parts.length>1&&(l.area=v,l.isStatic||(n.setMass(l,l.density*v),n.setInertia(l,b))),l.circleRadius&&(m===g?l.circleRadius*=m:l.circleRadius=null)},n.update=function(l,m){m=(typeof m<"u"?m:1e3/60)*l.timeScale;var g=m*m,p=n._timeCorrection?m/(l.deltaTime||m):1,v=1-l.frictionAir*(m/u._baseDelta),b=(l.position.x-l.positionPrev.x)*p,A=(l.position.y-l.positionPrev.y)*p;l.velocity.x=b*v+l.force.x/l.mass*g,l.velocity.y=A*v+l.force.y/l.mass*g,l.positionPrev.x=l.position.x,l.positionPrev.y=l.position.y,l.position.x+=l.velocity.x,l.position.y+=l.velocity.y,l.deltaTime=m,l.angularVelocity=(l.angle-l.anglePrev)*v*p+l.torque/l.inertia*g,l.anglePrev=l.angle,l.angle+=l.angularVelocity;for(var T=0;T<l.parts.length;T++){var x=l.parts[T];a.translate(x.vertices,l.velocity),T>0&&(x.position.x+=l.velocity.x,x.position.y+=l.velocity.y),l.angularVelocity!==0&&(a.rotate(x.vertices,l.angularVelocity,l.position),d.rotate(x.axes,l.angularVelocity),T>0&&o.rotateAbout(x.position,l.angularVelocity,l.position,x.position)),c.update(x.bounds,x.vertices,l.velocity)}},n.updateVelocities=function(l){var m=n._baseDelta/l.deltaTime,g=l.velocity;g.x=(l.position.x-l.positionPrev.x)*m,g.y=(l.position.y-l.positionPrev.y)*m,l.speed=Math.sqrt(g.x*g.x+g.y*g.y),l.angularVelocity=(l.angle-l.anglePrev)*m,l.angularSpeed=Math.abs(l.angularVelocity)},n.applyForce=function(l,m,g){var p={x:m.x-l.position.x,y:m.y-l.position.y};l.force.x+=g.x,l.force.y+=g.y,l.torque+=p.x*g.y-p.y*g.x},n._totalProperties=function(l){for(var m={mass:0,area:0,inertia:0,centre:{x:0,y:0}},g=l.parts.length===1?0:1;g<l.parts.length;g++){var p=l.parts[g],v=p.mass!==1/0?p.mass:1;m.mass+=v,m.area+=p.area,m.inertia+=p.inertia,m.centre=o.add(m.centre,o.mult(p.position,v))}return m.centre=o.div(m.centre,m.mass),m}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(0);(function(){n.on=function(o,f,u){for(var c=f.split(" "),d,h=0;h<c.length;h++)d=c[h],o.events=o.events||{},o.events[d]=o.events[d]||[],o.events[d].push(u);return u},n.off=function(o,f,u){if(!f){o.events={};return}typeof f=="function"&&(u=f,f=a.keys(o.events).join(" "));for(var c=f.split(" "),d=0;d<c.length;d++){var h=o.events[c[d]],l=[];if(u&&h)for(var m=0;m<h.length;m++)h[m]!==u&&l.push(h[m]);o.events[c[d]]=l}},n.trigger=function(o,f,u){var c,d,h,l,m=o.events;if(m&&a.keys(m).length>0){u||(u={}),c=f.split(" ");for(var g=0;g<c.length;g++)if(d=c[g],h=m[d],h){l=a.clone(u,!1),l.name=d,l.source=o;for(var p=0;p<h.length;p++)h[p].apply(o,[l])}}}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(5),o=r(0),f=r(1),u=r(4);(function(){n.create=function(c){return o.extend({id:o.nextId(),type:"composite",parent:null,isModified:!1,bodies:[],constraints:[],composites:[],label:"Composite",plugin:{},cache:{allBodies:null,allConstraints:null,allComposites:null}},c)},n.setModified=function(c,d,h,l){if(c.isModified=d,d&&c.cache&&(c.cache.allBodies=null,c.cache.allConstraints=null,c.cache.allComposites=null),h&&c.parent&&n.setModified(c.parent,d,h,l),l)for(var m=0;m<c.composites.length;m++){var g=c.composites[m];n.setModified(g,d,h,l)}},n.add=function(c,d){var h=[].concat(d);a.trigger(c,"beforeAdd",{object:d});for(var l=0;l<h.length;l++){var m=h[l];switch(m.type){case"body":if(m.parent!==m){o.warn("Composite.add: skipped adding a compound body part (you must add its parent instead)");break}n.addBody(c,m);break;case"constraint":n.addConstraint(c,m);break;case"composite":n.addComposite(c,m);break;case"mouseConstraint":n.addConstraint(c,m.constraint);break}}return a.trigger(c,"afterAdd",{object:d}),c},n.remove=function(c,d,h){var l=[].concat(d);a.trigger(c,"beforeRemove",{object:d});for(var m=0;m<l.length;m++){var g=l[m];switch(g.type){case"body":n.removeBody(c,g,h);break;case"constraint":n.removeConstraint(c,g,h);break;case"composite":n.removeComposite(c,g,h);break;case"mouseConstraint":n.removeConstraint(c,g.constraint);break}}return a.trigger(c,"afterRemove",{object:d}),c},n.addComposite=function(c,d){return c.composites.push(d),d.parent=c,n.setModified(c,!0,!0,!1),c},n.removeComposite=function(c,d,h){var l=o.indexOf(c.composites,d);if(l!==-1){var m=n.allBodies(d);n.removeCompositeAt(c,l);for(var g=0;g<m.length;g++)m[g].sleepCounter=0}if(h)for(var g=0;g<c.composites.length;g++)n.removeComposite(c.composites[g],d,!0);return c},n.removeCompositeAt=function(c,d){return c.composites.splice(d,1),n.setModified(c,!0,!0,!1),c},n.addBody=function(c,d){return c.bodies.push(d),n.setModified(c,!0,!0,!1),c},n.removeBody=function(c,d,h){var l=o.indexOf(c.bodies,d);if(l!==-1&&(n.removeBodyAt(c,l),d.sleepCounter=0),h)for(var m=0;m<c.composites.length;m++)n.removeBody(c.composites[m],d,!0);return c},n.removeBodyAt=function(c,d){return c.bodies.splice(d,1),n.setModified(c,!0,!0,!1),c},n.addConstraint=function(c,d){return c.constraints.push(d),n.setModified(c,!0,!0,!1),c},n.removeConstraint=function(c,d,h){var l=o.indexOf(c.constraints,d);if(l!==-1&&n.removeConstraintAt(c,l),h)for(var m=0;m<c.composites.length;m++)n.removeConstraint(c.composites[m],d,!0);return c},n.removeConstraintAt=function(c,d){return c.constraints.splice(d,1),n.setModified(c,!0,!0,!1),c},n.clear=function(c,d,h){if(h)for(var l=0;l<c.composites.length;l++)n.clear(c.composites[l],d,!0);return d?c.bodies=c.bodies.filter(function(m){return m.isStatic}):c.bodies.length=0,c.constraints.length=0,c.composites.length=0,n.setModified(c,!0,!0,!1),c},n.allBodies=function(c){if(c.cache&&c.cache.allBodies)return c.cache.allBodies;for(var d=[].concat(c.bodies),h=0;h<c.composites.length;h++)d=d.concat(n.allBodies(c.composites[h]));return c.cache&&(c.cache.allBodies=d),d},n.allConstraints=function(c){if(c.cache&&c.cache.allConstraints)return c.cache.allConstraints;for(var d=[].concat(c.constraints),h=0;h<c.composites.length;h++)d=d.concat(n.allConstraints(c.composites[h]));return c.cache&&(c.cache.allConstraints=d),d},n.allComposites=function(c){if(c.cache&&c.cache.allComposites)return c.cache.allComposites;for(var d=[].concat(c.composites),h=0;h<c.composites.length;h++)d=d.concat(n.allComposites(c.composites[h]));return c.cache&&(c.cache.allComposites=d),d},n.get=function(c,d,h){var l,m;switch(h){case"body":l=n.allBodies(c);break;case"constraint":l=n.allConstraints(c);break;case"composite":l=n.allComposites(c).concat(c);break}return l?(m=l.filter(function(g){return g.id.toString()===d.toString()}),m.length===0?null:m[0]):null},n.move=function(c,d,h){return n.remove(c,d),n.add(h,d),c},n.rebase=function(c){for(var d=n.allBodies(c).concat(n.allConstraints(c)).concat(n.allComposites(c)),h=0;h<d.length;h++)d[h].id=o.nextId();return c},n.translate=function(c,d,h){for(var l=h?n.allBodies(c):c.bodies,m=0;m<l.length;m++)u.translate(l[m],d);return c},n.rotate=function(c,d,h,l){for(var m=Math.cos(d),g=Math.sin(d),p=l?n.allBodies(c):c.bodies,v=0;v<p.length;v++){var b=p[v],A=b.position.x-h.x,T=b.position.y-h.y;u.setPosition(b,{x:h.x+(A*m-T*g),y:h.y+(A*g+T*m)}),u.rotate(b,d)}return c},n.scale=function(c,d,h,l,m){for(var g=m?n.allBodies(c):c.bodies,p=0;p<g.length;p++){var v=g[p],b=v.position.x-l.x,A=v.position.y-l.y;u.setPosition(v,{x:l.x+b*d,y:l.y+A*h}),u.scale(v,d,h)}return c},n.bounds=function(c){for(var d=n.allBodies(c),h=[],l=0;l<d.length;l+=1){var m=d[l];h.push(m.bounds.min,m.bounds.max)}return f.create(h)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(4),o=r(5),f=r(0);(function(){n._motionWakeThreshold=.18,n._motionSleepThreshold=.08,n._minBias=.9,n.update=function(u,c){for(var d=c/f._baseDelta,h=n._motionSleepThreshold,l=0;l<u.length;l++){var m=u[l],g=a.getSpeed(m),p=a.getAngularSpeed(m),v=g*g+p*p;if(m.force.x!==0||m.force.y!==0){n.set(m,!1);continue}var b=Math.min(m.motion,v),A=Math.max(m.motion,v);m.motion=n._minBias*b+(1-n._minBias)*A,m.sleepThreshold>0&&m.motion<h?(m.sleepCounter+=1,m.sleepCounter>=m.sleepThreshold/d&&n.set(m,!0)):m.sleepCounter>0&&(m.sleepCounter-=1)}},n.afterCollisions=function(u){for(var c=n._motionSleepThreshold,d=0;d<u.length;d++){var h=u[d];if(h.isActive){var l=h.collision,m=l.bodyA.parent,g=l.bodyB.parent;if(!(m.isSleeping&&g.isSleeping||m.isStatic||g.isStatic)&&(m.isSleeping||g.isSleeping)){var p=m.isSleeping&&!m.isStatic?m:g,v=p===m?g:m;!p.isStatic&&v.motion>c&&n.set(p,!1)}}}},n.set=function(u,c){var d=u.isSleeping;c?(u.isSleeping=!0,u.sleepCounter=u.sleepThreshold,u.positionImpulse.x=0,u.positionImpulse.y=0,u.positionPrev.x=u.position.x,u.positionPrev.y=u.position.y,u.anglePrev=u.angle,u.speed=0,u.angularSpeed=0,u.motion=0,d||o.trigger(u,"sleepStart")):(u.isSleeping=!1,u.sleepCounter=0,d&&o.trigger(u,"sleepEnd"))}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(3),o=r(9);(function(){var f=[],u={overlap:0,axis:null},c={overlap:0,axis:null};n.create=function(d,h){return{pair:null,collided:!1,bodyA:d,bodyB:h,parentA:d.parent,parentB:h.parent,depth:0,normal:{x:0,y:0},tangent:{x:0,y:0},penetration:{x:0,y:0},supports:[null,null],supportCount:0}},n.collides=function(d,h,l){if(n._overlapAxes(u,d.vertices,h.vertices,d.axes),u.overlap<=0||(n._overlapAxes(c,h.vertices,d.vertices,h.axes),c.overlap<=0))return null;var m=l&&l.table[o.id(d,h)],g;m?g=m.collision:(g=n.create(d,h),g.collided=!0,g.bodyA=d.id<h.id?d:h,g.bodyB=d.id<h.id?h:d,g.parentA=g.bodyA.parent,g.parentB=g.bodyB.parent),d=g.bodyA,h=g.bodyB;var p;u.overlap<c.overlap?p=u:p=c;var v=g.normal,b=g.tangent,A=g.penetration,T=g.supports,x=p.overlap,y=p.axis,S=y.x,E=y.y,_=h.position.x-d.position.x,M=h.position.y-d.position.y;S*_+E*M>=0&&(S=-S,E=-E),v.x=S,v.y=E,b.x=-E,b.y=S,A.x=S*x,A.y=E*x,g.depth=x;var R=n._findSupports(d,h,v,1),C=0;if(a.contains(d.vertices,R[0])&&(T[C++]=R[0]),a.contains(d.vertices,R[1])&&(T[C++]=R[1]),C<2){var I=n._findSupports(h,d,v,-1);a.contains(h.vertices,I[0])&&(T[C++]=I[0]),C<2&&a.contains(h.vertices,I[1])&&(T[C++]=I[1])}return C===0&&(T[C++]=R[0]),g.supportCount=C,g},n._overlapAxes=function(d,h,l,m){var g=h.length,p=l.length,v=h[0].x,b=h[0].y,A=l[0].x,T=l[0].y,x=m.length,y=Number.MAX_VALUE,S=0,E,_,M,R,C,I;for(C=0;C<x;C++){var B=m[C],L=B.x,O=B.y,U=v*L+b*O,F=A*L+T*O,N=U,V=F;for(I=1;I<g;I+=1)R=h[I].x*L+h[I].y*O,R>N?N=R:R<U&&(U=R);for(I=1;I<p;I+=1)R=l[I].x*L+l[I].y*O,R>V?V=R:R<F&&(F=R);if(_=N-F,M=V-U,E=_<M?_:M,E<y&&(y=E,S=C,E<=0))break}d.axis=m[S],d.overlap=y},n._findSupports=function(d,h,l,m){var g=h.vertices,p=g.length,v=d.position.x,b=d.position.y,A=l.x*m,T=l.y*m,x=g[0],y=x,S=A*(v-y.x)+T*(b-y.y),E,_,M;for(M=1;M<p;M+=1)y=g[M],_=A*(v-y.x)+T*(b-y.y),_<S&&(S=_,x=y);return E=g[(p+x.index-1)%p],S=A*(v-E.x)+T*(b-E.y),y=g[(x.index+1)%p],A*(v-y.x)+T*(b-y.y)<S?(f[0]=x,f[1]=y,f):(f[0]=x,f[1]=E,f)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(16);(function(){n.create=function(o,f){var u=o.bodyA,c=o.bodyB,d={id:n.id(u,c),bodyA:u,bodyB:c,collision:o,contacts:[a.create(),a.create()],contactCount:0,separation:0,isActive:!0,isSensor:u.isSensor||c.isSensor,timeCreated:f,timeUpdated:f,inverseMass:0,friction:0,frictionStatic:0,restitution:0,slop:0};return n.update(d,o,f),d},n.update=function(o,f,u){var c=f.supports,d=f.supportCount,h=o.contacts,l=f.parentA,m=f.parentB;o.isActive=!0,o.timeUpdated=u,o.collision=f,o.separation=f.depth,o.inverseMass=l.inverseMass+m.inverseMass,o.friction=l.friction<m.friction?l.friction:m.friction,o.frictionStatic=l.frictionStatic>m.frictionStatic?l.frictionStatic:m.frictionStatic,o.restitution=l.restitution>m.restitution?l.restitution:m.restitution,o.slop=l.slop>m.slop?l.slop:m.slop,o.contactCount=d,f.pair=o;var g=c[0],p=h[0],v=c[1],b=h[1];(b.vertex===g||p.vertex===v)&&(h[1]=p,h[0]=p=b,b=h[1]),p.vertex=g,b.vertex=v},n.setActive=function(o,f,u){f?(o.isActive=!0,o.timeUpdated=u):(o.isActive=!1,o.contactCount=0)},n.id=function(o,f){return o.id<f.id?o.id.toString(36)+":"+f.id.toString(36):f.id.toString(36)+":"+o.id.toString(36)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(3),o=r(2),f=r(7),u=r(1),c=r(11),d=r(0);(function(){n._warming=.4,n._torqueDampen=1,n._minLength=1e-6,n.create=function(h){var l=h;l.bodyA&&!l.pointA&&(l.pointA={x:0,y:0}),l.bodyB&&!l.pointB&&(l.pointB={x:0,y:0});var m=l.bodyA?o.add(l.bodyA.position,l.pointA):l.pointA,g=l.bodyB?o.add(l.bodyB.position,l.pointB):l.pointB,p=o.magnitude(o.sub(m,g));l.length=typeof l.length<"u"?l.length:p,l.id=l.id||d.nextId(),l.label=l.label||"Constraint",l.type="constraint",l.stiffness=l.stiffness||(l.length>0?1:.7),l.damping=l.damping||0,l.angularStiffness=l.angularStiffness||0,l.angleA=l.bodyA?l.bodyA.angle:l.angleA,l.angleB=l.bodyB?l.bodyB.angle:l.angleB,l.plugin={};var v={visible:!0,lineWidth:2,strokeStyle:"#ffffff",type:"line",anchors:!0};return l.length===0&&l.stiffness>.1?(v.type="pin",v.anchors=!1):l.stiffness<.9&&(v.type="spring"),l.render=d.extend(v,l.render),l},n.preSolveAll=function(h){for(var l=0;l<h.length;l+=1){var m=h[l],g=m.constraintImpulse;m.isStatic||g.x===0&&g.y===0&&g.angle===0||(m.position.x+=g.x,m.position.y+=g.y,m.angle+=g.angle)}},n.solveAll=function(h,l){for(var m=d.clamp(l/d._baseDelta,0,1),g=0;g<h.length;g+=1){var p=h[g],v=!p.bodyA||p.bodyA&&p.bodyA.isStatic,b=!p.bodyB||p.bodyB&&p.bodyB.isStatic;(v||b)&&n.solve(h[g],m)}for(g=0;g<h.length;g+=1)p=h[g],v=!p.bodyA||p.bodyA&&p.bodyA.isStatic,b=!p.bodyB||p.bodyB&&p.bodyB.isStatic,!v&&!b&&n.solve(h[g],m)},n.solve=function(h,l){var m=h.bodyA,g=h.bodyB,p=h.pointA,v=h.pointB;if(!(!m&&!g)){m&&!m.isStatic&&(o.rotate(p,m.angle-h.angleA,p),h.angleA=m.angle),g&&!g.isStatic&&(o.rotate(v,g.angle-h.angleB,v),h.angleB=g.angle);var b=p,A=v;if(m&&(b=o.add(m.position,p)),g&&(A=o.add(g.position,v)),!(!b||!A)){var T=o.sub(b,A),x=o.magnitude(T);x<n._minLength&&(x=n._minLength);var y=(x-h.length)/x,S=h.stiffness>=1||h.length===0,E=S?h.stiffness*l:h.stiffness*l*l,_=h.damping*l,M=o.mult(T,y*E),R=(m?m.inverseMass:0)+(g?g.inverseMass:0),C=(m?m.inverseInertia:0)+(g?g.inverseInertia:0),I=R+C,B,L,O,U,F;if(_>0){var N=o.create();O=o.div(T,x),F=o.sub(g&&o.sub(g.position,g.positionPrev)||N,m&&o.sub(m.position,m.positionPrev)||N),U=o.dot(O,F)}m&&!m.isStatic&&(L=m.inverseMass/R,m.constraintImpulse.x-=M.x*L,m.constraintImpulse.y-=M.y*L,m.position.x-=M.x*L,m.position.y-=M.y*L,_>0&&(m.positionPrev.x-=_*O.x*U*L,m.positionPrev.y-=_*O.y*U*L),B=o.cross(p,M)/I*n._torqueDampen*m.inverseInertia*(1-h.angularStiffness),m.constraintImpulse.angle-=B,m.angle-=B),g&&!g.isStatic&&(L=g.inverseMass/R,g.constraintImpulse.x+=M.x*L,g.constraintImpulse.y+=M.y*L,g.position.x+=M.x*L,g.position.y+=M.y*L,_>0&&(g.positionPrev.x+=_*O.x*U*L,g.positionPrev.y+=_*O.y*U*L),B=o.cross(v,M)/I*n._torqueDampen*g.inverseInertia*(1-h.angularStiffness),g.constraintImpulse.angle+=B,g.angle+=B)}}},n.postSolveAll=function(h){for(var l=0;l<h.length;l++){var m=h[l],g=m.constraintImpulse;if(!(m.isStatic||g.x===0&&g.y===0&&g.angle===0)){f.set(m,!1);for(var p=0;p<m.parts.length;p++){var v=m.parts[p];a.translate(v.vertices,g),p>0&&(v.position.x+=g.x,v.position.y+=g.y),g.angle!==0&&(a.rotate(v.vertices,g.angle,m.position),c.rotate(v.axes,g.angle),p>0&&o.rotateAbout(v.position,g.angle,m.position,v.position)),u.update(v.bounds,v.vertices,m.velocity)}g.angle*=n._warming,g.x*=n._warming,g.y*=n._warming}}},n.pointAWorld=function(h){return{x:(h.bodyA?h.bodyA.position.x:0)+(h.pointA?h.pointA.x:0),y:(h.bodyA?h.bodyA.position.y:0)+(h.pointA?h.pointA.y:0)}},n.pointBWorld=function(h){return{x:(h.bodyB?h.bodyB.position.x:0)+(h.pointB?h.pointB.x:0),y:(h.bodyB?h.bodyB.position.y:0)+(h.pointB?h.pointB.y:0)}},n.currentLength=function(h){var l=(h.bodyA?h.bodyA.position.x:0)+(h.pointA?h.pointA.x:0),m=(h.bodyA?h.bodyA.position.y:0)+(h.pointA?h.pointA.y:0),g=(h.bodyB?h.bodyB.position.x:0)+(h.pointB?h.pointB.x:0),p=(h.bodyB?h.bodyB.position.y:0)+(h.pointB?h.pointB.y:0),v=l-g,b=m-p;return Math.sqrt(v*v+b*b)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(2),o=r(0);(function(){n.fromVertices=function(f){for(var u={},c=0;c<f.length;c++){var d=(c+1)%f.length,h=a.normalise({x:f[d].y-f[c].y,y:f[c].x-f[d].x}),l=h.y===0?1/0:h.x/h.y;l=l.toFixed(3).toString(),u[l]=h}return o.values(u)},n.rotate=function(f,u){if(u!==0)for(var c=Math.cos(u),d=Math.sin(u),h=0;h<f.length;h++){var l=f[h],m;m=l.x*c-l.y*d,l.y=l.x*d+l.y*c,l.x=m}}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(3),o=r(0),f=r(4),u=r(1),c=r(2);(function(){n.rectangle=function(d,h,l,m,g){g=g||{};var p={label:"Rectangle Body",position:{x:d,y:h},vertices:a.fromPath("L 0 0 L "+l+" 0 L "+l+" "+m+" L 0 "+m)};if(g.chamfer){var v=g.chamfer;p.vertices=a.chamfer(p.vertices,v.radius,v.quality,v.qualityMin,v.qualityMax),delete g.chamfer}return f.create(o.extend({},p,g))},n.trapezoid=function(d,h,l,m,g,p){p=p||{},g>=1&&o.warn("Bodies.trapezoid: slope parameter must be < 1."),g*=.5;var v=(1-g*2)*l,b=l*g,A=b+v,T=A+b,x;g<.5?x="L 0 0 L "+b+" "+-m+" L "+A+" "+-m+" L "+T+" 0":x="L 0 0 L "+A+" "+-m+" L "+T+" 0";var y={label:"Trapezoid Body",position:{x:d,y:h},vertices:a.fromPath(x)};if(p.chamfer){var S=p.chamfer;y.vertices=a.chamfer(y.vertices,S.radius,S.quality,S.qualityMin,S.qualityMax),delete p.chamfer}return f.create(o.extend({},y,p))},n.circle=function(d,h,l,m,g){m=m||{};var p={label:"Circle Body",circleRadius:l};g=g||25;var v=Math.ceil(Math.max(10,Math.min(g,l)));return v%2===1&&(v+=1),n.polygon(d,h,v,l,o.extend({},p,m))},n.polygon=function(d,h,l,m,g){if(g=g||{},l<3)return n.circle(d,h,m,g);for(var p=2*Math.PI/l,v="",b=p*.5,A=0;A<l;A+=1){var T=b+A*p,x=Math.cos(T)*m,y=Math.sin(T)*m;v+="L "+x.toFixed(3)+" "+y.toFixed(3)+" "}var S={label:"Polygon Body",position:{x:d,y:h},vertices:a.fromPath(v)};if(g.chamfer){var E=g.chamfer;S.vertices=a.chamfer(S.vertices,E.radius,E.quality,E.qualityMin,E.qualityMax),delete g.chamfer}return f.create(o.extend({},S,g))},n.fromVertices=function(d,h,l,m,g,p,v,b){var A=o.getDecomp(),T,x,y,S,E,_,M,R,C,I,B;for(T=!!(A&&A.quickDecomp),m=m||{},y=[],g=typeof g<"u"?g:!1,p=typeof p<"u"?p:.01,v=typeof v<"u"?v:10,b=typeof b<"u"?b:.01,o.isArray(l[0])||(l=[l]),I=0;I<l.length;I+=1)if(_=l[I],S=a.isConvex(_),E=!S,E&&!T&&o.warnOnce("Bodies.fromVertices: Install the 'poly-decomp' library and use Common.setDecomp or provide 'decomp' as a global to decompose concave vertices."),S||!T)S?_=a.clockwiseSort(_):_=a.hull(_),y.push({position:{x:d,y:h},vertices:_});else{var L=_.map(function(Y){return[Y.x,Y.y]});A.makeCCW(L),p!==!1&&A.removeCollinearPoints(L,p),b!==!1&&A.removeDuplicatePoints&&A.removeDuplicatePoints(L,b);var O=A.quickDecomp(L);for(M=0;M<O.length;M++){var U=O[M],F=U.map(function(Y){return{x:Y[0],y:Y[1]}});v>0&&a.area(F)<v||y.push({position:a.centre(F),vertices:F})}}for(M=0;M<y.length;M++)y[M]=f.create(o.extend(y[M],m));if(g){var N=5;for(M=0;M<y.length;M++){var V=y[M];for(R=M+1;R<y.length;R++){var k=y[R];if(u.overlaps(V.bounds,k.bounds)){var ee=V.vertices,fe=k.vertices;for(C=0;C<V.vertices.length;C++)for(B=0;B<k.vertices.length;B++){var le=c.magnitudeSquared(c.sub(ee[(C+1)%ee.length],fe[B])),we=c.magnitudeSquared(c.sub(ee[C],fe[(B+1)%fe.length]));le<N&&we<N&&(ee[C].isInternal=!0,fe[B].isInternal=!0)}}}}}return y.length>1?(x=f.create(o.extend({parts:y.slice(0)},m)),f.setPosition(x,{x:d,y:h}),x):y[0]}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(0),o=r(8);(function(){n.create=function(f){var u={bodies:[],collisions:[],pairs:null};return a.extend(u,f)},n.setBodies=function(f,u){f.bodies=u.slice(0)},n.clear=function(f){f.bodies=[],f.collisions=[]},n.collisions=function(f){var u=f.pairs,c=f.bodies,d=c.length,h=n.canCollide,l=o.collides,m=f.collisions,g=0,p,v;for(c.sort(n._compareBoundsX),p=0;p<d;p++){var b=c[p],A=b.bounds,T=b.bounds.max.x,x=b.bounds.max.y,y=b.bounds.min.y,S=b.isStatic||b.isSleeping,E=b.parts.length,_=E===1;for(v=p+1;v<d;v++){var M=c[v],R=M.bounds;if(R.min.x>T)break;if(!(x<R.min.y||y>R.max.y)&&!(S&&(M.isStatic||M.isSleeping))&&h(b.collisionFilter,M.collisionFilter)){var C=M.parts.length;if(_&&C===1){var I=l(b,M,u);I&&(m[g++]=I)}else for(var B=E>1?1:0,L=C>1?1:0,O=B;O<E;O++)for(var U=b.parts[O],A=U.bounds,F=L;F<C;F++){var N=M.parts[F],R=N.bounds;if(!(A.min.x>R.max.x||A.max.x<R.min.x||A.max.y<R.min.y||A.min.y>R.max.y)){var I=l(U,N,u);I&&(m[g++]=I)}}}}}return m.length!==g&&(m.length=g),m},n.canCollide=function(f,u){return f.group===u.group&&f.group!==0?f.group>0:(f.mask&u.category)!==0&&(u.mask&f.category)!==0},n._compareBoundsX=function(f,u){return f.bounds.min.x-u.bounds.min.x}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(0);(function(){n.create=function(o){var f={};return o||a.log("Mouse.create: element was undefined, defaulting to document.body","warn"),f.element=o||document.body,f.absolute={x:0,y:0},f.position={x:0,y:0},f.mousedownPosition={x:0,y:0},f.mouseupPosition={x:0,y:0},f.offset={x:0,y:0},f.scale={x:1,y:1},f.wheelDelta=0,f.button=-1,f.pixelRatio=parseInt(f.element.getAttribute("data-pixel-ratio"),10)||1,f.sourceEvents={mousemove:null,mousedown:null,mouseup:null,mousewheel:null},f.mousemove=function(u){var c=n._getRelativeMousePosition(u,f.element,f.pixelRatio),d=u.changedTouches;d&&(f.button=0,u.preventDefault()),f.absolute.x=c.x,f.absolute.y=c.y,f.position.x=f.absolute.x*f.scale.x+f.offset.x,f.position.y=f.absolute.y*f.scale.y+f.offset.y,f.sourceEvents.mousemove=u},f.mousedown=function(u){var c=n._getRelativeMousePosition(u,f.element,f.pixelRatio),d=u.changedTouches;d?(f.button=0,u.preventDefault()):f.button=u.button,f.absolute.x=c.x,f.absolute.y=c.y,f.position.x=f.absolute.x*f.scale.x+f.offset.x,f.position.y=f.absolute.y*f.scale.y+f.offset.y,f.mousedownPosition.x=f.position.x,f.mousedownPosition.y=f.position.y,f.sourceEvents.mousedown=u},f.mouseup=function(u){var c=n._getRelativeMousePosition(u,f.element,f.pixelRatio),d=u.changedTouches;d&&u.preventDefault(),f.button=-1,f.absolute.x=c.x,f.absolute.y=c.y,f.position.x=f.absolute.x*f.scale.x+f.offset.x,f.position.y=f.absolute.y*f.scale.y+f.offset.y,f.mouseupPosition.x=f.position.x,f.mouseupPosition.y=f.position.y,f.sourceEvents.mouseup=u},f.mousewheel=function(u){f.wheelDelta=Math.max(-1,Math.min(1,u.wheelDelta||-u.detail)),u.preventDefault(),f.sourceEvents.mousewheel=u},n.setElement(f,f.element),f},n.setElement=function(o,f){o.element=f,f.addEventListener("mousemove",o.mousemove,{passive:!0}),f.addEventListener("mousedown",o.mousedown,{passive:!0}),f.addEventListener("mouseup",o.mouseup,{passive:!0}),f.addEventListener("wheel",o.mousewheel,{passive:!1}),f.addEventListener("touchmove",o.mousemove,{passive:!1}),f.addEventListener("touchstart",o.mousedown,{passive:!1}),f.addEventListener("touchend",o.mouseup,{passive:!1})},n.clearSourceEvents=function(o){o.sourceEvents.mousemove=null,o.sourceEvents.mousedown=null,o.sourceEvents.mouseup=null,o.sourceEvents.mousewheel=null,o.wheelDelta=0},n.setOffset=function(o,f){o.offset.x=f.x,o.offset.y=f.y,o.position.x=o.absolute.x*o.scale.x+o.offset.x,o.position.y=o.absolute.y*o.scale.y+o.offset.y},n.setScale=function(o,f){o.scale.x=f.x,o.scale.y=f.y,o.position.x=o.absolute.x*o.scale.x+o.offset.x,o.position.y=o.absolute.y*o.scale.y+o.offset.y},n._getRelativeMousePosition=function(o,f,u){var c=f.getBoundingClientRect(),d=document.documentElement||document.body.parentNode||document.body,h=window.pageXOffset!==void 0?window.pageXOffset:d.scrollLeft,l=window.pageYOffset!==void 0?window.pageYOffset:d.scrollTop,m=o.changedTouches,g,p;return m?(g=m[0].pageX-c.left-h,p=m[0].pageY-c.top-l):(g=o.pageX-c.left-h,p=o.pageY-c.top-l),{x:g/(f.clientWidth/(f.width||f.clientWidth)*u),y:p/(f.clientHeight/(f.height||f.clientHeight)*u)}}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(0);(function(){n._registry={},n.register=function(o){if(n.isPlugin(o)||a.warn("Plugin.register:",n.toString(o),"does not implement all required fields."),o.name in n._registry){var f=n._registry[o.name],u=n.versionParse(o.version).number,c=n.versionParse(f.version).number;u>c?(a.warn("Plugin.register:",n.toString(f),"was upgraded to",n.toString(o)),n._registry[o.name]=o):u<c?a.warn("Plugin.register:",n.toString(f),"can not be downgraded to",n.toString(o)):o!==f&&a.warn("Plugin.register:",n.toString(o),"is already registered to different plugin object")}else n._registry[o.name]=o;return o},n.resolve=function(o){return n._registry[n.dependencyParse(o).name]},n.toString=function(o){return typeof o=="string"?o:(o.name||"anonymous")+"@"+(o.version||o.range||"0.0.0")},n.isPlugin=function(o){return o&&o.name&&o.version&&o.install},n.isUsed=function(o,f){return o.used.indexOf(f)>-1},n.isFor=function(o,f){var u=o.for&&n.dependencyParse(o.for);return!o.for||f.name===u.name&&n.versionSatisfies(f.version,u.range)},n.use=function(o,f){if(o.uses=(o.uses||[]).concat(f||[]),o.uses.length===0){a.warn("Plugin.use:",n.toString(o),"does not specify any dependencies to install.");return}for(var u=n.dependencies(o),c=a.topologicalSort(u),d=[],h=0;h<c.length;h+=1)if(c[h]!==o.name){var l=n.resolve(c[h]);if(!l){d.push("❌ "+c[h]);continue}n.isUsed(o,l.name)||(n.isFor(l,o)||(a.warn("Plugin.use:",n.toString(l),"is for",l.for,"but installed on",n.toString(o)+"."),l._warned=!0),l.install?l.install(o):(a.warn("Plugin.use:",n.toString(l),"does not specify an install function."),l._warned=!0),l._warned?(d.push("🔶 "+n.toString(l)),delete l._warned):d.push("✅ "+n.toString(l)),o.used.push(l.name))}d.length>0&&a.info(d.join("  "))},n.dependencies=function(o,f){var u=n.dependencyParse(o),c=u.name;if(f=f||{},!(c in f)){o=n.resolve(o)||o,f[c]=a.map(o.uses||[],function(h){n.isPlugin(h)&&n.register(h);var l=n.dependencyParse(h),m=n.resolve(h);return m&&!n.versionSatisfies(m.version,l.range)?(a.warn("Plugin.dependencies:",n.toString(m),"does not satisfy",n.toString(l),"used by",n.toString(u)+"."),m._warned=!0,o._warned=!0):m||(a.warn("Plugin.dependencies:",n.toString(h),"used by",n.toString(u),"could not be resolved."),o._warned=!0),l.name});for(var d=0;d<f[c].length;d+=1)n.dependencies(f[c][d],f);return f}},n.dependencyParse=function(o){if(a.isString(o)){var f=/^[\w-]+(@(\*|[\^~]?\d+\.\d+\.\d+(-[0-9A-Za-z-+]+)?))?$/;return f.test(o)||a.warn("Plugin.dependencyParse:",o,"is not a valid dependency string."),{name:o.split("@")[0],range:o.split("@")[1]||"*"}}return{name:o.name,range:o.range||o.version}},n.versionParse=function(o){var f=/^(\*)|(\^|~|>=|>)?\s*((\d+)\.(\d+)\.(\d+))(-[0-9A-Za-z-+]+)?$/;f.test(o)||a.warn("Plugin.versionParse:",o,"is not a valid version or range.");var u=f.exec(o),c=Number(u[4]),d=Number(u[5]),h=Number(u[6]);return{isRange:!!(u[1]||u[2]),version:u[3],range:o,operator:u[1]||u[2]||"",major:c,minor:d,patch:h,parts:[c,d,h],prerelease:u[7],number:c*1e8+d*1e4+h}},n.versionSatisfies=function(o,f){f=f||"*";var u=n.versionParse(f),c=n.versionParse(o);if(u.isRange){if(u.operator==="*"||o==="*")return!0;if(u.operator===">")return c.number>u.number;if(u.operator===">=")return c.number>=u.number;if(u.operator==="~")return c.major===u.major&&c.minor===u.minor&&c.patch>=u.patch;if(u.operator==="^")return u.major>0?c.major===u.major&&c.number>=u.number:u.minor>0?c.minor===u.minor&&c.patch>=u.patch:c.patch===u.patch}return o===f||o==="*"}})()}),(function(t,i){var r={};t.exports=r,(function(){r.create=function(n){return{vertex:n,normalImpulse:0,tangentImpulse:0}}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(7),o=r(18),f=r(13),u=r(19),c=r(5),d=r(6),h=r(10),l=r(0),m=r(4);(function(){n._deltaMax=1e3/60,n.create=function(g){g=g||{};var p={positionIterations:6,velocityIterations:4,constraintIterations:2,enableSleeping:!1,events:[],plugin:{},gravity:{x:0,y:1,scale:.001},timing:{timestamp:0,timeScale:1,lastDelta:0,lastElapsed:0,lastUpdatesPerFrame:0}},v=l.extend(p,g);return v.world=g.world||d.create({label:"World"}),v.pairs=g.pairs||u.create(),v.detector=g.detector||f.create(),v.detector.pairs=v.pairs,v.grid={buckets:[]},v.world.gravity=v.gravity,v.broadphase=v.grid,v.metrics={},v},n.update=function(g,p){var v=l.now(),b=g.world,A=g.detector,T=g.pairs,x=g.timing,y=x.timestamp,S;p>n._deltaMax&&l.warnOnce("Matter.Engine.update: delta argument is recommended to be less than or equal to",n._deltaMax.toFixed(3),"ms."),p=typeof p<"u"?p:l._baseDelta,p*=x.timeScale,x.timestamp+=p,x.lastDelta=p;var E={timestamp:x.timestamp,delta:p};c.trigger(g,"beforeUpdate",E);var _=d.allBodies(b),M=d.allConstraints(b);for(b.isModified&&(f.setBodies(A,_),d.setModified(b,!1,!1,!0)),g.enableSleeping&&a.update(_,p),n._bodiesApplyGravity(_,g.gravity),p>0&&n._bodiesUpdate(_,p),c.trigger(g,"beforeSolve",E),h.preSolveAll(_),S=0;S<g.constraintIterations;S++)h.solveAll(M,p);h.postSolveAll(_);var R=f.collisions(A);u.update(T,R,y),g.enableSleeping&&a.afterCollisions(T.list),T.collisionStart.length>0&&c.trigger(g,"collisionStart",{pairs:T.collisionStart,timestamp:x.timestamp,delta:p});var C=l.clamp(20/g.positionIterations,0,1);for(o.preSolvePosition(T.list),S=0;S<g.positionIterations;S++)o.solvePosition(T.list,p,C);for(o.postSolvePosition(_),h.preSolveAll(_),S=0;S<g.constraintIterations;S++)h.solveAll(M,p);for(h.postSolveAll(_),o.preSolveVelocity(T.list),S=0;S<g.velocityIterations;S++)o.solveVelocity(T.list,p);return n._bodiesUpdateVelocities(_),T.collisionActive.length>0&&c.trigger(g,"collisionActive",{pairs:T.collisionActive,timestamp:x.timestamp,delta:p}),T.collisionEnd.length>0&&c.trigger(g,"collisionEnd",{pairs:T.collisionEnd,timestamp:x.timestamp,delta:p}),n._bodiesClearForces(_),c.trigger(g,"afterUpdate",E),g.timing.lastElapsed=l.now()-v,g},n.merge=function(g,p){if(l.extend(g,p),p.world){g.world=p.world,n.clear(g);for(var v=d.allBodies(g.world),b=0;b<v.length;b++){var A=v[b];a.set(A,!1),A.id=l.nextId()}}},n.clear=function(g){u.clear(g.pairs),f.clear(g.detector)},n._bodiesClearForces=function(g){for(var p=g.length,v=0;v<p;v++){var b=g[v];b.force.x=0,b.force.y=0,b.torque=0}},n._bodiesApplyGravity=function(g,p){var v=typeof p.scale<"u"?p.scale:.001,b=g.length;if(!(p.x===0&&p.y===0||v===0))for(var A=0;A<b;A++){var T=g[A];T.isStatic||T.isSleeping||(T.force.y+=T.mass*p.y*v,T.force.x+=T.mass*p.x*v)}},n._bodiesUpdate=function(g,p){for(var v=g.length,b=0;b<v;b++){var A=g[b];A.isStatic||A.isSleeping||m.update(A,p)}},n._bodiesUpdateVelocities=function(g){for(var p=g.length,v=0;v<p;v++)m.updateVelocities(g[v])}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(3),o=r(0),f=r(1);(function(){n._restingThresh=2,n._restingThreshTangent=Math.sqrt(6),n._positionDampen=.9,n._positionWarming=.8,n._frictionNormalMultiplier=5,n._frictionMaxStatic=Number.MAX_VALUE,n.preSolvePosition=function(u){var c,d,h,l=u.length;for(c=0;c<l;c++)d=u[c],d.isActive&&(h=d.contactCount,d.collision.parentA.totalContacts+=h,d.collision.parentB.totalContacts+=h)},n.solvePosition=function(u,c,d){var h,l,m,g,p,v,b,A,T=n._positionDampen*(d||1),x=o.clamp(c/o._baseDelta,0,1),y=u.length;for(h=0;h<y;h++)l=u[h],!(!l.isActive||l.isSensor)&&(m=l.collision,g=m.parentA,p=m.parentB,v=m.normal,l.separation=m.depth+v.x*(p.positionImpulse.x-g.positionImpulse.x)+v.y*(p.positionImpulse.y-g.positionImpulse.y));for(h=0;h<y;h++)l=u[h],!(!l.isActive||l.isSensor)&&(m=l.collision,g=m.parentA,p=m.parentB,v=m.normal,A=l.separation-l.slop*x,(g.isStatic||p.isStatic)&&(A*=2),g.isStatic||g.isSleeping||(b=T/g.totalContacts,g.positionImpulse.x+=v.x*A*b,g.positionImpulse.y+=v.y*A*b),p.isStatic||p.isSleeping||(b=T/p.totalContacts,p.positionImpulse.x-=v.x*A*b,p.positionImpulse.y-=v.y*A*b))},n.postSolvePosition=function(u){for(var c=n._positionWarming,d=u.length,h=a.translate,l=f.update,m=0;m<d;m++){var g=u[m],p=g.positionImpulse,v=p.x,b=p.y,A=g.velocity;if(g.totalContacts=0,v!==0||b!==0){for(var T=0;T<g.parts.length;T++){var x=g.parts[T];h(x.vertices,p),l(x.bounds,x.vertices,A),x.position.x+=v,x.position.y+=b}g.positionPrev.x+=v,g.positionPrev.y+=b,v*A.x+b*A.y<0?(p.x=0,p.y=0):(p.x*=c,p.y*=c)}}},n.preSolveVelocity=function(u){var c=u.length,d,h;for(d=0;d<c;d++){var l=u[d];if(!(!l.isActive||l.isSensor)){var m=l.contacts,g=l.contactCount,p=l.collision,v=p.parentA,b=p.parentB,A=p.normal,T=p.tangent;for(h=0;h<g;h++){var x=m[h],y=x.vertex,S=x.normalImpulse,E=x.tangentImpulse;if(S!==0||E!==0){var _=A.x*S+T.x*E,M=A.y*S+T.y*E;v.isStatic||v.isSleeping||(v.positionPrev.x+=_*v.inverseMass,v.positionPrev.y+=M*v.inverseMass,v.anglePrev+=v.inverseInertia*((y.x-v.position.x)*M-(y.y-v.position.y)*_)),b.isStatic||b.isSleeping||(b.positionPrev.x-=_*b.inverseMass,b.positionPrev.y-=M*b.inverseMass,b.anglePrev-=b.inverseInertia*((y.x-b.position.x)*M-(y.y-b.position.y)*_))}}}}},n.solveVelocity=function(u,c){var d=c/o._baseDelta,h=d*d,l=h*d,m=-n._restingThresh*d,g=n._restingThreshTangent,p=n._frictionNormalMultiplier*d,v=n._frictionMaxStatic,b=u.length,A,T,x,y;for(x=0;x<b;x++){var S=u[x];if(!(!S.isActive||S.isSensor)){var E=S.collision,_=E.parentA,M=E.parentB,R=E.normal.x,C=E.normal.y,I=E.tangent.x,B=E.tangent.y,L=S.inverseMass,O=S.friction*S.frictionStatic*p,U=S.contacts,F=S.contactCount,N=1/F,V=_.position.x-_.positionPrev.x,k=_.position.y-_.positionPrev.y,ee=_.angle-_.anglePrev,fe=M.position.x-M.positionPrev.x,le=M.position.y-M.positionPrev.y,we=M.angle-M.anglePrev;for(y=0;y<F;y++){var Y=U[y],Q=Y.vertex,ve=Q.x-_.position.x,be=Q.y-_.position.y,ye=Q.x-M.position.x,Ie=Q.y-M.position.y,We=V-be*ee,z=k+ve*ee,je=fe-Ie*we,Be=le+ye*we,Le=We-je,Re=z-Be,$e=R*Le+C*Re,q=I*Le+B*Re,re=S.separation+$e,ie=Math.min(re,1);ie=re<0?0:ie;var xe=ie*O;q<-xe||q>xe?(T=q>0?q:-q,A=S.friction*(q>0?1:-1)*l,A<-T?A=-T:A>T&&(A=T)):(A=q,T=v);var D=ve*C-be*R,w=ye*C-Ie*R,G=N/(L+_.inverseInertia*D*D+M.inverseInertia*w*w),K=(1+S.restitution)*$e*G;if(A*=G,$e<m)Y.normalImpulse=0;else{var ne=Y.normalImpulse;Y.normalImpulse+=K,Y.normalImpulse>0&&(Y.normalImpulse=0),K=Y.normalImpulse-ne}if(q<-g||q>g)Y.tangentImpulse=0;else{var Z=Y.tangentImpulse;Y.tangentImpulse+=A,Y.tangentImpulse<-T&&(Y.tangentImpulse=-T),Y.tangentImpulse>T&&(Y.tangentImpulse=T),A=Y.tangentImpulse-Z}var Ee=R*K+I*A,ae=C*K+B*A;_.isStatic||_.isSleeping||(_.positionPrev.x+=Ee*_.inverseMass,_.positionPrev.y+=ae*_.inverseMass,_.anglePrev+=(ve*ae-be*Ee)*_.inverseInertia),M.isStatic||M.isSleeping||(M.positionPrev.x-=Ee*M.inverseMass,M.positionPrev.y-=ae*M.inverseMass,M.anglePrev-=(ye*ae-Ie*Ee)*M.inverseInertia)}}}}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(9),o=r(0);(function(){n.create=function(f){return o.extend({table:{},list:[],collisionStart:[],collisionActive:[],collisionEnd:[]},f)},n.update=function(f,u,c){var d=a.update,h=a.create,l=a.setActive,m=f.table,g=f.list,p=g.length,v=p,b=f.collisionStart,A=f.collisionEnd,T=f.collisionActive,x=u.length,y=0,S=0,E=0,_,M,R;for(R=0;R<x;R++)_=u[R],M=_.pair,M?(M.isActive&&(T[E++]=M),d(M,_,c)):(M=h(_,c),m[M.id]=M,b[y++]=M,g[v++]=M);for(v=0,p=g.length,R=0;R<p;R++)M=g[R],M.timeUpdated>=c?g[v++]=M:(l(M,!1,c),M.collision.bodyA.sleepCounter>0&&M.collision.bodyB.sleepCounter>0?g[v++]=M:(A[S++]=M,delete m[M.id]));g.length!==v&&(g.length=v),b.length!==y&&(b.length=y),A.length!==S&&(A.length=S),T.length!==E&&(T.length=E)},n.clear=function(f){return f.table={},f.list.length=0,f.collisionStart.length=0,f.collisionActive.length=0,f.collisionEnd.length=0,f}})()}),(function(t,i,r){var n=t.exports=r(21);n.Axes=r(11),n.Bodies=r(12),n.Body=r(4),n.Bounds=r(1),n.Collision=r(8),n.Common=r(0),n.Composite=r(6),n.Composites=r(22),n.Constraint=r(10),n.Contact=r(16),n.Detector=r(13),n.Engine=r(17),n.Events=r(5),n.Grid=r(23),n.Mouse=r(14),n.MouseConstraint=r(24),n.Pair=r(9),n.Pairs=r(19),n.Plugin=r(15),n.Query=r(25),n.Render=r(26),n.Resolver=r(18),n.Runner=r(27),n.SAT=r(28),n.Sleeping=r(7),n.Svg=r(29),n.Vector=r(2),n.Vertices=r(3),n.World=r(30),n.Engine.run=n.Runner.run,n.Common.deprecated(n.Engine,"run","Engine.run ➤ use Matter.Runner.run(engine) instead")}),(function(t,i,r){var n={};t.exports=n;var a=r(15),o=r(0);(function(){n.name="matter-js",n.version="0.20.0",n.uses=[],n.used=[],n.use=function(){a.use(n,Array.prototype.slice.call(arguments))},n.before=function(f,u){return f=f.replace(/^Matter./,""),o.chainPathBefore(n,f,u)},n.after=function(f,u){return f=f.replace(/^Matter./,""),o.chainPathAfter(n,f,u)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(6),o=r(10),f=r(0),u=r(4),c=r(12),d=f.deprecated;(function(){n.stack=function(h,l,m,g,p,v,b){for(var A=a.create({label:"Stack"}),T=h,x=l,y,S=0,E=0;E<g;E++){for(var _=0,M=0;M<m;M++){var R=b(T,x,M,E,y,S);if(R){var C=R.bounds.max.y-R.bounds.min.y,I=R.bounds.max.x-R.bounds.min.x;C>_&&(_=C),u.translate(R,{x:I*.5,y:C*.5}),T=R.bounds.max.x+p,a.addBody(A,R),y=R,S+=1}else T+=p}x+=_+v,T=h}return A},n.chain=function(h,l,m,g,p,v){for(var b=h.bodies,A=1;A<b.length;A++){var T=b[A-1],x=b[A],y=T.bounds.max.y-T.bounds.min.y,S=T.bounds.max.x-T.bounds.min.x,E=x.bounds.max.y-x.bounds.min.y,_=x.bounds.max.x-x.bounds.min.x,M={bodyA:T,pointA:{x:S*l,y:y*m},bodyB:x,pointB:{x:_*g,y:E*p}},R=f.extend(M,v);a.addConstraint(h,o.create(R))}return h.label+=" Chain",h},n.mesh=function(h,l,m,g,p){var v=h.bodies,b,A,T,x,y;for(b=0;b<m;b++){for(A=1;A<l;A++)T=v[A-1+b*l],x=v[A+b*l],a.addConstraint(h,o.create(f.extend({bodyA:T,bodyB:x},p)));if(b>0)for(A=0;A<l;A++)T=v[A+(b-1)*l],x=v[A+b*l],a.addConstraint(h,o.create(f.extend({bodyA:T,bodyB:x},p))),g&&A>0&&(y=v[A-1+(b-1)*l],a.addConstraint(h,o.create(f.extend({bodyA:y,bodyB:x},p)))),g&&A<l-1&&(y=v[A+1+(b-1)*l],a.addConstraint(h,o.create(f.extend({bodyA:y,bodyB:x},p))))}return h.label+=" Mesh",h},n.pyramid=function(h,l,m,g,p,v,b){return n.stack(h,l,m,g,p,v,function(A,T,x,y,S,E){var _=Math.min(g,Math.ceil(m/2)),M=S?S.bounds.max.x-S.bounds.min.x:0;if(!(y>_)){y=_-y;var R=y,C=m-1-y;if(!(x<R||x>C)){E===1&&u.translate(S,{x:(x+(m%2===1?1:-1))*M,y:0});var I=S?x*M:0;return b(h+I+x*p,T,x,y,S,E)}}})},n.newtonsCradle=function(h,l,m,g,p){for(var v=a.create({label:"Newtons Cradle"}),b=0;b<m;b++){var A=1.9,T=c.circle(h+b*(g*A),l+p,g,{inertia:1/0,restitution:1,friction:0,frictionAir:1e-4,slop:1}),x=o.create({pointA:{x:h+b*(g*A),y:l},bodyB:T});a.addBody(v,T),a.addConstraint(v,x)}return v},d(n,"newtonsCradle","Composites.newtonsCradle ➤ moved to newtonsCradle example"),n.car=function(h,l,m,g,p){var v=u.nextGroup(!0),b=20,A=-m*.5+b,T=m*.5-b,x=0,y=a.create({label:"Car"}),S=c.rectangle(h,l,m,g,{collisionFilter:{group:v},chamfer:{radius:g*.5},density:2e-4}),E=c.circle(h+A,l+x,p,{collisionFilter:{group:v},friction:.8}),_=c.circle(h+T,l+x,p,{collisionFilter:{group:v},friction:.8}),M=o.create({bodyB:S,pointB:{x:A,y:x},bodyA:E,stiffness:1,length:0}),R=o.create({bodyB:S,pointB:{x:T,y:x},bodyA:_,stiffness:1,length:0});return a.addBody(y,S),a.addBody(y,E),a.addBody(y,_),a.addConstraint(y,M),a.addConstraint(y,R),y},d(n,"car","Composites.car ➤ moved to car example"),n.softBody=function(h,l,m,g,p,v,b,A,T,x){T=f.extend({inertia:1/0},T),x=f.extend({stiffness:.2,render:{type:"line",anchors:!1}},x);var y=n.stack(h,l,m,g,p,v,function(S,E){return c.circle(S,E,A,T)});return n.mesh(y,m,g,b,x),y.label="Soft Body",y},d(n,"softBody","Composites.softBody ➤ moved to softBody and cloth examples")})()}),(function(t,i,r){var n={};t.exports=n;var a=r(9),o=r(0),f=o.deprecated;(function(){n.create=function(u){var c={buckets:{},pairs:{},pairsList:[],bucketWidth:48,bucketHeight:48};return o.extend(c,u)},n.update=function(u,c,d,h){var l,m,g,p=d.world,v=u.buckets,b,A,T=!1;for(l=0;l<c.length;l++){var x=c[l];if(!(x.isSleeping&&!h)&&!(p.bounds&&(x.bounds.max.x<p.bounds.min.x||x.bounds.min.x>p.bounds.max.x||x.bounds.max.y<p.bounds.min.y||x.bounds.min.y>p.bounds.max.y))){var y=n._getRegion(u,x);if(!x.region||y.id!==x.region.id||h){(!x.region||h)&&(x.region=y);var S=n._regionUnion(y,x.region);for(m=S.startCol;m<=S.endCol;m++)for(g=S.startRow;g<=S.endRow;g++){A=n._getBucketId(m,g),b=v[A];var E=m>=y.startCol&&m<=y.endCol&&g>=y.startRow&&g<=y.endRow,_=m>=x.region.startCol&&m<=x.region.endCol&&g>=x.region.startRow&&g<=x.region.endRow;!E&&_&&_&&b&&n._bucketRemoveBody(u,b,x),(x.region===y||E&&!_||h)&&(b||(b=n._createBucket(v,A)),n._bucketAddBody(u,b,x))}x.region=y,T=!0}}}T&&(u.pairsList=n._createActivePairsList(u))},f(n,"update","Grid.update ➤ replaced by Matter.Detector"),n.clear=function(u){u.buckets={},u.pairs={},u.pairsList=[]},f(n,"clear","Grid.clear ➤ replaced by Matter.Detector"),n._regionUnion=function(u,c){var d=Math.min(u.startCol,c.startCol),h=Math.max(u.endCol,c.endCol),l=Math.min(u.startRow,c.startRow),m=Math.max(u.endRow,c.endRow);return n._createRegion(d,h,l,m)},n._getRegion=function(u,c){var d=c.bounds,h=Math.floor(d.min.x/u.bucketWidth),l=Math.floor(d.max.x/u.bucketWidth),m=Math.floor(d.min.y/u.bucketHeight),g=Math.floor(d.max.y/u.bucketHeight);return n._createRegion(h,l,m,g)},n._createRegion=function(u,c,d,h){return{id:u+","+c+","+d+","+h,startCol:u,endCol:c,startRow:d,endRow:h}},n._getBucketId=function(u,c){return"C"+u+"R"+c},n._createBucket=function(u,c){var d=u[c]=[];return d},n._bucketAddBody=function(u,c,d){var h=u.pairs,l=a.id,m=c.length,g;for(g=0;g<m;g++){var p=c[g];if(!(d.id===p.id||d.isStatic&&p.isStatic)){var v=l(d,p),b=h[v];b?b[2]+=1:h[v]=[d,p,1]}}c.push(d)},n._bucketRemoveBody=function(u,c,d){var h=u.pairs,l=a.id,m;c.splice(o.indexOf(c,d),1);var g=c.length;for(m=0;m<g;m++){var p=h[l(d,c[m])];p&&(p[2]-=1)}},n._createActivePairsList=function(u){var c,d=u.pairs,h=o.keys(d),l=h.length,m=[],g;for(g=0;g<l;g++)c=d[h[g]],c[2]>0?m.push(c):delete d[h[g]];return m}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(3),o=r(7),f=r(14),u=r(5),c=r(13),d=r(10),h=r(6),l=r(0),m=r(1);(function(){n.create=function(g,p){var v=(g?g.mouse:null)||(p?p.mouse:null);v||(g&&g.render&&g.render.canvas?v=f.create(g.render.canvas):p&&p.element?v=f.create(p.element):(v=f.create(),l.warn("MouseConstraint.create: options.mouse was undefined, options.element was undefined, may not function as expected")));var b=d.create({label:"Mouse Constraint",pointA:v.position,pointB:{x:0,y:0},length:.01,stiffness:.1,angularStiffness:1,render:{strokeStyle:"#90EE90",lineWidth:3}}),A={type:"mouseConstraint",mouse:v,element:null,body:null,constraint:b,collisionFilter:{category:1,mask:4294967295,group:0}},T=l.extend(A,p);return u.on(g,"beforeUpdate",function(){var x=h.allBodies(g.world);n.update(T,x),n._triggerEvents(T)}),T},n.update=function(g,p){var v=g.mouse,b=g.constraint,A=g.body;if(v.button===0){if(b.bodyB)o.set(b.bodyB,!1),b.pointA=v.position;else for(var T=0;T<p.length;T++)if(A=p[T],m.contains(A.bounds,v.position)&&c.canCollide(A.collisionFilter,g.collisionFilter))for(var x=A.parts.length>1?1:0;x<A.parts.length;x++){var y=A.parts[x];if(a.contains(y.vertices,v.position)){b.pointA=v.position,b.bodyB=g.body=A,b.pointB={x:v.position.x-A.position.x,y:v.position.y-A.position.y},b.angleB=A.angle,o.set(A,!1),u.trigger(g,"startdrag",{mouse:v,body:A});break}}}else b.bodyB=g.body=null,b.pointB=null,A&&u.trigger(g,"enddrag",{mouse:v,body:A})},n._triggerEvents=function(g){var p=g.mouse,v=p.sourceEvents;v.mousemove&&u.trigger(g,"mousemove",{mouse:p}),v.mousedown&&u.trigger(g,"mousedown",{mouse:p}),v.mouseup&&u.trigger(g,"mouseup",{mouse:p}),f.clearSourceEvents(p)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(2),o=r(8),f=r(1),u=r(12),c=r(3);(function(){n.collides=function(d,h){for(var l=[],m=h.length,g=d.bounds,p=o.collides,v=f.overlaps,b=0;b<m;b++){var A=h[b],T=A.parts.length,x=T===1?0:1;if(v(A.bounds,g))for(var y=x;y<T;y++){var S=A.parts[y];if(v(S.bounds,g)){var E=p(S,d);if(E){l.push(E);break}}}}return l},n.ray=function(d,h,l,m){m=m||1e-100;for(var g=a.angle(h,l),p=a.magnitude(a.sub(h,l)),v=(l.x+h.x)*.5,b=(l.y+h.y)*.5,A=u.rectangle(v,b,p,m,{angle:g}),T=n.collides(A,d),x=0;x<T.length;x+=1){var y=T[x];y.body=y.bodyB=y.bodyA}return T},n.region=function(d,h,l){for(var m=[],g=0;g<d.length;g++){var p=d[g],v=f.overlaps(p.bounds,h);(v&&!l||!v&&l)&&m.push(p)}return m},n.point=function(d,h){for(var l=[],m=0;m<d.length;m++){var g=d[m];if(f.contains(g.bounds,h))for(var p=g.parts.length===1?0:1;p<g.parts.length;p++){var v=g.parts[p];if(f.contains(v.bounds,h)&&c.contains(v.vertices,h)){l.push(g);break}}}return l}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(4),o=r(0),f=r(6),u=r(1),c=r(5),d=r(2),h=r(14);(function(){var l,m;typeof window<"u"&&(l=window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame||window.msRequestAnimationFrame||function(x){window.setTimeout(function(){x(o.now())},1e3/60)},m=window.cancelAnimationFrame||window.mozCancelAnimationFrame||window.webkitCancelAnimationFrame||window.msCancelAnimationFrame),n._goodFps=30,n._goodDelta=1e3/60,n.create=function(x){var y={engine:null,element:null,canvas:null,mouse:null,frameRequestId:null,timing:{historySize:60,delta:0,deltaHistory:[],lastTime:0,lastTimestamp:0,lastElapsed:0,timestampElapsed:0,timestampElapsedHistory:[],engineDeltaHistory:[],engineElapsedHistory:[],engineUpdatesHistory:[],elapsedHistory:[]},options:{width:800,height:600,pixelRatio:1,background:"#14151f",wireframeBackground:"#14151f",wireframeStrokeStyle:"#bbb",hasBounds:!!x.bounds,enabled:!0,wireframes:!0,showSleeping:!0,showDebug:!1,showStats:!1,showPerformance:!1,showBounds:!1,showVelocity:!1,showCollisions:!1,showSeparations:!1,showAxes:!1,showPositions:!1,showAngleIndicator:!1,showIds:!1,showVertexNumbers:!1,showConvexHulls:!1,showInternalEdges:!1,showMousePosition:!1}},S=o.extend(y,x);return S.canvas&&(S.canvas.width=S.options.width||S.canvas.width,S.canvas.height=S.options.height||S.canvas.height),S.mouse=x.mouse,S.engine=x.engine,S.canvas=S.canvas||v(S.options.width,S.options.height),S.context=S.canvas.getContext("2d"),S.textures={},S.bounds=S.bounds||{min:{x:0,y:0},max:{x:S.canvas.width,y:S.canvas.height}},S.controller=n,S.options.showBroadphase=!1,S.options.pixelRatio!==1&&n.setPixelRatio(S,S.options.pixelRatio),o.isElement(S.element)&&S.element.appendChild(S.canvas),S},n.run=function(x){(function y(S){x.frameRequestId=l(y),g(x,S),n.world(x,S),x.context.setTransform(x.options.pixelRatio,0,0,x.options.pixelRatio,0,0),(x.options.showStats||x.options.showDebug)&&n.stats(x,x.context,S),(x.options.showPerformance||x.options.showDebug)&&n.performance(x,x.context,S),x.context.setTransform(1,0,0,1,0,0)})()},n.stop=function(x){m(x.frameRequestId)},n.setPixelRatio=function(x,y){var S=x.options,E=x.canvas;y==="auto"&&(y=b(E)),S.pixelRatio=y,E.setAttribute("data-pixel-ratio",y),E.width=S.width*y,E.height=S.height*y,E.style.width=S.width+"px",E.style.height=S.height+"px"},n.setSize=function(x,y,S){x.options.width=y,x.options.height=S,x.bounds.max.x=x.bounds.min.x+y,x.bounds.max.y=x.bounds.min.y+S,x.options.pixelRatio!==1?n.setPixelRatio(x,x.options.pixelRatio):(x.canvas.width=y,x.canvas.height=S)},n.lookAt=function(x,y,S,E){E=typeof E<"u"?E:!0,y=o.isArray(y)?y:[y],S=S||{x:0,y:0};for(var _={min:{x:1/0,y:1/0},max:{x:-1/0,y:-1/0}},M=0;M<y.length;M+=1){var R=y[M],C=R.bounds?R.bounds.min:R.min||R.position||R,I=R.bounds?R.bounds.max:R.max||R.position||R;C&&I&&(C.x<_.min.x&&(_.min.x=C.x),I.x>_.max.x&&(_.max.x=I.x),C.y<_.min.y&&(_.min.y=C.y),I.y>_.max.y&&(_.max.y=I.y))}var B=_.max.x-_.min.x+2*S.x,L=_.max.y-_.min.y+2*S.y,O=x.canvas.height,U=x.canvas.width,F=U/O,N=B/L,V=1,k=1;N>F?k=N/F:V=F/N,x.options.hasBounds=!0,x.bounds.min.x=_.min.x,x.bounds.max.x=_.min.x+B*V,x.bounds.min.y=_.min.y,x.bounds.max.y=_.min.y+L*k,E&&(x.bounds.min.x+=B*.5-B*V*.5,x.bounds.max.x+=B*.5-B*V*.5,x.bounds.min.y+=L*.5-L*k*.5,x.bounds.max.y+=L*.5-L*k*.5),x.bounds.min.x-=S.x,x.bounds.max.x-=S.x,x.bounds.min.y-=S.y,x.bounds.max.y-=S.y,x.mouse&&(h.setScale(x.mouse,{x:(x.bounds.max.x-x.bounds.min.x)/x.canvas.width,y:(x.bounds.max.y-x.bounds.min.y)/x.canvas.height}),h.setOffset(x.mouse,x.bounds.min))},n.startViewTransform=function(x){var y=x.bounds.max.x-x.bounds.min.x,S=x.bounds.max.y-x.bounds.min.y,E=y/x.options.width,_=S/x.options.height;x.context.setTransform(x.options.pixelRatio/E,0,0,x.options.pixelRatio/_,0,0),x.context.translate(-x.bounds.min.x,-x.bounds.min.y)},n.endViewTransform=function(x){x.context.setTransform(x.options.pixelRatio,0,0,x.options.pixelRatio,0,0)},n.world=function(x,y){var S=o.now(),E=x.engine,_=E.world,M=x.canvas,R=x.context,C=x.options,I=x.timing,B=f.allBodies(_),L=f.allConstraints(_),O=C.wireframes?C.wireframeBackground:C.background,U=[],F=[],N,V={timestamp:E.timing.timestamp};if(c.trigger(x,"beforeRender",V),x.currentBackground!==O&&T(x,O),R.globalCompositeOperation="source-in",R.fillStyle="transparent",R.fillRect(0,0,M.width,M.height),R.globalCompositeOperation="source-over",C.hasBounds){for(N=0;N<B.length;N++){var k=B[N];u.overlaps(k.bounds,x.bounds)&&U.push(k)}for(N=0;N<L.length;N++){var ee=L[N],fe=ee.bodyA,le=ee.bodyB,we=ee.pointA,Y=ee.pointB;fe&&(we=d.add(fe.position,ee.pointA)),le&&(Y=d.add(le.position,ee.pointB)),!(!we||!Y)&&(u.contains(x.bounds,we)||u.contains(x.bounds,Y))&&F.push(ee)}n.startViewTransform(x),x.mouse&&(h.setScale(x.mouse,{x:(x.bounds.max.x-x.bounds.min.x)/x.options.width,y:(x.bounds.max.y-x.bounds.min.y)/x.options.height}),h.setOffset(x.mouse,x.bounds.min))}else F=L,U=B,x.options.pixelRatio!==1&&x.context.setTransform(x.options.pixelRatio,0,0,x.options.pixelRatio,0,0);!C.wireframes||E.enableSleeping&&C.showSleeping?n.bodies(x,U,R):(C.showConvexHulls&&n.bodyConvexHulls(x,U,R),n.bodyWireframes(x,U,R)),C.showBounds&&n.bodyBounds(x,U,R),(C.showAxes||C.showAngleIndicator)&&n.bodyAxes(x,U,R),C.showPositions&&n.bodyPositions(x,U,R),C.showVelocity&&n.bodyVelocity(x,U,R),C.showIds&&n.bodyIds(x,U,R),C.showSeparations&&n.separations(x,E.pairs.list,R),C.showCollisions&&n.collisions(x,E.pairs.list,R),C.showVertexNumbers&&n.vertexNumbers(x,U,R),C.showMousePosition&&n.mousePosition(x,x.mouse,R),n.constraints(F,R),C.hasBounds&&n.endViewTransform(x),c.trigger(x,"afterRender",V),I.lastElapsed=o.now()-S},n.stats=function(x,y,S){for(var E=x.engine,_=E.world,M=f.allBodies(_),R=0,C=55,I=44,B=0,L=0,O=0;O<M.length;O+=1)R+=M[O].parts.length;var U={Part:R,Body:M.length,Cons:f.allConstraints(_).length,Comp:f.allComposites(_).length,Pair:E.pairs.list.length};y.fillStyle="#0e0f19",y.fillRect(B,L,C*5.5,I),y.font="12px Arial",y.textBaseline="top",y.textAlign="right";for(var F in U){var N=U[F];y.fillStyle="#aaa",y.fillText(F,B+C,L+8),y.fillStyle="#eee",y.fillText(N,B+C,L+26),B+=C}},n.performance=function(x,y){var S=x.engine,E=x.timing,_=E.deltaHistory,M=E.elapsedHistory,R=E.timestampElapsedHistory,C=E.engineDeltaHistory,I=E.engineUpdatesHistory,B=E.engineElapsedHistory,L=S.timing.lastUpdatesPerFrame,O=S.timing.lastDelta,U=p(_),F=p(M),N=p(C),V=p(I),k=p(B),ee=p(R),fe=ee/U||0,le=Math.round(U/O),we=1e3/U||0,Y=4,Q=12,ve=60,be=34,ye=10,Ie=69;y.fillStyle="#0e0f19",y.fillRect(0,50,Q*5+ve*6+22,be),n.status(y,ye,Ie,ve,Y,_.length,Math.round(we)+" fps",we/n._goodFps,function(We){return _[We]/U-1}),n.status(y,ye+Q+ve,Ie,ve,Y,C.length,O.toFixed(2)+" dt",n._goodDelta/O,function(We){return C[We]/N-1}),n.status(y,ye+(Q+ve)*2,Ie,ve,Y,I.length,L+" upf",Math.pow(o.clamp(V/le||1,0,1),4),function(We){return I[We]/V-1}),n.status(y,ye+(Q+ve)*3,Ie,ve,Y,B.length,k.toFixed(2)+" ut",1-L*k/n._goodFps,function(We){return B[We]/k-1}),n.status(y,ye+(Q+ve)*4,Ie,ve,Y,M.length,F.toFixed(2)+" rt",1-F/n._goodFps,function(We){return M[We]/F-1}),n.status(y,ye+(Q+ve)*5,Ie,ve,Y,R.length,fe.toFixed(2)+" x",fe*fe*fe,function(We){return(R[We]/_[We]/fe||0)-1})},n.status=function(x,y,S,E,_,M,R,C,I){x.strokeStyle="#888",x.fillStyle="#444",x.lineWidth=1,x.fillRect(y,S+7,E,1),x.beginPath(),x.moveTo(y,S+7-_*o.clamp(.4*I(0),-2,2));for(var B=0;B<E;B+=1)x.lineTo(y+B,S+7-(B<M?_*o.clamp(.4*I(B),-2,2):0));x.stroke(),x.fillStyle="hsl("+o.clamp(25+95*C,0,120)+",100%,60%)",x.fillRect(y,S-7,4,4),x.font="12px Arial",x.textBaseline="middle",x.textAlign="right",x.fillStyle="#eee",x.fillText(R,y+E,S-5)},n.constraints=function(x,y){for(var S=y,E=0;E<x.length;E++){var _=x[E];if(!(!_.render.visible||!_.pointA||!_.pointB)){var M=_.bodyA,R=_.bodyB,C,I;if(M?C=d.add(M.position,_.pointA):C=_.pointA,_.render.type==="pin")S.beginPath(),S.arc(C.x,C.y,3,0,2*Math.PI),S.closePath();else{if(R?I=d.add(R.position,_.pointB):I=_.pointB,S.beginPath(),S.moveTo(C.x,C.y),_.render.type==="spring")for(var B=d.sub(I,C),L=d.perp(d.normalise(B)),O=Math.ceil(o.clamp(_.length/5,12,20)),U,F=1;F<O;F+=1)U=F%2===0?1:-1,S.lineTo(C.x+B.x*(F/O)+L.x*U*4,C.y+B.y*(F/O)+L.y*U*4);S.lineTo(I.x,I.y)}_.render.lineWidth&&(S.lineWidth=_.render.lineWidth,S.strokeStyle=_.render.strokeStyle,S.stroke()),_.render.anchors&&(S.fillStyle=_.render.strokeStyle,S.beginPath(),S.arc(C.x,C.y,3,0,2*Math.PI),S.arc(I.x,I.y,3,0,2*Math.PI),S.closePath(),S.fill())}}},n.bodies=function(x,y,S){var E=S;x.engine;var _=x.options,M=_.showInternalEdges||!_.wireframes,R,C,I,B;for(I=0;I<y.length;I++)if(R=y[I],!!R.render.visible){for(B=R.parts.length>1?1:0;B<R.parts.length;B++)if(C=R.parts[B],!!C.render.visible){if(_.showSleeping&&R.isSleeping?E.globalAlpha=.5*C.render.opacity:C.render.opacity!==1&&(E.globalAlpha=C.render.opacity),C.render.sprite&&C.render.sprite.texture&&!_.wireframes){var L=C.render.sprite,O=A(x,L.texture);E.translate(C.position.x,C.position.y),E.rotate(C.angle),E.drawImage(O,O.width*-L.xOffset*L.xScale,O.height*-L.yOffset*L.yScale,O.width*L.xScale,O.height*L.yScale),E.rotate(-C.angle),E.translate(-C.position.x,-C.position.y)}else{if(C.circleRadius)E.beginPath(),E.arc(C.position.x,C.position.y,C.circleRadius,0,2*Math.PI);else{E.beginPath(),E.moveTo(C.vertices[0].x,C.vertices[0].y);for(var U=1;U<C.vertices.length;U++)!C.vertices[U-1].isInternal||M?E.lineTo(C.vertices[U].x,C.vertices[U].y):E.moveTo(C.vertices[U].x,C.vertices[U].y),C.vertices[U].isInternal&&!M&&E.moveTo(C.vertices[(U+1)%C.vertices.length].x,C.vertices[(U+1)%C.vertices.length].y);E.lineTo(C.vertices[0].x,C.vertices[0].y),E.closePath()}_.wireframes?(E.lineWidth=1,E.strokeStyle=x.options.wireframeStrokeStyle,E.stroke()):(E.fillStyle=C.render.fillStyle,C.render.lineWidth&&(E.lineWidth=C.render.lineWidth,E.strokeStyle=C.render.strokeStyle,E.stroke()),E.fill())}E.globalAlpha=1}}},n.bodyWireframes=function(x,y,S){var E=S,_=x.options.showInternalEdges,M,R,C,I,B;for(E.beginPath(),C=0;C<y.length;C++)if(M=y[C],!!M.render.visible)for(B=M.parts.length>1?1:0;B<M.parts.length;B++){for(R=M.parts[B],E.moveTo(R.vertices[0].x,R.vertices[0].y),I=1;I<R.vertices.length;I++)!R.vertices[I-1].isInternal||_?E.lineTo(R.vertices[I].x,R.vertices[I].y):E.moveTo(R.vertices[I].x,R.vertices[I].y),R.vertices[I].isInternal&&!_&&E.moveTo(R.vertices[(I+1)%R.vertices.length].x,R.vertices[(I+1)%R.vertices.length].y);E.lineTo(R.vertices[0].x,R.vertices[0].y)}E.lineWidth=1,E.strokeStyle=x.options.wireframeStrokeStyle,E.stroke()},n.bodyConvexHulls=function(x,y,S){var E=S,_,M,R;for(E.beginPath(),M=0;M<y.length;M++)if(_=y[M],!(!_.render.visible||_.parts.length===1)){for(E.moveTo(_.vertices[0].x,_.vertices[0].y),R=1;R<_.vertices.length;R++)E.lineTo(_.vertices[R].x,_.vertices[R].y);E.lineTo(_.vertices[0].x,_.vertices[0].y)}E.lineWidth=1,E.strokeStyle="rgba(255,255,255,0.2)",E.stroke()},n.vertexNumbers=function(x,y,S){var E=S,_,M,R;for(_=0;_<y.length;_++){var C=y[_].parts;for(R=C.length>1?1:0;R<C.length;R++){var I=C[R];for(M=0;M<I.vertices.length;M++)E.fillStyle="rgba(255,255,255,0.2)",E.fillText(_+"_"+M,I.position.x+(I.vertices[M].x-I.position.x)*.8,I.position.y+(I.vertices[M].y-I.position.y)*.8)}}},n.mousePosition=function(x,y,S){var E=S;E.fillStyle="rgba(255,255,255,0.8)",E.fillText(y.position.x+"  "+y.position.y,y.position.x+5,y.position.y-5)},n.bodyBounds=function(x,y,S){var E=S;x.engine;var _=x.options;E.beginPath();for(var M=0;M<y.length;M++){var R=y[M];if(R.render.visible)for(var C=y[M].parts,I=C.length>1?1:0;I<C.length;I++){var B=C[I];E.rect(B.bounds.min.x,B.bounds.min.y,B.bounds.max.x-B.bounds.min.x,B.bounds.max.y-B.bounds.min.y)}}_.wireframes?E.strokeStyle="rgba(255,255,255,0.08)":E.strokeStyle="rgba(0,0,0,0.1)",E.lineWidth=1,E.stroke()},n.bodyAxes=function(x,y,S){var E=S;x.engine;var _=x.options,M,R,C,I;for(E.beginPath(),R=0;R<y.length;R++){var B=y[R],L=B.parts;if(B.render.visible)if(_.showAxes)for(C=L.length>1?1:0;C<L.length;C++)for(M=L[C],I=0;I<M.axes.length;I++){var O=M.axes[I];E.moveTo(M.position.x,M.position.y),E.lineTo(M.position.x+O.x*20,M.position.y+O.y*20)}else for(C=L.length>1?1:0;C<L.length;C++)for(M=L[C],I=0;I<M.axes.length;I++)E.moveTo(M.position.x,M.position.y),E.lineTo((M.vertices[0].x+M.vertices[M.vertices.length-1].x)/2,(M.vertices[0].y+M.vertices[M.vertices.length-1].y)/2)}_.wireframes?(E.strokeStyle="indianred",E.lineWidth=1):(E.strokeStyle="rgba(255, 255, 255, 0.4)",E.globalCompositeOperation="overlay",E.lineWidth=2),E.stroke(),E.globalCompositeOperation="source-over"},n.bodyPositions=function(x,y,S){var E=S;x.engine;var _=x.options,M,R,C,I;for(E.beginPath(),C=0;C<y.length;C++)if(M=y[C],!!M.render.visible)for(I=0;I<M.parts.length;I++)R=M.parts[I],E.arc(R.position.x,R.position.y,3,0,2*Math.PI,!1),E.closePath();for(_.wireframes?E.fillStyle="indianred":E.fillStyle="rgba(0,0,0,0.5)",E.fill(),E.beginPath(),C=0;C<y.length;C++)M=y[C],M.render.visible&&(E.arc(M.positionPrev.x,M.positionPrev.y,2,0,2*Math.PI,!1),E.closePath());E.fillStyle="rgba(255,165,0,0.8)",E.fill()},n.bodyVelocity=function(x,y,S){var E=S;E.beginPath();for(var _=0;_<y.length;_++){var M=y[_];if(M.render.visible){var R=a.getVelocity(M);E.moveTo(M.position.x,M.position.y),E.lineTo(M.position.x+R.x,M.position.y+R.y)}}E.lineWidth=3,E.strokeStyle="cornflowerblue",E.stroke()},n.bodyIds=function(x,y,S){var E=S,_,M;for(_=0;_<y.length;_++)if(y[_].render.visible){var R=y[_].parts;for(M=R.length>1?1:0;M<R.length;M++){var C=R[M];E.font="12px Arial",E.fillStyle="rgba(255,255,255,0.5)",E.fillText(C.id,C.position.x+10,C.position.y-10)}}},n.collisions=function(x,y,S){var E=S,_=x.options,M,R,C,I;for(E.beginPath(),C=0;C<y.length;C++)if(M=y[C],!!M.isActive)for(R=M.collision,I=0;I<M.contactCount;I++){var B=M.contacts[I],L=B.vertex;E.rect(L.x-1.5,L.y-1.5,3.5,3.5)}for(_.wireframes?E.fillStyle="rgba(255,255,255,0.7)":E.fillStyle="orange",E.fill(),E.beginPath(),C=0;C<y.length;C++)if(M=y[C],!!M.isActive&&(R=M.collision,M.contactCount>0)){var O=M.contacts[0].vertex.x,U=M.contacts[0].vertex.y;M.contactCount===2&&(O=(M.contacts[0].vertex.x+M.contacts[1].vertex.x)/2,U=(M.contacts[0].vertex.y+M.contacts[1].vertex.y)/2),R.bodyB===R.supports[0].body||R.bodyA.isStatic===!0?E.moveTo(O-R.normal.x*8,U-R.normal.y*8):E.moveTo(O+R.normal.x*8,U+R.normal.y*8),E.lineTo(O,U)}_.wireframes?E.strokeStyle="rgba(255,165,0,0.7)":E.strokeStyle="orange",E.lineWidth=1,E.stroke()},n.separations=function(x,y,S){var E=S,_=x.options,M,R,C,I,B;for(E.beginPath(),B=0;B<y.length;B++)if(M=y[B],!!M.isActive){R=M.collision,C=R.bodyA,I=R.bodyB;var L=1;!I.isStatic&&!C.isStatic&&(L=.5),I.isStatic&&(L=0),E.moveTo(I.position.x,I.position.y),E.lineTo(I.position.x-R.penetration.x*L,I.position.y-R.penetration.y*L),L=1,!I.isStatic&&!C.isStatic&&(L=.5),C.isStatic&&(L=0),E.moveTo(C.position.x,C.position.y),E.lineTo(C.position.x+R.penetration.x*L,C.position.y+R.penetration.y*L)}_.wireframes?E.strokeStyle="rgba(255,165,0,0.5)":E.strokeStyle="orange",E.stroke()},n.inspector=function(x,y){x.engine;var S=x.selected,E=x.render,_=E.options,M;if(_.hasBounds){var R=E.bounds.max.x-E.bounds.min.x,C=E.bounds.max.y-E.bounds.min.y,I=R/E.options.width,B=C/E.options.height;y.scale(1/I,1/B),y.translate(-E.bounds.min.x,-E.bounds.min.y)}for(var L=0;L<S.length;L++){var O=S[L].data;switch(y.translate(.5,.5),y.lineWidth=1,y.strokeStyle="rgba(255,165,0,0.9)",y.setLineDash([1,2]),O.type){case"body":M=O.bounds,y.beginPath(),y.rect(Math.floor(M.min.x-3),Math.floor(M.min.y-3),Math.floor(M.max.x-M.min.x+6),Math.floor(M.max.y-M.min.y+6)),y.closePath(),y.stroke();break;case"constraint":var U=O.pointA;O.bodyA&&(U=O.pointB),y.beginPath(),y.arc(U.x,U.y,10,0,2*Math.PI),y.closePath(),y.stroke();break}y.setLineDash([]),y.translate(-.5,-.5)}x.selectStart!==null&&(y.translate(.5,.5),y.lineWidth=1,y.strokeStyle="rgba(255,165,0,0.6)",y.fillStyle="rgba(255,165,0,0.1)",M=x.selectBounds,y.beginPath(),y.rect(Math.floor(M.min.x),Math.floor(M.min.y),Math.floor(M.max.x-M.min.x),Math.floor(M.max.y-M.min.y)),y.closePath(),y.stroke(),y.fill(),y.translate(-.5,-.5)),_.hasBounds&&y.setTransform(1,0,0,1,0,0)};var g=function(x,y){var S=x.engine,E=x.timing,_=E.historySize,M=S.timing.timestamp;E.delta=y-E.lastTime||n._goodDelta,E.lastTime=y,E.timestampElapsed=M-E.lastTimestamp||0,E.lastTimestamp=M,E.deltaHistory.unshift(E.delta),E.deltaHistory.length=Math.min(E.deltaHistory.length,_),E.engineDeltaHistory.unshift(S.timing.lastDelta),E.engineDeltaHistory.length=Math.min(E.engineDeltaHistory.length,_),E.timestampElapsedHistory.unshift(E.timestampElapsed),E.timestampElapsedHistory.length=Math.min(E.timestampElapsedHistory.length,_),E.engineUpdatesHistory.unshift(S.timing.lastUpdatesPerFrame),E.engineUpdatesHistory.length=Math.min(E.engineUpdatesHistory.length,_),E.engineElapsedHistory.unshift(S.timing.lastElapsed),E.engineElapsedHistory.length=Math.min(E.engineElapsedHistory.length,_),E.elapsedHistory.unshift(E.lastElapsed),E.elapsedHistory.length=Math.min(E.elapsedHistory.length,_)},p=function(x){for(var y=0,S=0;S<x.length;S+=1)y+=x[S];return y/x.length||0},v=function(x,y){var S=document.createElement("canvas");return S.width=x,S.height=y,S.oncontextmenu=function(){return!1},S.onselectstart=function(){return!1},S},b=function(x){var y=x.getContext("2d"),S=window.devicePixelRatio||1,E=y.webkitBackingStorePixelRatio||y.mozBackingStorePixelRatio||y.msBackingStorePixelRatio||y.oBackingStorePixelRatio||y.backingStorePixelRatio||1;return S/E},A=function(x,y){var S=x.textures[y];return S||(S=x.textures[y]=new Image,S.src=y,S)},T=function(x,y){var S=y;/(jpg|gif|png)$/.test(y)&&(S="url("+y+")"),x.canvas.style.background=S,x.canvas.style.backgroundSize="contain",x.currentBackground=y}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(5),o=r(17),f=r(0);(function(){n._maxFrameDelta=1e3/15,n._frameDeltaFallback=1e3/60,n._timeBufferMargin=1.5,n._elapsedNextEstimate=1,n._smoothingLowerBound=.1,n._smoothingUpperBound=.9,n.create=function(c){var d={delta:16.666666666666668,frameDelta:null,frameDeltaSmoothing:!0,frameDeltaSnapping:!0,frameDeltaHistory:[],frameDeltaHistorySize:100,frameRequestId:null,timeBuffer:0,timeLastTick:null,maxUpdates:null,maxFrameTime:33.333333333333336,lastUpdatesDeferred:0,enabled:!0},h=f.extend(d,c);return h.fps=0,h},n.run=function(c,d){return c.timeBuffer=n._frameDeltaFallback,(function h(l){c.frameRequestId=n._onNextFrame(c,h),l&&c.enabled&&n.tick(c,d,l)})(),c},n.tick=function(c,d,h){var l=f.now(),m=c.delta,g=0,p=h-c.timeLastTick;if((!p||!c.timeLastTick||p>Math.max(n._maxFrameDelta,c.maxFrameTime))&&(p=c.frameDelta||n._frameDeltaFallback),c.frameDeltaSmoothing){c.frameDeltaHistory.push(p),c.frameDeltaHistory=c.frameDeltaHistory.slice(-c.frameDeltaHistorySize);var v=c.frameDeltaHistory.slice(0).sort(),b=c.frameDeltaHistory.slice(v.length*n._smoothingLowerBound,v.length*n._smoothingUpperBound),A=u(b);p=A||p}c.frameDeltaSnapping&&(p=1e3/Math.round(1e3/p)),c.frameDelta=p,c.timeLastTick=h,c.timeBuffer+=c.frameDelta,c.timeBuffer=f.clamp(c.timeBuffer,0,c.frameDelta+m*n._timeBufferMargin),c.lastUpdatesDeferred=0;var T=c.maxUpdates||Math.ceil(c.maxFrameTime/m),x={timestamp:d.timing.timestamp};a.trigger(c,"beforeTick",x),a.trigger(c,"tick",x);for(var y=f.now();m>0&&c.timeBuffer>=m*n._timeBufferMargin;){a.trigger(c,"beforeUpdate",x),o.update(d,m),a.trigger(c,"afterUpdate",x),c.timeBuffer-=m,g+=1;var S=f.now()-l,E=f.now()-y,_=S+n._elapsedNextEstimate*E/g;if(g>=T||_>c.maxFrameTime){c.lastUpdatesDeferred=Math.round(Math.max(0,c.timeBuffer/m-n._timeBufferMargin));break}}d.timing.lastUpdatesPerFrame=g,a.trigger(c,"afterTick",x),c.frameDeltaHistory.length>=100&&(c.lastUpdatesDeferred&&Math.round(c.frameDelta/m)>T?f.warnOnce("Matter.Runner: runner reached runner.maxUpdates, see docs."):c.lastUpdatesDeferred&&f.warnOnce("Matter.Runner: runner reached runner.maxFrameTime, see docs."),typeof c.isFixed<"u"&&f.warnOnce("Matter.Runner: runner.isFixed is now redundant, see docs."),(c.deltaMin||c.deltaMax)&&f.warnOnce("Matter.Runner: runner.deltaMin and runner.deltaMax were removed, see docs."),c.fps!==0&&f.warnOnce("Matter.Runner: runner.fps was replaced by runner.delta, see docs."))},n.stop=function(c){n._cancelNextFrame(c)},n._onNextFrame=function(c,d){if(typeof window<"u"&&window.requestAnimationFrame)c.frameRequestId=window.requestAnimationFrame(d);else throw new Error("Matter.Runner: missing required global window.requestAnimationFrame.");return c.frameRequestId},n._cancelNextFrame=function(c){if(typeof window<"u"&&window.cancelAnimationFrame)window.cancelAnimationFrame(c.frameRequestId);else throw new Error("Matter.Runner: missing required global window.cancelAnimationFrame.")};var u=function(c){for(var d=0,h=c.length,l=0;l<h;l+=1)d+=c[l];return d/h||0}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(8),o=r(0),f=o.deprecated;(function(){n.collides=function(u,c){return a.collides(u,c)},f(n,"collides","SAT.collides ➤ replaced by Collision.collides")})()}),(function(t,i,r){var n={};t.exports=n,r(1);var a=r(0);(function(){n.pathToVertices=function(o,f){typeof window<"u"&&!("SVGPathSeg"in window)&&a.warn("Svg.pathToVertices: SVGPathSeg not defined, a polyfill is required.");var u,c,d,h,l,m,g,p,v,b,A=[],T,x,y=0,S=0,E=0;f=f||15;var _=function(R,C,I){var B=I%2===1&&I>1;if(!v||R!=v.x||C!=v.y){v&&B?(T=v.x,x=v.y):(T=0,x=0);var L={x:T+R,y:x+C};(B||!v)&&(v=L),A.push(L),S=T+R,E=x+C}},M=function(R){var C=R.pathSegTypeAsLetter.toUpperCase();if(C!=="Z"){switch(C){case"M":case"L":case"T":case"C":case"S":case"Q":S=R.x,E=R.y;break;case"H":S=R.x;break;case"V":E=R.y;break}_(S,E,R.pathSegType)}};for(n._svgPathToAbsolute(o),d=o.getTotalLength(),m=[],u=0;u<o.pathSegList.numberOfItems;u+=1)m.push(o.pathSegList.getItem(u));for(g=m.concat();y<d;){if(b=o.getPathSegAtLength(y),l=m[b],l!=p){for(;g.length&&g[0]!=l;)M(g.shift());p=l}switch(l.pathSegTypeAsLetter.toUpperCase()){case"C":case"T":case"S":case"Q":case"A":h=o.getPointAtLength(y),_(h.x,h.y,0);break}y+=f}for(u=0,c=g.length;u<c;++u)M(g[u]);return A},n._svgPathToAbsolute=function(o){for(var f,u,c,d,h,l,m=o.pathSegList,g=0,p=0,v=m.numberOfItems,b=0;b<v;++b){var A=m.getItem(b),T=A.pathSegTypeAsLetter;if(/[MLHVCSQTA]/.test(T))"x"in A&&(g=A.x),"y"in A&&(p=A.y);else switch("x1"in A&&(c=g+A.x1),"x2"in A&&(h=g+A.x2),"y1"in A&&(d=p+A.y1),"y2"in A&&(l=p+A.y2),"x"in A&&(g+=A.x),"y"in A&&(p+=A.y),T){case"m":m.replaceItem(o.createSVGPathSegMovetoAbs(g,p),b);break;case"l":m.replaceItem(o.createSVGPathSegLinetoAbs(g,p),b);break;case"h":m.replaceItem(o.createSVGPathSegLinetoHorizontalAbs(g),b);break;case"v":m.replaceItem(o.createSVGPathSegLinetoVerticalAbs(p),b);break;case"c":m.replaceItem(o.createSVGPathSegCurvetoCubicAbs(g,p,c,d,h,l),b);break;case"s":m.replaceItem(o.createSVGPathSegCurvetoCubicSmoothAbs(g,p,h,l),b);break;case"q":m.replaceItem(o.createSVGPathSegCurvetoQuadraticAbs(g,p,c,d),b);break;case"t":m.replaceItem(o.createSVGPathSegCurvetoQuadraticSmoothAbs(g,p),b);break;case"a":m.replaceItem(o.createSVGPathSegArcAbs(g,p,A.r1,A.r2,A.angle,A.largeArcFlag,A.sweepFlag),b);break;case"z":case"Z":g=f,p=u;break}(T=="M"||T=="m")&&(f=g,u=p)}}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(6);r(0),(function(){n.create=a.create,n.add=a.add,n.remove=a.remove,n.clear=a.clear,n.addComposite=a.addComposite,n.addBody=a.addBody,n.addConstraint=a.addConstraint})()})])})})(Jr)),Jr.exports}var Wn=_0();const M0=v0(Wn),{Bodies:wl,Composite:Rl,Engine:S0}=M0,qn=580,qa=[{ammo:[2,1,1],towers:[[900,[[2,3]]]]},{ammo:[1,2,2],towers:[[962,[[3,4],[4,3]]]]},{ammo:[2,3,1],towers:[[725,[[2,3]]],[1010,[[4,4],[3,5]]]]},{ammo:[3,2,2,1],towers:[[704,[[5,4],[3,4]]],[1060,[[6,5],[4,5]]]]},{ammo:[2,3,1,3,2],towers:[[688,[[4,5]]],[1010,[[6,5],[5,4],[6,5]]]]}];function y0(s){const e=S0.create({positionIterations:10,velocityIterations:8}),t=[];Rl.add(e.world,wl.rectangle(600,qn+50,2400,100,{isStatic:!0}));function i(r,n,a,o,f,u=!1){const c=wl.rectangle(r,n,a,o,{friction:.65,frictionAir:.012});Rl.add(e.world,c),t.push({body:c,hp:f,roof:u,start:n,fallen:!1})}for(const[r,n]of qa[s].towers){let a=qn;n.forEach((o,f)=>{o.forEach((u,c)=>i(r+(c-.5)*140,a-35,70,70,u)),i(r,a-98,224,56,0,f===n.length-1),a-=126})}return{engine:e,blocks:t}}function E0({body:s,start:e}){return s.position.y>e+32||Math.abs(s.angle)>.3}const T0="/games/wobble-worlds/assets/breath-BGvU5wnl.webp",A0="/games/wobble-worlds/assets/valley-DwtrLu_T.webp",Ac=new Image;Ac.src=T0;const b0=[[11,0,395,381],[438,0,377,381],[842,0,409,383],[24,429,358,353],[414,529,424,147],[867,428,365,355],[15,805,381,417],[443,794,335,432],[829,883,422,248]],Js={x:337,y:442};function w0(s,e,t){const i=document.createElement("canvas");i.style.cssText="position:absolute;inset:0;width:100%;height:100%;background:center / 100% 100% no-repeat url("+A0+")",document.body.insertBefore(i,document.querySelector("nav"));const r=i.getContext("2d"),{blocks:n,engine:a}=y0(s),o=qa[s].ammo.slice();let f=0,u,c,d,h=0,l=-10,m=0,g=0,p=!1,v=1,b=0,A=0;const T=[],x=[];function y(U,F,N,V,k){const[ee,fe,le,we]=b0[U];r.drawImage(Ac,ee,fe,le,we,F-V/2,N-k/2,V,k)}function S(U,F,N,V,k="white"){r.font="1000 "+V+"px system-ui",r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.strokeStyle="#422044",r.lineWidth=V*.19,r.strokeText(String(U),F,N),r.fillStyle=k,r.fillText(String(U),F,N)}function E(U,F,N){r.save(),r.translate(U,F),r.scale(N,14);const V=r.createRadialGradient(0,0,0,0,0,1);V.addColorStop(0,"#32152488"),V.addColorStop(1,"#29162200"),r.fillStyle=V,r.fillRect(-1,-1,2,2),r.restore()}function _(U,F,N=!1){const V=N?["#ff3974","#27e2ff","#ffdb39","#ad67ff"]:["#ff6826","#ffce47","#fff7ad","#bb7032"];for(let k=0;k<32;k++)T.push({x:U,y:F,vx:Math.random()*490-245,vy:-Math.random()*480,life:.45+Math.random()*.42,size:3+Math.random()*8,color:V[k%4]})}function M(U){if(!d)return;const{x:F,y:N,power:V}=d;if(_(F,N),e(120,32),e(680,94,.045),U.hp&&(U.hp-=V,U.hp<=0)){_(F,N),Wn.Composite.remove(a.world,U.body),n.splice(n.indexOf(U),1),U.hp<0?d.power=-U.hp:d=void 0;return}Wn.Body.setVelocity(U.body,{x:1.6,y:-.45}),d=void 0}function R(U){if(h+=U,d){d.x+=d.vx*U,d.y+=d.vy*U+450*U*U,d.vy+=900*U;const F=n.find(N=>Wn.Query.point([N.body],d).length);F?M(F):(d.y>=qn||d.x>1230)&&(_(d.x,d.y),e(155,47),d=void 0),d||(m=h+1.35)}Wn.Engine.update(a,U*1e3);for(const F of n)if(F.roof&&!F.fallen&&E0(F)){F.fallen=!0;const{x:N,y:V}=F.body.position;_(N,V,!0),x.push({x:N,y:V-70,age:0}),e(520,1150),e(720,1400,.14)}for(const F of x)F.age+=U;for(const F of T)F.x+=F.vx*U,F.y+=F.vy*U,F.vy+=900*U,F.life-=U;!g&&!d&&(p=n.every(F=>!F.roof||F.fallen),(p||!o.length&&h>m+.7)&&(c=u=void 0,g=h,p?[392,494,587,784].forEach((F,N)=>e(F,F,.12*N)):e(330,145)))}const C=U=>600+(U-(o.length-1)/2)*110;function I(U){return{x:(U.clientX-b)/v,y:(U.clientY-A)/v}}i.onpointerdown=U=>{if(!U.isPrimary||d)return;const F=I(U);if(g){h>g+.75&&Math.abs(F.x-600)<170&&Math.abs(F.y-342)<52&&t(p&&s===4?-1:0,p?s+1:s);return}if(!o.length)return;const N=o.findIndex((V,k)=>Math.hypot(F.x-C(k),F.y-639)<53);if(N>=0){f=N,e(420,650);return}h<m-.65||(i.setPointerCapture(U.pointerId),c=F,u=void 0)},i.onpointermove=U=>{if(!c||!U.isPrimary)return;const F=I(U),N=c.x-F.x,V=c.y-F.y;u=N>12?{x:Math.min(1120,N*5+260),y:Math.max(-910,Math.min(365,V*5))}:void 0},i.onpointercancel=()=>{c=u=void 0},i.onpointerup=U=>{U.isPrimary&&(u&&!g&&(d={...Js,vx:u.x,vy:u.y,power:o.splice(f,1)[0]},l=h,f=0,e(110,680),e(230,52,.07)),c=u=void 0)};function B(){const U=Math.min(devicePixelRatio,2);(i.width!==Math.round(innerWidth*U)||i.height!==Math.round(innerHeight*U))&&(i.width=Math.round(innerWidth*U),i.height=Math.round(innerHeight*U)),v=Math.min(innerWidth/1200,innerHeight/700),b=(innerWidth-1200*v)/2,A=(innerHeight-700*v)*.83,r.setTransform(v*U,0,0,v*U,b*U,A*U),r.clearRect(-b/v,-A/v,innerWidth/v,innerHeight/v);for(const[N]of qa[s].towers)E(N,qn,170);E(219,qn,148);const F=h-l<.39;y(F?2:u?1:0,219,461+Math.sin(h*4)*2,245,242);for(const N of n){const{position:V,angle:k}=N.body;r.save(),r.translate(V.x,V.y),r.rotate(k),N.hp?(y(3,0,0,72,72),S(N.hp,0,1,37)):(N.roof&&!N.fallen&&(y(6,-36,-98,142,146),y(7,63,-74-Math.abs(Math.sin(h*4))*6,78,101)),y(4,0,0,229,60)),r.restore()}for(const{x:N,y:V,age:k}of x){k<1.6&&(r.save(),r.translate(N-42-190*k,V-470*k+540*k*k),r.rotate(-k*6),y(6,0,0,142,146),r.restore());const ee=N+k*250,fe=Math.min(qn-45,V-430*k+565*k*k)-Math.abs(Math.sin(k*12))*15;y(7,ee,fe,75,97)}if(u)for(let N=1;N<=264;N++){const V=N/120,k=Js.x+u.x*V,ee=Js.y+u.y*V+450*V*V;if(ee>qn||k>1200)break;const fe=n.find(le=>Wn.Query.point([le.body],{x:k,y:ee}).length);if(!(!fe&&N%4!==0)&&(r.beginPath(),r.arc(k,ee,fe?11:5,0,Math.PI*2),r.fillStyle="white",r.fill(),r.strokeStyle="#4b3159aa",r.lineWidth=2,r.stroke(),fe)){const le=o[f];if(fe.hp){const we=Math.max(le,fe.hp),Y=Math.min(le,fe.hp);S(`${we} − ${Y} = ${we-Y}`,k-90,ee-72,30,"#ffec82")}break}}d&&(r.save(),r.translate(d.x,d.y),r.rotate(Math.atan2(d.vy,d.vx)),y(8,-18,0,105,63),r.restore(),S(d.power,d.x,d.y,27));for(let N=T.length-1;N>=0;N--){const V=T[N];if(V.life<0){T.splice(N,1);continue}r.save(),r.translate(V.x,V.y),r.rotate(V.life*12),r.fillStyle=V.color,r.fillRect(0,0,V.size,V.size*1.35),r.restore()}if(S("Topple the flags!",600,(innerHeight*.06-A)/v,36),l<0&&!u){const N=["Pull back to breathe fire","Tap a fireball to choose","Try both towers","Pull down for a high arc",""][s];S(N,285,309,27)}o.forEach((N,V)=>{const k=C(V);r.beginPath(),r.arc(k,639,44,0,Math.PI*2),r.fillStyle=V===f?"#ffcd49":"#482044c9",r.fill(),r.strokeStyle=V===f?"#fffbd9":"#ffdea6",r.lineWidth=V===f?6:3,r.stroke(),y(8,k-5,637,85,54),S(N,k+4,640,35)}),g&&h>g+.75&&(p&&S(o.length?o.length+" left!":"All clear!",600,253,36,"#ffec82"),r.fillStyle="#54284b",r.beginPath(),r.roundRect(430,300,340,90,44),r.fill(),r.fillStyle="#ffcb42",r.beginPath(),r.roundRect(430,292,340,90,44),r.fill(),S(p?s===4?"Islands  ★":"Next castle  ›":"Try again  ↻",600,338,36))}let L=performance.now(),O=0;return{frame(U){for(O+=Math.min(.08,(U-L)/1e3),L=U;O>=1/120;)R(1/120),O-=1/120;B()},stop(){i.remove(),Wn.Engine.clear(a)}}}var Ke=(s=>(s[s.Engine=0]="Engine",s[s.Fuel=1]="Fuel",s[s.Booster=2]="Booster",s[s.Fin=3]="Fin",s[s.Pip=4]="Pip",s[s.Pop=5]="Pop",s[s.Cargo=6]="Cargo",s[s.Balloon=7]="Balloon",s[s.Envelope=8]="Envelope",s[s.Heat=9]="Heat",s[s.Rotor=10]="Rotor",s[s.Skids=11]="Skids",s[s.Prop=12]="Prop",s[s.Wheels=13]="Wheels",s[s.Wing=14]="Wing",s[s.Blimp=15]="Blimp",s[s.Fan=16]="Fan",s[s.Jet=17]="Jet",s[s.Sweep=18]="Sweep",s[s.Ring=19]="Ring",s[s.Cell=20]="Cell",s[s.Solar=21]="Solar",s[s.Crystal=22]="Crystal",s[s.Heart=23]="Heart",s[s.Bear=24]="Bear",s[s.Flag=25]="Flag",s[s.Gift=26]="Gift",s[s.Elephant=27]="Elephant",s[s.Satellite=28]="Satellite",s[s.Legs=29]="Legs",s[s.Hook=30]="Hook",s[s.Alien=31]="Alien",s[s.Brick=32]="Brick",s[s.Beam=33]="Beam",s[s.Tail=34]="Tail",s[s.Turbine=35]="Turbine",s[s.Duck=36]="Duck",s))(Ke||{});const{Engine:Qn,Fuel:wn,Booster:ei,Fin:Ka,Pip:ln,Pop:cn,Cargo:Cl,Balloon:mo,Envelope:or,Heat:ti,Rotor:rs,Skids:bc,Prop:ss,Wheels:jr,Wing:lr,Blimp:cr,Fan:$a,Jet:as,Sweep:fr,Ring:os,Cell:ls,Solar:cs,Crystal:fs,Heart:Pl,Bear:Vr,Flag:Gr,Gift:Dl,Elephant:Il,Satellite:Wr,Legs:Za,Hook:bi,Alien:js,Brick:Qs,Beam:Xr,Tail:ji,Turbine:Ja,Duck:R0}=Ke;function Ge(s,e=0,t=0){return{pic:s,lift:e,weight:t}}const kt=[Ge(1,5),Ge(2),Ge(3,4),Ge(4),Ge(5,0,2),Ge(6,0,3),Ge(15,0,4),Ge(32,2),Ge(33,5),Ge(34,2),Ge(35,4),Ge(36),Ge(37,5),Ge(38),Ge(39,2),Ge(40,8),Ge(41,3),Ge(42,5),Ge(43,2),Ge(44,6),Ge(45,2),Ge(46,4),Ge(47,8),Ge(28),Ge(29,0,1),Ge(30),Ge(31,0,2),Ge(53,0,8),Ge(55,0,4),Ge(56),Ge(61),Ge(58,0,2),Ge(68),Ge(69),Ge(70),Ge(71,4),Ge(79,0,1)];function Lt(s,e,t,i,r){return{name:s,goal:e,target:t,tray:i,bring:r}}const Jn=[Lt("Balloon chair",48,6,[mo,Vr,ln,Qs,R0],[]),Lt("Hot-air balloon",8,7,[or,ti,ln,Vr,Xr,Pl],[ln]),Lt("Bunny rescue",49,8,[rs,bc,bi,cn,Xr,ji,Ja],[bi]),Lt("Across the sea",51,9,[ss,lr,jr,ln,Qs,ji,Ja],[]),Lt("Toy delivery",52,8,[ss,lr,Cl,Dl,Vr,jr,ji],[Dl,Vr]),Lt("Elephant airlift",59,10,[cr,$a,Il,bi,ti,Xr,cn],[Il]),Lt("Rainbow race",9,14,[as,fr,cn,jr,wn,Qs,ji],[cn]),Lt("Moon rocket",10,17,[Qn,wn,ei,Ka,ln,Gr,cn],[ln,Gr]),Lt("Alien rescue",54,16,[os,ls,bi,cn,Xr,js],[bi,cn]),Lt("Satellite launch",55,20,[ei,wn,Qn,Wr,Ka,ln,Cl],[Wr]),Lt("Saturn explorer",12,22,[Qn,cs,Za,wn,ln,cn,Gr],[Za,ln,cn]),Lt("Galaxy portal",57,27,[fs,ls,fr,js,Wr,Pl,Gr],[js,Wr])],Ht=Jn.length,wc={col:0,row:0},ja=(s,e)=>Math.abs(s.col-e.col)+Math.abs(s.row-e.row);function Rc(s){const e=[wc,...s],t=[];for(let i=-2;i<=2;i++)for(let r=-3;r<=3;r++){const n={row:i,col:r};Math.min(...e.map(a=>ja(a,n)))===1&&t.push(n)}return t}const Ll=[mo,or,cr,rs,ti],Ul=[bc,jr,bi,Za,Qn,wn,ei,os,as,fs];function Cc(s){return s.reduce((e,t)=>e+t.col*(1+kt[t.kind].weight*.25),0)}function Pc(s,e,t,i){const r=Cc(s),n=r>0?-1:1;let a;t!==void 0?a={col:t,row:i??0}:Math.abs(r)>4?a={col:2*n,row:0}:Ll.includes(e)&&s.some(f=>f.row===-1&&f.col===0)?a={col:n,row:-1}:Ll.includes(e)?a={col:0,row:-1}:[ei,Ka,lr,fr,cs].includes(e)?a={col:r===0?-1:n,row:0}:Ul.includes(e)?a={col:0,row:1}:a={col:e===ji?-1:n,row:0};const o=f=>(t===void 0&&Ul.includes(e)&&f.row<0?48:0)+ja(a,f)*10+(t===void 0?Math.abs(r+f.col)*1.3:0)+ja(wc,f);return Rc(s).sort((f,u)=>o(f)-o(u))[0]}function Dc(s,e,t,i){if(s.length>=20)return;const r=Pc(s,e,t,i);if(!r)return;const n=s.find(a=>[cr,or].includes(a.kind)&&a.row===-1&&a.col===0);e===ti&&t===void 0&&n&&!s.some(a=>a.row===-2&&a.col===0)?(n.row=-2,s.push({kind:e,row:-1,col:0})):s.push({kind:e,...r})}function C0(s,e){const t=s.indexOf(e);t>=0&&s.splice(t,1)}function Fl(s,e){const t=Jn[e],i=t?.bring.slice()??[],r=x=>s.filter(y=>y.kind===x).length;let n=0,a=0;for(const{kind:x}of s){const y=kt[x];n+=y.lift,a+=y.weight;const S=i.indexOf(x);S>=0&&i.splice(S,1)}const o=r(or)+r(cr),f=r(ti),u=r(wn),c=r(Qn)+r(ei)+r(as),d=o>0&&f<Math.ceil((o*2+a)/3),h=c>0&&u<Math.ceil((c+a/3)/3);o||(n-=f*2),c&&(n+=u*4);const l=Math.max(0,n-a),m=t?.target??20,g=Cc(s),p=Math.abs(g)>Math.max(4,s.length*1.25),v=r(ss)+r(Ja);function b(){if(d)return ti;if(h)return wn;if(t){switch(e){case 0:if(l<m)return mo;break;case 1:if(!o)return or;break;case 2:if(!r(rs))return rs;break;case 3:case 4:if(!v)return ss;if(!r(lr))return lr;break;case 5:if(!o)return cr;if(!r($a))return $a;break;case 6:if(!c)return as;if(!r(fr))return fr;break;case 7:case 9:case 10:if(!c)return Qn;break;case 8:if(!r(os))return os;if(!r(ls))return ls;break;case 11:if(!r(fs))return fs;break}if(i.length)return i[0];if(l<m)return e===7?r(ei)<2?ei:wn:e===10?r(cs)<2?cs:Qn:e===1||e===5?ti:t.tray[0]}}const A=b(),T=d?"cold":h?"dry":p?"spin":l?A!==void 0&&l>=m?"loop":l<m&&t?"heavy":void 0:"spring";return{power:l,weight:a,target:m,missing:i,lean:g,mishap:T,arrived:!!t&&!T,hint:T==="spin"?void 0:A}}const P0="/games/wobble-worlds/assets/blocks-DcMDRHdt.webp",D0="/games/wobble-worlds/assets/cabins-BIaOg-v-.webp",I0="/games/wobble-worlds/assets/flyParts-ph4pOvUx.webp",L0="/games/wobble-worlds/assets/flyWorlds-BoRRxonU.webp",U0="/games/wobble-worlds/assets/spaceToys-Bbk_fBCz.webp",F0="/games/wobble-worlds/assets/factory-DmrNfF22.webp",N0="/games/wobble-worlds/assets/voyage-B9CtCihI.webp";function jn(s){const e=new Image;return e.src=s,e}const O0=jn(U0),ea=jn(F0),Nl=jn(N0),Ol=[[23,17,161,164],[179,12,315,168],[346,15,464,166],[511,8,603,171],[22,175,158,318],[174,171,316,315],[331,174,478,315],[503,174,605,318],[10,336,159,447],[160,331,328,456],[330,319,472,463],[481,318,628,459],[1,467,177,605],[176,460,327,609],[327,463,474,608],[481,472,621,602],[11,10,149,154],[174,8,302,151],[324,25,477,141],[483,35,639,131],[2,173,153,287],[164,182,316,292],[318,185,481,272],[505,154,618,299],[4,319,155,438],[176,299,301,453],[321,296,470,445],[478,316,638,430],[9,464,151,593],[175,458,303,602],[331,458,470,598],[487,458,631,599],[23,11,136,153],[169,8,311,154],[335,10,460,153],[475,54,640,123],[0,194,160,287],[163,161,317,301],[322,192,474,292],[476,188,640,288],[0,350,160,443],[170,321,312,467],[316,342,476,454],[476,343,640,452],[1,522,159,602],[186,480,293,634],[316,502,479,609],[505,478,609,636],[6,0,157,155],[190,0,304,155],[322,22,475,147],[478,0,638,157],[1,157,159,312],[160,166,320,305],[326,156,476,313],[474,165,640,293],[1,330,160,452],[164,312,318,468],[318,317,475,463],[477,321,640,457],[4,476,155,625],[174,466,306,628],[313,486,478,610],[478,486,640,624],[11,10,153,153],[169,10,311,154],[329,10,470,153],[489,10,629,154],[9,177,150,310],[168,176,308,310],[315,181,486,299],[486,163,639,317],[10,327,150,468],[170,326,310,468],[329,327,470,468],[489,327,629,469],[1,476,158,626],[175,475,298,625],[319,481,473,628],[483,476,637,628]],B0=[O0,jn(D0),jn(I0),jn(L0),jn(P0)],zt=(s,e=0,t=1)=>Math.max(e,Math.min(t,s));function Bl(s){if(s.grid)return s;const e=[];for(const t of s.ship)kt[t.kind]&&Dc(e,t.kind,t.col,1-t.row);return{base:s.base,ship:e,grid:!0}}function Qi(s,e){try{return JSON.parse(localStorage.getItem("wobble."+s)??"null")??e}catch{return e}}function kn(s,e){try{localStorage.setItem("wobble."+s,JSON.stringify(e))}catch{}}function z0(){const s=Qi("flight",0);return Jn[s]||s===Ht?s:0}function H0(s,e,t){const i=s===Ht,r=Jn[s],n=i?"crazy":"machine"+s;let a=Qi("flown",0);const o=Qi(n,{base:i?0:s,ship:[]}),f=Bl(o),{ship:u}=f;let c=f.base;const d=["ship","sandbox"].map(q=>({base:7,ship:Qi(q,[])})).filter(q=>q.ship.length),h=Qi("favorites",d).map(Bl);!i&&!o.grid&&u.length&&(l()<0&&h.push(structuredClone(f)),kn("favorites",h),u.length=0,kn(n,f));function l(){return h.findIndex(q=>JSON.stringify(q)===JSON.stringify(f))}kn("flight",s);const m=Jn.slice(0,a+1),g=r?.tray??[...new Set([...m.flatMap(q=>q.tray),...d.length?Jn[7].tray:[],...u.map(q=>q.kind)])],p=Math.ceil(g.length/7);let v=0,b=!1,A=0,T=-1,x=!1,y=1,S=0,E=0,_=0;const M=()=>g.slice(v*7,v*7+7),R=q=>(p>1?547:600)+(q-(M().length-1)/2)*Math.min(178,(p>1?990:1060)/M().length),C=document.createElement("canvas");C.style.cssText="position:absolute;inset:0;width:100%;height:100%",document.body.insertBefore(C,document.querySelector("nav"));const I=C.getContext("2d");let B=Fl(u,s);function L(){x=!1,_=A,B=Fl(u,s),kn(n,f)}let O;function U(q){return{x:(q.clientX-S)/y,y:(q.clientY-E)/y}}const F=[];C.onpointerdown=q=>{if(!q.isPrimary||O)return;const re=U(q),ie=(w,G,K=50,ne=50)=>Math.abs(w-re.x)<K&&Math.abs(G-re.y)<ne;if(b){z(re);return}if(T>=0){if(!x)return;B.arrived&&ie(763,641,145)?t(3,s+1):ie(B.arrived?440:600,641,145)&&(T=-1,e(580,310));return}if(ie(188,180,69)){const w=l();w>=0?h.splice(w,1):h.unshift(structuredClone(f)),kn("favorites",h),e(460,w>=0?230:940);return}if(i&&ie(1050,260,116,94)){c=f.base=(c+1)%m.length,L();return}if(ie(975,44,86)){b=!0;return}if(ie(1050,505,116)){if(T=A,B.mishap)if(B.mishap==="dry")for(let w=0;w<5;w++)e(100-w*9,45,1+w*.11);else if(B.mishap==="cold")for(let w=0;w<10;w++)e(800-w*56,105,1+w*.12);else e(720,72,1.35);x=!1,e(300,600),e(460,900,.16);for(let w=0;w<8;w++)e(c<2?320+w*52:68+w*10,c<2?540+w*54:50,.3+w*.09);return}if(ie(154,505,103)){u.length=0,L(),e(400,110);return}if(p>1&&ie(1140,669,58,70)){v=(v+1)%p;return}const xe=F.slice().reverse().find(w=>ie(w.x,w.y,w.w/2,w.h/2))?.piece,D=xe?.kind??M().find((w,G)=>ie(R(G),667,72,72));D!==void 0&&(O={kind:D,source:xe,start:re,pos:re},C.setPointerCapture(q.pointerId))},C.onpointermove=q=>{q.isPrimary&&O&&(O.pos=U(q))},C.onpointercancel=()=>{O=void 0},C.onpointerup=q=>{if(!O||!q.isPrimary)return;const{kind:re,start:ie,source:xe}=O,D=U(q);O=void 0;const w=Math.hypot(ie.x-D.x,ie.y-D.y)<27;xe&&C0(u,xe),(w?!xe:D.y<590)&&Dc(u,re,w?void 0:Q(D).col,w?void 0:Q(D).row),L(),e(xe?550:420,xe?250:790)};function N(q,re,ie,xe,D,w=!1){const G=B0[Math.floor(q/16)];if(!G.naturalWidth)return;const[K,ne,Z,Ee]=Ol[q],ae=G.naturalWidth/640,Se=D??xe*(Ee-ne)/(Z-K);I.save(),I.translate(re,ie),w&&I.scale(-1,1),I.drawImage(G,K*ae,ne*ae,(Z-K)*ae,(Ee-ne)*ae,-xe/2,-Se/2,xe,Se),I.restore()}function V(q,re,ie,xe,D="#233458eb",w=24){I.fillStyle=D,I.beginPath(),I.roundRect(q-ie/2,re-xe/2,ie,xe,w),I.fill()}function k(q,re,ie,xe,D="white"){I.font="1000 "+xe+"px system-ui",I.textAlign="center",I.textBaseline="middle",I.strokeStyle="#342044",I.lineWidth=xe*.17,I.lineJoin="round",I.strokeText(String(q),re,ie),I.fillStyle=D,I.fillText(String(q),re,ie)}function ee(q,re,ie,xe,D=!1){V(re,ie+8,xe,80,D?"#93243c":"#ac5229",42),V(re,ie,xe,80,D?"#ff3e42":"#ffc644",42),V(re,ie-30,xe-74,6,"#ffffff82"),k(q,re,ie,D?36:29)}function fe(q){q.naturalWidth&&I.drawImage(q,-S/y,-E/y,innerWidth/y,innerHeight/y)}function le(q,re,ie,xe){const[D,w,G,K]=Ol[q];N(q,re,ie,xe*Math.min(1,(G-D)/(K-w)))}const we=92,Y=92,Q=({x:q,y:re})=>({col:Math.round((q-600)/we),row:Math.round((re-331)/Y)}),ve=[16,17,64,65,66,74,67,0,72,0,73,75],be=()=>ve[c];function ye(q,re,ie,xe=0,D=!1,w=0,G=0){I.save(),I.translate(q,re),I.rotate(xe),I.scale(ie,ie);const K=B.mishap==="cold"?1-.65*G:1,ne=G>0,Z=u.filter(ue=>!D&&ue===O?.source?!1:!B.arrived||w<=.67?!0:!(c===4&&[Ke.Gift,Ke.Bear].includes(ue.kind)||[9,11].includes(c)&&ue.kind===Ke.Satellite));if(!D){const ue=O&&O.pos.y<590?Q(O.pos):void 0,oe=ue&&O&&Z.length<20?Pc(Z,O.kind,ue.col,ue.row):void 0;for(const me of Z.length>=20?[]:Rc(Z)){const _e=me.col*we,ce=me.row*Y;me.col===oe?.col&&me.row===oe.row?V(_e,ce,91,88,"#ffec70ea",19):(V(_e,ce,O?63:36,O?63:36,O?"#ffffff99":"#ffffff53",19),k("+",_e,ce,O?29:19,"#fff6b8"))}}function Ee(ue){const oe=B.arrived&&c===9&&ue.kind===Ke.Booster?zt((w-.45)*3)**2:0;return{a:ue.col*we+Math.sign(ue.col)*oe*150,b:ue.row*Y*K+oe*1100,detached:oe}}const ae=[{a:0,b:0}],Se=Z.map(Ee).filter(ue=>!ue.detached);for(;Se.length;){let ue=1/0,oe=0,me=ae[0];for(const ce of ae)Se.forEach((de,Fe)=>{const H=(ce.a-de.a)**2+(ce.b-de.b)**2;H<ue&&(ue=H,oe=Fe,me=ce)});const _e=Se.splice(oe,1)[0];for(const[ce,de]of[["#7c3d20",24],["#ffb32a",17],["#ffe28b",6]])I.strokeStyle=ce,I.lineWidth=de,I.beginPath(),I.moveTo(me.a,me.b),I.lineTo(_e.a,_e.b),I.stroke();ae.push(_e)}le(be(),0,0,99);for(const ue of Z){const{a:oe,b:me}=Ee(ue),_e=ue.kind;D||F.push({piece:ue,x:q+oe*ie,y:re+me*ie,w:95*ie,h:91*ie}),I.save(),I.translate(oe,me),D&&[Ke.Booster,Ke.Engine,Ke.Jet,Ke.Crystal].includes(_e)&&(ne?le(76,0,51+G*82,75*(1-G)):N(7,0,70,44,74+Math.sin(50*A)*18)),D&&[Ke.Prop,Ke.Fan,Ke.Turbine].includes(_e)&&!ne&&I.rotate(A*18),_e===Ke.Rotor&&!ne&&I.scale(.22+.78*Math.abs(Math.cos(A*(D?21:2))),1),[Ke.Blimp,Ke.Envelope,Ke.Balloon].includes(_e)&&(I.rotate(Math.sin(A*3+ue.col)*.09),ne&&I.scale(1.05,1-.84*G)),_e===Ke.Heat&&ne&&I.scale(1,1-.8*G),[Ke.Wing,Ke.Fin,Ke.Sweep,Ke.Solar].includes(_e)&&ue.col>0&&I.scale(-1,1);const ce=[Ke.Rotor,Ke.Blimp,Ke.Wing,Ke.Sweep].includes(_e),de=!Z.some(Fe=>Fe!==ue&&Fe.row===ue.row&&Math.abs(Fe.col-ue.col)===1);le(kt[_e].pic,0,0,ce&&de&&ue.row!==0?170:ce?108:94),I.restore()}I.restore()}let Ie=0;function We(){return[...Jn.map((re,ie)=>({x:215+ie%4*175,y:185+Math.floor(ie/4)*176,i:ie})),{x:951,y:173,i:Ht}]}function z(q){const re=(ie,xe,D,w)=>Math.abs(ie-q.x)<D&&Math.abs(xe-q.y)<w;for(const{x:ie,y:xe,i:D}of We())if(re(ie,xe,D===Ht?134:80,79)){D<=a||D===Ht?t(3,D):e(490,320);return}if(re(953,615,124,39)&&h.length>4){Ie=(Ie+1)%Math.ceil(h.length/4);return}for(let ie=0;ie<4;ie++){const xe=h[ie+Ie*4];if(xe&&re(882+ie%2*137,365+Math.floor(ie/2)*139,65,66)){kn("crazy",xe),t(3,Ht);return}}b=!1}function je(){V(600,375,2400,1800,"#1d1b3dc9"),V(600,375,1040,616,"#24365b",50),k("×",1080,99,40);for(const{x:q,y:re,i:ie}of We()){const xe=ie>a&&ie!==Ht;I.globalAlpha=xe?.45:1,V(q,re,ie===Ht?268:156,148,ie===s?"#ffcd49":"#fff1c8"),ie===Ht?(le(47,q-52,re-16,82),le(32,q+46,re-17,83),k("Crazy Workshop",q,re+46,24)):(le(16+ie,q,re,124),k(ie+1,q-54,re-50,25),ie<a&&le(60,q+53,re+47,49)),I.globalAlpha=1}k("Favorites",950,278,27,"#ffbfc3"),h.slice(Ie*4,Ie*4+4).forEach((q,re)=>{const ie=882+re%2*137,xe=365+Math.floor(re/2)*139;V(ie,xe,126,126,"#ace7ff"),le(ve[q.base],ie,xe-11,45);for(const D of q.ship)le(kt[D.kind].pic,ie+D.col*16,xe-11+D.row*16,18);q.ship.slice(0,4).forEach((D,w)=>le(kt[D.kind].pic,ie-43+w*29,xe+42,30))}),h.length||le(28,950,427,100),h.length>4&&k("More  ›",953,615,28)}function Be(){if(b){je();return}if(F.length=0,V(188,180,120,105,l()>=0?"#ffc943":"#233458eb"),le(28,188,177,76),k(l()>=0?"✓":"+",227,206,33),i&&(V(1050,260,223,174),le(be(),1028,260,112),k("›",1130,260,52)),ye(600,331,1+.04*Math.max(0,1-(A-_)*5)),ee("Clear",154,505,184),ee("Launch!",1050,505,226,!0),V(982,44,157,64),k("Trips ▾",982,44,28),k(r?.name??"Crazy Workshop",600,45,36,"#ffec85"),r){V(1050,256,224,266),le(r.goal,1050,203,134),V(1050,296,184,22,"#14223d");const q=180*zt(B.power/B.target);q&&V(960+q/2,296,q,18,"#8df059"),r.bring.forEach((re,ie)=>{const xe=1050+(ie-(r.bring.length-1)/2)*Math.min(58,200/r.bring.length),D=u.filter(w=>w.kind===re).length>r.bring.slice(0,ie).filter(w=>w===re).length;V(xe,347,49,49,D?"#83ef81":"#fff3d8",14),le(kt[re].pic,xe,347,42)}),B.arrived&&le(60,1135,134,74),B.mishap==="spin"&&k(B.lean>0?"←":"→",1050,202,68,"#ffde53")}M().forEach((q,re)=>{const ie=R(re),xe=!B.arrived&&B.hint===q&&(s<3||x||Math.floor(A-_)>10);V(ie,674,135,130,"#743826"),V(ie,666,135,130,xe?"#ffd43c":"#fff2cd"),xe&&V(ie,666,121,116,"#fff9cb"),le(kt[q].pic,ie,664,101+(xe?Math.sin(A*5)*7:0));const D=u.filter(w=>w.kind===q).length;D&&k(D,ie+46,711,29)}),p>1&&ee("›",1140,665,92),O&&(I.globalAlpha=.78,le(kt[O.kind].pic,O.pos.x,O.pos.y-27,105),I.globalAlpha=1)}function Le(q,re){const ie=re==="dry",xe=re==="cold",D=re==="spin"||re==="loop",w=re==="spring",G=zt(q/1.1),K=zt((q-1.1)/1.35),ne=Math.max(0,q-2.45),Z=Math.sin(G*Math.PI/2)*(1-K**2),Ee=Math.abs(Math.sin(ne*10))*Math.exp(-ne*3),ae=Math.sign(B.lean)||1,Se=600+(D?ae*155*Math.sin(q*5)*Z:xe?65*Math.sin(13*q)*Z:0),ue=D?ae*(Math.PI*4.5)*(1-(1-K)**2)+ae*G*Math.PI*.5:xe?Math.sin(q*19)*.22*Z+K*.2:ie?Math.sin(q*25)*.12*Z:ae*(K*Math.PI*.46+.17*Math.sin(10*q)*Z),me=525-.76*(Math.max(0,...u.map(ce=>ce.col*we*Math.sin(ue)+ce.row*Y*Math.cos(ue)*(xe?1-.65*K:1)))+47),_e=(1-K*K)*(360-(w?56:148)*Math.sin(G*Math.PI/2))+K*K*me-Ee*92;if(fe(ea),ie){le(2,976,182,89),V(976,251,178,38);const ce=164*(1-G);if(ce>0&&V(894+ce/2,251,ce,25,G>.6?"#ff5444":"#9beb50"),K>0){const de=Math.min(0,...u.map(H=>H.row))*Y*.76,Fe=Math.max(156,_e+de-116);if(N(14,Se,Fe,218,162),K<.52)for(let H=0;H<5;H++)le(76,Se+(H-2)*K*168,_e+95+K*146,85*(1-K*1.9))}}if(w||K>.74){const ce=54+Z*62+Ee*39;N(w?77:78,600,579-ce/2,186,ce)}if(xe&&K>0&&K<1)for(let ce=0;ce<8;ce++){const de=(K*2+ce/8)%1;le(76,Se+Math.sin(ce*12)*de*210,_e-87-de*134,57*(1-de))}if(ye(Se,_e,.76,ue,!0,0,K),K>0){if(!ie)for(let ce=0;ce<3;ce++){const de=A*5+ce*2.094;le(ce===1?79:60,Se+116*Math.cos(de),_e-154+Math.sin(de)*31,57)}k(ie?"Pffft!":xe?"Fffffff…":D?"Whoooa!":w?"Boing!":"Plop!",600,76,51,"#ffec85")}ne&&(x||(x=!0,e(96,550),e(460,136,.18),e(239,550,.4)),V(982,429,183,129),B.hint!==void 0&&u.length<20?(k("+",934,430,54),le(kt[B.hint].pic,1017,429,90)):re==="spin"?k(ae>0?"←":"→",982,425,80,"#ffdb54"):k("−",982,425,80),ee("↻  Build again",600,641,278))}function Re(q){if(B.mishap)return Le(q,B.mishap);const re=B.arrived,ie=B.power/B.target,xe=ie?zt(3.2/Math.sqrt(Math.max(1,ie)),1.45,3.2):1.15,D=zt(q/xe),w=D*D*(3-2*D),G=q-xe,K=zt(ie)*w,ne=innerWidth/y,Z=innerHeight/y,Ee=Math.max(Z*1.8,ne*1.5);Nl.naturalWidth&&I.drawImage(Nl,-S/y,-E/y-(Ee-Z)*(1-K*(i?.99:c<7?.22:.88)),ne,Ee),I.save(),I.globalAlpha=1-zt(K*6),fe(ea),I.restore();const ae=Math.sin(D*Math.PI),Se=(...te)=>u.some(he=>te.includes(he.kind)),ue=i?Se(Ke.Wing,Ke.Sweep,Ke.Jet,Ke.Prop):[3,4,5,6,11].includes(c),oe=i?Se(Ke.Engine,Ke.Booster,Ke.Crystal):[7,9,10].includes(c),me=ue?600-357*ae+64*w:oe?600:600-240*ae+60*w,_e=340-84*K-(oe?48:ue?53:87)*ae+Math.sin(A*4)*10;if(ue)for(let te=0;te<5;te++)N(8,(te*351+1800-w*1720)%1750-240,410+te*43,190);if(oe)for(let te=0;te<7;te++)le(60,110+te*164,(te*189+w*1300)%950-110,49);const ce=960+(1-w)*550;if(i)le(8,ce,395,222);else if(c===0){N(48,ce-350,540,290);for(let te=0;te<3;te++)N(62,ce-580+te*209,385-te*56-(ie>=3?w**6*520:0),84)}else if(c===2||c===8){N(c===2?50:54,ce,493,263);const te=u.find(Te=>Te.kind===Ke.Hook),he=re?zt((D-.73)*4):0;N(c===2?49:58,ce+(me+.86*(te?.col??0)*we-ce)*he,328+(_e+.86*(te?.row??0)*Y+66-328)*he-Math.sin(he*Math.PI)*56,94)}else c===9||c===11?(N(c===9?10:57,ce,c===9?414:252,242),c===11&&re&&G>0&&le(13,ce,252,zt(G*2)*224)):r&&N(r.goal,ce,[3,4,5].includes(c)?422:243,235);if(re&&[4,9,11].includes(c)&&w>.67){const te=(w-.67)/.33,he=me+(960-me)*te,Te=_e+((c===4?309:147)-_e)*te-96*Math.sin(te*Math.PI);c===4?(le(29,he-41,Te,83),le(31,he+41,Te,83)):le(55,he,Te,125)}const de=B.lean,Fe=ue?-.24*Math.sin(2*D*Math.PI):Math.sin(A*(c<2?3:8))*(ie<1?.23:.07),H=i&&Math.abs(de)>2?w*Math.PI*2:zt(de,-3,3)*.06*ae;if(ye(me,_e,oe?.74:.86,Fe+H,!0,w),!(G<0)){if(x||(x=!0,re&&s>=a&&(a=s+1,kn("flown",a)),(re?[392,494,587,784]:[440,330]).forEach((te,he)=>e(te,te,.11*he))),re){for(let te=0;te<48;te++){const he=te*2.4,Te=120+te%7*54;le(60,600+Math.cos(he)*Te,290+Math.sin(he)*Te+G*310,18+te%24)}k(r.name+"!",600,539,44,"#ffec85")}else B.hint!==void 0&&(V(600,514,152,91),k("+",565,514,46),le(kt[B.hint].pic,626,514,77));ee("↻  Build again",re?440:600,641,278),re&&ee(s===Ht-1?"Workshop ›":"Next trip ›",763,641,280),re&&le(s===Ht-1?47:17+s,781,592,64)}}let $e=performance.now();return{frame(q){const re=Math.min(.09,(q-$e)/1e3);$e=q,A+=re;const ie=Math.min(2,devicePixelRatio);(C.width!==Math.round(innerWidth*ie)||C.height!==Math.round(innerHeight*ie))&&(C.width=Math.round(innerWidth*ie),C.height=Math.round(innerHeight*ie)),y=Math.min(innerWidth/1200,innerHeight/750),S=(innerWidth-1200*y)/2,E=(innerHeight-750*y)/2,I.setTransform(y*ie,0,0,y*ie,S*ie,E*ie),T<0?(fe(ea),Be()):Re(A-T)},stop(){C.remove()}}}let An;const Oi=new Jm({antialias:!0,alpha:!0}),go=Oi.domElement;document.body.prepend(go);function Ic(){Oi.setPixelRatio(Math.min(devicePixelRatio,2)),Oi.setSize(innerWidth,innerHeight)}Ic();window.onresize=Ic;const er=document.querySelector("header"),ps=document.querySelector("nav"),ta=document.querySelector("footer");window.self!==window.top&&(ps.style.left="108px");let Kn;function Qr(s,e,t=0){if(!Kn)return;const i=Kn.createOscillator(),r=Kn.createGain(),n=Kn.currentTime+t;i.type="triangle",i.frequency.setValueAtTime(s,n),i.frequency.exponentialRampToValueAtTime(e,n+.19),r.gain.setValueAtTime(.14,n),r.gain.exponentialRampToValueAtTime(.001,n+.31),i.connect(r).connect(Kn.destination),i.start(n),i.stop(n+.32)}let vo=-1,Lc=0,Qa=!1,xo;function ni(s,e=s===1?m0():s===2?c0():s===3?z0():0){if(An?.stop(),An=void 0,go.style.visibility=s>=0&&s!==2?"hidden":"visible",vo=s,Lc=e,Qa=!1,xo=void 0,er.hidden=s>=0,ps.hidden=s<0,ta.replaceChildren(),ta.classList.toggle("top",s<3),s<0){document.body.style.background="",er.style.transform="";return}if(s===3){An=H0(e,Qr,ni);return}const t=[5,Di.length,Pi.length][s];for(let i=0;i<t;i++){const r=document.createElement("i");i<=e&&(r.style.background="#ffce31"),ta.append(r)}if(s===0||s===1){An=(s===0?w0:g0)(e,Qr,ni);return}if(s===2){An=f0(e,Qr,ni,Oi);return}}ps.children[0].addEventListener("click",()=>ni(-1));ps.children[1].addEventListener("click",()=>ni(vo,Lc));go.onpointerdown=s=>{if(!(An||Qa||!s.isPrimary)&&(Kn??=new AudioContext,Kn.resume(),vo<0)){const e=er.getBoundingClientRect(),t=(s.clientX-e.left)/e.width,i=(s.clientY-e.top)/e.height;if(i<.15||i>1||t<.06||t>.94)return;const r=(t>.5?1:0)+(i>.53?2:0);er.style.transformOrigin=t*100+"% "+i*100+"%",Qa=!0,Qr(250,780);const n=performance.now();xo=a=>{const o=Math.min(1,(a-n)/400)**2;er.style.transform="scale("+(1+o*1.25)+")",o===1&&ni(r)}}};ni(-1);Oi.setAnimationLoop(()=>{const s=performance.now();An?An.frame(s):(Oi.clear(),xo?.(s))});
