(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const n of r)if(n.type==="childList")for(const o of n.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const n={};return r.integrity&&(n.integrity=r.integrity),r.referrerPolicy&&(n.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?n.credentials="include":r.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(r){if(r.ep)return;r.ep=!0;const n=t(r);fetch(r.href,n)}})();function Ll(s,e,t,i,r,n){const o=document.createElement("dialog");o.className="ponds",o.innerHTML='<form method="dialog"><button aria-label="Close">×</button></form><strong></strong><section></section>',o.querySelector("strong").textContent="Choose a "+s.toLowerCase(),t===8&&(o.querySelector("section").style.gridTemplateColumns="repeat(4,1fr)");for(let c=0;c<t;c++){const u=document.createElement("button");u.textContent=String(c+1),c===e&&u.setAttribute("aria-current","true"),u.onclick=()=>i(c),o.querySelector("section").append(u)}document.body.append(o);const a=document.createElement("button");return a.className="choose",a.textContent=s+" "+(e+1)+" ▾",a.onclick=()=>{r(),o.showModal()},document.body.append(a),{get open(){return o.open},remove(){o.remove(),a.remove()}}}const Wa="180",wc=0,po=1,Rc=2,Il=1,Cc=2,fn=3,Dn=0,Tt=1,Vt=2,Rn=0,bi=1,mo=2,go=3,vo=4,Pc=5,Yn=100,Dc=101,Lc=102,Ic=103,Uc=104,Fc=200,Nc=201,Oc=202,Bc=203,Zs=204,Js=205,zc=206,Hc=207,kc=208,Vc=209,Gc=210,Wc=211,Xc=212,Yc=213,qc=214,js=0,Qs=1,ea=2,Di=3,ta=4,na=5,ia=6,ra=7,Ul=0,Kc=1,$c=2,Cn=0,Zc=1,Jc=2,jc=3,Qc=4,ef=5,tf=6,nf=7,Fl=300,Li=301,Ii=302,sa=303,aa=304,ns=306,oa=1e3,Jn=1001,la=1002,Wt=1003,rf=1004,xr=1005,jt=1006,ls=1007,jn=1008,pn=1009,Nl=1010,Ol=1011,sr=1012,Xa=1013,ti=1014,hn=1015,ur=1016,Ya=1017,qa=1018,ar=1020,Bl=35902,zl=35899,Hl=1021,kl=1022,Gt=1023,or=1026,lr=1027,Vl=1028,Ka=1029,Gl=1030,$a=1031,Za=1033,Wr=33776,Xr=33777,Yr=33778,qr=33779,ca=35840,fa=35841,ua=35842,ha=35843,da=36196,pa=37492,ma=37496,ga=37808,va=37809,xa=37810,_a=37811,Ma=37812,Sa=37813,ya=37814,Ea=37815,Ta=37816,Aa=37817,ba=37818,wa=37819,Ra=37820,Ca=37821,Pa=36492,Da=36494,La=36495,Ia=36283,Ua=36284,Fa=36285,Na=36286,sf=3200,af=3201,of=0,lf=1,Tn="",Et="srgb",Ui="srgb-linear",Jr="linear",it="srgb",ri=7680,xo=519,cf=512,ff=513,uf=514,Wl=515,hf=516,df=517,pf=518,mf=519,Oa=35044,_o="300 es",Qt=2e3,jr=2001;class Oi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const n=r.indexOf(t);n!==-1&&r.splice(n,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let n=0,o=r.length;n<o;n++)r[n].call(this,e);e.target=null}}}const gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cs=Math.PI/180,Ba=180/Math.PI;function Pn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gt[s&255]+gt[s>>8&255]+gt[s>>16&255]+gt[s>>24&255]+"-"+gt[e&255]+gt[e>>8&255]+"-"+gt[e>>16&15|64]+gt[e>>24&255]+"-"+gt[t&63|128]+gt[t>>8&255]+"-"+gt[t>>16&255]+gt[t>>24&255]+gt[i&255]+gt[i>>8&255]+gt[i>>16&255]+gt[i>>24&255]).toLowerCase()}function Ke(s,e,t){return Math.max(e,Math.min(t,s))}function gf(s,e){return(s%e+e)%e}function fs(s,e,t){return(1-t)*s+t*e}function Jt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function rt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class qe{constructor(e=0,t=0){qe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),n=this.x-e.x,o=this.y-e.y;return this.x=n*i-o*r+e.x,this.y=n*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class hr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,n,o,a){let c=i[r+0],u=i[r+1],f=i[r+2],d=i[r+3];const h=n[o+0],l=n[o+1],m=n[o+2],g=n[o+3];if(a===0){e[t+0]=c,e[t+1]=u,e[t+2]=f,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=l,e[t+2]=m,e[t+3]=g;return}if(d!==g||c!==h||u!==l||f!==m){let p=1-a;const v=c*h+u*l+f*m+d*g,A=v>=0?1:-1,b=1-v*v;if(b>Number.EPSILON){const x=Math.sqrt(b),y=Math.atan2(x,v*A);p=Math.sin(p*y)/x,a=Math.sin(a*y)/x}const T=a*A;if(c=c*p+h*T,u=u*p+l*T,f=f*p+m*T,d=d*p+g*T,p===1-a){const x=1/Math.sqrt(c*c+u*u+f*f+d*d);c*=x,u*=x,f*=x,d*=x}}e[t]=c,e[t+1]=u,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,n,o){const a=i[r],c=i[r+1],u=i[r+2],f=i[r+3],d=n[o],h=n[o+1],l=n[o+2],m=n[o+3];return e[t]=a*m+f*d+c*l-u*h,e[t+1]=c*m+f*h+u*d-a*l,e[t+2]=u*m+f*l+a*h-c*d,e[t+3]=f*m-a*d-c*h-u*l,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,n=e._z,o=e._order,a=Math.cos,c=Math.sin,u=a(i/2),f=a(r/2),d=a(n/2),h=c(i/2),l=c(r/2),m=c(n/2);switch(o){case"XYZ":this._x=h*f*d+u*l*m,this._y=u*l*d-h*f*m,this._z=u*f*m+h*l*d,this._w=u*f*d-h*l*m;break;case"YXZ":this._x=h*f*d+u*l*m,this._y=u*l*d-h*f*m,this._z=u*f*m-h*l*d,this._w=u*f*d+h*l*m;break;case"ZXY":this._x=h*f*d-u*l*m,this._y=u*l*d+h*f*m,this._z=u*f*m+h*l*d,this._w=u*f*d-h*l*m;break;case"ZYX":this._x=h*f*d-u*l*m,this._y=u*l*d+h*f*m,this._z=u*f*m-h*l*d,this._w=u*f*d+h*l*m;break;case"YZX":this._x=h*f*d+u*l*m,this._y=u*l*d+h*f*m,this._z=u*f*m-h*l*d,this._w=u*f*d-h*l*m;break;case"XZY":this._x=h*f*d-u*l*m,this._y=u*l*d-h*f*m,this._z=u*f*m+h*l*d,this._w=u*f*d+h*l*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],n=t[8],o=t[1],a=t[5],c=t[9],u=t[2],f=t[6],d=t[10],h=i+a+d;if(h>0){const l=.5/Math.sqrt(h+1);this._w=.25/l,this._x=(f-c)*l,this._y=(n-u)*l,this._z=(o-r)*l}else if(i>a&&i>d){const l=2*Math.sqrt(1+i-a-d);this._w=(f-c)/l,this._x=.25*l,this._y=(r+o)/l,this._z=(n+u)/l}else if(a>d){const l=2*Math.sqrt(1+a-i-d);this._w=(n-u)/l,this._x=(r+o)/l,this._y=.25*l,this._z=(c+f)/l}else{const l=2*Math.sqrt(1+d-i-a);this._w=(o-r)/l,this._x=(n+u)/l,this._y=(c+f)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,n=e._z,o=e._w,a=t._x,c=t._y,u=t._z,f=t._w;return this._x=i*f+o*a+r*u-n*c,this._y=r*f+o*c+n*a-i*u,this._z=n*f+o*u+i*c-r*a,this._w=o*f-i*a-r*c-n*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,n=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+n*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=n,this;const c=1-a*a;if(c<=Number.EPSILON){const l=1-t;return this._w=l*o+t*this._w,this._x=l*i+t*this._x,this._y=l*r+t*this._y,this._z=l*n+t*this._z,this.normalize(),this}const u=Math.sqrt(c),f=Math.atan2(u,a),d=Math.sin((1-t)*f)/u,h=Math.sin(t*f)/u;return this._w=o*d+this._w*h,this._x=i*d+this._x*h,this._y=r*d+this._y*h,this._z=n*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(e=0,t=0,i=0){q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6]*r,this.y=n[1]*t+n[4]*i+n[7]*r,this.z=n[2]*t+n[5]*i+n[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,n=e.elements,o=1/(n[3]*t+n[7]*i+n[11]*r+n[15]);return this.x=(n[0]*t+n[4]*i+n[8]*r+n[12])*o,this.y=(n[1]*t+n[5]*i+n[9]*r+n[13])*o,this.z=(n[2]*t+n[6]*i+n[10]*r+n[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,n=e.x,o=e.y,a=e.z,c=e.w,u=2*(o*r-a*i),f=2*(a*t-n*r),d=2*(n*i-o*t);return this.x=t+c*u+o*d-a*f,this.y=i+c*f+a*u-n*d,this.z=r+c*d+n*f-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*r,this.y=n[1]*t+n[5]*i+n[9]*r,this.z=n[2]*t+n[6]*i+n[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,n=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-n*a,this.y=n*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return us.copy(this).projectOnVector(e),this.sub(us)}reflect(e){return this.sub(us.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const us=new q,Mo=new hr;class Ge{constructor(e,t,i,r,n,o,a,c,u){Ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,n,o,a,c,u)}set(e,t,i,r,n,o,a,c,u){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=n,f[5]=c,f[6]=i,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,n=this.elements,o=i[0],a=i[3],c=i[6],u=i[1],f=i[4],d=i[7],h=i[2],l=i[5],m=i[8],g=r[0],p=r[3],v=r[6],A=r[1],b=r[4],T=r[7],x=r[2],y=r[5],S=r[8];return n[0]=o*g+a*A+c*x,n[3]=o*p+a*b+c*y,n[6]=o*v+a*T+c*S,n[1]=u*g+f*A+d*x,n[4]=u*p+f*b+d*y,n[7]=u*v+f*T+d*S,n[2]=h*g+l*A+m*x,n[5]=h*p+l*b+m*y,n[8]=h*v+l*T+m*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],o=e[4],a=e[5],c=e[6],u=e[7],f=e[8];return t*o*f-t*a*u-i*n*f+i*a*c+r*n*u-r*o*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],o=e[4],a=e[5],c=e[6],u=e[7],f=e[8],d=f*o-a*u,h=a*c-f*n,l=u*n-o*c,m=t*d+i*h+r*l;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/m;return e[0]=d*g,e[1]=(r*u-f*i)*g,e[2]=(a*i-r*o)*g,e[3]=h*g,e[4]=(f*t-r*c)*g,e[5]=(r*n-a*t)*g,e[6]=l*g,e[7]=(i*c-u*t)*g,e[8]=(o*t-i*n)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,n,o,a){const c=Math.cos(n),u=Math.sin(n);return this.set(i*c,i*u,-i*(c*o+u*a)+o+e,-r*u,r*c,-r*(-u*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(hs.makeScale(e,t)),this}rotate(e){return this.premultiply(hs.makeRotation(-e)),this}translate(e,t){return this.premultiply(hs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const hs=new Ge;function Xl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function cr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function vf(){const s=cr("canvas");return s.style.display="block",s}const So={};function fr(s){s in So||(So[s]=!0,console.warn(s))}function xf(s,e,t){return new Promise(function(i,r){function n(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:r();break;case s.TIMEOUT_EXPIRED:setTimeout(n,t);break;default:i()}}setTimeout(n,t)})}const yo=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eo=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _f(){const s={enabled:!0,workingColorSpace:Ui,spaces:{},convert:function(r,n,o){return this.enabled===!1||n===o||!n||!o||(this.spaces[n].transfer===it&&(r.r=dn(r.r),r.g=dn(r.g),r.b=dn(r.b)),this.spaces[n].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[n].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===it&&(r.r=wi(r.r),r.g=wi(r.g),r.b=wi(r.b))),r},workingToColorSpace:function(r,n){return this.convert(r,this.workingColorSpace,n)},colorSpaceToWorking:function(r,n){return this.convert(r,n,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Tn?Jr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,n=this.workingColorSpace){return r.fromArray(this.spaces[n].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,n,o){return r.copy(this.spaces[n].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,n){return fr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(r,n)},toWorkingColorSpace:function(r,n){return fr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(r,n)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ui]:{primaries:e,whitePoint:i,transfer:Jr,toXYZ:yo,fromXYZ:Eo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:i,transfer:it,toXYZ:yo,fromXYZ:Eo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),s}const je=_f();function dn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function wi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let si;class Mf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{si===void 0&&(si=cr("canvas")),si.width=e.width,si.height=e.height;const r=si.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=si}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=cr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),n=r.data;for(let o=0;o<n.length;o++)n[o]=dn(n[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(dn(t[i]/255)*255):t[i]=dn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Sf=0;class Ja{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Pn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let n;if(Array.isArray(r)){n=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?n.push(ds(r[o].image)):n.push(ds(r[o]))}else n=ds(r);i.url=n}return t||(e.images[this.uuid]=i),i}}function ds(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Mf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yf=0;const ps=new q;class xt extends Oi{constructor(e=xt.DEFAULT_IMAGE,t=xt.DEFAULT_MAPPING,i=Jn,r=Jn,n=jt,o=jn,a=Gt,c=pn,u=xt.DEFAULT_ANISOTROPY,f=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Pn(),this.name="",this.source=new Ja(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=n,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ps).x}get height(){return this.source.getSize(ps).y}get depth(){return this.source.getSize(ps).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oa:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case la:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oa:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case la:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}xt.DEFAULT_IMAGE=null;xt.DEFAULT_MAPPING=Fl;xt.DEFAULT_ANISOTROPY=1;class ft{constructor(e=0,t=0,i=0,r=1){ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,n=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*n,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*n,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*n,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,n;const c=e.elements,u=c[0],f=c[4],d=c[8],h=c[1],l=c[5],m=c[9],g=c[2],p=c[6],v=c[10];if(Math.abs(f-h)<.01&&Math.abs(d-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+g)<.1&&Math.abs(m+p)<.1&&Math.abs(u+l+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(u+1)/2,T=(l+1)/2,x=(v+1)/2,y=(f+h)/4,S=(d+g)/4,E=(m+p)/4;return b>T&&b>x?b<.01?(i=0,r=.707106781,n=.707106781):(i=Math.sqrt(b),r=y/i,n=S/i):T>x?T<.01?(i=.707106781,r=0,n=.707106781):(r=Math.sqrt(T),i=y/r,n=E/r):x<.01?(i=.707106781,r=.707106781,n=0):(n=Math.sqrt(x),i=S/n,r=E/n),this.set(i,r,n,t),this}let A=Math.sqrt((p-m)*(p-m)+(d-g)*(d-g)+(h-f)*(h-f));return Math.abs(A)<.001&&(A=1),this.x=(p-m)/A,this.y=(d-g)/A,this.z=(h-f)/A,this.w=Math.acos((u+l+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ef extends Oi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);const r={width:e,height:t,depth:i.depth},n=new xt(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=n.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,n=this.textures.length;r<n;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ja(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ni extends Ef{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Yl extends xt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tf extends xt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dr{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Nt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Nt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Nt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const n=i.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=n.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Nt):Nt.fromBufferAttribute(n,o),Nt.applyMatrix4(e.matrixWorld),this.expandByPoint(Nt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_r.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_r.copy(i.boundingBox)),_r.applyMatrix4(e.matrixWorld),this.union(_r)}const r=e.children;for(let n=0,o=r.length;n<o;n++)this.expandByObject(r[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nt),Nt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vi),Mr.subVectors(this.max,Vi),ai.subVectors(e.a,Vi),oi.subVectors(e.b,Vi),li.subVectors(e.c,Vi),vn.subVectors(oi,ai),xn.subVectors(li,oi),Fn.subVectors(ai,li);let t=[0,-vn.z,vn.y,0,-xn.z,xn.y,0,-Fn.z,Fn.y,vn.z,0,-vn.x,xn.z,0,-xn.x,Fn.z,0,-Fn.x,-vn.y,vn.x,0,-xn.y,xn.x,0,-Fn.y,Fn.x,0];return!ms(t,ai,oi,li,Mr)||(t=[1,0,0,0,1,0,0,0,1],!ms(t,ai,oi,li,Mr))?!1:(Sr.crossVectors(vn,xn),t=[Sr.x,Sr.y,Sr.z],ms(t,ai,oi,li,Mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const nn=[new q,new q,new q,new q,new q,new q,new q,new q],Nt=new q,_r=new dr,ai=new q,oi=new q,li=new q,vn=new q,xn=new q,Fn=new q,Vi=new q,Mr=new q,Sr=new q,Nn=new q;function ms(s,e,t,i,r){for(let n=0,o=s.length-3;n<=o;n+=3){Nn.fromArray(s,n);const a=r.x*Math.abs(Nn.x)+r.y*Math.abs(Nn.y)+r.z*Math.abs(Nn.z),c=e.dot(Nn),u=t.dot(Nn),f=i.dot(Nn);if(Math.max(-Math.max(c,u,f),Math.min(c,u,f))>a)return!1}return!0}const Af=new dr,Gi=new q,gs=new q;class ja{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Af.setFromPoints(e).getCenter(i);let r=0;for(let n=0,o=e.length;n<o;n++)r=Math.max(r,i.distanceToSquared(e[n]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gi.subVectors(e,this.center);const t=Gi.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Gi,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gi.copy(e.center).add(gs)),this.expandByPoint(Gi.copy(e.center).sub(gs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const rn=new q,vs=new q,yr=new q,_n=new q,xs=new q,Er=new q,_s=new q;class bf{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=rn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rn.copy(this.origin).addScaledVector(this.direction,t),rn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){vs.copy(e).add(t).multiplyScalar(.5),yr.copy(t).sub(e).normalize(),_n.copy(this.origin).sub(vs);const n=e.distanceTo(t)*.5,o=-this.direction.dot(yr),a=_n.dot(this.direction),c=-_n.dot(yr),u=_n.lengthSq(),f=Math.abs(1-o*o);let d,h,l,m;if(f>0)if(d=o*c-a,h=o*a-c,m=n*f,d>=0)if(h>=-m)if(h<=m){const g=1/f;d*=g,h*=g,l=d*(d+o*h+2*a)+h*(o*d+h+2*c)+u}else h=n,d=Math.max(0,-(o*h+a)),l=-d*d+h*(h+2*c)+u;else h=-n,d=Math.max(0,-(o*h+a)),l=-d*d+h*(h+2*c)+u;else h<=-m?(d=Math.max(0,-(-o*n+a)),h=d>0?-n:Math.min(Math.max(-n,-c),n),l=-d*d+h*(h+2*c)+u):h<=m?(d=0,h=Math.min(Math.max(-n,-c),n),l=h*(h+2*c)+u):(d=Math.max(0,-(o*n+a)),h=d>0?n:Math.min(Math.max(-n,-c),n),l=-d*d+h*(h+2*c)+u);else h=o>0?-n:n,d=Math.max(0,-(o*h+a)),l=-d*d+h*(h+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(vs).addScaledVector(yr,h),l}intersectSphere(e,t){rn.subVectors(e.center,this.origin);const i=rn.dot(this.direction),r=rn.dot(rn)-i*i,n=e.radius*e.radius;if(r>n)return null;const o=Math.sqrt(n-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,n,o,a,c;const u=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),f>=0?(n=(e.min.y-h.y)*f,o=(e.max.y-h.y)*f):(n=(e.max.y-h.y)*f,o=(e.min.y-h.y)*f),i>o||n>r||((n>i||isNaN(i))&&(i=n),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,rn)!==null}intersectTriangle(e,t,i,r,n){xs.subVectors(t,e),Er.subVectors(i,e),_s.crossVectors(xs,Er);let o=this.direction.dot(_s),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_n.subVectors(this.origin,e);const c=a*this.direction.dot(Er.crossVectors(_n,Er));if(c<0)return null;const u=a*this.direction.dot(xs.cross(_n));if(u<0||c+u>o)return null;const f=-a*_n.dot(_s);return f<0?null:this.at(f/o,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ht{constructor(e,t,i,r,n,o,a,c,u,f,d,h,l,m,g,p){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,n,o,a,c,u,f,d,h,l,m,g,p)}set(e,t,i,r,n,o,a,c,u,f,d,h,l,m,g,p){const v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=r,v[1]=n,v[5]=o,v[9]=a,v[13]=c,v[2]=u,v[6]=f,v[10]=d,v[14]=h,v[3]=l,v[7]=m,v[11]=g,v[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/ci.setFromMatrixColumn(e,0).length(),n=1/ci.setFromMatrixColumn(e,1).length(),o=1/ci.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*n,t[5]=i[5]*n,t[6]=i[6]*n,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,n=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),u=Math.sin(r),f=Math.cos(n),d=Math.sin(n);if(e.order==="XYZ"){const h=o*f,l=o*d,m=a*f,g=a*d;t[0]=c*f,t[4]=-c*d,t[8]=u,t[1]=l+m*u,t[5]=h-g*u,t[9]=-a*c,t[2]=g-h*u,t[6]=m+l*u,t[10]=o*c}else if(e.order==="YXZ"){const h=c*f,l=c*d,m=u*f,g=u*d;t[0]=h+g*a,t[4]=m*a-l,t[8]=o*u,t[1]=o*d,t[5]=o*f,t[9]=-a,t[2]=l*a-m,t[6]=g+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*f,l=c*d,m=u*f,g=u*d;t[0]=h-g*a,t[4]=-o*d,t[8]=m+l*a,t[1]=l+m*a,t[5]=o*f,t[9]=g-h*a,t[2]=-o*u,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*f,l=o*d,m=a*f,g=a*d;t[0]=c*f,t[4]=m*u-l,t[8]=h*u+g,t[1]=c*d,t[5]=g*u+h,t[9]=l*u-m,t[2]=-u,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,l=o*u,m=a*c,g=a*u;t[0]=c*f,t[4]=g-h*d,t[8]=m*d+l,t[1]=d,t[5]=o*f,t[9]=-a*f,t[2]=-u*f,t[6]=l*d+m,t[10]=h-g*d}else if(e.order==="XZY"){const h=o*c,l=o*u,m=a*c,g=a*u;t[0]=c*f,t[4]=-d,t[8]=u*f,t[1]=h*d+g,t[5]=o*f,t[9]=l*d-m,t[2]=m*d-l,t[6]=a*f,t[10]=g*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wf,e,Rf)}lookAt(e,t,i){const r=this.elements;return Rt.subVectors(e,t),Rt.lengthSq()===0&&(Rt.z=1),Rt.normalize(),Mn.crossVectors(i,Rt),Mn.lengthSq()===0&&(Math.abs(i.z)===1?Rt.x+=1e-4:Rt.z+=1e-4,Rt.normalize(),Mn.crossVectors(i,Rt)),Mn.normalize(),Tr.crossVectors(Rt,Mn),r[0]=Mn.x,r[4]=Tr.x,r[8]=Rt.x,r[1]=Mn.y,r[5]=Tr.y,r[9]=Rt.y,r[2]=Mn.z,r[6]=Tr.z,r[10]=Rt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,n=this.elements,o=i[0],a=i[4],c=i[8],u=i[12],f=i[1],d=i[5],h=i[9],l=i[13],m=i[2],g=i[6],p=i[10],v=i[14],A=i[3],b=i[7],T=i[11],x=i[15],y=r[0],S=r[4],E=r[8],_=r[12],M=r[1],w=r[5],R=r[9],L=r[13],H=r[2],U=r[6],z=r[10],N=r[14],F=r[3],O=r[7],V=r[11],k=r[15];return n[0]=o*y+a*M+c*H+u*F,n[4]=o*S+a*w+c*U+u*O,n[8]=o*E+a*R+c*z+u*V,n[12]=o*_+a*L+c*N+u*k,n[1]=f*y+d*M+h*H+l*F,n[5]=f*S+d*w+h*U+l*O,n[9]=f*E+d*R+h*z+l*V,n[13]=f*_+d*L+h*N+l*k,n[2]=m*y+g*M+p*H+v*F,n[6]=m*S+g*w+p*U+v*O,n[10]=m*E+g*R+p*z+v*V,n[14]=m*_+g*L+p*N+v*k,n[3]=A*y+b*M+T*H+x*F,n[7]=A*S+b*w+T*U+x*O,n[11]=A*E+b*R+T*z+x*V,n[15]=A*_+b*L+T*N+x*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],n=e[12],o=e[1],a=e[5],c=e[9],u=e[13],f=e[2],d=e[6],h=e[10],l=e[14],m=e[3],g=e[7],p=e[11],v=e[15];return m*(+n*c*d-r*u*d-n*a*h+i*u*h+r*a*l-i*c*l)+g*(+t*c*l-t*u*h+n*o*h-r*o*l+r*u*f-n*c*f)+p*(+t*u*d-t*a*l-n*o*d+i*o*l+n*a*f-i*u*f)+v*(-r*a*f-t*c*d+t*a*h+r*o*d-i*o*h+i*c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],o=e[4],a=e[5],c=e[6],u=e[7],f=e[8],d=e[9],h=e[10],l=e[11],m=e[12],g=e[13],p=e[14],v=e[15],A=d*p*u-g*h*u+g*c*l-a*p*l-d*c*v+a*h*v,b=m*h*u-f*p*u-m*c*l+o*p*l+f*c*v-o*h*v,T=f*g*u-m*d*u+m*a*l-o*g*l-f*a*v+o*d*v,x=m*d*c-f*g*c-m*a*h+o*g*h+f*a*p-o*d*p,y=t*A+i*b+r*T+n*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/y;return e[0]=A*S,e[1]=(g*h*n-d*p*n-g*r*l+i*p*l+d*r*v-i*h*v)*S,e[2]=(a*p*n-g*c*n+g*r*u-i*p*u-a*r*v+i*c*v)*S,e[3]=(d*c*n-a*h*n-d*r*u+i*h*u+a*r*l-i*c*l)*S,e[4]=b*S,e[5]=(f*p*n-m*h*n+m*r*l-t*p*l-f*r*v+t*h*v)*S,e[6]=(m*c*n-o*p*n-m*r*u+t*p*u+o*r*v-t*c*v)*S,e[7]=(o*h*n-f*c*n+f*r*u-t*h*u-o*r*l+t*c*l)*S,e[8]=T*S,e[9]=(m*d*n-f*g*n-m*i*l+t*g*l+f*i*v-t*d*v)*S,e[10]=(o*g*n-m*a*n+m*i*u-t*g*u-o*i*v+t*a*v)*S,e[11]=(f*a*n-o*d*n-f*i*u+t*d*u+o*i*l-t*a*l)*S,e[12]=x*S,e[13]=(f*g*r-m*d*r+m*i*h-t*g*h-f*i*p+t*d*p)*S,e[14]=(m*a*r-o*g*r-m*i*c+t*g*c+o*i*p-t*a*p)*S,e[15]=(o*d*r-f*a*r+f*i*c-t*d*c-o*i*h+t*a*h)*S,this}scale(e){const t=this.elements,i=e.x,r=e.y,n=e.z;return t[0]*=i,t[4]*=r,t[8]*=n,t[1]*=i,t[5]*=r,t[9]*=n,t[2]*=i,t[6]*=r,t[10]*=n,t[3]*=i,t[7]*=r,t[11]*=n,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),n=1-i,o=e.x,a=e.y,c=e.z,u=n*o,f=n*a;return this.set(u*o+i,u*a-r*c,u*c+r*a,0,u*a+r*c,f*a+i,f*c-r*o,0,u*c-r*a,f*c+r*o,n*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,n,o){return this.set(1,i,n,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,n=t._x,o=t._y,a=t._z,c=t._w,u=n+n,f=o+o,d=a+a,h=n*u,l=n*f,m=n*d,g=o*f,p=o*d,v=a*d,A=c*u,b=c*f,T=c*d,x=i.x,y=i.y,S=i.z;return r[0]=(1-(g+v))*x,r[1]=(l+T)*x,r[2]=(m-b)*x,r[3]=0,r[4]=(l-T)*y,r[5]=(1-(h+v))*y,r[6]=(p+A)*y,r[7]=0,r[8]=(m+b)*S,r[9]=(p-A)*S,r[10]=(1-(h+g))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let n=ci.set(r[0],r[1],r[2]).length();const o=ci.set(r[4],r[5],r[6]).length(),a=ci.set(r[8],r[9],r[10]).length();this.determinant()<0&&(n=-n),e.x=r[12],e.y=r[13],e.z=r[14],Ot.copy(this);const u=1/n,f=1/o,d=1/a;return Ot.elements[0]*=u,Ot.elements[1]*=u,Ot.elements[2]*=u,Ot.elements[4]*=f,Ot.elements[5]*=f,Ot.elements[6]*=f,Ot.elements[8]*=d,Ot.elements[9]*=d,Ot.elements[10]*=d,t.setFromRotationMatrix(Ot),i.x=n,i.y=o,i.z=a,this}makePerspective(e,t,i,r,n,o,a=Qt,c=!1){const u=this.elements,f=2*n/(t-e),d=2*n/(i-r),h=(t+e)/(t-e),l=(i+r)/(i-r);let m,g;if(c)m=n/(o-n),g=o*n/(o-n);else if(a===Qt)m=-(o+n)/(o-n),g=-2*o*n/(o-n);else if(a===jr)m=-o/(o-n),g=-o*n/(o-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=d,u[9]=l,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=g,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,n,o,a=Qt,c=!1){const u=this.elements,f=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),l=-(i+r)/(i-r);let m,g;if(c)m=1/(o-n),g=o/(o-n);else if(a===Qt)m=-2/(o-n),g=-(o+n)/(o-n);else if(a===jr)m=-1/(o-n),g=-n/(o-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=d,u[9]=0,u[13]=l,u[2]=0,u[6]=0,u[10]=m,u[14]=g,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ci=new q,Ot=new ht,wf=new q(0,0,0),Rf=new q(1,1,1),Mn=new q,Tr=new q,Rt=new q,To=new ht,Ao=new hr;class mn{constructor(e=0,t=0,i=0,r=mn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,n=r[0],o=r[4],a=r[8],c=r[1],u=r[5],f=r[9],d=r[2],h=r[6],l=r[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,l),this._z=Math.atan2(-o,n)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,l),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,l),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,n));break;case"ZYX":this._y=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,l),this._z=Math.atan2(c,n)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(a,l));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(a,n)):(this._x=Math.atan2(-f,l),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return To.makeRotationFromQuaternion(e),this.setFromRotationMatrix(To,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ao.setFromEuler(this),this.setFromQuaternion(Ao,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mn.DEFAULT_ORDER="XYZ";class ql{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Cf=0;const bo=new q,fi=new hr,sn=new ht,Ar=new q,Wi=new q,Pf=new q,Df=new hr,wo=new q(1,0,0),Ro=new q(0,1,0),Co=new q(0,0,1),Po={type:"added"},Lf={type:"removed"},ui={type:"childadded",child:null},Ms={type:"childremoved",child:null};class At extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=At.DEFAULT_UP.clone();const e=new q,t=new mn,i=new hr,r=new q(1,1,1);function n(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(n),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ht},normalMatrix:{value:new Ge}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=At.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ql,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fi.setFromAxisAngle(e,t),this.quaternion.multiply(fi),this}rotateOnWorldAxis(e,t){return fi.setFromAxisAngle(e,t),this.quaternion.premultiply(fi),this}rotateX(e){return this.rotateOnAxis(wo,e)}rotateY(e){return this.rotateOnAxis(Ro,e)}rotateZ(e){return this.rotateOnAxis(Co,e)}translateOnAxis(e,t){return bo.copy(e).applyQuaternion(this.quaternion),this.position.add(bo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wo,e)}translateY(e){return this.translateOnAxis(Ro,e)}translateZ(e){return this.translateOnAxis(Co,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(sn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ar.copy(e):Ar.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Wi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sn.lookAt(Wi,Ar,this.up):sn.lookAt(Ar,Wi,this.up),this.quaternion.setFromRotationMatrix(sn),r&&(sn.extractRotation(r.matrixWorld),fi.setFromRotationMatrix(sn),this.quaternion.premultiply(fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Po),ui.child=e,this.dispatchEvent(ui),ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lf),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),sn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),sn.multiply(e.parent.matrixWorld)),e.applyMatrix4(sn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Po),ui.child=e,this.dispatchEvent(ui),ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let n=0,o=r.length;n<o;n++)r[n].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wi,e,Pf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wi,Df,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let n=0,o=r.length;n<o;n++)r[n].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function n(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=n(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let u=0,f=c.length;u<f;u++){const d=c[u];n(e.shapes,d)}else n(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,u=this.material.length;c<u;c++)a.push(n(e.materials,this.material[c]));r.material=a}else r.material=n(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(n(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),u=o(e.textures),f=o(e.images),d=o(e.shapes),h=o(e.skeletons),l=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),l.length>0&&(i.animations=l),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const c=[];for(const u in a){const f=a[u];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}At.DEFAULT_UP=new q(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bt=new q,an=new q,Ss=new q,on=new q,hi=new q,di=new q,Do=new q,ys=new q,Es=new q,Ts=new q,As=new ft,bs=new ft,ws=new ft;class Ut{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Bt.subVectors(e,t),r.cross(Bt);const n=r.lengthSq();return n>0?r.multiplyScalar(1/Math.sqrt(n)):r.set(0,0,0)}static getBarycoord(e,t,i,r,n){Bt.subVectors(r,t),an.subVectors(i,t),Ss.subVectors(e,t);const o=Bt.dot(Bt),a=Bt.dot(an),c=Bt.dot(Ss),u=an.dot(an),f=an.dot(Ss),d=o*u-a*a;if(d===0)return n.set(0,0,0),null;const h=1/d,l=(u*c-a*f)*h,m=(o*f-a*c)*h;return n.set(1-l-m,m,l)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,on)===null?!1:on.x>=0&&on.y>=0&&on.x+on.y<=1}static getInterpolation(e,t,i,r,n,o,a,c){return this.getBarycoord(e,t,i,r,on)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(n,on.x),c.addScaledVector(o,on.y),c.addScaledVector(a,on.z),c)}static getInterpolatedAttribute(e,t,i,r,n,o){return As.setScalar(0),bs.setScalar(0),ws.setScalar(0),As.fromBufferAttribute(e,t),bs.fromBufferAttribute(e,i),ws.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(As,n.x),o.addScaledVector(bs,n.y),o.addScaledVector(ws,n.z),o}static isFrontFacing(e,t,i,r){return Bt.subVectors(i,t),an.subVectors(e,t),Bt.cross(an).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bt.subVectors(this.c,this.b),an.subVectors(this.a,this.b),Bt.cross(an).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ut.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ut.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,n){return Ut.getInterpolation(e,this.a,this.b,this.c,t,i,r,n)}containsPoint(e){return Ut.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ut.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,n=this.c;let o,a;hi.subVectors(r,i),di.subVectors(n,i),ys.subVectors(e,i);const c=hi.dot(ys),u=di.dot(ys);if(c<=0&&u<=0)return t.copy(i);Es.subVectors(e,r);const f=hi.dot(Es),d=di.dot(Es);if(f>=0&&d<=f)return t.copy(r);const h=c*d-f*u;if(h<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(hi,o);Ts.subVectors(e,n);const l=hi.dot(Ts),m=di.dot(Ts);if(m>=0&&l<=m)return t.copy(n);const g=l*u-c*m;if(g<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(i).addScaledVector(di,a);const p=f*m-l*d;if(p<=0&&d-f>=0&&l-m>=0)return Do.subVectors(n,r),a=(d-f)/(d-f+(l-m)),t.copy(r).addScaledVector(Do,a);const v=1/(p+g+h);return o=g*v,a=h*v,t.copy(i).addScaledVector(hi,o).addScaledVector(di,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Kl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},br={h:0,s:0,l:0};function Rs(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class et{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=je.workingColorSpace){return this.r=e,this.g=t,this.b=i,je.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=je.workingColorSpace){if(e=gf(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{const n=i<=.5?i*(1+t):i+t-i*t,o=2*i-n;this.r=Rs(o,n,e+1/3),this.g=Rs(o,n,e),this.b=Rs(o,n,e-1/3)}return je.colorSpaceToWorking(this,r),this}setStyle(e,t=Et){function i(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let n;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,t);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const n=r[1],o=n.length;if(o===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(n,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){const i=Kl[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dn(e.r),this.g=dn(e.g),this.b=dn(e.b),this}copyLinearToSRGB(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return je.workingToColorSpace(vt.copy(this),e),Math.round(Ke(vt.r*255,0,255))*65536+Math.round(Ke(vt.g*255,0,255))*256+Math.round(Ke(vt.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(vt.copy(this),t);const i=vt.r,r=vt.g,n=vt.b,o=Math.max(i,r,n),a=Math.min(i,r,n);let c,u;const f=(a+o)/2;if(a===o)c=0,u=0;else{const d=o-a;switch(u=f<=.5?d/(o+a):d/(2-o-a),o){case i:c=(r-n)/d+(r<n?6:0);break;case r:c=(n-i)/d+2;break;case n:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=u,e.l=f,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(vt.copy(this),t),e.r=vt.r,e.g=vt.g,e.b=vt.b,e}getStyle(e=Et){je.workingToColorSpace(vt.copy(this),e);const t=vt.r,i=vt.g,r=vt.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Sn),this.setHSL(Sn.h+e,Sn.s+t,Sn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Sn),e.getHSL(br);const i=fs(Sn.h,br.h,t),r=fs(Sn.s,br.s,t),n=fs(Sn.l,br.l,t);return this.setHSL(i,r,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,n=e.elements;return this.r=n[0]*t+n[3]*i+n[6]*r,this.g=n[1]*t+n[4]*i+n[7]*r,this.b=n[2]*t+n[5]*i+n[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vt=new et;et.NAMES=Kl;let If=0;class pr extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Pn(),this.name="",this.type="Material",this.blending=bi,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zs,this.blendDst=Js,this.blendEquation=Yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Di,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ri,this.stencilZFail=ri,this.stencilZPass=ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==bi&&(i.blending=this.blending),this.side!==Dn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Zs&&(i.blendSrc=this.blendSrc),this.blendDst!==Js&&(i.blendDst=this.blendDst),this.blendEquation!==Yn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Di&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ri&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ri&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ri&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(n){const o=[];for(const a in n){const c=n[a];delete c.metadata,o.push(c)}return o}if(t){const n=r(e.textures),o=r(e.images);n.length>0&&(i.textures=n),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let n=0;n!==r;++n)i[n]=t[n].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Bi extends pr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ut=new q,wr=new qe;let Uf=0;class Xt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Uf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Oa,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,n=this.itemSize;r<n;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wr.fromBufferAttribute(this,t),wr.applyMatrix3(e),this.setXY(t,wr.x,wr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix3(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix4(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ut.fromBufferAttribute(this,t),ut.applyNormalMatrix(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ut.fromBufferAttribute(this,t),ut.transformDirection(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Jt(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jt(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jt(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jt(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),r=rt(r,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oa&&(e.usage=this.usage),e}}class $l extends Xt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Zl extends Xt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class en extends Xt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Ff=0;const Lt=new ht,Cs=new At,pi=new q,Ct=new dr,Xi=new dr,mt=new q;class gn extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xl(e)?Zl:$l)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const n=new Ge().getNormalMatrix(e);i.applyNormalMatrix(n),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Lt.makeRotationFromQuaternion(e),this.applyMatrix4(Lt),this}rotateX(e){return Lt.makeRotationX(e),this.applyMatrix4(Lt),this}rotateY(e){return Lt.makeRotationY(e),this.applyMatrix4(Lt),this}rotateZ(e){return Lt.makeRotationZ(e),this.applyMatrix4(Lt),this}translate(e,t,i){return Lt.makeTranslation(e,t,i),this.applyMatrix4(Lt),this}scale(e,t,i){return Lt.makeScale(e,t,i),this.applyMatrix4(Lt),this}lookAt(e){return Cs.lookAt(e),Cs.updateMatrix(),this.applyMatrix4(Cs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pi).negate(),this.translate(pi.x,pi.y,pi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,n=e.length;r<n;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new en(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const n=t[i];Ct.setFromBufferAttribute(n),this.morphTargetsRelative?(mt.addVectors(this.boundingBox.min,Ct.min),this.boundingBox.expandByPoint(mt),mt.addVectors(this.boundingBox.max,Ct.max),this.boundingBox.expandByPoint(mt)):(this.boundingBox.expandByPoint(Ct.min),this.boundingBox.expandByPoint(Ct.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ja);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const i=this.boundingSphere.center;if(Ct.setFromBufferAttribute(e),t)for(let n=0,o=t.length;n<o;n++){const a=t[n];Xi.setFromBufferAttribute(a),this.morphTargetsRelative?(mt.addVectors(Ct.min,Xi.min),Ct.expandByPoint(mt),mt.addVectors(Ct.max,Xi.max),Ct.expandByPoint(mt)):(Ct.expandByPoint(Xi.min),Ct.expandByPoint(Xi.max))}Ct.getCenter(i);let r=0;for(let n=0,o=e.count;n<o;n++)mt.fromBufferAttribute(e,n),r=Math.max(r,i.distanceToSquared(mt));if(t)for(let n=0,o=t.length;n<o;n++){const a=t[n],c=this.morphTargetsRelative;for(let u=0,f=a.count;u<f;u++)mt.fromBufferAttribute(a,u),c&&(pi.fromBufferAttribute(e,u),mt.add(pi)),r=Math.max(r,i.distanceToSquared(mt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,n=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new q,c[E]=new q;const u=new q,f=new q,d=new q,h=new qe,l=new qe,m=new qe,g=new q,p=new q;function v(E,_,M){u.fromBufferAttribute(i,E),f.fromBufferAttribute(i,_),d.fromBufferAttribute(i,M),h.fromBufferAttribute(n,E),l.fromBufferAttribute(n,_),m.fromBufferAttribute(n,M),f.sub(u),d.sub(u),l.sub(h),m.sub(h);const w=1/(l.x*m.y-m.x*l.y);isFinite(w)&&(g.copy(f).multiplyScalar(m.y).addScaledVector(d,-l.y).multiplyScalar(w),p.copy(d).multiplyScalar(l.x).addScaledVector(f,-m.x).multiplyScalar(w),a[E].add(g),a[_].add(g),a[M].add(g),c[E].add(p),c[_].add(p),c[M].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let E=0,_=A.length;E<_;++E){const M=A[E],w=M.start,R=M.count;for(let L=w,H=w+R;L<H;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const b=new q,T=new q,x=new q,y=new q;function S(E){x.fromBufferAttribute(r,E),y.copy(x);const _=a[E];b.copy(_),b.sub(x.multiplyScalar(x.dot(_))).normalize(),T.crossVectors(y,_);const w=T.dot(c[E])<0?-1:1;o.setXYZW(E,b.x,b.y,b.z,w)}for(let E=0,_=A.length;E<_;++E){const M=A[E],w=M.start,R=M.count;for(let L=w,H=w+R;L<H;L+=3)S(e.getX(L+0)),S(e.getX(L+1)),S(e.getX(L+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,l=i.count;h<l;h++)i.setXYZ(h,0,0,0);const r=new q,n=new q,o=new q,a=new q,c=new q,u=new q,f=new q,d=new q;if(e)for(let h=0,l=e.count;h<l;h+=3){const m=e.getX(h+0),g=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,m),n.fromBufferAttribute(t,g),o.fromBufferAttribute(t,p),f.subVectors(o,n),d.subVectors(r,n),f.cross(d),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),u.fromBufferAttribute(i,p),a.add(f),c.add(f),u.add(f),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let h=0,l=t.count;h<l;h+=3)r.fromBufferAttribute(t,h+0),n.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),f.subVectors(o,n),d.subVectors(r,n),f.cross(d),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)mt.fromBufferAttribute(e,t),mt.normalize(),e.setXYZ(t,mt.x,mt.y,mt.z)}toNonIndexed(){function e(a,c){const u=a.array,f=a.itemSize,d=a.normalized,h=new u.constructor(c.length*f);let l=0,m=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?l=c[g]*a.data.stride+a.offset:l=c[g]*f;for(let v=0;v<f;v++)h[m++]=u[l++]}return new Xt(h,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new gn,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],u=e(c,i);t.setAttribute(a,u)}const n=this.morphAttributes;for(const a in n){const c=[],u=n[a];for(let f=0,d=u.length;f<d;f++){const h=u[f],l=e(h,i);c.push(l)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const u=i[c];e.data.attributes[c]=u.toJSON(e.data)}const r={};let n=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],f=[];for(let d=0,h=u.length;d<h;d++){const l=u[d];f.push(l.toJSON(e.data))}f.length>0&&(r[c]=f,n=!0)}n&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const f=r[u];this.setAttribute(u,f.clone(t))}const n=e.morphAttributes;for(const u in n){const f=[],d=n[u];for(let h=0,l=d.length;h<l;h++)f.push(d[h].clone(t));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,f=o.length;u<f;u++){const d=o[u];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Lo=new ht,On=new bf,Rr=new ja,Io=new q,Cr=new q,Pr=new q,Dr=new q,Ps=new q,Lr=new q,Uo=new q,Ir=new q;class Ft extends At{constructor(e=new gn,t=new Bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,o=r.length;n<o;n++){const a=r[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,n=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(n&&a){Lr.set(0,0,0);for(let c=0,u=n.length;c<u;c++){const f=a[c],d=n[c];f!==0&&(Ps.fromBufferAttribute(d,e),o?Lr.addScaledVector(Ps,f):Lr.addScaledVector(Ps.sub(t),f))}t.add(Lr)}return t}raycast(e,t){const i=this.geometry,r=this.material,n=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rr.copy(i.boundingSphere),Rr.applyMatrix4(n),On.copy(e.ray).recast(e.near),!(Rr.containsPoint(On.origin)===!1&&(On.intersectSphere(Rr,Io)===null||On.origin.distanceToSquared(Io)>(e.far-e.near)**2))&&(Lo.copy(n).invert(),On.copy(e.ray).applyMatrix4(Lo),!(i.boundingBox!==null&&On.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,On)))}_computeIntersections(e,t,i){let r;const n=this.geometry,o=this.material,a=n.index,c=n.attributes.position,u=n.attributes.uv,f=n.attributes.uv1,d=n.attributes.normal,h=n.groups,l=n.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=h.length;m<g;m++){const p=h[m],v=o[p.materialIndex],A=Math.max(p.start,l.start),b=Math.min(a.count,Math.min(p.start+p.count,l.start+l.count));for(let T=A,x=b;T<x;T+=3){const y=a.getX(T),S=a.getX(T+1),E=a.getX(T+2);r=Ur(this,v,e,i,u,f,d,y,S,E),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const m=Math.max(0,l.start),g=Math.min(a.count,l.start+l.count);for(let p=m,v=g;p<v;p+=3){const A=a.getX(p),b=a.getX(p+1),T=a.getX(p+2);r=Ur(this,o,e,i,u,f,d,A,b,T),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,g=h.length;m<g;m++){const p=h[m],v=o[p.materialIndex],A=Math.max(p.start,l.start),b=Math.min(c.count,Math.min(p.start+p.count,l.start+l.count));for(let T=A,x=b;T<x;T+=3){const y=T,S=T+1,E=T+2;r=Ur(this,v,e,i,u,f,d,y,S,E),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const m=Math.max(0,l.start),g=Math.min(c.count,l.start+l.count);for(let p=m,v=g;p<v;p+=3){const A=p,b=p+1,T=p+2;r=Ur(this,o,e,i,u,f,d,A,b,T),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function Nf(s,e,t,i,r,n,o,a){let c;if(e.side===Tt?c=i.intersectTriangle(o,n,r,!0,a):c=i.intersectTriangle(r,n,o,e.side===Dn,a),c===null)return null;Ir.copy(a),Ir.applyMatrix4(s.matrixWorld);const u=t.ray.origin.distanceTo(Ir);return u<t.near||u>t.far?null:{distance:u,point:Ir.clone(),object:s}}function Ur(s,e,t,i,r,n,o,a,c,u){s.getVertexPosition(a,Cr),s.getVertexPosition(c,Pr),s.getVertexPosition(u,Dr);const f=Nf(s,e,t,i,Cr,Pr,Dr,Uo);if(f){const d=new q;Ut.getBarycoord(Uo,Cr,Pr,Dr,d),r&&(f.uv=Ut.getInterpolatedAttribute(r,a,c,u,d,new qe)),n&&(f.uv1=Ut.getInterpolatedAttribute(n,a,c,u,d,new qe)),o&&(f.normal=Ut.getInterpolatedAttribute(o,a,c,u,d,new q),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a,b:c,c:u,normal:new q,materialIndex:0};Ut.getNormal(Cr,Pr,Dr,h.normal),f.face=h,f.barycoord=d}return f}class mr extends gn{constructor(e=1,t=1,i=1,r=1,n=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:n,depthSegments:o};const a=this;r=Math.floor(r),n=Math.floor(n),o=Math.floor(o);const c=[],u=[],f=[],d=[];let h=0,l=0;m("z","y","x",-1,-1,i,t,e,o,n,0),m("z","y","x",1,-1,i,t,-e,o,n,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,n,4),m("x","y","z",-1,-1,e,t,-i,r,n,5),this.setIndex(c),this.setAttribute("position",new en(u,3)),this.setAttribute("normal",new en(f,3)),this.setAttribute("uv",new en(d,2));function m(g,p,v,A,b,T,x,y,S,E,_){const M=T/S,w=x/E,R=T/2,L=x/2,H=y/2,U=S+1,z=E+1;let N=0,F=0;const O=new q;for(let V=0;V<z;V++){const k=V*w-L;for(let te=0;te<U;te++){const ie=te*M-R;O[g]=ie*A,O[p]=k*b,O[v]=H,u.push(O.x,O.y,O.z),O[g]=0,O[p]=0,O[v]=y>0?1:-1,f.push(O.x,O.y,O.z),d.push(te/S),d.push(1-V/E),N+=1}}for(let V=0;V<E;V++)for(let k=0;k<S;k++){const te=h+k+U*V,ie=h+k+U*(V+1),Te=h+(k+1)+U*(V+1),Ce=h+(k+1)+U*V;c.push(te,ie,Ce),c.push(ie,Te,Ce),F+=6}a.addGroup(l,F,_),l+=F,h+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Fi(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const r=s[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function St(s){const e={};for(let t=0;t<s.length;t++){const i=Fi(s[t]);for(const r in i)e[r]=i[r]}return e}function Of(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Jl(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}const Bf={clone:Fi,merge:St};var zf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ln extends pr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zf,this.fragmentShader=Hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fi(e.uniforms),this.uniformsGroups=Of(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class jl extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Qt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const yn=new q,Fo=new qe,No=new qe;class kt extends jl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ba*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(cs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ba*2*Math.atan(Math.tan(cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yn.x,yn.y).multiplyScalar(-e/yn.z),yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yn.x,yn.y).multiplyScalar(-e/yn.z)}getViewSize(e,t){return this.getViewBounds(e,Fo,No),t.subVectors(No,Fo)}setViewOffset(e,t,i,r,n,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(cs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,n=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,u=o.fullHeight;n+=o.offsetX*r/c,t-=o.offsetY*i/u,r*=o.width/c,i*=o.height/u}const a=this.filmOffset;a!==0&&(n+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const mi=-90,gi=1;class kf extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new kt(mi,gi,e,t);r.layers=this.layers,this.add(r);const n=new kt(mi,gi,e,t);n.layers=this.layers,this.add(n);const o=new kt(mi,gi,e,t);o.layers=this.layers,this.add(o);const a=new kt(mi,gi,e,t);a.layers=this.layers,this.add(a);const c=new kt(mi,gi,e,t);c.layers=this.layers,this.add(c);const u=new kt(mi,gi,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,n,o,a,c]=t;for(const u of t)this.remove(u);if(e===Qt)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===jr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[n,o,a,c,u,f]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),l=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,n),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,u),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,f),e.setRenderTarget(d,h,l),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Ql extends xt{constructor(e=[],t=Li,i,r,n,o,a,c,u,f){super(e,t,i,r,n,o,a,c,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vf extends ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ql(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new mr(5,5,5),n=new Ln({name:"CubemapFromEquirect",uniforms:Fi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tt,blending:Rn});n.uniforms.tEquirect.value=t;const o=new Ft(r,n),a=t.minFilter;return t.minFilter===jn&&(t.minFilter=jt),new kf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const n=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(n)}}class er extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Gf={type:"move"};class Ds{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new er,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new er,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new er,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,n=null,o=null;const a=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const g of e.hand.values()){const p=t.getJointPose(g,i),v=this._getHandJoint(u,g);p!==null&&(v.matrix.fromArray(p.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=p.radius),v.visible=p!==null}const f=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=f.position.distanceTo(d.position),l=.02,m=.005;u.inputState.pinching&&h>l+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=l-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,i),n!==null&&(c.matrix.fromArray(n.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,n.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(n.linearVelocity)):c.hasLinearVelocity=!1,n.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(n.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&n!==null&&(r=n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gf)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=n!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new er;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Wf extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Xf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oa,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,n=this.stride;r<n;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Mt=new q;class Qr{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Jt(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Jt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Jt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Jt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Jt(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),r=rt(r,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=n,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)t.push(this.data.array[r+n])}return new Xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Qr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)t.push(this.data.array[r+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Qa extends pr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let vi;const Yi=new q,xi=new q,_i=new q,Mi=new qe,qi=new qe,ec=new ht,Fr=new q,Ki=new q,Nr=new q,Oo=new qe,Ls=new qe,Bo=new qe;class tc extends At{constructor(e=new Qa){if(super(),this.isSprite=!0,this.type="Sprite",vi===void 0){vi=new gn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Xf(t,5);vi.setIndex([0,1,2,0,2,3]),vi.setAttribute("position",new Qr(i,3,0,!1)),vi.setAttribute("uv",new Qr(i,2,3,!1))}this.geometry=vi,this.material=e,this.center=new qe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xi.setFromMatrixScale(this.matrixWorld),ec.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_i.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xi.multiplyScalar(-_i.z);const i=this.material.rotation;let r,n;i!==0&&(n=Math.cos(i),r=Math.sin(i));const o=this.center;Or(Fr.set(-.5,-.5,0),_i,o,xi,r,n),Or(Ki.set(.5,-.5,0),_i,o,xi,r,n),Or(Nr.set(.5,.5,0),_i,o,xi,r,n),Oo.set(0,0),Ls.set(1,0),Bo.set(1,1);let a=e.ray.intersectTriangle(Fr,Ki,Nr,!1,Yi);if(a===null&&(Or(Ki.set(-.5,.5,0),_i,o,xi,r,n),Ls.set(0,1),a=e.ray.intersectTriangle(Fr,Nr,Ki,!1,Yi),a===null))return;const c=e.ray.origin.distanceTo(Yi);c<e.near||c>e.far||t.push({distance:c,point:Yi.clone(),uv:Ut.getInterpolation(Yi,Fr,Ki,Nr,Oo,Ls,Bo,new qe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Or(s,e,t,i,r,n){Mi.subVectors(s,t).addScalar(.5).multiply(i),r!==void 0?(qi.x=n*Mi.x-r*Mi.y,qi.y=r*Mi.x+n*Mi.y):qi.copy(Mi),s.copy(e),s.x+=qi.x,s.y+=qi.y,s.applyMatrix4(ec)}const Is=new q,Yf=new q,qf=new Ge;class Vn{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Is.subVectors(i,t).cross(Yf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Is),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const n=-(e.start.dot(this.normal)+this.constant)/r;return n<0||n>1?null:t.copy(e.start).addScaledVector(i,n)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||qf.getNormalMatrix(e),r=this.coplanarPoint(Is).applyMatrix4(e),n=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bn=new ja,Kf=new qe(.5,.5),Br=new q;class nc{constructor(e=new Vn,t=new Vn,i=new Vn,r=new Vn,n=new Vn,o=new Vn){this.planes=[e,t,i,r,n,o]}set(e,t,i,r,n,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(n),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Qt,i=!1){const r=this.planes,n=e.elements,o=n[0],a=n[1],c=n[2],u=n[3],f=n[4],d=n[5],h=n[6],l=n[7],m=n[8],g=n[9],p=n[10],v=n[11],A=n[12],b=n[13],T=n[14],x=n[15];if(r[0].setComponents(u-o,l-f,v-m,x-A).normalize(),r[1].setComponents(u+o,l+f,v+m,x+A).normalize(),r[2].setComponents(u+a,l+d,v+g,x+b).normalize(),r[3].setComponents(u-a,l-d,v-g,x-b).normalize(),i)r[4].setComponents(c,h,p,T).normalize(),r[5].setComponents(u-c,l-h,v-p,x-T).normalize();else if(r[4].setComponents(u-c,l-h,v-p,x-T).normalize(),t===Qt)r[5].setComponents(u+c,l+h,v+p,x+T).normalize();else if(t===jr)r[5].setComponents(c,h,p,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bn)}intersectsSprite(e){Bn.center.set(0,0,0);const t=Kf.distanceTo(e.center);return Bn.radius=.7071067811865476+t,Bn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bn)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Br.x=r.normal.x>0?e.max.x:e.min.x,Br.y=r.normal.y>0?e.max.y:e.min.y,Br.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Br)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ic extends xt{constructor(e,t,i,r,n,o,a,c,u){super(e,t,i,r,n,o,a,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rc extends xt{constructor(e,t,i=ti,r,n,o,a=Wt,c=Wt,u,f=or,d=1){if(f!==or&&f!==lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,n,o,a,c,f,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ja(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class sc extends xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class zi extends gn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const n=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),u=a+1,f=c+1,d=e/a,h=t/c,l=[],m=[],g=[],p=[];for(let v=0;v<f;v++){const A=v*h-o;for(let b=0;b<u;b++){const T=b*d-n;m.push(T,-A,0),g.push(0,0,1),p.push(b/a),p.push(1-v/c)}}for(let v=0;v<c;v++)for(let A=0;A<a;A++){const b=A+u*v,T=A+u*(v+1),x=A+1+u*(v+1),y=A+1+u*v;l.push(b,T,y),l.push(T,x,y)}this.setIndex(l),this.setAttribute("position",new en(m,3)),this.setAttribute("normal",new en(g,3)),this.setAttribute("uv",new en(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zi(e.width,e.height,e.widthSegments,e.heightSegments)}}class eo extends gn{constructor(e=.5,t=1,i=32,r=1,n=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:n,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],c=[],u=[],f=[];let d=e;const h=(t-e)/r,l=new q,m=new qe;for(let g=0;g<=r;g++){for(let p=0;p<=i;p++){const v=n+p/i*o;l.x=d*Math.cos(v),l.y=d*Math.sin(v),c.push(l.x,l.y,l.z),u.push(0,0,1),m.x=(l.x/t+1)/2,m.y=(l.y/t+1)/2,f.push(m.x,m.y)}d+=h}for(let g=0;g<r;g++){const p=g*(i+1);for(let v=0;v<i;v++){const A=v+p,b=A,T=A+i+1,x=A+i+2,y=A+1;a.push(b,T,y),a.push(T,x,y)}}this.setIndex(a),this.setAttribute("position",new en(c,3)),this.setAttribute("normal",new en(u,3)),this.setAttribute("uv",new en(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class $f extends pr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Zf extends pr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Us={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Jf{constructor(e,t,i){const r=this;let n=!1,o=0,a=0,c;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){a++,n===!1&&r.onStart!==void 0&&r.onStart(f,o,a),n=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,a),o===a&&(n=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return u.push(f,d),this},this.removeHandler=function(f){const d=u.indexOf(f);return d!==-1&&u.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=u.length;d<h;d+=2){const l=u[d],m=u[d+1];if(l.global&&(l.lastIndex=0),l.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const jf=new Jf;class to{constructor(e){this.manager=e!==void 0?e:jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,n){i.load(e,r,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}to.DEFAULT_MATERIAL_NAME="__DEFAULT";const Si=new WeakMap;class Qf extends to{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const n=this,o=Us.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)n.manager.itemStart(e),setTimeout(function(){t&&t(o),n.manager.itemEnd(e)},0);else{let d=Si.get(o);d===void 0&&(d=[],Si.set(o,d)),d.push({onLoad:t,onError:r})}return o}const a=cr("img");function c(){f(),t&&t(this);const d=Si.get(this)||[];for(let h=0;h<d.length;h++){const l=d[h];l.onLoad&&l.onLoad(this)}Si.delete(this),n.manager.itemEnd(e)}function u(d){f(),r&&r(d),Us.remove(`image:${e}`);const h=Si.get(this)||[];for(let l=0;l<h.length;l++){const m=h[l];m.onError&&m.onError(d)}Si.delete(this),n.manager.itemError(e),n.manager.itemEnd(e)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Us.add(`image:${e}`,a),n.manager.itemStart(e),a.src=e,a}}class eu extends to{constructor(e){super(e)}load(e,t,i,r){const n=new xt,o=new Qf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){n.image=a,n.needsUpdate=!0,t!==void 0&&t(n)},i,r),n}}class ac extends jl{constructor(e=-1,t=1,i=1,r=-1,n=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=n,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,n,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let n=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=u*this.view.offsetX,o=n+u*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(n,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class tu extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function zo(s,e,t,i){const r=nu(i);switch(t){case Hl:return s*e;case Vl:return s*e/r.components*r.byteLength;case Ka:return s*e/r.components*r.byteLength;case Gl:return s*e*2/r.components*r.byteLength;case $a:return s*e*2/r.components*r.byteLength;case kl:return s*e*3/r.components*r.byteLength;case Gt:return s*e*4/r.components*r.byteLength;case Za:return s*e*4/r.components*r.byteLength;case Wr:case Xr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Yr:case qr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fa:case ha:return Math.max(s,16)*Math.max(e,8)/4;case ca:case ua:return Math.max(s,8)*Math.max(e,8)/2;case da:case pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ma:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ga:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case va:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case xa:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case _a:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ma:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Sa:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ya:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ea:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ta:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ba:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case wa:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ra:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ca:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Pa:case Da:case La:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ia:case Ua:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Fa:case Na:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nu(s){switch(s){case pn:case Nl:return{byteLength:1,components:1};case sr:case Ol:case ur:return{byteLength:2,components:1};case Ya:case qa:return{byteLength:2,components:4};case ti:case Xa:case hn:return{byteLength:4,components:1};case Bl:case zl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wa);function oc(){let s=null,e=!1,t=null,i=null;function r(n,o){t(n,o),i=s.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(r),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(n){t=n},setContext:function(n){s=n}}}function iu(s){const e=new WeakMap;function t(a,c){const u=a.array,f=a.usage,d=u.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,u,f),a.onUploadCallback();let l;if(u instanceof Float32Array)l=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)l=s.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?l=s.HALF_FLOAT:l=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)l=s.SHORT;else if(u instanceof Uint32Array)l=s.UNSIGNED_INT;else if(u instanceof Int32Array)l=s.INT;else if(u instanceof Int8Array)l=s.BYTE;else if(u instanceof Uint8Array)l=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)l=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:l,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,u){const f=c.array,d=c.updateRanges;if(s.bindBuffer(u,a),d.length===0)s.bufferSubData(u,0,f);else{d.sort((l,m)=>l.start-m.start);let h=0;for(let l=1;l<d.length;l++){const m=d[h],g=d[l];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++h,d[h]=g)}d.length=h+1;for(let l=0,m=d.length;l<m;l++){const g=d[l];s.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function n(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,c));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,c),u.version=a.version}}return{get:r,remove:n,update:o}}var ru=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,su=`#ifdef USE_ALPHAHASH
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
#endif`,au=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ou=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fu=`#ifdef USE_AOMAP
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
#endif`,uu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hu=`#ifdef USE_BATCHING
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
#endif`,du=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vu=`#ifdef USE_IRIDESCENCE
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
#endif`,xu=`#ifdef USE_BUMPMAP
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
#endif`,_u=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Su=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Au=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wu=`#define PI 3.141592653589793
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
} // validated`,Ru=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cu=`vec3 transformedNormal = objectNormal;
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
#endif`,Pu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Du=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Iu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Uu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nu=`#ifdef USE_ENVMAP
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
#endif`,Ou=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bu=`#ifdef USE_ENVMAP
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
#endif`,zu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hu=`#ifdef USE_ENVMAP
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
#endif`,ku=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xu=`#ifdef USE_GRADIENTMAP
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
}`,Yu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ku=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$u=`uniform bool receiveShadow;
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
#endif`,Zu=`#ifdef USE_ENVMAP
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
#endif`,Ju=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ju=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,th=`PhysicalMaterial material;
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
#endif`,nh=`struct PhysicalMaterial {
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
}`,ih=`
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
#endif`,rh=`#if defined( RE_IndirectDiffuse )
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
#endif`,sh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ah=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ch=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dh=`#if defined( USE_POINTS_UV )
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
#endif`,ph=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_h=`#ifdef USE_MORPHTARGETS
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
#endif`,Mh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Eh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Th=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ah=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bh=`#ifdef USE_NORMALMAP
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
#endif`,wh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ch=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ph=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ih=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Oh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vh=`float getShadowMask() {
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
}`,Gh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wh=`#ifdef USE_SKINNING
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
#endif`,Xh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yh=`#ifdef USE_SKINNING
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
#endif`,qh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$h=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jh=`#ifdef USE_TRANSMISSION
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
#endif`,jh=`#ifdef USE_TRANSMISSION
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
#endif`,Qh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ed=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,td=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const id=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rd=`uniform sampler2D t2D;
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
}`,sd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ad=`#ifdef ENVMAP_TYPE_CUBE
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
}`,od=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ld=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cd=`#include <common>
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
}`,fd=`#if DEPTH_PACKING == 3200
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
}`,ud=`#define DISTANCE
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
}`,hd=`#define DISTANCE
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
}`,dd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,md=`uniform float scale;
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
}`,gd=`uniform vec3 diffuse;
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
}`,vd=`#include <common>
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
}`,xd=`uniform vec3 diffuse;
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
}`,_d=`#define LAMBERT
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
}`,Md=`#define LAMBERT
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
}`,Sd=`#define MATCAP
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
}`,yd=`#define MATCAP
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
}`,Ed=`#define NORMAL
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
}`,Td=`#define NORMAL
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
}`,Ad=`#define PHONG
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
}`,bd=`#define PHONG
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
}`,wd=`#define STANDARD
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
}`,Rd=`#define STANDARD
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
}`,Cd=`#define TOON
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
}`,Pd=`#define TOON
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
}`,Dd=`uniform float size;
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
}`,Ld=`uniform vec3 diffuse;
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
}`,Id=`#include <common>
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
}`,Ud=`uniform vec3 color;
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
}`,Fd=`uniform float rotation;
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
}`,Nd=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:ru,alphahash_pars_fragment:su,alphamap_fragment:au,alphamap_pars_fragment:ou,alphatest_fragment:lu,alphatest_pars_fragment:cu,aomap_fragment:fu,aomap_pars_fragment:uu,batching_pars_vertex:hu,batching_vertex:du,begin_vertex:pu,beginnormal_vertex:mu,bsdfs:gu,iridescence_fragment:vu,bumpmap_pars_fragment:xu,clipping_planes_fragment:_u,clipping_planes_pars_fragment:Mu,clipping_planes_pars_vertex:Su,clipping_planes_vertex:yu,color_fragment:Eu,color_pars_fragment:Tu,color_pars_vertex:Au,color_vertex:bu,common:wu,cube_uv_reflection_fragment:Ru,defaultnormal_vertex:Cu,displacementmap_pars_vertex:Pu,displacementmap_vertex:Du,emissivemap_fragment:Lu,emissivemap_pars_fragment:Iu,colorspace_fragment:Uu,colorspace_pars_fragment:Fu,envmap_fragment:Nu,envmap_common_pars_fragment:Ou,envmap_pars_fragment:Bu,envmap_pars_vertex:zu,envmap_physical_pars_fragment:Zu,envmap_vertex:Hu,fog_vertex:ku,fog_pars_vertex:Vu,fog_fragment:Gu,fog_pars_fragment:Wu,gradientmap_pars_fragment:Xu,lightmap_pars_fragment:Yu,lights_lambert_fragment:qu,lights_lambert_pars_fragment:Ku,lights_pars_begin:$u,lights_toon_fragment:Ju,lights_toon_pars_fragment:ju,lights_phong_fragment:Qu,lights_phong_pars_fragment:eh,lights_physical_fragment:th,lights_physical_pars_fragment:nh,lights_fragment_begin:ih,lights_fragment_maps:rh,lights_fragment_end:sh,logdepthbuf_fragment:ah,logdepthbuf_pars_fragment:oh,logdepthbuf_pars_vertex:lh,logdepthbuf_vertex:ch,map_fragment:fh,map_pars_fragment:uh,map_particle_fragment:hh,map_particle_pars_fragment:dh,metalnessmap_fragment:ph,metalnessmap_pars_fragment:mh,morphinstance_vertex:gh,morphcolor_vertex:vh,morphnormal_vertex:xh,morphtarget_pars_vertex:_h,morphtarget_vertex:Mh,normal_fragment_begin:Sh,normal_fragment_maps:yh,normal_pars_fragment:Eh,normal_pars_vertex:Th,normal_vertex:Ah,normalmap_pars_fragment:bh,clearcoat_normal_fragment_begin:wh,clearcoat_normal_fragment_maps:Rh,clearcoat_pars_fragment:Ch,iridescence_pars_fragment:Ph,opaque_fragment:Dh,packing:Lh,premultiplied_alpha_fragment:Ih,project_vertex:Uh,dithering_fragment:Fh,dithering_pars_fragment:Nh,roughnessmap_fragment:Oh,roughnessmap_pars_fragment:Bh,shadowmap_pars_fragment:zh,shadowmap_pars_vertex:Hh,shadowmap_vertex:kh,shadowmask_pars_fragment:Vh,skinbase_vertex:Gh,skinning_pars_vertex:Wh,skinning_vertex:Xh,skinnormal_vertex:Yh,specularmap_fragment:qh,specularmap_pars_fragment:Kh,tonemapping_fragment:$h,tonemapping_pars_fragment:Zh,transmission_fragment:Jh,transmission_pars_fragment:jh,uv_pars_fragment:Qh,uv_pars_vertex:ed,uv_vertex:td,worldpos_vertex:nd,background_vert:id,background_frag:rd,backgroundCube_vert:sd,backgroundCube_frag:ad,cube_vert:od,cube_frag:ld,depth_vert:cd,depth_frag:fd,distanceRGBA_vert:ud,distanceRGBA_frag:hd,equirect_vert:dd,equirect_frag:pd,linedashed_vert:md,linedashed_frag:gd,meshbasic_vert:vd,meshbasic_frag:xd,meshlambert_vert:_d,meshlambert_frag:Md,meshmatcap_vert:Sd,meshmatcap_frag:yd,meshnormal_vert:Ed,meshnormal_frag:Td,meshphong_vert:Ad,meshphong_frag:bd,meshphysical_vert:wd,meshphysical_frag:Rd,meshtoon_vert:Cd,meshtoon_frag:Pd,points_vert:Dd,points_frag:Ld,shadow_vert:Id,shadow_frag:Ud,sprite_vert:Fd,sprite_frag:Nd},Me={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Zt={basic:{uniforms:St([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:St([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new et(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:St([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:St([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:St([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new et(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:St([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:St([Me.points,Me.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:St([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:St([Me.common,Me.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:St([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:St([Me.sprite,Me.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:St([Me.common,Me.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:St([Me.lights,Me.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Zt.physical={uniforms:St([Zt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const zr={r:0,b:0,g:0},zn=new mn,Od=new ht;function Bd(s,e,t,i,r,n,o){const a=new et(0);let c=n===!0?0:1,u,f,d=null,h=0,l=null;function m(b){let T=b.isScene===!0?b.background:null;return T&&T.isTexture&&(T=(b.backgroundBlurriness>0?t:e).get(T)),T}function g(b){let T=!1;const x=m(b);x===null?v(a,c):x&&x.isColor&&(v(x,1),T=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(b,T){const x=m(T);x&&(x.isCubeTexture||x.mapping===ns)?(f===void 0&&(f=new Ft(new mr(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Fi(Zt.backgroundCube.uniforms),vertexShader:Zt.backgroundCube.vertexShader,fragmentShader:Zt.backgroundCube.fragmentShader,side:Tt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(y,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),zn.copy(T.backgroundRotation),zn.x*=-1,zn.y*=-1,zn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(zn.y*=-1,zn.z*=-1),f.material.uniforms.envMap.value=x,f.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Od.makeRotationFromEuler(zn)),f.material.toneMapped=je.getTransfer(x.colorSpace)!==it,(d!==x||h!==x.version||l!==s.toneMapping)&&(f.material.needsUpdate=!0,d=x,h=x.version,l=s.toneMapping),f.layers.enableAll(),b.unshift(f,f.geometry,f.material,0,0,null)):x&&x.isTexture&&(u===void 0&&(u=new Ft(new zi(2,2),new Ln({name:"BackgroundMaterial",uniforms:Fi(Zt.background.uniforms),vertexShader:Zt.background.vertexShader,fragmentShader:Zt.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=x,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.toneMapped=je.getTransfer(x.colorSpace)!==it,x.matrixAutoUpdate===!0&&x.updateMatrix(),u.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||h!==x.version||l!==s.toneMapping)&&(u.material.needsUpdate=!0,d=x,h=x.version,l=s.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null))}function v(b,T){b.getRGB(zr,Jl(s)),i.buffers.color.setClear(zr.r,zr.g,zr.b,T,o)}function A(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,T=1){a.set(b),c=T,v(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,v(a,c)},render:g,addToRenderList:p,dispose:A}}function zd(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},r=h(null);let n=r,o=!1;function a(M,w,R,L,H){let U=!1;const z=d(L,R,w);n!==z&&(n=z,u(n.object)),U=l(M,L,R,H),U&&m(M,L,R,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,T(M,w,R,L),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return s.createVertexArray()}function u(M){return s.bindVertexArray(M)}function f(M){return s.deleteVertexArray(M)}function d(M,w,R){const L=R.wireframe===!0;let H=i[M.id];H===void 0&&(H={},i[M.id]=H);let U=H[w.id];U===void 0&&(U={},H[w.id]=U);let z=U[L];return z===void 0&&(z=h(c()),U[L]=z),z}function h(M){const w=[],R=[],L=[];for(let H=0;H<t;H++)w[H]=0,R[H]=0,L[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:R,attributeDivisors:L,object:M,attributes:{},index:null}}function l(M,w,R,L){const H=n.attributes,U=w.attributes;let z=0;const N=R.getAttributes();for(const F in N)if(N[F].location>=0){const V=H[F];let k=U[F];if(k===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(k=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(k=M.instanceColor)),V===void 0||V.attribute!==k||k&&V.data!==k.data)return!0;z++}return n.attributesNum!==z||n.index!==L}function m(M,w,R,L){const H={},U=w.attributes;let z=0;const N=R.getAttributes();for(const F in N)if(N[F].location>=0){let V=U[F];V===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(V=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(V=M.instanceColor));const k={};k.attribute=V,V&&V.data&&(k.data=V.data),H[F]=k,z++}n.attributes=H,n.attributesNum=z,n.index=L}function g(){const M=n.newAttributes;for(let w=0,R=M.length;w<R;w++)M[w]=0}function p(M){v(M,0)}function v(M,w){const R=n.newAttributes,L=n.enabledAttributes,H=n.attributeDivisors;R[M]=1,L[M]===0&&(s.enableVertexAttribArray(M),L[M]=1),H[M]!==w&&(s.vertexAttribDivisor(M,w),H[M]=w)}function A(){const M=n.newAttributes,w=n.enabledAttributes;for(let R=0,L=w.length;R<L;R++)w[R]!==M[R]&&(s.disableVertexAttribArray(R),w[R]=0)}function b(M,w,R,L,H,U,z){z===!0?s.vertexAttribIPointer(M,w,R,H,U):s.vertexAttribPointer(M,w,R,L,H,U)}function T(M,w,R,L){g();const H=L.attributes,U=R.getAttributes(),z=w.defaultAttributeValues;for(const N in U){const F=U[N];if(F.location>=0){let O=H[N];if(O===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(O=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(O=M.instanceColor)),O!==void 0){const V=O.normalized,k=O.itemSize,te=e.get(O);if(te===void 0)continue;const ie=te.buffer,Te=te.type,Ce=te.bytesPerElement,Y=Te===s.INT||Te===s.UNSIGNED_INT||O.gpuType===Xa;if(O.isInterleavedBufferAttribute){const Q=O.data,ve=Q.stride,we=O.offset;if(Q.isInstancedInterleavedBuffer){for(let ye=0;ye<F.locationSize;ye++)v(F.location+ye,Q.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ye=0;ye<F.locationSize;ye++)p(F.location+ye);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let ye=0;ye<F.locationSize;ye++)b(F.location+ye,k/F.locationSize,Te,V,ve*Ce,(we+k/F.locationSize*ye)*Ce,Y)}else{if(O.isInstancedBufferAttribute){for(let Q=0;Q<F.locationSize;Q++)v(F.location+Q,O.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Q=0;Q<F.locationSize;Q++)p(F.location+Q);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let Q=0;Q<F.locationSize;Q++)b(F.location+Q,k/F.locationSize,Te,V,k*Ce,k/F.locationSize*Q*Ce,Y)}}else if(z!==void 0){const V=z[N];if(V!==void 0)switch(V.length){case 2:s.vertexAttrib2fv(F.location,V);break;case 3:s.vertexAttrib3fv(F.location,V);break;case 4:s.vertexAttrib4fv(F.location,V);break;default:s.vertexAttrib1fv(F.location,V)}}}}A()}function x(){E();for(const M in i){const w=i[M];for(const R in w){const L=w[R];for(const H in L)f(L[H].object),delete L[H];delete w[R]}delete i[M]}}function y(M){if(i[M.id]===void 0)return;const w=i[M.id];for(const R in w){const L=w[R];for(const H in L)f(L[H].object),delete L[H];delete w[R]}delete i[M.id]}function S(M){for(const w in i){const R=i[w];if(R[M.id]===void 0)continue;const L=R[M.id];for(const H in L)f(L[H].object),delete L[H];delete R[M.id]}}function E(){_(),o=!0,n!==r&&(n=r,u(n.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:_,dispose:x,releaseStatesOfGeometry:y,releaseStatesOfProgram:S,initAttributes:g,enableAttribute:p,disableUnusedAttributes:A}}function Hd(s,e,t){let i;function r(u){i=u}function n(u,f){s.drawArrays(i,u,f),t.update(f,i,1)}function o(u,f,d){d!==0&&(s.drawArraysInstanced(i,u,f,d),t.update(f,i,d))}function a(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,f,0,d);let l=0;for(let m=0;m<d;m++)l+=f[m];t.update(l,i,1)}function c(u,f,d,h){if(d===0)return;const l=e.get("WEBGL_multi_draw");if(l===null)for(let m=0;m<u.length;m++)o(u[m],f[m],h[m]);else{l.multiDrawArraysInstancedWEBGL(i,u,0,f,0,h,0,d);let m=0;for(let g=0;g<d;g++)m+=f[g]*h[g];t.update(m,i,1)}}this.setMode=r,this.render=n,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function kd(s,e,t,i){let r;function n(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");r=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==Gt&&i.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){const E=S===ur&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==pn&&i.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==hn&&!E)}function c(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const f=c(u);f!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),l=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),A=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),T=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:l,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:v,maxVertexUniforms:A,maxVaryings:b,maxFragmentUniforms:T,vertexTextures:x,maxSamples:y}}function Vd(s){const e=this;let t=null,i=0,r=!1,n=!1;const o=new Vn,a=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const l=d.length!==0||h||i!==0||r;return r=h,i=d.length,l},this.beginShadows=function(){n=!0,f(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,h){t=f(d,h,0)},this.setState=function(d,h,l){const m=d.clippingPlanes,g=d.clipIntersection,p=d.clipShadows,v=s.get(d);if(!r||m===null||m.length===0||n&&!p)n?f(null):u();else{const A=n?0:i,b=A*4;let T=v.clippingState||null;c.value=T,T=f(m,h,b,l);for(let x=0;x!==b;++x)T[x]=t[x];v.clippingState=T,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=A}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,h,l,m){const g=d!==null?d.length:0;let p=null;if(g!==0){if(p=c.value,m!==!0||p===null){const v=l+g*4,A=h.matrixWorldInverse;a.getNormalMatrix(A),(p===null||p.length<v)&&(p=new Float32Array(v));for(let b=0,T=l;b!==g;++b,T+=4)o.copy(d[b]).applyMatrix4(A,a),o.normal.toArray(p,T),p[T+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function Gd(s){let e=new WeakMap;function t(o,a){return a===sa?o.mapping=Li:a===aa&&(o.mapping=Ii),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===sa||a===aa)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const u=new Vf(c.height);return u.fromEquirectangularTexture(s,o),e.set(o,u),o.addEventListener("dispose",r),t(u.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function n(){e=new WeakMap}return{get:i,dispose:n}}const Ai=4,Ho=[.125,.215,.35,.446,.526,.582],qn=20,Fs=new ac,ko=new et;let Ns=null,Os=0,Bs=0,zs=!1;const Gn=(1+Math.sqrt(5))/2,yi=1/Gn,Vo=[new q(-Gn,yi,0),new q(Gn,yi,0),new q(-yi,0,Gn),new q(yi,0,Gn),new q(0,Gn,-yi),new q(0,Gn,yi),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Wd=new q;class Go{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,n={}){const{size:o=256,position:a=Wd}=n;Ns=this._renderer.getRenderTarget(),Os=this._renderer.getActiveCubeFace(),Bs=this._renderer.getActiveMipmapLevel(),zs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ns,Os,Bs),this._renderer.xr.enabled=zs,e.scissorTest=!1,Hr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Li||e.mapping===Ii?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ns=this._renderer.getRenderTarget(),Os=this._renderer.getActiveCubeFace(),Bs=this._renderer.getActiveMipmapLevel(),zs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:ur,format:Gt,colorSpace:Ui,depthBuffer:!1},r=Wo(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wo(e,t,i);const{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xd(n)),this._blurMaterial=Yd(n,e,t)}return r}_compileMaterial(e){const t=new Ft(this._lodPlanes[0],e);this._renderer.compile(t,Fs)}_sceneToCubeUV(e,t,i,r,n){const c=new kt(90,1,t,i),u=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,l=d.toneMapping;d.getClearColor(ko),d.toneMapping=Cn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const g=new Bi({name:"PMREM.Background",side:Tt,depthWrite:!1,depthTest:!1}),p=new Ft(new mr,g);let v=!1;const A=e.background;A?A.isColor&&(g.color.copy(A),e.background=null,v=!0):(g.color.copy(ko),v=!0);for(let b=0;b<6;b++){const T=b%3;T===0?(c.up.set(0,u[b],0),c.position.set(n.x,n.y,n.z),c.lookAt(n.x+f[b],n.y,n.z)):T===1?(c.up.set(0,0,u[b]),c.position.set(n.x,n.y,n.z),c.lookAt(n.x,n.y+f[b],n.z)):(c.up.set(0,u[b],0),c.position.set(n.x,n.y,n.z),c.lookAt(n.x,n.y,n.z+f[b]));const x=this._cubeSize;Hr(r,T*x,b>2?x:0,x,x),d.setRenderTarget(r),v&&d.render(p,c),d.render(e,c)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=l,d.autoClear=h,e.background=A}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Li||e.mapping===Ii;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xo());const n=r?this._cubemapMaterial:this._equirectMaterial,o=new Ft(this._lodPlanes[0],n),a=n.uniforms;a.envMap.value=e;const c=this._cubeSize;Hr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Fs)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let n=1;n<r;n++){const o=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),a=Vo[(r-n-1)%Vo.length];this._blur(e,n-1,n,o,a)}t.autoClear=i}_blur(e,t,i,r,n){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",n),this._halfBlur(o,e,i,i,r,"longitudinal",n)}_halfBlur(e,t,i,r,n,o,a){const c=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,d=new Ft(this._lodPlanes[r],u),h=u.uniforms,l=this._sizeLods[i]-1,m=isFinite(n)?Math.PI/(2*l):2*Math.PI/(2*qn-1),g=n/m,p=isFinite(n)?1+Math.floor(f*g):qn;p>qn&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${qn}`);const v=[];let A=0;for(let S=0;S<qn;++S){const E=S/g,_=Math.exp(-E*E/2);v.push(_),S===0?A+=_:S<p&&(A+=2*_)}for(let S=0;S<v.length;S++)v[S]=v[S]/A;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=v,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:b}=this;h.dTheta.value=m,h.mipInt.value=b-i;const T=this._sizeLods[r],x=3*T*(r>b-Ai?r-b+Ai:0),y=4*(this._cubeSize-T);Hr(t,x,y,3*T,2*T),c.setRenderTarget(t),c.render(d,Fs)}}function Xd(s){const e=[],t=[],i=[];let r=s;const n=s-Ai+1+Ho.length;for(let o=0;o<n;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>s-Ai?c=Ho[o-s+Ai-1]:o===0&&(c=0),i.push(c);const u=1/(a-2),f=-u,d=1+u,h=[f,f,d,f,d,d,f,f,d,d,f,d],l=6,m=6,g=3,p=2,v=1,A=new Float32Array(g*m*l),b=new Float32Array(p*m*l),T=new Float32Array(v*m*l);for(let y=0;y<l;y++){const S=y%3*2/3-1,E=y>2?0:-1,_=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];A.set(_,g*m*y),b.set(h,p*m*y);const M=[y,y,y,y,y,y];T.set(M,v*m*y)}const x=new gn;x.setAttribute("position",new Xt(A,g)),x.setAttribute("uv",new Xt(b,p)),x.setAttribute("faceIndex",new Xt(T,v)),e.push(x),r>Ai&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Wo(s,e,t){const i=new ni(s,e,t);return i.texture.mapping=ns,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Hr(s,e,t,i,r){s.viewport.set(e,t,i,r),s.scissor.set(e,t,i,r)}function Yd(s,e,t){const i=new Float32Array(qn),r=new q(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:qn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:no(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function Xo(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:no(),fragmentShader:`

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
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function Yo(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:no(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function no(){return`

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
	`}function qd(s){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,u=c===sa||c===aa,f=c===Li||c===Ii;if(u||f){let d=e.get(a);const h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Go(s)),d=u?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const l=a.image;return u&&l&&l.height>0||f&&l&&r(l)?(t===null&&(t=new Go(s)),d=u?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",n),d.texture):null}}}return a}function r(a){let c=0;const u=6;for(let f=0;f<u;f++)a[f]!==void 0&&c++;return c===u}function n(a){const c=a.target;c.removeEventListener("dispose",n);const u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Kd(s){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=s.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&fr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function $d(s,e,t,i){const r={},n=new WeakMap;function o(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",o),delete r[h.id];const l=n.get(h);l&&(e.remove(l),n.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function c(d){const h=d.attributes;for(const l in h)e.update(h[l],s.ARRAY_BUFFER)}function u(d){const h=[],l=d.index,m=d.attributes.position;let g=0;if(l!==null){const A=l.array;g=l.version;for(let b=0,T=A.length;b<T;b+=3){const x=A[b+0],y=A[b+1],S=A[b+2];h.push(x,y,y,S,S,x)}}else if(m!==void 0){const A=m.array;g=m.version;for(let b=0,T=A.length/3-1;b<T;b+=3){const x=b+0,y=b+1,S=b+2;h.push(x,y,y,S,S,x)}}else return;const p=new(Xl(h)?Zl:$l)(h,1);p.version=g;const v=n.get(d);v&&e.remove(v),n.set(d,p)}function f(d){const h=n.get(d);if(h){const l=d.index;l!==null&&h.version<l.version&&u(d)}else u(d);return n.get(d)}return{get:a,update:c,getWireframeAttribute:f}}function Zd(s,e,t){let i;function r(h){i=h}let n,o;function a(h){n=h.type,o=h.bytesPerElement}function c(h,l){s.drawElements(i,l,n,h*o),t.update(l,i,1)}function u(h,l,m){m!==0&&(s.drawElementsInstanced(i,l,n,h*o,m),t.update(l,i,m))}function f(h,l,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,n,h,0,m);let p=0;for(let v=0;v<m;v++)p+=l[v];t.update(p,i,1)}function d(h,l,m,g){if(m===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<h.length;v++)u(h[v]/o,l[v],g[v]);else{p.multiDrawElementsInstancedWEBGL(i,l,0,n,h,0,g,0,m);let v=0;for(let A=0;A<m;A++)v+=l[A]*g[A];t.update(v,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function Jd(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(n/3);break;case s.LINES:t.lines+=a*(n/2);break;case s.LINE_STRIP:t.lines+=a*(n-1);break;case s.LINE_LOOP:t.lines+=a*n;break;case s.POINTS:t.points+=a*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function jd(s,e,t){const i=new WeakMap,r=new ft;function n(o,a,c){const u=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0;let h=i.get(a);if(h===void 0||h.count!==d){let M=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var l=M;h!==void 0&&h.texture.dispose();const m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let T=0;m===!0&&(T=1),g===!0&&(T=2),p===!0&&(T=3);let x=a.attributes.position.count*T,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const S=new Float32Array(x*y*4*d),E=new Yl(S,x,y,d);E.type=hn,E.needsUpdate=!0;const _=T*4;for(let w=0;w<d;w++){const R=v[w],L=A[w],H=b[w],U=x*y*4*w;for(let z=0;z<R.count;z++){const N=z*_;m===!0&&(r.fromBufferAttribute(R,z),S[U+N+0]=r.x,S[U+N+1]=r.y,S[U+N+2]=r.z,S[U+N+3]=0),g===!0&&(r.fromBufferAttribute(L,z),S[U+N+4]=r.x,S[U+N+5]=r.y,S[U+N+6]=r.z,S[U+N+7]=0),p===!0&&(r.fromBufferAttribute(H,z),S[U+N+8]=r.x,S[U+N+9]=r.y,S[U+N+10]=r.z,S[U+N+11]=H.itemSize===4?r.w:1)}}h={count:d,texture:E,size:new qe(x,y)},i.set(a,h),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let m=0;for(let p=0;p<u.length;p++)m+=u[p];const g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",u)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:n}}function Qd(s,e,t,i){let r=new WeakMap;function n(c){const u=i.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function o(){r=new WeakMap}function a(c){const u=c.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:n,dispose:o}}const lc=new xt,qo=new rc(1,1),cc=new Yl,fc=new Tf,uc=new Ql,Ko=[],$o=[],Zo=new Float32Array(16),Jo=new Float32Array(9),jo=new Float32Array(4);function Hi(s,e,t){const i=s[0];if(i<=0||i>0)return s;const r=e*t;let n=Ko[r];if(n===void 0&&(n=new Float32Array(r),Ko[r]=n),e!==0){i.toArray(n,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(n,a)}return n}function dt(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function pt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function is(s,e){let t=$o[e];t===void 0&&(t=new Int32Array(e),$o[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function ep(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function tp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;s.uniform2fv(this.addr,e),pt(t,e)}}function np(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dt(t,e))return;s.uniform3fv(this.addr,e),pt(t,e)}}function ip(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;s.uniform4fv(this.addr,e),pt(t,e)}}function rp(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(dt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),pt(t,e)}else{if(dt(t,i))return;jo.set(i),s.uniformMatrix2fv(this.addr,!1,jo),pt(t,i)}}function sp(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(dt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),pt(t,e)}else{if(dt(t,i))return;Jo.set(i),s.uniformMatrix3fv(this.addr,!1,Jo),pt(t,i)}}function ap(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(dt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),pt(t,e)}else{if(dt(t,i))return;Zo.set(i),s.uniformMatrix4fv(this.addr,!1,Zo),pt(t,i)}}function op(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function lp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;s.uniform2iv(this.addr,e),pt(t,e)}}function cp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dt(t,e))return;s.uniform3iv(this.addr,e),pt(t,e)}}function fp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;s.uniform4iv(this.addr,e),pt(t,e)}}function up(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function hp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;s.uniform2uiv(this.addr,e),pt(t,e)}}function dp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dt(t,e))return;s.uniform3uiv(this.addr,e),pt(t,e)}}function pp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;s.uniform4uiv(this.addr,e),pt(t,e)}}function mp(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r);let n;this.type===s.SAMPLER_2D_SHADOW?(qo.compareFunction=Wl,n=qo):n=lc,t.setTexture2D(e||n,r)}function gp(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||fc,r)}function vp(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||uc,r)}function xp(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||cc,r)}function _p(s){switch(s){case 5126:return ep;case 35664:return tp;case 35665:return np;case 35666:return ip;case 35674:return rp;case 35675:return sp;case 35676:return ap;case 5124:case 35670:return op;case 35667:case 35671:return lp;case 35668:case 35672:return cp;case 35669:case 35673:return fp;case 5125:return up;case 36294:return hp;case 36295:return dp;case 36296:return pp;case 35678:case 36198:case 36298:case 36306:case 35682:return mp;case 35679:case 36299:case 36307:return gp;case 35680:case 36300:case 36308:case 36293:return vp;case 36289:case 36303:case 36311:case 36292:return xp}}function Mp(s,e){s.uniform1fv(this.addr,e)}function Sp(s,e){const t=Hi(e,this.size,2);s.uniform2fv(this.addr,t)}function yp(s,e){const t=Hi(e,this.size,3);s.uniform3fv(this.addr,t)}function Ep(s,e){const t=Hi(e,this.size,4);s.uniform4fv(this.addr,t)}function Tp(s,e){const t=Hi(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Ap(s,e){const t=Hi(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function bp(s,e){const t=Hi(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function wp(s,e){s.uniform1iv(this.addr,e)}function Rp(s,e){s.uniform2iv(this.addr,e)}function Cp(s,e){s.uniform3iv(this.addr,e)}function Pp(s,e){s.uniform4iv(this.addr,e)}function Dp(s,e){s.uniform1uiv(this.addr,e)}function Lp(s,e){s.uniform2uiv(this.addr,e)}function Ip(s,e){s.uniform3uiv(this.addr,e)}function Up(s,e){s.uniform4uiv(this.addr,e)}function Fp(s,e,t){const i=this.cache,r=e.length,n=is(t,r);dt(i,n)||(s.uniform1iv(this.addr,n),pt(i,n));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||lc,n[o])}function Np(s,e,t){const i=this.cache,r=e.length,n=is(t,r);dt(i,n)||(s.uniform1iv(this.addr,n),pt(i,n));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||fc,n[o])}function Op(s,e,t){const i=this.cache,r=e.length,n=is(t,r);dt(i,n)||(s.uniform1iv(this.addr,n),pt(i,n));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||uc,n[o])}function Bp(s,e,t){const i=this.cache,r=e.length,n=is(t,r);dt(i,n)||(s.uniform1iv(this.addr,n),pt(i,n));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||cc,n[o])}function zp(s){switch(s){case 5126:return Mp;case 35664:return Sp;case 35665:return yp;case 35666:return Ep;case 35674:return Tp;case 35675:return Ap;case 35676:return bp;case 5124:case 35670:return wp;case 35667:case 35671:return Rp;case 35668:case 35672:return Cp;case 35669:case 35673:return Pp;case 5125:return Dp;case 36294:return Lp;case 36295:return Ip;case 36296:return Up;case 35678:case 36198:case 36298:case 36306:case 35682:return Fp;case 35679:case 36299:case 36307:return Np;case 35680:case 36300:case 36308:case 36293:return Op;case 36289:case 36303:case 36311:case 36292:return Bp}}class Hp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_p(t.type)}}class kp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zp(t.type)}}class Vp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let n=0,o=r.length;n!==o;++n){const a=r[n];a.setValue(e,t[a.id],i)}}}const Hs=/(\w+)(\])?(\[|\.)?/g;function Qo(s,e){s.seq.push(e),s.map[e.id]=e}function Gp(s,e,t){const i=s.name,r=i.length;for(Hs.lastIndex=0;;){const n=Hs.exec(i),o=Hs.lastIndex;let a=n[1];const c=n[2]==="]",u=n[3];if(c&&(a=a|0),u===void 0||u==="["&&o+2===r){Qo(t,u===void 0?new Hp(a,s,e):new kp(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new Vp(a),Qo(t,d)),t=d}}}class Kr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const n=e.getActiveUniform(t,r),o=e.getUniformLocation(t,n.name);Gp(n,o,this)}}setValue(e,t,i,r){const n=this.map[t];n!==void 0&&n.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let n=0,o=t.length;n!==o;++n){const a=t[n],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,n=e.length;r!==n;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function el(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const Wp=37297;let Xp=0;function Yp(s,e){const t=s.split(`
`),i=[],r=Math.max(e-6,0),n=Math.min(e+6,t.length);for(let o=r;o<n;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const tl=new Ge;function qp(s){je._getMatrix(tl,je.workingColorSpace,s);const e=`mat3( ${tl.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(s)){case Jr:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function nl(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),n=(s.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";const o=/ERROR: 0:(\d+)/.exec(n);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+n+`

`+Yp(s.getShaderSource(e),a)}else return n}function Kp(s,e){const t=qp(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $p(s,e){let t;switch(e){case Zc:t="Linear";break;case Jc:t="Reinhard";break;case jc:t="Cineon";break;case Qc:t="ACESFilmic";break;case tf:t="AgX";break;case nf:t="Neutral";break;case ef:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const kr=new q;function Zp(){je.getLuminanceCoefficients(kr);const s=kr.x.toFixed(4),e=kr.y.toFixed(4),t=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jp(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function jp(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Qp(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const n=s.getActiveAttrib(e,r),o=n.name;let a=1;n.type===s.FLOAT_MAT2&&(a=2),n.type===s.FLOAT_MAT3&&(a=3),n.type===s.FLOAT_MAT4&&(a=4),t[o]={type:n.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function tr(s){return s!==""}function il(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rl(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const em=/^[ \t]*#include +<([\w\d./]+)>/gm;function za(s){return s.replace(em,nm)}const tm=new Map;function nm(s,e){let t=Xe[e];if(t===void 0){const i=tm.get(e);if(i!==void 0)t=Xe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return za(t)}const im=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sl(s){return s.replace(im,rm)}function rm(s,e,t,i){let r="";for(let n=parseInt(e);n<parseInt(t);n++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return r}function al(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function sm(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Il?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Cc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===fn&&(e="SHADOWMAP_TYPE_VSM"),e}function am(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Li:case Ii:e="ENVMAP_TYPE_CUBE";break;case ns:e="ENVMAP_TYPE_CUBE_UV";break}return e}function om(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ii&&(e="ENVMAP_MODE_REFRACTION"),e}function lm(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ul:e="ENVMAP_BLENDING_MULTIPLY";break;case Kc:e="ENVMAP_BLENDING_MIX";break;case $c:e="ENVMAP_BLENDING_ADD";break}return e}function cm(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function fm(s,e,t,i){const r=s.getContext(),n=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=sm(t),u=am(t),f=om(t),d=lm(t),h=cm(t),l=Jp(t),m=jp(n),g=r.createProgram();let p,v,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(tr).join(`
`),p.length>0&&(p+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(tr).join(`
`),v.length>0&&(v+=`
`)):(p=[al(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),v=[al(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cn?"#define TONE_MAPPING":"",t.toneMapping!==Cn?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Cn?$p("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Kp("linearToOutputTexel",t.outputColorSpace),Zp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tr).join(`
`)),o=za(o),o=il(o,t),o=rl(o,t),a=za(a),a=il(a,t),a=rl(a,t),o=sl(o),a=sl(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,p=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["#define varying in",t.glslVersion===_o?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_o?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const b=A+p+o,T=A+v+a,x=el(r,r.VERTEX_SHADER,b),y=el(r,r.FRAGMENT_SHADER,T);r.attachShader(g,x),r.attachShader(g,y),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function S(w){if(s.debug.checkShaderErrors){const R=r.getProgramInfoLog(g)||"",L=r.getShaderInfoLog(x)||"",H=r.getShaderInfoLog(y)||"",U=R.trim(),z=L.trim(),N=H.trim();let F=!0,O=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,g,x,y);else{const V=nl(r,x,"vertex"),k=nl(r,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+V+`
`+k)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(z===""||N==="")&&(O=!1);O&&(w.diagnostics={runnable:F,programLog:U,vertexShader:{log:z,prefix:p},fragmentShader:{log:N,prefix:v}})}r.deleteShader(x),r.deleteShader(y),E=new Kr(r,g),_=Qp(r,g)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(g,Wp)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xp++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=y,this}let um=0;class hm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),n=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(n)===!1&&(o.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new dm(e),t.set(e,i)),i}}class dm{constructor(e){this.id=um++,this.code=e,this.usedTimes=0}}function pm(s,e,t,i,r,n,o){const a=new ql,c=new hm,u=new Set,f=[],d=r.logarithmicDepthBuffer,h=r.vertexTextures;let l=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return u.add(_),_===0?"uv":`uv${_}`}function p(_,M,w,R,L){const H=R.fog,U=L.geometry,z=_.isMeshStandardMaterial?R.environment:null,N=(_.isMeshStandardMaterial?t:e).get(_.envMap||z),F=N&&N.mapping===ns?N.image.height:null,O=m[_.type];_.precision!==null&&(l=r.getMaxPrecision(_.precision),l!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",l,"instead."));const V=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,k=V!==void 0?V.length:0;let te=0;U.morphAttributes.position!==void 0&&(te=1),U.morphAttributes.normal!==void 0&&(te=2),U.morphAttributes.color!==void 0&&(te=3);let ie,Te,Ce,Y;if(O){const $e=Zt[O];ie=$e.vertexShader,Te=$e.fragmentShader}else ie=_.vertexShader,Te=_.fragmentShader,c.update(_),Ce=c.getVertexShaderID(_),Y=c.getFragmentShaderID(_);const Q=s.getRenderTarget(),ve=s.state.buffers.depth.getReversed(),we=L.isInstancedMesh===!0,ye=L.isBatchedMesh===!0,Ne=!!_.map,le=!!_.matcap,D=!!N,ne=!!_.aoMap,he=!!_.lightMap,ue=!!_.bumpMap,ee=!!_.normalMap,He=!!_.displacementMap,xe=!!_.emissiveMap,Fe=!!_.metalnessMap,Qe=!!_.roughnessMap,We=_.anisotropy>0,I=_.clearcoat>0,C=_.dispersion>0,X=_.iridescence>0,j=_.sheen>0,oe=_.transmission>0,Z=We&&!!_.anisotropyMap,Ae=I&&!!_.clearcoatMap,ce=I&&!!_.clearcoatNormalMap,Re=I&&!!_.clearcoatRoughnessMap,Le=X&&!!_.iridescenceMap,pe=X&&!!_.iridescenceThicknessMap,se=j&&!!_.sheenColorMap,be=j&&!!_.sheenRoughnessMap,Ee=!!_.specularMap,_e=!!_.specularColorMap,de=!!_.specularIntensityMap,B=oe&&!!_.transmissionMap,J=oe&&!!_.thicknessMap,ae=!!_.gradientMap,ge=!!_.alphaMap,fe=_.alphaTest>0,re=!!_.alphaHash,Ie=!!_.extensions;let Ve=Cn;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ve=s.toneMapping);const tt={shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:ie,fragmentShader:Te,defines:_.defines,customVertexShaderID:Ce,customFragmentShaderID:Y,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:l,batching:ye,batchingColor:ye&&L._colorsTexture!==null,instancing:we,instancingColor:we&&L.instanceColor!==null,instancingMorph:we&&L.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Q===null?s.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ui,alphaToCoverage:!!_.alphaToCoverage,map:Ne,matcap:le,envMap:D,envMapMode:D&&N.mapping,envMapCubeUVHeight:F,aoMap:ne,lightMap:he,bumpMap:ue,normalMap:ee,displacementMap:h&&He,emissiveMap:xe,normalMapObjectSpace:ee&&_.normalMapType===lf,normalMapTangentSpace:ee&&_.normalMapType===of,metalnessMap:Fe,roughnessMap:Qe,anisotropy:We,anisotropyMap:Z,clearcoat:I,clearcoatMap:Ae,clearcoatNormalMap:ce,clearcoatRoughnessMap:Re,dispersion:C,iridescence:X,iridescenceMap:Le,iridescenceThicknessMap:pe,sheen:j,sheenColorMap:se,sheenRoughnessMap:be,specularMap:Ee,specularColorMap:_e,specularIntensityMap:de,transmission:oe,transmissionMap:B,thicknessMap:J,gradientMap:ae,opaque:_.transparent===!1&&_.blending===bi&&_.alphaToCoverage===!1,alphaMap:ge,alphaTest:fe,alphaHash:re,combine:_.combine,mapUv:Ne&&g(_.map.channel),aoMapUv:ne&&g(_.aoMap.channel),lightMapUv:he&&g(_.lightMap.channel),bumpMapUv:ue&&g(_.bumpMap.channel),normalMapUv:ee&&g(_.normalMap.channel),displacementMapUv:He&&g(_.displacementMap.channel),emissiveMapUv:xe&&g(_.emissiveMap.channel),metalnessMapUv:Fe&&g(_.metalnessMap.channel),roughnessMapUv:Qe&&g(_.roughnessMap.channel),anisotropyMapUv:Z&&g(_.anisotropyMap.channel),clearcoatMapUv:Ae&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:ce&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:se&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:be&&g(_.sheenRoughnessMap.channel),specularMapUv:Ee&&g(_.specularMap.channel),specularColorMapUv:_e&&g(_.specularColorMap.channel),specularIntensityMapUv:de&&g(_.specularIntensityMap.channel),transmissionMapUv:B&&g(_.transmissionMap.channel),thicknessMapUv:J&&g(_.thicknessMap.channel),alphaMapUv:ge&&g(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ee||We),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(Ne||ge),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ve,skinning:L.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:te,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ve,decodeVideoTexture:Ne&&_.map.isVideoTexture===!0&&je.getTransfer(_.map.colorSpace)===it,decodeVideoTextureEmissive:xe&&_.emissiveMap.isVideoTexture===!0&&je.getTransfer(_.emissiveMap.colorSpace)===it,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Vt,flipSided:_.side===Tt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ie&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&_.extensions.multiDraw===!0||ye)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return tt.vertexUv1s=u.has(1),tt.vertexUv2s=u.has(2),tt.vertexUv3s=u.has(3),u.clear(),tt}function v(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const w in _.defines)M.push(w),M.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(A(M,_),b(M,_),M.push(s.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function A(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function b(_,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),_.push(a.mask)}function T(_){const M=m[_.type];let w;if(M){const R=Zt[M];w=Bf.clone(R.uniforms)}else w=_.uniforms;return w}function x(_,M){let w;for(let R=0,L=f.length;R<L;R++){const H=f[R];if(H.cacheKey===M){w=H,++w.usedTimes;break}}return w===void 0&&(w=new fm(s,M,_,n),f.push(w)),w}function y(_){if(--_.usedTimes===0){const M=f.indexOf(_);f[M]=f[f.length-1],f.pop(),_.destroy()}}function S(_){c.remove(_)}function E(){c.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:T,acquireProgram:x,releaseProgram:y,releaseShaderCache:S,programs:f,dispose:E}}function mm(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function r(o,a,c){s.get(o)[a]=c}function n(){s=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:n}}function gm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function ol(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ll(){const s=[];let e=0;const t=[],i=[],r=[];function n(){e=0,t.length=0,i.length=0,r.length=0}function o(d,h,l,m,g,p){let v=s[e];return v===void 0?(v={id:d.id,object:d,geometry:h,material:l,groupOrder:m,renderOrder:d.renderOrder,z:g,group:p},s[e]=v):(v.id=d.id,v.object=d,v.geometry=h,v.material=l,v.groupOrder=m,v.renderOrder=d.renderOrder,v.z=g,v.group=p),e++,v}function a(d,h,l,m,g,p){const v=o(d,h,l,m,g,p);l.transmission>0?i.push(v):l.transparent===!0?r.push(v):t.push(v)}function c(d,h,l,m,g,p){const v=o(d,h,l,m,g,p);l.transmission>0?i.unshift(v):l.transparent===!0?r.unshift(v):t.unshift(v)}function u(d,h){t.length>1&&t.sort(d||gm),i.length>1&&i.sort(h||ol),r.length>1&&r.sort(h||ol)}function f(){for(let d=e,h=s.length;d<h;d++){const l=s[d];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:t,transmissive:i,transparent:r,init:n,push:a,unshift:c,finish:f,sort:u}}function vm(){let s=new WeakMap;function e(i,r){const n=s.get(i);let o;return n===void 0?(o=new ll,s.set(i,[o])):r>=n.length?(o=new ll,n.push(o)):o=n[r],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function xm(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new et};break;case"SpotLight":t={position:new q,direction:new q,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new q,halfWidth:new q,halfHeight:new q};break}return s[e.id]=t,t}}}function _m(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Mm=0;function Sm(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function ym(s){const e=new xm,t=_m(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new q);const r=new q,n=new ht,o=new ht;function a(u){let f=0,d=0,h=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let l=0,m=0,g=0,p=0,v=0,A=0,b=0,T=0,x=0,y=0,S=0;u.sort(Sm);for(let _=0,M=u.length;_<M;_++){const w=u[_],R=w.color,L=w.intensity,H=w.distance,U=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)f+=R.r*L,d+=R.g*L,h+=R.b*L;else if(w.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(w.sh.coefficients[z],L);S++}else if(w.isDirectionalLight){const z=e.get(w);if(z.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const N=w.shadow,F=t.get(w);F.shadowIntensity=N.intensity,F.shadowBias=N.bias,F.shadowNormalBias=N.normalBias,F.shadowRadius=N.radius,F.shadowMapSize=N.mapSize,i.directionalShadow[l]=F,i.directionalShadowMap[l]=U,i.directionalShadowMatrix[l]=w.shadow.matrix,A++}i.directional[l]=z,l++}else if(w.isSpotLight){const z=e.get(w);z.position.setFromMatrixPosition(w.matrixWorld),z.color.copy(R).multiplyScalar(L),z.distance=H,z.coneCos=Math.cos(w.angle),z.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),z.decay=w.decay,i.spot[g]=z;const N=w.shadow;if(w.map&&(i.spotLightMap[x]=w.map,x++,N.updateMatrices(w),w.castShadow&&y++),i.spotLightMatrix[g]=N.matrix,w.castShadow){const F=t.get(w);F.shadowIntensity=N.intensity,F.shadowBias=N.bias,F.shadowNormalBias=N.normalBias,F.shadowRadius=N.radius,F.shadowMapSize=N.mapSize,i.spotShadow[g]=F,i.spotShadowMap[g]=U,T++}g++}else if(w.isRectAreaLight){const z=e.get(w);z.color.copy(R).multiplyScalar(L),z.halfWidth.set(w.width*.5,0,0),z.halfHeight.set(0,w.height*.5,0),i.rectArea[p]=z,p++}else if(w.isPointLight){const z=e.get(w);if(z.color.copy(w.color).multiplyScalar(w.intensity),z.distance=w.distance,z.decay=w.decay,w.castShadow){const N=w.shadow,F=t.get(w);F.shadowIntensity=N.intensity,F.shadowBias=N.bias,F.shadowNormalBias=N.normalBias,F.shadowRadius=N.radius,F.shadowMapSize=N.mapSize,F.shadowCameraNear=N.camera.near,F.shadowCameraFar=N.camera.far,i.pointShadow[m]=F,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=w.shadow.matrix,b++}i.point[m]=z,m++}else if(w.isHemisphereLight){const z=e.get(w);z.skyColor.copy(w.color).multiplyScalar(L),z.groundColor.copy(w.groundColor).multiplyScalar(L),i.hemi[v]=z,v++}}p>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=h;const E=i.hash;(E.directionalLength!==l||E.pointLength!==m||E.spotLength!==g||E.rectAreaLength!==p||E.hemiLength!==v||E.numDirectionalShadows!==A||E.numPointShadows!==b||E.numSpotShadows!==T||E.numSpotMaps!==x||E.numLightProbes!==S)&&(i.directional.length=l,i.spot.length=g,i.rectArea.length=p,i.point.length=m,i.hemi.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=T+x-y,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=S,E.directionalLength=l,E.pointLength=m,E.spotLength=g,E.rectAreaLength=p,E.hemiLength=v,E.numDirectionalShadows=A,E.numPointShadows=b,E.numSpotShadows=T,E.numSpotMaps=x,E.numLightProbes=S,i.version=Mm++)}function c(u,f){let d=0,h=0,l=0,m=0,g=0;const p=f.matrixWorldInverse;for(let v=0,A=u.length;v<A;v++){const b=u[v];if(b.isDirectionalLight){const T=i.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),d++}else if(b.isSpotLight){const T=i.spot[l];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),l++}else if(b.isRectAreaLight){const T=i.rectArea[m];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),o.identity(),n.copy(b.matrixWorld),n.premultiply(p),o.extractRotation(n),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){const T=i.point[h];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),h++}else if(b.isHemisphereLight){const T=i.hemi[g];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:i}}function cl(s){const e=new ym(s),t=[],i=[];function r(f){u.camera=f,t.length=0,i.length=0}function n(f){t.push(f)}function o(f){i.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}const u={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:a,setupLightsView:c,pushLight:n,pushShadow:o}}function Em(s){let e=new WeakMap;function t(r,n=0){const o=e.get(r);let a;return o===void 0?(a=new cl(s),e.set(r,[a])):n>=o.length?(a=new cl(s),o.push(a)):a=o[n],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Tm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Am=`uniform sampler2D shadow_pass;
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
}`;function bm(s,e,t){let i=new nc;const r=new qe,n=new qe,o=new ft,a=new $f({depthPacking:af}),c=new Zf,u={},f=t.maxTextureSize,d={[Dn]:Tt,[Tt]:Dn,[Vt]:Vt},h=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:Tm,fragmentShader:Am}),l=h.clone();l.defines.HORIZONTAL_PASS=1;const m=new gn;m.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ft(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Il;let v=this.type;this.render=function(y,S,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;const _=s.getRenderTarget(),M=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),R=s.state;R.setBlending(Rn),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const L=v!==fn&&this.type===fn,H=v===fn&&this.type!==fn;for(let U=0,z=y.length;U<z;U++){const N=y[U],F=N.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);const O=F.getFrameExtents();if(r.multiply(O),n.copy(F.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(n.x=Math.floor(f/O.x),r.x=n.x*O.x,F.mapSize.x=n.x),r.y>f&&(n.y=Math.floor(f/O.y),r.y=n.y*O.y,F.mapSize.y=n.y)),F.map===null||L===!0||H===!0){const k=this.type!==fn?{minFilter:Wt,magFilter:Wt}:{};F.map!==null&&F.map.dispose(),F.map=new ni(r.x,r.y,k),F.map.texture.name=N.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();const V=F.getViewportCount();for(let k=0;k<V;k++){const te=F.getViewport(k);o.set(n.x*te.x,n.y*te.y,n.x*te.z,n.y*te.w),R.viewport(o),F.updateMatrices(N,k),i=F.getFrustum(),T(S,E,F.camera,N,this.type)}F.isPointLightShadow!==!0&&this.type===fn&&A(F,E),F.needsUpdate=!1}v=this.type,p.needsUpdate=!1,s.setRenderTarget(_,M,w)};function A(y,S){const E=e.update(g);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,l.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,l.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new ni(r.x,r.y)),h.uniforms.shadow_pass.value=y.map.texture,h.uniforms.resolution.value=y.mapSize,h.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(S,null,E,h,g,null),l.uniforms.shadow_pass.value=y.mapPass.texture,l.uniforms.resolution.value=y.mapSize,l.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(S,null,E,l,g,null)}function b(y,S,E,_){let M=null;const w=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(w!==void 0)M=w;else if(M=E.isPointLight===!0?c:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const R=M.uuid,L=S.uuid;let H=u[R];H===void 0&&(H={},u[R]=H);let U=H[L];U===void 0&&(U=M.clone(),H[L]=U,S.addEventListener("dispose",x)),M=U}if(M.visible=S.visible,M.wireframe=S.wireframe,_===fn?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:d[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const R=s.properties.get(M);R.light=E}return M}function T(y,S,E,_,M){if(y.visible===!1)return;if(y.layers.test(S.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&M===fn)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);const L=e.update(y),H=y.material;if(Array.isArray(H)){const U=L.groups;for(let z=0,N=U.length;z<N;z++){const F=U[z],O=H[F.materialIndex];if(O&&O.visible){const V=b(y,O,_,M);y.onBeforeShadow(s,y,S,E,L,V,F),s.renderBufferDirect(E,null,L,V,y,F),y.onAfterShadow(s,y,S,E,L,V,F)}}}else if(H.visible){const U=b(y,H,_,M);y.onBeforeShadow(s,y,S,E,L,U,null),s.renderBufferDirect(E,null,L,U,y,null),y.onAfterShadow(s,y,S,E,L,U,null)}}const R=y.children;for(let L=0,H=R.length;L<H;L++)T(R[L],S,E,_,M)}function x(y){y.target.removeEventListener("dispose",x);for(const E in u){const _=u[E],M=y.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}const wm={[js]:Qs,[ea]:ia,[ta]:ra,[Di]:na,[Qs]:js,[ia]:ea,[ra]:ta,[na]:Di};function Rm(s,e){function t(){let B=!1;const J=new ft;let ae=null;const ge=new ft(0,0,0,0);return{setMask:function(fe){ae!==fe&&!B&&(s.colorMask(fe,fe,fe,fe),ae=fe)},setLocked:function(fe){B=fe},setClear:function(fe,re,Ie,Ve,tt){tt===!0&&(fe*=Ve,re*=Ve,Ie*=Ve),J.set(fe,re,Ie,Ve),ge.equals(J)===!1&&(s.clearColor(fe,re,Ie,Ve),ge.copy(J))},reset:function(){B=!1,ae=null,ge.set(-1,0,0,0)}}}function i(){let B=!1,J=!1,ae=null,ge=null,fe=null;return{setReversed:function(re){if(J!==re){const Ie=e.get("EXT_clip_control");re?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),J=re;const Ve=fe;fe=null,this.setClear(Ve)}},getReversed:function(){return J},setTest:function(re){re?Q(s.DEPTH_TEST):ve(s.DEPTH_TEST)},setMask:function(re){ae!==re&&!B&&(s.depthMask(re),ae=re)},setFunc:function(re){if(J&&(re=wm[re]),ge!==re){switch(re){case js:s.depthFunc(s.NEVER);break;case Qs:s.depthFunc(s.ALWAYS);break;case ea:s.depthFunc(s.LESS);break;case Di:s.depthFunc(s.LEQUAL);break;case ta:s.depthFunc(s.EQUAL);break;case na:s.depthFunc(s.GEQUAL);break;case ia:s.depthFunc(s.GREATER);break;case ra:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ge=re}},setLocked:function(re){B=re},setClear:function(re){fe!==re&&(J&&(re=1-re),s.clearDepth(re),fe=re)},reset:function(){B=!1,ae=null,ge=null,fe=null,J=!1}}}function r(){let B=!1,J=null,ae=null,ge=null,fe=null,re=null,Ie=null,Ve=null,tt=null;return{setTest:function($e){B||($e?Q(s.STENCIL_TEST):ve(s.STENCIL_TEST))},setMask:function($e){J!==$e&&!B&&(s.stencilMask($e),J=$e)},setFunc:function($e,tn,Yt){(ae!==$e||ge!==tn||fe!==Yt)&&(s.stencilFunc($e,tn,Yt),ae=$e,ge=tn,fe=Yt)},setOp:function($e,tn,Yt){(re!==$e||Ie!==tn||Ve!==Yt)&&(s.stencilOp($e,tn,Yt),re=$e,Ie=tn,Ve=Yt)},setLocked:function($e){B=$e},setClear:function($e){tt!==$e&&(s.clearStencil($e),tt=$e)},reset:function(){B=!1,J=null,ae=null,ge=null,fe=null,re=null,Ie=null,Ve=null,tt=null}}}const n=new t,o=new i,a=new r,c=new WeakMap,u=new WeakMap;let f={},d={},h=new WeakMap,l=[],m=null,g=!1,p=null,v=null,A=null,b=null,T=null,x=null,y=null,S=new et(0,0,0),E=0,_=!1,M=null,w=null,R=null,L=null,H=null;const U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,N=0;const F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(F)[1]),z=N>=1):F.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),z=N>=2);let O=null,V={};const k=s.getParameter(s.SCISSOR_BOX),te=s.getParameter(s.VIEWPORT),ie=new ft().fromArray(k),Te=new ft().fromArray(te);function Ce(B,J,ae,ge){const fe=new Uint8Array(4),re=s.createTexture();s.bindTexture(B,re),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ie=0;Ie<ae;Ie++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(J,0,s.RGBA,1,1,ge,0,s.RGBA,s.UNSIGNED_BYTE,fe):s.texImage2D(J+Ie,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,fe);return re}const Y={};Y[s.TEXTURE_2D]=Ce(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=Ce(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=Ce(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=Ce(s.TEXTURE_3D,s.TEXTURE_3D,1,1),n.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(s.DEPTH_TEST),o.setFunc(Di),ue(!1),ee(po),Q(s.CULL_FACE),ne(Rn);function Q(B){f[B]!==!0&&(s.enable(B),f[B]=!0)}function ve(B){f[B]!==!1&&(s.disable(B),f[B]=!1)}function we(B,J){return d[B]!==J?(s.bindFramebuffer(B,J),d[B]=J,B===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=J),B===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=J),!0):!1}function ye(B,J){let ae=l,ge=!1;if(B){ae=h.get(J),ae===void 0&&(ae=[],h.set(J,ae));const fe=B.textures;if(ae.length!==fe.length||ae[0]!==s.COLOR_ATTACHMENT0){for(let re=0,Ie=fe.length;re<Ie;re++)ae[re]=s.COLOR_ATTACHMENT0+re;ae.length=fe.length,ge=!0}}else ae[0]!==s.BACK&&(ae[0]=s.BACK,ge=!0);ge&&s.drawBuffers(ae)}function Ne(B){return m!==B?(s.useProgram(B),m=B,!0):!1}const le={[Yn]:s.FUNC_ADD,[Dc]:s.FUNC_SUBTRACT,[Lc]:s.FUNC_REVERSE_SUBTRACT};le[Ic]=s.MIN,le[Uc]=s.MAX;const D={[Fc]:s.ZERO,[Nc]:s.ONE,[Oc]:s.SRC_COLOR,[Zs]:s.SRC_ALPHA,[Gc]:s.SRC_ALPHA_SATURATE,[kc]:s.DST_COLOR,[zc]:s.DST_ALPHA,[Bc]:s.ONE_MINUS_SRC_COLOR,[Js]:s.ONE_MINUS_SRC_ALPHA,[Vc]:s.ONE_MINUS_DST_COLOR,[Hc]:s.ONE_MINUS_DST_ALPHA,[Wc]:s.CONSTANT_COLOR,[Xc]:s.ONE_MINUS_CONSTANT_COLOR,[Yc]:s.CONSTANT_ALPHA,[qc]:s.ONE_MINUS_CONSTANT_ALPHA};function ne(B,J,ae,ge,fe,re,Ie,Ve,tt,$e){if(B===Rn){g===!0&&(ve(s.BLEND),g=!1);return}if(g===!1&&(Q(s.BLEND),g=!0),B!==Pc){if(B!==p||$e!==_){if((v!==Yn||T!==Yn)&&(s.blendEquation(s.FUNC_ADD),v=Yn,T=Yn),$e)switch(B){case bi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mo:s.blendFunc(s.ONE,s.ONE);break;case go:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case vo:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case bi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case go:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}A=null,b=null,x=null,y=null,S.set(0,0,0),E=0,p=B,_=$e}return}fe=fe||J,re=re||ae,Ie=Ie||ge,(J!==v||fe!==T)&&(s.blendEquationSeparate(le[J],le[fe]),v=J,T=fe),(ae!==A||ge!==b||re!==x||Ie!==y)&&(s.blendFuncSeparate(D[ae],D[ge],D[re],D[Ie]),A=ae,b=ge,x=re,y=Ie),(Ve.equals(S)===!1||tt!==E)&&(s.blendColor(Ve.r,Ve.g,Ve.b,tt),S.copy(Ve),E=tt),p=B,_=!1}function he(B,J){B.side===Vt?ve(s.CULL_FACE):Q(s.CULL_FACE);let ae=B.side===Tt;J&&(ae=!ae),ue(ae),B.blending===bi&&B.transparent===!1?ne(Rn):ne(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),n.setMask(B.colorWrite);const ge=B.stencilWrite;a.setTest(ge),ge&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),xe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Q(s.SAMPLE_ALPHA_TO_COVERAGE):ve(s.SAMPLE_ALPHA_TO_COVERAGE)}function ue(B){M!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),M=B)}function ee(B){B!==wc?(Q(s.CULL_FACE),B!==w&&(B===po?s.cullFace(s.BACK):B===Rc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ve(s.CULL_FACE),w=B}function He(B){B!==R&&(z&&s.lineWidth(B),R=B)}function xe(B,J,ae){B?(Q(s.POLYGON_OFFSET_FILL),(L!==J||H!==ae)&&(s.polygonOffset(J,ae),L=J,H=ae)):ve(s.POLYGON_OFFSET_FILL)}function Fe(B){B?Q(s.SCISSOR_TEST):ve(s.SCISSOR_TEST)}function Qe(B){B===void 0&&(B=s.TEXTURE0+U-1),O!==B&&(s.activeTexture(B),O=B)}function We(B,J,ae){ae===void 0&&(O===null?ae=s.TEXTURE0+U-1:ae=O);let ge=V[ae];ge===void 0&&(ge={type:void 0,texture:void 0},V[ae]=ge),(ge.type!==B||ge.texture!==J)&&(O!==ae&&(s.activeTexture(ae),O=ae),s.bindTexture(B,J||Y[B]),ge.type=B,ge.texture=J)}function I(){const B=V[O];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function C(){try{s.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function X(){try{s.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{s.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function oe(){try{s.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Z(){try{s.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ae(){try{s.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ce(){try{s.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(){try{s.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Le(){try{s.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pe(){try{s.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function se(B){ie.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),ie.copy(B))}function be(B){Te.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),Te.copy(B))}function Ee(B,J){let ae=u.get(J);ae===void 0&&(ae=new WeakMap,u.set(J,ae));let ge=ae.get(B);ge===void 0&&(ge=s.getUniformBlockIndex(J,B.name),ae.set(B,ge))}function _e(B,J){const ge=u.get(J).get(B);c.get(J)!==ge&&(s.uniformBlockBinding(J,ge,B.__bindingPointIndex),c.set(J,ge))}function de(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},O=null,V={},d={},h=new WeakMap,l=[],m=null,g=!1,p=null,v=null,A=null,b=null,T=null,x=null,y=null,S=new et(0,0,0),E=0,_=!1,M=null,w=null,R=null,L=null,H=null,ie.set(0,0,s.canvas.width,s.canvas.height),Te.set(0,0,s.canvas.width,s.canvas.height),n.reset(),o.reset(),a.reset()}return{buffers:{color:n,depth:o,stencil:a},enable:Q,disable:ve,bindFramebuffer:we,drawBuffers:ye,useProgram:Ne,setBlending:ne,setMaterial:he,setFlipSided:ue,setCullFace:ee,setLineWidth:He,setPolygonOffset:xe,setScissorTest:Fe,activeTexture:Qe,bindTexture:We,unbindTexture:I,compressedTexImage2D:C,compressedTexImage3D:X,texImage2D:Le,texImage3D:pe,updateUBOMapping:Ee,uniformBlockBinding:_e,texStorage2D:ce,texStorage3D:Re,texSubImage2D:j,texSubImage3D:oe,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ae,scissor:se,viewport:be,reset:de}}function Cm(s,e,t,i,r,n,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new qe,f=new WeakMap;let d;const h=new WeakMap;let l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,C){return l?new OffscreenCanvas(I,C):cr("canvas")}function g(I,C,X){let j=1;const oe=We(I);if((oe.width>X||oe.height>X)&&(j=X/Math.max(oe.width,oe.height)),j<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Z=Math.floor(j*oe.width),Ae=Math.floor(j*oe.height);d===void 0&&(d=m(Z,Ae));const ce=C?m(Z,Ae):d;return ce.width=Z,ce.height=Ae,ce.getContext("2d").drawImage(I,0,0,Z,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+Z+"x"+Ae+")."),ce}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),I;return I}function p(I){return I.generateMipmaps}function v(I){s.generateMipmap(I)}function A(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(I,C,X,j,oe=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Z=C;if(C===s.RED&&(X===s.FLOAT&&(Z=s.R32F),X===s.HALF_FLOAT&&(Z=s.R16F),X===s.UNSIGNED_BYTE&&(Z=s.R8)),C===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(Z=s.R8UI),X===s.UNSIGNED_SHORT&&(Z=s.R16UI),X===s.UNSIGNED_INT&&(Z=s.R32UI),X===s.BYTE&&(Z=s.R8I),X===s.SHORT&&(Z=s.R16I),X===s.INT&&(Z=s.R32I)),C===s.RG&&(X===s.FLOAT&&(Z=s.RG32F),X===s.HALF_FLOAT&&(Z=s.RG16F),X===s.UNSIGNED_BYTE&&(Z=s.RG8)),C===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(Z=s.RG8UI),X===s.UNSIGNED_SHORT&&(Z=s.RG16UI),X===s.UNSIGNED_INT&&(Z=s.RG32UI),X===s.BYTE&&(Z=s.RG8I),X===s.SHORT&&(Z=s.RG16I),X===s.INT&&(Z=s.RG32I)),C===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),X===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),X===s.UNSIGNED_INT&&(Z=s.RGB32UI),X===s.BYTE&&(Z=s.RGB8I),X===s.SHORT&&(Z=s.RGB16I),X===s.INT&&(Z=s.RGB32I)),C===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),X===s.UNSIGNED_INT&&(Z=s.RGBA32UI),X===s.BYTE&&(Z=s.RGBA8I),X===s.SHORT&&(Z=s.RGBA16I),X===s.INT&&(Z=s.RGBA32I)),C===s.RGB&&(X===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),C===s.RGBA){const Ae=oe?Jr:je.getTransfer(j);X===s.FLOAT&&(Z=s.RGBA32F),X===s.HALF_FLOAT&&(Z=s.RGBA16F),X===s.UNSIGNED_BYTE&&(Z=Ae===it?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function T(I,C){let X;return I?C===null||C===ti||C===ar?X=s.DEPTH24_STENCIL8:C===hn?X=s.DEPTH32F_STENCIL8:C===sr&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ti||C===ar?X=s.DEPTH_COMPONENT24:C===hn?X=s.DEPTH_COMPONENT32F:C===sr&&(X=s.DEPTH_COMPONENT16),X}function x(I,C){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Wt&&I.minFilter!==jt?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function y(I){const C=I.target;C.removeEventListener("dispose",y),E(C),C.isVideoTexture&&f.delete(C)}function S(I){const C=I.target;C.removeEventListener("dispose",S),M(C)}function E(I){const C=i.get(I);if(C.__webglInit===void 0)return;const X=I.source,j=h.get(X);if(j){const oe=j[C.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&_(I),Object.keys(j).length===0&&h.delete(X)}i.remove(I)}function _(I){const C=i.get(I);s.deleteTexture(C.__webglTexture);const X=I.source,j=h.get(X);delete j[C.__cacheKey],o.memory.textures--}function M(I){const C=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(C.__webglFramebuffer[j]))for(let oe=0;oe<C.__webglFramebuffer[j].length;oe++)s.deleteFramebuffer(C.__webglFramebuffer[j][oe]);else s.deleteFramebuffer(C.__webglFramebuffer[j]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[j])}else{if(Array.isArray(C.__webglFramebuffer))for(let j=0;j<C.__webglFramebuffer.length;j++)s.deleteFramebuffer(C.__webglFramebuffer[j]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let j=0;j<C.__webglColorRenderbuffer.length;j++)C.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[j]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const X=I.textures;for(let j=0,oe=X.length;j<oe;j++){const Z=i.get(X[j]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(X[j])}i.remove(I)}let w=0;function R(){w=0}function L(){const I=w;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),w+=1,I}function H(I){const C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function U(I,C){const X=i.get(I);if(I.isVideoTexture&&Fe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){const j=I.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(X,I,C);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+C)}function z(I,C){const X=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){Y(X,I,C);return}t.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+C)}function N(I,C){const X=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){Y(X,I,C);return}t.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+C)}function F(I,C){const X=i.get(I);if(I.version>0&&X.__version!==I.version){Q(X,I,C);return}t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+C)}const O={[oa]:s.REPEAT,[Jn]:s.CLAMP_TO_EDGE,[la]:s.MIRRORED_REPEAT},V={[Wt]:s.NEAREST,[rf]:s.NEAREST_MIPMAP_NEAREST,[xr]:s.NEAREST_MIPMAP_LINEAR,[jt]:s.LINEAR,[ls]:s.LINEAR_MIPMAP_NEAREST,[jn]:s.LINEAR_MIPMAP_LINEAR},k={[cf]:s.NEVER,[mf]:s.ALWAYS,[ff]:s.LESS,[Wl]:s.LEQUAL,[uf]:s.EQUAL,[pf]:s.GEQUAL,[hf]:s.GREATER,[df]:s.NOTEQUAL};function te(I,C){if(C.type===hn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===jt||C.magFilter===ls||C.magFilter===xr||C.magFilter===jn||C.minFilter===jt||C.minFilter===ls||C.minFilter===xr||C.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,O[C.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,O[C.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,O[C.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,V[C.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,V[C.minFilter]),C.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,k[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Wt||C.minFilter!==xr&&C.minFilter!==jn||C.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function ie(I,C){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",y));const j=C.source;let oe=h.get(j);oe===void 0&&(oe={},h.set(j,oe));const Z=H(C);if(Z!==I.__cacheKey){oe[Z]===void 0&&(oe[Z]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),oe[Z].usedTimes++;const Ae=oe[I.__cacheKey];Ae!==void 0&&(oe[I.__cacheKey].usedTimes--,Ae.usedTimes===0&&_(C)),I.__cacheKey=Z,I.__webglTexture=oe[Z].texture}return X}function Te(I,C,X){return Math.floor(Math.floor(I/X)/C)}function Ce(I,C,X,j){const Z=I.updateRanges;if(Z.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,X,j,C.data);else{Z.sort((pe,se)=>pe.start-se.start);let Ae=0;for(let pe=1;pe<Z.length;pe++){const se=Z[Ae],be=Z[pe],Ee=se.start+se.count,_e=Te(be.start,C.width,4),de=Te(se.start,C.width,4);be.start<=Ee+1&&_e===de&&Te(be.start+be.count-1,C.width,4)===_e?se.count=Math.max(se.count,be.start+be.count-se.start):(++Ae,Z[Ae]=be)}Z.length=Ae+1;const ce=s.getParameter(s.UNPACK_ROW_LENGTH),Re=s.getParameter(s.UNPACK_SKIP_PIXELS),Le=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let pe=0,se=Z.length;pe<se;pe++){const be=Z[pe],Ee=Math.floor(be.start/4),_e=Math.ceil(be.count/4),de=Ee%C.width,B=Math.floor(Ee/C.width),J=_e,ae=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,de),s.pixelStorei(s.UNPACK_SKIP_ROWS,B),t.texSubImage2D(s.TEXTURE_2D,0,de,B,J,ae,X,j,C.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ce),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Re),s.pixelStorei(s.UNPACK_SKIP_ROWS,Le)}}function Y(I,C,X){let j=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(j=s.TEXTURE_3D);const oe=ie(I,C),Z=C.source;t.bindTexture(j,I.__webglTexture,s.TEXTURE0+X);const Ae=i.get(Z);if(Z.version!==Ae.__version||oe===!0){t.activeTexture(s.TEXTURE0+X);const ce=je.getPrimaries(je.workingColorSpace),Re=C.colorSpace===Tn?null:je.getPrimaries(C.colorSpace),Le=C.colorSpace===Tn||ce===Re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let pe=g(C.image,!1,r.maxTextureSize);pe=Qe(C,pe);const se=n.convert(C.format,C.colorSpace),be=n.convert(C.type);let Ee=b(C.internalFormat,se,be,C.colorSpace,C.isVideoTexture);te(j,C);let _e;const de=C.mipmaps,B=C.isVideoTexture!==!0,J=Ae.__version===void 0||oe===!0,ae=Z.dataReady,ge=x(C,pe);if(C.isDepthTexture)Ee=T(C.format===lr,C.type),J&&(B?t.texStorage2D(s.TEXTURE_2D,1,Ee,pe.width,pe.height):t.texImage2D(s.TEXTURE_2D,0,Ee,pe.width,pe.height,0,se,be,null));else if(C.isDataTexture)if(de.length>0){B&&J&&t.texStorage2D(s.TEXTURE_2D,ge,Ee,de[0].width,de[0].height);for(let fe=0,re=de.length;fe<re;fe++)_e=de[fe],B?ae&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,_e.width,_e.height,se,be,_e.data):t.texImage2D(s.TEXTURE_2D,fe,Ee,_e.width,_e.height,0,se,be,_e.data);C.generateMipmaps=!1}else B?(J&&t.texStorage2D(s.TEXTURE_2D,ge,Ee,pe.width,pe.height),ae&&Ce(C,pe,se,be)):t.texImage2D(s.TEXTURE_2D,0,Ee,pe.width,pe.height,0,se,be,pe.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){B&&J&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,Ee,de[0].width,de[0].height,pe.depth);for(let fe=0,re=de.length;fe<re;fe++)if(_e=de[fe],C.format!==Gt)if(se!==null)if(B){if(ae)if(C.layerUpdates.size>0){const Ie=zo(_e.width,_e.height,C.format,C.type);for(const Ve of C.layerUpdates){const tt=_e.data.subarray(Ve*Ie/_e.data.BYTES_PER_ELEMENT,(Ve+1)*Ie/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,Ve,_e.width,_e.height,1,se,tt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,_e.width,_e.height,pe.depth,se,_e.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,fe,Ee,_e.width,_e.height,pe.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?ae&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,_e.width,_e.height,pe.depth,se,be,_e.data):t.texImage3D(s.TEXTURE_2D_ARRAY,fe,Ee,_e.width,_e.height,pe.depth,0,se,be,_e.data)}else{B&&J&&t.texStorage2D(s.TEXTURE_2D,ge,Ee,de[0].width,de[0].height);for(let fe=0,re=de.length;fe<re;fe++)_e=de[fe],C.format!==Gt?se!==null?B?ae&&t.compressedTexSubImage2D(s.TEXTURE_2D,fe,0,0,_e.width,_e.height,se,_e.data):t.compressedTexImage2D(s.TEXTURE_2D,fe,Ee,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?ae&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,_e.width,_e.height,se,be,_e.data):t.texImage2D(s.TEXTURE_2D,fe,Ee,_e.width,_e.height,0,se,be,_e.data)}else if(C.isDataArrayTexture)if(B){if(J&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,Ee,pe.width,pe.height,pe.depth),ae)if(C.layerUpdates.size>0){const fe=zo(pe.width,pe.height,C.format,C.type);for(const re of C.layerUpdates){const Ie=pe.data.subarray(re*fe/pe.data.BYTES_PER_ELEMENT,(re+1)*fe/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,re,pe.width,pe.height,1,se,be,Ie)}C.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,se,be,pe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ee,pe.width,pe.height,pe.depth,0,se,be,pe.data);else if(C.isData3DTexture)B?(J&&t.texStorage3D(s.TEXTURE_3D,ge,Ee,pe.width,pe.height,pe.depth),ae&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,se,be,pe.data)):t.texImage3D(s.TEXTURE_3D,0,Ee,pe.width,pe.height,pe.depth,0,se,be,pe.data);else if(C.isFramebufferTexture){if(J)if(B)t.texStorage2D(s.TEXTURE_2D,ge,Ee,pe.width,pe.height);else{let fe=pe.width,re=pe.height;for(let Ie=0;Ie<ge;Ie++)t.texImage2D(s.TEXTURE_2D,Ie,Ee,fe,re,0,se,be,null),fe>>=1,re>>=1}}else if(de.length>0){if(B&&J){const fe=We(de[0]);t.texStorage2D(s.TEXTURE_2D,ge,Ee,fe.width,fe.height)}for(let fe=0,re=de.length;fe<re;fe++)_e=de[fe],B?ae&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,se,be,_e):t.texImage2D(s.TEXTURE_2D,fe,Ee,se,be,_e);C.generateMipmaps=!1}else if(B){if(J){const fe=We(pe);t.texStorage2D(s.TEXTURE_2D,ge,Ee,fe.width,fe.height)}ae&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,se,be,pe)}else t.texImage2D(s.TEXTURE_2D,0,Ee,se,be,pe);p(C)&&v(j),Ae.__version=Z.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function Q(I,C,X){if(C.image.length!==6)return;const j=ie(I,C),oe=C.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+X);const Z=i.get(oe);if(oe.version!==Z.__version||j===!0){t.activeTexture(s.TEXTURE0+X);const Ae=je.getPrimaries(je.workingColorSpace),ce=C.colorSpace===Tn?null:je.getPrimaries(C.colorSpace),Re=C.colorSpace===Tn||Ae===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const Le=C.isCompressedTexture||C.image[0].isCompressedTexture,pe=C.image[0]&&C.image[0].isDataTexture,se=[];for(let re=0;re<6;re++)!Le&&!pe?se[re]=g(C.image[re],!0,r.maxCubemapSize):se[re]=pe?C.image[re].image:C.image[re],se[re]=Qe(C,se[re]);const be=se[0],Ee=n.convert(C.format,C.colorSpace),_e=n.convert(C.type),de=b(C.internalFormat,Ee,_e,C.colorSpace),B=C.isVideoTexture!==!0,J=Z.__version===void 0||j===!0,ae=oe.dataReady;let ge=x(C,be);te(s.TEXTURE_CUBE_MAP,C);let fe;if(Le){B&&J&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,de,be.width,be.height);for(let re=0;re<6;re++){fe=se[re].mipmaps;for(let Ie=0;Ie<fe.length;Ie++){const Ve=fe[Ie];C.format!==Gt?Ee!==null?B?ae&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie,0,0,Ve.width,Ve.height,Ee,Ve.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie,de,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie,0,0,Ve.width,Ve.height,Ee,_e,Ve.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie,de,Ve.width,Ve.height,0,Ee,_e,Ve.data)}}}else{if(fe=C.mipmaps,B&&J){fe.length>0&&ge++;const re=We(se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,de,re.width,re.height)}for(let re=0;re<6;re++)if(pe){B?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,se[re].width,se[re].height,Ee,_e,se[re].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,de,se[re].width,se[re].height,0,Ee,_e,se[re].data);for(let Ie=0;Ie<fe.length;Ie++){const tt=fe[Ie].image[re].image;B?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie+1,0,0,tt.width,tt.height,Ee,_e,tt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie+1,de,tt.width,tt.height,0,Ee,_e,tt.data)}}else{B?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ee,_e,se[re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,de,Ee,_e,se[re]);for(let Ie=0;Ie<fe.length;Ie++){const Ve=fe[Ie];B?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie+1,0,0,Ee,_e,Ve.image[re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie+1,de,Ee,_e,Ve.image[re])}}}p(C)&&v(s.TEXTURE_CUBE_MAP),Z.__version=oe.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function ve(I,C,X,j,oe,Z){const Ae=n.convert(X.format,X.colorSpace),ce=n.convert(X.type),Re=b(X.internalFormat,Ae,ce,X.colorSpace),Le=i.get(C),pe=i.get(X);if(pe.__renderTarget=C,!Le.__hasExternalTextures){const se=Math.max(1,C.width>>Z),be=Math.max(1,C.height>>Z);oe===s.TEXTURE_3D||oe===s.TEXTURE_2D_ARRAY?t.texImage3D(oe,Z,Re,se,be,C.depth,0,Ae,ce,null):t.texImage2D(oe,Z,Re,se,be,0,Ae,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),xe(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,oe,pe.__webglTexture,0,He(C)):(oe===s.TEXTURE_2D||oe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,oe,pe.__webglTexture,Z),t.bindFramebuffer(s.FRAMEBUFFER,null)}function we(I,C,X){if(s.bindRenderbuffer(s.RENDERBUFFER,I),C.depthBuffer){const j=C.depthTexture,oe=j&&j.isDepthTexture?j.type:null,Z=T(C.stencilBuffer,oe),Ae=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=He(C);xe(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,Z,C.width,C.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,Z,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,Z,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ae,s.RENDERBUFFER,I)}else{const j=C.textures;for(let oe=0;oe<j.length;oe++){const Z=j[oe],Ae=n.convert(Z.format,Z.colorSpace),ce=n.convert(Z.type),Re=b(Z.internalFormat,Ae,ce,Z.colorSpace),Le=He(C);X&&xe(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le,Re,C.width,C.height):xe(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le,Re,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,Re,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ye(I,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(C.depthTexture);j.__renderTarget=C,(!j.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),U(C.depthTexture,0);const oe=j.__webglTexture,Z=He(C);if(C.depthTexture.format===or)xe(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0);else if(C.depthTexture.format===lr)xe(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Ne(I){const C=i.get(I),X=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){const j=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),j){const oe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,j.removeEventListener("dispose",oe)};j.addEventListener("dispose",oe),C.__depthDisposeCallback=oe}C.__boundDepthTexture=j}if(I.depthTexture&&!C.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");const j=I.texture.mipmaps;j&&j.length>0?ye(C.__webglFramebuffer[0],I):ye(C.__webglFramebuffer,I)}else if(X){C.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[j]),C.__webglDepthbuffer[j]===void 0)C.__webglDepthbuffer[j]=s.createRenderbuffer(),we(C.__webglDepthbuffer[j],I,!1);else{const oe=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=C.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,Z)}}else{const j=I.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),we(C.__webglDepthbuffer,I,!1);else{const oe=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,Z)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function le(I,C,X){const j=i.get(I);C!==void 0&&ve(j.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Ne(I)}function D(I){const C=I.texture,X=i.get(I),j=i.get(C);I.addEventListener("dispose",S);const oe=I.textures,Z=I.isWebGLCubeRenderTarget===!0,Ae=oe.length>1;if(Ae||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=C.version,o.memory.textures++),Z){X.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer[ce]=[];for(let Re=0;Re<C.mipmaps.length;Re++)X.__webglFramebuffer[ce][Re]=s.createFramebuffer()}else X.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer=[];for(let ce=0;ce<C.mipmaps.length;ce++)X.__webglFramebuffer[ce]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Ae)for(let ce=0,Re=oe.length;ce<Re;ce++){const Le=i.get(oe[ce]);Le.__webglTexture===void 0&&(Le.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&xe(I)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ce=0;ce<oe.length;ce++){const Re=oe[ce];X.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[ce]);const Le=n.convert(Re.format,Re.colorSpace),pe=n.convert(Re.type),se=b(Re.internalFormat,Le,pe,Re.colorSpace,I.isXRRenderTarget===!0),be=He(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,be,se,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,X.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),we(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),te(s.TEXTURE_CUBE_MAP,C);for(let ce=0;ce<6;ce++)if(C.mipmaps&&C.mipmaps.length>0)for(let Re=0;Re<C.mipmaps.length;Re++)ve(X.__webglFramebuffer[ce][Re],I,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re);else ve(X.__webglFramebuffer[ce],I,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);p(C)&&v(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let ce=0,Re=oe.length;ce<Re;ce++){const Le=oe[ce],pe=i.get(Le);let se=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(se=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,pe.__webglTexture),te(se,Le),ve(X.__webglFramebuffer,I,Le,s.COLOR_ATTACHMENT0+ce,se,0),p(Le)&&v(se)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ce=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,j.__webglTexture),te(ce,C),C.mipmaps&&C.mipmaps.length>0)for(let Re=0;Re<C.mipmaps.length;Re++)ve(X.__webglFramebuffer[Re],I,C,s.COLOR_ATTACHMENT0,ce,Re);else ve(X.__webglFramebuffer,I,C,s.COLOR_ATTACHMENT0,ce,0);p(C)&&v(ce),t.unbindTexture()}I.depthBuffer&&Ne(I)}function ne(I){const C=I.textures;for(let X=0,j=C.length;X<j;X++){const oe=C[X];if(p(oe)){const Z=A(I),Ae=i.get(oe).__webglTexture;t.bindTexture(Z,Ae),v(Z),t.unbindTexture()}}}const he=[],ue=[];function ee(I){if(I.samples>0){if(xe(I)===!1){const C=I.textures,X=I.width,j=I.height;let oe=s.COLOR_BUFFER_BIT;const Z=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=i.get(I),ce=C.length>1;if(ce)for(let Le=0;Le<C.length;Le++)t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);const Re=I.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Le=0;Le<C.length;Le++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(oe|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(oe|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[Le]);const pe=i.get(C[Le]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,pe,0)}s.blitFramebuffer(0,0,X,j,0,0,X,j,oe,s.NEAREST),c===!0&&(he.length=0,ue.length=0,he.push(s.COLOR_ATTACHMENT0+Le),I.depthBuffer&&I.resolveDepthBuffer===!1&&(he.push(Z),ue.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ue)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let Le=0;Le<C.length;Le++){t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[Le]);const pe=i.get(C[Le]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,pe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const C=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function He(I){return Math.min(r.maxSamples,I.samples)}function xe(I){const C=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Fe(I){const C=o.render.frame;f.get(I)!==C&&(f.set(I,C),I.update())}function Qe(I,C){const X=I.colorSpace,j=I.format,oe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==Ui&&X!==Tn&&(je.getTransfer(X)===it?(j!==Gt||oe!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),C}function We(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=L,this.resetTextureUnits=R,this.setTexture2D=U,this.setTexture2DArray=z,this.setTexture3D=N,this.setTextureCube=F,this.rebindTextures=le,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=xe}function Pm(s,e){function t(i,r=Tn){let n;const o=je.getTransfer(r);if(i===pn)return s.UNSIGNED_BYTE;if(i===Ya)return s.UNSIGNED_SHORT_4_4_4_4;if(i===qa)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Bl)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===zl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nl)return s.BYTE;if(i===Ol)return s.SHORT;if(i===sr)return s.UNSIGNED_SHORT;if(i===Xa)return s.INT;if(i===ti)return s.UNSIGNED_INT;if(i===hn)return s.FLOAT;if(i===ur)return s.HALF_FLOAT;if(i===Hl)return s.ALPHA;if(i===kl)return s.RGB;if(i===Gt)return s.RGBA;if(i===or)return s.DEPTH_COMPONENT;if(i===lr)return s.DEPTH_STENCIL;if(i===Vl)return s.RED;if(i===Ka)return s.RED_INTEGER;if(i===Gl)return s.RG;if(i===$a)return s.RG_INTEGER;if(i===Za)return s.RGBA_INTEGER;if(i===Wr||i===Xr||i===Yr||i===qr)if(o===it)if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===Wr)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=e.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===Wr)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xr)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yr)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qr)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ca||i===fa||i===ua||i===ha)if(n=e.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===ca)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fa)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ua)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ha)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===da||i===pa||i===ma)if(n=e.get("WEBGL_compressed_texture_etc"),n!==null){if(i===da||i===pa)return o===it?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===ma)return o===it?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ga||i===va||i===xa||i===_a||i===Ma||i===Sa||i===ya||i===Ea||i===Ta||i===Aa||i===ba||i===wa||i===Ra||i===Ca)if(n=e.get("WEBGL_compressed_texture_astc"),n!==null){if(i===ga)return o===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===va)return o===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xa)return o===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_a)return o===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ma)return o===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sa)return o===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ya)return o===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ea)return o===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ta)return o===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Aa)return o===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ba)return o===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wa)return o===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ra)return o===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ca)return o===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pa||i===Da||i===La)if(n=e.get("EXT_texture_compression_bptc"),n!==null){if(i===Pa)return o===it?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Da)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===La)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ia||i===Ua||i===Fa||i===Na)if(n=e.get("EXT_texture_compression_rgtc"),n!==null){if(i===Ia)return n.COMPRESSED_RED_RGTC1_EXT;if(i===Ua)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fa)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Na)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ar?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}const Dm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lm=`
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

}`;class Im{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new sc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ln({vertexShader:Dm,fragmentShader:Lm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Um extends Oi{constructor(e,t){super();const i=this;let r=null,n=1,o=null,a="local-floor",c=1,u=null,f=null,d=null,h=null,l=null,m=null;const g=typeof XRWebGLBinding<"u",p=new Im,v={},A=t.getContextAttributes();let b=null,T=null;const x=[],y=[],S=new qe;let E=null;const _=new kt;_.viewport=new ft;const M=new kt;M.viewport=new ft;const w=[_,M],R=new tu;let L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=x[Y];return Q===void 0&&(Q=new Ds,x[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=x[Y];return Q===void 0&&(Q=new Ds,x[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=x[Y];return Q===void 0&&(Q=new Ds,x[Y]=Q),Q.getHandSpace()};function U(Y){const Q=y.indexOf(Y.inputSource);if(Q===-1)return;const ve=x[Q];ve!==void 0&&(ve.update(Y.inputSource,Y.frame,u||o),ve.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",N);for(let Y=0;Y<x.length;Y++){const Q=y[Y];Q!==null&&(y[Y]=null,x[Y].disconnect(Q))}L=null,H=null,p.reset();for(const Y in v)delete v[Y];e.setRenderTarget(b),l=null,h=null,d=null,r=null,T=null,Ce.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){n=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(Y){u=Y},this.getBaseLayer=function(){return h!==null?h:l},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",z),r.addEventListener("inputsourceschange",N),A.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(S),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,we=null,ye=null;A.depth&&(ye=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=A.stencil?lr:or,we=A.stencil?ar:ti);const Ne={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:n};d=this.getBinding(),h=d.createProjectionLayer(Ne),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),T=new ni(h.textureWidth,h.textureHeight,{format:Gt,type:pn,depthTexture:new rc(h.textureWidth,h.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const ve={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:n};l=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:l}),e.setPixelRatio(1),e.setSize(l.framebufferWidth,l.framebufferHeight,!1),T=new ni(l.framebufferWidth,l.framebufferHeight,{format:Gt,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await r.requestReferenceSpace(a),Ce.setContext(r),Ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function N(Y){for(let Q=0;Q<Y.removed.length;Q++){const ve=Y.removed[Q],we=y.indexOf(ve);we>=0&&(y[we]=null,x[we].disconnect(ve))}for(let Q=0;Q<Y.added.length;Q++){const ve=Y.added[Q];let we=y.indexOf(ve);if(we===-1){for(let Ne=0;Ne<x.length;Ne++)if(Ne>=y.length){y.push(ve),we=Ne;break}else if(y[Ne]===null){y[Ne]=ve,we=Ne;break}if(we===-1)break}const ye=x[we];ye&&ye.connect(ve)}}const F=new q,O=new q;function V(Y,Q,ve){F.setFromMatrixPosition(Q.matrixWorld),O.setFromMatrixPosition(ve.matrixWorld);const we=F.distanceTo(O),ye=Q.projectionMatrix.elements,Ne=ve.projectionMatrix.elements,le=ye[14]/(ye[10]-1),D=ye[14]/(ye[10]+1),ne=(ye[9]+1)/ye[5],he=(ye[9]-1)/ye[5],ue=(ye[8]-1)/ye[0],ee=(Ne[8]+1)/Ne[0],He=le*ue,xe=le*ee,Fe=we/(-ue+ee),Qe=Fe*-ue;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Qe),Y.translateZ(Fe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ye[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const We=le+Fe,I=D+Fe,C=He-Qe,X=xe+(we-Qe),j=ne*D/I*We,oe=he*D/I*We;Y.projectionMatrix.makePerspective(C,X,j,oe,We,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function k(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let Q=Y.near,ve=Y.far;p.texture!==null&&(p.depthNear>0&&(Q=p.depthNear),p.depthFar>0&&(ve=p.depthFar)),R.near=M.near=_.near=Q,R.far=M.far=_.far=ve,(L!==R.near||H!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,H=R.far),R.layers.mask=Y.layers.mask|6,_.layers.mask=R.layers.mask&3,M.layers.mask=R.layers.mask&5;const we=Y.parent,ye=R.cameras;k(R,we);for(let Ne=0;Ne<ye.length;Ne++)k(ye[Ne],we);ye.length===2?V(R,_,M):R.projectionMatrix.copy(_.projectionMatrix),te(Y,R,we)};function te(Y,Q,ve){ve===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(ve.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ba*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(h===null&&l===null))return c},this.setFoveation=function(Y){c=Y,h!==null&&(h.fixedFoveation=Y),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(Y){return v[Y]};let ie=null;function Te(Y,Q){if(f=Q.getViewerPose(u||o),m=Q,f!==null){const ve=f.views;l!==null&&(e.setRenderTargetFramebuffer(T,l.framebuffer),e.setRenderTarget(T));let we=!1;ve.length!==R.cameras.length&&(R.cameras.length=0,we=!0);for(let D=0;D<ve.length;D++){const ne=ve[D];let he=null;if(l!==null)he=l.getViewport(ne);else{const ee=d.getViewSubImage(h,ne);he=ee.viewport,D===0&&(e.setRenderTargetTextures(T,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(T))}let ue=w[D];ue===void 0&&(ue=new kt,ue.layers.enable(D),ue.viewport=new ft,w[D]=ue),ue.matrix.fromArray(ne.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(ne.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(he.x,he.y,he.width,he.height),D===0&&(R.matrix.copy(ue.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),we===!0&&R.cameras.push(ue)}const ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){d=i.getBinding();const D=d.getDepthInformation(ve[0]);D&&D.isValid&&D.texture&&p.init(D,r.renderState)}if(ye&&ye.includes("camera-access")&&g){e.state.unbindTexture(),d=i.getBinding();for(let D=0;D<ve.length;D++){const ne=ve[D].camera;if(ne){let he=v[ne];he||(he=new sc,v[ne]=he);const ue=d.getCameraImage(ne);he.sourceTexture=ue}}}}for(let ve=0;ve<x.length;ve++){const we=y[ve],ye=x[ve];we!==null&&ye!==void 0&&ye.update(we,Q,u||o)}ie&&ie(Y,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),m=null}const Ce=new oc;Ce.setAnimationLoop(Te),this.setAnimationLoop=function(Y){ie=Y},this.dispose=function(){}}}const Hn=new mn,Fm=new ht;function Nm(s,e){function t(p,v){p.matrixAutoUpdate===!0&&p.updateMatrix(),v.value.copy(p.matrix)}function i(p,v){v.color.getRGB(p.fogColor.value,Jl(s)),v.isFog?(p.fogNear.value=v.near,p.fogFar.value=v.far):v.isFogExp2&&(p.fogDensity.value=v.density)}function r(p,v,A,b,T){v.isMeshBasicMaterial||v.isMeshLambertMaterial?n(p,v):v.isMeshToonMaterial?(n(p,v),d(p,v)):v.isMeshPhongMaterial?(n(p,v),f(p,v)):v.isMeshStandardMaterial?(n(p,v),h(p,v),v.isMeshPhysicalMaterial&&l(p,v,T)):v.isMeshMatcapMaterial?(n(p,v),m(p,v)):v.isMeshDepthMaterial?n(p,v):v.isMeshDistanceMaterial?(n(p,v),g(p,v)):v.isMeshNormalMaterial?n(p,v):v.isLineBasicMaterial?(o(p,v),v.isLineDashedMaterial&&a(p,v)):v.isPointsMaterial?c(p,v,A,b):v.isSpriteMaterial?u(p,v):v.isShadowMaterial?(p.color.value.copy(v.color),p.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function n(p,v){p.opacity.value=v.opacity,v.color&&p.diffuse.value.copy(v.color),v.emissive&&p.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(p.map.value=v.map,t(v.map,p.mapTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,t(v.alphaMap,p.alphaMapTransform)),v.bumpMap&&(p.bumpMap.value=v.bumpMap,t(v.bumpMap,p.bumpMapTransform),p.bumpScale.value=v.bumpScale,v.side===Tt&&(p.bumpScale.value*=-1)),v.normalMap&&(p.normalMap.value=v.normalMap,t(v.normalMap,p.normalMapTransform),p.normalScale.value.copy(v.normalScale),v.side===Tt&&p.normalScale.value.negate()),v.displacementMap&&(p.displacementMap.value=v.displacementMap,t(v.displacementMap,p.displacementMapTransform),p.displacementScale.value=v.displacementScale,p.displacementBias.value=v.displacementBias),v.emissiveMap&&(p.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,p.emissiveMapTransform)),v.specularMap&&(p.specularMap.value=v.specularMap,t(v.specularMap,p.specularMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest);const A=e.get(v),b=A.envMap,T=A.envMapRotation;b&&(p.envMap.value=b,Hn.copy(T),Hn.x*=-1,Hn.y*=-1,Hn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Hn.y*=-1,Hn.z*=-1),p.envMapRotation.value.setFromMatrix4(Fm.makeRotationFromEuler(Hn)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=v.reflectivity,p.ior.value=v.ior,p.refractionRatio.value=v.refractionRatio),v.lightMap&&(p.lightMap.value=v.lightMap,p.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,p.lightMapTransform)),v.aoMap&&(p.aoMap.value=v.aoMap,p.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,p.aoMapTransform))}function o(p,v){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,v.map&&(p.map.value=v.map,t(v.map,p.mapTransform))}function a(p,v){p.dashSize.value=v.dashSize,p.totalSize.value=v.dashSize+v.gapSize,p.scale.value=v.scale}function c(p,v,A,b){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,p.size.value=v.size*A,p.scale.value=b*.5,v.map&&(p.map.value=v.map,t(v.map,p.uvTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,t(v.alphaMap,p.alphaMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest)}function u(p,v){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,p.rotation.value=v.rotation,v.map&&(p.map.value=v.map,t(v.map,p.mapTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,t(v.alphaMap,p.alphaMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest)}function f(p,v){p.specular.value.copy(v.specular),p.shininess.value=Math.max(v.shininess,1e-4)}function d(p,v){v.gradientMap&&(p.gradientMap.value=v.gradientMap)}function h(p,v){p.metalness.value=v.metalness,v.metalnessMap&&(p.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,p.metalnessMapTransform)),p.roughness.value=v.roughness,v.roughnessMap&&(p.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,p.roughnessMapTransform)),v.envMap&&(p.envMapIntensity.value=v.envMapIntensity)}function l(p,v,A){p.ior.value=v.ior,v.sheen>0&&(p.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),p.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(p.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,p.sheenColorMapTransform)),v.sheenRoughnessMap&&(p.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,p.sheenRoughnessMapTransform))),v.clearcoat>0&&(p.clearcoat.value=v.clearcoat,p.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(p.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,p.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(p.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Tt&&p.clearcoatNormalScale.value.negate())),v.dispersion>0&&(p.dispersion.value=v.dispersion),v.iridescence>0&&(p.iridescence.value=v.iridescence,p.iridescenceIOR.value=v.iridescenceIOR,p.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(p.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,p.iridescenceMapTransform)),v.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),v.transmission>0&&(p.transmission.value=v.transmission,p.transmissionSamplerMap.value=A.texture,p.transmissionSamplerSize.value.set(A.width,A.height),v.transmissionMap&&(p.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,p.transmissionMapTransform)),p.thickness.value=v.thickness,v.thicknessMap&&(p.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=v.attenuationDistance,p.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(p.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(p.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=v.specularIntensity,p.specularColor.value.copy(v.specularColor),v.specularColorMap&&(p.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,p.specularColorMapTransform)),v.specularIntensityMap&&(p.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,v){v.matcap&&(p.matcap.value=v.matcap)}function g(p,v){const A=e.get(v).light;p.referencePosition.value.setFromMatrixPosition(A.matrixWorld),p.nearDistance.value=A.shadow.camera.near,p.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Om(s,e,t,i){let r={},n={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,b){const T=b.program;i.uniformBlockBinding(A,T)}function u(A,b){let T=r[A.id];T===void 0&&(m(A),T=f(A),r[A.id]=T,A.addEventListener("dispose",p));const x=b.program;i.updateUBOMapping(A,x);const y=e.render.frame;n[A.id]!==y&&(h(A),n[A.id]=y)}function f(A){const b=d();A.__bindingPointIndex=b;const T=s.createBuffer(),x=A.__size,y=A.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,x,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,T),T}function d(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(A){const b=r[A.id],T=A.uniforms,x=A.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let y=0,S=T.length;y<S;y++){const E=Array.isArray(T[y])?T[y]:[T[y]];for(let _=0,M=E.length;_<M;_++){const w=E[_];if(l(w,y,_,x)===!0){const R=w.__offset,L=Array.isArray(w.value)?w.value:[w.value];let H=0;for(let U=0;U<L.length;U++){const z=L[U],N=g(z);typeof z=="number"||typeof z=="boolean"?(w.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,R+H,w.__data)):z.isMatrix3?(w.__data[0]=z.elements[0],w.__data[1]=z.elements[1],w.__data[2]=z.elements[2],w.__data[3]=0,w.__data[4]=z.elements[3],w.__data[5]=z.elements[4],w.__data[6]=z.elements[5],w.__data[7]=0,w.__data[8]=z.elements[6],w.__data[9]=z.elements[7],w.__data[10]=z.elements[8],w.__data[11]=0):(z.toArray(w.__data,H),H+=N.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,R,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function l(A,b,T,x){const y=A.value,S=b+"_"+T;if(x[S]===void 0)return typeof y=="number"||typeof y=="boolean"?x[S]=y:x[S]=y.clone(),!0;{const E=x[S];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return x[S]=y,!0}else if(E.equals(y)===!1)return E.copy(y),!0}return!1}function m(A){const b=A.uniforms;let T=0;const x=16;for(let S=0,E=b.length;S<E;S++){const _=Array.isArray(b[S])?b[S]:[b[S]];for(let M=0,w=_.length;M<w;M++){const R=_[M],L=Array.isArray(R.value)?R.value:[R.value];for(let H=0,U=L.length;H<U;H++){const z=L[H],N=g(z),F=T%x,O=F%N.boundary,V=F+O;T+=O,V!==0&&x-V<N.storage&&(T+=x-V),R.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=T,T+=N.storage}}}const y=T%x;return y>0&&(T+=x-y),A.__size=T,A.__cache={},this}function g(A){const b={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(b.boundary=4,b.storage=4):A.isVector2?(b.boundary=8,b.storage=8):A.isVector3||A.isColor?(b.boundary=16,b.storage=12):A.isVector4?(b.boundary=16,b.storage=16):A.isMatrix3?(b.boundary=48,b.storage=48):A.isMatrix4?(b.boundary=64,b.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),b}function p(A){const b=A.target;b.removeEventListener("dispose",p);const T=o.indexOf(b.__bindingPointIndex);o.splice(T,1),s.deleteBuffer(r[b.id]),delete r[b.id],delete n[b.id]}function v(){for(const A in r)s.deleteBuffer(r[A]);o=[],r={},n={}}return{bind:c,update:u,dispose:v}}class Bm{constructor(e={}){const{canvas:t=vf(),context:i=null,depth:r=!0,stencil:n=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let l;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=i.getContextAttributes().alpha}else l=o;const m=new Uint32Array(4),g=new Int32Array(4);let p=null,v=null;const A=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let x=!1;this._outputColorSpace=Et;let y=0,S=0,E=null,_=-1,M=null;const w=new ft,R=new ft;let L=null;const H=new et(0);let U=0,z=t.width,N=t.height,F=1,O=null,V=null;const k=new ft(0,0,z,N),te=new ft(0,0,z,N);let ie=!1;const Te=new nc;let Ce=!1,Y=!1;const Q=new ht,ve=new q,we=new ft,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ne=!1;function le(){return E===null?F:1}let D=i;function ne(P,G){return t.getContext(P,G)}try{const P={alpha:!0,depth:r,stencil:n,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wa}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",fe,!1),D===null){const G="webgl2";if(D=ne(G,P),D===null)throw ne(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let he,ue,ee,He,xe,Fe,Qe,We,I,C,X,j,oe,Z,Ae,ce,Re,Le,pe,se,be,Ee,_e,de;function B(){he=new Kd(D),he.init(),Ee=new Pm(D,he),ue=new kd(D,he,e,Ee),ee=new Rm(D,he),ue.reversedDepthBuffer&&h&&ee.buffers.depth.setReversed(!0),He=new Jd(D),xe=new mm,Fe=new Cm(D,he,ee,xe,ue,Ee,He),Qe=new Gd(T),We=new qd(T),I=new iu(D),_e=new zd(D,I),C=new $d(D,I,He,_e),X=new Qd(D,C,I,He),pe=new jd(D,ue,Fe),ce=new Vd(xe),j=new pm(T,Qe,We,he,ue,_e,ce),oe=new Nm(T,xe),Z=new vm,Ae=new Em(he),Le=new Bd(T,Qe,We,ee,X,l,c),Re=new bm(T,X,ue),de=new Om(D,He,ue,ee),se=new Hd(D,he,He),be=new Zd(D,he,He),He.programs=j.programs,T.capabilities=ue,T.extensions=he,T.properties=xe,T.renderLists=Z,T.shadowMap=Re,T.state=ee,T.info=He}B();const J=new Um(T,D);this.xr=J,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const P=he.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=he.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(P){P!==void 0&&(F=P,this.setSize(z,N,!1))},this.getSize=function(P){return P.set(z,N)},this.setSize=function(P,G,K=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=P,N=G,t.width=Math.floor(P*F),t.height=Math.floor(G*F),K===!0&&(t.style.width=P+"px",t.style.height=G+"px"),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(z*F,N*F).floor()},this.setDrawingBufferSize=function(P,G,K){z=P,N=G,F=K,t.width=Math.floor(P*K),t.height=Math.floor(G*K),this.setViewport(0,0,P,G)},this.getCurrentViewport=function(P){return P.copy(w)},this.getViewport=function(P){return P.copy(k)},this.setViewport=function(P,G,K,$){P.isVector4?k.set(P.x,P.y,P.z,P.w):k.set(P,G,K,$),ee.viewport(w.copy(k).multiplyScalar(F).round())},this.getScissor=function(P){return P.copy(te)},this.setScissor=function(P,G,K,$){P.isVector4?te.set(P.x,P.y,P.z,P.w):te.set(P,G,K,$),ee.scissor(R.copy(te).multiplyScalar(F).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(P){ee.setScissorTest(ie=P)},this.setOpaqueSort=function(P){O=P},this.setTransparentSort=function(P){V=P},this.getClearColor=function(P){return P.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(P=!0,G=!0,K=!0){let $=0;if(P){let W=!1;if(E!==null){const me=E.texture.format;W=me===Za||me===$a||me===Ka}if(W){const me=E.texture.type,Se=me===pn||me===ti||me===sr||me===ar||me===Ya||me===qa,Ue=Le.getClearColor(),De=Le.getClearAlpha(),ze=Ue.r,ke=Ue.g,Oe=Ue.b;Se?(m[0]=ze,m[1]=ke,m[2]=Oe,m[3]=De,D.clearBufferuiv(D.COLOR,0,m)):(g[0]=ze,g[1]=ke,g[2]=Oe,g[3]=De,D.clearBufferiv(D.COLOR,0,g))}else $|=D.COLOR_BUFFER_BIT}G&&($|=D.DEPTH_BUFFER_BIT),K&&($|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Le.dispose(),Z.dispose(),Ae.dispose(),xe.dispose(),Qe.dispose(),We.dispose(),X.dispose(),_e.dispose(),de.dispose(),j.dispose(),J.dispose(),J.removeEventListener("sessionstart",Yt),J.removeEventListener("sessionend",oo),In.stop()};function ae(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const P=He.autoReset,G=Re.enabled,K=Re.autoUpdate,$=Re.needsUpdate,W=Re.type;B(),He.autoReset=P,Re.enabled=G,Re.autoUpdate=K,Re.needsUpdate=$,Re.type=W}function fe(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function re(P){const G=P.target;G.removeEventListener("dispose",re),Ie(G)}function Ie(P){Ve(P),xe.remove(P)}function Ve(P){const G=xe.get(P).programs;G!==void 0&&(G.forEach(function(K){j.releaseProgram(K)}),P.isShaderMaterial&&j.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,K,$,W,me){G===null&&(G=ye);const Se=W.isMesh&&W.matrixWorld.determinant()<0,Ue=Sc(P,G,K,$,W);ee.setMaterial($,Se);let De=K.index,ze=1;if($.wireframe===!0){if(De=C.getWireframeAttribute(K),De===void 0)return;ze=2}const ke=K.drawRange,Oe=K.attributes.position;let Ye=ke.start*ze,nt=(ke.start+ke.count)*ze;me!==null&&(Ye=Math.max(Ye,me.start*ze),nt=Math.min(nt,(me.start+me.count)*ze)),De!==null?(Ye=Math.max(Ye,0),nt=Math.min(nt,De.count)):Oe!=null&&(Ye=Math.max(Ye,0),nt=Math.min(nt,Oe.count));const ct=nt-Ye;if(ct<0||ct===1/0)return;_e.setup(W,$,Ue,K,De);let at,st=se;if(De!==null&&(at=I.get(De),st=be,st.setIndex(at)),W.isMesh)$.wireframe===!0?(ee.setLineWidth($.wireframeLinewidth*le()),st.setMode(D.LINES)):st.setMode(D.TRIANGLES);else if(W.isLine){let Be=$.linewidth;Be===void 0&&(Be=1),ee.setLineWidth(Be*le()),W.isLineSegments?st.setMode(D.LINES):W.isLineLoop?st.setMode(D.LINE_LOOP):st.setMode(D.LINE_STRIP)}else W.isPoints?st.setMode(D.POINTS):W.isSprite&&st.setMode(D.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))st.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Be=W._multiDrawStarts,ot=W._multiDrawCounts,Ze=W._multiDrawCount,bt=De?I.get(De).bytesPerElement:1,ii=xe.get($).currentProgram.getUniforms();for(let wt=0;wt<Ze;wt++)ii.setValue(D,"_gl_DrawID",wt),st.render(Be[wt]/bt,ot[wt])}else if(W.isInstancedMesh)st.renderInstances(Ye,ct,W.count);else if(K.isInstancedBufferGeometry){const Be=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ot=Math.min(K.instanceCount,Be);st.renderInstances(Ye,ct,ot)}else st.render(Ye,ct)};function tt(P,G,K){P.transparent===!0&&P.side===Vt&&P.forceSinglePass===!1?(P.side=Tt,P.needsUpdate=!0,vr(P,G,K),P.side=Dn,P.needsUpdate=!0,vr(P,G,K),P.side=Vt):vr(P,G,K)}this.compile=function(P,G,K=null){K===null&&(K=P),v=Ae.get(K),v.init(G),b.push(v),K.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),P!==K&&P.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),v.setupLights();const $=new Set;return P.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const me=W.material;if(me)if(Array.isArray(me))for(let Se=0;Se<me.length;Se++){const Ue=me[Se];tt(Ue,K,W),$.add(Ue)}else tt(me,K,W),$.add(me)}),v=b.pop(),$},this.compileAsync=function(P,G,K=null){const $=this.compile(P,G,K);return new Promise(W=>{function me(){if($.forEach(function(Se){xe.get(Se).currentProgram.isReady()&&$.delete(Se)}),$.size===0){W(P);return}setTimeout(me,10)}he.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let $e=null;function tn(P){$e&&$e(P)}function Yt(){In.stop()}function oo(){In.start()}const In=new oc;In.setAnimationLoop(tn),typeof self<"u"&&In.setContext(self),this.setAnimationLoop=function(P){$e=P,J.setAnimationLoop(P),P===null?In.stop():In.start()},J.addEventListener("sessionstart",Yt),J.addEventListener("sessionend",oo),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(G),G=J.getCamera()),P.isScene===!0&&P.onBeforeRender(T,P,G,E),v=Ae.get(P,b.length),v.init(G),b.push(v),Q.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Te.setFromProjectionMatrix(Q,Qt,G.reversedDepth),Y=this.localClippingEnabled,Ce=ce.init(this.clippingPlanes,Y),p=Z.get(P,A.length),p.init(),A.push(p),J.enabled===!0&&J.isPresenting===!0){const me=T.xr.getDepthSensingMesh();me!==null&&as(me,G,-1/0,T.sortObjects)}as(P,G,0,T.sortObjects),p.finish(),T.sortObjects===!0&&p.sort(O,V),Ne=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Ne&&Le.addToRenderList(p,P),this.info.render.frame++,Ce===!0&&ce.beginShadows();const K=v.state.shadowsArray;Re.render(K,P,G),Ce===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=p.opaque,W=p.transmissive;if(v.setupLights(),G.isArrayCamera){const me=G.cameras;if(W.length>0)for(let Se=0,Ue=me.length;Se<Ue;Se++){const De=me[Se];co($,W,P,De)}Ne&&Le.render(P);for(let Se=0,Ue=me.length;Se<Ue;Se++){const De=me[Se];lo(p,P,De,De.viewport)}}else W.length>0&&co($,W,P,G),Ne&&Le.render(P),lo(p,P,G);E!==null&&S===0&&(Fe.updateMultisampleRenderTarget(E),Fe.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(T,P,G),_e.resetDefaultState(),_=-1,M=null,b.pop(),b.length>0?(v=b[b.length-1],Ce===!0&&ce.setGlobalState(T.clippingPlanes,v.state.camera)):v=null,A.pop(),A.length>0?p=A[A.length-1]:p=null};function as(P,G,K,$){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)K=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)v.pushLight(P),P.castShadow&&v.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Te.intersectsSprite(P)){$&&we.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Q);const Se=X.update(P),Ue=P.material;Ue.visible&&p.push(P,Se,Ue,K,we.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Te.intersectsObject(P))){const Se=X.update(P),Ue=P.material;if($&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),we.copy(P.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),we.copy(Se.boundingSphere.center)),we.applyMatrix4(P.matrixWorld).applyMatrix4(Q)),Array.isArray(Ue)){const De=Se.groups;for(let ze=0,ke=De.length;ze<ke;ze++){const Oe=De[ze],Ye=Ue[Oe.materialIndex];Ye&&Ye.visible&&p.push(P,Se,Ye,K,we.z,Oe)}}else Ue.visible&&p.push(P,Se,Ue,K,we.z,null)}}const me=P.children;for(let Se=0,Ue=me.length;Se<Ue;Se++)as(me[Se],G,K,$)}function lo(P,G,K,$){const W=P.opaque,me=P.transmissive,Se=P.transparent;v.setupLightsView(K),Ce===!0&&ce.setGlobalState(T.clippingPlanes,K),$&&ee.viewport(w.copy($)),W.length>0&&gr(W,G,K),me.length>0&&gr(me,G,K),Se.length>0&&gr(Se,G,K),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function co(P,G,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[$.id]===void 0&&(v.state.transmissionRenderTarget[$.id]=new ni(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?ur:pn,minFilter:jn,samples:4,stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));const me=v.state.transmissionRenderTarget[$.id],Se=$.viewport||w;me.setSize(Se.z*T.transmissionResolutionScale,Se.w*T.transmissionResolutionScale);const Ue=T.getRenderTarget(),De=T.getActiveCubeFace(),ze=T.getActiveMipmapLevel();T.setRenderTarget(me),T.getClearColor(H),U=T.getClearAlpha(),U<1&&T.setClearColor(16777215,.5),T.clear(),Ne&&Le.render(K);const ke=T.toneMapping;T.toneMapping=Cn;const Oe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),v.setupLightsView($),Ce===!0&&ce.setGlobalState(T.clippingPlanes,$),gr(P,K,$),Fe.updateMultisampleRenderTarget(me),Fe.updateRenderTargetMipmap(me),he.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let nt=0,ct=G.length;nt<ct;nt++){const at=G[nt],st=at.object,Be=at.geometry,ot=at.material,Ze=at.group;if(ot.side===Vt&&st.layers.test($.layers)){const bt=ot.side;ot.side=Tt,ot.needsUpdate=!0,fo(st,K,$,Be,ot,Ze),ot.side=bt,ot.needsUpdate=!0,Ye=!0}}Ye===!0&&(Fe.updateMultisampleRenderTarget(me),Fe.updateRenderTargetMipmap(me))}T.setRenderTarget(Ue,De,ze),T.setClearColor(H,U),Oe!==void 0&&($.viewport=Oe),T.toneMapping=ke}function gr(P,G,K){const $=G.isScene===!0?G.overrideMaterial:null;for(let W=0,me=P.length;W<me;W++){const Se=P[W],Ue=Se.object,De=Se.geometry,ze=Se.group;let ke=Se.material;ke.allowOverride===!0&&$!==null&&(ke=$),Ue.layers.test(K.layers)&&fo(Ue,G,K,De,ke,ze)}}function fo(P,G,K,$,W,me){P.onBeforeRender(T,G,K,$,W,me),P.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),W.onBeforeRender(T,G,K,$,P,me),W.transparent===!0&&W.side===Vt&&W.forceSinglePass===!1?(W.side=Tt,W.needsUpdate=!0,T.renderBufferDirect(K,G,$,W,P,me),W.side=Dn,W.needsUpdate=!0,T.renderBufferDirect(K,G,$,W,P,me),W.side=Vt):T.renderBufferDirect(K,G,$,W,P,me),P.onAfterRender(T,G,K,$,W,me)}function vr(P,G,K){G.isScene!==!0&&(G=ye);const $=xe.get(P),W=v.state.lights,me=v.state.shadowsArray,Se=W.state.version,Ue=j.getParameters(P,W.state,me,G,K),De=j.getProgramCacheKey(Ue);let ze=$.programs;$.environment=P.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(P.isMeshStandardMaterial?We:Qe).get(P.envMap||$.environment),$.envMapRotation=$.environment!==null&&P.envMap===null?G.environmentRotation:P.envMapRotation,ze===void 0&&(P.addEventListener("dispose",re),ze=new Map,$.programs=ze);let ke=ze.get(De);if(ke!==void 0){if($.currentProgram===ke&&$.lightsStateVersion===Se)return ho(P,Ue),ke}else Ue.uniforms=j.getUniforms(P),P.onBeforeCompile(Ue,T),ke=j.acquireProgram(Ue,De),ze.set(De,ke),$.uniforms=Ue.uniforms;const Oe=$.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Oe.clippingPlanes=ce.uniform),ho(P,Ue),$.needsLights=Ec(P),$.lightsStateVersion=Se,$.needsLights&&(Oe.ambientLightColor.value=W.state.ambient,Oe.lightProbe.value=W.state.probe,Oe.directionalLights.value=W.state.directional,Oe.directionalLightShadows.value=W.state.directionalShadow,Oe.spotLights.value=W.state.spot,Oe.spotLightShadows.value=W.state.spotShadow,Oe.rectAreaLights.value=W.state.rectArea,Oe.ltc_1.value=W.state.rectAreaLTC1,Oe.ltc_2.value=W.state.rectAreaLTC2,Oe.pointLights.value=W.state.point,Oe.pointLightShadows.value=W.state.pointShadow,Oe.hemisphereLights.value=W.state.hemi,Oe.directionalShadowMap.value=W.state.directionalShadowMap,Oe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Oe.spotShadowMap.value=W.state.spotShadowMap,Oe.spotLightMatrix.value=W.state.spotLightMatrix,Oe.spotLightMap.value=W.state.spotLightMap,Oe.pointShadowMap.value=W.state.pointShadowMap,Oe.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=ke,$.uniformsList=null,ke}function uo(P){if(P.uniformsList===null){const G=P.currentProgram.getUniforms();P.uniformsList=Kr.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function ho(P,G){const K=xe.get(P);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function Sc(P,G,K,$,W){G.isScene!==!0&&(G=ye),Fe.resetTextureUnits();const me=G.fog,Se=$.isMeshStandardMaterial?G.environment:null,Ue=E===null?T.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ui,De=($.isMeshStandardMaterial?We:Qe).get($.envMap||Se),ze=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ke=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Oe=!!K.morphAttributes.position,Ye=!!K.morphAttributes.normal,nt=!!K.morphAttributes.color;let ct=Cn;$.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ct=T.toneMapping);const at=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,st=at!==void 0?at.length:0,Be=xe.get($),ot=v.state.lights;if(Ce===!0&&(Y===!0||P!==M)){const _t=P===M&&$.id===_;ce.setState($,P,_t)}let Ze=!1;$.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==ot.state.version||Be.outputColorSpace!==Ue||W.isBatchedMesh&&Be.batching===!1||!W.isBatchedMesh&&Be.batching===!0||W.isBatchedMesh&&Be.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Be.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Be.instancing===!1||!W.isInstancedMesh&&Be.instancing===!0||W.isSkinnedMesh&&Be.skinning===!1||!W.isSkinnedMesh&&Be.skinning===!0||W.isInstancedMesh&&Be.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Be.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Be.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Be.instancingMorph===!1&&W.morphTexture!==null||Be.envMap!==De||$.fog===!0&&Be.fog!==me||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ce.numPlanes||Be.numIntersection!==ce.numIntersection)||Be.vertexAlphas!==ze||Be.vertexTangents!==ke||Be.morphTargets!==Oe||Be.morphNormals!==Ye||Be.morphColors!==nt||Be.toneMapping!==ct||Be.morphTargetsCount!==st)&&(Ze=!0):(Ze=!0,Be.__version=$.version);let bt=Be.currentProgram;Ze===!0&&(bt=vr($,G,W));let ii=!1,wt=!1,ki=!1;const lt=bt.getUniforms(),Pt=Be.uniforms;if(ee.useProgram(bt.program)&&(ii=!0,wt=!0,ki=!0),$.id!==_&&(_=$.id,wt=!0),ii||M!==P){ee.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),lt.setValue(D,"projectionMatrix",P.projectionMatrix),lt.setValue(D,"viewMatrix",P.matrixWorldInverse);const yt=lt.map.cameraPosition;yt!==void 0&&yt.setValue(D,ve.setFromMatrixPosition(P.matrixWorld)),ue.logarithmicDepthBuffer&&lt.setValue(D,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&lt.setValue(D,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,wt=!0,ki=!0)}if(W.isSkinnedMesh){lt.setOptional(D,W,"bindMatrix"),lt.setOptional(D,W,"bindMatrixInverse");const _t=W.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),lt.setValue(D,"boneTexture",_t.boneTexture,Fe))}W.isBatchedMesh&&(lt.setOptional(D,W,"batchingTexture"),lt.setValue(D,"batchingTexture",W._matricesTexture,Fe),lt.setOptional(D,W,"batchingIdTexture"),lt.setValue(D,"batchingIdTexture",W._indirectTexture,Fe),lt.setOptional(D,W,"batchingColorTexture"),W._colorsTexture!==null&&lt.setValue(D,"batchingColorTexture",W._colorsTexture,Fe));const Dt=K.morphAttributes;if((Dt.position!==void 0||Dt.normal!==void 0||Dt.color!==void 0)&&pe.update(W,K,bt),(wt||Be.receiveShadow!==W.receiveShadow)&&(Be.receiveShadow=W.receiveShadow,lt.setValue(D,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Pt.envMap.value=De,Pt.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(Pt.envMapIntensity.value=G.environmentIntensity),wt&&(lt.setValue(D,"toneMappingExposure",T.toneMappingExposure),Be.needsLights&&yc(Pt,ki),me&&$.fog===!0&&oe.refreshFogUniforms(Pt,me),oe.refreshMaterialUniforms(Pt,$,F,N,v.state.transmissionRenderTarget[P.id]),Kr.upload(D,uo(Be),Pt,Fe)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Kr.upload(D,uo(Be),Pt,Fe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&lt.setValue(D,"center",W.center),lt.setValue(D,"modelViewMatrix",W.modelViewMatrix),lt.setValue(D,"normalMatrix",W.normalMatrix),lt.setValue(D,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const _t=$.uniformsGroups;for(let yt=0,os=_t.length;yt<os;yt++){const Un=_t[yt];de.update(Un,bt),de.bind(Un,bt)}}return bt}function yc(P,G){P.ambientLightColor.needsUpdate=G,P.lightProbe.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function Ec(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,G,K){const $=xe.get(P);$.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),xe.get(P.texture).__webglTexture=G,xe.get(P.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,G){const K=xe.get(P);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0};const Tc=D.createFramebuffer();this.setRenderTarget=function(P,G=0,K=0){E=P,y=G,S=K;let $=!0,W=null,me=!1,Se=!1;if(P){const De=xe.get(P);if(De.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(D.FRAMEBUFFER,null),$=!1;else if(De.__webglFramebuffer===void 0)Fe.setupRenderTarget(P);else if(De.__hasExternalTextures)Fe.rebindTextures(P,xe.get(P.texture).__webglTexture,xe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Oe=P.depthTexture;if(De.__boundDepthTexture!==Oe){if(Oe!==null&&xe.has(Oe)&&(P.width!==Oe.image.width||P.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(P)}}const ze=P.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Se=!0);const ke=xe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ke[G])?W=ke[G][K]:W=ke[G],me=!0):P.samples>0&&Fe.useMultisampledRTT(P)===!1?W=xe.get(P).__webglMultisampledFramebuffer:Array.isArray(ke)?W=ke[K]:W=ke,w.copy(P.viewport),R.copy(P.scissor),L=P.scissorTest}else w.copy(k).multiplyScalar(F).floor(),R.copy(te).multiplyScalar(F).floor(),L=ie;if(K!==0&&(W=Tc),ee.bindFramebuffer(D.FRAMEBUFFER,W)&&$&&ee.drawBuffers(P,W),ee.viewport(w),ee.scissor(R),ee.setScissorTest(L),me){const De=xe.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,De.__webglTexture,K)}else if(Se){const De=G;for(let ze=0;ze<P.textures.length;ze++){const ke=xe.get(P.textures[ze]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ze,ke.__webglTexture,K,De)}}else if(P!==null&&K!==0){const De=xe.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,De.__webglTexture,K)}_=-1},this.readRenderTargetPixels=function(P,G,K,$,W,me,Se,Ue=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=xe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Se!==void 0&&(De=De[Se]),De){ee.bindFramebuffer(D.FRAMEBUFFER,De);try{const ze=P.textures[Ue],ke=ze.format,Oe=ze.type;if(!ue.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ue.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-$&&K>=0&&K<=P.height-W&&(P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ue),D.readPixels(G,K,$,W,Ee.convert(ke),Ee.convert(Oe),me))}finally{const ze=E!==null?xe.get(E).__webglFramebuffer:null;ee.bindFramebuffer(D.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(P,G,K,$,W,me,Se,Ue=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=xe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Se!==void 0&&(De=De[Se]),De)if(G>=0&&G<=P.width-$&&K>=0&&K<=P.height-W){ee.bindFramebuffer(D.FRAMEBUFFER,De);const ze=P.textures[Ue],ke=ze.format,Oe=ze.type;if(!ue.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ye=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ye),D.bufferData(D.PIXEL_PACK_BUFFER,me.byteLength,D.STREAM_READ),P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ue),D.readPixels(G,K,$,W,Ee.convert(ke),Ee.convert(Oe),0);const nt=E!==null?xe.get(E).__webglFramebuffer:null;ee.bindFramebuffer(D.FRAMEBUFFER,nt);const ct=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await xf(D,ct,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ye),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,me),D.deleteBuffer(Ye),D.deleteSync(ct),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,G=null,K=0){const $=Math.pow(2,-K),W=Math.floor(P.image.width*$),me=Math.floor(P.image.height*$),Se=G!==null?G.x:0,Ue=G!==null?G.y:0;Fe.setTexture2D(P,0),D.copyTexSubImage2D(D.TEXTURE_2D,K,0,0,Se,Ue,W,me),ee.unbindTexture()};const Ac=D.createFramebuffer(),bc=D.createFramebuffer();this.copyTextureToTexture=function(P,G,K=null,$=null,W=0,me=null){me===null&&(W!==0?(fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=W,W=0):me=0);let Se,Ue,De,ze,ke,Oe,Ye,nt,ct;const at=P.isCompressedTexture?P.mipmaps[me]:P.image;if(K!==null)Se=K.max.x-K.min.x,Ue=K.max.y-K.min.y,De=K.isBox3?K.max.z-K.min.z:1,ze=K.min.x,ke=K.min.y,Oe=K.isBox3?K.min.z:0;else{const Dt=Math.pow(2,-W);Se=Math.floor(at.width*Dt),Ue=Math.floor(at.height*Dt),P.isDataArrayTexture?De=at.depth:P.isData3DTexture?De=Math.floor(at.depth*Dt):De=1,ze=0,ke=0,Oe=0}$!==null?(Ye=$.x,nt=$.y,ct=$.z):(Ye=0,nt=0,ct=0);const st=Ee.convert(G.format),Be=Ee.convert(G.type);let ot;G.isData3DTexture?(Fe.setTexture3D(G,0),ot=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Fe.setTexture2DArray(G,0),ot=D.TEXTURE_2D_ARRAY):(Fe.setTexture2D(G,0),ot=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);const Ze=D.getParameter(D.UNPACK_ROW_LENGTH),bt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ii=D.getParameter(D.UNPACK_SKIP_PIXELS),wt=D.getParameter(D.UNPACK_SKIP_ROWS),ki=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,at.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,at.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ze),D.pixelStorei(D.UNPACK_SKIP_ROWS,ke),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Oe);const lt=P.isDataArrayTexture||P.isData3DTexture,Pt=G.isDataArrayTexture||G.isData3DTexture;if(P.isDepthTexture){const Dt=xe.get(P),_t=xe.get(G),yt=xe.get(Dt.__renderTarget),os=xe.get(_t.__renderTarget);ee.bindFramebuffer(D.READ_FRAMEBUFFER,yt.__webglFramebuffer),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,os.__webglFramebuffer);for(let Un=0;Un<De;Un++)lt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xe.get(P).__webglTexture,W,Oe+Un),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xe.get(G).__webglTexture,me,ct+Un)),D.blitFramebuffer(ze,ke,Se,Ue,Ye,nt,Se,Ue,D.DEPTH_BUFFER_BIT,D.NEAREST);ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(W!==0||P.isRenderTargetTexture||xe.has(P)){const Dt=xe.get(P),_t=xe.get(G);ee.bindFramebuffer(D.READ_FRAMEBUFFER,Ac),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,bc);for(let yt=0;yt<De;yt++)lt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Dt.__webglTexture,W,Oe+yt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Dt.__webglTexture,W),Pt?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_t.__webglTexture,me,ct+yt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_t.__webglTexture,me),W!==0?D.blitFramebuffer(ze,ke,Se,Ue,Ye,nt,Se,Ue,D.COLOR_BUFFER_BIT,D.NEAREST):Pt?D.copyTexSubImage3D(ot,me,Ye,nt,ct+yt,ze,ke,Se,Ue):D.copyTexSubImage2D(ot,me,Ye,nt,ze,ke,Se,Ue);ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Pt?P.isDataTexture||P.isData3DTexture?D.texSubImage3D(ot,me,Ye,nt,ct,Se,Ue,De,st,Be,at.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(ot,me,Ye,nt,ct,Se,Ue,De,st,at.data):D.texSubImage3D(ot,me,Ye,nt,ct,Se,Ue,De,st,Be,at):P.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,me,Ye,nt,Se,Ue,st,Be,at.data):P.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,me,Ye,nt,at.width,at.height,st,at.data):D.texSubImage2D(D.TEXTURE_2D,me,Ye,nt,Se,Ue,st,Be,at);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ze),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,bt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ii),D.pixelStorei(D.UNPACK_SKIP_ROWS,wt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ki),me===0&&G.generateMipmaps&&D.generateMipmap(ot),ee.unbindTexture()},this.initRenderTarget=function(P){xe.get(P).__webglFramebuffer===void 0&&Fe.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Fe.setTextureCube(P,0):P.isData3DTexture?Fe.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Fe.setTexture2DArray(P,0):Fe.setTexture2D(P,0),ee.unbindTexture()},this.resetState=function(){y=0,S=0,E=null,ee.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}}function fl(s,e=0,t=0,i=0){const r=new er;return s.add(r),r.position.set(e,t,i),r}const zm="#361847",ks=new Map;function Hm(s,e,t=0){if(!ks.has(e)){const r=document.createElement("canvas");r.width=r.height=160;const n=r.getContext("2d");n.font="1000 116px sans-serif",n.textAlign="center",n.lineJoin="round",n.lineWidth=17,n.strokeStyle=zm,n.strokeText(String(e),80,122),n.fillStyle="white",n.fillText(String(e),80,122);const o=new ic(r);o.colorSpace=Et,ks.set(e,new Qa({map:o,depthTest:!1}))}const i=new tc(ks.get(e));i.position.y=t,i.scale.setScalar(1.1),i.renderOrder=5,s.add(i)}const es=document.createElement("canvas");es.width=es.height=128;const io=es.getContext("2d"),rs=io.createRadialGradient(64,64,0,64,64,64);rs.addColorStop(0,"#1d1036ad");rs.addColorStop(.58,"#29132e66");rs.addColorStop(1,"#29132e00");io.fillStyle=rs;io.fillRect(0,0,128,128);const km=new Qa({map:new ic(es),depthWrite:!1}),Ri=[{size:1,player:[230,410,3],rivals:[[535,275,1],[875,500,2]],rocks:[]},{size:1,player:[260,390,3],rivals:[[485,255,2],[780,550,4],[945,260,7]],rocks:[[650,390,68]]},{size:1,player:[550,390,2],rivals:[[220,210,1],[250,565,2],[910,225,4],[935,565,7]],rocks:[[415,384,68],[747,380,72]]},{size:1.04,player:[185,385,3],rivals:[[315,180,2],[710,390,4],[565,570,1],[900,225,6],[1020,490,9]],rocks:[[470,270,63],[470,490,63],[825,485,65]]},{size:1.08,player:[600,390,3],rivals:[[180,270,8],[420,195,2],[950,185,5],[1010,560,10],[415,585,3],[740,600,1]],rocks:[[350,390,85],[840,390,70],[605,210,60]]},{size:1.12,player:[225,570,2],rivals:[[160,205,5],[405,300,1],[580,555,2],[730,195,4],[850,565,7],[1050,275,12]],rocks:[[265,400,72],[555,225,65],[555,435,67],[900,385,80]]},{size:1.16,player:[590,215,3],rivals:[[195,205,2],[190,540,6],[455,590,4],[605,435,9],[785,555,1],[990,510,13],[1010,170,7]],rocks:[[357,300,68],[390,462,64],[825,282,70],[833,437,60],[605,568,57]]},{size:1.22,player:[590,405,3],rivals:[[160,205,7],[385,205,2],[755,175,9],[1010,235,5],[170,545,12],[465,575,1],[755,600,4],[1050,525,15]],rocks:[[317,362,76],[545,226,64],[810,328,65],[820,475,65],[310,525,50]]}],qt=(s,e)=>Math.hypot(s.x-e.x,s.y-e.y),$t=s=>22+Math.sqrt(Math.min(36,s))*8;function Vm(s,e=()=>{}){const t=Ri[s],i=t.size,r=1200*i,n=750*i,o=[t.player,...t.rivals].map(([S,E,_],M)=>({x:S*i,y:E*i,n:_,id:M,pose:0,chew:0,pace:0,stun:0})),a=o[0],c=t.rocks.map(([S,E,_])=>({x:S*i,y:E*i,r:_})),u=[];let f=0,d=0,h=0,l,m=0,g={x:0,y:0};function p(S){const E=$t(S.n);S.x=Math.max(50+E,Math.min(r-50-E,S.x)),S.y=Math.max(106+E,Math.min(n-60-E,S.y));for(const _ of c)if(qt(S,_)<_.r+E){const w=Math.atan2(S.y-_.y,S.x-_.x);S.x=_.x+Math.cos(w)*(_.r+E),S.y=_.y+Math.sin(w)*(_.r+E)}}function v(S,E){const _=E.x-S.x,M=E.y-S.y;return c.every(w=>{const R=Math.max(0,Math.min(1,((w.x-S.x)*_+(w.y-S.y)*M)/(_*_+M*M||1)));return Math.hypot(S.x+R*_-w.x,S.y+R*M-w.y)>w.r})}function A(S,E,_){const M=S.x,w=S.y;S.x+=Math.cos(E)*_,S.y+=Math.sin(E)*_,p(S),S.pace+=qt({x:M,y:w},S)/16}function b(S,E,_=""){e({x:S.x,y:S.y,kind:E,sum:_})}function T(S,E){const _=S.n;S.n+=E.n,S.chew=.38,o.splice(o.indexOf(E),1),p(S),b(S,"eat",_+" + "+E.n+" = "+S.n),o.length===1&&(a.pose=0,a.chew=0,u.length=0,b(a,"win"))}function x(){if(!(o.length===1||o.some(S=>S.n<a.n)))for(let S=0;S<24&&u.length<3;S++){const E={x:(140+S*397%930)*i,y:(190+S*163%420)*i};c.every(_=>qt(E,_)>_.r+68)&&o.every(_=>qt(E,_)>$t(_.n)+50)&&u.every(_=>qt(_,E)>120)&&u.push(E)}}function y(S,E){if(o.length!==1){f+=S,d-=S;for(const _ of o)_.chew-=S,_.stun-=S,_.pose=_.chew>0?2:0;if(l){m-=S,l.pose=m>.2?2:3,m<=0&&(l.stun=1.6,a.x=l.x,a.y=l.y,h=.48,d=2.6,b(a,"spit"),l=void 0);return}h>0?(h=Math.max(0,h-S),a.pose=1,a.x+=g.x*S*660,a.y+=g.y*S*660,p(a)):E&&A(a,Math.atan2(E.y-a.y,E.x-a.x),Math.min(340*S,qt(a,E)));for(const _ of o){if(_===a)continue;if(_.stun>0){_.pose=3;continue}const M=qt(a,_),w=Math.atan2(a.y-_.y,a.x-_.x),R=M<390+s*21&&v(_,a),L=_.n<a.n&&R&&M<270,H=_.n>a.n&&R&&d<=0;let U=_.id*2.7+f*(.8+.12*_.id),z=35+s*3;const N=s>=2&&f>2&&o.find(F=>F!==a&&F.n<_.n&&F.n+_.n<=a.n+4&&qt(_,F)<240&&v(_,F));L?(_.pose=1,U=w+Math.PI+Math.sin(f*5+_.id)*.44,z=72+s*12):H?(U=w,z=87+s*13,M<$t(_.n)+$t(a.n)+50&&(_.pose=2)):N&&(U=Math.atan2(N.y-_.y,N.x-_.x),z=78),A(_,U,z*S)}if(!(h>0)){for(const _ of u)if(!(qt(a,_)>$t(a.n)+23)){u.splice(u.indexOf(_),1),a.n++,a.chew=.32,b(a,"fruit",a.n-1+" + 1 = "+a.n);break}for(let _=0;_<o.length;_++){const M=o[_];for(let w=_+1;w<o.length;w++){const R=o[w],L=qt(M,R),H=$t(M.n)+$t(R.n);if(L>H||!v(M,R))continue;const[U,z]=M.n>R.n?[M,R]:[R,M];if(M.n!==R.n&&z===a&&d<=0&&U.stun<=0){l=U,m=.68;const O=Math.atan2(a.y-U.y,a.x-U.x);g={x:Math.cos(O),y:Math.sin(O)},(U.x+g.x*305<90||U.x+g.x*305>r-90)&&(g.x*=-1),(U.y+g.y*305<155||U.y+g.y*305>n-95)&&(g.y*=-1),b(U,"catch");return}if(M.n!==R.n&&(U===a||z!==a&&s>=2&&f>2&&U.chew<=0&&U.n+z.n<=a.n+4)){T(U,z),x();return}const N=Math.atan2(R.y-M.y,R.x-M.x),F=(H-L)*.5;M.x-=Math.cos(N)*F,M.y-=Math.sin(N)*F,R.x+=Math.cos(N)*F,R.y+=Math.sin(N)*F,p(M),p(R)}}x()}}}return{hero:a,monsters:o,rocks:c,berries:u,width:r,height:n,step:y,get safe(){return d>0},get chewing(){return l},get flight(){return h}}}const Gm="/games/wobble-worlds/assets/meadow-CfXYYFil.webp",Wm="/games/wobble-worlds/assets/critters-DuImbrvU.webp",hc=[[4,16,155,148],[161,6,315,149],[322,9,478,149],[483,16,638,149],[12,171,149,309],[167,162,315,305],[333,166,478,309],[494,170,627,309],[12,323,152,470],[165,321,316,469],[329,319,475,470],[490,324,629,470],[6,487,155,629],[168,488,315,629],[340,485,458,629],[490,500,630,620]],dc=new eu,pc=dc.load(Wm),mc=dc.load(Gm);pc.colorSpace=mc.colorSpace=Et;const Xm=new Bi({map:pc,transparent:!0,alphaTest:.08,depthWrite:!1}),ul=hc.map(([s,e,t,i])=>{const r=new zi,n=r.attributes.uv;for(let o=0;o<4;o++)n.setXY(o,(n.getX(o)?t:s)/640,1-(n.getY(o)?e:i)/640);return r}),Ym=new eo(.87,1,64),qm=new Bi({color:16760082,side:Vt,depthWrite:!1}),hl=new Bi({color:16777215,side:Vt,depthWrite:!1}),Km=new Bi({map:mc,depthWrite:!1}),$m=new zi;function Zm(){try{const s=Number(localStorage.getItem("wobble.yard"));if(Ri[s])return s}catch{}return 0}function Jm(s,e,t,i){const r=document.createElement("div");r.className="yard",r.innerHTML="<strong>Eat smaller ones!</strong><span>Drag to guide the orange monster</span><button hidden></button>",document.body.insertBefore(r,document.querySelector("nav"));const n=r.querySelector("strong"),o=r.querySelector("span"),a=r.querySelector("button");try{localStorage.setItem("wobble.yard",String(s))}catch{}const c=new Wf,u=[];let f=!1,d=0,h=0,l;const m=Ll("Yard",s,Ri.length,k=>t(2,k),()=>{l=void 0}),g=Vm(s,k=>{if(k.kind==="win"){h=d,n.textContent="Biggest monster!",o.hidden=!0,[392,494,587,784,988].forEach((ie,Te)=>e(ie,ie,.12*Te));return}k.kind==="catch"?(e(170,75),e(210,95,.18),e(230,68,.36)):k.kind==="spit"?(e(130,920),e(810,200,.17),l=void 0):(e(530,115),e(320,680,.1));const te=document.createElement("em");te.textContent=k.sum||(k.kind==="catch"?"Nom nom…":"Ptooey!"),te.style.left=Math.max(11,Math.min(89,k.x/T*100))+"%",te.style.top=Math.max(21,k.y/x*100-11)+"%",r.append(te),u.push({el:te,birth:d})}),{hero:p,monsters:v,rocks:A,berries:b,width:T,height:x}=g,y=new ac(-T/2,T/2,x/2,-x/2,1,4e3);y.position.set(T/2,1600,x/1.6+1200),y.lookAt(T/2,0,x/1.6);const S=new Ft($m,Km);S.renderOrder=-2,S.rotation.x=-Math.PI/2,S.scale.set(T,x/.8,1),S.position.set(T/2,0,x/1.6),c.add(S);function E(k){const te=new Ft(Ym,k);return te.rotation.x=-Math.PI/2,c.add(te),te}const _=E(qm),M=E(hl),w=E(hl);function R(){const k=fl(c),te=new tc(km),ie=new Ft(ul[0],Xm),Te=fl(k);k.add(te,ie);let Ce=0;function Y(Q,ve,we,ye,Ne=0,le=0){const[D,ne,he,ue]=hc[ve],ee=we*(ue-ne)/(he-D),He=innerWidth/innerHeight/(T/x),xe=Math.max(.82,Math.min(1.4,1/He));k.position.set(Q.x,0,Q.y/.8),te.scale.set(we*1.35*xe,we*.4,1),te.position.set(0,2,we*.29),te.renderOrder=1,ie.geometry=ul[ve],ie.quaternion.copy(y.quaternion),ie.rotateZ(le),ie.scale.set(we*xe,ee,1),ie.position.set(0,ye/.6,0),ie.renderOrder=2+Math.round(Q.y),Ce!==Ne&&(Te.clear(),Ne&&Hm(Te,Ne,0),Ce=Ne),Te.position.set(0,ye/.6,ee*.32),Te.scale.set(53*xe,53,53);for(const Fe of Te.children)Fe.renderOrder=2e3}return{root:k,paint:Y}}const L=v.map(()=>R()),H=[R(),R(),R()],U=A.map(()=>R()),z=R();a.textContent=s===Ri.length-1?"Islands ★":"Next playground ›",a.onclick=()=>s===Ri.length-1?t(-1):t(2,s+1);function N(k){!k.isPrimary||h||g.chewing||g.flight||(f=!0,l={x:k.clientX/innerWidth*T,y:k.clientY/innerHeight*x})}r.onpointerdown=k=>{h||!k.isPrimary||(r.setPointerCapture(k.pointerId),N(k))},r.onpointermove=k=>{r.hasPointerCapture(k.pointerId)&&N(k)},r.onpointerup=r.onpointercancel=()=>{l=void 0};function F(){if(!h&&f){const k="You • "+p.n;n.textContent!==k&&(n.textContent=k);const te=g.chewing?"Here comes the bounce!":b.length?"Strawberries give +1":g.safe?"Quick, run!":v.every(ie=>ie===p||ie.n<p.n)?"Now chase them!":"Hide behind the rocks";o.textContent!==te&&(o.textContent=te)}for(const{el:k,birth:te}of u){const ie=d-te;k.style.transform="translate(-50%,"+-ie*48+"px)",k.style.opacity=String(Math.max(0,2-2*ie)),ie>1&&k.remove()}for(;u.length&&d-u[0].birth>1;)u.shift();w.visible=!!l&&!h,l&&(w.position.set(l.x,2,l.y/.8),w.scale.setScalar(28+4*Math.sin(d*10)));for(const k of L)k.root.visible=!1;for(const k of v){const te=k===p;if(te&&g.chewing)continue;const ie=L[k.id];ie.root.visible=!0;const Te=te?Math.sin(g.flight/.48*Math.PI)*135:0,Ce=$t(k.n)*2.65,Y=Te+Math.abs(Math.sin(k.pace))*11+Math.sin(d*4+k.id)*2,Q=te&&g.flight?g.flight*13:Math.sin(k.pace)*.115,ve=(te?0:k.id%2?4:8)+k.pose,we=g.chewing===k?Math.sin(d*32)*.1:k.chew>0?Math.sin(k.chew/.38*Math.PI)*.17:0;ie.paint(k,ve,Ce*(1+we),Y,k.n,Q)}_.visible=!g.chewing,_.position.set(p.x,2,p.y/.8),_.scale.setScalar($t(p.n)*1.65+(g.safe?7*Math.sin(d*12):0)),M.visible=_.visible,M.position.copy(_.position),M.scale.setScalar(_.scale.x*1.14),H.forEach((k,te)=>{const ie=b[te];k.root.visible=!!ie,ie&&k.paint(ie,14,58,5+Math.sin(d*5+te)*5,1)}),A.forEach((k,te)=>U[te].paint(k,12+te%2,k.r*2.15,0)),z.root.visible=!!h,h&&(z.paint(p,15,80,$t(p.n)*1.45+17+Math.sin(d*6)*6),a.hidden=d-h<.8),i.render(c,y)}let O=performance.now(),V=0;return{frame(k){if(m.open){O=k;return}for(V+=Math.min(.1,(k-O)/1e3),O=k;V>=1/60;)d+=1/60,f&&!h&&g.step(1/60,l),V-=1/60;F()},stop(){m.remove(),r.remove(),c.clear()}}}const Ci=[{frogs:[[300,380,4],[620,380,6],[805,380,3],[1030,380,7]],rocks:[]},{frogs:[[230,430,2],[520,365,3],[855,290,5]],rocks:[[775,535],[370,205]]},{frogs:[[220,385,3],[585,385,7],[750,300,4],[985,180,6],[750,470,2],[985,590,8]],rocks:[[440,210],[440,555]]},{frogs:[[185,230,8],[680,230,2],[280,560,5],[650,560,1],[965,560,4]],rocks:[[425,300],[790,360]]},{frogs:[[200,360,2],[420,360,3],[615,360,5],[775,270,6],[960,166,4],[780,460,3],[985,585,7],[230,590,9],[470,590,1]],rocks:[[482,177],[940,371]]},{frogs:[[205,200,2],[500,200,2],[925,200,6],[270,390,3],[660,390,4],[1e3,390,3],[185,580,1],[545,580,4],[870,580,5]],rocks:[[384,300],[790,485]]},{frogs:[[185,190,9],[455,200,7],[755,190,6],[1020,220,8],[300,390,5],[920,390,5],[175,575,4],[465,570,2],[765,580,1],[1020,560,3]],rocks:[[600,380]]},{frogs:[[150,345,1],[330,225,2],[530,170,7],[720,190,4],[1010,235,2],[970,430,4],[815,590,5],[615,510,3],[420,580,2],[190,560,6],[435,380,4]],rocks:[[680,350],[285,450]]},{frogs:[[160,205,2],[355,210,4],[635,195,3],[990,210,4],[210,380,5],[450,380,2],[790,370,3],[1030,390,1],[160,565,4],[400,570,3],[630,590,5],[920,575,4]],rocks:[[535,265],[570,480],[840,185]]},{frogs:[[175,205,8],[440,175,3],[740,175,2],[1025,205,5],[355,385,6],[595,380,1],[835,385,9],[170,565,4],[440,585,5],[735,580,2],[1025,565,3],[600,185,2]],rocks:[[185,380],[1010,385],[600,570]]},{frogs:[[165,180,4],[420,175,2],[670,190,6],[880,175,3],[1040,295,4],[840,385,1],[595,365,8],[325,385,3],[160,485,5],[335,590,5],[560,575,2],[805,575,4],[1030,535,3]],rocks:[[210,310],[485,290],[720,490],[930,470]]},{frogs:[[185,210,3],[380,190,2],[580,180,4],[835,195,1],[1020,180,6],[280,385,7],[510,385,5],[710,390,2],[940,385,1],[165,570,5],[355,590,3],[620,575,4],[825,570,3],[1025,585,4]],rocks:[[155,385],[445,270],[770,290],[465,510],[920,495]]},{frogs:[[160,200,2],[345,180,4],[550,200,1],[765,175,3],[1025,210,4],[150,390,3],[400,355,5],[615,395,4],[825,360,3],[1040,390,2],[170,580,3],[385,585,1],[570,565,6],[800,570,5],[1010,570,4]],rocks:[[260,290],[925,280],[700,500]]},{frogs:[[160,175,5],[330,180,5],[530,190,2],[720,175,4],[900,190,3],[1050,275,8],[200,380,3],[430,385,6],[610,365,9],[820,385,1],[1035,490,2],[870,590,1],[660,565,3],[475,590,2],[275,565,4],[145,560,2]],rocks:[[340,300],[760,285],[750,475]]},{frogs:[[150,175,4],[340,180,3],[520,175,5],[700,180,2],[880,175,1],[1050,185,5],[155,380,2],[345,390,6],[510,380,3],[700,390,4],[875,380,2],[1050,390,3],[155,590,1],[335,575,3],[515,580,2],[700,580,4],[875,580,6],[1050,580,4]],rocks:[[245,280],[965,280],[425,485],[790,485]]}],wn=1/120,un=s=>39+s*2.35,En=s=>Math.hypot(s.vx,s.vy),Ti=(s,e)=>Math.hypot(s.x-e.x,s.y-e.y);function gc(s,e){const t=Math.min(9,1480/Math.max(1,Math.hypot(e.x,e.y)))/(1+.04*s.n);s.vx=e.x*t,s.vy=e.y*t}function jm(s){const e=Ci[s],t=e.frogs.map(([f,d,h])=>({x:f,y:d,n:h,vx:0,vy:0})),i=e.rocks.map(([f,d])=>({x:f,y:d})),r=[],n=[];function o(f,d){const h=f.n+d.n;return h>=10?h===10:vc([h,...t.filter(l=>l!==f&&l!==d).map(l=>l.n)])}function a(f){const d=un(f.n);f.x+=f.vx*wn,f.y+=f.vy*wn;const h=Math.max(0,1-750*wn/Math.max(1,En(f)));f.vx*=h,f.vy*=h;let l=!1;for(const m of["x","y"]){const g=m==="x"?"vx":"vy",p=(m==="x"?50:104)+d,v=(m==="x"?1150:670)-d;(f[m]<p||f[m]>v)&&(f[m]=Math.min(v,Math.max(p,f[m])),f[g]*=-.85,l=!0)}for(const m of i){const g=Ti(f,m);if(g>=d+53)continue;const p=(f.x-m.x)/g,v=(f.y-m.y)/g;f.x=m.x+p*(d+53),f.y=m.y+v*(d+53);const A=f.vx*p+f.vy*v;A<0&&(f.vx-=1.85*A*p,f.vy-=1.85*A*v,l=!0)}return l}function c(f,d){const h={...f},l=[];gc(h,d);for(let m=0;m<240&&En(h);m++){a(h);const g=t.find(p=>p!==f&&Ti(p,h)<=un(p.n)+un(f.n));if(g)return{dots:l,target:g};Ti(h,l.at(-1)??f)>26&&l.push({...h})}return{dots:l,target:void 0}}function u(){for(const d of n){d.r+=620*wn;for(const h of t){const l=Ti(h,d);if(l>d.r||d.hit.has(h)||!l)continue;d.hit.add(h);const m=(1160-2.25*l)/(1+.045*h.n);h.vx+=m*(h.x-d.x)/l,h.vy+=m*(h.y-d.y)/l}}for(;n.length&&n[0].r>=300;)n.shift();let f=!1;for(const d of t)En(d)&&a(d)&&(f=!0);for(let d=0;d<t.length;d++){const h=t[d];for(let l=d+1;l<t.length;l++){const m=t[l],g=Ti(h,m);if(g>un(h.n)+un(m.n))continue;if(!o(h,m)){const x=(m.x-h.x)/g,y=(m.y-h.y)/g,S=(h.vx-m.vx)*x+(h.vy-m.vy)*y;if(S>0){const _=S*.8;h.vx-=_*x,h.vy-=_*y,m.vx+=_*x,m.vy+=_*y,f=!0}const E=(un(h.n)+un(m.n)-g)/2;h.x-=E*x,h.y-=E*y,m.x+=E*x,m.y+=E*y;continue}const[p,v]=En(h)>En(m)?[h,m]:[m,h],A=p.n+v.n,{x:b,y:T}=v;return r.push({x:b,y:T,a:p.n,b:v.n,age:0}),t.splice(t.indexOf(p),1),A<10?(v.n=A,v.vx=(p.vx+v.vx)*.79,v.vy=(p.vy+v.vy)*.79,a(v)):(t.splice(t.indexOf(v),1),n.push({x:b,y:T,r:0,hit:new Set})),f}}return f}return{frogs:t,rocks:i,events:r,waves:n,step:u,trace:c,matches:o,get moving(){return n.length>0||t.some(f=>En(f)>0)}}}function vc(s){if(!s.length)return!0;const[e,...t]=[...s].sort((i,r)=>r-i);return t.some((i,r)=>{const n=e+i;if(n>10||i===t[r-1])return!1;const o=t.filter((a,c)=>r!==c);return n<10&&o.push(n),vc(o)})}const Qm="/games/wobble-worlds/assets/frogs-D3synO9H.webp",eg="/games/wobble-worlds/assets/pond-hw3iSMNc.webp",Ha=new Image;Ha.src=Qm;const tg=[[14,21,155,142],[190,22,153,140],[359,21,174,142],[16,184,155,159],[184,197,167,134],[375,181,143,169],[1,369,187,157],[188,361,170,155],[357,354,183,171]],dl=["Pull back a frog and let go","Merge small frogs first","Split the splash!","Bounce off the bank","Find the biggest chain"];function ng(){try{const s=Number(localStorage.getItem("wobble.pond"));if(Number.isInteger(s)&&Ci[s])return s}catch{}return 0}function ig(s,e,t){const i=document.createElement("canvas");i.style.cssText="position:absolute;inset:0;width:100%;height:100%;background:url("+eg+") center/100% 100% no-repeat",document.body.insertBefore(i,document.querySelector("nav"));const r=i.getContext("2d"),n=jm(s),{frogs:o,rocks:a,events:c,waves:u}=n;let f=0,d=0,h=0,l=!1,m=!1;const g=Ll("Pond",s,Ci.length,U=>t(1,U),S);try{localStorage.setItem("wobble.pond",String(s))}catch{}let p,v,A={x:0,y:0},b=1,T=0,x=0;function y(U){return{x:(U.clientX-T)/b,y:(U.clientY-x)/b}}i.onpointerdown=U=>{if(!U.isPrimary||l)return;const z=y(U);if(h){d-h>.7&&Math.abs(z.x-600)<175&&Math.abs(z.y-413)<52&&(s===Ci.length-1?t(-1):t(1,s+1));return}p=o.find(N=>Ti(N,z)<un(N.n)+20),p&&(i.setPointerCapture(U.pointerId),v=z,A={x:0,y:0},e(360,550))},i.onpointermove=U=>{if(!v||!U.isPrimary)return;const z=y(U);A={x:v.x-z.x,y:v.y-z.y}};function S(){p=v=void 0}i.onpointercancel=S,i.onpointerup=U=>{U.isPrimary&&(p&&Math.hypot(A.x,A.y)>12&&(gc(p,A),m=!0,l=!0,f=0,e(260,790)),S())};function E(){if(g.open)return;d+=wn;for(const z of c)z.age+=wn;if(!l)return;const U=c.length;if(n.step()&&e(280,144),c.length>U){const z=c[U],N=z.a+z.b;if(N===10){f++;const F=440+f*110;for(let O=0;O<5;O++)e(F+O*85,F*1.6+O*70,O*.052)}else e(230,320+N*64)}n.moving||(l=!1,o.length||(h=d,[523,659,784,1046].forEach((z,N)=>e(z,z,.18+N*.105))))}function _(U,z,N,F,O=0){const[V,k,te,ie]=tg[U],Te=Ha.naturalWidth/540;if(!Te)return;const Ce=F*ie/te;r.save(),r.translate(z,N),r.rotate(O),r.drawImage(Ha,V*Te,k*Te,te*Te,ie*Te,-F/2,-Ce/2,F,Ce),r.restore()}function M(U,z,N,F,O="white"){r.font="1000 "+F+"px system-ui",r.textAlign="center",r.textBaseline="middle",r.lineWidth=F*.19,r.lineJoin="round",r.strokeStyle="#302046",r.strokeText(String(U),z,N),r.fillStyle=O,r.fillText(String(U),z,N)}function w(U,z,N,F,O=3){r.beginPath(),r.arc(U,z,N,0,Math.PI*2),r.strokeStyle="rgba(207,255,255,"+F+")",r.lineWidth=O,r.stroke()}function R(){const U=Math.min(devicePixelRatio,2);(i.width!==Math.round(innerWidth*U)||i.height!==Math.round(innerHeight*U))&&(i.width=Math.round(innerWidth*U),i.height=Math.round(innerHeight*U)),b=Math.min(innerWidth/1200,innerHeight/750),T=(innerWidth-b*1200)/2,x=(innerHeight-b*750)/2,r.setTransform(b*U,0,0,b*U,T*U,x*U),r.clearRect(-T/b,-x/b,innerWidth/b,innerHeight/b);for(const O of a)w(O.x,O.y,57,.38),_(4,O.x,O.y,126);for(const O of u){const V=1-O.r/310;w(O.x,O.y,O.r,V,10),w(O.x,O.y,O.r*.88,V*.6,4)}const z=p&&Math.hypot(A.x,A.y)>12?n.trace(p,A):void 0;for(const O of z?.dots??[])r.beginPath(),r.arc(O.x,O.y,5,0,Math.PI*2),r.fillStyle="#fffbbe",r.fill(),r.strokeStyle="#08526a",r.lineWidth=2,r.stroke();for(const O of o){const{y:V,n:k}=O,te=un(k),ie=d*2.9+O.x*.027,Te=O.x+(p||l?0:Math.sin(ie*.5)*3),Ce=Math.sin(ie)*3,Y=En(O)>20,Q=z?.target===O;if(Y){const ve=En(O);for(let we=1;we<5;we++)w(Te-we*22*O.vx/ve,V-we*22*O.vy/ve,te*(1-we*.1),.55-we*.11)}else w(Te,V,te+7+Ce,.36);(Q||p===O)&&w(Te,V,te+10,.98,6),p&&p!==O&&n.matches(p,O)&&(r.beginPath(),r.arc(Te,V,te+14+Ce,0,Math.PI*2),r.strokeStyle="#fff582",r.lineWidth=6,r.stroke()),_(3,Te,V+7+Ce*.6,te*2.33,Math.sin(ie)*.14),_(O===p?1:Y||Q?2:0,Te,V-te*.36+Ce,te*2.15,Math.sin(ie)*.04),M(k,Te,V+te*.48+Ce,43,"#fffada")}if(p&&z?.target){const O=z.target,V=O.n+p.n;M(`${p.n} + ${O.n} = ${V}`,O.x,O.y<200?O.y+97:O.y-97,30,n.matches(p,O)?"#fff696":"white")}for(const O of c){const V=O.age,k=O.a+O.b;if(!(V>1.5)){if(r.save(),r.globalAlpha=Math.min(1,(1.5-V)*2),k===10){for(let te=0;te<10;te++){const ie=te*Math.PI/5+Math.sin(V*7+te)*.11,Te=42+V*(120+24*Math.sin(te*4));_(5,O.x+Te*Math.cos(ie),O.y+Te*Math.sin(ie),34,ie+.85+Math.sin(V*19+te)*.25)}V<.68&&_(7,O.x,O.y-25,190*Math.sin(Math.PI*V/.68))}V<.96&&M(k===10?"10!":O.a+" + "+O.b+" = "+k,O.x,O.y-58-52*V,k===10?46:32,"#fff588"),r.restore()}}const N=d*.87;_(6,607+244*Math.cos(N),656+26*Math.sin(N*2),66,1.3*Math.sin(N));const F=(innerHeight*.06-x)/b;if(M("Make 10!",600,F,39),h||(f>1&&!p?M(f+" splashes!",600,699,35,"#fff685"):l||M(p?"Aim for a glowing frog":!m&&dl[s]?dl[s]:"Make 10 to splash",600,699,29)),h&&d-h>.7){r.fillStyle="#123649dd",r.beginPath(),r.roundRect(383,272,434,204,52),r.fill(),M("Pond clear!",600,323,41,"#fff595"),r.fillStyle="#ffc540",r.beginPath(),r.roundRect(429,370,342,86,44),r.fill(),M(s===Ci.length-1?"Islands ★":"Next pond ›",600,412,35);const O=3;for(let V=0;V<O;V++)_(8,600+(V-(O-1)/2)*84,249,84,Math.sin(d*3+V)*.11)}}let L=performance.now(),H=0;return{frame(U){for(H+=Math.min(.1,(U-L)/1e3),L=U;H>=wn;)E(),H-=wn;R()},stop(){i.remove(),g.remove()}}}var pl=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function rg(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var $r={exports:{}};var sg=$r.exports,ml;function ag(){return ml||(ml=1,(function(s,e){(function(i,r){s.exports=r()})(sg,function(){return(function(t){var i={};function r(n){if(i[n])return i[n].exports;var o=i[n]={i:n,l:!1,exports:{}};return t[n].call(o.exports,o,o.exports,r),o.l=!0,o.exports}return r.m=t,r.c=i,r.d=function(n,o,a){r.o(n,o)||Object.defineProperty(n,o,{enumerable:!0,get:a})},r.r=function(n){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(n,"__esModule",{value:!0})},r.t=function(n,o){if(o&1&&(n=r(n)),o&8||o&4&&typeof n=="object"&&n&&n.__esModule)return n;var a=Object.create(null);if(r.r(a),Object.defineProperty(a,"default",{enumerable:!0,value:n}),o&2&&typeof n!="string")for(var c in n)r.d(a,c,(function(u){return n[u]}).bind(null,c));return a},r.n=function(n){var o=n&&n.__esModule?function(){return n.default}:function(){return n};return r.d(o,"a",o),o},r.o=function(n,o){return Object.prototype.hasOwnProperty.call(n,o)},r.p="",r(r.s=20)})([(function(t,i){var r={};t.exports=r,(function(){r._baseDelta=1e3/60,r._nextId=0,r._seed=0,r._nowStartTime=+new Date,r._warnedOnce={},r._decomp=null,r.extend=function(o,a){var c,u;typeof a=="boolean"?(c=2,u=a):(c=1,u=!0);for(var f=c;f<arguments.length;f++){var d=arguments[f];if(d)for(var h in d)u&&d[h]&&d[h].constructor===Object&&(!o[h]||o[h].constructor===Object)?(o[h]=o[h]||{},r.extend(o[h],u,d[h])):o[h]=d[h]}return o},r.clone=function(o,a){return r.extend({},a,o)},r.keys=function(o){if(Object.keys)return Object.keys(o);var a=[];for(var c in o)a.push(c);return a},r.values=function(o){var a=[];if(Object.keys){for(var c=Object.keys(o),u=0;u<c.length;u++)a.push(o[c[u]]);return a}for(var f in o)a.push(o[f]);return a},r.get=function(o,a,c,u){a=a.split(".").slice(c,u);for(var f=0;f<a.length;f+=1)o=o[a[f]];return o},r.set=function(o,a,c,u,f){var d=a.split(".").slice(u,f);return r.get(o,a,0,-1)[d[d.length-1]]=c,c},r.shuffle=function(o){for(var a=o.length-1;a>0;a--){var c=Math.floor(r.random()*(a+1)),u=o[a];o[a]=o[c],o[c]=u}return o},r.choose=function(o){return o[Math.floor(r.random()*o.length)]},r.isElement=function(o){return typeof HTMLElement<"u"?o instanceof HTMLElement:!!(o&&o.nodeType&&o.nodeName)},r.isArray=function(o){return Object.prototype.toString.call(o)==="[object Array]"},r.isFunction=function(o){return typeof o=="function"},r.isPlainObject=function(o){return typeof o=="object"&&o.constructor===Object},r.isString=function(o){return toString.call(o)==="[object String]"},r.clamp=function(o,a,c){return o<a?a:o>c?c:o},r.sign=function(o){return o<0?-1:1},r.now=function(){if(typeof window<"u"&&window.performance){if(window.performance.now)return window.performance.now();if(window.performance.webkitNow)return window.performance.webkitNow()}return Date.now?Date.now():new Date-r._nowStartTime},r.random=function(o,a){return o=typeof o<"u"?o:0,a=typeof a<"u"?a:1,o+n()*(a-o)};var n=function(){return r._seed=(r._seed*9301+49297)%233280,r._seed/233280};r.colorToNumber=function(o){return o=o.replace("#",""),o.length==3&&(o=o.charAt(0)+o.charAt(0)+o.charAt(1)+o.charAt(1)+o.charAt(2)+o.charAt(2)),parseInt(o,16)},r.logLevel=1,r.log=function(){console&&r.logLevel>0&&r.logLevel<=3&&console.log.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},r.info=function(){console&&r.logLevel>0&&r.logLevel<=2&&console.info.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},r.warn=function(){console&&r.logLevel>0&&r.logLevel<=3&&console.warn.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},r.warnOnce=function(){var o=Array.prototype.slice.call(arguments).join(" ");r._warnedOnce[o]||(r.warn(o),r._warnedOnce[o]=!0)},r.deprecated=function(o,a,c){o[a]=r.chain(function(){r.warnOnce("🔅 deprecated 🔅",c)},o[a])},r.nextId=function(){return r._nextId++},r.indexOf=function(o,a){if(o.indexOf)return o.indexOf(a);for(var c=0;c<o.length;c++)if(o[c]===a)return c;return-1},r.map=function(o,a){if(o.map)return o.map(a);for(var c=[],u=0;u<o.length;u+=1)c.push(a(o[u]));return c},r.topologicalSort=function(o){var a=[],c=[],u=[];for(var f in o)!c[f]&&!u[f]&&r._topologicalSort(f,c,u,o,a);return a},r._topologicalSort=function(o,a,c,u,f){var d=u[o]||[];c[o]=!0;for(var h=0;h<d.length;h+=1){var l=d[h];c[l]||a[l]||r._topologicalSort(l,a,c,u,f)}c[o]=!1,a[o]=!0,f.push(o)},r.chain=function(){for(var o=[],a=0;a<arguments.length;a+=1){var c=arguments[a];c._chained?o.push.apply(o,c._chained):o.push(c)}var u=function(){for(var f,d=new Array(arguments.length),h=0,l=arguments.length;h<l;h++)d[h]=arguments[h];for(h=0;h<o.length;h+=1){var m=o[h].apply(f,d);typeof m<"u"&&(f=m)}return f};return u._chained=o,u},r.chainPathBefore=function(o,a,c){return r.set(o,a,r.chain(c,r.get(o,a)))},r.chainPathAfter=function(o,a,c){return r.set(o,a,r.chain(r.get(o,a),c))},r.setDecomp=function(o){r._decomp=o},r.getDecomp=function(){var o=r._decomp;try{!o&&typeof window<"u"&&(o=window.decomp),!o&&typeof pl<"u"&&(o=pl.decomp)}catch{o=null}return o}})()}),(function(t,i){var r={};t.exports=r,(function(){r.create=function(n){var o={min:{x:0,y:0},max:{x:0,y:0}};return n&&r.update(o,n),o},r.update=function(n,o,a){n.min.x=1/0,n.max.x=-1/0,n.min.y=1/0,n.max.y=-1/0;for(var c=0;c<o.length;c++){var u=o[c];u.x>n.max.x&&(n.max.x=u.x),u.x<n.min.x&&(n.min.x=u.x),u.y>n.max.y&&(n.max.y=u.y),u.y<n.min.y&&(n.min.y=u.y)}a&&(a.x>0?n.max.x+=a.x:n.min.x+=a.x,a.y>0?n.max.y+=a.y:n.min.y+=a.y)},r.contains=function(n,o){return o.x>=n.min.x&&o.x<=n.max.x&&o.y>=n.min.y&&o.y<=n.max.y},r.overlaps=function(n,o){return n.min.x<=o.max.x&&n.max.x>=o.min.x&&n.max.y>=o.min.y&&n.min.y<=o.max.y},r.translate=function(n,o){n.min.x+=o.x,n.max.x+=o.x,n.min.y+=o.y,n.max.y+=o.y},r.shift=function(n,o){var a=n.max.x-n.min.x,c=n.max.y-n.min.y;n.min.x=o.x,n.max.x=o.x+a,n.min.y=o.y,n.max.y=o.y+c}})()}),(function(t,i){var r={};t.exports=r,(function(){r.create=function(n,o){return{x:n||0,y:o||0}},r.clone=function(n){return{x:n.x,y:n.y}},r.magnitude=function(n){return Math.sqrt(n.x*n.x+n.y*n.y)},r.magnitudeSquared=function(n){return n.x*n.x+n.y*n.y},r.rotate=function(n,o,a){var c=Math.cos(o),u=Math.sin(o);a||(a={});var f=n.x*c-n.y*u;return a.y=n.x*u+n.y*c,a.x=f,a},r.rotateAbout=function(n,o,a,c){var u=Math.cos(o),f=Math.sin(o);c||(c={});var d=a.x+((n.x-a.x)*u-(n.y-a.y)*f);return c.y=a.y+((n.x-a.x)*f+(n.y-a.y)*u),c.x=d,c},r.normalise=function(n){var o=r.magnitude(n);return o===0?{x:0,y:0}:{x:n.x/o,y:n.y/o}},r.dot=function(n,o){return n.x*o.x+n.y*o.y},r.cross=function(n,o){return n.x*o.y-n.y*o.x},r.cross3=function(n,o,a){return(o.x-n.x)*(a.y-n.y)-(o.y-n.y)*(a.x-n.x)},r.add=function(n,o,a){return a||(a={}),a.x=n.x+o.x,a.y=n.y+o.y,a},r.sub=function(n,o,a){return a||(a={}),a.x=n.x-o.x,a.y=n.y-o.y,a},r.mult=function(n,o){return{x:n.x*o,y:n.y*o}},r.div=function(n,o){return{x:n.x/o,y:n.y/o}},r.perp=function(n,o){return o=o===!0?-1:1,{x:o*-n.y,y:o*n.x}},r.neg=function(n){return{x:-n.x,y:-n.y}},r.angle=function(n,o){return Math.atan2(o.y-n.y,o.x-n.x)},r._temp=[r.create(),r.create(),r.create(),r.create(),r.create(),r.create()]})()}),(function(t,i,r){var n={};t.exports=n;var o=r(2),a=r(0);(function(){n.create=function(c,u){for(var f=[],d=0;d<c.length;d++){var h=c[d],l={x:h.x,y:h.y,index:d,body:u,isInternal:!1};f.push(l)}return f},n.fromPath=function(c,u){var f=/L?\s*([-\d.e]+)[\s,]*([-\d.e]+)*/ig,d=[];return c.replace(f,function(h,l,m){d.push({x:parseFloat(l),y:parseFloat(m)})}),n.create(d,u)},n.centre=function(c){for(var u=n.area(c,!0),f={x:0,y:0},d,h,l,m=0;m<c.length;m++)l=(m+1)%c.length,d=o.cross(c[m],c[l]),h=o.mult(o.add(c[m],c[l]),d),f=o.add(f,h);return o.div(f,6*u)},n.mean=function(c){for(var u={x:0,y:0},f=0;f<c.length;f++)u.x+=c[f].x,u.y+=c[f].y;return o.div(u,c.length)},n.area=function(c,u){for(var f=0,d=c.length-1,h=0;h<c.length;h++)f+=(c[d].x-c[h].x)*(c[d].y+c[h].y),d=h;return u?f/2:Math.abs(f)/2},n.inertia=function(c,u){for(var f=0,d=0,h=c,l,m,g=0;g<h.length;g++)m=(g+1)%h.length,l=Math.abs(o.cross(h[m],h[g])),f+=l*(o.dot(h[m],h[m])+o.dot(h[m],h[g])+o.dot(h[g],h[g])),d+=l;return u/6*(f/d)},n.translate=function(c,u,f){f=typeof f<"u"?f:1;var d=c.length,h=u.x*f,l=u.y*f,m;for(m=0;m<d;m++)c[m].x+=h,c[m].y+=l;return c},n.rotate=function(c,u,f){if(u!==0){var d=Math.cos(u),h=Math.sin(u),l=f.x,m=f.y,g=c.length,p,v,A,b;for(b=0;b<g;b++)p=c[b],v=p.x-l,A=p.y-m,p.x=l+(v*d-A*h),p.y=m+(v*h+A*d);return c}},n.contains=function(c,u){for(var f=u.x,d=u.y,h=c.length,l=c[h-1],m,g=0;g<h;g++){if(m=c[g],(f-l.x)*(m.y-l.y)+(d-l.y)*(l.x-m.x)>0)return!1;l=m}return!0},n.scale=function(c,u,f,d){if(u===1&&f===1)return c;d=d||n.centre(c);for(var h,l,m=0;m<c.length;m++)h=c[m],l=o.sub(h,d),c[m].x=d.x+l.x*u,c[m].y=d.y+l.y*f;return c},n.chamfer=function(c,u,f,d,h){typeof u=="number"?u=[u]:u=u||[8],f=typeof f<"u"?f:-1,d=d||2,h=h||14;for(var l=[],m=0;m<c.length;m++){var g=c[m-1>=0?m-1:c.length-1],p=c[m],v=c[(m+1)%c.length],A=u[m<u.length?m:u.length-1];if(A===0){l.push(p);continue}var b=o.normalise({x:p.y-g.y,y:g.x-p.x}),T=o.normalise({x:v.y-p.y,y:p.x-v.x}),x=Math.sqrt(2*Math.pow(A,2)),y=o.mult(a.clone(b),A),S=o.normalise(o.mult(o.add(b,T),.5)),E=o.sub(p,o.mult(S,x)),_=f;f===-1&&(_=Math.pow(A,.32)*1.75),_=a.clamp(_,d,h),_%2===1&&(_+=1);for(var M=Math.acos(o.dot(b,T)),w=M/_,R=0;R<_;R++)l.push(o.add(o.rotate(y,w*R),E))}return l},n.clockwiseSort=function(c){var u=n.mean(c);return c.sort(function(f,d){return o.angle(u,f)-o.angle(u,d)}),c},n.isConvex=function(c){var u=0,f=c.length,d,h,l,m;if(f<3)return null;for(d=0;d<f;d++)if(h=(d+1)%f,l=(d+2)%f,m=(c[h].x-c[d].x)*(c[l].y-c[h].y),m-=(c[h].y-c[d].y)*(c[l].x-c[h].x),m<0?u|=1:m>0&&(u|=2),u===3)return!1;return u!==0?!0:null},n.hull=function(c){var u=[],f=[],d,h;for(c=c.slice(0),c.sort(function(l,m){var g=l.x-m.x;return g!==0?g:l.y-m.y}),h=0;h<c.length;h+=1){for(d=c[h];f.length>=2&&o.cross3(f[f.length-2],f[f.length-1],d)<=0;)f.pop();f.push(d)}for(h=c.length-1;h>=0;h-=1){for(d=c[h];u.length>=2&&o.cross3(u[u.length-2],u[u.length-1],d)<=0;)u.pop();u.push(d)}return u.pop(),f.pop(),u.concat(f)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(3),a=r(2),c=r(7),u=r(0),f=r(1),d=r(11);(function(){n._timeCorrection=!0,n._inertiaScale=4,n._nextCollidingGroupId=1,n._nextNonCollidingGroupId=-1,n._nextCategory=1,n._baseDelta=1e3/60,n.create=function(l){var m={id:u.nextId(),type:"body",label:"Body",parts:[],plugin:{},angle:0,vertices:o.fromPath("L 0 0 L 40 0 L 40 40 L 0 40"),position:{x:0,y:0},force:{x:0,y:0},torque:0,positionImpulse:{x:0,y:0},constraintImpulse:{x:0,y:0,angle:0},totalContacts:0,speed:0,angularSpeed:0,velocity:{x:0,y:0},angularVelocity:0,isSensor:!1,isStatic:!1,isSleeping:!1,motion:0,sleepThreshold:60,density:.001,restitution:0,friction:.1,frictionStatic:.5,frictionAir:.01,collisionFilter:{category:1,mask:4294967295,group:0},slop:.05,timeScale:1,render:{visible:!0,opacity:1,strokeStyle:null,fillStyle:null,lineWidth:null,sprite:{xScale:1,yScale:1,xOffset:0,yOffset:0}},events:null,bounds:null,chamfer:null,circleRadius:0,positionPrev:null,anglePrev:0,parent:null,axes:null,area:0,mass:0,inertia:0,deltaTime:16.666666666666668,_original:null},g=u.extend(m,l);return h(g,l),g},n.nextGroup=function(l){return l?n._nextNonCollidingGroupId--:n._nextCollidingGroupId++},n.nextCategory=function(){return n._nextCategory=n._nextCategory<<1,n._nextCategory};var h=function(l,m){m=m||{},n.set(l,{bounds:l.bounds||f.create(l.vertices),positionPrev:l.positionPrev||a.clone(l.position),anglePrev:l.anglePrev||l.angle,vertices:l.vertices,parts:l.parts||[l],isStatic:l.isStatic,isSleeping:l.isSleeping,parent:l.parent||l}),o.rotate(l.vertices,l.angle,l.position),d.rotate(l.axes,l.angle),f.update(l.bounds,l.vertices,l.velocity),n.set(l,{axes:m.axes||l.axes,area:m.area||l.area,mass:m.mass||l.mass,inertia:m.inertia||l.inertia});var g=l.isStatic?"#14151f":u.choose(["#f19648","#f5d259","#f55a3c","#063e7b","#ececd1"]),p=l.isStatic?"#555":"#ccc",v=l.isStatic&&l.render.fillStyle===null?1:0;l.render.fillStyle=l.render.fillStyle||g,l.render.strokeStyle=l.render.strokeStyle||p,l.render.lineWidth=l.render.lineWidth||v,l.render.sprite.xOffset+=-(l.bounds.min.x-l.position.x)/(l.bounds.max.x-l.bounds.min.x),l.render.sprite.yOffset+=-(l.bounds.min.y-l.position.y)/(l.bounds.max.y-l.bounds.min.y)};n.set=function(l,m,g){var p;typeof m=="string"&&(p=m,m={},m[p]=g);for(p in m)if(Object.prototype.hasOwnProperty.call(m,p))switch(g=m[p],p){case"isStatic":n.setStatic(l,g);break;case"isSleeping":c.set(l,g);break;case"mass":n.setMass(l,g);break;case"density":n.setDensity(l,g);break;case"inertia":n.setInertia(l,g);break;case"vertices":n.setVertices(l,g);break;case"position":n.setPosition(l,g);break;case"angle":n.setAngle(l,g);break;case"velocity":n.setVelocity(l,g);break;case"angularVelocity":n.setAngularVelocity(l,g);break;case"speed":n.setSpeed(l,g);break;case"angularSpeed":n.setAngularSpeed(l,g);break;case"parts":n.setParts(l,g);break;case"centre":n.setCentre(l,g);break;default:l[p]=g}},n.setStatic=function(l,m){for(var g=0;g<l.parts.length;g++){var p=l.parts[g];m?(p.isStatic||(p._original={restitution:p.restitution,friction:p.friction,mass:p.mass,inertia:p.inertia,density:p.density,inverseMass:p.inverseMass,inverseInertia:p.inverseInertia}),p.restitution=0,p.friction=1,p.mass=p.inertia=p.density=1/0,p.inverseMass=p.inverseInertia=0,p.positionPrev.x=p.position.x,p.positionPrev.y=p.position.y,p.anglePrev=p.angle,p.angularVelocity=0,p.speed=0,p.angularSpeed=0,p.motion=0):p._original&&(p.restitution=p._original.restitution,p.friction=p._original.friction,p.mass=p._original.mass,p.inertia=p._original.inertia,p.density=p._original.density,p.inverseMass=p._original.inverseMass,p.inverseInertia=p._original.inverseInertia,p._original=null),p.isStatic=m}},n.setMass=function(l,m){var g=l.inertia/(l.mass/6);l.inertia=g*(m/6),l.inverseInertia=1/l.inertia,l.mass=m,l.inverseMass=1/l.mass,l.density=l.mass/l.area},n.setDensity=function(l,m){n.setMass(l,m*l.area),l.density=m},n.setInertia=function(l,m){l.inertia=m,l.inverseInertia=1/l.inertia},n.setVertices=function(l,m){m[0].body===l?l.vertices=m:l.vertices=o.create(m,l),l.axes=d.fromVertices(l.vertices),l.area=o.area(l.vertices),n.setMass(l,l.density*l.area);var g=o.centre(l.vertices);o.translate(l.vertices,g,-1),n.setInertia(l,n._inertiaScale*o.inertia(l.vertices,l.mass)),o.translate(l.vertices,l.position),f.update(l.bounds,l.vertices,l.velocity)},n.setParts=function(l,m,g){var p;for(m=m.slice(0),l.parts.length=0,l.parts.push(l),l.parent=l,p=0;p<m.length;p++){var v=m[p];v!==l&&(v.parent=l,l.parts.push(v))}if(l.parts.length!==1){if(g=typeof g<"u"?g:!0,g){var A=[];for(p=0;p<m.length;p++)A=A.concat(m[p].vertices);o.clockwiseSort(A);var b=o.hull(A),T=o.centre(b);n.setVertices(l,b),o.translate(l.vertices,T)}var x=n._totalProperties(l);l.area=x.area,l.parent=l,l.position.x=x.centre.x,l.position.y=x.centre.y,l.positionPrev.x=x.centre.x,l.positionPrev.y=x.centre.y,n.setMass(l,x.mass),n.setInertia(l,x.inertia),n.setPosition(l,x.centre)}},n.setCentre=function(l,m,g){g?(l.positionPrev.x+=m.x,l.positionPrev.y+=m.y,l.position.x+=m.x,l.position.y+=m.y):(l.positionPrev.x=m.x-(l.position.x-l.positionPrev.x),l.positionPrev.y=m.y-(l.position.y-l.positionPrev.y),l.position.x=m.x,l.position.y=m.y)},n.setPosition=function(l,m,g){var p=a.sub(m,l.position);g?(l.positionPrev.x=l.position.x,l.positionPrev.y=l.position.y,l.velocity.x=p.x,l.velocity.y=p.y,l.speed=a.magnitude(p)):(l.positionPrev.x+=p.x,l.positionPrev.y+=p.y);for(var v=0;v<l.parts.length;v++){var A=l.parts[v];A.position.x+=p.x,A.position.y+=p.y,o.translate(A.vertices,p),f.update(A.bounds,A.vertices,l.velocity)}},n.setAngle=function(l,m,g){var p=m-l.angle;g?(l.anglePrev=l.angle,l.angularVelocity=p,l.angularSpeed=Math.abs(p)):l.anglePrev+=p;for(var v=0;v<l.parts.length;v++){var A=l.parts[v];A.angle+=p,o.rotate(A.vertices,p,l.position),d.rotate(A.axes,p),f.update(A.bounds,A.vertices,l.velocity),v>0&&a.rotateAbout(A.position,p,l.position,A.position)}},n.setVelocity=function(l,m){var g=l.deltaTime/n._baseDelta;l.positionPrev.x=l.position.x-m.x*g,l.positionPrev.y=l.position.y-m.y*g,l.velocity.x=(l.position.x-l.positionPrev.x)/g,l.velocity.y=(l.position.y-l.positionPrev.y)/g,l.speed=a.magnitude(l.velocity)},n.getVelocity=function(l){var m=n._baseDelta/l.deltaTime;return{x:(l.position.x-l.positionPrev.x)*m,y:(l.position.y-l.positionPrev.y)*m}},n.getSpeed=function(l){return a.magnitude(n.getVelocity(l))},n.setSpeed=function(l,m){n.setVelocity(l,a.mult(a.normalise(n.getVelocity(l)),m))},n.setAngularVelocity=function(l,m){var g=l.deltaTime/n._baseDelta;l.anglePrev=l.angle-m*g,l.angularVelocity=(l.angle-l.anglePrev)/g,l.angularSpeed=Math.abs(l.angularVelocity)},n.getAngularVelocity=function(l){return(l.angle-l.anglePrev)*n._baseDelta/l.deltaTime},n.getAngularSpeed=function(l){return Math.abs(n.getAngularVelocity(l))},n.setAngularSpeed=function(l,m){n.setAngularVelocity(l,u.sign(n.getAngularVelocity(l))*m)},n.translate=function(l,m,g){n.setPosition(l,a.add(l.position,m),g)},n.rotate=function(l,m,g,p){if(!g)n.setAngle(l,l.angle+m,p);else{var v=Math.cos(m),A=Math.sin(m),b=l.position.x-g.x,T=l.position.y-g.y;n.setPosition(l,{x:g.x+(b*v-T*A),y:g.y+(b*A+T*v)},p),n.setAngle(l,l.angle+m,p)}},n.scale=function(l,m,g,p){var v=0,A=0;p=p||l.position;for(var b=0;b<l.parts.length;b++){var T=l.parts[b];o.scale(T.vertices,m,g,p),T.axes=d.fromVertices(T.vertices),T.area=o.area(T.vertices),n.setMass(T,l.density*T.area),o.translate(T.vertices,{x:-T.position.x,y:-T.position.y}),n.setInertia(T,n._inertiaScale*o.inertia(T.vertices,T.mass)),o.translate(T.vertices,{x:T.position.x,y:T.position.y}),b>0&&(v+=T.area,A+=T.inertia),T.position.x=p.x+(T.position.x-p.x)*m,T.position.y=p.y+(T.position.y-p.y)*g,f.update(T.bounds,T.vertices,l.velocity)}l.parts.length>1&&(l.area=v,l.isStatic||(n.setMass(l,l.density*v),n.setInertia(l,A))),l.circleRadius&&(m===g?l.circleRadius*=m:l.circleRadius=null)},n.update=function(l,m){m=(typeof m<"u"?m:1e3/60)*l.timeScale;var g=m*m,p=n._timeCorrection?m/(l.deltaTime||m):1,v=1-l.frictionAir*(m/u._baseDelta),A=(l.position.x-l.positionPrev.x)*p,b=(l.position.y-l.positionPrev.y)*p;l.velocity.x=A*v+l.force.x/l.mass*g,l.velocity.y=b*v+l.force.y/l.mass*g,l.positionPrev.x=l.position.x,l.positionPrev.y=l.position.y,l.position.x+=l.velocity.x,l.position.y+=l.velocity.y,l.deltaTime=m,l.angularVelocity=(l.angle-l.anglePrev)*v*p+l.torque/l.inertia*g,l.anglePrev=l.angle,l.angle+=l.angularVelocity;for(var T=0;T<l.parts.length;T++){var x=l.parts[T];o.translate(x.vertices,l.velocity),T>0&&(x.position.x+=l.velocity.x,x.position.y+=l.velocity.y),l.angularVelocity!==0&&(o.rotate(x.vertices,l.angularVelocity,l.position),d.rotate(x.axes,l.angularVelocity),T>0&&a.rotateAbout(x.position,l.angularVelocity,l.position,x.position)),f.update(x.bounds,x.vertices,l.velocity)}},n.updateVelocities=function(l){var m=n._baseDelta/l.deltaTime,g=l.velocity;g.x=(l.position.x-l.positionPrev.x)*m,g.y=(l.position.y-l.positionPrev.y)*m,l.speed=Math.sqrt(g.x*g.x+g.y*g.y),l.angularVelocity=(l.angle-l.anglePrev)*m,l.angularSpeed=Math.abs(l.angularVelocity)},n.applyForce=function(l,m,g){var p={x:m.x-l.position.x,y:m.y-l.position.y};l.force.x+=g.x,l.force.y+=g.y,l.torque+=p.x*g.y-p.y*g.x},n._totalProperties=function(l){for(var m={mass:0,area:0,inertia:0,centre:{x:0,y:0}},g=l.parts.length===1?0:1;g<l.parts.length;g++){var p=l.parts[g],v=p.mass!==1/0?p.mass:1;m.mass+=v,m.area+=p.area,m.inertia+=p.inertia,m.centre=a.add(m.centre,a.mult(p.position,v))}return m.centre=a.div(m.centre,m.mass),m}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(0);(function(){n.on=function(a,c,u){for(var f=c.split(" "),d,h=0;h<f.length;h++)d=f[h],a.events=a.events||{},a.events[d]=a.events[d]||[],a.events[d].push(u);return u},n.off=function(a,c,u){if(!c){a.events={};return}typeof c=="function"&&(u=c,c=o.keys(a.events).join(" "));for(var f=c.split(" "),d=0;d<f.length;d++){var h=a.events[f[d]],l=[];if(u&&h)for(var m=0;m<h.length;m++)h[m]!==u&&l.push(h[m]);a.events[f[d]]=l}},n.trigger=function(a,c,u){var f,d,h,l,m=a.events;if(m&&o.keys(m).length>0){u||(u={}),f=c.split(" ");for(var g=0;g<f.length;g++)if(d=f[g],h=m[d],h){l=o.clone(u,!1),l.name=d,l.source=a;for(var p=0;p<h.length;p++)h[p].apply(a,[l])}}}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(5),a=r(0),c=r(1),u=r(4);(function(){n.create=function(f){return a.extend({id:a.nextId(),type:"composite",parent:null,isModified:!1,bodies:[],constraints:[],composites:[],label:"Composite",plugin:{},cache:{allBodies:null,allConstraints:null,allComposites:null}},f)},n.setModified=function(f,d,h,l){if(f.isModified=d,d&&f.cache&&(f.cache.allBodies=null,f.cache.allConstraints=null,f.cache.allComposites=null),h&&f.parent&&n.setModified(f.parent,d,h,l),l)for(var m=0;m<f.composites.length;m++){var g=f.composites[m];n.setModified(g,d,h,l)}},n.add=function(f,d){var h=[].concat(d);o.trigger(f,"beforeAdd",{object:d});for(var l=0;l<h.length;l++){var m=h[l];switch(m.type){case"body":if(m.parent!==m){a.warn("Composite.add: skipped adding a compound body part (you must add its parent instead)");break}n.addBody(f,m);break;case"constraint":n.addConstraint(f,m);break;case"composite":n.addComposite(f,m);break;case"mouseConstraint":n.addConstraint(f,m.constraint);break}}return o.trigger(f,"afterAdd",{object:d}),f},n.remove=function(f,d,h){var l=[].concat(d);o.trigger(f,"beforeRemove",{object:d});for(var m=0;m<l.length;m++){var g=l[m];switch(g.type){case"body":n.removeBody(f,g,h);break;case"constraint":n.removeConstraint(f,g,h);break;case"composite":n.removeComposite(f,g,h);break;case"mouseConstraint":n.removeConstraint(f,g.constraint);break}}return o.trigger(f,"afterRemove",{object:d}),f},n.addComposite=function(f,d){return f.composites.push(d),d.parent=f,n.setModified(f,!0,!0,!1),f},n.removeComposite=function(f,d,h){var l=a.indexOf(f.composites,d);if(l!==-1){var m=n.allBodies(d);n.removeCompositeAt(f,l);for(var g=0;g<m.length;g++)m[g].sleepCounter=0}if(h)for(var g=0;g<f.composites.length;g++)n.removeComposite(f.composites[g],d,!0);return f},n.removeCompositeAt=function(f,d){return f.composites.splice(d,1),n.setModified(f,!0,!0,!1),f},n.addBody=function(f,d){return f.bodies.push(d),n.setModified(f,!0,!0,!1),f},n.removeBody=function(f,d,h){var l=a.indexOf(f.bodies,d);if(l!==-1&&(n.removeBodyAt(f,l),d.sleepCounter=0),h)for(var m=0;m<f.composites.length;m++)n.removeBody(f.composites[m],d,!0);return f},n.removeBodyAt=function(f,d){return f.bodies.splice(d,1),n.setModified(f,!0,!0,!1),f},n.addConstraint=function(f,d){return f.constraints.push(d),n.setModified(f,!0,!0,!1),f},n.removeConstraint=function(f,d,h){var l=a.indexOf(f.constraints,d);if(l!==-1&&n.removeConstraintAt(f,l),h)for(var m=0;m<f.composites.length;m++)n.removeConstraint(f.composites[m],d,!0);return f},n.removeConstraintAt=function(f,d){return f.constraints.splice(d,1),n.setModified(f,!0,!0,!1),f},n.clear=function(f,d,h){if(h)for(var l=0;l<f.composites.length;l++)n.clear(f.composites[l],d,!0);return d?f.bodies=f.bodies.filter(function(m){return m.isStatic}):f.bodies.length=0,f.constraints.length=0,f.composites.length=0,n.setModified(f,!0,!0,!1),f},n.allBodies=function(f){if(f.cache&&f.cache.allBodies)return f.cache.allBodies;for(var d=[].concat(f.bodies),h=0;h<f.composites.length;h++)d=d.concat(n.allBodies(f.composites[h]));return f.cache&&(f.cache.allBodies=d),d},n.allConstraints=function(f){if(f.cache&&f.cache.allConstraints)return f.cache.allConstraints;for(var d=[].concat(f.constraints),h=0;h<f.composites.length;h++)d=d.concat(n.allConstraints(f.composites[h]));return f.cache&&(f.cache.allConstraints=d),d},n.allComposites=function(f){if(f.cache&&f.cache.allComposites)return f.cache.allComposites;for(var d=[].concat(f.composites),h=0;h<f.composites.length;h++)d=d.concat(n.allComposites(f.composites[h]));return f.cache&&(f.cache.allComposites=d),d},n.get=function(f,d,h){var l,m;switch(h){case"body":l=n.allBodies(f);break;case"constraint":l=n.allConstraints(f);break;case"composite":l=n.allComposites(f).concat(f);break}return l?(m=l.filter(function(g){return g.id.toString()===d.toString()}),m.length===0?null:m[0]):null},n.move=function(f,d,h){return n.remove(f,d),n.add(h,d),f},n.rebase=function(f){for(var d=n.allBodies(f).concat(n.allConstraints(f)).concat(n.allComposites(f)),h=0;h<d.length;h++)d[h].id=a.nextId();return f},n.translate=function(f,d,h){for(var l=h?n.allBodies(f):f.bodies,m=0;m<l.length;m++)u.translate(l[m],d);return f},n.rotate=function(f,d,h,l){for(var m=Math.cos(d),g=Math.sin(d),p=l?n.allBodies(f):f.bodies,v=0;v<p.length;v++){var A=p[v],b=A.position.x-h.x,T=A.position.y-h.y;u.setPosition(A,{x:h.x+(b*m-T*g),y:h.y+(b*g+T*m)}),u.rotate(A,d)}return f},n.scale=function(f,d,h,l,m){for(var g=m?n.allBodies(f):f.bodies,p=0;p<g.length;p++){var v=g[p],A=v.position.x-l.x,b=v.position.y-l.y;u.setPosition(v,{x:l.x+A*d,y:l.y+b*h}),u.scale(v,d,h)}return f},n.bounds=function(f){for(var d=n.allBodies(f),h=[],l=0;l<d.length;l+=1){var m=d[l];h.push(m.bounds.min,m.bounds.max)}return c.create(h)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(4),a=r(5),c=r(0);(function(){n._motionWakeThreshold=.18,n._motionSleepThreshold=.08,n._minBias=.9,n.update=function(u,f){for(var d=f/c._baseDelta,h=n._motionSleepThreshold,l=0;l<u.length;l++){var m=u[l],g=o.getSpeed(m),p=o.getAngularSpeed(m),v=g*g+p*p;if(m.force.x!==0||m.force.y!==0){n.set(m,!1);continue}var A=Math.min(m.motion,v),b=Math.max(m.motion,v);m.motion=n._minBias*A+(1-n._minBias)*b,m.sleepThreshold>0&&m.motion<h?(m.sleepCounter+=1,m.sleepCounter>=m.sleepThreshold/d&&n.set(m,!0)):m.sleepCounter>0&&(m.sleepCounter-=1)}},n.afterCollisions=function(u){for(var f=n._motionSleepThreshold,d=0;d<u.length;d++){var h=u[d];if(h.isActive){var l=h.collision,m=l.bodyA.parent,g=l.bodyB.parent;if(!(m.isSleeping&&g.isSleeping||m.isStatic||g.isStatic)&&(m.isSleeping||g.isSleeping)){var p=m.isSleeping&&!m.isStatic?m:g,v=p===m?g:m;!p.isStatic&&v.motion>f&&n.set(p,!1)}}}},n.set=function(u,f){var d=u.isSleeping;f?(u.isSleeping=!0,u.sleepCounter=u.sleepThreshold,u.positionImpulse.x=0,u.positionImpulse.y=0,u.positionPrev.x=u.position.x,u.positionPrev.y=u.position.y,u.anglePrev=u.angle,u.speed=0,u.angularSpeed=0,u.motion=0,d||a.trigger(u,"sleepStart")):(u.isSleeping=!1,u.sleepCounter=0,d&&a.trigger(u,"sleepEnd"))}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(3),a=r(9);(function(){var c=[],u={overlap:0,axis:null},f={overlap:0,axis:null};n.create=function(d,h){return{pair:null,collided:!1,bodyA:d,bodyB:h,parentA:d.parent,parentB:h.parent,depth:0,normal:{x:0,y:0},tangent:{x:0,y:0},penetration:{x:0,y:0},supports:[null,null],supportCount:0}},n.collides=function(d,h,l){if(n._overlapAxes(u,d.vertices,h.vertices,d.axes),u.overlap<=0||(n._overlapAxes(f,h.vertices,d.vertices,h.axes),f.overlap<=0))return null;var m=l&&l.table[a.id(d,h)],g;m?g=m.collision:(g=n.create(d,h),g.collided=!0,g.bodyA=d.id<h.id?d:h,g.bodyB=d.id<h.id?h:d,g.parentA=g.bodyA.parent,g.parentB=g.bodyB.parent),d=g.bodyA,h=g.bodyB;var p;u.overlap<f.overlap?p=u:p=f;var v=g.normal,A=g.tangent,b=g.penetration,T=g.supports,x=p.overlap,y=p.axis,S=y.x,E=y.y,_=h.position.x-d.position.x,M=h.position.y-d.position.y;S*_+E*M>=0&&(S=-S,E=-E),v.x=S,v.y=E,A.x=-E,A.y=S,b.x=S*x,b.y=E*x,g.depth=x;var w=n._findSupports(d,h,v,1),R=0;if(o.contains(d.vertices,w[0])&&(T[R++]=w[0]),o.contains(d.vertices,w[1])&&(T[R++]=w[1]),R<2){var L=n._findSupports(h,d,v,-1);o.contains(h.vertices,L[0])&&(T[R++]=L[0]),R<2&&o.contains(h.vertices,L[1])&&(T[R++]=L[1])}return R===0&&(T[R++]=w[0]),g.supportCount=R,g},n._overlapAxes=function(d,h,l,m){var g=h.length,p=l.length,v=h[0].x,A=h[0].y,b=l[0].x,T=l[0].y,x=m.length,y=Number.MAX_VALUE,S=0,E,_,M,w,R,L;for(R=0;R<x;R++){var H=m[R],U=H.x,z=H.y,N=v*U+A*z,F=b*U+T*z,O=N,V=F;for(L=1;L<g;L+=1)w=h[L].x*U+h[L].y*z,w>O?O=w:w<N&&(N=w);for(L=1;L<p;L+=1)w=l[L].x*U+l[L].y*z,w>V?V=w:w<F&&(F=w);if(_=O-F,M=V-N,E=_<M?_:M,E<y&&(y=E,S=R,E<=0))break}d.axis=m[S],d.overlap=y},n._findSupports=function(d,h,l,m){var g=h.vertices,p=g.length,v=d.position.x,A=d.position.y,b=l.x*m,T=l.y*m,x=g[0],y=x,S=b*(v-y.x)+T*(A-y.y),E,_,M;for(M=1;M<p;M+=1)y=g[M],_=b*(v-y.x)+T*(A-y.y),_<S&&(S=_,x=y);return E=g[(p+x.index-1)%p],S=b*(v-E.x)+T*(A-E.y),y=g[(x.index+1)%p],b*(v-y.x)+T*(A-y.y)<S?(c[0]=x,c[1]=y,c):(c[0]=x,c[1]=E,c)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(16);(function(){n.create=function(a,c){var u=a.bodyA,f=a.bodyB,d={id:n.id(u,f),bodyA:u,bodyB:f,collision:a,contacts:[o.create(),o.create()],contactCount:0,separation:0,isActive:!0,isSensor:u.isSensor||f.isSensor,timeCreated:c,timeUpdated:c,inverseMass:0,friction:0,frictionStatic:0,restitution:0,slop:0};return n.update(d,a,c),d},n.update=function(a,c,u){var f=c.supports,d=c.supportCount,h=a.contacts,l=c.parentA,m=c.parentB;a.isActive=!0,a.timeUpdated=u,a.collision=c,a.separation=c.depth,a.inverseMass=l.inverseMass+m.inverseMass,a.friction=l.friction<m.friction?l.friction:m.friction,a.frictionStatic=l.frictionStatic>m.frictionStatic?l.frictionStatic:m.frictionStatic,a.restitution=l.restitution>m.restitution?l.restitution:m.restitution,a.slop=l.slop>m.slop?l.slop:m.slop,a.contactCount=d,c.pair=a;var g=f[0],p=h[0],v=f[1],A=h[1];(A.vertex===g||p.vertex===v)&&(h[1]=p,h[0]=p=A,A=h[1]),p.vertex=g,A.vertex=v},n.setActive=function(a,c,u){c?(a.isActive=!0,a.timeUpdated=u):(a.isActive=!1,a.contactCount=0)},n.id=function(a,c){return a.id<c.id?a.id.toString(36)+":"+c.id.toString(36):c.id.toString(36)+":"+a.id.toString(36)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(3),a=r(2),c=r(7),u=r(1),f=r(11),d=r(0);(function(){n._warming=.4,n._torqueDampen=1,n._minLength=1e-6,n.create=function(h){var l=h;l.bodyA&&!l.pointA&&(l.pointA={x:0,y:0}),l.bodyB&&!l.pointB&&(l.pointB={x:0,y:0});var m=l.bodyA?a.add(l.bodyA.position,l.pointA):l.pointA,g=l.bodyB?a.add(l.bodyB.position,l.pointB):l.pointB,p=a.magnitude(a.sub(m,g));l.length=typeof l.length<"u"?l.length:p,l.id=l.id||d.nextId(),l.label=l.label||"Constraint",l.type="constraint",l.stiffness=l.stiffness||(l.length>0?1:.7),l.damping=l.damping||0,l.angularStiffness=l.angularStiffness||0,l.angleA=l.bodyA?l.bodyA.angle:l.angleA,l.angleB=l.bodyB?l.bodyB.angle:l.angleB,l.plugin={};var v={visible:!0,lineWidth:2,strokeStyle:"#ffffff",type:"line",anchors:!0};return l.length===0&&l.stiffness>.1?(v.type="pin",v.anchors=!1):l.stiffness<.9&&(v.type="spring"),l.render=d.extend(v,l.render),l},n.preSolveAll=function(h){for(var l=0;l<h.length;l+=1){var m=h[l],g=m.constraintImpulse;m.isStatic||g.x===0&&g.y===0&&g.angle===0||(m.position.x+=g.x,m.position.y+=g.y,m.angle+=g.angle)}},n.solveAll=function(h,l){for(var m=d.clamp(l/d._baseDelta,0,1),g=0;g<h.length;g+=1){var p=h[g],v=!p.bodyA||p.bodyA&&p.bodyA.isStatic,A=!p.bodyB||p.bodyB&&p.bodyB.isStatic;(v||A)&&n.solve(h[g],m)}for(g=0;g<h.length;g+=1)p=h[g],v=!p.bodyA||p.bodyA&&p.bodyA.isStatic,A=!p.bodyB||p.bodyB&&p.bodyB.isStatic,!v&&!A&&n.solve(h[g],m)},n.solve=function(h,l){var m=h.bodyA,g=h.bodyB,p=h.pointA,v=h.pointB;if(!(!m&&!g)){m&&!m.isStatic&&(a.rotate(p,m.angle-h.angleA,p),h.angleA=m.angle),g&&!g.isStatic&&(a.rotate(v,g.angle-h.angleB,v),h.angleB=g.angle);var A=p,b=v;if(m&&(A=a.add(m.position,p)),g&&(b=a.add(g.position,v)),!(!A||!b)){var T=a.sub(A,b),x=a.magnitude(T);x<n._minLength&&(x=n._minLength);var y=(x-h.length)/x,S=h.stiffness>=1||h.length===0,E=S?h.stiffness*l:h.stiffness*l*l,_=h.damping*l,M=a.mult(T,y*E),w=(m?m.inverseMass:0)+(g?g.inverseMass:0),R=(m?m.inverseInertia:0)+(g?g.inverseInertia:0),L=w+R,H,U,z,N,F;if(_>0){var O=a.create();z=a.div(T,x),F=a.sub(g&&a.sub(g.position,g.positionPrev)||O,m&&a.sub(m.position,m.positionPrev)||O),N=a.dot(z,F)}m&&!m.isStatic&&(U=m.inverseMass/w,m.constraintImpulse.x-=M.x*U,m.constraintImpulse.y-=M.y*U,m.position.x-=M.x*U,m.position.y-=M.y*U,_>0&&(m.positionPrev.x-=_*z.x*N*U,m.positionPrev.y-=_*z.y*N*U),H=a.cross(p,M)/L*n._torqueDampen*m.inverseInertia*(1-h.angularStiffness),m.constraintImpulse.angle-=H,m.angle-=H),g&&!g.isStatic&&(U=g.inverseMass/w,g.constraintImpulse.x+=M.x*U,g.constraintImpulse.y+=M.y*U,g.position.x+=M.x*U,g.position.y+=M.y*U,_>0&&(g.positionPrev.x+=_*z.x*N*U,g.positionPrev.y+=_*z.y*N*U),H=a.cross(v,M)/L*n._torqueDampen*g.inverseInertia*(1-h.angularStiffness),g.constraintImpulse.angle+=H,g.angle+=H)}}},n.postSolveAll=function(h){for(var l=0;l<h.length;l++){var m=h[l],g=m.constraintImpulse;if(!(m.isStatic||g.x===0&&g.y===0&&g.angle===0)){c.set(m,!1);for(var p=0;p<m.parts.length;p++){var v=m.parts[p];o.translate(v.vertices,g),p>0&&(v.position.x+=g.x,v.position.y+=g.y),g.angle!==0&&(o.rotate(v.vertices,g.angle,m.position),f.rotate(v.axes,g.angle),p>0&&a.rotateAbout(v.position,g.angle,m.position,v.position)),u.update(v.bounds,v.vertices,m.velocity)}g.angle*=n._warming,g.x*=n._warming,g.y*=n._warming}}},n.pointAWorld=function(h){return{x:(h.bodyA?h.bodyA.position.x:0)+(h.pointA?h.pointA.x:0),y:(h.bodyA?h.bodyA.position.y:0)+(h.pointA?h.pointA.y:0)}},n.pointBWorld=function(h){return{x:(h.bodyB?h.bodyB.position.x:0)+(h.pointB?h.pointB.x:0),y:(h.bodyB?h.bodyB.position.y:0)+(h.pointB?h.pointB.y:0)}},n.currentLength=function(h){var l=(h.bodyA?h.bodyA.position.x:0)+(h.pointA?h.pointA.x:0),m=(h.bodyA?h.bodyA.position.y:0)+(h.pointA?h.pointA.y:0),g=(h.bodyB?h.bodyB.position.x:0)+(h.pointB?h.pointB.x:0),p=(h.bodyB?h.bodyB.position.y:0)+(h.pointB?h.pointB.y:0),v=l-g,A=m-p;return Math.sqrt(v*v+A*A)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(2),a=r(0);(function(){n.fromVertices=function(c){for(var u={},f=0;f<c.length;f++){var d=(f+1)%c.length,h=o.normalise({x:c[d].y-c[f].y,y:c[f].x-c[d].x}),l=h.y===0?1/0:h.x/h.y;l=l.toFixed(3).toString(),u[l]=h}return a.values(u)},n.rotate=function(c,u){if(u!==0)for(var f=Math.cos(u),d=Math.sin(u),h=0;h<c.length;h++){var l=c[h],m;m=l.x*f-l.y*d,l.y=l.x*d+l.y*f,l.x=m}}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(3),a=r(0),c=r(4),u=r(1),f=r(2);(function(){n.rectangle=function(d,h,l,m,g){g=g||{};var p={label:"Rectangle Body",position:{x:d,y:h},vertices:o.fromPath("L 0 0 L "+l+" 0 L "+l+" "+m+" L 0 "+m)};if(g.chamfer){var v=g.chamfer;p.vertices=o.chamfer(p.vertices,v.radius,v.quality,v.qualityMin,v.qualityMax),delete g.chamfer}return c.create(a.extend({},p,g))},n.trapezoid=function(d,h,l,m,g,p){p=p||{},g>=1&&a.warn("Bodies.trapezoid: slope parameter must be < 1."),g*=.5;var v=(1-g*2)*l,A=l*g,b=A+v,T=b+A,x;g<.5?x="L 0 0 L "+A+" "+-m+" L "+b+" "+-m+" L "+T+" 0":x="L 0 0 L "+b+" "+-m+" L "+T+" 0";var y={label:"Trapezoid Body",position:{x:d,y:h},vertices:o.fromPath(x)};if(p.chamfer){var S=p.chamfer;y.vertices=o.chamfer(y.vertices,S.radius,S.quality,S.qualityMin,S.qualityMax),delete p.chamfer}return c.create(a.extend({},y,p))},n.circle=function(d,h,l,m,g){m=m||{};var p={label:"Circle Body",circleRadius:l};g=g||25;var v=Math.ceil(Math.max(10,Math.min(g,l)));return v%2===1&&(v+=1),n.polygon(d,h,v,l,a.extend({},p,m))},n.polygon=function(d,h,l,m,g){if(g=g||{},l<3)return n.circle(d,h,m,g);for(var p=2*Math.PI/l,v="",A=p*.5,b=0;b<l;b+=1){var T=A+b*p,x=Math.cos(T)*m,y=Math.sin(T)*m;v+="L "+x.toFixed(3)+" "+y.toFixed(3)+" "}var S={label:"Polygon Body",position:{x:d,y:h},vertices:o.fromPath(v)};if(g.chamfer){var E=g.chamfer;S.vertices=o.chamfer(S.vertices,E.radius,E.quality,E.qualityMin,E.qualityMax),delete g.chamfer}return c.create(a.extend({},S,g))},n.fromVertices=function(d,h,l,m,g,p,v,A){var b=a.getDecomp(),T,x,y,S,E,_,M,w,R,L,H;for(T=!!(b&&b.quickDecomp),m=m||{},y=[],g=typeof g<"u"?g:!1,p=typeof p<"u"?p:.01,v=typeof v<"u"?v:10,A=typeof A<"u"?A:.01,a.isArray(l[0])||(l=[l]),L=0;L<l.length;L+=1)if(_=l[L],S=o.isConvex(_),E=!S,E&&!T&&a.warnOnce("Bodies.fromVertices: Install the 'poly-decomp' library and use Common.setDecomp or provide 'decomp' as a global to decompose concave vertices."),S||!T)S?_=o.clockwiseSort(_):_=o.hull(_),y.push({position:{x:d,y:h},vertices:_});else{var U=_.map(function(Y){return[Y.x,Y.y]});b.makeCCW(U),p!==!1&&b.removeCollinearPoints(U,p),A!==!1&&b.removeDuplicatePoints&&b.removeDuplicatePoints(U,A);var z=b.quickDecomp(U);for(M=0;M<z.length;M++){var N=z[M],F=N.map(function(Y){return{x:Y[0],y:Y[1]}});v>0&&o.area(F)<v||y.push({position:o.centre(F),vertices:F})}}for(M=0;M<y.length;M++)y[M]=c.create(a.extend(y[M],m));if(g){var O=5;for(M=0;M<y.length;M++){var V=y[M];for(w=M+1;w<y.length;w++){var k=y[w];if(u.overlaps(V.bounds,k.bounds)){var te=V.vertices,ie=k.vertices;for(R=0;R<V.vertices.length;R++)for(H=0;H<k.vertices.length;H++){var Te=f.magnitudeSquared(f.sub(te[(R+1)%te.length],ie[H])),Ce=f.magnitudeSquared(f.sub(te[R],ie[(H+1)%ie.length]));Te<O&&Ce<O&&(te[R].isInternal=!0,ie[H].isInternal=!0)}}}}}return y.length>1?(x=c.create(a.extend({parts:y.slice(0)},m)),c.setPosition(x,{x:d,y:h}),x):y[0]}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(0),a=r(8);(function(){n.create=function(c){var u={bodies:[],collisions:[],pairs:null};return o.extend(u,c)},n.setBodies=function(c,u){c.bodies=u.slice(0)},n.clear=function(c){c.bodies=[],c.collisions=[]},n.collisions=function(c){var u=c.pairs,f=c.bodies,d=f.length,h=n.canCollide,l=a.collides,m=c.collisions,g=0,p,v;for(f.sort(n._compareBoundsX),p=0;p<d;p++){var A=f[p],b=A.bounds,T=A.bounds.max.x,x=A.bounds.max.y,y=A.bounds.min.y,S=A.isStatic||A.isSleeping,E=A.parts.length,_=E===1;for(v=p+1;v<d;v++){var M=f[v],w=M.bounds;if(w.min.x>T)break;if(!(x<w.min.y||y>w.max.y)&&!(S&&(M.isStatic||M.isSleeping))&&h(A.collisionFilter,M.collisionFilter)){var R=M.parts.length;if(_&&R===1){var L=l(A,M,u);L&&(m[g++]=L)}else for(var H=E>1?1:0,U=R>1?1:0,z=H;z<E;z++)for(var N=A.parts[z],b=N.bounds,F=U;F<R;F++){var O=M.parts[F],w=O.bounds;if(!(b.min.x>w.max.x||b.max.x<w.min.x||b.max.y<w.min.y||b.min.y>w.max.y)){var L=l(N,O,u);L&&(m[g++]=L)}}}}}return m.length!==g&&(m.length=g),m},n.canCollide=function(c,u){return c.group===u.group&&c.group!==0?c.group>0:(c.mask&u.category)!==0&&(u.mask&c.category)!==0},n._compareBoundsX=function(c,u){return c.bounds.min.x-u.bounds.min.x}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(0);(function(){n.create=function(a){var c={};return a||o.log("Mouse.create: element was undefined, defaulting to document.body","warn"),c.element=a||document.body,c.absolute={x:0,y:0},c.position={x:0,y:0},c.mousedownPosition={x:0,y:0},c.mouseupPosition={x:0,y:0},c.offset={x:0,y:0},c.scale={x:1,y:1},c.wheelDelta=0,c.button=-1,c.pixelRatio=parseInt(c.element.getAttribute("data-pixel-ratio"),10)||1,c.sourceEvents={mousemove:null,mousedown:null,mouseup:null,mousewheel:null},c.mousemove=function(u){var f=n._getRelativeMousePosition(u,c.element,c.pixelRatio),d=u.changedTouches;d&&(c.button=0,u.preventDefault()),c.absolute.x=f.x,c.absolute.y=f.y,c.position.x=c.absolute.x*c.scale.x+c.offset.x,c.position.y=c.absolute.y*c.scale.y+c.offset.y,c.sourceEvents.mousemove=u},c.mousedown=function(u){var f=n._getRelativeMousePosition(u,c.element,c.pixelRatio),d=u.changedTouches;d?(c.button=0,u.preventDefault()):c.button=u.button,c.absolute.x=f.x,c.absolute.y=f.y,c.position.x=c.absolute.x*c.scale.x+c.offset.x,c.position.y=c.absolute.y*c.scale.y+c.offset.y,c.mousedownPosition.x=c.position.x,c.mousedownPosition.y=c.position.y,c.sourceEvents.mousedown=u},c.mouseup=function(u){var f=n._getRelativeMousePosition(u,c.element,c.pixelRatio),d=u.changedTouches;d&&u.preventDefault(),c.button=-1,c.absolute.x=f.x,c.absolute.y=f.y,c.position.x=c.absolute.x*c.scale.x+c.offset.x,c.position.y=c.absolute.y*c.scale.y+c.offset.y,c.mouseupPosition.x=c.position.x,c.mouseupPosition.y=c.position.y,c.sourceEvents.mouseup=u},c.mousewheel=function(u){c.wheelDelta=Math.max(-1,Math.min(1,u.wheelDelta||-u.detail)),u.preventDefault(),c.sourceEvents.mousewheel=u},n.setElement(c,c.element),c},n.setElement=function(a,c){a.element=c,c.addEventListener("mousemove",a.mousemove,{passive:!0}),c.addEventListener("mousedown",a.mousedown,{passive:!0}),c.addEventListener("mouseup",a.mouseup,{passive:!0}),c.addEventListener("wheel",a.mousewheel,{passive:!1}),c.addEventListener("touchmove",a.mousemove,{passive:!1}),c.addEventListener("touchstart",a.mousedown,{passive:!1}),c.addEventListener("touchend",a.mouseup,{passive:!1})},n.clearSourceEvents=function(a){a.sourceEvents.mousemove=null,a.sourceEvents.mousedown=null,a.sourceEvents.mouseup=null,a.sourceEvents.mousewheel=null,a.wheelDelta=0},n.setOffset=function(a,c){a.offset.x=c.x,a.offset.y=c.y,a.position.x=a.absolute.x*a.scale.x+a.offset.x,a.position.y=a.absolute.y*a.scale.y+a.offset.y},n.setScale=function(a,c){a.scale.x=c.x,a.scale.y=c.y,a.position.x=a.absolute.x*a.scale.x+a.offset.x,a.position.y=a.absolute.y*a.scale.y+a.offset.y},n._getRelativeMousePosition=function(a,c,u){var f=c.getBoundingClientRect(),d=document.documentElement||document.body.parentNode||document.body,h=window.pageXOffset!==void 0?window.pageXOffset:d.scrollLeft,l=window.pageYOffset!==void 0?window.pageYOffset:d.scrollTop,m=a.changedTouches,g,p;return m?(g=m[0].pageX-f.left-h,p=m[0].pageY-f.top-l):(g=a.pageX-f.left-h,p=a.pageY-f.top-l),{x:g/(c.clientWidth/(c.width||c.clientWidth)*u),y:p/(c.clientHeight/(c.height||c.clientHeight)*u)}}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(0);(function(){n._registry={},n.register=function(a){if(n.isPlugin(a)||o.warn("Plugin.register:",n.toString(a),"does not implement all required fields."),a.name in n._registry){var c=n._registry[a.name],u=n.versionParse(a.version).number,f=n.versionParse(c.version).number;u>f?(o.warn("Plugin.register:",n.toString(c),"was upgraded to",n.toString(a)),n._registry[a.name]=a):u<f?o.warn("Plugin.register:",n.toString(c),"can not be downgraded to",n.toString(a)):a!==c&&o.warn("Plugin.register:",n.toString(a),"is already registered to different plugin object")}else n._registry[a.name]=a;return a},n.resolve=function(a){return n._registry[n.dependencyParse(a).name]},n.toString=function(a){return typeof a=="string"?a:(a.name||"anonymous")+"@"+(a.version||a.range||"0.0.0")},n.isPlugin=function(a){return a&&a.name&&a.version&&a.install},n.isUsed=function(a,c){return a.used.indexOf(c)>-1},n.isFor=function(a,c){var u=a.for&&n.dependencyParse(a.for);return!a.for||c.name===u.name&&n.versionSatisfies(c.version,u.range)},n.use=function(a,c){if(a.uses=(a.uses||[]).concat(c||[]),a.uses.length===0){o.warn("Plugin.use:",n.toString(a),"does not specify any dependencies to install.");return}for(var u=n.dependencies(a),f=o.topologicalSort(u),d=[],h=0;h<f.length;h+=1)if(f[h]!==a.name){var l=n.resolve(f[h]);if(!l){d.push("❌ "+f[h]);continue}n.isUsed(a,l.name)||(n.isFor(l,a)||(o.warn("Plugin.use:",n.toString(l),"is for",l.for,"but installed on",n.toString(a)+"."),l._warned=!0),l.install?l.install(a):(o.warn("Plugin.use:",n.toString(l),"does not specify an install function."),l._warned=!0),l._warned?(d.push("🔶 "+n.toString(l)),delete l._warned):d.push("✅ "+n.toString(l)),a.used.push(l.name))}d.length>0&&o.info(d.join("  "))},n.dependencies=function(a,c){var u=n.dependencyParse(a),f=u.name;if(c=c||{},!(f in c)){a=n.resolve(a)||a,c[f]=o.map(a.uses||[],function(h){n.isPlugin(h)&&n.register(h);var l=n.dependencyParse(h),m=n.resolve(h);return m&&!n.versionSatisfies(m.version,l.range)?(o.warn("Plugin.dependencies:",n.toString(m),"does not satisfy",n.toString(l),"used by",n.toString(u)+"."),m._warned=!0,a._warned=!0):m||(o.warn("Plugin.dependencies:",n.toString(h),"used by",n.toString(u),"could not be resolved."),a._warned=!0),l.name});for(var d=0;d<c[f].length;d+=1)n.dependencies(c[f][d],c);return c}},n.dependencyParse=function(a){if(o.isString(a)){var c=/^[\w-]+(@(\*|[\^~]?\d+\.\d+\.\d+(-[0-9A-Za-z-+]+)?))?$/;return c.test(a)||o.warn("Plugin.dependencyParse:",a,"is not a valid dependency string."),{name:a.split("@")[0],range:a.split("@")[1]||"*"}}return{name:a.name,range:a.range||a.version}},n.versionParse=function(a){var c=/^(\*)|(\^|~|>=|>)?\s*((\d+)\.(\d+)\.(\d+))(-[0-9A-Za-z-+]+)?$/;c.test(a)||o.warn("Plugin.versionParse:",a,"is not a valid version or range.");var u=c.exec(a),f=Number(u[4]),d=Number(u[5]),h=Number(u[6]);return{isRange:!!(u[1]||u[2]),version:u[3],range:a,operator:u[1]||u[2]||"",major:f,minor:d,patch:h,parts:[f,d,h],prerelease:u[7],number:f*1e8+d*1e4+h}},n.versionSatisfies=function(a,c){c=c||"*";var u=n.versionParse(c),f=n.versionParse(a);if(u.isRange){if(u.operator==="*"||a==="*")return!0;if(u.operator===">")return f.number>u.number;if(u.operator===">=")return f.number>=u.number;if(u.operator==="~")return f.major===u.major&&f.minor===u.minor&&f.patch>=u.patch;if(u.operator==="^")return u.major>0?f.major===u.major&&f.number>=u.number:u.minor>0?f.minor===u.minor&&f.patch>=u.patch:f.patch===u.patch}return a===c||a==="*"}})()}),(function(t,i){var r={};t.exports=r,(function(){r.create=function(n){return{vertex:n,normalImpulse:0,tangentImpulse:0}}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(7),a=r(18),c=r(13),u=r(19),f=r(5),d=r(6),h=r(10),l=r(0),m=r(4);(function(){n._deltaMax=1e3/60,n.create=function(g){g=g||{};var p={positionIterations:6,velocityIterations:4,constraintIterations:2,enableSleeping:!1,events:[],plugin:{},gravity:{x:0,y:1,scale:.001},timing:{timestamp:0,timeScale:1,lastDelta:0,lastElapsed:0,lastUpdatesPerFrame:0}},v=l.extend(p,g);return v.world=g.world||d.create({label:"World"}),v.pairs=g.pairs||u.create(),v.detector=g.detector||c.create(),v.detector.pairs=v.pairs,v.grid={buckets:[]},v.world.gravity=v.gravity,v.broadphase=v.grid,v.metrics={},v},n.update=function(g,p){var v=l.now(),A=g.world,b=g.detector,T=g.pairs,x=g.timing,y=x.timestamp,S;p>n._deltaMax&&l.warnOnce("Matter.Engine.update: delta argument is recommended to be less than or equal to",n._deltaMax.toFixed(3),"ms."),p=typeof p<"u"?p:l._baseDelta,p*=x.timeScale,x.timestamp+=p,x.lastDelta=p;var E={timestamp:x.timestamp,delta:p};f.trigger(g,"beforeUpdate",E);var _=d.allBodies(A),M=d.allConstraints(A);for(A.isModified&&(c.setBodies(b,_),d.setModified(A,!1,!1,!0)),g.enableSleeping&&o.update(_,p),n._bodiesApplyGravity(_,g.gravity),p>0&&n._bodiesUpdate(_,p),f.trigger(g,"beforeSolve",E),h.preSolveAll(_),S=0;S<g.constraintIterations;S++)h.solveAll(M,p);h.postSolveAll(_);var w=c.collisions(b);u.update(T,w,y),g.enableSleeping&&o.afterCollisions(T.list),T.collisionStart.length>0&&f.trigger(g,"collisionStart",{pairs:T.collisionStart,timestamp:x.timestamp,delta:p});var R=l.clamp(20/g.positionIterations,0,1);for(a.preSolvePosition(T.list),S=0;S<g.positionIterations;S++)a.solvePosition(T.list,p,R);for(a.postSolvePosition(_),h.preSolveAll(_),S=0;S<g.constraintIterations;S++)h.solveAll(M,p);for(h.postSolveAll(_),a.preSolveVelocity(T.list),S=0;S<g.velocityIterations;S++)a.solveVelocity(T.list,p);return n._bodiesUpdateVelocities(_),T.collisionActive.length>0&&f.trigger(g,"collisionActive",{pairs:T.collisionActive,timestamp:x.timestamp,delta:p}),T.collisionEnd.length>0&&f.trigger(g,"collisionEnd",{pairs:T.collisionEnd,timestamp:x.timestamp,delta:p}),n._bodiesClearForces(_),f.trigger(g,"afterUpdate",E),g.timing.lastElapsed=l.now()-v,g},n.merge=function(g,p){if(l.extend(g,p),p.world){g.world=p.world,n.clear(g);for(var v=d.allBodies(g.world),A=0;A<v.length;A++){var b=v[A];o.set(b,!1),b.id=l.nextId()}}},n.clear=function(g){u.clear(g.pairs),c.clear(g.detector)},n._bodiesClearForces=function(g){for(var p=g.length,v=0;v<p;v++){var A=g[v];A.force.x=0,A.force.y=0,A.torque=0}},n._bodiesApplyGravity=function(g,p){var v=typeof p.scale<"u"?p.scale:.001,A=g.length;if(!(p.x===0&&p.y===0||v===0))for(var b=0;b<A;b++){var T=g[b];T.isStatic||T.isSleeping||(T.force.y+=T.mass*p.y*v,T.force.x+=T.mass*p.x*v)}},n._bodiesUpdate=function(g,p){for(var v=g.length,A=0;A<v;A++){var b=g[A];b.isStatic||b.isSleeping||m.update(b,p)}},n._bodiesUpdateVelocities=function(g){for(var p=g.length,v=0;v<p;v++)m.updateVelocities(g[v])}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(3),a=r(0),c=r(1);(function(){n._restingThresh=2,n._restingThreshTangent=Math.sqrt(6),n._positionDampen=.9,n._positionWarming=.8,n._frictionNormalMultiplier=5,n._frictionMaxStatic=Number.MAX_VALUE,n.preSolvePosition=function(u){var f,d,h,l=u.length;for(f=0;f<l;f++)d=u[f],d.isActive&&(h=d.contactCount,d.collision.parentA.totalContacts+=h,d.collision.parentB.totalContacts+=h)},n.solvePosition=function(u,f,d){var h,l,m,g,p,v,A,b,T=n._positionDampen*(d||1),x=a.clamp(f/a._baseDelta,0,1),y=u.length;for(h=0;h<y;h++)l=u[h],!(!l.isActive||l.isSensor)&&(m=l.collision,g=m.parentA,p=m.parentB,v=m.normal,l.separation=m.depth+v.x*(p.positionImpulse.x-g.positionImpulse.x)+v.y*(p.positionImpulse.y-g.positionImpulse.y));for(h=0;h<y;h++)l=u[h],!(!l.isActive||l.isSensor)&&(m=l.collision,g=m.parentA,p=m.parentB,v=m.normal,b=l.separation-l.slop*x,(g.isStatic||p.isStatic)&&(b*=2),g.isStatic||g.isSleeping||(A=T/g.totalContacts,g.positionImpulse.x+=v.x*b*A,g.positionImpulse.y+=v.y*b*A),p.isStatic||p.isSleeping||(A=T/p.totalContacts,p.positionImpulse.x-=v.x*b*A,p.positionImpulse.y-=v.y*b*A))},n.postSolvePosition=function(u){for(var f=n._positionWarming,d=u.length,h=o.translate,l=c.update,m=0;m<d;m++){var g=u[m],p=g.positionImpulse,v=p.x,A=p.y,b=g.velocity;if(g.totalContacts=0,v!==0||A!==0){for(var T=0;T<g.parts.length;T++){var x=g.parts[T];h(x.vertices,p),l(x.bounds,x.vertices,b),x.position.x+=v,x.position.y+=A}g.positionPrev.x+=v,g.positionPrev.y+=A,v*b.x+A*b.y<0?(p.x=0,p.y=0):(p.x*=f,p.y*=f)}}},n.preSolveVelocity=function(u){var f=u.length,d,h;for(d=0;d<f;d++){var l=u[d];if(!(!l.isActive||l.isSensor)){var m=l.contacts,g=l.contactCount,p=l.collision,v=p.parentA,A=p.parentB,b=p.normal,T=p.tangent;for(h=0;h<g;h++){var x=m[h],y=x.vertex,S=x.normalImpulse,E=x.tangentImpulse;if(S!==0||E!==0){var _=b.x*S+T.x*E,M=b.y*S+T.y*E;v.isStatic||v.isSleeping||(v.positionPrev.x+=_*v.inverseMass,v.positionPrev.y+=M*v.inverseMass,v.anglePrev+=v.inverseInertia*((y.x-v.position.x)*M-(y.y-v.position.y)*_)),A.isStatic||A.isSleeping||(A.positionPrev.x-=_*A.inverseMass,A.positionPrev.y-=M*A.inverseMass,A.anglePrev-=A.inverseInertia*((y.x-A.position.x)*M-(y.y-A.position.y)*_))}}}}},n.solveVelocity=function(u,f){var d=f/a._baseDelta,h=d*d,l=h*d,m=-n._restingThresh*d,g=n._restingThreshTangent,p=n._frictionNormalMultiplier*d,v=n._frictionMaxStatic,A=u.length,b,T,x,y;for(x=0;x<A;x++){var S=u[x];if(!(!S.isActive||S.isSensor)){var E=S.collision,_=E.parentA,M=E.parentB,w=E.normal.x,R=E.normal.y,L=E.tangent.x,H=E.tangent.y,U=S.inverseMass,z=S.friction*S.frictionStatic*p,N=S.contacts,F=S.contactCount,O=1/F,V=_.position.x-_.positionPrev.x,k=_.position.y-_.positionPrev.y,te=_.angle-_.anglePrev,ie=M.position.x-M.positionPrev.x,Te=M.position.y-M.positionPrev.y,Ce=M.angle-M.anglePrev;for(y=0;y<F;y++){var Y=N[y],Q=Y.vertex,ve=Q.x-_.position.x,we=Q.y-_.position.y,ye=Q.x-M.position.x,Ne=Q.y-M.position.y,le=V-we*te,D=k+ve*te,ne=ie-Ne*Ce,he=Te+ye*Ce,ue=le-ne,ee=D-he,He=w*ue+R*ee,xe=L*ue+H*ee,Fe=S.separation+He,Qe=Math.min(Fe,1);Qe=Fe<0?0:Qe;var We=Qe*z;xe<-We||xe>We?(T=xe>0?xe:-xe,b=S.friction*(xe>0?1:-1)*l,b<-T?b=-T:b>T&&(b=T)):(b=xe,T=v);var I=ve*R-we*w,C=ye*R-Ne*w,X=O/(U+_.inverseInertia*I*I+M.inverseInertia*C*C),j=(1+S.restitution)*He*X;if(b*=X,He<m)Y.normalImpulse=0;else{var oe=Y.normalImpulse;Y.normalImpulse+=j,Y.normalImpulse>0&&(Y.normalImpulse=0),j=Y.normalImpulse-oe}if(xe<-g||xe>g)Y.tangentImpulse=0;else{var Z=Y.tangentImpulse;Y.tangentImpulse+=b,Y.tangentImpulse<-T&&(Y.tangentImpulse=-T),Y.tangentImpulse>T&&(Y.tangentImpulse=T),b=Y.tangentImpulse-Z}var Ae=w*j+L*b,ce=R*j+H*b;_.isStatic||_.isSleeping||(_.positionPrev.x+=Ae*_.inverseMass,_.positionPrev.y+=ce*_.inverseMass,_.anglePrev+=(ve*ce-we*Ae)*_.inverseInertia),M.isStatic||M.isSleeping||(M.positionPrev.x-=Ae*M.inverseMass,M.positionPrev.y-=ce*M.inverseMass,M.anglePrev-=(ye*ce-Ne*Ae)*M.inverseInertia)}}}}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(9),a=r(0);(function(){n.create=function(c){return a.extend({table:{},list:[],collisionStart:[],collisionActive:[],collisionEnd:[]},c)},n.update=function(c,u,f){var d=o.update,h=o.create,l=o.setActive,m=c.table,g=c.list,p=g.length,v=p,A=c.collisionStart,b=c.collisionEnd,T=c.collisionActive,x=u.length,y=0,S=0,E=0,_,M,w;for(w=0;w<x;w++)_=u[w],M=_.pair,M?(M.isActive&&(T[E++]=M),d(M,_,f)):(M=h(_,f),m[M.id]=M,A[y++]=M,g[v++]=M);for(v=0,p=g.length,w=0;w<p;w++)M=g[w],M.timeUpdated>=f?g[v++]=M:(l(M,!1,f),M.collision.bodyA.sleepCounter>0&&M.collision.bodyB.sleepCounter>0?g[v++]=M:(b[S++]=M,delete m[M.id]));g.length!==v&&(g.length=v),A.length!==y&&(A.length=y),b.length!==S&&(b.length=S),T.length!==E&&(T.length=E)},n.clear=function(c){return c.table={},c.list.length=0,c.collisionStart.length=0,c.collisionActive.length=0,c.collisionEnd.length=0,c}})()}),(function(t,i,r){var n=t.exports=r(21);n.Axes=r(11),n.Bodies=r(12),n.Body=r(4),n.Bounds=r(1),n.Collision=r(8),n.Common=r(0),n.Composite=r(6),n.Composites=r(22),n.Constraint=r(10),n.Contact=r(16),n.Detector=r(13),n.Engine=r(17),n.Events=r(5),n.Grid=r(23),n.Mouse=r(14),n.MouseConstraint=r(24),n.Pair=r(9),n.Pairs=r(19),n.Plugin=r(15),n.Query=r(25),n.Render=r(26),n.Resolver=r(18),n.Runner=r(27),n.SAT=r(28),n.Sleeping=r(7),n.Svg=r(29),n.Vector=r(2),n.Vertices=r(3),n.World=r(30),n.Engine.run=n.Runner.run,n.Common.deprecated(n.Engine,"run","Engine.run ➤ use Matter.Runner.run(engine) instead")}),(function(t,i,r){var n={};t.exports=n;var o=r(15),a=r(0);(function(){n.name="matter-js",n.version="0.20.0",n.uses=[],n.used=[],n.use=function(){o.use(n,Array.prototype.slice.call(arguments))},n.before=function(c,u){return c=c.replace(/^Matter./,""),a.chainPathBefore(n,c,u)},n.after=function(c,u){return c=c.replace(/^Matter./,""),a.chainPathAfter(n,c,u)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(6),a=r(10),c=r(0),u=r(4),f=r(12),d=c.deprecated;(function(){n.stack=function(h,l,m,g,p,v,A){for(var b=o.create({label:"Stack"}),T=h,x=l,y,S=0,E=0;E<g;E++){for(var _=0,M=0;M<m;M++){var w=A(T,x,M,E,y,S);if(w){var R=w.bounds.max.y-w.bounds.min.y,L=w.bounds.max.x-w.bounds.min.x;R>_&&(_=R),u.translate(w,{x:L*.5,y:R*.5}),T=w.bounds.max.x+p,o.addBody(b,w),y=w,S+=1}else T+=p}x+=_+v,T=h}return b},n.chain=function(h,l,m,g,p,v){for(var A=h.bodies,b=1;b<A.length;b++){var T=A[b-1],x=A[b],y=T.bounds.max.y-T.bounds.min.y,S=T.bounds.max.x-T.bounds.min.x,E=x.bounds.max.y-x.bounds.min.y,_=x.bounds.max.x-x.bounds.min.x,M={bodyA:T,pointA:{x:S*l,y:y*m},bodyB:x,pointB:{x:_*g,y:E*p}},w=c.extend(M,v);o.addConstraint(h,a.create(w))}return h.label+=" Chain",h},n.mesh=function(h,l,m,g,p){var v=h.bodies,A,b,T,x,y;for(A=0;A<m;A++){for(b=1;b<l;b++)T=v[b-1+A*l],x=v[b+A*l],o.addConstraint(h,a.create(c.extend({bodyA:T,bodyB:x},p)));if(A>0)for(b=0;b<l;b++)T=v[b+(A-1)*l],x=v[b+A*l],o.addConstraint(h,a.create(c.extend({bodyA:T,bodyB:x},p))),g&&b>0&&(y=v[b-1+(A-1)*l],o.addConstraint(h,a.create(c.extend({bodyA:y,bodyB:x},p)))),g&&b<l-1&&(y=v[b+1+(A-1)*l],o.addConstraint(h,a.create(c.extend({bodyA:y,bodyB:x},p))))}return h.label+=" Mesh",h},n.pyramid=function(h,l,m,g,p,v,A){return n.stack(h,l,m,g,p,v,function(b,T,x,y,S,E){var _=Math.min(g,Math.ceil(m/2)),M=S?S.bounds.max.x-S.bounds.min.x:0;if(!(y>_)){y=_-y;var w=y,R=m-1-y;if(!(x<w||x>R)){E===1&&u.translate(S,{x:(x+(m%2===1?1:-1))*M,y:0});var L=S?x*M:0;return A(h+L+x*p,T,x,y,S,E)}}})},n.newtonsCradle=function(h,l,m,g,p){for(var v=o.create({label:"Newtons Cradle"}),A=0;A<m;A++){var b=1.9,T=f.circle(h+A*(g*b),l+p,g,{inertia:1/0,restitution:1,friction:0,frictionAir:1e-4,slop:1}),x=a.create({pointA:{x:h+A*(g*b),y:l},bodyB:T});o.addBody(v,T),o.addConstraint(v,x)}return v},d(n,"newtonsCradle","Composites.newtonsCradle ➤ moved to newtonsCradle example"),n.car=function(h,l,m,g,p){var v=u.nextGroup(!0),A=20,b=-m*.5+A,T=m*.5-A,x=0,y=o.create({label:"Car"}),S=f.rectangle(h,l,m,g,{collisionFilter:{group:v},chamfer:{radius:g*.5},density:2e-4}),E=f.circle(h+b,l+x,p,{collisionFilter:{group:v},friction:.8}),_=f.circle(h+T,l+x,p,{collisionFilter:{group:v},friction:.8}),M=a.create({bodyB:S,pointB:{x:b,y:x},bodyA:E,stiffness:1,length:0}),w=a.create({bodyB:S,pointB:{x:T,y:x},bodyA:_,stiffness:1,length:0});return o.addBody(y,S),o.addBody(y,E),o.addBody(y,_),o.addConstraint(y,M),o.addConstraint(y,w),y},d(n,"car","Composites.car ➤ moved to car example"),n.softBody=function(h,l,m,g,p,v,A,b,T,x){T=c.extend({inertia:1/0},T),x=c.extend({stiffness:.2,render:{type:"line",anchors:!1}},x);var y=n.stack(h,l,m,g,p,v,function(S,E){return f.circle(S,E,b,T)});return n.mesh(y,m,g,A,x),y.label="Soft Body",y},d(n,"softBody","Composites.softBody ➤ moved to softBody and cloth examples")})()}),(function(t,i,r){var n={};t.exports=n;var o=r(9),a=r(0),c=a.deprecated;(function(){n.create=function(u){var f={buckets:{},pairs:{},pairsList:[],bucketWidth:48,bucketHeight:48};return a.extend(f,u)},n.update=function(u,f,d,h){var l,m,g,p=d.world,v=u.buckets,A,b,T=!1;for(l=0;l<f.length;l++){var x=f[l];if(!(x.isSleeping&&!h)&&!(p.bounds&&(x.bounds.max.x<p.bounds.min.x||x.bounds.min.x>p.bounds.max.x||x.bounds.max.y<p.bounds.min.y||x.bounds.min.y>p.bounds.max.y))){var y=n._getRegion(u,x);if(!x.region||y.id!==x.region.id||h){(!x.region||h)&&(x.region=y);var S=n._regionUnion(y,x.region);for(m=S.startCol;m<=S.endCol;m++)for(g=S.startRow;g<=S.endRow;g++){b=n._getBucketId(m,g),A=v[b];var E=m>=y.startCol&&m<=y.endCol&&g>=y.startRow&&g<=y.endRow,_=m>=x.region.startCol&&m<=x.region.endCol&&g>=x.region.startRow&&g<=x.region.endRow;!E&&_&&_&&A&&n._bucketRemoveBody(u,A,x),(x.region===y||E&&!_||h)&&(A||(A=n._createBucket(v,b)),n._bucketAddBody(u,A,x))}x.region=y,T=!0}}}T&&(u.pairsList=n._createActivePairsList(u))},c(n,"update","Grid.update ➤ replaced by Matter.Detector"),n.clear=function(u){u.buckets={},u.pairs={},u.pairsList=[]},c(n,"clear","Grid.clear ➤ replaced by Matter.Detector"),n._regionUnion=function(u,f){var d=Math.min(u.startCol,f.startCol),h=Math.max(u.endCol,f.endCol),l=Math.min(u.startRow,f.startRow),m=Math.max(u.endRow,f.endRow);return n._createRegion(d,h,l,m)},n._getRegion=function(u,f){var d=f.bounds,h=Math.floor(d.min.x/u.bucketWidth),l=Math.floor(d.max.x/u.bucketWidth),m=Math.floor(d.min.y/u.bucketHeight),g=Math.floor(d.max.y/u.bucketHeight);return n._createRegion(h,l,m,g)},n._createRegion=function(u,f,d,h){return{id:u+","+f+","+d+","+h,startCol:u,endCol:f,startRow:d,endRow:h}},n._getBucketId=function(u,f){return"C"+u+"R"+f},n._createBucket=function(u,f){var d=u[f]=[];return d},n._bucketAddBody=function(u,f,d){var h=u.pairs,l=o.id,m=f.length,g;for(g=0;g<m;g++){var p=f[g];if(!(d.id===p.id||d.isStatic&&p.isStatic)){var v=l(d,p),A=h[v];A?A[2]+=1:h[v]=[d,p,1]}}f.push(d)},n._bucketRemoveBody=function(u,f,d){var h=u.pairs,l=o.id,m;f.splice(a.indexOf(f,d),1);var g=f.length;for(m=0;m<g;m++){var p=h[l(d,f[m])];p&&(p[2]-=1)}},n._createActivePairsList=function(u){var f,d=u.pairs,h=a.keys(d),l=h.length,m=[],g;for(g=0;g<l;g++)f=d[h[g]],f[2]>0?m.push(f):delete d[h[g]];return m}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(3),a=r(7),c=r(14),u=r(5),f=r(13),d=r(10),h=r(6),l=r(0),m=r(1);(function(){n.create=function(g,p){var v=(g?g.mouse:null)||(p?p.mouse:null);v||(g&&g.render&&g.render.canvas?v=c.create(g.render.canvas):p&&p.element?v=c.create(p.element):(v=c.create(),l.warn("MouseConstraint.create: options.mouse was undefined, options.element was undefined, may not function as expected")));var A=d.create({label:"Mouse Constraint",pointA:v.position,pointB:{x:0,y:0},length:.01,stiffness:.1,angularStiffness:1,render:{strokeStyle:"#90EE90",lineWidth:3}}),b={type:"mouseConstraint",mouse:v,element:null,body:null,constraint:A,collisionFilter:{category:1,mask:4294967295,group:0}},T=l.extend(b,p);return u.on(g,"beforeUpdate",function(){var x=h.allBodies(g.world);n.update(T,x),n._triggerEvents(T)}),T},n.update=function(g,p){var v=g.mouse,A=g.constraint,b=g.body;if(v.button===0){if(A.bodyB)a.set(A.bodyB,!1),A.pointA=v.position;else for(var T=0;T<p.length;T++)if(b=p[T],m.contains(b.bounds,v.position)&&f.canCollide(b.collisionFilter,g.collisionFilter))for(var x=b.parts.length>1?1:0;x<b.parts.length;x++){var y=b.parts[x];if(o.contains(y.vertices,v.position)){A.pointA=v.position,A.bodyB=g.body=b,A.pointB={x:v.position.x-b.position.x,y:v.position.y-b.position.y},A.angleB=b.angle,a.set(b,!1),u.trigger(g,"startdrag",{mouse:v,body:b});break}}}else A.bodyB=g.body=null,A.pointB=null,b&&u.trigger(g,"enddrag",{mouse:v,body:b})},n._triggerEvents=function(g){var p=g.mouse,v=p.sourceEvents;v.mousemove&&u.trigger(g,"mousemove",{mouse:p}),v.mousedown&&u.trigger(g,"mousedown",{mouse:p}),v.mouseup&&u.trigger(g,"mouseup",{mouse:p}),c.clearSourceEvents(p)}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(2),a=r(8),c=r(1),u=r(12),f=r(3);(function(){n.collides=function(d,h){for(var l=[],m=h.length,g=d.bounds,p=a.collides,v=c.overlaps,A=0;A<m;A++){var b=h[A],T=b.parts.length,x=T===1?0:1;if(v(b.bounds,g))for(var y=x;y<T;y++){var S=b.parts[y];if(v(S.bounds,g)){var E=p(S,d);if(E){l.push(E);break}}}}return l},n.ray=function(d,h,l,m){m=m||1e-100;for(var g=o.angle(h,l),p=o.magnitude(o.sub(h,l)),v=(l.x+h.x)*.5,A=(l.y+h.y)*.5,b=u.rectangle(v,A,p,m,{angle:g}),T=n.collides(b,d),x=0;x<T.length;x+=1){var y=T[x];y.body=y.bodyB=y.bodyA}return T},n.region=function(d,h,l){for(var m=[],g=0;g<d.length;g++){var p=d[g],v=c.overlaps(p.bounds,h);(v&&!l||!v&&l)&&m.push(p)}return m},n.point=function(d,h){for(var l=[],m=0;m<d.length;m++){var g=d[m];if(c.contains(g.bounds,h))for(var p=g.parts.length===1?0:1;p<g.parts.length;p++){var v=g.parts[p];if(c.contains(v.bounds,h)&&f.contains(v.vertices,h)){l.push(g);break}}}return l}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(4),a=r(0),c=r(6),u=r(1),f=r(5),d=r(2),h=r(14);(function(){var l,m;typeof window<"u"&&(l=window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame||window.msRequestAnimationFrame||function(x){window.setTimeout(function(){x(a.now())},1e3/60)},m=window.cancelAnimationFrame||window.mozCancelAnimationFrame||window.webkitCancelAnimationFrame||window.msCancelAnimationFrame),n._goodFps=30,n._goodDelta=1e3/60,n.create=function(x){var y={engine:null,element:null,canvas:null,mouse:null,frameRequestId:null,timing:{historySize:60,delta:0,deltaHistory:[],lastTime:0,lastTimestamp:0,lastElapsed:0,timestampElapsed:0,timestampElapsedHistory:[],engineDeltaHistory:[],engineElapsedHistory:[],engineUpdatesHistory:[],elapsedHistory:[]},options:{width:800,height:600,pixelRatio:1,background:"#14151f",wireframeBackground:"#14151f",wireframeStrokeStyle:"#bbb",hasBounds:!!x.bounds,enabled:!0,wireframes:!0,showSleeping:!0,showDebug:!1,showStats:!1,showPerformance:!1,showBounds:!1,showVelocity:!1,showCollisions:!1,showSeparations:!1,showAxes:!1,showPositions:!1,showAngleIndicator:!1,showIds:!1,showVertexNumbers:!1,showConvexHulls:!1,showInternalEdges:!1,showMousePosition:!1}},S=a.extend(y,x);return S.canvas&&(S.canvas.width=S.options.width||S.canvas.width,S.canvas.height=S.options.height||S.canvas.height),S.mouse=x.mouse,S.engine=x.engine,S.canvas=S.canvas||v(S.options.width,S.options.height),S.context=S.canvas.getContext("2d"),S.textures={},S.bounds=S.bounds||{min:{x:0,y:0},max:{x:S.canvas.width,y:S.canvas.height}},S.controller=n,S.options.showBroadphase=!1,S.options.pixelRatio!==1&&n.setPixelRatio(S,S.options.pixelRatio),a.isElement(S.element)&&S.element.appendChild(S.canvas),S},n.run=function(x){(function y(S){x.frameRequestId=l(y),g(x,S),n.world(x,S),x.context.setTransform(x.options.pixelRatio,0,0,x.options.pixelRatio,0,0),(x.options.showStats||x.options.showDebug)&&n.stats(x,x.context,S),(x.options.showPerformance||x.options.showDebug)&&n.performance(x,x.context,S),x.context.setTransform(1,0,0,1,0,0)})()},n.stop=function(x){m(x.frameRequestId)},n.setPixelRatio=function(x,y){var S=x.options,E=x.canvas;y==="auto"&&(y=A(E)),S.pixelRatio=y,E.setAttribute("data-pixel-ratio",y),E.width=S.width*y,E.height=S.height*y,E.style.width=S.width+"px",E.style.height=S.height+"px"},n.setSize=function(x,y,S){x.options.width=y,x.options.height=S,x.bounds.max.x=x.bounds.min.x+y,x.bounds.max.y=x.bounds.min.y+S,x.options.pixelRatio!==1?n.setPixelRatio(x,x.options.pixelRatio):(x.canvas.width=y,x.canvas.height=S)},n.lookAt=function(x,y,S,E){E=typeof E<"u"?E:!0,y=a.isArray(y)?y:[y],S=S||{x:0,y:0};for(var _={min:{x:1/0,y:1/0},max:{x:-1/0,y:-1/0}},M=0;M<y.length;M+=1){var w=y[M],R=w.bounds?w.bounds.min:w.min||w.position||w,L=w.bounds?w.bounds.max:w.max||w.position||w;R&&L&&(R.x<_.min.x&&(_.min.x=R.x),L.x>_.max.x&&(_.max.x=L.x),R.y<_.min.y&&(_.min.y=R.y),L.y>_.max.y&&(_.max.y=L.y))}var H=_.max.x-_.min.x+2*S.x,U=_.max.y-_.min.y+2*S.y,z=x.canvas.height,N=x.canvas.width,F=N/z,O=H/U,V=1,k=1;O>F?k=O/F:V=F/O,x.options.hasBounds=!0,x.bounds.min.x=_.min.x,x.bounds.max.x=_.min.x+H*V,x.bounds.min.y=_.min.y,x.bounds.max.y=_.min.y+U*k,E&&(x.bounds.min.x+=H*.5-H*V*.5,x.bounds.max.x+=H*.5-H*V*.5,x.bounds.min.y+=U*.5-U*k*.5,x.bounds.max.y+=U*.5-U*k*.5),x.bounds.min.x-=S.x,x.bounds.max.x-=S.x,x.bounds.min.y-=S.y,x.bounds.max.y-=S.y,x.mouse&&(h.setScale(x.mouse,{x:(x.bounds.max.x-x.bounds.min.x)/x.canvas.width,y:(x.bounds.max.y-x.bounds.min.y)/x.canvas.height}),h.setOffset(x.mouse,x.bounds.min))},n.startViewTransform=function(x){var y=x.bounds.max.x-x.bounds.min.x,S=x.bounds.max.y-x.bounds.min.y,E=y/x.options.width,_=S/x.options.height;x.context.setTransform(x.options.pixelRatio/E,0,0,x.options.pixelRatio/_,0,0),x.context.translate(-x.bounds.min.x,-x.bounds.min.y)},n.endViewTransform=function(x){x.context.setTransform(x.options.pixelRatio,0,0,x.options.pixelRatio,0,0)},n.world=function(x,y){var S=a.now(),E=x.engine,_=E.world,M=x.canvas,w=x.context,R=x.options,L=x.timing,H=c.allBodies(_),U=c.allConstraints(_),z=R.wireframes?R.wireframeBackground:R.background,N=[],F=[],O,V={timestamp:E.timing.timestamp};if(f.trigger(x,"beforeRender",V),x.currentBackground!==z&&T(x,z),w.globalCompositeOperation="source-in",w.fillStyle="transparent",w.fillRect(0,0,M.width,M.height),w.globalCompositeOperation="source-over",R.hasBounds){for(O=0;O<H.length;O++){var k=H[O];u.overlaps(k.bounds,x.bounds)&&N.push(k)}for(O=0;O<U.length;O++){var te=U[O],ie=te.bodyA,Te=te.bodyB,Ce=te.pointA,Y=te.pointB;ie&&(Ce=d.add(ie.position,te.pointA)),Te&&(Y=d.add(Te.position,te.pointB)),!(!Ce||!Y)&&(u.contains(x.bounds,Ce)||u.contains(x.bounds,Y))&&F.push(te)}n.startViewTransform(x),x.mouse&&(h.setScale(x.mouse,{x:(x.bounds.max.x-x.bounds.min.x)/x.options.width,y:(x.bounds.max.y-x.bounds.min.y)/x.options.height}),h.setOffset(x.mouse,x.bounds.min))}else F=U,N=H,x.options.pixelRatio!==1&&x.context.setTransform(x.options.pixelRatio,0,0,x.options.pixelRatio,0,0);!R.wireframes||E.enableSleeping&&R.showSleeping?n.bodies(x,N,w):(R.showConvexHulls&&n.bodyConvexHulls(x,N,w),n.bodyWireframes(x,N,w)),R.showBounds&&n.bodyBounds(x,N,w),(R.showAxes||R.showAngleIndicator)&&n.bodyAxes(x,N,w),R.showPositions&&n.bodyPositions(x,N,w),R.showVelocity&&n.bodyVelocity(x,N,w),R.showIds&&n.bodyIds(x,N,w),R.showSeparations&&n.separations(x,E.pairs.list,w),R.showCollisions&&n.collisions(x,E.pairs.list,w),R.showVertexNumbers&&n.vertexNumbers(x,N,w),R.showMousePosition&&n.mousePosition(x,x.mouse,w),n.constraints(F,w),R.hasBounds&&n.endViewTransform(x),f.trigger(x,"afterRender",V),L.lastElapsed=a.now()-S},n.stats=function(x,y,S){for(var E=x.engine,_=E.world,M=c.allBodies(_),w=0,R=55,L=44,H=0,U=0,z=0;z<M.length;z+=1)w+=M[z].parts.length;var N={Part:w,Body:M.length,Cons:c.allConstraints(_).length,Comp:c.allComposites(_).length,Pair:E.pairs.list.length};y.fillStyle="#0e0f19",y.fillRect(H,U,R*5.5,L),y.font="12px Arial",y.textBaseline="top",y.textAlign="right";for(var F in N){var O=N[F];y.fillStyle="#aaa",y.fillText(F,H+R,U+8),y.fillStyle="#eee",y.fillText(O,H+R,U+26),H+=R}},n.performance=function(x,y){var S=x.engine,E=x.timing,_=E.deltaHistory,M=E.elapsedHistory,w=E.timestampElapsedHistory,R=E.engineDeltaHistory,L=E.engineUpdatesHistory,H=E.engineElapsedHistory,U=S.timing.lastUpdatesPerFrame,z=S.timing.lastDelta,N=p(_),F=p(M),O=p(R),V=p(L),k=p(H),te=p(w),ie=te/N||0,Te=Math.round(N/z),Ce=1e3/N||0,Y=4,Q=12,ve=60,we=34,ye=10,Ne=69;y.fillStyle="#0e0f19",y.fillRect(0,50,Q*5+ve*6+22,we),n.status(y,ye,Ne,ve,Y,_.length,Math.round(Ce)+" fps",Ce/n._goodFps,function(le){return _[le]/N-1}),n.status(y,ye+Q+ve,Ne,ve,Y,R.length,z.toFixed(2)+" dt",n._goodDelta/z,function(le){return R[le]/O-1}),n.status(y,ye+(Q+ve)*2,Ne,ve,Y,L.length,U+" upf",Math.pow(a.clamp(V/Te||1,0,1),4),function(le){return L[le]/V-1}),n.status(y,ye+(Q+ve)*3,Ne,ve,Y,H.length,k.toFixed(2)+" ut",1-U*k/n._goodFps,function(le){return H[le]/k-1}),n.status(y,ye+(Q+ve)*4,Ne,ve,Y,M.length,F.toFixed(2)+" rt",1-F/n._goodFps,function(le){return M[le]/F-1}),n.status(y,ye+(Q+ve)*5,Ne,ve,Y,w.length,ie.toFixed(2)+" x",ie*ie*ie,function(le){return(w[le]/_[le]/ie||0)-1})},n.status=function(x,y,S,E,_,M,w,R,L){x.strokeStyle="#888",x.fillStyle="#444",x.lineWidth=1,x.fillRect(y,S+7,E,1),x.beginPath(),x.moveTo(y,S+7-_*a.clamp(.4*L(0),-2,2));for(var H=0;H<E;H+=1)x.lineTo(y+H,S+7-(H<M?_*a.clamp(.4*L(H),-2,2):0));x.stroke(),x.fillStyle="hsl("+a.clamp(25+95*R,0,120)+",100%,60%)",x.fillRect(y,S-7,4,4),x.font="12px Arial",x.textBaseline="middle",x.textAlign="right",x.fillStyle="#eee",x.fillText(w,y+E,S-5)},n.constraints=function(x,y){for(var S=y,E=0;E<x.length;E++){var _=x[E];if(!(!_.render.visible||!_.pointA||!_.pointB)){var M=_.bodyA,w=_.bodyB,R,L;if(M?R=d.add(M.position,_.pointA):R=_.pointA,_.render.type==="pin")S.beginPath(),S.arc(R.x,R.y,3,0,2*Math.PI),S.closePath();else{if(w?L=d.add(w.position,_.pointB):L=_.pointB,S.beginPath(),S.moveTo(R.x,R.y),_.render.type==="spring")for(var H=d.sub(L,R),U=d.perp(d.normalise(H)),z=Math.ceil(a.clamp(_.length/5,12,20)),N,F=1;F<z;F+=1)N=F%2===0?1:-1,S.lineTo(R.x+H.x*(F/z)+U.x*N*4,R.y+H.y*(F/z)+U.y*N*4);S.lineTo(L.x,L.y)}_.render.lineWidth&&(S.lineWidth=_.render.lineWidth,S.strokeStyle=_.render.strokeStyle,S.stroke()),_.render.anchors&&(S.fillStyle=_.render.strokeStyle,S.beginPath(),S.arc(R.x,R.y,3,0,2*Math.PI),S.arc(L.x,L.y,3,0,2*Math.PI),S.closePath(),S.fill())}}},n.bodies=function(x,y,S){var E=S;x.engine;var _=x.options,M=_.showInternalEdges||!_.wireframes,w,R,L,H;for(L=0;L<y.length;L++)if(w=y[L],!!w.render.visible){for(H=w.parts.length>1?1:0;H<w.parts.length;H++)if(R=w.parts[H],!!R.render.visible){if(_.showSleeping&&w.isSleeping?E.globalAlpha=.5*R.render.opacity:R.render.opacity!==1&&(E.globalAlpha=R.render.opacity),R.render.sprite&&R.render.sprite.texture&&!_.wireframes){var U=R.render.sprite,z=b(x,U.texture);E.translate(R.position.x,R.position.y),E.rotate(R.angle),E.drawImage(z,z.width*-U.xOffset*U.xScale,z.height*-U.yOffset*U.yScale,z.width*U.xScale,z.height*U.yScale),E.rotate(-R.angle),E.translate(-R.position.x,-R.position.y)}else{if(R.circleRadius)E.beginPath(),E.arc(R.position.x,R.position.y,R.circleRadius,0,2*Math.PI);else{E.beginPath(),E.moveTo(R.vertices[0].x,R.vertices[0].y);for(var N=1;N<R.vertices.length;N++)!R.vertices[N-1].isInternal||M?E.lineTo(R.vertices[N].x,R.vertices[N].y):E.moveTo(R.vertices[N].x,R.vertices[N].y),R.vertices[N].isInternal&&!M&&E.moveTo(R.vertices[(N+1)%R.vertices.length].x,R.vertices[(N+1)%R.vertices.length].y);E.lineTo(R.vertices[0].x,R.vertices[0].y),E.closePath()}_.wireframes?(E.lineWidth=1,E.strokeStyle=x.options.wireframeStrokeStyle,E.stroke()):(E.fillStyle=R.render.fillStyle,R.render.lineWidth&&(E.lineWidth=R.render.lineWidth,E.strokeStyle=R.render.strokeStyle,E.stroke()),E.fill())}E.globalAlpha=1}}},n.bodyWireframes=function(x,y,S){var E=S,_=x.options.showInternalEdges,M,w,R,L,H;for(E.beginPath(),R=0;R<y.length;R++)if(M=y[R],!!M.render.visible)for(H=M.parts.length>1?1:0;H<M.parts.length;H++){for(w=M.parts[H],E.moveTo(w.vertices[0].x,w.vertices[0].y),L=1;L<w.vertices.length;L++)!w.vertices[L-1].isInternal||_?E.lineTo(w.vertices[L].x,w.vertices[L].y):E.moveTo(w.vertices[L].x,w.vertices[L].y),w.vertices[L].isInternal&&!_&&E.moveTo(w.vertices[(L+1)%w.vertices.length].x,w.vertices[(L+1)%w.vertices.length].y);E.lineTo(w.vertices[0].x,w.vertices[0].y)}E.lineWidth=1,E.strokeStyle=x.options.wireframeStrokeStyle,E.stroke()},n.bodyConvexHulls=function(x,y,S){var E=S,_,M,w;for(E.beginPath(),M=0;M<y.length;M++)if(_=y[M],!(!_.render.visible||_.parts.length===1)){for(E.moveTo(_.vertices[0].x,_.vertices[0].y),w=1;w<_.vertices.length;w++)E.lineTo(_.vertices[w].x,_.vertices[w].y);E.lineTo(_.vertices[0].x,_.vertices[0].y)}E.lineWidth=1,E.strokeStyle="rgba(255,255,255,0.2)",E.stroke()},n.vertexNumbers=function(x,y,S){var E=S,_,M,w;for(_=0;_<y.length;_++){var R=y[_].parts;for(w=R.length>1?1:0;w<R.length;w++){var L=R[w];for(M=0;M<L.vertices.length;M++)E.fillStyle="rgba(255,255,255,0.2)",E.fillText(_+"_"+M,L.position.x+(L.vertices[M].x-L.position.x)*.8,L.position.y+(L.vertices[M].y-L.position.y)*.8)}}},n.mousePosition=function(x,y,S){var E=S;E.fillStyle="rgba(255,255,255,0.8)",E.fillText(y.position.x+"  "+y.position.y,y.position.x+5,y.position.y-5)},n.bodyBounds=function(x,y,S){var E=S;x.engine;var _=x.options;E.beginPath();for(var M=0;M<y.length;M++){var w=y[M];if(w.render.visible)for(var R=y[M].parts,L=R.length>1?1:0;L<R.length;L++){var H=R[L];E.rect(H.bounds.min.x,H.bounds.min.y,H.bounds.max.x-H.bounds.min.x,H.bounds.max.y-H.bounds.min.y)}}_.wireframes?E.strokeStyle="rgba(255,255,255,0.08)":E.strokeStyle="rgba(0,0,0,0.1)",E.lineWidth=1,E.stroke()},n.bodyAxes=function(x,y,S){var E=S;x.engine;var _=x.options,M,w,R,L;for(E.beginPath(),w=0;w<y.length;w++){var H=y[w],U=H.parts;if(H.render.visible)if(_.showAxes)for(R=U.length>1?1:0;R<U.length;R++)for(M=U[R],L=0;L<M.axes.length;L++){var z=M.axes[L];E.moveTo(M.position.x,M.position.y),E.lineTo(M.position.x+z.x*20,M.position.y+z.y*20)}else for(R=U.length>1?1:0;R<U.length;R++)for(M=U[R],L=0;L<M.axes.length;L++)E.moveTo(M.position.x,M.position.y),E.lineTo((M.vertices[0].x+M.vertices[M.vertices.length-1].x)/2,(M.vertices[0].y+M.vertices[M.vertices.length-1].y)/2)}_.wireframes?(E.strokeStyle="indianred",E.lineWidth=1):(E.strokeStyle="rgba(255, 255, 255, 0.4)",E.globalCompositeOperation="overlay",E.lineWidth=2),E.stroke(),E.globalCompositeOperation="source-over"},n.bodyPositions=function(x,y,S){var E=S;x.engine;var _=x.options,M,w,R,L;for(E.beginPath(),R=0;R<y.length;R++)if(M=y[R],!!M.render.visible)for(L=0;L<M.parts.length;L++)w=M.parts[L],E.arc(w.position.x,w.position.y,3,0,2*Math.PI,!1),E.closePath();for(_.wireframes?E.fillStyle="indianred":E.fillStyle="rgba(0,0,0,0.5)",E.fill(),E.beginPath(),R=0;R<y.length;R++)M=y[R],M.render.visible&&(E.arc(M.positionPrev.x,M.positionPrev.y,2,0,2*Math.PI,!1),E.closePath());E.fillStyle="rgba(255,165,0,0.8)",E.fill()},n.bodyVelocity=function(x,y,S){var E=S;E.beginPath();for(var _=0;_<y.length;_++){var M=y[_];if(M.render.visible){var w=o.getVelocity(M);E.moveTo(M.position.x,M.position.y),E.lineTo(M.position.x+w.x,M.position.y+w.y)}}E.lineWidth=3,E.strokeStyle="cornflowerblue",E.stroke()},n.bodyIds=function(x,y,S){var E=S,_,M;for(_=0;_<y.length;_++)if(y[_].render.visible){var w=y[_].parts;for(M=w.length>1?1:0;M<w.length;M++){var R=w[M];E.font="12px Arial",E.fillStyle="rgba(255,255,255,0.5)",E.fillText(R.id,R.position.x+10,R.position.y-10)}}},n.collisions=function(x,y,S){var E=S,_=x.options,M,w,R,L;for(E.beginPath(),R=0;R<y.length;R++)if(M=y[R],!!M.isActive)for(w=M.collision,L=0;L<M.contactCount;L++){var H=M.contacts[L],U=H.vertex;E.rect(U.x-1.5,U.y-1.5,3.5,3.5)}for(_.wireframes?E.fillStyle="rgba(255,255,255,0.7)":E.fillStyle="orange",E.fill(),E.beginPath(),R=0;R<y.length;R++)if(M=y[R],!!M.isActive&&(w=M.collision,M.contactCount>0)){var z=M.contacts[0].vertex.x,N=M.contacts[0].vertex.y;M.contactCount===2&&(z=(M.contacts[0].vertex.x+M.contacts[1].vertex.x)/2,N=(M.contacts[0].vertex.y+M.contacts[1].vertex.y)/2),w.bodyB===w.supports[0].body||w.bodyA.isStatic===!0?E.moveTo(z-w.normal.x*8,N-w.normal.y*8):E.moveTo(z+w.normal.x*8,N+w.normal.y*8),E.lineTo(z,N)}_.wireframes?E.strokeStyle="rgba(255,165,0,0.7)":E.strokeStyle="orange",E.lineWidth=1,E.stroke()},n.separations=function(x,y,S){var E=S,_=x.options,M,w,R,L,H;for(E.beginPath(),H=0;H<y.length;H++)if(M=y[H],!!M.isActive){w=M.collision,R=w.bodyA,L=w.bodyB;var U=1;!L.isStatic&&!R.isStatic&&(U=.5),L.isStatic&&(U=0),E.moveTo(L.position.x,L.position.y),E.lineTo(L.position.x-w.penetration.x*U,L.position.y-w.penetration.y*U),U=1,!L.isStatic&&!R.isStatic&&(U=.5),R.isStatic&&(U=0),E.moveTo(R.position.x,R.position.y),E.lineTo(R.position.x+w.penetration.x*U,R.position.y+w.penetration.y*U)}_.wireframes?E.strokeStyle="rgba(255,165,0,0.5)":E.strokeStyle="orange",E.stroke()},n.inspector=function(x,y){x.engine;var S=x.selected,E=x.render,_=E.options,M;if(_.hasBounds){var w=E.bounds.max.x-E.bounds.min.x,R=E.bounds.max.y-E.bounds.min.y,L=w/E.options.width,H=R/E.options.height;y.scale(1/L,1/H),y.translate(-E.bounds.min.x,-E.bounds.min.y)}for(var U=0;U<S.length;U++){var z=S[U].data;switch(y.translate(.5,.5),y.lineWidth=1,y.strokeStyle="rgba(255,165,0,0.9)",y.setLineDash([1,2]),z.type){case"body":M=z.bounds,y.beginPath(),y.rect(Math.floor(M.min.x-3),Math.floor(M.min.y-3),Math.floor(M.max.x-M.min.x+6),Math.floor(M.max.y-M.min.y+6)),y.closePath(),y.stroke();break;case"constraint":var N=z.pointA;z.bodyA&&(N=z.pointB),y.beginPath(),y.arc(N.x,N.y,10,0,2*Math.PI),y.closePath(),y.stroke();break}y.setLineDash([]),y.translate(-.5,-.5)}x.selectStart!==null&&(y.translate(.5,.5),y.lineWidth=1,y.strokeStyle="rgba(255,165,0,0.6)",y.fillStyle="rgba(255,165,0,0.1)",M=x.selectBounds,y.beginPath(),y.rect(Math.floor(M.min.x),Math.floor(M.min.y),Math.floor(M.max.x-M.min.x),Math.floor(M.max.y-M.min.y)),y.closePath(),y.stroke(),y.fill(),y.translate(-.5,-.5)),_.hasBounds&&y.setTransform(1,0,0,1,0,0)};var g=function(x,y){var S=x.engine,E=x.timing,_=E.historySize,M=S.timing.timestamp;E.delta=y-E.lastTime||n._goodDelta,E.lastTime=y,E.timestampElapsed=M-E.lastTimestamp||0,E.lastTimestamp=M,E.deltaHistory.unshift(E.delta),E.deltaHistory.length=Math.min(E.deltaHistory.length,_),E.engineDeltaHistory.unshift(S.timing.lastDelta),E.engineDeltaHistory.length=Math.min(E.engineDeltaHistory.length,_),E.timestampElapsedHistory.unshift(E.timestampElapsed),E.timestampElapsedHistory.length=Math.min(E.timestampElapsedHistory.length,_),E.engineUpdatesHistory.unshift(S.timing.lastUpdatesPerFrame),E.engineUpdatesHistory.length=Math.min(E.engineUpdatesHistory.length,_),E.engineElapsedHistory.unshift(S.timing.lastElapsed),E.engineElapsedHistory.length=Math.min(E.engineElapsedHistory.length,_),E.elapsedHistory.unshift(E.lastElapsed),E.elapsedHistory.length=Math.min(E.elapsedHistory.length,_)},p=function(x){for(var y=0,S=0;S<x.length;S+=1)y+=x[S];return y/x.length||0},v=function(x,y){var S=document.createElement("canvas");return S.width=x,S.height=y,S.oncontextmenu=function(){return!1},S.onselectstart=function(){return!1},S},A=function(x){var y=x.getContext("2d"),S=window.devicePixelRatio||1,E=y.webkitBackingStorePixelRatio||y.mozBackingStorePixelRatio||y.msBackingStorePixelRatio||y.oBackingStorePixelRatio||y.backingStorePixelRatio||1;return S/E},b=function(x,y){var S=x.textures[y];return S||(S=x.textures[y]=new Image,S.src=y,S)},T=function(x,y){var S=y;/(jpg|gif|png)$/.test(y)&&(S="url("+y+")"),x.canvas.style.background=S,x.canvas.style.backgroundSize="contain",x.currentBackground=y}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(5),a=r(17),c=r(0);(function(){n._maxFrameDelta=1e3/15,n._frameDeltaFallback=1e3/60,n._timeBufferMargin=1.5,n._elapsedNextEstimate=1,n._smoothingLowerBound=.1,n._smoothingUpperBound=.9,n.create=function(f){var d={delta:16.666666666666668,frameDelta:null,frameDeltaSmoothing:!0,frameDeltaSnapping:!0,frameDeltaHistory:[],frameDeltaHistorySize:100,frameRequestId:null,timeBuffer:0,timeLastTick:null,maxUpdates:null,maxFrameTime:33.333333333333336,lastUpdatesDeferred:0,enabled:!0},h=c.extend(d,f);return h.fps=0,h},n.run=function(f,d){return f.timeBuffer=n._frameDeltaFallback,(function h(l){f.frameRequestId=n._onNextFrame(f,h),l&&f.enabled&&n.tick(f,d,l)})(),f},n.tick=function(f,d,h){var l=c.now(),m=f.delta,g=0,p=h-f.timeLastTick;if((!p||!f.timeLastTick||p>Math.max(n._maxFrameDelta,f.maxFrameTime))&&(p=f.frameDelta||n._frameDeltaFallback),f.frameDeltaSmoothing){f.frameDeltaHistory.push(p),f.frameDeltaHistory=f.frameDeltaHistory.slice(-f.frameDeltaHistorySize);var v=f.frameDeltaHistory.slice(0).sort(),A=f.frameDeltaHistory.slice(v.length*n._smoothingLowerBound,v.length*n._smoothingUpperBound),b=u(A);p=b||p}f.frameDeltaSnapping&&(p=1e3/Math.round(1e3/p)),f.frameDelta=p,f.timeLastTick=h,f.timeBuffer+=f.frameDelta,f.timeBuffer=c.clamp(f.timeBuffer,0,f.frameDelta+m*n._timeBufferMargin),f.lastUpdatesDeferred=0;var T=f.maxUpdates||Math.ceil(f.maxFrameTime/m),x={timestamp:d.timing.timestamp};o.trigger(f,"beforeTick",x),o.trigger(f,"tick",x);for(var y=c.now();m>0&&f.timeBuffer>=m*n._timeBufferMargin;){o.trigger(f,"beforeUpdate",x),a.update(d,m),o.trigger(f,"afterUpdate",x),f.timeBuffer-=m,g+=1;var S=c.now()-l,E=c.now()-y,_=S+n._elapsedNextEstimate*E/g;if(g>=T||_>f.maxFrameTime){f.lastUpdatesDeferred=Math.round(Math.max(0,f.timeBuffer/m-n._timeBufferMargin));break}}d.timing.lastUpdatesPerFrame=g,o.trigger(f,"afterTick",x),f.frameDeltaHistory.length>=100&&(f.lastUpdatesDeferred&&Math.round(f.frameDelta/m)>T?c.warnOnce("Matter.Runner: runner reached runner.maxUpdates, see docs."):f.lastUpdatesDeferred&&c.warnOnce("Matter.Runner: runner reached runner.maxFrameTime, see docs."),typeof f.isFixed<"u"&&c.warnOnce("Matter.Runner: runner.isFixed is now redundant, see docs."),(f.deltaMin||f.deltaMax)&&c.warnOnce("Matter.Runner: runner.deltaMin and runner.deltaMax were removed, see docs."),f.fps!==0&&c.warnOnce("Matter.Runner: runner.fps was replaced by runner.delta, see docs."))},n.stop=function(f){n._cancelNextFrame(f)},n._onNextFrame=function(f,d){if(typeof window<"u"&&window.requestAnimationFrame)f.frameRequestId=window.requestAnimationFrame(d);else throw new Error("Matter.Runner: missing required global window.requestAnimationFrame.");return f.frameRequestId},n._cancelNextFrame=function(f){if(typeof window<"u"&&window.cancelAnimationFrame)window.cancelAnimationFrame(f.frameRequestId);else throw new Error("Matter.Runner: missing required global window.cancelAnimationFrame.")};var u=function(f){for(var d=0,h=f.length,l=0;l<h;l+=1)d+=f[l];return d/h||0}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(8),a=r(0),c=a.deprecated;(function(){n.collides=function(u,f){return o.collides(u,f)},c(n,"collides","SAT.collides ➤ replaced by Collision.collides")})()}),(function(t,i,r){var n={};t.exports=n,r(1);var o=r(0);(function(){n.pathToVertices=function(a,c){typeof window<"u"&&!("SVGPathSeg"in window)&&o.warn("Svg.pathToVertices: SVGPathSeg not defined, a polyfill is required.");var u,f,d,h,l,m,g,p,v,A,b=[],T,x,y=0,S=0,E=0;c=c||15;var _=function(w,R,L){var H=L%2===1&&L>1;if(!v||w!=v.x||R!=v.y){v&&H?(T=v.x,x=v.y):(T=0,x=0);var U={x:T+w,y:x+R};(H||!v)&&(v=U),b.push(U),S=T+w,E=x+R}},M=function(w){var R=w.pathSegTypeAsLetter.toUpperCase();if(R!=="Z"){switch(R){case"M":case"L":case"T":case"C":case"S":case"Q":S=w.x,E=w.y;break;case"H":S=w.x;break;case"V":E=w.y;break}_(S,E,w.pathSegType)}};for(n._svgPathToAbsolute(a),d=a.getTotalLength(),m=[],u=0;u<a.pathSegList.numberOfItems;u+=1)m.push(a.pathSegList.getItem(u));for(g=m.concat();y<d;){if(A=a.getPathSegAtLength(y),l=m[A],l!=p){for(;g.length&&g[0]!=l;)M(g.shift());p=l}switch(l.pathSegTypeAsLetter.toUpperCase()){case"C":case"T":case"S":case"Q":case"A":h=a.getPointAtLength(y),_(h.x,h.y,0);break}y+=c}for(u=0,f=g.length;u<f;++u)M(g[u]);return b},n._svgPathToAbsolute=function(a){for(var c,u,f,d,h,l,m=a.pathSegList,g=0,p=0,v=m.numberOfItems,A=0;A<v;++A){var b=m.getItem(A),T=b.pathSegTypeAsLetter;if(/[MLHVCSQTA]/.test(T))"x"in b&&(g=b.x),"y"in b&&(p=b.y);else switch("x1"in b&&(f=g+b.x1),"x2"in b&&(h=g+b.x2),"y1"in b&&(d=p+b.y1),"y2"in b&&(l=p+b.y2),"x"in b&&(g+=b.x),"y"in b&&(p+=b.y),T){case"m":m.replaceItem(a.createSVGPathSegMovetoAbs(g,p),A);break;case"l":m.replaceItem(a.createSVGPathSegLinetoAbs(g,p),A);break;case"h":m.replaceItem(a.createSVGPathSegLinetoHorizontalAbs(g),A);break;case"v":m.replaceItem(a.createSVGPathSegLinetoVerticalAbs(p),A);break;case"c":m.replaceItem(a.createSVGPathSegCurvetoCubicAbs(g,p,f,d,h,l),A);break;case"s":m.replaceItem(a.createSVGPathSegCurvetoCubicSmoothAbs(g,p,h,l),A);break;case"q":m.replaceItem(a.createSVGPathSegCurvetoQuadraticAbs(g,p,f,d),A);break;case"t":m.replaceItem(a.createSVGPathSegCurvetoQuadraticSmoothAbs(g,p),A);break;case"a":m.replaceItem(a.createSVGPathSegArcAbs(g,p,b.r1,b.r2,b.angle,b.largeArcFlag,b.sweepFlag),A);break;case"z":case"Z":g=c,p=u;break}(T=="M"||T=="m")&&(c=g,u=p)}}})()}),(function(t,i,r){var n={};t.exports=n;var o=r(6);r(0),(function(){n.create=o.create,n.add=o.add,n.remove=o.remove,n.clear=o.clear,n.addComposite=o.addComposite,n.addBody=o.addBody,n.addConstraint=o.addConstraint})()})])})})($r)),$r.exports}var Wn=ag();const og=rg(Wn),{Bodies:gl,Composite:vl,Engine:lg}=og,Kn=580,ka=[{ammo:[2,1,1],towers:[[900,[[2,3]]]]},{ammo:[1,2,2],towers:[[962,[[3,4],[4,3]]]]},{ammo:[2,3,1],towers:[[725,[[2,3]]],[1010,[[4,4],[3,5]]]]},{ammo:[3,2,2,1],towers:[[704,[[5,4],[3,4]]],[1060,[[6,5],[4,5]]]]},{ammo:[2,3,1,3,2],towers:[[688,[[4,5]]],[1010,[[6,5],[5,4],[6,5]]]]}];function cg(s){const e=lg.create({positionIterations:10,velocityIterations:8}),t=[];vl.add(e.world,gl.rectangle(600,Kn+50,2400,100,{isStatic:!0}));function i(r,n,o,a,c,u=!1){const f=gl.rectangle(r,n,o,a,{friction:.65,frictionAir:.012});vl.add(e.world,f),t.push({body:f,hp:c,roof:u,start:n,fallen:!1})}for(const[r,n]of ka[s].towers){let o=Kn;n.forEach((a,c)=>{a.forEach((u,f)=>i(r+(f-.5)*140,o-35,70,70,u)),i(r,o-98,224,56,0,c===n.length-1),o-=126})}return{engine:e,blocks:t}}function fg({body:s,start:e}){return s.position.y>e+32||Math.abs(s.angle)>.3}const ug="/games/wobble-worlds/assets/breath-BGvU5wnl.webp",hg="/games/wobble-worlds/assets/valley-DwtrLu_T.webp",xc=new Image;xc.src=ug;const dg=[[11,0,395,381],[438,0,377,381],[842,0,409,383],[24,429,358,353],[414,529,424,147],[867,428,365,355],[15,805,381,417],[443,794,335,432],[829,883,422,248]],Vs={x:337,y:442};function pg(s,e,t){const i=document.createElement("canvas");i.style.cssText="position:absolute;inset:0;width:100%;height:100%;background:center / 100% 100% no-repeat url("+hg+")",document.body.insertBefore(i,document.querySelector("nav"));const r=i.getContext("2d"),{blocks:n,engine:o}=cg(s),a=ka[s].ammo.slice();let c=0,u,f,d,h=0,l=-10,m=0,g=0,p=!1,v=1,A=0,b=0;const T=[],x=[];function y(N,F,O,V,k){const[te,ie,Te,Ce]=dg[N];r.drawImage(xc,te,ie,Te,Ce,F-V/2,O-k/2,V,k)}function S(N,F,O,V,k="white"){r.font="1000 "+V+"px system-ui",r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.strokeStyle="#422044",r.lineWidth=V*.19,r.strokeText(String(N),F,O),r.fillStyle=k,r.fillText(String(N),F,O)}function E(N,F,O){r.save(),r.translate(N,F),r.scale(O,14);const V=r.createRadialGradient(0,0,0,0,0,1);V.addColorStop(0,"#32152488"),V.addColorStop(1,"#29162200"),r.fillStyle=V,r.fillRect(-1,-1,2,2),r.restore()}function _(N,F,O=!1){const V=O?["#ff3974","#27e2ff","#ffdb39","#ad67ff"]:["#ff6826","#ffce47","#fff7ad","#bb7032"];for(let k=0;k<32;k++)T.push({x:N,y:F,vx:Math.random()*490-245,vy:-Math.random()*480,life:.45+Math.random()*.42,size:3+Math.random()*8,color:V[k%4]})}function M(N){if(!d)return;const{x:F,y:O,power:V}=d;if(_(F,O),e(120,32),e(680,94,.045),N.hp&&(N.hp-=V,N.hp<=0)){_(F,O),Wn.Composite.remove(o.world,N.body),n.splice(n.indexOf(N),1),N.hp<0?d.power=-N.hp:d=void 0;return}Wn.Body.setVelocity(N.body,{x:1.6,y:-.45}),d=void 0}function w(N){if(h+=N,d){d.x+=d.vx*N,d.y+=d.vy*N+450*N*N,d.vy+=900*N;const F=n.find(O=>Wn.Query.point([O.body],d).length);F?M(F):(d.y>=Kn||d.x>1230)&&(_(d.x,d.y),e(155,47),d=void 0),d||(m=h+1.35)}Wn.Engine.update(o,N*1e3);for(const F of n)if(F.roof&&!F.fallen&&fg(F)){F.fallen=!0;const{x:O,y:V}=F.body.position;_(O,V,!0),x.push({x:O,y:V-70,age:0}),e(520,1150),e(720,1400,.14)}for(const F of x)F.age+=N;for(const F of T)F.x+=F.vx*N,F.y+=F.vy*N,F.vy+=900*N,F.life-=N;!g&&!d&&(p=n.every(F=>!F.roof||F.fallen),(p||!a.length&&h>m+.7)&&(f=u=void 0,g=h,p?[392,494,587,784].forEach((F,O)=>e(F,F,.12*O)):e(330,145)))}const R=N=>600+(N-(a.length-1)/2)*110;function L(N){return{x:(N.clientX-A)/v,y:(N.clientY-b)/v}}i.onpointerdown=N=>{if(!N.isPrimary||d)return;const F=L(N);if(g){h>g+.75&&Math.abs(F.x-600)<170&&Math.abs(F.y-342)<52&&t(p&&s===4?-1:0,p?s+1:s);return}if(!a.length)return;const O=a.findIndex((V,k)=>Math.hypot(F.x-R(k),F.y-639)<53);if(O>=0){c=O,e(420,650);return}h<m-.65||(i.setPointerCapture(N.pointerId),f=F,u=void 0)},i.onpointermove=N=>{if(!f||!N.isPrimary)return;const F=L(N),O=f.x-F.x,V=f.y-F.y;u=O>12?{x:Math.min(1120,O*5+260),y:Math.max(-910,Math.min(365,V*5))}:void 0},i.onpointercancel=()=>{f=u=void 0},i.onpointerup=N=>{N.isPrimary&&(u&&!g&&(d={...Vs,vx:u.x,vy:u.y,power:a.splice(c,1)[0]},l=h,c=0,e(110,680),e(230,52,.07)),f=u=void 0)};function H(){const N=Math.min(devicePixelRatio,2);(i.width!==Math.round(innerWidth*N)||i.height!==Math.round(innerHeight*N))&&(i.width=Math.round(innerWidth*N),i.height=Math.round(innerHeight*N)),v=Math.min(innerWidth/1200,innerHeight/700),A=(innerWidth-1200*v)/2,b=(innerHeight-700*v)*.83,r.setTransform(v*N,0,0,v*N,A*N,b*N),r.clearRect(-A/v,-b/v,innerWidth/v,innerHeight/v);for(const[O]of ka[s].towers)E(O,Kn,170);E(219,Kn,148);const F=h-l<.39;y(F?2:u?1:0,219,461+Math.sin(h*4)*2,245,242);for(const O of n){const{position:V,angle:k}=O.body;r.save(),r.translate(V.x,V.y),r.rotate(k),O.hp?(y(3,0,0,72,72),S(O.hp,0,1,37)):(O.roof&&!O.fallen&&(y(6,-36,-98,142,146),y(7,63,-74-Math.abs(Math.sin(h*4))*6,78,101)),y(4,0,0,229,60)),r.restore()}for(const{x:O,y:V,age:k}of x){k<1.6&&(r.save(),r.translate(O-42-190*k,V-470*k+540*k*k),r.rotate(-k*6),y(6,0,0,142,146),r.restore());const te=O+k*250,ie=Math.min(Kn-45,V-430*k+565*k*k)-Math.abs(Math.sin(k*12))*15;y(7,te,ie,75,97)}if(u)for(let O=1;O<=264;O++){const V=O/120,k=Vs.x+u.x*V,te=Vs.y+u.y*V+450*V*V;if(te>Kn||k>1200)break;const ie=n.find(Te=>Wn.Query.point([Te.body],{x:k,y:te}).length);if(!(!ie&&O%4!==0)&&(r.beginPath(),r.arc(k,te,ie?11:5,0,Math.PI*2),r.fillStyle="white",r.fill(),r.strokeStyle="#4b3159aa",r.lineWidth=2,r.stroke(),ie)){const Te=a[c];if(ie.hp){const Ce=Math.max(Te,ie.hp),Y=Math.min(Te,ie.hp);S(`${Ce} − ${Y} = ${Ce-Y}`,k-90,te-72,30,"#ffec82")}break}}d&&(r.save(),r.translate(d.x,d.y),r.rotate(Math.atan2(d.vy,d.vx)),y(8,-18,0,105,63),r.restore(),S(d.power,d.x,d.y,27));for(let O=T.length-1;O>=0;O--){const V=T[O];if(V.life<0){T.splice(O,1);continue}r.save(),r.translate(V.x,V.y),r.rotate(V.life*12),r.fillStyle=V.color,r.fillRect(0,0,V.size,V.size*1.35),r.restore()}if(S("Topple the flags!",600,(innerHeight*.06-b)/v,36),l<0&&!u){const O=["Pull back to breathe fire","Tap a fireball to choose","Try both towers","Pull down for a high arc",""][s];S(O,285,309,27)}a.forEach((O,V)=>{const k=R(V);r.beginPath(),r.arc(k,639,44,0,Math.PI*2),r.fillStyle=V===c?"#ffcd49":"#482044c9",r.fill(),r.strokeStyle=V===c?"#fffbd9":"#ffdea6",r.lineWidth=V===c?6:3,r.stroke(),y(8,k-5,637,85,54),S(O,k+4,640,35)}),g&&h>g+.75&&(p&&S(a.length?a.length+" left!":"All clear!",600,253,36,"#ffec82"),r.fillStyle="#54284b",r.beginPath(),r.roundRect(430,300,340,90,44),r.fill(),r.fillStyle="#ffcb42",r.beginPath(),r.roundRect(430,292,340,90,44),r.fill(),S(p?s===4?"Islands  ★":"Next castle  ›":"Try again  ↻",600,338,36))}let U=performance.now(),z=0;return{frame(N){for(z+=Math.min(.08,(N-U)/1e3),U=N;z>=1/120;)w(1/120),z-=1/120;H()},stop(){i.remove(),Wn.Engine.clear(o)}}}var Pe=(s=>(s[s.Engine=0]="Engine",s[s.Fuel=1]="Fuel",s[s.Booster=2]="Booster",s[s.Fin=3]="Fin",s[s.Pip=4]="Pip",s[s.Pop=5]="Pop",s[s.Cargo=6]="Cargo",s[s.Balloon=7]="Balloon",s[s.Envelope=8]="Envelope",s[s.Heat=9]="Heat",s[s.Rotor=10]="Rotor",s[s.Skids=11]="Skids",s[s.Prop=12]="Prop",s[s.Wheels=13]="Wheels",s[s.Wing=14]="Wing",s[s.Blimp=15]="Blimp",s[s.Fan=16]="Fan",s[s.Jet=17]="Jet",s[s.Sweep=18]="Sweep",s[s.Ring=19]="Ring",s[s.Cell=20]="Cell",s[s.Solar=21]="Solar",s[s.Crystal=22]="Crystal",s[s.Heart=23]="Heart",s[s.Bear=24]="Bear",s[s.Flag=25]="Flag",s[s.Gift=26]="Gift",s[s.Elephant=27]="Elephant",s[s.Satellite=28]="Satellite",s[s.Legs=29]="Legs",s[s.Hook=30]="Hook",s[s.Alien=31]="Alien",s))(Pe||{});const{Engine:An,Fuel:$n,Booster:nr,Fin:Gs,Pip:ln,Pop:cn,Cargo:Ws,Balloon:mg,Envelope:Va,Heat:ts,Rotor:xl,Skids:_l,Prop:Xs,Wheels:Vr,Wing:$i,Blimp:Ml,Fan:Sl,Jet:yl,Sweep:Zi,Ring:El,Cell:Ji,Solar:Ys,Crystal:Tl,Heart:kn,Bear:ji,Flag:Kt,Gift:Al,Elephant:bl,Satellite:Gr,Legs:wl,Hook:Ei,Alien:qs}=Pe;function Je(s,e=0,t=0){return{pic:s,lift:e,weight:t}}const Xn=[Je(1,5),Je(2),Je(3,4),Je(4),Je(5,0,2),Je(6,0,3),Je(15,0,4),Je(32,2),Je(33,5),Je(34,2),Je(35,4),Je(36),Je(37,5),Je(38),Je(39,2),Je(40,8),Je(41,3),Je(42,5),Je(43,2),Je(44,6),Je(45,2),Je(46,4),Je(47,8),Je(28),Je(29,0,1),Je(30),Je(31,0,2),Je(53,0,8),Je(55,0,4),Je(56),Je(61),Je(58,0,2)];function It(s,e,t,i,r){return{name:s,goal:e,target:t,tray:i,bring:r}}const Qn=[It("Balloon chair",48,6,[mg,ji,ln,kn,Kt],[]),It("Hot-air balloon",8,7,[Va,ts,ln,ji,Kt,kn],[Va,ts,ln]),It("Bunny rescue",49,8,[xl,_l,Ei,cn,kn,Kt],[xl,_l,Ei]),It("Across the sea",51,9,[Xs,$i,Vr,ln,Kt,ji],[$i,$i,Xs,Vr]),It("Toy delivery",52,8,[Xs,$i,Ws,Al,ji,Vr,kn],[$i,Ws,Al,ji]),It("Elephant airlift",59,10,[Ml,Sl,bl,Ei,Kt,cn],[Ml,Sl,Ei,bl]),It("Rainbow race",9,14,[yl,Zi,cn,Vr,kn,Kt],[Zi,Zi,yl,cn]),It("Moon rocket",10,17,[An,$n,nr,Gs,ln,Kt,cn],[An,$n,Gs,ln,Kt]),It("Alien rescue",54,16,[El,Ji,Ei,cn,kn,qs],[El,Ji,Ji,Ei,cn]),It("Satellite launch",55,20,[nr,$n,An,Gr,Gs,ln,Ws],[nr,nr,$n,An,Gr]),It("Saturn explorer",12,22,[An,Ys,wl,$n,ln,cn,Kt],[Ys,Ys,wl,ln,cn]),It("Galaxy portal",57,27,[Tl,Ji,Zi,qs,Gr,kn,Kt],[Tl,Ji,Zi,qs,Gr])],Ht=Qn.length,gg=4;function Rl(s,e){return s.filter(t=>t.col===e).length}function vg(s,e,t){const r=([2,3].includes(e)?[-1,1,-2,2,0]:[0,-1,1,-2,2]).filter(a=>Rl(s,a)<gg);if(!r.length)return;const n=s.reduce((a,c)=>a+c.col,0);r[0]!==0&&n!==0&&r.sort((a,c)=>Math.abs(a+n)-Math.abs(c+n));const o=t===void 0?r[0]:r.sort((a,c)=>Math.abs(a-t)-Math.abs(c-t))[0];s.push({kind:e,col:o,row:Rl(s,o)})}function xg(s,e){s.splice(s.indexOf(e),1);for(const t of s)t.col===e.col&&t.row>e.row&&t.row--}function Cl(s,e){const t=Qn[e],i=t?.bring.slice()??[];let r=0,n=0;const o=d=>s.filter(h=>h.kind===d).length;for(const{kind:d}of s){const h=Xn[d];r+=h.lift,n+=h.weight;const l=i.indexOf(d);l>=0&&i.splice(l,1)}o(Va)||(r-=o(ts)*2),(o(An)||o(nr))&&(r+=o($n)*4);const a=Math.max(0,r-n),c=t?.target??20,u=!!t&&!i.length&&a>=c,f=i[0]??(e===1?ts:e===9?An:e===10&&o(An)>1?$n:t?.tray[0]);return{power:a,weight:n,target:c,missing:i,arrived:u,hint:f}}const _g="/games/wobble-worlds/assets/cabins-BIaOg-v-.webp",Mg="/games/wobble-worlds/assets/flyParts-ph4pOvUx.webp",Sg="/games/wobble-worlds/assets/flyWorlds-BoRRxonU.webp",yg="/games/wobble-worlds/assets/spaceToys-Bbk_fBCz.webp",Eg="/games/wobble-worlds/assets/factory-DmrNfF22.webp",Tg="/games/wobble-worlds/assets/voyage-B9CtCihI.webp";function Pi(s){const e=new Image;return e.src=s,e}const Ag=Pi(yg),Pl=Pi(Eg),Dl=Pi(Tg),Ks=[[23,17,161,164],[179,12,315,168],[346,15,464,166],[511,8,603,171],[22,175,158,318],[174,171,316,315],[331,174,478,315],[503,174,605,318],[10,336,159,447],[160,331,328,456],[330,319,472,463],[481,318,628,459],[1,467,177,605],[176,460,327,609],[327,463,474,608],[481,472,621,602],[11,10,149,154],[174,8,302,151],[324,25,477,141],[483,35,639,131],[2,173,153,287],[164,182,316,292],[318,185,481,272],[505,154,618,299],[4,319,155,438],[176,299,301,453],[321,296,470,445],[478,316,638,430],[9,464,151,593],[175,458,303,602],[331,458,470,598],[487,458,631,599],[23,11,136,153],[169,8,311,154],[335,10,460,153],[475,54,640,123],[0,194,160,287],[163,161,317,301],[322,192,474,292],[476,188,640,288],[0,350,160,443],[170,321,312,467],[316,342,476,454],[476,343,640,452],[1,522,159,602],[186,480,293,634],[316,502,479,609],[505,478,609,636],[6,0,157,155],[190,0,304,155],[322,22,475,147],[478,0,638,157],[1,157,159,312],[160,166,320,305],[326,156,476,313],[474,165,640,293],[1,330,160,452],[164,312,318,468],[318,317,475,463],[477,321,640,457],[4,476,155,625],[174,466,306,628],[313,486,478,610],[478,486,640,624]],bg=[Ag,Pi(_g),Pi(Mg),Pi(Sg)],zt=(s,e=0,t=1)=>Math.max(e,Math.min(t,s));function ir(s,e){try{return JSON.parse(localStorage.getItem("wobble."+s)??"null")??e}catch{return e}}function Qi(s,e){try{localStorage.setItem("wobble."+s,JSON.stringify(e))}catch{}}function wg(){const s=ir("flight",0);return Qn[s]||s===Ht?s:0}function Rg(s,e,t){const i=s===Ht,r=Qn[s],n=i?"crazy":"machine"+s;let o=ir("flown",0);const a=ir(n,{base:i?0:s,ship:[]}),{ship:c}=a;let u=a.base;const f=["ship","sandbox"].map(le=>({base:7,ship:ir(le,[])})).filter(le=>le.ship.length),d=ir("favorites",f);function h(){return d.findIndex(le=>JSON.stringify(le)===JSON.stringify(a))}Qi("flight",s);const l=Qn.slice(0,o+1),m=r?.tray??[...new Set([...l.flatMap(le=>le.tray),...f.length?Qn[7].tray:[],...c.map(le=>le.kind)])],g=Math.ceil(m.length/7);let p=0,v=!1,A=0,b=-1,T=!1,x=1,y=0,S=0,E=0;const _=()=>m.slice(p*7,p*7+7),M=le=>(g>1?547:600)+(le-(_().length-1)/2)*Math.min(178,(g>1?990:1060)/_().length),w=document.createElement("canvas");w.style.cssText="position:absolute;inset:0;width:100%;height:100%",document.body.insertBefore(w,document.querySelector("nav"));const R=w.getContext("2d");let L=Cl(c,s);function H(){T=!1,E=A,L=Cl(c,s),Qi(n,a)}let U;function z(le){return{x:(le.clientX-y)/x,y:(le.clientY-S)/x}}const N=[];w.onpointerdown=le=>{if(!le.isPrimary||U)return;const D=z(le),ne=(ee,He,xe=50,Fe=50)=>Math.abs(ee-D.x)<xe&&Math.abs(He-D.y)<Fe;if(v){Q(D);return}if(b>=0){if(!T)return;L.arrived&&ne(763,641,145)?t(3,s+1):ne(L.arrived?440:600,641,145)&&(b=-1,e(580,310));return}if(ne(188,180,69)){const ee=h();ee>=0?d.splice(ee,1):d.unshift(structuredClone(a)),Qi("favorites",d),e(460,ee>=0?230:940);return}if(i&&ne(1010,260,116,94)){u=a.base=(u+1)%l.length,H();return}if(ne(975,44,86)){v=!0;return}if(ne(1010,505,135)){b=A,T=!1,e(300,600),e(460,900,.16);for(let ee=0;ee<8;ee++)e(u<2?320+ee*52:68+ee*10,u<2?540+ee*54:50,.3+ee*.09);return}if(ne(190,505,103)){c.length=0,H(),e(400,110);return}if(g>1&&ne(1140,669,58,70)){p=(p+1)%g;return}const he=N.slice().reverse().find(ee=>ne(ee.x,ee.y,ee.w/2,ee.h/2))?.piece,ue=he?.kind??_().find((ee,He)=>ne(M(He),667,72,72));ue!==void 0&&(U={kind:ue,source:he,start:D,pos:D},w.setPointerCapture(le.pointerId))},w.onpointermove=le=>{le.isPrimary&&U&&(U.pos=z(le))},w.onpointercancel=()=>{U=void 0},w.onpointerup=le=>{if(!U||!le.isPrimary)return;const{kind:D,start:ne,source:he}=U,ue=z(le);U=void 0;const ee=Math.hypot(ne.x-ue.x,ne.y-ue.y)<27;he&&xg(c,he),(ee?!he:ue.y<590)&&vg(c,D,ee?void 0:zt(Math.round((ue.x-600)/100),-2,2)),H(),e(he?550:420,he?250:790)};function F(le,D,ne,he,ue,ee=!1){const He=bg[Math.floor(le/16)];if(!He.naturalWidth)return;const[xe,Fe,Qe,We]=Ks[le],I=He.naturalWidth/640,C=ue??he*(We-Fe)/(Qe-xe);R.save(),R.translate(D,ne),ee&&R.scale(-1,1),R.drawImage(He,xe*I,Fe*I,(Qe-xe)*I,(We-Fe)*I,-he/2,-C/2,he,C),R.restore()}function O(le,D,ne,he,ue="#233458eb",ee=24){R.fillStyle=ue,R.beginPath(),R.roundRect(le-ne/2,D-he/2,ne,he,ee),R.fill()}function V(le,D,ne,he,ue="white"){R.font="1000 "+he+"px system-ui",R.textAlign="center",R.textBaseline="middle",R.strokeStyle="#342044",R.lineWidth=he*.17,R.lineJoin="round",R.strokeText(String(le),D,ne),R.fillStyle=ue,R.fillText(String(le),D,ne)}function k(le,D,ne,he,ue=!1){O(D,ne+8,he,80,ue?"#93243c":"#ac5229",42),O(D,ne,he,80,ue?"#ff3e42":"#ffc644",42),O(D,ne-30,he-74,6,"#ffffff82"),V(le,D,ne,ue?36:29)}function te(le){le.naturalWidth&&R.drawImage(le,-y/x,-S/x,innerWidth/x,innerHeight/x)}function ie(le,D,ne,he){const[ue,ee,He,xe]=Ks[le];F(le,D,ne,he*Math.min(1,(He-ue)/(xe-ee)))}function Te(le,D,ne,he=0,ue=!1,ee=0){const He=[Pe.Balloon,Pe.Envelope,Pe.Blimp],xe=[Pe.Rotor,Pe.Heat],Fe=[Pe.Skids,Pe.Hook,Pe.Wheels,Pe.Legs,Pe.Ring],Qe=de=>He.includes(de)?0:xe.includes(de)?1:Fe.includes(de)?2:3,We=[0,1,2,3].map(de=>c.filter(B=>Qe(B.kind)===de).sort((B,J)=>B.col-J.col)),I=We[0].some(de=>de.kind!==Pe.Balloon),C=We[0].length,X=We[1].length,j=u<2?164:[7,9,10].includes(u)?158:258,oe=C?104:X?46:0;R.save(),R.translate(le,D),R.rotate(he),R.scale(ne,ne),R.translate(0,oe);function Z(de,B,J,ae){for(const[ge,fe]of[["#864120",23],["#ffbf3e",14],["#ffdf78",5]])R.strokeStyle=ge,R.lineWidth=fe,R.beginPath(),R.moveTo(de,B),R.lineTo(J,ae),R.stroke()}function Ae(de,B,J,ae){R.strokeStyle="#744529",R.lineWidth=5,R.beginPath(),R.moveTo(de,B),R.lineTo(J,ae),R.stroke()}function ce(de,B,J,ae){const ge=de.kind,fe=Xn[ge].pic;if(ue&&L.arrived&&(u===4&&[Pe.Gift,Pe.Bear].includes(ge)||u===9&&ge===Pe.Satellite||u===11&&ge===Pe.Satellite)&&ee>.67)return;ue&&ge===Pe.Booster&&u===9&&(J+=zt((ee-.45)*3)**2*1050),ue&&[Pe.Booster,Pe.Engine].includes(ge)&&(![7,9].includes(u)||de.row===0)&&F(7,B,J+ae*.94,53,90+Math.sin(50*A)*18),ue&&[Pe.Jet,Pe.Crystal,Pe.Ring].includes(ge)&&(R.save(),R.shadowBlur=34,R.shadowColor="#9afaff",F(fe,B,J,ae),R.restore());const[re,Ie,Ve,tt]=Ks[fe],$e=ae*(tt-Ie)/(Ve-re);ue||N.push({piece:de,x:le+B*ne,y:D+(J+oe)*ne,w:ae*ne,h:$e*ne}),R.save(),R.translate(B,J),ue&&[Pe.Prop,Pe.Fan].includes(ge)&&R.rotate(A*20),ge===Pe.Rotor&&R.scale(.15+.85*Math.abs(Math.cos(A*(ue?24:3))),1),F(fe,0,0,ae,$e,[Pe.Wing,Pe.Sweep,Pe.Fin,Pe.Solar].includes(ge)&&B>0),R.restore()}if([7,9].includes(u)&&!C&&!X&&!We[2].length){const de=c.filter(J=>J.col===0).length,B=15+de*39;for(const J of c){const ae=J.col*95,ge=B-J.row*78;u===9&&ue&&J.kind===Pe.Booster&&ee>.47||((J.col===0||J.row>0)&&Z(ae,ge,ae,ge+(J.col===0?-78:78)),J.col!==0&&Z(0,B-Math.min(de,J.row)*78,ae,ge))}F(16+u,0,B-de*78-12,90);for(const J of c)ce(J,J.col*95,B-J.row*78,J.kind===Pe.Booster?55:80);R.restore();return}We[0].forEach((de,B)=>{const J=Math.min(6,C),ae=Math.floor(B/6),ge=Math.min(J,C-ae*6),fe=(B%6-(ge-1)/2)*Math.min(125,475/J)+Math.sin(A*2+B)*6,re=-215-ae*67+Math.abs(fe)*.12+(C>6?34:0);Ae(-43,-40,fe,re),Ae(43,-40,fe,re),ce(de,fe,re,Math.min(I?192:116,560/J,C>6?88:200))}),We[1].forEach((de,B)=>{const J=de.kind===Pe.Rotor,ae=(B-(X-1)/2)*Math.min(189,475/X);Z(0,-38,ae,-114),ce(de,ae,J?-123:-115,J?Math.min(294,560/X):72)});const Re=We[2],Le=We[3].filter(de=>[Pe.Prop,Pe.Wing,Pe.Sweep,Pe.Fan,Pe.Jet,Pe.Engine,Pe.Crystal,Pe.Solar,Pe.Booster].includes(de.kind)),pe=We[3].filter(de=>!Le.includes(de)),se=Le.filter(de=>[Pe.Sweep,Pe.Wing,Pe.Solar].includes(de.kind)),be=Le.filter(de=>!se.includes(de)),Ee=Math.min(148,470/Re.length);if(Re.length){Z(0,0,0,84);const de=Ee*(Re.length-1)/2;Z(-de,84,de,84)}const _e=Math.min(106,440/be.length);be.forEach((de,B)=>{if(be.length===1&&[Pe.Prop,Pe.Fan].includes(de.kind))return;const J=(B-(be.length-1)/2)*_e,ae=de.kind===Pe.Prop?-54:73;Z(0,0,J,ae)}),F(16+u,0,0,j,void 0,[2,3,4,6,11].includes(u)),Re.forEach((de,B)=>{const J=(B-(Re.length-1)/2)*Ee;ce(de,J,84,de.kind===Pe.Hook?72:Math.min(182,480/Re.length))}),se.forEach((de,B)=>{const J=B%2?1:-1;ce(de,J*(99+Math.min(2,Math.floor(B/2))*40),37-Math.floor(B/2)*Math.min(67,360/se.length),133)}),be.forEach((de,B)=>{const J=be.length,ae=de.kind,ge=ae===Pe.Prop?124:ae===Pe.Fan?-126:0,fe=_e;J===1&&ge?ce(de,ge,0,110):ce(de,(B-(J-1)/2)*fe,ae===Pe.Prop?-54:73,fe*(ae===Pe.Engine||ae===Pe.Crystal?.72:1))}),pe.forEach((de,B)=>{const J=Math.min(5,pe.length),ae=(B%5-(J-1)/2)*84,ge=4-Math.floor(B/5)*76;(Math.abs(ae)>115||ge<-90)&&Ae(0,0,ae,ge),ce(de,ae,ge,de.kind===Pe.Elephant?125:81)}),R.restore()}let Ce=0;function Y(){return[...Qn.map((D,ne)=>({x:215+ne%4*175,y:185+Math.floor(ne/4)*176,i:ne})),{x:951,y:173,i:Ht}]}function Q(le){const D=(ne,he,ue,ee)=>Math.abs(ne-le.x)<ue&&Math.abs(he-le.y)<ee;for(const{x:ne,y:he,i:ue}of Y())if(D(ne,he,ue===Ht?134:80,79)){ue<=o||ue===Ht?t(3,ue):e(490,320);return}if(D(953,615,124,39)&&d.length>4){Ce=(Ce+1)%Math.ceil(d.length/4);return}for(let ne=0;ne<4;ne++){const he=d[ne+Ce*4];if(he&&D(882+ne%2*137,365+Math.floor(ne/2)*139,65,66)){Qi("crazy",he),t(3,Ht);return}}v=!1}function ve(){O(600,375,2400,1800,"#1d1b3dc9"),O(600,375,1040,616,"#24365b",50),V("×",1080,99,40);for(const{x:le,y:D,i:ne}of Y()){const he=ne>o&&ne!==Ht;R.globalAlpha=he?.45:1,O(le,D,ne===Ht?268:156,148,ne===s?"#ffcd49":"#fff1c8"),ne===Ht?(ie(47,le-52,D-16,82),ie(32,le+46,D-17,83),V("Crazy Workshop",le,D+46,24)):(ie(16+ne,le,D,124),V(ne+1,le-54,D-50,25),ne<o&&ie(60,le+53,D+47,49)),R.globalAlpha=1}V("Favorites",950,278,27,"#ffbfc3"),d.slice(Ce*4,Ce*4+4).forEach((le,D)=>{const ne=882+D%2*137,he=365+Math.floor(D/2)*139;O(ne,he,126,126,"#ace7ff"),ie(16+le.base,ne,he-11,91),le.ship.slice(0,4).forEach((ue,ee)=>ie(Xn[ue.kind].pic,ne-43+ee*29,he+42,30))}),d.length||ie(28,950,427,100),d.length>4&&V("More  ›",953,615,28)}function we(){if(v){ve();return}if(N.length=0,O(188,180,120,105,h()>=0?"#ffc943":"#233458eb"),ie(28,188,177,76),V(h()>=0?"✓":"+",227,206,33),i&&(O(1010,260,223,174),ie(16+u,988,260,134),V("›",1090,260,52)),Te(600,331,1+.04*Math.max(0,1-(A-E)*5)),k("Clear",190,505,184),k("Launch!",1010,505,260,!0),O(982,44,157,64),V("Trips ▾",982,44,28),V(r?.name??"Crazy Workshop",600,45,36,"#ffec85"),r){O(1010,256,224,266),ie(r.goal,1010,203,134),O(1010,296,184,22,"#14223d");const le=180*zt(L.power/L.target);le&&O(920+le/2,296,le,18,"#8df059"),r.bring.forEach((D,ne)=>{const he=1010+(ne-(r.bring.length-1)/2)*Math.min(58,200/r.bring.length),ue=c.filter(ee=>ee.kind===D).length>r.bring.slice(0,ne).filter(ee=>ee===D).length;O(he,347,49,49,ue?"#83ef81":"#fff3d8",14),ie(Xn[D].pic,he,347,42)}),L.arrived&&ie(60,1095,134,74)}_().forEach((le,D)=>{const ne=M(D),he=!L.arrived&&L.hint===le&&(s<3||T||Math.floor(A-E)>10);O(ne,674,135,130,"#743826"),O(ne,666,135,130,he?"#ffd43c":"#fff2cd"),he&&O(ne,666,121,116,"#fff9cb"),ie(Xn[le].pic,ne,664,101+(he?Math.sin(A*5)*7:0));const ue=c.filter(ee=>ee.kind===le).length;ue&&V(ue,ne+46,711,29)}),g>1&&k("›",1140,665,92),U&&ie(Xn[U.kind].pic,U.pos.x,U.pos.y,113)}function ye(le){const D=L.arrived,ne=L.power/L.target,he=ne?zt(3.2/Math.sqrt(Math.max(1,ne)),1.45,3.2):1.15,ue=zt(le/he),ee=ue*ue*(3-2*ue),He=le-he,xe=i||D?1:zt(ne,.08,.78),Fe=zt(ne)*ee,Qe=innerWidth/x,We=innerHeight/x,I=Math.max(We*1.8,Qe*1.5);Dl.naturalWidth&&R.drawImage(Dl,-y/x,-S/x-(I-We)*(1-Fe*(i?.99:u<7?.22:.88)),Qe,I),R.save(),R.globalAlpha=1-zt(Fe*6),te(Pl),R.restore();const C=Math.sin(ue*Math.PI),X=(...se)=>c.some(be=>se.includes(be.kind)),j=i?X(Pe.Wing,Pe.Sweep,Pe.Jet,Pe.Prop):[3,4,5,6,11].includes(u),oe=i?X(Pe.Engine,Pe.Booster,Pe.Crystal):[7,9,10].includes(u),Z=j?600-357*C*xe+64*ee:oe?600:600-240*C*xe+60*ee,Ae=340-84*Fe-(oe?48:j?53:87)*C*(.28+.72*xe)+Math.sin(A*4)*10;if(j)for(let se=0;se<5;se++)F(8,(se*351+1800-ee*1720)%1750-240,410+se*43,190);if(oe)for(let se=0;se<7;se++)ie(60,110+se*164,(se*189+ee*1300)%950-110,49);const ce=960+(1-ee*xe)*550;if(i)ie(8,ce,395,222);else if(u===0){F(48,ce-350,540,290);for(let se=0;se<3;se++)F(62,ce-580+se*209,385-se*56-(ne>=3?ee**6*520:0),84)}else if(u===2||u===8){F(u===2?50:54,ce,493,263);const se=c.filter(_e=>[Pe.Skids,Pe.Hook,Pe.Ring].includes(_e.kind)).sort((_e,de)=>_e.col-de.col),be=(se.findIndex(_e=>_e.kind===Pe.Hook)-(se.length-1)/2)*Math.min(148,470/se.length),Ee=D?zt((ue-.73)*4):0;F(u===2?49:58,ce+(Z+.86*be-ce)*Ee,328+(Ae+(u===2?169:129)-328)*Ee-Math.sin(Ee*Math.PI)*56,94)}else u===9||u===11?(F(u===9?10:57,ce,u===9?414:252,242),u===11&&D&&He>0&&ie(13,ce,252,zt(He*2)*224)):r&&F(r.goal,ce,[3,4,5].includes(u)?422:243,235);if(D&&[4,9,11].includes(u)&&ee>.67){const se=(ee-.67)/.33,be=Z+(960-Z)*se,Ee=Ae+((u===4?309:147)-Ae)*se-96*Math.sin(se*Math.PI);u===4?(ie(29,be-41,Ee,83),ie(31,be+41,Ee,83)):ie(55,be,Ee,125)}const Re=c.reduce((se,be)=>se+be.col,0),Le=j?-.24*Math.sin(2*ue*Math.PI):Math.sin(A*(u<2?3:8))*(ne<1?.23:.07),pe=i&&Math.abs(Re)>2?ee*Math.PI*2:zt(Re,-3,3)*.06*C;if(Te(Z,Ae,oe?.74:.86,Le+pe,!0,ee),!(He<0)){if(T||(T=!0,D&&s>=o&&(o=s+1,Qi("flown",o)),(D?[392,494,587,784]:[440,330]).forEach((se,be)=>e(se,se,.11*be))),D){for(let se=0;se<48;se++){const be=se*2.4,Ee=120+se%7*54;ie(60,600+Math.cos(be)*Ee,290+Math.sin(be)*Ee+He*310,18+se%24)}V(r.name+"!",600,539,44,"#ffec85")}else L.hint!==void 0&&(O(600,514,152,91),V("+",565,514,46),ie(Xn[L.hint].pic,626,514,77));k("↻  Build again",D?440:600,641,278),D&&k(s===Ht-1?"Workshop ›":"Next trip ›",763,641,280),D&&ie(s===Ht-1?47:17+s,781,592,64)}}let Ne=performance.now();return{frame(le){const D=Math.min(.09,(le-Ne)/1e3);Ne=le,A+=D;const ne=Math.min(2,devicePixelRatio);(w.width!==Math.round(innerWidth*ne)||w.height!==Math.round(innerHeight*ne))&&(w.width=Math.round(innerWidth*ne),w.height=Math.round(innerHeight*ne)),x=Math.min(innerWidth/1200,innerHeight/750),y=(innerWidth-1200*x)/2,S=(innerHeight-750*x)/2,R.setTransform(x*ne,0,0,x*ne,y*ne,S*ne),b<0?(te(Pl),we()):ye(A-b)},stop(){w.remove()}}}let bn;const Ni=new Bm({antialias:!0,alpha:!0}),ro=Ni.domElement;document.body.prepend(ro);function _c(){Ni.setPixelRatio(Math.min(devicePixelRatio,2)),Ni.setSize(innerWidth,innerHeight)}_c();window.onresize=_c;const rr=document.querySelector("header"),ss=document.querySelector("nav"),$s=document.querySelector("footer");window.self!==window.top&&(ss.style.left="108px");let Zn;function Zr(s,e,t=0){if(!Zn)return;const i=Zn.createOscillator(),r=Zn.createGain(),n=Zn.currentTime+t;i.type="triangle",i.frequency.setValueAtTime(s,n),i.frequency.exponentialRampToValueAtTime(e,n+.19),r.gain.setValueAtTime(.14,n),r.gain.exponentialRampToValueAtTime(.001,n+.31),i.connect(r).connect(Zn.destination),i.start(n),i.stop(n+.32)}let so=-1,Mc=0,Ga=!1,ao;function ei(s,e=s===1?ng():s===2?Zm():s===3?wg():0){if(bn?.stop(),bn=void 0,ro.style.visibility=s>=0&&s!==2?"hidden":"visible",so=s,Mc=e,Ga=!1,ao=void 0,rr.hidden=s>=0,ss.hidden=s<0,$s.replaceChildren(),$s.classList.toggle("top",s<3),s<0){document.body.style.background="",rr.style.transform="";return}if(s===3){bn=Rg(e,Zr,ei);return}const t=[5,Ci.length,Ri.length][s];for(let i=0;i<t;i++){const r=document.createElement("i");i<=e&&(r.style.background="#ffce31"),$s.append(r)}if(s===0||s===1){bn=(s===0?pg:ig)(e,Zr,ei);return}if(s===2){bn=Jm(e,Zr,ei,Ni);return}}ss.children[0].addEventListener("click",()=>ei(-1));ss.children[1].addEventListener("click",()=>ei(so,Mc));ro.onpointerdown=s=>{if(!(bn||Ga||!s.isPrimary)&&(Zn??=new AudioContext,Zn.resume(),so<0)){const e=rr.getBoundingClientRect(),t=(s.clientX-e.left)/e.width,i=(s.clientY-e.top)/e.height;if(i<.15||i>1||t<.06||t>.94)return;const r=(t>.5?1:0)+(i>.53?2:0);rr.style.transformOrigin=t*100+"% "+i*100+"%",Ga=!0,Zr(250,780);const n=performance.now();ao=o=>{const a=Math.min(1,(o-n)/400)**2;rr.style.transform="scale("+(1+a*1.25)+")",a===1&&ei(r)}}};ei(-1);Ni.setAnimationLoop(()=>{const s=performance.now();bn?bn.frame(s):(Ni.clear(),ao?.(s))});
