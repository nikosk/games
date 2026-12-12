(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const n of r)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const n={};return r.integrity&&(n.integrity=r.integrity),r.referrerPolicy&&(n.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?n.credentials="include":r.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(r){if(r.ep)return;r.ep=!0;const n=t(r);fetch(r.href,n)}})();const vi=[{frogs:[[300,380,4],[620,380,6],[805,380,3],[1030,380,7]],rocks:[]},{frogs:[[230,430,2],[520,365,3],[855,290,5]],rocks:[[775,535],[370,205]]},{frogs:[[220,385,3],[585,385,7],[750,300,4],[985,180,6],[750,470,2],[985,590,8]],rocks:[[440,210],[440,555]]},{frogs:[[185,230,8],[680,230,2],[280,560,5],[650,560,1],[965,560,4]],rocks:[[425,300],[790,360]]},{frogs:[[200,360,2],[420,360,3],[615,360,5],[775,270,6],[960,166,4],[780,460,3],[985,585,7],[230,590,9],[470,590,1]],rocks:[[482,177],[940,371]]},{frogs:[[205,200,2],[500,200,2],[925,200,6],[270,390,3],[660,390,4],[1e3,390,3],[185,580,1],[545,580,4],[870,580,5]],rocks:[[384,300],[790,485]]},{frogs:[[185,190,9],[455,200,7],[755,190,6],[1020,220,8],[300,390,5],[920,390,5],[175,575,4],[465,570,2],[765,580,1],[1020,560,3]],rocks:[[600,380]]},{frogs:[[150,345,1],[330,225,2],[530,170,7],[720,190,4],[1010,235,2],[970,430,4],[815,590,5],[615,510,3],[420,580,2],[190,560,6],[435,380,4]],rocks:[[680,350],[285,450]]},{frogs:[[160,205,2],[355,210,4],[635,195,3],[990,210,4],[210,380,5],[450,380,2],[790,370,3],[1030,390,1],[160,565,4],[400,570,3],[630,590,5],[920,575,4]],rocks:[[535,265],[570,480],[840,185]]},{frogs:[[175,205,8],[440,175,3],[740,175,2],[1025,205,5],[355,385,6],[595,380,1],[835,385,9],[170,565,4],[440,585,5],[735,580,2],[1025,565,3],[600,185,2]],rocks:[[185,380],[1010,385],[600,570]]},{frogs:[[165,180,4],[420,175,2],[670,190,6],[880,175,3],[1040,295,4],[840,385,1],[595,365,8],[325,385,3],[160,485,5],[335,590,5],[560,575,2],[805,575,4],[1030,535,3]],rocks:[[210,310],[485,290],[720,490],[930,470]]},{frogs:[[185,210,3],[380,190,2],[580,180,4],[835,195,1],[1020,180,6],[280,385,7],[510,385,5],[710,390,2],[940,385,1],[165,570,5],[355,590,3],[620,575,4],[825,570,3],[1025,585,4]],rocks:[[155,385],[445,270],[770,290],[465,510],[920,495]]},{frogs:[[160,200,2],[345,180,4],[550,200,1],[765,175,3],[1025,210,4],[150,390,3],[400,355,5],[615,395,4],[825,360,3],[1040,390,2],[170,580,3],[385,585,1],[570,565,6],[800,570,5],[1010,570,4]],rocks:[[260,290],[925,280],[700,500]]},{frogs:[[160,175,5],[330,180,5],[530,190,2],[720,175,4],[900,190,3],[1050,275,8],[200,380,3],[430,385,6],[610,365,9],[820,385,1],[1035,490,2],[870,590,1],[660,565,3],[475,590,2],[275,565,4],[145,560,2]],rocks:[[340,300],[760,285],[750,475]]},{frogs:[[150,175,4],[340,180,3],[520,175,5],[700,180,2],[880,175,1],[1050,185,5],[155,380,2],[345,390,6],[510,380,3],[700,390,4],[875,380,2],[1050,390,3],[155,590,1],[335,575,3],[515,580,2],[700,580,4],[875,580,6],[1050,580,4]],rocks:[[245,280],[965,280],[425,485],[790,485]]}],_n=1/120,an=s=>39+s*2.35,vn=s=>Math.hypot(s.vx,s.vy),mi=(s,e)=>Math.hypot(s.x-e.x,s.y-e.y);function tl(s,e){const t=Math.min(9,1480/Math.max(1,Math.hypot(e.x,e.y)))/(1+.04*s.n);s.vx=e.x*t,s.vy=e.y*t}function $l(s){const e=vi[s],t=e.frogs.map(([c,d,h])=>({x:c,y:d,n:h,vx:0,vy:0})),i=e.rocks.map(([c,d])=>({x:c,y:d})),r=[],n=[];function a(c,d){const h=c.n+d.n;return h>=10?h===10:nl([h,...t.filter(l=>l!==c&&l!==d).map(l=>l.n)])}function o(c){const d=an(c.n);c.x+=c.vx*_n,c.y+=c.vy*_n;const h=Math.max(0,1-750*_n/Math.max(1,vn(c)));c.vx*=h,c.vy*=h;let l=!1;for(const g of["x","y"]){const v=g==="x"?"vx":"vy",p=(g==="x"?50:104)+d,m=(g==="x"?1150:670)-d;(c[g]<p||c[g]>m)&&(c[g]=Math.min(m,Math.max(p,c[g])),c[v]*=-.85,l=!0)}for(const g of i){const v=mi(c,g);if(v>=d+53)continue;const p=(c.x-g.x)/v,m=(c.y-g.y)/v;c.x=g.x+p*(d+53),c.y=g.y+m*(d+53);const y=c.vx*p+c.vy*m;y<0&&(c.vx-=1.85*y*p,c.vy-=1.85*y*m,l=!0)}return l}function f(c,d){const h={...c},l=[];tl(h,d);for(let g=0;g<240&&vn(h);g++){o(h);const v=t.find(p=>p!==c&&mi(p,h)<=an(p.n)+an(c.n));if(v)return{dots:l,target:v};mi(h,l.at(-1)??c)>26&&l.push({...h})}return{dots:l,target:void 0}}function u(){for(const d of n){d.r+=620*_n;for(const h of t){const l=mi(h,d);if(l>d.r||d.hit.has(h)||!l)continue;d.hit.add(h);const g=(1160-2.25*l)/(1+.045*h.n);h.vx+=g*(h.x-d.x)/l,h.vy+=g*(h.y-d.y)/l}}for(;n.length&&n[0].r>=300;)n.shift();let c=!1;for(const d of t)vn(d)&&o(d)&&(c=!0);for(let d=0;d<t.length;d++){const h=t[d];for(let l=d+1;l<t.length;l++){const g=t[l],v=mi(h,g);if(v>an(h.n)+an(g.n))continue;if(!a(h,g)){const x=(g.x-h.x)/v,M=(g.y-h.y)/v,T=(h.vx-g.vx)*x+(h.vy-g.vy)*M;if(T>0){const S=T*.8;h.vx-=S*x,h.vy-=S*M,g.vx+=S*x,g.vy+=S*M,c=!0}const A=(an(h.n)+an(g.n)-v)/2;h.x-=A*x,h.y-=A*M,g.x+=A*x,g.y+=A*M;continue}const[p,m]=vn(h)>vn(g)?[h,g]:[g,h],y=p.n+m.n,{x:w,y:E}=m;return r.push({x:w,y:E,a:p.n,b:m.n,age:0}),t.splice(t.indexOf(p),1),y<10?(m.n=y,m.vx=(p.vx+m.vx)*.79,m.vy=(p.vy+m.vy)*.79,o(m)):(t.splice(t.indexOf(m),1),n.push({x:w,y:E,r:0,hit:new Set})),c}}return c}return{frogs:t,rocks:i,events:r,waves:n,step:u,trace:f,matches:a,get moving(){return n.length>0||t.some(c=>vn(c)>0)}}}function nl(s){if(!s.length)return!0;const[e,...t]=[...s].sort((i,r)=>r-i);return t.some((i,r)=>{const n=e+i;if(n>10||i===t[r-1])return!1;const a=t.filter((o,f)=>r!==f);return n<10&&a.push(n),nl(a)})}const Zl="/games/wobble-worlds/assets/frogs-D3synO9H.webp",Jl="/games/wobble-worlds/assets/pond-hw3iSMNc.webp",Is=new Image;Is.src=Zl;const jl=[[14,21,155,142],[190,22,153,140],[359,21,174,142],[16,184,155,159],[184,197,167,134],[375,181,143,169],[1,369,187,157],[188,361,170,155],[357,354,183,171]],Za=["Pull back a frog and let go","Merge small frogs first","Split the splash!","Bounce off the bank","Find the biggest chain"];function Ql(){try{const s=Number(localStorage.getItem("wobble.pond"));if(Number.isInteger(s)&&vi[s])return s}catch{}return 0}function ec(s,e,t){const i=document.createElement("canvas");i.style.cssText="position:absolute;inset:0;width:100%;height:100%;background:url("+Jl+") center/100% 100% no-repeat",document.body.insertBefore(i,document.querySelector("nav"));const r=i.getContext("2d"),n=$l(s),{frogs:a,rocks:o,events:f,waves:u}=n;let c=0,d=0,h=0,l=!1,g=!1;const v=document.createElement("dialog");v.className="ponds",v.innerHTML='<form method="dialog"><button aria-label="Close">×</button></form><strong>Choose a pond</strong><section></section>';for(let F=0;F<vi.length;F++){const L=document.createElement("button");L.textContent=String(F+1),F===s&&L.setAttribute("aria-current","true"),L.onclick=()=>t(1,F),v.querySelector("section").append(L)}document.body.append(v);const p=document.createElement("button");p.className="choose",p.textContent="Pond "+(s+1)+" ▾",p.onclick=()=>{A(),v.showModal()},document.body.append(p);try{localStorage.setItem("wobble.pond",String(s))}catch{}let m,y,w={x:0,y:0},E=1,x=0,M=0;function T(F){return{x:(F.clientX-x)/E,y:(F.clientY-M)/E}}i.onpointerdown=F=>{if(!F.isPrimary||l)return;const L=T(F);if(h){d-h>.7&&Math.abs(L.x-600)<175&&Math.abs(L.y-413)<52&&(s===vi.length-1?t(-1):t(1,s+1));return}m=a.find(U=>mi(U,L)<an(U.n)+20),m&&(i.setPointerCapture(F.pointerId),y=L,w={x:0,y:0},e(360,550))},i.onpointermove=F=>{if(!y||!F.isPrimary)return;const L=T(F);w={x:y.x-L.x,y:y.y-L.y}};function A(){m=y=void 0}i.onpointercancel=A,i.onpointerup=F=>{F.isPrimary&&(m&&Math.hypot(w.x,w.y)>12&&(tl(m,w),g=!0,l=!0,c=0,e(260,790)),A())};function S(){if(v.open)return;d+=_n;for(const L of f)L.age+=_n;if(!l)return;const F=f.length;if(n.step()&&e(280,144),f.length>F){const L=f[F],U=L.a+L.b;if(U===10){c++;const k=440+c*110;for(let B=0;B<5;B++)e(k+B*85,k*1.6+B*70,B*.052)}else e(230,320+U*64)}n.moving||(l=!1,a.length||(h=d,[523,659,784,1046].forEach((L,U)=>e(L,L,.18+U*.105))))}function _(F,L,U,k,B=0){const[$,ce,he,Re]=jl[F],ve=Is.naturalWidth/540;if(!ve)return;const X=k*Re/he;r.save(),r.translate(L,U),r.rotate(B),r.drawImage(Is,$*ve,ce*ve,he*ve,Re*ve,-k/2,-X/2,k,X),r.restore()}function b(F,L,U,k,B="white"){r.font="1000 "+k+"px system-ui",r.textAlign="center",r.textBaseline="middle",r.lineWidth=k*.19,r.lineJoin="round",r.strokeStyle="#302046",r.strokeText(String(F),L,U),r.fillStyle=B,r.fillText(String(F),L,U)}function C(F,L,U,k,B=3){r.beginPath(),r.arc(F,L,U,0,Math.PI*2),r.strokeStyle="rgba(207,255,255,"+k+")",r.lineWidth=B,r.stroke()}function I(){const F=Math.min(devicePixelRatio,2);(i.width!==Math.round(innerWidth*F)||i.height!==Math.round(innerHeight*F))&&(i.width=Math.round(innerWidth*F),i.height=Math.round(innerHeight*F)),E=Math.min(innerWidth/1200,innerHeight/750),x=(innerWidth-E*1200)/2,M=(innerHeight-E*750)/2,r.setTransform(E*F,0,0,E*F,x*F,M*F),r.clearRect(-x/E,-M/E,innerWidth/E,innerHeight/E);for(const B of o)C(B.x,B.y,57,.38),_(4,B.x,B.y,126);for(const B of u){const $=1-B.r/310;C(B.x,B.y,B.r,$,10),C(B.x,B.y,B.r*.88,$*.6,4)}const L=m&&Math.hypot(w.x,w.y)>12?n.trace(m,w):void 0;for(const B of L?.dots??[])r.beginPath(),r.arc(B.x,B.y,5,0,Math.PI*2),r.fillStyle="#fffbbe",r.fill(),r.strokeStyle="#08526a",r.lineWidth=2,r.stroke();for(const B of a){const{y:$,n:ce}=B,he=an(ce),Re=d*2.9+B.x*.027,ve=B.x+(m||l?0:Math.sin(Re*.5)*3),X=Math.sin(Re)*3,j=vn(B)>20,ae=L?.target===B;if(j){const we=vn(B);for(let fe=1;fe<5;fe++)C(ve-fe*22*B.vx/we,$-fe*22*B.vy/we,he*(1-fe*.1),.55-fe*.11)}else C(ve,$,he+7+X,.36);(ae||m===B)&&C(ve,$,he+10,.98,6),m&&m!==B&&n.matches(m,B)&&(r.beginPath(),r.arc(ve,$,he+14+X,0,Math.PI*2),r.strokeStyle="#fff582",r.lineWidth=6,r.stroke()),_(3,ve,$+7+X*.6,he*2.33,Math.sin(Re)*.14),_(B===m?1:j||ae?2:0,ve,$-he*.36+X,he*2.15,Math.sin(Re)*.04),b(ce,ve,$+he*.48+X,43,"#fffada")}if(m&&L?.target){const B=L.target,$=B.n+m.n;b(`${m.n} + ${B.n} = ${$}`,B.x,B.y<200?B.y+97:B.y-97,30,n.matches(m,B)?"#fff696":"white")}for(const B of f){const $=B.age,ce=B.a+B.b;if(!($>1.5)){if(r.save(),r.globalAlpha=Math.min(1,(1.5-$)*2),ce===10){for(let he=0;he<10;he++){const Re=he*Math.PI/5+Math.sin($*7+he)*.11,ve=42+$*(120+24*Math.sin(he*4));_(5,B.x+ve*Math.cos(Re),B.y+ve*Math.sin(Re),34,Re+.85+Math.sin($*19+he)*.25)}$<.68&&_(7,B.x,B.y-25,190*Math.sin(Math.PI*$/.68))}$<.96&&b(ce===10?"10!":B.a+" + "+B.b+" = "+ce,B.x,B.y-58-52*$,ce===10?46:32,"#fff588"),r.restore()}}const U=d*.87;_(6,607+244*Math.cos(U),656+26*Math.sin(U*2),66,1.3*Math.sin(U));const k=(innerHeight*.06-M)/E;if(b("Make 10!",600,k,39),h||(c>1&&!m?b(c+" splashes!",600,699,35,"#fff685"):l||b(m?"Aim for a glowing frog":!g&&Za[s]?Za[s]:"Make 10 to splash",600,699,29)),h&&d-h>.7){r.fillStyle="#123649dd",r.beginPath(),r.roundRect(383,272,434,204,52),r.fill(),b("Pond clear!",600,323,41,"#fff595"),r.fillStyle="#ffc540",r.beginPath(),r.roundRect(429,370,342,86,44),r.fill(),b(s===vi.length-1?"Islands ★":"Next pond ›",600,412,35);const B=3;for(let $=0;$<B;$++)_(8,600+($-(B-1)/2)*84,249,84,Math.sin(d*3+$)*.11)}}let H=performance.now(),O=0;return{frame(F){for(O+=Math.min(.1,(F-H)/1e3),H=F;O>=_n;)S(),O-=_n;I()},stop(){i.remove(),v.remove(),p.remove()}}}var Ja=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function tc(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Rr={exports:{}};var nc=Rr.exports,ja;function ic(){return ja||(ja=1,(function(s,e){(function(i,r){s.exports=r()})(nc,function(){return(function(t){var i={};function r(n){if(i[n])return i[n].exports;var a=i[n]={i:n,l:!1,exports:{}};return t[n].call(a.exports,a,a.exports,r),a.l=!0,a.exports}return r.m=t,r.c=i,r.d=function(n,a,o){r.o(n,a)||Object.defineProperty(n,a,{enumerable:!0,get:o})},r.r=function(n){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(n,"__esModule",{value:!0})},r.t=function(n,a){if(a&1&&(n=r(n)),a&8||a&4&&typeof n=="object"&&n&&n.__esModule)return n;var o=Object.create(null);if(r.r(o),Object.defineProperty(o,"default",{enumerable:!0,value:n}),a&2&&typeof n!="string")for(var f in n)r.d(o,f,(function(u){return n[u]}).bind(null,f));return o},r.n=function(n){var a=n&&n.__esModule?function(){return n.default}:function(){return n};return r.d(a,"a",a),a},r.o=function(n,a){return Object.prototype.hasOwnProperty.call(n,a)},r.p="",r(r.s=20)})([(function(t,i){var r={};t.exports=r,(function(){r._baseDelta=1e3/60,r._nextId=0,r._seed=0,r._nowStartTime=+new Date,r._warnedOnce={},r._decomp=null,r.extend=function(a,o){var f,u;typeof o=="boolean"?(f=2,u=o):(f=1,u=!0);for(var c=f;c<arguments.length;c++){var d=arguments[c];if(d)for(var h in d)u&&d[h]&&d[h].constructor===Object&&(!a[h]||a[h].constructor===Object)?(a[h]=a[h]||{},r.extend(a[h],u,d[h])):a[h]=d[h]}return a},r.clone=function(a,o){return r.extend({},o,a)},r.keys=function(a){if(Object.keys)return Object.keys(a);var o=[];for(var f in a)o.push(f);return o},r.values=function(a){var o=[];if(Object.keys){for(var f=Object.keys(a),u=0;u<f.length;u++)o.push(a[f[u]]);return o}for(var c in a)o.push(a[c]);return o},r.get=function(a,o,f,u){o=o.split(".").slice(f,u);for(var c=0;c<o.length;c+=1)a=a[o[c]];return a},r.set=function(a,o,f,u,c){var d=o.split(".").slice(u,c);return r.get(a,o,0,-1)[d[d.length-1]]=f,f},r.shuffle=function(a){for(var o=a.length-1;o>0;o--){var f=Math.floor(r.random()*(o+1)),u=a[o];a[o]=a[f],a[f]=u}return a},r.choose=function(a){return a[Math.floor(r.random()*a.length)]},r.isElement=function(a){return typeof HTMLElement<"u"?a instanceof HTMLElement:!!(a&&a.nodeType&&a.nodeName)},r.isArray=function(a){return Object.prototype.toString.call(a)==="[object Array]"},r.isFunction=function(a){return typeof a=="function"},r.isPlainObject=function(a){return typeof a=="object"&&a.constructor===Object},r.isString=function(a){return toString.call(a)==="[object String]"},r.clamp=function(a,o,f){return a<o?o:a>f?f:a},r.sign=function(a){return a<0?-1:1},r.now=function(){if(typeof window<"u"&&window.performance){if(window.performance.now)return window.performance.now();if(window.performance.webkitNow)return window.performance.webkitNow()}return Date.now?Date.now():new Date-r._nowStartTime},r.random=function(a,o){return a=typeof a<"u"?a:0,o=typeof o<"u"?o:1,a+n()*(o-a)};var n=function(){return r._seed=(r._seed*9301+49297)%233280,r._seed/233280};r.colorToNumber=function(a){return a=a.replace("#",""),a.length==3&&(a=a.charAt(0)+a.charAt(0)+a.charAt(1)+a.charAt(1)+a.charAt(2)+a.charAt(2)),parseInt(a,16)},r.logLevel=1,r.log=function(){console&&r.logLevel>0&&r.logLevel<=3&&console.log.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},r.info=function(){console&&r.logLevel>0&&r.logLevel<=2&&console.info.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},r.warn=function(){console&&r.logLevel>0&&r.logLevel<=3&&console.warn.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},r.warnOnce=function(){var a=Array.prototype.slice.call(arguments).join(" ");r._warnedOnce[a]||(r.warn(a),r._warnedOnce[a]=!0)},r.deprecated=function(a,o,f){a[o]=r.chain(function(){r.warnOnce("🔅 deprecated 🔅",f)},a[o])},r.nextId=function(){return r._nextId++},r.indexOf=function(a,o){if(a.indexOf)return a.indexOf(o);for(var f=0;f<a.length;f++)if(a[f]===o)return f;return-1},r.map=function(a,o){if(a.map)return a.map(o);for(var f=[],u=0;u<a.length;u+=1)f.push(o(a[u]));return f},r.topologicalSort=function(a){var o=[],f=[],u=[];for(var c in a)!f[c]&&!u[c]&&r._topologicalSort(c,f,u,a,o);return o},r._topologicalSort=function(a,o,f,u,c){var d=u[a]||[];f[a]=!0;for(var h=0;h<d.length;h+=1){var l=d[h];f[l]||o[l]||r._topologicalSort(l,o,f,u,c)}f[a]=!1,o[a]=!0,c.push(a)},r.chain=function(){for(var a=[],o=0;o<arguments.length;o+=1){var f=arguments[o];f._chained?a.push.apply(a,f._chained):a.push(f)}var u=function(){for(var c,d=new Array(arguments.length),h=0,l=arguments.length;h<l;h++)d[h]=arguments[h];for(h=0;h<a.length;h+=1){var g=a[h].apply(c,d);typeof g<"u"&&(c=g)}return c};return u._chained=a,u},r.chainPathBefore=function(a,o,f){return r.set(a,o,r.chain(f,r.get(a,o)))},r.chainPathAfter=function(a,o,f){return r.set(a,o,r.chain(r.get(a,o),f))},r.setDecomp=function(a){r._decomp=a},r.getDecomp=function(){var a=r._decomp;try{!a&&typeof window<"u"&&(a=window.decomp),!a&&typeof Ja<"u"&&(a=Ja.decomp)}catch{a=null}return a}})()}),(function(t,i){var r={};t.exports=r,(function(){r.create=function(n){var a={min:{x:0,y:0},max:{x:0,y:0}};return n&&r.update(a,n),a},r.update=function(n,a,o){n.min.x=1/0,n.max.x=-1/0,n.min.y=1/0,n.max.y=-1/0;for(var f=0;f<a.length;f++){var u=a[f];u.x>n.max.x&&(n.max.x=u.x),u.x<n.min.x&&(n.min.x=u.x),u.y>n.max.y&&(n.max.y=u.y),u.y<n.min.y&&(n.min.y=u.y)}o&&(o.x>0?n.max.x+=o.x:n.min.x+=o.x,o.y>0?n.max.y+=o.y:n.min.y+=o.y)},r.contains=function(n,a){return a.x>=n.min.x&&a.x<=n.max.x&&a.y>=n.min.y&&a.y<=n.max.y},r.overlaps=function(n,a){return n.min.x<=a.max.x&&n.max.x>=a.min.x&&n.max.y>=a.min.y&&n.min.y<=a.max.y},r.translate=function(n,a){n.min.x+=a.x,n.max.x+=a.x,n.min.y+=a.y,n.max.y+=a.y},r.shift=function(n,a){var o=n.max.x-n.min.x,f=n.max.y-n.min.y;n.min.x=a.x,n.max.x=a.x+o,n.min.y=a.y,n.max.y=a.y+f}})()}),(function(t,i){var r={};t.exports=r,(function(){r.create=function(n,a){return{x:n||0,y:a||0}},r.clone=function(n){return{x:n.x,y:n.y}},r.magnitude=function(n){return Math.sqrt(n.x*n.x+n.y*n.y)},r.magnitudeSquared=function(n){return n.x*n.x+n.y*n.y},r.rotate=function(n,a,o){var f=Math.cos(a),u=Math.sin(a);o||(o={});var c=n.x*f-n.y*u;return o.y=n.x*u+n.y*f,o.x=c,o},r.rotateAbout=function(n,a,o,f){var u=Math.cos(a),c=Math.sin(a);f||(f={});var d=o.x+((n.x-o.x)*u-(n.y-o.y)*c);return f.y=o.y+((n.x-o.x)*c+(n.y-o.y)*u),f.x=d,f},r.normalise=function(n){var a=r.magnitude(n);return a===0?{x:0,y:0}:{x:n.x/a,y:n.y/a}},r.dot=function(n,a){return n.x*a.x+n.y*a.y},r.cross=function(n,a){return n.x*a.y-n.y*a.x},r.cross3=function(n,a,o){return(a.x-n.x)*(o.y-n.y)-(a.y-n.y)*(o.x-n.x)},r.add=function(n,a,o){return o||(o={}),o.x=n.x+a.x,o.y=n.y+a.y,o},r.sub=function(n,a,o){return o||(o={}),o.x=n.x-a.x,o.y=n.y-a.y,o},r.mult=function(n,a){return{x:n.x*a,y:n.y*a}},r.div=function(n,a){return{x:n.x/a,y:n.y/a}},r.perp=function(n,a){return a=a===!0?-1:1,{x:a*-n.y,y:a*n.x}},r.neg=function(n){return{x:-n.x,y:-n.y}},r.angle=function(n,a){return Math.atan2(a.y-n.y,a.x-n.x)},r._temp=[r.create(),r.create(),r.create(),r.create(),r.create(),r.create()]})()}),(function(t,i,r){var n={};t.exports=n;var a=r(2),o=r(0);(function(){n.create=function(f,u){for(var c=[],d=0;d<f.length;d++){var h=f[d],l={x:h.x,y:h.y,index:d,body:u,isInternal:!1};c.push(l)}return c},n.fromPath=function(f,u){var c=/L?\s*([-\d.e]+)[\s,]*([-\d.e]+)*/ig,d=[];return f.replace(c,function(h,l,g){d.push({x:parseFloat(l),y:parseFloat(g)})}),n.create(d,u)},n.centre=function(f){for(var u=n.area(f,!0),c={x:0,y:0},d,h,l,g=0;g<f.length;g++)l=(g+1)%f.length,d=a.cross(f[g],f[l]),h=a.mult(a.add(f[g],f[l]),d),c=a.add(c,h);return a.div(c,6*u)},n.mean=function(f){for(var u={x:0,y:0},c=0;c<f.length;c++)u.x+=f[c].x,u.y+=f[c].y;return a.div(u,f.length)},n.area=function(f,u){for(var c=0,d=f.length-1,h=0;h<f.length;h++)c+=(f[d].x-f[h].x)*(f[d].y+f[h].y),d=h;return u?c/2:Math.abs(c)/2},n.inertia=function(f,u){for(var c=0,d=0,h=f,l,g,v=0;v<h.length;v++)g=(v+1)%h.length,l=Math.abs(a.cross(h[g],h[v])),c+=l*(a.dot(h[g],h[g])+a.dot(h[g],h[v])+a.dot(h[v],h[v])),d+=l;return u/6*(c/d)},n.translate=function(f,u,c){c=typeof c<"u"?c:1;var d=f.length,h=u.x*c,l=u.y*c,g;for(g=0;g<d;g++)f[g].x+=h,f[g].y+=l;return f},n.rotate=function(f,u,c){if(u!==0){var d=Math.cos(u),h=Math.sin(u),l=c.x,g=c.y,v=f.length,p,m,y,w;for(w=0;w<v;w++)p=f[w],m=p.x-l,y=p.y-g,p.x=l+(m*d-y*h),p.y=g+(m*h+y*d);return f}},n.contains=function(f,u){for(var c=u.x,d=u.y,h=f.length,l=f[h-1],g,v=0;v<h;v++){if(g=f[v],(c-l.x)*(g.y-l.y)+(d-l.y)*(l.x-g.x)>0)return!1;l=g}return!0},n.scale=function(f,u,c,d){if(u===1&&c===1)return f;d=d||n.centre(f);for(var h,l,g=0;g<f.length;g++)h=f[g],l=a.sub(h,d),f[g].x=d.x+l.x*u,f[g].y=d.y+l.y*c;return f},n.chamfer=function(f,u,c,d,h){typeof u=="number"?u=[u]:u=u||[8],c=typeof c<"u"?c:-1,d=d||2,h=h||14;for(var l=[],g=0;g<f.length;g++){var v=f[g-1>=0?g-1:f.length-1],p=f[g],m=f[(g+1)%f.length],y=u[g<u.length?g:u.length-1];if(y===0){l.push(p);continue}var w=a.normalise({x:p.y-v.y,y:v.x-p.x}),E=a.normalise({x:m.y-p.y,y:p.x-m.x}),x=Math.sqrt(2*Math.pow(y,2)),M=a.mult(o.clone(w),y),T=a.normalise(a.mult(a.add(w,E),.5)),A=a.sub(p,a.mult(T,x)),S=c;c===-1&&(S=Math.pow(y,.32)*1.75),S=o.clamp(S,d,h),S%2===1&&(S+=1);for(var _=Math.acos(a.dot(w,E)),b=_/S,C=0;C<S;C++)l.push(a.add(a.rotate(M,b*C),A))}return l},n.clockwiseSort=function(f){var u=n.mean(f);return f.sort(function(c,d){return a.angle(u,c)-a.angle(u,d)}),f},n.isConvex=function(f){var u=0,c=f.length,d,h,l,g;if(c<3)return null;for(d=0;d<c;d++)if(h=(d+1)%c,l=(d+2)%c,g=(f[h].x-f[d].x)*(f[l].y-f[h].y),g-=(f[h].y-f[d].y)*(f[l].x-f[h].x),g<0?u|=1:g>0&&(u|=2),u===3)return!1;return u!==0?!0:null},n.hull=function(f){var u=[],c=[],d,h;for(f=f.slice(0),f.sort(function(l,g){var v=l.x-g.x;return v!==0?v:l.y-g.y}),h=0;h<f.length;h+=1){for(d=f[h];c.length>=2&&a.cross3(c[c.length-2],c[c.length-1],d)<=0;)c.pop();c.push(d)}for(h=f.length-1;h>=0;h-=1){for(d=f[h];u.length>=2&&a.cross3(u[u.length-2],u[u.length-1],d)<=0;)u.pop();u.push(d)}return u.pop(),c.pop(),u.concat(c)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(3),o=r(2),f=r(7),u=r(0),c=r(1),d=r(11);(function(){n._timeCorrection=!0,n._inertiaScale=4,n._nextCollidingGroupId=1,n._nextNonCollidingGroupId=-1,n._nextCategory=1,n._baseDelta=1e3/60,n.create=function(l){var g={id:u.nextId(),type:"body",label:"Body",parts:[],plugin:{},angle:0,vertices:a.fromPath("L 0 0 L 40 0 L 40 40 L 0 40"),position:{x:0,y:0},force:{x:0,y:0},torque:0,positionImpulse:{x:0,y:0},constraintImpulse:{x:0,y:0,angle:0},totalContacts:0,speed:0,angularSpeed:0,velocity:{x:0,y:0},angularVelocity:0,isSensor:!1,isStatic:!1,isSleeping:!1,motion:0,sleepThreshold:60,density:.001,restitution:0,friction:.1,frictionStatic:.5,frictionAir:.01,collisionFilter:{category:1,mask:4294967295,group:0},slop:.05,timeScale:1,render:{visible:!0,opacity:1,strokeStyle:null,fillStyle:null,lineWidth:null,sprite:{xScale:1,yScale:1,xOffset:0,yOffset:0}},events:null,bounds:null,chamfer:null,circleRadius:0,positionPrev:null,anglePrev:0,parent:null,axes:null,area:0,mass:0,inertia:0,deltaTime:16.666666666666668,_original:null},v=u.extend(g,l);return h(v,l),v},n.nextGroup=function(l){return l?n._nextNonCollidingGroupId--:n._nextCollidingGroupId++},n.nextCategory=function(){return n._nextCategory=n._nextCategory<<1,n._nextCategory};var h=function(l,g){g=g||{},n.set(l,{bounds:l.bounds||c.create(l.vertices),positionPrev:l.positionPrev||o.clone(l.position),anglePrev:l.anglePrev||l.angle,vertices:l.vertices,parts:l.parts||[l],isStatic:l.isStatic,isSleeping:l.isSleeping,parent:l.parent||l}),a.rotate(l.vertices,l.angle,l.position),d.rotate(l.axes,l.angle),c.update(l.bounds,l.vertices,l.velocity),n.set(l,{axes:g.axes||l.axes,area:g.area||l.area,mass:g.mass||l.mass,inertia:g.inertia||l.inertia});var v=l.isStatic?"#14151f":u.choose(["#f19648","#f5d259","#f55a3c","#063e7b","#ececd1"]),p=l.isStatic?"#555":"#ccc",m=l.isStatic&&l.render.fillStyle===null?1:0;l.render.fillStyle=l.render.fillStyle||v,l.render.strokeStyle=l.render.strokeStyle||p,l.render.lineWidth=l.render.lineWidth||m,l.render.sprite.xOffset+=-(l.bounds.min.x-l.position.x)/(l.bounds.max.x-l.bounds.min.x),l.render.sprite.yOffset+=-(l.bounds.min.y-l.position.y)/(l.bounds.max.y-l.bounds.min.y)};n.set=function(l,g,v){var p;typeof g=="string"&&(p=g,g={},g[p]=v);for(p in g)if(Object.prototype.hasOwnProperty.call(g,p))switch(v=g[p],p){case"isStatic":n.setStatic(l,v);break;case"isSleeping":f.set(l,v);break;case"mass":n.setMass(l,v);break;case"density":n.setDensity(l,v);break;case"inertia":n.setInertia(l,v);break;case"vertices":n.setVertices(l,v);break;case"position":n.setPosition(l,v);break;case"angle":n.setAngle(l,v);break;case"velocity":n.setVelocity(l,v);break;case"angularVelocity":n.setAngularVelocity(l,v);break;case"speed":n.setSpeed(l,v);break;case"angularSpeed":n.setAngularSpeed(l,v);break;case"parts":n.setParts(l,v);break;case"centre":n.setCentre(l,v);break;default:l[p]=v}},n.setStatic=function(l,g){for(var v=0;v<l.parts.length;v++){var p=l.parts[v];g?(p.isStatic||(p._original={restitution:p.restitution,friction:p.friction,mass:p.mass,inertia:p.inertia,density:p.density,inverseMass:p.inverseMass,inverseInertia:p.inverseInertia}),p.restitution=0,p.friction=1,p.mass=p.inertia=p.density=1/0,p.inverseMass=p.inverseInertia=0,p.positionPrev.x=p.position.x,p.positionPrev.y=p.position.y,p.anglePrev=p.angle,p.angularVelocity=0,p.speed=0,p.angularSpeed=0,p.motion=0):p._original&&(p.restitution=p._original.restitution,p.friction=p._original.friction,p.mass=p._original.mass,p.inertia=p._original.inertia,p.density=p._original.density,p.inverseMass=p._original.inverseMass,p.inverseInertia=p._original.inverseInertia,p._original=null),p.isStatic=g}},n.setMass=function(l,g){var v=l.inertia/(l.mass/6);l.inertia=v*(g/6),l.inverseInertia=1/l.inertia,l.mass=g,l.inverseMass=1/l.mass,l.density=l.mass/l.area},n.setDensity=function(l,g){n.setMass(l,g*l.area),l.density=g},n.setInertia=function(l,g){l.inertia=g,l.inverseInertia=1/l.inertia},n.setVertices=function(l,g){g[0].body===l?l.vertices=g:l.vertices=a.create(g,l),l.axes=d.fromVertices(l.vertices),l.area=a.area(l.vertices),n.setMass(l,l.density*l.area);var v=a.centre(l.vertices);a.translate(l.vertices,v,-1),n.setInertia(l,n._inertiaScale*a.inertia(l.vertices,l.mass)),a.translate(l.vertices,l.position),c.update(l.bounds,l.vertices,l.velocity)},n.setParts=function(l,g,v){var p;for(g=g.slice(0),l.parts.length=0,l.parts.push(l),l.parent=l,p=0;p<g.length;p++){var m=g[p];m!==l&&(m.parent=l,l.parts.push(m))}if(l.parts.length!==1){if(v=typeof v<"u"?v:!0,v){var y=[];for(p=0;p<g.length;p++)y=y.concat(g[p].vertices);a.clockwiseSort(y);var w=a.hull(y),E=a.centre(w);n.setVertices(l,w),a.translate(l.vertices,E)}var x=n._totalProperties(l);l.area=x.area,l.parent=l,l.position.x=x.centre.x,l.position.y=x.centre.y,l.positionPrev.x=x.centre.x,l.positionPrev.y=x.centre.y,n.setMass(l,x.mass),n.setInertia(l,x.inertia),n.setPosition(l,x.centre)}},n.setCentre=function(l,g,v){v?(l.positionPrev.x+=g.x,l.positionPrev.y+=g.y,l.position.x+=g.x,l.position.y+=g.y):(l.positionPrev.x=g.x-(l.position.x-l.positionPrev.x),l.positionPrev.y=g.y-(l.position.y-l.positionPrev.y),l.position.x=g.x,l.position.y=g.y)},n.setPosition=function(l,g,v){var p=o.sub(g,l.position);v?(l.positionPrev.x=l.position.x,l.positionPrev.y=l.position.y,l.velocity.x=p.x,l.velocity.y=p.y,l.speed=o.magnitude(p)):(l.positionPrev.x+=p.x,l.positionPrev.y+=p.y);for(var m=0;m<l.parts.length;m++){var y=l.parts[m];y.position.x+=p.x,y.position.y+=p.y,a.translate(y.vertices,p),c.update(y.bounds,y.vertices,l.velocity)}},n.setAngle=function(l,g,v){var p=g-l.angle;v?(l.anglePrev=l.angle,l.angularVelocity=p,l.angularSpeed=Math.abs(p)):l.anglePrev+=p;for(var m=0;m<l.parts.length;m++){var y=l.parts[m];y.angle+=p,a.rotate(y.vertices,p,l.position),d.rotate(y.axes,p),c.update(y.bounds,y.vertices,l.velocity),m>0&&o.rotateAbout(y.position,p,l.position,y.position)}},n.setVelocity=function(l,g){var v=l.deltaTime/n._baseDelta;l.positionPrev.x=l.position.x-g.x*v,l.positionPrev.y=l.position.y-g.y*v,l.velocity.x=(l.position.x-l.positionPrev.x)/v,l.velocity.y=(l.position.y-l.positionPrev.y)/v,l.speed=o.magnitude(l.velocity)},n.getVelocity=function(l){var g=n._baseDelta/l.deltaTime;return{x:(l.position.x-l.positionPrev.x)*g,y:(l.position.y-l.positionPrev.y)*g}},n.getSpeed=function(l){return o.magnitude(n.getVelocity(l))},n.setSpeed=function(l,g){n.setVelocity(l,o.mult(o.normalise(n.getVelocity(l)),g))},n.setAngularVelocity=function(l,g){var v=l.deltaTime/n._baseDelta;l.anglePrev=l.angle-g*v,l.angularVelocity=(l.angle-l.anglePrev)/v,l.angularSpeed=Math.abs(l.angularVelocity)},n.getAngularVelocity=function(l){return(l.angle-l.anglePrev)*n._baseDelta/l.deltaTime},n.getAngularSpeed=function(l){return Math.abs(n.getAngularVelocity(l))},n.setAngularSpeed=function(l,g){n.setAngularVelocity(l,u.sign(n.getAngularVelocity(l))*g)},n.translate=function(l,g,v){n.setPosition(l,o.add(l.position,g),v)},n.rotate=function(l,g,v,p){if(!v)n.setAngle(l,l.angle+g,p);else{var m=Math.cos(g),y=Math.sin(g),w=l.position.x-v.x,E=l.position.y-v.y;n.setPosition(l,{x:v.x+(w*m-E*y),y:v.y+(w*y+E*m)},p),n.setAngle(l,l.angle+g,p)}},n.scale=function(l,g,v,p){var m=0,y=0;p=p||l.position;for(var w=0;w<l.parts.length;w++){var E=l.parts[w];a.scale(E.vertices,g,v,p),E.axes=d.fromVertices(E.vertices),E.area=a.area(E.vertices),n.setMass(E,l.density*E.area),a.translate(E.vertices,{x:-E.position.x,y:-E.position.y}),n.setInertia(E,n._inertiaScale*a.inertia(E.vertices,E.mass)),a.translate(E.vertices,{x:E.position.x,y:E.position.y}),w>0&&(m+=E.area,y+=E.inertia),E.position.x=p.x+(E.position.x-p.x)*g,E.position.y=p.y+(E.position.y-p.y)*v,c.update(E.bounds,E.vertices,l.velocity)}l.parts.length>1&&(l.area=m,l.isStatic||(n.setMass(l,l.density*m),n.setInertia(l,y))),l.circleRadius&&(g===v?l.circleRadius*=g:l.circleRadius=null)},n.update=function(l,g){g=(typeof g<"u"?g:1e3/60)*l.timeScale;var v=g*g,p=n._timeCorrection?g/(l.deltaTime||g):1,m=1-l.frictionAir*(g/u._baseDelta),y=(l.position.x-l.positionPrev.x)*p,w=(l.position.y-l.positionPrev.y)*p;l.velocity.x=y*m+l.force.x/l.mass*v,l.velocity.y=w*m+l.force.y/l.mass*v,l.positionPrev.x=l.position.x,l.positionPrev.y=l.position.y,l.position.x+=l.velocity.x,l.position.y+=l.velocity.y,l.deltaTime=g,l.angularVelocity=(l.angle-l.anglePrev)*m*p+l.torque/l.inertia*v,l.anglePrev=l.angle,l.angle+=l.angularVelocity;for(var E=0;E<l.parts.length;E++){var x=l.parts[E];a.translate(x.vertices,l.velocity),E>0&&(x.position.x+=l.velocity.x,x.position.y+=l.velocity.y),l.angularVelocity!==0&&(a.rotate(x.vertices,l.angularVelocity,l.position),d.rotate(x.axes,l.angularVelocity),E>0&&o.rotateAbout(x.position,l.angularVelocity,l.position,x.position)),c.update(x.bounds,x.vertices,l.velocity)}},n.updateVelocities=function(l){var g=n._baseDelta/l.deltaTime,v=l.velocity;v.x=(l.position.x-l.positionPrev.x)*g,v.y=(l.position.y-l.positionPrev.y)*g,l.speed=Math.sqrt(v.x*v.x+v.y*v.y),l.angularVelocity=(l.angle-l.anglePrev)*g,l.angularSpeed=Math.abs(l.angularVelocity)},n.applyForce=function(l,g,v){var p={x:g.x-l.position.x,y:g.y-l.position.y};l.force.x+=v.x,l.force.y+=v.y,l.torque+=p.x*v.y-p.y*v.x},n._totalProperties=function(l){for(var g={mass:0,area:0,inertia:0,centre:{x:0,y:0}},v=l.parts.length===1?0:1;v<l.parts.length;v++){var p=l.parts[v],m=p.mass!==1/0?p.mass:1;g.mass+=m,g.area+=p.area,g.inertia+=p.inertia,g.centre=o.add(g.centre,o.mult(p.position,m))}return g.centre=o.div(g.centre,g.mass),g}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(0);(function(){n.on=function(o,f,u){for(var c=f.split(" "),d,h=0;h<c.length;h++)d=c[h],o.events=o.events||{},o.events[d]=o.events[d]||[],o.events[d].push(u);return u},n.off=function(o,f,u){if(!f){o.events={};return}typeof f=="function"&&(u=f,f=a.keys(o.events).join(" "));for(var c=f.split(" "),d=0;d<c.length;d++){var h=o.events[c[d]],l=[];if(u&&h)for(var g=0;g<h.length;g++)h[g]!==u&&l.push(h[g]);o.events[c[d]]=l}},n.trigger=function(o,f,u){var c,d,h,l,g=o.events;if(g&&a.keys(g).length>0){u||(u={}),c=f.split(" ");for(var v=0;v<c.length;v++)if(d=c[v],h=g[d],h){l=a.clone(u,!1),l.name=d,l.source=o;for(var p=0;p<h.length;p++)h[p].apply(o,[l])}}}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(5),o=r(0),f=r(1),u=r(4);(function(){n.create=function(c){return o.extend({id:o.nextId(),type:"composite",parent:null,isModified:!1,bodies:[],constraints:[],composites:[],label:"Composite",plugin:{},cache:{allBodies:null,allConstraints:null,allComposites:null}},c)},n.setModified=function(c,d,h,l){if(c.isModified=d,d&&c.cache&&(c.cache.allBodies=null,c.cache.allConstraints=null,c.cache.allComposites=null),h&&c.parent&&n.setModified(c.parent,d,h,l),l)for(var g=0;g<c.composites.length;g++){var v=c.composites[g];n.setModified(v,d,h,l)}},n.add=function(c,d){var h=[].concat(d);a.trigger(c,"beforeAdd",{object:d});for(var l=0;l<h.length;l++){var g=h[l];switch(g.type){case"body":if(g.parent!==g){o.warn("Composite.add: skipped adding a compound body part (you must add its parent instead)");break}n.addBody(c,g);break;case"constraint":n.addConstraint(c,g);break;case"composite":n.addComposite(c,g);break;case"mouseConstraint":n.addConstraint(c,g.constraint);break}}return a.trigger(c,"afterAdd",{object:d}),c},n.remove=function(c,d,h){var l=[].concat(d);a.trigger(c,"beforeRemove",{object:d});for(var g=0;g<l.length;g++){var v=l[g];switch(v.type){case"body":n.removeBody(c,v,h);break;case"constraint":n.removeConstraint(c,v,h);break;case"composite":n.removeComposite(c,v,h);break;case"mouseConstraint":n.removeConstraint(c,v.constraint);break}}return a.trigger(c,"afterRemove",{object:d}),c},n.addComposite=function(c,d){return c.composites.push(d),d.parent=c,n.setModified(c,!0,!0,!1),c},n.removeComposite=function(c,d,h){var l=o.indexOf(c.composites,d);if(l!==-1){var g=n.allBodies(d);n.removeCompositeAt(c,l);for(var v=0;v<g.length;v++)g[v].sleepCounter=0}if(h)for(var v=0;v<c.composites.length;v++)n.removeComposite(c.composites[v],d,!0);return c},n.removeCompositeAt=function(c,d){return c.composites.splice(d,1),n.setModified(c,!0,!0,!1),c},n.addBody=function(c,d){return c.bodies.push(d),n.setModified(c,!0,!0,!1),c},n.removeBody=function(c,d,h){var l=o.indexOf(c.bodies,d);if(l!==-1&&(n.removeBodyAt(c,l),d.sleepCounter=0),h)for(var g=0;g<c.composites.length;g++)n.removeBody(c.composites[g],d,!0);return c},n.removeBodyAt=function(c,d){return c.bodies.splice(d,1),n.setModified(c,!0,!0,!1),c},n.addConstraint=function(c,d){return c.constraints.push(d),n.setModified(c,!0,!0,!1),c},n.removeConstraint=function(c,d,h){var l=o.indexOf(c.constraints,d);if(l!==-1&&n.removeConstraintAt(c,l),h)for(var g=0;g<c.composites.length;g++)n.removeConstraint(c.composites[g],d,!0);return c},n.removeConstraintAt=function(c,d){return c.constraints.splice(d,1),n.setModified(c,!0,!0,!1),c},n.clear=function(c,d,h){if(h)for(var l=0;l<c.composites.length;l++)n.clear(c.composites[l],d,!0);return d?c.bodies=c.bodies.filter(function(g){return g.isStatic}):c.bodies.length=0,c.constraints.length=0,c.composites.length=0,n.setModified(c,!0,!0,!1),c},n.allBodies=function(c){if(c.cache&&c.cache.allBodies)return c.cache.allBodies;for(var d=[].concat(c.bodies),h=0;h<c.composites.length;h++)d=d.concat(n.allBodies(c.composites[h]));return c.cache&&(c.cache.allBodies=d),d},n.allConstraints=function(c){if(c.cache&&c.cache.allConstraints)return c.cache.allConstraints;for(var d=[].concat(c.constraints),h=0;h<c.composites.length;h++)d=d.concat(n.allConstraints(c.composites[h]));return c.cache&&(c.cache.allConstraints=d),d},n.allComposites=function(c){if(c.cache&&c.cache.allComposites)return c.cache.allComposites;for(var d=[].concat(c.composites),h=0;h<c.composites.length;h++)d=d.concat(n.allComposites(c.composites[h]));return c.cache&&(c.cache.allComposites=d),d},n.get=function(c,d,h){var l,g;switch(h){case"body":l=n.allBodies(c);break;case"constraint":l=n.allConstraints(c);break;case"composite":l=n.allComposites(c).concat(c);break}return l?(g=l.filter(function(v){return v.id.toString()===d.toString()}),g.length===0?null:g[0]):null},n.move=function(c,d,h){return n.remove(c,d),n.add(h,d),c},n.rebase=function(c){for(var d=n.allBodies(c).concat(n.allConstraints(c)).concat(n.allComposites(c)),h=0;h<d.length;h++)d[h].id=o.nextId();return c},n.translate=function(c,d,h){for(var l=h?n.allBodies(c):c.bodies,g=0;g<l.length;g++)u.translate(l[g],d);return c},n.rotate=function(c,d,h,l){for(var g=Math.cos(d),v=Math.sin(d),p=l?n.allBodies(c):c.bodies,m=0;m<p.length;m++){var y=p[m],w=y.position.x-h.x,E=y.position.y-h.y;u.setPosition(y,{x:h.x+(w*g-E*v),y:h.y+(w*v+E*g)}),u.rotate(y,d)}return c},n.scale=function(c,d,h,l,g){for(var v=g?n.allBodies(c):c.bodies,p=0;p<v.length;p++){var m=v[p],y=m.position.x-l.x,w=m.position.y-l.y;u.setPosition(m,{x:l.x+y*d,y:l.y+w*h}),u.scale(m,d,h)}return c},n.bounds=function(c){for(var d=n.allBodies(c),h=[],l=0;l<d.length;l+=1){var g=d[l];h.push(g.bounds.min,g.bounds.max)}return f.create(h)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(4),o=r(5),f=r(0);(function(){n._motionWakeThreshold=.18,n._motionSleepThreshold=.08,n._minBias=.9,n.update=function(u,c){for(var d=c/f._baseDelta,h=n._motionSleepThreshold,l=0;l<u.length;l++){var g=u[l],v=a.getSpeed(g),p=a.getAngularSpeed(g),m=v*v+p*p;if(g.force.x!==0||g.force.y!==0){n.set(g,!1);continue}var y=Math.min(g.motion,m),w=Math.max(g.motion,m);g.motion=n._minBias*y+(1-n._minBias)*w,g.sleepThreshold>0&&g.motion<h?(g.sleepCounter+=1,g.sleepCounter>=g.sleepThreshold/d&&n.set(g,!0)):g.sleepCounter>0&&(g.sleepCounter-=1)}},n.afterCollisions=function(u){for(var c=n._motionSleepThreshold,d=0;d<u.length;d++){var h=u[d];if(h.isActive){var l=h.collision,g=l.bodyA.parent,v=l.bodyB.parent;if(!(g.isSleeping&&v.isSleeping||g.isStatic||v.isStatic)&&(g.isSleeping||v.isSleeping)){var p=g.isSleeping&&!g.isStatic?g:v,m=p===g?v:g;!p.isStatic&&m.motion>c&&n.set(p,!1)}}}},n.set=function(u,c){var d=u.isSleeping;c?(u.isSleeping=!0,u.sleepCounter=u.sleepThreshold,u.positionImpulse.x=0,u.positionImpulse.y=0,u.positionPrev.x=u.position.x,u.positionPrev.y=u.position.y,u.anglePrev=u.angle,u.speed=0,u.angularSpeed=0,u.motion=0,d||o.trigger(u,"sleepStart")):(u.isSleeping=!1,u.sleepCounter=0,d&&o.trigger(u,"sleepEnd"))}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(3),o=r(9);(function(){var f=[],u={overlap:0,axis:null},c={overlap:0,axis:null};n.create=function(d,h){return{pair:null,collided:!1,bodyA:d,bodyB:h,parentA:d.parent,parentB:h.parent,depth:0,normal:{x:0,y:0},tangent:{x:0,y:0},penetration:{x:0,y:0},supports:[null,null],supportCount:0}},n.collides=function(d,h,l){if(n._overlapAxes(u,d.vertices,h.vertices,d.axes),u.overlap<=0||(n._overlapAxes(c,h.vertices,d.vertices,h.axes),c.overlap<=0))return null;var g=l&&l.table[o.id(d,h)],v;g?v=g.collision:(v=n.create(d,h),v.collided=!0,v.bodyA=d.id<h.id?d:h,v.bodyB=d.id<h.id?h:d,v.parentA=v.bodyA.parent,v.parentB=v.bodyB.parent),d=v.bodyA,h=v.bodyB;var p;u.overlap<c.overlap?p=u:p=c;var m=v.normal,y=v.tangent,w=v.penetration,E=v.supports,x=p.overlap,M=p.axis,T=M.x,A=M.y,S=h.position.x-d.position.x,_=h.position.y-d.position.y;T*S+A*_>=0&&(T=-T,A=-A),m.x=T,m.y=A,y.x=-A,y.y=T,w.x=T*x,w.y=A*x,v.depth=x;var b=n._findSupports(d,h,m,1),C=0;if(a.contains(d.vertices,b[0])&&(E[C++]=b[0]),a.contains(d.vertices,b[1])&&(E[C++]=b[1]),C<2){var I=n._findSupports(h,d,m,-1);a.contains(h.vertices,I[0])&&(E[C++]=I[0]),C<2&&a.contains(h.vertices,I[1])&&(E[C++]=I[1])}return C===0&&(E[C++]=b[0]),v.supportCount=C,v},n._overlapAxes=function(d,h,l,g){var v=h.length,p=l.length,m=h[0].x,y=h[0].y,w=l[0].x,E=l[0].y,x=g.length,M=Number.MAX_VALUE,T=0,A,S,_,b,C,I;for(C=0;C<x;C++){var H=g[C],O=H.x,F=H.y,L=m*O+y*F,U=w*O+E*F,k=L,B=U;for(I=1;I<v;I+=1)b=h[I].x*O+h[I].y*F,b>k?k=b:b<L&&(L=b);for(I=1;I<p;I+=1)b=l[I].x*O+l[I].y*F,b>B?B=b:b<U&&(U=b);if(S=k-U,_=B-L,A=S<_?S:_,A<M&&(M=A,T=C,A<=0))break}d.axis=g[T],d.overlap=M},n._findSupports=function(d,h,l,g){var v=h.vertices,p=v.length,m=d.position.x,y=d.position.y,w=l.x*g,E=l.y*g,x=v[0],M=x,T=w*(m-M.x)+E*(y-M.y),A,S,_;for(_=1;_<p;_+=1)M=v[_],S=w*(m-M.x)+E*(y-M.y),S<T&&(T=S,x=M);return A=v[(p+x.index-1)%p],T=w*(m-A.x)+E*(y-A.y),M=v[(x.index+1)%p],w*(m-M.x)+E*(y-M.y)<T?(f[0]=x,f[1]=M,f):(f[0]=x,f[1]=A,f)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(16);(function(){n.create=function(o,f){var u=o.bodyA,c=o.bodyB,d={id:n.id(u,c),bodyA:u,bodyB:c,collision:o,contacts:[a.create(),a.create()],contactCount:0,separation:0,isActive:!0,isSensor:u.isSensor||c.isSensor,timeCreated:f,timeUpdated:f,inverseMass:0,friction:0,frictionStatic:0,restitution:0,slop:0};return n.update(d,o,f),d},n.update=function(o,f,u){var c=f.supports,d=f.supportCount,h=o.contacts,l=f.parentA,g=f.parentB;o.isActive=!0,o.timeUpdated=u,o.collision=f,o.separation=f.depth,o.inverseMass=l.inverseMass+g.inverseMass,o.friction=l.friction<g.friction?l.friction:g.friction,o.frictionStatic=l.frictionStatic>g.frictionStatic?l.frictionStatic:g.frictionStatic,o.restitution=l.restitution>g.restitution?l.restitution:g.restitution,o.slop=l.slop>g.slop?l.slop:g.slop,o.contactCount=d,f.pair=o;var v=c[0],p=h[0],m=c[1],y=h[1];(y.vertex===v||p.vertex===m)&&(h[1]=p,h[0]=p=y,y=h[1]),p.vertex=v,y.vertex=m},n.setActive=function(o,f,u){f?(o.isActive=!0,o.timeUpdated=u):(o.isActive=!1,o.contactCount=0)},n.id=function(o,f){return o.id<f.id?o.id.toString(36)+":"+f.id.toString(36):f.id.toString(36)+":"+o.id.toString(36)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(3),o=r(2),f=r(7),u=r(1),c=r(11),d=r(0);(function(){n._warming=.4,n._torqueDampen=1,n._minLength=1e-6,n.create=function(h){var l=h;l.bodyA&&!l.pointA&&(l.pointA={x:0,y:0}),l.bodyB&&!l.pointB&&(l.pointB={x:0,y:0});var g=l.bodyA?o.add(l.bodyA.position,l.pointA):l.pointA,v=l.bodyB?o.add(l.bodyB.position,l.pointB):l.pointB,p=o.magnitude(o.sub(g,v));l.length=typeof l.length<"u"?l.length:p,l.id=l.id||d.nextId(),l.label=l.label||"Constraint",l.type="constraint",l.stiffness=l.stiffness||(l.length>0?1:.7),l.damping=l.damping||0,l.angularStiffness=l.angularStiffness||0,l.angleA=l.bodyA?l.bodyA.angle:l.angleA,l.angleB=l.bodyB?l.bodyB.angle:l.angleB,l.plugin={};var m={visible:!0,lineWidth:2,strokeStyle:"#ffffff",type:"line",anchors:!0};return l.length===0&&l.stiffness>.1?(m.type="pin",m.anchors=!1):l.stiffness<.9&&(m.type="spring"),l.render=d.extend(m,l.render),l},n.preSolveAll=function(h){for(var l=0;l<h.length;l+=1){var g=h[l],v=g.constraintImpulse;g.isStatic||v.x===0&&v.y===0&&v.angle===0||(g.position.x+=v.x,g.position.y+=v.y,g.angle+=v.angle)}},n.solveAll=function(h,l){for(var g=d.clamp(l/d._baseDelta,0,1),v=0;v<h.length;v+=1){var p=h[v],m=!p.bodyA||p.bodyA&&p.bodyA.isStatic,y=!p.bodyB||p.bodyB&&p.bodyB.isStatic;(m||y)&&n.solve(h[v],g)}for(v=0;v<h.length;v+=1)p=h[v],m=!p.bodyA||p.bodyA&&p.bodyA.isStatic,y=!p.bodyB||p.bodyB&&p.bodyB.isStatic,!m&&!y&&n.solve(h[v],g)},n.solve=function(h,l){var g=h.bodyA,v=h.bodyB,p=h.pointA,m=h.pointB;if(!(!g&&!v)){g&&!g.isStatic&&(o.rotate(p,g.angle-h.angleA,p),h.angleA=g.angle),v&&!v.isStatic&&(o.rotate(m,v.angle-h.angleB,m),h.angleB=v.angle);var y=p,w=m;if(g&&(y=o.add(g.position,p)),v&&(w=o.add(v.position,m)),!(!y||!w)){var E=o.sub(y,w),x=o.magnitude(E);x<n._minLength&&(x=n._minLength);var M=(x-h.length)/x,T=h.stiffness>=1||h.length===0,A=T?h.stiffness*l:h.stiffness*l*l,S=h.damping*l,_=o.mult(E,M*A),b=(g?g.inverseMass:0)+(v?v.inverseMass:0),C=(g?g.inverseInertia:0)+(v?v.inverseInertia:0),I=b+C,H,O,F,L,U;if(S>0){var k=o.create();F=o.div(E,x),U=o.sub(v&&o.sub(v.position,v.positionPrev)||k,g&&o.sub(g.position,g.positionPrev)||k),L=o.dot(F,U)}g&&!g.isStatic&&(O=g.inverseMass/b,g.constraintImpulse.x-=_.x*O,g.constraintImpulse.y-=_.y*O,g.position.x-=_.x*O,g.position.y-=_.y*O,S>0&&(g.positionPrev.x-=S*F.x*L*O,g.positionPrev.y-=S*F.y*L*O),H=o.cross(p,_)/I*n._torqueDampen*g.inverseInertia*(1-h.angularStiffness),g.constraintImpulse.angle-=H,g.angle-=H),v&&!v.isStatic&&(O=v.inverseMass/b,v.constraintImpulse.x+=_.x*O,v.constraintImpulse.y+=_.y*O,v.position.x+=_.x*O,v.position.y+=_.y*O,S>0&&(v.positionPrev.x+=S*F.x*L*O,v.positionPrev.y+=S*F.y*L*O),H=o.cross(m,_)/I*n._torqueDampen*v.inverseInertia*(1-h.angularStiffness),v.constraintImpulse.angle+=H,v.angle+=H)}}},n.postSolveAll=function(h){for(var l=0;l<h.length;l++){var g=h[l],v=g.constraintImpulse;if(!(g.isStatic||v.x===0&&v.y===0&&v.angle===0)){f.set(g,!1);for(var p=0;p<g.parts.length;p++){var m=g.parts[p];a.translate(m.vertices,v),p>0&&(m.position.x+=v.x,m.position.y+=v.y),v.angle!==0&&(a.rotate(m.vertices,v.angle,g.position),c.rotate(m.axes,v.angle),p>0&&o.rotateAbout(m.position,v.angle,g.position,m.position)),u.update(m.bounds,m.vertices,g.velocity)}v.angle*=n._warming,v.x*=n._warming,v.y*=n._warming}}},n.pointAWorld=function(h){return{x:(h.bodyA?h.bodyA.position.x:0)+(h.pointA?h.pointA.x:0),y:(h.bodyA?h.bodyA.position.y:0)+(h.pointA?h.pointA.y:0)}},n.pointBWorld=function(h){return{x:(h.bodyB?h.bodyB.position.x:0)+(h.pointB?h.pointB.x:0),y:(h.bodyB?h.bodyB.position.y:0)+(h.pointB?h.pointB.y:0)}},n.currentLength=function(h){var l=(h.bodyA?h.bodyA.position.x:0)+(h.pointA?h.pointA.x:0),g=(h.bodyA?h.bodyA.position.y:0)+(h.pointA?h.pointA.y:0),v=(h.bodyB?h.bodyB.position.x:0)+(h.pointB?h.pointB.x:0),p=(h.bodyB?h.bodyB.position.y:0)+(h.pointB?h.pointB.y:0),m=l-v,y=g-p;return Math.sqrt(m*m+y*y)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(2),o=r(0);(function(){n.fromVertices=function(f){for(var u={},c=0;c<f.length;c++){var d=(c+1)%f.length,h=a.normalise({x:f[d].y-f[c].y,y:f[c].x-f[d].x}),l=h.y===0?1/0:h.x/h.y;l=l.toFixed(3).toString(),u[l]=h}return o.values(u)},n.rotate=function(f,u){if(u!==0)for(var c=Math.cos(u),d=Math.sin(u),h=0;h<f.length;h++){var l=f[h],g;g=l.x*c-l.y*d,l.y=l.x*d+l.y*c,l.x=g}}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(3),o=r(0),f=r(4),u=r(1),c=r(2);(function(){n.rectangle=function(d,h,l,g,v){v=v||{};var p={label:"Rectangle Body",position:{x:d,y:h},vertices:a.fromPath("L 0 0 L "+l+" 0 L "+l+" "+g+" L 0 "+g)};if(v.chamfer){var m=v.chamfer;p.vertices=a.chamfer(p.vertices,m.radius,m.quality,m.qualityMin,m.qualityMax),delete v.chamfer}return f.create(o.extend({},p,v))},n.trapezoid=function(d,h,l,g,v,p){p=p||{},v>=1&&o.warn("Bodies.trapezoid: slope parameter must be < 1."),v*=.5;var m=(1-v*2)*l,y=l*v,w=y+m,E=w+y,x;v<.5?x="L 0 0 L "+y+" "+-g+" L "+w+" "+-g+" L "+E+" 0":x="L 0 0 L "+w+" "+-g+" L "+E+" 0";var M={label:"Trapezoid Body",position:{x:d,y:h},vertices:a.fromPath(x)};if(p.chamfer){var T=p.chamfer;M.vertices=a.chamfer(M.vertices,T.radius,T.quality,T.qualityMin,T.qualityMax),delete p.chamfer}return f.create(o.extend({},M,p))},n.circle=function(d,h,l,g,v){g=g||{};var p={label:"Circle Body",circleRadius:l};v=v||25;var m=Math.ceil(Math.max(10,Math.min(v,l)));return m%2===1&&(m+=1),n.polygon(d,h,m,l,o.extend({},p,g))},n.polygon=function(d,h,l,g,v){if(v=v||{},l<3)return n.circle(d,h,g,v);for(var p=2*Math.PI/l,m="",y=p*.5,w=0;w<l;w+=1){var E=y+w*p,x=Math.cos(E)*g,M=Math.sin(E)*g;m+="L "+x.toFixed(3)+" "+M.toFixed(3)+" "}var T={label:"Polygon Body",position:{x:d,y:h},vertices:a.fromPath(m)};if(v.chamfer){var A=v.chamfer;T.vertices=a.chamfer(T.vertices,A.radius,A.quality,A.qualityMin,A.qualityMax),delete v.chamfer}return f.create(o.extend({},T,v))},n.fromVertices=function(d,h,l,g,v,p,m,y){var w=o.getDecomp(),E,x,M,T,A,S,_,b,C,I,H;for(E=!!(w&&w.quickDecomp),g=g||{},M=[],v=typeof v<"u"?v:!1,p=typeof p<"u"?p:.01,m=typeof m<"u"?m:10,y=typeof y<"u"?y:.01,o.isArray(l[0])||(l=[l]),I=0;I<l.length;I+=1)if(S=l[I],T=a.isConvex(S),A=!T,A&&!E&&o.warnOnce("Bodies.fromVertices: Install the 'poly-decomp' library and use Common.setDecomp or provide 'decomp' as a global to decompose concave vertices."),T||!E)T?S=a.clockwiseSort(S):S=a.hull(S),M.push({position:{x:d,y:h},vertices:S});else{var O=S.map(function(X){return[X.x,X.y]});w.makeCCW(O),p!==!1&&w.removeCollinearPoints(O,p),y!==!1&&w.removeDuplicatePoints&&w.removeDuplicatePoints(O,y);var F=w.quickDecomp(O);for(_=0;_<F.length;_++){var L=F[_],U=L.map(function(X){return{x:X[0],y:X[1]}});m>0&&a.area(U)<m||M.push({position:a.centre(U),vertices:U})}}for(_=0;_<M.length;_++)M[_]=f.create(o.extend(M[_],g));if(v){var k=5;for(_=0;_<M.length;_++){var B=M[_];for(b=_+1;b<M.length;b++){var $=M[b];if(u.overlaps(B.bounds,$.bounds)){var ce=B.vertices,he=$.vertices;for(C=0;C<B.vertices.length;C++)for(H=0;H<$.vertices.length;H++){var Re=c.magnitudeSquared(c.sub(ce[(C+1)%ce.length],he[H])),ve=c.magnitudeSquared(c.sub(ce[C],he[(H+1)%he.length]));Re<k&&ve<k&&(ce[C].isInternal=!0,he[H].isInternal=!0)}}}}}return M.length>1?(x=f.create(o.extend({parts:M.slice(0)},g)),f.setPosition(x,{x:d,y:h}),x):M[0]}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(0),o=r(8);(function(){n.create=function(f){var u={bodies:[],collisions:[],pairs:null};return a.extend(u,f)},n.setBodies=function(f,u){f.bodies=u.slice(0)},n.clear=function(f){f.bodies=[],f.collisions=[]},n.collisions=function(f){var u=f.pairs,c=f.bodies,d=c.length,h=n.canCollide,l=o.collides,g=f.collisions,v=0,p,m;for(c.sort(n._compareBoundsX),p=0;p<d;p++){var y=c[p],w=y.bounds,E=y.bounds.max.x,x=y.bounds.max.y,M=y.bounds.min.y,T=y.isStatic||y.isSleeping,A=y.parts.length,S=A===1;for(m=p+1;m<d;m++){var _=c[m],b=_.bounds;if(b.min.x>E)break;if(!(x<b.min.y||M>b.max.y)&&!(T&&(_.isStatic||_.isSleeping))&&h(y.collisionFilter,_.collisionFilter)){var C=_.parts.length;if(S&&C===1){var I=l(y,_,u);I&&(g[v++]=I)}else for(var H=A>1?1:0,O=C>1?1:0,F=H;F<A;F++)for(var L=y.parts[F],w=L.bounds,U=O;U<C;U++){var k=_.parts[U],b=k.bounds;if(!(w.min.x>b.max.x||w.max.x<b.min.x||w.max.y<b.min.y||w.min.y>b.max.y)){var I=l(L,k,u);I&&(g[v++]=I)}}}}}return g.length!==v&&(g.length=v),g},n.canCollide=function(f,u){return f.group===u.group&&f.group!==0?f.group>0:(f.mask&u.category)!==0&&(u.mask&f.category)!==0},n._compareBoundsX=function(f,u){return f.bounds.min.x-u.bounds.min.x}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(0);(function(){n.create=function(o){var f={};return o||a.log("Mouse.create: element was undefined, defaulting to document.body","warn"),f.element=o||document.body,f.absolute={x:0,y:0},f.position={x:0,y:0},f.mousedownPosition={x:0,y:0},f.mouseupPosition={x:0,y:0},f.offset={x:0,y:0},f.scale={x:1,y:1},f.wheelDelta=0,f.button=-1,f.pixelRatio=parseInt(f.element.getAttribute("data-pixel-ratio"),10)||1,f.sourceEvents={mousemove:null,mousedown:null,mouseup:null,mousewheel:null},f.mousemove=function(u){var c=n._getRelativeMousePosition(u,f.element,f.pixelRatio),d=u.changedTouches;d&&(f.button=0,u.preventDefault()),f.absolute.x=c.x,f.absolute.y=c.y,f.position.x=f.absolute.x*f.scale.x+f.offset.x,f.position.y=f.absolute.y*f.scale.y+f.offset.y,f.sourceEvents.mousemove=u},f.mousedown=function(u){var c=n._getRelativeMousePosition(u,f.element,f.pixelRatio),d=u.changedTouches;d?(f.button=0,u.preventDefault()):f.button=u.button,f.absolute.x=c.x,f.absolute.y=c.y,f.position.x=f.absolute.x*f.scale.x+f.offset.x,f.position.y=f.absolute.y*f.scale.y+f.offset.y,f.mousedownPosition.x=f.position.x,f.mousedownPosition.y=f.position.y,f.sourceEvents.mousedown=u},f.mouseup=function(u){var c=n._getRelativeMousePosition(u,f.element,f.pixelRatio),d=u.changedTouches;d&&u.preventDefault(),f.button=-1,f.absolute.x=c.x,f.absolute.y=c.y,f.position.x=f.absolute.x*f.scale.x+f.offset.x,f.position.y=f.absolute.y*f.scale.y+f.offset.y,f.mouseupPosition.x=f.position.x,f.mouseupPosition.y=f.position.y,f.sourceEvents.mouseup=u},f.mousewheel=function(u){f.wheelDelta=Math.max(-1,Math.min(1,u.wheelDelta||-u.detail)),u.preventDefault(),f.sourceEvents.mousewheel=u},n.setElement(f,f.element),f},n.setElement=function(o,f){o.element=f,f.addEventListener("mousemove",o.mousemove,{passive:!0}),f.addEventListener("mousedown",o.mousedown,{passive:!0}),f.addEventListener("mouseup",o.mouseup,{passive:!0}),f.addEventListener("wheel",o.mousewheel,{passive:!1}),f.addEventListener("touchmove",o.mousemove,{passive:!1}),f.addEventListener("touchstart",o.mousedown,{passive:!1}),f.addEventListener("touchend",o.mouseup,{passive:!1})},n.clearSourceEvents=function(o){o.sourceEvents.mousemove=null,o.sourceEvents.mousedown=null,o.sourceEvents.mouseup=null,o.sourceEvents.mousewheel=null,o.wheelDelta=0},n.setOffset=function(o,f){o.offset.x=f.x,o.offset.y=f.y,o.position.x=o.absolute.x*o.scale.x+o.offset.x,o.position.y=o.absolute.y*o.scale.y+o.offset.y},n.setScale=function(o,f){o.scale.x=f.x,o.scale.y=f.y,o.position.x=o.absolute.x*o.scale.x+o.offset.x,o.position.y=o.absolute.y*o.scale.y+o.offset.y},n._getRelativeMousePosition=function(o,f,u){var c=f.getBoundingClientRect(),d=document.documentElement||document.body.parentNode||document.body,h=window.pageXOffset!==void 0?window.pageXOffset:d.scrollLeft,l=window.pageYOffset!==void 0?window.pageYOffset:d.scrollTop,g=o.changedTouches,v,p;return g?(v=g[0].pageX-c.left-h,p=g[0].pageY-c.top-l):(v=o.pageX-c.left-h,p=o.pageY-c.top-l),{x:v/(f.clientWidth/(f.width||f.clientWidth)*u),y:p/(f.clientHeight/(f.height||f.clientHeight)*u)}}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(0);(function(){n._registry={},n.register=function(o){if(n.isPlugin(o)||a.warn("Plugin.register:",n.toString(o),"does not implement all required fields."),o.name in n._registry){var f=n._registry[o.name],u=n.versionParse(o.version).number,c=n.versionParse(f.version).number;u>c?(a.warn("Plugin.register:",n.toString(f),"was upgraded to",n.toString(o)),n._registry[o.name]=o):u<c?a.warn("Plugin.register:",n.toString(f),"can not be downgraded to",n.toString(o)):o!==f&&a.warn("Plugin.register:",n.toString(o),"is already registered to different plugin object")}else n._registry[o.name]=o;return o},n.resolve=function(o){return n._registry[n.dependencyParse(o).name]},n.toString=function(o){return typeof o=="string"?o:(o.name||"anonymous")+"@"+(o.version||o.range||"0.0.0")},n.isPlugin=function(o){return o&&o.name&&o.version&&o.install},n.isUsed=function(o,f){return o.used.indexOf(f)>-1},n.isFor=function(o,f){var u=o.for&&n.dependencyParse(o.for);return!o.for||f.name===u.name&&n.versionSatisfies(f.version,u.range)},n.use=function(o,f){if(o.uses=(o.uses||[]).concat(f||[]),o.uses.length===0){a.warn("Plugin.use:",n.toString(o),"does not specify any dependencies to install.");return}for(var u=n.dependencies(o),c=a.topologicalSort(u),d=[],h=0;h<c.length;h+=1)if(c[h]!==o.name){var l=n.resolve(c[h]);if(!l){d.push("❌ "+c[h]);continue}n.isUsed(o,l.name)||(n.isFor(l,o)||(a.warn("Plugin.use:",n.toString(l),"is for",l.for,"but installed on",n.toString(o)+"."),l._warned=!0),l.install?l.install(o):(a.warn("Plugin.use:",n.toString(l),"does not specify an install function."),l._warned=!0),l._warned?(d.push("🔶 "+n.toString(l)),delete l._warned):d.push("✅ "+n.toString(l)),o.used.push(l.name))}d.length>0&&a.info(d.join("  "))},n.dependencies=function(o,f){var u=n.dependencyParse(o),c=u.name;if(f=f||{},!(c in f)){o=n.resolve(o)||o,f[c]=a.map(o.uses||[],function(h){n.isPlugin(h)&&n.register(h);var l=n.dependencyParse(h),g=n.resolve(h);return g&&!n.versionSatisfies(g.version,l.range)?(a.warn("Plugin.dependencies:",n.toString(g),"does not satisfy",n.toString(l),"used by",n.toString(u)+"."),g._warned=!0,o._warned=!0):g||(a.warn("Plugin.dependencies:",n.toString(h),"used by",n.toString(u),"could not be resolved."),o._warned=!0),l.name});for(var d=0;d<f[c].length;d+=1)n.dependencies(f[c][d],f);return f}},n.dependencyParse=function(o){if(a.isString(o)){var f=/^[\w-]+(@(\*|[\^~]?\d+\.\d+\.\d+(-[0-9A-Za-z-+]+)?))?$/;return f.test(o)||a.warn("Plugin.dependencyParse:",o,"is not a valid dependency string."),{name:o.split("@")[0],range:o.split("@")[1]||"*"}}return{name:o.name,range:o.range||o.version}},n.versionParse=function(o){var f=/^(\*)|(\^|~|>=|>)?\s*((\d+)\.(\d+)\.(\d+))(-[0-9A-Za-z-+]+)?$/;f.test(o)||a.warn("Plugin.versionParse:",o,"is not a valid version or range.");var u=f.exec(o),c=Number(u[4]),d=Number(u[5]),h=Number(u[6]);return{isRange:!!(u[1]||u[2]),version:u[3],range:o,operator:u[1]||u[2]||"",major:c,minor:d,patch:h,parts:[c,d,h],prerelease:u[7],number:c*1e8+d*1e4+h}},n.versionSatisfies=function(o,f){f=f||"*";var u=n.versionParse(f),c=n.versionParse(o);if(u.isRange){if(u.operator==="*"||o==="*")return!0;if(u.operator===">")return c.number>u.number;if(u.operator===">=")return c.number>=u.number;if(u.operator==="~")return c.major===u.major&&c.minor===u.minor&&c.patch>=u.patch;if(u.operator==="^")return u.major>0?c.major===u.major&&c.number>=u.number:u.minor>0?c.minor===u.minor&&c.patch>=u.patch:c.patch===u.patch}return o===f||o==="*"}})()}),(function(t,i){var r={};t.exports=r,(function(){r.create=function(n){return{vertex:n,normalImpulse:0,tangentImpulse:0}}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(7),o=r(18),f=r(13),u=r(19),c=r(5),d=r(6),h=r(10),l=r(0),g=r(4);(function(){n._deltaMax=1e3/60,n.create=function(v){v=v||{};var p={positionIterations:6,velocityIterations:4,constraintIterations:2,enableSleeping:!1,events:[],plugin:{},gravity:{x:0,y:1,scale:.001},timing:{timestamp:0,timeScale:1,lastDelta:0,lastElapsed:0,lastUpdatesPerFrame:0}},m=l.extend(p,v);return m.world=v.world||d.create({label:"World"}),m.pairs=v.pairs||u.create(),m.detector=v.detector||f.create(),m.detector.pairs=m.pairs,m.grid={buckets:[]},m.world.gravity=m.gravity,m.broadphase=m.grid,m.metrics={},m},n.update=function(v,p){var m=l.now(),y=v.world,w=v.detector,E=v.pairs,x=v.timing,M=x.timestamp,T;p>n._deltaMax&&l.warnOnce("Matter.Engine.update: delta argument is recommended to be less than or equal to",n._deltaMax.toFixed(3),"ms."),p=typeof p<"u"?p:l._baseDelta,p*=x.timeScale,x.timestamp+=p,x.lastDelta=p;var A={timestamp:x.timestamp,delta:p};c.trigger(v,"beforeUpdate",A);var S=d.allBodies(y),_=d.allConstraints(y);for(y.isModified&&(f.setBodies(w,S),d.setModified(y,!1,!1,!0)),v.enableSleeping&&a.update(S,p),n._bodiesApplyGravity(S,v.gravity),p>0&&n._bodiesUpdate(S,p),c.trigger(v,"beforeSolve",A),h.preSolveAll(S),T=0;T<v.constraintIterations;T++)h.solveAll(_,p);h.postSolveAll(S);var b=f.collisions(w);u.update(E,b,M),v.enableSleeping&&a.afterCollisions(E.list),E.collisionStart.length>0&&c.trigger(v,"collisionStart",{pairs:E.collisionStart,timestamp:x.timestamp,delta:p});var C=l.clamp(20/v.positionIterations,0,1);for(o.preSolvePosition(E.list),T=0;T<v.positionIterations;T++)o.solvePosition(E.list,p,C);for(o.postSolvePosition(S),h.preSolveAll(S),T=0;T<v.constraintIterations;T++)h.solveAll(_,p);for(h.postSolveAll(S),o.preSolveVelocity(E.list),T=0;T<v.velocityIterations;T++)o.solveVelocity(E.list,p);return n._bodiesUpdateVelocities(S),E.collisionActive.length>0&&c.trigger(v,"collisionActive",{pairs:E.collisionActive,timestamp:x.timestamp,delta:p}),E.collisionEnd.length>0&&c.trigger(v,"collisionEnd",{pairs:E.collisionEnd,timestamp:x.timestamp,delta:p}),n._bodiesClearForces(S),c.trigger(v,"afterUpdate",A),v.timing.lastElapsed=l.now()-m,v},n.merge=function(v,p){if(l.extend(v,p),p.world){v.world=p.world,n.clear(v);for(var m=d.allBodies(v.world),y=0;y<m.length;y++){var w=m[y];a.set(w,!1),w.id=l.nextId()}}},n.clear=function(v){u.clear(v.pairs),f.clear(v.detector)},n._bodiesClearForces=function(v){for(var p=v.length,m=0;m<p;m++){var y=v[m];y.force.x=0,y.force.y=0,y.torque=0}},n._bodiesApplyGravity=function(v,p){var m=typeof p.scale<"u"?p.scale:.001,y=v.length;if(!(p.x===0&&p.y===0||m===0))for(var w=0;w<y;w++){var E=v[w];E.isStatic||E.isSleeping||(E.force.y+=E.mass*p.y*m,E.force.x+=E.mass*p.x*m)}},n._bodiesUpdate=function(v,p){for(var m=v.length,y=0;y<m;y++){var w=v[y];w.isStatic||w.isSleeping||g.update(w,p)}},n._bodiesUpdateVelocities=function(v){for(var p=v.length,m=0;m<p;m++)g.updateVelocities(v[m])}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(3),o=r(0),f=r(1);(function(){n._restingThresh=2,n._restingThreshTangent=Math.sqrt(6),n._positionDampen=.9,n._positionWarming=.8,n._frictionNormalMultiplier=5,n._frictionMaxStatic=Number.MAX_VALUE,n.preSolvePosition=function(u){var c,d,h,l=u.length;for(c=0;c<l;c++)d=u[c],d.isActive&&(h=d.contactCount,d.collision.parentA.totalContacts+=h,d.collision.parentB.totalContacts+=h)},n.solvePosition=function(u,c,d){var h,l,g,v,p,m,y,w,E=n._positionDampen*(d||1),x=o.clamp(c/o._baseDelta,0,1),M=u.length;for(h=0;h<M;h++)l=u[h],!(!l.isActive||l.isSensor)&&(g=l.collision,v=g.parentA,p=g.parentB,m=g.normal,l.separation=g.depth+m.x*(p.positionImpulse.x-v.positionImpulse.x)+m.y*(p.positionImpulse.y-v.positionImpulse.y));for(h=0;h<M;h++)l=u[h],!(!l.isActive||l.isSensor)&&(g=l.collision,v=g.parentA,p=g.parentB,m=g.normal,w=l.separation-l.slop*x,(v.isStatic||p.isStatic)&&(w*=2),v.isStatic||v.isSleeping||(y=E/v.totalContacts,v.positionImpulse.x+=m.x*w*y,v.positionImpulse.y+=m.y*w*y),p.isStatic||p.isSleeping||(y=E/p.totalContacts,p.positionImpulse.x-=m.x*w*y,p.positionImpulse.y-=m.y*w*y))},n.postSolvePosition=function(u){for(var c=n._positionWarming,d=u.length,h=a.translate,l=f.update,g=0;g<d;g++){var v=u[g],p=v.positionImpulse,m=p.x,y=p.y,w=v.velocity;if(v.totalContacts=0,m!==0||y!==0){for(var E=0;E<v.parts.length;E++){var x=v.parts[E];h(x.vertices,p),l(x.bounds,x.vertices,w),x.position.x+=m,x.position.y+=y}v.positionPrev.x+=m,v.positionPrev.y+=y,m*w.x+y*w.y<0?(p.x=0,p.y=0):(p.x*=c,p.y*=c)}}},n.preSolveVelocity=function(u){var c=u.length,d,h;for(d=0;d<c;d++){var l=u[d];if(!(!l.isActive||l.isSensor)){var g=l.contacts,v=l.contactCount,p=l.collision,m=p.parentA,y=p.parentB,w=p.normal,E=p.tangent;for(h=0;h<v;h++){var x=g[h],M=x.vertex,T=x.normalImpulse,A=x.tangentImpulse;if(T!==0||A!==0){var S=w.x*T+E.x*A,_=w.y*T+E.y*A;m.isStatic||m.isSleeping||(m.positionPrev.x+=S*m.inverseMass,m.positionPrev.y+=_*m.inverseMass,m.anglePrev+=m.inverseInertia*((M.x-m.position.x)*_-(M.y-m.position.y)*S)),y.isStatic||y.isSleeping||(y.positionPrev.x-=S*y.inverseMass,y.positionPrev.y-=_*y.inverseMass,y.anglePrev-=y.inverseInertia*((M.x-y.position.x)*_-(M.y-y.position.y)*S))}}}}},n.solveVelocity=function(u,c){var d=c/o._baseDelta,h=d*d,l=h*d,g=-n._restingThresh*d,v=n._restingThreshTangent,p=n._frictionNormalMultiplier*d,m=n._frictionMaxStatic,y=u.length,w,E,x,M;for(x=0;x<y;x++){var T=u[x];if(!(!T.isActive||T.isSensor)){var A=T.collision,S=A.parentA,_=A.parentB,b=A.normal.x,C=A.normal.y,I=A.tangent.x,H=A.tangent.y,O=T.inverseMass,F=T.friction*T.frictionStatic*p,L=T.contacts,U=T.contactCount,k=1/U,B=S.position.x-S.positionPrev.x,$=S.position.y-S.positionPrev.y,ce=S.angle-S.anglePrev,he=_.position.x-_.positionPrev.x,Re=_.position.y-_.positionPrev.y,ve=_.angle-_.anglePrev;for(M=0;M<U;M++){var X=L[M],j=X.vertex,ae=j.x-S.position.x,we=j.y-S.position.y,fe=j.x-_.position.x,Ue=j.y-_.position.y,qe=B-we*ce,N=$+ae*ce,et=he-Ue*ve,Ne=Re+fe*ve,Pe=qe-et,_e=N-Ne,$e=b*Pe+C*_e,me=I*Pe+H*_e,Fe=T.separation+$e,at=Math.min(Fe,1);at=Fe<0?0:at;var it=at*F;me<-it||me>it?(E=me>0?me:-me,w=T.friction*(me>0?1:-1)*l,w<-E?w=-E:w>E&&(w=E)):(w=me,E=m);var D=ae*C-we*b,R=fe*C-Ue*b,W=k/(O+S.inverseInertia*D*D+_.inverseInertia*R*R),J=(1+T.restitution)*$e*W;if(w*=W,$e<g)X.normalImpulse=0;else{var ee=X.normalImpulse;X.normalImpulse+=J,X.normalImpulse>0&&(X.normalImpulse=0),J=X.normalImpulse-ee}if(me<-v||me>v)X.tangentImpulse=0;else{var Z=X.tangentImpulse;X.tangentImpulse+=w,X.tangentImpulse<-E&&(X.tangentImpulse=-E),X.tangentImpulse>E&&(X.tangentImpulse=E),w=X.tangentImpulse-Z}var Se=b*J+I*w,se=C*J+H*w;S.isStatic||S.isSleeping||(S.positionPrev.x+=Se*S.inverseMass,S.positionPrev.y+=se*S.inverseMass,S.anglePrev+=(ae*se-we*Se)*S.inverseInertia),_.isStatic||_.isSleeping||(_.positionPrev.x-=Se*_.inverseMass,_.positionPrev.y-=se*_.inverseMass,_.anglePrev-=(fe*se-Ue*Se)*_.inverseInertia)}}}}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(9),o=r(0);(function(){n.create=function(f){return o.extend({table:{},list:[],collisionStart:[],collisionActive:[],collisionEnd:[]},f)},n.update=function(f,u,c){var d=a.update,h=a.create,l=a.setActive,g=f.table,v=f.list,p=v.length,m=p,y=f.collisionStart,w=f.collisionEnd,E=f.collisionActive,x=u.length,M=0,T=0,A=0,S,_,b;for(b=0;b<x;b++)S=u[b],_=S.pair,_?(_.isActive&&(E[A++]=_),d(_,S,c)):(_=h(S,c),g[_.id]=_,y[M++]=_,v[m++]=_);for(m=0,p=v.length,b=0;b<p;b++)_=v[b],_.timeUpdated>=c?v[m++]=_:(l(_,!1,c),_.collision.bodyA.sleepCounter>0&&_.collision.bodyB.sleepCounter>0?v[m++]=_:(w[T++]=_,delete g[_.id]));v.length!==m&&(v.length=m),y.length!==M&&(y.length=M),w.length!==T&&(w.length=T),E.length!==A&&(E.length=A)},n.clear=function(f){return f.table={},f.list.length=0,f.collisionStart.length=0,f.collisionActive.length=0,f.collisionEnd.length=0,f}})()}),(function(t,i,r){var n=t.exports=r(21);n.Axes=r(11),n.Bodies=r(12),n.Body=r(4),n.Bounds=r(1),n.Collision=r(8),n.Common=r(0),n.Composite=r(6),n.Composites=r(22),n.Constraint=r(10),n.Contact=r(16),n.Detector=r(13),n.Engine=r(17),n.Events=r(5),n.Grid=r(23),n.Mouse=r(14),n.MouseConstraint=r(24),n.Pair=r(9),n.Pairs=r(19),n.Plugin=r(15),n.Query=r(25),n.Render=r(26),n.Resolver=r(18),n.Runner=r(27),n.SAT=r(28),n.Sleeping=r(7),n.Svg=r(29),n.Vector=r(2),n.Vertices=r(3),n.World=r(30),n.Engine.run=n.Runner.run,n.Common.deprecated(n.Engine,"run","Engine.run ➤ use Matter.Runner.run(engine) instead")}),(function(t,i,r){var n={};t.exports=n;var a=r(15),o=r(0);(function(){n.name="matter-js",n.version="0.20.0",n.uses=[],n.used=[],n.use=function(){a.use(n,Array.prototype.slice.call(arguments))},n.before=function(f,u){return f=f.replace(/^Matter./,""),o.chainPathBefore(n,f,u)},n.after=function(f,u){return f=f.replace(/^Matter./,""),o.chainPathAfter(n,f,u)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(6),o=r(10),f=r(0),u=r(4),c=r(12),d=f.deprecated;(function(){n.stack=function(h,l,g,v,p,m,y){for(var w=a.create({label:"Stack"}),E=h,x=l,M,T=0,A=0;A<v;A++){for(var S=0,_=0;_<g;_++){var b=y(E,x,_,A,M,T);if(b){var C=b.bounds.max.y-b.bounds.min.y,I=b.bounds.max.x-b.bounds.min.x;C>S&&(S=C),u.translate(b,{x:I*.5,y:C*.5}),E=b.bounds.max.x+p,a.addBody(w,b),M=b,T+=1}else E+=p}x+=S+m,E=h}return w},n.chain=function(h,l,g,v,p,m){for(var y=h.bodies,w=1;w<y.length;w++){var E=y[w-1],x=y[w],M=E.bounds.max.y-E.bounds.min.y,T=E.bounds.max.x-E.bounds.min.x,A=x.bounds.max.y-x.bounds.min.y,S=x.bounds.max.x-x.bounds.min.x,_={bodyA:E,pointA:{x:T*l,y:M*g},bodyB:x,pointB:{x:S*v,y:A*p}},b=f.extend(_,m);a.addConstraint(h,o.create(b))}return h.label+=" Chain",h},n.mesh=function(h,l,g,v,p){var m=h.bodies,y,w,E,x,M;for(y=0;y<g;y++){for(w=1;w<l;w++)E=m[w-1+y*l],x=m[w+y*l],a.addConstraint(h,o.create(f.extend({bodyA:E,bodyB:x},p)));if(y>0)for(w=0;w<l;w++)E=m[w+(y-1)*l],x=m[w+y*l],a.addConstraint(h,o.create(f.extend({bodyA:E,bodyB:x},p))),v&&w>0&&(M=m[w-1+(y-1)*l],a.addConstraint(h,o.create(f.extend({bodyA:M,bodyB:x},p)))),v&&w<l-1&&(M=m[w+1+(y-1)*l],a.addConstraint(h,o.create(f.extend({bodyA:M,bodyB:x},p))))}return h.label+=" Mesh",h},n.pyramid=function(h,l,g,v,p,m,y){return n.stack(h,l,g,v,p,m,function(w,E,x,M,T,A){var S=Math.min(v,Math.ceil(g/2)),_=T?T.bounds.max.x-T.bounds.min.x:0;if(!(M>S)){M=S-M;var b=M,C=g-1-M;if(!(x<b||x>C)){A===1&&u.translate(T,{x:(x+(g%2===1?1:-1))*_,y:0});var I=T?x*_:0;return y(h+I+x*p,E,x,M,T,A)}}})},n.newtonsCradle=function(h,l,g,v,p){for(var m=a.create({label:"Newtons Cradle"}),y=0;y<g;y++){var w=1.9,E=c.circle(h+y*(v*w),l+p,v,{inertia:1/0,restitution:1,friction:0,frictionAir:1e-4,slop:1}),x=o.create({pointA:{x:h+y*(v*w),y:l},bodyB:E});a.addBody(m,E),a.addConstraint(m,x)}return m},d(n,"newtonsCradle","Composites.newtonsCradle ➤ moved to newtonsCradle example"),n.car=function(h,l,g,v,p){var m=u.nextGroup(!0),y=20,w=-g*.5+y,E=g*.5-y,x=0,M=a.create({label:"Car"}),T=c.rectangle(h,l,g,v,{collisionFilter:{group:m},chamfer:{radius:v*.5},density:2e-4}),A=c.circle(h+w,l+x,p,{collisionFilter:{group:m},friction:.8}),S=c.circle(h+E,l+x,p,{collisionFilter:{group:m},friction:.8}),_=o.create({bodyB:T,pointB:{x:w,y:x},bodyA:A,stiffness:1,length:0}),b=o.create({bodyB:T,pointB:{x:E,y:x},bodyA:S,stiffness:1,length:0});return a.addBody(M,T),a.addBody(M,A),a.addBody(M,S),a.addConstraint(M,_),a.addConstraint(M,b),M},d(n,"car","Composites.car ➤ moved to car example"),n.softBody=function(h,l,g,v,p,m,y,w,E,x){E=f.extend({inertia:1/0},E),x=f.extend({stiffness:.2,render:{type:"line",anchors:!1}},x);var M=n.stack(h,l,g,v,p,m,function(T,A){return c.circle(T,A,w,E)});return n.mesh(M,g,v,y,x),M.label="Soft Body",M},d(n,"softBody","Composites.softBody ➤ moved to softBody and cloth examples")})()}),(function(t,i,r){var n={};t.exports=n;var a=r(9),o=r(0),f=o.deprecated;(function(){n.create=function(u){var c={buckets:{},pairs:{},pairsList:[],bucketWidth:48,bucketHeight:48};return o.extend(c,u)},n.update=function(u,c,d,h){var l,g,v,p=d.world,m=u.buckets,y,w,E=!1;for(l=0;l<c.length;l++){var x=c[l];if(!(x.isSleeping&&!h)&&!(p.bounds&&(x.bounds.max.x<p.bounds.min.x||x.bounds.min.x>p.bounds.max.x||x.bounds.max.y<p.bounds.min.y||x.bounds.min.y>p.bounds.max.y))){var M=n._getRegion(u,x);if(!x.region||M.id!==x.region.id||h){(!x.region||h)&&(x.region=M);var T=n._regionUnion(M,x.region);for(g=T.startCol;g<=T.endCol;g++)for(v=T.startRow;v<=T.endRow;v++){w=n._getBucketId(g,v),y=m[w];var A=g>=M.startCol&&g<=M.endCol&&v>=M.startRow&&v<=M.endRow,S=g>=x.region.startCol&&g<=x.region.endCol&&v>=x.region.startRow&&v<=x.region.endRow;!A&&S&&S&&y&&n._bucketRemoveBody(u,y,x),(x.region===M||A&&!S||h)&&(y||(y=n._createBucket(m,w)),n._bucketAddBody(u,y,x))}x.region=M,E=!0}}}E&&(u.pairsList=n._createActivePairsList(u))},f(n,"update","Grid.update ➤ replaced by Matter.Detector"),n.clear=function(u){u.buckets={},u.pairs={},u.pairsList=[]},f(n,"clear","Grid.clear ➤ replaced by Matter.Detector"),n._regionUnion=function(u,c){var d=Math.min(u.startCol,c.startCol),h=Math.max(u.endCol,c.endCol),l=Math.min(u.startRow,c.startRow),g=Math.max(u.endRow,c.endRow);return n._createRegion(d,h,l,g)},n._getRegion=function(u,c){var d=c.bounds,h=Math.floor(d.min.x/u.bucketWidth),l=Math.floor(d.max.x/u.bucketWidth),g=Math.floor(d.min.y/u.bucketHeight),v=Math.floor(d.max.y/u.bucketHeight);return n._createRegion(h,l,g,v)},n._createRegion=function(u,c,d,h){return{id:u+","+c+","+d+","+h,startCol:u,endCol:c,startRow:d,endRow:h}},n._getBucketId=function(u,c){return"C"+u+"R"+c},n._createBucket=function(u,c){var d=u[c]=[];return d},n._bucketAddBody=function(u,c,d){var h=u.pairs,l=a.id,g=c.length,v;for(v=0;v<g;v++){var p=c[v];if(!(d.id===p.id||d.isStatic&&p.isStatic)){var m=l(d,p),y=h[m];y?y[2]+=1:h[m]=[d,p,1]}}c.push(d)},n._bucketRemoveBody=function(u,c,d){var h=u.pairs,l=a.id,g;c.splice(o.indexOf(c,d),1);var v=c.length;for(g=0;g<v;g++){var p=h[l(d,c[g])];p&&(p[2]-=1)}},n._createActivePairsList=function(u){var c,d=u.pairs,h=o.keys(d),l=h.length,g=[],v;for(v=0;v<l;v++)c=d[h[v]],c[2]>0?g.push(c):delete d[h[v]];return g}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(3),o=r(7),f=r(14),u=r(5),c=r(13),d=r(10),h=r(6),l=r(0),g=r(1);(function(){n.create=function(v,p){var m=(v?v.mouse:null)||(p?p.mouse:null);m||(v&&v.render&&v.render.canvas?m=f.create(v.render.canvas):p&&p.element?m=f.create(p.element):(m=f.create(),l.warn("MouseConstraint.create: options.mouse was undefined, options.element was undefined, may not function as expected")));var y=d.create({label:"Mouse Constraint",pointA:m.position,pointB:{x:0,y:0},length:.01,stiffness:.1,angularStiffness:1,render:{strokeStyle:"#90EE90",lineWidth:3}}),w={type:"mouseConstraint",mouse:m,element:null,body:null,constraint:y,collisionFilter:{category:1,mask:4294967295,group:0}},E=l.extend(w,p);return u.on(v,"beforeUpdate",function(){var x=h.allBodies(v.world);n.update(E,x),n._triggerEvents(E)}),E},n.update=function(v,p){var m=v.mouse,y=v.constraint,w=v.body;if(m.button===0){if(y.bodyB)o.set(y.bodyB,!1),y.pointA=m.position;else for(var E=0;E<p.length;E++)if(w=p[E],g.contains(w.bounds,m.position)&&c.canCollide(w.collisionFilter,v.collisionFilter))for(var x=w.parts.length>1?1:0;x<w.parts.length;x++){var M=w.parts[x];if(a.contains(M.vertices,m.position)){y.pointA=m.position,y.bodyB=v.body=w,y.pointB={x:m.position.x-w.position.x,y:m.position.y-w.position.y},y.angleB=w.angle,o.set(w,!1),u.trigger(v,"startdrag",{mouse:m,body:w});break}}}else y.bodyB=v.body=null,y.pointB=null,w&&u.trigger(v,"enddrag",{mouse:m,body:w})},n._triggerEvents=function(v){var p=v.mouse,m=p.sourceEvents;m.mousemove&&u.trigger(v,"mousemove",{mouse:p}),m.mousedown&&u.trigger(v,"mousedown",{mouse:p}),m.mouseup&&u.trigger(v,"mouseup",{mouse:p}),f.clearSourceEvents(p)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(2),o=r(8),f=r(1),u=r(12),c=r(3);(function(){n.collides=function(d,h){for(var l=[],g=h.length,v=d.bounds,p=o.collides,m=f.overlaps,y=0;y<g;y++){var w=h[y],E=w.parts.length,x=E===1?0:1;if(m(w.bounds,v))for(var M=x;M<E;M++){var T=w.parts[M];if(m(T.bounds,v)){var A=p(T,d);if(A){l.push(A);break}}}}return l},n.ray=function(d,h,l,g){g=g||1e-100;for(var v=a.angle(h,l),p=a.magnitude(a.sub(h,l)),m=(l.x+h.x)*.5,y=(l.y+h.y)*.5,w=u.rectangle(m,y,p,g,{angle:v}),E=n.collides(w,d),x=0;x<E.length;x+=1){var M=E[x];M.body=M.bodyB=M.bodyA}return E},n.region=function(d,h,l){for(var g=[],v=0;v<d.length;v++){var p=d[v],m=f.overlaps(p.bounds,h);(m&&!l||!m&&l)&&g.push(p)}return g},n.point=function(d,h){for(var l=[],g=0;g<d.length;g++){var v=d[g];if(f.contains(v.bounds,h))for(var p=v.parts.length===1?0:1;p<v.parts.length;p++){var m=v.parts[p];if(f.contains(m.bounds,h)&&c.contains(m.vertices,h)){l.push(v);break}}}return l}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(4),o=r(0),f=r(6),u=r(1),c=r(5),d=r(2),h=r(14);(function(){var l,g;typeof window<"u"&&(l=window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame||window.msRequestAnimationFrame||function(x){window.setTimeout(function(){x(o.now())},1e3/60)},g=window.cancelAnimationFrame||window.mozCancelAnimationFrame||window.webkitCancelAnimationFrame||window.msCancelAnimationFrame),n._goodFps=30,n._goodDelta=1e3/60,n.create=function(x){var M={engine:null,element:null,canvas:null,mouse:null,frameRequestId:null,timing:{historySize:60,delta:0,deltaHistory:[],lastTime:0,lastTimestamp:0,lastElapsed:0,timestampElapsed:0,timestampElapsedHistory:[],engineDeltaHistory:[],engineElapsedHistory:[],engineUpdatesHistory:[],elapsedHistory:[]},options:{width:800,height:600,pixelRatio:1,background:"#14151f",wireframeBackground:"#14151f",wireframeStrokeStyle:"#bbb",hasBounds:!!x.bounds,enabled:!0,wireframes:!0,showSleeping:!0,showDebug:!1,showStats:!1,showPerformance:!1,showBounds:!1,showVelocity:!1,showCollisions:!1,showSeparations:!1,showAxes:!1,showPositions:!1,showAngleIndicator:!1,showIds:!1,showVertexNumbers:!1,showConvexHulls:!1,showInternalEdges:!1,showMousePosition:!1}},T=o.extend(M,x);return T.canvas&&(T.canvas.width=T.options.width||T.canvas.width,T.canvas.height=T.options.height||T.canvas.height),T.mouse=x.mouse,T.engine=x.engine,T.canvas=T.canvas||m(T.options.width,T.options.height),T.context=T.canvas.getContext("2d"),T.textures={},T.bounds=T.bounds||{min:{x:0,y:0},max:{x:T.canvas.width,y:T.canvas.height}},T.controller=n,T.options.showBroadphase=!1,T.options.pixelRatio!==1&&n.setPixelRatio(T,T.options.pixelRatio),o.isElement(T.element)&&T.element.appendChild(T.canvas),T},n.run=function(x){(function M(T){x.frameRequestId=l(M),v(x,T),n.world(x,T),x.context.setTransform(x.options.pixelRatio,0,0,x.options.pixelRatio,0,0),(x.options.showStats||x.options.showDebug)&&n.stats(x,x.context,T),(x.options.showPerformance||x.options.showDebug)&&n.performance(x,x.context,T),x.context.setTransform(1,0,0,1,0,0)})()},n.stop=function(x){g(x.frameRequestId)},n.setPixelRatio=function(x,M){var T=x.options,A=x.canvas;M==="auto"&&(M=y(A)),T.pixelRatio=M,A.setAttribute("data-pixel-ratio",M),A.width=T.width*M,A.height=T.height*M,A.style.width=T.width+"px",A.style.height=T.height+"px"},n.setSize=function(x,M,T){x.options.width=M,x.options.height=T,x.bounds.max.x=x.bounds.min.x+M,x.bounds.max.y=x.bounds.min.y+T,x.options.pixelRatio!==1?n.setPixelRatio(x,x.options.pixelRatio):(x.canvas.width=M,x.canvas.height=T)},n.lookAt=function(x,M,T,A){A=typeof A<"u"?A:!0,M=o.isArray(M)?M:[M],T=T||{x:0,y:0};for(var S={min:{x:1/0,y:1/0},max:{x:-1/0,y:-1/0}},_=0;_<M.length;_+=1){var b=M[_],C=b.bounds?b.bounds.min:b.min||b.position||b,I=b.bounds?b.bounds.max:b.max||b.position||b;C&&I&&(C.x<S.min.x&&(S.min.x=C.x),I.x>S.max.x&&(S.max.x=I.x),C.y<S.min.y&&(S.min.y=C.y),I.y>S.max.y&&(S.max.y=I.y))}var H=S.max.x-S.min.x+2*T.x,O=S.max.y-S.min.y+2*T.y,F=x.canvas.height,L=x.canvas.width,U=L/F,k=H/O,B=1,$=1;k>U?$=k/U:B=U/k,x.options.hasBounds=!0,x.bounds.min.x=S.min.x,x.bounds.max.x=S.min.x+H*B,x.bounds.min.y=S.min.y,x.bounds.max.y=S.min.y+O*$,A&&(x.bounds.min.x+=H*.5-H*B*.5,x.bounds.max.x+=H*.5-H*B*.5,x.bounds.min.y+=O*.5-O*$*.5,x.bounds.max.y+=O*.5-O*$*.5),x.bounds.min.x-=T.x,x.bounds.max.x-=T.x,x.bounds.min.y-=T.y,x.bounds.max.y-=T.y,x.mouse&&(h.setScale(x.mouse,{x:(x.bounds.max.x-x.bounds.min.x)/x.canvas.width,y:(x.bounds.max.y-x.bounds.min.y)/x.canvas.height}),h.setOffset(x.mouse,x.bounds.min))},n.startViewTransform=function(x){var M=x.bounds.max.x-x.bounds.min.x,T=x.bounds.max.y-x.bounds.min.y,A=M/x.options.width,S=T/x.options.height;x.context.setTransform(x.options.pixelRatio/A,0,0,x.options.pixelRatio/S,0,0),x.context.translate(-x.bounds.min.x,-x.bounds.min.y)},n.endViewTransform=function(x){x.context.setTransform(x.options.pixelRatio,0,0,x.options.pixelRatio,0,0)},n.world=function(x,M){var T=o.now(),A=x.engine,S=A.world,_=x.canvas,b=x.context,C=x.options,I=x.timing,H=f.allBodies(S),O=f.allConstraints(S),F=C.wireframes?C.wireframeBackground:C.background,L=[],U=[],k,B={timestamp:A.timing.timestamp};if(c.trigger(x,"beforeRender",B),x.currentBackground!==F&&E(x,F),b.globalCompositeOperation="source-in",b.fillStyle="transparent",b.fillRect(0,0,_.width,_.height),b.globalCompositeOperation="source-over",C.hasBounds){for(k=0;k<H.length;k++){var $=H[k];u.overlaps($.bounds,x.bounds)&&L.push($)}for(k=0;k<O.length;k++){var ce=O[k],he=ce.bodyA,Re=ce.bodyB,ve=ce.pointA,X=ce.pointB;he&&(ve=d.add(he.position,ce.pointA)),Re&&(X=d.add(Re.position,ce.pointB)),!(!ve||!X)&&(u.contains(x.bounds,ve)||u.contains(x.bounds,X))&&U.push(ce)}n.startViewTransform(x),x.mouse&&(h.setScale(x.mouse,{x:(x.bounds.max.x-x.bounds.min.x)/x.options.width,y:(x.bounds.max.y-x.bounds.min.y)/x.options.height}),h.setOffset(x.mouse,x.bounds.min))}else U=O,L=H,x.options.pixelRatio!==1&&x.context.setTransform(x.options.pixelRatio,0,0,x.options.pixelRatio,0,0);!C.wireframes||A.enableSleeping&&C.showSleeping?n.bodies(x,L,b):(C.showConvexHulls&&n.bodyConvexHulls(x,L,b),n.bodyWireframes(x,L,b)),C.showBounds&&n.bodyBounds(x,L,b),(C.showAxes||C.showAngleIndicator)&&n.bodyAxes(x,L,b),C.showPositions&&n.bodyPositions(x,L,b),C.showVelocity&&n.bodyVelocity(x,L,b),C.showIds&&n.bodyIds(x,L,b),C.showSeparations&&n.separations(x,A.pairs.list,b),C.showCollisions&&n.collisions(x,A.pairs.list,b),C.showVertexNumbers&&n.vertexNumbers(x,L,b),C.showMousePosition&&n.mousePosition(x,x.mouse,b),n.constraints(U,b),C.hasBounds&&n.endViewTransform(x),c.trigger(x,"afterRender",B),I.lastElapsed=o.now()-T},n.stats=function(x,M,T){for(var A=x.engine,S=A.world,_=f.allBodies(S),b=0,C=55,I=44,H=0,O=0,F=0;F<_.length;F+=1)b+=_[F].parts.length;var L={Part:b,Body:_.length,Cons:f.allConstraints(S).length,Comp:f.allComposites(S).length,Pair:A.pairs.list.length};M.fillStyle="#0e0f19",M.fillRect(H,O,C*5.5,I),M.font="12px Arial",M.textBaseline="top",M.textAlign="right";for(var U in L){var k=L[U];M.fillStyle="#aaa",M.fillText(U,H+C,O+8),M.fillStyle="#eee",M.fillText(k,H+C,O+26),H+=C}},n.performance=function(x,M){var T=x.engine,A=x.timing,S=A.deltaHistory,_=A.elapsedHistory,b=A.timestampElapsedHistory,C=A.engineDeltaHistory,I=A.engineUpdatesHistory,H=A.engineElapsedHistory,O=T.timing.lastUpdatesPerFrame,F=T.timing.lastDelta,L=p(S),U=p(_),k=p(C),B=p(I),$=p(H),ce=p(b),he=ce/L||0,Re=Math.round(L/F),ve=1e3/L||0,X=4,j=12,ae=60,we=34,fe=10,Ue=69;M.fillStyle="#0e0f19",M.fillRect(0,50,j*5+ae*6+22,we),n.status(M,fe,Ue,ae,X,S.length,Math.round(ve)+" fps",ve/n._goodFps,function(qe){return S[qe]/L-1}),n.status(M,fe+j+ae,Ue,ae,X,C.length,F.toFixed(2)+" dt",n._goodDelta/F,function(qe){return C[qe]/k-1}),n.status(M,fe+(j+ae)*2,Ue,ae,X,I.length,O+" upf",Math.pow(o.clamp(B/Re||1,0,1),4),function(qe){return I[qe]/B-1}),n.status(M,fe+(j+ae)*3,Ue,ae,X,H.length,$.toFixed(2)+" ut",1-O*$/n._goodFps,function(qe){return H[qe]/$-1}),n.status(M,fe+(j+ae)*4,Ue,ae,X,_.length,U.toFixed(2)+" rt",1-U/n._goodFps,function(qe){return _[qe]/U-1}),n.status(M,fe+(j+ae)*5,Ue,ae,X,b.length,he.toFixed(2)+" x",he*he*he,function(qe){return(b[qe]/S[qe]/he||0)-1})},n.status=function(x,M,T,A,S,_,b,C,I){x.strokeStyle="#888",x.fillStyle="#444",x.lineWidth=1,x.fillRect(M,T+7,A,1),x.beginPath(),x.moveTo(M,T+7-S*o.clamp(.4*I(0),-2,2));for(var H=0;H<A;H+=1)x.lineTo(M+H,T+7-(H<_?S*o.clamp(.4*I(H),-2,2):0));x.stroke(),x.fillStyle="hsl("+o.clamp(25+95*C,0,120)+",100%,60%)",x.fillRect(M,T-7,4,4),x.font="12px Arial",x.textBaseline="middle",x.textAlign="right",x.fillStyle="#eee",x.fillText(b,M+A,T-5)},n.constraints=function(x,M){for(var T=M,A=0;A<x.length;A++){var S=x[A];if(!(!S.render.visible||!S.pointA||!S.pointB)){var _=S.bodyA,b=S.bodyB,C,I;if(_?C=d.add(_.position,S.pointA):C=S.pointA,S.render.type==="pin")T.beginPath(),T.arc(C.x,C.y,3,0,2*Math.PI),T.closePath();else{if(b?I=d.add(b.position,S.pointB):I=S.pointB,T.beginPath(),T.moveTo(C.x,C.y),S.render.type==="spring")for(var H=d.sub(I,C),O=d.perp(d.normalise(H)),F=Math.ceil(o.clamp(S.length/5,12,20)),L,U=1;U<F;U+=1)L=U%2===0?1:-1,T.lineTo(C.x+H.x*(U/F)+O.x*L*4,C.y+H.y*(U/F)+O.y*L*4);T.lineTo(I.x,I.y)}S.render.lineWidth&&(T.lineWidth=S.render.lineWidth,T.strokeStyle=S.render.strokeStyle,T.stroke()),S.render.anchors&&(T.fillStyle=S.render.strokeStyle,T.beginPath(),T.arc(C.x,C.y,3,0,2*Math.PI),T.arc(I.x,I.y,3,0,2*Math.PI),T.closePath(),T.fill())}}},n.bodies=function(x,M,T){var A=T;x.engine;var S=x.options,_=S.showInternalEdges||!S.wireframes,b,C,I,H;for(I=0;I<M.length;I++)if(b=M[I],!!b.render.visible){for(H=b.parts.length>1?1:0;H<b.parts.length;H++)if(C=b.parts[H],!!C.render.visible){if(S.showSleeping&&b.isSleeping?A.globalAlpha=.5*C.render.opacity:C.render.opacity!==1&&(A.globalAlpha=C.render.opacity),C.render.sprite&&C.render.sprite.texture&&!S.wireframes){var O=C.render.sprite,F=w(x,O.texture);A.translate(C.position.x,C.position.y),A.rotate(C.angle),A.drawImage(F,F.width*-O.xOffset*O.xScale,F.height*-O.yOffset*O.yScale,F.width*O.xScale,F.height*O.yScale),A.rotate(-C.angle),A.translate(-C.position.x,-C.position.y)}else{if(C.circleRadius)A.beginPath(),A.arc(C.position.x,C.position.y,C.circleRadius,0,2*Math.PI);else{A.beginPath(),A.moveTo(C.vertices[0].x,C.vertices[0].y);for(var L=1;L<C.vertices.length;L++)!C.vertices[L-1].isInternal||_?A.lineTo(C.vertices[L].x,C.vertices[L].y):A.moveTo(C.vertices[L].x,C.vertices[L].y),C.vertices[L].isInternal&&!_&&A.moveTo(C.vertices[(L+1)%C.vertices.length].x,C.vertices[(L+1)%C.vertices.length].y);A.lineTo(C.vertices[0].x,C.vertices[0].y),A.closePath()}S.wireframes?(A.lineWidth=1,A.strokeStyle=x.options.wireframeStrokeStyle,A.stroke()):(A.fillStyle=C.render.fillStyle,C.render.lineWidth&&(A.lineWidth=C.render.lineWidth,A.strokeStyle=C.render.strokeStyle,A.stroke()),A.fill())}A.globalAlpha=1}}},n.bodyWireframes=function(x,M,T){var A=T,S=x.options.showInternalEdges,_,b,C,I,H;for(A.beginPath(),C=0;C<M.length;C++)if(_=M[C],!!_.render.visible)for(H=_.parts.length>1?1:0;H<_.parts.length;H++){for(b=_.parts[H],A.moveTo(b.vertices[0].x,b.vertices[0].y),I=1;I<b.vertices.length;I++)!b.vertices[I-1].isInternal||S?A.lineTo(b.vertices[I].x,b.vertices[I].y):A.moveTo(b.vertices[I].x,b.vertices[I].y),b.vertices[I].isInternal&&!S&&A.moveTo(b.vertices[(I+1)%b.vertices.length].x,b.vertices[(I+1)%b.vertices.length].y);A.lineTo(b.vertices[0].x,b.vertices[0].y)}A.lineWidth=1,A.strokeStyle=x.options.wireframeStrokeStyle,A.stroke()},n.bodyConvexHulls=function(x,M,T){var A=T,S,_,b;for(A.beginPath(),_=0;_<M.length;_++)if(S=M[_],!(!S.render.visible||S.parts.length===1)){for(A.moveTo(S.vertices[0].x,S.vertices[0].y),b=1;b<S.vertices.length;b++)A.lineTo(S.vertices[b].x,S.vertices[b].y);A.lineTo(S.vertices[0].x,S.vertices[0].y)}A.lineWidth=1,A.strokeStyle="rgba(255,255,255,0.2)",A.stroke()},n.vertexNumbers=function(x,M,T){var A=T,S,_,b;for(S=0;S<M.length;S++){var C=M[S].parts;for(b=C.length>1?1:0;b<C.length;b++){var I=C[b];for(_=0;_<I.vertices.length;_++)A.fillStyle="rgba(255,255,255,0.2)",A.fillText(S+"_"+_,I.position.x+(I.vertices[_].x-I.position.x)*.8,I.position.y+(I.vertices[_].y-I.position.y)*.8)}}},n.mousePosition=function(x,M,T){var A=T;A.fillStyle="rgba(255,255,255,0.8)",A.fillText(M.position.x+"  "+M.position.y,M.position.x+5,M.position.y-5)},n.bodyBounds=function(x,M,T){var A=T;x.engine;var S=x.options;A.beginPath();for(var _=0;_<M.length;_++){var b=M[_];if(b.render.visible)for(var C=M[_].parts,I=C.length>1?1:0;I<C.length;I++){var H=C[I];A.rect(H.bounds.min.x,H.bounds.min.y,H.bounds.max.x-H.bounds.min.x,H.bounds.max.y-H.bounds.min.y)}}S.wireframes?A.strokeStyle="rgba(255,255,255,0.08)":A.strokeStyle="rgba(0,0,0,0.1)",A.lineWidth=1,A.stroke()},n.bodyAxes=function(x,M,T){var A=T;x.engine;var S=x.options,_,b,C,I;for(A.beginPath(),b=0;b<M.length;b++){var H=M[b],O=H.parts;if(H.render.visible)if(S.showAxes)for(C=O.length>1?1:0;C<O.length;C++)for(_=O[C],I=0;I<_.axes.length;I++){var F=_.axes[I];A.moveTo(_.position.x,_.position.y),A.lineTo(_.position.x+F.x*20,_.position.y+F.y*20)}else for(C=O.length>1?1:0;C<O.length;C++)for(_=O[C],I=0;I<_.axes.length;I++)A.moveTo(_.position.x,_.position.y),A.lineTo((_.vertices[0].x+_.vertices[_.vertices.length-1].x)/2,(_.vertices[0].y+_.vertices[_.vertices.length-1].y)/2)}S.wireframes?(A.strokeStyle="indianred",A.lineWidth=1):(A.strokeStyle="rgba(255, 255, 255, 0.4)",A.globalCompositeOperation="overlay",A.lineWidth=2),A.stroke(),A.globalCompositeOperation="source-over"},n.bodyPositions=function(x,M,T){var A=T;x.engine;var S=x.options,_,b,C,I;for(A.beginPath(),C=0;C<M.length;C++)if(_=M[C],!!_.render.visible)for(I=0;I<_.parts.length;I++)b=_.parts[I],A.arc(b.position.x,b.position.y,3,0,2*Math.PI,!1),A.closePath();for(S.wireframes?A.fillStyle="indianred":A.fillStyle="rgba(0,0,0,0.5)",A.fill(),A.beginPath(),C=0;C<M.length;C++)_=M[C],_.render.visible&&(A.arc(_.positionPrev.x,_.positionPrev.y,2,0,2*Math.PI,!1),A.closePath());A.fillStyle="rgba(255,165,0,0.8)",A.fill()},n.bodyVelocity=function(x,M,T){var A=T;A.beginPath();for(var S=0;S<M.length;S++){var _=M[S];if(_.render.visible){var b=a.getVelocity(_);A.moveTo(_.position.x,_.position.y),A.lineTo(_.position.x+b.x,_.position.y+b.y)}}A.lineWidth=3,A.strokeStyle="cornflowerblue",A.stroke()},n.bodyIds=function(x,M,T){var A=T,S,_;for(S=0;S<M.length;S++)if(M[S].render.visible){var b=M[S].parts;for(_=b.length>1?1:0;_<b.length;_++){var C=b[_];A.font="12px Arial",A.fillStyle="rgba(255,255,255,0.5)",A.fillText(C.id,C.position.x+10,C.position.y-10)}}},n.collisions=function(x,M,T){var A=T,S=x.options,_,b,C,I;for(A.beginPath(),C=0;C<M.length;C++)if(_=M[C],!!_.isActive)for(b=_.collision,I=0;I<_.contactCount;I++){var H=_.contacts[I],O=H.vertex;A.rect(O.x-1.5,O.y-1.5,3.5,3.5)}for(S.wireframes?A.fillStyle="rgba(255,255,255,0.7)":A.fillStyle="orange",A.fill(),A.beginPath(),C=0;C<M.length;C++)if(_=M[C],!!_.isActive&&(b=_.collision,_.contactCount>0)){var F=_.contacts[0].vertex.x,L=_.contacts[0].vertex.y;_.contactCount===2&&(F=(_.contacts[0].vertex.x+_.contacts[1].vertex.x)/2,L=(_.contacts[0].vertex.y+_.contacts[1].vertex.y)/2),b.bodyB===b.supports[0].body||b.bodyA.isStatic===!0?A.moveTo(F-b.normal.x*8,L-b.normal.y*8):A.moveTo(F+b.normal.x*8,L+b.normal.y*8),A.lineTo(F,L)}S.wireframes?A.strokeStyle="rgba(255,165,0,0.7)":A.strokeStyle="orange",A.lineWidth=1,A.stroke()},n.separations=function(x,M,T){var A=T,S=x.options,_,b,C,I,H;for(A.beginPath(),H=0;H<M.length;H++)if(_=M[H],!!_.isActive){b=_.collision,C=b.bodyA,I=b.bodyB;var O=1;!I.isStatic&&!C.isStatic&&(O=.5),I.isStatic&&(O=0),A.moveTo(I.position.x,I.position.y),A.lineTo(I.position.x-b.penetration.x*O,I.position.y-b.penetration.y*O),O=1,!I.isStatic&&!C.isStatic&&(O=.5),C.isStatic&&(O=0),A.moveTo(C.position.x,C.position.y),A.lineTo(C.position.x+b.penetration.x*O,C.position.y+b.penetration.y*O)}S.wireframes?A.strokeStyle="rgba(255,165,0,0.5)":A.strokeStyle="orange",A.stroke()},n.inspector=function(x,M){x.engine;var T=x.selected,A=x.render,S=A.options,_;if(S.hasBounds){var b=A.bounds.max.x-A.bounds.min.x,C=A.bounds.max.y-A.bounds.min.y,I=b/A.options.width,H=C/A.options.height;M.scale(1/I,1/H),M.translate(-A.bounds.min.x,-A.bounds.min.y)}for(var O=0;O<T.length;O++){var F=T[O].data;switch(M.translate(.5,.5),M.lineWidth=1,M.strokeStyle="rgba(255,165,0,0.9)",M.setLineDash([1,2]),F.type){case"body":_=F.bounds,M.beginPath(),M.rect(Math.floor(_.min.x-3),Math.floor(_.min.y-3),Math.floor(_.max.x-_.min.x+6),Math.floor(_.max.y-_.min.y+6)),M.closePath(),M.stroke();break;case"constraint":var L=F.pointA;F.bodyA&&(L=F.pointB),M.beginPath(),M.arc(L.x,L.y,10,0,2*Math.PI),M.closePath(),M.stroke();break}M.setLineDash([]),M.translate(-.5,-.5)}x.selectStart!==null&&(M.translate(.5,.5),M.lineWidth=1,M.strokeStyle="rgba(255,165,0,0.6)",M.fillStyle="rgba(255,165,0,0.1)",_=x.selectBounds,M.beginPath(),M.rect(Math.floor(_.min.x),Math.floor(_.min.y),Math.floor(_.max.x-_.min.x),Math.floor(_.max.y-_.min.y)),M.closePath(),M.stroke(),M.fill(),M.translate(-.5,-.5)),S.hasBounds&&M.setTransform(1,0,0,1,0,0)};var v=function(x,M){var T=x.engine,A=x.timing,S=A.historySize,_=T.timing.timestamp;A.delta=M-A.lastTime||n._goodDelta,A.lastTime=M,A.timestampElapsed=_-A.lastTimestamp||0,A.lastTimestamp=_,A.deltaHistory.unshift(A.delta),A.deltaHistory.length=Math.min(A.deltaHistory.length,S),A.engineDeltaHistory.unshift(T.timing.lastDelta),A.engineDeltaHistory.length=Math.min(A.engineDeltaHistory.length,S),A.timestampElapsedHistory.unshift(A.timestampElapsed),A.timestampElapsedHistory.length=Math.min(A.timestampElapsedHistory.length,S),A.engineUpdatesHistory.unshift(T.timing.lastUpdatesPerFrame),A.engineUpdatesHistory.length=Math.min(A.engineUpdatesHistory.length,S),A.engineElapsedHistory.unshift(T.timing.lastElapsed),A.engineElapsedHistory.length=Math.min(A.engineElapsedHistory.length,S),A.elapsedHistory.unshift(A.lastElapsed),A.elapsedHistory.length=Math.min(A.elapsedHistory.length,S)},p=function(x){for(var M=0,T=0;T<x.length;T+=1)M+=x[T];return M/x.length||0},m=function(x,M){var T=document.createElement("canvas");return T.width=x,T.height=M,T.oncontextmenu=function(){return!1},T.onselectstart=function(){return!1},T},y=function(x){var M=x.getContext("2d"),T=window.devicePixelRatio||1,A=M.webkitBackingStorePixelRatio||M.mozBackingStorePixelRatio||M.msBackingStorePixelRatio||M.oBackingStorePixelRatio||M.backingStorePixelRatio||1;return T/A},w=function(x,M){var T=x.textures[M];return T||(T=x.textures[M]=new Image,T.src=M,T)},E=function(x,M){var T=M;/(jpg|gif|png)$/.test(M)&&(T="url("+M+")"),x.canvas.style.background=T,x.canvas.style.backgroundSize="contain",x.currentBackground=M}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(5),o=r(17),f=r(0);(function(){n._maxFrameDelta=1e3/15,n._frameDeltaFallback=1e3/60,n._timeBufferMargin=1.5,n._elapsedNextEstimate=1,n._smoothingLowerBound=.1,n._smoothingUpperBound=.9,n.create=function(c){var d={delta:16.666666666666668,frameDelta:null,frameDeltaSmoothing:!0,frameDeltaSnapping:!0,frameDeltaHistory:[],frameDeltaHistorySize:100,frameRequestId:null,timeBuffer:0,timeLastTick:null,maxUpdates:null,maxFrameTime:33.333333333333336,lastUpdatesDeferred:0,enabled:!0},h=f.extend(d,c);return h.fps=0,h},n.run=function(c,d){return c.timeBuffer=n._frameDeltaFallback,(function h(l){c.frameRequestId=n._onNextFrame(c,h),l&&c.enabled&&n.tick(c,d,l)})(),c},n.tick=function(c,d,h){var l=f.now(),g=c.delta,v=0,p=h-c.timeLastTick;if((!p||!c.timeLastTick||p>Math.max(n._maxFrameDelta,c.maxFrameTime))&&(p=c.frameDelta||n._frameDeltaFallback),c.frameDeltaSmoothing){c.frameDeltaHistory.push(p),c.frameDeltaHistory=c.frameDeltaHistory.slice(-c.frameDeltaHistorySize);var m=c.frameDeltaHistory.slice(0).sort(),y=c.frameDeltaHistory.slice(m.length*n._smoothingLowerBound,m.length*n._smoothingUpperBound),w=u(y);p=w||p}c.frameDeltaSnapping&&(p=1e3/Math.round(1e3/p)),c.frameDelta=p,c.timeLastTick=h,c.timeBuffer+=c.frameDelta,c.timeBuffer=f.clamp(c.timeBuffer,0,c.frameDelta+g*n._timeBufferMargin),c.lastUpdatesDeferred=0;var E=c.maxUpdates||Math.ceil(c.maxFrameTime/g),x={timestamp:d.timing.timestamp};a.trigger(c,"beforeTick",x),a.trigger(c,"tick",x);for(var M=f.now();g>0&&c.timeBuffer>=g*n._timeBufferMargin;){a.trigger(c,"beforeUpdate",x),o.update(d,g),a.trigger(c,"afterUpdate",x),c.timeBuffer-=g,v+=1;var T=f.now()-l,A=f.now()-M,S=T+n._elapsedNextEstimate*A/v;if(v>=E||S>c.maxFrameTime){c.lastUpdatesDeferred=Math.round(Math.max(0,c.timeBuffer/g-n._timeBufferMargin));break}}d.timing.lastUpdatesPerFrame=v,a.trigger(c,"afterTick",x),c.frameDeltaHistory.length>=100&&(c.lastUpdatesDeferred&&Math.round(c.frameDelta/g)>E?f.warnOnce("Matter.Runner: runner reached runner.maxUpdates, see docs."):c.lastUpdatesDeferred&&f.warnOnce("Matter.Runner: runner reached runner.maxFrameTime, see docs."),typeof c.isFixed<"u"&&f.warnOnce("Matter.Runner: runner.isFixed is now redundant, see docs."),(c.deltaMin||c.deltaMax)&&f.warnOnce("Matter.Runner: runner.deltaMin and runner.deltaMax were removed, see docs."),c.fps!==0&&f.warnOnce("Matter.Runner: runner.fps was replaced by runner.delta, see docs."))},n.stop=function(c){n._cancelNextFrame(c)},n._onNextFrame=function(c,d){if(typeof window<"u"&&window.requestAnimationFrame)c.frameRequestId=window.requestAnimationFrame(d);else throw new Error("Matter.Runner: missing required global window.requestAnimationFrame.");return c.frameRequestId},n._cancelNextFrame=function(c){if(typeof window<"u"&&window.cancelAnimationFrame)window.cancelAnimationFrame(c.frameRequestId);else throw new Error("Matter.Runner: missing required global window.cancelAnimationFrame.")};var u=function(c){for(var d=0,h=c.length,l=0;l<h;l+=1)d+=c[l];return d/h||0}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(8),o=r(0),f=o.deprecated;(function(){n.collides=function(u,c){return a.collides(u,c)},f(n,"collides","SAT.collides ➤ replaced by Collision.collides")})()}),(function(t,i,r){var n={};t.exports=n,r(1);var a=r(0);(function(){n.pathToVertices=function(o,f){typeof window<"u"&&!("SVGPathSeg"in window)&&a.warn("Svg.pathToVertices: SVGPathSeg not defined, a polyfill is required.");var u,c,d,h,l,g,v,p,m,y,w=[],E,x,M=0,T=0,A=0;f=f||15;var S=function(b,C,I){var H=I%2===1&&I>1;if(!m||b!=m.x||C!=m.y){m&&H?(E=m.x,x=m.y):(E=0,x=0);var O={x:E+b,y:x+C};(H||!m)&&(m=O),w.push(O),T=E+b,A=x+C}},_=function(b){var C=b.pathSegTypeAsLetter.toUpperCase();if(C!=="Z"){switch(C){case"M":case"L":case"T":case"C":case"S":case"Q":T=b.x,A=b.y;break;case"H":T=b.x;break;case"V":A=b.y;break}S(T,A,b.pathSegType)}};for(n._svgPathToAbsolute(o),d=o.getTotalLength(),g=[],u=0;u<o.pathSegList.numberOfItems;u+=1)g.push(o.pathSegList.getItem(u));for(v=g.concat();M<d;){if(y=o.getPathSegAtLength(M),l=g[y],l!=p){for(;v.length&&v[0]!=l;)_(v.shift());p=l}switch(l.pathSegTypeAsLetter.toUpperCase()){case"C":case"T":case"S":case"Q":case"A":h=o.getPointAtLength(M),S(h.x,h.y,0);break}M+=f}for(u=0,c=v.length;u<c;++u)_(v[u]);return w},n._svgPathToAbsolute=function(o){for(var f,u,c,d,h,l,g=o.pathSegList,v=0,p=0,m=g.numberOfItems,y=0;y<m;++y){var w=g.getItem(y),E=w.pathSegTypeAsLetter;if(/[MLHVCSQTA]/.test(E))"x"in w&&(v=w.x),"y"in w&&(p=w.y);else switch("x1"in w&&(c=v+w.x1),"x2"in w&&(h=v+w.x2),"y1"in w&&(d=p+w.y1),"y2"in w&&(l=p+w.y2),"x"in w&&(v+=w.x),"y"in w&&(p+=w.y),E){case"m":g.replaceItem(o.createSVGPathSegMovetoAbs(v,p),y);break;case"l":g.replaceItem(o.createSVGPathSegLinetoAbs(v,p),y);break;case"h":g.replaceItem(o.createSVGPathSegLinetoHorizontalAbs(v),y);break;case"v":g.replaceItem(o.createSVGPathSegLinetoVerticalAbs(p),y);break;case"c":g.replaceItem(o.createSVGPathSegCurvetoCubicAbs(v,p,c,d,h,l),y);break;case"s":g.replaceItem(o.createSVGPathSegCurvetoCubicSmoothAbs(v,p,h,l),y);break;case"q":g.replaceItem(o.createSVGPathSegCurvetoQuadraticAbs(v,p,c,d),y);break;case"t":g.replaceItem(o.createSVGPathSegCurvetoQuadraticSmoothAbs(v,p),y);break;case"a":g.replaceItem(o.createSVGPathSegArcAbs(v,p,w.r1,w.r2,w.angle,w.largeArcFlag,w.sweepFlag),y);break;case"z":case"Z":v=f,p=u;break}(E=="M"||E=="m")&&(f=v,u=p)}}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(6);r(0),(function(){n.create=a.create,n.add=a.add,n.remove=a.remove,n.clear=a.clear,n.addComposite=a.addComposite,n.addBody=a.addBody,n.addConstraint=a.addConstraint})()})])})})(Rr)),Rr.exports}var Un=ic();const rc=tc(Un),{Bodies:Qa,Composite:eo,Engine:sc}=rc,On=580,Us=[{ammo:[2,1,1],towers:[[900,[[2,3]]]]},{ammo:[1,2,2],towers:[[962,[[3,4],[4,3]]]]},{ammo:[2,3,1],towers:[[725,[[2,3]]],[1010,[[4,4],[3,5]]]]},{ammo:[3,2,2,1],towers:[[704,[[5,4],[3,4]]],[1060,[[6,5],[4,5]]]]},{ammo:[2,3,1,3,2],towers:[[688,[[4,5]]],[1010,[[6,5],[5,4],[6,5]]]]}];function ac(s){const e=sc.create({positionIterations:10,velocityIterations:8}),t=[];eo.add(e.world,Qa.rectangle(600,On+50,2400,100,{isStatic:!0}));function i(r,n,a,o,f,u=!1){const c=Qa.rectangle(r,n,a,o,{friction:.65,frictionAir:.012});eo.add(e.world,c),t.push({body:c,hp:f,roof:u,start:n,fallen:!1})}for(const[r,n]of Us[s].towers){let a=On;n.forEach((o,f)=>{o.forEach((u,c)=>i(r+(c-.5)*140,a-35,70,70,u)),i(r,a-98,224,56,0,f===n.length-1),a-=126})}return{engine:e,blocks:t}}function oc({body:s,start:e}){return s.position.y>e+32||Math.abs(s.angle)>.3}const lc="/games/wobble-worlds/assets/breath-BGvU5wnl.webp",cc="/games/wobble-worlds/assets/valley-DwtrLu_T.webp",il=new Image;il.src=lc;const fc=[[11,0,395,381],[438,0,377,381],[842,0,409,383],[24,429,358,353],[414,529,424,147],[867,428,365,355],[15,805,381,417],[443,794,335,432],[829,883,422,248]],$r={x:337,y:442};function uc(s,e,t){const i=document.createElement("canvas");i.style.cssText="position:absolute;inset:0;width:100%;height:100%;background:center / 100% 100% no-repeat url("+cc+")",document.body.insertBefore(i,document.querySelector("nav"));const r=i.getContext("2d"),{blocks:n,engine:a}=ac(s),o=Us[s].ammo.slice();let f=0,u,c,d,h=0,l=-10,g=0,v=0,p=!1,m=1,y=0,w=0;const E=[],x=[];function M(L,U,k,B,$){const[ce,he,Re,ve]=fc[L];r.drawImage(il,ce,he,Re,ve,U-B/2,k-$/2,B,$)}function T(L,U,k,B,$="white"){r.font="1000 "+B+"px system-ui",r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.strokeStyle="#422044",r.lineWidth=B*.19,r.strokeText(String(L),U,k),r.fillStyle=$,r.fillText(String(L),U,k)}function A(L,U,k){r.save(),r.translate(L,U),r.scale(k,14);const B=r.createRadialGradient(0,0,0,0,0,1);B.addColorStop(0,"#32152488"),B.addColorStop(1,"#29162200"),r.fillStyle=B,r.fillRect(-1,-1,2,2),r.restore()}function S(L,U,k=!1){const B=k?["#ff3974","#27e2ff","#ffdb39","#ad67ff"]:["#ff6826","#ffce47","#fff7ad","#bb7032"];for(let $=0;$<32;$++)E.push({x:L,y:U,vx:Math.random()*490-245,vy:-Math.random()*480,life:.45+Math.random()*.42,size:3+Math.random()*8,color:B[$%4]})}function _(L){if(!d)return;const{x:U,y:k,power:B}=d;if(S(U,k),e(120,32),e(680,94,.045),L.hp&&(L.hp-=B,L.hp<=0)){S(U,k),Un.Composite.remove(a.world,L.body),n.splice(n.indexOf(L),1),L.hp<0?d.power=-L.hp:d=void 0;return}Un.Body.setVelocity(L.body,{x:1.6,y:-.45}),d=void 0}function b(L){if(h+=L,d){d.x+=d.vx*L,d.y+=d.vy*L+450*L*L,d.vy+=900*L;const U=n.find(k=>Un.Query.point([k.body],d).length);U?_(U):(d.y>=On||d.x>1230)&&(S(d.x,d.y),e(155,47),d=void 0),d||(g=h+1.35)}Un.Engine.update(a,L*1e3);for(const U of n)if(U.roof&&!U.fallen&&oc(U)){U.fallen=!0;const{x:k,y:B}=U.body.position;S(k,B,!0),x.push({x:k,y:B-70,age:0}),e(520,1150),e(720,1400,.14)}for(const U of x)U.age+=L;for(const U of E)U.x+=U.vx*L,U.y+=U.vy*L,U.vy+=900*L,U.life-=L;!v&&!d&&(p=n.every(U=>!U.roof||U.fallen),(p||!o.length&&h>g+.7)&&(c=u=void 0,v=h,p?[392,494,587,784].forEach((U,k)=>e(U,U,.12*k)):e(330,145)))}const C=L=>600+(L-(o.length-1)/2)*110;function I(L){return{x:(L.clientX-y)/m,y:(L.clientY-w)/m}}i.onpointerdown=L=>{if(!L.isPrimary||d)return;const U=I(L);if(v){h>v+.75&&Math.abs(U.x-600)<170&&Math.abs(U.y-342)<52&&t(p&&s===4?-1:0,p?s+1:s);return}if(!o.length)return;const k=o.findIndex((B,$)=>Math.hypot(U.x-C($),U.y-639)<53);if(k>=0){f=k,e(420,650);return}h<g-.65||(i.setPointerCapture(L.pointerId),c=U,u=void 0)},i.onpointermove=L=>{if(!c||!L.isPrimary)return;const U=I(L),k=c.x-U.x,B=c.y-U.y;u=k>12?{x:Math.min(1120,k*5+260),y:Math.max(-910,Math.min(365,B*5))}:void 0},i.onpointercancel=()=>{c=u=void 0},i.onpointerup=L=>{L.isPrimary&&(u&&!v&&(d={...$r,vx:u.x,vy:u.y,power:o.splice(f,1)[0]},l=h,f=0,e(110,680),e(230,52,.07)),c=u=void 0)};function H(){const L=Math.min(devicePixelRatio,2);(i.width!==Math.round(innerWidth*L)||i.height!==Math.round(innerHeight*L))&&(i.width=Math.round(innerWidth*L),i.height=Math.round(innerHeight*L)),m=Math.min(innerWidth/1200,innerHeight/700),y=(innerWidth-1200*m)/2,w=(innerHeight-700*m)*.83,r.setTransform(m*L,0,0,m*L,y*L,w*L),r.clearRect(-y/m,-w/m,innerWidth/m,innerHeight/m);for(const[k]of Us[s].towers)A(k,On,170);A(219,On,148);const U=h-l<.39;M(U?2:u?1:0,219,461+Math.sin(h*4)*2,245,242);for(const k of n){const{position:B,angle:$}=k.body;r.save(),r.translate(B.x,B.y),r.rotate($),k.hp?(M(3,0,0,72,72),T(k.hp,0,1,37)):(k.roof&&!k.fallen&&(M(6,-36,-98,142,146),M(7,63,-74-Math.abs(Math.sin(h*4))*6,78,101)),M(4,0,0,229,60)),r.restore()}for(const{x:k,y:B,age:$}of x){$<1.6&&(r.save(),r.translate(k-42-190*$,B-470*$+540*$*$),r.rotate(-$*6),M(6,0,0,142,146),r.restore());const ce=k+$*250,he=Math.min(On-45,B-430*$+565*$*$)-Math.abs(Math.sin($*12))*15;M(7,ce,he,75,97)}if(u)for(let k=1;k<=264;k++){const B=k/120,$=$r.x+u.x*B,ce=$r.y+u.y*B+450*B*B;if(ce>On||$>1200)break;const he=n.find(Re=>Un.Query.point([Re.body],{x:$,y:ce}).length);if(!(!he&&k%4!==0)&&(r.beginPath(),r.arc($,ce,he?11:5,0,Math.PI*2),r.fillStyle="white",r.fill(),r.strokeStyle="#4b3159aa",r.lineWidth=2,r.stroke(),he)){const Re=o[f];if(he.hp){const ve=Math.max(Re,he.hp),X=Math.min(Re,he.hp);T(`${ve} − ${X} = ${ve-X}`,$-90,ce-72,30,"#ffec82")}break}}d&&(r.save(),r.translate(d.x,d.y),r.rotate(Math.atan2(d.vy,d.vx)),M(8,-18,0,105,63),r.restore(),T(d.power,d.x,d.y,27));for(let k=E.length-1;k>=0;k--){const B=E[k];if(B.life<0){E.splice(k,1);continue}r.save(),r.translate(B.x,B.y),r.rotate(B.life*12),r.fillStyle=B.color,r.fillRect(0,0,B.size,B.size*1.35),r.restore()}if(T("Topple the flags!",600,(innerHeight*.06-w)/m,36),l<0&&!u){const k=["Pull back to breathe fire","Tap a fireball to choose","Try both towers","Pull down for a high arc",""][s];T(k,285,309,27)}o.forEach((k,B)=>{const $=C(B);r.beginPath(),r.arc($,639,44,0,Math.PI*2),r.fillStyle=B===f?"#ffcd49":"#482044c9",r.fill(),r.strokeStyle=B===f?"#fffbd9":"#ffdea6",r.lineWidth=B===f?6:3,r.stroke(),M(8,$-5,637,85,54),T(k,$+4,640,35)}),v&&h>v+.75&&(p&&T(o.length?o.length+" left!":"All clear!",600,253,36,"#ffec82"),r.fillStyle="#54284b",r.beginPath(),r.roundRect(430,300,340,90,44),r.fill(),r.fillStyle="#ffcb42",r.beginPath(),r.roundRect(430,292,340,90,44),r.fill(),T(p?s===4?"Islands  ★":"Next castle  ›":"Try again  ↻",600,338,36))}let O=performance.now(),F=0;return{frame(L){for(F+=Math.min(.08,(L-O)/1e3),O=L;F>=1/120;)b(1/120),F-=1/120;H()},stop(){i.remove(),Un.Engine.clear(a)}}}const Aa="180",hc=0,to=1,dc=2,rl=1,pc=2,sn=3,Tn=0,Et=1,on=2,Mn=0,xi=1,no=2,io=3,ro=4,mc=5,Bn=100,gc=101,vc=102,xc=103,_c=104,Sc=200,Mc=201,yc=202,Ec=203,Ns=204,Fs=205,Tc=206,Ac=207,wc=208,bc=209,Rc=210,Cc=211,Pc=212,Dc=213,Lc=214,Os=0,Bs=1,zs=2,Mi=3,Hs=4,Vs=5,ks=6,Gs=7,sl=0,Ic=1,Uc=2,yn=0,Nc=1,Fc=2,Oc=3,Bc=4,zc=5,Hc=6,Vc=7,al=300,yi=301,Ei=302,Ws=303,Xs=304,Vr=306,Ys=1e3,Vn=1001,qs=1002,Vt=1003,kc=1004,rr=1005,Bt=1006,Zr=1007,kn=1008,Zt=1009,ol=1010,ll=1011,Wi=1012,wa=1013,Yn=1014,ln=1015,ji=1016,ba=1017,Ra=1018,Xi=1020,cl=35902,fl=35899,ul=1021,hl=1022,zt=1023,Yi=1026,qi=1027,dl=1028,Ca=1029,pl=1030,Pa=1031,Da=1033,Cr=33776,Pr=33777,Dr=33778,Lr=33779,Ks=35840,$s=35841,Zs=35842,Js=35843,js=36196,Qs=37492,ea=37496,ta=37808,na=37809,ia=37810,ra=37811,sa=37812,aa=37813,oa=37814,la=37815,ca=37816,fa=37817,ua=37818,ha=37819,da=37820,pa=37821,ma=36492,ga=36494,va=36495,xa=36283,_a=36284,Sa=36285,Ma=36286,Gc=3200,Wc=3201,ml=0,Xc=1,xn="",yt="srgb",Ti="srgb-linear",Nr="linear",Je="srgb",Zn=7680,so=519,Yc=512,qc=513,Kc=514,gl=515,$c=516,Zc=517,Jc=518,jc=519,ya=35044,ao="300 es",qt=2e3,Fr=2001;class wi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const n=r.indexOf(t);n!==-1&&r.splice(n,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let n=0,a=r.length;n<a;n++)r[n].call(this,e);e.target=null}}}const mt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jr=Math.PI/180,Ea=180/Math.PI;function En(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mt[s&255]+mt[s>>8&255]+mt[s>>16&255]+mt[s>>24&255]+"-"+mt[e&255]+mt[e>>8&255]+"-"+mt[e>>16&15|64]+mt[e>>24&255]+"-"+mt[t&63|128]+mt[t>>8&255]+"-"+mt[t>>16&255]+mt[t>>24&255]+mt[i&255]+mt[i>>8&255]+mt[i>>16&255]+mt[i>>24&255]).toLowerCase()}function Ge(s,e,t){return Math.max(e,Math.min(t,s))}function Qc(s,e){return(s%e+e)%e}function jr(s,e,t){return(1-t)*s+t*e}function Xt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function je(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Ve{constructor(e=0,t=0){Ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),n=this.x-e.x,a=this.y-e.y;return this.x=n*i-a*r+e.x,this.y=n*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qi{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,n,a,o){let f=i[r+0],u=i[r+1],c=i[r+2],d=i[r+3];const h=n[a+0],l=n[a+1],g=n[a+2],v=n[a+3];if(o===0){e[t+0]=f,e[t+1]=u,e[t+2]=c,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=l,e[t+2]=g,e[t+3]=v;return}if(d!==v||f!==h||u!==l||c!==g){let p=1-o;const m=f*h+u*l+c*g+d*v,y=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){const x=Math.sqrt(w),M=Math.atan2(x,m*y);p=Math.sin(p*M)/x,o=Math.sin(o*M)/x}const E=o*y;if(f=f*p+h*E,u=u*p+l*E,c=c*p+g*E,d=d*p+v*E,p===1-o){const x=1/Math.sqrt(f*f+u*u+c*c+d*d);f*=x,u*=x,c*=x,d*=x}}e[t]=f,e[t+1]=u,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,n,a){const o=i[r],f=i[r+1],u=i[r+2],c=i[r+3],d=n[a],h=n[a+1],l=n[a+2],g=n[a+3];return e[t]=o*g+c*d+f*l-u*h,e[t+1]=f*g+c*h+u*d-o*l,e[t+2]=u*g+c*l+o*h-f*d,e[t+3]=c*g-o*d-f*h-u*l,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,n=e._z,a=e._order,o=Math.cos,f=Math.sin,u=o(i/2),c=o(r/2),d=o(n/2),h=f(i/2),l=f(r/2),g=f(n/2);switch(a){case"XYZ":this._x=h*c*d+u*l*g,this._y=u*l*d-h*c*g,this._z=u*c*g+h*l*d,this._w=u*c*d-h*l*g;break;case"YXZ":this._x=h*c*d+u*l*g,this._y=u*l*d-h*c*g,this._z=u*c*g-h*l*d,this._w=u*c*d+h*l*g;break;case"ZXY":this._x=h*c*d-u*l*g,this._y=u*l*d+h*c*g,this._z=u*c*g+h*l*d,this._w=u*c*d-h*l*g;break;case"ZYX":this._x=h*c*d-u*l*g,this._y=u*l*d+h*c*g,this._z=u*c*g-h*l*d,this._w=u*c*d+h*l*g;break;case"YZX":this._x=h*c*d+u*l*g,this._y=u*l*d+h*c*g,this._z=u*c*g-h*l*d,this._w=u*c*d-h*l*g;break;case"XZY":this._x=h*c*d-u*l*g,this._y=u*l*d-h*c*g,this._z=u*c*g+h*l*d,this._w=u*c*d+h*l*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],n=t[8],a=t[1],o=t[5],f=t[9],u=t[2],c=t[6],d=t[10],h=i+o+d;if(h>0){const l=.5/Math.sqrt(h+1);this._w=.25/l,this._x=(c-f)*l,this._y=(n-u)*l,this._z=(a-r)*l}else if(i>o&&i>d){const l=2*Math.sqrt(1+i-o-d);this._w=(c-f)/l,this._x=.25*l,this._y=(r+a)/l,this._z=(n+u)/l}else if(o>d){const l=2*Math.sqrt(1+o-i-d);this._w=(n-u)/l,this._x=(r+a)/l,this._y=.25*l,this._z=(f+c)/l}else{const l=2*Math.sqrt(1+d-i-o);this._w=(a-r)/l,this._x=(n+u)/l,this._y=(f+c)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,n=e._z,a=e._w,o=t._x,f=t._y,u=t._z,c=t._w;return this._x=i*c+a*o+r*u-n*f,this._y=r*c+a*f+n*o-i*u,this._z=n*c+a*u+i*f-r*o,this._w=a*c-i*o-r*f-n*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,n=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+n*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=n,this;const f=1-o*o;if(f<=Number.EPSILON){const l=1-t;return this._w=l*a+t*this._w,this._x=l*i+t*this._x,this._y=l*r+t*this._y,this._z=l*n+t*this._z,this.normalize(),this}const u=Math.sqrt(f),c=Math.atan2(u,o),d=Math.sin((1-t)*c)/u,h=Math.sin(t*c)/u;return this._w=a*d+this._w*h,this._x=i*d+this._x*h,this._y=r*d+this._y*h,this._z=n*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Y{constructor(e=0,t=0,i=0){Y.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6]*r,this.y=n[1]*t+n[4]*i+n[7]*r,this.z=n[2]*t+n[5]*i+n[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,n=e.elements,a=1/(n[3]*t+n[7]*i+n[11]*r+n[15]);return this.x=(n[0]*t+n[4]*i+n[8]*r+n[12])*a,this.y=(n[1]*t+n[5]*i+n[9]*r+n[13])*a,this.z=(n[2]*t+n[6]*i+n[10]*r+n[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,n=e.x,a=e.y,o=e.z,f=e.w,u=2*(a*r-o*i),c=2*(o*t-n*r),d=2*(n*i-a*t);return this.x=t+f*u+a*d-o*c,this.y=i+f*c+o*u-n*d,this.z=r+f*d+n*c-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*r,this.y=n[1]*t+n[5]*i+n[9]*r,this.z=n[2]*t+n[6]*i+n[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,n=e.z,a=t.x,o=t.y,f=t.z;return this.x=r*f-n*o,this.y=n*a-i*f,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Qr.copy(this).projectOnVector(e),this.sub(Qr)}reflect(e){return this.sub(Qr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qr=new Y,oo=new Qi;class ze{constructor(e,t,i,r,n,a,o,f,u){ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,n,a,o,f,u)}set(e,t,i,r,n,a,o,f,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=t,c[4]=n,c[5]=f,c[6]=i,c[7]=a,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,n=this.elements,a=i[0],o=i[3],f=i[6],u=i[1],c=i[4],d=i[7],h=i[2],l=i[5],g=i[8],v=r[0],p=r[3],m=r[6],y=r[1],w=r[4],E=r[7],x=r[2],M=r[5],T=r[8];return n[0]=a*v+o*y+f*x,n[3]=a*p+o*w+f*M,n[6]=a*m+o*E+f*T,n[1]=u*v+c*y+d*x,n[4]=u*p+c*w+d*M,n[7]=u*m+c*E+d*T,n[2]=h*v+l*y+g*x,n[5]=h*p+l*w+g*M,n[8]=h*m+l*E+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],a=e[4],o=e[5],f=e[6],u=e[7],c=e[8];return t*a*c-t*o*u-i*n*c+i*o*f+r*n*u-r*a*f}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],a=e[4],o=e[5],f=e[6],u=e[7],c=e[8],d=c*a-o*u,h=o*f-c*n,l=u*n-a*f,g=t*d+i*h+r*l;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=d*v,e[1]=(r*u-c*i)*v,e[2]=(o*i-r*a)*v,e[3]=h*v,e[4]=(c*t-r*f)*v,e[5]=(r*n-o*t)*v,e[6]=l*v,e[7]=(i*f-u*t)*v,e[8]=(a*t-i*n)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,n,a,o){const f=Math.cos(n),u=Math.sin(n);return this.set(i*f,i*u,-i*(f*a+u*o)+a+e,-r*u,r*f,-r*(-u*a+f*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(es.makeScale(e,t)),this}rotate(e){return this.premultiply(es.makeRotation(-e)),this}translate(e,t){return this.premultiply(es.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const es=new ze;function vl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ki(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ef(){const s=Ki("canvas");return s.style.display="block",s}const lo={};function $i(s){s in lo||(lo[s]=!0,console.warn(s))}function tf(s,e,t){return new Promise(function(i,r){function n(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:r();break;case s.TIMEOUT_EXPIRED:setTimeout(n,t);break;default:i()}}setTimeout(n,t)})}const co=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fo=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nf(){const s={enabled:!0,workingColorSpace:Ti,spaces:{},convert:function(r,n,a){return this.enabled===!1||n===a||!n||!a||(this.spaces[n].transfer===Je&&(r.r=cn(r.r),r.g=cn(r.g),r.b=cn(r.b)),this.spaces[n].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[n].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Je&&(r.r=_i(r.r),r.g=_i(r.g),r.b=_i(r.b))),r},workingToColorSpace:function(r,n){return this.convert(r,this.workingColorSpace,n)},colorSpaceToWorking:function(r,n){return this.convert(r,n,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===xn?Nr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,n=this.workingColorSpace){return r.fromArray(this.spaces[n].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,n,a){return r.copy(this.spaces[n].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,n){return $i("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(r,n)},toWorkingColorSpace:function(r,n){return $i("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(r,n)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ti]:{primaries:e,whitePoint:i,transfer:Nr,toXYZ:co,fromXYZ:fo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:i,transfer:Je,toXYZ:co,fromXYZ:fo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),s}const Ye=nf();function cn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function _i(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Jn;class rf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Jn===void 0&&(Jn=Ki("canvas")),Jn.width=e.width,Jn.height=e.height;const r=Jn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Jn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ki("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),n=r.data;for(let a=0;a<n.length;a++)n[a]=cn(n[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(cn(t[i]/255)*255):t[i]=cn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let sf=0;class La{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=En(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let n;if(Array.isArray(r)){n=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?n.push(ts(r[a].image)):n.push(ts(r[a]))}else n=ts(r);i.url=n}return t||(e.images[this.uuid]=i),i}}function ts(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?rf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let af=0;const ns=new Y;class vt extends wi{constructor(e=vt.DEFAULT_IMAGE,t=vt.DEFAULT_MAPPING,i=Vn,r=Vn,n=Bt,a=kn,o=zt,f=Zt,u=vt.DEFAULT_ANISOTROPY,c=xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=En(),this.name="",this.source=new La(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=n,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=f,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ns).x}get height(){return this.source.getSize(ns).y}get depth(){return this.source.getSize(ns).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==al)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ys:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case qs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ys:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case qs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}vt.DEFAULT_IMAGE=null;vt.DEFAULT_MAPPING=al;vt.DEFAULT_ANISOTROPY=1;class lt{constructor(e=0,t=0,i=0,r=1){lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,n=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*n,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*n,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*n,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,n;const f=e.elements,u=f[0],c=f[4],d=f[8],h=f[1],l=f[5],g=f[9],v=f[2],p=f[6],m=f[10];if(Math.abs(c-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(u+l+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(u+1)/2,E=(l+1)/2,x=(m+1)/2,M=(c+h)/4,T=(d+v)/4,A=(g+p)/4;return w>E&&w>x?w<.01?(i=0,r=.707106781,n=.707106781):(i=Math.sqrt(w),r=M/i,n=T/i):E>x?E<.01?(i=.707106781,r=0,n=.707106781):(r=Math.sqrt(E),i=M/r,n=A/r):x<.01?(i=.707106781,r=.707106781,n=0):(n=Math.sqrt(x),i=T/n,r=A/n),this.set(i,r,n,t),this}let y=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(h-c)*(h-c));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-v)/y,this.z=(h-c)/y,this.w=Math.acos((u+l+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class of extends wi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);const r={width:e,height:t,depth:i.depth},n=new vt(r);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=n.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,n=this.textures.length;r<n;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new La(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qn extends of{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class xl extends vt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class lf extends vt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class er{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ut.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ut.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ut.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const n=i.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=n.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ut):Ut.fromBufferAttribute(n,a),Ut.applyMatrix4(e.matrixWorld),this.expandByPoint(Ut);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sr.copy(i.boundingBox)),sr.applyMatrix4(e.matrixWorld),this.union(sr)}const r=e.children;for(let n=0,a=r.length;n<a;n++)this.expandByObject(r[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ut),Ut.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Li),ar.subVectors(this.max,Li),jn.subVectors(e.a,Li),Qn.subVectors(e.b,Li),ei.subVectors(e.c,Li),un.subVectors(Qn,jn),hn.subVectors(ei,Qn),Rn.subVectors(jn,ei);let t=[0,-un.z,un.y,0,-hn.z,hn.y,0,-Rn.z,Rn.y,un.z,0,-un.x,hn.z,0,-hn.x,Rn.z,0,-Rn.x,-un.y,un.x,0,-hn.y,hn.x,0,-Rn.y,Rn.x,0];return!is(t,jn,Qn,ei,ar)||(t=[1,0,0,0,1,0,0,0,1],!is(t,jn,Qn,ei,ar))?!1:(or.crossVectors(un,hn),t=[or.x,or.y,or.z],is(t,jn,Qn,ei,ar))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ut).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ut).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Qt=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Ut=new Y,sr=new er,jn=new Y,Qn=new Y,ei=new Y,un=new Y,hn=new Y,Rn=new Y,Li=new Y,ar=new Y,or=new Y,Cn=new Y;function is(s,e,t,i,r){for(let n=0,a=s.length-3;n<=a;n+=3){Cn.fromArray(s,n);const o=r.x*Math.abs(Cn.x)+r.y*Math.abs(Cn.y)+r.z*Math.abs(Cn.z),f=e.dot(Cn),u=t.dot(Cn),c=i.dot(Cn);if(Math.max(-Math.max(f,u,c),Math.min(f,u,c))>o)return!1}return!0}const cf=new er,Ii=new Y,rs=new Y;class Ia{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):cf.setFromPoints(e).getCenter(i);let r=0;for(let n=0,a=e.length;n<a;n++)r=Math.max(r,i.distanceToSquared(e[n]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ii.subVectors(e,this.center);const t=Ii.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ii,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ii.copy(e.center).add(rs)),this.expandByPoint(Ii.copy(e.center).sub(rs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const en=new Y,ss=new Y,lr=new Y,dn=new Y,as=new Y,cr=new Y,os=new Y;class ff{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,en)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=en.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(en.copy(this.origin).addScaledVector(this.direction,t),en.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ss.copy(e).add(t).multiplyScalar(.5),lr.copy(t).sub(e).normalize(),dn.copy(this.origin).sub(ss);const n=e.distanceTo(t)*.5,a=-this.direction.dot(lr),o=dn.dot(this.direction),f=-dn.dot(lr),u=dn.lengthSq(),c=Math.abs(1-a*a);let d,h,l,g;if(c>0)if(d=a*f-o,h=a*o-f,g=n*c,d>=0)if(h>=-g)if(h<=g){const v=1/c;d*=v,h*=v,l=d*(d+a*h+2*o)+h*(a*d+h+2*f)+u}else h=n,d=Math.max(0,-(a*h+o)),l=-d*d+h*(h+2*f)+u;else h=-n,d=Math.max(0,-(a*h+o)),l=-d*d+h*(h+2*f)+u;else h<=-g?(d=Math.max(0,-(-a*n+o)),h=d>0?-n:Math.min(Math.max(-n,-f),n),l=-d*d+h*(h+2*f)+u):h<=g?(d=0,h=Math.min(Math.max(-n,-f),n),l=h*(h+2*f)+u):(d=Math.max(0,-(a*n+o)),h=d>0?n:Math.min(Math.max(-n,-f),n),l=-d*d+h*(h+2*f)+u);else h=a>0?-n:n,d=Math.max(0,-(a*h+o)),l=-d*d+h*(h+2*f)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(ss).addScaledVector(lr,h),l}intersectSphere(e,t){en.subVectors(e.center,this.origin);const i=en.dot(this.direction),r=en.dot(en)-i*i,n=e.radius*e.radius;if(r>n)return null;const a=Math.sqrt(n-r),o=i-a,f=i+a;return f<0?null:o<0?this.at(f,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,n,a,o,f;const u=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),c>=0?(n=(e.min.y-h.y)*c,a=(e.max.y-h.y)*c):(n=(e.max.y-h.y)*c,a=(e.min.y-h.y)*c),i>a||n>r||((n>i||isNaN(i))&&(i=n),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,f=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,f=(e.min.z-h.z)*d),i>f||o>r)||((o>i||i!==i)&&(i=o),(f<r||r!==r)&&(r=f),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,en)!==null}intersectTriangle(e,t,i,r,n){as.subVectors(t,e),cr.subVectors(i,e),os.crossVectors(as,cr);let a=this.direction.dot(os),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;dn.subVectors(this.origin,e);const f=o*this.direction.dot(cr.crossVectors(dn,cr));if(f<0)return null;const u=o*this.direction.dot(as.cross(dn));if(u<0||f+u>a)return null;const c=-o*dn.dot(os);return c<0?null:this.at(c/a,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ct{constructor(e,t,i,r,n,a,o,f,u,c,d,h,l,g,v,p){ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,n,a,o,f,u,c,d,h,l,g,v,p)}set(e,t,i,r,n,a,o,f,u,c,d,h,l,g,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=n,m[5]=a,m[9]=o,m[13]=f,m[2]=u,m[6]=c,m[10]=d,m[14]=h,m[3]=l,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/ti.setFromMatrixColumn(e,0).length(),n=1/ti.setFromMatrixColumn(e,1).length(),a=1/ti.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*n,t[5]=i[5]*n,t[6]=i[6]*n,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,n=e.z,a=Math.cos(i),o=Math.sin(i),f=Math.cos(r),u=Math.sin(r),c=Math.cos(n),d=Math.sin(n);if(e.order==="XYZ"){const h=a*c,l=a*d,g=o*c,v=o*d;t[0]=f*c,t[4]=-f*d,t[8]=u,t[1]=l+g*u,t[5]=h-v*u,t[9]=-o*f,t[2]=v-h*u,t[6]=g+l*u,t[10]=a*f}else if(e.order==="YXZ"){const h=f*c,l=f*d,g=u*c,v=u*d;t[0]=h+v*o,t[4]=g*o-l,t[8]=a*u,t[1]=a*d,t[5]=a*c,t[9]=-o,t[2]=l*o-g,t[6]=v+h*o,t[10]=a*f}else if(e.order==="ZXY"){const h=f*c,l=f*d,g=u*c,v=u*d;t[0]=h-v*o,t[4]=-a*d,t[8]=g+l*o,t[1]=l+g*o,t[5]=a*c,t[9]=v-h*o,t[2]=-a*u,t[6]=o,t[10]=a*f}else if(e.order==="ZYX"){const h=a*c,l=a*d,g=o*c,v=o*d;t[0]=f*c,t[4]=g*u-l,t[8]=h*u+v,t[1]=f*d,t[5]=v*u+h,t[9]=l*u-g,t[2]=-u,t[6]=o*f,t[10]=a*f}else if(e.order==="YZX"){const h=a*f,l=a*u,g=o*f,v=o*u;t[0]=f*c,t[4]=v-h*d,t[8]=g*d+l,t[1]=d,t[5]=a*c,t[9]=-o*c,t[2]=-u*c,t[6]=l*d+g,t[10]=h-v*d}else if(e.order==="XZY"){const h=a*f,l=a*u,g=o*f,v=o*u;t[0]=f*c,t[4]=-d,t[8]=u*c,t[1]=h*d+v,t[5]=a*c,t[9]=l*d-g,t[2]=g*d-l,t[6]=o*c,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uf,e,hf)}lookAt(e,t,i){const r=this.elements;return wt.subVectors(e,t),wt.lengthSq()===0&&(wt.z=1),wt.normalize(),pn.crossVectors(i,wt),pn.lengthSq()===0&&(Math.abs(i.z)===1?wt.x+=1e-4:wt.z+=1e-4,wt.normalize(),pn.crossVectors(i,wt)),pn.normalize(),fr.crossVectors(wt,pn),r[0]=pn.x,r[4]=fr.x,r[8]=wt.x,r[1]=pn.y,r[5]=fr.y,r[9]=wt.y,r[2]=pn.z,r[6]=fr.z,r[10]=wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,n=this.elements,a=i[0],o=i[4],f=i[8],u=i[12],c=i[1],d=i[5],h=i[9],l=i[13],g=i[2],v=i[6],p=i[10],m=i[14],y=i[3],w=i[7],E=i[11],x=i[15],M=r[0],T=r[4],A=r[8],S=r[12],_=r[1],b=r[5],C=r[9],I=r[13],H=r[2],O=r[6],F=r[10],L=r[14],U=r[3],k=r[7],B=r[11],$=r[15];return n[0]=a*M+o*_+f*H+u*U,n[4]=a*T+o*b+f*O+u*k,n[8]=a*A+o*C+f*F+u*B,n[12]=a*S+o*I+f*L+u*$,n[1]=c*M+d*_+h*H+l*U,n[5]=c*T+d*b+h*O+l*k,n[9]=c*A+d*C+h*F+l*B,n[13]=c*S+d*I+h*L+l*$,n[2]=g*M+v*_+p*H+m*U,n[6]=g*T+v*b+p*O+m*k,n[10]=g*A+v*C+p*F+m*B,n[14]=g*S+v*I+p*L+m*$,n[3]=y*M+w*_+E*H+x*U,n[7]=y*T+w*b+E*O+x*k,n[11]=y*A+w*C+E*F+x*B,n[15]=y*S+w*I+E*L+x*$,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],n=e[12],a=e[1],o=e[5],f=e[9],u=e[13],c=e[2],d=e[6],h=e[10],l=e[14],g=e[3],v=e[7],p=e[11],m=e[15];return g*(+n*f*d-r*u*d-n*o*h+i*u*h+r*o*l-i*f*l)+v*(+t*f*l-t*u*h+n*a*h-r*a*l+r*u*c-n*f*c)+p*(+t*u*d-t*o*l-n*a*d+i*a*l+n*o*c-i*u*c)+m*(-r*o*c-t*f*d+t*o*h+r*a*d-i*a*h+i*f*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],a=e[4],o=e[5],f=e[6],u=e[7],c=e[8],d=e[9],h=e[10],l=e[11],g=e[12],v=e[13],p=e[14],m=e[15],y=d*p*u-v*h*u+v*f*l-o*p*l-d*f*m+o*h*m,w=g*h*u-c*p*u-g*f*l+a*p*l+c*f*m-a*h*m,E=c*v*u-g*d*u+g*o*l-a*v*l-c*o*m+a*d*m,x=g*d*f-c*v*f-g*o*h+a*v*h+c*o*p-a*d*p,M=t*y+i*w+r*E+n*x;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/M;return e[0]=y*T,e[1]=(v*h*n-d*p*n-v*r*l+i*p*l+d*r*m-i*h*m)*T,e[2]=(o*p*n-v*f*n+v*r*u-i*p*u-o*r*m+i*f*m)*T,e[3]=(d*f*n-o*h*n-d*r*u+i*h*u+o*r*l-i*f*l)*T,e[4]=w*T,e[5]=(c*p*n-g*h*n+g*r*l-t*p*l-c*r*m+t*h*m)*T,e[6]=(g*f*n-a*p*n-g*r*u+t*p*u+a*r*m-t*f*m)*T,e[7]=(a*h*n-c*f*n+c*r*u-t*h*u-a*r*l+t*f*l)*T,e[8]=E*T,e[9]=(g*d*n-c*v*n-g*i*l+t*v*l+c*i*m-t*d*m)*T,e[10]=(a*v*n-g*o*n+g*i*u-t*v*u-a*i*m+t*o*m)*T,e[11]=(c*o*n-a*d*n-c*i*u+t*d*u+a*i*l-t*o*l)*T,e[12]=x*T,e[13]=(c*v*r-g*d*r+g*i*h-t*v*h-c*i*p+t*d*p)*T,e[14]=(g*o*r-a*v*r-g*i*f+t*v*f+a*i*p-t*o*p)*T,e[15]=(a*d*r-c*o*r+c*i*f-t*d*f-a*i*h+t*o*h)*T,this}scale(e){const t=this.elements,i=e.x,r=e.y,n=e.z;return t[0]*=i,t[4]*=r,t[8]*=n,t[1]*=i,t[5]*=r,t[9]*=n,t[2]*=i,t[6]*=r,t[10]*=n,t[3]*=i,t[7]*=r,t[11]*=n,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),n=1-i,a=e.x,o=e.y,f=e.z,u=n*a,c=n*o;return this.set(u*a+i,u*o-r*f,u*f+r*o,0,u*o+r*f,c*o+i,c*f-r*a,0,u*f-r*o,c*f+r*a,n*f*f+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,n,a){return this.set(1,i,n,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,n=t._x,a=t._y,o=t._z,f=t._w,u=n+n,c=a+a,d=o+o,h=n*u,l=n*c,g=n*d,v=a*c,p=a*d,m=o*d,y=f*u,w=f*c,E=f*d,x=i.x,M=i.y,T=i.z;return r[0]=(1-(v+m))*x,r[1]=(l+E)*x,r[2]=(g-w)*x,r[3]=0,r[4]=(l-E)*M,r[5]=(1-(h+m))*M,r[6]=(p+y)*M,r[7]=0,r[8]=(g+w)*T,r[9]=(p-y)*T,r[10]=(1-(h+v))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let n=ti.set(r[0],r[1],r[2]).length();const a=ti.set(r[4],r[5],r[6]).length(),o=ti.set(r[8],r[9],r[10]).length();this.determinant()<0&&(n=-n),e.x=r[12],e.y=r[13],e.z=r[14],Nt.copy(this);const u=1/n,c=1/a,d=1/o;return Nt.elements[0]*=u,Nt.elements[1]*=u,Nt.elements[2]*=u,Nt.elements[4]*=c,Nt.elements[5]*=c,Nt.elements[6]*=c,Nt.elements[8]*=d,Nt.elements[9]*=d,Nt.elements[10]*=d,t.setFromRotationMatrix(Nt),i.x=n,i.y=a,i.z=o,this}makePerspective(e,t,i,r,n,a,o=qt,f=!1){const u=this.elements,c=2*n/(t-e),d=2*n/(i-r),h=(t+e)/(t-e),l=(i+r)/(i-r);let g,v;if(f)g=n/(a-n),v=a*n/(a-n);else if(o===qt)g=-(a+n)/(a-n),v=-2*a*n/(a-n);else if(o===Fr)g=-a/(a-n),v=-a*n/(a-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=d,u[9]=l,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,n,a,o=qt,f=!1){const u=this.elements,c=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),l=-(i+r)/(i-r);let g,v;if(f)g=1/(a-n),v=a/(a-n);else if(o===qt)g=-2/(a-n),v=-(a+n)/(a-n);else if(o===Fr)g=-1/(a-n),v=-n/(a-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=d,u[9]=0,u[13]=l,u[2]=0,u[6]=0,u[10]=g,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ti=new Y,Nt=new ct,uf=new Y(0,0,0),hf=new Y(1,1,1),pn=new Y,fr=new Y,wt=new Y,uo=new ct,ho=new Qi;class Jt{constructor(e=0,t=0,i=0,r=Jt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,n=r[0],a=r[4],o=r[8],f=r[1],u=r[5],c=r[9],d=r[2],h=r[6],l=r[10];switch(t){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,l),this._z=Math.atan2(-a,n)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,l),this._z=Math.atan2(f,u)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,l),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(f,n));break;case"ZYX":this._y=Math.asin(-Ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,l),this._z=Math.atan2(f,n)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Ge(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,l));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,l),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return uo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uo,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ho.setFromEuler(this),this.setFromQuaternion(ho,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Jt.DEFAULT_ORDER="XYZ";class _l{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let df=0;const po=new Y,ni=new Qi,tn=new ct,ur=new Y,Ui=new Y,pf=new Y,mf=new Qi,mo=new Y(1,0,0),go=new Y(0,1,0),vo=new Y(0,0,1),xo={type:"added"},gf={type:"removed"},ii={type:"childadded",child:null},ls={type:"childremoved",child:null};class pt extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pt.DEFAULT_UP.clone();const e=new Y,t=new Jt,i=new Qi,r=new Y(1,1,1);function n(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(n),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ct},normalMatrix:{value:new ze}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _l,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ni.setFromAxisAngle(e,t),this.quaternion.multiply(ni),this}rotateOnWorldAxis(e,t){return ni.setFromAxisAngle(e,t),this.quaternion.premultiply(ni),this}rotateX(e){return this.rotateOnAxis(mo,e)}rotateY(e){return this.rotateOnAxis(go,e)}rotateZ(e){return this.rotateOnAxis(vo,e)}translateOnAxis(e,t){return po.copy(e).applyQuaternion(this.quaternion),this.position.add(po.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mo,e)}translateY(e){return this.translateOnAxis(go,e)}translateZ(e){return this.translateOnAxis(vo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ur.copy(e):ur.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ui.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tn.lookAt(Ui,ur,this.up):tn.lookAt(ur,Ui,this.up),this.quaternion.setFromRotationMatrix(tn),r&&(tn.extractRotation(r.matrixWorld),ni.setFromRotationMatrix(tn),this.quaternion.premultiply(ni.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xo),ii.child=e,this.dispatchEvent(ii),ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gf),ls.child=e,this.dispatchEvent(ls),ls.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xo),ii.child=e,this.dispatchEvent(ii),ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let n=0,a=r.length;n<a;n++)r[n].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ui,e,pf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ui,mf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let n=0,a=r.length;n<a;n++)r[n].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function n(o,f){return o[f.uuid]===void 0&&(o[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=n(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const f=o.shapes;if(Array.isArray(f))for(let u=0,c=f.length;u<c;u++){const d=f[u];n(e.shapes,d)}else n(e.shapes,f)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let f=0,u=this.material.length;f<u;f++)o.push(n(e.materials,this.material[f]));r.material=o}else r.material=n(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const f=this.animations[o];r.animations.push(n(e.animations,f))}}if(t){const o=a(e.geometries),f=a(e.materials),u=a(e.textures),c=a(e.images),d=a(e.shapes),h=a(e.skeletons),l=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),f.length>0&&(i.materials=f),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),l.length>0&&(i.animations=l),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const f=[];for(const u in o){const c=o[u];delete c.metadata,f.push(c)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}pt.DEFAULT_UP=new Y(0,1,0);pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ft=new Y,nn=new Y,cs=new Y,rn=new Y,ri=new Y,si=new Y,_o=new Y,fs=new Y,us=new Y,hs=new Y,ds=new lt,ps=new lt,ms=new lt;class It{constructor(e=new Y,t=new Y,i=new Y){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ft.subVectors(e,t),r.cross(Ft);const n=r.lengthSq();return n>0?r.multiplyScalar(1/Math.sqrt(n)):r.set(0,0,0)}static getBarycoord(e,t,i,r,n){Ft.subVectors(r,t),nn.subVectors(i,t),cs.subVectors(e,t);const a=Ft.dot(Ft),o=Ft.dot(nn),f=Ft.dot(cs),u=nn.dot(nn),c=nn.dot(cs),d=a*u-o*o;if(d===0)return n.set(0,0,0),null;const h=1/d,l=(u*f-o*c)*h,g=(a*c-o*f)*h;return n.set(1-l-g,g,l)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,rn)===null?!1:rn.x>=0&&rn.y>=0&&rn.x+rn.y<=1}static getInterpolation(e,t,i,r,n,a,o,f){return this.getBarycoord(e,t,i,r,rn)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(n,rn.x),f.addScaledVector(a,rn.y),f.addScaledVector(o,rn.z),f)}static getInterpolatedAttribute(e,t,i,r,n,a){return ds.setScalar(0),ps.setScalar(0),ms.setScalar(0),ds.fromBufferAttribute(e,t),ps.fromBufferAttribute(e,i),ms.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ds,n.x),a.addScaledVector(ps,n.y),a.addScaledVector(ms,n.z),a}static isFrontFacing(e,t,i,r){return Ft.subVectors(i,t),nn.subVectors(e,t),Ft.cross(nn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ft.subVectors(this.c,this.b),nn.subVectors(this.a,this.b),Ft.cross(nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return It.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return It.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,n){return It.getInterpolation(e,this.a,this.b,this.c,t,i,r,n)}containsPoint(e){return It.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return It.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,n=this.c;let a,o;ri.subVectors(r,i),si.subVectors(n,i),fs.subVectors(e,i);const f=ri.dot(fs),u=si.dot(fs);if(f<=0&&u<=0)return t.copy(i);us.subVectors(e,r);const c=ri.dot(us),d=si.dot(us);if(c>=0&&d<=c)return t.copy(r);const h=f*d-c*u;if(h<=0&&f>=0&&c<=0)return a=f/(f-c),t.copy(i).addScaledVector(ri,a);hs.subVectors(e,n);const l=ri.dot(hs),g=si.dot(hs);if(g>=0&&l<=g)return t.copy(n);const v=l*u-f*g;if(v<=0&&u>=0&&g<=0)return o=u/(u-g),t.copy(i).addScaledVector(si,o);const p=c*g-l*d;if(p<=0&&d-c>=0&&l-g>=0)return _o.subVectors(n,r),o=(d-c)/(d-c+(l-g)),t.copy(r).addScaledVector(_o,o);const m=1/(p+v+h);return a=v*m,o=h*m,t.copy(i).addScaledVector(ri,a).addScaledVector(si,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Sl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},hr={h:0,s:0,l:0};function gs(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class We{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ye.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Ye.workingColorSpace){if(e=Qc(e,1),t=Ge(t,0,1),i=Ge(i,0,1),t===0)this.r=this.g=this.b=i;else{const n=i<=.5?i*(1+t):i+t-i*t,a=2*i-n;this.r=gs(a,n,e+1/3),this.g=gs(a,n,e),this.b=gs(a,n,e-1/3)}return Ye.colorSpaceToWorking(this,r),this}setStyle(e,t=yt){function i(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let n;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,t);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const n=r[1],a=n.length;if(a===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(n,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){const i=Sl[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cn(e.r),this.g=cn(e.g),this.b=cn(e.b),this}copyLinearToSRGB(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return Ye.workingToColorSpace(gt.copy(this),e),Math.round(Ge(gt.r*255,0,255))*65536+Math.round(Ge(gt.g*255,0,255))*256+Math.round(Ge(gt.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(gt.copy(this),t);const i=gt.r,r=gt.g,n=gt.b,a=Math.max(i,r,n),o=Math.min(i,r,n);let f,u;const c=(o+a)/2;if(o===a)f=0,u=0;else{const d=a-o;switch(u=c<=.5?d/(a+o):d/(2-a-o),a){case i:f=(r-n)/d+(r<n?6:0);break;case r:f=(n-i)/d+2;break;case n:f=(i-r)/d+4;break}f/=6}return e.h=f,e.s=u,e.l=c,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(gt.copy(this),t),e.r=gt.r,e.g=gt.g,e.b=gt.b,e}getStyle(e=yt){Ye.workingToColorSpace(gt.copy(this),e);const t=gt.r,i=gt.g,r=gt.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(mn),this.setHSL(mn.h+e,mn.s+t,mn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mn),e.getHSL(hr);const i=jr(mn.h,hr.h,t),r=jr(mn.s,hr.s,t),n=jr(mn.l,hr.l,t);return this.setHSL(i,r,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,n=e.elements;return this.r=n[0]*t+n[3]*i+n[6]*r,this.g=n[1]*t+n[4]*i+n[7]*r,this.b=n[2]*t+n[5]*i+n[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gt=new We;We.NAMES=Sl;let vf=0;class bi extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=En(),this.name="",this.type="Material",this.blending=xi,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ns,this.blendDst=Fs,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=so,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zn,this.stencilZFail=Zn,this.stencilZPass=Zn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==xi&&(i.blending=this.blending),this.side!==Tn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ns&&(i.blendSrc=this.blendSrc),this.blendDst!==Fs&&(i.blendDst=this.blendDst),this.blendEquation!==Bn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Mi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==so&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(n){const a=[];for(const o in n){const f=n[o];delete f.metadata,a.push(f)}return a}if(t){const n=r(e.textures),a=r(e.images);n.length>0&&(i.textures=n),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let n=0;n!==r;++n)i[n]=t[n].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ua extends bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ft=new Y,dr=new Ve;let xf=0;class kt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ya,this.updateRanges=[],this.gpuType=ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,n=this.itemSize;r<n;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXY(t,dr.x,dr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Xt(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=je(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xt(t,this.array)),t}setX(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xt(t,this.array)),t}setY(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xt(t,this.array)),t}setW(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=je(t,this.array),i=je(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=je(t,this.array),i=je(i,this.array),r=je(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,n){return e*=this.itemSize,this.normalized&&(t=je(t,this.array),i=je(i,this.array),r=je(r,this.array),n=je(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ya&&(e.usage=this.usage),e}}class Ml extends kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class yl extends kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Kt extends kt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let _f=0;const Pt=new ct,vs=new pt,ai=new Y,bt=new er,Ni=new er,dt=new Y;class fn extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vl(e)?yl:Ml)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const n=new ze().getNormalMatrix(e);i.applyNormalMatrix(n),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pt.makeRotationFromQuaternion(e),this.applyMatrix4(Pt),this}rotateX(e){return Pt.makeRotationX(e),this.applyMatrix4(Pt),this}rotateY(e){return Pt.makeRotationY(e),this.applyMatrix4(Pt),this}rotateZ(e){return Pt.makeRotationZ(e),this.applyMatrix4(Pt),this}translate(e,t,i){return Pt.makeTranslation(e,t,i),this.applyMatrix4(Pt),this}scale(e,t,i){return Pt.makeScale(e,t,i),this.applyMatrix4(Pt),this}lookAt(e){return vs.lookAt(e),vs.updateMatrix(),this.applyMatrix4(vs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ai).negate(),this.translate(ai.x,ai.y,ai.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,n=e.length;r<n;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new er);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const n=t[i];bt.setFromBufferAttribute(n),this.morphTargetsRelative?(dt.addVectors(this.boundingBox.min,bt.min),this.boundingBox.expandByPoint(dt),dt.addVectors(this.boundingBox.max,bt.max),this.boundingBox.expandByPoint(dt)):(this.boundingBox.expandByPoint(bt.min),this.boundingBox.expandByPoint(bt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ia);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const i=this.boundingSphere.center;if(bt.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){const o=t[n];Ni.setFromBufferAttribute(o),this.morphTargetsRelative?(dt.addVectors(bt.min,Ni.min),bt.expandByPoint(dt),dt.addVectors(bt.max,Ni.max),bt.expandByPoint(dt)):(bt.expandByPoint(Ni.min),bt.expandByPoint(Ni.max))}bt.getCenter(i);let r=0;for(let n=0,a=e.count;n<a;n++)dt.fromBufferAttribute(e,n),r=Math.max(r,i.distanceToSquared(dt));if(t)for(let n=0,a=t.length;n<a;n++){const o=t[n],f=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)dt.fromBufferAttribute(o,u),f&&(ai.fromBufferAttribute(e,u),dt.add(ai)),r=Math.max(r,i.distanceToSquared(dt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,n=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],f=[];for(let A=0;A<i.count;A++)o[A]=new Y,f[A]=new Y;const u=new Y,c=new Y,d=new Y,h=new Ve,l=new Ve,g=new Ve,v=new Y,p=new Y;function m(A,S,_){u.fromBufferAttribute(i,A),c.fromBufferAttribute(i,S),d.fromBufferAttribute(i,_),h.fromBufferAttribute(n,A),l.fromBufferAttribute(n,S),g.fromBufferAttribute(n,_),c.sub(u),d.sub(u),l.sub(h),g.sub(h);const b=1/(l.x*g.y-g.x*l.y);isFinite(b)&&(v.copy(c).multiplyScalar(g.y).addScaledVector(d,-l.y).multiplyScalar(b),p.copy(d).multiplyScalar(l.x).addScaledVector(c,-g.x).multiplyScalar(b),o[A].add(v),o[S].add(v),o[_].add(v),f[A].add(p),f[S].add(p),f[_].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let A=0,S=y.length;A<S;++A){const _=y[A],b=_.start,C=_.count;for(let I=b,H=b+C;I<H;I+=3)m(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const w=new Y,E=new Y,x=new Y,M=new Y;function T(A){x.fromBufferAttribute(r,A),M.copy(x);const S=o[A];w.copy(S),w.sub(x.multiplyScalar(x.dot(S))).normalize(),E.crossVectors(M,S);const b=E.dot(f[A])<0?-1:1;a.setXYZW(A,w.x,w.y,w.z,b)}for(let A=0,S=y.length;A<S;++A){const _=y[A],b=_.start,C=_.count;for(let I=b,H=b+C;I<H;I+=3)T(e.getX(I+0)),T(e.getX(I+1)),T(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,l=i.count;h<l;h++)i.setXYZ(h,0,0,0);const r=new Y,n=new Y,a=new Y,o=new Y,f=new Y,u=new Y,c=new Y,d=new Y;if(e)for(let h=0,l=e.count;h<l;h+=3){const g=e.getX(h+0),v=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,g),n.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),c.subVectors(a,n),d.subVectors(r,n),c.cross(d),o.fromBufferAttribute(i,g),f.fromBufferAttribute(i,v),u.fromBufferAttribute(i,p),o.add(c),f.add(c),u.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,f.x,f.y,f.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let h=0,l=t.count;h<l;h+=3)r.fromBufferAttribute(t,h+0),n.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),c.subVectors(a,n),d.subVectors(r,n),c.cross(d),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)dt.fromBufferAttribute(e,t),dt.normalize(),e.setXYZ(t,dt.x,dt.y,dt.z)}toNonIndexed(){function e(o,f){const u=o.array,c=o.itemSize,d=o.normalized,h=new u.constructor(f.length*c);let l=0,g=0;for(let v=0,p=f.length;v<p;v++){o.isInterleavedBufferAttribute?l=f[v]*o.data.stride+o.offset:l=f[v]*c;for(let m=0;m<c;m++)h[g++]=u[l++]}return new kt(h,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new fn,i=this.index.array,r=this.attributes;for(const o in r){const f=r[o],u=e(f,i);t.setAttribute(o,u)}const n=this.morphAttributes;for(const o in n){const f=[],u=n[o];for(let c=0,d=u.length;c<d;c++){const h=u[c],l=e(h,i);f.push(l)}t.morphAttributes[o]=f}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,f=a.length;o<f;o++){const u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const u in f)f[u]!==void 0&&(e[u]=f[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const f in i){const u=i[f];e.data.attributes[f]=u.toJSON(e.data)}const r={};let n=!1;for(const f in this.morphAttributes){const u=this.morphAttributes[f],c=[];for(let d=0,h=u.length;d<h;d++){const l=u[d];c.push(l.toJSON(e.data))}c.length>0&&(r[f]=c,n=!0)}n&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const n=e.morphAttributes;for(const u in n){const c=[],d=n[u];for(let h=0,l=d.length;h<l;h++)c.push(d[h].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,c=a.length;u<c;u++){const d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const So=new ct,Pn=new ff,pr=new Ia,Mo=new Y,mr=new Y,gr=new Y,vr=new Y,xs=new Y,xr=new Y,yo=new Y,_r=new Y;class Ht extends pt{constructor(e=new fn,t=new Ua){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=r.length;n<a;n++){const o=r[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=n}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,n=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(n&&o){xr.set(0,0,0);for(let f=0,u=n.length;f<u;f++){const c=o[f],d=n[f];c!==0&&(xs.fromBufferAttribute(d,e),a?xr.addScaledVector(xs,c):xr.addScaledVector(xs.sub(t),c))}t.add(xr)}return t}raycast(e,t){const i=this.geometry,r=this.material,n=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pr.copy(i.boundingSphere),pr.applyMatrix4(n),Pn.copy(e.ray).recast(e.near),!(pr.containsPoint(Pn.origin)===!1&&(Pn.intersectSphere(pr,Mo)===null||Pn.origin.distanceToSquared(Mo)>(e.far-e.near)**2))&&(So.copy(n).invert(),Pn.copy(e.ray).applyMatrix4(So),!(i.boundingBox!==null&&Pn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Pn)))}_computeIntersections(e,t,i){let r;const n=this.geometry,a=this.material,o=n.index,f=n.attributes.position,u=n.attributes.uv,c=n.attributes.uv1,d=n.attributes.normal,h=n.groups,l=n.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=a[p.materialIndex],y=Math.max(p.start,l.start),w=Math.min(o.count,Math.min(p.start+p.count,l.start+l.count));for(let E=y,x=w;E<x;E+=3){const M=o.getX(E),T=o.getX(E+1),A=o.getX(E+2);r=Sr(this,m,e,i,u,c,d,M,T,A),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,l.start),v=Math.min(o.count,l.start+l.count);for(let p=g,m=v;p<m;p+=3){const y=o.getX(p),w=o.getX(p+1),E=o.getX(p+2);r=Sr(this,a,e,i,u,c,d,y,w,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(f!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=a[p.materialIndex],y=Math.max(p.start,l.start),w=Math.min(f.count,Math.min(p.start+p.count,l.start+l.count));for(let E=y,x=w;E<x;E+=3){const M=E,T=E+1,A=E+2;r=Sr(this,m,e,i,u,c,d,M,T,A),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,l.start),v=Math.min(f.count,l.start+l.count);for(let p=g,m=v;p<m;p+=3){const y=p,w=p+1,E=p+2;r=Sr(this,a,e,i,u,c,d,y,w,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function Sf(s,e,t,i,r,n,a,o){let f;if(e.side===Et?f=i.intersectTriangle(a,n,r,!0,o):f=i.intersectTriangle(r,n,a,e.side===Tn,o),f===null)return null;_r.copy(o),_r.applyMatrix4(s.matrixWorld);const u=t.ray.origin.distanceTo(_r);return u<t.near||u>t.far?null:{distance:u,point:_r.clone(),object:s}}function Sr(s,e,t,i,r,n,a,o,f,u){s.getVertexPosition(o,mr),s.getVertexPosition(f,gr),s.getVertexPosition(u,vr);const c=Sf(s,e,t,i,mr,gr,vr,yo);if(c){const d=new Y;It.getBarycoord(yo,mr,gr,vr,d),r&&(c.uv=It.getInterpolatedAttribute(r,o,f,u,d,new Ve)),n&&(c.uv1=It.getInterpolatedAttribute(n,o,f,u,d,new Ve)),a&&(c.normal=It.getInterpolatedAttribute(a,o,f,u,d,new Y),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const h={a:o,b:f,c:u,normal:new Y,materialIndex:0};It.getNormal(mr,gr,vr,h.normal),c.face=h,c.barycoord=d}return c}class Ri extends fn{constructor(e=1,t=1,i=1,r=1,n=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:n,depthSegments:a};const o=this;r=Math.floor(r),n=Math.floor(n),a=Math.floor(a);const f=[],u=[],c=[],d=[];let h=0,l=0;g("z","y","x",-1,-1,i,t,e,a,n,0),g("z","y","x",1,-1,i,t,-e,a,n,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,n,4),g("x","y","z",-1,-1,e,t,-i,r,n,5),this.setIndex(f),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(d,2));function g(v,p,m,y,w,E,x,M,T,A,S){const _=E/T,b=x/A,C=E/2,I=x/2,H=M/2,O=T+1,F=A+1;let L=0,U=0;const k=new Y;for(let B=0;B<F;B++){const $=B*b-I;for(let ce=0;ce<O;ce++){const he=ce*_-C;k[v]=he*y,k[p]=$*w,k[m]=H,u.push(k.x,k.y,k.z),k[v]=0,k[p]=0,k[m]=M>0?1:-1,c.push(k.x,k.y,k.z),d.push(ce/T),d.push(1-B/A),L+=1}}for(let B=0;B<A;B++)for(let $=0;$<T;$++){const ce=h+$+O*B,he=h+$+O*(B+1),Re=h+($+1)+O*(B+1),ve=h+($+1)+O*B;f.push(ce,he,ve),f.push(he,Re,ve),U+=6}o.addGroup(l,U,S),l+=U,h+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ri(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ai(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const r=s[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function St(s){const e={};for(let t=0;t<s.length;t++){const i=Ai(s[t]);for(const r in i)e[r]=i[r]}return e}function Mf(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function El(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}const yf={clone:Ai,merge:St};var Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class An extends bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=Tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ai(e.uniforms),this.uniformsGroups=Mf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Tl extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=qt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const gn=new Y,Eo=new Ve,To=new Ve;class Ot extends Tl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ea*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ea*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gn.x,gn.y).multiplyScalar(-e/gn.z),gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gn.x,gn.y).multiplyScalar(-e/gn.z)}getViewSize(e,t){return this.getViewBounds(e,Eo,To),t.subVectors(To,Eo)}setViewOffset(e,t,i,r,n,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Jr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,n=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const f=a.fullWidth,u=a.fullHeight;n+=a.offsetX*r/f,t-=a.offsetY*i/u,r*=a.width/f,i*=a.height/u}const o=this.filmOffset;o!==0&&(n+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const oi=-90,li=1;class Af extends pt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ot(oi,li,e,t);r.layers=this.layers,this.add(r);const n=new Ot(oi,li,e,t);n.layers=this.layers,this.add(n);const a=new Ot(oi,li,e,t);a.layers=this.layers,this.add(a);const o=new Ot(oi,li,e,t);o.layers=this.layers,this.add(o);const f=new Ot(oi,li,e,t);f.layers=this.layers,this.add(f);const u=new Ot(oi,li,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,n,a,o,f]=t;for(const u of t)this.remove(u);if(e===qt)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===Fr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[n,a,o,f,u,c]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),l=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,n),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,f),e.setRenderTarget(i,4,r),e.render(t,u),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,c),e.setRenderTarget(d,h,l),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Al extends vt{constructor(e=[],t=yi,i,r,n,a,o,f,u,c){super(e,t,i,r,n,a,o,f,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class wf extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Al(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ri(5,5,5),n=new An({name:"CubemapFromEquirect",uniforms:Ai(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Et,blending:Mn});n.uniforms.tEquirect.value=t;const a=new Ht(r,n),o=t.minFilter;return t.minFilter===kn&&(t.minFilter=Bt),new Af(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const n=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(n)}}class Hi extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bf={type:"move"};class _s{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,n=null,a=null;const o=this._targetRay,f=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,i),m=this._getHandJoint(u,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const c=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=c.position.distanceTo(d.position),l=.02,g=.005;u.inputState.pinching&&h>l+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=l-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,i),n!==null&&(f.matrix.fromArray(n.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,n.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(n.linearVelocity)):f.hasLinearVelocity=!1,n.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(n.angularVelocity)):f.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&n!==null&&(r=n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bf)))}return o!==null&&(o.visible=r!==null),f!==null&&(f.visible=n!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Hi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Rf extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jt,this.environmentIntensity=1,this.environmentRotation=new Jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Cf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ya,this.updateRanges=[],this.version=0,this.uuid=En()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,n=this.stride;r<n;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const _t=new Y;class Or{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Xt(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=je(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=je(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=je(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=je(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=je(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Xt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Xt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Xt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Xt(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=je(t,this.array),i=je(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=je(t,this.array),i=je(i,this.array),r=je(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=je(t,this.array),i=je(i,this.array),r=je(r,this.array),n=je(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=n,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)t.push(this.data.array[r+n])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Or(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)t.push(this.data.array[r+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Na extends bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ci;const Fi=new Y,fi=new Y,ui=new Y,hi=new Ve,Oi=new Ve,wl=new ct,Mr=new Y,Bi=new Y,yr=new Y,Ao=new Ve,Ss=new Ve,wo=new Ve;class bl extends pt{constructor(e=new Na){if(super(),this.isSprite=!0,this.type="Sprite",ci===void 0){ci=new fn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Cf(t,5);ci.setIndex([0,1,2,0,2,3]),ci.setAttribute("position",new Or(i,3,0,!1)),ci.setAttribute("uv",new Or(i,2,3,!1))}this.geometry=ci,this.material=e,this.center=new Ve(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fi.setFromMatrixScale(this.matrixWorld),wl.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ui.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fi.multiplyScalar(-ui.z);const i=this.material.rotation;let r,n;i!==0&&(n=Math.cos(i),r=Math.sin(i));const a=this.center;Er(Mr.set(-.5,-.5,0),ui,a,fi,r,n),Er(Bi.set(.5,-.5,0),ui,a,fi,r,n),Er(yr.set(.5,.5,0),ui,a,fi,r,n),Ao.set(0,0),Ss.set(1,0),wo.set(1,1);let o=e.ray.intersectTriangle(Mr,Bi,yr,!1,Fi);if(o===null&&(Er(Bi.set(-.5,.5,0),ui,a,fi,r,n),Ss.set(0,1),o=e.ray.intersectTriangle(Mr,yr,Bi,!1,Fi),o===null))return;const f=e.ray.origin.distanceTo(Fi);f<e.near||f>e.far||t.push({distance:f,point:Fi.clone(),uv:It.getInterpolation(Fi,Mr,Bi,yr,Ao,Ss,wo,new Ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Er(s,e,t,i,r,n){hi.subVectors(s,t).addScalar(.5).multiply(i),r!==void 0?(Oi.x=n*hi.x-r*hi.y,Oi.y=r*hi.x+n*hi.y):Oi.copy(hi),s.copy(e),s.x+=Oi.x,s.y+=Oi.y,s.applyMatrix4(wl)}const Ms=new Y,Pf=new Y,Df=new ze;class Nn{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Ms.subVectors(i,t).cross(Pf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ms),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const n=-(e.start.dot(this.normal)+this.constant)/r;return n<0||n>1?null:t.copy(e.start).addScaledVector(i,n)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Df.getNormalMatrix(e),r=this.coplanarPoint(Ms).applyMatrix4(e),n=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Dn=new Ia,Lf=new Ve(.5,.5),Tr=new Y;class Fa{constructor(e=new Nn,t=new Nn,i=new Nn,r=new Nn,n=new Nn,a=new Nn){this.planes=[e,t,i,r,n,a]}set(e,t,i,r,n,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(n),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=qt,i=!1){const r=this.planes,n=e.elements,a=n[0],o=n[1],f=n[2],u=n[3],c=n[4],d=n[5],h=n[6],l=n[7],g=n[8],v=n[9],p=n[10],m=n[11],y=n[12],w=n[13],E=n[14],x=n[15];if(r[0].setComponents(u-a,l-c,m-g,x-y).normalize(),r[1].setComponents(u+a,l+c,m+g,x+y).normalize(),r[2].setComponents(u+o,l+d,m+v,x+w).normalize(),r[3].setComponents(u-o,l-d,m-v,x-w).normalize(),i)r[4].setComponents(f,h,p,E).normalize(),r[5].setComponents(u-f,l-h,m-p,x-E).normalize();else if(r[4].setComponents(u-f,l-h,m-p,x-E).normalize(),t===qt)r[5].setComponents(u+f,l+h,m+p,x+E).normalize();else if(t===Fr)r[5].setComponents(f,h,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Dn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Dn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Dn)}intersectsSprite(e){Dn.center.set(0,0,0);const t=Lf.distanceTo(e.center);return Dn.radius=.7071067811865476+t,Dn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Dn)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Tr.x=r.normal.x>0?e.max.x:e.min.x,Tr.y=r.normal.y>0?e.max.y:e.min.y,Tr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Tr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Rl extends vt{constructor(e,t,i,r,n,a,o,f,u){super(e,t,i,r,n,a,o,f,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cl extends vt{constructor(e,t,i=Yn,r,n,a,o=Vt,f=Vt,u,c=Yi,d=1){if(c!==Yi&&c!==qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,n,a,o,f,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new La(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Pl extends vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class tr extends fn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const n=e/2,a=t/2,o=Math.floor(i),f=Math.floor(r),u=o+1,c=f+1,d=e/o,h=t/f,l=[],g=[],v=[],p=[];for(let m=0;m<c;m++){const y=m*h-a;for(let w=0;w<u;w++){const E=w*d-n;g.push(E,-y,0),v.push(0,0,1),p.push(w/o),p.push(1-m/f)}}for(let m=0;m<f;m++)for(let y=0;y<o;y++){const w=y+u*m,E=y+u*(m+1),x=y+1+u*(m+1),M=y+1+u*m;l.push(w,E,M),l.push(E,x,M)}this.setIndex(l),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tr(e.width,e.height,e.widthSegments,e.heightSegments)}}class Oa extends fn{constructor(e=1,t=32,i=16,r=0,n=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:n,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const f=Math.min(a+o,Math.PI);let u=0;const c=[],d=new Y,h=new Y,l=[],g=[],v=[],p=[];for(let m=0;m<=i;m++){const y=[],w=m/i;let E=0;m===0&&a===0?E=.5/t:m===i&&f===Math.PI&&(E=-.5/t);for(let x=0;x<=t;x++){const M=x/t;d.x=-e*Math.cos(r+M*n)*Math.sin(a+w*o),d.y=e*Math.cos(a+w*o),d.z=e*Math.sin(r+M*n)*Math.sin(a+w*o),g.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),p.push(M+E,1-w),y.push(u++)}c.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){const w=c[m][y+1],E=c[m][y],x=c[m+1][y],M=c[m+1][y+1];(m!==0||a>0)&&l.push(w,E,M),(m!==i-1||f<Math.PI)&&l.push(E,x,M)}this.setIndex(l),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oa(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class If extends bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Uf extends bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Nf extends bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ys={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Ff{constructor(e,t,i){const r=this;let n=!1,a=0,o=0,f;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){o++,n===!1&&r.onStart!==void 0&&r.onStart(c,a,o),n=!0},this.itemEnd=function(c){a++,r.onProgress!==void 0&&r.onProgress(c,a,o),a===o&&(n=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return f?f(c):c},this.setURLModifier=function(c){return f=c,this},this.addHandler=function(c,d){return u.push(c,d),this},this.removeHandler=function(c){const d=u.indexOf(c);return d!==-1&&u.splice(d,2),this},this.getHandler=function(c){for(let d=0,h=u.length;d<h;d+=2){const l=u[d],g=u[d+1];if(l.global&&(l.lastIndex=0),l.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Of=new Ff;class Ba{constructor(e){this.manager=e!==void 0?e:Of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,n){i.load(e,r,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Ba.DEFAULT_MATERIAL_NAME="__DEFAULT";const di=new WeakMap;class Bf extends Ba{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const n=this,a=ys.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)n.manager.itemStart(e),setTimeout(function(){t&&t(a),n.manager.itemEnd(e)},0);else{let d=di.get(a);d===void 0&&(d=[],di.set(a,d)),d.push({onLoad:t,onError:r})}return a}const o=Ki("img");function f(){c(),t&&t(this);const d=di.get(this)||[];for(let h=0;h<d.length;h++){const l=d[h];l.onLoad&&l.onLoad(this)}di.delete(this),n.manager.itemEnd(e)}function u(d){c(),r&&r(d),ys.remove(`image:${e}`);const h=di.get(this)||[];for(let l=0;l<h.length;l++){const g=h[l];g.onError&&g.onError(d)}di.delete(this),n.manager.itemError(e),n.manager.itemEnd(e)}function c(){o.removeEventListener("load",f,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",f,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ys.add(`image:${e}`,o),n.manager.itemStart(e),o.src=e,o}}class zf extends Ba{constructor(e){super(e)}load(e,t,i,r){const n=new vt,a=new Bf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){n.image=o,n.needsUpdate=!0,t!==void 0&&t(n)},i,r),n}}class Dl extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Hf extends Dl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Es=new ct,bo=new Y,Ro=new Y;class Vf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=Zt,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fa,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;bo.setFromMatrixPosition(e.matrixWorld),t.position.copy(bo),Ro.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ro),t.updateMatrixWorld(),Es.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Es,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Es)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class za extends Tl{constructor(e=-1,t=1,i=1,r=-1,n=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=n,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,n,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let n=i-e,a=i+e,o=r+t,f=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=u*this.view.offsetX,a=n+u*this.view.width,o-=c*this.view.offsetY,f=o-c*this.view.height}this.projectionMatrix.makeOrthographic(n,a,o,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class kf extends Vf{constructor(){super(new za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gf extends Dl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new kf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Wf extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Co(s,e,t,i){const r=Xf(i);switch(t){case ul:return s*e;case dl:return s*e/r.components*r.byteLength;case Ca:return s*e/r.components*r.byteLength;case pl:return s*e*2/r.components*r.byteLength;case Pa:return s*e*2/r.components*r.byteLength;case hl:return s*e*3/r.components*r.byteLength;case zt:return s*e*4/r.components*r.byteLength;case Da:return s*e*4/r.components*r.byteLength;case Cr:case Pr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Dr:case Lr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $s:case Js:return Math.max(s,16)*Math.max(e,8)/4;case Ks:case Zs:return Math.max(s,8)*Math.max(e,8)/2;case js:case Qs:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ea:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ta:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case na:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ia:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ra:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case sa:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case aa:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case oa:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case la:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ca:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case fa:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ua:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ha:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case da:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case pa:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ma:case ga:case va:return Math.ceil(s/4)*Math.ceil(e/4)*16;case xa:case _a:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Sa:case Ma:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xf(s){switch(s){case Zt:case ol:return{byteLength:1,components:1};case Wi:case ll:case ji:return{byteLength:2,components:1};case ba:case Ra:return{byteLength:2,components:4};case Yn:case wa:case ln:return{byteLength:4,components:1};case cl:case fl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Aa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Aa);function Ll(){let s=null,e=!1,t=null,i=null;function r(n,a){t(n,a),i=s.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(r),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(n){t=n},setContext:function(n){s=n}}}function Yf(s){const e=new WeakMap;function t(o,f){const u=o.array,c=o.usage,d=u.byteLength,h=s.createBuffer();s.bindBuffer(f,h),s.bufferData(f,u,c),o.onUploadCallback();let l;if(u instanceof Float32Array)l=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)l=s.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?l=s.HALF_FLOAT:l=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)l=s.SHORT;else if(u instanceof Uint32Array)l=s.UNSIGNED_INT;else if(u instanceof Int32Array)l=s.INT;else if(u instanceof Int8Array)l=s.BYTE;else if(u instanceof Uint8Array)l=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)l=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:l,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,f,u){const c=f.array,d=f.updateRanges;if(s.bindBuffer(u,o),d.length===0)s.bufferSubData(u,0,c);else{d.sort((l,g)=>l.start-g.start);let h=0;for(let l=1;l<d.length;l++){const g=d[h],v=d[l];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,d[h]=v)}d.length=h+1;for(let l=0,g=d.length;l<g;l++){const v=d[l];s.bufferSubData(u,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);const f=e.get(o);f&&(s.deleteBuffer(f.buffer),e.delete(o))}function a(o,f){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,t(o,f));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,f),u.version=o.version}}return{get:r,remove:n,update:a}}var qf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kf=`#ifdef USE_ALPHAHASH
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
#endif`,$f=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qf=`#ifdef USE_AOMAP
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
#endif`,eu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tu=`#ifdef USE_BATCHING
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
#endif`,nu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ru=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,su=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,au=`#ifdef USE_IRIDESCENCE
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
#endif`,ou=`#ifdef USE_BUMPMAP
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
#endif`,lu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,du=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gu=`#define PI 3.141592653589793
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
} // validated`,vu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xu=`vec3 transformedNormal = objectNormal;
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
#endif`,_u=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Su=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Au=`#ifdef USE_ENVMAP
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
#endif`,wu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bu=`#ifdef USE_ENVMAP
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
#endif`,Ru=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cu=`#ifdef USE_ENVMAP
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
#endif`,Pu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Du=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Iu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uu=`#ifdef USE_GRADIENTMAP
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
}`,Nu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ou=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bu=`uniform bool receiveShadow;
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
#endif`,zu=`#ifdef USE_ENVMAP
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
#endif`,Hu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ku=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wu=`PhysicalMaterial material;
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
#endif`,Xu=`struct PhysicalMaterial {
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
}`,Yu=`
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
#endif`,qu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ku=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$u=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ju=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ju=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,th=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nh=`#if defined( USE_POINTS_UV )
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
#endif`,ih=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ah=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,oh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lh=`#ifdef USE_MORPHTARGETS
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
#endif`,ch=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ph=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mh=`#ifdef USE_NORMALMAP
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
#endif`,gh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_h=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Th=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ah=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ch=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ph=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dh=`float getShadowMask() {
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
}`,Lh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ih=`#ifdef USE_SKINNING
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
#endif`,Uh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nh=`#ifdef USE_SKINNING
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
#endif`,Fh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Oh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hh=`#ifdef USE_TRANSMISSION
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
#endif`,Vh=`#ifdef USE_TRANSMISSION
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
#endif`,kh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Yh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qh=`uniform sampler2D t2D;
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
}`,Kh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$h=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jh=`#include <common>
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
}`,Qh=`#if DEPTH_PACKING == 3200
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
}`,ed=`#define DISTANCE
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
}`,td=`#define DISTANCE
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
}`,nd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,id=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rd=`uniform float scale;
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
}`,sd=`uniform vec3 diffuse;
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
}`,ad=`#include <common>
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
}`,od=`uniform vec3 diffuse;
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
}`,ld=`#define LAMBERT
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
}`,cd=`#define LAMBERT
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
}`,fd=`#define MATCAP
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
}`,ud=`#define MATCAP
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
}`,hd=`#define NORMAL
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
}`,dd=`#define NORMAL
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
}`,pd=`#define PHONG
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
}`,md=`#define PHONG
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
}`,gd=`#define STANDARD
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
}`,vd=`#define STANDARD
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
}`,xd=`#define TOON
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
}`,_d=`#define TOON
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
}`,Sd=`uniform float size;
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
}`,Md=`uniform vec3 diffuse;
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
}`,yd=`#include <common>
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
}`,Ed=`uniform vec3 color;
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
}`,Td=`uniform float rotation;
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
}`,Ad=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:qf,alphahash_pars_fragment:Kf,alphamap_fragment:$f,alphamap_pars_fragment:Zf,alphatest_fragment:Jf,alphatest_pars_fragment:jf,aomap_fragment:Qf,aomap_pars_fragment:eu,batching_pars_vertex:tu,batching_vertex:nu,begin_vertex:iu,beginnormal_vertex:ru,bsdfs:su,iridescence_fragment:au,bumpmap_pars_fragment:ou,clipping_planes_fragment:lu,clipping_planes_pars_fragment:cu,clipping_planes_pars_vertex:fu,clipping_planes_vertex:uu,color_fragment:hu,color_pars_fragment:du,color_pars_vertex:pu,color_vertex:mu,common:gu,cube_uv_reflection_fragment:vu,defaultnormal_vertex:xu,displacementmap_pars_vertex:_u,displacementmap_vertex:Su,emissivemap_fragment:Mu,emissivemap_pars_fragment:yu,colorspace_fragment:Eu,colorspace_pars_fragment:Tu,envmap_fragment:Au,envmap_common_pars_fragment:wu,envmap_pars_fragment:bu,envmap_pars_vertex:Ru,envmap_physical_pars_fragment:zu,envmap_vertex:Cu,fog_vertex:Pu,fog_pars_vertex:Du,fog_fragment:Lu,fog_pars_fragment:Iu,gradientmap_pars_fragment:Uu,lightmap_pars_fragment:Nu,lights_lambert_fragment:Fu,lights_lambert_pars_fragment:Ou,lights_pars_begin:Bu,lights_toon_fragment:Hu,lights_toon_pars_fragment:Vu,lights_phong_fragment:ku,lights_phong_pars_fragment:Gu,lights_physical_fragment:Wu,lights_physical_pars_fragment:Xu,lights_fragment_begin:Yu,lights_fragment_maps:qu,lights_fragment_end:Ku,logdepthbuf_fragment:$u,logdepthbuf_pars_fragment:Zu,logdepthbuf_pars_vertex:Ju,logdepthbuf_vertex:ju,map_fragment:Qu,map_pars_fragment:eh,map_particle_fragment:th,map_particle_pars_fragment:nh,metalnessmap_fragment:ih,metalnessmap_pars_fragment:rh,morphinstance_vertex:sh,morphcolor_vertex:ah,morphnormal_vertex:oh,morphtarget_pars_vertex:lh,morphtarget_vertex:ch,normal_fragment_begin:fh,normal_fragment_maps:uh,normal_pars_fragment:hh,normal_pars_vertex:dh,normal_vertex:ph,normalmap_pars_fragment:mh,clearcoat_normal_fragment_begin:gh,clearcoat_normal_fragment_maps:vh,clearcoat_pars_fragment:xh,iridescence_pars_fragment:_h,opaque_fragment:Sh,packing:Mh,premultiplied_alpha_fragment:yh,project_vertex:Eh,dithering_fragment:Th,dithering_pars_fragment:Ah,roughnessmap_fragment:wh,roughnessmap_pars_fragment:bh,shadowmap_pars_fragment:Rh,shadowmap_pars_vertex:Ch,shadowmap_vertex:Ph,shadowmask_pars_fragment:Dh,skinbase_vertex:Lh,skinning_pars_vertex:Ih,skinning_vertex:Uh,skinnormal_vertex:Nh,specularmap_fragment:Fh,specularmap_pars_fragment:Oh,tonemapping_fragment:Bh,tonemapping_pars_fragment:zh,transmission_fragment:Hh,transmission_pars_fragment:Vh,uv_pars_fragment:kh,uv_pars_vertex:Gh,uv_vertex:Wh,worldpos_vertex:Xh,background_vert:Yh,background_frag:qh,backgroundCube_vert:Kh,backgroundCube_frag:$h,cube_vert:Zh,cube_frag:Jh,depth_vert:jh,depth_frag:Qh,distanceRGBA_vert:ed,distanceRGBA_frag:td,equirect_vert:nd,equirect_frag:id,linedashed_vert:rd,linedashed_frag:sd,meshbasic_vert:ad,meshbasic_frag:od,meshlambert_vert:ld,meshlambert_frag:cd,meshmatcap_vert:fd,meshmatcap_frag:ud,meshnormal_vert:hd,meshnormal_frag:dd,meshphong_vert:pd,meshphong_frag:md,meshphysical_vert:gd,meshphysical_frag:vd,meshtoon_vert:xd,meshtoon_frag:_d,points_vert:Sd,points_frag:Md,shadow_vert:yd,shadow_frag:Ed,sprite_vert:Td,sprite_frag:Ad},le={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Wt={basic:{uniforms:St([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:St([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new We(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:St([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:St([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:St([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new We(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:St([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:St([le.points,le.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:St([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:St([le.common,le.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:St([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:St([le.sprite,le.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:St([le.common,le.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:St([le.lights,le.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Wt.physical={uniforms:St([Wt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const Ar={r:0,b:0,g:0},Ln=new Jt,wd=new ct;function bd(s,e,t,i,r,n,a){const o=new We(0);let f=n===!0?0:1,u,c,d=null,h=0,l=null;function g(w){let E=w.isScene===!0?w.background:null;return E&&E.isTexture&&(E=(w.backgroundBlurriness>0?t:e).get(E)),E}function v(w){let E=!1;const x=g(w);x===null?m(o,f):x&&x.isColor&&(m(x,1),E=!0);const M=s.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(w,E){const x=g(E);x&&(x.isCubeTexture||x.mapping===Vr)?(c===void 0&&(c=new Ht(new Ri(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Ai(Wt.backgroundCube.uniforms),vertexShader:Wt.backgroundCube.vertexShader,fragmentShader:Wt.backgroundCube.fragmentShader,side:Et,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Ln.copy(E.backgroundRotation),Ln.x*=-1,Ln.y*=-1,Ln.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ln.y*=-1,Ln.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wd.makeRotationFromEuler(Ln)),c.material.toneMapped=Ye.getTransfer(x.colorSpace)!==Je,(d!==x||h!==x.version||l!==s.toneMapping)&&(c.material.needsUpdate=!0,d=x,h=x.version,l=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(u===void 0&&(u=new Ht(new tr(2,2),new An({name:"BackgroundMaterial",uniforms:Ai(Wt.background.uniforms),vertexShader:Wt.background.vertexShader,fragmentShader:Wt.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=x,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.toneMapped=Ye.getTransfer(x.colorSpace)!==Je,x.matrixAutoUpdate===!0&&x.updateMatrix(),u.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||h!==x.version||l!==s.toneMapping)&&(u.material.needsUpdate=!0,d=x,h=x.version,l=s.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null))}function m(w,E){w.getRGB(Ar,El(s)),i.buffers.color.setClear(Ar.r,Ar.g,Ar.b,E,a)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,E=1){o.set(w),f=E,m(o,f)},getClearAlpha:function(){return f},setClearAlpha:function(w){f=w,m(o,f)},render:v,addToRenderList:p,dispose:y}}function Rd(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},r=h(null);let n=r,a=!1;function o(_,b,C,I,H){let O=!1;const F=d(I,C,b);n!==F&&(n=F,u(n.object)),O=l(_,I,C,H),O&&g(_,I,C,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,E(_,b,C,I),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function f(){return s.createVertexArray()}function u(_){return s.bindVertexArray(_)}function c(_){return s.deleteVertexArray(_)}function d(_,b,C){const I=C.wireframe===!0;let H=i[_.id];H===void 0&&(H={},i[_.id]=H);let O=H[b.id];O===void 0&&(O={},H[b.id]=O);let F=O[I];return F===void 0&&(F=h(f()),O[I]=F),F}function h(_){const b=[],C=[],I=[];for(let H=0;H<t;H++)b[H]=0,C[H]=0,I[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:C,attributeDivisors:I,object:_,attributes:{},index:null}}function l(_,b,C,I){const H=n.attributes,O=b.attributes;let F=0;const L=C.getAttributes();for(const U in L)if(L[U].location>=0){const B=H[U];let $=O[U];if($===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&($=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&($=_.instanceColor)),B===void 0||B.attribute!==$||$&&B.data!==$.data)return!0;F++}return n.attributesNum!==F||n.index!==I}function g(_,b,C,I){const H={},O=b.attributes;let F=0;const L=C.getAttributes();for(const U in L)if(L[U].location>=0){let B=O[U];B===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&(B=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&(B=_.instanceColor));const $={};$.attribute=B,B&&B.data&&($.data=B.data),H[U]=$,F++}n.attributes=H,n.attributesNum=F,n.index=I}function v(){const _=n.newAttributes;for(let b=0,C=_.length;b<C;b++)_[b]=0}function p(_){m(_,0)}function m(_,b){const C=n.newAttributes,I=n.enabledAttributes,H=n.attributeDivisors;C[_]=1,I[_]===0&&(s.enableVertexAttribArray(_),I[_]=1),H[_]!==b&&(s.vertexAttribDivisor(_,b),H[_]=b)}function y(){const _=n.newAttributes,b=n.enabledAttributes;for(let C=0,I=b.length;C<I;C++)b[C]!==_[C]&&(s.disableVertexAttribArray(C),b[C]=0)}function w(_,b,C,I,H,O,F){F===!0?s.vertexAttribIPointer(_,b,C,H,O):s.vertexAttribPointer(_,b,C,I,H,O)}function E(_,b,C,I){v();const H=I.attributes,O=C.getAttributes(),F=b.defaultAttributeValues;for(const L in O){const U=O[L];if(U.location>=0){let k=H[L];if(k===void 0&&(L==="instanceMatrix"&&_.instanceMatrix&&(k=_.instanceMatrix),L==="instanceColor"&&_.instanceColor&&(k=_.instanceColor)),k!==void 0){const B=k.normalized,$=k.itemSize,ce=e.get(k);if(ce===void 0)continue;const he=ce.buffer,Re=ce.type,ve=ce.bytesPerElement,X=Re===s.INT||Re===s.UNSIGNED_INT||k.gpuType===wa;if(k.isInterleavedBufferAttribute){const j=k.data,ae=j.stride,we=k.offset;if(j.isInstancedInterleavedBuffer){for(let fe=0;fe<U.locationSize;fe++)m(U.location+fe,j.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let fe=0;fe<U.locationSize;fe++)p(U.location+fe);s.bindBuffer(s.ARRAY_BUFFER,he);for(let fe=0;fe<U.locationSize;fe++)w(U.location+fe,$/U.locationSize,Re,B,ae*ve,(we+$/U.locationSize*fe)*ve,X)}else{if(k.isInstancedBufferAttribute){for(let j=0;j<U.locationSize;j++)m(U.location+j,k.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let j=0;j<U.locationSize;j++)p(U.location+j);s.bindBuffer(s.ARRAY_BUFFER,he);for(let j=0;j<U.locationSize;j++)w(U.location+j,$/U.locationSize,Re,B,$*ve,$/U.locationSize*j*ve,X)}}else if(F!==void 0){const B=F[L];if(B!==void 0)switch(B.length){case 2:s.vertexAttrib2fv(U.location,B);break;case 3:s.vertexAttrib3fv(U.location,B);break;case 4:s.vertexAttrib4fv(U.location,B);break;default:s.vertexAttrib1fv(U.location,B)}}}}y()}function x(){A();for(const _ in i){const b=i[_];for(const C in b){const I=b[C];for(const H in I)c(I[H].object),delete I[H];delete b[C]}delete i[_]}}function M(_){if(i[_.id]===void 0)return;const b=i[_.id];for(const C in b){const I=b[C];for(const H in I)c(I[H].object),delete I[H];delete b[C]}delete i[_.id]}function T(_){for(const b in i){const C=i[b];if(C[_.id]===void 0)continue;const I=C[_.id];for(const H in I)c(I[H].object),delete I[H];delete C[_.id]}}function A(){S(),a=!0,n!==r&&(n=r,u(n.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:A,resetDefaultState:S,dispose:x,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function Cd(s,e,t){let i;function r(u){i=u}function n(u,c){s.drawArrays(i,u,c),t.update(c,i,1)}function a(u,c,d){d!==0&&(s.drawArraysInstanced(i,u,c,d),t.update(c,i,d))}function o(u,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,c,0,d);let l=0;for(let g=0;g<d;g++)l+=c[g];t.update(l,i,1)}function f(u,c,d,h){if(d===0)return;const l=e.get("WEBGL_multi_draw");if(l===null)for(let g=0;g<u.length;g++)a(u[g],c[g],h[g]);else{l.multiDrawArraysInstancedWEBGL(i,u,0,c,0,h,0,d);let g=0;for(let v=0;v<d;v++)g+=c[v]*h[v];t.update(g,i,1)}}this.setMode=r,this.render=n,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=f}function Pd(s,e,t,i){let r;function n(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(T){return!(T!==zt&&i.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const A=T===ji&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Zt&&i.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ln&&!A)}function f(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=f(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),l=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=g>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:f,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:l,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:E,vertexTextures:x,maxSamples:M}}function Dd(s){const e=this;let t=null,i=0,r=!1,n=!1;const a=new Nn,o=new ze,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const l=d.length!==0||h||i!==0||r;return r=h,i=d.length,l},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,h){t=c(d,h,0)},this.setState=function(d,h,l){const g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,m=s.get(d);if(!r||g===null||g.length===0||n&&!p)n?c(null):u();else{const y=n?0:i,w=y*4;let E=m.clippingState||null;f.value=E,E=c(g,h,w,l);for(let x=0;x!==w;++x)E[x]=t[x];m.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function u(){f.value!==t&&(f.value=t,f.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(d,h,l,g){const v=d!==null?d.length:0;let p=null;if(v!==0){if(p=f.value,g!==!0||p===null){const m=l+v*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,E=l;w!==v;++w,E+=4)a.copy(d[w]).applyMatrix4(y,o),a.normal.toArray(p,E),p[E+3]=a.constant}f.value=p,f.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function Ld(s){let e=new WeakMap;function t(a,o){return o===Ws?a.mapping=yi:o===Xs&&(a.mapping=Ei),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ws||o===Xs)if(e.has(a)){const f=e.get(a).texture;return t(f,a.mapping)}else{const f=a.image;if(f&&f.height>0){const u=new wf(f.height);return u.fromEquirectangularTexture(s,a),e.set(a,u),a.addEventListener("dispose",r),t(u.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const f=e.get(o);f!==void 0&&(e.delete(o),f.dispose())}function n(){e=new WeakMap}return{get:i,dispose:n}}const gi=4,Po=[.125,.215,.35,.446,.526,.582],zn=20,Ts=new za,Do=new We;let As=null,ws=0,bs=0,Rs=!1;const Fn=(1+Math.sqrt(5))/2,pi=1/Fn,Lo=[new Y(-Fn,pi,0),new Y(Fn,pi,0),new Y(-pi,0,Fn),new Y(pi,0,Fn),new Y(0,Fn,-pi),new Y(0,Fn,pi),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],Id=new Y;class Io{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,n={}){const{size:a=256,position:o=Id}=n;As=this._renderer.getRenderTarget(),ws=this._renderer.getActiveCubeFace(),bs=this._renderer.getActiveMipmapLevel(),Rs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,i,r,f,o),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=No(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(As,ws,bs),this._renderer.xr.enabled=Rs,e.scissorTest=!1,wr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yi||e.mapping===Ei?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),As=this._renderer.getRenderTarget(),ws=this._renderer.getActiveCubeFace(),bs=this._renderer.getActiveMipmapLevel(),Rs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Bt,minFilter:Bt,generateMipmaps:!1,type:ji,format:zt,colorSpace:Ti,depthBuffer:!1},r=Uo(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uo(e,t,i);const{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ud(n)),this._blurMaterial=Nd(n,e,t)}return r}_compileMaterial(e){const t=new Ht(this._lodPlanes[0],e);this._renderer.compile(t,Ts)}_sceneToCubeUV(e,t,i,r,n){const f=new Ot(90,1,t,i),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,l=d.toneMapping;d.getClearColor(Do),d.toneMapping=yn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const v=new Ua({name:"PMREM.Background",side:Et,depthWrite:!1,depthTest:!1}),p=new Ht(new Ri,v);let m=!1;const y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,m=!0):(v.color.copy(Do),m=!0);for(let w=0;w<6;w++){const E=w%3;E===0?(f.up.set(0,u[w],0),f.position.set(n.x,n.y,n.z),f.lookAt(n.x+c[w],n.y,n.z)):E===1?(f.up.set(0,0,u[w]),f.position.set(n.x,n.y,n.z),f.lookAt(n.x,n.y+c[w],n.z)):(f.up.set(0,u[w],0),f.position.set(n.x,n.y,n.z),f.lookAt(n.x,n.y,n.z+c[w]));const x=this._cubeSize;wr(r,E*x,w>2?x:0,x,x),d.setRenderTarget(r),m&&d.render(p,f),d.render(e,f)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=l,d.autoClear=h,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===yi||e.mapping===Ei;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=No());const n=r?this._cubemapMaterial:this._equirectMaterial,a=new Ht(this._lodPlanes[0],n),o=n.uniforms;o.envMap.value=e;const f=this._cubeSize;wr(t,0,0,3*f,2*f),i.setRenderTarget(t),i.render(a,Ts)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let n=1;n<r;n++){const a=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),o=Lo[(r-n-1)%Lo.length];this._blur(e,n-1,n,a,o)}t.autoClear=i}_blur(e,t,i,r,n){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",n),this._halfBlur(a,e,i,i,r,"longitudinal",n)}_halfBlur(e,t,i,r,n,a,o){const f=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,d=new Ht(this._lodPlanes[r],u),h=u.uniforms,l=this._sizeLods[i]-1,g=isFinite(n)?Math.PI/(2*l):2*Math.PI/(2*zn-1),v=n/g,p=isFinite(n)?1+Math.floor(c*v):zn;p>zn&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${zn}`);const m=[];let y=0;for(let T=0;T<zn;++T){const A=T/v,S=Math.exp(-A*A/2);m.push(S),T===0?y+=S:T<p&&(y+=2*S)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=m,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:w}=this;h.dTheta.value=g,h.mipInt.value=w-i;const E=this._sizeLods[r],x=3*E*(r>w-gi?r-w+gi:0),M=4*(this._cubeSize-E);wr(t,x,M,3*E,2*E),f.setRenderTarget(t),f.render(d,Ts)}}function Ud(s){const e=[],t=[],i=[];let r=s;const n=s-gi+1+Po.length;for(let a=0;a<n;a++){const o=Math.pow(2,r);t.push(o);let f=1/o;a>s-gi?f=Po[a-s+gi-1]:a===0&&(f=0),i.push(f);const u=1/(o-2),c=-u,d=1+u,h=[c,c,d,c,d,d,c,c,d,d,c,d],l=6,g=6,v=3,p=2,m=1,y=new Float32Array(v*g*l),w=new Float32Array(p*g*l),E=new Float32Array(m*g*l);for(let M=0;M<l;M++){const T=M%3*2/3-1,A=M>2?0:-1,S=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];y.set(S,v*g*M),w.set(h,p*g*M);const _=[M,M,M,M,M,M];E.set(_,m*g*M)}const x=new fn;x.setAttribute("position",new kt(y,v)),x.setAttribute("uv",new kt(w,p)),x.setAttribute("faceIndex",new kt(E,m)),e.push(x),r>gi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Uo(s,e,t){const i=new qn(s,e,t);return i.texture.mapping=Vr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wr(s,e,t,i,r){s.viewport.set(e,t,i,r),s.scissor.set(e,t,i,r)}function Nd(s,e,t){const i=new Float32Array(zn),r=new Y(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:zn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function No(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Fo(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ha(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Ha(){return`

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
	`}function Fd(s){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const f=o.mapping,u=f===Ws||f===Xs,c=f===yi||f===Ei;if(u||c){let d=e.get(o);const h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Io(s)),d=u?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const l=o.image;return u&&l&&l.height>0||c&&l&&r(l)?(t===null&&(t=new Io(s)),d=u?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",n),d.texture):null}}}return o}function r(o){let f=0;const u=6;for(let c=0;c<u;c++)o[c]!==void 0&&f++;return f===u}function n(o){const f=o.target;f.removeEventListener("dispose",n);const u=e.get(f);u!==void 0&&(e.delete(f),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Od(s){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=s.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&$i("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Bd(s,e,t,i){const r={},n=new WeakMap;function a(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete r[h.id];const l=n.get(h);l&&(e.remove(l),n.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function f(d){const h=d.attributes;for(const l in h)e.update(h[l],s.ARRAY_BUFFER)}function u(d){const h=[],l=d.index,g=d.attributes.position;let v=0;if(l!==null){const y=l.array;v=l.version;for(let w=0,E=y.length;w<E;w+=3){const x=y[w+0],M=y[w+1],T=y[w+2];h.push(x,M,M,T,T,x)}}else if(g!==void 0){const y=g.array;v=g.version;for(let w=0,E=y.length/3-1;w<E;w+=3){const x=w+0,M=w+1,T=w+2;h.push(x,M,M,T,T,x)}}else return;const p=new(vl(h)?yl:Ml)(h,1);p.version=v;const m=n.get(d);m&&e.remove(m),n.set(d,p)}function c(d){const h=n.get(d);if(h){const l=d.index;l!==null&&h.version<l.version&&u(d)}else u(d);return n.get(d)}return{get:o,update:f,getWireframeAttribute:c}}function zd(s,e,t){let i;function r(h){i=h}let n,a;function o(h){n=h.type,a=h.bytesPerElement}function f(h,l){s.drawElements(i,l,n,h*a),t.update(l,i,1)}function u(h,l,g){g!==0&&(s.drawElementsInstanced(i,l,n,h*a,g),t.update(l,i,g))}function c(h,l,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,n,h,0,g);let p=0;for(let m=0;m<g;m++)p+=l[m];t.update(p,i,1)}function d(h,l,g,v){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<h.length;m++)u(h[m]/a,l[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(i,l,0,n,h,0,v,0,g);let m=0;for(let y=0;y<g;y++)m+=l[y]*v[y];t.update(m,i,1)}}this.setMode=r,this.setIndex=o,this.render=f,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function Hd(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(n/3);break;case s.LINES:t.lines+=o*(n/2);break;case s.LINE_STRIP:t.lines+=o*(n-1);break;case s.LINE_LOOP:t.lines+=o*n;break;case s.POINTS:t.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Vd(s,e,t){const i=new WeakMap,r=new lt;function n(a,o,f){const u=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0;let h=i.get(o);if(h===void 0||h.count!==d){let _=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",_)};var l=_;h!==void 0&&h.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let E=0;g===!0&&(E=1),v===!0&&(E=2),p===!0&&(E=3);let x=o.attributes.position.count*E,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const T=new Float32Array(x*M*4*d),A=new xl(T,x,M,d);A.type=ln,A.needsUpdate=!0;const S=E*4;for(let b=0;b<d;b++){const C=m[b],I=y[b],H=w[b],O=x*M*4*b;for(let F=0;F<C.count;F++){const L=F*S;g===!0&&(r.fromBufferAttribute(C,F),T[O+L+0]=r.x,T[O+L+1]=r.y,T[O+L+2]=r.z,T[O+L+3]=0),v===!0&&(r.fromBufferAttribute(I,F),T[O+L+4]=r.x,T[O+L+5]=r.y,T[O+L+6]=r.z,T[O+L+7]=0),p===!0&&(r.fromBufferAttribute(H,F),T[O+L+8]=r.x,T[O+L+9]=r.y,T[O+L+10]=r.z,T[O+L+11]=H.itemSize===4?r.w:1)}}h={count:d,texture:A,size:new Ve(x,M)},i.set(o,h),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let g=0;for(let p=0;p<u.length;p++)g+=u[p];const v=o.morphTargetsRelative?1:1-g;f.getUniforms().setValue(s,"morphTargetBaseInfluence",v),f.getUniforms().setValue(s,"morphTargetInfluences",u)}f.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:n}}function kd(s,e,t,i){let r=new WeakMap;function n(f){const u=i.render.frame,c=f.geometry,d=e.get(f,c);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),f.isInstancedMesh&&(f.hasEventListener("dispose",o)===!1&&f.addEventListener("dispose",o),r.get(f)!==u&&(t.update(f.instanceMatrix,s.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,s.ARRAY_BUFFER),r.set(f,u))),f.isSkinnedMesh){const h=f.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function a(){r=new WeakMap}function o(f){const u=f.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:n,dispose:a}}const Il=new vt,Oo=new Cl(1,1),Ul=new xl,Nl=new lf,Fl=new Al,Bo=[],zo=[],Ho=new Float32Array(16),Vo=new Float32Array(9),ko=new Float32Array(4);function Ci(s,e,t){const i=s[0];if(i<=0||i>0)return s;const r=e*t;let n=Bo[r];if(n===void 0&&(n=new Float32Array(r),Bo[r]=n),e!==0){i.toArray(n,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(n,o)}return n}function ut(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function ht(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function kr(s,e){let t=zo[e];t===void 0&&(t=new Int32Array(e),zo[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function Gd(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Wd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;s.uniform2fv(this.addr,e),ht(t,e)}}function Xd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ut(t,e))return;s.uniform3fv(this.addr,e),ht(t,e)}}function Yd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;s.uniform4fv(this.addr,e),ht(t,e)}}function qd(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(ut(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),ht(t,e)}else{if(ut(t,i))return;ko.set(i),s.uniformMatrix2fv(this.addr,!1,ko),ht(t,i)}}function Kd(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(ut(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),ht(t,e)}else{if(ut(t,i))return;Vo.set(i),s.uniformMatrix3fv(this.addr,!1,Vo),ht(t,i)}}function $d(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(ut(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),ht(t,e)}else{if(ut(t,i))return;Ho.set(i),s.uniformMatrix4fv(this.addr,!1,Ho),ht(t,i)}}function Zd(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Jd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;s.uniform2iv(this.addr,e),ht(t,e)}}function jd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;s.uniform3iv(this.addr,e),ht(t,e)}}function Qd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;s.uniform4iv(this.addr,e),ht(t,e)}}function ep(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function tp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;s.uniform2uiv(this.addr,e),ht(t,e)}}function np(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;s.uniform3uiv(this.addr,e),ht(t,e)}}function ip(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;s.uniform4uiv(this.addr,e),ht(t,e)}}function rp(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r);let n;this.type===s.SAMPLER_2D_SHADOW?(Oo.compareFunction=gl,n=Oo):n=Il,t.setTexture2D(e||n,r)}function sp(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Nl,r)}function ap(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Fl,r)}function op(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ul,r)}function lp(s){switch(s){case 5126:return Gd;case 35664:return Wd;case 35665:return Xd;case 35666:return Yd;case 35674:return qd;case 35675:return Kd;case 35676:return $d;case 5124:case 35670:return Zd;case 35667:case 35671:return Jd;case 35668:case 35672:return jd;case 35669:case 35673:return Qd;case 5125:return ep;case 36294:return tp;case 36295:return np;case 36296:return ip;case 35678:case 36198:case 36298:case 36306:case 35682:return rp;case 35679:case 36299:case 36307:return sp;case 35680:case 36300:case 36308:case 36293:return ap;case 36289:case 36303:case 36311:case 36292:return op}}function cp(s,e){s.uniform1fv(this.addr,e)}function fp(s,e){const t=Ci(e,this.size,2);s.uniform2fv(this.addr,t)}function up(s,e){const t=Ci(e,this.size,3);s.uniform3fv(this.addr,t)}function hp(s,e){const t=Ci(e,this.size,4);s.uniform4fv(this.addr,t)}function dp(s,e){const t=Ci(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function pp(s,e){const t=Ci(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function mp(s,e){const t=Ci(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function gp(s,e){s.uniform1iv(this.addr,e)}function vp(s,e){s.uniform2iv(this.addr,e)}function xp(s,e){s.uniform3iv(this.addr,e)}function _p(s,e){s.uniform4iv(this.addr,e)}function Sp(s,e){s.uniform1uiv(this.addr,e)}function Mp(s,e){s.uniform2uiv(this.addr,e)}function yp(s,e){s.uniform3uiv(this.addr,e)}function Ep(s,e){s.uniform4uiv(this.addr,e)}function Tp(s,e,t){const i=this.cache,r=e.length,n=kr(t,r);ut(i,n)||(s.uniform1iv(this.addr,n),ht(i,n));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Il,n[a])}function Ap(s,e,t){const i=this.cache,r=e.length,n=kr(t,r);ut(i,n)||(s.uniform1iv(this.addr,n),ht(i,n));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Nl,n[a])}function wp(s,e,t){const i=this.cache,r=e.length,n=kr(t,r);ut(i,n)||(s.uniform1iv(this.addr,n),ht(i,n));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Fl,n[a])}function bp(s,e,t){const i=this.cache,r=e.length,n=kr(t,r);ut(i,n)||(s.uniform1iv(this.addr,n),ht(i,n));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Ul,n[a])}function Rp(s){switch(s){case 5126:return cp;case 35664:return fp;case 35665:return up;case 35666:return hp;case 35674:return dp;case 35675:return pp;case 35676:return mp;case 5124:case 35670:return gp;case 35667:case 35671:return vp;case 35668:case 35672:return xp;case 35669:case 35673:return _p;case 5125:return Sp;case 36294:return Mp;case 36295:return yp;case 36296:return Ep;case 35678:case 36198:case 36298:case 36306:case 35682:return Tp;case 35679:case 36299:case 36307:return Ap;case 35680:case 36300:case 36308:case 36293:return wp;case 36289:case 36303:case 36311:case 36292:return bp}}class Cp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=lp(t.type)}}class Pp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rp(t.type)}}class Dp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let n=0,a=r.length;n!==a;++n){const o=r[n];o.setValue(e,t[o.id],i)}}}const Cs=/(\w+)(\])?(\[|\.)?/g;function Go(s,e){s.seq.push(e),s.map[e.id]=e}function Lp(s,e,t){const i=s.name,r=i.length;for(Cs.lastIndex=0;;){const n=Cs.exec(i),a=Cs.lastIndex;let o=n[1];const f=n[2]==="]",u=n[3];if(f&&(o=o|0),u===void 0||u==="["&&a+2===r){Go(t,u===void 0?new Cp(o,s,e):new Pp(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new Dp(o),Go(t,d)),t=d}}}class Ir{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const n=e.getActiveUniform(t,r),a=e.getUniformLocation(t,n.name);Lp(n,a,this)}}setValue(e,t,i,r){const n=this.map[t];n!==void 0&&n.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let n=0,a=t.length;n!==a;++n){const o=t[n],f=i[o.id];f.needsUpdate!==!1&&o.setValue(e,f.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,n=e.length;r!==n;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Wo(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const Ip=37297;let Up=0;function Np(s,e){const t=s.split(`
`),i=[],r=Math.max(e-6,0),n=Math.min(e+6,t.length);for(let a=r;a<n;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Xo=new ze;function Fp(s){Ye._getMatrix(Xo,Ye.workingColorSpace,s);const e=`mat3( ${Xo.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(s)){case Nr:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Yo(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),n=(s.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";const a=/ERROR: 0:(\d+)/.exec(n);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+n+`

`+Np(s.getShaderSource(e),o)}else return n}function Op(s,e){const t=Fp(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Bp(s,e){let t;switch(e){case Nc:t="Linear";break;case Fc:t="Reinhard";break;case Oc:t="Cineon";break;case Bc:t="ACESFilmic";break;case Hc:t="AgX";break;case Vc:t="Neutral";break;case zc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const br=new Y;function zp(){Ye.getLuminanceCoefficients(br);const s=br.x.toFixed(4),e=br.y.toFixed(4),t=br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hp(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vi).join(`
`)}function Vp(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function kp(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const n=s.getActiveAttrib(e,r),a=n.name;let o=1;n.type===s.FLOAT_MAT2&&(o=2),n.type===s.FLOAT_MAT3&&(o=3),n.type===s.FLOAT_MAT4&&(o=4),t[a]={type:n.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Vi(s){return s!==""}function qo(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ko(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Gp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ta(s){return s.replace(Gp,Xp)}const Wp=new Map;function Xp(s,e){let t=He[e];if(t===void 0){const i=Wp.get(e);if(i!==void 0)t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ta(t)}const Yp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $o(s){return s.replace(Yp,qp)}function qp(s,e,t,i){let r="";for(let n=parseInt(e);n<parseInt(t);n++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return r}function Zo(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Kp(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===rl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===pc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===sn&&(e="SHADOWMAP_TYPE_VSM"),e}function $p(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case yi:case Ei:e="ENVMAP_TYPE_CUBE";break;case Vr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Zp(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ei&&(e="ENVMAP_MODE_REFRACTION"),e}function Jp(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case sl:e="ENVMAP_BLENDING_MULTIPLY";break;case Ic:e="ENVMAP_BLENDING_MIX";break;case Uc:e="ENVMAP_BLENDING_ADD";break}return e}function jp(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Qp(s,e,t,i){const r=s.getContext(),n=t.defines;let a=t.vertexShader,o=t.fragmentShader;const f=Kp(t),u=$p(t),c=Zp(t),d=Jp(t),h=jp(t),l=Hp(t),g=Vp(n),v=r.createProgram();let p,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vi).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vi).join(`
`),m.length>0&&(m+=`
`)):(p=[Zo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vi).join(`
`),m=[Zo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yn?"#define TONE_MAPPING":"",t.toneMapping!==yn?He.tonemapping_pars_fragment:"",t.toneMapping!==yn?Bp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Op("linearToOutputTexel",t.outputColorSpace),zp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vi).join(`
`)),a=Ta(a),a=qo(a,t),a=Ko(a,t),o=Ta(o),o=qo(o,t),o=Ko(o,t),a=$o(a),o=$o(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===ao?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ao?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const w=y+p+a,E=y+m+o,x=Wo(r,r.VERTEX_SHADER,w),M=Wo(r,r.FRAGMENT_SHADER,E);r.attachShader(v,x),r.attachShader(v,M),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function T(b){if(s.debug.checkShaderErrors){const C=r.getProgramInfoLog(v)||"",I=r.getShaderInfoLog(x)||"",H=r.getShaderInfoLog(M)||"",O=C.trim(),F=I.trim(),L=H.trim();let U=!0,k=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,v,x,M);else{const B=Yo(r,x,"vertex"),$=Yo(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+O+`
`+B+`
`+$)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||L==="")&&(k=!1);k&&(b.diagnostics={runnable:U,programLog:O,vertexShader:{log:F,prefix:p},fragmentShader:{log:L,prefix:m}})}r.deleteShader(x),r.deleteShader(M),A=new Ir(r,v),S=kp(r,v)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,Ip)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Up++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=x,this.fragmentShader=M,this}let em=0;class tm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),n=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new nm(e),t.set(e,i)),i}}class nm{constructor(e){this.id=em++,this.code=e,this.usedTimes=0}}function im(s,e,t,i,r,n,a){const o=new _l,f=new tm,u=new Set,c=[],d=r.logarithmicDepthBuffer,h=r.vertexTextures;let l=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return u.add(S),S===0?"uv":`uv${S}`}function p(S,_,b,C,I){const H=C.fog,O=I.geometry,F=S.isMeshStandardMaterial?C.environment:null,L=(S.isMeshStandardMaterial?t:e).get(S.envMap||F),U=L&&L.mapping===Vr?L.image.height:null,k=g[S.type];S.precision!==null&&(l=r.getMaxPrecision(S.precision),l!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",l,"instead."));const B=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,$=B!==void 0?B.length:0;let ce=0;O.morphAttributes.position!==void 0&&(ce=1),O.morphAttributes.normal!==void 0&&(ce=2),O.morphAttributes.color!==void 0&&(ce=3);let he,Re,ve,X;if(k){const Ke=Wt[k];he=Ke.vertexShader,Re=Ke.fragmentShader}else he=S.vertexShader,Re=S.fragmentShader,f.update(S),ve=f.getVertexShaderID(S),X=f.getFragmentShaderID(S);const j=s.getRenderTarget(),ae=s.state.buffers.depth.getReversed(),we=I.isInstancedMesh===!0,fe=I.isBatchedMesh===!0,Ue=!!S.map,qe=!!S.matcap,N=!!L,et=!!S.aoMap,Ne=!!S.lightMap,Pe=!!S.bumpMap,_e=!!S.normalMap,$e=!!S.displacementMap,me=!!S.emissiveMap,Fe=!!S.metalnessMap,at=!!S.roughnessMap,it=S.anisotropy>0,D=S.clearcoat>0,R=S.dispersion>0,W=S.iridescence>0,J=S.sheen>0,ee=S.transmission>0,Z=it&&!!S.anisotropyMap,Se=D&&!!S.clearcoatMap,se=D&&!!S.clearcoatNormalMap,Ee=D&&!!S.clearcoatRoughnessMap,Te=W&&!!S.iridescenceMap,ie=W&&!!S.iridescenceThicknessMap,pe=J&&!!S.sheenColorMap,Le=J&&!!S.sheenRoughnessMap,Ae=!!S.specularMap,ue=!!S.specularColorMap,Be=!!S.specularIntensityMap,z=ee&&!!S.transmissionMap,re=ee&&!!S.thicknessMap,oe=!!S.gradientMap,xe=!!S.alphaMap,te=S.alphaTest>0,Q=!!S.alphaHash,ye=!!S.extensions;let Oe=yn;S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Oe=s.toneMapping);const tt={shaderID:k,shaderType:S.type,shaderName:S.name,vertexShader:he,fragmentShader:Re,defines:S.defines,customVertexShaderID:ve,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:l,batching:fe,batchingColor:fe&&I._colorsTexture!==null,instancing:we,instancingColor:we&&I.instanceColor!==null,instancingMorph:we&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:j===null?s.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ti,alphaToCoverage:!!S.alphaToCoverage,map:Ue,matcap:qe,envMap:N,envMapMode:N&&L.mapping,envMapCubeUVHeight:U,aoMap:et,lightMap:Ne,bumpMap:Pe,normalMap:_e,displacementMap:h&&$e,emissiveMap:me,normalMapObjectSpace:_e&&S.normalMapType===Xc,normalMapTangentSpace:_e&&S.normalMapType===ml,metalnessMap:Fe,roughnessMap:at,anisotropy:it,anisotropyMap:Z,clearcoat:D,clearcoatMap:Se,clearcoatNormalMap:se,clearcoatRoughnessMap:Ee,dispersion:R,iridescence:W,iridescenceMap:Te,iridescenceThicknessMap:ie,sheen:J,sheenColorMap:pe,sheenRoughnessMap:Le,specularMap:Ae,specularColorMap:ue,specularIntensityMap:Be,transmission:ee,transmissionMap:z,thicknessMap:re,gradientMap:oe,opaque:S.transparent===!1&&S.blending===xi&&S.alphaToCoverage===!1,alphaMap:xe,alphaTest:te,alphaHash:Q,combine:S.combine,mapUv:Ue&&v(S.map.channel),aoMapUv:et&&v(S.aoMap.channel),lightMapUv:Ne&&v(S.lightMap.channel),bumpMapUv:Pe&&v(S.bumpMap.channel),normalMapUv:_e&&v(S.normalMap.channel),displacementMapUv:$e&&v(S.displacementMap.channel),emissiveMapUv:me&&v(S.emissiveMap.channel),metalnessMapUv:Fe&&v(S.metalnessMap.channel),roughnessMapUv:at&&v(S.roughnessMap.channel),anisotropyMapUv:Z&&v(S.anisotropyMap.channel),clearcoatMapUv:Se&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:se&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Le&&v(S.sheenRoughnessMap.channel),specularMapUv:Ae&&v(S.specularMap.channel),specularColorMapUv:ue&&v(S.specularColorMap.channel),specularIntensityMapUv:Be&&v(S.specularIntensityMap.channel),transmissionMapUv:z&&v(S.transmissionMap.channel),thicknessMapUv:re&&v(S.thicknessMap.channel),alphaMapUv:xe&&v(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(_e||it),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(Ue||xe),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ae,skinning:I.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ce,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&b.length>0,shadowMapType:s.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Ue&&S.map.isVideoTexture===!0&&Ye.getTransfer(S.map.colorSpace)===Je,decodeVideoTextureEmissive:me&&S.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(S.emissiveMap.colorSpace)===Je,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===on,flipSided:S.side===Et,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ye&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&S.extensions.multiDraw===!0||fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return tt.vertexUv1s=u.has(1),tt.vertexUv2s=u.has(2),tt.vertexUv3s=u.has(3),u.clear(),tt}function m(S){const _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(const b in S.defines)_.push(b),_.push(S.defines[b]);return S.isRawShaderMaterial===!1&&(y(_,S),w(_,S),_.push(s.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function y(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function w(S,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),S.push(o.mask)}function E(S){const _=g[S.type];let b;if(_){const C=Wt[_];b=yf.clone(C.uniforms)}else b=S.uniforms;return b}function x(S,_){let b;for(let C=0,I=c.length;C<I;C++){const H=c[C];if(H.cacheKey===_){b=H,++b.usedTimes;break}}return b===void 0&&(b=new Qp(s,_,S,n),c.push(b)),b}function M(S){if(--S.usedTimes===0){const _=c.indexOf(S);c[_]=c[c.length-1],c.pop(),S.destroy()}}function T(S){f.remove(S)}function A(){f.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:E,acquireProgram:x,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:A}}function rm(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function r(a,o,f){s.get(a)[o]=f}function n(){s=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:n}}function sm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Jo(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function jo(){const s=[];let e=0;const t=[],i=[],r=[];function n(){e=0,t.length=0,i.length=0,r.length=0}function a(d,h,l,g,v,p){let m=s[e];return m===void 0?(m={id:d.id,object:d,geometry:h,material:l,groupOrder:g,renderOrder:d.renderOrder,z:v,group:p},s[e]=m):(m.id=d.id,m.object=d,m.geometry=h,m.material=l,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=v,m.group=p),e++,m}function o(d,h,l,g,v,p){const m=a(d,h,l,g,v,p);l.transmission>0?i.push(m):l.transparent===!0?r.push(m):t.push(m)}function f(d,h,l,g,v,p){const m=a(d,h,l,g,v,p);l.transmission>0?i.unshift(m):l.transparent===!0?r.unshift(m):t.unshift(m)}function u(d,h){t.length>1&&t.sort(d||sm),i.length>1&&i.sort(h||Jo),r.length>1&&r.sort(h||Jo)}function c(){for(let d=e,h=s.length;d<h;d++){const l=s[d];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:t,transmissive:i,transparent:r,init:n,push:o,unshift:f,finish:c,sort:u}}function am(){let s=new WeakMap;function e(i,r){const n=s.get(i);let a;return n===void 0?(a=new jo,s.set(i,[a])):r>=n.length?(a=new jo,n.push(a)):a=n[r],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function om(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Y,color:new We};break;case"SpotLight":t={position:new Y,direction:new Y,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return s[e.id]=t,t}}}function lm(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let cm=0;function fm(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function um(s){const e=new om,t=lm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new Y);const r=new Y,n=new ct,a=new ct;function o(u){let c=0,d=0,h=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let l=0,g=0,v=0,p=0,m=0,y=0,w=0,E=0,x=0,M=0,T=0;u.sort(fm);for(let S=0,_=u.length;S<_;S++){const b=u[S],C=b.color,I=b.intensity,H=b.distance,O=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)c+=C.r*I,d+=C.g*I,h+=C.b*I;else if(b.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(b.sh.coefficients[F],I);T++}else if(b.isDirectionalLight){const F=e.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const L=b.shadow,U=t.get(b);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,i.directionalShadow[l]=U,i.directionalShadowMap[l]=O,i.directionalShadowMatrix[l]=b.shadow.matrix,y++}i.directional[l]=F,l++}else if(b.isSpotLight){const F=e.get(b);F.position.setFromMatrixPosition(b.matrixWorld),F.color.copy(C).multiplyScalar(I),F.distance=H,F.coneCos=Math.cos(b.angle),F.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),F.decay=b.decay,i.spot[v]=F;const L=b.shadow;if(b.map&&(i.spotLightMap[x]=b.map,x++,L.updateMatrices(b),b.castShadow&&M++),i.spotLightMatrix[v]=L.matrix,b.castShadow){const U=t.get(b);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,i.spotShadow[v]=U,i.spotShadowMap[v]=O,E++}v++}else if(b.isRectAreaLight){const F=e.get(b);F.color.copy(C).multiplyScalar(I),F.halfWidth.set(b.width*.5,0,0),F.halfHeight.set(0,b.height*.5,0),i.rectArea[p]=F,p++}else if(b.isPointLight){const F=e.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),F.distance=b.distance,F.decay=b.decay,b.castShadow){const L=b.shadow,U=t.get(b);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,U.shadowCameraNear=L.camera.near,U.shadowCameraFar=L.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=b.shadow.matrix,w++}i.point[g]=F,g++}else if(b.isHemisphereLight){const F=e.get(b);F.skyColor.copy(b.color).multiplyScalar(I),F.groundColor.copy(b.groundColor).multiplyScalar(I),i.hemi[m]=F,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=h;const A=i.hash;(A.directionalLength!==l||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==p||A.hemiLength!==m||A.numDirectionalShadows!==y||A.numPointShadows!==w||A.numSpotShadows!==E||A.numSpotMaps!==x||A.numLightProbes!==T)&&(i.directional.length=l,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=E+x-M,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=T,A.directionalLength=l,A.pointLength=g,A.spotLength=v,A.rectAreaLength=p,A.hemiLength=m,A.numDirectionalShadows=y,A.numPointShadows=w,A.numSpotShadows=E,A.numSpotMaps=x,A.numLightProbes=T,i.version=cm++)}function f(u,c){let d=0,h=0,l=0,g=0,v=0;const p=c.matrixWorldInverse;for(let m=0,y=u.length;m<y;m++){const w=u[m];if(w.isDirectionalLight){const E=i.directional[d];E.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),d++}else if(w.isSpotLight){const E=i.spot[l];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),l++}else if(w.isRectAreaLight){const E=i.rectArea[g];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(p),a.identity(),n.copy(w.matrixWorld),n.premultiply(p),a.extractRotation(n),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){const E=i.point[h];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(p),h++}else if(w.isHemisphereLight){const E=i.hemi[v];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(p),v++}}}return{setup:o,setupView:f,state:i}}function Qo(s){const e=new um(s),t=[],i=[];function r(c){u.camera=c,t.length=0,i.length=0}function n(c){t.push(c)}function a(c){i.push(c)}function o(){e.setup(t)}function f(c){e.setupView(t,c)}const u={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:o,setupLightsView:f,pushLight:n,pushShadow:a}}function hm(s){let e=new WeakMap;function t(r,n=0){const a=e.get(r);let o;return a===void 0?(o=new Qo(s),e.set(r,[o])):n>=a.length?(o=new Qo(s),a.push(o)):o=a[n],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const dm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pm=`uniform sampler2D shadow_pass;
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
}`;function mm(s,e,t){let i=new Fa;const r=new Ve,n=new Ve,a=new lt,o=new Uf({depthPacking:Wc}),f=new Nf,u={},c=t.maxTextureSize,d={[Tn]:Et,[Et]:Tn,[on]:on},h=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:dm,fragmentShader:pm}),l=h.clone();l.defines.HORIZONTAL_PASS=1;const g=new fn;g.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ht(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rl;let m=this.type;this.render=function(M,T,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;const S=s.getRenderTarget(),_=s.getActiveCubeFace(),b=s.getActiveMipmapLevel(),C=s.state;C.setBlending(Mn),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const I=m!==sn&&this.type===sn,H=m===sn&&this.type!==sn;for(let O=0,F=M.length;O<F;O++){const L=M[O],U=L.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const k=U.getFrameExtents();if(r.multiply(k),n.copy(U.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(n.x=Math.floor(c/k.x),r.x=n.x*k.x,U.mapSize.x=n.x),r.y>c&&(n.y=Math.floor(c/k.y),r.y=n.y*k.y,U.mapSize.y=n.y)),U.map===null||I===!0||H===!0){const $=this.type!==sn?{minFilter:Vt,magFilter:Vt}:{};U.map!==null&&U.map.dispose(),U.map=new qn(r.x,r.y,$),U.map.texture.name=L.name+".shadowMap",U.camera.updateProjectionMatrix()}s.setRenderTarget(U.map),s.clear();const B=U.getViewportCount();for(let $=0;$<B;$++){const ce=U.getViewport($);a.set(n.x*ce.x,n.y*ce.y,n.x*ce.z,n.y*ce.w),C.viewport(a),U.updateMatrices(L,$),i=U.getFrustum(),E(T,A,U.camera,L,this.type)}U.isPointLightShadow!==!0&&this.type===sn&&y(U,A),U.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(S,_,b)};function y(M,T){const A=e.update(v);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,l.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,l.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new qn(r.x,r.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(T,null,A,h,v,null),l.uniforms.shadow_pass.value=M.mapPass.texture,l.uniforms.resolution.value=M.mapSize,l.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(T,null,A,l,v,null)}function w(M,T,A,S){let _=null;const b=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(b!==void 0)_=b;else if(_=A.isPointLight===!0?f:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const C=_.uuid,I=T.uuid;let H=u[C];H===void 0&&(H={},u[C]=H);let O=H[I];O===void 0&&(O=_.clone(),H[I]=O,T.addEventListener("dispose",x)),_=O}if(_.visible=T.visible,_.wireframe=T.wireframe,S===sn?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:d[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const C=s.properties.get(_);C.light=A}return _}function E(M,T,A,S,_){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&_===sn)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);const I=e.update(M),H=M.material;if(Array.isArray(H)){const O=I.groups;for(let F=0,L=O.length;F<L;F++){const U=O[F],k=H[U.materialIndex];if(k&&k.visible){const B=w(M,k,S,_);M.onBeforeShadow(s,M,T,A,I,B,U),s.renderBufferDirect(A,null,I,B,M,U),M.onAfterShadow(s,M,T,A,I,B,U)}}}else if(H.visible){const O=w(M,H,S,_);M.onBeforeShadow(s,M,T,A,I,O,null),s.renderBufferDirect(A,null,I,O,M,null),M.onAfterShadow(s,M,T,A,I,O,null)}}const C=M.children;for(let I=0,H=C.length;I<H;I++)E(C[I],T,A,S,_)}function x(M){M.target.removeEventListener("dispose",x);for(const A in u){const S=u[A],_=M.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}const gm={[Os]:Bs,[zs]:ks,[Hs]:Gs,[Mi]:Vs,[Bs]:Os,[ks]:zs,[Gs]:Hs,[Vs]:Mi};function vm(s,e){function t(){let z=!1;const re=new lt;let oe=null;const xe=new lt(0,0,0,0);return{setMask:function(te){oe!==te&&!z&&(s.colorMask(te,te,te,te),oe=te)},setLocked:function(te){z=te},setClear:function(te,Q,ye,Oe,tt){tt===!0&&(te*=Oe,Q*=Oe,ye*=Oe),re.set(te,Q,ye,Oe),xe.equals(re)===!1&&(s.clearColor(te,Q,ye,Oe),xe.copy(re))},reset:function(){z=!1,oe=null,xe.set(-1,0,0,0)}}}function i(){let z=!1,re=!1,oe=null,xe=null,te=null;return{setReversed:function(Q){if(re!==Q){const ye=e.get("EXT_clip_control");Q?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),re=Q;const Oe=te;te=null,this.setClear(Oe)}},getReversed:function(){return re},setTest:function(Q){Q?j(s.DEPTH_TEST):ae(s.DEPTH_TEST)},setMask:function(Q){oe!==Q&&!z&&(s.depthMask(Q),oe=Q)},setFunc:function(Q){if(re&&(Q=gm[Q]),xe!==Q){switch(Q){case Os:s.depthFunc(s.NEVER);break;case Bs:s.depthFunc(s.ALWAYS);break;case zs:s.depthFunc(s.LESS);break;case Mi:s.depthFunc(s.LEQUAL);break;case Hs:s.depthFunc(s.EQUAL);break;case Vs:s.depthFunc(s.GEQUAL);break;case ks:s.depthFunc(s.GREATER);break;case Gs:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xe=Q}},setLocked:function(Q){z=Q},setClear:function(Q){te!==Q&&(re&&(Q=1-Q),s.clearDepth(Q),te=Q)},reset:function(){z=!1,oe=null,xe=null,te=null,re=!1}}}function r(){let z=!1,re=null,oe=null,xe=null,te=null,Q=null,ye=null,Oe=null,tt=null;return{setTest:function(Ke){z||(Ke?j(s.STENCIL_TEST):ae(s.STENCIL_TEST))},setMask:function(Ke){re!==Ke&&!z&&(s.stencilMask(Ke),re=Ke)},setFunc:function(Ke,jt,Gt){(oe!==Ke||xe!==jt||te!==Gt)&&(s.stencilFunc(Ke,jt,Gt),oe=Ke,xe=jt,te=Gt)},setOp:function(Ke,jt,Gt){(Q!==Ke||ye!==jt||Oe!==Gt)&&(s.stencilOp(Ke,jt,Gt),Q=Ke,ye=jt,Oe=Gt)},setLocked:function(Ke){z=Ke},setClear:function(Ke){tt!==Ke&&(s.clearStencil(Ke),tt=Ke)},reset:function(){z=!1,re=null,oe=null,xe=null,te=null,Q=null,ye=null,Oe=null,tt=null}}}const n=new t,a=new i,o=new r,f=new WeakMap,u=new WeakMap;let c={},d={},h=new WeakMap,l=[],g=null,v=!1,p=null,m=null,y=null,w=null,E=null,x=null,M=null,T=new We(0,0,0),A=0,S=!1,_=null,b=null,C=null,I=null,H=null;const O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,L=0;const U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=L>=1):U.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=L>=2);let k=null,B={};const $=s.getParameter(s.SCISSOR_BOX),ce=s.getParameter(s.VIEWPORT),he=new lt().fromArray($),Re=new lt().fromArray(ce);function ve(z,re,oe,xe){const te=new Uint8Array(4),Q=s.createTexture();s.bindTexture(z,Q),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ye=0;ye<oe;ye++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(re,0,s.RGBA,1,1,xe,0,s.RGBA,s.UNSIGNED_BYTE,te):s.texImage2D(re+ye,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,te);return Q}const X={};X[s.TEXTURE_2D]=ve(s.TEXTURE_2D,s.TEXTURE_2D,1),X[s.TEXTURE_CUBE_MAP]=ve(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[s.TEXTURE_2D_ARRAY]=ve(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),X[s.TEXTURE_3D]=ve(s.TEXTURE_3D,s.TEXTURE_3D,1,1),n.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(s.DEPTH_TEST),a.setFunc(Mi),Pe(!1),_e(to),j(s.CULL_FACE),et(Mn);function j(z){c[z]!==!0&&(s.enable(z),c[z]=!0)}function ae(z){c[z]!==!1&&(s.disable(z),c[z]=!1)}function we(z,re){return d[z]!==re?(s.bindFramebuffer(z,re),d[z]=re,z===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=re),z===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=re),!0):!1}function fe(z,re){let oe=l,xe=!1;if(z){oe=h.get(re),oe===void 0&&(oe=[],h.set(re,oe));const te=z.textures;if(oe.length!==te.length||oe[0]!==s.COLOR_ATTACHMENT0){for(let Q=0,ye=te.length;Q<ye;Q++)oe[Q]=s.COLOR_ATTACHMENT0+Q;oe.length=te.length,xe=!0}}else oe[0]!==s.BACK&&(oe[0]=s.BACK,xe=!0);xe&&s.drawBuffers(oe)}function Ue(z){return g!==z?(s.useProgram(z),g=z,!0):!1}const qe={[Bn]:s.FUNC_ADD,[gc]:s.FUNC_SUBTRACT,[vc]:s.FUNC_REVERSE_SUBTRACT};qe[xc]=s.MIN,qe[_c]=s.MAX;const N={[Sc]:s.ZERO,[Mc]:s.ONE,[yc]:s.SRC_COLOR,[Ns]:s.SRC_ALPHA,[Rc]:s.SRC_ALPHA_SATURATE,[wc]:s.DST_COLOR,[Tc]:s.DST_ALPHA,[Ec]:s.ONE_MINUS_SRC_COLOR,[Fs]:s.ONE_MINUS_SRC_ALPHA,[bc]:s.ONE_MINUS_DST_COLOR,[Ac]:s.ONE_MINUS_DST_ALPHA,[Cc]:s.CONSTANT_COLOR,[Pc]:s.ONE_MINUS_CONSTANT_COLOR,[Dc]:s.CONSTANT_ALPHA,[Lc]:s.ONE_MINUS_CONSTANT_ALPHA};function et(z,re,oe,xe,te,Q,ye,Oe,tt,Ke){if(z===Mn){v===!0&&(ae(s.BLEND),v=!1);return}if(v===!1&&(j(s.BLEND),v=!0),z!==mc){if(z!==p||Ke!==S){if((m!==Bn||E!==Bn)&&(s.blendEquation(s.FUNC_ADD),m=Bn,E=Bn),Ke)switch(z){case xi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case no:s.blendFunc(s.ONE,s.ONE);break;case io:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ro:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case xi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case no:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case io:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ro:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,w=null,x=null,M=null,T.set(0,0,0),A=0,p=z,S=Ke}return}te=te||re,Q=Q||oe,ye=ye||xe,(re!==m||te!==E)&&(s.blendEquationSeparate(qe[re],qe[te]),m=re,E=te),(oe!==y||xe!==w||Q!==x||ye!==M)&&(s.blendFuncSeparate(N[oe],N[xe],N[Q],N[ye]),y=oe,w=xe,x=Q,M=ye),(Oe.equals(T)===!1||tt!==A)&&(s.blendColor(Oe.r,Oe.g,Oe.b,tt),T.copy(Oe),A=tt),p=z,S=!1}function Ne(z,re){z.side===on?ae(s.CULL_FACE):j(s.CULL_FACE);let oe=z.side===Et;re&&(oe=!oe),Pe(oe),z.blending===xi&&z.transparent===!1?et(Mn):et(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),n.setMask(z.colorWrite);const xe=z.stencilWrite;o.setTest(xe),xe&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),me(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?j(s.SAMPLE_ALPHA_TO_COVERAGE):ae(s.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(z){_!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),_=z)}function _e(z){z!==hc?(j(s.CULL_FACE),z!==b&&(z===to?s.cullFace(s.BACK):z===dc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ae(s.CULL_FACE),b=z}function $e(z){z!==C&&(F&&s.lineWidth(z),C=z)}function me(z,re,oe){z?(j(s.POLYGON_OFFSET_FILL),(I!==re||H!==oe)&&(s.polygonOffset(re,oe),I=re,H=oe)):ae(s.POLYGON_OFFSET_FILL)}function Fe(z){z?j(s.SCISSOR_TEST):ae(s.SCISSOR_TEST)}function at(z){z===void 0&&(z=s.TEXTURE0+O-1),k!==z&&(s.activeTexture(z),k=z)}function it(z,re,oe){oe===void 0&&(k===null?oe=s.TEXTURE0+O-1:oe=k);let xe=B[oe];xe===void 0&&(xe={type:void 0,texture:void 0},B[oe]=xe),(xe.type!==z||xe.texture!==re)&&(k!==oe&&(s.activeTexture(oe),k=oe),s.bindTexture(z,re||X[z]),xe.type=z,xe.texture=re)}function D(){const z=B[k];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function R(){try{s.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function W(){try{s.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{s.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ee(){try{s.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{s.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Se(){try{s.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{s.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ee(){try{s.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Te(){try{s.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ie(){try{s.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(z){he.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),he.copy(z))}function Le(z){Re.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),Re.copy(z))}function Ae(z,re){let oe=u.get(re);oe===void 0&&(oe=new WeakMap,u.set(re,oe));let xe=oe.get(z);xe===void 0&&(xe=s.getUniformBlockIndex(re,z.name),oe.set(z,xe))}function ue(z,re){const xe=u.get(re).get(z);f.get(re)!==xe&&(s.uniformBlockBinding(re,xe,z.__bindingPointIndex),f.set(re,xe))}function Be(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},k=null,B={},d={},h=new WeakMap,l=[],g=null,v=!1,p=null,m=null,y=null,w=null,E=null,x=null,M=null,T=new We(0,0,0),A=0,S=!1,_=null,b=null,C=null,I=null,H=null,he.set(0,0,s.canvas.width,s.canvas.height),Re.set(0,0,s.canvas.width,s.canvas.height),n.reset(),a.reset(),o.reset()}return{buffers:{color:n,depth:a,stencil:o},enable:j,disable:ae,bindFramebuffer:we,drawBuffers:fe,useProgram:Ue,setBlending:et,setMaterial:Ne,setFlipSided:Pe,setCullFace:_e,setLineWidth:$e,setPolygonOffset:me,setScissorTest:Fe,activeTexture:at,bindTexture:it,unbindTexture:D,compressedTexImage2D:R,compressedTexImage3D:W,texImage2D:Te,texImage3D:ie,updateUBOMapping:Ae,uniformBlockBinding:ue,texStorage2D:se,texStorage3D:Ee,texSubImage2D:J,texSubImage3D:ee,compressedTexSubImage2D:Z,compressedTexSubImage3D:Se,scissor:pe,viewport:Le,reset:Be}}function xm(s,e,t,i,r,n,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ve,c=new WeakMap;let d;const h=new WeakMap;let l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,R){return l?new OffscreenCanvas(D,R):Ki("canvas")}function v(D,R,W){let J=1;const ee=it(D);if((ee.width>W||ee.height>W)&&(J=W/Math.max(ee.width,ee.height)),J<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Z=Math.floor(J*ee.width),Se=Math.floor(J*ee.height);d===void 0&&(d=g(Z,Se));const se=R?g(Z,Se):d;return se.width=Z,se.height=Se,se.getContext("2d").drawImage(D,0,0,Z,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Z+"x"+Se+")."),se}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),D;return D}function p(D){return D.generateMipmaps}function m(D){s.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(D,R,W,J,ee=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Z=R;if(R===s.RED&&(W===s.FLOAT&&(Z=s.R32F),W===s.HALF_FLOAT&&(Z=s.R16F),W===s.UNSIGNED_BYTE&&(Z=s.R8)),R===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(Z=s.R8UI),W===s.UNSIGNED_SHORT&&(Z=s.R16UI),W===s.UNSIGNED_INT&&(Z=s.R32UI),W===s.BYTE&&(Z=s.R8I),W===s.SHORT&&(Z=s.R16I),W===s.INT&&(Z=s.R32I)),R===s.RG&&(W===s.FLOAT&&(Z=s.RG32F),W===s.HALF_FLOAT&&(Z=s.RG16F),W===s.UNSIGNED_BYTE&&(Z=s.RG8)),R===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(Z=s.RG8UI),W===s.UNSIGNED_SHORT&&(Z=s.RG16UI),W===s.UNSIGNED_INT&&(Z=s.RG32UI),W===s.BYTE&&(Z=s.RG8I),W===s.SHORT&&(Z=s.RG16I),W===s.INT&&(Z=s.RG32I)),R===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),W===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),W===s.UNSIGNED_INT&&(Z=s.RGB32UI),W===s.BYTE&&(Z=s.RGB8I),W===s.SHORT&&(Z=s.RGB16I),W===s.INT&&(Z=s.RGB32I)),R===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),W===s.UNSIGNED_INT&&(Z=s.RGBA32UI),W===s.BYTE&&(Z=s.RGBA8I),W===s.SHORT&&(Z=s.RGBA16I),W===s.INT&&(Z=s.RGBA32I)),R===s.RGB&&(W===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),R===s.RGBA){const Se=ee?Nr:Ye.getTransfer(J);W===s.FLOAT&&(Z=s.RGBA32F),W===s.HALF_FLOAT&&(Z=s.RGBA16F),W===s.UNSIGNED_BYTE&&(Z=Se===Je?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function E(D,R){let W;return D?R===null||R===Yn||R===Xi?W=s.DEPTH24_STENCIL8:R===ln?W=s.DEPTH32F_STENCIL8:R===Wi&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Yn||R===Xi?W=s.DEPTH_COMPONENT24:R===ln?W=s.DEPTH_COMPONENT32F:R===Wi&&(W=s.DEPTH_COMPONENT16),W}function x(D,R){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==Vt&&D.minFilter!==Bt?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function M(D){const R=D.target;R.removeEventListener("dispose",M),A(R),R.isVideoTexture&&c.delete(R)}function T(D){const R=D.target;R.removeEventListener("dispose",T),_(R)}function A(D){const R=i.get(D);if(R.__webglInit===void 0)return;const W=D.source,J=h.get(W);if(J){const ee=J[R.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&S(D),Object.keys(J).length===0&&h.delete(W)}i.remove(D)}function S(D){const R=i.get(D);s.deleteTexture(R.__webglTexture);const W=D.source,J=h.get(W);delete J[R.__cacheKey],a.memory.textures--}function _(D){const R=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(R.__webglFramebuffer[J]))for(let ee=0;ee<R.__webglFramebuffer[J].length;ee++)s.deleteFramebuffer(R.__webglFramebuffer[J][ee]);else s.deleteFramebuffer(R.__webglFramebuffer[J]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[J])}else{if(Array.isArray(R.__webglFramebuffer))for(let J=0;J<R.__webglFramebuffer.length;J++)s.deleteFramebuffer(R.__webglFramebuffer[J]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let J=0;J<R.__webglColorRenderbuffer.length;J++)R.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[J]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const W=D.textures;for(let J=0,ee=W.length;J<ee;J++){const Z=i.get(W[J]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(W[J])}i.remove(D)}let b=0;function C(){b=0}function I(){const D=b;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),b+=1,D}function H(D){const R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function O(D,R){const W=i.get(D);if(D.isVideoTexture&&Fe(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&W.__version!==D.version){const J=D.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(W,D,R);return}}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+R)}function F(D,R){const W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){X(W,D,R);return}t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+R)}function L(D,R){const W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){X(W,D,R);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+R)}function U(D,R){const W=i.get(D);if(D.version>0&&W.__version!==D.version){j(W,D,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+R)}const k={[Ys]:s.REPEAT,[Vn]:s.CLAMP_TO_EDGE,[qs]:s.MIRRORED_REPEAT},B={[Vt]:s.NEAREST,[kc]:s.NEAREST_MIPMAP_NEAREST,[rr]:s.NEAREST_MIPMAP_LINEAR,[Bt]:s.LINEAR,[Zr]:s.LINEAR_MIPMAP_NEAREST,[kn]:s.LINEAR_MIPMAP_LINEAR},$={[Yc]:s.NEVER,[jc]:s.ALWAYS,[qc]:s.LESS,[gl]:s.LEQUAL,[Kc]:s.EQUAL,[Jc]:s.GEQUAL,[$c]:s.GREATER,[Zc]:s.NOTEQUAL};function ce(D,R){if(R.type===ln&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Bt||R.magFilter===Zr||R.magFilter===rr||R.magFilter===kn||R.minFilter===Bt||R.minFilter===Zr||R.minFilter===rr||R.minFilter===kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,k[R.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,k[R.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,k[R.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,B[R.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,B[R.minFilter]),R.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,$[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Vt||R.minFilter!==rr&&R.minFilter!==kn||R.type===ln&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function he(D,R){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",M));const J=R.source;let ee=h.get(J);ee===void 0&&(ee={},h.set(J,ee));const Z=H(R);if(Z!==D.__cacheKey){ee[Z]===void 0&&(ee[Z]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ee[Z].usedTimes++;const Se=ee[D.__cacheKey];Se!==void 0&&(ee[D.__cacheKey].usedTimes--,Se.usedTimes===0&&S(R)),D.__cacheKey=Z,D.__webglTexture=ee[Z].texture}return W}function Re(D,R,W){return Math.floor(Math.floor(D/W)/R)}function ve(D,R,W,J){const Z=D.updateRanges;if(Z.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,W,J,R.data);else{Z.sort((ie,pe)=>ie.start-pe.start);let Se=0;for(let ie=1;ie<Z.length;ie++){const pe=Z[Se],Le=Z[ie],Ae=pe.start+pe.count,ue=Re(Le.start,R.width,4),Be=Re(pe.start,R.width,4);Le.start<=Ae+1&&ue===Be&&Re(Le.start+Le.count-1,R.width,4)===ue?pe.count=Math.max(pe.count,Le.start+Le.count-pe.start):(++Se,Z[Se]=Le)}Z.length=Se+1;const se=s.getParameter(s.UNPACK_ROW_LENGTH),Ee=s.getParameter(s.UNPACK_SKIP_PIXELS),Te=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let ie=0,pe=Z.length;ie<pe;ie++){const Le=Z[ie],Ae=Math.floor(Le.start/4),ue=Math.ceil(Le.count/4),Be=Ae%R.width,z=Math.floor(Ae/R.width),re=ue,oe=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Be),s.pixelStorei(s.UNPACK_SKIP_ROWS,z),t.texSubImage2D(s.TEXTURE_2D,0,Be,z,re,oe,W,J,R.data)}D.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,se),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ee),s.pixelStorei(s.UNPACK_SKIP_ROWS,Te)}}function X(D,R,W){let J=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(J=s.TEXTURE_3D);const ee=he(D,R),Z=R.source;t.bindTexture(J,D.__webglTexture,s.TEXTURE0+W);const Se=i.get(Z);if(Z.version!==Se.__version||ee===!0){t.activeTexture(s.TEXTURE0+W);const se=Ye.getPrimaries(Ye.workingColorSpace),Ee=R.colorSpace===xn?null:Ye.getPrimaries(R.colorSpace),Te=R.colorSpace===xn||se===Ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let ie=v(R.image,!1,r.maxTextureSize);ie=at(R,ie);const pe=n.convert(R.format,R.colorSpace),Le=n.convert(R.type);let Ae=w(R.internalFormat,pe,Le,R.colorSpace,R.isVideoTexture);ce(J,R);let ue;const Be=R.mipmaps,z=R.isVideoTexture!==!0,re=Se.__version===void 0||ee===!0,oe=Z.dataReady,xe=x(R,ie);if(R.isDepthTexture)Ae=E(R.format===qi,R.type),re&&(z?t.texStorage2D(s.TEXTURE_2D,1,Ae,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,Ae,ie.width,ie.height,0,pe,Le,null));else if(R.isDataTexture)if(Be.length>0){z&&re&&t.texStorage2D(s.TEXTURE_2D,xe,Ae,Be[0].width,Be[0].height);for(let te=0,Q=Be.length;te<Q;te++)ue=Be[te],z?oe&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,ue.width,ue.height,pe,Le,ue.data):t.texImage2D(s.TEXTURE_2D,te,Ae,ue.width,ue.height,0,pe,Le,ue.data);R.generateMipmaps=!1}else z?(re&&t.texStorage2D(s.TEXTURE_2D,xe,Ae,ie.width,ie.height),oe&&ve(R,ie,pe,Le)):t.texImage2D(s.TEXTURE_2D,0,Ae,ie.width,ie.height,0,pe,Le,ie.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){z&&re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xe,Ae,Be[0].width,Be[0].height,ie.depth);for(let te=0,Q=Be.length;te<Q;te++)if(ue=Be[te],R.format!==zt)if(pe!==null)if(z){if(oe)if(R.layerUpdates.size>0){const ye=Co(ue.width,ue.height,R.format,R.type);for(const Oe of R.layerUpdates){const tt=ue.data.subarray(Oe*ye/ue.data.BYTES_PER_ELEMENT,(Oe+1)*ye/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,Oe,ue.width,ue.height,1,pe,tt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,0,ue.width,ue.height,ie.depth,pe,ue.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,te,Ae,ue.width,ue.height,ie.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?oe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,0,ue.width,ue.height,ie.depth,pe,Le,ue.data):t.texImage3D(s.TEXTURE_2D_ARRAY,te,Ae,ue.width,ue.height,ie.depth,0,pe,Le,ue.data)}else{z&&re&&t.texStorage2D(s.TEXTURE_2D,xe,Ae,Be[0].width,Be[0].height);for(let te=0,Q=Be.length;te<Q;te++)ue=Be[te],R.format!==zt?pe!==null?z?oe&&t.compressedTexSubImage2D(s.TEXTURE_2D,te,0,0,ue.width,ue.height,pe,ue.data):t.compressedTexImage2D(s.TEXTURE_2D,te,Ae,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?oe&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,ue.width,ue.height,pe,Le,ue.data):t.texImage2D(s.TEXTURE_2D,te,Ae,ue.width,ue.height,0,pe,Le,ue.data)}else if(R.isDataArrayTexture)if(z){if(re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xe,Ae,ie.width,ie.height,ie.depth),oe)if(R.layerUpdates.size>0){const te=Co(ie.width,ie.height,R.format,R.type);for(const Q of R.layerUpdates){const ye=ie.data.subarray(Q*te/ie.data.BYTES_PER_ELEMENT,(Q+1)*te/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,ie.width,ie.height,1,pe,Le,ye)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,pe,Le,ie.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ae,ie.width,ie.height,ie.depth,0,pe,Le,ie.data);else if(R.isData3DTexture)z?(re&&t.texStorage3D(s.TEXTURE_3D,xe,Ae,ie.width,ie.height,ie.depth),oe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,pe,Le,ie.data)):t.texImage3D(s.TEXTURE_3D,0,Ae,ie.width,ie.height,ie.depth,0,pe,Le,ie.data);else if(R.isFramebufferTexture){if(re)if(z)t.texStorage2D(s.TEXTURE_2D,xe,Ae,ie.width,ie.height);else{let te=ie.width,Q=ie.height;for(let ye=0;ye<xe;ye++)t.texImage2D(s.TEXTURE_2D,ye,Ae,te,Q,0,pe,Le,null),te>>=1,Q>>=1}}else if(Be.length>0){if(z&&re){const te=it(Be[0]);t.texStorage2D(s.TEXTURE_2D,xe,Ae,te.width,te.height)}for(let te=0,Q=Be.length;te<Q;te++)ue=Be[te],z?oe&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,pe,Le,ue):t.texImage2D(s.TEXTURE_2D,te,Ae,pe,Le,ue);R.generateMipmaps=!1}else if(z){if(re){const te=it(ie);t.texStorage2D(s.TEXTURE_2D,xe,Ae,te.width,te.height)}oe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,pe,Le,ie)}else t.texImage2D(s.TEXTURE_2D,0,Ae,pe,Le,ie);p(R)&&m(J),Se.__version=Z.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function j(D,R,W){if(R.image.length!==6)return;const J=he(D,R),ee=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+W);const Z=i.get(ee);if(ee.version!==Z.__version||J===!0){t.activeTexture(s.TEXTURE0+W);const Se=Ye.getPrimaries(Ye.workingColorSpace),se=R.colorSpace===xn?null:Ye.getPrimaries(R.colorSpace),Ee=R.colorSpace===xn||Se===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const Te=R.isCompressedTexture||R.image[0].isCompressedTexture,ie=R.image[0]&&R.image[0].isDataTexture,pe=[];for(let Q=0;Q<6;Q++)!Te&&!ie?pe[Q]=v(R.image[Q],!0,r.maxCubemapSize):pe[Q]=ie?R.image[Q].image:R.image[Q],pe[Q]=at(R,pe[Q]);const Le=pe[0],Ae=n.convert(R.format,R.colorSpace),ue=n.convert(R.type),Be=w(R.internalFormat,Ae,ue,R.colorSpace),z=R.isVideoTexture!==!0,re=Z.__version===void 0||J===!0,oe=ee.dataReady;let xe=x(R,Le);ce(s.TEXTURE_CUBE_MAP,R);let te;if(Te){z&&re&&t.texStorage2D(s.TEXTURE_CUBE_MAP,xe,Be,Le.width,Le.height);for(let Q=0;Q<6;Q++){te=pe[Q].mipmaps;for(let ye=0;ye<te.length;ye++){const Oe=te[ye];R.format!==zt?Ae!==null?z?oe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,0,0,Oe.width,Oe.height,Ae,Oe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,Be,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,0,0,Oe.width,Oe.height,Ae,ue,Oe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,Be,Oe.width,Oe.height,0,Ae,ue,Oe.data)}}}else{if(te=R.mipmaps,z&&re){te.length>0&&xe++;const Q=it(pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,xe,Be,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ie){z?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,pe[Q].width,pe[Q].height,Ae,ue,pe[Q].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Be,pe[Q].width,pe[Q].height,0,Ae,ue,pe[Q].data);for(let ye=0;ye<te.length;ye++){const tt=te[ye].image[Q].image;z?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,0,0,tt.width,tt.height,Ae,ue,tt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,Be,tt.width,tt.height,0,Ae,ue,tt.data)}}else{z?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ae,ue,pe[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Be,Ae,ue,pe[Q]);for(let ye=0;ye<te.length;ye++){const Oe=te[ye];z?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,0,0,Ae,ue,Oe.image[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,Be,Ae,ue,Oe.image[Q])}}}p(R)&&m(s.TEXTURE_CUBE_MAP),Z.__version=ee.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function ae(D,R,W,J,ee,Z){const Se=n.convert(W.format,W.colorSpace),se=n.convert(W.type),Ee=w(W.internalFormat,Se,se,W.colorSpace),Te=i.get(R),ie=i.get(W);if(ie.__renderTarget=R,!Te.__hasExternalTextures){const pe=Math.max(1,R.width>>Z),Le=Math.max(1,R.height>>Z);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,Z,Ee,pe,Le,R.depth,0,Se,se,null):t.texImage2D(ee,Z,Ee,pe,Le,0,Se,se,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),me(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,ee,ie.__webglTexture,0,$e(R)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,ee,ie.__webglTexture,Z),t.bindFramebuffer(s.FRAMEBUFFER,null)}function we(D,R,W){if(s.bindRenderbuffer(s.RENDERBUFFER,D),R.depthBuffer){const J=R.depthTexture,ee=J&&J.isDepthTexture?J.type:null,Z=E(R.stencilBuffer,ee),Se=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=$e(R);me(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,se,Z,R.width,R.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,se,Z,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Z,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Se,s.RENDERBUFFER,D)}else{const J=R.textures;for(let ee=0;ee<J.length;ee++){const Z=J[ee],Se=n.convert(Z.format,Z.colorSpace),se=n.convert(Z.type),Ee=w(Z.internalFormat,Se,se,Z.colorSpace),Te=$e(R);W&&me(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te,Ee,R.width,R.height):me(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te,Ee,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Ee,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function fe(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(R.depthTexture);J.__renderTarget=R,(!J.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),O(R.depthTexture,0);const ee=J.__webglTexture,Z=$e(R);if(R.depthTexture.format===Yi)me(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0);else if(R.depthTexture.format===qi)me(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Ue(D){const R=i.get(D),W=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){const J=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),J){const ee=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,J.removeEventListener("dispose",ee)};J.addEventListener("dispose",ee),R.__depthDisposeCallback=ee}R.__boundDepthTexture=J}if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const J=D.texture.mipmaps;J&&J.length>0?fe(R.__webglFramebuffer[0],D):fe(R.__webglFramebuffer,D)}else if(W){R.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[J]),R.__webglDepthbuffer[J]===void 0)R.__webglDepthbuffer[J]=s.createRenderbuffer(),we(R.__webglDepthbuffer[J],D,!1);else{const ee=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=R.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,Z)}}else{const J=D.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),we(R.__webglDepthbuffer,D,!1);else{const ee=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,Z)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function qe(D,R,W){const J=i.get(D);R!==void 0&&ae(J.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&Ue(D)}function N(D){const R=D.texture,W=i.get(D),J=i.get(R);D.addEventListener("dispose",T);const ee=D.textures,Z=D.isWebGLCubeRenderTarget===!0,Se=ee.length>1;if(Se||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=R.version,a.memory.textures++),Z){W.__webglFramebuffer=[];for(let se=0;se<6;se++)if(R.mipmaps&&R.mipmaps.length>0){W.__webglFramebuffer[se]=[];for(let Ee=0;Ee<R.mipmaps.length;Ee++)W.__webglFramebuffer[se][Ee]=s.createFramebuffer()}else W.__webglFramebuffer[se]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){W.__webglFramebuffer=[];for(let se=0;se<R.mipmaps.length;se++)W.__webglFramebuffer[se]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(Se)for(let se=0,Ee=ee.length;se<Ee;se++){const Te=i.get(ee[se]);Te.__webglTexture===void 0&&(Te.__webglTexture=s.createTexture(),a.memory.textures++)}if(D.samples>0&&me(D)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let se=0;se<ee.length;se++){const Ee=ee[se];W.__webglColorRenderbuffer[se]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[se]);const Te=n.convert(Ee.format,Ee.colorSpace),ie=n.convert(Ee.type),pe=w(Ee.internalFormat,Te,ie,Ee.colorSpace,D.isXRRenderTarget===!0),Le=$e(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Le,pe,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,W.__webglColorRenderbuffer[se])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),we(W.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),ce(s.TEXTURE_CUBE_MAP,R);for(let se=0;se<6;se++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ee=0;Ee<R.mipmaps.length;Ee++)ae(W.__webglFramebuffer[se][Ee],D,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee);else ae(W.__webglFramebuffer[se],D,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);p(R)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let se=0,Ee=ee.length;se<Ee;se++){const Te=ee[se],ie=i.get(Te);let pe=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(pe=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(pe,ie.__webglTexture),ce(pe,Te),ae(W.__webglFramebuffer,D,Te,s.COLOR_ATTACHMENT0+se,pe,0),p(Te)&&m(pe)}t.unbindTexture()}else{let se=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(se=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,J.__webglTexture),ce(se,R),R.mipmaps&&R.mipmaps.length>0)for(let Ee=0;Ee<R.mipmaps.length;Ee++)ae(W.__webglFramebuffer[Ee],D,R,s.COLOR_ATTACHMENT0,se,Ee);else ae(W.__webglFramebuffer,D,R,s.COLOR_ATTACHMENT0,se,0);p(R)&&m(se),t.unbindTexture()}D.depthBuffer&&Ue(D)}function et(D){const R=D.textures;for(let W=0,J=R.length;W<J;W++){const ee=R[W];if(p(ee)){const Z=y(D),Se=i.get(ee).__webglTexture;t.bindTexture(Z,Se),m(Z),t.unbindTexture()}}}const Ne=[],Pe=[];function _e(D){if(D.samples>0){if(me(D)===!1){const R=D.textures,W=D.width,J=D.height;let ee=s.COLOR_BUFFER_BIT;const Z=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=i.get(D),se=R.length>1;if(se)for(let Te=0;Te<R.length;Te++)t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);const Ee=D.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Te=0;Te<R.length;Te++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),se){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Se.__webglColorRenderbuffer[Te]);const ie=i.get(R[Te]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ie,0)}s.blitFramebuffer(0,0,W,J,0,0,W,J,ee,s.NEAREST),f===!0&&(Ne.length=0,Pe.length=0,Ne.push(s.COLOR_ATTACHMENT0+Te),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Ne.push(Z),Pe.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Pe)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),se)for(let Te=0;Te<R.length;Te++){t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,Se.__webglColorRenderbuffer[Te]);const ie=i.get(R[Te]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,ie,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&f){const R=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function $e(D){return Math.min(r.maxSamples,D.samples)}function me(D){const R=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Fe(D){const R=a.render.frame;c.get(D)!==R&&(c.set(D,R),D.update())}function at(D,R){const W=D.colorSpace,J=D.format,ee=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==Ti&&W!==xn&&(Ye.getTransfer(W)===Je?(J!==zt||ee!==Zt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),R}function it(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(u.width=D.naturalWidth||D.width,u.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(u.width=D.displayWidth,u.height=D.displayHeight):(u.width=D.width,u.height=D.height),u}this.allocateTextureUnit=I,this.resetTextureUnits=C,this.setTexture2D=O,this.setTexture2DArray=F,this.setTexture3D=L,this.setTextureCube=U,this.rebindTextures=qe,this.setupRenderTarget=N,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=me}function _m(s,e){function t(i,r=xn){let n;const a=Ye.getTransfer(r);if(i===Zt)return s.UNSIGNED_BYTE;if(i===ba)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Ra)return s.UNSIGNED_SHORT_5_5_5_1;if(i===cl)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===fl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===ol)return s.BYTE;if(i===ll)return s.SHORT;if(i===Wi)return s.UNSIGNED_SHORT;if(i===wa)return s.INT;if(i===Yn)return s.UNSIGNED_INT;if(i===ln)return s.FLOAT;if(i===ji)return s.HALF_FLOAT;if(i===ul)return s.ALPHA;if(i===hl)return s.RGB;if(i===zt)return s.RGBA;if(i===Yi)return s.DEPTH_COMPONENT;if(i===qi)return s.DEPTH_STENCIL;if(i===dl)return s.RED;if(i===Ca)return s.RED_INTEGER;if(i===pl)return s.RG;if(i===Pa)return s.RG_INTEGER;if(i===Da)return s.RGBA_INTEGER;if(i===Cr||i===Pr||i===Dr||i===Lr)if(a===Je)if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===Cr)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Dr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Lr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=e.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===Cr)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pr)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Dr)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Lr)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ks||i===$s||i===Zs||i===Js)if(n=e.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===Ks)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$s)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zs)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Js)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===js||i===Qs||i===ea)if(n=e.get("WEBGL_compressed_texture_etc"),n!==null){if(i===js||i===Qs)return a===Je?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===ea)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ta||i===na||i===ia||i===ra||i===sa||i===aa||i===oa||i===la||i===ca||i===fa||i===ua||i===ha||i===da||i===pa)if(n=e.get("WEBGL_compressed_texture_astc"),n!==null){if(i===ta)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===na)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ia)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ra)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sa)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===aa)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oa)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===la)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ca)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fa)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ua)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ha)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===da)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pa)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ma||i===ga||i===va)if(n=e.get("EXT_texture_compression_bptc"),n!==null){if(i===ma)return a===Je?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ga)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===va)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xa||i===_a||i===Sa||i===Ma)if(n=e.get("EXT_texture_compression_rgtc"),n!==null){if(i===xa)return n.COMPRESSED_RED_RGTC1_EXT;if(i===_a)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sa)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ma)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xi?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}const Sm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mm=`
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

}`;class ym{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Pl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new An({vertexShader:Sm,fragmentShader:Mm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new tr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Em extends wi{constructor(e,t){super();const i=this;let r=null,n=1,a=null,o="local-floor",f=1,u=null,c=null,d=null,h=null,l=null,g=null;const v=typeof XRWebGLBinding<"u",p=new ym,m={},y=t.getContextAttributes();let w=null,E=null;const x=[],M=[],T=new Ve;let A=null;const S=new Ot;S.viewport=new lt;const _=new Ot;_.viewport=new lt;const b=[S,_],C=new Wf;let I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=x[X];return j===void 0&&(j=new _s,x[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=x[X];return j===void 0&&(j=new _s,x[X]=j),j.getGripSpace()},this.getHand=function(X){let j=x[X];return j===void 0&&(j=new _s,x[X]=j),j.getHandSpace()};function O(X){const j=M.indexOf(X.inputSource);if(j===-1)return;const ae=x[j];ae!==void 0&&(ae.update(X.inputSource,X.frame,u||a),ae.dispatchEvent({type:X.type,data:X.inputSource}))}function F(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",L);for(let X=0;X<x.length;X++){const j=M[X];j!==null&&(M[X]=null,x[X].disconnect(j))}I=null,H=null,p.reset();for(const X in m)delete m[X];e.setRenderTarget(w),l=null,h=null,d=null,r=null,E=null,ve.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){n=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(X){u=X},this.getBaseLayer=function(){return h!==null?h:l},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",F),r.addEventListener("inputsourceschange",L),y.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,we=null,fe=null;y.depth&&(fe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=y.stencil?qi:Yi,we=y.stencil?Xi:Yn);const Ue={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:n};d=this.getBinding(),h=d.createProjectionLayer(Ue),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new qn(h.textureWidth,h.textureHeight,{format:zt,type:Zt,depthTexture:new Cl(h.textureWidth,h.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:n};l=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:l}),e.setPixelRatio(1),e.setSize(l.framebufferWidth,l.framebufferHeight,!1),E=new qn(l.framebufferWidth,l.framebufferHeight,{format:zt,type:Zt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(f),u=null,a=await r.requestReferenceSpace(o),ve.setContext(r),ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function L(X){for(let j=0;j<X.removed.length;j++){const ae=X.removed[j],we=M.indexOf(ae);we>=0&&(M[we]=null,x[we].disconnect(ae))}for(let j=0;j<X.added.length;j++){const ae=X.added[j];let we=M.indexOf(ae);if(we===-1){for(let Ue=0;Ue<x.length;Ue++)if(Ue>=M.length){M.push(ae),we=Ue;break}else if(M[Ue]===null){M[Ue]=ae,we=Ue;break}if(we===-1)break}const fe=x[we];fe&&fe.connect(ae)}}const U=new Y,k=new Y;function B(X,j,ae){U.setFromMatrixPosition(j.matrixWorld),k.setFromMatrixPosition(ae.matrixWorld);const we=U.distanceTo(k),fe=j.projectionMatrix.elements,Ue=ae.projectionMatrix.elements,qe=fe[14]/(fe[10]-1),N=fe[14]/(fe[10]+1),et=(fe[9]+1)/fe[5],Ne=(fe[9]-1)/fe[5],Pe=(fe[8]-1)/fe[0],_e=(Ue[8]+1)/Ue[0],$e=qe*Pe,me=qe*_e,Fe=we/(-Pe+_e),at=Fe*-Pe;if(j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(at),X.translateZ(Fe),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),fe[10]===-1)X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const it=qe+Fe,D=N+Fe,R=$e-at,W=me+(we-at),J=et*N/D*it,ee=Ne*N/D*it;X.projectionMatrix.makePerspective(R,W,J,ee,it,D),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function $(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let j=X.near,ae=X.far;p.texture!==null&&(p.depthNear>0&&(j=p.depthNear),p.depthFar>0&&(ae=p.depthFar)),C.near=_.near=S.near=j,C.far=_.far=S.far=ae,(I!==C.near||H!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),I=C.near,H=C.far),C.layers.mask=X.layers.mask|6,S.layers.mask=C.layers.mask&3,_.layers.mask=C.layers.mask&5;const we=X.parent,fe=C.cameras;$(C,we);for(let Ue=0;Ue<fe.length;Ue++)$(fe[Ue],we);fe.length===2?B(C,S,_):C.projectionMatrix.copy(S.projectionMatrix),ce(X,C,we)};function ce(X,j,ae){ae===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(ae.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ea*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&l===null))return f},this.setFoveation=function(X){f=X,h!==null&&(h.fixedFoveation=X),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(X){return m[X]};let he=null;function Re(X,j){if(c=j.getViewerPose(u||a),g=j,c!==null){const ae=c.views;l!==null&&(e.setRenderTargetFramebuffer(E,l.framebuffer),e.setRenderTarget(E));let we=!1;ae.length!==C.cameras.length&&(C.cameras.length=0,we=!0);for(let N=0;N<ae.length;N++){const et=ae[N];let Ne=null;if(l!==null)Ne=l.getViewport(et);else{const _e=d.getViewSubImage(h,et);Ne=_e.viewport,N===0&&(e.setRenderTargetTextures(E,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(E))}let Pe=b[N];Pe===void 0&&(Pe=new Ot,Pe.layers.enable(N),Pe.viewport=new lt,b[N]=Pe),Pe.matrix.fromArray(et.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(et.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),N===0&&(C.matrix.copy(Pe.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),we===!0&&C.cameras.push(Pe)}const fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=i.getBinding();const N=d.getDepthInformation(ae[0]);N&&N.isValid&&N.texture&&p.init(N,r.renderState)}if(fe&&fe.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let N=0;N<ae.length;N++){const et=ae[N].camera;if(et){let Ne=m[et];Ne||(Ne=new Pl,m[et]=Ne);const Pe=d.getCameraImage(et);Ne.sourceTexture=Pe}}}}for(let ae=0;ae<x.length;ae++){const we=M[ae],fe=x[ae];we!==null&&fe!==void 0&&fe.update(we,j,u||a)}he&&he(X,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}const ve=new Ll;ve.setAnimationLoop(Re),this.setAnimationLoop=function(X){he=X},this.dispose=function(){}}}const In=new Jt,Tm=new ct;function Am(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,El(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,y,w,E){m.isMeshBasicMaterial||m.isMeshLambertMaterial?n(p,m):m.isMeshToonMaterial?(n(p,m),d(p,m)):m.isMeshPhongMaterial?(n(p,m),c(p,m)):m.isMeshStandardMaterial?(n(p,m),h(p,m),m.isMeshPhysicalMaterial&&l(p,m,E)):m.isMeshMatcapMaterial?(n(p,m),g(p,m)):m.isMeshDepthMaterial?n(p,m):m.isMeshDistanceMaterial?(n(p,m),v(p,m)):m.isMeshNormalMaterial?n(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?f(p,m,y,w):m.isSpriteMaterial?u(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function n(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Et&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Et&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=e.get(m),w=y.envMap,E=y.envMapRotation;w&&(p.envMap.value=w,In.copy(E),In.x*=-1,In.y*=-1,In.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(In.y*=-1,In.z*=-1),p.envMapRotation.value.setFromMatrix4(Tm.makeRotationFromEuler(In)),p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function f(p,m,y,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=w*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function l(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Et&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function wm(s,e,t,i){let r={},n={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function f(y,w){const E=w.program;i.uniformBlockBinding(y,E)}function u(y,w){let E=r[y.id];E===void 0&&(g(y),E=c(y),r[y.id]=E,y.addEventListener("dispose",p));const x=w.program;i.updateUBOMapping(y,x);const M=e.render.frame;n[y.id]!==M&&(h(y),n[y.id]=M)}function c(y){const w=d();y.__bindingPointIndex=w;const E=s.createBuffer(),x=y.__size,M=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,x,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,E),E}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const w=r[y.id],E=y.uniforms,x=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let M=0,T=E.length;M<T;M++){const A=Array.isArray(E[M])?E[M]:[E[M]];for(let S=0,_=A.length;S<_;S++){const b=A[S];if(l(b,M,S,x)===!0){const C=b.__offset,I=Array.isArray(b.value)?b.value:[b.value];let H=0;for(let O=0;O<I.length;O++){const F=I[O],L=v(F);typeof F=="number"||typeof F=="boolean"?(b.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,C+H,b.__data)):F.isMatrix3?(b.__data[0]=F.elements[0],b.__data[1]=F.elements[1],b.__data[2]=F.elements[2],b.__data[3]=0,b.__data[4]=F.elements[3],b.__data[5]=F.elements[4],b.__data[6]=F.elements[5],b.__data[7]=0,b.__data[8]=F.elements[6],b.__data[9]=F.elements[7],b.__data[10]=F.elements[8],b.__data[11]=0):(F.toArray(b.__data,H),H+=L.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,C,b.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function l(y,w,E,x){const M=y.value,T=w+"_"+E;if(x[T]===void 0)return typeof M=="number"||typeof M=="boolean"?x[T]=M:x[T]=M.clone(),!0;{const A=x[T];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return x[T]=M,!0}else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function g(y){const w=y.uniforms;let E=0;const x=16;for(let T=0,A=w.length;T<A;T++){const S=Array.isArray(w[T])?w[T]:[w[T]];for(let _=0,b=S.length;_<b;_++){const C=S[_],I=Array.isArray(C.value)?C.value:[C.value];for(let H=0,O=I.length;H<O;H++){const F=I[H],L=v(F),U=E%x,k=U%L.boundary,B=U+k;E+=k,B!==0&&x-B<L.storage&&(E+=x-B),C.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=E,E+=L.storage}}}const M=E%x;return M>0&&(E+=x-M),y.__size=E,y.__cache={},this}function v(y){const w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),w}function p(y){const w=y.target;w.removeEventListener("dispose",p);const E=a.indexOf(w.__bindingPointIndex);a.splice(E,1),s.deleteBuffer(r[w.id]),delete r[w.id],delete n[w.id]}function m(){for(const y in r)s.deleteBuffer(r[y]);a=[],r={},n={}}return{bind:f,update:u,dispose:m}}class bm{constructor(e={}){const{canvas:t=ef(),context:i=null,depth:r=!0,stencil:n=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let l;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=i.getContextAttributes().alpha}else l=a;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const y=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let x=!1;this._outputColorSpace=yt;let M=0,T=0,A=null,S=-1,_=null;const b=new lt,C=new lt;let I=null;const H=new We(0);let O=0,F=t.width,L=t.height,U=1,k=null,B=null;const $=new lt(0,0,F,L),ce=new lt(0,0,F,L);let he=!1;const Re=new Fa;let ve=!1,X=!1;const j=new ct,ae=new Y,we=new lt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ue=!1;function qe(){return A===null?U:1}let N=i;function et(P,V){return t.getContext(P,V)}try{const P={alpha:!0,depth:r,stencil:n,antialias:o,premultipliedAlpha:f,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Aa}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",te,!1),N===null){const V="webgl2";if(N=et(V,P),N===null)throw et(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Ne,Pe,_e,$e,me,Fe,at,it,D,R,W,J,ee,Z,Se,se,Ee,Te,ie,pe,Le,Ae,ue,Be;function z(){Ne=new Od(N),Ne.init(),Ae=new _m(N,Ne),Pe=new Pd(N,Ne,e,Ae),_e=new vm(N,Ne),Pe.reversedDepthBuffer&&h&&_e.buffers.depth.setReversed(!0),$e=new Hd(N),me=new rm,Fe=new xm(N,Ne,_e,me,Pe,Ae,$e),at=new Ld(E),it=new Fd(E),D=new Yf(N),ue=new Rd(N,D),R=new Bd(N,D,$e,ue),W=new kd(N,R,D,$e),ie=new Vd(N,Pe,Fe),se=new Dd(me),J=new im(E,at,it,Ne,Pe,ue,se),ee=new Am(E,me),Z=new am,Se=new hm(Ne),Te=new bd(E,at,it,_e,W,l,f),Ee=new mm(E,W,Pe),Be=new wm(N,$e,Pe,_e),pe=new Cd(N,Ne,$e),Le=new zd(N,Ne,$e),$e.programs=J.programs,E.capabilities=Pe,E.extensions=Ne,E.properties=me,E.renderLists=Z,E.shadowMap=Ee,E.state=_e,E.info=$e}z();const re=new Em(E,N);this.xr=re,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const P=Ne.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Ne.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(P){P!==void 0&&(U=P,this.setSize(F,L,!1))},this.getSize=function(P){return P.set(F,L)},this.setSize=function(P,V,q=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=P,L=V,t.width=Math.floor(P*U),t.height=Math.floor(V*U),q===!0&&(t.style.width=P+"px",t.style.height=V+"px"),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(F*U,L*U).floor()},this.setDrawingBufferSize=function(P,V,q){F=P,L=V,U=q,t.width=Math.floor(P*q),t.height=Math.floor(V*q),this.setViewport(0,0,P,V)},this.getCurrentViewport=function(P){return P.copy(b)},this.getViewport=function(P){return P.copy($)},this.setViewport=function(P,V,q,K){P.isVector4?$.set(P.x,P.y,P.z,P.w):$.set(P,V,q,K),_e.viewport(b.copy($).multiplyScalar(U).round())},this.getScissor=function(P){return P.copy(ce)},this.setScissor=function(P,V,q,K){P.isVector4?ce.set(P.x,P.y,P.z,P.w):ce.set(P,V,q,K),_e.scissor(C.copy(ce).multiplyScalar(U).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(P){_e.setScissorTest(he=P)},this.setOpaqueSort=function(P){k=P},this.setTransparentSort=function(P){B=P},this.getClearColor=function(P){return P.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(P=!0,V=!0,q=!0){let K=0;if(P){let G=!1;if(A!==null){const ne=A.texture.format;G=ne===Da||ne===Pa||ne===Ca}if(G){const ne=A.texture.type,de=ne===Zt||ne===Yn||ne===Wi||ne===Xi||ne===ba||ne===Ra,Me=Te.getClearColor(),ge=Te.getClearAlpha(),De=Me.r,Ie=Me.g,be=Me.b;de?(g[0]=De,g[1]=Ie,g[2]=be,g[3]=ge,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=De,v[1]=Ie,v[2]=be,v[3]=ge,N.clearBufferiv(N.COLOR,0,v))}else K|=N.COLOR_BUFFER_BIT}V&&(K|=N.DEPTH_BUFFER_BIT),q&&(K|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Te.dispose(),Z.dispose(),Se.dispose(),me.dispose(),at.dispose(),it.dispose(),W.dispose(),ue.dispose(),Be.dispose(),J.dispose(),re.dispose(),re.removeEventListener("sessionstart",Gt),re.removeEventListener("sessionend",Wa),wn.stop()};function oe(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const P=$e.autoReset,V=Ee.enabled,q=Ee.autoUpdate,K=Ee.needsUpdate,G=Ee.type;z(),$e.autoReset=P,Ee.enabled=V,Ee.autoUpdate=q,Ee.needsUpdate=K,Ee.type=G}function te(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Q(P){const V=P.target;V.removeEventListener("dispose",Q),ye(V)}function ye(P){Oe(P),me.remove(P)}function Oe(P){const V=me.get(P).programs;V!==void 0&&(V.forEach(function(q){J.releaseProgram(q)}),P.isShaderMaterial&&J.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,q,K,G,ne){V===null&&(V=fe);const de=G.isMesh&&G.matrixWorld.determinant()<0,Me=Gl(P,V,q,K,G);_e.setMaterial(K,de);let ge=q.index,De=1;if(K.wireframe===!0){if(ge=R.getWireframeAttribute(q),ge===void 0)return;De=2}const Ie=q.drawRange,be=q.attributes.position;let ke=Ie.start*De,Ze=(Ie.start+Ie.count)*De;ne!==null&&(ke=Math.max(ke,ne.start*De),Ze=Math.min(Ze,(ne.start+ne.count)*De)),ge!==null?(ke=Math.max(ke,0),Ze=Math.min(Ze,ge.count)):be!=null&&(ke=Math.max(ke,0),Ze=Math.min(Ze,be.count));const ot=Ze-ke;if(ot<0||ot===1/0)return;ue.setup(G,K,Me,q,ge);let nt,Qe=pe;if(ge!==null&&(nt=D.get(ge),Qe=Le,Qe.setIndex(nt)),G.isMesh)K.wireframe===!0?(_e.setLineWidth(K.wireframeLinewidth*qe()),Qe.setMode(N.LINES)):Qe.setMode(N.TRIANGLES);else if(G.isLine){let Ce=K.linewidth;Ce===void 0&&(Ce=1),_e.setLineWidth(Ce*qe()),G.isLineSegments?Qe.setMode(N.LINES):G.isLineLoop?Qe.setMode(N.LINE_LOOP):Qe.setMode(N.LINE_STRIP)}else G.isPoints?Qe.setMode(N.POINTS):G.isSprite&&Qe.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)$i("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qe.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))Qe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ce=G._multiDrawStarts,rt=G._multiDrawCounts,Xe=G._multiDrawCount,Tt=ge?D.get(ge).bytesPerElement:1,$n=me.get(K).currentProgram.getUniforms();for(let At=0;At<Xe;At++)$n.setValue(N,"_gl_DrawID",At),Qe.render(Ce[At]/Tt,rt[At])}else if(G.isInstancedMesh)Qe.renderInstances(ke,ot,G.count);else if(q.isInstancedBufferGeometry){const Ce=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,rt=Math.min(q.instanceCount,Ce);Qe.renderInstances(ke,ot,rt)}else Qe.render(ke,ot)};function tt(P,V,q){P.transparent===!0&&P.side===on&&P.forceSinglePass===!1?(P.side=Et,P.needsUpdate=!0,ir(P,V,q),P.side=Tn,P.needsUpdate=!0,ir(P,V,q),P.side=on):ir(P,V,q)}this.compile=function(P,V,q=null){q===null&&(q=P),m=Se.get(q),m.init(V),w.push(m),q.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),P!==q&&P.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();const K=new Set;return P.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ne=G.material;if(ne)if(Array.isArray(ne))for(let de=0;de<ne.length;de++){const Me=ne[de];tt(Me,q,G),K.add(Me)}else tt(ne,q,G),K.add(ne)}),m=w.pop(),K},this.compileAsync=function(P,V,q=null){const K=this.compile(P,V,q);return new Promise(G=>{function ne(){if(K.forEach(function(de){me.get(de).currentProgram.isReady()&&K.delete(de)}),K.size===0){G(P);return}setTimeout(ne,10)}Ne.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let Ke=null;function jt(P){Ke&&Ke(P)}function Gt(){wn.stop()}function Wa(){wn.start()}const wn=new Ll;wn.setAnimationLoop(jt),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(P){Ke=P,re.setAnimationLoop(P),P===null?wn.stop():wn.start()},re.addEventListener("sessionstart",Gt),re.addEventListener("sessionend",Wa),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(V),V=re.getCamera()),P.isScene===!0&&P.onBeforeRender(E,P,V,A),m=Se.get(P,w.length),m.init(V),w.push(m),j.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Re.setFromProjectionMatrix(j,qt,V.reversedDepth),X=this.localClippingEnabled,ve=se.init(this.clippingPlanes,X),p=Z.get(P,y.length),p.init(),y.push(p),re.enabled===!0&&re.isPresenting===!0){const ne=E.xr.getDepthSensingMesh();ne!==null&&qr(ne,V,-1/0,E.sortObjects)}qr(P,V,0,E.sortObjects),p.finish(),E.sortObjects===!0&&p.sort(k,B),Ue=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Ue&&Te.addToRenderList(p,P),this.info.render.frame++,ve===!0&&se.beginShadows();const q=m.state.shadowsArray;Ee.render(q,P,V),ve===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=p.opaque,G=p.transmissive;if(m.setupLights(),V.isArrayCamera){const ne=V.cameras;if(G.length>0)for(let de=0,Me=ne.length;de<Me;de++){const ge=ne[de];Ya(K,G,P,ge)}Ue&&Te.render(P);for(let de=0,Me=ne.length;de<Me;de++){const ge=ne[de];Xa(p,P,ge,ge.viewport)}}else G.length>0&&Ya(K,G,P,V),Ue&&Te.render(P),Xa(p,P,V);A!==null&&T===0&&(Fe.updateMultisampleRenderTarget(A),Fe.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(E,P,V),ue.resetDefaultState(),S=-1,_=null,w.pop(),w.length>0?(m=w[w.length-1],ve===!0&&se.setGlobalState(E.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function qr(P,V,q,K){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Re.intersectsSprite(P)){K&&we.setFromMatrixPosition(P.matrixWorld).applyMatrix4(j);const de=W.update(P),Me=P.material;Me.visible&&p.push(P,de,Me,q,we.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Re.intersectsObject(P))){const de=W.update(P),Me=P.material;if(K&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),we.copy(P.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),we.copy(de.boundingSphere.center)),we.applyMatrix4(P.matrixWorld).applyMatrix4(j)),Array.isArray(Me)){const ge=de.groups;for(let De=0,Ie=ge.length;De<Ie;De++){const be=ge[De],ke=Me[be.materialIndex];ke&&ke.visible&&p.push(P,de,ke,q,we.z,be)}}else Me.visible&&p.push(P,de,Me,q,we.z,null)}}const ne=P.children;for(let de=0,Me=ne.length;de<Me;de++)qr(ne[de],V,q,K)}function Xa(P,V,q,K){const G=P.opaque,ne=P.transmissive,de=P.transparent;m.setupLightsView(q),ve===!0&&se.setGlobalState(E.clippingPlanes,q),K&&_e.viewport(b.copy(K)),G.length>0&&nr(G,V,q),ne.length>0&&nr(ne,V,q),de.length>0&&nr(de,V,q),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Ya(P,V,q,K){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[K.id]===void 0&&(m.state.transmissionRenderTarget[K.id]=new qn(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?ji:Zt,minFilter:kn,samples:4,stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));const ne=m.state.transmissionRenderTarget[K.id],de=K.viewport||b;ne.setSize(de.z*E.transmissionResolutionScale,de.w*E.transmissionResolutionScale);const Me=E.getRenderTarget(),ge=E.getActiveCubeFace(),De=E.getActiveMipmapLevel();E.setRenderTarget(ne),E.getClearColor(H),O=E.getClearAlpha(),O<1&&E.setClearColor(16777215,.5),E.clear(),Ue&&Te.render(q);const Ie=E.toneMapping;E.toneMapping=yn;const be=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),m.setupLightsView(K),ve===!0&&se.setGlobalState(E.clippingPlanes,K),nr(P,q,K),Fe.updateMultisampleRenderTarget(ne),Fe.updateRenderTargetMipmap(ne),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Ze=0,ot=V.length;Ze<ot;Ze++){const nt=V[Ze],Qe=nt.object,Ce=nt.geometry,rt=nt.material,Xe=nt.group;if(rt.side===on&&Qe.layers.test(K.layers)){const Tt=rt.side;rt.side=Et,rt.needsUpdate=!0,qa(Qe,q,K,Ce,rt,Xe),rt.side=Tt,rt.needsUpdate=!0,ke=!0}}ke===!0&&(Fe.updateMultisampleRenderTarget(ne),Fe.updateRenderTargetMipmap(ne))}E.setRenderTarget(Me,ge,De),E.setClearColor(H,O),be!==void 0&&(K.viewport=be),E.toneMapping=Ie}function nr(P,V,q){const K=V.isScene===!0?V.overrideMaterial:null;for(let G=0,ne=P.length;G<ne;G++){const de=P[G],Me=de.object,ge=de.geometry,De=de.group;let Ie=de.material;Ie.allowOverride===!0&&K!==null&&(Ie=K),Me.layers.test(q.layers)&&qa(Me,V,q,ge,Ie,De)}}function qa(P,V,q,K,G,ne){P.onBeforeRender(E,V,q,K,G,ne),P.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),G.onBeforeRender(E,V,q,K,P,ne),G.transparent===!0&&G.side===on&&G.forceSinglePass===!1?(G.side=Et,G.needsUpdate=!0,E.renderBufferDirect(q,V,K,G,P,ne),G.side=Tn,G.needsUpdate=!0,E.renderBufferDirect(q,V,K,G,P,ne),G.side=on):E.renderBufferDirect(q,V,K,G,P,ne),P.onAfterRender(E,V,q,K,G,ne)}function ir(P,V,q){V.isScene!==!0&&(V=fe);const K=me.get(P),G=m.state.lights,ne=m.state.shadowsArray,de=G.state.version,Me=J.getParameters(P,G.state,ne,V,q),ge=J.getProgramCacheKey(Me);let De=K.programs;K.environment=P.isMeshStandardMaterial?V.environment:null,K.fog=V.fog,K.envMap=(P.isMeshStandardMaterial?it:at).get(P.envMap||K.environment),K.envMapRotation=K.environment!==null&&P.envMap===null?V.environmentRotation:P.envMapRotation,De===void 0&&(P.addEventListener("dispose",Q),De=new Map,K.programs=De);let Ie=De.get(ge);if(Ie!==void 0){if(K.currentProgram===Ie&&K.lightsStateVersion===de)return $a(P,Me),Ie}else Me.uniforms=J.getUniforms(P),P.onBeforeCompile(Me,E),Ie=J.acquireProgram(Me,ge),De.set(ge,Ie),K.uniforms=Me.uniforms;const be=K.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(be.clippingPlanes=se.uniform),$a(P,Me),K.needsLights=Xl(P),K.lightsStateVersion=de,K.needsLights&&(be.ambientLightColor.value=G.state.ambient,be.lightProbe.value=G.state.probe,be.directionalLights.value=G.state.directional,be.directionalLightShadows.value=G.state.directionalShadow,be.spotLights.value=G.state.spot,be.spotLightShadows.value=G.state.spotShadow,be.rectAreaLights.value=G.state.rectArea,be.ltc_1.value=G.state.rectAreaLTC1,be.ltc_2.value=G.state.rectAreaLTC2,be.pointLights.value=G.state.point,be.pointLightShadows.value=G.state.pointShadow,be.hemisphereLights.value=G.state.hemi,be.directionalShadowMap.value=G.state.directionalShadowMap,be.directionalShadowMatrix.value=G.state.directionalShadowMatrix,be.spotShadowMap.value=G.state.spotShadowMap,be.spotLightMatrix.value=G.state.spotLightMatrix,be.spotLightMap.value=G.state.spotLightMap,be.pointShadowMap.value=G.state.pointShadowMap,be.pointShadowMatrix.value=G.state.pointShadowMatrix),K.currentProgram=Ie,K.uniformsList=null,Ie}function Ka(P){if(P.uniformsList===null){const V=P.currentProgram.getUniforms();P.uniformsList=Ir.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function $a(P,V){const q=me.get(P);q.outputColorSpace=V.outputColorSpace,q.batching=V.batching,q.batchingColor=V.batchingColor,q.instancing=V.instancing,q.instancingColor=V.instancingColor,q.instancingMorph=V.instancingMorph,q.skinning=V.skinning,q.morphTargets=V.morphTargets,q.morphNormals=V.morphNormals,q.morphColors=V.morphColors,q.morphTargetsCount=V.morphTargetsCount,q.numClippingPlanes=V.numClippingPlanes,q.numIntersection=V.numClipIntersection,q.vertexAlphas=V.vertexAlphas,q.vertexTangents=V.vertexTangents,q.toneMapping=V.toneMapping}function Gl(P,V,q,K,G){V.isScene!==!0&&(V=fe),Fe.resetTextureUnits();const ne=V.fog,de=K.isMeshStandardMaterial?V.environment:null,Me=A===null?E.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ti,ge=(K.isMeshStandardMaterial?it:at).get(K.envMap||de),De=K.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ie=!!q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),be=!!q.morphAttributes.position,ke=!!q.morphAttributes.normal,Ze=!!q.morphAttributes.color;let ot=yn;K.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ot=E.toneMapping);const nt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Qe=nt!==void 0?nt.length:0,Ce=me.get(K),rt=m.state.lights;if(ve===!0&&(X===!0||P!==_)){const xt=P===_&&K.id===S;se.setState(K,P,xt)}let Xe=!1;K.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==rt.state.version||Ce.outputColorSpace!==Me||G.isBatchedMesh&&Ce.batching===!1||!G.isBatchedMesh&&Ce.batching===!0||G.isBatchedMesh&&Ce.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ce.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ce.instancing===!1||!G.isInstancedMesh&&Ce.instancing===!0||G.isSkinnedMesh&&Ce.skinning===!1||!G.isSkinnedMesh&&Ce.skinning===!0||G.isInstancedMesh&&Ce.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ce.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ce.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ce.instancingMorph===!1&&G.morphTexture!==null||Ce.envMap!==ge||K.fog===!0&&Ce.fog!==ne||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==se.numPlanes||Ce.numIntersection!==se.numIntersection)||Ce.vertexAlphas!==De||Ce.vertexTangents!==Ie||Ce.morphTargets!==be||Ce.morphNormals!==ke||Ce.morphColors!==Ze||Ce.toneMapping!==ot||Ce.morphTargetsCount!==Qe)&&(Xe=!0):(Xe=!0,Ce.__version=K.version);let Tt=Ce.currentProgram;Xe===!0&&(Tt=ir(K,V,G));let $n=!1,At=!1,Di=!1;const st=Tt.getUniforms(),Rt=Ce.uniforms;if(_e.useProgram(Tt.program)&&($n=!0,At=!0,Di=!0),K.id!==S&&(S=K.id,At=!0),$n||_!==P){_e.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),st.setValue(N,"projectionMatrix",P.projectionMatrix),st.setValue(N,"viewMatrix",P.matrixWorldInverse);const Mt=st.map.cameraPosition;Mt!==void 0&&Mt.setValue(N,ae.setFromMatrixPosition(P.matrixWorld)),Pe.logarithmicDepthBuffer&&st.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&st.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),_!==P&&(_=P,At=!0,Di=!0)}if(G.isSkinnedMesh){st.setOptional(N,G,"bindMatrix"),st.setOptional(N,G,"bindMatrixInverse");const xt=G.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),st.setValue(N,"boneTexture",xt.boneTexture,Fe))}G.isBatchedMesh&&(st.setOptional(N,G,"batchingTexture"),st.setValue(N,"batchingTexture",G._matricesTexture,Fe),st.setOptional(N,G,"batchingIdTexture"),st.setValue(N,"batchingIdTexture",G._indirectTexture,Fe),st.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&st.setValue(N,"batchingColorTexture",G._colorsTexture,Fe));const Ct=q.morphAttributes;if((Ct.position!==void 0||Ct.normal!==void 0||Ct.color!==void 0)&&ie.update(G,q,Tt),(At||Ce.receiveShadow!==G.receiveShadow)&&(Ce.receiveShadow=G.receiveShadow,st.setValue(N,"receiveShadow",G.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Rt.envMap.value=ge,Rt.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&V.environment!==null&&(Rt.envMapIntensity.value=V.environmentIntensity),At&&(st.setValue(N,"toneMappingExposure",E.toneMappingExposure),Ce.needsLights&&Wl(Rt,Di),ne&&K.fog===!0&&ee.refreshFogUniforms(Rt,ne),ee.refreshMaterialUniforms(Rt,K,U,L,m.state.transmissionRenderTarget[P.id]),Ir.upload(N,Ka(Ce),Rt,Fe)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ir.upload(N,Ka(Ce),Rt,Fe),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&st.setValue(N,"center",G.center),st.setValue(N,"modelViewMatrix",G.modelViewMatrix),st.setValue(N,"normalMatrix",G.normalMatrix),st.setValue(N,"modelMatrix",G.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const xt=K.uniformsGroups;for(let Mt=0,Kr=xt.length;Mt<Kr;Mt++){const bn=xt[Mt];Be.update(bn,Tt),Be.bind(bn,Tt)}}return Tt}function Wl(P,V){P.ambientLightColor.needsUpdate=V,P.lightProbe.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function Xl(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,V,q){const K=me.get(P);K.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),me.get(P.texture).__webglTexture=V,me.get(P.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,V){const q=me.get(P);q.__webglFramebuffer=V,q.__useDefaultFramebuffer=V===void 0};const Yl=N.createFramebuffer();this.setRenderTarget=function(P,V=0,q=0){A=P,M=V,T=q;let K=!0,G=null,ne=!1,de=!1;if(P){const ge=me.get(P);if(ge.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(N.FRAMEBUFFER,null),K=!1;else if(ge.__webglFramebuffer===void 0)Fe.setupRenderTarget(P);else if(ge.__hasExternalTextures)Fe.rebindTextures(P,me.get(P.texture).__webglTexture,me.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const be=P.depthTexture;if(ge.__boundDepthTexture!==be){if(be!==null&&me.has(be)&&(P.width!==be.image.width||P.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(P)}}const De=P.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(de=!0);const Ie=me.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ie[V])?G=Ie[V][q]:G=Ie[V],ne=!0):P.samples>0&&Fe.useMultisampledRTT(P)===!1?G=me.get(P).__webglMultisampledFramebuffer:Array.isArray(Ie)?G=Ie[q]:G=Ie,b.copy(P.viewport),C.copy(P.scissor),I=P.scissorTest}else b.copy($).multiplyScalar(U).floor(),C.copy(ce).multiplyScalar(U).floor(),I=he;if(q!==0&&(G=Yl),_e.bindFramebuffer(N.FRAMEBUFFER,G)&&K&&_e.drawBuffers(P,G),_e.viewport(b),_e.scissor(C),_e.setScissorTest(I),ne){const ge=me.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+V,ge.__webglTexture,q)}else if(de){const ge=V;for(let De=0;De<P.textures.length;De++){const Ie=me.get(P.textures[De]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+De,Ie.__webglTexture,q,ge)}}else if(P!==null&&q!==0){const ge=me.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ge.__webglTexture,q)}S=-1},this.readRenderTargetPixels=function(P,V,q,K,G,ne,de,Me=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=me.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&de!==void 0&&(ge=ge[de]),ge){_e.bindFramebuffer(N.FRAMEBUFFER,ge);try{const De=P.textures[Me],Ie=De.format,be=De.type;if(!Pe.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-K&&q>=0&&q<=P.height-G&&(P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Me),N.readPixels(V,q,K,G,Ae.convert(Ie),Ae.convert(be),ne))}finally{const De=A!==null?me.get(A).__webglFramebuffer:null;_e.bindFramebuffer(N.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(P,V,q,K,G,ne,de,Me=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=me.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&de!==void 0&&(ge=ge[de]),ge)if(V>=0&&V<=P.width-K&&q>=0&&q<=P.height-G){_e.bindFramebuffer(N.FRAMEBUFFER,ge);const De=P.textures[Me],Ie=De.format,be=De.type;if(!Pe.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ke=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ke),N.bufferData(N.PIXEL_PACK_BUFFER,ne.byteLength,N.STREAM_READ),P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Me),N.readPixels(V,q,K,G,Ae.convert(Ie),Ae.convert(be),0);const Ze=A!==null?me.get(A).__webglFramebuffer:null;_e.bindFramebuffer(N.FRAMEBUFFER,Ze);const ot=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await tf(N,ot,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ke),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ne),N.deleteBuffer(ke),N.deleteSync(ot),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,V=null,q=0){const K=Math.pow(2,-q),G=Math.floor(P.image.width*K),ne=Math.floor(P.image.height*K),de=V!==null?V.x:0,Me=V!==null?V.y:0;Fe.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,de,Me,G,ne),_e.unbindTexture()};const ql=N.createFramebuffer(),Kl=N.createFramebuffer();this.copyTextureToTexture=function(P,V,q=null,K=null,G=0,ne=null){ne===null&&(G!==0?($i("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=G,G=0):ne=0);let de,Me,ge,De,Ie,be,ke,Ze,ot;const nt=P.isCompressedTexture?P.mipmaps[ne]:P.image;if(q!==null)de=q.max.x-q.min.x,Me=q.max.y-q.min.y,ge=q.isBox3?q.max.z-q.min.z:1,De=q.min.x,Ie=q.min.y,be=q.isBox3?q.min.z:0;else{const Ct=Math.pow(2,-G);de=Math.floor(nt.width*Ct),Me=Math.floor(nt.height*Ct),P.isDataArrayTexture?ge=nt.depth:P.isData3DTexture?ge=Math.floor(nt.depth*Ct):ge=1,De=0,Ie=0,be=0}K!==null?(ke=K.x,Ze=K.y,ot=K.z):(ke=0,Ze=0,ot=0);const Qe=Ae.convert(V.format),Ce=Ae.convert(V.type);let rt;V.isData3DTexture?(Fe.setTexture3D(V,0),rt=N.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Fe.setTexture2DArray(V,0),rt=N.TEXTURE_2D_ARRAY):(Fe.setTexture2D(V,0),rt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,V.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,V.unpackAlignment);const Xe=N.getParameter(N.UNPACK_ROW_LENGTH),Tt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),$n=N.getParameter(N.UNPACK_SKIP_PIXELS),At=N.getParameter(N.UNPACK_SKIP_ROWS),Di=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,nt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,nt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,De),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ie),N.pixelStorei(N.UNPACK_SKIP_IMAGES,be);const st=P.isDataArrayTexture||P.isData3DTexture,Rt=V.isDataArrayTexture||V.isData3DTexture;if(P.isDepthTexture){const Ct=me.get(P),xt=me.get(V),Mt=me.get(Ct.__renderTarget),Kr=me.get(xt.__renderTarget);_e.bindFramebuffer(N.READ_FRAMEBUFFER,Mt.__webglFramebuffer),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,Kr.__webglFramebuffer);for(let bn=0;bn<ge;bn++)st&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,me.get(P).__webglTexture,G,be+bn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,me.get(V).__webglTexture,ne,ot+bn)),N.blitFramebuffer(De,Ie,de,Me,ke,Ze,de,Me,N.DEPTH_BUFFER_BIT,N.NEAREST);_e.bindFramebuffer(N.READ_FRAMEBUFFER,null),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||P.isRenderTargetTexture||me.has(P)){const Ct=me.get(P),xt=me.get(V);_e.bindFramebuffer(N.READ_FRAMEBUFFER,ql),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,Kl);for(let Mt=0;Mt<ge;Mt++)st?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ct.__webglTexture,G,be+Mt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ct.__webglTexture,G),Rt?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,xt.__webglTexture,ne,ot+Mt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,xt.__webglTexture,ne),G!==0?N.blitFramebuffer(De,Ie,de,Me,ke,Ze,de,Me,N.COLOR_BUFFER_BIT,N.NEAREST):Rt?N.copyTexSubImage3D(rt,ne,ke,Ze,ot+Mt,De,Ie,de,Me):N.copyTexSubImage2D(rt,ne,ke,Ze,De,Ie,de,Me);_e.bindFramebuffer(N.READ_FRAMEBUFFER,null),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Rt?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(rt,ne,ke,Ze,ot,de,Me,ge,Qe,Ce,nt.data):V.isCompressedArrayTexture?N.compressedTexSubImage3D(rt,ne,ke,Ze,ot,de,Me,ge,Qe,nt.data):N.texSubImage3D(rt,ne,ke,Ze,ot,de,Me,ge,Qe,Ce,nt):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ne,ke,Ze,de,Me,Qe,Ce,nt.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ne,ke,Ze,nt.width,nt.height,Qe,nt.data):N.texSubImage2D(N.TEXTURE_2D,ne,ke,Ze,de,Me,Qe,Ce,nt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Xe),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Tt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,$n),N.pixelStorei(N.UNPACK_SKIP_ROWS,At),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Di),ne===0&&V.generateMipmaps&&N.generateMipmap(rt),_e.unbindTexture()},this.initRenderTarget=function(P){me.get(P).__webglFramebuffer===void 0&&Fe.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Fe.setTextureCube(P,0):P.isData3DTexture?Fe.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Fe.setTexture2DArray(P,0):Fe.setTexture2D(P,0),_e.unbindTexture()},this.resetState=function(){M=0,T=0,A=null,_e.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}}const zi=new Y;function Dt(s,e,t,i,r,n){const a=2*Math.PI*r/4,o=Math.max(n-2*r,0),f=Math.PI/4;zi.copy(e),zi[i]=0,zi.normalize();const u=.5*a/(a+o),c=1-zi.angleTo(s)/f;return Math.sign(zi[t])===1?c*u:o/(a+o)+u+u*(1-c)}class Va extends Ri{constructor(e=1,t=1,i=1,r=2,n=.1){const a=r*2+1;if(n=Math.min(e/2,t/2,i/2,n),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:n},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const f=new Y,u=new Y,c=new Y(e,t,i).divideScalar(2).subScalar(n),d=this.attributes.position.array,h=this.attributes.normal.array,l=this.attributes.uv.array,g=d.length/6,v=new Y,p=.5/a;for(let m=0,y=0;m<d.length;m+=3,y+=2)switch(f.fromArray(d,m),u.copy(f),u.x-=Math.sign(u.x)*p,u.y-=Math.sign(u.y)*p,u.z-=Math.sign(u.z)*p,u.normalize(),d[m+0]=c.x*Math.sign(f.x)+u.x*n,d[m+1]=c.y*Math.sign(f.y)+u.y*n,d[m+2]=c.z*Math.sign(f.z)+u.z*n,h[m+0]=u.x,h[m+1]=u.y,h[m+2]=u.z,Math.floor(m/g)){case 0:v.set(1,0,0),l[y+0]=Dt(v,u,"z","y",n,i),l[y+1]=1-Dt(v,u,"y","z",n,t);break;case 1:v.set(-1,0,0),l[y+0]=1-Dt(v,u,"z","y",n,i),l[y+1]=1-Dt(v,u,"y","z",n,t);break;case 2:v.set(0,1,0),l[y+0]=1-Dt(v,u,"x","z",n,e),l[y+1]=Dt(v,u,"z","x",n,i);break;case 3:v.set(0,-1,0),l[y+0]=1-Dt(v,u,"x","z",n,e),l[y+1]=1-Dt(v,u,"z","x",n,i);break;case 4:v.set(0,0,1),l[y+0]=1-Dt(v,u,"x","y",n,e),l[y+1]=1-Dt(v,u,"y","x",n,t);break;case 5:v.set(0,0,-1),l[y+0]=Dt(v,u,"x","y",n,e),l[y+1]=1-Dt(v,u,"y","x",n,t);break}}static fromJSON(e){return new Va(e.width,e.height,e.depth,e.segments,e.radius)}}const Rm="/games/wobble-worlds/assets/cast-Bc1gRT7l.webp",Cm=new Oa(1,20,14),Pm=new Va(2,2,2,2,.4),Ps=new Map;function Gr(s,e=0,t=0,i=0){const r=new Hi;return s.add(r),r.position.set(e,t,i),r}function Zi(s,e,t,i,r,n,a=n,o=n,f=!1){Ps.has(e)||Ps.set(e,new If({color:e,roughness:.82}));const u=new Ht(f?Pm:Cm,Ps.get(e));return u.position.set(t,i,r),u.scale.set(n,a,o),s.add(u),u}const Dm="#361847",Ds=new Map;function Lm(s,e,t=0){if(!Ds.has(e)){const r=document.createElement("canvas");r.width=r.height=160;const n=r.getContext("2d");n.font="1000 116px sans-serif",n.textAlign="center",n.lineJoin="round",n.lineWidth=17,n.strokeStyle=Dm,n.strokeText(String(e),80,122),n.fillStyle="white",n.fillText(String(e),80,122);const a=new Rl(r);a.colorSpace=yt,Ds.set(e,new Na({map:a,depthTest:!1}))}const i=new bl(Ds.get(e));i.position.y=t,i.scale.setScalar(1.1),i.renderOrder=5,s.add(i)}const Ol=new zf().load(Rm,()=>{for(const s of Ur.values())s.map.needsUpdate=!0});Ol.colorSpace=yt;const Im={dragon:[10,8,450,370],frog:[459,30,800,384],orange:[818,7,1235,383],tower:[65,396,406,798],flame:[465,405,785,788],rocket:[854,406,1202,797],fuel:[87,824,352,1217],pink:[406,823,801,1209],blue:[806,820,1249,1215]},Br=document.createElement("canvas");Br.width=Br.height=128;const ka=Br.getContext("2d"),Wr=ka.createRadialGradient(64,64,0,64,64,64);Wr.addColorStop(0,"#1d1036ad");Wr.addColorStop(.58,"#29132e66");Wr.addColorStop(1,"#29132e00");ka.fillStyle=Wr;ka.fillRect(0,0,128,128);const Um=new Na({map:new Rl(Br),depthWrite:!1}),Nm=new tr,Ur=new Map;function el(s,e,t){const[i,r,n,a]=Im[e],o=t*(n-i)/(a-r);if(!Ur.has(e)){const c=Ol.clone();c.repeat.set((n-i)/1254,(a-r)/1254),c.offset.set(i/1254,1-a/1254),c.generateMipmaps=!1,c.minFilter=Bt,Ur.set(e,new Ua({map:c,transparent:!0,alphaTest:.06}))}const f=new bl(Um);f.scale.set(o*1.22,t*.24,1),f.position.set(.04,-t*.45,-.1),f.name="shadow",s.add(f);const u=new Ht(Nm,Ur.get(e));u.scale.set(o,t,1),s.add(u)}const Fm=[[],[],[[[2],[1,2]],[[2],[3,1,2]],[[3],[2,-1,3]],[[2],[4,1,-2,2]],[[3],[4,-2,2,1]]],[[[4],[1,3]],[[6],[2,3,1]],[[4,5],[2,4,3]],[[7,5],[3,5,1,3]],[[6,8,4],[4,5,3,2,4]]]];function Om(s,e,t){return s===2?t<e&&e+t>0?e+t:null:t>e?null:e-t}const Bm="/games/wobble-worlds/assets/lands-CaL_BfWp.webp";let ki;const Ji=new bm({antialias:!0,alpha:!0}),Kn=Ji.domElement;document.body.prepend(Kn);const Xr=new Rf,Lt=new za(-7,7,5,-5,.1,100);Lt.position.z=30;const Bl=new Gf("#fff1cb",2.2);Bl.position.set(-5,9,6);Xr.add(Bl,new Hf("#fffaff","#ffc3eb",1.8));const Si=Gr(Xr),zr=Gr(Xr);function zl(){const s=innerWidth/innerHeight;Lt.top=Math.max(5,6.6/s),Lt.bottom=-Lt.top,Lt.right=Lt.top*s,Lt.left=-Lt.right,Lt.updateProjectionMatrix(),Ji.setPixelRatio(Math.min(devicePixelRatio,2)),Ji.setSize(innerWidth,innerHeight)}zl();window.onresize=zl;const Gi=document.querySelector("header"),Yr=document.querySelector("nav"),Ls=document.querySelector("footer");window.self!==window.top&&(Yr.style.left="108px");let Hn;function Gn(s,e,t=0){if(!Hn)return;const i=Hn.createOscillator(),r=Hn.createGain(),n=Hn.currentTime+t;i.type="triangle",i.frequency.setValueAtTime(s,n),i.frequency.exponentialRampToValueAtTime(e,n+.19),r.gain.setValueAtTime(.14,n),r.gain.exponentialRampToValueAtTime(.001,n+.31),i.connect(r).connect(Hn.destination),i.start(n),i.stop(n+.32)}let Sn=-1,Hr=0,Yt=[],$t,Xn=!1,Hl=0;const zm=["#ff5647","#54d83e","#ed63ad","#32b9ff","#ffaf22"];function Hm(s,e,t,i=!1){const r=Gr(Si,s,e);return Yt.push({g:r,x:s,y:e,n:t,target:i}),r}function Vl(s){const{g:e,n:t,target:i}=s;e.clear();const r=Gr(e);let n=0;if(Sn===2)if(t<0)Zi(r,"#7126aa",0,0,0,.68),Zi(r,"#bdf145",0,.66,0,.15,.29,.12).rotation.z=-.6;else{const a=i?2.36+t*.072:1.88;el(r,i?"orange":t%2?"blue":"pink",a),n=-a*.27}else el(r,i?"rocket":"fuel",i?3.12:2.1),n=i?.12:-.14;Lm(e,t,n)}let Wn;function Pi(s,e=s===1?Ql():0){if(ki?.stop(),ki=void 0,Kn.style.visibility=s===0||s===1?"hidden":"visible",Sn=s,Hr=e,Xn=!1,$t=void 0,Wn=void 0,Si.scale.setScalar(1),Si.position.set(0,0,0),Si.clear(),zr.clear(),Yt=[],Hl=performance.now(),Gi.hidden=s>=0,Yr.hidden=s<0,Ls.replaceChildren(),Ls.classList.toggle("top",s===0||s===1),s<0){document.body.style.background="",Gi.style.transform="";return}document.body.style.background="url("+Bm+") "+s%2*100+"% "+(s<2?0:100)+"% / 200.6% 200.6% no-repeat";for(let i=0;i<(s===1?vi.length:5);i++){const r=document.createElement("i");i<=e&&(r.style.background="#ffce31"),Ls.append(r)}if(s===0||s===1){ki=(s===0?uc:ec)(e,Gn,Pi);return}Fm[s][e].forEach((i,r)=>i.forEach((n,a)=>{Hm((a-(i.length-1)/2)*Math.min(3.55,11.8/i.length),r===0?1.58:-2.12,n,!r)})),Yt.forEach(Vl)}Yr.children[0].addEventListener("click",()=>Pi(-1));Yr.children[1].addEventListener("click",()=>Pi(Sn,Hr));function Vm(s,e){for(let t=0;t<34;t++){const i=Zi(zr,zm[t%5],s,e,4,.09,.16,.09,!0);i.userData={x:s,y:e,t:performance.now(),vx:Math.sin(t*12)*5,vy:Math.cos(t*31)*4+4}}}function kl(s,e,t){return Yt.filter(i=>i!==t).sort((i,r)=>Math.hypot(i.x-s,i.y-e)-Math.hypot(r.x-s,r.y-e)).find(i=>Math.hypot(i.x-s,i.y-e)<1.42)}function Ga(s){return[(2*s.clientX/innerWidth-1)*Lt.right,(1-2*s.clientY/innerHeight)*Lt.top]}Kn.onpointerdown=s=>{if(!(Xn||$t||!s.isPrimary))if(Hn??=new AudioContext,Hn.resume(),Sn<0){const e=Gi.getBoundingClientRect(),t=(s.clientX-e.left)/e.width,i=(s.clientY-e.top)/e.height;if(i<.15||i>1||t<.06||t>.94)return;const r=(t>.5?1:0)+(i>.53?2:0);Gi.style.transformOrigin=t*100+"% "+i*100+"%",Xn=!0,Gn(250,780);const n=performance.now();Wn=a=>{const o=Math.min(1,(a-n)/400)**2;Gi.style.transform="scale("+(1+o*1.25)+")",o===1&&Pi(r)}}else{const e=kl(...Ga(s));if(!e||e.target)return;$t=e,Kn.setPointerCapture(s.pointerId),Gn(300,460)}};Kn.onpointermove=s=>{$t&&s.isPrimary&&$t.g.position.set(...Ga(s),3)};Kn.onpointercancel=()=>{$t=void 0};Kn.onpointerup=s=>{if(!$t||!s.isPrimary)return;const e=$t;$t=void 0;const t=kl(...Ga(s),e);if(!t?.target)return;const i=Om(Sn,t.n,e.n);Xn=!0;const r=performance.now();if(i===null){e.g.position.set(e.x,e.y,0),Gn(190,54),Wn=a=>{const o=Math.min(1,(a-r)/530);t.g.rotation.z=Math.sin(o*12)*.48*(1-o),o===1&&(Xn=!1,Wn=void 0)};return}Gn(180,420+i*44),Yt=Yt.filter(a=>a!==e),Si.remove(e.g),Vm(t.x,t.y),i||(t.g.children[1].visible=!1,t.g.getObjectByName("shadow").visible=!1),!i&&Sn===3&&(Zi(t.g,"#ff7623",0,-1.61,0,.39,.87,.3),Zi(t.g,"#ffe850",0,-1.45,.16,.29,.62,.27)),t.n=i,i?Vl(t):Gn(100,38);const n=Yt.every(a=>a.target);n&&[392,494,587,784].forEach((a,o)=>Gn(a,a,o*.13)),Wn=a=>{const o=Math.min(1,(a-r)/570);i?t.g.scale.setScalar(1+Math.sin(o*Math.PI)*.32):Sn===3?t.g.position.y=t.y+o*o*12:(t.g.rotation.z=o*2,t.g.scale.setScalar(1-o)),o===1&&(i||(Si.remove(t.g),Yt=Yt.filter(f=>f!==t)),n?a-r>1100&&Pi(Hr===4?-1:Sn,Hr+1):(Xn=!1,Wn=void 0))}};Pi(-1);Ji.setAnimationLoop(()=>{const s=performance.now();if(ki){ki.frame(s);return}for(const e of Yt)e===$t||Xn||(e.g.position.set(e.x,e.y+.065*Math.sin(s*.003+e.x),0),e.g.scale.setScalar(Math.min(1,(s-Hl)/240)));for(const e of[...zr.children]){const{x:t,y:i,vx:r,vy:n,t:a}=e.userData,o=(s-a)/1e3;e.position.set(t+r*o,i+n*o-10*o*o,4),e.rotation.z=o*9,o>.8&&zr.remove(e)}Ji.render(Xr,Lt),Wn?.(s)});
