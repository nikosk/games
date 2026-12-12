(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const n of r)if(n.type==="childList")for(const o of n.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const n={};return r.integrity&&(n.integrity=r.integrity),r.referrerPolicy&&(n.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?n.credentials="include":r.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(r){if(r.ep)return;r.ep=!0;const n=t(r);fetch(r.href,n)}})();function ol(s,e,t,i,r){const n=document.createElement("dialog");n.className="ponds",n.innerHTML='<form method="dialog"><button aria-label="Close">×</button></form><strong></strong><section></section>',n.querySelector("strong").textContent="Choose a "+s.toLowerCase(),t===8&&(n.querySelector("section").style.gridTemplateColumns="repeat(4,1fr)");for(let a=0;a<t;a++){const f=document.createElement("button");f.textContent=String(a+1),a===e&&f.setAttribute("aria-current","true"),f.onclick=()=>i(a),n.querySelector("section").append(f)}document.body.append(n);const o=document.createElement("button");return o.className="choose",o.textContent=s+" "+(e+1)+" ▾",o.onclick=()=>{r(),n.showModal()},document.body.append(o),{get open(){return n.open},remove(){n.remove(),o.remove()}}}const Pa="180",cc=0,to=1,fc=2,ll=1,uc=2,cn=3,wn=0,Tt=1,Ht=2,En=0,yi=1,no=2,io=3,ro=4,hc=5,zn=100,dc=101,pc=102,mc=103,gc=104,vc=200,xc=201,_c=202,Mc=203,Os=204,Bs=205,Sc=206,yc=207,Ec=208,Tc=209,Ac=210,wc=211,bc=212,Rc=213,Cc=214,zs=0,Hs=1,Vs=2,bi=3,ks=4,Gs=5,Ws=6,Xs=7,cl=0,Pc=1,Dc=2,Tn=0,Lc=1,Ic=2,Uc=3,Nc=4,Fc=5,Oc=6,Bc=7,fl=300,Ri=301,Ci=302,Ys=303,qs=304,Wr=306,Ks=1e3,Gn=1001,$s=1002,Gt=1003,zc=1004,or=1005,Vt=1006,Qr=1007,Wn=1008,Qt=1009,ul=1010,hl=1011,Zi=1012,Da=1013,Kn=1014,un=1015,nr=1016,La=1017,Ia=1018,Ji=1020,dl=35902,pl=35899,ml=1021,gl=1022,kt=1023,ji=1026,Qi=1027,vl=1028,Ua=1029,xl=1030,Na=1031,Fa=1033,Dr=33776,Lr=33777,Ir=33778,Ur=33779,Zs=35840,Js=35841,js=35842,Qs=35843,ea=36196,ta=37492,na=37496,ia=37808,ra=37809,sa=37810,aa=37811,oa=37812,la=37813,ca=37814,fa=37815,ua=37816,ha=37817,da=37818,pa=37819,ma=37820,ga=37821,va=36492,xa=36494,_a=36495,Ma=36283,Sa=36284,ya=36285,Ea=36286,Hc=3200,Vc=3201,_l=0,kc=1,Mn="",St="srgb",Pi="srgb-linear",Br="linear",je="srgb",ti=7680,so=519,Gc=512,Wc=513,Xc=514,Ml=515,Yc=516,qc=517,Kc=518,$c=519,Ta=35044,ao="300 es",Jt=2e3,zr=2001;class Ui{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const n=r.indexOf(t);n!==-1&&r.splice(n,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let n=0,o=r.length;n<o;n++)r[n].call(this,e);e.target=null}}}const mt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],es=Math.PI/180,Aa=180/Math.PI;function An(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mt[s&255]+mt[s>>8&255]+mt[s>>16&255]+mt[s>>24&255]+"-"+mt[e&255]+mt[e>>8&255]+"-"+mt[e>>16&15|64]+mt[e>>24&255]+"-"+mt[t&63|128]+mt[t>>8&255]+"-"+mt[t>>16&255]+mt[t>>24&255]+mt[i&255]+mt[i>>8&255]+mt[i>>16&255]+mt[i>>24&255]).toLowerCase()}function Ge(s,e,t){return Math.max(e,Math.min(t,s))}function Zc(s,e){return(s%e+e)%e}function ts(s,e,t){return(1-t)*s+t*e}function $t(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Qe(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Ve{constructor(e=0,t=0){Ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),n=this.x-e.x,o=this.y-e.y;return this.x=n*i-o*r+e.x,this.y=n*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ir{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,n,o,a){let f=i[r+0],u=i[r+1],c=i[r+2],d=i[r+3];const h=n[o+0],l=n[o+1],m=n[o+2],g=n[o+3];if(a===0){e[t+0]=f,e[t+1]=u,e[t+2]=c,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=l,e[t+2]=m,e[t+3]=g;return}if(d!==g||f!==h||u!==l||c!==m){let p=1-a;const v=f*h+u*l+c*m+d*g,T=v>=0?1:-1,w=1-v*v;if(w>Number.EPSILON){const x=Math.sqrt(w),y=Math.atan2(x,v*T);p=Math.sin(p*y)/x,a=Math.sin(a*y)/x}const A=a*T;if(f=f*p+h*A,u=u*p+l*A,c=c*p+m*A,d=d*p+g*A,p===1-a){const x=1/Math.sqrt(f*f+u*u+c*c+d*d);f*=x,u*=x,c*=x,d*=x}}e[t]=f,e[t+1]=u,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,n,o){const a=i[r],f=i[r+1],u=i[r+2],c=i[r+3],d=n[o],h=n[o+1],l=n[o+2],m=n[o+3];return e[t]=a*m+c*d+f*l-u*h,e[t+1]=f*m+c*h+u*d-a*l,e[t+2]=u*m+c*l+a*h-f*d,e[t+3]=c*m-a*d-f*h-u*l,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,n=e._z,o=e._order,a=Math.cos,f=Math.sin,u=a(i/2),c=a(r/2),d=a(n/2),h=f(i/2),l=f(r/2),m=f(n/2);switch(o){case"XYZ":this._x=h*c*d+u*l*m,this._y=u*l*d-h*c*m,this._z=u*c*m+h*l*d,this._w=u*c*d-h*l*m;break;case"YXZ":this._x=h*c*d+u*l*m,this._y=u*l*d-h*c*m,this._z=u*c*m-h*l*d,this._w=u*c*d+h*l*m;break;case"ZXY":this._x=h*c*d-u*l*m,this._y=u*l*d+h*c*m,this._z=u*c*m+h*l*d,this._w=u*c*d-h*l*m;break;case"ZYX":this._x=h*c*d-u*l*m,this._y=u*l*d+h*c*m,this._z=u*c*m-h*l*d,this._w=u*c*d+h*l*m;break;case"YZX":this._x=h*c*d+u*l*m,this._y=u*l*d+h*c*m,this._z=u*c*m-h*l*d,this._w=u*c*d-h*l*m;break;case"XZY":this._x=h*c*d-u*l*m,this._y=u*l*d-h*c*m,this._z=u*c*m+h*l*d,this._w=u*c*d+h*l*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],n=t[8],o=t[1],a=t[5],f=t[9],u=t[2],c=t[6],d=t[10],h=i+a+d;if(h>0){const l=.5/Math.sqrt(h+1);this._w=.25/l,this._x=(c-f)*l,this._y=(n-u)*l,this._z=(o-r)*l}else if(i>a&&i>d){const l=2*Math.sqrt(1+i-a-d);this._w=(c-f)/l,this._x=.25*l,this._y=(r+o)/l,this._z=(n+u)/l}else if(a>d){const l=2*Math.sqrt(1+a-i-d);this._w=(n-u)/l,this._x=(r+o)/l,this._y=.25*l,this._z=(f+c)/l}else{const l=2*Math.sqrt(1+d-i-a);this._w=(o-r)/l,this._x=(n+u)/l,this._y=(f+c)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,n=e._z,o=e._w,a=t._x,f=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-n*f,this._y=r*c+o*f+n*a-i*u,this._z=n*c+o*u+i*f-r*a,this._w=o*c-i*a-r*f-n*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,n=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+n*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=n,this;const f=1-a*a;if(f<=Number.EPSILON){const l=1-t;return this._w=l*o+t*this._w,this._x=l*i+t*this._x,this._y=l*r+t*this._y,this._z=l*n+t*this._z,this.normalize(),this}const u=Math.sqrt(f),c=Math.atan2(u,a),d=Math.sin((1-t)*c)/u,h=Math.sin(t*c)/u;return this._w=o*d+this._w*h,this._x=i*d+this._x*h,this._y=r*d+this._y*h,this._z=n*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Y{constructor(e=0,t=0,i=0){Y.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6]*r,this.y=n[1]*t+n[4]*i+n[7]*r,this.z=n[2]*t+n[5]*i+n[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,n=e.elements,o=1/(n[3]*t+n[7]*i+n[11]*r+n[15]);return this.x=(n[0]*t+n[4]*i+n[8]*r+n[12])*o,this.y=(n[1]*t+n[5]*i+n[9]*r+n[13])*o,this.z=(n[2]*t+n[6]*i+n[10]*r+n[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,n=e.x,o=e.y,a=e.z,f=e.w,u=2*(o*r-a*i),c=2*(a*t-n*r),d=2*(n*i-o*t);return this.x=t+f*u+o*d-a*c,this.y=i+f*c+a*u-n*d,this.z=r+f*d+n*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*r,this.y=n[1]*t+n[5]*i+n[9]*r,this.z=n[2]*t+n[6]*i+n[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,n=e.z,o=t.x,a=t.y,f=t.z;return this.x=r*f-n*a,this.y=n*o-i*f,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ns.copy(this).projectOnVector(e),this.sub(ns)}reflect(e){return this.sub(ns.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ns=new Y,oo=new ir;class ze{constructor(e,t,i,r,n,o,a,f,u){ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,n,o,a,f,u)}set(e,t,i,r,n,o,a,f,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=n,c[5]=f,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,n=this.elements,o=i[0],a=i[3],f=i[6],u=i[1],c=i[4],d=i[7],h=i[2],l=i[5],m=i[8],g=r[0],p=r[3],v=r[6],T=r[1],w=r[4],A=r[7],x=r[2],y=r[5],S=r[8];return n[0]=o*g+a*T+f*x,n[3]=o*p+a*w+f*y,n[6]=o*v+a*A+f*S,n[1]=u*g+c*T+d*x,n[4]=u*p+c*w+d*y,n[7]=u*v+c*A+d*S,n[2]=h*g+l*T+m*x,n[5]=h*p+l*w+m*y,n[8]=h*v+l*A+m*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],o=e[4],a=e[5],f=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*n*c+i*a*f+r*n*u-r*o*f}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],o=e[4],a=e[5],f=e[6],u=e[7],c=e[8],d=c*o-a*u,h=a*f-c*n,l=u*n-o*f,m=t*d+i*h+r*l;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/m;return e[0]=d*g,e[1]=(r*u-c*i)*g,e[2]=(a*i-r*o)*g,e[3]=h*g,e[4]=(c*t-r*f)*g,e[5]=(r*n-a*t)*g,e[6]=l*g,e[7]=(i*f-u*t)*g,e[8]=(o*t-i*n)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,n,o,a){const f=Math.cos(n),u=Math.sin(n);return this.set(i*f,i*u,-i*(f*o+u*a)+o+e,-r*u,r*f,-r*(-u*o+f*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(is.makeScale(e,t)),this}rotate(e){return this.premultiply(is.makeRotation(-e)),this}translate(e,t){return this.premultiply(is.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const is=new ze;function Sl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function er(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Jc(){const s=er("canvas");return s.style.display="block",s}const lo={};function tr(s){s in lo||(lo[s]=!0,console.warn(s))}function jc(s,e,t){return new Promise(function(i,r){function n(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:r();break;case s.TIMEOUT_EXPIRED:setTimeout(n,t);break;default:i()}}setTimeout(n,t)})}const co=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fo=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qc(){const s={enabled:!0,workingColorSpace:Pi,spaces:{},convert:function(r,n,o){return this.enabled===!1||n===o||!n||!o||(this.spaces[n].transfer===je&&(r.r=hn(r.r),r.g=hn(r.g),r.b=hn(r.b)),this.spaces[n].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[n].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===je&&(r.r=Ei(r.r),r.g=Ei(r.g),r.b=Ei(r.b))),r},workingToColorSpace:function(r,n){return this.convert(r,this.workingColorSpace,n)},colorSpaceToWorking:function(r,n){return this.convert(r,n,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Mn?Br:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,n=this.workingColorSpace){return r.fromArray(this.spaces[n].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,n,o){return r.copy(this.spaces[n].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,n){return tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(r,n)},toWorkingColorSpace:function(r,n){return tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(r,n)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Pi]:{primaries:e,whitePoint:i,transfer:Br,toXYZ:co,fromXYZ:fo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:St},outputColorSpaceConfig:{drawingBufferColorSpace:St}},[St]:{primaries:e,whitePoint:i,transfer:je,toXYZ:co,fromXYZ:fo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:St}}}),s}const qe=Qc();function hn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ei(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ni;class ef{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ni===void 0&&(ni=er("canvas")),ni.width=e.width,ni.height=e.height;const r=ni.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ni}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=er("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),n=r.data;for(let o=0;o<n.length;o++)n[o]=hn(n[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hn(t[i]/255)*255):t[i]=hn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let tf=0;class Oa{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=An(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let n;if(Array.isArray(r)){n=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?n.push(rs(r[o].image)):n.push(rs(r[o]))}else n=rs(r);i.url=n}return t||(e.images[this.uuid]=i),i}}function rs(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ef.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nf=0;const ss=new Y;class vt extends Ui{constructor(e=vt.DEFAULT_IMAGE,t=vt.DEFAULT_MAPPING,i=Gn,r=Gn,n=Vt,o=Wn,a=kt,f=Qt,u=vt.DEFAULT_ANISOTROPY,c=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=An(),this.name="",this.source=new Oa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=n,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=f,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ss).x}get height(){return this.source.getSize(ss).y}get depth(){return this.source.getSize(ss).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ks:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case $s:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ks:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case $s:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}vt.DEFAULT_IMAGE=null;vt.DEFAULT_MAPPING=fl;vt.DEFAULT_ANISOTROPY=1;class lt{constructor(e=0,t=0,i=0,r=1){lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,n=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*n,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*n,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*n,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,n;const f=e.elements,u=f[0],c=f[4],d=f[8],h=f[1],l=f[5],m=f[9],g=f[2],p=f[6],v=f[10];if(Math.abs(c-h)<.01&&Math.abs(d-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+h)<.1&&Math.abs(d+g)<.1&&Math.abs(m+p)<.1&&Math.abs(u+l+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(u+1)/2,A=(l+1)/2,x=(v+1)/2,y=(c+h)/4,S=(d+g)/4,E=(m+p)/4;return w>A&&w>x?w<.01?(i=0,r=.707106781,n=.707106781):(i=Math.sqrt(w),r=y/i,n=S/i):A>x?A<.01?(i=.707106781,r=0,n=.707106781):(r=Math.sqrt(A),i=y/r,n=E/r):x<.01?(i=.707106781,r=.707106781,n=0):(n=Math.sqrt(x),i=S/n,r=E/n),this.set(i,r,n,t),this}let T=Math.sqrt((p-m)*(p-m)+(d-g)*(d-g)+(h-c)*(h-c));return Math.abs(T)<.001&&(T=1),this.x=(p-m)/T,this.y=(d-g)/T,this.z=(h-c)/T,this.w=Math.acos((u+l+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rf extends Ui{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);const r={width:e,height:t,depth:i.depth},n=new vt(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=n.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,n=this.textures.length;r<n;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Oa(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $n extends rf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class yl extends vt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class sf extends vt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rr{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ft.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ft.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ft.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const n=i.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=n.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ft):Ft.fromBufferAttribute(n,o),Ft.applyMatrix4(e.matrixWorld),this.expandByPoint(Ft);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lr.copy(i.boundingBox)),lr.applyMatrix4(e.matrixWorld),this.union(lr)}const r=e.children;for(let n=0,o=r.length;n<o;n++)this.expandByObject(r[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ft),Ft.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zi),cr.subVectors(this.max,zi),ii.subVectors(e.a,zi),ri.subVectors(e.b,zi),si.subVectors(e.c,zi),dn.subVectors(ri,ii),pn.subVectors(si,ri),Pn.subVectors(ii,si);let t=[0,-dn.z,dn.y,0,-pn.z,pn.y,0,-Pn.z,Pn.y,dn.z,0,-dn.x,pn.z,0,-pn.x,Pn.z,0,-Pn.x,-dn.y,dn.x,0,-pn.y,pn.x,0,-Pn.y,Pn.x,0];return!as(t,ii,ri,si,cr)||(t=[1,0,0,0,1,0,0,0,1],!as(t,ii,ri,si,cr))?!1:(fr.crossVectors(dn,pn),t=[fr.x,fr.y,fr.z],as(t,ii,ri,si,cr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ft).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ft).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const rn=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Ft=new Y,lr=new rr,ii=new Y,ri=new Y,si=new Y,dn=new Y,pn=new Y,Pn=new Y,zi=new Y,cr=new Y,fr=new Y,Dn=new Y;function as(s,e,t,i,r){for(let n=0,o=s.length-3;n<=o;n+=3){Dn.fromArray(s,n);const a=r.x*Math.abs(Dn.x)+r.y*Math.abs(Dn.y)+r.z*Math.abs(Dn.z),f=e.dot(Dn),u=t.dot(Dn),c=i.dot(Dn);if(Math.max(-Math.max(f,u,c),Math.min(f,u,c))>a)return!1}return!0}const af=new rr,Hi=new Y,os=new Y;class Ba{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):af.setFromPoints(e).getCenter(i);let r=0;for(let n=0,o=e.length;n<o;n++)r=Math.max(r,i.distanceToSquared(e[n]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hi.subVectors(e,this.center);const t=Hi.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Hi,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(os.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hi.copy(e.center).add(os)),this.expandByPoint(Hi.copy(e.center).sub(os))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const sn=new Y,ls=new Y,ur=new Y,mn=new Y,cs=new Y,hr=new Y,fs=new Y;class of{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sn.copy(this.origin).addScaledVector(this.direction,t),sn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ls.copy(e).add(t).multiplyScalar(.5),ur.copy(t).sub(e).normalize(),mn.copy(this.origin).sub(ls);const n=e.distanceTo(t)*.5,o=-this.direction.dot(ur),a=mn.dot(this.direction),f=-mn.dot(ur),u=mn.lengthSq(),c=Math.abs(1-o*o);let d,h,l,m;if(c>0)if(d=o*f-a,h=o*a-f,m=n*c,d>=0)if(h>=-m)if(h<=m){const g=1/c;d*=g,h*=g,l=d*(d+o*h+2*a)+h*(o*d+h+2*f)+u}else h=n,d=Math.max(0,-(o*h+a)),l=-d*d+h*(h+2*f)+u;else h=-n,d=Math.max(0,-(o*h+a)),l=-d*d+h*(h+2*f)+u;else h<=-m?(d=Math.max(0,-(-o*n+a)),h=d>0?-n:Math.min(Math.max(-n,-f),n),l=-d*d+h*(h+2*f)+u):h<=m?(d=0,h=Math.min(Math.max(-n,-f),n),l=h*(h+2*f)+u):(d=Math.max(0,-(o*n+a)),h=d>0?n:Math.min(Math.max(-n,-f),n),l=-d*d+h*(h+2*f)+u);else h=o>0?-n:n,d=Math.max(0,-(o*h+a)),l=-d*d+h*(h+2*f)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(ls).addScaledVector(ur,h),l}intersectSphere(e,t){sn.subVectors(e.center,this.origin);const i=sn.dot(this.direction),r=sn.dot(sn)-i*i,n=e.radius*e.radius;if(r>n)return null;const o=Math.sqrt(n-r),a=i-o,f=i+o;return f<0?null:a<0?this.at(f,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,n,o,a,f;const u=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),c>=0?(n=(e.min.y-h.y)*c,o=(e.max.y-h.y)*c):(n=(e.max.y-h.y)*c,o=(e.min.y-h.y)*c),i>o||n>r||((n>i||isNaN(i))&&(i=n),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,f=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,f=(e.min.z-h.z)*d),i>f||a>r)||((a>i||i!==i)&&(i=a),(f<r||r!==r)&&(r=f),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,sn)!==null}intersectTriangle(e,t,i,r,n){cs.subVectors(t,e),hr.subVectors(i,e),fs.crossVectors(cs,hr);let o=this.direction.dot(fs),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;mn.subVectors(this.origin,e);const f=a*this.direction.dot(hr.crossVectors(mn,hr));if(f<0)return null;const u=a*this.direction.dot(cs.cross(mn));if(u<0||f+u>o)return null;const c=-a*mn.dot(fs);return c<0?null:this.at(c/o,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ct{constructor(e,t,i,r,n,o,a,f,u,c,d,h,l,m,g,p){ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,n,o,a,f,u,c,d,h,l,m,g,p)}set(e,t,i,r,n,o,a,f,u,c,d,h,l,m,g,p){const v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=r,v[1]=n,v[5]=o,v[9]=a,v[13]=f,v[2]=u,v[6]=c,v[10]=d,v[14]=h,v[3]=l,v[7]=m,v[11]=g,v[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/ai.setFromMatrixColumn(e,0).length(),n=1/ai.setFromMatrixColumn(e,1).length(),o=1/ai.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*n,t[5]=i[5]*n,t[6]=i[6]*n,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,n=e.z,o=Math.cos(i),a=Math.sin(i),f=Math.cos(r),u=Math.sin(r),c=Math.cos(n),d=Math.sin(n);if(e.order==="XYZ"){const h=o*c,l=o*d,m=a*c,g=a*d;t[0]=f*c,t[4]=-f*d,t[8]=u,t[1]=l+m*u,t[5]=h-g*u,t[9]=-a*f,t[2]=g-h*u,t[6]=m+l*u,t[10]=o*f}else if(e.order==="YXZ"){const h=f*c,l=f*d,m=u*c,g=u*d;t[0]=h+g*a,t[4]=m*a-l,t[8]=o*u,t[1]=o*d,t[5]=o*c,t[9]=-a,t[2]=l*a-m,t[6]=g+h*a,t[10]=o*f}else if(e.order==="ZXY"){const h=f*c,l=f*d,m=u*c,g=u*d;t[0]=h-g*a,t[4]=-o*d,t[8]=m+l*a,t[1]=l+m*a,t[5]=o*c,t[9]=g-h*a,t[2]=-o*u,t[6]=a,t[10]=o*f}else if(e.order==="ZYX"){const h=o*c,l=o*d,m=a*c,g=a*d;t[0]=f*c,t[4]=m*u-l,t[8]=h*u+g,t[1]=f*d,t[5]=g*u+h,t[9]=l*u-m,t[2]=-u,t[6]=a*f,t[10]=o*f}else if(e.order==="YZX"){const h=o*f,l=o*u,m=a*f,g=a*u;t[0]=f*c,t[4]=g-h*d,t[8]=m*d+l,t[1]=d,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=l*d+m,t[10]=h-g*d}else if(e.order==="XZY"){const h=o*f,l=o*u,m=a*f,g=a*u;t[0]=f*c,t[4]=-d,t[8]=u*c,t[1]=h*d+g,t[5]=o*c,t[9]=l*d-m,t[2]=m*d-l,t[6]=a*c,t[10]=g*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lf,e,cf)}lookAt(e,t,i){const r=this.elements;return bt.subVectors(e,t),bt.lengthSq()===0&&(bt.z=1),bt.normalize(),gn.crossVectors(i,bt),gn.lengthSq()===0&&(Math.abs(i.z)===1?bt.x+=1e-4:bt.z+=1e-4,bt.normalize(),gn.crossVectors(i,bt)),gn.normalize(),dr.crossVectors(bt,gn),r[0]=gn.x,r[4]=dr.x,r[8]=bt.x,r[1]=gn.y,r[5]=dr.y,r[9]=bt.y,r[2]=gn.z,r[6]=dr.z,r[10]=bt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,n=this.elements,o=i[0],a=i[4],f=i[8],u=i[12],c=i[1],d=i[5],h=i[9],l=i[13],m=i[2],g=i[6],p=i[10],v=i[14],T=i[3],w=i[7],A=i[11],x=i[15],y=r[0],S=r[4],E=r[8],_=r[12],M=r[1],b=r[5],R=r[9],L=r[13],z=r[2],I=r[6],B=r[10],U=r[14],N=r[3],F=r[7],W=r[11],V=r[15];return n[0]=o*y+a*M+f*z+u*N,n[4]=o*S+a*b+f*I+u*F,n[8]=o*E+a*R+f*B+u*W,n[12]=o*_+a*L+f*U+u*V,n[1]=c*y+d*M+h*z+l*N,n[5]=c*S+d*b+h*I+l*F,n[9]=c*E+d*R+h*B+l*W,n[13]=c*_+d*L+h*U+l*V,n[2]=m*y+g*M+p*z+v*N,n[6]=m*S+g*b+p*I+v*F,n[10]=m*E+g*R+p*B+v*W,n[14]=m*_+g*L+p*U+v*V,n[3]=T*y+w*M+A*z+x*N,n[7]=T*S+w*b+A*I+x*F,n[11]=T*E+w*R+A*B+x*W,n[15]=T*_+w*L+A*U+x*V,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],n=e[12],o=e[1],a=e[5],f=e[9],u=e[13],c=e[2],d=e[6],h=e[10],l=e[14],m=e[3],g=e[7],p=e[11],v=e[15];return m*(+n*f*d-r*u*d-n*a*h+i*u*h+r*a*l-i*f*l)+g*(+t*f*l-t*u*h+n*o*h-r*o*l+r*u*c-n*f*c)+p*(+t*u*d-t*a*l-n*o*d+i*o*l+n*a*c-i*u*c)+v*(-r*a*c-t*f*d+t*a*h+r*o*d-i*o*h+i*f*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],o=e[4],a=e[5],f=e[6],u=e[7],c=e[8],d=e[9],h=e[10],l=e[11],m=e[12],g=e[13],p=e[14],v=e[15],T=d*p*u-g*h*u+g*f*l-a*p*l-d*f*v+a*h*v,w=m*h*u-c*p*u-m*f*l+o*p*l+c*f*v-o*h*v,A=c*g*u-m*d*u+m*a*l-o*g*l-c*a*v+o*d*v,x=m*d*f-c*g*f-m*a*h+o*g*h+c*a*p-o*d*p,y=t*T+i*w+r*A+n*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/y;return e[0]=T*S,e[1]=(g*h*n-d*p*n-g*r*l+i*p*l+d*r*v-i*h*v)*S,e[2]=(a*p*n-g*f*n+g*r*u-i*p*u-a*r*v+i*f*v)*S,e[3]=(d*f*n-a*h*n-d*r*u+i*h*u+a*r*l-i*f*l)*S,e[4]=w*S,e[5]=(c*p*n-m*h*n+m*r*l-t*p*l-c*r*v+t*h*v)*S,e[6]=(m*f*n-o*p*n-m*r*u+t*p*u+o*r*v-t*f*v)*S,e[7]=(o*h*n-c*f*n+c*r*u-t*h*u-o*r*l+t*f*l)*S,e[8]=A*S,e[9]=(m*d*n-c*g*n-m*i*l+t*g*l+c*i*v-t*d*v)*S,e[10]=(o*g*n-m*a*n+m*i*u-t*g*u-o*i*v+t*a*v)*S,e[11]=(c*a*n-o*d*n-c*i*u+t*d*u+o*i*l-t*a*l)*S,e[12]=x*S,e[13]=(c*g*r-m*d*r+m*i*h-t*g*h-c*i*p+t*d*p)*S,e[14]=(m*a*r-o*g*r-m*i*f+t*g*f+o*i*p-t*a*p)*S,e[15]=(o*d*r-c*a*r+c*i*f-t*d*f-o*i*h+t*a*h)*S,this}scale(e){const t=this.elements,i=e.x,r=e.y,n=e.z;return t[0]*=i,t[4]*=r,t[8]*=n,t[1]*=i,t[5]*=r,t[9]*=n,t[2]*=i,t[6]*=r,t[10]*=n,t[3]*=i,t[7]*=r,t[11]*=n,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),n=1-i,o=e.x,a=e.y,f=e.z,u=n*o,c=n*a;return this.set(u*o+i,u*a-r*f,u*f+r*a,0,u*a+r*f,c*a+i,c*f-r*o,0,u*f-r*a,c*f+r*o,n*f*f+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,n,o){return this.set(1,i,n,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,n=t._x,o=t._y,a=t._z,f=t._w,u=n+n,c=o+o,d=a+a,h=n*u,l=n*c,m=n*d,g=o*c,p=o*d,v=a*d,T=f*u,w=f*c,A=f*d,x=i.x,y=i.y,S=i.z;return r[0]=(1-(g+v))*x,r[1]=(l+A)*x,r[2]=(m-w)*x,r[3]=0,r[4]=(l-A)*y,r[5]=(1-(h+v))*y,r[6]=(p+T)*y,r[7]=0,r[8]=(m+w)*S,r[9]=(p-T)*S,r[10]=(1-(h+g))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let n=ai.set(r[0],r[1],r[2]).length();const o=ai.set(r[4],r[5],r[6]).length(),a=ai.set(r[8],r[9],r[10]).length();this.determinant()<0&&(n=-n),e.x=r[12],e.y=r[13],e.z=r[14],Ot.copy(this);const u=1/n,c=1/o,d=1/a;return Ot.elements[0]*=u,Ot.elements[1]*=u,Ot.elements[2]*=u,Ot.elements[4]*=c,Ot.elements[5]*=c,Ot.elements[6]*=c,Ot.elements[8]*=d,Ot.elements[9]*=d,Ot.elements[10]*=d,t.setFromRotationMatrix(Ot),i.x=n,i.y=o,i.z=a,this}makePerspective(e,t,i,r,n,o,a=Jt,f=!1){const u=this.elements,c=2*n/(t-e),d=2*n/(i-r),h=(t+e)/(t-e),l=(i+r)/(i-r);let m,g;if(f)m=n/(o-n),g=o*n/(o-n);else if(a===Jt)m=-(o+n)/(o-n),g=-2*o*n/(o-n);else if(a===zr)m=-o/(o-n),g=-o*n/(o-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=d,u[9]=l,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=g,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,n,o,a=Jt,f=!1){const u=this.elements,c=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),l=-(i+r)/(i-r);let m,g;if(f)m=1/(o-n),g=o/(o-n);else if(a===Jt)m=-2/(o-n),g=-(o+n)/(o-n);else if(a===zr)m=-1/(o-n),g=-n/(o-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=d,u[9]=0,u[13]=l,u[2]=0,u[6]=0,u[10]=m,u[14]=g,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ai=new Y,Ot=new ct,lf=new Y(0,0,0),cf=new Y(1,1,1),gn=new Y,dr=new Y,bt=new Y,uo=new ct,ho=new ir;class en{constructor(e=0,t=0,i=0,r=en.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,n=r[0],o=r[4],a=r[8],f=r[1],u=r[5],c=r[9],d=r[2],h=r[6],l=r[10];switch(t){case"XYZ":this._y=Math.asin(Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,l),this._z=Math.atan2(-o,n)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,l),this._z=Math.atan2(f,u)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,l),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(f,n));break;case"ZYX":this._y=Math.asin(-Ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,l),this._z=Math.atan2(f,n)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Ge(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(a,l));break;case"XZY":this._z=Math.asin(-Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(a,n)):(this._x=Math.atan2(-c,l),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return uo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uo,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ho.setFromEuler(this),this.setFromQuaternion(ho,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}en.DEFAULT_ORDER="XYZ";class El{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ff=0;const po=new Y,oi=new ir,an=new ct,pr=new Y,Vi=new Y,uf=new Y,hf=new ir,mo=new Y(1,0,0),go=new Y(0,1,0),vo=new Y(0,0,1),xo={type:"added"},df={type:"removed"},li={type:"childadded",child:null},us={type:"childremoved",child:null};class pt extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pt.DEFAULT_UP.clone();const e=new Y,t=new en,i=new ir,r=new Y(1,1,1);function n(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(n),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ct},normalMatrix:{value:new ze}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new El,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oi.setFromAxisAngle(e,t),this.quaternion.multiply(oi),this}rotateOnWorldAxis(e,t){return oi.setFromAxisAngle(e,t),this.quaternion.premultiply(oi),this}rotateX(e){return this.rotateOnAxis(mo,e)}rotateY(e){return this.rotateOnAxis(go,e)}rotateZ(e){return this.rotateOnAxis(vo,e)}translateOnAxis(e,t){return po.copy(e).applyQuaternion(this.quaternion),this.position.add(po.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mo,e)}translateY(e){return this.translateOnAxis(go,e)}translateZ(e){return this.translateOnAxis(vo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(an.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?pr.copy(e):pr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Vi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?an.lookAt(Vi,pr,this.up):an.lookAt(pr,Vi,this.up),this.quaternion.setFromRotationMatrix(an),r&&(an.extractRotation(r.matrixWorld),oi.setFromRotationMatrix(an),this.quaternion.premultiply(oi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xo),li.child=e,this.dispatchEvent(li),li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(df),us.child=e,this.dispatchEvent(us),us.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),an.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),an.multiply(e.parent.matrixWorld)),e.applyMatrix4(an),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xo),li.child=e,this.dispatchEvent(li),li.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let n=0,o=r.length;n<o;n++)r[n].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vi,e,uf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vi,hf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let n=0,o=r.length;n<o;n++)r[n].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function n(a,f){return a[f.uuid]===void 0&&(a[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=n(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const f=a.shapes;if(Array.isArray(f))for(let u=0,c=f.length;u<c;u++){const d=f[u];n(e.shapes,d)}else n(e.shapes,f)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let f=0,u=this.material.length;f<u;f++)a.push(n(e.materials,this.material[f]));r.material=a}else r.material=n(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const f=this.animations[a];r.animations.push(n(e.animations,f))}}if(t){const a=o(e.geometries),f=o(e.materials),u=o(e.textures),c=o(e.images),d=o(e.shapes),h=o(e.skeletons),l=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),f.length>0&&(i.materials=f),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),l.length>0&&(i.animations=l),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const f=[];for(const u in a){const c=a[u];delete c.metadata,f.push(c)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}pt.DEFAULT_UP=new Y(0,1,0);pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bt=new Y,on=new Y,hs=new Y,ln=new Y,ci=new Y,fi=new Y,_o=new Y,ds=new Y,ps=new Y,ms=new Y,gs=new lt,vs=new lt,xs=new lt;class Nt{constructor(e=new Y,t=new Y,i=new Y){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Bt.subVectors(e,t),r.cross(Bt);const n=r.lengthSq();return n>0?r.multiplyScalar(1/Math.sqrt(n)):r.set(0,0,0)}static getBarycoord(e,t,i,r,n){Bt.subVectors(r,t),on.subVectors(i,t),hs.subVectors(e,t);const o=Bt.dot(Bt),a=Bt.dot(on),f=Bt.dot(hs),u=on.dot(on),c=on.dot(hs),d=o*u-a*a;if(d===0)return n.set(0,0,0),null;const h=1/d,l=(u*f-a*c)*h,m=(o*c-a*f)*h;return n.set(1-l-m,m,l)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ln)===null?!1:ln.x>=0&&ln.y>=0&&ln.x+ln.y<=1}static getInterpolation(e,t,i,r,n,o,a,f){return this.getBarycoord(e,t,i,r,ln)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(n,ln.x),f.addScaledVector(o,ln.y),f.addScaledVector(a,ln.z),f)}static getInterpolatedAttribute(e,t,i,r,n,o){return gs.setScalar(0),vs.setScalar(0),xs.setScalar(0),gs.fromBufferAttribute(e,t),vs.fromBufferAttribute(e,i),xs.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(gs,n.x),o.addScaledVector(vs,n.y),o.addScaledVector(xs,n.z),o}static isFrontFacing(e,t,i,r){return Bt.subVectors(i,t),on.subVectors(e,t),Bt.cross(on).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bt.subVectors(this.c,this.b),on.subVectors(this.a,this.b),Bt.cross(on).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Nt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Nt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,n){return Nt.getInterpolation(e,this.a,this.b,this.c,t,i,r,n)}containsPoint(e){return Nt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Nt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,n=this.c;let o,a;ci.subVectors(r,i),fi.subVectors(n,i),ds.subVectors(e,i);const f=ci.dot(ds),u=fi.dot(ds);if(f<=0&&u<=0)return t.copy(i);ps.subVectors(e,r);const c=ci.dot(ps),d=fi.dot(ps);if(c>=0&&d<=c)return t.copy(r);const h=f*d-c*u;if(h<=0&&f>=0&&c<=0)return o=f/(f-c),t.copy(i).addScaledVector(ci,o);ms.subVectors(e,n);const l=ci.dot(ms),m=fi.dot(ms);if(m>=0&&l<=m)return t.copy(n);const g=l*u-f*m;if(g<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(i).addScaledVector(fi,a);const p=c*m-l*d;if(p<=0&&d-c>=0&&l-m>=0)return _o.subVectors(n,r),a=(d-c)/(d-c+(l-m)),t.copy(r).addScaledVector(_o,a);const v=1/(p+g+h);return o=g*v,a=h*v,t.copy(i).addScaledVector(ci,o).addScaledVector(fi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Tl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vn={h:0,s:0,l:0},mr={h:0,s:0,l:0};function _s(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Xe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,qe.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=qe.workingColorSpace){if(e=Zc(e,1),t=Ge(t,0,1),i=Ge(i,0,1),t===0)this.r=this.g=this.b=i;else{const n=i<=.5?i*(1+t):i+t-i*t,o=2*i-n;this.r=_s(o,n,e+1/3),this.g=_s(o,n,e),this.b=_s(o,n,e-1/3)}return qe.colorSpaceToWorking(this,r),this}setStyle(e,t=St){function i(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let n;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,t);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const n=r[1],o=n.length;if(o===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(n,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){const i=Tl[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hn(e.r),this.g=hn(e.g),this.b=hn(e.b),this}copyLinearToSRGB(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return qe.workingToColorSpace(gt.copy(this),e),Math.round(Ge(gt.r*255,0,255))*65536+Math.round(Ge(gt.g*255,0,255))*256+Math.round(Ge(gt.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(gt.copy(this),t);const i=gt.r,r=gt.g,n=gt.b,o=Math.max(i,r,n),a=Math.min(i,r,n);let f,u;const c=(a+o)/2;if(a===o)f=0,u=0;else{const d=o-a;switch(u=c<=.5?d/(o+a):d/(2-o-a),o){case i:f=(r-n)/d+(r<n?6:0);break;case r:f=(n-i)/d+2;break;case n:f=(i-r)/d+4;break}f/=6}return e.h=f,e.s=u,e.l=c,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(gt.copy(this),t),e.r=gt.r,e.g=gt.g,e.b=gt.b,e}getStyle(e=St){qe.workingToColorSpace(gt.copy(this),e);const t=gt.r,i=gt.g,r=gt.b;return e!==St?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(vn),this.setHSL(vn.h+e,vn.s+t,vn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(vn),e.getHSL(mr);const i=ts(vn.h,mr.h,t),r=ts(vn.s,mr.s,t),n=ts(vn.l,mr.l,t);return this.setHSL(i,r,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,n=e.elements;return this.r=n[0]*t+n[3]*i+n[6]*r,this.g=n[1]*t+n[4]*i+n[7]*r,this.b=n[2]*t+n[5]*i+n[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gt=new Xe;Xe.NAMES=Tl;let pf=0;class Ni extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=An(),this.name="",this.type="Material",this.blending=yi,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Os,this.blendDst=Bs,this.blendEquation=zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=so,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ti,this.stencilZFail=ti,this.stencilZPass=ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yi&&(i.blending=this.blending),this.side!==wn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Os&&(i.blendSrc=this.blendSrc),this.blendDst!==Bs&&(i.blendDst=this.blendDst),this.blendEquation!==zn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==bi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==so&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ti&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ti&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ti&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(n){const o=[];for(const a in n){const f=n[a];delete f.metadata,o.push(f)}return o}if(t){const n=r(e.textures),o=r(e.images);n.length>0&&(i.textures=n),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let n=0;n!==r;++n)i[n]=t[n].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class jn extends Ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ft=new Y,gr=new Ve;let mf=0;class Wt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ta,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,n=this.itemSize;r<n;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix3(e),this.setXY(t,gr.x,gr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=$t(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Qe(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$t(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$t(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$t(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$t(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),i=Qe(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),i=Qe(i,this.array),r=Qe(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,n){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),i=Qe(i,this.array),r=Qe(r,this.array),n=Qe(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ta&&(e.usage=this.usage),e}}class Al extends Wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class wl extends Wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ct extends Wt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let gf=0;const Lt=new ct,Ms=new pt,ui=new Y,Rt=new rr,ki=new rr,dt=new Y;class tn extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sl(e)?wl:Al)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const n=new ze().getNormalMatrix(e);i.applyNormalMatrix(n),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Lt.makeRotationFromQuaternion(e),this.applyMatrix4(Lt),this}rotateX(e){return Lt.makeRotationX(e),this.applyMatrix4(Lt),this}rotateY(e){return Lt.makeRotationY(e),this.applyMatrix4(Lt),this}rotateZ(e){return Lt.makeRotationZ(e),this.applyMatrix4(Lt),this}translate(e,t,i){return Lt.makeTranslation(e,t,i),this.applyMatrix4(Lt),this}scale(e,t,i){return Lt.makeScale(e,t,i),this.applyMatrix4(Lt),this}lookAt(e){return Ms.lookAt(e),Ms.updateMatrix(),this.applyMatrix4(Ms.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ui).negate(),this.translate(ui.x,ui.y,ui.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,n=e.length;r<n;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ct(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const n=t[i];Rt.setFromBufferAttribute(n),this.morphTargetsRelative?(dt.addVectors(this.boundingBox.min,Rt.min),this.boundingBox.expandByPoint(dt),dt.addVectors(this.boundingBox.max,Rt.max),this.boundingBox.expandByPoint(dt)):(this.boundingBox.expandByPoint(Rt.min),this.boundingBox.expandByPoint(Rt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ba);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const i=this.boundingSphere.center;if(Rt.setFromBufferAttribute(e),t)for(let n=0,o=t.length;n<o;n++){const a=t[n];ki.setFromBufferAttribute(a),this.morphTargetsRelative?(dt.addVectors(Rt.min,ki.min),Rt.expandByPoint(dt),dt.addVectors(Rt.max,ki.max),Rt.expandByPoint(dt)):(Rt.expandByPoint(ki.min),Rt.expandByPoint(ki.max))}Rt.getCenter(i);let r=0;for(let n=0,o=e.count;n<o;n++)dt.fromBufferAttribute(e,n),r=Math.max(r,i.distanceToSquared(dt));if(t)for(let n=0,o=t.length;n<o;n++){const a=t[n],f=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)dt.fromBufferAttribute(a,u),f&&(ui.fromBufferAttribute(e,u),dt.add(ui)),r=Math.max(r,i.distanceToSquared(dt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,n=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],f=[];for(let E=0;E<i.count;E++)a[E]=new Y,f[E]=new Y;const u=new Y,c=new Y,d=new Y,h=new Ve,l=new Ve,m=new Ve,g=new Y,p=new Y;function v(E,_,M){u.fromBufferAttribute(i,E),c.fromBufferAttribute(i,_),d.fromBufferAttribute(i,M),h.fromBufferAttribute(n,E),l.fromBufferAttribute(n,_),m.fromBufferAttribute(n,M),c.sub(u),d.sub(u),l.sub(h),m.sub(h);const b=1/(l.x*m.y-m.x*l.y);isFinite(b)&&(g.copy(c).multiplyScalar(m.y).addScaledVector(d,-l.y).multiplyScalar(b),p.copy(d).multiplyScalar(l.x).addScaledVector(c,-m.x).multiplyScalar(b),a[E].add(g),a[_].add(g),a[M].add(g),f[E].add(p),f[_].add(p),f[M].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let E=0,_=T.length;E<_;++E){const M=T[E],b=M.start,R=M.count;for(let L=b,z=b+R;L<z;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const w=new Y,A=new Y,x=new Y,y=new Y;function S(E){x.fromBufferAttribute(r,E),y.copy(x);const _=a[E];w.copy(_),w.sub(x.multiplyScalar(x.dot(_))).normalize(),A.crossVectors(y,_);const b=A.dot(f[E])<0?-1:1;o.setXYZW(E,w.x,w.y,w.z,b)}for(let E=0,_=T.length;E<_;++E){const M=T[E],b=M.start,R=M.count;for(let L=b,z=b+R;L<z;L+=3)S(e.getX(L+0)),S(e.getX(L+1)),S(e.getX(L+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,l=i.count;h<l;h++)i.setXYZ(h,0,0,0);const r=new Y,n=new Y,o=new Y,a=new Y,f=new Y,u=new Y,c=new Y,d=new Y;if(e)for(let h=0,l=e.count;h<l;h+=3){const m=e.getX(h+0),g=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,m),n.fromBufferAttribute(t,g),o.fromBufferAttribute(t,p),c.subVectors(o,n),d.subVectors(r,n),c.cross(d),a.fromBufferAttribute(i,m),f.fromBufferAttribute(i,g),u.fromBufferAttribute(i,p),a.add(c),f.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(g,f.x,f.y,f.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let h=0,l=t.count;h<l;h+=3)r.fromBufferAttribute(t,h+0),n.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),c.subVectors(o,n),d.subVectors(r,n),c.cross(d),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)dt.fromBufferAttribute(e,t),dt.normalize(),e.setXYZ(t,dt.x,dt.y,dt.z)}toNonIndexed(){function e(a,f){const u=a.array,c=a.itemSize,d=a.normalized,h=new u.constructor(f.length*c);let l=0,m=0;for(let g=0,p=f.length;g<p;g++){a.isInterleavedBufferAttribute?l=f[g]*a.data.stride+a.offset:l=f[g]*c;for(let v=0;v<c;v++)h[m++]=u[l++]}return new Wt(h,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new tn,i=this.index.array,r=this.attributes;for(const a in r){const f=r[a],u=e(f,i);t.setAttribute(a,u)}const n=this.morphAttributes;for(const a in n){const f=[],u=n[a];for(let c=0,d=u.length;c<d;c++){const h=u[c],l=e(h,i);f.push(l)}t.morphAttributes[a]=f}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,f=o.length;a<f;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const u in f)f[u]!==void 0&&(e[u]=f[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const f in i){const u=i[f];e.data.attributes[f]=u.toJSON(e.data)}const r={};let n=!1;for(const f in this.morphAttributes){const u=this.morphAttributes[f],c=[];for(let d=0,h=u.length;d<h;d++){const l=u[d];c.push(l.toJSON(e.data))}c.length>0&&(r[f]=c,n=!0)}n&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const n=e.morphAttributes;for(const u in n){const c=[],d=n[u];for(let h=0,l=d.length;h<l;h++)c.push(d[h].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const d=o[u];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Mo=new ct,Ln=new of,vr=new Ba,So=new Y,xr=new Y,_r=new Y,Mr=new Y,Ss=new Y,Sr=new Y,yo=new Y,yr=new Y;class Et extends pt{constructor(e=new tn,t=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,o=r.length;n<o;n++){const a=r[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,n=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(n&&a){Sr.set(0,0,0);for(let f=0,u=n.length;f<u;f++){const c=a[f],d=n[f];c!==0&&(Ss.fromBufferAttribute(d,e),o?Sr.addScaledVector(Ss,c):Sr.addScaledVector(Ss.sub(t),c))}t.add(Sr)}return t}raycast(e,t){const i=this.geometry,r=this.material,n=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vr.copy(i.boundingSphere),vr.applyMatrix4(n),Ln.copy(e.ray).recast(e.near),!(vr.containsPoint(Ln.origin)===!1&&(Ln.intersectSphere(vr,So)===null||Ln.origin.distanceToSquared(So)>(e.far-e.near)**2))&&(Mo.copy(n).invert(),Ln.copy(e.ray).applyMatrix4(Mo),!(i.boundingBox!==null&&Ln.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ln)))}_computeIntersections(e,t,i){let r;const n=this.geometry,o=this.material,a=n.index,f=n.attributes.position,u=n.attributes.uv,c=n.attributes.uv1,d=n.attributes.normal,h=n.groups,l=n.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=h.length;m<g;m++){const p=h[m],v=o[p.materialIndex],T=Math.max(p.start,l.start),w=Math.min(a.count,Math.min(p.start+p.count,l.start+l.count));for(let A=T,x=w;A<x;A+=3){const y=a.getX(A),S=a.getX(A+1),E=a.getX(A+2);r=Er(this,v,e,i,u,c,d,y,S,E),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const m=Math.max(0,l.start),g=Math.min(a.count,l.start+l.count);for(let p=m,v=g;p<v;p+=3){const T=a.getX(p),w=a.getX(p+1),A=a.getX(p+2);r=Er(this,o,e,i,u,c,d,T,w,A),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(f!==void 0)if(Array.isArray(o))for(let m=0,g=h.length;m<g;m++){const p=h[m],v=o[p.materialIndex],T=Math.max(p.start,l.start),w=Math.min(f.count,Math.min(p.start+p.count,l.start+l.count));for(let A=T,x=w;A<x;A+=3){const y=A,S=A+1,E=A+2;r=Er(this,v,e,i,u,c,d,y,S,E),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const m=Math.max(0,l.start),g=Math.min(f.count,l.start+l.count);for(let p=m,v=g;p<v;p+=3){const T=p,w=p+1,A=p+2;r=Er(this,o,e,i,u,c,d,T,w,A),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function vf(s,e,t,i,r,n,o,a){let f;if(e.side===Tt?f=i.intersectTriangle(o,n,r,!0,a):f=i.intersectTriangle(r,n,o,e.side===wn,a),f===null)return null;yr.copy(a),yr.applyMatrix4(s.matrixWorld);const u=t.ray.origin.distanceTo(yr);return u<t.near||u>t.far?null:{distance:u,point:yr.clone(),object:s}}function Er(s,e,t,i,r,n,o,a,f,u){s.getVertexPosition(a,xr),s.getVertexPosition(f,_r),s.getVertexPosition(u,Mr);const c=vf(s,e,t,i,xr,_r,Mr,yo);if(c){const d=new Y;Nt.getBarycoord(yo,xr,_r,Mr,d),r&&(c.uv=Nt.getInterpolatedAttribute(r,a,f,u,d,new Ve)),n&&(c.uv1=Nt.getInterpolatedAttribute(n,a,f,u,d,new Ve)),o&&(c.normal=Nt.getInterpolatedAttribute(o,a,f,u,d,new Y),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const h={a,b:f,c:u,normal:new Y,materialIndex:0};Nt.getNormal(xr,_r,Mr,h.normal),c.face=h,c.barycoord=d}return c}class Fi extends tn{constructor(e=1,t=1,i=1,r=1,n=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:n,depthSegments:o};const a=this;r=Math.floor(r),n=Math.floor(n),o=Math.floor(o);const f=[],u=[],c=[],d=[];let h=0,l=0;m("z","y","x",-1,-1,i,t,e,o,n,0),m("z","y","x",1,-1,i,t,-e,o,n,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,n,4),m("x","y","z",-1,-1,e,t,-i,r,n,5),this.setIndex(f),this.setAttribute("position",new Ct(u,3)),this.setAttribute("normal",new Ct(c,3)),this.setAttribute("uv",new Ct(d,2));function m(g,p,v,T,w,A,x,y,S,E,_){const M=A/S,b=x/E,R=A/2,L=x/2,z=y/2,I=S+1,B=E+1;let U=0,N=0;const F=new Y;for(let W=0;W<B;W++){const V=W*b-L;for(let Q=0;Q<I;Q++){const ie=Q*M-R;F[g]=ie*T,F[p]=V*w,F[v]=z,u.push(F.x,F.y,F.z),F[g]=0,F[p]=0,F[v]=y>0?1:-1,c.push(F.x,F.y,F.z),d.push(Q/S),d.push(1-W/E),U+=1}}for(let W=0;W<E;W++)for(let V=0;V<S;V++){const Q=h+V+I*W,ie=h+V+I*(W+1),ge=h+(V+1)+I*(W+1),Se=h+(V+1)+I*W;f.push(Q,ie,Se),f.push(ie,ge,Se),N+=6}a.addGroup(l,N,_),l+=N,h+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Di(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const r=s[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Mt(s){const e={};for(let t=0;t<s.length;t++){const i=Di(s[t]);for(const r in i)e[r]=i[r]}return e}function xf(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function bl(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}const _f={clone:Di,merge:Mt};var Mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bn extends Ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mf,this.fragmentShader=Sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Di(e.uniforms),this.uniformsGroups=xf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Rl extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Jt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xn=new Y,Eo=new Ve,To=new Ve;class zt extends Rl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Aa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(es*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Aa*2*Math.atan(Math.tan(es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xn.x,xn.y).multiplyScalar(-e/xn.z),xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xn.x,xn.y).multiplyScalar(-e/xn.z)}getViewSize(e,t){return this.getViewBounds(e,Eo,To),t.subVectors(To,Eo)}setViewOffset(e,t,i,r,n,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(es*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,n=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const f=o.fullWidth,u=o.fullHeight;n+=o.offsetX*r/f,t-=o.offsetY*i/u,r*=o.width/f,i*=o.height/u}const a=this.filmOffset;a!==0&&(n+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const hi=-90,di=1;class yf extends pt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new zt(hi,di,e,t);r.layers=this.layers,this.add(r);const n=new zt(hi,di,e,t);n.layers=this.layers,this.add(n);const o=new zt(hi,di,e,t);o.layers=this.layers,this.add(o);const a=new zt(hi,di,e,t);a.layers=this.layers,this.add(a);const f=new zt(hi,di,e,t);f.layers=this.layers,this.add(f);const u=new zt(hi,di,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,n,o,a,f]=t;for(const u of t)this.remove(u);if(e===Jt)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===zr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[n,o,a,f,u,c]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),l=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,n),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,f),e.setRenderTarget(i,4,r),e.render(t,u),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,c),e.setRenderTarget(d,h,l),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Cl extends vt{constructor(e=[],t=Ri,i,r,n,o,a,f,u,c){super(e,t,i,r,n,o,a,f,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ef extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Cl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Fi(5,5,5),n=new bn({name:"CubemapFromEquirect",uniforms:Di(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tt,blending:En});n.uniforms.tEquirect.value=t;const o=new Et(r,n),a=t.minFilter;return t.minFilter===Wn&&(t.minFilter=Vt),new yf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const n=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(n)}}class qi extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Tf={type:"move"};class ys{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,n=null,o=null;const a=this._targetRay,f=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const g of e.hand.values()){const p=t.getJointPose(g,i),v=this._getHandJoint(u,g);p!==null&&(v.matrix.fromArray(p.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=p.radius),v.visible=p!==null}const c=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=c.position.distanceTo(d.position),l=.02,m=.005;u.inputState.pinching&&h>l+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=l-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,i),n!==null&&(f.matrix.fromArray(n.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,n.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(n.linearVelocity)):f.hasLinearVelocity=!1,n.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(n.angularVelocity)):f.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&n!==null&&(r=n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tf)))}return a!==null&&(a.visible=r!==null),f!==null&&(f.visible=n!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new qi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Pl extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Af{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ta,this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,n=this.stride;r<n;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const _t=new Y;class Hr{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=$t(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Qe(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$t(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$t(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$t(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$t(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qe(t,this.array),i=Qe(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qe(t,this.array),i=Qe(i,this.array),r=Qe(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qe(t,this.array),i=Qe(i,this.array),r=Qe(r,this.array),n=Qe(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=n,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)t.push(this.data.array[r+n])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Hr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)t.push(this.data.array[r+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class za extends Ni{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let pi;const Gi=new Y,mi=new Y,gi=new Y,vi=new Ve,Wi=new Ve,Dl=new ct,Tr=new Y,Xi=new Y,Ar=new Y,Ao=new Ve,Es=new Ve,wo=new Ve;class Ha extends pt{constructor(e=new za){if(super(),this.isSprite=!0,this.type="Sprite",pi===void 0){pi=new tn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Af(t,5);pi.setIndex([0,1,2,0,2,3]),pi.setAttribute("position",new Hr(i,3,0,!1)),pi.setAttribute("uv",new Hr(i,2,3,!1))}this.geometry=pi,this.material=e,this.center=new Ve(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mi.setFromMatrixScale(this.matrixWorld),Dl.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mi.multiplyScalar(-gi.z);const i=this.material.rotation;let r,n;i!==0&&(n=Math.cos(i),r=Math.sin(i));const o=this.center;wr(Tr.set(-.5,-.5,0),gi,o,mi,r,n),wr(Xi.set(.5,-.5,0),gi,o,mi,r,n),wr(Ar.set(.5,.5,0),gi,o,mi,r,n),Ao.set(0,0),Es.set(1,0),wo.set(1,1);let a=e.ray.intersectTriangle(Tr,Xi,Ar,!1,Gi);if(a===null&&(wr(Xi.set(-.5,.5,0),gi,o,mi,r,n),Es.set(0,1),a=e.ray.intersectTriangle(Tr,Ar,Xi,!1,Gi),a===null))return;const f=e.ray.origin.distanceTo(Gi);f<e.near||f>e.far||t.push({distance:f,point:Gi.clone(),uv:Nt.getInterpolation(Gi,Tr,Xi,Ar,Ao,Es,wo,new Ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function wr(s,e,t,i,r,n){vi.subVectors(s,t).addScalar(.5).multiply(i),r!==void 0?(Wi.x=n*vi.x-r*vi.y,Wi.y=r*vi.x+n*vi.y):Wi.copy(vi),s.copy(e),s.x+=Wi.x,s.y+=Wi.y,s.applyMatrix4(Dl)}const Ts=new Y,wf=new Y,bf=new ze;class Fn{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Ts.subVectors(i,t).cross(wf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ts),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const n=-(e.start.dot(this.normal)+this.constant)/r;return n<0||n>1?null:t.copy(e.start).addScaledVector(i,n)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||bf.getNormalMatrix(e),r=this.coplanarPoint(Ts).applyMatrix4(e),n=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const In=new Ba,Rf=new Ve(.5,.5),br=new Y;class Va{constructor(e=new Fn,t=new Fn,i=new Fn,r=new Fn,n=new Fn,o=new Fn){this.planes=[e,t,i,r,n,o]}set(e,t,i,r,n,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(n),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Jt,i=!1){const r=this.planes,n=e.elements,o=n[0],a=n[1],f=n[2],u=n[3],c=n[4],d=n[5],h=n[6],l=n[7],m=n[8],g=n[9],p=n[10],v=n[11],T=n[12],w=n[13],A=n[14],x=n[15];if(r[0].setComponents(u-o,l-c,v-m,x-T).normalize(),r[1].setComponents(u+o,l+c,v+m,x+T).normalize(),r[2].setComponents(u+a,l+d,v+g,x+w).normalize(),r[3].setComponents(u-a,l-d,v-g,x-w).normalize(),i)r[4].setComponents(f,h,p,A).normalize(),r[5].setComponents(u-f,l-h,v-p,x-A).normalize();else if(r[4].setComponents(u-f,l-h,v-p,x-A).normalize(),t===Jt)r[5].setComponents(u+f,l+h,v+p,x+A).normalize();else if(t===zr)r[5].setComponents(f,h,p,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),In.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),In.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(In)}intersectsSprite(e){In.center.set(0,0,0);const t=Rf.distanceTo(e.center);return In.radius=.7071067811865476+t,In.applyMatrix4(e.matrixWorld),this.intersectsSphere(In)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(br.x=r.normal.x>0?e.max.x:e.min.x,br.y=r.normal.y>0?e.max.y:e.min.y,br.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(br)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ll extends vt{constructor(e,t,i,r,n,o,a,f,u){super(e,t,i,r,n,o,a,f,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Il extends vt{constructor(e,t,i=Kn,r,n,o,a=Gt,f=Gt,u,c=ji,d=1){if(c!==ji&&c!==Qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,n,o,a,f,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Oa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ul extends vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Qn extends tn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const n=e/2,o=t/2,a=Math.floor(i),f=Math.floor(r),u=a+1,c=f+1,d=e/a,h=t/f,l=[],m=[],g=[],p=[];for(let v=0;v<c;v++){const T=v*h-o;for(let w=0;w<u;w++){const A=w*d-n;m.push(A,-T,0),g.push(0,0,1),p.push(w/a),p.push(1-v/f)}}for(let v=0;v<f;v++)for(let T=0;T<a;T++){const w=T+u*v,A=T+u*(v+1),x=T+1+u*(v+1),y=T+1+u*v;l.push(w,A,y),l.push(A,x,y)}this.setIndex(l),this.setAttribute("position",new Ct(m,3)),this.setAttribute("normal",new Ct(g,3)),this.setAttribute("uv",new Ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qn(e.width,e.height,e.widthSegments,e.heightSegments)}}class ka extends tn{constructor(e=.5,t=1,i=32,r=1,n=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:n,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],f=[],u=[],c=[];let d=e;const h=(t-e)/r,l=new Y,m=new Ve;for(let g=0;g<=r;g++){for(let p=0;p<=i;p++){const v=n+p/i*o;l.x=d*Math.cos(v),l.y=d*Math.sin(v),f.push(l.x,l.y,l.z),u.push(0,0,1),m.x=(l.x/t+1)/2,m.y=(l.y/t+1)/2,c.push(m.x,m.y)}d+=h}for(let g=0;g<r;g++){const p=g*(i+1);for(let v=0;v<i;v++){const T=v+p,w=T,A=T+i+1,x=T+i+2,y=T+1;a.push(w,A,y),a.push(A,x,y)}}this.setIndex(a),this.setAttribute("position",new Ct(f,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ka(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ga extends tn{constructor(e=1,t=32,i=16,r=0,n=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:n,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const f=Math.min(o+a,Math.PI);let u=0;const c=[],d=new Y,h=new Y,l=[],m=[],g=[],p=[];for(let v=0;v<=i;v++){const T=[],w=v/i;let A=0;v===0&&o===0?A=.5/t:v===i&&f===Math.PI&&(A=-.5/t);for(let x=0;x<=t;x++){const y=x/t;d.x=-e*Math.cos(r+y*n)*Math.sin(o+w*a),d.y=e*Math.cos(o+w*a),d.z=e*Math.sin(r+y*n)*Math.sin(o+w*a),m.push(d.x,d.y,d.z),h.copy(d).normalize(),g.push(h.x,h.y,h.z),p.push(y+A,1-w),T.push(u++)}c.push(T)}for(let v=0;v<i;v++)for(let T=0;T<t;T++){const w=c[v][T+1],A=c[v][T],x=c[v+1][T],y=c[v+1][T+1];(v!==0||o>0)&&l.push(w,A,y),(v!==i-1||f<Math.PI)&&l.push(A,x,y)}this.setIndex(l),this.setAttribute("position",new Ct(m,3)),this.setAttribute("normal",new Ct(g,3)),this.setAttribute("uv",new Ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ga(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Cf extends Ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Pf extends Ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Df extends Ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const As={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Lf{constructor(e,t,i){const r=this;let n=!1,o=0,a=0,f;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){a++,n===!1&&r.onStart!==void 0&&r.onStart(c,o,a),n=!0},this.itemEnd=function(c){o++,r.onProgress!==void 0&&r.onProgress(c,o,a),o===a&&(n=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return f?f(c):c},this.setURLModifier=function(c){return f=c,this},this.addHandler=function(c,d){return u.push(c,d),this},this.removeHandler=function(c){const d=u.indexOf(c);return d!==-1&&u.splice(d,2),this},this.getHandler=function(c){for(let d=0,h=u.length;d<h;d+=2){const l=u[d],m=u[d+1];if(l.global&&(l.lastIndex=0),l.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const If=new Lf;class Wa{constructor(e){this.manager=e!==void 0?e:If,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,n){i.load(e,r,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Wa.DEFAULT_MATERIAL_NAME="__DEFAULT";const xi=new WeakMap;class Uf extends Wa{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const n=this,o=As.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)n.manager.itemStart(e),setTimeout(function(){t&&t(o),n.manager.itemEnd(e)},0);else{let d=xi.get(o);d===void 0&&(d=[],xi.set(o,d)),d.push({onLoad:t,onError:r})}return o}const a=er("img");function f(){c(),t&&t(this);const d=xi.get(this)||[];for(let h=0;h<d.length;h++){const l=d[h];l.onLoad&&l.onLoad(this)}xi.delete(this),n.manager.itemEnd(e)}function u(d){c(),r&&r(d),As.remove(`image:${e}`);const h=xi.get(this)||[];for(let l=0;l<h.length;l++){const m=h[l];m.onError&&m.onError(d)}xi.delete(this),n.manager.itemError(e),n.manager.itemEnd(e)}function c(){a.removeEventListener("load",f,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",f,!1),a.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),As.add(`image:${e}`,a),n.manager.itemStart(e),a.src=e,a}}class Nl extends Wa{constructor(e){super(e)}load(e,t,i,r){const n=new vt,o=new Uf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){n.image=a,n.needsUpdate=!0,t!==void 0&&t(n)},i,r),n}}class Fl extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Nf extends Fl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ws=new ct,bo=new Y,Ro=new Y;class Ff{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=Qt,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Va,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;bo.setFromMatrixPosition(e.matrixWorld),t.position.copy(bo),Ro.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ro),t.updateMatrixWorld(),ws.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ws,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ws)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Xr extends Rl{constructor(e=-1,t=1,i=1,r=-1,n=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=n,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,n,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let n=i-e,o=i+e,a=r+t,f=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=u*this.view.offsetX,o=n+u*this.view.width,a-=c*this.view.offsetY,f=a-c*this.view.height}this.projectionMatrix.makeOrthographic(n,o,a,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Of extends Ff{constructor(){super(new Xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bf extends Fl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new Of}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class zf extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Co(s,e,t,i){const r=Hf(i);switch(t){case ml:return s*e;case vl:return s*e/r.components*r.byteLength;case Ua:return s*e/r.components*r.byteLength;case xl:return s*e*2/r.components*r.byteLength;case Na:return s*e*2/r.components*r.byteLength;case gl:return s*e*3/r.components*r.byteLength;case kt:return s*e*4/r.components*r.byteLength;case Fa:return s*e*4/r.components*r.byteLength;case Dr:case Lr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ir:case Ur:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Js:case Qs:return Math.max(s,16)*Math.max(e,8)/4;case Zs:case js:return Math.max(s,8)*Math.max(e,8)/2;case ea:case ta:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case na:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ia:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ra:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case sa:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case aa:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case oa:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case la:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ca:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case fa:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ua:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ha:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case da:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case pa:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ma:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ga:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case va:case xa:case _a:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ma:case Sa:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ya:case Ea:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hf(s){switch(s){case Qt:case ul:return{byteLength:1,components:1};case Zi:case hl:case nr:return{byteLength:2,components:1};case La:case Ia:return{byteLength:2,components:4};case Kn:case Da:case un:return{byteLength:4,components:1};case dl:case pl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pa);function Ol(){let s=null,e=!1,t=null,i=null;function r(n,o){t(n,o),i=s.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(r),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(n){t=n},setContext:function(n){s=n}}}function Vf(s){const e=new WeakMap;function t(a,f){const u=a.array,c=a.usage,d=u.byteLength,h=s.createBuffer();s.bindBuffer(f,h),s.bufferData(f,u,c),a.onUploadCallback();let l;if(u instanceof Float32Array)l=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)l=s.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?l=s.HALF_FLOAT:l=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)l=s.SHORT;else if(u instanceof Uint32Array)l=s.UNSIGNED_INT;else if(u instanceof Int32Array)l=s.INT;else if(u instanceof Int8Array)l=s.BYTE;else if(u instanceof Uint8Array)l=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)l=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:l,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,f,u){const c=f.array,d=f.updateRanges;if(s.bindBuffer(u,a),d.length===0)s.bufferSubData(u,0,c);else{d.sort((l,m)=>l.start-m.start);let h=0;for(let l=1;l<d.length;l++){const m=d[h],g=d[l];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++h,d[h]=g)}d.length=h+1;for(let l=0,m=d.length;l<m;l++){const g=d[l];s.bufferSubData(u,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function n(a){a.isInterleavedBufferAttribute&&(a=a.data);const f=e.get(a);f&&(s.deleteBuffer(f.buffer),e.delete(a))}function o(a,f){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,f));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,f),u.version=a.version}}return{get:r,remove:n,update:o}}var kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gf=`#ifdef USE_ALPHAHASH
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
#endif`,Wf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kf=`#ifdef USE_AOMAP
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
#endif`,$f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,Jf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tu=`#ifdef USE_IRIDESCENCE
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
#endif`,nu=`#ifdef USE_BUMPMAP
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
#endif`,iu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ru=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,su=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,au=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ou=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,uu=`#define PI 3.141592653589793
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
} // validated`,hu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,du=`vec3 transformedNormal = objectNormal;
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
#endif`,pu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xu="gl_FragColor = linearToOutputTexel( gl_FragColor );",_u=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mu=`#ifdef USE_ENVMAP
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
#endif`,Su=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yu=`#ifdef USE_ENVMAP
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
#endif`,Eu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tu=`#ifdef USE_ENVMAP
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
#endif`,Au=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ru=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cu=`#ifdef USE_GRADIENTMAP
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
}`,Pu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Du=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Iu=`uniform bool receiveShadow;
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
#endif`,Uu=`#ifdef USE_ENVMAP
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
#endif`,Nu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ou=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zu=`PhysicalMaterial material;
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
#endif`,Hu=`struct PhysicalMaterial {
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
}`,Vu=`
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
#endif`,ku=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ku=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$u=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ju=`#if defined( USE_POINTS_UV )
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
#endif`,ju=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,th=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ih=`#ifdef USE_MORPHTARGETS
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
#endif`,rh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ah=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,oh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ch=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fh=`#ifdef USE_NORMALMAP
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
#endif`,uh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ph=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_h=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Eh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Th=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ah=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wh=`float getShadowMask() {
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
}`,bh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rh=`#ifdef USE_SKINNING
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
#endif`,Ch=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ph=`#ifdef USE_SKINNING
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
#endif`,Dh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ih=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Uh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nh=`#ifdef USE_TRANSMISSION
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
#endif`,Fh=`#ifdef USE_TRANSMISSION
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
#endif`,Oh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kh=`uniform sampler2D t2D;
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
}`,Gh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wh=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qh=`#include <common>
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
}`,Kh=`#if DEPTH_PACKING == 3200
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
}`,$h=`#define DISTANCE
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
}`,Zh=`#define DISTANCE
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
}`,Jh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qh=`uniform float scale;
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
}`,ed=`uniform vec3 diffuse;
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
}`,td=`#include <common>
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
}`,nd=`uniform vec3 diffuse;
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
}`,id=`#define LAMBERT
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
}`,rd=`#define LAMBERT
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
}`,sd=`#define MATCAP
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
}`,ad=`#define MATCAP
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
}`,od=`#define NORMAL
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
}`,ld=`#define NORMAL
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
}`,cd=`#define PHONG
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
}`,fd=`#define PHONG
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
}`,ud=`#define STANDARD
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
}`,hd=`#define STANDARD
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
}`,dd=`#define TOON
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
}`,pd=`#define TOON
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
}`,md=`uniform float size;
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
}`,gd=`uniform vec3 diffuse;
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
}`,vd=`#include <common>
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
}`,xd=`uniform vec3 color;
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
}`,_d=`uniform float rotation;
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
}`,Md=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:kf,alphahash_pars_fragment:Gf,alphamap_fragment:Wf,alphamap_pars_fragment:Xf,alphatest_fragment:Yf,alphatest_pars_fragment:qf,aomap_fragment:Kf,aomap_pars_fragment:$f,batching_pars_vertex:Zf,batching_vertex:Jf,begin_vertex:jf,beginnormal_vertex:Qf,bsdfs:eu,iridescence_fragment:tu,bumpmap_pars_fragment:nu,clipping_planes_fragment:iu,clipping_planes_pars_fragment:ru,clipping_planes_pars_vertex:su,clipping_planes_vertex:au,color_fragment:ou,color_pars_fragment:lu,color_pars_vertex:cu,color_vertex:fu,common:uu,cube_uv_reflection_fragment:hu,defaultnormal_vertex:du,displacementmap_pars_vertex:pu,displacementmap_vertex:mu,emissivemap_fragment:gu,emissivemap_pars_fragment:vu,colorspace_fragment:xu,colorspace_pars_fragment:_u,envmap_fragment:Mu,envmap_common_pars_fragment:Su,envmap_pars_fragment:yu,envmap_pars_vertex:Eu,envmap_physical_pars_fragment:Uu,envmap_vertex:Tu,fog_vertex:Au,fog_pars_vertex:wu,fog_fragment:bu,fog_pars_fragment:Ru,gradientmap_pars_fragment:Cu,lightmap_pars_fragment:Pu,lights_lambert_fragment:Du,lights_lambert_pars_fragment:Lu,lights_pars_begin:Iu,lights_toon_fragment:Nu,lights_toon_pars_fragment:Fu,lights_phong_fragment:Ou,lights_phong_pars_fragment:Bu,lights_physical_fragment:zu,lights_physical_pars_fragment:Hu,lights_fragment_begin:Vu,lights_fragment_maps:ku,lights_fragment_end:Gu,logdepthbuf_fragment:Wu,logdepthbuf_pars_fragment:Xu,logdepthbuf_pars_vertex:Yu,logdepthbuf_vertex:qu,map_fragment:Ku,map_pars_fragment:$u,map_particle_fragment:Zu,map_particle_pars_fragment:Ju,metalnessmap_fragment:ju,metalnessmap_pars_fragment:Qu,morphinstance_vertex:eh,morphcolor_vertex:th,morphnormal_vertex:nh,morphtarget_pars_vertex:ih,morphtarget_vertex:rh,normal_fragment_begin:sh,normal_fragment_maps:ah,normal_pars_fragment:oh,normal_pars_vertex:lh,normal_vertex:ch,normalmap_pars_fragment:fh,clearcoat_normal_fragment_begin:uh,clearcoat_normal_fragment_maps:hh,clearcoat_pars_fragment:dh,iridescence_pars_fragment:ph,opaque_fragment:mh,packing:gh,premultiplied_alpha_fragment:vh,project_vertex:xh,dithering_fragment:_h,dithering_pars_fragment:Mh,roughnessmap_fragment:Sh,roughnessmap_pars_fragment:yh,shadowmap_pars_fragment:Eh,shadowmap_pars_vertex:Th,shadowmap_vertex:Ah,shadowmask_pars_fragment:wh,skinbase_vertex:bh,skinning_pars_vertex:Rh,skinning_vertex:Ch,skinnormal_vertex:Ph,specularmap_fragment:Dh,specularmap_pars_fragment:Lh,tonemapping_fragment:Ih,tonemapping_pars_fragment:Uh,transmission_fragment:Nh,transmission_pars_fragment:Fh,uv_pars_fragment:Oh,uv_pars_vertex:Bh,uv_vertex:zh,worldpos_vertex:Hh,background_vert:Vh,background_frag:kh,backgroundCube_vert:Gh,backgroundCube_frag:Wh,cube_vert:Xh,cube_frag:Yh,depth_vert:qh,depth_frag:Kh,distanceRGBA_vert:$h,distanceRGBA_frag:Zh,equirect_vert:Jh,equirect_frag:jh,linedashed_vert:Qh,linedashed_frag:ed,meshbasic_vert:td,meshbasic_frag:nd,meshlambert_vert:id,meshlambert_frag:rd,meshmatcap_vert:sd,meshmatcap_frag:ad,meshnormal_vert:od,meshnormal_frag:ld,meshphong_vert:cd,meshphong_frag:fd,meshphysical_vert:ud,meshphysical_frag:hd,meshtoon_vert:dd,meshtoon_frag:pd,points_vert:md,points_frag:gd,shadow_vert:vd,shadow_frag:xd,sprite_vert:_d,sprite_frag:Md},fe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Kt={basic:{uniforms:Mt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Mt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Mt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Mt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Mt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Mt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Mt([fe.points,fe.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Mt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Mt([fe.common,fe.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Mt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Mt([fe.sprite,fe.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Mt([fe.common,fe.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Mt([fe.lights,fe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Kt.physical={uniforms:Mt([Kt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const Rr={r:0,b:0,g:0},Un=new en,Sd=new ct;function yd(s,e,t,i,r,n,o){const a=new Xe(0);let f=n===!0?0:1,u,c,d=null,h=0,l=null;function m(w){let A=w.isScene===!0?w.background:null;return A&&A.isTexture&&(A=(w.backgroundBlurriness>0?t:e).get(A)),A}function g(w){let A=!1;const x=m(w);x===null?v(a,f):x&&x.isColor&&(v(x,1),A=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||A)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(w,A){const x=m(A);x&&(x.isCubeTexture||x.mapping===Wr)?(c===void 0&&(c=new Et(new Fi(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:Di(Kt.backgroundCube.uniforms),vertexShader:Kt.backgroundCube.vertexShader,fragmentShader:Kt.backgroundCube.fragmentShader,side:Tt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Un.copy(A.backgroundRotation),Un.x*=-1,Un.y*=-1,Un.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Un.y*=-1,Un.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sd.makeRotationFromEuler(Un)),c.material.toneMapped=qe.getTransfer(x.colorSpace)!==je,(d!==x||h!==x.version||l!==s.toneMapping)&&(c.material.needsUpdate=!0,d=x,h=x.version,l=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(u===void 0&&(u=new Et(new Qn(2,2),new bn({name:"BackgroundMaterial",uniforms:Di(Kt.background.uniforms),vertexShader:Kt.background.vertexShader,fragmentShader:Kt.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=x,u.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,u.material.toneMapped=qe.getTransfer(x.colorSpace)!==je,x.matrixAutoUpdate===!0&&x.updateMatrix(),u.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||h!==x.version||l!==s.toneMapping)&&(u.material.needsUpdate=!0,d=x,h=x.version,l=s.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null))}function v(w,A){w.getRGB(Rr,bl(s)),i.buffers.color.setClear(Rr.r,Rr.g,Rr.b,A,o)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,A=1){a.set(w),f=A,v(a,f)},getClearAlpha:function(){return f},setClearAlpha:function(w){f=w,v(a,f)},render:g,addToRenderList:p,dispose:T}}function Ed(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},r=h(null);let n=r,o=!1;function a(M,b,R,L,z){let I=!1;const B=d(L,R,b);n!==B&&(n=B,u(n.object)),I=l(M,L,R,z),I&&m(M,L,R,z),z!==null&&e.update(z,s.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,A(M,b,R,L),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function f(){return s.createVertexArray()}function u(M){return s.bindVertexArray(M)}function c(M){return s.deleteVertexArray(M)}function d(M,b,R){const L=R.wireframe===!0;let z=i[M.id];z===void 0&&(z={},i[M.id]=z);let I=z[b.id];I===void 0&&(I={},z[b.id]=I);let B=I[L];return B===void 0&&(B=h(f()),I[L]=B),B}function h(M){const b=[],R=[],L=[];for(let z=0;z<t;z++)b[z]=0,R[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:R,attributeDivisors:L,object:M,attributes:{},index:null}}function l(M,b,R,L){const z=n.attributes,I=b.attributes;let B=0;const U=R.getAttributes();for(const N in U)if(U[N].location>=0){const W=z[N];let V=I[N];if(V===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(V=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(V=M.instanceColor)),W===void 0||W.attribute!==V||V&&W.data!==V.data)return!0;B++}return n.attributesNum!==B||n.index!==L}function m(M,b,R,L){const z={},I=b.attributes;let B=0;const U=R.getAttributes();for(const N in U)if(U[N].location>=0){let W=I[N];W===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(W=M.instanceColor));const V={};V.attribute=W,W&&W.data&&(V.data=W.data),z[N]=V,B++}n.attributes=z,n.attributesNum=B,n.index=L}function g(){const M=n.newAttributes;for(let b=0,R=M.length;b<R;b++)M[b]=0}function p(M){v(M,0)}function v(M,b){const R=n.newAttributes,L=n.enabledAttributes,z=n.attributeDivisors;R[M]=1,L[M]===0&&(s.enableVertexAttribArray(M),L[M]=1),z[M]!==b&&(s.vertexAttribDivisor(M,b),z[M]=b)}function T(){const M=n.newAttributes,b=n.enabledAttributes;for(let R=0,L=b.length;R<L;R++)b[R]!==M[R]&&(s.disableVertexAttribArray(R),b[R]=0)}function w(M,b,R,L,z,I,B){B===!0?s.vertexAttribIPointer(M,b,R,z,I):s.vertexAttribPointer(M,b,R,L,z,I)}function A(M,b,R,L){g();const z=L.attributes,I=R.getAttributes(),B=b.defaultAttributeValues;for(const U in I){const N=I[U];if(N.location>=0){let F=z[U];if(F===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(F=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(F=M.instanceColor)),F!==void 0){const W=F.normalized,V=F.itemSize,Q=e.get(F);if(Q===void 0)continue;const ie=Q.buffer,ge=Q.type,Se=Q.bytesPerElement,q=ge===s.INT||ge===s.UNSIGNED_INT||F.gpuType===Da;if(F.isInterleavedBufferAttribute){const j=F.data,le=j.stride,ve=F.offset;if(j.isInstancedInterleavedBuffer){for(let me=0;me<N.locationSize;me++)v(N.location+me,j.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let me=0;me<N.locationSize;me++)p(N.location+me);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let me=0;me<N.locationSize;me++)w(N.location+me,V/N.locationSize,ge,W,le*Se,(ve+V/N.locationSize*me)*Se,q)}else{if(F.isInstancedBufferAttribute){for(let j=0;j<N.locationSize;j++)v(N.location+j,F.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let j=0;j<N.locationSize;j++)p(N.location+j);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let j=0;j<N.locationSize;j++)w(N.location+j,V/N.locationSize,ge,W,V*Se,V/N.locationSize*j*Se,q)}}else if(B!==void 0){const W=B[U];if(W!==void 0)switch(W.length){case 2:s.vertexAttrib2fv(N.location,W);break;case 3:s.vertexAttrib3fv(N.location,W);break;case 4:s.vertexAttrib4fv(N.location,W);break;default:s.vertexAttrib1fv(N.location,W)}}}}T()}function x(){E();for(const M in i){const b=i[M];for(const R in b){const L=b[R];for(const z in L)c(L[z].object),delete L[z];delete b[R]}delete i[M]}}function y(M){if(i[M.id]===void 0)return;const b=i[M.id];for(const R in b){const L=b[R];for(const z in L)c(L[z].object),delete L[z];delete b[R]}delete i[M.id]}function S(M){for(const b in i){const R=i[b];if(R[M.id]===void 0)continue;const L=R[M.id];for(const z in L)c(L[z].object),delete L[z];delete R[M.id]}}function E(){_(),o=!0,n!==r&&(n=r,u(n.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:_,dispose:x,releaseStatesOfGeometry:y,releaseStatesOfProgram:S,initAttributes:g,enableAttribute:p,disableUnusedAttributes:T}}function Td(s,e,t){let i;function r(u){i=u}function n(u,c){s.drawArrays(i,u,c),t.update(c,i,1)}function o(u,c,d){d!==0&&(s.drawArraysInstanced(i,u,c,d),t.update(c,i,d))}function a(u,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,c,0,d);let l=0;for(let m=0;m<d;m++)l+=c[m];t.update(l,i,1)}function f(u,c,d,h){if(d===0)return;const l=e.get("WEBGL_multi_draw");if(l===null)for(let m=0;m<u.length;m++)o(u[m],c[m],h[m]);else{l.multiDrawArraysInstancedWEBGL(i,u,0,c,0,h,0,d);let m=0;for(let g=0;g<d;g++)m+=c[g]*h[g];t.update(m,i,1)}}this.setMode=r,this.render=n,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=f}function Ad(s,e,t,i){let r;function n(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");r=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==kt&&i.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){const E=S===nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Qt&&i.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==un&&!E)}function f(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=f(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),l=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),T=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),A=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:f,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:l,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:v,maxVertexUniforms:T,maxVaryings:w,maxFragmentUniforms:A,vertexTextures:x,maxSamples:y}}function wd(s){const e=this;let t=null,i=0,r=!1,n=!1;const o=new Fn,a=new ze,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const l=d.length!==0||h||i!==0||r;return r=h,i=d.length,l},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,h){t=c(d,h,0)},this.setState=function(d,h,l){const m=d.clippingPlanes,g=d.clipIntersection,p=d.clipShadows,v=s.get(d);if(!r||m===null||m.length===0||n&&!p)n?c(null):u();else{const T=n?0:i,w=T*4;let A=v.clippingState||null;f.value=A,A=c(m,h,w,l);for(let x=0;x!==w;++x)A[x]=t[x];v.clippingState=A,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=T}};function u(){f.value!==t&&(f.value=t,f.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(d,h,l,m){const g=d!==null?d.length:0;let p=null;if(g!==0){if(p=f.value,m!==!0||p===null){const v=l+g*4,T=h.matrixWorldInverse;a.getNormalMatrix(T),(p===null||p.length<v)&&(p=new Float32Array(v));for(let w=0,A=l;w!==g;++w,A+=4)o.copy(d[w]).applyMatrix4(T,a),o.normal.toArray(p,A),p[A+3]=o.constant}f.value=p,f.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function bd(s){let e=new WeakMap;function t(o,a){return a===Ys?o.mapping=Ri:a===qs&&(o.mapping=Ci),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ys||a===qs)if(e.has(o)){const f=e.get(o).texture;return t(f,o.mapping)}else{const f=o.image;if(f&&f.height>0){const u=new Ef(f.height);return u.fromEquirectangularTexture(s,o),e.set(o,u),o.addEventListener("dispose",r),t(u.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const f=e.get(a);f!==void 0&&(e.delete(a),f.dispose())}function n(){e=new WeakMap}return{get:i,dispose:n}}const Si=4,Po=[.125,.215,.35,.446,.526,.582],Hn=20,bs=new Xr,Do=new Xe;let Rs=null,Cs=0,Ps=0,Ds=!1;const On=(1+Math.sqrt(5))/2,_i=1/On,Lo=[new Y(-On,_i,0),new Y(On,_i,0),new Y(-_i,0,On),new Y(_i,0,On),new Y(0,On,-_i),new Y(0,On,_i),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],Rd=new Y;class Io{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,n={}){const{size:o=256,position:a=Rd}=n;Rs=this._renderer.getRenderTarget(),Cs=this._renderer.getActiveCubeFace(),Ps=this._renderer.getActiveMipmapLevel(),Ds=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,i,r,f,a),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=No(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rs,Cs,Ps),this._renderer.xr.enabled=Ds,e.scissorTest=!1,Cr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ri||e.mapping===Ci?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rs=this._renderer.getRenderTarget(),Cs=this._renderer.getActiveCubeFace(),Ps=this._renderer.getActiveMipmapLevel(),Ds=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:nr,format:kt,colorSpace:Pi,depthBuffer:!1},r=Uo(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uo(e,t,i);const{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cd(n)),this._blurMaterial=Pd(n,e,t)}return r}_compileMaterial(e){const t=new Et(this._lodPlanes[0],e);this._renderer.compile(t,bs)}_sceneToCubeUV(e,t,i,r,n){const f=new zt(90,1,t,i),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,l=d.toneMapping;d.getClearColor(Do),d.toneMapping=Tn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const g=new jn({name:"PMREM.Background",side:Tt,depthWrite:!1,depthTest:!1}),p=new Et(new Fi,g);let v=!1;const T=e.background;T?T.isColor&&(g.color.copy(T),e.background=null,v=!0):(g.color.copy(Do),v=!0);for(let w=0;w<6;w++){const A=w%3;A===0?(f.up.set(0,u[w],0),f.position.set(n.x,n.y,n.z),f.lookAt(n.x+c[w],n.y,n.z)):A===1?(f.up.set(0,0,u[w]),f.position.set(n.x,n.y,n.z),f.lookAt(n.x,n.y+c[w],n.z)):(f.up.set(0,u[w],0),f.position.set(n.x,n.y,n.z),f.lookAt(n.x,n.y,n.z+c[w]));const x=this._cubeSize;Cr(r,A*x,w>2?x:0,x,x),d.setRenderTarget(r),v&&d.render(p,f),d.render(e,f)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=l,d.autoClear=h,e.background=T}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Ri||e.mapping===Ci;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=No());const n=r?this._cubemapMaterial:this._equirectMaterial,o=new Et(this._lodPlanes[0],n),a=n.uniforms;a.envMap.value=e;const f=this._cubeSize;Cr(t,0,0,3*f,2*f),i.setRenderTarget(t),i.render(o,bs)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let n=1;n<r;n++){const o=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),a=Lo[(r-n-1)%Lo.length];this._blur(e,n-1,n,o,a)}t.autoClear=i}_blur(e,t,i,r,n){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",n),this._halfBlur(o,e,i,i,r,"longitudinal",n)}_halfBlur(e,t,i,r,n,o,a){const f=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,d=new Et(this._lodPlanes[r],u),h=u.uniforms,l=this._sizeLods[i]-1,m=isFinite(n)?Math.PI/(2*l):2*Math.PI/(2*Hn-1),g=n/m,p=isFinite(n)?1+Math.floor(c*g):Hn;p>Hn&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Hn}`);const v=[];let T=0;for(let S=0;S<Hn;++S){const E=S/g,_=Math.exp(-E*E/2);v.push(_),S===0?T+=_:S<p&&(T+=2*_)}for(let S=0;S<v.length;S++)v[S]=v[S]/T;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=v,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:w}=this;h.dTheta.value=m,h.mipInt.value=w-i;const A=this._sizeLods[r],x=3*A*(r>w-Si?r-w+Si:0),y=4*(this._cubeSize-A);Cr(t,x,y,3*A,2*A),f.setRenderTarget(t),f.render(d,bs)}}function Cd(s){const e=[],t=[],i=[];let r=s;const n=s-Si+1+Po.length;for(let o=0;o<n;o++){const a=Math.pow(2,r);t.push(a);let f=1/a;o>s-Si?f=Po[o-s+Si-1]:o===0&&(f=0),i.push(f);const u=1/(a-2),c=-u,d=1+u,h=[c,c,d,c,d,d,c,c,d,d,c,d],l=6,m=6,g=3,p=2,v=1,T=new Float32Array(g*m*l),w=new Float32Array(p*m*l),A=new Float32Array(v*m*l);for(let y=0;y<l;y++){const S=y%3*2/3-1,E=y>2?0:-1,_=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];T.set(_,g*m*y),w.set(h,p*m*y);const M=[y,y,y,y,y,y];A.set(M,v*m*y)}const x=new tn;x.setAttribute("position",new Wt(T,g)),x.setAttribute("uv",new Wt(w,p)),x.setAttribute("faceIndex",new Wt(A,v)),e.push(x),r>Si&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Uo(s,e,t){const i=new $n(s,e,t);return i.texture.mapping=Wr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Cr(s,e,t,i,r){s.viewport.set(e,t,i,r),s.scissor.set(e,t,i,r)}function Pd(s,e,t){const i=new Float32Array(Hn),r=new Y(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:Hn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Xa(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function No(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xa(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function Fo(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:En,depthTest:!1,depthWrite:!1})}function Xa(){return`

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
	`}function Dd(s){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const f=a.mapping,u=f===Ys||f===qs,c=f===Ri||f===Ci;if(u||c){let d=e.get(a);const h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Io(s)),d=u?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const l=a.image;return u&&l&&l.height>0||c&&l&&r(l)?(t===null&&(t=new Io(s)),d=u?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",n),d.texture):null}}}return a}function r(a){let f=0;const u=6;for(let c=0;c<u;c++)a[c]!==void 0&&f++;return f===u}function n(a){const f=a.target;f.removeEventListener("dispose",n);const u=e.get(f);u!==void 0&&(e.delete(f),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Ld(s){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=s.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&tr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Id(s,e,t,i){const r={},n=new WeakMap;function o(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",o),delete r[h.id];const l=n.get(h);l&&(e.remove(l),n.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function f(d){const h=d.attributes;for(const l in h)e.update(h[l],s.ARRAY_BUFFER)}function u(d){const h=[],l=d.index,m=d.attributes.position;let g=0;if(l!==null){const T=l.array;g=l.version;for(let w=0,A=T.length;w<A;w+=3){const x=T[w+0],y=T[w+1],S=T[w+2];h.push(x,y,y,S,S,x)}}else if(m!==void 0){const T=m.array;g=m.version;for(let w=0,A=T.length/3-1;w<A;w+=3){const x=w+0,y=w+1,S=w+2;h.push(x,y,y,S,S,x)}}else return;const p=new(Sl(h)?wl:Al)(h,1);p.version=g;const v=n.get(d);v&&e.remove(v),n.set(d,p)}function c(d){const h=n.get(d);if(h){const l=d.index;l!==null&&h.version<l.version&&u(d)}else u(d);return n.get(d)}return{get:a,update:f,getWireframeAttribute:c}}function Ud(s,e,t){let i;function r(h){i=h}let n,o;function a(h){n=h.type,o=h.bytesPerElement}function f(h,l){s.drawElements(i,l,n,h*o),t.update(l,i,1)}function u(h,l,m){m!==0&&(s.drawElementsInstanced(i,l,n,h*o,m),t.update(l,i,m))}function c(h,l,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,n,h,0,m);let p=0;for(let v=0;v<m;v++)p+=l[v];t.update(p,i,1)}function d(h,l,m,g){if(m===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<h.length;v++)u(h[v]/o,l[v],g[v]);else{p.multiDrawElementsInstancedWEBGL(i,l,0,n,h,0,g,0,m);let v=0;for(let T=0;T<m;T++)v+=l[T]*g[T];t.update(v,i,1)}}this.setMode=r,this.setIndex=a,this.render=f,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function Nd(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(n/3);break;case s.LINES:t.lines+=a*(n/2);break;case s.LINE_STRIP:t.lines+=a*(n-1);break;case s.LINE_LOOP:t.lines+=a*n;break;case s.POINTS:t.points+=a*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Fd(s,e,t){const i=new WeakMap,r=new lt;function n(o,a,f){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=c!==void 0?c.length:0;let h=i.get(a);if(h===void 0||h.count!==d){let M=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var l=M;h!==void 0&&h.texture.dispose();const m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],T=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let A=0;m===!0&&(A=1),g===!0&&(A=2),p===!0&&(A=3);let x=a.attributes.position.count*A,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const S=new Float32Array(x*y*4*d),E=new yl(S,x,y,d);E.type=un,E.needsUpdate=!0;const _=A*4;for(let b=0;b<d;b++){const R=v[b],L=T[b],z=w[b],I=x*y*4*b;for(let B=0;B<R.count;B++){const U=B*_;m===!0&&(r.fromBufferAttribute(R,B),S[I+U+0]=r.x,S[I+U+1]=r.y,S[I+U+2]=r.z,S[I+U+3]=0),g===!0&&(r.fromBufferAttribute(L,B),S[I+U+4]=r.x,S[I+U+5]=r.y,S[I+U+6]=r.z,S[I+U+7]=0),p===!0&&(r.fromBufferAttribute(z,B),S[I+U+8]=r.x,S[I+U+9]=r.y,S[I+U+10]=r.z,S[I+U+11]=z.itemSize===4?r.w:1)}}h={count:d,texture:E,size:new Ve(x,y)},i.set(a,h),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let m=0;for(let p=0;p<u.length;p++)m+=u[p];const g=a.morphTargetsRelative?1:1-m;f.getUniforms().setValue(s,"morphTargetBaseInfluence",g),f.getUniforms().setValue(s,"morphTargetInfluences",u)}f.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:n}}function Od(s,e,t,i){let r=new WeakMap;function n(f){const u=i.render.frame,c=f.geometry,d=e.get(f,c);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),f.isInstancedMesh&&(f.hasEventListener("dispose",a)===!1&&f.addEventListener("dispose",a),r.get(f)!==u&&(t.update(f.instanceMatrix,s.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,s.ARRAY_BUFFER),r.set(f,u))),f.isSkinnedMesh){const h=f.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function o(){r=new WeakMap}function a(f){const u=f.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:n,dispose:o}}const Bl=new vt,Oo=new Il(1,1),zl=new yl,Hl=new sf,Vl=new Cl,Bo=[],zo=[],Ho=new Float32Array(16),Vo=new Float32Array(9),ko=new Float32Array(4);function Oi(s,e,t){const i=s[0];if(i<=0||i>0)return s;const r=e*t;let n=Bo[r];if(n===void 0&&(n=new Float32Array(r),Bo[r]=n),e!==0){i.toArray(n,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(n,a)}return n}function ut(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function ht(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Yr(s,e){let t=zo[e];t===void 0&&(t=new Int32Array(e),zo[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function Bd(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function zd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;s.uniform2fv(this.addr,e),ht(t,e)}}function Hd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ut(t,e))return;s.uniform3fv(this.addr,e),ht(t,e)}}function Vd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;s.uniform4fv(this.addr,e),ht(t,e)}}function kd(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(ut(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),ht(t,e)}else{if(ut(t,i))return;ko.set(i),s.uniformMatrix2fv(this.addr,!1,ko),ht(t,i)}}function Gd(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(ut(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),ht(t,e)}else{if(ut(t,i))return;Vo.set(i),s.uniformMatrix3fv(this.addr,!1,Vo),ht(t,i)}}function Wd(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(ut(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),ht(t,e)}else{if(ut(t,i))return;Ho.set(i),s.uniformMatrix4fv(this.addr,!1,Ho),ht(t,i)}}function Xd(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Yd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;s.uniform2iv(this.addr,e),ht(t,e)}}function qd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;s.uniform3iv(this.addr,e),ht(t,e)}}function Kd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;s.uniform4iv(this.addr,e),ht(t,e)}}function $d(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Zd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;s.uniform2uiv(this.addr,e),ht(t,e)}}function Jd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;s.uniform3uiv(this.addr,e),ht(t,e)}}function jd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;s.uniform4uiv(this.addr,e),ht(t,e)}}function Qd(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r);let n;this.type===s.SAMPLER_2D_SHADOW?(Oo.compareFunction=Ml,n=Oo):n=Bl,t.setTexture2D(e||n,r)}function ep(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Hl,r)}function tp(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Vl,r)}function np(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||zl,r)}function ip(s){switch(s){case 5126:return Bd;case 35664:return zd;case 35665:return Hd;case 35666:return Vd;case 35674:return kd;case 35675:return Gd;case 35676:return Wd;case 5124:case 35670:return Xd;case 35667:case 35671:return Yd;case 35668:case 35672:return qd;case 35669:case 35673:return Kd;case 5125:return $d;case 36294:return Zd;case 36295:return Jd;case 36296:return jd;case 35678:case 36198:case 36298:case 36306:case 35682:return Qd;case 35679:case 36299:case 36307:return ep;case 35680:case 36300:case 36308:case 36293:return tp;case 36289:case 36303:case 36311:case 36292:return np}}function rp(s,e){s.uniform1fv(this.addr,e)}function sp(s,e){const t=Oi(e,this.size,2);s.uniform2fv(this.addr,t)}function ap(s,e){const t=Oi(e,this.size,3);s.uniform3fv(this.addr,t)}function op(s,e){const t=Oi(e,this.size,4);s.uniform4fv(this.addr,t)}function lp(s,e){const t=Oi(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function cp(s,e){const t=Oi(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function fp(s,e){const t=Oi(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function up(s,e){s.uniform1iv(this.addr,e)}function hp(s,e){s.uniform2iv(this.addr,e)}function dp(s,e){s.uniform3iv(this.addr,e)}function pp(s,e){s.uniform4iv(this.addr,e)}function mp(s,e){s.uniform1uiv(this.addr,e)}function gp(s,e){s.uniform2uiv(this.addr,e)}function vp(s,e){s.uniform3uiv(this.addr,e)}function xp(s,e){s.uniform4uiv(this.addr,e)}function _p(s,e,t){const i=this.cache,r=e.length,n=Yr(t,r);ut(i,n)||(s.uniform1iv(this.addr,n),ht(i,n));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Bl,n[o])}function Mp(s,e,t){const i=this.cache,r=e.length,n=Yr(t,r);ut(i,n)||(s.uniform1iv(this.addr,n),ht(i,n));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Hl,n[o])}function Sp(s,e,t){const i=this.cache,r=e.length,n=Yr(t,r);ut(i,n)||(s.uniform1iv(this.addr,n),ht(i,n));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Vl,n[o])}function yp(s,e,t){const i=this.cache,r=e.length,n=Yr(t,r);ut(i,n)||(s.uniform1iv(this.addr,n),ht(i,n));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||zl,n[o])}function Ep(s){switch(s){case 5126:return rp;case 35664:return sp;case 35665:return ap;case 35666:return op;case 35674:return lp;case 35675:return cp;case 35676:return fp;case 5124:case 35670:return up;case 35667:case 35671:return hp;case 35668:case 35672:return dp;case 35669:case 35673:return pp;case 5125:return mp;case 36294:return gp;case 36295:return vp;case 36296:return xp;case 35678:case 36198:case 36298:case 36306:case 35682:return _p;case 35679:case 36299:case 36307:return Mp;case 35680:case 36300:case 36308:case 36293:return Sp;case 36289:case 36303:case 36311:case 36292:return yp}}class Tp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ip(t.type)}}class Ap{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ep(t.type)}}class wp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let n=0,o=r.length;n!==o;++n){const a=r[n];a.setValue(e,t[a.id],i)}}}const Ls=/(\w+)(\])?(\[|\.)?/g;function Go(s,e){s.seq.push(e),s.map[e.id]=e}function bp(s,e,t){const i=s.name,r=i.length;for(Ls.lastIndex=0;;){const n=Ls.exec(i),o=Ls.lastIndex;let a=n[1];const f=n[2]==="]",u=n[3];if(f&&(a=a|0),u===void 0||u==="["&&o+2===r){Go(t,u===void 0?new Tp(a,s,e):new Ap(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new wp(a),Go(t,d)),t=d}}}class Nr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const n=e.getActiveUniform(t,r),o=e.getUniformLocation(t,n.name);bp(n,o,this)}}setValue(e,t,i,r){const n=this.map[t];n!==void 0&&n.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let n=0,o=t.length;n!==o;++n){const a=t[n],f=i[a.id];f.needsUpdate!==!1&&a.setValue(e,f.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,n=e.length;r!==n;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Wo(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const Rp=37297;let Cp=0;function Pp(s,e){const t=s.split(`
`),i=[],r=Math.max(e-6,0),n=Math.min(e+6,t.length);for(let o=r;o<n;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Xo=new ze;function Dp(s){qe._getMatrix(Xo,qe.workingColorSpace,s);const e=`mat3( ${Xo.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(s)){case Br:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Yo(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),n=(s.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";const o=/ERROR: 0:(\d+)/.exec(n);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+n+`

`+Pp(s.getShaderSource(e),a)}else return n}function Lp(s,e){const t=Dp(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ip(s,e){let t;switch(e){case Lc:t="Linear";break;case Ic:t="Reinhard";break;case Uc:t="Cineon";break;case Nc:t="ACESFilmic";break;case Oc:t="AgX";break;case Bc:t="Neutral";break;case Fc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Pr=new Y;function Up(){qe.getLuminanceCoefficients(Pr);const s=Pr.x.toFixed(4),e=Pr.y.toFixed(4),t=Pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Np(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ki).join(`
`)}function Fp(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Op(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const n=s.getActiveAttrib(e,r),o=n.name;let a=1;n.type===s.FLOAT_MAT2&&(a=2),n.type===s.FLOAT_MAT3&&(a=3),n.type===s.FLOAT_MAT4&&(a=4),t[o]={type:n.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Ki(s){return s!==""}function qo(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ko(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Bp=/^[ \t]*#include +<([\w\d./]+)>/gm;function wa(s){return s.replace(Bp,Hp)}const zp=new Map;function Hp(s,e){let t=He[e];if(t===void 0){const i=zp.get(e);if(i!==void 0)t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return wa(t)}const Vp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $o(s){return s.replace(Vp,kp)}function kp(s,e,t,i){let r="";for(let n=parseInt(e);n<parseInt(t);n++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return r}function Zo(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Gp(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ll?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===uc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===cn&&(e="SHADOWMAP_TYPE_VSM"),e}function Wp(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ri:case Ci:e="ENVMAP_TYPE_CUBE";break;case Wr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Xp(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ci&&(e="ENVMAP_MODE_REFRACTION"),e}function Yp(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case cl:e="ENVMAP_BLENDING_MULTIPLY";break;case Pc:e="ENVMAP_BLENDING_MIX";break;case Dc:e="ENVMAP_BLENDING_ADD";break}return e}function qp(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Kp(s,e,t,i){const r=s.getContext(),n=t.defines;let o=t.vertexShader,a=t.fragmentShader;const f=Gp(t),u=Wp(t),c=Xp(t),d=Yp(t),h=qp(t),l=Np(t),m=Fp(n),g=r.createProgram();let p,v,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ki).join(`
`),p.length>0&&(p+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ki).join(`
`),v.length>0&&(v+=`
`)):(p=[Zo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ki).join(`
`),v=[Zo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Tn?"#define TONE_MAPPING":"",t.toneMapping!==Tn?He.tonemapping_pars_fragment:"",t.toneMapping!==Tn?Ip("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Lp("linearToOutputTexel",t.outputColorSpace),Up(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ki).join(`
`)),o=wa(o),o=qo(o,t),o=Ko(o,t),a=wa(a),a=qo(a,t),a=Ko(a,t),o=$o(o),a=$o(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,p=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["#define varying in",t.glslVersion===ao?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ao?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const w=T+p+o,A=T+v+a,x=Wo(r,r.VERTEX_SHADER,w),y=Wo(r,r.FRAGMENT_SHADER,A);r.attachShader(g,x),r.attachShader(g,y),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function S(b){if(s.debug.checkShaderErrors){const R=r.getProgramInfoLog(g)||"",L=r.getShaderInfoLog(x)||"",z=r.getShaderInfoLog(y)||"",I=R.trim(),B=L.trim(),U=z.trim();let N=!0,F=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(N=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,g,x,y);else{const W=Yo(r,x,"vertex"),V=Yo(r,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+I+`
`+W+`
`+V)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(B===""||U==="")&&(F=!1);F&&(b.diagnostics={runnable:N,programLog:I,vertexShader:{log:B,prefix:p},fragmentShader:{log:U,prefix:v}})}r.deleteShader(x),r.deleteShader(y),E=new Nr(r,g),_=Op(r,g)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(g,Rp)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cp++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=y,this}let $p=0;class Zp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),n=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(n)===!1&&(o.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Jp(e),t.set(e,i)),i}}class Jp{constructor(e){this.id=$p++,this.code=e,this.usedTimes=0}}function jp(s,e,t,i,r,n,o){const a=new El,f=new Zp,u=new Set,c=[],d=r.logarithmicDepthBuffer,h=r.vertexTextures;let l=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return u.add(_),_===0?"uv":`uv${_}`}function p(_,M,b,R,L){const z=R.fog,I=L.geometry,B=_.isMeshStandardMaterial?R.environment:null,U=(_.isMeshStandardMaterial?t:e).get(_.envMap||B),N=U&&U.mapping===Wr?U.image.height:null,F=m[_.type];_.precision!==null&&(l=r.getMaxPrecision(_.precision),l!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",l,"instead."));const W=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,V=W!==void 0?W.length:0;let Q=0;I.morphAttributes.position!==void 0&&(Q=1),I.morphAttributes.normal!==void 0&&(Q=2),I.morphAttributes.color!==void 0&&(Q=3);let ie,ge,Se,q;if(F){const $e=Kt[F];ie=$e.vertexShader,ge=$e.fragmentShader}else ie=_.vertexShader,ge=_.fragmentShader,f.update(_),Se=f.getVertexShaderID(_),q=f.getFragmentShaderID(_);const j=s.getRenderTarget(),le=s.state.buffers.depth.getReversed(),ve=L.isInstancedMesh===!0,me=L.isBatchedMesh===!0,De=!!_.map,We=!!_.matcap,O=!!U,Ze=!!_.aoMap,Ne=!!_.lightMap,Ce=!!_.bumpMap,xe=!!_.normalMap,Ke=!!_.displacementMap,ue=!!_.emissiveMap,Fe=!!_.metalnessMap,at=!!_.roughnessMap,it=_.anisotropy>0,D=_.clearcoat>0,C=_.dispersion>0,X=_.iridescence>0,J=_.sheen>0,te=_.transmission>0,Z=it&&!!_.anisotropyMap,ye=D&&!!_.clearcoatMap,oe=D&&!!_.clearcoatNormalMap,Ae=D&&!!_.clearcoatRoughnessMap,we=X&&!!_.iridescenceMap,se=X&&!!_.iridescenceThicknessMap,pe=J&&!!_.sheenColorMap,Ie=J&&!!_.sheenRoughnessMap,be=!!_.specularMap,he=!!_.specularColorMap,Be=!!_.specularIntensityMap,H=te&&!!_.transmissionMap,ae=te&&!!_.thicknessMap,ce=!!_.gradientMap,Me=!!_.alphaMap,ne=_.alphaTest>0,ee=!!_.alphaHash,Te=!!_.extensions;let Oe=Tn;_.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Oe=s.toneMapping);const tt={shaderID:F,shaderType:_.type,shaderName:_.name,vertexShader:ie,fragmentShader:ge,defines:_.defines,customVertexShaderID:Se,customFragmentShaderID:q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:l,batching:me,batchingColor:me&&L._colorsTexture!==null,instancing:ve,instancingColor:ve&&L.instanceColor!==null,instancingMorph:ve&&L.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:j===null?s.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Pi,alphaToCoverage:!!_.alphaToCoverage,map:De,matcap:We,envMap:O,envMapMode:O&&U.mapping,envMapCubeUVHeight:N,aoMap:Ze,lightMap:Ne,bumpMap:Ce,normalMap:xe,displacementMap:h&&Ke,emissiveMap:ue,normalMapObjectSpace:xe&&_.normalMapType===kc,normalMapTangentSpace:xe&&_.normalMapType===_l,metalnessMap:Fe,roughnessMap:at,anisotropy:it,anisotropyMap:Z,clearcoat:D,clearcoatMap:ye,clearcoatNormalMap:oe,clearcoatRoughnessMap:Ae,dispersion:C,iridescence:X,iridescenceMap:we,iridescenceThicknessMap:se,sheen:J,sheenColorMap:pe,sheenRoughnessMap:Ie,specularMap:be,specularColorMap:he,specularIntensityMap:Be,transmission:te,transmissionMap:H,thicknessMap:ae,gradientMap:ce,opaque:_.transparent===!1&&_.blending===yi&&_.alphaToCoverage===!1,alphaMap:Me,alphaTest:ne,alphaHash:ee,combine:_.combine,mapUv:De&&g(_.map.channel),aoMapUv:Ze&&g(_.aoMap.channel),lightMapUv:Ne&&g(_.lightMap.channel),bumpMapUv:Ce&&g(_.bumpMap.channel),normalMapUv:xe&&g(_.normalMap.channel),displacementMapUv:Ke&&g(_.displacementMap.channel),emissiveMapUv:ue&&g(_.emissiveMap.channel),metalnessMapUv:Fe&&g(_.metalnessMap.channel),roughnessMapUv:at&&g(_.roughnessMap.channel),anisotropyMapUv:Z&&g(_.anisotropyMap.channel),clearcoatMapUv:ye&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:oe&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:se&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&g(_.sheenRoughnessMap.channel),specularMapUv:be&&g(_.specularMap.channel),specularColorMapUv:he&&g(_.specularColorMap.channel),specularIntensityMapUv:Be&&g(_.specularIntensityMap.channel),transmissionMapUv:H&&g(_.transmissionMap.channel),thicknessMapUv:ae&&g(_.thicknessMap.channel),alphaMapUv:Me&&g(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(xe||it),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(De||Me),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:le,skinning:L.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:Q,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&b.length>0,shadowMapType:s.shadowMap.type,toneMapping:Oe,decodeVideoTexture:De&&_.map.isVideoTexture===!0&&qe.getTransfer(_.map.colorSpace)===je,decodeVideoTextureEmissive:ue&&_.emissiveMap.isVideoTexture===!0&&qe.getTransfer(_.emissiveMap.colorSpace)===je,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ht,flipSided:_.side===Tt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Te&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&_.extensions.multiDraw===!0||me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return tt.vertexUv1s=u.has(1),tt.vertexUv2s=u.has(2),tt.vertexUv3s=u.has(3),u.clear(),tt}function v(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const b in _.defines)M.push(b),M.push(_.defines[b]);return _.isRawShaderMaterial===!1&&(T(M,_),w(M,_),M.push(s.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function T(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function w(_,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),_.push(a.mask)}function A(_){const M=m[_.type];let b;if(M){const R=Kt[M];b=_f.clone(R.uniforms)}else b=_.uniforms;return b}function x(_,M){let b;for(let R=0,L=c.length;R<L;R++){const z=c[R];if(z.cacheKey===M){b=z,++b.usedTimes;break}}return b===void 0&&(b=new Kp(s,M,_,n),c.push(b)),b}function y(_){if(--_.usedTimes===0){const M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),_.destroy()}}function S(_){f.remove(_)}function E(){f.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:A,acquireProgram:x,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:E}}function Qp(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function r(o,a,f){s.get(o)[a]=f}function n(){s=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:n}}function em(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Jo(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function jo(){const s=[];let e=0;const t=[],i=[],r=[];function n(){e=0,t.length=0,i.length=0,r.length=0}function o(d,h,l,m,g,p){let v=s[e];return v===void 0?(v={id:d.id,object:d,geometry:h,material:l,groupOrder:m,renderOrder:d.renderOrder,z:g,group:p},s[e]=v):(v.id=d.id,v.object=d,v.geometry=h,v.material=l,v.groupOrder=m,v.renderOrder=d.renderOrder,v.z=g,v.group=p),e++,v}function a(d,h,l,m,g,p){const v=o(d,h,l,m,g,p);l.transmission>0?i.push(v):l.transparent===!0?r.push(v):t.push(v)}function f(d,h,l,m,g,p){const v=o(d,h,l,m,g,p);l.transmission>0?i.unshift(v):l.transparent===!0?r.unshift(v):t.unshift(v)}function u(d,h){t.length>1&&t.sort(d||em),i.length>1&&i.sort(h||Jo),r.length>1&&r.sort(h||Jo)}function c(){for(let d=e,h=s.length;d<h;d++){const l=s[d];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:t,transmissive:i,transparent:r,init:n,push:a,unshift:f,finish:c,sort:u}}function tm(){let s=new WeakMap;function e(i,r){const n=s.get(i);let o;return n===void 0?(o=new jo,s.set(i,[o])):r>=n.length?(o=new jo,n.push(o)):o=n[r],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function nm(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Y,color:new Xe};break;case"SpotLight":t={position:new Y,direction:new Y,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return s[e.id]=t,t}}}function im(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let rm=0;function sm(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function am(s){const e=new nm,t=im(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new Y);const r=new Y,n=new ct,o=new ct;function a(u){let c=0,d=0,h=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let l=0,m=0,g=0,p=0,v=0,T=0,w=0,A=0,x=0,y=0,S=0;u.sort(sm);for(let _=0,M=u.length;_<M;_++){const b=u[_],R=b.color,L=b.intensity,z=b.distance,I=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)c+=R.r*L,d+=R.g*L,h+=R.b*L;else if(b.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(b.sh.coefficients[B],L);S++}else if(b.isDirectionalLight){const B=e.get(b);if(B.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const U=b.shadow,N=t.get(b);N.shadowIntensity=U.intensity,N.shadowBias=U.bias,N.shadowNormalBias=U.normalBias,N.shadowRadius=U.radius,N.shadowMapSize=U.mapSize,i.directionalShadow[l]=N,i.directionalShadowMap[l]=I,i.directionalShadowMatrix[l]=b.shadow.matrix,T++}i.directional[l]=B,l++}else if(b.isSpotLight){const B=e.get(b);B.position.setFromMatrixPosition(b.matrixWorld),B.color.copy(R).multiplyScalar(L),B.distance=z,B.coneCos=Math.cos(b.angle),B.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),B.decay=b.decay,i.spot[g]=B;const U=b.shadow;if(b.map&&(i.spotLightMap[x]=b.map,x++,U.updateMatrices(b),b.castShadow&&y++),i.spotLightMatrix[g]=U.matrix,b.castShadow){const N=t.get(b);N.shadowIntensity=U.intensity,N.shadowBias=U.bias,N.shadowNormalBias=U.normalBias,N.shadowRadius=U.radius,N.shadowMapSize=U.mapSize,i.spotShadow[g]=N,i.spotShadowMap[g]=I,A++}g++}else if(b.isRectAreaLight){const B=e.get(b);B.color.copy(R).multiplyScalar(L),B.halfWidth.set(b.width*.5,0,0),B.halfHeight.set(0,b.height*.5,0),i.rectArea[p]=B,p++}else if(b.isPointLight){const B=e.get(b);if(B.color.copy(b.color).multiplyScalar(b.intensity),B.distance=b.distance,B.decay=b.decay,b.castShadow){const U=b.shadow,N=t.get(b);N.shadowIntensity=U.intensity,N.shadowBias=U.bias,N.shadowNormalBias=U.normalBias,N.shadowRadius=U.radius,N.shadowMapSize=U.mapSize,N.shadowCameraNear=U.camera.near,N.shadowCameraFar=U.camera.far,i.pointShadow[m]=N,i.pointShadowMap[m]=I,i.pointShadowMatrix[m]=b.shadow.matrix,w++}i.point[m]=B,m++}else if(b.isHemisphereLight){const B=e.get(b);B.skyColor.copy(b.color).multiplyScalar(L),B.groundColor.copy(b.groundColor).multiplyScalar(L),i.hemi[v]=B,v++}}p>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=h;const E=i.hash;(E.directionalLength!==l||E.pointLength!==m||E.spotLength!==g||E.rectAreaLength!==p||E.hemiLength!==v||E.numDirectionalShadows!==T||E.numPointShadows!==w||E.numSpotShadows!==A||E.numSpotMaps!==x||E.numLightProbes!==S)&&(i.directional.length=l,i.spot.length=g,i.rectArea.length=p,i.point.length=m,i.hemi.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=A+x-y,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=S,E.directionalLength=l,E.pointLength=m,E.spotLength=g,E.rectAreaLength=p,E.hemiLength=v,E.numDirectionalShadows=T,E.numPointShadows=w,E.numSpotShadows=A,E.numSpotMaps=x,E.numLightProbes=S,i.version=rm++)}function f(u,c){let d=0,h=0,l=0,m=0,g=0;const p=c.matrixWorldInverse;for(let v=0,T=u.length;v<T;v++){const w=u[v];if(w.isDirectionalLight){const A=i.directional[d];A.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),d++}else if(w.isSpotLight){const A=i.spot[l];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),l++}else if(w.isRectAreaLight){const A=i.rectArea[m];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),o.identity(),n.copy(w.matrixWorld),n.premultiply(p),o.extractRotation(n),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),m++}else if(w.isPointLight){const A=i.point[h];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),h++}else if(w.isHemisphereLight){const A=i.hemi[g];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(p),g++}}}return{setup:a,setupView:f,state:i}}function Qo(s){const e=new am(s),t=[],i=[];function r(c){u.camera=c,t.length=0,i.length=0}function n(c){t.push(c)}function o(c){i.push(c)}function a(){e.setup(t)}function f(c){e.setupView(t,c)}const u={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:a,setupLightsView:f,pushLight:n,pushShadow:o}}function om(s){let e=new WeakMap;function t(r,n=0){const o=e.get(r);let a;return o===void 0?(a=new Qo(s),e.set(r,[a])):n>=o.length?(a=new Qo(s),o.push(a)):a=o[n],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const lm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cm=`uniform sampler2D shadow_pass;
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
}`;function fm(s,e,t){let i=new Va;const r=new Ve,n=new Ve,o=new lt,a=new Pf({depthPacking:Vc}),f=new Df,u={},c=t.maxTextureSize,d={[wn]:Tt,[Tt]:wn,[Ht]:Ht},h=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:lm,fragmentShader:cm}),l=h.clone();l.defines.HORIZONTAL_PASS=1;const m=new tn;m.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Et(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ll;let v=this.type;this.render=function(y,S,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;const _=s.getRenderTarget(),M=s.getActiveCubeFace(),b=s.getActiveMipmapLevel(),R=s.state;R.setBlending(En),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const L=v!==cn&&this.type===cn,z=v===cn&&this.type!==cn;for(let I=0,B=y.length;I<B;I++){const U=y[I],N=U.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);const F=N.getFrameExtents();if(r.multiply(F),n.copy(N.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(n.x=Math.floor(c/F.x),r.x=n.x*F.x,N.mapSize.x=n.x),r.y>c&&(n.y=Math.floor(c/F.y),r.y=n.y*F.y,N.mapSize.y=n.y)),N.map===null||L===!0||z===!0){const V=this.type!==cn?{minFilter:Gt,magFilter:Gt}:{};N.map!==null&&N.map.dispose(),N.map=new $n(r.x,r.y,V),N.map.texture.name=U.name+".shadowMap",N.camera.updateProjectionMatrix()}s.setRenderTarget(N.map),s.clear();const W=N.getViewportCount();for(let V=0;V<W;V++){const Q=N.getViewport(V);o.set(n.x*Q.x,n.y*Q.y,n.x*Q.z,n.y*Q.w),R.viewport(o),N.updateMatrices(U,V),i=N.getFrustum(),A(S,E,N.camera,U,this.type)}N.isPointLightShadow!==!0&&this.type===cn&&T(N,E),N.needsUpdate=!1}v=this.type,p.needsUpdate=!1,s.setRenderTarget(_,M,b)};function T(y,S){const E=e.update(g);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,l.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,l.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new $n(r.x,r.y)),h.uniforms.shadow_pass.value=y.map.texture,h.uniforms.resolution.value=y.mapSize,h.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(S,null,E,h,g,null),l.uniforms.shadow_pass.value=y.mapPass.texture,l.uniforms.resolution.value=y.mapSize,l.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(S,null,E,l,g,null)}function w(y,S,E,_){let M=null;const b=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(b!==void 0)M=b;else if(M=E.isPointLight===!0?f:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const R=M.uuid,L=S.uuid;let z=u[R];z===void 0&&(z={},u[R]=z);let I=z[L];I===void 0&&(I=M.clone(),z[L]=I,S.addEventListener("dispose",x)),M=I}if(M.visible=S.visible,M.wireframe=S.wireframe,_===cn?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:d[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const R=s.properties.get(M);R.light=E}return M}function A(y,S,E,_,M){if(y.visible===!1)return;if(y.layers.test(S.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&M===cn)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);const L=e.update(y),z=y.material;if(Array.isArray(z)){const I=L.groups;for(let B=0,U=I.length;B<U;B++){const N=I[B],F=z[N.materialIndex];if(F&&F.visible){const W=w(y,F,_,M);y.onBeforeShadow(s,y,S,E,L,W,N),s.renderBufferDirect(E,null,L,W,y,N),y.onAfterShadow(s,y,S,E,L,W,N)}}}else if(z.visible){const I=w(y,z,_,M);y.onBeforeShadow(s,y,S,E,L,I,null),s.renderBufferDirect(E,null,L,I,y,null),y.onAfterShadow(s,y,S,E,L,I,null)}}const R=y.children;for(let L=0,z=R.length;L<z;L++)A(R[L],S,E,_,M)}function x(y){y.target.removeEventListener("dispose",x);for(const E in u){const _=u[E],M=y.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}const um={[zs]:Hs,[Vs]:Ws,[ks]:Xs,[bi]:Gs,[Hs]:zs,[Ws]:Vs,[Xs]:ks,[Gs]:bi};function hm(s,e){function t(){let H=!1;const ae=new lt;let ce=null;const Me=new lt(0,0,0,0);return{setMask:function(ne){ce!==ne&&!H&&(s.colorMask(ne,ne,ne,ne),ce=ne)},setLocked:function(ne){H=ne},setClear:function(ne,ee,Te,Oe,tt){tt===!0&&(ne*=Oe,ee*=Oe,Te*=Oe),ae.set(ne,ee,Te,Oe),Me.equals(ae)===!1&&(s.clearColor(ne,ee,Te,Oe),Me.copy(ae))},reset:function(){H=!1,ce=null,Me.set(-1,0,0,0)}}}function i(){let H=!1,ae=!1,ce=null,Me=null,ne=null;return{setReversed:function(ee){if(ae!==ee){const Te=e.get("EXT_clip_control");ee?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),ae=ee;const Oe=ne;ne=null,this.setClear(Oe)}},getReversed:function(){return ae},setTest:function(ee){ee?j(s.DEPTH_TEST):le(s.DEPTH_TEST)},setMask:function(ee){ce!==ee&&!H&&(s.depthMask(ee),ce=ee)},setFunc:function(ee){if(ae&&(ee=um[ee]),Me!==ee){switch(ee){case zs:s.depthFunc(s.NEVER);break;case Hs:s.depthFunc(s.ALWAYS);break;case Vs:s.depthFunc(s.LESS);break;case bi:s.depthFunc(s.LEQUAL);break;case ks:s.depthFunc(s.EQUAL);break;case Gs:s.depthFunc(s.GEQUAL);break;case Ws:s.depthFunc(s.GREATER);break;case Xs:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Me=ee}},setLocked:function(ee){H=ee},setClear:function(ee){ne!==ee&&(ae&&(ee=1-ee),s.clearDepth(ee),ne=ee)},reset:function(){H=!1,ce=null,Me=null,ne=null,ae=!1}}}function r(){let H=!1,ae=null,ce=null,Me=null,ne=null,ee=null,Te=null,Oe=null,tt=null;return{setTest:function($e){H||($e?j(s.STENCIL_TEST):le(s.STENCIL_TEST))},setMask:function($e){ae!==$e&&!H&&(s.stencilMask($e),ae=$e)},setFunc:function($e,nn,Xt){(ce!==$e||Me!==nn||ne!==Xt)&&(s.stencilFunc($e,nn,Xt),ce=$e,Me=nn,ne=Xt)},setOp:function($e,nn,Xt){(ee!==$e||Te!==nn||Oe!==Xt)&&(s.stencilOp($e,nn,Xt),ee=$e,Te=nn,Oe=Xt)},setLocked:function($e){H=$e},setClear:function($e){tt!==$e&&(s.clearStencil($e),tt=$e)},reset:function(){H=!1,ae=null,ce=null,Me=null,ne=null,ee=null,Te=null,Oe=null,tt=null}}}const n=new t,o=new i,a=new r,f=new WeakMap,u=new WeakMap;let c={},d={},h=new WeakMap,l=[],m=null,g=!1,p=null,v=null,T=null,w=null,A=null,x=null,y=null,S=new Xe(0,0,0),E=0,_=!1,M=null,b=null,R=null,L=null,z=null;const I=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,U=0;const N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(N)[1]),B=U>=1):N.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),B=U>=2);let F=null,W={};const V=s.getParameter(s.SCISSOR_BOX),Q=s.getParameter(s.VIEWPORT),ie=new lt().fromArray(V),ge=new lt().fromArray(Q);function Se(H,ae,ce,Me){const ne=new Uint8Array(4),ee=s.createTexture();s.bindTexture(H,ee),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Te=0;Te<ce;Te++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(ae,0,s.RGBA,1,1,Me,0,s.RGBA,s.UNSIGNED_BYTE,ne):s.texImage2D(ae+Te,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ne);return ee}const q={};q[s.TEXTURE_2D]=Se(s.TEXTURE_2D,s.TEXTURE_2D,1),q[s.TEXTURE_CUBE_MAP]=Se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[s.TEXTURE_2D_ARRAY]=Se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),q[s.TEXTURE_3D]=Se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),n.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(s.DEPTH_TEST),o.setFunc(bi),Ce(!1),xe(to),j(s.CULL_FACE),Ze(En);function j(H){c[H]!==!0&&(s.enable(H),c[H]=!0)}function le(H){c[H]!==!1&&(s.disable(H),c[H]=!1)}function ve(H,ae){return d[H]!==ae?(s.bindFramebuffer(H,ae),d[H]=ae,H===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ae),H===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ae),!0):!1}function me(H,ae){let ce=l,Me=!1;if(H){ce=h.get(ae),ce===void 0&&(ce=[],h.set(ae,ce));const ne=H.textures;if(ce.length!==ne.length||ce[0]!==s.COLOR_ATTACHMENT0){for(let ee=0,Te=ne.length;ee<Te;ee++)ce[ee]=s.COLOR_ATTACHMENT0+ee;ce.length=ne.length,Me=!0}}else ce[0]!==s.BACK&&(ce[0]=s.BACK,Me=!0);Me&&s.drawBuffers(ce)}function De(H){return m!==H?(s.useProgram(H),m=H,!0):!1}const We={[zn]:s.FUNC_ADD,[dc]:s.FUNC_SUBTRACT,[pc]:s.FUNC_REVERSE_SUBTRACT};We[mc]=s.MIN,We[gc]=s.MAX;const O={[vc]:s.ZERO,[xc]:s.ONE,[_c]:s.SRC_COLOR,[Os]:s.SRC_ALPHA,[Ac]:s.SRC_ALPHA_SATURATE,[Ec]:s.DST_COLOR,[Sc]:s.DST_ALPHA,[Mc]:s.ONE_MINUS_SRC_COLOR,[Bs]:s.ONE_MINUS_SRC_ALPHA,[Tc]:s.ONE_MINUS_DST_COLOR,[yc]:s.ONE_MINUS_DST_ALPHA,[wc]:s.CONSTANT_COLOR,[bc]:s.ONE_MINUS_CONSTANT_COLOR,[Rc]:s.CONSTANT_ALPHA,[Cc]:s.ONE_MINUS_CONSTANT_ALPHA};function Ze(H,ae,ce,Me,ne,ee,Te,Oe,tt,$e){if(H===En){g===!0&&(le(s.BLEND),g=!1);return}if(g===!1&&(j(s.BLEND),g=!0),H!==hc){if(H!==p||$e!==_){if((v!==zn||A!==zn)&&(s.blendEquation(s.FUNC_ADD),v=zn,A=zn),$e)switch(H){case yi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case no:s.blendFunc(s.ONE,s.ONE);break;case io:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ro:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case yi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case no:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case io:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ro:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}T=null,w=null,x=null,y=null,S.set(0,0,0),E=0,p=H,_=$e}return}ne=ne||ae,ee=ee||ce,Te=Te||Me,(ae!==v||ne!==A)&&(s.blendEquationSeparate(We[ae],We[ne]),v=ae,A=ne),(ce!==T||Me!==w||ee!==x||Te!==y)&&(s.blendFuncSeparate(O[ce],O[Me],O[ee],O[Te]),T=ce,w=Me,x=ee,y=Te),(Oe.equals(S)===!1||tt!==E)&&(s.blendColor(Oe.r,Oe.g,Oe.b,tt),S.copy(Oe),E=tt),p=H,_=!1}function Ne(H,ae){H.side===Ht?le(s.CULL_FACE):j(s.CULL_FACE);let ce=H.side===Tt;ae&&(ce=!ce),Ce(ce),H.blending===yi&&H.transparent===!1?Ze(En):Ze(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),n.setMask(H.colorWrite);const Me=H.stencilWrite;a.setTest(Me),Me&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ue(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?j(s.SAMPLE_ALPHA_TO_COVERAGE):le(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(H){M!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),M=H)}function xe(H){H!==cc?(j(s.CULL_FACE),H!==b&&(H===to?s.cullFace(s.BACK):H===fc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):le(s.CULL_FACE),b=H}function Ke(H){H!==R&&(B&&s.lineWidth(H),R=H)}function ue(H,ae,ce){H?(j(s.POLYGON_OFFSET_FILL),(L!==ae||z!==ce)&&(s.polygonOffset(ae,ce),L=ae,z=ce)):le(s.POLYGON_OFFSET_FILL)}function Fe(H){H?j(s.SCISSOR_TEST):le(s.SCISSOR_TEST)}function at(H){H===void 0&&(H=s.TEXTURE0+I-1),F!==H&&(s.activeTexture(H),F=H)}function it(H,ae,ce){ce===void 0&&(F===null?ce=s.TEXTURE0+I-1:ce=F);let Me=W[ce];Me===void 0&&(Me={type:void 0,texture:void 0},W[ce]=Me),(Me.type!==H||Me.texture!==ae)&&(F!==ce&&(s.activeTexture(ce),F=ce),s.bindTexture(H,ae||q[H]),Me.type=H,Me.texture=ae)}function D(){const H=W[F];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function C(){try{s.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function X(){try{s.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function J(){try{s.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function te(){try{s.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Z(){try{s.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ye(){try{s.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function oe(){try{s.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ae(){try{s.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function we(){try{s.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function se(){try{s.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pe(H){ie.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),ie.copy(H))}function Ie(H){ge.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),ge.copy(H))}function be(H,ae){let ce=u.get(ae);ce===void 0&&(ce=new WeakMap,u.set(ae,ce));let Me=ce.get(H);Me===void 0&&(Me=s.getUniformBlockIndex(ae,H.name),ce.set(H,Me))}function he(H,ae){const Me=u.get(ae).get(H);f.get(ae)!==Me&&(s.uniformBlockBinding(ae,Me,H.__bindingPointIndex),f.set(ae,Me))}function Be(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},F=null,W={},d={},h=new WeakMap,l=[],m=null,g=!1,p=null,v=null,T=null,w=null,A=null,x=null,y=null,S=new Xe(0,0,0),E=0,_=!1,M=null,b=null,R=null,L=null,z=null,ie.set(0,0,s.canvas.width,s.canvas.height),ge.set(0,0,s.canvas.width,s.canvas.height),n.reset(),o.reset(),a.reset()}return{buffers:{color:n,depth:o,stencil:a},enable:j,disable:le,bindFramebuffer:ve,drawBuffers:me,useProgram:De,setBlending:Ze,setMaterial:Ne,setFlipSided:Ce,setCullFace:xe,setLineWidth:Ke,setPolygonOffset:ue,setScissorTest:Fe,activeTexture:at,bindTexture:it,unbindTexture:D,compressedTexImage2D:C,compressedTexImage3D:X,texImage2D:we,texImage3D:se,updateUBOMapping:be,uniformBlockBinding:he,texStorage2D:oe,texStorage3D:Ae,texSubImage2D:J,texSubImage3D:te,compressedTexSubImage2D:Z,compressedTexSubImage3D:ye,scissor:pe,viewport:Ie,reset:Be}}function dm(s,e,t,i,r,n,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ve,c=new WeakMap;let d;const h=new WeakMap;let l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,C){return l?new OffscreenCanvas(D,C):er("canvas")}function g(D,C,X){let J=1;const te=it(D);if((te.width>X||te.height>X)&&(J=X/Math.max(te.width,te.height)),J<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Z=Math.floor(J*te.width),ye=Math.floor(J*te.height);d===void 0&&(d=m(Z,ye));const oe=C?m(Z,ye):d;return oe.width=Z,oe.height=ye,oe.getContext("2d").drawImage(D,0,0,Z,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Z+"x"+ye+")."),oe}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),D;return D}function p(D){return D.generateMipmaps}function v(D){s.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(D,C,X,J,te=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Z=C;if(C===s.RED&&(X===s.FLOAT&&(Z=s.R32F),X===s.HALF_FLOAT&&(Z=s.R16F),X===s.UNSIGNED_BYTE&&(Z=s.R8)),C===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(Z=s.R8UI),X===s.UNSIGNED_SHORT&&(Z=s.R16UI),X===s.UNSIGNED_INT&&(Z=s.R32UI),X===s.BYTE&&(Z=s.R8I),X===s.SHORT&&(Z=s.R16I),X===s.INT&&(Z=s.R32I)),C===s.RG&&(X===s.FLOAT&&(Z=s.RG32F),X===s.HALF_FLOAT&&(Z=s.RG16F),X===s.UNSIGNED_BYTE&&(Z=s.RG8)),C===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(Z=s.RG8UI),X===s.UNSIGNED_SHORT&&(Z=s.RG16UI),X===s.UNSIGNED_INT&&(Z=s.RG32UI),X===s.BYTE&&(Z=s.RG8I),X===s.SHORT&&(Z=s.RG16I),X===s.INT&&(Z=s.RG32I)),C===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),X===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),X===s.UNSIGNED_INT&&(Z=s.RGB32UI),X===s.BYTE&&(Z=s.RGB8I),X===s.SHORT&&(Z=s.RGB16I),X===s.INT&&(Z=s.RGB32I)),C===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),X===s.UNSIGNED_INT&&(Z=s.RGBA32UI),X===s.BYTE&&(Z=s.RGBA8I),X===s.SHORT&&(Z=s.RGBA16I),X===s.INT&&(Z=s.RGBA32I)),C===s.RGB&&(X===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),C===s.RGBA){const ye=te?Br:qe.getTransfer(J);X===s.FLOAT&&(Z=s.RGBA32F),X===s.HALF_FLOAT&&(Z=s.RGBA16F),X===s.UNSIGNED_BYTE&&(Z=ye===je?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function A(D,C){let X;return D?C===null||C===Kn||C===Ji?X=s.DEPTH24_STENCIL8:C===un?X=s.DEPTH32F_STENCIL8:C===Zi&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Kn||C===Ji?X=s.DEPTH_COMPONENT24:C===un?X=s.DEPTH_COMPONENT32F:C===Zi&&(X=s.DEPTH_COMPONENT16),X}function x(D,C){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==Gt&&D.minFilter!==Vt?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function y(D){const C=D.target;C.removeEventListener("dispose",y),E(C),C.isVideoTexture&&c.delete(C)}function S(D){const C=D.target;C.removeEventListener("dispose",S),M(C)}function E(D){const C=i.get(D);if(C.__webglInit===void 0)return;const X=D.source,J=h.get(X);if(J){const te=J[C.__cacheKey];te.usedTimes--,te.usedTimes===0&&_(D),Object.keys(J).length===0&&h.delete(X)}i.remove(D)}function _(D){const C=i.get(D);s.deleteTexture(C.__webglTexture);const X=D.source,J=h.get(X);delete J[C.__cacheKey],o.memory.textures--}function M(D){const C=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(C.__webglFramebuffer[J]))for(let te=0;te<C.__webglFramebuffer[J].length;te++)s.deleteFramebuffer(C.__webglFramebuffer[J][te]);else s.deleteFramebuffer(C.__webglFramebuffer[J]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[J])}else{if(Array.isArray(C.__webglFramebuffer))for(let J=0;J<C.__webglFramebuffer.length;J++)s.deleteFramebuffer(C.__webglFramebuffer[J]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let J=0;J<C.__webglColorRenderbuffer.length;J++)C.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[J]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const X=D.textures;for(let J=0,te=X.length;J<te;J++){const Z=i.get(X[J]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(X[J])}i.remove(D)}let b=0;function R(){b=0}function L(){const D=b;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),b+=1,D}function z(D){const C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function I(D,C){const X=i.get(D);if(D.isVideoTexture&&Fe(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&X.__version!==D.version){const J=D.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(X,D,C);return}}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+C)}function B(D,C){const X=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){q(X,D,C);return}t.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+C)}function U(D,C){const X=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){q(X,D,C);return}t.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+C)}function N(D,C){const X=i.get(D);if(D.version>0&&X.__version!==D.version){j(X,D,C);return}t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+C)}const F={[Ks]:s.REPEAT,[Gn]:s.CLAMP_TO_EDGE,[$s]:s.MIRRORED_REPEAT},W={[Gt]:s.NEAREST,[zc]:s.NEAREST_MIPMAP_NEAREST,[or]:s.NEAREST_MIPMAP_LINEAR,[Vt]:s.LINEAR,[Qr]:s.LINEAR_MIPMAP_NEAREST,[Wn]:s.LINEAR_MIPMAP_LINEAR},V={[Gc]:s.NEVER,[$c]:s.ALWAYS,[Wc]:s.LESS,[Ml]:s.LEQUAL,[Xc]:s.EQUAL,[Kc]:s.GEQUAL,[Yc]:s.GREATER,[qc]:s.NOTEQUAL};function Q(D,C){if(C.type===un&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Vt||C.magFilter===Qr||C.magFilter===or||C.magFilter===Wn||C.minFilter===Vt||C.minFilter===Qr||C.minFilter===or||C.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,F[C.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,F[C.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,F[C.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,W[C.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,W[C.minFilter]),C.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,V[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Gt||C.minFilter!==or&&C.minFilter!==Wn||C.type===un&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function ie(D,C){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",y));const J=C.source;let te=h.get(J);te===void 0&&(te={},h.set(J,te));const Z=z(C);if(Z!==D.__cacheKey){te[Z]===void 0&&(te[Z]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),te[Z].usedTimes++;const ye=te[D.__cacheKey];ye!==void 0&&(te[D.__cacheKey].usedTimes--,ye.usedTimes===0&&_(C)),D.__cacheKey=Z,D.__webglTexture=te[Z].texture}return X}function ge(D,C,X){return Math.floor(Math.floor(D/X)/C)}function Se(D,C,X,J){const Z=D.updateRanges;if(Z.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,X,J,C.data);else{Z.sort((se,pe)=>se.start-pe.start);let ye=0;for(let se=1;se<Z.length;se++){const pe=Z[ye],Ie=Z[se],be=pe.start+pe.count,he=ge(Ie.start,C.width,4),Be=ge(pe.start,C.width,4);Ie.start<=be+1&&he===Be&&ge(Ie.start+Ie.count-1,C.width,4)===he?pe.count=Math.max(pe.count,Ie.start+Ie.count-pe.start):(++ye,Z[ye]=Ie)}Z.length=ye+1;const oe=s.getParameter(s.UNPACK_ROW_LENGTH),Ae=s.getParameter(s.UNPACK_SKIP_PIXELS),we=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let se=0,pe=Z.length;se<pe;se++){const Ie=Z[se],be=Math.floor(Ie.start/4),he=Math.ceil(Ie.count/4),Be=be%C.width,H=Math.floor(be/C.width),ae=he,ce=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Be),s.pixelStorei(s.UNPACK_SKIP_ROWS,H),t.texSubImage2D(s.TEXTURE_2D,0,Be,H,ae,ce,X,J,C.data)}D.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,oe),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ae),s.pixelStorei(s.UNPACK_SKIP_ROWS,we)}}function q(D,C,X){let J=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(J=s.TEXTURE_3D);const te=ie(D,C),Z=C.source;t.bindTexture(J,D.__webglTexture,s.TEXTURE0+X);const ye=i.get(Z);if(Z.version!==ye.__version||te===!0){t.activeTexture(s.TEXTURE0+X);const oe=qe.getPrimaries(qe.workingColorSpace),Ae=C.colorSpace===Mn?null:qe.getPrimaries(C.colorSpace),we=C.colorSpace===Mn||oe===Ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let se=g(C.image,!1,r.maxTextureSize);se=at(C,se);const pe=n.convert(C.format,C.colorSpace),Ie=n.convert(C.type);let be=w(C.internalFormat,pe,Ie,C.colorSpace,C.isVideoTexture);Q(J,C);let he;const Be=C.mipmaps,H=C.isVideoTexture!==!0,ae=ye.__version===void 0||te===!0,ce=Z.dataReady,Me=x(C,se);if(C.isDepthTexture)be=A(C.format===Qi,C.type),ae&&(H?t.texStorage2D(s.TEXTURE_2D,1,be,se.width,se.height):t.texImage2D(s.TEXTURE_2D,0,be,se.width,se.height,0,pe,Ie,null));else if(C.isDataTexture)if(Be.length>0){H&&ae&&t.texStorage2D(s.TEXTURE_2D,Me,be,Be[0].width,Be[0].height);for(let ne=0,ee=Be.length;ne<ee;ne++)he=Be[ne],H?ce&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,he.width,he.height,pe,Ie,he.data):t.texImage2D(s.TEXTURE_2D,ne,be,he.width,he.height,0,pe,Ie,he.data);C.generateMipmaps=!1}else H?(ae&&t.texStorage2D(s.TEXTURE_2D,Me,be,se.width,se.height),ce&&Se(C,se,pe,Ie)):t.texImage2D(s.TEXTURE_2D,0,be,se.width,se.height,0,pe,Ie,se.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){H&&ae&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Me,be,Be[0].width,Be[0].height,se.depth);for(let ne=0,ee=Be.length;ne<ee;ne++)if(he=Be[ne],C.format!==kt)if(pe!==null)if(H){if(ce)if(C.layerUpdates.size>0){const Te=Co(he.width,he.height,C.format,C.type);for(const Oe of C.layerUpdates){const tt=he.data.subarray(Oe*Te/he.data.BYTES_PER_ELEMENT,(Oe+1)*Te/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,Oe,he.width,he.height,1,pe,tt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,0,he.width,he.height,se.depth,pe,he.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ne,be,he.width,he.height,se.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?ce&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,0,he.width,he.height,se.depth,pe,Ie,he.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ne,be,he.width,he.height,se.depth,0,pe,Ie,he.data)}else{H&&ae&&t.texStorage2D(s.TEXTURE_2D,Me,be,Be[0].width,Be[0].height);for(let ne=0,ee=Be.length;ne<ee;ne++)he=Be[ne],C.format!==kt?pe!==null?H?ce&&t.compressedTexSubImage2D(s.TEXTURE_2D,ne,0,0,he.width,he.height,pe,he.data):t.compressedTexImage2D(s.TEXTURE_2D,ne,be,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?ce&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,he.width,he.height,pe,Ie,he.data):t.texImage2D(s.TEXTURE_2D,ne,be,he.width,he.height,0,pe,Ie,he.data)}else if(C.isDataArrayTexture)if(H){if(ae&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Me,be,se.width,se.height,se.depth),ce)if(C.layerUpdates.size>0){const ne=Co(se.width,se.height,C.format,C.type);for(const ee of C.layerUpdates){const Te=se.data.subarray(ee*ne/se.data.BYTES_PER_ELEMENT,(ee+1)*ne/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ee,se.width,se.height,1,pe,Ie,Te)}C.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,pe,Ie,se.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,be,se.width,se.height,se.depth,0,pe,Ie,se.data);else if(C.isData3DTexture)H?(ae&&t.texStorage3D(s.TEXTURE_3D,Me,be,se.width,se.height,se.depth),ce&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,pe,Ie,se.data)):t.texImage3D(s.TEXTURE_3D,0,be,se.width,se.height,se.depth,0,pe,Ie,se.data);else if(C.isFramebufferTexture){if(ae)if(H)t.texStorage2D(s.TEXTURE_2D,Me,be,se.width,se.height);else{let ne=se.width,ee=se.height;for(let Te=0;Te<Me;Te++)t.texImage2D(s.TEXTURE_2D,Te,be,ne,ee,0,pe,Ie,null),ne>>=1,ee>>=1}}else if(Be.length>0){if(H&&ae){const ne=it(Be[0]);t.texStorage2D(s.TEXTURE_2D,Me,be,ne.width,ne.height)}for(let ne=0,ee=Be.length;ne<ee;ne++)he=Be[ne],H?ce&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,pe,Ie,he):t.texImage2D(s.TEXTURE_2D,ne,be,pe,Ie,he);C.generateMipmaps=!1}else if(H){if(ae){const ne=it(se);t.texStorage2D(s.TEXTURE_2D,Me,be,ne.width,ne.height)}ce&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,pe,Ie,se)}else t.texImage2D(s.TEXTURE_2D,0,be,pe,Ie,se);p(C)&&v(J),ye.__version=Z.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function j(D,C,X){if(C.image.length!==6)return;const J=ie(D,C),te=C.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+X);const Z=i.get(te);if(te.version!==Z.__version||J===!0){t.activeTexture(s.TEXTURE0+X);const ye=qe.getPrimaries(qe.workingColorSpace),oe=C.colorSpace===Mn?null:qe.getPrimaries(C.colorSpace),Ae=C.colorSpace===Mn||ye===oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const we=C.isCompressedTexture||C.image[0].isCompressedTexture,se=C.image[0]&&C.image[0].isDataTexture,pe=[];for(let ee=0;ee<6;ee++)!we&&!se?pe[ee]=g(C.image[ee],!0,r.maxCubemapSize):pe[ee]=se?C.image[ee].image:C.image[ee],pe[ee]=at(C,pe[ee]);const Ie=pe[0],be=n.convert(C.format,C.colorSpace),he=n.convert(C.type),Be=w(C.internalFormat,be,he,C.colorSpace),H=C.isVideoTexture!==!0,ae=Z.__version===void 0||J===!0,ce=te.dataReady;let Me=x(C,Ie);Q(s.TEXTURE_CUBE_MAP,C);let ne;if(we){H&&ae&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Me,Be,Ie.width,Ie.height);for(let ee=0;ee<6;ee++){ne=pe[ee].mipmaps;for(let Te=0;Te<ne.length;Te++){const Oe=ne[Te];C.format!==kt?be!==null?H?ce&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,0,0,Oe.width,Oe.height,be,Oe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,Be,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,0,0,Oe.width,Oe.height,be,he,Oe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,Be,Oe.width,Oe.height,0,be,he,Oe.data)}}}else{if(ne=C.mipmaps,H&&ae){ne.length>0&&Me++;const ee=it(pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Me,Be,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(se){H?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,pe[ee].width,pe[ee].height,be,he,pe[ee].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Be,pe[ee].width,pe[ee].height,0,be,he,pe[ee].data);for(let Te=0;Te<ne.length;Te++){const tt=ne[Te].image[ee].image;H?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,0,0,tt.width,tt.height,be,he,tt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,Be,tt.width,tt.height,0,be,he,tt.data)}}else{H?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,be,he,pe[ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Be,be,he,pe[ee]);for(let Te=0;Te<ne.length;Te++){const Oe=ne[Te];H?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,0,0,be,he,Oe.image[ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,Be,be,he,Oe.image[ee])}}}p(C)&&v(s.TEXTURE_CUBE_MAP),Z.__version=te.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function le(D,C,X,J,te,Z){const ye=n.convert(X.format,X.colorSpace),oe=n.convert(X.type),Ae=w(X.internalFormat,ye,oe,X.colorSpace),we=i.get(C),se=i.get(X);if(se.__renderTarget=C,!we.__hasExternalTextures){const pe=Math.max(1,C.width>>Z),Ie=Math.max(1,C.height>>Z);te===s.TEXTURE_3D||te===s.TEXTURE_2D_ARRAY?t.texImage3D(te,Z,Ae,pe,Ie,C.depth,0,ye,oe,null):t.texImage2D(te,Z,Ae,pe,Ie,0,ye,oe,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),ue(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,te,se.__webglTexture,0,Ke(C)):(te===s.TEXTURE_2D||te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,te,se.__webglTexture,Z),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ve(D,C,X){if(s.bindRenderbuffer(s.RENDERBUFFER,D),C.depthBuffer){const J=C.depthTexture,te=J&&J.isDepthTexture?J.type:null,Z=A(C.stencilBuffer,te),ye=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=Ke(C);ue(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,oe,Z,C.width,C.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,oe,Z,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,Z,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,D)}else{const J=C.textures;for(let te=0;te<J.length;te++){const Z=J[te],ye=n.convert(Z.format,Z.colorSpace),oe=n.convert(Z.type),Ae=w(Z.internalFormat,ye,oe,Z.colorSpace),we=Ke(C);X&&ue(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,we,Ae,C.width,C.height):ue(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we,Ae,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,Ae,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function me(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(C.depthTexture);J.__renderTarget=C,(!J.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),I(C.depthTexture,0);const te=J.__webglTexture,Z=Ke(C);if(C.depthTexture.format===ji)ue(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,te,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,te,0);else if(C.depthTexture.format===Qi)ue(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,te,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function De(D){const C=i.get(D),X=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){const J=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),J){const te=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,J.removeEventListener("dispose",te)};J.addEventListener("dispose",te),C.__depthDisposeCallback=te}C.__boundDepthTexture=J}if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");const J=D.texture.mipmaps;J&&J.length>0?me(C.__webglFramebuffer[0],D):me(C.__webglFramebuffer,D)}else if(X){C.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[J]),C.__webglDepthbuffer[J]===void 0)C.__webglDepthbuffer[J]=s.createRenderbuffer(),ve(C.__webglDepthbuffer[J],D,!1);else{const te=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=C.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,Z)}}else{const J=D.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),ve(C.__webglDepthbuffer,D,!1);else{const te=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,Z)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function We(D,C,X){const J=i.get(D);C!==void 0&&le(J.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&De(D)}function O(D){const C=D.texture,X=i.get(D),J=i.get(C);D.addEventListener("dispose",S);const te=D.textures,Z=D.isWebGLCubeRenderTarget===!0,ye=te.length>1;if(ye||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=C.version,o.memory.textures++),Z){X.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer[oe]=[];for(let Ae=0;Ae<C.mipmaps.length;Ae++)X.__webglFramebuffer[oe][Ae]=s.createFramebuffer()}else X.__webglFramebuffer[oe]=s.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer=[];for(let oe=0;oe<C.mipmaps.length;oe++)X.__webglFramebuffer[oe]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(ye)for(let oe=0,Ae=te.length;oe<Ae;oe++){const we=i.get(te[oe]);we.__webglTexture===void 0&&(we.__webglTexture=s.createTexture(),o.memory.textures++)}if(D.samples>0&&ue(D)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let oe=0;oe<te.length;oe++){const Ae=te[oe];X.__webglColorRenderbuffer[oe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[oe]);const we=n.convert(Ae.format,Ae.colorSpace),se=n.convert(Ae.type),pe=w(Ae.internalFormat,we,se,Ae.colorSpace,D.isXRRenderTarget===!0),Ie=Ke(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie,pe,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.RENDERBUFFER,X.__webglColorRenderbuffer[oe])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),ve(X.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),Q(s.TEXTURE_CUBE_MAP,C);for(let oe=0;oe<6;oe++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ae=0;Ae<C.mipmaps.length;Ae++)le(X.__webglFramebuffer[oe][Ae],D,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae);else le(X.__webglFramebuffer[oe],D,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);p(C)&&v(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let oe=0,Ae=te.length;oe<Ae;oe++){const we=te[oe],se=i.get(we);let pe=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(pe=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(pe,se.__webglTexture),Q(pe,we),le(X.__webglFramebuffer,D,we,s.COLOR_ATTACHMENT0+oe,pe,0),p(we)&&v(pe)}t.unbindTexture()}else{let oe=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(oe=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(oe,J.__webglTexture),Q(oe,C),C.mipmaps&&C.mipmaps.length>0)for(let Ae=0;Ae<C.mipmaps.length;Ae++)le(X.__webglFramebuffer[Ae],D,C,s.COLOR_ATTACHMENT0,oe,Ae);else le(X.__webglFramebuffer,D,C,s.COLOR_ATTACHMENT0,oe,0);p(C)&&v(oe),t.unbindTexture()}D.depthBuffer&&De(D)}function Ze(D){const C=D.textures;for(let X=0,J=C.length;X<J;X++){const te=C[X];if(p(te)){const Z=T(D),ye=i.get(te).__webglTexture;t.bindTexture(Z,ye),v(Z),t.unbindTexture()}}}const Ne=[],Ce=[];function xe(D){if(D.samples>0){if(ue(D)===!1){const C=D.textures,X=D.width,J=D.height;let te=s.COLOR_BUFFER_BIT;const Z=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=i.get(D),oe=C.length>1;if(oe)for(let we=0;we<C.length;we++)t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer);const Ae=D.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let we=0;we<C.length;we++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(te|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(te|=s.STENCIL_BUFFER_BIT)),oe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ye.__webglColorRenderbuffer[we]);const se=i.get(C[we]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,se,0)}s.blitFramebuffer(0,0,X,J,0,0,X,J,te,s.NEAREST),f===!0&&(Ne.length=0,Ce.length=0,Ne.push(s.COLOR_ATTACHMENT0+we),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Ne.push(Z),Ce.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ce)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),oe)for(let we=0;we<C.length;we++){t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,ye.__webglColorRenderbuffer[we]);const se=i.get(C[we]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,se,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&f){const C=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function Ke(D){return Math.min(r.maxSamples,D.samples)}function ue(D){const C=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Fe(D){const C=o.render.frame;c.get(D)!==C&&(c.set(D,C),D.update())}function at(D,C){const X=D.colorSpace,J=D.format,te=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==Pi&&X!==Mn&&(qe.getTransfer(X)===je?(J!==kt||te!==Qt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),C}function it(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(u.width=D.naturalWidth||D.width,u.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(u.width=D.displayWidth,u.height=D.displayHeight):(u.width=D.width,u.height=D.height),u}this.allocateTextureUnit=L,this.resetTextureUnits=R,this.setTexture2D=I,this.setTexture2DArray=B,this.setTexture3D=U,this.setTextureCube=N,this.rebindTextures=We,this.setupRenderTarget=O,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=le,this.useMultisampledRTT=ue}function pm(s,e){function t(i,r=Mn){let n;const o=qe.getTransfer(r);if(i===Qt)return s.UNSIGNED_BYTE;if(i===La)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Ia)return s.UNSIGNED_SHORT_5_5_5_1;if(i===dl)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===pl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===ul)return s.BYTE;if(i===hl)return s.SHORT;if(i===Zi)return s.UNSIGNED_SHORT;if(i===Da)return s.INT;if(i===Kn)return s.UNSIGNED_INT;if(i===un)return s.FLOAT;if(i===nr)return s.HALF_FLOAT;if(i===ml)return s.ALPHA;if(i===gl)return s.RGB;if(i===kt)return s.RGBA;if(i===ji)return s.DEPTH_COMPONENT;if(i===Qi)return s.DEPTH_STENCIL;if(i===vl)return s.RED;if(i===Ua)return s.RED_INTEGER;if(i===xl)return s.RG;if(i===Na)return s.RG_INTEGER;if(i===Fa)return s.RGBA_INTEGER;if(i===Dr||i===Lr||i===Ir||i===Ur)if(o===je)if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===Dr)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Lr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ir)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ur)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=e.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===Dr)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Lr)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ir)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ur)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zs||i===Js||i===js||i===Qs)if(n=e.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===Zs)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Js)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===js)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qs)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ea||i===ta||i===na)if(n=e.get("WEBGL_compressed_texture_etc"),n!==null){if(i===ea||i===ta)return o===je?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===na)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ia||i===ra||i===sa||i===aa||i===oa||i===la||i===ca||i===fa||i===ua||i===ha||i===da||i===pa||i===ma||i===ga)if(n=e.get("WEBGL_compressed_texture_astc"),n!==null){if(i===ia)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ra)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sa)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===aa)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oa)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===la)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ca)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fa)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ua)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ha)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===da)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pa)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ma)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ga)return o===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===va||i===xa||i===_a)if(n=e.get("EXT_texture_compression_bptc"),n!==null){if(i===va)return o===je?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xa)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_a)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ma||i===Sa||i===ya||i===Ea)if(n=e.get("EXT_texture_compression_rgtc"),n!==null){if(i===Ma)return n.COMPRESSED_RED_RGTC1_EXT;if(i===Sa)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ya)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ea)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ji?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}const mm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gm=`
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

}`;class vm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Ul(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new bn({vertexShader:mm,fragmentShader:gm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new Qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xm extends Ui{constructor(e,t){super();const i=this;let r=null,n=1,o=null,a="local-floor",f=1,u=null,c=null,d=null,h=null,l=null,m=null;const g=typeof XRWebGLBinding<"u",p=new vm,v={},T=t.getContextAttributes();let w=null,A=null;const x=[],y=[],S=new Ve;let E=null;const _=new zt;_.viewport=new lt;const M=new zt;M.viewport=new lt;const b=[_,M],R=new zf;let L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let j=x[q];return j===void 0&&(j=new ys,x[q]=j),j.getTargetRaySpace()},this.getControllerGrip=function(q){let j=x[q];return j===void 0&&(j=new ys,x[q]=j),j.getGripSpace()},this.getHand=function(q){let j=x[q];return j===void 0&&(j=new ys,x[q]=j),j.getHandSpace()};function I(q){const j=y.indexOf(q.inputSource);if(j===-1)return;const le=x[j];le!==void 0&&(le.update(q.inputSource,q.frame,u||o),le.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",U);for(let q=0;q<x.length;q++){const j=y[q];j!==null&&(y[q]=null,x[q].disconnect(j))}L=null,z=null,p.reset();for(const q in v)delete v[q];e.setRenderTarget(w),l=null,h=null,d=null,r=null,A=null,Se.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){n=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(q){u=q},this.getBaseLayer=function(){return h!==null?h:l},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",B),r.addEventListener("inputsourceschange",U),T.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(S),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,ve=null,me=null;T.depth&&(me=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=T.stencil?Qi:ji,ve=T.stencil?Ji:Kn);const De={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:n};d=this.getBinding(),h=d.createProjectionLayer(De),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),A=new $n(h.textureWidth,h.textureHeight,{format:kt,type:Qt,depthTexture:new Il(h.textureWidth,h.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const le={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:n};l=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:l}),e.setPixelRatio(1),e.setSize(l.framebufferWidth,l.framebufferHeight,!1),A=new $n(l.framebufferWidth,l.framebufferHeight,{format:kt,type:Qt,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(f),u=null,o=await r.requestReferenceSpace(a),Se.setContext(r),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function U(q){for(let j=0;j<q.removed.length;j++){const le=q.removed[j],ve=y.indexOf(le);ve>=0&&(y[ve]=null,x[ve].disconnect(le))}for(let j=0;j<q.added.length;j++){const le=q.added[j];let ve=y.indexOf(le);if(ve===-1){for(let De=0;De<x.length;De++)if(De>=y.length){y.push(le),ve=De;break}else if(y[De]===null){y[De]=le,ve=De;break}if(ve===-1)break}const me=x[ve];me&&me.connect(le)}}const N=new Y,F=new Y;function W(q,j,le){N.setFromMatrixPosition(j.matrixWorld),F.setFromMatrixPosition(le.matrixWorld);const ve=N.distanceTo(F),me=j.projectionMatrix.elements,De=le.projectionMatrix.elements,We=me[14]/(me[10]-1),O=me[14]/(me[10]+1),Ze=(me[9]+1)/me[5],Ne=(me[9]-1)/me[5],Ce=(me[8]-1)/me[0],xe=(De[8]+1)/De[0],Ke=We*Ce,ue=We*xe,Fe=ve/(-Ce+xe),at=Fe*-Ce;if(j.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(at),q.translateZ(Fe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),me[10]===-1)q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const it=We+Fe,D=O+Fe,C=Ke-at,X=ue+(ve-at),J=Ze*O/D*it,te=Ne*O/D*it;q.projectionMatrix.makePerspective(C,X,J,te,it,D),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function V(q,j){j===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(j.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let j=q.near,le=q.far;p.texture!==null&&(p.depthNear>0&&(j=p.depthNear),p.depthFar>0&&(le=p.depthFar)),R.near=M.near=_.near=j,R.far=M.far=_.far=le,(L!==R.near||z!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,z=R.far),R.layers.mask=q.layers.mask|6,_.layers.mask=R.layers.mask&3,M.layers.mask=R.layers.mask&5;const ve=q.parent,me=R.cameras;V(R,ve);for(let De=0;De<me.length;De++)V(me[De],ve);me.length===2?W(R,_,M):R.projectionMatrix.copy(_.projectionMatrix),Q(q,R,ve)};function Q(q,j,le){le===null?q.matrix.copy(j.matrixWorld):(q.matrix.copy(le.matrixWorld),q.matrix.invert(),q.matrix.multiply(j.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Aa*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(h===null&&l===null))return f},this.setFoveation=function(q){f=q,h!==null&&(h.fixedFoveation=q),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(q){return v[q]};let ie=null;function ge(q,j){if(c=j.getViewerPose(u||o),m=j,c!==null){const le=c.views;l!==null&&(e.setRenderTargetFramebuffer(A,l.framebuffer),e.setRenderTarget(A));let ve=!1;le.length!==R.cameras.length&&(R.cameras.length=0,ve=!0);for(let O=0;O<le.length;O++){const Ze=le[O];let Ne=null;if(l!==null)Ne=l.getViewport(Ze);else{const xe=d.getViewSubImage(h,Ze);Ne=xe.viewport,O===0&&(e.setRenderTargetTextures(A,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(A))}let Ce=b[O];Ce===void 0&&(Ce=new zt,Ce.layers.enable(O),Ce.viewport=new lt,b[O]=Ce),Ce.matrix.fromArray(Ze.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Ze.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),O===0&&(R.matrix.copy(Ce.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ve===!0&&R.cameras.push(Ce)}const me=r.enabledFeatures;if(me&&me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){d=i.getBinding();const O=d.getDepthInformation(le[0]);O&&O.isValid&&O.texture&&p.init(O,r.renderState)}if(me&&me.includes("camera-access")&&g){e.state.unbindTexture(),d=i.getBinding();for(let O=0;O<le.length;O++){const Ze=le[O].camera;if(Ze){let Ne=v[Ze];Ne||(Ne=new Ul,v[Ze]=Ne);const Ce=d.getCameraImage(Ze);Ne.sourceTexture=Ce}}}}for(let le=0;le<x.length;le++){const ve=y[le],me=x[le];ve!==null&&me!==void 0&&me.update(ve,j,u||o)}ie&&ie(q,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),m=null}const Se=new Ol;Se.setAnimationLoop(ge),this.setAnimationLoop=function(q){ie=q},this.dispose=function(){}}}const Nn=new en,_m=new ct;function Mm(s,e){function t(p,v){p.matrixAutoUpdate===!0&&p.updateMatrix(),v.value.copy(p.matrix)}function i(p,v){v.color.getRGB(p.fogColor.value,bl(s)),v.isFog?(p.fogNear.value=v.near,p.fogFar.value=v.far):v.isFogExp2&&(p.fogDensity.value=v.density)}function r(p,v,T,w,A){v.isMeshBasicMaterial||v.isMeshLambertMaterial?n(p,v):v.isMeshToonMaterial?(n(p,v),d(p,v)):v.isMeshPhongMaterial?(n(p,v),c(p,v)):v.isMeshStandardMaterial?(n(p,v),h(p,v),v.isMeshPhysicalMaterial&&l(p,v,A)):v.isMeshMatcapMaterial?(n(p,v),m(p,v)):v.isMeshDepthMaterial?n(p,v):v.isMeshDistanceMaterial?(n(p,v),g(p,v)):v.isMeshNormalMaterial?n(p,v):v.isLineBasicMaterial?(o(p,v),v.isLineDashedMaterial&&a(p,v)):v.isPointsMaterial?f(p,v,T,w):v.isSpriteMaterial?u(p,v):v.isShadowMaterial?(p.color.value.copy(v.color),p.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function n(p,v){p.opacity.value=v.opacity,v.color&&p.diffuse.value.copy(v.color),v.emissive&&p.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(p.map.value=v.map,t(v.map,p.mapTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,t(v.alphaMap,p.alphaMapTransform)),v.bumpMap&&(p.bumpMap.value=v.bumpMap,t(v.bumpMap,p.bumpMapTransform),p.bumpScale.value=v.bumpScale,v.side===Tt&&(p.bumpScale.value*=-1)),v.normalMap&&(p.normalMap.value=v.normalMap,t(v.normalMap,p.normalMapTransform),p.normalScale.value.copy(v.normalScale),v.side===Tt&&p.normalScale.value.negate()),v.displacementMap&&(p.displacementMap.value=v.displacementMap,t(v.displacementMap,p.displacementMapTransform),p.displacementScale.value=v.displacementScale,p.displacementBias.value=v.displacementBias),v.emissiveMap&&(p.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,p.emissiveMapTransform)),v.specularMap&&(p.specularMap.value=v.specularMap,t(v.specularMap,p.specularMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest);const T=e.get(v),w=T.envMap,A=T.envMapRotation;w&&(p.envMap.value=w,Nn.copy(A),Nn.x*=-1,Nn.y*=-1,Nn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Nn.y*=-1,Nn.z*=-1),p.envMapRotation.value.setFromMatrix4(_m.makeRotationFromEuler(Nn)),p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=v.reflectivity,p.ior.value=v.ior,p.refractionRatio.value=v.refractionRatio),v.lightMap&&(p.lightMap.value=v.lightMap,p.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,p.lightMapTransform)),v.aoMap&&(p.aoMap.value=v.aoMap,p.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,p.aoMapTransform))}function o(p,v){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,v.map&&(p.map.value=v.map,t(v.map,p.mapTransform))}function a(p,v){p.dashSize.value=v.dashSize,p.totalSize.value=v.dashSize+v.gapSize,p.scale.value=v.scale}function f(p,v,T,w){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,p.size.value=v.size*T,p.scale.value=w*.5,v.map&&(p.map.value=v.map,t(v.map,p.uvTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,t(v.alphaMap,p.alphaMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest)}function u(p,v){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,p.rotation.value=v.rotation,v.map&&(p.map.value=v.map,t(v.map,p.mapTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,t(v.alphaMap,p.alphaMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest)}function c(p,v){p.specular.value.copy(v.specular),p.shininess.value=Math.max(v.shininess,1e-4)}function d(p,v){v.gradientMap&&(p.gradientMap.value=v.gradientMap)}function h(p,v){p.metalness.value=v.metalness,v.metalnessMap&&(p.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,p.metalnessMapTransform)),p.roughness.value=v.roughness,v.roughnessMap&&(p.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,p.roughnessMapTransform)),v.envMap&&(p.envMapIntensity.value=v.envMapIntensity)}function l(p,v,T){p.ior.value=v.ior,v.sheen>0&&(p.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),p.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(p.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,p.sheenColorMapTransform)),v.sheenRoughnessMap&&(p.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,p.sheenRoughnessMapTransform))),v.clearcoat>0&&(p.clearcoat.value=v.clearcoat,p.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(p.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,p.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(p.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Tt&&p.clearcoatNormalScale.value.negate())),v.dispersion>0&&(p.dispersion.value=v.dispersion),v.iridescence>0&&(p.iridescence.value=v.iridescence,p.iridescenceIOR.value=v.iridescenceIOR,p.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(p.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,p.iridescenceMapTransform)),v.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),v.transmission>0&&(p.transmission.value=v.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),v.transmissionMap&&(p.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,p.transmissionMapTransform)),p.thickness.value=v.thickness,v.thicknessMap&&(p.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=v.attenuationDistance,p.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(p.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(p.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=v.specularIntensity,p.specularColor.value.copy(v.specularColor),v.specularColorMap&&(p.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,p.specularColorMapTransform)),v.specularIntensityMap&&(p.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,v){v.matcap&&(p.matcap.value=v.matcap)}function g(p,v){const T=e.get(v).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Sm(s,e,t,i){let r={},n={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function f(T,w){const A=w.program;i.uniformBlockBinding(T,A)}function u(T,w){let A=r[T.id];A===void 0&&(m(T),A=c(T),r[T.id]=A,T.addEventListener("dispose",p));const x=w.program;i.updateUBOMapping(T,x);const y=e.render.frame;n[T.id]!==y&&(h(T),n[T.id]=y)}function c(T){const w=d();T.__bindingPointIndex=w;const A=s.createBuffer(),x=T.__size,y=T.usage;return s.bindBuffer(s.UNIFORM_BUFFER,A),s.bufferData(s.UNIFORM_BUFFER,x,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,A),A}function d(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(T){const w=r[T.id],A=T.uniforms,x=T.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let y=0,S=A.length;y<S;y++){const E=Array.isArray(A[y])?A[y]:[A[y]];for(let _=0,M=E.length;_<M;_++){const b=E[_];if(l(b,y,_,x)===!0){const R=b.__offset,L=Array.isArray(b.value)?b.value:[b.value];let z=0;for(let I=0;I<L.length;I++){const B=L[I],U=g(B);typeof B=="number"||typeof B=="boolean"?(b.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,R+z,b.__data)):B.isMatrix3?(b.__data[0]=B.elements[0],b.__data[1]=B.elements[1],b.__data[2]=B.elements[2],b.__data[3]=0,b.__data[4]=B.elements[3],b.__data[5]=B.elements[4],b.__data[6]=B.elements[5],b.__data[7]=0,b.__data[8]=B.elements[6],b.__data[9]=B.elements[7],b.__data[10]=B.elements[8],b.__data[11]=0):(B.toArray(b.__data,z),z+=U.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,R,b.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function l(T,w,A,x){const y=T.value,S=w+"_"+A;if(x[S]===void 0)return typeof y=="number"||typeof y=="boolean"?x[S]=y:x[S]=y.clone(),!0;{const E=x[S];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return x[S]=y,!0}else if(E.equals(y)===!1)return E.copy(y),!0}return!1}function m(T){const w=T.uniforms;let A=0;const x=16;for(let S=0,E=w.length;S<E;S++){const _=Array.isArray(w[S])?w[S]:[w[S]];for(let M=0,b=_.length;M<b;M++){const R=_[M],L=Array.isArray(R.value)?R.value:[R.value];for(let z=0,I=L.length;z<I;z++){const B=L[z],U=g(B),N=A%x,F=N%U.boundary,W=N+F;A+=F,W!==0&&x-W<U.storage&&(A+=x-W),R.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=A,A+=U.storage}}}const y=A%x;return y>0&&(A+=x-y),T.__size=A,T.__cache={},this}function g(T){const w={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(w.boundary=4,w.storage=4):T.isVector2?(w.boundary=8,w.storage=8):T.isVector3||T.isColor?(w.boundary=16,w.storage=12):T.isVector4?(w.boundary=16,w.storage=16):T.isMatrix3?(w.boundary=48,w.storage=48):T.isMatrix4?(w.boundary=64,w.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),w}function p(T){const w=T.target;w.removeEventListener("dispose",p);const A=o.indexOf(w.__bindingPointIndex);o.splice(A,1),s.deleteBuffer(r[w.id]),delete r[w.id],delete n[w.id]}function v(){for(const T in r)s.deleteBuffer(r[T]);o=[],r={},n={}}return{bind:f,update:u,dispose:v}}class ym{constructor(e={}){const{canvas:t=Jc(),context:i=null,depth:r=!0,stencil:n=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let l;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=i.getContextAttributes().alpha}else l=o;const m=new Uint32Array(4),g=new Int32Array(4);let p=null,v=null;const T=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let x=!1;this._outputColorSpace=St;let y=0,S=0,E=null,_=-1,M=null;const b=new lt,R=new lt;let L=null;const z=new Xe(0);let I=0,B=t.width,U=t.height,N=1,F=null,W=null;const V=new lt(0,0,B,U),Q=new lt(0,0,B,U);let ie=!1;const ge=new Va;let Se=!1,q=!1;const j=new ct,le=new Y,ve=new lt,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let De=!1;function We(){return E===null?N:1}let O=i;function Ze(P,k){return t.getContext(P,k)}try{const P={alpha:!0,depth:r,stencil:n,antialias:a,premultipliedAlpha:f,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Pa}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",ne,!1),O===null){const k="webgl2";if(O=Ze(k,P),O===null)throw Ze(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Ne,Ce,xe,Ke,ue,Fe,at,it,D,C,X,J,te,Z,ye,oe,Ae,we,se,pe,Ie,be,he,Be;function H(){Ne=new Ld(O),Ne.init(),be=new pm(O,Ne),Ce=new Ad(O,Ne,e,be),xe=new hm(O,Ne),Ce.reversedDepthBuffer&&h&&xe.buffers.depth.setReversed(!0),Ke=new Nd(O),ue=new Qp,Fe=new dm(O,Ne,xe,ue,Ce,be,Ke),at=new bd(A),it=new Dd(A),D=new Vf(O),he=new Ed(O,D),C=new Id(O,D,Ke,he),X=new Od(O,C,D,Ke),se=new Fd(O,Ce,Fe),oe=new wd(ue),J=new jp(A,at,it,Ne,Ce,he,oe),te=new Mm(A,ue),Z=new tm,ye=new om(Ne),we=new yd(A,at,it,xe,X,l,f),Ae=new fm(A,X,Ce),Be=new Sm(O,Ke,Ce,xe),pe=new Td(O,Ne,Ke),Ie=new Ud(O,Ne,Ke),Ke.programs=J.programs,A.capabilities=Ce,A.extensions=Ne,A.properties=ue,A.renderLists=Z,A.shadowMap=Ae,A.state=xe,A.info=Ke}H();const ae=new xm(A,O);this.xr=ae,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const P=Ne.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Ne.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(P){P!==void 0&&(N=P,this.setSize(B,U,!1))},this.getSize=function(P){return P.set(B,U)},this.setSize=function(P,k,K=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=P,U=k,t.width=Math.floor(P*N),t.height=Math.floor(k*N),K===!0&&(t.style.width=P+"px",t.style.height=k+"px"),this.setViewport(0,0,P,k)},this.getDrawingBufferSize=function(P){return P.set(B*N,U*N).floor()},this.setDrawingBufferSize=function(P,k,K){B=P,U=k,N=K,t.width=Math.floor(P*K),t.height=Math.floor(k*K),this.setViewport(0,0,P,k)},this.getCurrentViewport=function(P){return P.copy(b)},this.getViewport=function(P){return P.copy(V)},this.setViewport=function(P,k,K,$){P.isVector4?V.set(P.x,P.y,P.z,P.w):V.set(P,k,K,$),xe.viewport(b.copy(V).multiplyScalar(N).round())},this.getScissor=function(P){return P.copy(Q)},this.setScissor=function(P,k,K,$){P.isVector4?Q.set(P.x,P.y,P.z,P.w):Q.set(P,k,K,$),xe.scissor(R.copy(Q).multiplyScalar(N).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(P){xe.setScissorTest(ie=P)},this.setOpaqueSort=function(P){F=P},this.setTransparentSort=function(P){W=P},this.getClearColor=function(P){return P.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(P=!0,k=!0,K=!0){let $=0;if(P){let G=!1;if(E!==null){const re=E.texture.format;G=re===Fa||re===Na||re===Ua}if(G){const re=E.texture.type,de=re===Qt||re===Kn||re===Zi||re===Ji||re===La||re===Ia,Ee=we.getClearColor(),_e=we.getClearAlpha(),Le=Ee.r,Ue=Ee.g,Re=Ee.b;de?(m[0]=Le,m[1]=Ue,m[2]=Re,m[3]=_e,O.clearBufferuiv(O.COLOR,0,m)):(g[0]=Le,g[1]=Ue,g[2]=Re,g[3]=_e,O.clearBufferiv(O.COLOR,0,g))}else $|=O.COLOR_BUFFER_BIT}k&&($|=O.DEPTH_BUFFER_BIT),K&&($|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),we.dispose(),Z.dispose(),ye.dispose(),ue.dispose(),at.dispose(),it.dispose(),X.dispose(),he.dispose(),Be.dispose(),J.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Xt),ae.removeEventListener("sessionend",$a),Rn.stop()};function ce(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const P=Ke.autoReset,k=Ae.enabled,K=Ae.autoUpdate,$=Ae.needsUpdate,G=Ae.type;H(),Ke.autoReset=P,Ae.enabled=k,Ae.autoUpdate=K,Ae.needsUpdate=$,Ae.type=G}function ne(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ee(P){const k=P.target;k.removeEventListener("dispose",ee),Te(k)}function Te(P){Oe(P),ue.remove(P)}function Oe(P){const k=ue.get(P).programs;k!==void 0&&(k.forEach(function(K){J.releaseProgram(K)}),P.isShaderMaterial&&J.releaseShaderCache(P))}this.renderBufferDirect=function(P,k,K,$,G,re){k===null&&(k=me);const de=G.isMesh&&G.matrixWorld.determinant()<0,Ee=ic(P,k,K,$,G);xe.setMaterial($,de);let _e=K.index,Le=1;if($.wireframe===!0){if(_e=C.getWireframeAttribute(K),_e===void 0)return;Le=2}const Ue=K.drawRange,Re=K.attributes.position;let ke=Ue.start*Le,Je=(Ue.start+Ue.count)*Le;re!==null&&(ke=Math.max(ke,re.start*Le),Je=Math.min(Je,(re.start+re.count)*Le)),_e!==null?(ke=Math.max(ke,0),Je=Math.min(Je,_e.count)):Re!=null&&(ke=Math.max(ke,0),Je=Math.min(Je,Re.count));const ot=Je-ke;if(ot<0||ot===1/0)return;he.setup(G,$,Ee,K,_e);let nt,et=pe;if(_e!==null&&(nt=D.get(_e),et=Ie,et.setIndex(nt)),G.isMesh)$.wireframe===!0?(xe.setLineWidth($.wireframeLinewidth*We()),et.setMode(O.LINES)):et.setMode(O.TRIANGLES);else if(G.isLine){let Pe=$.linewidth;Pe===void 0&&(Pe=1),xe.setLineWidth(Pe*We()),G.isLineSegments?et.setMode(O.LINES):G.isLineLoop?et.setMode(O.LINE_LOOP):et.setMode(O.LINE_STRIP)}else G.isPoints?et.setMode(O.POINTS):G.isSprite&&et.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),et.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))et.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Pe=G._multiDrawStarts,rt=G._multiDrawCounts,Ye=G._multiDrawCount,At=_e?D.get(_e).bytesPerElement:1,ei=ue.get($).currentProgram.getUniforms();for(let wt=0;wt<Ye;wt++)ei.setValue(O,"_gl_DrawID",wt),et.render(Pe[wt]/At,rt[wt])}else if(G.isInstancedMesh)et.renderInstances(ke,ot,G.count);else if(K.isInstancedBufferGeometry){const Pe=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,rt=Math.min(K.instanceCount,Pe);et.renderInstances(ke,ot,rt)}else et.render(ke,ot)};function tt(P,k,K){P.transparent===!0&&P.side===Ht&&P.forceSinglePass===!1?(P.side=Tt,P.needsUpdate=!0,ar(P,k,K),P.side=wn,P.needsUpdate=!0,ar(P,k,K),P.side=Ht):ar(P,k,K)}this.compile=function(P,k,K=null){K===null&&(K=P),v=ye.get(K),v.init(k),w.push(v),K.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(v.pushLight(G),G.castShadow&&v.pushShadow(G))}),P!==K&&P.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(v.pushLight(G),G.castShadow&&v.pushShadow(G))}),v.setupLights();const $=new Set;return P.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const re=G.material;if(re)if(Array.isArray(re))for(let de=0;de<re.length;de++){const Ee=re[de];tt(Ee,K,G),$.add(Ee)}else tt(re,K,G),$.add(re)}),v=w.pop(),$},this.compileAsync=function(P,k,K=null){const $=this.compile(P,k,K);return new Promise(G=>{function re(){if($.forEach(function(de){ue.get(de).currentProgram.isReady()&&$.delete(de)}),$.size===0){G(P);return}setTimeout(re,10)}Ne.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let $e=null;function nn(P){$e&&$e(P)}function Xt(){Rn.stop()}function $a(){Rn.start()}const Rn=new Ol;Rn.setAnimationLoop(nn),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(P){$e=P,ae.setAnimationLoop(P),P===null?Rn.stop():Rn.start()},ae.addEventListener("sessionstart",Xt),ae.addEventListener("sessionend",$a),this.render=function(P,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(k),k=ae.getCamera()),P.isScene===!0&&P.onBeforeRender(A,P,k,E),v=ye.get(P,w.length),v.init(k),w.push(v),j.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),ge.setFromProjectionMatrix(j,Jt,k.reversedDepth),q=this.localClippingEnabled,Se=oe.init(this.clippingPlanes,q),p=Z.get(P,T.length),p.init(),T.push(p),ae.enabled===!0&&ae.isPresenting===!0){const re=A.xr.getDepthSensingMesh();re!==null&&Jr(re,k,-1/0,A.sortObjects)}Jr(P,k,0,A.sortObjects),p.finish(),A.sortObjects===!0&&p.sort(F,W),De=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,De&&we.addToRenderList(p,P),this.info.render.frame++,Se===!0&&oe.beginShadows();const K=v.state.shadowsArray;Ae.render(K,P,k),Se===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=p.opaque,G=p.transmissive;if(v.setupLights(),k.isArrayCamera){const re=k.cameras;if(G.length>0)for(let de=0,Ee=re.length;de<Ee;de++){const _e=re[de];Ja($,G,P,_e)}De&&we.render(P);for(let de=0,Ee=re.length;de<Ee;de++){const _e=re[de];Za(p,P,_e,_e.viewport)}}else G.length>0&&Ja($,G,P,k),De&&we.render(P),Za(p,P,k);E!==null&&S===0&&(Fe.updateMultisampleRenderTarget(E),Fe.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(A,P,k),he.resetDefaultState(),_=-1,M=null,w.pop(),w.length>0?(v=w[w.length-1],Se===!0&&oe.setGlobalState(A.clippingPlanes,v.state.camera)):v=null,T.pop(),T.length>0?p=T[T.length-1]:p=null};function Jr(P,k,K,$){if(P.visible===!1)return;if(P.layers.test(k.layers)){if(P.isGroup)K=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(k);else if(P.isLight)v.pushLight(P),P.castShadow&&v.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ge.intersectsSprite(P)){$&&ve.setFromMatrixPosition(P.matrixWorld).applyMatrix4(j);const de=X.update(P),Ee=P.material;Ee.visible&&p.push(P,de,Ee,K,ve.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ge.intersectsObject(P))){const de=X.update(P),Ee=P.material;if($&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ve.copy(P.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),ve.copy(de.boundingSphere.center)),ve.applyMatrix4(P.matrixWorld).applyMatrix4(j)),Array.isArray(Ee)){const _e=de.groups;for(let Le=0,Ue=_e.length;Le<Ue;Le++){const Re=_e[Le],ke=Ee[Re.materialIndex];ke&&ke.visible&&p.push(P,de,ke,K,ve.z,Re)}}else Ee.visible&&p.push(P,de,Ee,K,ve.z,null)}}const re=P.children;for(let de=0,Ee=re.length;de<Ee;de++)Jr(re[de],k,K,$)}function Za(P,k,K,$){const G=P.opaque,re=P.transmissive,de=P.transparent;v.setupLightsView(K),Se===!0&&oe.setGlobalState(A.clippingPlanes,K),$&&xe.viewport(b.copy($)),G.length>0&&sr(G,k,K),re.length>0&&sr(re,k,K),de.length>0&&sr(de,k,K),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Ja(P,k,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[$.id]===void 0&&(v.state.transmissionRenderTarget[$.id]=new $n(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?nr:Qt,minFilter:Wn,samples:4,stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));const re=v.state.transmissionRenderTarget[$.id],de=$.viewport||b;re.setSize(de.z*A.transmissionResolutionScale,de.w*A.transmissionResolutionScale);const Ee=A.getRenderTarget(),_e=A.getActiveCubeFace(),Le=A.getActiveMipmapLevel();A.setRenderTarget(re),A.getClearColor(z),I=A.getClearAlpha(),I<1&&A.setClearColor(16777215,.5),A.clear(),De&&we.render(K);const Ue=A.toneMapping;A.toneMapping=Tn;const Re=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),v.setupLightsView($),Se===!0&&oe.setGlobalState(A.clippingPlanes,$),sr(P,K,$),Fe.updateMultisampleRenderTarget(re),Fe.updateRenderTargetMipmap(re),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Je=0,ot=k.length;Je<ot;Je++){const nt=k[Je],et=nt.object,Pe=nt.geometry,rt=nt.material,Ye=nt.group;if(rt.side===Ht&&et.layers.test($.layers)){const At=rt.side;rt.side=Tt,rt.needsUpdate=!0,ja(et,K,$,Pe,rt,Ye),rt.side=At,rt.needsUpdate=!0,ke=!0}}ke===!0&&(Fe.updateMultisampleRenderTarget(re),Fe.updateRenderTargetMipmap(re))}A.setRenderTarget(Ee,_e,Le),A.setClearColor(z,I),Re!==void 0&&($.viewport=Re),A.toneMapping=Ue}function sr(P,k,K){const $=k.isScene===!0?k.overrideMaterial:null;for(let G=0,re=P.length;G<re;G++){const de=P[G],Ee=de.object,_e=de.geometry,Le=de.group;let Ue=de.material;Ue.allowOverride===!0&&$!==null&&(Ue=$),Ee.layers.test(K.layers)&&ja(Ee,k,K,_e,Ue,Le)}}function ja(P,k,K,$,G,re){P.onBeforeRender(A,k,K,$,G,re),P.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),G.onBeforeRender(A,k,K,$,P,re),G.transparent===!0&&G.side===Ht&&G.forceSinglePass===!1?(G.side=Tt,G.needsUpdate=!0,A.renderBufferDirect(K,k,$,G,P,re),G.side=wn,G.needsUpdate=!0,A.renderBufferDirect(K,k,$,G,P,re),G.side=Ht):A.renderBufferDirect(K,k,$,G,P,re),P.onAfterRender(A,k,K,$,G,re)}function ar(P,k,K){k.isScene!==!0&&(k=me);const $=ue.get(P),G=v.state.lights,re=v.state.shadowsArray,de=G.state.version,Ee=J.getParameters(P,G.state,re,k,K),_e=J.getProgramCacheKey(Ee);let Le=$.programs;$.environment=P.isMeshStandardMaterial?k.environment:null,$.fog=k.fog,$.envMap=(P.isMeshStandardMaterial?it:at).get(P.envMap||$.environment),$.envMapRotation=$.environment!==null&&P.envMap===null?k.environmentRotation:P.envMapRotation,Le===void 0&&(P.addEventListener("dispose",ee),Le=new Map,$.programs=Le);let Ue=Le.get(_e);if(Ue!==void 0){if($.currentProgram===Ue&&$.lightsStateVersion===de)return eo(P,Ee),Ue}else Ee.uniforms=J.getUniforms(P),P.onBeforeCompile(Ee,A),Ue=J.acquireProgram(Ee,_e),Le.set(_e,Ue),$.uniforms=Ee.uniforms;const Re=$.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Re.clippingPlanes=oe.uniform),eo(P,Ee),$.needsLights=sc(P),$.lightsStateVersion=de,$.needsLights&&(Re.ambientLightColor.value=G.state.ambient,Re.lightProbe.value=G.state.probe,Re.directionalLights.value=G.state.directional,Re.directionalLightShadows.value=G.state.directionalShadow,Re.spotLights.value=G.state.spot,Re.spotLightShadows.value=G.state.spotShadow,Re.rectAreaLights.value=G.state.rectArea,Re.ltc_1.value=G.state.rectAreaLTC1,Re.ltc_2.value=G.state.rectAreaLTC2,Re.pointLights.value=G.state.point,Re.pointLightShadows.value=G.state.pointShadow,Re.hemisphereLights.value=G.state.hemi,Re.directionalShadowMap.value=G.state.directionalShadowMap,Re.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Re.spotShadowMap.value=G.state.spotShadowMap,Re.spotLightMatrix.value=G.state.spotLightMatrix,Re.spotLightMap.value=G.state.spotLightMap,Re.pointShadowMap.value=G.state.pointShadowMap,Re.pointShadowMatrix.value=G.state.pointShadowMatrix),$.currentProgram=Ue,$.uniformsList=null,Ue}function Qa(P){if(P.uniformsList===null){const k=P.currentProgram.getUniforms();P.uniformsList=Nr.seqWithValue(k.seq,P.uniforms)}return P.uniformsList}function eo(P,k){const K=ue.get(P);K.outputColorSpace=k.outputColorSpace,K.batching=k.batching,K.batchingColor=k.batchingColor,K.instancing=k.instancing,K.instancingColor=k.instancingColor,K.instancingMorph=k.instancingMorph,K.skinning=k.skinning,K.morphTargets=k.morphTargets,K.morphNormals=k.morphNormals,K.morphColors=k.morphColors,K.morphTargetsCount=k.morphTargetsCount,K.numClippingPlanes=k.numClippingPlanes,K.numIntersection=k.numClipIntersection,K.vertexAlphas=k.vertexAlphas,K.vertexTangents=k.vertexTangents,K.toneMapping=k.toneMapping}function ic(P,k,K,$,G){k.isScene!==!0&&(k=me),Fe.resetTextureUnits();const re=k.fog,de=$.isMeshStandardMaterial?k.environment:null,Ee=E===null?A.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Pi,_e=($.isMeshStandardMaterial?it:at).get($.envMap||de),Le=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ue=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Re=!!K.morphAttributes.position,ke=!!K.morphAttributes.normal,Je=!!K.morphAttributes.color;let ot=Tn;$.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ot=A.toneMapping);const nt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,et=nt!==void 0?nt.length:0,Pe=ue.get($),rt=v.state.lights;if(Se===!0&&(q===!0||P!==M)){const xt=P===M&&$.id===_;oe.setState($,P,xt)}let Ye=!1;$.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==rt.state.version||Pe.outputColorSpace!==Ee||G.isBatchedMesh&&Pe.batching===!1||!G.isBatchedMesh&&Pe.batching===!0||G.isBatchedMesh&&Pe.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Pe.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Pe.instancing===!1||!G.isInstancedMesh&&Pe.instancing===!0||G.isSkinnedMesh&&Pe.skinning===!1||!G.isSkinnedMesh&&Pe.skinning===!0||G.isInstancedMesh&&Pe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Pe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Pe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Pe.instancingMorph===!1&&G.morphTexture!==null||Pe.envMap!==_e||$.fog===!0&&Pe.fog!==re||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==oe.numPlanes||Pe.numIntersection!==oe.numIntersection)||Pe.vertexAlphas!==Le||Pe.vertexTangents!==Ue||Pe.morphTargets!==Re||Pe.morphNormals!==ke||Pe.morphColors!==Je||Pe.toneMapping!==ot||Pe.morphTargetsCount!==et)&&(Ye=!0):(Ye=!0,Pe.__version=$.version);let At=Pe.currentProgram;Ye===!0&&(At=ar($,k,G));let ei=!1,wt=!1,Bi=!1;const st=At.getUniforms(),Pt=Pe.uniforms;if(xe.useProgram(At.program)&&(ei=!0,wt=!0,Bi=!0),$.id!==_&&(_=$.id,wt=!0),ei||M!==P){xe.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),st.setValue(O,"projectionMatrix",P.projectionMatrix),st.setValue(O,"viewMatrix",P.matrixWorldInverse);const yt=st.map.cameraPosition;yt!==void 0&&yt.setValue(O,le.setFromMatrixPosition(P.matrixWorld)),Ce.logarithmicDepthBuffer&&st.setValue(O,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&st.setValue(O,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,wt=!0,Bi=!0)}if(G.isSkinnedMesh){st.setOptional(O,G,"bindMatrix"),st.setOptional(O,G,"bindMatrixInverse");const xt=G.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),st.setValue(O,"boneTexture",xt.boneTexture,Fe))}G.isBatchedMesh&&(st.setOptional(O,G,"batchingTexture"),st.setValue(O,"batchingTexture",G._matricesTexture,Fe),st.setOptional(O,G,"batchingIdTexture"),st.setValue(O,"batchingIdTexture",G._indirectTexture,Fe),st.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&st.setValue(O,"batchingColorTexture",G._colorsTexture,Fe));const Dt=K.morphAttributes;if((Dt.position!==void 0||Dt.normal!==void 0||Dt.color!==void 0)&&se.update(G,K,At),(wt||Pe.receiveShadow!==G.receiveShadow)&&(Pe.receiveShadow=G.receiveShadow,st.setValue(O,"receiveShadow",G.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Pt.envMap.value=_e,Pt.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&k.environment!==null&&(Pt.envMapIntensity.value=k.environmentIntensity),wt&&(st.setValue(O,"toneMappingExposure",A.toneMappingExposure),Pe.needsLights&&rc(Pt,Bi),re&&$.fog===!0&&te.refreshFogUniforms(Pt,re),te.refreshMaterialUniforms(Pt,$,N,U,v.state.transmissionRenderTarget[P.id]),Nr.upload(O,Qa(Pe),Pt,Fe)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Nr.upload(O,Qa(Pe),Pt,Fe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&st.setValue(O,"center",G.center),st.setValue(O,"modelViewMatrix",G.modelViewMatrix),st.setValue(O,"normalMatrix",G.normalMatrix),st.setValue(O,"modelMatrix",G.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const xt=$.uniformsGroups;for(let yt=0,jr=xt.length;yt<jr;yt++){const Cn=xt[yt];Be.update(Cn,At),Be.bind(Cn,At)}}return At}function rc(P,k){P.ambientLightColor.needsUpdate=k,P.lightProbe.needsUpdate=k,P.directionalLights.needsUpdate=k,P.directionalLightShadows.needsUpdate=k,P.pointLights.needsUpdate=k,P.pointLightShadows.needsUpdate=k,P.spotLights.needsUpdate=k,P.spotLightShadows.needsUpdate=k,P.rectAreaLights.needsUpdate=k,P.hemisphereLights.needsUpdate=k}function sc(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,k,K){const $=ue.get(P);$.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ue.get(P.texture).__webglTexture=k,ue.get(P.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,k){const K=ue.get(P);K.__webglFramebuffer=k,K.__useDefaultFramebuffer=k===void 0};const ac=O.createFramebuffer();this.setRenderTarget=function(P,k=0,K=0){E=P,y=k,S=K;let $=!0,G=null,re=!1,de=!1;if(P){const _e=ue.get(P);if(_e.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(O.FRAMEBUFFER,null),$=!1;else if(_e.__webglFramebuffer===void 0)Fe.setupRenderTarget(P);else if(_e.__hasExternalTextures)Fe.rebindTextures(P,ue.get(P.texture).__webglTexture,ue.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Re=P.depthTexture;if(_e.__boundDepthTexture!==Re){if(Re!==null&&ue.has(Re)&&(P.width!==Re.image.width||P.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(P)}}const Le=P.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(de=!0);const Ue=ue.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ue[k])?G=Ue[k][K]:G=Ue[k],re=!0):P.samples>0&&Fe.useMultisampledRTT(P)===!1?G=ue.get(P).__webglMultisampledFramebuffer:Array.isArray(Ue)?G=Ue[K]:G=Ue,b.copy(P.viewport),R.copy(P.scissor),L=P.scissorTest}else b.copy(V).multiplyScalar(N).floor(),R.copy(Q).multiplyScalar(N).floor(),L=ie;if(K!==0&&(G=ac),xe.bindFramebuffer(O.FRAMEBUFFER,G)&&$&&xe.drawBuffers(P,G),xe.viewport(b),xe.scissor(R),xe.setScissorTest(L),re){const _e=ue.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+k,_e.__webglTexture,K)}else if(de){const _e=k;for(let Le=0;Le<P.textures.length;Le++){const Ue=ue.get(P.textures[Le]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Le,Ue.__webglTexture,K,_e)}}else if(P!==null&&K!==0){const _e=ue.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_e.__webglTexture,K)}_=-1},this.readRenderTargetPixels=function(P,k,K,$,G,re,de,Ee=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=ue.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&de!==void 0&&(_e=_e[de]),_e){xe.bindFramebuffer(O.FRAMEBUFFER,_e);try{const Le=P.textures[Ee],Ue=Le.format,Re=Le.type;if(!Ce.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=P.width-$&&K>=0&&K<=P.height-G&&(P.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ee),O.readPixels(k,K,$,G,be.convert(Ue),be.convert(Re),re))}finally{const Le=E!==null?ue.get(E).__webglFramebuffer:null;xe.bindFramebuffer(O.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(P,k,K,$,G,re,de,Ee=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=ue.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&de!==void 0&&(_e=_e[de]),_e)if(k>=0&&k<=P.width-$&&K>=0&&K<=P.height-G){xe.bindFramebuffer(O.FRAMEBUFFER,_e);const Le=P.textures[Ee],Ue=Le.format,Re=Le.type;if(!Ce.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ke=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ke),O.bufferData(O.PIXEL_PACK_BUFFER,re.byteLength,O.STREAM_READ),P.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ee),O.readPixels(k,K,$,G,be.convert(Ue),be.convert(Re),0);const Je=E!==null?ue.get(E).__webglFramebuffer:null;xe.bindFramebuffer(O.FRAMEBUFFER,Je);const ot=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await jc(O,ot,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ke),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,re),O.deleteBuffer(ke),O.deleteSync(ot),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,k=null,K=0){const $=Math.pow(2,-K),G=Math.floor(P.image.width*$),re=Math.floor(P.image.height*$),de=k!==null?k.x:0,Ee=k!==null?k.y:0;Fe.setTexture2D(P,0),O.copyTexSubImage2D(O.TEXTURE_2D,K,0,0,de,Ee,G,re),xe.unbindTexture()};const oc=O.createFramebuffer(),lc=O.createFramebuffer();this.copyTextureToTexture=function(P,k,K=null,$=null,G=0,re=null){re===null&&(G!==0?(tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=G,G=0):re=0);let de,Ee,_e,Le,Ue,Re,ke,Je,ot;const nt=P.isCompressedTexture?P.mipmaps[re]:P.image;if(K!==null)de=K.max.x-K.min.x,Ee=K.max.y-K.min.y,_e=K.isBox3?K.max.z-K.min.z:1,Le=K.min.x,Ue=K.min.y,Re=K.isBox3?K.min.z:0;else{const Dt=Math.pow(2,-G);de=Math.floor(nt.width*Dt),Ee=Math.floor(nt.height*Dt),P.isDataArrayTexture?_e=nt.depth:P.isData3DTexture?_e=Math.floor(nt.depth*Dt):_e=1,Le=0,Ue=0,Re=0}$!==null?(ke=$.x,Je=$.y,ot=$.z):(ke=0,Je=0,ot=0);const et=be.convert(k.format),Pe=be.convert(k.type);let rt;k.isData3DTexture?(Fe.setTexture3D(k,0),rt=O.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Fe.setTexture2DArray(k,0),rt=O.TEXTURE_2D_ARRAY):(Fe.setTexture2D(k,0),rt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,k.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,k.unpackAlignment);const Ye=O.getParameter(O.UNPACK_ROW_LENGTH),At=O.getParameter(O.UNPACK_IMAGE_HEIGHT),ei=O.getParameter(O.UNPACK_SKIP_PIXELS),wt=O.getParameter(O.UNPACK_SKIP_ROWS),Bi=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,nt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,nt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Le),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ue),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Re);const st=P.isDataArrayTexture||P.isData3DTexture,Pt=k.isDataArrayTexture||k.isData3DTexture;if(P.isDepthTexture){const Dt=ue.get(P),xt=ue.get(k),yt=ue.get(Dt.__renderTarget),jr=ue.get(xt.__renderTarget);xe.bindFramebuffer(O.READ_FRAMEBUFFER,yt.__webglFramebuffer),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,jr.__webglFramebuffer);for(let Cn=0;Cn<_e;Cn++)st&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ue.get(P).__webglTexture,G,Re+Cn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ue.get(k).__webglTexture,re,ot+Cn)),O.blitFramebuffer(Le,Ue,de,Ee,ke,Je,de,Ee,O.DEPTH_BUFFER_BIT,O.NEAREST);xe.bindFramebuffer(O.READ_FRAMEBUFFER,null),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||P.isRenderTargetTexture||ue.has(P)){const Dt=ue.get(P),xt=ue.get(k);xe.bindFramebuffer(O.READ_FRAMEBUFFER,oc),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,lc);for(let yt=0;yt<_e;yt++)st?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dt.__webglTexture,G,Re+yt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Dt.__webglTexture,G),Pt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xt.__webglTexture,re,ot+yt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xt.__webglTexture,re),G!==0?O.blitFramebuffer(Le,Ue,de,Ee,ke,Je,de,Ee,O.COLOR_BUFFER_BIT,O.NEAREST):Pt?O.copyTexSubImage3D(rt,re,ke,Je,ot+yt,Le,Ue,de,Ee):O.copyTexSubImage2D(rt,re,ke,Je,Le,Ue,de,Ee);xe.bindFramebuffer(O.READ_FRAMEBUFFER,null),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Pt?P.isDataTexture||P.isData3DTexture?O.texSubImage3D(rt,re,ke,Je,ot,de,Ee,_e,et,Pe,nt.data):k.isCompressedArrayTexture?O.compressedTexSubImage3D(rt,re,ke,Je,ot,de,Ee,_e,et,nt.data):O.texSubImage3D(rt,re,ke,Je,ot,de,Ee,_e,et,Pe,nt):P.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,re,ke,Je,de,Ee,et,Pe,nt.data):P.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,re,ke,Je,nt.width,nt.height,et,nt.data):O.texSubImage2D(O.TEXTURE_2D,re,ke,Je,de,Ee,et,Pe,nt);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ye),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,At),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ei),O.pixelStorei(O.UNPACK_SKIP_ROWS,wt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Bi),re===0&&k.generateMipmaps&&O.generateMipmap(rt),xe.unbindTexture()},this.initRenderTarget=function(P){ue.get(P).__webglFramebuffer===void 0&&Fe.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Fe.setTextureCube(P,0):P.isData3DTexture?Fe.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Fe.setTexture2DArray(P,0):Fe.setTexture2D(P,0),xe.unbindTexture()},this.resetState=function(){y=0,S=0,E=null,xe.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}}const Yi=new Y;function It(s,e,t,i,r,n){const o=2*Math.PI*r/4,a=Math.max(n-2*r,0),f=Math.PI/4;Yi.copy(e),Yi[i]=0,Yi.normalize();const u=.5*o/(o+a),c=1-Yi.angleTo(s)/f;return Math.sign(Yi[t])===1?c*u:a/(o+a)+u+u*(1-c)}class Ya extends Fi{constructor(e=1,t=1,i=1,r=2,n=.1){const o=r*2+1;if(n=Math.min(e/2,t/2,i/2,n),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:n},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const f=new Y,u=new Y,c=new Y(e,t,i).divideScalar(2).subScalar(n),d=this.attributes.position.array,h=this.attributes.normal.array,l=this.attributes.uv.array,m=d.length/6,g=new Y,p=.5/o;for(let v=0,T=0;v<d.length;v+=3,T+=2)switch(f.fromArray(d,v),u.copy(f),u.x-=Math.sign(u.x)*p,u.y-=Math.sign(u.y)*p,u.z-=Math.sign(u.z)*p,u.normalize(),d[v+0]=c.x*Math.sign(f.x)+u.x*n,d[v+1]=c.y*Math.sign(f.y)+u.y*n,d[v+2]=c.z*Math.sign(f.z)+u.z*n,h[v+0]=u.x,h[v+1]=u.y,h[v+2]=u.z,Math.floor(v/m)){case 0:g.set(1,0,0),l[T+0]=It(g,u,"z","y",n,i),l[T+1]=1-It(g,u,"y","z",n,t);break;case 1:g.set(-1,0,0),l[T+0]=1-It(g,u,"z","y",n,i),l[T+1]=1-It(g,u,"y","z",n,t);break;case 2:g.set(0,1,0),l[T+0]=1-It(g,u,"x","z",n,e),l[T+1]=It(g,u,"z","x",n,i);break;case 3:g.set(0,-1,0),l[T+0]=1-It(g,u,"x","z",n,e),l[T+1]=1-It(g,u,"z","x",n,i);break;case 4:g.set(0,0,1),l[T+0]=1-It(g,u,"x","y",n,e),l[T+1]=1-It(g,u,"y","x",n,t);break;case 5:g.set(0,0,-1),l[T+0]=It(g,u,"x","y",n,e),l[T+1]=1-It(g,u,"y","x",n,t);break}}static fromJSON(e){return new Ya(e.width,e.height,e.depth,e.segments,e.radius)}}const Em="/games/wobble-worlds/assets/cast-Bc1gRT7l.webp",Tm=new Ga(1,20,14),Am=new Ya(2,2,2,2,.4),Is=new Map;function Li(s,e=0,t=0,i=0){const r=new qi;return s.add(r),r.position.set(e,t,i),r}function ba(s,e,t,i,r,n,o=n,a=n,f=!1){Is.has(e)||Is.set(e,new Cf({color:e,roughness:.82}));const u=new Et(f?Am:Tm,Is.get(e));return u.position.set(t,i,r),u.scale.set(n,o,a),s.add(u),u}const wm="#361847",Us=new Map;function kl(s,e,t=0){if(!Us.has(e)){const r=document.createElement("canvas");r.width=r.height=160;const n=r.getContext("2d");n.font="1000 116px sans-serif",n.textAlign="center",n.lineJoin="round",n.lineWidth=17,n.strokeStyle=wm,n.strokeText(String(e),80,122),n.fillStyle="white",n.fillText(String(e),80,122);const o=new Ll(r);o.colorSpace=St,Us.set(e,new za({map:o,depthTest:!1}))}const i=new Ha(Us.get(e));i.position.y=t,i.scale.setScalar(1.1),i.renderOrder=5,s.add(i)}const Gl=new Nl().load(Em,()=>{for(const s of Fr.values())s.map.needsUpdate=!0});Gl.colorSpace=St;const bm={dragon:[10,8,450,370],frog:[459,30,800,384],orange:[818,7,1235,383],tower:[65,396,406,798],flame:[465,405,785,788],rocket:[854,406,1202,797],fuel:[87,824,352,1217],pink:[406,823,801,1209],blue:[806,820,1249,1215]},Vr=document.createElement("canvas");Vr.width=Vr.height=128;const qa=Vr.getContext("2d"),qr=qa.createRadialGradient(64,64,0,64,64,64);qr.addColorStop(0,"#1d1036ad");qr.addColorStop(.58,"#29132e66");qr.addColorStop(1,"#29132e00");qa.fillStyle=qr;qa.fillRect(0,0,128,128);const Wl=new za({map:new Ll(Vr),depthWrite:!1}),Rm=new Qn,Fr=new Map;function Cm(s,e,t){const[i,r,n,o]=bm[e],a=t*(n-i)/(o-r);if(!Fr.has(e)){const c=Gl.clone();c.repeat.set((n-i)/1254,(o-r)/1254),c.offset.set(i/1254,1-o/1254),c.generateMipmaps=!1,c.minFilter=Vt,Fr.set(e,new jn({map:c,transparent:!0,alphaTest:.06}))}const f=new Ha(Wl);f.scale.set(a*1.22,t*.24,1),f.position.set(.04,-t*.45,-.1),f.name="shadow",s.add(f);const u=new Et(Rm,Fr.get(e));u.scale.set(a,t,1),s.add(u)}const Ti=[{size:1,player:[230,410,3],rivals:[[535,275,1],[875,500,2]],rocks:[]},{size:1,player:[260,390,3],rivals:[[485,255,2],[780,550,4],[945,260,7]],rocks:[[650,390,68]]},{size:1,player:[550,390,2],rivals:[[220,210,1],[250,565,2],[910,225,4],[935,565,7]],rocks:[[415,384,68],[747,380,72]]},{size:1.04,player:[185,385,3],rivals:[[315,180,2],[710,390,4],[565,570,1],[900,225,6],[1020,490,9]],rocks:[[470,270,63],[470,490,63],[825,485,65]]},{size:1.08,player:[600,390,3],rivals:[[180,270,8],[420,195,2],[950,185,5],[1010,560,10],[415,585,3],[740,600,1]],rocks:[[350,390,85],[840,390,70],[605,210,60]]},{size:1.12,player:[225,570,2],rivals:[[160,205,5],[405,300,1],[580,555,2],[730,195,4],[850,565,7],[1050,275,12]],rocks:[[265,400,72],[555,225,65],[555,435,67],[900,385,80]]},{size:1.16,player:[590,215,3],rivals:[[195,205,2],[190,540,6],[455,590,4],[605,435,9],[785,555,1],[990,510,13],[1010,170,7]],rocks:[[357,300,68],[390,462,64],[825,282,70],[833,437,60],[605,568,57]]},{size:1.22,player:[590,405,3],rivals:[[160,205,7],[385,205,2],[755,175,9],[1010,235,5],[170,545,12],[465,575,1],[755,600,4],[1050,525,15]],rocks:[[317,362,76],[545,226,64],[810,328,65],[820,475,65],[310,525,50]]}],Yt=(s,e)=>Math.hypot(s.x-e.x,s.y-e.y),qt=s=>22+Math.sqrt(Math.min(36,s))*8;function Pm(s,e=()=>{}){const t=Ti[s],i=t.size,r=1200*i,n=750*i,o=[t.player,...t.rivals].map(([S,E,_],M)=>({x:S*i,y:E*i,n:_,id:M,pose:0,chew:0,pace:0,stun:0})),a=o[0],f=t.rocks.map(([S,E,_])=>({x:S*i,y:E*i,r:_})),u=[];let c=0,d=0,h=0,l,m=0,g={x:0,y:0};function p(S){const E=qt(S.n);S.x=Math.max(50+E,Math.min(r-50-E,S.x)),S.y=Math.max(106+E,Math.min(n-60-E,S.y));for(const _ of f)if(Yt(S,_)<_.r+E){const b=Math.atan2(S.y-_.y,S.x-_.x);S.x=_.x+Math.cos(b)*(_.r+E),S.y=_.y+Math.sin(b)*(_.r+E)}}function v(S,E){const _=E.x-S.x,M=E.y-S.y;return f.every(b=>{const R=Math.max(0,Math.min(1,((b.x-S.x)*_+(b.y-S.y)*M)/(_*_+M*M||1)));return Math.hypot(S.x+R*_-b.x,S.y+R*M-b.y)>b.r})}function T(S,E,_){const M=S.x,b=S.y;S.x+=Math.cos(E)*_,S.y+=Math.sin(E)*_,p(S),S.pace+=Yt({x:M,y:b},S)/16}function w(S,E,_=""){e({x:S.x,y:S.y,kind:E,sum:_})}function A(S,E){const _=S.n;S.n+=E.n,S.chew=.38,o.splice(o.indexOf(E),1),p(S),w(S,"eat",_+" + "+E.n+" = "+S.n),o.length===1&&(a.pose=0,a.chew=0,u.length=0,w(a,"win"))}function x(){if(!(o.length===1||o.some(S=>S.n<a.n)))for(let S=0;S<24&&u.length<3;S++){const E={x:(140+S*397%930)*i,y:(190+S*163%420)*i};f.every(_=>Yt(E,_)>_.r+68)&&o.every(_=>Yt(E,_)>qt(_.n)+50)&&u.every(_=>Yt(_,E)>120)&&u.push(E)}}function y(S,E){if(o.length!==1){c+=S,d-=S;for(const _ of o)_.chew-=S,_.stun-=S,_.pose=_.chew>0?2:0;if(l){m-=S,l.pose=m>.2?2:3,m<=0&&(l.stun=1.6,a.x=l.x,a.y=l.y,h=.48,d=2.6,w(a,"spit"),l=void 0);return}h>0?(h=Math.max(0,h-S),a.pose=1,a.x+=g.x*S*660,a.y+=g.y*S*660,p(a)):E&&T(a,Math.atan2(E.y-a.y,E.x-a.x),Math.min(340*S,Yt(a,E)));for(const _ of o){if(_===a)continue;if(_.stun>0){_.pose=3;continue}const M=Yt(a,_),b=Math.atan2(a.y-_.y,a.x-_.x),R=M<390+s*21&&v(_,a),L=_.n<a.n&&R&&M<270,z=_.n>a.n&&R&&d<=0;let I=_.id*2.7+c*(.8+.12*_.id),B=35+s*3;const U=s>=2&&c>2&&o.find(N=>N!==a&&N.n<_.n&&N.n+_.n<=a.n+4&&Yt(_,N)<240&&v(_,N));L?(_.pose=1,I=b+Math.PI+Math.sin(c*5+_.id)*.44,B=72+s*12):z?(I=b,B=87+s*13,M<qt(_.n)+qt(a.n)+50&&(_.pose=2)):U&&(I=Math.atan2(U.y-_.y,U.x-_.x),B=78),T(_,I,B*S)}if(!(h>0)){for(const _ of u)if(!(Yt(a,_)>qt(a.n)+23)){u.splice(u.indexOf(_),1),a.n++,a.chew=.32,w(a,"fruit",a.n-1+" + 1 = "+a.n);break}for(let _=0;_<o.length;_++){const M=o[_];for(let b=_+1;b<o.length;b++){const R=o[b],L=Yt(M,R),z=qt(M.n)+qt(R.n);if(L>z||!v(M,R))continue;const[I,B]=M.n>R.n?[M,R]:[R,M];if(M.n!==R.n&&B===a&&d<=0&&I.stun<=0){l=I,m=.68;const F=Math.atan2(a.y-I.y,a.x-I.x);g={x:Math.cos(F),y:Math.sin(F)},(I.x+g.x*305<90||I.x+g.x*305>r-90)&&(g.x*=-1),(I.y+g.y*305<155||I.y+g.y*305>n-95)&&(g.y*=-1),w(I,"catch");return}if(M.n!==R.n&&(I===a||B!==a&&s>=2&&c>2&&I.chew<=0&&I.n+B.n<=a.n+4)){A(I,B),x();return}const U=Math.atan2(R.y-M.y,R.x-M.x),N=(z-L)*.5;M.x-=Math.cos(U)*N,M.y-=Math.sin(U)*N,R.x+=Math.cos(U)*N,R.y+=Math.sin(U)*N,p(M),p(R)}}x()}}}return{hero:a,monsters:o,rocks:f,berries:u,width:r,height:n,step:y,get safe(){return d>0},get chewing(){return l},get flight(){return h}}}const Dm="/games/wobble-worlds/assets/meadow-CfXYYFil.webp",Lm="/games/wobble-worlds/assets/critters-DuImbrvU.webp",Xl=[[4,16,155,148],[161,6,315,149],[322,9,478,149],[483,16,638,149],[12,171,149,309],[167,162,315,305],[333,166,478,309],[494,170,627,309],[12,323,152,470],[165,321,316,469],[329,319,475,470],[490,324,629,470],[6,487,155,629],[168,488,315,629],[340,485,458,629],[490,500,630,620]],Yl=new Nl,ql=Yl.load(Lm),Kl=Yl.load(Dm);ql.colorSpace=Kl.colorSpace=St;const Im=new jn({map:ql,transparent:!0,alphaTest:.08,depthWrite:!1}),el=Xl.map(([s,e,t,i])=>{const r=new Qn,n=r.attributes.uv;for(let o=0;o<4;o++)n.setXY(o,(n.getX(o)?t:s)/640,1-(n.getY(o)?e:i)/640);return r}),Um=new ka(.87,1,64),Nm=new jn({color:16760082,side:Ht,depthWrite:!1}),tl=new jn({color:16777215,side:Ht,depthWrite:!1}),Fm=new jn({map:Kl,depthWrite:!1}),Om=new Qn;function Bm(){try{const s=Number(localStorage.getItem("wobble.yard"));if(Ti[s])return s}catch{}return 0}function zm(s,e,t,i){const r=document.createElement("div");r.className="yard",r.innerHTML="<strong>Eat smaller ones!</strong><span>Drag to guide the orange monster</span><button hidden></button>",document.body.insertBefore(r,document.querySelector("nav"));const n=r.querySelector("strong"),o=r.querySelector("span"),a=r.querySelector("button");try{localStorage.setItem("wobble.yard",String(s))}catch{}const f=new Pl,u=[];let c=!1,d=0,h=0,l;const m=ol("Yard",s,Ti.length,V=>t(2,V),()=>{l=void 0}),g=Pm(s,V=>{if(V.kind==="win"){h=d,n.textContent="Biggest monster!",o.hidden=!0,[392,494,587,784,988].forEach((ie,ge)=>e(ie,ie,.12*ge));return}V.kind==="catch"?(e(170,75),e(210,95,.18),e(230,68,.36)):V.kind==="spit"?(e(130,920),e(810,200,.17),l=void 0):(e(530,115),e(320,680,.1));const Q=document.createElement("em");Q.textContent=V.sum||(V.kind==="catch"?"Nom nom…":"Ptooey!"),Q.style.left=Math.max(11,Math.min(89,V.x/A*100))+"%",Q.style.top=Math.max(21,V.y/x*100-11)+"%",r.append(Q),u.push({el:Q,birth:d})}),{hero:p,monsters:v,rocks:T,berries:w,width:A,height:x}=g,y=new Xr(-A/2,A/2,x/2,-x/2,1,4e3);y.position.set(A/2,1600,x/1.6+1200),y.lookAt(A/2,0,x/1.6);const S=new Et(Om,Fm);S.renderOrder=-2,S.rotation.x=-Math.PI/2,S.scale.set(A,x/.8,1),S.position.set(A/2,0,x/1.6),f.add(S);function E(V){const Q=new Et(Um,V);return Q.rotation.x=-Math.PI/2,f.add(Q),Q}const _=E(Nm),M=E(tl),b=E(tl);function R(){const V=Li(f),Q=new Ha(Wl),ie=new Et(el[0],Im),ge=Li(V);V.add(Q,ie);let Se=0;function q(j,le,ve,me,De=0,We=0){const[O,Ze,Ne,Ce]=Xl[le],xe=ve*(Ce-Ze)/(Ne-O),Ke=innerWidth/innerHeight/(A/x),ue=Math.max(.82,Math.min(1.4,1/Ke));V.position.set(j.x,0,j.y/.8),Q.scale.set(ve*1.35*ue,ve*.4,1),Q.position.set(0,2,ve*.29),Q.renderOrder=1,ie.geometry=el[le],ie.quaternion.copy(y.quaternion),ie.rotateZ(We),ie.scale.set(ve*ue,xe,1),ie.position.set(0,me/.6,0),ie.renderOrder=2+Math.round(j.y),Se!==De&&(ge.clear(),De&&kl(ge,De,0),Se=De),ge.position.set(0,me/.6,xe*.32),ge.scale.set(53*ue,53,53);for(const Fe of ge.children)Fe.renderOrder=2e3}return{root:V,paint:q}}const L=v.map(()=>R()),z=[R(),R(),R()],I=T.map(()=>R()),B=R();a.textContent=s===Ti.length-1?"Islands ★":"Next playground ›",a.onclick=()=>s===Ti.length-1?t(-1):t(2,s+1);function U(V){!V.isPrimary||h||g.chewing||g.flight||(c=!0,l={x:V.clientX/innerWidth*A,y:V.clientY/innerHeight*x})}r.onpointerdown=V=>{h||!V.isPrimary||(r.setPointerCapture(V.pointerId),U(V))},r.onpointermove=V=>{r.hasPointerCapture(V.pointerId)&&U(V)},r.onpointerup=r.onpointercancel=()=>{l=void 0};function N(){if(!h&&c){const V="You • "+p.n;n.textContent!==V&&(n.textContent=V);const Q=g.chewing?"Here comes the bounce!":w.length?"Strawberries give +1":g.safe?"Quick, run!":v.every(ie=>ie===p||ie.n<p.n)?"Now chase them!":"Hide behind the rocks";o.textContent!==Q&&(o.textContent=Q)}for(const{el:V,birth:Q}of u){const ie=d-Q;V.style.transform="translate(-50%,"+-ie*48+"px)",V.style.opacity=String(Math.max(0,2-2*ie)),ie>1&&V.remove()}for(;u.length&&d-u[0].birth>1;)u.shift();b.visible=!!l&&!h,l&&(b.position.set(l.x,2,l.y/.8),b.scale.setScalar(28+4*Math.sin(d*10)));for(const V of L)V.root.visible=!1;for(const V of v){const Q=V===p;if(Q&&g.chewing)continue;const ie=L[V.id];ie.root.visible=!0;const ge=Q?Math.sin(g.flight/.48*Math.PI)*135:0,Se=qt(V.n)*2.65,q=ge+Math.abs(Math.sin(V.pace))*11+Math.sin(d*4+V.id)*2,j=Q&&g.flight?g.flight*13:Math.sin(V.pace)*.115,le=(Q?0:V.id%2?4:8)+V.pose,ve=g.chewing===V?Math.sin(d*32)*.1:V.chew>0?Math.sin(V.chew/.38*Math.PI)*.17:0;ie.paint(V,le,Se*(1+ve),q,V.n,j)}_.visible=!g.chewing,_.position.set(p.x,2,p.y/.8),_.scale.setScalar(qt(p.n)*1.65+(g.safe?7*Math.sin(d*12):0)),M.visible=_.visible,M.position.copy(_.position),M.scale.setScalar(_.scale.x*1.14),z.forEach((V,Q)=>{const ie=w[Q];V.root.visible=!!ie,ie&&V.paint(ie,14,58,5+Math.sin(d*5+Q)*5,1)}),T.forEach((V,Q)=>I[Q].paint(V,12+Q%2,V.r*2.15,0)),B.root.visible=!!h,h&&(B.paint(p,15,80,qt(p.n)*1.45+17+Math.sin(d*6)*6),a.hidden=d-h<.8),i.render(f,y)}let F=performance.now(),W=0;return{frame(V){if(m.open){F=V;return}for(W+=Math.min(.1,(V-F)/1e3),F=V;W>=1/60;)d+=1/60,c&&!h&&g.step(1/60,l),W-=1/60;N()},stop(){m.remove(),r.remove(),f.clear()}}}const Ai=[{frogs:[[300,380,4],[620,380,6],[805,380,3],[1030,380,7]],rocks:[]},{frogs:[[230,430,2],[520,365,3],[855,290,5]],rocks:[[775,535],[370,205]]},{frogs:[[220,385,3],[585,385,7],[750,300,4],[985,180,6],[750,470,2],[985,590,8]],rocks:[[440,210],[440,555]]},{frogs:[[185,230,8],[680,230,2],[280,560,5],[650,560,1],[965,560,4]],rocks:[[425,300],[790,360]]},{frogs:[[200,360,2],[420,360,3],[615,360,5],[775,270,6],[960,166,4],[780,460,3],[985,585,7],[230,590,9],[470,590,1]],rocks:[[482,177],[940,371]]},{frogs:[[205,200,2],[500,200,2],[925,200,6],[270,390,3],[660,390,4],[1e3,390,3],[185,580,1],[545,580,4],[870,580,5]],rocks:[[384,300],[790,485]]},{frogs:[[185,190,9],[455,200,7],[755,190,6],[1020,220,8],[300,390,5],[920,390,5],[175,575,4],[465,570,2],[765,580,1],[1020,560,3]],rocks:[[600,380]]},{frogs:[[150,345,1],[330,225,2],[530,170,7],[720,190,4],[1010,235,2],[970,430,4],[815,590,5],[615,510,3],[420,580,2],[190,560,6],[435,380,4]],rocks:[[680,350],[285,450]]},{frogs:[[160,205,2],[355,210,4],[635,195,3],[990,210,4],[210,380,5],[450,380,2],[790,370,3],[1030,390,1],[160,565,4],[400,570,3],[630,590,5],[920,575,4]],rocks:[[535,265],[570,480],[840,185]]},{frogs:[[175,205,8],[440,175,3],[740,175,2],[1025,205,5],[355,385,6],[595,380,1],[835,385,9],[170,565,4],[440,585,5],[735,580,2],[1025,565,3],[600,185,2]],rocks:[[185,380],[1010,385],[600,570]]},{frogs:[[165,180,4],[420,175,2],[670,190,6],[880,175,3],[1040,295,4],[840,385,1],[595,365,8],[325,385,3],[160,485,5],[335,590,5],[560,575,2],[805,575,4],[1030,535,3]],rocks:[[210,310],[485,290],[720,490],[930,470]]},{frogs:[[185,210,3],[380,190,2],[580,180,4],[835,195,1],[1020,180,6],[280,385,7],[510,385,5],[710,390,2],[940,385,1],[165,570,5],[355,590,3],[620,575,4],[825,570,3],[1025,585,4]],rocks:[[155,385],[445,270],[770,290],[465,510],[920,495]]},{frogs:[[160,200,2],[345,180,4],[550,200,1],[765,175,3],[1025,210,4],[150,390,3],[400,355,5],[615,395,4],[825,360,3],[1040,390,2],[170,580,3],[385,585,1],[570,565,6],[800,570,5],[1010,570,4]],rocks:[[260,290],[925,280],[700,500]]},{frogs:[[160,175,5],[330,180,5],[530,190,2],[720,175,4],[900,190,3],[1050,275,8],[200,380,3],[430,385,6],[610,365,9],[820,385,1],[1035,490,2],[870,590,1],[660,565,3],[475,590,2],[275,565,4],[145,560,2]],rocks:[[340,300],[760,285],[750,475]]},{frogs:[[150,175,4],[340,180,3],[520,175,5],[700,180,2],[880,175,1],[1050,185,5],[155,380,2],[345,390,6],[510,380,3],[700,390,4],[875,380,2],[1050,390,3],[155,590,1],[335,575,3],[515,580,2],[700,580,4],[875,580,6],[1050,580,4]],rocks:[[245,280],[965,280],[425,485],[790,485]]}],Sn=1/120,fn=s=>39+s*2.35,_n=s=>Math.hypot(s.vx,s.vy),Mi=(s,e)=>Math.hypot(s.x-e.x,s.y-e.y);function $l(s,e){const t=Math.min(9,1480/Math.max(1,Math.hypot(e.x,e.y)))/(1+.04*s.n);s.vx=e.x*t,s.vy=e.y*t}function Hm(s){const e=Ai[s],t=e.frogs.map(([c,d,h])=>({x:c,y:d,n:h,vx:0,vy:0})),i=e.rocks.map(([c,d])=>({x:c,y:d})),r=[],n=[];function o(c,d){const h=c.n+d.n;return h>=10?h===10:Zl([h,...t.filter(l=>l!==c&&l!==d).map(l=>l.n)])}function a(c){const d=fn(c.n);c.x+=c.vx*Sn,c.y+=c.vy*Sn;const h=Math.max(0,1-750*Sn/Math.max(1,_n(c)));c.vx*=h,c.vy*=h;let l=!1;for(const m of["x","y"]){const g=m==="x"?"vx":"vy",p=(m==="x"?50:104)+d,v=(m==="x"?1150:670)-d;(c[m]<p||c[m]>v)&&(c[m]=Math.min(v,Math.max(p,c[m])),c[g]*=-.85,l=!0)}for(const m of i){const g=Mi(c,m);if(g>=d+53)continue;const p=(c.x-m.x)/g,v=(c.y-m.y)/g;c.x=m.x+p*(d+53),c.y=m.y+v*(d+53);const T=c.vx*p+c.vy*v;T<0&&(c.vx-=1.85*T*p,c.vy-=1.85*T*v,l=!0)}return l}function f(c,d){const h={...c},l=[];$l(h,d);for(let m=0;m<240&&_n(h);m++){a(h);const g=t.find(p=>p!==c&&Mi(p,h)<=fn(p.n)+fn(c.n));if(g)return{dots:l,target:g};Mi(h,l.at(-1)??c)>26&&l.push({...h})}return{dots:l,target:void 0}}function u(){for(const d of n){d.r+=620*Sn;for(const h of t){const l=Mi(h,d);if(l>d.r||d.hit.has(h)||!l)continue;d.hit.add(h);const m=(1160-2.25*l)/(1+.045*h.n);h.vx+=m*(h.x-d.x)/l,h.vy+=m*(h.y-d.y)/l}}for(;n.length&&n[0].r>=300;)n.shift();let c=!1;for(const d of t)_n(d)&&a(d)&&(c=!0);for(let d=0;d<t.length;d++){const h=t[d];for(let l=d+1;l<t.length;l++){const m=t[l],g=Mi(h,m);if(g>fn(h.n)+fn(m.n))continue;if(!o(h,m)){const x=(m.x-h.x)/g,y=(m.y-h.y)/g,S=(h.vx-m.vx)*x+(h.vy-m.vy)*y;if(S>0){const _=S*.8;h.vx-=_*x,h.vy-=_*y,m.vx+=_*x,m.vy+=_*y,c=!0}const E=(fn(h.n)+fn(m.n)-g)/2;h.x-=E*x,h.y-=E*y,m.x+=E*x,m.y+=E*y;continue}const[p,v]=_n(h)>_n(m)?[h,m]:[m,h],T=p.n+v.n,{x:w,y:A}=v;return r.push({x:w,y:A,a:p.n,b:v.n,age:0}),t.splice(t.indexOf(p),1),T<10?(v.n=T,v.vx=(p.vx+v.vx)*.79,v.vy=(p.vy+v.vy)*.79,a(v)):(t.splice(t.indexOf(v),1),n.push({x:w,y:A,r:0,hit:new Set})),c}}return c}return{frogs:t,rocks:i,events:r,waves:n,step:u,trace:f,matches:o,get moving(){return n.length>0||t.some(c=>_n(c)>0)}}}function Zl(s){if(!s.length)return!0;const[e,...t]=[...s].sort((i,r)=>r-i);return t.some((i,r)=>{const n=e+i;if(n>10||i===t[r-1])return!1;const o=t.filter((a,f)=>r!==f);return n<10&&o.push(n),Zl(o)})}const Vm="/games/wobble-worlds/assets/frogs-D3synO9H.webp",km="/games/wobble-worlds/assets/pond-hw3iSMNc.webp",Ra=new Image;Ra.src=Vm;const Gm=[[14,21,155,142],[190,22,153,140],[359,21,174,142],[16,184,155,159],[184,197,167,134],[375,181,143,169],[1,369,187,157],[188,361,170,155],[357,354,183,171]],nl=["Pull back a frog and let go","Merge small frogs first","Split the splash!","Bounce off the bank","Find the biggest chain"];function Wm(){try{const s=Number(localStorage.getItem("wobble.pond"));if(Number.isInteger(s)&&Ai[s])return s}catch{}return 0}function Xm(s,e,t){const i=document.createElement("canvas");i.style.cssText="position:absolute;inset:0;width:100%;height:100%;background:url("+km+") center/100% 100% no-repeat",document.body.insertBefore(i,document.querySelector("nav"));const r=i.getContext("2d"),n=Hm(s),{frogs:o,rocks:a,events:f,waves:u}=n;let c=0,d=0,h=0,l=!1,m=!1;const g=ol("Pond",s,Ai.length,I=>t(1,I),S);try{localStorage.setItem("wobble.pond",String(s))}catch{}let p,v,T={x:0,y:0},w=1,A=0,x=0;function y(I){return{x:(I.clientX-A)/w,y:(I.clientY-x)/w}}i.onpointerdown=I=>{if(!I.isPrimary||l)return;const B=y(I);if(h){d-h>.7&&Math.abs(B.x-600)<175&&Math.abs(B.y-413)<52&&(s===Ai.length-1?t(-1):t(1,s+1));return}p=o.find(U=>Mi(U,B)<fn(U.n)+20),p&&(i.setPointerCapture(I.pointerId),v=B,T={x:0,y:0},e(360,550))},i.onpointermove=I=>{if(!v||!I.isPrimary)return;const B=y(I);T={x:v.x-B.x,y:v.y-B.y}};function S(){p=v=void 0}i.onpointercancel=S,i.onpointerup=I=>{I.isPrimary&&(p&&Math.hypot(T.x,T.y)>12&&($l(p,T),m=!0,l=!0,c=0,e(260,790)),S())};function E(){if(g.open)return;d+=Sn;for(const B of f)B.age+=Sn;if(!l)return;const I=f.length;if(n.step()&&e(280,144),f.length>I){const B=f[I],U=B.a+B.b;if(U===10){c++;const N=440+c*110;for(let F=0;F<5;F++)e(N+F*85,N*1.6+F*70,F*.052)}else e(230,320+U*64)}n.moving||(l=!1,o.length||(h=d,[523,659,784,1046].forEach((B,U)=>e(B,B,.18+U*.105))))}function _(I,B,U,N,F=0){const[W,V,Q,ie]=Gm[I],ge=Ra.naturalWidth/540;if(!ge)return;const Se=N*ie/Q;r.save(),r.translate(B,U),r.rotate(F),r.drawImage(Ra,W*ge,V*ge,Q*ge,ie*ge,-N/2,-Se/2,N,Se),r.restore()}function M(I,B,U,N,F="white"){r.font="1000 "+N+"px system-ui",r.textAlign="center",r.textBaseline="middle",r.lineWidth=N*.19,r.lineJoin="round",r.strokeStyle="#302046",r.strokeText(String(I),B,U),r.fillStyle=F,r.fillText(String(I),B,U)}function b(I,B,U,N,F=3){r.beginPath(),r.arc(I,B,U,0,Math.PI*2),r.strokeStyle="rgba(207,255,255,"+N+")",r.lineWidth=F,r.stroke()}function R(){const I=Math.min(devicePixelRatio,2);(i.width!==Math.round(innerWidth*I)||i.height!==Math.round(innerHeight*I))&&(i.width=Math.round(innerWidth*I),i.height=Math.round(innerHeight*I)),w=Math.min(innerWidth/1200,innerHeight/750),A=(innerWidth-w*1200)/2,x=(innerHeight-w*750)/2,r.setTransform(w*I,0,0,w*I,A*I,x*I),r.clearRect(-A/w,-x/w,innerWidth/w,innerHeight/w);for(const F of a)b(F.x,F.y,57,.38),_(4,F.x,F.y,126);for(const F of u){const W=1-F.r/310;b(F.x,F.y,F.r,W,10),b(F.x,F.y,F.r*.88,W*.6,4)}const B=p&&Math.hypot(T.x,T.y)>12?n.trace(p,T):void 0;for(const F of B?.dots??[])r.beginPath(),r.arc(F.x,F.y,5,0,Math.PI*2),r.fillStyle="#fffbbe",r.fill(),r.strokeStyle="#08526a",r.lineWidth=2,r.stroke();for(const F of o){const{y:W,n:V}=F,Q=fn(V),ie=d*2.9+F.x*.027,ge=F.x+(p||l?0:Math.sin(ie*.5)*3),Se=Math.sin(ie)*3,q=_n(F)>20,j=B?.target===F;if(q){const le=_n(F);for(let ve=1;ve<5;ve++)b(ge-ve*22*F.vx/le,W-ve*22*F.vy/le,Q*(1-ve*.1),.55-ve*.11)}else b(ge,W,Q+7+Se,.36);(j||p===F)&&b(ge,W,Q+10,.98,6),p&&p!==F&&n.matches(p,F)&&(r.beginPath(),r.arc(ge,W,Q+14+Se,0,Math.PI*2),r.strokeStyle="#fff582",r.lineWidth=6,r.stroke()),_(3,ge,W+7+Se*.6,Q*2.33,Math.sin(ie)*.14),_(F===p?1:q||j?2:0,ge,W-Q*.36+Se,Q*2.15,Math.sin(ie)*.04),M(V,ge,W+Q*.48+Se,43,"#fffada")}if(p&&B?.target){const F=B.target,W=F.n+p.n;M(`${p.n} + ${F.n} = ${W}`,F.x,F.y<200?F.y+97:F.y-97,30,n.matches(p,F)?"#fff696":"white")}for(const F of f){const W=F.age,V=F.a+F.b;if(!(W>1.5)){if(r.save(),r.globalAlpha=Math.min(1,(1.5-W)*2),V===10){for(let Q=0;Q<10;Q++){const ie=Q*Math.PI/5+Math.sin(W*7+Q)*.11,ge=42+W*(120+24*Math.sin(Q*4));_(5,F.x+ge*Math.cos(ie),F.y+ge*Math.sin(ie),34,ie+.85+Math.sin(W*19+Q)*.25)}W<.68&&_(7,F.x,F.y-25,190*Math.sin(Math.PI*W/.68))}W<.96&&M(V===10?"10!":F.a+" + "+F.b+" = "+V,F.x,F.y-58-52*W,V===10?46:32,"#fff588"),r.restore()}}const U=d*.87;_(6,607+244*Math.cos(U),656+26*Math.sin(U*2),66,1.3*Math.sin(U));const N=(innerHeight*.06-x)/w;if(M("Make 10!",600,N,39),h||(c>1&&!p?M(c+" splashes!",600,699,35,"#fff685"):l||M(p?"Aim for a glowing frog":!m&&nl[s]?nl[s]:"Make 10 to splash",600,699,29)),h&&d-h>.7){r.fillStyle="#123649dd",r.beginPath(),r.roundRect(383,272,434,204,52),r.fill(),M("Pond clear!",600,323,41,"#fff595"),r.fillStyle="#ffc540",r.beginPath(),r.roundRect(429,370,342,86,44),r.fill(),M(s===Ai.length-1?"Islands ★":"Next pond ›",600,412,35);const F=3;for(let W=0;W<F;W++)_(8,600+(W-(F-1)/2)*84,249,84,Math.sin(d*3+W)*.11)}}let L=performance.now(),z=0;return{frame(I){for(z+=Math.min(.1,(I-L)/1e3),L=I;z>=Sn;)E(),z-=Sn;R()},stop(){i.remove(),g.remove()}}}var il=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Ym(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Or={exports:{}};var qm=Or.exports,rl;function Km(){return rl||(rl=1,(function(s,e){(function(i,r){s.exports=r()})(qm,function(){return(function(t){var i={};function r(n){if(i[n])return i[n].exports;var o=i[n]={i:n,l:!1,exports:{}};return t[n].call(o.exports,o,o.exports,r),o.l=!0,o.exports}return r.m=t,r.c=i,r.d=function(n,o,a){r.o(n,o)||Object.defineProperty(n,o,{enumerable:!0,get:a})},r.r=function(n){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(n,"__esModule",{value:!0})},r.t=function(n,o){if(o&1&&(n=r(n)),o&8||o&4&&typeof n=="object"&&n&&n.__esModule)return n;var a=Object.create(null);if(r.r(a),Object.defineProperty(a,"default",{enumerable:!0,value:n}),o&2&&typeof n!="string")for(var f in n)r.d(a,f,(function(u){return n[u]}).bind(null,f));return a},r.n=function(n){var o=n&&n.__esModule?function(){return n.default}:function(){return n};return r.d(o,"a",o),o},r.o=function(n,o){return Object.prototype.hasOwnProperty.call(n,o)},r.p="",r(r.s=20)})([(function(t,i){var r={};t.exports=r,(function(){r._baseDelta=1e3/60,r._nextId=0,r._seed=0,r._nowStartTime=+new Date,r._warnedOnce={},r._decomp=null,r.extend=function(o,a){var f,u;typeof a=="boolean"?(f=2,u=a):(f=1,u=!0);for(var c=f;c<arguments.length;c++){var d=arguments[c];if(d)for(var h in d)u&&d[h]&&d[h].constructor===Object&&(!o[h]||o[h].constructor===Object)?(o[h]=o[h]||{},r.extend(o[h],u,d[h])):o[h]=d[h]}return o},r.clone=function(o,a){return r.extend({},a,o)},r.keys=function(o){if(Object.keys)return Object.keys(o);var a=[];for(var f in o)a.push(f);return a},r.values=function(o){var a=[];if(Object.keys){for(var f=Object.keys(o),u=0;u<f.length;u++)a.push(o[f[u]]);return a}for(var c in o)a.push(o[c]);return a},r.get=function(o,a,f,u){a=a.split(".").slice(f,u);for(var c=0;c<a.length;c+=1)o=o[a[c]];return o},r.set=function(o,a,f,u,c){var d=a.split(".").slice(u,c);return r.get(o,a,0,-1)[d[d.length-1]]=f,f},r.shuffle=function(o){for(var a=o.length-1;a>0;a--){var f=Math.floor(r.random()*(a+1)),u=o[a];o[a]=o[f],o[f]=u}return o},r.choose=function(o){return o[Math.floor(r.random()*o.length)]},r.isElement=function(o){return typeof HTMLElement<"u"?o instanceof HTMLElement:!!(o&&o.nodeType&&o.nodeName)},r.isArray=function(o){return Object.prototype.toString.call(o)==="[object Array]"},r.isFunction=function(o){return typeof o=="function"},r.isPlainObject=function(o){return typeof o=="object"&&o.constructor===Object},r.isString=function(o){return toString.call(o)==="[object String]"},r.clamp=function(o,a,f){return o<a?a:o>f?f:o},r.sign=function(o){return o<0?-1:1},r.now=function(){if(typeof window<"u"&&window.performance){if(window.performance.now)return window.performance.now();if(window.performance.webkitNow)return window.performance.webkitNow()}return Date.now?Date.now():new Date-r._nowStartTime},r.random=function(o,a){return o=typeof o<"u"?o:0,a=typeof a<"u"?a:1,o+n()*(a-o)};var n=function(){return r._seed=(r._seed*9301+49297)%233280,r._seed/233280};r.colorToNumber=function(o){return o=o.replace("#",""),o.length==3&&(o=o.charAt(0)+o.charAt(0)+o.charAt(1)+o.charAt(1)+o.charAt(2)+o.charAt(2)),parseInt(o,16)},r.logLevel=1,r.log=function(){console&&r.logLevel>0&&r.logLevel<=3&&console.log.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},r.info=function(){console&&r.logLevel>0&&r.logLevel<=2&&console.info.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},r.warn=function(){console&&r.logLevel>0&&r.logLevel<=3&&console.warn.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},r.warnOnce=function(){var o=Array.prototype.slice.call(arguments).join(" ");r._warnedOnce[o]||(r.warn(o),r._warnedOnce[o]=!0)},r.deprecated=function(o,a,f){o[a]=r.chain(function(){r.warnOnce("🔅 deprecated 🔅",f)},o[a])},r.nextId=function(){return r._nextId++},r.indexOf=function(o,a){if(o.indexOf)return o.indexOf(a);for(var f=0;f<o.length;f++)if(o[f]===a)return f;return-1},r.map=function(o,a){if(o.map)return o.map(a);for(var f=[],u=0;u<o.length;u+=1)f.push(a(o[u]));return f},r.topologicalSort=function(o){var a=[],f=[],u=[];for(var c in o)!f[c]&&!u[c]&&r._topologicalSort(c,f,u,o,a);return a},r._topologicalSort=function(o,a,f,u,c){var d=u[o]||[];f[o]=!0;for(var h=0;h<d.length;h+=1){var l=d[h];f[l]||a[l]||r._topologicalSort(l,a,f,u,c)}f[o]=!1,a[o]=!0,c.push(o)},r.chain=function(){for(var o=[],a=0;a<arguments.length;a+=1){var f=arguments[a];f._chained?o.push.apply(o,f._chained):o.push(f)}var u=function(){for(var c,d=new Array(arguments.length),h=0,l=arguments.length;h<l;h++)d[h]=arguments[h];for(h=0;h<o.length;h+=1){var m=o[h].apply(c,d);typeof m<"u"&&(c=m)}return c};return u._chained=o,u},r.chainPathBefore=function(o,a,f){return r.set(o,a,r.chain(f,r.get(o,a)))},r.chainPathAfter=function(o,a,f){return r.set(o,a,r.chain(r.get(o,a),f))},r.setDecomp=function(o){r._decomp=o},r.getDecomp=function(){var o=r._decomp;try{!o&&typeof window<"u"&&(o=window.decomp),!o&&typeof il<"u"&&(o=il.decomp)}catch{o=null}return o}})()}),(function(t,i){var r={};t.exports=r,(function(){r.create=function(n){var o={min:{x:0,y:0},max:{x:0,y:0}};return n&&r.update(o,n),o},r.update=function(n,o,a){n.min.x=1/0,n.max.x=-1/0,n.min.y=1/0,n.max.y=-1/0;for(var f=0;f<o.length;f++){var u=o[f];u.x>n.max.x&&(n.max.x=u.x),u.x<n.min.x&&(n.min.x=u.x),u.y>n.max.y&&(n.max.y=u.y),u.y<n.min.y&&(n.min.y=u.y)}a&&(a.x>0?n.max.x+=a.x:n.min.x+=a.x,a.y>0?n.max.y+=a.y:n.min.y+=a.y)},r.contains=function(n,o){return o.x>=n.min.x&&o.x<=n.max.x&&o.y>=n.min.y&&o.y<=n.max.y},r.overlaps=function(n,o){return n.min.x<=o.max.x&&n.max.x>=o.min.x&&n.max.y>=o.min.y&&n.min.y<=o.max.y},r.translate=function(n,o){n.min.x+=o.x,n.max.x+=o.x,n.min.y+=o.y,n.max.y+=o.y},r.shift=function(n,o){var a=n.max.x-n.min.x,f=n.max.y-n.min.y;n.min.x=o.x,n.max.x=o.x+a,n.min.y=o.y,n.max.y=o.y+f}})()}),(function(t,i){var r={};t.exports=r,(function(){r.create=function(n,o){return{x:n||0,y:o||0}},r.clone=function(n){return{x:n.x,y:n.y}},r.magnitude=function(n){return Math.sqrt(n.x*n.x+n.y*n.y)},r.magnitudeSquared=function(n){return n.x*n.x+n.y*n.y},r.rotate=function(n,o,a){var f=Math.cos(o),u=Math.sin(o);a||(a={});var c=n.x*f-n.y*u;return a.y=n.x*u+n.y*f,a.x=c,a},r.rotateAbout=function(n,o,a,f){var u=Math.cos(o),c=Math.sin(o);f||(f={});var d=a.x+((n.x-a.x)*u-(n.y-a.y)*c);return f.y=a.y+((n.x-a.x)*c+(n.y-a.y)*u),f.x=d,f},r.normalise=function(n){var o=r.magnitude(n);return o===0?{x:0,y:0}:{x:n.x/o,y:n.y/o}},r.dot=function(n,o){return n.x*o.x+n.y*o.y},r.cross=function(n,o){return n.x*o.y-n.y*o.x},r.cross3=function(n,o,a){return(o.x-n.x)*(a.y-n.y)-(o.y-n.y)*(a.x-n.x)},r.add=function(n,o,a){return a||(a={}),a.x=n.x+o.x,a.y=n.y+o.y,a},r.sub=function(n,o,a){return a||(a={}),a.x=n.x-o.x,a.y=n.y-o.y,a},r.mult=function(n,o){return{x:n.x*o,y:n.y*o}},r.div=function(n,o){return{x:n.x/o,y:n.y/o}},r.perp=function(n,o){return o=o===!0?-1:1,{x:o*-n.y,y:o*n.x}},r.neg=function(n){return{x:-n.x,y:-n.y}},r.angle=function(n,o){return Math.atan2(o.y-n.y,o.x-n.x)},r._temp=[r.create(),r.create(),r.create(),r.create(),r.create(),r.create()]})()}),(function(t,i,r){var n={};t.exports=n;var o=r(2),a=r(0);(function(){n.create=function(f,u){for(var c=[],d=0;d<f.length;d++){var h=f[d],l={x:h.x,y:h.y,index:d,body:u,isInternal:!1};c.push(l)}return c},n.fromPath=function(f,u){var c=/L?\s*([-\d.e]+)[\s,]*([-\d.e]+)*/ig,d=[];return f.replace(c,function(h,l,m){d.push({x:parseFloat(l),y:parseFloat(m)})}),n.create(d,u)},n.centre=function(f){for(var u=n.area(f,!0),c={x:0,y:0},d,h,l,m=0;m<f.length;m++)l=(m+1)%f.length,d=o.cross(f[m],f[l]),h=o.mult(o.add(f[m],f[l]),d),c=o.add(c,h);return o.div(c,6*u)},n.mean=function(f){for(var u={x:0,y:0},c=0;c<f.length;c++)u.x+=f[c].x,u.y+=f[c].y;return o.div(u,f.length)},n.area=function(f,u){for(var c=0,d=f.length-1,h=0;h<f.length;h++)c+=(f[d].x-f[h].x)*(f[d].y+f[h].y),d=h;return u?c/2:Math.abs(c)/2},n.inertia=function(f,u){for(var c=0,d=0,h=f,l,m,g=0;g<h.length;g++)m=(g+1)%h.length,l=Math.abs(o.cross(h[m],h[g])),c+=l*(o.dot(h[m],h[m])+o.dot(h[m],h[g])+o.dot(h[g],h[g])),d+=l;return u/6*(c/d)},n.translate=function(f,u,c){c=typeof c<"u"?c:1;var d=f.length,h=u.x*c,l=u.y*c,m;for(m=0;m<d;m++)f[m].x+=h,f[m].y+=l;return f},n.rotate=function(f,u,c){if(u!==0){var d=Math.cos(u),h=Math.sin(u),l=c.x,m=c.y,g=f.length,p,v,T,w;for(w=0;w<g;w++)p=f[w],v=p.x-l,T=p.y-m,p.x=l+(v*d-T*h),p.y=m+(v*h+T*d);return f}},n.contains=function(f,u){for(var c=u.x,d=u.y,h=f.length,l=f[h-1],m,g=0;g<h;g++){if(m=f[g],(c-l.x)*(m.y-l.y)+(d-l.y)*(l.x-m.x)>0)return!1;l=m}return!0},n.scale=function(f,u,c,d){if(u===1&&c===1)return f;d=d||n.centre(f);for(var h,l,m=0;m<f.length;m++)h=f[m],l=o.sub(h,d),f[m].x=d.x+l.x*u,f[m].y=d.y+l.y*c;return f},n.chamfer=function(f,u,c,d,h){typeof u=="number"?u=[u]:u=u||[8],c=typeof c<"u"?c:-1,d=d||2,h=h||14;for(var l=[],m=0;m<f.length;m++){var g=f[m-1>=0?m-1:f.length-1],p=f[m],v=f[(m+1)%f.length],T=u[m<u.length?m:u.length-1];if(T===0){l.push(p);continue}var w=o.normalise({x:p.y-g.y,y:g.x-p.x}),A=o.normalise({x:v.y-p.y,y:p.x-v.x}),x=Math.sqrt(2*Math.pow(T,2)),y=o.mult(a.clone(w),T),S=o.normalise(o.mult(o.add(w,A),.5)),E=o.sub(p,o.mult(S,x)),_=c;c===-1&&(_=Math.pow(T,.32)*1.75),_=a.clamp(_,d,h),_%2===1&&(_+=1);for(var M=Math.acos(o.dot(w,A)),b=M/_,R=0;R<_;R++)l.push(o.add(o.rotate(y,b*R),E))}return l},n.clockwiseSort=function(f){var u=n.mean(f);return f.sort(function(c,d){return o.angle(u,c)-o.angle(u,d)}),f},n.isConvex=function(f){var u=0,c=f.length,d,h,l,m;if(c<3)return null;for(d=0;d<c;d++)if(h=(d+1)%c,l=(d+2)%c,m=(f[h].x-f[d].x)*(f[l].y-f[h].y),m-=(f[h].y-f[d].y)*(f[l].x-f[h].x),m<0?u|=1:m>0&&(u|=2),u===3)return!1;return u!==0?!0:null},n.hull=function(f){var u=[],c=[],d,h;for(f=f.slice(0),f.sort(function(l,m){var g=l.x-m.x;return g!==0?g:l.y-m.y}),h=0;h<f.length;h+=1){for(d=f[h];c.length>=2&&o.cross3(c[c.length-2],c[c.length-1],d)<=0;)c.pop();c.push(d)}for(h=f.length-1;h>=0;h-=1){for(d=f[h];u.length>=2&&o.cross3(u[u.length-2],u[u.length-1],d)<=0;)u.pop();u.push(d)}return u.pop(),c.pop(),u.concat(c)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(3),a=r(2),f=r(7),u=r(0),c=r(1),d=r(11);(function(){n._timeCorrection=!0,n._inertiaScale=4,n._nextCollidingGroupId=1,n._nextNonCollidingGroupId=-1,n._nextCategory=1,n._baseDelta=1e3/60,n.create=function(l){var m={id:u.nextId(),type:"body",label:"Body",parts:[],plugin:{},angle:0,vertices:o.fromPath("L 0 0 L 40 0 L 40 40 L 0 40"),position:{x:0,y:0},force:{x:0,y:0},torque:0,positionImpulse:{x:0,y:0},constraintImpulse:{x:0,y:0,angle:0},totalContacts:0,speed:0,angularSpeed:0,velocity:{x:0,y:0},angularVelocity:0,isSensor:!1,isStatic:!1,isSleeping:!1,motion:0,sleepThreshold:60,density:.001,restitution:0,friction:.1,frictionStatic:.5,frictionAir:.01,collisionFilter:{category:1,mask:4294967295,group:0},slop:.05,timeScale:1,render:{visible:!0,opacity:1,strokeStyle:null,fillStyle:null,lineWidth:null,sprite:{xScale:1,yScale:1,xOffset:0,yOffset:0}},events:null,bounds:null,chamfer:null,circleRadius:0,positionPrev:null,anglePrev:0,parent:null,axes:null,area:0,mass:0,inertia:0,deltaTime:16.666666666666668,_original:null},g=u.extend(m,l);return h(g,l),g},n.nextGroup=function(l){return l?n._nextNonCollidingGroupId--:n._nextCollidingGroupId++},n.nextCategory=function(){return n._nextCategory=n._nextCategory<<1,n._nextCategory};var h=function(l,m){m=m||{},n.set(l,{bounds:l.bounds||c.create(l.vertices),positionPrev:l.positionPrev||a.clone(l.position),anglePrev:l.anglePrev||l.angle,vertices:l.vertices,parts:l.parts||[l],isStatic:l.isStatic,isSleeping:l.isSleeping,parent:l.parent||l}),o.rotate(l.vertices,l.angle,l.position),d.rotate(l.axes,l.angle),c.update(l.bounds,l.vertices,l.velocity),n.set(l,{axes:m.axes||l.axes,area:m.area||l.area,mass:m.mass||l.mass,inertia:m.inertia||l.inertia});var g=l.isStatic?"#14151f":u.choose(["#f19648","#f5d259","#f55a3c","#063e7b","#ececd1"]),p=l.isStatic?"#555":"#ccc",v=l.isStatic&&l.render.fillStyle===null?1:0;l.render.fillStyle=l.render.fillStyle||g,l.render.strokeStyle=l.render.strokeStyle||p,l.render.lineWidth=l.render.lineWidth||v,l.render.sprite.xOffset+=-(l.bounds.min.x-l.position.x)/(l.bounds.max.x-l.bounds.min.x),l.render.sprite.yOffset+=-(l.bounds.min.y-l.position.y)/(l.bounds.max.y-l.bounds.min.y)};n.set=function(l,m,g){var p;typeof m=="string"&&(p=m,m={},m[p]=g);for(p in m)if(Object.prototype.hasOwnProperty.call(m,p))switch(g=m[p],p){case"isStatic":n.setStatic(l,g);break;case"isSleeping":f.set(l,g);break;case"mass":n.setMass(l,g);break;case"density":n.setDensity(l,g);break;case"inertia":n.setInertia(l,g);break;case"vertices":n.setVertices(l,g);break;case"position":n.setPosition(l,g);break;case"angle":n.setAngle(l,g);break;case"velocity":n.setVelocity(l,g);break;case"angularVelocity":n.setAngularVelocity(l,g);break;case"speed":n.setSpeed(l,g);break;case"angularSpeed":n.setAngularSpeed(l,g);break;case"parts":n.setParts(l,g);break;case"centre":n.setCentre(l,g);break;default:l[p]=g}},n.setStatic=function(l,m){for(var g=0;g<l.parts.length;g++){var p=l.parts[g];m?(p.isStatic||(p._original={restitution:p.restitution,friction:p.friction,mass:p.mass,inertia:p.inertia,density:p.density,inverseMass:p.inverseMass,inverseInertia:p.inverseInertia}),p.restitution=0,p.friction=1,p.mass=p.inertia=p.density=1/0,p.inverseMass=p.inverseInertia=0,p.positionPrev.x=p.position.x,p.positionPrev.y=p.position.y,p.anglePrev=p.angle,p.angularVelocity=0,p.speed=0,p.angularSpeed=0,p.motion=0):p._original&&(p.restitution=p._original.restitution,p.friction=p._original.friction,p.mass=p._original.mass,p.inertia=p._original.inertia,p.density=p._original.density,p.inverseMass=p._original.inverseMass,p.inverseInertia=p._original.inverseInertia,p._original=null),p.isStatic=m}},n.setMass=function(l,m){var g=l.inertia/(l.mass/6);l.inertia=g*(m/6),l.inverseInertia=1/l.inertia,l.mass=m,l.inverseMass=1/l.mass,l.density=l.mass/l.area},n.setDensity=function(l,m){n.setMass(l,m*l.area),l.density=m},n.setInertia=function(l,m){l.inertia=m,l.inverseInertia=1/l.inertia},n.setVertices=function(l,m){m[0].body===l?l.vertices=m:l.vertices=o.create(m,l),l.axes=d.fromVertices(l.vertices),l.area=o.area(l.vertices),n.setMass(l,l.density*l.area);var g=o.centre(l.vertices);o.translate(l.vertices,g,-1),n.setInertia(l,n._inertiaScale*o.inertia(l.vertices,l.mass)),o.translate(l.vertices,l.position),c.update(l.bounds,l.vertices,l.velocity)},n.setParts=function(l,m,g){var p;for(m=m.slice(0),l.parts.length=0,l.parts.push(l),l.parent=l,p=0;p<m.length;p++){var v=m[p];v!==l&&(v.parent=l,l.parts.push(v))}if(l.parts.length!==1){if(g=typeof g<"u"?g:!0,g){var T=[];for(p=0;p<m.length;p++)T=T.concat(m[p].vertices);o.clockwiseSort(T);var w=o.hull(T),A=o.centre(w);n.setVertices(l,w),o.translate(l.vertices,A)}var x=n._totalProperties(l);l.area=x.area,l.parent=l,l.position.x=x.centre.x,l.position.y=x.centre.y,l.positionPrev.x=x.centre.x,l.positionPrev.y=x.centre.y,n.setMass(l,x.mass),n.setInertia(l,x.inertia),n.setPosition(l,x.centre)}},n.setCentre=function(l,m,g){g?(l.positionPrev.x+=m.x,l.positionPrev.y+=m.y,l.position.x+=m.x,l.position.y+=m.y):(l.positionPrev.x=m.x-(l.position.x-l.positionPrev.x),l.positionPrev.y=m.y-(l.position.y-l.positionPrev.y),l.position.x=m.x,l.position.y=m.y)},n.setPosition=function(l,m,g){var p=a.sub(m,l.position);g?(l.positionPrev.x=l.position.x,l.positionPrev.y=l.position.y,l.velocity.x=p.x,l.velocity.y=p.y,l.speed=a.magnitude(p)):(l.positionPrev.x+=p.x,l.positionPrev.y+=p.y);for(var v=0;v<l.parts.length;v++){var T=l.parts[v];T.position.x+=p.x,T.position.y+=p.y,o.translate(T.vertices,p),c.update(T.bounds,T.vertices,l.velocity)}},n.setAngle=function(l,m,g){var p=m-l.angle;g?(l.anglePrev=l.angle,l.angularVelocity=p,l.angularSpeed=Math.abs(p)):l.anglePrev+=p;for(var v=0;v<l.parts.length;v++){var T=l.parts[v];T.angle+=p,o.rotate(T.vertices,p,l.position),d.rotate(T.axes,p),c.update(T.bounds,T.vertices,l.velocity),v>0&&a.rotateAbout(T.position,p,l.position,T.position)}},n.setVelocity=function(l,m){var g=l.deltaTime/n._baseDelta;l.positionPrev.x=l.position.x-m.x*g,l.positionPrev.y=l.position.y-m.y*g,l.velocity.x=(l.position.x-l.positionPrev.x)/g,l.velocity.y=(l.position.y-l.positionPrev.y)/g,l.speed=a.magnitude(l.velocity)},n.getVelocity=function(l){var m=n._baseDelta/l.deltaTime;return{x:(l.position.x-l.positionPrev.x)*m,y:(l.position.y-l.positionPrev.y)*m}},n.getSpeed=function(l){return a.magnitude(n.getVelocity(l))},n.setSpeed=function(l,m){n.setVelocity(l,a.mult(a.normalise(n.getVelocity(l)),m))},n.setAngularVelocity=function(l,m){var g=l.deltaTime/n._baseDelta;l.anglePrev=l.angle-m*g,l.angularVelocity=(l.angle-l.anglePrev)/g,l.angularSpeed=Math.abs(l.angularVelocity)},n.getAngularVelocity=function(l){return(l.angle-l.anglePrev)*n._baseDelta/l.deltaTime},n.getAngularSpeed=function(l){return Math.abs(n.getAngularVelocity(l))},n.setAngularSpeed=function(l,m){n.setAngularVelocity(l,u.sign(n.getAngularVelocity(l))*m)},n.translate=function(l,m,g){n.setPosition(l,a.add(l.position,m),g)},n.rotate=function(l,m,g,p){if(!g)n.setAngle(l,l.angle+m,p);else{var v=Math.cos(m),T=Math.sin(m),w=l.position.x-g.x,A=l.position.y-g.y;n.setPosition(l,{x:g.x+(w*v-A*T),y:g.y+(w*T+A*v)},p),n.setAngle(l,l.angle+m,p)}},n.scale=function(l,m,g,p){var v=0,T=0;p=p||l.position;for(var w=0;w<l.parts.length;w++){var A=l.parts[w];o.scale(A.vertices,m,g,p),A.axes=d.fromVertices(A.vertices),A.area=o.area(A.vertices),n.setMass(A,l.density*A.area),o.translate(A.vertices,{x:-A.position.x,y:-A.position.y}),n.setInertia(A,n._inertiaScale*o.inertia(A.vertices,A.mass)),o.translate(A.vertices,{x:A.position.x,y:A.position.y}),w>0&&(v+=A.area,T+=A.inertia),A.position.x=p.x+(A.position.x-p.x)*m,A.position.y=p.y+(A.position.y-p.y)*g,c.update(A.bounds,A.vertices,l.velocity)}l.parts.length>1&&(l.area=v,l.isStatic||(n.setMass(l,l.density*v),n.setInertia(l,T))),l.circleRadius&&(m===g?l.circleRadius*=m:l.circleRadius=null)},n.update=function(l,m){m=(typeof m<"u"?m:1e3/60)*l.timeScale;var g=m*m,p=n._timeCorrection?m/(l.deltaTime||m):1,v=1-l.frictionAir*(m/u._baseDelta),T=(l.position.x-l.positionPrev.x)*p,w=(l.position.y-l.positionPrev.y)*p;l.velocity.x=T*v+l.force.x/l.mass*g,l.velocity.y=w*v+l.force.y/l.mass*g,l.positionPrev.x=l.position.x,l.positionPrev.y=l.position.y,l.position.x+=l.velocity.x,l.position.y+=l.velocity.y,l.deltaTime=m,l.angularVelocity=(l.angle-l.anglePrev)*v*p+l.torque/l.inertia*g,l.anglePrev=l.angle,l.angle+=l.angularVelocity;for(var A=0;A<l.parts.length;A++){var x=l.parts[A];o.translate(x.vertices,l.velocity),A>0&&(x.position.x+=l.velocity.x,x.position.y+=l.velocity.y),l.angularVelocity!==0&&(o.rotate(x.vertices,l.angularVelocity,l.position),d.rotate(x.axes,l.angularVelocity),A>0&&a.rotateAbout(x.position,l.angularVelocity,l.position,x.position)),c.update(x.bounds,x.vertices,l.velocity)}},n.updateVelocities=function(l){var m=n._baseDelta/l.deltaTime,g=l.velocity;g.x=(l.position.x-l.positionPrev.x)*m,g.y=(l.position.y-l.positionPrev.y)*m,l.speed=Math.sqrt(g.x*g.x+g.y*g.y),l.angularVelocity=(l.angle-l.anglePrev)*m,l.angularSpeed=Math.abs(l.angularVelocity)},n.applyForce=function(l,m,g){var p={x:m.x-l.position.x,y:m.y-l.position.y};l.force.x+=g.x,l.force.y+=g.y,l.torque+=p.x*g.y-p.y*g.x},n._totalProperties=function(l){for(var m={mass:0,area:0,inertia:0,centre:{x:0,y:0}},g=l.parts.length===1?0:1;g<l.parts.length;g++){var p=l.parts[g],v=p.mass!==1/0?p.mass:1;m.mass+=v,m.area+=p.area,m.inertia+=p.inertia,m.centre=a.add(m.centre,a.mult(p.position,v))}return m.centre=a.div(m.centre,m.mass),m}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(0);(function(){n.on=function(a,f,u){for(var c=f.split(" "),d,h=0;h<c.length;h++)d=c[h],a.events=a.events||{},a.events[d]=a.events[d]||[],a.events[d].push(u);return u},n.off=function(a,f,u){if(!f){a.events={};return}typeof f=="function"&&(u=f,f=o.keys(a.events).join(" "));for(var c=f.split(" "),d=0;d<c.length;d++){var h=a.events[c[d]],l=[];if(u&&h)for(var m=0;m<h.length;m++)h[m]!==u&&l.push(h[m]);a.events[c[d]]=l}},n.trigger=function(a,f,u){var c,d,h,l,m=a.events;if(m&&o.keys(m).length>0){u||(u={}),c=f.split(" ");for(var g=0;g<c.length;g++)if(d=c[g],h=m[d],h){l=o.clone(u,!1),l.name=d,l.source=a;for(var p=0;p<h.length;p++)h[p].apply(a,[l])}}}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(5),a=r(0),f=r(1),u=r(4);(function(){n.create=function(c){return a.extend({id:a.nextId(),type:"composite",parent:null,isModified:!1,bodies:[],constraints:[],composites:[],label:"Composite",plugin:{},cache:{allBodies:null,allConstraints:null,allComposites:null}},c)},n.setModified=function(c,d,h,l){if(c.isModified=d,d&&c.cache&&(c.cache.allBodies=null,c.cache.allConstraints=null,c.cache.allComposites=null),h&&c.parent&&n.setModified(c.parent,d,h,l),l)for(var m=0;m<c.composites.length;m++){var g=c.composites[m];n.setModified(g,d,h,l)}},n.add=function(c,d){var h=[].concat(d);o.trigger(c,"beforeAdd",{object:d});for(var l=0;l<h.length;l++){var m=h[l];switch(m.type){case"body":if(m.parent!==m){a.warn("Composite.add: skipped adding a compound body part (you must add its parent instead)");break}n.addBody(c,m);break;case"constraint":n.addConstraint(c,m);break;case"composite":n.addComposite(c,m);break;case"mouseConstraint":n.addConstraint(c,m.constraint);break}}return o.trigger(c,"afterAdd",{object:d}),c},n.remove=function(c,d,h){var l=[].concat(d);o.trigger(c,"beforeRemove",{object:d});for(var m=0;m<l.length;m++){var g=l[m];switch(g.type){case"body":n.removeBody(c,g,h);break;case"constraint":n.removeConstraint(c,g,h);break;case"composite":n.removeComposite(c,g,h);break;case"mouseConstraint":n.removeConstraint(c,g.constraint);break}}return o.trigger(c,"afterRemove",{object:d}),c},n.addComposite=function(c,d){return c.composites.push(d),d.parent=c,n.setModified(c,!0,!0,!1),c},n.removeComposite=function(c,d,h){var l=a.indexOf(c.composites,d);if(l!==-1){var m=n.allBodies(d);n.removeCompositeAt(c,l);for(var g=0;g<m.length;g++)m[g].sleepCounter=0}if(h)for(var g=0;g<c.composites.length;g++)n.removeComposite(c.composites[g],d,!0);return c},n.removeCompositeAt=function(c,d){return c.composites.splice(d,1),n.setModified(c,!0,!0,!1),c},n.addBody=function(c,d){return c.bodies.push(d),n.setModified(c,!0,!0,!1),c},n.removeBody=function(c,d,h){var l=a.indexOf(c.bodies,d);if(l!==-1&&(n.removeBodyAt(c,l),d.sleepCounter=0),h)for(var m=0;m<c.composites.length;m++)n.removeBody(c.composites[m],d,!0);return c},n.removeBodyAt=function(c,d){return c.bodies.splice(d,1),n.setModified(c,!0,!0,!1),c},n.addConstraint=function(c,d){return c.constraints.push(d),n.setModified(c,!0,!0,!1),c},n.removeConstraint=function(c,d,h){var l=a.indexOf(c.constraints,d);if(l!==-1&&n.removeConstraintAt(c,l),h)for(var m=0;m<c.composites.length;m++)n.removeConstraint(c.composites[m],d,!0);return c},n.removeConstraintAt=function(c,d){return c.constraints.splice(d,1),n.setModified(c,!0,!0,!1),c},n.clear=function(c,d,h){if(h)for(var l=0;l<c.composites.length;l++)n.clear(c.composites[l],d,!0);return d?c.bodies=c.bodies.filter(function(m){return m.isStatic}):c.bodies.length=0,c.constraints.length=0,c.composites.length=0,n.setModified(c,!0,!0,!1),c},n.allBodies=function(c){if(c.cache&&c.cache.allBodies)return c.cache.allBodies;for(var d=[].concat(c.bodies),h=0;h<c.composites.length;h++)d=d.concat(n.allBodies(c.composites[h]));return c.cache&&(c.cache.allBodies=d),d},n.allConstraints=function(c){if(c.cache&&c.cache.allConstraints)return c.cache.allConstraints;for(var d=[].concat(c.constraints),h=0;h<c.composites.length;h++)d=d.concat(n.allConstraints(c.composites[h]));return c.cache&&(c.cache.allConstraints=d),d},n.allComposites=function(c){if(c.cache&&c.cache.allComposites)return c.cache.allComposites;for(var d=[].concat(c.composites),h=0;h<c.composites.length;h++)d=d.concat(n.allComposites(c.composites[h]));return c.cache&&(c.cache.allComposites=d),d},n.get=function(c,d,h){var l,m;switch(h){case"body":l=n.allBodies(c);break;case"constraint":l=n.allConstraints(c);break;case"composite":l=n.allComposites(c).concat(c);break}return l?(m=l.filter(function(g){return g.id.toString()===d.toString()}),m.length===0?null:m[0]):null},n.move=function(c,d,h){return n.remove(c,d),n.add(h,d),c},n.rebase=function(c){for(var d=n.allBodies(c).concat(n.allConstraints(c)).concat(n.allComposites(c)),h=0;h<d.length;h++)d[h].id=a.nextId();return c},n.translate=function(c,d,h){for(var l=h?n.allBodies(c):c.bodies,m=0;m<l.length;m++)u.translate(l[m],d);return c},n.rotate=function(c,d,h,l){for(var m=Math.cos(d),g=Math.sin(d),p=l?n.allBodies(c):c.bodies,v=0;v<p.length;v++){var T=p[v],w=T.position.x-h.x,A=T.position.y-h.y;u.setPosition(T,{x:h.x+(w*m-A*g),y:h.y+(w*g+A*m)}),u.rotate(T,d)}return c},n.scale=function(c,d,h,l,m){for(var g=m?n.allBodies(c):c.bodies,p=0;p<g.length;p++){var v=g[p],T=v.position.x-l.x,w=v.position.y-l.y;u.setPosition(v,{x:l.x+T*d,y:l.y+w*h}),u.scale(v,d,h)}return c},n.bounds=function(c){for(var d=n.allBodies(c),h=[],l=0;l<d.length;l+=1){var m=d[l];h.push(m.bounds.min,m.bounds.max)}return f.create(h)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(4),a=r(5),f=r(0);(function(){n._motionWakeThreshold=.18,n._motionSleepThreshold=.08,n._minBias=.9,n.update=function(u,c){for(var d=c/f._baseDelta,h=n._motionSleepThreshold,l=0;l<u.length;l++){var m=u[l],g=o.getSpeed(m),p=o.getAngularSpeed(m),v=g*g+p*p;if(m.force.x!==0||m.force.y!==0){n.set(m,!1);continue}var T=Math.min(m.motion,v),w=Math.max(m.motion,v);m.motion=n._minBias*T+(1-n._minBias)*w,m.sleepThreshold>0&&m.motion<h?(m.sleepCounter+=1,m.sleepCounter>=m.sleepThreshold/d&&n.set(m,!0)):m.sleepCounter>0&&(m.sleepCounter-=1)}},n.afterCollisions=function(u){for(var c=n._motionSleepThreshold,d=0;d<u.length;d++){var h=u[d];if(h.isActive){var l=h.collision,m=l.bodyA.parent,g=l.bodyB.parent;if(!(m.isSleeping&&g.isSleeping||m.isStatic||g.isStatic)&&(m.isSleeping||g.isSleeping)){var p=m.isSleeping&&!m.isStatic?m:g,v=p===m?g:m;!p.isStatic&&v.motion>c&&n.set(p,!1)}}}},n.set=function(u,c){var d=u.isSleeping;c?(u.isSleeping=!0,u.sleepCounter=u.sleepThreshold,u.positionImpulse.x=0,u.positionImpulse.y=0,u.positionPrev.x=u.position.x,u.positionPrev.y=u.position.y,u.anglePrev=u.angle,u.speed=0,u.angularSpeed=0,u.motion=0,d||a.trigger(u,"sleepStart")):(u.isSleeping=!1,u.sleepCounter=0,d&&a.trigger(u,"sleepEnd"))}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(3),a=r(9);(function(){var f=[],u={overlap:0,axis:null},c={overlap:0,axis:null};n.create=function(d,h){return{pair:null,collided:!1,bodyA:d,bodyB:h,parentA:d.parent,parentB:h.parent,depth:0,normal:{x:0,y:0},tangent:{x:0,y:0},penetration:{x:0,y:0},supports:[null,null],supportCount:0}},n.collides=function(d,h,l){if(n._overlapAxes(u,d.vertices,h.vertices,d.axes),u.overlap<=0||(n._overlapAxes(c,h.vertices,d.vertices,h.axes),c.overlap<=0))return null;var m=l&&l.table[a.id(d,h)],g;m?g=m.collision:(g=n.create(d,h),g.collided=!0,g.bodyA=d.id<h.id?d:h,g.bodyB=d.id<h.id?h:d,g.parentA=g.bodyA.parent,g.parentB=g.bodyB.parent),d=g.bodyA,h=g.bodyB;var p;u.overlap<c.overlap?p=u:p=c;var v=g.normal,T=g.tangent,w=g.penetration,A=g.supports,x=p.overlap,y=p.axis,S=y.x,E=y.y,_=h.position.x-d.position.x,M=h.position.y-d.position.y;S*_+E*M>=0&&(S=-S,E=-E),v.x=S,v.y=E,T.x=-E,T.y=S,w.x=S*x,w.y=E*x,g.depth=x;var b=n._findSupports(d,h,v,1),R=0;if(o.contains(d.vertices,b[0])&&(A[R++]=b[0]),o.contains(d.vertices,b[1])&&(A[R++]=b[1]),R<2){var L=n._findSupports(h,d,v,-1);o.contains(h.vertices,L[0])&&(A[R++]=L[0]),R<2&&o.contains(h.vertices,L[1])&&(A[R++]=L[1])}return R===0&&(A[R++]=b[0]),g.supportCount=R,g},n._overlapAxes=function(d,h,l,m){var g=h.length,p=l.length,v=h[0].x,T=h[0].y,w=l[0].x,A=l[0].y,x=m.length,y=Number.MAX_VALUE,S=0,E,_,M,b,R,L;for(R=0;R<x;R++){var z=m[R],I=z.x,B=z.y,U=v*I+T*B,N=w*I+A*B,F=U,W=N;for(L=1;L<g;L+=1)b=h[L].x*I+h[L].y*B,b>F?F=b:b<U&&(U=b);for(L=1;L<p;L+=1)b=l[L].x*I+l[L].y*B,b>W?W=b:b<N&&(N=b);if(_=F-N,M=W-U,E=_<M?_:M,E<y&&(y=E,S=R,E<=0))break}d.axis=m[S],d.overlap=y},n._findSupports=function(d,h,l,m){var g=h.vertices,p=g.length,v=d.position.x,T=d.position.y,w=l.x*m,A=l.y*m,x=g[0],y=x,S=w*(v-y.x)+A*(T-y.y),E,_,M;for(M=1;M<p;M+=1)y=g[M],_=w*(v-y.x)+A*(T-y.y),_<S&&(S=_,x=y);return E=g[(p+x.index-1)%p],S=w*(v-E.x)+A*(T-E.y),y=g[(x.index+1)%p],w*(v-y.x)+A*(T-y.y)<S?(f[0]=x,f[1]=y,f):(f[0]=x,f[1]=E,f)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(16);(function(){n.create=function(a,f){var u=a.bodyA,c=a.bodyB,d={id:n.id(u,c),bodyA:u,bodyB:c,collision:a,contacts:[o.create(),o.create()],contactCount:0,separation:0,isActive:!0,isSensor:u.isSensor||c.isSensor,timeCreated:f,timeUpdated:f,inverseMass:0,friction:0,frictionStatic:0,restitution:0,slop:0};return n.update(d,a,f),d},n.update=function(a,f,u){var c=f.supports,d=f.supportCount,h=a.contacts,l=f.parentA,m=f.parentB;a.isActive=!0,a.timeUpdated=u,a.collision=f,a.separation=f.depth,a.inverseMass=l.inverseMass+m.inverseMass,a.friction=l.friction<m.friction?l.friction:m.friction,a.frictionStatic=l.frictionStatic>m.frictionStatic?l.frictionStatic:m.frictionStatic,a.restitution=l.restitution>m.restitution?l.restitution:m.restitution,a.slop=l.slop>m.slop?l.slop:m.slop,a.contactCount=d,f.pair=a;var g=c[0],p=h[0],v=c[1],T=h[1];(T.vertex===g||p.vertex===v)&&(h[1]=p,h[0]=p=T,T=h[1]),p.vertex=g,T.vertex=v},n.setActive=function(a,f,u){f?(a.isActive=!0,a.timeUpdated=u):(a.isActive=!1,a.contactCount=0)},n.id=function(a,f){return a.id<f.id?a.id.toString(36)+":"+f.id.toString(36):f.id.toString(36)+":"+a.id.toString(36)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(3),a=r(2),f=r(7),u=r(1),c=r(11),d=r(0);(function(){n._warming=.4,n._torqueDampen=1,n._minLength=1e-6,n.create=function(h){var l=h;l.bodyA&&!l.pointA&&(l.pointA={x:0,y:0}),l.bodyB&&!l.pointB&&(l.pointB={x:0,y:0});var m=l.bodyA?a.add(l.bodyA.position,l.pointA):l.pointA,g=l.bodyB?a.add(l.bodyB.position,l.pointB):l.pointB,p=a.magnitude(a.sub(m,g));l.length=typeof l.length<"u"?l.length:p,l.id=l.id||d.nextId(),l.label=l.label||"Constraint",l.type="constraint",l.stiffness=l.stiffness||(l.length>0?1:.7),l.damping=l.damping||0,l.angularStiffness=l.angularStiffness||0,l.angleA=l.bodyA?l.bodyA.angle:l.angleA,l.angleB=l.bodyB?l.bodyB.angle:l.angleB,l.plugin={};var v={visible:!0,lineWidth:2,strokeStyle:"#ffffff",type:"line",anchors:!0};return l.length===0&&l.stiffness>.1?(v.type="pin",v.anchors=!1):l.stiffness<.9&&(v.type="spring"),l.render=d.extend(v,l.render),l},n.preSolveAll=function(h){for(var l=0;l<h.length;l+=1){var m=h[l],g=m.constraintImpulse;m.isStatic||g.x===0&&g.y===0&&g.angle===0||(m.position.x+=g.x,m.position.y+=g.y,m.angle+=g.angle)}},n.solveAll=function(h,l){for(var m=d.clamp(l/d._baseDelta,0,1),g=0;g<h.length;g+=1){var p=h[g],v=!p.bodyA||p.bodyA&&p.bodyA.isStatic,T=!p.bodyB||p.bodyB&&p.bodyB.isStatic;(v||T)&&n.solve(h[g],m)}for(g=0;g<h.length;g+=1)p=h[g],v=!p.bodyA||p.bodyA&&p.bodyA.isStatic,T=!p.bodyB||p.bodyB&&p.bodyB.isStatic,!v&&!T&&n.solve(h[g],m)},n.solve=function(h,l){var m=h.bodyA,g=h.bodyB,p=h.pointA,v=h.pointB;if(!(!m&&!g)){m&&!m.isStatic&&(a.rotate(p,m.angle-h.angleA,p),h.angleA=m.angle),g&&!g.isStatic&&(a.rotate(v,g.angle-h.angleB,v),h.angleB=g.angle);var T=p,w=v;if(m&&(T=a.add(m.position,p)),g&&(w=a.add(g.position,v)),!(!T||!w)){var A=a.sub(T,w),x=a.magnitude(A);x<n._minLength&&(x=n._minLength);var y=(x-h.length)/x,S=h.stiffness>=1||h.length===0,E=S?h.stiffness*l:h.stiffness*l*l,_=h.damping*l,M=a.mult(A,y*E),b=(m?m.inverseMass:0)+(g?g.inverseMass:0),R=(m?m.inverseInertia:0)+(g?g.inverseInertia:0),L=b+R,z,I,B,U,N;if(_>0){var F=a.create();B=a.div(A,x),N=a.sub(g&&a.sub(g.position,g.positionPrev)||F,m&&a.sub(m.position,m.positionPrev)||F),U=a.dot(B,N)}m&&!m.isStatic&&(I=m.inverseMass/b,m.constraintImpulse.x-=M.x*I,m.constraintImpulse.y-=M.y*I,m.position.x-=M.x*I,m.position.y-=M.y*I,_>0&&(m.positionPrev.x-=_*B.x*U*I,m.positionPrev.y-=_*B.y*U*I),z=a.cross(p,M)/L*n._torqueDampen*m.inverseInertia*(1-h.angularStiffness),m.constraintImpulse.angle-=z,m.angle-=z),g&&!g.isStatic&&(I=g.inverseMass/b,g.constraintImpulse.x+=M.x*I,g.constraintImpulse.y+=M.y*I,g.position.x+=M.x*I,g.position.y+=M.y*I,_>0&&(g.positionPrev.x+=_*B.x*U*I,g.positionPrev.y+=_*B.y*U*I),z=a.cross(v,M)/L*n._torqueDampen*g.inverseInertia*(1-h.angularStiffness),g.constraintImpulse.angle+=z,g.angle+=z)}}},n.postSolveAll=function(h){for(var l=0;l<h.length;l++){var m=h[l],g=m.constraintImpulse;if(!(m.isStatic||g.x===0&&g.y===0&&g.angle===0)){f.set(m,!1);for(var p=0;p<m.parts.length;p++){var v=m.parts[p];o.translate(v.vertices,g),p>0&&(v.position.x+=g.x,v.position.y+=g.y),g.angle!==0&&(o.rotate(v.vertices,g.angle,m.position),c.rotate(v.axes,g.angle),p>0&&a.rotateAbout(v.position,g.angle,m.position,v.position)),u.update(v.bounds,v.vertices,m.velocity)}g.angle*=n._warming,g.x*=n._warming,g.y*=n._warming}}},n.pointAWorld=function(h){return{x:(h.bodyA?h.bodyA.position.x:0)+(h.pointA?h.pointA.x:0),y:(h.bodyA?h.bodyA.position.y:0)+(h.pointA?h.pointA.y:0)}},n.pointBWorld=function(h){return{x:(h.bodyB?h.bodyB.position.x:0)+(h.pointB?h.pointB.x:0),y:(h.bodyB?h.bodyB.position.y:0)+(h.pointB?h.pointB.y:0)}},n.currentLength=function(h){var l=(h.bodyA?h.bodyA.position.x:0)+(h.pointA?h.pointA.x:0),m=(h.bodyA?h.bodyA.position.y:0)+(h.pointA?h.pointA.y:0),g=(h.bodyB?h.bodyB.position.x:0)+(h.pointB?h.pointB.x:0),p=(h.bodyB?h.bodyB.position.y:0)+(h.pointB?h.pointB.y:0),v=l-g,T=m-p;return Math.sqrt(v*v+T*T)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(2),a=r(0);(function(){n.fromVertices=function(f){for(var u={},c=0;c<f.length;c++){var d=(c+1)%f.length,h=o.normalise({x:f[d].y-f[c].y,y:f[c].x-f[d].x}),l=h.y===0?1/0:h.x/h.y;l=l.toFixed(3).toString(),u[l]=h}return a.values(u)},n.rotate=function(f,u){if(u!==0)for(var c=Math.cos(u),d=Math.sin(u),h=0;h<f.length;h++){var l=f[h],m;m=l.x*c-l.y*d,l.y=l.x*d+l.y*c,l.x=m}}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(3),a=r(0),f=r(4),u=r(1),c=r(2);(function(){n.rectangle=function(d,h,l,m,g){g=g||{};var p={label:"Rectangle Body",position:{x:d,y:h},vertices:o.fromPath("L 0 0 L "+l+" 0 L "+l+" "+m+" L 0 "+m)};if(g.chamfer){var v=g.chamfer;p.vertices=o.chamfer(p.vertices,v.radius,v.quality,v.qualityMin,v.qualityMax),delete g.chamfer}return f.create(a.extend({},p,g))},n.trapezoid=function(d,h,l,m,g,p){p=p||{},g>=1&&a.warn("Bodies.trapezoid: slope parameter must be < 1."),g*=.5;var v=(1-g*2)*l,T=l*g,w=T+v,A=w+T,x;g<.5?x="L 0 0 L "+T+" "+-m+" L "+w+" "+-m+" L "+A+" 0":x="L 0 0 L "+w+" "+-m+" L "+A+" 0";var y={label:"Trapezoid Body",position:{x:d,y:h},vertices:o.fromPath(x)};if(p.chamfer){var S=p.chamfer;y.vertices=o.chamfer(y.vertices,S.radius,S.quality,S.qualityMin,S.qualityMax),delete p.chamfer}return f.create(a.extend({},y,p))},n.circle=function(d,h,l,m,g){m=m||{};var p={label:"Circle Body",circleRadius:l};g=g||25;var v=Math.ceil(Math.max(10,Math.min(g,l)));return v%2===1&&(v+=1),n.polygon(d,h,v,l,a.extend({},p,m))},n.polygon=function(d,h,l,m,g){if(g=g||{},l<3)return n.circle(d,h,m,g);for(var p=2*Math.PI/l,v="",T=p*.5,w=0;w<l;w+=1){var A=T+w*p,x=Math.cos(A)*m,y=Math.sin(A)*m;v+="L "+x.toFixed(3)+" "+y.toFixed(3)+" "}var S={label:"Polygon Body",position:{x:d,y:h},vertices:o.fromPath(v)};if(g.chamfer){var E=g.chamfer;S.vertices=o.chamfer(S.vertices,E.radius,E.quality,E.qualityMin,E.qualityMax),delete g.chamfer}return f.create(a.extend({},S,g))},n.fromVertices=function(d,h,l,m,g,p,v,T){var w=a.getDecomp(),A,x,y,S,E,_,M,b,R,L,z;for(A=!!(w&&w.quickDecomp),m=m||{},y=[],g=typeof g<"u"?g:!1,p=typeof p<"u"?p:.01,v=typeof v<"u"?v:10,T=typeof T<"u"?T:.01,a.isArray(l[0])||(l=[l]),L=0;L<l.length;L+=1)if(_=l[L],S=o.isConvex(_),E=!S,E&&!A&&a.warnOnce("Bodies.fromVertices: Install the 'poly-decomp' library and use Common.setDecomp or provide 'decomp' as a global to decompose concave vertices."),S||!A)S?_=o.clockwiseSort(_):_=o.hull(_),y.push({position:{x:d,y:h},vertices:_});else{var I=_.map(function(q){return[q.x,q.y]});w.makeCCW(I),p!==!1&&w.removeCollinearPoints(I,p),T!==!1&&w.removeDuplicatePoints&&w.removeDuplicatePoints(I,T);var B=w.quickDecomp(I);for(M=0;M<B.length;M++){var U=B[M],N=U.map(function(q){return{x:q[0],y:q[1]}});v>0&&o.area(N)<v||y.push({position:o.centre(N),vertices:N})}}for(M=0;M<y.length;M++)y[M]=f.create(a.extend(y[M],m));if(g){var F=5;for(M=0;M<y.length;M++){var W=y[M];for(b=M+1;b<y.length;b++){var V=y[b];if(u.overlaps(W.bounds,V.bounds)){var Q=W.vertices,ie=V.vertices;for(R=0;R<W.vertices.length;R++)for(z=0;z<V.vertices.length;z++){var ge=c.magnitudeSquared(c.sub(Q[(R+1)%Q.length],ie[z])),Se=c.magnitudeSquared(c.sub(Q[R],ie[(z+1)%ie.length]));ge<F&&Se<F&&(Q[R].isInternal=!0,ie[z].isInternal=!0)}}}}}return y.length>1?(x=f.create(a.extend({parts:y.slice(0)},m)),f.setPosition(x,{x:d,y:h}),x):y[0]}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(0),a=r(8);(function(){n.create=function(f){var u={bodies:[],collisions:[],pairs:null};return o.extend(u,f)},n.setBodies=function(f,u){f.bodies=u.slice(0)},n.clear=function(f){f.bodies=[],f.collisions=[]},n.collisions=function(f){var u=f.pairs,c=f.bodies,d=c.length,h=n.canCollide,l=a.collides,m=f.collisions,g=0,p,v;for(c.sort(n._compareBoundsX),p=0;p<d;p++){var T=c[p],w=T.bounds,A=T.bounds.max.x,x=T.bounds.max.y,y=T.bounds.min.y,S=T.isStatic||T.isSleeping,E=T.parts.length,_=E===1;for(v=p+1;v<d;v++){var M=c[v],b=M.bounds;if(b.min.x>A)break;if(!(x<b.min.y||y>b.max.y)&&!(S&&(M.isStatic||M.isSleeping))&&h(T.collisionFilter,M.collisionFilter)){var R=M.parts.length;if(_&&R===1){var L=l(T,M,u);L&&(m[g++]=L)}else for(var z=E>1?1:0,I=R>1?1:0,B=z;B<E;B++)for(var U=T.parts[B],w=U.bounds,N=I;N<R;N++){var F=M.parts[N],b=F.bounds;if(!(w.min.x>b.max.x||w.max.x<b.min.x||w.max.y<b.min.y||w.min.y>b.max.y)){var L=l(U,F,u);L&&(m[g++]=L)}}}}}return m.length!==g&&(m.length=g),m},n.canCollide=function(f,u){return f.group===u.group&&f.group!==0?f.group>0:(f.mask&u.category)!==0&&(u.mask&f.category)!==0},n._compareBoundsX=function(f,u){return f.bounds.min.x-u.bounds.min.x}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(0);(function(){n.create=function(a){var f={};return a||o.log("Mouse.create: element was undefined, defaulting to document.body","warn"),f.element=a||document.body,f.absolute={x:0,y:0},f.position={x:0,y:0},f.mousedownPosition={x:0,y:0},f.mouseupPosition={x:0,y:0},f.offset={x:0,y:0},f.scale={x:1,y:1},f.wheelDelta=0,f.button=-1,f.pixelRatio=parseInt(f.element.getAttribute("data-pixel-ratio"),10)||1,f.sourceEvents={mousemove:null,mousedown:null,mouseup:null,mousewheel:null},f.mousemove=function(u){var c=n._getRelativeMousePosition(u,f.element,f.pixelRatio),d=u.changedTouches;d&&(f.button=0,u.preventDefault()),f.absolute.x=c.x,f.absolute.y=c.y,f.position.x=f.absolute.x*f.scale.x+f.offset.x,f.position.y=f.absolute.y*f.scale.y+f.offset.y,f.sourceEvents.mousemove=u},f.mousedown=function(u){var c=n._getRelativeMousePosition(u,f.element,f.pixelRatio),d=u.changedTouches;d?(f.button=0,u.preventDefault()):f.button=u.button,f.absolute.x=c.x,f.absolute.y=c.y,f.position.x=f.absolute.x*f.scale.x+f.offset.x,f.position.y=f.absolute.y*f.scale.y+f.offset.y,f.mousedownPosition.x=f.position.x,f.mousedownPosition.y=f.position.y,f.sourceEvents.mousedown=u},f.mouseup=function(u){var c=n._getRelativeMousePosition(u,f.element,f.pixelRatio),d=u.changedTouches;d&&u.preventDefault(),f.button=-1,f.absolute.x=c.x,f.absolute.y=c.y,f.position.x=f.absolute.x*f.scale.x+f.offset.x,f.position.y=f.absolute.y*f.scale.y+f.offset.y,f.mouseupPosition.x=f.position.x,f.mouseupPosition.y=f.position.y,f.sourceEvents.mouseup=u},f.mousewheel=function(u){f.wheelDelta=Math.max(-1,Math.min(1,u.wheelDelta||-u.detail)),u.preventDefault(),f.sourceEvents.mousewheel=u},n.setElement(f,f.element),f},n.setElement=function(a,f){a.element=f,f.addEventListener("mousemove",a.mousemove,{passive:!0}),f.addEventListener("mousedown",a.mousedown,{passive:!0}),f.addEventListener("mouseup",a.mouseup,{passive:!0}),f.addEventListener("wheel",a.mousewheel,{passive:!1}),f.addEventListener("touchmove",a.mousemove,{passive:!1}),f.addEventListener("touchstart",a.mousedown,{passive:!1}),f.addEventListener("touchend",a.mouseup,{passive:!1})},n.clearSourceEvents=function(a){a.sourceEvents.mousemove=null,a.sourceEvents.mousedown=null,a.sourceEvents.mouseup=null,a.sourceEvents.mousewheel=null,a.wheelDelta=0},n.setOffset=function(a,f){a.offset.x=f.x,a.offset.y=f.y,a.position.x=a.absolute.x*a.scale.x+a.offset.x,a.position.y=a.absolute.y*a.scale.y+a.offset.y},n.setScale=function(a,f){a.scale.x=f.x,a.scale.y=f.y,a.position.x=a.absolute.x*a.scale.x+a.offset.x,a.position.y=a.absolute.y*a.scale.y+a.offset.y},n._getRelativeMousePosition=function(a,f,u){var c=f.getBoundingClientRect(),d=document.documentElement||document.body.parentNode||document.body,h=window.pageXOffset!==void 0?window.pageXOffset:d.scrollLeft,l=window.pageYOffset!==void 0?window.pageYOffset:d.scrollTop,m=a.changedTouches,g,p;return m?(g=m[0].pageX-c.left-h,p=m[0].pageY-c.top-l):(g=a.pageX-c.left-h,p=a.pageY-c.top-l),{x:g/(f.clientWidth/(f.width||f.clientWidth)*u),y:p/(f.clientHeight/(f.height||f.clientHeight)*u)}}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(0);(function(){n._registry={},n.register=function(a){if(n.isPlugin(a)||o.warn("Plugin.register:",n.toString(a),"does not implement all required fields."),a.name in n._registry){var f=n._registry[a.name],u=n.versionParse(a.version).number,c=n.versionParse(f.version).number;u>c?(o.warn("Plugin.register:",n.toString(f),"was upgraded to",n.toString(a)),n._registry[a.name]=a):u<c?o.warn("Plugin.register:",n.toString(f),"can not be downgraded to",n.toString(a)):a!==f&&o.warn("Plugin.register:",n.toString(a),"is already registered to different plugin object")}else n._registry[a.name]=a;return a},n.resolve=function(a){return n._registry[n.dependencyParse(a).name]},n.toString=function(a){return typeof a=="string"?a:(a.name||"anonymous")+"@"+(a.version||a.range||"0.0.0")},n.isPlugin=function(a){return a&&a.name&&a.version&&a.install},n.isUsed=function(a,f){return a.used.indexOf(f)>-1},n.isFor=function(a,f){var u=a.for&&n.dependencyParse(a.for);return!a.for||f.name===u.name&&n.versionSatisfies(f.version,u.range)},n.use=function(a,f){if(a.uses=(a.uses||[]).concat(f||[]),a.uses.length===0){o.warn("Plugin.use:",n.toString(a),"does not specify any dependencies to install.");return}for(var u=n.dependencies(a),c=o.topologicalSort(u),d=[],h=0;h<c.length;h+=1)if(c[h]!==a.name){var l=n.resolve(c[h]);if(!l){d.push("❌ "+c[h]);continue}n.isUsed(a,l.name)||(n.isFor(l,a)||(o.warn("Plugin.use:",n.toString(l),"is for",l.for,"but installed on",n.toString(a)+"."),l._warned=!0),l.install?l.install(a):(o.warn("Plugin.use:",n.toString(l),"does not specify an install function."),l._warned=!0),l._warned?(d.push("🔶 "+n.toString(l)),delete l._warned):d.push("✅ "+n.toString(l)),a.used.push(l.name))}d.length>0&&o.info(d.join("  "))},n.dependencies=function(a,f){var u=n.dependencyParse(a),c=u.name;if(f=f||{},!(c in f)){a=n.resolve(a)||a,f[c]=o.map(a.uses||[],function(h){n.isPlugin(h)&&n.register(h);var l=n.dependencyParse(h),m=n.resolve(h);return m&&!n.versionSatisfies(m.version,l.range)?(o.warn("Plugin.dependencies:",n.toString(m),"does not satisfy",n.toString(l),"used by",n.toString(u)+"."),m._warned=!0,a._warned=!0):m||(o.warn("Plugin.dependencies:",n.toString(h),"used by",n.toString(u),"could not be resolved."),a._warned=!0),l.name});for(var d=0;d<f[c].length;d+=1)n.dependencies(f[c][d],f);return f}},n.dependencyParse=function(a){if(o.isString(a)){var f=/^[\w-]+(@(\*|[\^~]?\d+\.\d+\.\d+(-[0-9A-Za-z-+]+)?))?$/;return f.test(a)||o.warn("Plugin.dependencyParse:",a,"is not a valid dependency string."),{name:a.split("@")[0],range:a.split("@")[1]||"*"}}return{name:a.name,range:a.range||a.version}},n.versionParse=function(a){var f=/^(\*)|(\^|~|>=|>)?\s*((\d+)\.(\d+)\.(\d+))(-[0-9A-Za-z-+]+)?$/;f.test(a)||o.warn("Plugin.versionParse:",a,"is not a valid version or range.");var u=f.exec(a),c=Number(u[4]),d=Number(u[5]),h=Number(u[6]);return{isRange:!!(u[1]||u[2]),version:u[3],range:a,operator:u[1]||u[2]||"",major:c,minor:d,patch:h,parts:[c,d,h],prerelease:u[7],number:c*1e8+d*1e4+h}},n.versionSatisfies=function(a,f){f=f||"*";var u=n.versionParse(f),c=n.versionParse(a);if(u.isRange){if(u.operator==="*"||a==="*")return!0;if(u.operator===">")return c.number>u.number;if(u.operator===">=")return c.number>=u.number;if(u.operator==="~")return c.major===u.major&&c.minor===u.minor&&c.patch>=u.patch;if(u.operator==="^")return u.major>0?c.major===u.major&&c.number>=u.number:u.minor>0?c.minor===u.minor&&c.patch>=u.patch:c.patch===u.patch}return a===f||a==="*"}})()}),(function(t,i){var r={};t.exports=r,(function(){r.create=function(n){return{vertex:n,normalImpulse:0,tangentImpulse:0}}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(7),a=r(18),f=r(13),u=r(19),c=r(5),d=r(6),h=r(10),l=r(0),m=r(4);(function(){n._deltaMax=1e3/60,n.create=function(g){g=g||{};var p={positionIterations:6,velocityIterations:4,constraintIterations:2,enableSleeping:!1,events:[],plugin:{},gravity:{x:0,y:1,scale:.001},timing:{timestamp:0,timeScale:1,lastDelta:0,lastElapsed:0,lastUpdatesPerFrame:0}},v=l.extend(p,g);return v.world=g.world||d.create({label:"World"}),v.pairs=g.pairs||u.create(),v.detector=g.detector||f.create(),v.detector.pairs=v.pairs,v.grid={buckets:[]},v.world.gravity=v.gravity,v.broadphase=v.grid,v.metrics={},v},n.update=function(g,p){var v=l.now(),T=g.world,w=g.detector,A=g.pairs,x=g.timing,y=x.timestamp,S;p>n._deltaMax&&l.warnOnce("Matter.Engine.update: delta argument is recommended to be less than or equal to",n._deltaMax.toFixed(3),"ms."),p=typeof p<"u"?p:l._baseDelta,p*=x.timeScale,x.timestamp+=p,x.lastDelta=p;var E={timestamp:x.timestamp,delta:p};c.trigger(g,"beforeUpdate",E);var _=d.allBodies(T),M=d.allConstraints(T);for(T.isModified&&(f.setBodies(w,_),d.setModified(T,!1,!1,!0)),g.enableSleeping&&o.update(_,p),n._bodiesApplyGravity(_,g.gravity),p>0&&n._bodiesUpdate(_,p),c.trigger(g,"beforeSolve",E),h.preSolveAll(_),S=0;S<g.constraintIterations;S++)h.solveAll(M,p);h.postSolveAll(_);var b=f.collisions(w);u.update(A,b,y),g.enableSleeping&&o.afterCollisions(A.list),A.collisionStart.length>0&&c.trigger(g,"collisionStart",{pairs:A.collisionStart,timestamp:x.timestamp,delta:p});var R=l.clamp(20/g.positionIterations,0,1);for(a.preSolvePosition(A.list),S=0;S<g.positionIterations;S++)a.solvePosition(A.list,p,R);for(a.postSolvePosition(_),h.preSolveAll(_),S=0;S<g.constraintIterations;S++)h.solveAll(M,p);for(h.postSolveAll(_),a.preSolveVelocity(A.list),S=0;S<g.velocityIterations;S++)a.solveVelocity(A.list,p);return n._bodiesUpdateVelocities(_),A.collisionActive.length>0&&c.trigger(g,"collisionActive",{pairs:A.collisionActive,timestamp:x.timestamp,delta:p}),A.collisionEnd.length>0&&c.trigger(g,"collisionEnd",{pairs:A.collisionEnd,timestamp:x.timestamp,delta:p}),n._bodiesClearForces(_),c.trigger(g,"afterUpdate",E),g.timing.lastElapsed=l.now()-v,g},n.merge=function(g,p){if(l.extend(g,p),p.world){g.world=p.world,n.clear(g);for(var v=d.allBodies(g.world),T=0;T<v.length;T++){var w=v[T];o.set(w,!1),w.id=l.nextId()}}},n.clear=function(g){u.clear(g.pairs),f.clear(g.detector)},n._bodiesClearForces=function(g){for(var p=g.length,v=0;v<p;v++){var T=g[v];T.force.x=0,T.force.y=0,T.torque=0}},n._bodiesApplyGravity=function(g,p){var v=typeof p.scale<"u"?p.scale:.001,T=g.length;if(!(p.x===0&&p.y===0||v===0))for(var w=0;w<T;w++){var A=g[w];A.isStatic||A.isSleeping||(A.force.y+=A.mass*p.y*v,A.force.x+=A.mass*p.x*v)}},n._bodiesUpdate=function(g,p){for(var v=g.length,T=0;T<v;T++){var w=g[T];w.isStatic||w.isSleeping||m.update(w,p)}},n._bodiesUpdateVelocities=function(g){for(var p=g.length,v=0;v<p;v++)m.updateVelocities(g[v])}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(3),a=r(0),f=r(1);(function(){n._restingThresh=2,n._restingThreshTangent=Math.sqrt(6),n._positionDampen=.9,n._positionWarming=.8,n._frictionNormalMultiplier=5,n._frictionMaxStatic=Number.MAX_VALUE,n.preSolvePosition=function(u){var c,d,h,l=u.length;for(c=0;c<l;c++)d=u[c],d.isActive&&(h=d.contactCount,d.collision.parentA.totalContacts+=h,d.collision.parentB.totalContacts+=h)},n.solvePosition=function(u,c,d){var h,l,m,g,p,v,T,w,A=n._positionDampen*(d||1),x=a.clamp(c/a._baseDelta,0,1),y=u.length;for(h=0;h<y;h++)l=u[h],!(!l.isActive||l.isSensor)&&(m=l.collision,g=m.parentA,p=m.parentB,v=m.normal,l.separation=m.depth+v.x*(p.positionImpulse.x-g.positionImpulse.x)+v.y*(p.positionImpulse.y-g.positionImpulse.y));for(h=0;h<y;h++)l=u[h],!(!l.isActive||l.isSensor)&&(m=l.collision,g=m.parentA,p=m.parentB,v=m.normal,w=l.separation-l.slop*x,(g.isStatic||p.isStatic)&&(w*=2),g.isStatic||g.isSleeping||(T=A/g.totalContacts,g.positionImpulse.x+=v.x*w*T,g.positionImpulse.y+=v.y*w*T),p.isStatic||p.isSleeping||(T=A/p.totalContacts,p.positionImpulse.x-=v.x*w*T,p.positionImpulse.y-=v.y*w*T))},n.postSolvePosition=function(u){for(var c=n._positionWarming,d=u.length,h=o.translate,l=f.update,m=0;m<d;m++){var g=u[m],p=g.positionImpulse,v=p.x,T=p.y,w=g.velocity;if(g.totalContacts=0,v!==0||T!==0){for(var A=0;A<g.parts.length;A++){var x=g.parts[A];h(x.vertices,p),l(x.bounds,x.vertices,w),x.position.x+=v,x.position.y+=T}g.positionPrev.x+=v,g.positionPrev.y+=T,v*w.x+T*w.y<0?(p.x=0,p.y=0):(p.x*=c,p.y*=c)}}},n.preSolveVelocity=function(u){var c=u.length,d,h;for(d=0;d<c;d++){var l=u[d];if(!(!l.isActive||l.isSensor)){var m=l.contacts,g=l.contactCount,p=l.collision,v=p.parentA,T=p.parentB,w=p.normal,A=p.tangent;for(h=0;h<g;h++){var x=m[h],y=x.vertex,S=x.normalImpulse,E=x.tangentImpulse;if(S!==0||E!==0){var _=w.x*S+A.x*E,M=w.y*S+A.y*E;v.isStatic||v.isSleeping||(v.positionPrev.x+=_*v.inverseMass,v.positionPrev.y+=M*v.inverseMass,v.anglePrev+=v.inverseInertia*((y.x-v.position.x)*M-(y.y-v.position.y)*_)),T.isStatic||T.isSleeping||(T.positionPrev.x-=_*T.inverseMass,T.positionPrev.y-=M*T.inverseMass,T.anglePrev-=T.inverseInertia*((y.x-T.position.x)*M-(y.y-T.position.y)*_))}}}}},n.solveVelocity=function(u,c){var d=c/a._baseDelta,h=d*d,l=h*d,m=-n._restingThresh*d,g=n._restingThreshTangent,p=n._frictionNormalMultiplier*d,v=n._frictionMaxStatic,T=u.length,w,A,x,y;for(x=0;x<T;x++){var S=u[x];if(!(!S.isActive||S.isSensor)){var E=S.collision,_=E.parentA,M=E.parentB,b=E.normal.x,R=E.normal.y,L=E.tangent.x,z=E.tangent.y,I=S.inverseMass,B=S.friction*S.frictionStatic*p,U=S.contacts,N=S.contactCount,F=1/N,W=_.position.x-_.positionPrev.x,V=_.position.y-_.positionPrev.y,Q=_.angle-_.anglePrev,ie=M.position.x-M.positionPrev.x,ge=M.position.y-M.positionPrev.y,Se=M.angle-M.anglePrev;for(y=0;y<N;y++){var q=U[y],j=q.vertex,le=j.x-_.position.x,ve=j.y-_.position.y,me=j.x-M.position.x,De=j.y-M.position.y,We=W-ve*Q,O=V+le*Q,Ze=ie-De*Se,Ne=ge+me*Se,Ce=We-Ze,xe=O-Ne,Ke=b*Ce+R*xe,ue=L*Ce+z*xe,Fe=S.separation+Ke,at=Math.min(Fe,1);at=Fe<0?0:at;var it=at*B;ue<-it||ue>it?(A=ue>0?ue:-ue,w=S.friction*(ue>0?1:-1)*l,w<-A?w=-A:w>A&&(w=A)):(w=ue,A=v);var D=le*R-ve*b,C=me*R-De*b,X=F/(I+_.inverseInertia*D*D+M.inverseInertia*C*C),J=(1+S.restitution)*Ke*X;if(w*=X,Ke<m)q.normalImpulse=0;else{var te=q.normalImpulse;q.normalImpulse+=J,q.normalImpulse>0&&(q.normalImpulse=0),J=q.normalImpulse-te}if(ue<-g||ue>g)q.tangentImpulse=0;else{var Z=q.tangentImpulse;q.tangentImpulse+=w,q.tangentImpulse<-A&&(q.tangentImpulse=-A),q.tangentImpulse>A&&(q.tangentImpulse=A),w=q.tangentImpulse-Z}var ye=b*J+L*w,oe=R*J+z*w;_.isStatic||_.isSleeping||(_.positionPrev.x+=ye*_.inverseMass,_.positionPrev.y+=oe*_.inverseMass,_.anglePrev+=(le*oe-ve*ye)*_.inverseInertia),M.isStatic||M.isSleeping||(M.positionPrev.x-=ye*M.inverseMass,M.positionPrev.y-=oe*M.inverseMass,M.anglePrev-=(me*oe-De*ye)*M.inverseInertia)}}}}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(9),a=r(0);(function(){n.create=function(f){return a.extend({table:{},list:[],collisionStart:[],collisionActive:[],collisionEnd:[]},f)},n.update=function(f,u,c){var d=o.update,h=o.create,l=o.setActive,m=f.table,g=f.list,p=g.length,v=p,T=f.collisionStart,w=f.collisionEnd,A=f.collisionActive,x=u.length,y=0,S=0,E=0,_,M,b;for(b=0;b<x;b++)_=u[b],M=_.pair,M?(M.isActive&&(A[E++]=M),d(M,_,c)):(M=h(_,c),m[M.id]=M,T[y++]=M,g[v++]=M);for(v=0,p=g.length,b=0;b<p;b++)M=g[b],M.timeUpdated>=c?g[v++]=M:(l(M,!1,c),M.collision.bodyA.sleepCounter>0&&M.collision.bodyB.sleepCounter>0?g[v++]=M:(w[S++]=M,delete m[M.id]));g.length!==v&&(g.length=v),T.length!==y&&(T.length=y),w.length!==S&&(w.length=S),A.length!==E&&(A.length=E)},n.clear=function(f){return f.table={},f.list.length=0,f.collisionStart.length=0,f.collisionActive.length=0,f.collisionEnd.length=0,f}})()}),(function(t,i,r){var n=t.exports=r(21);n.Axes=r(11),n.Bodies=r(12),n.Body=r(4),n.Bounds=r(1),n.Collision=r(8),n.Common=r(0),n.Composite=r(6),n.Composites=r(22),n.Constraint=r(10),n.Contact=r(16),n.Detector=r(13),n.Engine=r(17),n.Events=r(5),n.Grid=r(23),n.Mouse=r(14),n.MouseConstraint=r(24),n.Pair=r(9),n.Pairs=r(19),n.Plugin=r(15),n.Query=r(25),n.Render=r(26),n.Resolver=r(18),n.Runner=r(27),n.SAT=r(28),n.Sleeping=r(7),n.Svg=r(29),n.Vector=r(2),n.Vertices=r(3),n.World=r(30),n.Engine.run=n.Runner.run,n.Common.deprecated(n.Engine,"run","Engine.run ➤ use Matter.Runner.run(engine) instead")}),(function(t,i,r){var n={};t.exports=n;var o=r(15),a=r(0);(function(){n.name="matter-js",n.version="0.20.0",n.uses=[],n.used=[],n.use=function(){o.use(n,Array.prototype.slice.call(arguments))},n.before=function(f,u){return f=f.replace(/^Matter./,""),a.chainPathBefore(n,f,u)},n.after=function(f,u){return f=f.replace(/^Matter./,""),a.chainPathAfter(n,f,u)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(6),a=r(10),f=r(0),u=r(4),c=r(12),d=f.deprecated;(function(){n.stack=function(h,l,m,g,p,v,T){for(var w=o.create({label:"Stack"}),A=h,x=l,y,S=0,E=0;E<g;E++){for(var _=0,M=0;M<m;M++){var b=T(A,x,M,E,y,S);if(b){var R=b.bounds.max.y-b.bounds.min.y,L=b.bounds.max.x-b.bounds.min.x;R>_&&(_=R),u.translate(b,{x:L*.5,y:R*.5}),A=b.bounds.max.x+p,o.addBody(w,b),y=b,S+=1}else A+=p}x+=_+v,A=h}return w},n.chain=function(h,l,m,g,p,v){for(var T=h.bodies,w=1;w<T.length;w++){var A=T[w-1],x=T[w],y=A.bounds.max.y-A.bounds.min.y,S=A.bounds.max.x-A.bounds.min.x,E=x.bounds.max.y-x.bounds.min.y,_=x.bounds.max.x-x.bounds.min.x,M={bodyA:A,pointA:{x:S*l,y:y*m},bodyB:x,pointB:{x:_*g,y:E*p}},b=f.extend(M,v);o.addConstraint(h,a.create(b))}return h.label+=" Chain",h},n.mesh=function(h,l,m,g,p){var v=h.bodies,T,w,A,x,y;for(T=0;T<m;T++){for(w=1;w<l;w++)A=v[w-1+T*l],x=v[w+T*l],o.addConstraint(h,a.create(f.extend({bodyA:A,bodyB:x},p)));if(T>0)for(w=0;w<l;w++)A=v[w+(T-1)*l],x=v[w+T*l],o.addConstraint(h,a.create(f.extend({bodyA:A,bodyB:x},p))),g&&w>0&&(y=v[w-1+(T-1)*l],o.addConstraint(h,a.create(f.extend({bodyA:y,bodyB:x},p)))),g&&w<l-1&&(y=v[w+1+(T-1)*l],o.addConstraint(h,a.create(f.extend({bodyA:y,bodyB:x},p))))}return h.label+=" Mesh",h},n.pyramid=function(h,l,m,g,p,v,T){return n.stack(h,l,m,g,p,v,function(w,A,x,y,S,E){var _=Math.min(g,Math.ceil(m/2)),M=S?S.bounds.max.x-S.bounds.min.x:0;if(!(y>_)){y=_-y;var b=y,R=m-1-y;if(!(x<b||x>R)){E===1&&u.translate(S,{x:(x+(m%2===1?1:-1))*M,y:0});var L=S?x*M:0;return T(h+L+x*p,A,x,y,S,E)}}})},n.newtonsCradle=function(h,l,m,g,p){for(var v=o.create({label:"Newtons Cradle"}),T=0;T<m;T++){var w=1.9,A=c.circle(h+T*(g*w),l+p,g,{inertia:1/0,restitution:1,friction:0,frictionAir:1e-4,slop:1}),x=a.create({pointA:{x:h+T*(g*w),y:l},bodyB:A});o.addBody(v,A),o.addConstraint(v,x)}return v},d(n,"newtonsCradle","Composites.newtonsCradle ➤ moved to newtonsCradle example"),n.car=function(h,l,m,g,p){var v=u.nextGroup(!0),T=20,w=-m*.5+T,A=m*.5-T,x=0,y=o.create({label:"Car"}),S=c.rectangle(h,l,m,g,{collisionFilter:{group:v},chamfer:{radius:g*.5},density:2e-4}),E=c.circle(h+w,l+x,p,{collisionFilter:{group:v},friction:.8}),_=c.circle(h+A,l+x,p,{collisionFilter:{group:v},friction:.8}),M=a.create({bodyB:S,pointB:{x:w,y:x},bodyA:E,stiffness:1,length:0}),b=a.create({bodyB:S,pointB:{x:A,y:x},bodyA:_,stiffness:1,length:0});return o.addBody(y,S),o.addBody(y,E),o.addBody(y,_),o.addConstraint(y,M),o.addConstraint(y,b),y},d(n,"car","Composites.car ➤ moved to car example"),n.softBody=function(h,l,m,g,p,v,T,w,A,x){A=f.extend({inertia:1/0},A),x=f.extend({stiffness:.2,render:{type:"line",anchors:!1}},x);var y=n.stack(h,l,m,g,p,v,function(S,E){return c.circle(S,E,w,A)});return n.mesh(y,m,g,T,x),y.label="Soft Body",y},d(n,"softBody","Composites.softBody ➤ moved to softBody and cloth examples")})()}),(function(t,i,r){var n={};t.exports=n;var o=r(9),a=r(0),f=a.deprecated;(function(){n.create=function(u){var c={buckets:{},pairs:{},pairsList:[],bucketWidth:48,bucketHeight:48};return a.extend(c,u)},n.update=function(u,c,d,h){var l,m,g,p=d.world,v=u.buckets,T,w,A=!1;for(l=0;l<c.length;l++){var x=c[l];if(!(x.isSleeping&&!h)&&!(p.bounds&&(x.bounds.max.x<p.bounds.min.x||x.bounds.min.x>p.bounds.max.x||x.bounds.max.y<p.bounds.min.y||x.bounds.min.y>p.bounds.max.y))){var y=n._getRegion(u,x);if(!x.region||y.id!==x.region.id||h){(!x.region||h)&&(x.region=y);var S=n._regionUnion(y,x.region);for(m=S.startCol;m<=S.endCol;m++)for(g=S.startRow;g<=S.endRow;g++){w=n._getBucketId(m,g),T=v[w];var E=m>=y.startCol&&m<=y.endCol&&g>=y.startRow&&g<=y.endRow,_=m>=x.region.startCol&&m<=x.region.endCol&&g>=x.region.startRow&&g<=x.region.endRow;!E&&_&&_&&T&&n._bucketRemoveBody(u,T,x),(x.region===y||E&&!_||h)&&(T||(T=n._createBucket(v,w)),n._bucketAddBody(u,T,x))}x.region=y,A=!0}}}A&&(u.pairsList=n._createActivePairsList(u))},f(n,"update","Grid.update ➤ replaced by Matter.Detector"),n.clear=function(u){u.buckets={},u.pairs={},u.pairsList=[]},f(n,"clear","Grid.clear ➤ replaced by Matter.Detector"),n._regionUnion=function(u,c){var d=Math.min(u.startCol,c.startCol),h=Math.max(u.endCol,c.endCol),l=Math.min(u.startRow,c.startRow),m=Math.max(u.endRow,c.endRow);return n._createRegion(d,h,l,m)},n._getRegion=function(u,c){var d=c.bounds,h=Math.floor(d.min.x/u.bucketWidth),l=Math.floor(d.max.x/u.bucketWidth),m=Math.floor(d.min.y/u.bucketHeight),g=Math.floor(d.max.y/u.bucketHeight);return n._createRegion(h,l,m,g)},n._createRegion=function(u,c,d,h){return{id:u+","+c+","+d+","+h,startCol:u,endCol:c,startRow:d,endRow:h}},n._getBucketId=function(u,c){return"C"+u+"R"+c},n._createBucket=function(u,c){var d=u[c]=[];return d},n._bucketAddBody=function(u,c,d){var h=u.pairs,l=o.id,m=c.length,g;for(g=0;g<m;g++){var p=c[g];if(!(d.id===p.id||d.isStatic&&p.isStatic)){var v=l(d,p),T=h[v];T?T[2]+=1:h[v]=[d,p,1]}}c.push(d)},n._bucketRemoveBody=function(u,c,d){var h=u.pairs,l=o.id,m;c.splice(a.indexOf(c,d),1);var g=c.length;for(m=0;m<g;m++){var p=h[l(d,c[m])];p&&(p[2]-=1)}},n._createActivePairsList=function(u){var c,d=u.pairs,h=a.keys(d),l=h.length,m=[],g;for(g=0;g<l;g++)c=d[h[g]],c[2]>0?m.push(c):delete d[h[g]];return m}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(3),a=r(7),f=r(14),u=r(5),c=r(13),d=r(10),h=r(6),l=r(0),m=r(1);(function(){n.create=function(g,p){var v=(g?g.mouse:null)||(p?p.mouse:null);v||(g&&g.render&&g.render.canvas?v=f.create(g.render.canvas):p&&p.element?v=f.create(p.element):(v=f.create(),l.warn("MouseConstraint.create: options.mouse was undefined, options.element was undefined, may not function as expected")));var T=d.create({label:"Mouse Constraint",pointA:v.position,pointB:{x:0,y:0},length:.01,stiffness:.1,angularStiffness:1,render:{strokeStyle:"#90EE90",lineWidth:3}}),w={type:"mouseConstraint",mouse:v,element:null,body:null,constraint:T,collisionFilter:{category:1,mask:4294967295,group:0}},A=l.extend(w,p);return u.on(g,"beforeUpdate",function(){var x=h.allBodies(g.world);n.update(A,x),n._triggerEvents(A)}),A},n.update=function(g,p){var v=g.mouse,T=g.constraint,w=g.body;if(v.button===0){if(T.bodyB)a.set(T.bodyB,!1),T.pointA=v.position;else for(var A=0;A<p.length;A++)if(w=p[A],m.contains(w.bounds,v.position)&&c.canCollide(w.collisionFilter,g.collisionFilter))for(var x=w.parts.length>1?1:0;x<w.parts.length;x++){var y=w.parts[x];if(o.contains(y.vertices,v.position)){T.pointA=v.position,T.bodyB=g.body=w,T.pointB={x:v.position.x-w.position.x,y:v.position.y-w.position.y},T.angleB=w.angle,a.set(w,!1),u.trigger(g,"startdrag",{mouse:v,body:w});break}}}else T.bodyB=g.body=null,T.pointB=null,w&&u.trigger(g,"enddrag",{mouse:v,body:w})},n._triggerEvents=function(g){var p=g.mouse,v=p.sourceEvents;v.mousemove&&u.trigger(g,"mousemove",{mouse:p}),v.mousedown&&u.trigger(g,"mousedown",{mouse:p}),v.mouseup&&u.trigger(g,"mouseup",{mouse:p}),f.clearSourceEvents(p)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(2),a=r(8),f=r(1),u=r(12),c=r(3);(function(){n.collides=function(d,h){for(var l=[],m=h.length,g=d.bounds,p=a.collides,v=f.overlaps,T=0;T<m;T++){var w=h[T],A=w.parts.length,x=A===1?0:1;if(v(w.bounds,g))for(var y=x;y<A;y++){var S=w.parts[y];if(v(S.bounds,g)){var E=p(S,d);if(E){l.push(E);break}}}}return l},n.ray=function(d,h,l,m){m=m||1e-100;for(var g=o.angle(h,l),p=o.magnitude(o.sub(h,l)),v=(l.x+h.x)*.5,T=(l.y+h.y)*.5,w=u.rectangle(v,T,p,m,{angle:g}),A=n.collides(w,d),x=0;x<A.length;x+=1){var y=A[x];y.body=y.bodyB=y.bodyA}return A},n.region=function(d,h,l){for(var m=[],g=0;g<d.length;g++){var p=d[g],v=f.overlaps(p.bounds,h);(v&&!l||!v&&l)&&m.push(p)}return m},n.point=function(d,h){for(var l=[],m=0;m<d.length;m++){var g=d[m];if(f.contains(g.bounds,h))for(var p=g.parts.length===1?0:1;p<g.parts.length;p++){var v=g.parts[p];if(f.contains(v.bounds,h)&&c.contains(v.vertices,h)){l.push(g);break}}}return l}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(4),a=r(0),f=r(6),u=r(1),c=r(5),d=r(2),h=r(14);(function(){var l,m;typeof window<"u"&&(l=window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame||window.msRequestAnimationFrame||function(x){window.setTimeout(function(){x(a.now())},1e3/60)},m=window.cancelAnimationFrame||window.mozCancelAnimationFrame||window.webkitCancelAnimationFrame||window.msCancelAnimationFrame),n._goodFps=30,n._goodDelta=1e3/60,n.create=function(x){var y={engine:null,element:null,canvas:null,mouse:null,frameRequestId:null,timing:{historySize:60,delta:0,deltaHistory:[],lastTime:0,lastTimestamp:0,lastElapsed:0,timestampElapsed:0,timestampElapsedHistory:[],engineDeltaHistory:[],engineElapsedHistory:[],engineUpdatesHistory:[],elapsedHistory:[]},options:{width:800,height:600,pixelRatio:1,background:"#14151f",wireframeBackground:"#14151f",wireframeStrokeStyle:"#bbb",hasBounds:!!x.bounds,enabled:!0,wireframes:!0,showSleeping:!0,showDebug:!1,showStats:!1,showPerformance:!1,showBounds:!1,showVelocity:!1,showCollisions:!1,showSeparations:!1,showAxes:!1,showPositions:!1,showAngleIndicator:!1,showIds:!1,showVertexNumbers:!1,showConvexHulls:!1,showInternalEdges:!1,showMousePosition:!1}},S=a.extend(y,x);return S.canvas&&(S.canvas.width=S.options.width||S.canvas.width,S.canvas.height=S.options.height||S.canvas.height),S.mouse=x.mouse,S.engine=x.engine,S.canvas=S.canvas||v(S.options.width,S.options.height),S.context=S.canvas.getContext("2d"),S.textures={},S.bounds=S.bounds||{min:{x:0,y:0},max:{x:S.canvas.width,y:S.canvas.height}},S.controller=n,S.options.showBroadphase=!1,S.options.pixelRatio!==1&&n.setPixelRatio(S,S.options.pixelRatio),a.isElement(S.element)&&S.element.appendChild(S.canvas),S},n.run=function(x){(function y(S){x.frameRequestId=l(y),g(x,S),n.world(x,S),x.context.setTransform(x.options.pixelRatio,0,0,x.options.pixelRatio,0,0),(x.options.showStats||x.options.showDebug)&&n.stats(x,x.context,S),(x.options.showPerformance||x.options.showDebug)&&n.performance(x,x.context,S),x.context.setTransform(1,0,0,1,0,0)})()},n.stop=function(x){m(x.frameRequestId)},n.setPixelRatio=function(x,y){var S=x.options,E=x.canvas;y==="auto"&&(y=T(E)),S.pixelRatio=y,E.setAttribute("data-pixel-ratio",y),E.width=S.width*y,E.height=S.height*y,E.style.width=S.width+"px",E.style.height=S.height+"px"},n.setSize=function(x,y,S){x.options.width=y,x.options.height=S,x.bounds.max.x=x.bounds.min.x+y,x.bounds.max.y=x.bounds.min.y+S,x.options.pixelRatio!==1?n.setPixelRatio(x,x.options.pixelRatio):(x.canvas.width=y,x.canvas.height=S)},n.lookAt=function(x,y,S,E){E=typeof E<"u"?E:!0,y=a.isArray(y)?y:[y],S=S||{x:0,y:0};for(var _={min:{x:1/0,y:1/0},max:{x:-1/0,y:-1/0}},M=0;M<y.length;M+=1){var b=y[M],R=b.bounds?b.bounds.min:b.min||b.position||b,L=b.bounds?b.bounds.max:b.max||b.position||b;R&&L&&(R.x<_.min.x&&(_.min.x=R.x),L.x>_.max.x&&(_.max.x=L.x),R.y<_.min.y&&(_.min.y=R.y),L.y>_.max.y&&(_.max.y=L.y))}var z=_.max.x-_.min.x+2*S.x,I=_.max.y-_.min.y+2*S.y,B=x.canvas.height,U=x.canvas.width,N=U/B,F=z/I,W=1,V=1;F>N?V=F/N:W=N/F,x.options.hasBounds=!0,x.bounds.min.x=_.min.x,x.bounds.max.x=_.min.x+z*W,x.bounds.min.y=_.min.y,x.bounds.max.y=_.min.y+I*V,E&&(x.bounds.min.x+=z*.5-z*W*.5,x.bounds.max.x+=z*.5-z*W*.5,x.bounds.min.y+=I*.5-I*V*.5,x.bounds.max.y+=I*.5-I*V*.5),x.bounds.min.x-=S.x,x.bounds.max.x-=S.x,x.bounds.min.y-=S.y,x.bounds.max.y-=S.y,x.mouse&&(h.setScale(x.mouse,{x:(x.bounds.max.x-x.bounds.min.x)/x.canvas.width,y:(x.bounds.max.y-x.bounds.min.y)/x.canvas.height}),h.setOffset(x.mouse,x.bounds.min))},n.startViewTransform=function(x){var y=x.bounds.max.x-x.bounds.min.x,S=x.bounds.max.y-x.bounds.min.y,E=y/x.options.width,_=S/x.options.height;x.context.setTransform(x.options.pixelRatio/E,0,0,x.options.pixelRatio/_,0,0),x.context.translate(-x.bounds.min.x,-x.bounds.min.y)},n.endViewTransform=function(x){x.context.setTransform(x.options.pixelRatio,0,0,x.options.pixelRatio,0,0)},n.world=function(x,y){var S=a.now(),E=x.engine,_=E.world,M=x.canvas,b=x.context,R=x.options,L=x.timing,z=f.allBodies(_),I=f.allConstraints(_),B=R.wireframes?R.wireframeBackground:R.background,U=[],N=[],F,W={timestamp:E.timing.timestamp};if(c.trigger(x,"beforeRender",W),x.currentBackground!==B&&A(x,B),b.globalCompositeOperation="source-in",b.fillStyle="transparent",b.fillRect(0,0,M.width,M.height),b.globalCompositeOperation="source-over",R.hasBounds){for(F=0;F<z.length;F++){var V=z[F];u.overlaps(V.bounds,x.bounds)&&U.push(V)}for(F=0;F<I.length;F++){var Q=I[F],ie=Q.bodyA,ge=Q.bodyB,Se=Q.pointA,q=Q.pointB;ie&&(Se=d.add(ie.position,Q.pointA)),ge&&(q=d.add(ge.position,Q.pointB)),!(!Se||!q)&&(u.contains(x.bounds,Se)||u.contains(x.bounds,q))&&N.push(Q)}n.startViewTransform(x),x.mouse&&(h.setScale(x.mouse,{x:(x.bounds.max.x-x.bounds.min.x)/x.options.width,y:(x.bounds.max.y-x.bounds.min.y)/x.options.height}),h.setOffset(x.mouse,x.bounds.min))}else N=I,U=z,x.options.pixelRatio!==1&&x.context.setTransform(x.options.pixelRatio,0,0,x.options.pixelRatio,0,0);!R.wireframes||E.enableSleeping&&R.showSleeping?n.bodies(x,U,b):(R.showConvexHulls&&n.bodyConvexHulls(x,U,b),n.bodyWireframes(x,U,b)),R.showBounds&&n.bodyBounds(x,U,b),(R.showAxes||R.showAngleIndicator)&&n.bodyAxes(x,U,b),R.showPositions&&n.bodyPositions(x,U,b),R.showVelocity&&n.bodyVelocity(x,U,b),R.showIds&&n.bodyIds(x,U,b),R.showSeparations&&n.separations(x,E.pairs.list,b),R.showCollisions&&n.collisions(x,E.pairs.list,b),R.showVertexNumbers&&n.vertexNumbers(x,U,b),R.showMousePosition&&n.mousePosition(x,x.mouse,b),n.constraints(N,b),R.hasBounds&&n.endViewTransform(x),c.trigger(x,"afterRender",W),L.lastElapsed=a.now()-S},n.stats=function(x,y,S){for(var E=x.engine,_=E.world,M=f.allBodies(_),b=0,R=55,L=44,z=0,I=0,B=0;B<M.length;B+=1)b+=M[B].parts.length;var U={Part:b,Body:M.length,Cons:f.allConstraints(_).length,Comp:f.allComposites(_).length,Pair:E.pairs.list.length};y.fillStyle="#0e0f19",y.fillRect(z,I,R*5.5,L),y.font="12px Arial",y.textBaseline="top",y.textAlign="right";for(var N in U){var F=U[N];y.fillStyle="#aaa",y.fillText(N,z+R,I+8),y.fillStyle="#eee",y.fillText(F,z+R,I+26),z+=R}},n.performance=function(x,y){var S=x.engine,E=x.timing,_=E.deltaHistory,M=E.elapsedHistory,b=E.timestampElapsedHistory,R=E.engineDeltaHistory,L=E.engineUpdatesHistory,z=E.engineElapsedHistory,I=S.timing.lastUpdatesPerFrame,B=S.timing.lastDelta,U=p(_),N=p(M),F=p(R),W=p(L),V=p(z),Q=p(b),ie=Q/U||0,ge=Math.round(U/B),Se=1e3/U||0,q=4,j=12,le=60,ve=34,me=10,De=69;y.fillStyle="#0e0f19",y.fillRect(0,50,j*5+le*6+22,ve),n.status(y,me,De,le,q,_.length,Math.round(Se)+" fps",Se/n._goodFps,function(We){return _[We]/U-1}),n.status(y,me+j+le,De,le,q,R.length,B.toFixed(2)+" dt",n._goodDelta/B,function(We){return R[We]/F-1}),n.status(y,me+(j+le)*2,De,le,q,L.length,I+" upf",Math.pow(a.clamp(W/ge||1,0,1),4),function(We){return L[We]/W-1}),n.status(y,me+(j+le)*3,De,le,q,z.length,V.toFixed(2)+" ut",1-I*V/n._goodFps,function(We){return z[We]/V-1}),n.status(y,me+(j+le)*4,De,le,q,M.length,N.toFixed(2)+" rt",1-N/n._goodFps,function(We){return M[We]/N-1}),n.status(y,me+(j+le)*5,De,le,q,b.length,ie.toFixed(2)+" x",ie*ie*ie,function(We){return(b[We]/_[We]/ie||0)-1})},n.status=function(x,y,S,E,_,M,b,R,L){x.strokeStyle="#888",x.fillStyle="#444",x.lineWidth=1,x.fillRect(y,S+7,E,1),x.beginPath(),x.moveTo(y,S+7-_*a.clamp(.4*L(0),-2,2));for(var z=0;z<E;z+=1)x.lineTo(y+z,S+7-(z<M?_*a.clamp(.4*L(z),-2,2):0));x.stroke(),x.fillStyle="hsl("+a.clamp(25+95*R,0,120)+",100%,60%)",x.fillRect(y,S-7,4,4),x.font="12px Arial",x.textBaseline="middle",x.textAlign="right",x.fillStyle="#eee",x.fillText(b,y+E,S-5)},n.constraints=function(x,y){for(var S=y,E=0;E<x.length;E++){var _=x[E];if(!(!_.render.visible||!_.pointA||!_.pointB)){var M=_.bodyA,b=_.bodyB,R,L;if(M?R=d.add(M.position,_.pointA):R=_.pointA,_.render.type==="pin")S.beginPath(),S.arc(R.x,R.y,3,0,2*Math.PI),S.closePath();else{if(b?L=d.add(b.position,_.pointB):L=_.pointB,S.beginPath(),S.moveTo(R.x,R.y),_.render.type==="spring")for(var z=d.sub(L,R),I=d.perp(d.normalise(z)),B=Math.ceil(a.clamp(_.length/5,12,20)),U,N=1;N<B;N+=1)U=N%2===0?1:-1,S.lineTo(R.x+z.x*(N/B)+I.x*U*4,R.y+z.y*(N/B)+I.y*U*4);S.lineTo(L.x,L.y)}_.render.lineWidth&&(S.lineWidth=_.render.lineWidth,S.strokeStyle=_.render.strokeStyle,S.stroke()),_.render.anchors&&(S.fillStyle=_.render.strokeStyle,S.beginPath(),S.arc(R.x,R.y,3,0,2*Math.PI),S.arc(L.x,L.y,3,0,2*Math.PI),S.closePath(),S.fill())}}},n.bodies=function(x,y,S){var E=S;x.engine;var _=x.options,M=_.showInternalEdges||!_.wireframes,b,R,L,z;for(L=0;L<y.length;L++)if(b=y[L],!!b.render.visible){for(z=b.parts.length>1?1:0;z<b.parts.length;z++)if(R=b.parts[z],!!R.render.visible){if(_.showSleeping&&b.isSleeping?E.globalAlpha=.5*R.render.opacity:R.render.opacity!==1&&(E.globalAlpha=R.render.opacity),R.render.sprite&&R.render.sprite.texture&&!_.wireframes){var I=R.render.sprite,B=w(x,I.texture);E.translate(R.position.x,R.position.y),E.rotate(R.angle),E.drawImage(B,B.width*-I.xOffset*I.xScale,B.height*-I.yOffset*I.yScale,B.width*I.xScale,B.height*I.yScale),E.rotate(-R.angle),E.translate(-R.position.x,-R.position.y)}else{if(R.circleRadius)E.beginPath(),E.arc(R.position.x,R.position.y,R.circleRadius,0,2*Math.PI);else{E.beginPath(),E.moveTo(R.vertices[0].x,R.vertices[0].y);for(var U=1;U<R.vertices.length;U++)!R.vertices[U-1].isInternal||M?E.lineTo(R.vertices[U].x,R.vertices[U].y):E.moveTo(R.vertices[U].x,R.vertices[U].y),R.vertices[U].isInternal&&!M&&E.moveTo(R.vertices[(U+1)%R.vertices.length].x,R.vertices[(U+1)%R.vertices.length].y);E.lineTo(R.vertices[0].x,R.vertices[0].y),E.closePath()}_.wireframes?(E.lineWidth=1,E.strokeStyle=x.options.wireframeStrokeStyle,E.stroke()):(E.fillStyle=R.render.fillStyle,R.render.lineWidth&&(E.lineWidth=R.render.lineWidth,E.strokeStyle=R.render.strokeStyle,E.stroke()),E.fill())}E.globalAlpha=1}}},n.bodyWireframes=function(x,y,S){var E=S,_=x.options.showInternalEdges,M,b,R,L,z;for(E.beginPath(),R=0;R<y.length;R++)if(M=y[R],!!M.render.visible)for(z=M.parts.length>1?1:0;z<M.parts.length;z++){for(b=M.parts[z],E.moveTo(b.vertices[0].x,b.vertices[0].y),L=1;L<b.vertices.length;L++)!b.vertices[L-1].isInternal||_?E.lineTo(b.vertices[L].x,b.vertices[L].y):E.moveTo(b.vertices[L].x,b.vertices[L].y),b.vertices[L].isInternal&&!_&&E.moveTo(b.vertices[(L+1)%b.vertices.length].x,b.vertices[(L+1)%b.vertices.length].y);E.lineTo(b.vertices[0].x,b.vertices[0].y)}E.lineWidth=1,E.strokeStyle=x.options.wireframeStrokeStyle,E.stroke()},n.bodyConvexHulls=function(x,y,S){var E=S,_,M,b;for(E.beginPath(),M=0;M<y.length;M++)if(_=y[M],!(!_.render.visible||_.parts.length===1)){for(E.moveTo(_.vertices[0].x,_.vertices[0].y),b=1;b<_.vertices.length;b++)E.lineTo(_.vertices[b].x,_.vertices[b].y);E.lineTo(_.vertices[0].x,_.vertices[0].y)}E.lineWidth=1,E.strokeStyle="rgba(255,255,255,0.2)",E.stroke()},n.vertexNumbers=function(x,y,S){var E=S,_,M,b;for(_=0;_<y.length;_++){var R=y[_].parts;for(b=R.length>1?1:0;b<R.length;b++){var L=R[b];for(M=0;M<L.vertices.length;M++)E.fillStyle="rgba(255,255,255,0.2)",E.fillText(_+"_"+M,L.position.x+(L.vertices[M].x-L.position.x)*.8,L.position.y+(L.vertices[M].y-L.position.y)*.8)}}},n.mousePosition=function(x,y,S){var E=S;E.fillStyle="rgba(255,255,255,0.8)",E.fillText(y.position.x+"  "+y.position.y,y.position.x+5,y.position.y-5)},n.bodyBounds=function(x,y,S){var E=S;x.engine;var _=x.options;E.beginPath();for(var M=0;M<y.length;M++){var b=y[M];if(b.render.visible)for(var R=y[M].parts,L=R.length>1?1:0;L<R.length;L++){var z=R[L];E.rect(z.bounds.min.x,z.bounds.min.y,z.bounds.max.x-z.bounds.min.x,z.bounds.max.y-z.bounds.min.y)}}_.wireframes?E.strokeStyle="rgba(255,255,255,0.08)":E.strokeStyle="rgba(0,0,0,0.1)",E.lineWidth=1,E.stroke()},n.bodyAxes=function(x,y,S){var E=S;x.engine;var _=x.options,M,b,R,L;for(E.beginPath(),b=0;b<y.length;b++){var z=y[b],I=z.parts;if(z.render.visible)if(_.showAxes)for(R=I.length>1?1:0;R<I.length;R++)for(M=I[R],L=0;L<M.axes.length;L++){var B=M.axes[L];E.moveTo(M.position.x,M.position.y),E.lineTo(M.position.x+B.x*20,M.position.y+B.y*20)}else for(R=I.length>1?1:0;R<I.length;R++)for(M=I[R],L=0;L<M.axes.length;L++)E.moveTo(M.position.x,M.position.y),E.lineTo((M.vertices[0].x+M.vertices[M.vertices.length-1].x)/2,(M.vertices[0].y+M.vertices[M.vertices.length-1].y)/2)}_.wireframes?(E.strokeStyle="indianred",E.lineWidth=1):(E.strokeStyle="rgba(255, 255, 255, 0.4)",E.globalCompositeOperation="overlay",E.lineWidth=2),E.stroke(),E.globalCompositeOperation="source-over"},n.bodyPositions=function(x,y,S){var E=S;x.engine;var _=x.options,M,b,R,L;for(E.beginPath(),R=0;R<y.length;R++)if(M=y[R],!!M.render.visible)for(L=0;L<M.parts.length;L++)b=M.parts[L],E.arc(b.position.x,b.position.y,3,0,2*Math.PI,!1),E.closePath();for(_.wireframes?E.fillStyle="indianred":E.fillStyle="rgba(0,0,0,0.5)",E.fill(),E.beginPath(),R=0;R<y.length;R++)M=y[R],M.render.visible&&(E.arc(M.positionPrev.x,M.positionPrev.y,2,0,2*Math.PI,!1),E.closePath());E.fillStyle="rgba(255,165,0,0.8)",E.fill()},n.bodyVelocity=function(x,y,S){var E=S;E.beginPath();for(var _=0;_<y.length;_++){var M=y[_];if(M.render.visible){var b=o.getVelocity(M);E.moveTo(M.position.x,M.position.y),E.lineTo(M.position.x+b.x,M.position.y+b.y)}}E.lineWidth=3,E.strokeStyle="cornflowerblue",E.stroke()},n.bodyIds=function(x,y,S){var E=S,_,M;for(_=0;_<y.length;_++)if(y[_].render.visible){var b=y[_].parts;for(M=b.length>1?1:0;M<b.length;M++){var R=b[M];E.font="12px Arial",E.fillStyle="rgba(255,255,255,0.5)",E.fillText(R.id,R.position.x+10,R.position.y-10)}}},n.collisions=function(x,y,S){var E=S,_=x.options,M,b,R,L;for(E.beginPath(),R=0;R<y.length;R++)if(M=y[R],!!M.isActive)for(b=M.collision,L=0;L<M.contactCount;L++){var z=M.contacts[L],I=z.vertex;E.rect(I.x-1.5,I.y-1.5,3.5,3.5)}for(_.wireframes?E.fillStyle="rgba(255,255,255,0.7)":E.fillStyle="orange",E.fill(),E.beginPath(),R=0;R<y.length;R++)if(M=y[R],!!M.isActive&&(b=M.collision,M.contactCount>0)){var B=M.contacts[0].vertex.x,U=M.contacts[0].vertex.y;M.contactCount===2&&(B=(M.contacts[0].vertex.x+M.contacts[1].vertex.x)/2,U=(M.contacts[0].vertex.y+M.contacts[1].vertex.y)/2),b.bodyB===b.supports[0].body||b.bodyA.isStatic===!0?E.moveTo(B-b.normal.x*8,U-b.normal.y*8):E.moveTo(B+b.normal.x*8,U+b.normal.y*8),E.lineTo(B,U)}_.wireframes?E.strokeStyle="rgba(255,165,0,0.7)":E.strokeStyle="orange",E.lineWidth=1,E.stroke()},n.separations=function(x,y,S){var E=S,_=x.options,M,b,R,L,z;for(E.beginPath(),z=0;z<y.length;z++)if(M=y[z],!!M.isActive){b=M.collision,R=b.bodyA,L=b.bodyB;var I=1;!L.isStatic&&!R.isStatic&&(I=.5),L.isStatic&&(I=0),E.moveTo(L.position.x,L.position.y),E.lineTo(L.position.x-b.penetration.x*I,L.position.y-b.penetration.y*I),I=1,!L.isStatic&&!R.isStatic&&(I=.5),R.isStatic&&(I=0),E.moveTo(R.position.x,R.position.y),E.lineTo(R.position.x+b.penetration.x*I,R.position.y+b.penetration.y*I)}_.wireframes?E.strokeStyle="rgba(255,165,0,0.5)":E.strokeStyle="orange",E.stroke()},n.inspector=function(x,y){x.engine;var S=x.selected,E=x.render,_=E.options,M;if(_.hasBounds){var b=E.bounds.max.x-E.bounds.min.x,R=E.bounds.max.y-E.bounds.min.y,L=b/E.options.width,z=R/E.options.height;y.scale(1/L,1/z),y.translate(-E.bounds.min.x,-E.bounds.min.y)}for(var I=0;I<S.length;I++){var B=S[I].data;switch(y.translate(.5,.5),y.lineWidth=1,y.strokeStyle="rgba(255,165,0,0.9)",y.setLineDash([1,2]),B.type){case"body":M=B.bounds,y.beginPath(),y.rect(Math.floor(M.min.x-3),Math.floor(M.min.y-3),Math.floor(M.max.x-M.min.x+6),Math.floor(M.max.y-M.min.y+6)),y.closePath(),y.stroke();break;case"constraint":var U=B.pointA;B.bodyA&&(U=B.pointB),y.beginPath(),y.arc(U.x,U.y,10,0,2*Math.PI),y.closePath(),y.stroke();break}y.setLineDash([]),y.translate(-.5,-.5)}x.selectStart!==null&&(y.translate(.5,.5),y.lineWidth=1,y.strokeStyle="rgba(255,165,0,0.6)",y.fillStyle="rgba(255,165,0,0.1)",M=x.selectBounds,y.beginPath(),y.rect(Math.floor(M.min.x),Math.floor(M.min.y),Math.floor(M.max.x-M.min.x),Math.floor(M.max.y-M.min.y)),y.closePath(),y.stroke(),y.fill(),y.translate(-.5,-.5)),_.hasBounds&&y.setTransform(1,0,0,1,0,0)};var g=function(x,y){var S=x.engine,E=x.timing,_=E.historySize,M=S.timing.timestamp;E.delta=y-E.lastTime||n._goodDelta,E.lastTime=y,E.timestampElapsed=M-E.lastTimestamp||0,E.lastTimestamp=M,E.deltaHistory.unshift(E.delta),E.deltaHistory.length=Math.min(E.deltaHistory.length,_),E.engineDeltaHistory.unshift(S.timing.lastDelta),E.engineDeltaHistory.length=Math.min(E.engineDeltaHistory.length,_),E.timestampElapsedHistory.unshift(E.timestampElapsed),E.timestampElapsedHistory.length=Math.min(E.timestampElapsedHistory.length,_),E.engineUpdatesHistory.unshift(S.timing.lastUpdatesPerFrame),E.engineUpdatesHistory.length=Math.min(E.engineUpdatesHistory.length,_),E.engineElapsedHistory.unshift(S.timing.lastElapsed),E.engineElapsedHistory.length=Math.min(E.engineElapsedHistory.length,_),E.elapsedHistory.unshift(E.lastElapsed),E.elapsedHistory.length=Math.min(E.elapsedHistory.length,_)},p=function(x){for(var y=0,S=0;S<x.length;S+=1)y+=x[S];return y/x.length||0},v=function(x,y){var S=document.createElement("canvas");return S.width=x,S.height=y,S.oncontextmenu=function(){return!1},S.onselectstart=function(){return!1},S},T=function(x){var y=x.getContext("2d"),S=window.devicePixelRatio||1,E=y.webkitBackingStorePixelRatio||y.mozBackingStorePixelRatio||y.msBackingStorePixelRatio||y.oBackingStorePixelRatio||y.backingStorePixelRatio||1;return S/E},w=function(x,y){var S=x.textures[y];return S||(S=x.textures[y]=new Image,S.src=y,S)},A=function(x,y){var S=y;/(jpg|gif|png)$/.test(y)&&(S="url("+y+")"),x.canvas.style.background=S,x.canvas.style.backgroundSize="contain",x.currentBackground=y}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(5),a=r(17),f=r(0);(function(){n._maxFrameDelta=1e3/15,n._frameDeltaFallback=1e3/60,n._timeBufferMargin=1.5,n._elapsedNextEstimate=1,n._smoothingLowerBound=.1,n._smoothingUpperBound=.9,n.create=function(c){var d={delta:16.666666666666668,frameDelta:null,frameDeltaSmoothing:!0,frameDeltaSnapping:!0,frameDeltaHistory:[],frameDeltaHistorySize:100,frameRequestId:null,timeBuffer:0,timeLastTick:null,maxUpdates:null,maxFrameTime:33.333333333333336,lastUpdatesDeferred:0,enabled:!0},h=f.extend(d,c);return h.fps=0,h},n.run=function(c,d){return c.timeBuffer=n._frameDeltaFallback,(function h(l){c.frameRequestId=n._onNextFrame(c,h),l&&c.enabled&&n.tick(c,d,l)})(),c},n.tick=function(c,d,h){var l=f.now(),m=c.delta,g=0,p=h-c.timeLastTick;if((!p||!c.timeLastTick||p>Math.max(n._maxFrameDelta,c.maxFrameTime))&&(p=c.frameDelta||n._frameDeltaFallback),c.frameDeltaSmoothing){c.frameDeltaHistory.push(p),c.frameDeltaHistory=c.frameDeltaHistory.slice(-c.frameDeltaHistorySize);var v=c.frameDeltaHistory.slice(0).sort(),T=c.frameDeltaHistory.slice(v.length*n._smoothingLowerBound,v.length*n._smoothingUpperBound),w=u(T);p=w||p}c.frameDeltaSnapping&&(p=1e3/Math.round(1e3/p)),c.frameDelta=p,c.timeLastTick=h,c.timeBuffer+=c.frameDelta,c.timeBuffer=f.clamp(c.timeBuffer,0,c.frameDelta+m*n._timeBufferMargin),c.lastUpdatesDeferred=0;var A=c.maxUpdates||Math.ceil(c.maxFrameTime/m),x={timestamp:d.timing.timestamp};o.trigger(c,"beforeTick",x),o.trigger(c,"tick",x);for(var y=f.now();m>0&&c.timeBuffer>=m*n._timeBufferMargin;){o.trigger(c,"beforeUpdate",x),a.update(d,m),o.trigger(c,"afterUpdate",x),c.timeBuffer-=m,g+=1;var S=f.now()-l,E=f.now()-y,_=S+n._elapsedNextEstimate*E/g;if(g>=A||_>c.maxFrameTime){c.lastUpdatesDeferred=Math.round(Math.max(0,c.timeBuffer/m-n._timeBufferMargin));break}}d.timing.lastUpdatesPerFrame=g,o.trigger(c,"afterTick",x),c.frameDeltaHistory.length>=100&&(c.lastUpdatesDeferred&&Math.round(c.frameDelta/m)>A?f.warnOnce("Matter.Runner: runner reached runner.maxUpdates, see docs."):c.lastUpdatesDeferred&&f.warnOnce("Matter.Runner: runner reached runner.maxFrameTime, see docs."),typeof c.isFixed<"u"&&f.warnOnce("Matter.Runner: runner.isFixed is now redundant, see docs."),(c.deltaMin||c.deltaMax)&&f.warnOnce("Matter.Runner: runner.deltaMin and runner.deltaMax were removed, see docs."),c.fps!==0&&f.warnOnce("Matter.Runner: runner.fps was replaced by runner.delta, see docs."))},n.stop=function(c){n._cancelNextFrame(c)},n._onNextFrame=function(c,d){if(typeof window<"u"&&window.requestAnimationFrame)c.frameRequestId=window.requestAnimationFrame(d);else throw new Error("Matter.Runner: missing required global window.requestAnimationFrame.");return c.frameRequestId},n._cancelNextFrame=function(c){if(typeof window<"u"&&window.cancelAnimationFrame)window.cancelAnimationFrame(c.frameRequestId);else throw new Error("Matter.Runner: missing required global window.cancelAnimationFrame.")};var u=function(c){for(var d=0,h=c.length,l=0;l<h;l+=1)d+=c[l];return d/h||0}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(8),a=r(0),f=a.deprecated;(function(){n.collides=function(u,c){return o.collides(u,c)},f(n,"collides","SAT.collides ➤ replaced by Collision.collides")})()}),(function(t,i,r){var n={};t.exports=n,r(1);var o=r(0);(function(){n.pathToVertices=function(a,f){typeof window<"u"&&!("SVGPathSeg"in window)&&o.warn("Svg.pathToVertices: SVGPathSeg not defined, a polyfill is required.");var u,c,d,h,l,m,g,p,v,T,w=[],A,x,y=0,S=0,E=0;f=f||15;var _=function(b,R,L){var z=L%2===1&&L>1;if(!v||b!=v.x||R!=v.y){v&&z?(A=v.x,x=v.y):(A=0,x=0);var I={x:A+b,y:x+R};(z||!v)&&(v=I),w.push(I),S=A+b,E=x+R}},M=function(b){var R=b.pathSegTypeAsLetter.toUpperCase();if(R!=="Z"){switch(R){case"M":case"L":case"T":case"C":case"S":case"Q":S=b.x,E=b.y;break;case"H":S=b.x;break;case"V":E=b.y;break}_(S,E,b.pathSegType)}};for(n._svgPathToAbsolute(a),d=a.getTotalLength(),m=[],u=0;u<a.pathSegList.numberOfItems;u+=1)m.push(a.pathSegList.getItem(u));for(g=m.concat();y<d;){if(T=a.getPathSegAtLength(y),l=m[T],l!=p){for(;g.length&&g[0]!=l;)M(g.shift());p=l}switch(l.pathSegTypeAsLetter.toUpperCase()){case"C":case"T":case"S":case"Q":case"A":h=a.getPointAtLength(y),_(h.x,h.y,0);break}y+=f}for(u=0,c=g.length;u<c;++u)M(g[u]);return w},n._svgPathToAbsolute=function(a){for(var f,u,c,d,h,l,m=a.pathSegList,g=0,p=0,v=m.numberOfItems,T=0;T<v;++T){var w=m.getItem(T),A=w.pathSegTypeAsLetter;if(/[MLHVCSQTA]/.test(A))"x"in w&&(g=w.x),"y"in w&&(p=w.y);else switch("x1"in w&&(c=g+w.x1),"x2"in w&&(h=g+w.x2),"y1"in w&&(d=p+w.y1),"y2"in w&&(l=p+w.y2),"x"in w&&(g+=w.x),"y"in w&&(p+=w.y),A){case"m":m.replaceItem(a.createSVGPathSegMovetoAbs(g,p),T);break;case"l":m.replaceItem(a.createSVGPathSegLinetoAbs(g,p),T);break;case"h":m.replaceItem(a.createSVGPathSegLinetoHorizontalAbs(g),T);break;case"v":m.replaceItem(a.createSVGPathSegLinetoVerticalAbs(p),T);break;case"c":m.replaceItem(a.createSVGPathSegCurvetoCubicAbs(g,p,c,d,h,l),T);break;case"s":m.replaceItem(a.createSVGPathSegCurvetoCubicSmoothAbs(g,p,h,l),T);break;case"q":m.replaceItem(a.createSVGPathSegCurvetoQuadraticAbs(g,p,c,d),T);break;case"t":m.replaceItem(a.createSVGPathSegCurvetoQuadraticSmoothAbs(g,p),T);break;case"a":m.replaceItem(a.createSVGPathSegArcAbs(g,p,w.r1,w.r2,w.angle,w.largeArcFlag,w.sweepFlag),T);break;case"z":case"Z":g=f,p=u;break}(A=="M"||A=="m")&&(f=g,u=p)}}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(6);r(0),(function(){n.create=o.create,n.add=o.add,n.remove=o.remove,n.clear=o.clear,n.addComposite=o.addComposite,n.addBody=o.addBody,n.addConstraint=o.addConstraint})()})])})})(Or)),Or.exports}var Bn=Km();const $m=Ym(Bn),{Bodies:sl,Composite:al,Engine:Zm}=$m,Vn=580,Ca=[{ammo:[2,1,1],towers:[[900,[[2,3]]]]},{ammo:[1,2,2],towers:[[962,[[3,4],[4,3]]]]},{ammo:[2,3,1],towers:[[725,[[2,3]]],[1010,[[4,4],[3,5]]]]},{ammo:[3,2,2,1],towers:[[704,[[5,4],[3,4]]],[1060,[[6,5],[4,5]]]]},{ammo:[2,3,1,3,2],towers:[[688,[[4,5]]],[1010,[[6,5],[5,4],[6,5]]]]}];function Jm(s){const e=Zm.create({positionIterations:10,velocityIterations:8}),t=[];al.add(e.world,sl.rectangle(600,Vn+50,2400,100,{isStatic:!0}));function i(r,n,o,a,f,u=!1){const c=sl.rectangle(r,n,o,a,{friction:.65,frictionAir:.012});al.add(e.world,c),t.push({body:c,hp:f,roof:u,start:n,fallen:!1})}for(const[r,n]of Ca[s].towers){let o=Vn;n.forEach((a,f)=>{a.forEach((u,c)=>i(r+(c-.5)*140,o-35,70,70,u)),i(r,o-98,224,56,0,f===n.length-1),o-=126})}return{engine:e,blocks:t}}function jm({body:s,start:e}){return s.position.y>e+32||Math.abs(s.angle)>.3}const Qm="/games/wobble-worlds/assets/breath-BGvU5wnl.webp",eg="/games/wobble-worlds/assets/valley-DwtrLu_T.webp",Jl=new Image;Jl.src=Qm;const tg=[[11,0,395,381],[438,0,377,381],[842,0,409,383],[24,429,358,353],[414,529,424,147],[867,428,365,355],[15,805,381,417],[443,794,335,432],[829,883,422,248]],Ns={x:337,y:442};function ng(s,e,t){const i=document.createElement("canvas");i.style.cssText="position:absolute;inset:0;width:100%;height:100%;background:center / 100% 100% no-repeat url("+eg+")",document.body.insertBefore(i,document.querySelector("nav"));const r=i.getContext("2d"),{blocks:n,engine:o}=Jm(s),a=Ca[s].ammo.slice();let f=0,u,c,d,h=0,l=-10,m=0,g=0,p=!1,v=1,T=0,w=0;const A=[],x=[];function y(U,N,F,W,V){const[Q,ie,ge,Se]=tg[U];r.drawImage(Jl,Q,ie,ge,Se,N-W/2,F-V/2,W,V)}function S(U,N,F,W,V="white"){r.font="1000 "+W+"px system-ui",r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.strokeStyle="#422044",r.lineWidth=W*.19,r.strokeText(String(U),N,F),r.fillStyle=V,r.fillText(String(U),N,F)}function E(U,N,F){r.save(),r.translate(U,N),r.scale(F,14);const W=r.createRadialGradient(0,0,0,0,0,1);W.addColorStop(0,"#32152488"),W.addColorStop(1,"#29162200"),r.fillStyle=W,r.fillRect(-1,-1,2,2),r.restore()}function _(U,N,F=!1){const W=F?["#ff3974","#27e2ff","#ffdb39","#ad67ff"]:["#ff6826","#ffce47","#fff7ad","#bb7032"];for(let V=0;V<32;V++)A.push({x:U,y:N,vx:Math.random()*490-245,vy:-Math.random()*480,life:.45+Math.random()*.42,size:3+Math.random()*8,color:W[V%4]})}function M(U){if(!d)return;const{x:N,y:F,power:W}=d;if(_(N,F),e(120,32),e(680,94,.045),U.hp&&(U.hp-=W,U.hp<=0)){_(N,F),Bn.Composite.remove(o.world,U.body),n.splice(n.indexOf(U),1),U.hp<0?d.power=-U.hp:d=void 0;return}Bn.Body.setVelocity(U.body,{x:1.6,y:-.45}),d=void 0}function b(U){if(h+=U,d){d.x+=d.vx*U,d.y+=d.vy*U+450*U*U,d.vy+=900*U;const N=n.find(F=>Bn.Query.point([F.body],d).length);N?M(N):(d.y>=Vn||d.x>1230)&&(_(d.x,d.y),e(155,47),d=void 0),d||(m=h+1.35)}Bn.Engine.update(o,U*1e3);for(const N of n)if(N.roof&&!N.fallen&&jm(N)){N.fallen=!0;const{x:F,y:W}=N.body.position;_(F,W,!0),x.push({x:F,y:W-70,age:0}),e(520,1150),e(720,1400,.14)}for(const N of x)N.age+=U;for(const N of A)N.x+=N.vx*U,N.y+=N.vy*U,N.vy+=900*U,N.life-=U;!g&&!d&&(p=n.every(N=>!N.roof||N.fallen),(p||!a.length&&h>m+.7)&&(c=u=void 0,g=h,p?[392,494,587,784].forEach((N,F)=>e(N,N,.12*F)):e(330,145)))}const R=U=>600+(U-(a.length-1)/2)*110;function L(U){return{x:(U.clientX-T)/v,y:(U.clientY-w)/v}}i.onpointerdown=U=>{if(!U.isPrimary||d)return;const N=L(U);if(g){h>g+.75&&Math.abs(N.x-600)<170&&Math.abs(N.y-342)<52&&t(p&&s===4?-1:0,p?s+1:s);return}if(!a.length)return;const F=a.findIndex((W,V)=>Math.hypot(N.x-R(V),N.y-639)<53);if(F>=0){f=F,e(420,650);return}h<m-.65||(i.setPointerCapture(U.pointerId),c=N,u=void 0)},i.onpointermove=U=>{if(!c||!U.isPrimary)return;const N=L(U),F=c.x-N.x,W=c.y-N.y;u=F>12?{x:Math.min(1120,F*5+260),y:Math.max(-910,Math.min(365,W*5))}:void 0},i.onpointercancel=()=>{c=u=void 0},i.onpointerup=U=>{U.isPrimary&&(u&&!g&&(d={...Ns,vx:u.x,vy:u.y,power:a.splice(f,1)[0]},l=h,f=0,e(110,680),e(230,52,.07)),c=u=void 0)};function z(){const U=Math.min(devicePixelRatio,2);(i.width!==Math.round(innerWidth*U)||i.height!==Math.round(innerHeight*U))&&(i.width=Math.round(innerWidth*U),i.height=Math.round(innerHeight*U)),v=Math.min(innerWidth/1200,innerHeight/700),T=(innerWidth-1200*v)/2,w=(innerHeight-700*v)*.83,r.setTransform(v*U,0,0,v*U,T*U,w*U),r.clearRect(-T/v,-w/v,innerWidth/v,innerHeight/v);for(const[F]of Ca[s].towers)E(F,Vn,170);E(219,Vn,148);const N=h-l<.39;y(N?2:u?1:0,219,461+Math.sin(h*4)*2,245,242);for(const F of n){const{position:W,angle:V}=F.body;r.save(),r.translate(W.x,W.y),r.rotate(V),F.hp?(y(3,0,0,72,72),S(F.hp,0,1,37)):(F.roof&&!F.fallen&&(y(6,-36,-98,142,146),y(7,63,-74-Math.abs(Math.sin(h*4))*6,78,101)),y(4,0,0,229,60)),r.restore()}for(const{x:F,y:W,age:V}of x){V<1.6&&(r.save(),r.translate(F-42-190*V,W-470*V+540*V*V),r.rotate(-V*6),y(6,0,0,142,146),r.restore());const Q=F+V*250,ie=Math.min(Vn-45,W-430*V+565*V*V)-Math.abs(Math.sin(V*12))*15;y(7,Q,ie,75,97)}if(u)for(let F=1;F<=264;F++){const W=F/120,V=Ns.x+u.x*W,Q=Ns.y+u.y*W+450*W*W;if(Q>Vn||V>1200)break;const ie=n.find(ge=>Bn.Query.point([ge.body],{x:V,y:Q}).length);if(!(!ie&&F%4!==0)&&(r.beginPath(),r.arc(V,Q,ie?11:5,0,Math.PI*2),r.fillStyle="white",r.fill(),r.strokeStyle="#4b3159aa",r.lineWidth=2,r.stroke(),ie)){const ge=a[f];if(ie.hp){const Se=Math.max(ge,ie.hp),q=Math.min(ge,ie.hp);S(`${Se} − ${q} = ${Se-q}`,V-90,Q-72,30,"#ffec82")}break}}d&&(r.save(),r.translate(d.x,d.y),r.rotate(Math.atan2(d.vy,d.vx)),y(8,-18,0,105,63),r.restore(),S(d.power,d.x,d.y,27));for(let F=A.length-1;F>=0;F--){const W=A[F];if(W.life<0){A.splice(F,1);continue}r.save(),r.translate(W.x,W.y),r.rotate(W.life*12),r.fillStyle=W.color,r.fillRect(0,0,W.size,W.size*1.35),r.restore()}if(S("Topple the flags!",600,(innerHeight*.06-w)/v,36),l<0&&!u){const F=["Pull back to breathe fire","Tap a fireball to choose","Try both towers","Pull down for a high arc",""][s];S(F,285,309,27)}a.forEach((F,W)=>{const V=R(W);r.beginPath(),r.arc(V,639,44,0,Math.PI*2),r.fillStyle=W===f?"#ffcd49":"#482044c9",r.fill(),r.strokeStyle=W===f?"#fffbd9":"#ffdea6",r.lineWidth=W===f?6:3,r.stroke(),y(8,V-5,637,85,54),S(F,V+4,640,35)}),g&&h>g+.75&&(p&&S(a.length?a.length+" left!":"All clear!",600,253,36,"#ffec82"),r.fillStyle="#54284b",r.beginPath(),r.roundRect(430,300,340,90,44),r.fill(),r.fillStyle="#ffcb42",r.beginPath(),r.roundRect(430,292,340,90,44),r.fill(),S(p?s===4?"Islands  ★":"Next castle  ›":"Try again  ↻",600,338,36))}let I=performance.now(),B=0;return{frame(U){for(B+=Math.min(.08,(U-I)/1e3),I=U;B>=1/120;)b(1/120),B-=1/120;z()},stop(){i.remove(),Bn.Engine.clear(o)}}}const ig=[[[4],[1,3]],[[6],[2,3,1]],[[4,5],[2,4,3]],[[7,5],[3,5,1,3]],[[6,8,4],[4,5,3,2,4]]];function rg(s,e){return e>s?null:s-e}const sg="/games/wobble-worlds/assets/lands-CaL_BfWp.webp";let Xn;const Ii=new ym({antialias:!0,alpha:!0}),Zn=Ii.domElement;document.body.prepend(Zn);const Kr=new Pl,Ut=new Xr(-7,7,5,-5,.1,100);Ut.position.z=30;const jl=new Bf("#fff1cb",2.2);jl.position.set(-5,9,6);Kr.add(jl,new Nf("#fffaff","#ffc3eb",1.8));const wi=Li(Kr),kr=Li(Kr);function Ql(){const s=innerWidth/innerHeight;Ut.top=Math.max(5,6.6/s),Ut.bottom=-Ut.top,Ut.right=Ut.top*s,Ut.left=-Ut.right,Ut.updateProjectionMatrix(),Ii.setPixelRatio(Math.min(devicePixelRatio,2)),Ii.setSize(innerWidth,innerHeight)}Ql();window.onresize=Ql;const $i=document.querySelector("header"),$r=document.querySelector("nav"),Fs=document.querySelector("footer");window.self!==window.top&&($r.style.left="108px");let kn;function yn(s,e,t=0){if(!kn)return;const i=kn.createOscillator(),r=kn.createGain(),n=kn.currentTime+t;i.type="triangle",i.frequency.setValueAtTime(s,n),i.frequency.exponentialRampToValueAtTime(e,n+.19),r.gain.setValueAtTime(.14,n),r.gain.exponentialRampToValueAtTime(.001,n+.31),i.connect(r).connect(kn.destination),i.start(n),i.stop(n+.32)}let Zr=-1,Gr=0,Zt=[],jt,qn=!1,ec=0;const ag=["#ff5647","#54d83e","#ed63ad","#32b9ff","#ffaf22"];function og(s,e,t,i=!1){const r=Li(wi,s,e);return Zt.push({g:r,x:s,y:e,n:t,target:i}),r}function tc(s){const{g:e,n:t,target:i}=s;e.clear();const r=Li(e);Cm(r,i?"rocket":"fuel",i?3.12:2.1),kl(e,t,i?.12:-.14)}let Yn;function Jn(s,e=s===1?Wm():s===2?Bm():0){if(Xn?.stop(),Xn=void 0,Zn.style.visibility=s===0||s===1?"hidden":"visible",Zr=s,Gr=e,qn=!1,jt=void 0,Yn=void 0,wi.scale.setScalar(1),wi.position.set(0,0,0),wi.clear(),kr.clear(),Zt=[],ec=performance.now(),$i.hidden=s>=0,$r.hidden=s<0,Fs.replaceChildren(),Fs.classList.toggle("top",s<3),s<0){document.body.style.background="",$i.style.transform="";return}document.body.style.background="url("+sg+") "+s%2*100+"% "+(s<2?0:100)+"% / 200.6% 200.6% no-repeat";for(let i=0;i<(s===1?Ai.length:s===2?Ti.length:5);i++){const r=document.createElement("i");i<=e&&(r.style.background="#ffce31"),Fs.append(r)}if(s===0||s===1){Xn=(s===0?ng:Xm)(e,yn,Jn);return}if(s===2){Xn=zm(e,yn,Jn,Ii);return}ig[e].forEach((i,r)=>i.forEach((n,o)=>{og((o-(i.length-1)/2)*Math.min(3.55,11.8/i.length),r===0?1.58:-2.12,n,!r)})),Zt.forEach(tc)}$r.children[0].addEventListener("click",()=>Jn(-1));$r.children[1].addEventListener("click",()=>Jn(Zr,Gr));function lg(s,e){for(let t=0;t<34;t++){const i=ba(kr,ag[t%5],s,e,4,.09,.16,.09,!0);i.userData={x:s,y:e,t:performance.now(),vx:Math.sin(t*12)*5,vy:Math.cos(t*31)*4+4}}}function nc(s,e,t){return Zt.filter(i=>i!==t).sort((i,r)=>Math.hypot(i.x-s,i.y-e)-Math.hypot(r.x-s,r.y-e)).find(i=>Math.hypot(i.x-s,i.y-e)<1.42)}function Ka(s){return[(2*s.clientX/innerWidth-1)*Ut.right,(1-2*s.clientY/innerHeight)*Ut.top]}Zn.onpointerdown=s=>{if(!(Xn||qn||jt||!s.isPrimary))if(kn??=new AudioContext,kn.resume(),Zr<0){const e=$i.getBoundingClientRect(),t=(s.clientX-e.left)/e.width,i=(s.clientY-e.top)/e.height;if(i<.15||i>1||t<.06||t>.94)return;const r=(t>.5?1:0)+(i>.53?2:0);$i.style.transformOrigin=t*100+"% "+i*100+"%",qn=!0,yn(250,780);const n=performance.now();Yn=o=>{const a=Math.min(1,(o-n)/400)**2;$i.style.transform="scale("+(1+a*1.25)+")",a===1&&Jn(r)}}else{const e=nc(...Ka(s));if(!e||e.target)return;jt=e,Zn.setPointerCapture(s.pointerId),yn(300,460)}};Zn.onpointermove=s=>{jt&&s.isPrimary&&jt.g.position.set(...Ka(s),3)};Zn.onpointercancel=()=>{jt=void 0};Zn.onpointerup=s=>{if(!jt||!s.isPrimary)return;const e=jt;jt=void 0;const t=nc(...Ka(s),e);if(!t?.target)return;const i=rg(t.n,e.n);qn=!0;const r=performance.now();if(i===null){e.g.position.set(e.x,e.y,0),yn(190,54),Yn=o=>{const a=Math.min(1,(o-r)/530);t.g.rotation.z=Math.sin(a*12)*.48*(1-a),a===1&&(qn=!1,Yn=void 0)};return}yn(180,420+i*44),Zt=Zt.filter(o=>o!==e),wi.remove(e.g),lg(t.x,t.y),i||(t.g.children[1].visible=!1,t.g.getObjectByName("shadow").visible=!1,ba(t.g,"#ff7623",0,-1.61,0,.39,.87,.3),ba(t.g,"#ffe850",0,-1.45,.16,.29,.62,.27)),t.n=i,i?tc(t):yn(100,38);const n=Zt.every(o=>o.target);n&&[392,494,587,784].forEach((o,a)=>yn(o,o,a*.13)),Yn=o=>{const a=Math.min(1,(o-r)/570);i?t.g.scale.setScalar(1+Math.sin(a*Math.PI)*.32):t.g.position.y=t.y+a*a*12,a===1&&(i||(wi.remove(t.g),Zt=Zt.filter(f=>f!==t)),n?o-r>1100&&Jn(Gr===4?-1:Zr,Gr+1):(qn=!1,Yn=void 0))}};Jn(-1);Ii.setAnimationLoop(()=>{const s=performance.now();if(Xn){Xn.frame(s);return}for(const e of Zt)e===jt||qn||(e.g.position.set(e.x,e.y+.065*Math.sin(s*.003+e.x),0),e.g.scale.setScalar(Math.min(1,(s-ec)/240)));for(const e of[...kr.children]){const{x:t,y:i,vx:r,vy:n,t:o}=e.userData,a=(s-o)/1e3;e.position.set(t+r*a,i+n*a-10*a*a,4),e.rotation.z=a*9,a>.8&&kr.remove(e)}Ii.render(Kr,Ut),Yn?.(s)});
